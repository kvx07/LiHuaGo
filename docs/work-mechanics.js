'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    line,
    light,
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
    pal,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
    crisp,
    tint,
    r,
    dot,
    bulb,
    t,
    label,
    tag,
    dash,
    arrow,
    dim,
    grid,
    curve,
    xy,
    arc,
    arcArrow,
    hatch,
    pixels,
    tile,
    ball,
    panel,
  } = islandInk
  const { cloud, coast, fir, pier, rail, wheel, cart, auto, crate, walker, spring, pulley, belt } =
    inkMachines
  const fmt = (n) => String(+n.toFixed(3)).replace('-', '−')
  const sign = (n) => (n > 0 ? '+' : '') + fmt(n)
  const rule = (X, Y, a, b, step, labels, c = ink) => {
    let body = l(X(a), Y, X(b), Y, c, 1.6)
    for (let n = a; n <= b + 1e-5; n += step) {
      const mark = labels.includes(n)
      body += l(X(n), Y - 2, X(n), Y + (mark ? 7 : 3), c, 1.3)
      if (mark) body += t(X(n), Y + 22, fmt(n), c, 14)
    }
    return body
  }
  // Same coordinate functions for a plot's marks, curves and worked overlay.
  function graph({
    x1,
    y1,
    x0 = 0,
    y0 = 0,
    xt,
    yt,
    xname = 't (s)',
    yname = 'v (m/s)',
    left = 45,
    right = 302,
    top = 40,
    bottom = 161,
    header = 19,
  }) {
    const X = (n) => left + ((n - x0) / (x1 - x0)) * (right - left)
    const Y = (n) => bottom - ((n - y0) / (y1 - y0)) * (bottom - top)
    const axes =
      xt
        .map(
          (n) =>
            dash(X(n), top, X(n), bottom, line, 1.25) +
            l(X(n), Y(0) - 2, X(n), Y(0) + 3, ink, 1.2) +
            t(X(n), bottom + 21, fmt(n), ink, 14)
        )
        .join('') +
      yt
        .map(
          (n) =>
            dash(left, Y(n), right, Y(n), line, 1.25) +
            l(X(0) - 2, Y(n), X(0) + 2, Y(n), ink, 1.2) +
            t(left - 10, Y(n) + 5, fmt(n), ink, 14, 'end')
        )
        .join('') +
      arrow(left - 3, Y(0), right + 10, Y(0), ink, 1.5, 7) +
      arrow(X(0), bottom + 4, X(0), top - 12, ink, 1.5, 7) +
      t(left - 33, header, yname, ink, 15, 'start') +
      t(right + 15, Y(0) + 5, xname, ink, 14, 'start')
    const trace = (pts, c = teal, width = 2.7, d = 'none') =>
      p('M' + pts.map(([n, m]) => X(n) + ' ' + Y(m)).join(' L'), c, width, 'none', d)
    const fill = (pts, c) => f('M' + pts.map(([n, m]) => X(n) + ' ' + Y(m)).join(' L') + 'Z', c)
    const point = (n, m, c = brick) => o(X(n), Y(m), 4, c, white, 1.35)
    return { X, Y, axes, trace, fill, point }
  }

  // Orbital diagrams use centre-to-centre distances. The spacecraft
  // sprites, their antennas and any atmospheric glow are not to scale.
  const { sky, globe, orbiter } = inkSky
  const star = (x, y, msg, c = ivory, size = 14, anchor = 'middle') =>
    label(x, y, msg, c, size, anchor, '#122e3e')
  const worldPixels = new Map()
  function world(x, y, R, seed = 1) {
    const n = 21
    const ocean = ['#154867', '#1b6c86', '#2a91ab', '#4bb7c7', '#72d6d0']
    const land = ['#205758', '#35775d', '#60a86d', '#95c468', '#d5d46d']
    if (!worldPixels.has(seed))
      worldPixels.set(
        seed,
        pixels((q) => {
          for (let j = -n; j < n; j++) {
            let start = 0,
              last = null
            for (let i = -n; i < n; i++) {
              const X = (i + 0.5) / n,
                Y = (j + 0.5) / n
              const depth = 1 - X * X - Y * Y
              if (depth < 0) continue
              const z = Math.sqrt(depth),
                lat = Math.asin(Y),
                lon = Math.atan2(X, z) + seed * 0.7
              const field =
                Math.cos(4 * lat + 1.7 * lon) +
                0.8 * Math.cos(10 * lat - 6 * lon) +
                0.5 * Math.sin(14 * lon + 3.1 * lat) +
                0.3 * Math.cos(23 * lat + 17 * lon)
              const shade = Math.max(0, Math.min(4, Math.floor(2 + 2 * z - 1.75 * X - 1.2 * Y)))
              const icecap = Math.abs(Y) > 0.91 + 0.04 * Math.cos(13 * lon)
              const bands = Math.cos(20 * lat + 2.1 * Math.sin(2 * lon)) + 0.25 * Math.cos(31 * lon)
              const color = icecap
                ? ['#688fa2', '#94b8bf', '#a6d7df', '#d3f7ed', '#fffdef'][shade]
                : bands > 1.06 && shade >= 3
                  ? '#c0ece7'
                  : (field > 0.69 ? land : ocean)[shade]
              if (last !== color) {
                q(last, start, j, i - start)
                last = color
                start = i
              }
              if (i === n - 1 || (i + 1.5) ** 2 / n ** 2 + Y * Y > 1) q(color, start, j, i - start + 1)
            }
          }
        })
      )
    return o(x, y, R, '#315968', 'none', 0) + g(x, y, worldPixels.get(seed), 0, R / n)
  }
  function transit(x, y, k = 1, angle = 0) {
    return g(
      x,
      y,
      crisp(
        r(-23, -1, 46, 3, light) +
          rep(2, (j) => {
            const a = j ? 10 : -24
            return panel(a, -7, 14, 15, 'azure') + r(a + 6, -6, 1.7, 13, ice) + r(a + 2, -1, 10, 1.5, ice)
          }) +
          r(-2, -14, 4, 9, light) +
          r(-1, -16, 2, 4, sun) +
          r(-6, -14, 12, 3, ivory) +
          r(-4, -11, 8, 2, gray) +
          panel(-8, -7, 16, 16, 'ochre') +
          r(-5, -4, 10, 9, ink) +
          r(-3, -2, 6, 5, ice) +
          r(-4, 9, 8, 3, light) +
          r(-2, 12, 4, 2, honey)
      ),
      angle,
      k
    )
  }

  // Locomotive's origin is the centre of the wheelbase at rail height.
  function engine(x, y, k = 1, shade = 'jade', state = 0, angle = 0) {
    const [a, b, c, d, e] = pal(shade)
    return g(
      x,
      y,
      crisp(
        rep(2, (i) => {
          const u = i ? 21 : -37
          return (
            panel(u - 6, -14, 28, 10, 'slate') +
            wheel(u, -6, 6, 'slate') +
            wheel(u + 16, -6, 6, 'slate') +
            r(u, -7, 17, 2, '#9cb0b1') +
            r(u, -7, 3, 2, ivory) +
            r(u + 14, -7, 3, 2, ivory)
          )
        }) +
          r(-14, -11, 28, 6, ink) +
          r(-12, -9, 24, 2, edge) +
          r(-53, -16, 106, 6, ink) +
          r(-49, -16, 99, 3, '#7a9997') +
          r(-57, -13, 5, 3, ink) +
          r(51, -14, 5, 4, ink) +
          r(52, -10, 4, 3, rust) +
          r(-50, -34, 98, 20, a) +
          r(47, -28, 5, 14, a) +
          r(-48, -32, 93, 16, c) +
          r(43, -26, 7, 10, d) +
          r(-47, -31, 16, 11, b) +
          r(-46, -30, 13, 2, d) +
          r(-31, -29, 45, 9, b) +
          rep(7, (i) => r(-29 + 6 * i, -28, 3, 8, a) + r(-28 + 6 * i, -27, 2, 6, '#4a8680')) +
          r(-48, -20, 98, 3, ivory) +
          r(-48, -17, 98, 2, orange) +
          r(14, -44, 27, 18, a) +
          r(41, -39, 3, 13, a) +
          r(17, -42, 21, 14, e) +
          r(16, -40, 8, 12, a) +
          r(17, -39, 6, 9, b) +
          r(18, -38, 4, 5, '#8ed7d3') +
          r(26, -40, 14, 11, a) +
          r(27, -39, 11, 8, '#256774') +
          r(29, -39, 6, 2, '#a7e5de') +
          r(29, -37, 3, 2, '#a7e5de') +
          r(12, -46, 31, 4, ink) +
          r(14, -45, 26, 1, ice) +
          r(-42, -39, 10, 6, a) +
          r(-41, -38, 8, 2, gray) +
          r(-26, -38, 31, 6, a) +
          r(-24, -37, 26, 2, gray) +
          r(-23, -39, 22, 1, ink) +
          r(-28, -34, 35, 2, e) +
          r(-48, -26, 3, 3, peach) +
          r(45, -25, 5, 4, honey) +
          r(46, -24, 4, 2, ivory) +
          rep(3, (i) => r(14 + 6 * i, -25, 4, 3, i < state ? '#fff3a1' : a)) +
          r(36, -23, 6, 6, a) +
          r(37, -22, 4, 4, d) +
          r(38, -21, 2, 2, ivory)
      ),
      angle,
      k
    )
  }
  function elevated(y) {
    return crisp(
      rep(15, (i) => r(2 + 24 * i, y + 4, 18, 6, '#563e39') + r(3 + 24 * i, y + 5, 15, 2, '#966747')) +
        rail(0, y, 360, 7) +
        r(0, y + 10, 360, 12, '#2b4849') +
        r(0, y + 10, 360, 2, '#b9c8b1') +
        rep(18, (i) => r(i * 20 + 2, y + 14, 16, 5, '#476965') + r(i * 20 + 4, y + 15, 3, 3, '#88a89b')) +
        r(0, y + 21, 360, 2, ink)
    )
  }

  // Buffers sit at ±33. Loaded pallets are individual units of ballast.
  function carrier(x, y, units, shade, k = 1) {
    const [a, b, c, d, e] = pal(shade)
    return g(
      x,
      y,
      crisp(
        r(-33, -14, 66, 6, ink) +
          r(-30, -17, 60, 9, a) +
          r(-28, -16, 56, 5, d) +
          r(-26, -14, 52, 3, b) +
          r(-27, -10, 54, 2, edge) +
          rep(
            2,
            (i) =>
              wheel(i ? 18 : -18, -5, 5, 'slate') +
              r(i ? 30 : -33, -17, 3, 10, ink) +
              r(i ? 31 : -32, -16, 1, 7, peach)
          ) +
          rep(units, (i) => {
            const u = 10 * i - 5 * units
            return (
              r(u, -36, 10, 19, ink) +
              r(u + 1, -35, 8, 17, c) +
              r(u + 1, -35, 7, 3, e) +
              r(u + 1, -32, 2, 13, d) +
              r(u + 2, -28, 6, 3, b) +
              r(u + 3, -28, 4, 1, e)
            )
          })
      ),
      0,
      k
    )
  }
  function water(y, h = 38) {
    return crisp(
      r(0, y, 360, h, '#bce6e4') +
        r(0, y + 1, 360, 2, '#f6fbde') +
        rep(Math.floor(h * 1.3), (i) =>
          r(
            (i * 73) % 346,
            y + 4 + ((i * 17 + Math.floor(i / 6)) % (h - 6)),
            5 + (i % 9),
            1 + (i % 2),
            i % 2 ? '#fffbed' : '#7ac1c7'
          )
        )
    )
  }
  function horizon(y) {
    return crisp(
      r(0, 0, 360, y, '#d8eff0') +
        r(0, y - 55, 360, 55, '#f7f0d7') +
        r(0, y - 25, 360, 25, '#fdd8ae') +
        rep(20, (i) => {
          const dx = 2 * Math.round(Math.sqrt(100 - (i - 9.5) ** 2))
          return r(266 - dx, y - 53 + i * 2, 2 * dx, 2, '#fff9c1')
        }) +
        rep(120, (i) => {
          const h =
            2 * Math.round(6 + 3 * Math.sin(i * 0.117) + 3 * Math.cos(i * 0.241) + 1.65 * Math.cos(i * 0.667))
          return r(i * 3, y - h, 3, h, '#96bcbf')
        }) +
        rep(90, (i) => {
          const h = 2 * Math.round(4 + 2 * Math.cos(i * 0.21) + Math.cos(i * 0.38))
          return r(i * 4, y - h, 4, h, '#6f9faa')
        })
    )
  }
  function lighthouse(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        r(-18, -4, 36, 5, ink) +
          r(-13, -7, 26, 4, edge) +
          r(-9, -30, 18, 24, ink) +
          r(-7, -29, 14, 21, ivory) +
          r(3, -29, 4, 21, '#9ec5c8') +
          r(-7, -47, 14, 21, ink) +
          r(-5, -46, 10, 22, ivory) +
          r(2, -46, 3, 22, '#9ec5c8') +
          r(-7, -22, 14, 6, orange) +
          r(-5, -38, 10, 6, orange) +
          r(-2, -14, 4, 6, ink) +
          r(-2, -28, 4, 4, ink) +
          r(-12, -49, 24, 4, ink) +
          r(-8, -61, 16, 12, ink) +
          r(-5, -59, 10, 10, honey) +
          r(-3, -57, 5, 6, '#fff9c1') +
          r(-10, -62, 20, 3, ink) +
          r(-6, -65, 12, 3, ink) +
          r(-3, -68, 6, 3, ink) +
          r(-1, -74, 2, 7, ink) +
          r(1, -73, 6, 3, orange)
      ),
      0,
      k
    )
  }
  function barge(x, y, w, color = 'jade') {
    const [a, b, c, d, e] = pal(color)
    return g(
      x - w / 2,
      y,
      crisp(
        r(0, 0, w, 8, ink) +
          r(2, 2, w - 4, 3, e) +
          r(3, 8, w - 6, 5, a) +
          r(7, 13, w - 14, 4, a) +
          r(5, 7, w - 10, 4, c) +
          r(8, 11, w - 16, 3, b) +
          r(9, 14, w - 18, 2, d) +
          rep(Math.max(1, Math.floor((w - 12) / 18)), (i) => r(9 + 18 * i, 8, 4, 2, e)) +
          r(w / 2 - 2, 1, 4, 15, ink) +
          r(w / 2 - 1, 1, 2, 15, sun)
      )
    )
  }

  // Projected horizontal displacement is measured at the driver's centre.
  function sled(x, y, zero = 185, lightOn = false) {
    return (
      crisp(
        rail(12, y, 348, 10) +
          panel(13, y - 45, 17, 54, 'slate') +
          r(29, y - 28, 5, 17, ink) +
          r(31, y - 26, 4, 13, gray)
      ) +
      dash(zero, y - 53, zero, y + 20, edge) +
      spring(35, y - 19, x - 17, 6, 9) +
      crisp(
        panel(x - 18, y - 30, 36, 29, 'azure') +
          r(x - 12, y - 28, 25, 3, ice) +
          r(x - 6, y - 23, 12, 13, ink) +
          r(x - 4, y - 21, 8, 8, lightOn ? mint : sun) +
          rep(2, (j) => r(x - 12 + 19 * j, y - 6, 6, 6, edge) + r(x - 12 + 19 * j, y - 4, 5, 2, light)) +
          r(x - 1, y - 34, 2, 5, ink) +
          r(x - 3, y - 36, 6, 2, lightOn ? teal : brick)
      )
    )
  }

  function pendulumPin(x, y) {
    return (
      panel(x - 26, y - 16, 52, 13, 'slate') +
      panel(x - 8, y - 10, 16, 12, 'ochre') +
      o(x, y, 3.4, ink, ivory, 1.2)
    )
  }
  function bobAt(x, y, L, a = 0, R = 9, shade = 'ochre') {
    const [u, v] = xy(x, y, L, 90 - a)
    return l(x, y, u, v, ink, 2.1) + ball(u, v, R, shade)
  }
  function pendulumGate(x, y, on = false) {
    return (
      panel(x - 27, y + 16, 54, 10, 'slate') +
      rep(
        2,
        (j) =>
          panel(x + (j ? 15 : -26), y - 6, 12, 25, 'azure') +
          r(x + (j ? 16 : -21), y - 2, 6, 5, on ? mint : sun)
      ) +
      dash(x - 15, y, x + 15, y, on ? teal : brick, 1.75)
    )
  }

  function signalWire(x0, x1, period, fn, color = teal, weight = 2.8, dashPattern = 'none') {
    const steps = Math.max(42, Math.ceil(((x1 - x0) / period) * 52))
    return curve(fn, x0, x1, color, weight, steps, dashPattern)
  }
  function emitter(x, y, z, lit = true) {
    return crisp(
      panel(x - 18, y - 40, 29, 80, 'slate') +
        panel(x - 14, y - 36, 19, 72, 'azure') +
        r(x - 9, y - 34, 9, 68, ink) +
        r(x - 6, y - 32, 2, 64, line) +
        r(x - 1, y - 26, 2, 52, gray) +
        panel(x - 13, z - 8, 26, 16, lit ? 'ochre' : 'slate') +
        r(x - 7, z - 4, 9, 8, ink) +
        r(x - 5, z - 3, 5, 6, lit ? mint : gray) +
        r(x + 4, z - 2, 11, 4, ink) +
        r(x + 7, z - 1, 8, 2, light)
    )
  }
  function transducer(x, y, name, color, success = false) {
    return (
      crisp(
        r(x - 7, y - 9, 14, 18, ink) +
          r(x - 10, y - 6, 20, 12, ink) +
          r(x - 7, y - 6, 14, 12, color) +
          r(x - 5, y - 4, 10, 8, ink) +
          r(x - 2, y - 2, 4, 4, success ? mint : honey)
      ) + label(x, y - 16, name, color, 15)
    )
  }

  // A source marker at x0 after each translation traces a *pattern*.
  // At a fixed probe, time dependence can have the opposite sign.
  function frameWave(
    y,
    L,
    shift,
    c = teal,
    { x0 = 0, base = 0, left = 41, right = 334, cycles = 2, amplitude = 23, head = 'none', w = 2.7 } = {}
  ) {
    const x = (u) => left + ((right - left) * (u - x0)) / (L * cycles)
    const ordinate = (u) => y - amplitude * Math.sin((2 * Math.PI * (u - base - shift)) / L)
    return signalWire(x0, x0 + L * cycles, L, (u) => [x(u), ordinate(u)], c, w, head)
  }
  function phaseAxis(y, L, n = 2, c = edge) {
    return (
      arrow(35, y, 344, y, c, 1.35) +
      rep(2 * n + 1, (j) => l(41 + (293 * j) / (2 * n), y - 3, 41 + (293 * j) / (2 * n), y + 3, c, 1.2))
    )
  }

  // Sample the analytic steady-state amplitude at pixel centres. Each
  // horizontal run produces one path segment. Labels and readings use the
  // precise sensor coordinates, independent of this finite colour scale.
  const loudness = [
    '#112a47',
    '#174967',
    '#1e6883',
    '#258b98',
    '#42b8ae',
    '#8ad9b2',
    '#d5e294',
    '#ffd17b',
    '#ffac67',
  ]
  function intensityMap(x, y, nx, ny, k, response) {
    return pixels((q) => {
      for (let i = 0; i < ny; i++) {
        let last = -1,
          start = 0
        for (let j = 0; j <= nx; j++) {
          const b =
            j === nx
              ? -1
              : Math.round(8 * Math.max(0, Math.min(1, response(x + k * (j + 0.5), y + k * (i + 0.5)))))
          if (b !== last) {
            if (last >= 0) q(loudness[last], x + k * start, y + k * i, k * (j - start), k)
            last = b
            start = j
          }
        }
      }
    })
  }
  function sourceDisk(x, y, hue = sun) {
    return crisp(
      r(x - 9, y - 5, 18, 10, ink) +
        r(x - 5, y - 9, 10, 18, ink) +
        wheel(x, y, 8, 'slate') +
        r(x - 4, y - 4, 8, 8, ink) +
        r(x - 2, y - 2, 4, 4, hue)
    )
  }
  function gridKey(x, y, k = 10) {
    return rep(loudness.length, (i) => r(x + i * k, y, k, 10, loudness[i]))
  }

  // Coordinates are surface extrema. The crate is a point at its white marker.
  function slipway(x, y, L, blocks = 5) {
    return crisp(
      panel(x, y, L, 21, 'azure') +
        r(x + 2, y, L - 4, 4, '#1e454d') +
        r(x + 2, y + 1, L - 4, 2, '#f4bb7c') +
        rep(
          blocks,
          (j) =>
            r(x + 2 + ((j + 0.5) * (L - 4)) / blocks - 2, y + 7, 4, 3, '#daeff1') +
            r(x + 2 + ((j + 0.5) * (L - 4)) / blocks - 2, y + 10, 4, 2, edge)
        ) +
        rep(
          2,
          (j) =>
            panel(x + 2 + j * (L - 11), y + 5, 7, 14, 'slate') + r(x + 4 + j * (L - 11), y + 8, 3, 5, sun)
        )
    )
  }
  function dockChest(x, y, z = 1) {
    return g(
      x,
      y,
      crisp(
        panel(-15, -24, 30, 23, 'ochre') +
          r(-15, -16, 30, 4, edge) +
          rep(2, (j) => panel(-12 + j * 18, -24, 6, 23, 'sand')) +
          panel(-3, -14, 6, 6, 'slate') +
          r(-9, -3, 18, 3, ink) +
          f('M-4 -5H4L0 0Z', white)
      ),
      0,
      z
    )
  }

  // Left-hand semicircle. The centreline is the point mass trajectory.
  function sling(x, b, k) {
    const y = b - k
    const ring = (d, c, w) => arc(x, y, k + d, 90, 270, c, w)
    return (
      ring(6, '#132e3e', 10) +
      ring(7, '#558395', 6) +
      ring(3.7, '#ace0cb', 2.6) +
      rep(9, (j) =>
        g(x, y, crisp(panel(-4, k + 3, 8, 8, 'slate') + r(-2, k + 5, 4, 3, j % 2 ? sun : white)), 22.5 * j)
      ) +
      dot(x, y, 2.5, ink) +
      dash(x, y, x - k, y, edge, 1.3)
    )
  }
  function airArc(x, y, k, v, T, c = teal, d = 'none', w = 2.6) {
    return curve((t) => [x + k * v * t, y + 5 * k * t * t], 0, T, c, w, 68, d)
  }

  // Contact, deformation and restoring force.
  {
    const hanging = (x, a, b, c = teal, n = 8) => g(x, a, spring(0, 0, b - a, 7, n, c), 90)
    const hook = (x, y) =>
      rail(x - 28, y - 9, x + 28, 9) + panel(x - 8, y - 10, 16, 10, 'ochre') + bulb(x, y, 2.4, ink)
    function balance({ up, upName, mg, n, k }) {
      const body = panel(225, 91, 63, 26, 'clay') + r(234, 94, 6, 20, peach) + r(273, 94, 6, 20, peach)
      const vector = (x, a, b, c, txt, y) =>
        arrow(x, a, x, b, c, 2.9, 10) + dot(x, a, 2.5, c) + label(x, y, txt, c, 14)
      return (
        t(258, 21, '箱子受力  /  N', ink, 15) +
        body +
        (up > 0
          ? vector(234, 99, 99 - up * k, blue, upName + ' ' + up, 41)
          : t(223, 75, upName + ' 0', blue)) +
        (n > 0
          ? vector(279, 99, 99 - n * k, teal, '支持力 ' + n, 81 - n * k * 0.75)
          : t(296, 75, '支持力 0', teal)) +
        vector(257, 105, 105 + mg * k, brick, '重力 ' + mg, 124 + mg * k)
      )
    }
    fieldFigure(
      'P03-1',
      '上提弹簧，桌面还托着箱子吗',
      String.raw`箱重 $6\,\mathrm{N}$，弹簧原长 $10\,\mathrm{cm}$，劲度系数 $100\,\mathrm{N/m}$。从原长开始慢慢提上端，观察箱底。`,
      (i) => {
        const d = [0, 4, 6, 6][i],
          b = i === 3 ? 146 : 158,
          a = b - 26 - (10 + d) * 6
        return (
          rail(16, 158, 151, 11) +
          panel(26, 15, 11, 143, 'slate') +
          panel(22, a - 12, 93, 10, 'azure') +
          rep(17, (j) => r(28, j * 8 + 20, j % 3 ? 4 : 7, 1.5, ivory)) +
          hook(85, a) +
          hanging(85, a, b - 26) +
          crate(85, b, 54, 26, 'clay') +
          dim(128, a, 128, b - 26, blue) +
          label(128, (a + b - 26) / 2, 10 + d + ' cm', blue) +
          t(84, 191, '上端升高 ' + [0, 4, 6, 8][i] + ' cm', edge) +
          dash(168, 14, 168, 195, light) +
          balance({ up: d, upName: '弹力', mg: 6, n: 6 - d, k: 7.6 })
        )
      },
      [
        ['原长'],
        [
          '开始拉伸',
          String.raw`箱子还静止在桌面上。弹簧伸长 $4\,\mathrm{cm}$，向上拉力 $4\,\mathrm{N}$。还差的 $2\,\mathrm{N}$ 由桌面提供。`,
        ],
        ['恰好卸重', String.raw`伸长 $6\,\mathrm{cm}$，弹簧独自平衡重力。箱底刚好接触桌面，支持力已降到零。`],
        [
          '提离桌面',
          String.raw`再慢慢上提 $2\,\mathrm{cm}$，箱子也升高 $2\,\mathrm{cm}$。重力没变，弹簧只需保持原有的 $6\,\mathrm{cm}$ 伸长量。`,
        ],
      ],
      206
    )
    function desk(x, y) {
      return (
        rep(
          2,
          (j) =>
            panel(x - 62 + 110 * j, y + 8, 14, 40, 'slate') +
            panel(x - 64 + 110 * j, y + 40, 18, 10, 'azure') +
            r(x - 59 + 110 * j, y + 14, 2, 17, light)
        ) +
        panel(x - 63, y + 11, 126, 8, 'slate') +
        islandInk.shelf(x - 72, y, x + 72, 13)
      )
    }
    workFigure(
      'P03-1_0',
      '静放在桌面上的木箱',
      (i) => {
        if (!i)
          return (
            coast(155, 360, false) +
            pier(0, 155, 360, 16) +
            desk(180, 105) +
            crate(180, 105, 68, 46) +
            walker(66, 155, 2.5) +
            label(180, 44, '静止的木箱', ink, 15) +
            t(180, 192, '桌面和箱底接触', ink, 15)
          )
        if (i === 1)
          return (
            desk(87, 102) +
            t(86, 188, '桌面受力另画', edge) +
            dash(174, 12, 174, 186, light) +
            crate(259, 114, 68, 46) +
            arrow(259, 91, 259, 38, teal, 3, 10) +
            arrow(259, 91, 259, 144, brick, 3, 10) +
            dot(259, 91, 3, ink) +
            t(259, 27, '桌面对箱的支持力', teal) +
            t(259, 166, '地球对箱的引力', brick) +
            t(259, 188, '同一受力物体', ink)
          )
        return (
          crate(93, 99, 68, 46) +
          desk(267, 99) +
          dash(11, 99, 345, 99, gray) +
          arrow(93, 99, 93, 41, teal, 3, 11) +
          dot(93, 99, 3, teal) +
          arrow(267, 99, 267, 157, blue, 3, 11) +
          dot(267, 99, 3, blue) +
          t(93, 29, '桌面对箱的支持力', teal) +
          t(267, 179, '箱对桌面的压力', blue) +
          t(93, 133, '受力者是箱', ink) +
          t(267, 68, '受力者是桌', ink)
        )
      },
      [
        ['只看箱子', '桌面对箱向上，地球对箱向下。这两个力都作用在箱子上，使箱子保持平衡。'],
        [
          '分开接触面',
          '把接触面分开画，保留这对力。交换施力者和受力者，就得到木箱对桌面的压力，大小相等，方向相反。',
        ],
      ],
      204
    )
    workFigure(
      'P03-1_1',
      '同一轻弹簧的原长与受拉后长度',
      (i) => {
        const X = (n) => 26 + 14 * n
        if (i === 2) {
          const { X, Y, axes, trace, point } = graph({
            x1: 3.5,
            y1: 7,
            xt: [0, 1, 2, 3],
            yt: [2, 4, 6],
            bottom: 159,
            right: 272,
            xname: 'Δl (cm)',
            yname: 'F (N)',
          })
          return (
            axes +
            trace([
              [0, 0],
              [3, 6],
            ]) +
            point(3, 6) +
            label(114, 55, '斜率 2 N/cm', teal, 15) +
            t(180, 204, '2 N/cm = 200 N/m', ink)
          )
        }
        return (
          panel(13, 25, 13, 114, 'slate') +
          spring(X(0), 46, X(15), 10, 14, teal) +
          spring(X(0), 110, X(18), 10, 14, blue) +
          arrow(X(18), 110, 338, 110, brick, 2.7, 10) +
          t(311, 99, '6 N', brick, 15) +
          dot(X(18), 110, 3, blue) +
          dot(X(15), 46, 3, teal) +
          dash(X(15), 46, X(15), 154, teal) +
          dash(X(18), 110, X(18), 154, blue) +
          t(129, 25, '原长 15 cm', teal) +
          t(145, 90, '受拉后 18 cm', blue) +
          (i
            ? r(X(15), 127, 42, 26, warm) +
              dim(X(15), 140, X(18), 140, brick) +
              label(258, 78, '伸长 3 cm', brick)
            : '') +
          rule(X, 154, 0, 20, 1, [0, 5, 10, 15, 18, 20]) +
          t(321, 177, 'cm', edge, 14, 'start') +
          (i ? t(180, 205, '3 cm = 0.03 m', brick, 15) : '')
        )
      },
      [
        [
          '找形变量',
          String.raw`把两次测量的左端对齐。横坐标的差值是弹簧的伸长量，$\Delta l=18\,\mathrm{cm}-15\,\mathrm{cm}$。`,
        ],
        [
          '读斜率',
          String.raw`在弹性限度内，$F=k\Delta l$。把伸长量换成米，得 $k=6/0.03=200\,\mathrm{N/m}$。`,
        ],
      ],
      218
    )
    workFigure(
      'P03-1_2',
      '竖直弹簧两次挂码后静止的长度',
      (i) => {
        if (i === 2) {
          const { X, Y, axes, trace, point } = graph({
            x0: 0,
            x1: 17,
            y1: 3.5,
            xt: [0, 10, 12, 16],
            yt: [1, 2, 3],
            right: 278,
            xname: 'l (cm)',
            yname: 'F (N)',
          })
          return (
            axes +
            trace([
              [12, 1],
              [16, 3],
            ]) +
            trace(
              [
                [10, 0],
                [12, 1],
              ],
              brick,
              2.7,
              '5 2'
            ) +
            point(12, 1) +
            point(16, 3) +
            point(10, 0, blue) +
            arrow(119, 122, X(10) - 3, Y(0) - 3, blue) +
            label(105, 110, '零拉力点', blue) +
            t(118, 58, '每 2 cm 差 1 N', teal, 15) +
            t(180, 206, '长度轴截距为 10 cm', ink)
          )
        }
        const anchor = (x, length, m, c) =>
          hook(x, 22) +
          hanging(x, 22, 22 + 7 * length, c, 12) +
          panel(x - 18, 22 + 7 * length, 36, 8 + 6 * m, m === 1 ? 'azure' : 'clay') +
          t(x, 51 + 7 * length + 6 * m, m + ' N', c, 15) +
          dim(x - 35, 22, x - 35, 22 + 7 * length, c) +
          label(x - 35, 22 + 3.5 * length, length + ' cm', c)
        return (
          rail(22, 11, 339, 10) +
          anchor(100, 12, 1, blue) +
          anchor(285, 16, 3, brick) +
          (i
            ? dash(123, 106, 265, 106, blue) +
              dash(123, 134, 265, 134, brick) +
              r(171, 106, 27, 28, warm) +
              dim(184, 106, 184, 134, teal) +
              t(182, 91, '相差 4 cm', teal) +
              t(180, 201, '重力相差 2 N', ink)
            : t(180, 201, '同一弹簧，分别挂码', ink))
        )
      },
      [
        [
          '两次相减',
          String.raw`两次静止时，弹力大小都等于砝码重力。用 $3-1=k(0.16-0.12)$ 消去未知原长，求得 $k=50\,\mathrm{N/m}$。`,
        ],
        [
          '反推零点',
          String.raw`从 $1\,\mathrm{N}$ 对应的 $12\,\mathrm{cm}$ 往回推，少挂 $1\,\mathrm{N}$，缩短 $2\,\mathrm{cm}$。零拉力时长 $10\,\mathrm{cm}$。`,
        ],
      ],
      216
    )
    workFigure(
      'P03-1_3',
      '轻弹簧上端从原长位置缓慢升高 8 cm',
      (i) => {
        const lift = [0, 5, 8][i],
          a = 84 - 7 * lift,
          b = 168 - (i === 2 ? 21 : 0)
        return (
          rail(14, 168, 167, 10) +
          panel(14, 13, 11, 155, 'slate') +
          panel(19, a - 11, 83, 10, 'azure') +
          hook(81, a) +
          hanging(81, a, b - 30, blue, 7) +
          crate(81, b, 58, 30, 'clay') +
          label(81, b - 10, '2 kg', ink) +
          dash(111, 84, 161, 84, gray) +
          (i
            ? dim(130, a, 130, 84, blue) +
              label(139, (a + 84) / 2 + 5, lift + ' cm', blue) +
              balance({ up: 20, upName: '弹力', mg: 20, n: 0, k: 2.3 }) +
              (i === 2 ? dim(130, b, 130, 168, brick) + label(140, 162, '3 cm', brick) : '') +
              t(181, 202, '弹簧伸长保持 5 cm', edge, 15)
            : arrow(130, 84, 130, 28, brick, 2.8, 9) +
              label(143, 61, '8 cm', brick) +
              t(258, 51, '由原长开始', ink, 16) +
              t(258, 89, 'k = 400 N/m', blue, 16) +
              t(258, 123, '轻弹簧竖直', edge) +
              t(258, 151, '上端缓慢上移', edge) +
              t(180, 202, '箱子开始时静放在地面上', ink, 15))
        )
      },
      [
        [
          '支持力降为零',
          String.raw`箱子离地时，弹簧刚好拉得住 $20\,\mathrm{N}$。离地前箱子不动，上端升高量全用于拉长弹簧，需 $20/400=0.05\,\mathrm{m}$。`,
        ],
        [
          '分配位移',
          String.raw`缓慢提升，离地后弹簧仍伸长 $5\,\mathrm{cm}$。上端共升高 $8\,\mathrm{cm}$，下端与箱子共升高 $8-5=3\,\mathrm{cm}$。`,
        ],
      ],
      218
    )
    workFigure(
      'P03-1_4',
      '两轻弹簧串联挂物，静止时总伸长 9 cm',
      (i) => {
        const joint = 98
        return (
          hook(69, 20) +
          hanging(69, 20, joint, teal) +
          hanging(69, joint, 158, blue) +
          panel(61, joint - 4, 16, 8, 'ochre') +
          crate(69, 184, 46, 26, 'sand') +
          t(90, 64, '100 N/m', teal, 14, 'start') +
          t(90, 137, '200 N/m', blue, 14, 'start') +
          (!i
            ? t(251, 69, '竖直串联', ink, 16) +
              t(251, 105, '总伸长 9 cm', ink, 16) +
              t(251, 143, '挂物后静止', edge)
            : i === 1
              ? dash(80, 98, 225, 98, gray) +
                panel(230, 91, 28, 14, 'ochre') +
                arrow(244, 91, 244, 40, teal, 2.8) +
                arrow(244, 105, 244, 156, blue, 2.8) +
                t(246, 25, '单看轻接头', ink, 15) +
                t(258, 56, '上簧拉力', teal, 14, 'start') +
                t(258, 149, '下簧拉力', blue, 14, 'start') +
                t(245, 182, '两力等大', ink)
              : t(252, 35, '各段伸长量', ink, 15) +
                panel(177, 65, 108, 19, 'jade') +
                t(292, 80, '6 cm', teal, 14, 'start') +
                panel(177, 118, 54, 19, 'azure') +
                t(238, 133, '3 cm', blue, 14, 'start') +
                t(253, 174, '拉力均为 6 N', brick, 15)) +
          t(180, 209, '左图为连接示意', gray, 13)
        )
      },
      [
        ['隔离接头', '轻接头没有可计的重力。两弹簧对接头的拉力平衡，两段传递的力相等，都等于重物的重力。'],
        [
          '分段伸长',
          String.raw`同样的拉力下，$\Delta l=F/k$。两段伸长量之比为 $2:1$，上段伸长 $0.06\,\mathrm{m}$，故 $G=100\times0.06=6\,\mathrm{N}$。`,
        ],
      ],
      222
    )
  }

  {
    const shoe = (x, y) =>
      crate(x, y, 52, 29, 'ochre') +
      panel(x - 27, y - 6, 54, 6, 'slate') +
      rep(5, (j) => r(x - 22 + 10 * j, y - 2, 5, 1.7, ink))
    fieldFigure(
      'P03-2',
      '逐渐加大水平拉力，静摩擦能跟到哪一步',
      String.raw`滑块与台面间的最大静摩擦力为 $12\,\mathrm{N}$，滑动摩擦力为 $9\,\mathrm{N}$。从静止开始，没拉时没有水平运动趋势。`,
      (i) => {
        const F = [0, 8, 12, 16][i],
          mu = i === 3 ? 9 : F,
          x = i === 3 ? 126 : 101
        const { X, Y, axes, point, trace } = graph({
          x1: 17,
          y1: 13,
          xt: [0, 8, 12, 16],
          yt: [4, i === 3 ? 9 : 8, 12],
          left: 203,
          right: 321,
          xname: 'F',
          yname: 'f (N)',
          top: 54,
          bottom: 158,
        })
        return (
          rail(15, 120, 163, 9) +
          panel(29, 129, 107, 11, 'slate') +
          shoe(x, 120) +
          (F
            ? arrow(x, 89, x + F * 3, 89, brick, 2.5, 9) + arrow(x, 111, x - mu * 3, 111, teal, 2.8, 9)
            : '') +
          t(89, 37, '拉力 F = ' + F + ' N', brick, 15) +
          t(89, 62, '摩擦 f = ' + mu + ' N', teal, 15) +
          t(90, 174, ['静止', '静止', '即将滑动', '向右滑动'][i], ink, 16) +
          t(305, 21, 'F 的单位为 N', edge, 13) +
          axes +
          (F
            ? trace([
                [0, 0],
                [Math.min(12, F), Math.min(12, F)],
              ]) + point(Math.min(12, F), Math.min(12, F), teal)
            : '') +
          (i === 3
            ? trace(
                [
                  [12, 9],
                  [16, 9],
                ],
                blue
              ) + bulb(X(12), Y(9), 3.25, blue)
            : '') +
          point(F, mu, brick)
        )
      },
      [
        ['松手'],
        [
          '小力拉',
          String.raw`小力拉而未动，静摩擦力向左，大小恰好为 $8\,\mathrm{N}$。最大值只是它能达到的上限。`,
        ],
        ['刚到上限', String.raw`拉力增至 $12\,\mathrm{N}$，滑块恰好仍能静止。静摩擦力已没有增大的余地。`],
        [
          '继续加力',
          String.raw`超过上限，滑块向右滑动，摩擦力仍向左，大小改由 $\mu N$ 决定。图中空心点表示本次增力过程中该端点不取。`,
        ],
      ],
      196
    )
    function beltView(y, sign) {
      return (
        panel(48, y + 22, 13, 19, 'slate') +
        panel(299, y + 22, 13, 19, 'slate') +
        rail(25, y + 40, 334) +
        belt(41, y, 318, 26) +
        rep(9, (j) => r(52 + 30 * j + sign, y, 12, 3, honey))
      )
    }
    workFigure(
      'P03-2_0',
      '水平带面和小箱向右运动，小箱比带面慢',
      (i) => {
        if (!i)
          return (
            coast(147) +
            beltView(106, 2) +
            shoe(96, 106) +
            arrow(96, 70, 170, 70, blue, 2.8) +
            label(131, 58, '箱速', blue, 15) +
            arrow(96, 35, 247, 35, teal, 2.8) +
            label(170, 23, '带速', teal, 15) +
            t(180, 187, '地面参考系', ink, 15)
          )
        return (
          beltView(105, 2) +
          shoe(169, 105) +
          dash(169, 60, 169, 120, blue) +
          dash(248, 60, 248, 121, teal) +
          dot(169, 105, 3.6, blue) +
          dot(248, 105, 3.6, teal) +
          t(169, 55, '箱底点', blue) +
          t(248, 55, '带面点', teal) +
          arrow(248, 30, 169, 30, blue, 2.6, 9) +
          t(208, 19, '相对带向左', blue) +
          (i === 2 ? arrow(169, 98, 235, 98, brick, 3, 10) + label(255, 90, '摩擦', brick, 15) : '') +
          t(180, 184, '最初两点重合，稍后比较位置', ink)
        )
      },
      [
        [
          '跟着带面看',
          '在箱底和带面上各标一点，开始时两点重合。经过同样短的时间，带面点走得更远，箱底点落在它左边。',
        ],
        ['判断受力', '箱底相对带面向左滑，带面对箱子的滑动摩擦力就向右。这个力让箱速增大，相对速度变小。'],
      ],
      201
    )
    workFigure(
      'P03-2_1',
      '静止箱子受 12 N 的水平拉力，最大静摩擦力 18 N',
      (i) => {
        if (i === 2) {
          const { X, Y, axes, point, trace } = graph({
            x1: 19,
            y1: 19,
            xt: [0, 6, 12, 18],
            yt: [6, 12, 18],
            left: 53,
            right: 291,
            xname: 'F (N)',
            yname: 'f (N)',
            top: 45,
            bottom: 163,
          })
          return (
            axes +
            trace([
              [0, 0],
              [18, 18],
            ]) +
            point(18, 18, gray) +
            point(12, 12) +
            label(136, 59, '上限 18 N', edge, 15) +
            label(246, 110, '实际 12 N', brick, 15)
          )
        }
        return (
          rail(19, 130, 340, 11) +
          panel(34, 141, 287, 13, 'slate') +
          shoe(179, 130) +
          arrow(179, 112, 275, 112, brick, 2.9, 11) +
          dot(179, 112, 3, brick) +
          t(261, 98, '12 N', brick, 15) +
          (i ? arrow(179, 112, 83, 112, teal, 2.9, 11) + t(104, 98, '静摩擦', teal, 15) : '') +
          t(180, 42, '静止', ink, 18) +
          t(180, 65, i ? '水平方向合力为零' : '最大静摩擦力 18 N', edge, 15) +
          t(180, 184, i ? '两支箭头等长，方向相反' : '水平地面', ink)
        )
      },
      [
        ['只看水平方向', '箱子保持静止，静摩擦力向左平衡拉力。先按平衡求需要多大的静摩擦力。'],
        [
          '再查上限',
          String.raw`需要的 $12\,\mathrm{N}$ 小于上限 $18\,\mathrm{N}$，静止可维持。图中红点对应实际摩擦力大小。`,
        ],
      ],
      203
    )
    workFigure(
      'P03-2_2',
      '重 50 N 的箱子在水平地面上滑动，斜向上拉力 20 N',
      (i) => {
        const x = 137,
          y = 116,
          w = 86,
          h = 41
        if (i === 2)
          return (
            crate(165, 116, 74, 37, 'clay') +
            arrow(165, 97, 165, 172, brick, 2.6, 9) +
            arrow(151, 97, 151, 40, teal, 2.6, 9) +
            arrow(180, 97, 180, 79, blue, 2.6, 8) +
            t(165, 193, '重力 50 N', brick, 15) +
            t(135, 28, '支持力 38 N', teal, 15) +
            t(244, 71, '竖直分力 12 N', blue, 14) +
            t(280, 122, '滑动摩擦力', ink, 14) +
            t(280, 146, '9.5 N', teal, 18)
          )
        return (
          rail(20, 157, 340, 10) +
          panel(38, 167, 279, 14, 'slate') +
          crate(x, 157, w, h, 'clay') +
          dash(x, 116, 303, 116, gray) +
          (i
            ? dash(241, 38, 241, 116, blue) +
              arrow(x, 116, x, 38, blue, 2.5, 9) +
              dash(x, 38, 241, 38, gray) +
              t(83, 79, '12 N', blue, 16)
            : '') +
          arrow(x, y, 241, 38, brick, 3, 10) +
          arc(x, y, 38, -36.87, 0, brick, 1.6) +
          label(186, 107, 'θ', brick, 16) +
          label(176, 49, '20 N', brick, 16) +
          dot(x, y, 3, ink) +
          label(x, 143, '50 N', ink, 15) +
          t(284, 94, 'sin θ = 0.6', edge, 14) +
          t(180, 204, i ? '竖直方向没有加速度' : '动摩擦因数 0.25', ink, 15)
        )
      },
      [
        [
          '向上分力',
          String.raw`拉力与水平成 $\theta$ 角，向上的分量为 $20\sin\theta=12\,\mathrm{N}$，承担了部分重力。`,
        ],
        [
          '从支持力求摩擦',
          String.raw`只画竖直方向的力及分量。$N=50-12=38\,\mathrm{N}$。已知正在滑动，故 $f=\mu N=9.5\,\mathrm{N}$。`,
        ],
      ],
      218
    )
    const slopeAngle = (-Math.atan(0.75) * 180) / Math.PI
    workFigure(
      'P03-2_3',
      '斜面上的静止木块受平行斜面向上的拉力',
      (i) => {
        if (i === 2) {
          const { X, Y, axes, point, trace } = graph({
            x1: 13,
            y1: 7.5,
            y0: -7.5,
            xt: [0, 6, 12.4],
            yt: [-6.4, 6.4],
            left: 61,
            right: 293,
            xname: 'F (N)',
            yname: 'f (N)',
            top: 44,
            bottom: 174,
          })
          return (
            r(X(0), Y(6.4), X(6) - X(0), Y(0) - Y(6.4), fog) +
            r(X(6), Y(0), X(12.4) - X(6), Y(-6.4) - Y(0), warm) +
            axes +
            trace([
              [0, 6],
              [6, 0],
            ]) +
            trace(
              [
                [6, 0],
                [12.4, -6.4],
              ],
              brick
            ) +
            point(6, 0, ink) +
            point(0, 6, teal) +
            point(12.4, -6.4, brick) +
            label(251, 72, '上限 +6.4 N', teal) +
            label(126, 144, '下限 −6.4 N', brick) +
            t(249, 20, '沿斜面向上为正', ink)
          )
        }
        if (i === 1) {
          return (
            g(
              159,
              99,
              crate(0, 16, 62, 32, 'sand') +
                arrow(0, 0, 0, -64, teal, 2.5, 9) +
                arrow(0, 0, 0, 64, teal, 2.5, 9) +
                arrow(0, 0, -48, 0, blue, 2.5, 9) +
                dash(-48, 0, -48, 64, gray) +
                dash(0, 64, -48, 64, gray),
              slopeAngle
            ) +
            arrow(159, 99, 159, 179, brick, 2.7, 10) +
            dot(159, 99, 3, ink) +
            t(108, 33, '支持力 8 N', teal, 15) +
            t(240, 162, '8 N', teal, 15) +
            t(92, 135, '6 N', blue, 15) +
            t(159, 198, '重力 10 N', brick, 15) +
            t(264, 42, '重力分解', ink, 15) +
            t(265, 71, '静摩擦上限', edge, 14) +
            t(265, 94, '6.4 N', edge, 16)
          )
        }
        return (
          f('M55 186L267 27V186Z', '#d2e9e5') +
          g(
            55,
            186,
            rail(0, 0, 265) + crate(108, 0, 56, 29, 'sand') + arrow(136, -15, 228, -15, brick, 3, 11),
            slopeAngle
          ) +
          arc(55, 186, 50, slopeAngle, 0, ink, 1.6) +
          t(116, 173, 'θ', ink, 16) +
          t(226, 29, 'F', brick, 16) +
          t(66, 43, '木块重 10 N', ink, 15) +
          t(221, 137, 'sin θ = 0.6', ink) +
          t(221, 161, 'cos θ = 0.8', ink)
        )
      },
      [
        [
          '沿面与垂面',
          String.raw`重力沿面向下的分量为 $6\,\mathrm{N}$，压向斜面的分量为 $8\,\mathrm{N}$。支持力为 $8\,\mathrm{N}$，故静摩擦力大小不超过 $6.4\,\mathrm{N}$。`,
        ],
        [
          '让摩擦带正负号',
          String.raw`平衡需要 $f=6-F$。由 $|f|\le6.4$ 且 $F\ge0$ 得 $0\le F\le12.4\,\mathrm{N}$。拉力增大并越过 $6\,\mathrm{N}$ 时，摩擦由沿面向上变为沿面向下，临界点为零。`,
        ],
      ],
      214
    )
    function book(x, y) {
      return g(
        x,
        y,
        panel(-41, -37, 82, 74, 'iris') +
          crisp(
            r(-36, -35, 7, 70, plum) +
              r(-34, -34, 2, 68, '#bb88de') +
              r(-29, 28, 68, 6, ivory) +
              r(-29, 30, 64, 1, light) +
              r(-29, 33, 64, 1, light) +
              r(-15, -22, 38, 28, sun) +
              r(-13, -20, 34, 24, ivory) +
              r(-9, -15, 25, 3, edge) +
              r(-5, -7, 16, 2, edge) +
              r(-29, 23, 66, 2, plum)
          )
      )
    }
    workFigure(
      'P03-2_4',
      '两竖直夹板左右对称夹住一本重 12 N 的书',
      (i) => {
        const plates =
          panel(119, 38, 20, 119, 'slate') +
          panel(221, 38, 20, 119, 'slate') +
          rep(2, (j) => g(j ? 241 : 65, 101, panel(0, -18, 54, 35, 'azure') + wheel(28, 0, 12, 'ochre')))
        return (
          (i ? tint(0.23, plates) : plates) +
          book(180, 101) +
          (i
            ? arrow(180, 101, 180, 173, brick, 2.8, 10) +
              (i === 1
                ? arrow(180, 101, 180, 29, teal, 2.8, 10) + label(252, 49, '两侧摩擦力之和', teal)
                : arrow(139, 101, 139, 65, teal, 2.7, 9) +
                  arrow(221, 101, 221, 65, teal, 2.7, 9) +
                  t(123, 50, '6 N', teal) +
                  t(237, 50, '6 N', teal)) +
              t(180, 194, '重力 12 N', brick, 15)
            : t(180, 26, '竖直夹板', ink, 15) + t(180, 181, '书重 12 N，静止', ink, 15)) +
          (i === 1
            ? t(90, 24, '竖直方向', ink, 15)
            : arrow(i ? 49 : 12, 101, i ? 139 : 64, 101, blue, 2.9, 10) +
              arrow(i ? 311 : 348, 101, i ? 221 : 296, 101, blue, 2.9, 10) +
              t(i ? 81 : 35, 88, i ? '15 N' : '挤压', blue) +
              t(i ? 279 : 323, 88, i ? '15 N' : '挤压', blue))
        )
      },
      [
        [
          '沿竖直方向平衡',
          '书有下滑趋势，夹板两侧都能向上提供静摩擦力。静止时，两侧摩擦力之和要达到书的重力。',
        ],
        [
          '两侧都到上限',
          String.raw`两块板对书的压力大小均为 $N$，两侧的最大静摩擦力之和为 $2\times0.4N$。恰好不滑时等于 $12\,\mathrm{N}$，故每侧最小压力为 $15\,\mathrm{N}$。`,
        ],
      ],
      212
    )
  }

  {
    function signal(x, y, k = 1) {
      return g(
        x,
        y,
        tile(
          -13,
          0,
          [
            '.....00......',
            '....0220.....',
            '....0220.....',
            '...000000....',
            '..03344430...',
            '.0333333330..',
            '011111111110.',
            '.0555555550..',
            '.0544444450..',
            '.0544444450..',
            '.0544444450..',
            '.0555555550..',
            '011111111110.',
            '.0222222220..',
            '..00000000...',
          ],
          pal('ochre'),
          2
        ),
        0,
        k
      )
    }
    const anchor = (x, y) => panel(x - 9, y - 8, 18, 16, 'slate') + bulb(x, y, 3, ink)
    const theta = (Math.atan(0.75) * 180) / Math.PI
    fieldFigure(
      'P03-3',
      '调右绳的方向，怎样拉最省力',
      String.raw`固定左绳方向，灯重 $10\,\mathrm{N}$。移动右端并调绳长，结点始终静止。两根绳的拉力首尾相接，合力竖直向上。`,
      (i) => {
        const a = i * theta,
          T = [12.5, 8, 3.5][i],
          F = [7.5, 6, 7.5][i]
        const x = 300 - 4.8 * T,
          y = 157 - 6.4 * T
        const [u, v] = xy(91, 119, 94, -a)
        return (
          rail(13, 23, 68) +
          panel(36, 33, 9, 21, 'slate') +
          anchor(40, 51) +
          l(40, 51, 91, 119, teal, 2.8) +
          l(91, 119, u, v, brick, 2.8) +
          anchor(u, v) +
          l(91, 119, 91, 137, ink, 2) +
          signal(92, 135, 1.4) +
          dot(91, 119, 4, ink) +
          (i ? dash(91, 119, 185, 119, gray) + arc(91, 119, 26, -a, 0, brick) : '') +
          label(38, 86, '左绳', teal) +
          label(145, 148, '右绳', brick) +
          t(90, 201, '右端拉力 ' + F + ' N', brick, 15) +
          dash(200, 16, 200, 194, light) +
          dash(300, 157, 214, 42.33, gray) +
          (i === 1 ? g(x, y, p('M0 9H9V0', ink, 1.55), -theta) : '') +
          arrow(300, 157, x, y, teal, 2.9, 9) +
          arrow(x, y, 300, 77, brick, 2.9, 9) +
          arrow(300, 157, 300, 77, blue, 2.9, 9) +
          dot(x, y, 3.3, ink) +
          t(273, 31, '首尾相接', ink, 15) +
          label(300, 62, '10 N', blue) +
          t(273, 193, '左绳 ' + T + ' N', teal, 15)
        )
      },
      [
        ['水平拉'],
        [
          '拉到垂直',
          String.raw`绿边的方向固定，合力的终点也固定。红边是从终点到绿边所在直线的线段，垂直时最短。此时右绳拉力为 $6\,\mathrm{N}$。`,
        ],
        [
          '再向上拉',
          String.raw`右绳继续上转，左绳拉力减小，右绳拉力却从最小值回升。两绳的拉力大小不能直接相加。`,
        ],
      ],
      216
    )
    workFigure(
      'P03-3_0',
      '两个共点力分别为 4 N 和 7 N，方向可调',
      (i) => {
        const scale = 17
        const start = 80,
          center = start + scale * 7,
          min = center - scale * 4,
          max = center + scale * 4
        if (i === 2)
          return (
            o(center, 105, scale * 4, 'none', light, 2) +
            dash(start, 105, max + 12, 105, gray) +
            arrow(start, 105, center, 105, blue, 2.9, 9) +
            arrow(center, 105, center, 105 - scale * 4, teal, 2.9, 9) +
            dot(start, 105, 3.2, ink) +
            dot(min, 105, 3.2, brick) +
            dot(max, 105, 3.2, brick) +
            dim(start, 143, min, 143, brick) +
            dim(start, 184, max, 184, brick) +
            t((start + min) / 2, 136, '3 N', brick) +
            label((start + max) / 2, 204, '11 N', brick) +
            label(137, 80, '7 N', blue, 15) +
            label(235, 71, '4 N', teal, 15) +
            t(178, 22, '短箭头的终点绕圆移动', ink)
          )
        if (i === 1)
          return rep(2, (j) => {
            const y = 60 + 81 * j,
              z = j ? min : max
            return (
              t(42, y + 5, j ? '反向' : '同向', ink, 15) +
              arrow(start, y - 3, center, y - 3, blue, 2.9, 9) +
              arrow(center, y + 3, z, y + 3, teal, 2.9, 9) +
              t(111, y - 16, '7 N', blue) +
              t((center + z) / 2, y - 14, '4 N', teal) +
              arrow(start, y + 23, z, y + 23, brick, 2.9, 9) +
              t(z + 9, y + 28, j ? '3 N' : '11 N', brick, 15, 'start')
            )
          })
        return (
          o(124, 125, 80, 'none', light, 1.5) +
          arrow(124, 125, 264, 125, blue, 3, 10) +
          arrow(124, 125, 76, 61, teal, 3, 10) +
          anchor(124, 125) +
          arcArrow(124, 125, 43, -126.87, -6, brick) +
          t(45, 56, '4 N', teal, 15) +
          t(278, 114, '7 N', blue, 15) +
          label(230, 51, '夹角可调', brick, 15) +
          label(230, 181, '同一作用点', ink, 15)
        )
      },
      [
        ['先画极端位置', '把两箭头首尾相接，合力从第一支的起点指向第二支的终点。同向最长，反向最短。'],
        [
          '检查所有方向',
          String.raw`第二支箭头的终点沿圆移动，合力大小在 $|7-4|$ 到 $7+4$ 之间连续变化，含两端。$2\,\mathrm{N}$ 低于下限。`,
        ],
      ],
      216
    )
    function suspension() {
      const e = 69 * Math.sqrt(3)
      return (
        rail(25, 17, 335) +
        panel(53, 26, 253, 8, 'slate') +
        l(180 - e, 33, 180, 102, ink, 2.2) +
        l(180 + e, 33, 180, 102, ink, 2.2) +
        anchor(180 - e, 33) +
        anchor(180 + e, 33) +
        dash(180, 32, 180, 102, gray) +
        arc(180, 102, 43, -150, -90, blue) +
        arc(180, 102, 43, -90, -30, teal) +
        label(146, 55, '60°', blue) +
        label(214, 55, '60°', teal) +
        dot(180, 102, 4, ink) +
        signal(182, 102, 2.1)
      )
    }
    workFigure(
      'P03-3_1',
      '两根绳对称悬挂一盏重 60 N 的灯，每根绳与竖直方向成 60°',
      (i) => {
        if (!i) return suspension() + t(180, 195, '灯重 60 N', ink, 16)
        if (i === 1)
          return (
            dash(180, 36, 180, 105, gray) +
            rep(2, (j) => {
              const x = 180 + (j ? 1 : -1) * 43 * Math.sqrt(3),
                c = j ? teal : blue
              return (
                dash(x, 62, x, 105, c) +
                dash(180, 62, x, 62, c) +
                arrow(180, 105, x, 62, c, 3, 10) +
                arrow(180, 105, x, 105, c, 2.4, 8) +
                t(x + (j ? 9 : -9), 50, 'T', c, 15)
              )
            }) +
            arrow(180, 105, 180, 62, teal, 2.5, 9) +
            arrow(180, 105, 180, 191, brick, 2.5, 9) +
            dot(180, 105, 4, ink) +
            label(180, 47, '各 30 N', teal, 15) +
            label(239, 180, '60 N', brick, 15) +
            t(180, 22, '水平方向相消', ink, 15)
          )
        return (
          arrow(91, 141, 91 + 56 * Math.sqrt(3), 85, teal, 3, 10) +
          dash(91, 85, 91 + 56 * Math.sqrt(3), 85, gray) +
          arrow(91, 141, 91, 85, blue, 2.8, 9) +
          dot(91, 141, 3, ink) +
          arc(91, 141, 28, -90, -30, ink) +
          label(114, 104, '60°', ink) +
          label(61, 111, '30 N', blue, 15) +
          label(183, 119, '60 N', teal, 15) +
          t(176, 41, '单看右绳', ink, 16) +
          t(274, 86, '竖直分量', edge, 14) +
          t(274, 113, '占一半', edge, 15) +
          t(180, 188, 'T cos 60° = 30 N', ink, 16)
        )
      },
      [
        [
          '对称分担重力',
          '两绳的拉力等大。水平分量抵消，竖直分量合起来才与灯的重力平衡，每根绳提供 30 N 的竖直分量。',
        ],
        [
          '反求斜边',
          String.raw`角度从竖直方向量起，拉力的竖直分量为 $T\cos60^\circ$。每根绳的拉力是 $30/0.5=60\,\mathrm{N}$。`,
        ],
      ],
      210
    )
    const gauge = (x, y, a, hue, reading) =>
      g(
        x,
        y,
        crisp(r(0, -1, 13, 2, ink)) +
          panel(10, -9, 68, 18, hue) +
          crisp(
            r(17, -6, 51, 12, ivory) +
              rep(11, (j) => r(20 + 4 * j, -5, 1, j % 5 ? 4 : 7, ink)) +
              r(19 + 8 * reading, -5, 2, 10, brick)
          ) +
          panel(77, -5, 12, 10, 'slate') +
          bulb(94, 0, 5, edge),
        a
      )
    workFigure(
      'P03-3_2',
      '两只测力计垂直牵拉橡皮条结点，示数分别为 3 N 和 4 N',
      (i) => {
        const x = 128,
          y = 128,
          u = 244,
          v = 41
        return (
          l(56, 182, x, y, brick, 5) +
          l(56, 182, x, y, peach, 1.7) +
          anchor(56, 182) +
          t(56, 206, '固定端', ink) +
          (i === 2
            ? dash(x, v, u, v, gray) +
              dash(u, v, u, y, gray) +
              arrow(x, y, u, y, teal, 2.5, 9) +
              arrow(x, y, x, v, blue, 2.5, 9) +
              arrow(x, y, u, v, brick, 3, 11) +
              label(157, 72, '5 N', brick, 15) +
              label(95, 79, '3 N', blue, 15) +
              label(191, 151, '4 N', teal, 15) +
              t(272, 25, '平行四边形对角线', ink)
            : !i
              ? gauge(x, y, -90, 'azure', 3) +
                gauge(x, y, 0, 'jade', 4) +
                p('M128 112h16v16', edge, 1.7) +
                t(95, 78, '3 N', blue, 15) +
                t(180, 159, '4 N', teal, 15) +
                t(261, 71, '两次拉法', ink, 15) +
                t(261, 95, '固定端不动', edge)
              : gauge(x, y, -theta, 'clay', 5) +
                dash(x, y, 265, 25, gray) +
                label(255, 100, '一只测力计', ink, 15) +
                t(262, 126, '记录方向和示数', edge)) +
          bulb(x, y, 4.4, ink) +
          t(107, 121, 'O', ink, 15) +
          (i ? o(x, y, 10, 'none', brick, 1.4) + t(216, 192, '对准原结点 O', brick, 15) : '')
        )
      },
      [
        [
          '固定等效条件',
          '第一次标出结点 O 和两条拉线的方向。换一只测力计后，仍把结点拉到 O。橡皮条长度和方向都相同，弹力才相同。',
        ],
        [
          '比较两个矢量',
          String.raw`按同一比例画对角线，得到 $\sqrt{3^2+4^2}=5\,\mathrm{N}$。把大小和方向都与单只测力计的实测结果比较，允许实验误差。`,
        ],
      ],
      220
    )
    workFigure(
      'P03-3_3',
      '缓慢向右拉起重 12 N 的小球，目标角满足 cos θ = 0.6',
      (i) => {
        if (i === 1)
          return (
            dash(121, 22, 121, 177, gray) +
            arrow(121, 118, 49, 64, teal, 2.8, 10) +
            arrow(121, 118, 193, 118, blue, 2.8, 10) +
            arrow(121, 118, 121, 172, brick, 2.8, 10) +
            dash(49, 64, 121, 64, gray) +
            arrow(121, 118, 121, 64, teal, 2.4, 9) +
            arc(121, 118, 31, -143.13, -90, ink) +
            label(101, 83, 'θ', ink, 15) +
            dot(121, 118, 4, ink) +
            t(45, 46, 'T', teal, 16) +
            label(166, 70, 'T cos θ', teal, 15) +
            t(185, 141, '拉力', blue) +
            t(120, 193, '12 N', brick, 15) +
            t(271, 56, '目标位置', ink, 15) +
            t(271, 94, '竖直分量', edge) +
            t(271, 121, '平衡重力', edge)
          )
        if (i === 2) {
          const { X, Y, axes, point, trace } = graph({
            x1: 58,
            y1: 21,
            y0: 0,
            xt: [0, 30, 53.13],
            yt: [12, 18],
            left: 46,
            right: 299,
            xname: 'θ (°)',
            yname: 'T (N)',
            top: 41,
            bottom: 164,
          })
          const critical = (Math.acos(2 / 3) * 180) / Math.PI,
            end = 90 - theta
          const path = (a, b, c, d) =>
            curve((z) => [X(z), Y(12 / Math.cos((z * Math.PI) / 180))], a, b, c, 2.5, 60, d)
          return (
            axes +
            path(0, critical, teal) +
            path(critical, end, brick, '3 2') +
            point(critical, 18, teal) +
            point(end, 20, brick) +
            dash(X(critical), Y(18), X(critical), Y(0), teal) +
            label(145, 44, '极限 18 N', teal) +
            label(263, 25, '目标需 20 N', brick) +
            t(180, 207, '虚线段超出轻绳承受范围', ink)
          )
        }
        return (
          rail(31, 17, 147) +
          anchor(85, 30) +
          dash(85, 30, 85, 174, gray) +
          dash(85, 30, 197, 114, teal, 2) +
          arc(85, 30, 46, theta, 90, ink) +
          label(113, 92, 'θ', ink, 16) +
          tint(0.55, ball(85, 170, 12, 'azure')) +
          ball(197, 114, 12, 'clay') +
          arrow(210, 114, 292, 114, brick, 2.9, 10) +
          t(262, 102, '水平拉力', brick) +
          t(85, 201, '起点', gray) +
          t(197, 148, '目标位置', ink) +
          t(242, 34, '绳最多承受 18 N', edge, 15) +
          t(242, 62, '目标 cos θ = 0.6', edge)
        )
      },
      [
        [
          '平衡投影',
          String.raw`每个位置都近似平衡。水平力不承担重力，故 $T\cos\theta=12\,\mathrm{N}$。随角度增大，余弦减小，绳子要承受更大的拉力。`,
        ],
        [
          '核对承载力',
          String.raw`目标位置需 $12/0.6=20\,\mathrm{N}$，绳最多承受 $18\,\mathrm{N}$。在到达目标角之前，张力就已达到上限。`,
        ],
      ],
      222
    )
    workFigure(
      'P03-3_4',
      '光滑滑轮两侧绳夹角为 120°，两端静悬相同重物',
      (i) => {
        const root3 = Math.sqrt(3)
        if (i === 2) {
          const h = 78,
            u = (h * root3) / 2
          return (
            dash(180, 19, 180, 161, gray) +
            rep(2, (j) => {
              const x = 180 + (j ? u : -u)
              return (
                arrow(180, 55, x, 94, blue, 3, 10) + dash(x, 94, 180, 133, gray) + t(x, 115, '50 N', blue, 15)
              )
            }) +
            arrow(180, 55, 180, 133, brick, 3, 10) +
            arc(180, 55, 33, 30, 90, teal) +
            label(206, 90, '60°', teal, 14) +
            dot(180, 55, 4, ink) +
            t(180, 28, '水平分量相消', ink, 15) +
            label(180, 156, '合力 50 N', brick, 15) +
            t(180, 195, '每段绳贡献 25 N 的向下分量', ink)
          )
        }
        const y = 46 + (96 - 2.5) / root3 - 2.5 * root3
        return (
          rail(139, 10, 223) +
          panel(174, 20, 12, 28, 'slate') +
          pulley(180, 46, 15) +
          arc(180, 46, 15, -120, -60, teal, 2.6) +
          rep(2, (j) => {
            const s = j ? 1 : -1,
              x = 180 + s * 96,
              z = x + 10 * s
            return (
              panel(x - 6, y - 25, 12, 27, 'slate') +
              pulley(x, y, 10) +
              arc(x, y, 10, j ? -60 : -180, j ? 0 : -120, teal, 2.6) +
              l(180 + s * 7.5, 46 - 7.5 * root3, x + s * 5, y - 5 * root3, teal, 2.6) +
              l(z, y, z, 148, teal, 2.6) +
              panel(z - 20, 148, 40, 26, 'azure') +
              t(z, 196, '50 N', blue, 15) +
              (i
                ? arrow(
                    180 + s * 7.5,
                    46 - 7.5 * root3,
                    180 + s * (7.5 + 35 * root3),
                    81 - 7.5 * root3,
                    brick,
                    2.8,
                    10
                  ) + label(180 + s * 81, 52, '50 N', brick, 15)
                : t(x, 59, '导向', edge))
            )
          }) +
          arc(180, 46 - 10 * root3, 61, 30, 150, ink) +
          label(180, 113, '120°', ink, 16) +
          t(180, 161, i ? '同绳等张力' : '静止', ink, 14)
        )
      },
      [
        [
          '沿同一根绳找力',
          String.raw`重物静止，绳的拉力大小为 $50\,\mathrm{N}$。轻绳通过光滑导向装置，张力大小不变。两段绳都沿切线拉中央滑轮。`,
        ],
        [
          '沿角平分线合成',
          String.raw`把两个力移到作用线的交点。每段绳与竖直向下成 $60^\circ$，所以合力大小为 $2\times 50\cos60^\circ=50\,\mathrm{N}$，竖直向下。`,
        ],
      ],
      214
    )
  }

  {
    function magnet(x, y, j) {
      const c = j ? 'azure' : 'ochre',
        s = j ? -1 : 1
      return (
        cart(x, y, c, '', 1.35) +
        panel(x - 25, y - 49, 50, 10, 'slate') +
        (j ? panel(x - 25, y - 59, 50, 10, 'slate') : '') +
        panel(x + s * 34 - 14, y - 32, 28, 16, 'clay') +
        r(x + s * 28 - 6, y - 30, 12, 11, ice) +
        t(x, y + 41, j ? '乙 · 2 kg' : '甲 · 1 kg', ink, 15)
      )
    }
    fieldFigure(
      'P04-1',
      '磁力大小相等，加速度也相等吗',
      '水平光滑轨道上，两辆车带着磁铁，同名磁极相对，由静止同时释放。算上磁铁，乙车质量是甲车的两倍。',
      (i) => {
        return (
          rail(18, 135, 342) +
          panel(30, 145, 300, 10, 'slate') +
          magnet(118, 135, 0) +
          magnet(242, 135, 1) +
          rep(4, (j) => r(175 + 3 * j, 104 + 4 * (j % 2), 2, 9, orange)) +
          (i
            ? arrow(118, 82, 47, 82, brick, 2.9, 10) +
              arrow(242, 82, 313, 82, brick, 2.9, 10) +
              label(78, 69, '乙推甲 4 N', brick) +
              label(282, 60, '甲推乙 4 N', brick)
            : t(180, 58, '同名磁极相对', edge, 15)) +
          (i === 2
            ? arrow(118, 33, 38, 33, teal, 2.8, 10) +
              arrow(242, 33, 282, 33, teal, 2.8, 10) +
              t(80, 22, '4 m/s²', teal, 15) +
              t(264, 22, '2 m/s²', teal, 15)
            : t(180, 24, i ? '释放瞬间的磁力' : '两车均从静止开始', ink, 16)) +
          t(180, 205, ['光滑水平轨道', '力等大，方向相反', '同一时刻，甲的加速度大小是乙的两倍'][i], edge, 14)
        )
      },
      [
        ['双车释放'],
        [
          '成对的力',
          String.raw`释放瞬间乙推甲的力是 $4\,\mathrm N$，甲推乙的力也必为 $4\,\mathrm N$。它们方向相反，分别作用在两辆车上。`,
        ],
        [
          '各自加速',
          String.raw`隔离每一辆车，分别用 $a=F_{\text{合}}/m$。同一时刻，两车所受水平合力大小相等，质量小的甲车加速度更大。`,
        ],
      ],
      220
    )
    const floe = (x, y) =>
      g(
        x,
        y,
        tile(
          -18,
          -24,
          [
            '.....0000000......',
            '....054444430.....',
            '...05444433330....',
            '..0544423333230...',
            '..0442223332220...',
            '.043332222222220..',
            '.0433333322111110.',
            '03233333222112110.',
            '022333222211122210',
            '012222221111222110',
            '011111111111111110',
            '.0000000000000000.',
          ],
          pal('slate'),
          2
        ) + r(-15, -3, 29, 2, '#36526a')
      )
    const rink = () =>
      coast(115, 360, false) +
      crisp(
        r(0, 115, 360, 45, '#d7f1fb') +
          r(0, 115, 360, 2, blue) +
          r(0, 116, 360, 3, white) +
          rep(10, (j) => f('M' + (15 + 31 * j) + ' ' + (122 + ((j * 13) % 23)) + 'h26l-10 4h-26Z', ivory)) +
          p('M15 137L39 132L57 141L102 133M239 151L265 136L305 142L344 137', sea, 1.2)
      )
    workFigure(
      'P04-1_0',
      '石块向右滑行，此刻起水平力消失',
      (i) => {
        if (!i)
          return (
            rink() +
            floe(116, 115) +
            arrow(143, 101, 236, 101, blue, 2.8, 10) +
            label(202, 87, '速度', blue, 15) +
            label(180, 38, '从此刻起无水平力', ink, 16) +
            t(180, 187, '竖直方向受力平衡', edge, 15)
          )
        if (i === 1)
          return (
            rink() +
            floe(180, 115) +
            arrow(180, 103, 180, 55, teal, 2.8, 10) +
            arrow(180, 103, 180, 151, brick, 2.8, 10) +
            dot(180, 103, 3, ink) +
            label(180, 42, '支持力', teal, 15) +
            label(216, 146, '重力', brick, 15) +
            t(180, 187, '合力为零，速度怎样变化', ink, 15)
          )
        return (
          rink() +
          rep(4, (j) => {
            const x = 51 + 84 * j
            return (
              tint(0.55 + j * 0.15, floe(x, 115)) +
              arrow(x - 19, 65, x + 26, 65, blue, 2.6, 9) +
              dash(x, 120, x, 152, gray)
            )
          }) +
          label(180, 32, '每隔相同时间拍一次', ink, 15) +
          t(180, 188, '相邻位置等间距，速度向右且不变', ink, 15)
        )
      },
      [
        ['依据合力', '竖直方向的两个力平衡，水平方向再无外力。石块的合力为零，加速度也为零。'],
        ['保留原速度', '惯性使石块保持原来的速度。原先向右滑行，之后仍向右做匀速直线运动。'],
      ],
      205
    )
    workFigure(
      'P04-1_1',
      '向右运动的 2 kg 小车，左右两边拉力分别为 9 N 和 3 N',
      (i) => {
        return (
          rail(16, 132, 345) +
          cart(181, 132, 'azure', '', 1.5) +
          label(181, 111, '2 kg', ink, 15) +
          (i === 2
            ? arrow(181, 76, 109, 76, brick, 3, 11) +
              t(130, 62, '合力 6 N', brick, 15) +
              arrow(181, 37, 110, 37, teal, 2.7) +
              t(83, 42, 'a', teal, 16)
            : arrow(136, 105, 28, 105, brick, 3, 10) +
              arrow(226, 105, 262, 105, teal, 3, 10) +
              t(83, 90, i ? '−9 N' : '9 N', brick, 15) +
              t(262, 90, i ? '+3 N' : '3 N', teal, 15) +
              arrow(131, 40, 202, 40, blue, 2.8) +
              t(235, 46, '速度', blue, 15)) +
          arrow(246, 165, 318, 165, ink, 1.7, 7) +
          t(328, 170, '+', ink, 17) +
          t(
            132,
            172,
            i === 2 ? 'a = −3 m/s²' : i === 1 ? '水平合力为 −6 N' : '向右为正',
            i === 2 ? teal : ink,
            16
          ) +
          (i === 2 ? t(180, 207, '加速度向左，瞬时速度向右', ink, 14) : '')
        )
      },
      [
        [
          '给力带上方向',
          String.raw`取向右为正，右拉力为 $+3\,\mathrm N$，左拉力为 $-9\,\mathrm N$，水平合力为 $-6\,\mathrm N$。`,
        ],
        [
          '方向由合力决定',
          String.raw`由 $a=F_{\text{合}}/m$ 得 $a=-3\,\mathrm{m/s^2}$。负号表示向左，车此刻向右减速。`,
        ],
      ],
      221
    )
    workFigure(
      'P04-1_2',
      '恒定阻力下小车的两组水平牵引力与加速度数据',
      (i) => {
        const { X, Y, axes, trace, point } = graph({
          x1: 3.5,
          y1: 5.5,
          xt: i === 2 ? [0, 0.5, 1, 2, 3] : [0, 1, 2, 3],
          yt: [1, 2, 3, 4, 5],
          xname: 'F (N)',
          yname: 'a (m/s²)',
          right: 288,
        })
        return (
          axes +
          (i
            ? trace(
                [
                  [1, 1],
                  [3, 5],
                ],
                blue
              )
            : '') +
          point(1, 1) +
          point(3, 5) +
          (i === 1
            ? dash(X(1), Y(1), X(3), Y(1), teal) +
              dash(X(3), Y(1), X(3), Y(5), teal) +
              label(X(2), Y(1) + 15, '2 N', teal) +
              label(X(3) + 24, Y(3), '4 m/s²', teal) +
              t(180, 205, '斜率为质量的倒数', ink, 15)
            : i === 2
              ? trace(
                  [
                    [0.5, 0],
                    [1, 1],
                  ],
                  teal,
                  2.4,
                  '4 3'
                ) +
                point(0.5, 0, teal) +
                label(119, 76, '零加速度', teal) +
                arrow(110, 86, X(0.5), Y(0) - 7, teal, 2.4) +
                t(180, 205, '横轴截距 0.5 N', teal, 15)
              : cart(121, 75, 'slate', '', 0.8) +
                arrow(147, 64, 179, 64, teal, 2.6) +
                label(125, 98, '持续向前滑动', ink, 14) +
                t(180, 205, '横轴是力传感器读数', ink, 15))
        )
      },
      [
        [
          '两次相减',
          String.raw`向前为正，$F-f=ma$。阻力恒定，两次相减得 $(3-1)=m(5-1)$，故 $m=0.50\,\mathrm{kg}$。`,
        ],
        [
          '读截距',
          String.raw`保持滑动，若 $a=0$，牵引力就恰好平衡阻力。延长图线得到横轴截距 $0.5\,\mathrm N$。代回第一组也有 $f=1-0.5\times1=0.5\,\mathrm N$。`,
        ],
      ],
      220
    )
    workFigure(
      'P04-1_3',
      '水平光滑轨道上的小车经轻绳和轻滑轮连接悬挂物',
      (i) => {
        if (i === 2) {
          const { X, Y, axes } = graph({
            x1: 3.15,
            y1: 1.1,
            xt: [0, 1, 2, 3],
            yt: [0.25, 0.5, 0.75, 1],
            left: 54,
            right: 294,
            xname: 'm/M',
            yname: 'T/(mg)',
          })
          return (
            axes +
            curve((x) => [X(x), Y(1 / (1 + x))], 0, 3, teal, 2.9) +
            bulb(X(0), Y(1), 3.5, teal) +
            dot(X(1), Y(0.5), 3, brick) +
            label(192, 62, 'T 始终小于 mg', teal, 15) +
            label(201, 95, '等质量时只占一半', brick) +
            t(180, 207, 'm 远小于 M 时，才可近似', ink, 15)
          )
        }
        if (i === 1)
          return (
            cart(83, 116, 'jade', '', 1.35) +
            rail(20, 116, 162) +
            label(83, 96, 'M', ink, 15) +
            arrow(107, 65, 166, 65, teal, 2.7, 10) +
            t(139, 54, 'T', teal, 16) +
            arrow(45, 143, 103, 143, blue, 2.5) +
            t(122, 148, 'a', blue, 15) +
            dash(186, 18, 186, 189, light) +
            crate(258, 114, 49, 32, 'ochre') +
            arrow(258, 96, 258, 37, teal, 2.7, 10) +
            t(275, 46, 'T', teal, 16) +
            arrow(258, 96, 258, 175, brick, 2.8, 10) +
            t(283, 166, 'mg', brick, 16) +
            label(243, 103, 'm', ink, 14) +
            arrow(320, 76, 320, 134, blue, 2.5) +
            t(320, 156, 'a', blue, 15) +
            t(91, 194, 'T = Ma', ink, 16) +
            t(273, 194, 'mg − T = ma', ink, 16)
          )
        return (
          rail(12, 94, 223) +
          panel(36, 104, 175, 20, 'slate') +
          panel(197, 116, 14, 76, 'slate') +
          cart(89, 94, 'jade', '', 1.35) +
          label(89, 74, 'M', ink, 15) +
          pulley(225, 86, 16) +
          p('M124 70H225A16 16 0 0 1 241 86V153', ink, 2.3) +
          crate(241, 185, 49, 32, 'ochre', 'm') +
          t(84, 142, '水平光滑', edge) +
          t(164, 41, '轻绳', ink, 15) +
          t(270, 75, '定滑轮', edge, 14, 'start') +
          t(91, 183, '从静止释放', ink, 15)
        )
      },
      [
        [
          '分别列式',
          String.raw`轻绳不可伸长，车和悬挂物的加速度大小相同。分别取车向右、悬挂物向下为正。车受张力向右，悬挂物受重力和张力。`,
        ],
        [
          '相加消去张力',
          String.raw`两式相加得 $a=\dfrac{mg}{M+m}$，再代入 $T=Ma$。由 $\dfrac{T}{mg}=\dfrac{1}{1+m/M}$ 可知，只有 $m\ll M$ 时才可近似用 $mg$ 代替 $T$，直接替代偏大。`,
        ],
      ],
      223
    )
    workFigure(
      'P04-1_4',
      '同一粗糙轨道上小车始终右滑，等大拉力先向右再向左',
      (i) => {
        return (
          rep(2, (j) => {
            const y = 76 + 90 * j,
              s = j ? -1 : 1
            return (
              rail(20, y, 340) +
              cart(170, y, 'jade', '', 1.23) +
              label(170, y - 14, '2 kg', ink) +
              arrow(170 + s * 38, y - 22, 170 + s * 110, y - 22, brick, 2.8, 9) +
              t(170 + s * 81, y - 35, i === 2 ? '6 N' : 'F', brick, 15) +
              arrow(145, y - 48, 195, y - 48, blue, 2.5) +
              t(212, y - 43, 'v', blue, 15) +
              (i
                ? arrow(129, y - 3, 105, y - 3, teal, 2.8, 8) +
                  label(79, y - 1, i === 2 ? '2 N' : 'f', teal, 15)
                : '') +
              (i
                ? t(264, y - 1, j ? '−4 m/s²' : '+2 m/s²', ink, 14)
                : t(j ? 267 : 71, y - 10, j ? '大小 4 m/s²' : '向右 2 m/s²', ink, 14))
            )
          }) + t(180, 209, ['两次滑动方向都向右', '取向右为正，摩擦均向左', '拉力 6 N，阻力 2 N'][i], ink, 15)
        )
      },
      [
        [
          '先定摩擦方向',
          '小车仍在向右滑，摩擦力两次都向左。拉力改向左后，合力必向左，所以第二次加速度取负值。',
        ],
        [
          '联立两次方程',
          String.raw`记拉力和阻力的大小为 $F$、$f$。向右为正，$F-f=2\times2$，$-F-f=2\times(-4)$。相加得 $f=2\,\mathrm N$，再得 $F=6\,\mathrm N$。`,
        ],
      ],
      224
    )
  }

  {
    function inspector(x, y, carry = false) {
      if (!carry) return walker(x, y, 2.82)
      return g(
        x,
        y,
        tile(
          -27,
          -75,
          [
            '...11...........11...',
            '..1661.........1661..',
            '..1321..11111..1231..',
            '..1321.1766671.1231..',
            '..13211766666711231..',
            '..12211111111111221..',
            '..12211881118811221..',
            '..12211881118811221..',
            '..13211555555511231..',
            '...132115555511231...',
            '...132211111112231...',
            '....1223776773221....',
            '.....13333733331.....',
            '......123373321......',
            '......122333221......',
            '......122233221......',
            '......177111771......',
            '......111111111......',
            '......122212221......',
            '......122212221......',
            '......122111221......',
            '......1231.1321......',
            '......1231.1321......',
            '......1221.1221......',
            '......1111.1111......',
            '......1221.1221......',
            '......1221.1221......',
            '.....11111.11111.....',
            '.....12221.12221.....',
            '.....11111.11111.....',
          ],
          [white, ink, '#176863', '#33a489', teal, '#ffbd80', honey, sun, '#a6e7f0'],
          2.5
        ) + crate(-1, -75, 53, 28, 'ochre')
      )
    }
    function lift(x, load, reading, release = false) {
      return g(
        x,
        0,
        crisp(
          r(-65, 15, 130, 145, '#d9ebee') +
            r(-65, 15, 130, 22, '#acc5c6') +
            r(-47, 38, 94, 122, '#f0f6ee') +
            r(-43, 24, 86, 13, edge) +
            r(-37, 27, 74, 9, ivory) +
            rep(
              2,
              (j) =>
                panel(j ? 49 : -64, 16, 15, 146, 'slate') +
                rep(9, (k) => r(j ? 54 : -60, k * 15 + 23, 6, 4, k === 4 ? sun : '#b4d3d3'))
            ) +
            (release ? '' : r(-7, 0, 14, 16, ink) + r(-3, 0, 4, 14, light))
        ) +
          panel(-67, 10, 134, 12, 'azure') +
          panel(-67, 159, 134, 14, 'slate') +
          panel(-38, 151, 76, 9, 'jade') +
          panel(-42, 146, 84, 7, 'slate') +
          load +
          panel(-42, 171, 84, 25, 'slate') +
          r(-37, 175, 74, 16, '#1a353a') +
          t(0, 188, reading, '#baffc3', 14)
      )
    }
    function vertical(x, y, G, N, k) {
      const m = N - G
      return (
        dot(x, y, 3.6, ink) +
        arrow(x, y, x, y + G * k, brick, 2.8, 10) +
        t(x + 12, y + G * k, G + ' N', brick, 14, 'start') +
        (N
          ? arrow(x, y, x, y - N * k, teal, 2.8, 10) +
            label(x + 12, y - N * k + 8, N + ' N', teal, 14, 'start')
          : t(x, y - 19, '无支持力', teal, 14)) +
        (m ? arrow(x - 40, y, x - 40, y - m * k, blue, 2.5, 8) : dot(x - 40, y, 2.5, blue))
      )
    }
    fieldFigure(
      'P04-2',
      '同一位乘客，换四段加速度',
      String.raw`乘客质量 $50\,\mathrm{kg}$，秤以牛为单位。向上为正，取 $g=10\,\mathrm{m/s^2}$。电梯匀速时，乘客没有加速度，支持力与重力等大。`,
      (i) => {
        const a = [0, 2, -3, -10][i],
          N = 50 * (10 + a)
        return (
          lift(82, inspector(0, 146), N + ' N', i === 3) +
          t(260, 24, 'a = ' + sign(a) + ' m/s²', ink, 15) +
          vertical(250, 107, 500, N, 0.102) +
          t(253, 195, '合力 ' + sign(50 * a) + ' N', blue, 15) +
          t(182, 224, '绿为支持力，橙为重力，蓝为合力', edge, 14)
        )
      },
      [
        ['匀速'],
        [
          '加速度向上',
          String.raw`隔离乘客，由 $N-mg=ma$ 得 $N=600\,\mathrm N$。乘客对秤的压力比重力大，叫作超重。乘客既可能上升加速，也可能下降减速。`,
        ],
        [
          '加速度向下',
          String.raw`若 $a=-3\,\mathrm{m/s^2}$，则 $N=350\,\mathrm N$，小于重力，叫作失重。速度方向本身不能决定秤的读数。`,
        ],
        [
          '自由下落',
          String.raw`自由下落时 $a=-g$，重力独自提供加速度。支持力为零，秤无示数，此时完全失重，重力仍是 $500\,\mathrm N$。`,
        ],
      ],
      239
    )
    workFigure(
      'P04-2_0',
      '电梯向下运动并逐渐停住，乘客站在秤上',
      (i) => {
        if (i === 2)
          return (
            lift(82, inspector(0, 146), '超重') +
            dot(244, 108, 4, ink) +
            arrow(244, 108, 244, 43, teal, 3, 10) +
            arrow(244, 108, 244, 155, brick, 3, 10) +
            t(259, 48, '支持力', teal, 15, 'start') +
            t(259, 155, '重力', brick, 15, 'start') +
            arrow(196, 136, 196, 85, blue, 2.7) +
            t(196, 72, 'a', blue, 15) +
            t(261, 195, '读数增大', ink, 16)
          )
        return (
          lift(82, inspector(0, 146), '?') +
          rep(3, (j) => {
            const x = 199 + j * 58
            return (
              t(x, 36, ['较早', '稍后', '停止'][j], edge, 14) +
              (j < 2
                ? arrow(x, 64, x, j ? 108 : 152, blue, 2.8, 10) +
                  dot(x, 64, 3, ink) +
                  t(x + 11, 90, 'v', blue, 14)
                : t(x, 69, 'v = 0', blue, 14))
            )
          }) +
          (i ? arrow(305, 157, 305, 92, brick, 2.8, 10) + label(319, 128, 'a', brick, 15) : '') +
          t(259, 193, i ? '加速度竖直向上' : '速度向下且减小', i ? brick : ink, 15)
        )
      },
      [
        ['先判加速度', '向下的速度减至零，速度变化量向上，加速度也向上。此处箭头表示变化趋势。'],
        ['再判支持力', '乘客合力向上，秤的支持力大于重力。乘客对秤的压力也大于静止时，所以秤示数增大。'],
      ],
      213
    )
    workFigure(
      'P04-2_1',
      '光滑地面上两箱相靠，左箱受向右的 15 N 推力',
      (i) => {
        const single = i === 2
        return (
          rail(16, 134, 345, 10) +
          panel(31, 144, 298, 10, 'slate') +
          tint(single ? 0.26 : 1, crate(136, 134, 64, 42, 'ochre') + label(136, 119, '2 kg', ink, 15)) +
          crate(206, 134, 76, 48, 'azure') +
          label(206, 118, '3 kg', ink, 15) +
          (single
            ? arrow(168, 100, 258, 100, teal, 2.7, 9) +
              label(284, 89, '9 N', teal, 15) +
              t(205, 68, '只看乙', teal, 15)
            : arrow(13, 109, 101, 109, brick, 2.8, 9) +
              t(54, 96, '15 N', brick, 15) +
              (i
                ? p('M96 78H252V136H96Z', edge, 1.8, 'none', '5 3')
                : t(136, 75, '甲', ink, 15) + t(206, 69, '乙', ink, 15))) +
          (i
            ? arrow(121, 39, 213, 39, blue, 2.7) + t(256, 45, '3 m/s²', blue, 15)
            : t(180, 31, '两箱一起运动', ink, 15)) +
          t(180, 189, ['光滑水平面', '整体质量 5 kg', '甲的推力给乙提供水平合力'][i], ink, 15)
        )
      },
      [
        [
          '先看整体',
          String.raw`甲和乙的相互作用力在整体内抵消。共同的加速度为 $a=\dfrac{15}{2+3}=3\,\mathrm{m/s^2}$，方向向右。`,
        ],
        [
          '再隔离乙',
          String.raw`乙在水平方向仅受甲的推力。要让它与甲一起加速，需要 $F_{\text{甲对乙}}=3\times3=9\,\mathrm N$。`,
        ],
      ],
      205
    )
    workFigure(
      'P04-2_2',
      '2 kg 和 3 kg 两球用轻绳竖直相连，上球受向上 60 N 的力',
      (i) => {
        const x = 87
        return (
          l(x, 82, x, 161, ink, 2.3) +
          ball(x, 82, 17, 'ochre') +
          ball(x, 161, 20, 'azure') +
          label(35, 87, '甲', ink, 16) +
          label(35, 166, '乙', ink, 16) +
          t(119, 87, '2 kg', edge, 15, 'start') +
          t(119, 166, '3 kg', edge, 15, 'start') +
          arrow(x, 65, x, 16, teal, 2.7, 9) +
          t(119, 44, '60 N', teal, 15, 'start') +
          (i
            ? p(i === 1 ? 'M58 58H112V187H58Z' : 'M61 136H113V187H61Z', gray, 1.8, 'none', '5 3') +
              vertical(260, 110, i === 1 ? 50 : 30, i === 1 ? 60 : 36, i === 1 ? 1.08 : 1.8) +
              t(254, 23, i === 1 ? '两球整体' : '只看乙球', ink, 15) +
              t(240, 201, i === 1 ? '合力向上 10 N' : '向上张力 36 N', blue, 15)
            : t(255, 82, '绳始终绷紧', ink, 16) + t(255, 117, 'g = 10 m/s²', edge, 15))
        )
      },
      [
        [
          '共同加速',
          String.raw`甲乙的总重力为 $50\,\mathrm N$。整体受到向上的合力为 $60-50=10\,\mathrm N$，故共同加速度为 $2\,\mathrm{m/s^2}$。`,
        ],
        [
          '求绳张力',
          String.raw`乙球向上的合力由张力与重力的差提供。$T-30=3\times2$，所以 $T=36\,\mathrm N$。`,
        ],
      ],
      219
    )
    workFigure(
      'P04-2_3',
      '50 kg 乘客站在电梯秤上托着 10 kg 箱子，秤显示 480 N',
      (i) => {
        return (
          lift(82, inspector(0, 146, true), '480 N') +
          (!i
            ? t(248, 56, '箱子 10 kg', edge, 15) +
              t(248, 100, '乘客 50 kg', edge, 15) +
              t(248, 145, '与电梯相对静止', ink, 15) +
              t(248, 186, 'g = 10 m/s²', edge, 15)
            : p(i === 1 ? 'M50 39H114V146H50Z' : 'M50 39H114V73H50Z', blue, 1.7, 'none', '4 3') +
              t(254, 25, i === 1 ? '人和箱子' : '只看箱子', ink, 16) +
              vertical(244, 105, i === 1 ? 600 : 100, i === 1 ? 480 : 80, i === 1 ? 0.108 : 0.648) +
              t(247, 196, i === 1 ? '合力向下 120 N' : '手的支持力 80 N', blue, 15))
        )
      },
      [
        [
          '秤承受整组压力',
          String.raw`以人与箱为整体，手与箱之间的力为内力。取向上为正，$480-600=60a$，得 $a=-2\,\mathrm{m/s^2}$。`,
        ],
        [
          '重画箱子受力',
          String.raw`箱子的加速度同样向下。向上为正，手的支持力满足 $N-100=10\times(-2)$，所以 $N=80\,\mathrm N$。`,
        ],
      ],
      213
    )
    workFigure(
      'P04-2_4',
      '电梯内上下两箱质量为 3 kg 和 2 kg，底部传感器显示 65 N',
      (i) => {
        const key = i === 1
        return (
          lift(
            82,
            crate(0, 146, 78, 44, 'azure') +
              crate(0, 102, 52, 42, 'ochre') +
              label(0, 129, '2 kg', ink, 14) +
              label(0, 87, '3 kg', ink, 14),
            '65 N'
          ) +
          (!i
            ? t(253, 61, '箱子相互叠放', edge, 15) +
              t(253, 103, '均随电梯运动', ink, 15) +
              t(253, 146, '压力传感器', edge, 15) +
              arrow(229, 158, 123, 153, edge, 1.6, 7)
            : p(key ? 'M38 55H126V147H38Z' : 'M51 55H113V103H51Z', blue, 1.7, 'none', '4 3') +
              t(253, 26, key ? '两箱整体' : '上面的小箱', ink, 16) +
              rep(
                5,
                (j) =>
                  panel(170 + j * 33, 77, 31, 30, j < 3 ? 'ochre' : 'azure') +
                  t(186 + j * 33, 127, '1 kg', edge, 13)
              ) +
              t(253, 51, key ? '5 kg' : '取其中 3 kg', edge, 14) +
              dim(170, 139, key ? 333 : 267, 139, teal) +
              t(key ? 250 : 219, 164, key ? '65 N' : '39 N', teal, 16) +
              t(250, 196, '每千克对应 13 N', edge, 14))
        )
      },
      [
        [
          '先算每千克的支持力',
          String.raw`两箱一起运动，压力传感器托起总质量 $5\,\mathrm{kg}$。由 $65=5(g+a)$ 得 $g+a=13\,\mathrm{N/kg}$，不必另取 $g$。`,
        ],
        [
          '隔离上箱',
          String.raw`小箱与整体有相同的 $g+a$。大箱对它的支持力为 $3\times13=39\,\mathrm N$，小箱对大箱的压力大小相同。`,
        ],
      ],
      212
    )
  }

  {
    function board(x, y, w) {
      return (
        islandInk.shelf(x, y, x + w, 22) +
        rep(2, (j) => panel(x + (j ? w - 13 : 3), y + 2, 10, 17, 'slate')) +
        r(x, y, 4, 22, teal) +
        r(x + w - 4, y, 4, 22, brick)
      )
    }
    function beam({ x = 52, y = 132, w = 201, m = '', M = '', z = x + w * 0.47 } = {}) {
      return (
        rail(15, y + 22, 345) +
        board(x, y, w) +
        crate(z, y, 61, 32, 'azure') +
        (m ? label(z, y - 11, m, ink, 14) : '') +
        (M ? label(x + w / 2, y + 16, M, ink, 14) : '')
      )
    }
    fieldFigure(
      'P04-4',
      '能否滑出，要盯住板上的起点',
      String.raw`质量 $2\,\mathrm{kg}$ 的质点从左端以 $6\,\mathrm{m/s}$ 滑上静止的板，板长 $7\,\mathrm m$、质量 $4\,\mathrm{kg}$，地面光滑，滑动摩擦力 $4\,\mathrm N$。绿边随板向右移动。`,
      (i) => {
        const t1 = Math.min(2, i),
          u = 6 - 2 * t1,
          v = t1
        const X = (d) => 31 + 25 * d
        const x = X(0.5 * t1 * t1 + (i > 2 ? 2 : 0)),
          z = X(6 * t1 - t1 * t1 + (i > 2 ? 2 : 0))
        return (
          t(28, 24, i + ' s', edge, 16) +
          t(189, 24, ['开始滑上', '块比板快', '刚好共速', '一起匀速'][i], ink, 16) +
          rail(14, 126, 344) +
          board(x, 104, 175) +
          ball(z, 93, 11, 'ochre') +
          arrow(z, 72, z + u * 17, 72, blue, 2.7, 9) +
          t(z + u * 8.5, 60, u + ' m/s', blue, 15) +
          (v ? arrow(x + 62, 115, x + 62 + v * 17, 115, teal, 2.8) : '') +
          label(x + 121, 120, v + ' m/s', teal) +
          dash(x, 103, x, 179, teal) +
          dash(z, 107, z, 179, blue) +
          (i
            ? dim(x, 155, z, 155, brick) + label((x + z) / 2, 160, fmt((z - x) / 25) + ' m', brick, 15)
            : '') +
          rule(X, 181, 0, 12, 1, [0, 2, 4, 6, 8, 10, 12]) +
          t(348, 203, 'm', edge, 14) +
          t(180, 229, '下方刻度相对地面固定', ink, 14)
        )
      },
      [
        ['滑上'],
        [
          '1 秒',
          String.raw`滑动时，块向右减速，板向右加速，加速度依次为 $-2$ 和 $1\,\mathrm{m/s^2}$。块走 $5\,\mathrm m$，板走 $0.5\,\mathrm m$，块在板上前进 $4.5\,\mathrm m$。`,
        ],
        [
          '2 秒',
          String.raw`此刻两速度都为 $2\,\mathrm{m/s}$。块对地走了 $8\,\mathrm m$，板也前进了 $2\,\mathrm m$，相对位移只有 $6\,\mathrm m$，尚未滑出。`,
        ],
        [
          '3 秒',
          String.raw`共速后没有其他水平力，不需要摩擦就能一起匀速。相对位移保持 $6\,\mathrm m$，离板的右端一直还有 $1\,\mathrm m$。`,
        ],
      ],
      243
    )
    workFigure(
      'P04-4_0',
      '光滑地面上向右拉板，板与上块一起向右加速',
      (i) => {
        return (
          (i === 2 ? tint(0.25, beam()) + crate(146, 132, 61, 32, 'azure') : beam()) +
          (i !== 2 ? arrow(253, 143, 329, 143, brick, 2.8, 10) + t(297, 127, '拉力', brick, 15) : '') +
          (i === 1
            ? dash(146, 92, 146, 148, gray) +
              arrow(146, 88, 86, 88, blue, 2.6, 9) +
              t(108, 75, '相对板', blue, 14)
            : i === 2
              ? arrow(146, 122, 213, 122, teal, 3, 10) + label(232, 106, '静摩擦力', teal, 15)
              : '') +
          arrow(110, 39, 193, 39, blue, 2.7) +
          t(227, 45, i === 1 ? '板的 a' : 'a', blue, 16) +
          t(
            180,
            193,
            ['块和板相对静止', '假想接触面无摩擦，上块会落后', '上块的水平合力必须向右'][i],
            ink,
            15
          )
        )
      },
      [
        [
          '假想去掉摩擦',
          '地面光滑，若板与块之间也无摩擦，拉力只会使板向右加速。上块相对板有向左运动的趋势。',
        ],
        [
          '只看上块',
          '实际没有相对滑动。为使上块获得向右的加速度，板必须施加向右的静摩擦力，这正好阻碍上块相对板向左滑动的趋势。',
        ],
      ],
      211
    )
    workFigure(
      'P04-4_1',
      '3 kg 板上放 1 kg 小块，只拉下板，最大静摩擦力 2 N',
      (i) => {
        if (i === 2) {
          const { X, Y, axes, trace, point } = graph({
            x1: 10,
            y1: 3,
            xt: [0, 2, 4, 6, 8, 10],
            yt: [1, 2, 3],
            xname: 'F (N)',
            yname: '所需静摩擦力 (N)',
            right: 290,
          })
          return (
            axes +
            trace(
              [
                [0, 0],
                [8, 2],
              ],
              teal
            ) +
            trace(
              [
                [8, 2],
                [10, 2.5],
              ],
              gray,
              2,
              '3 3'
            ) +
            dash(X(0), Y(2), X(10), Y(2), brick, 1.8) +
            point(8, 2) +
            dash(X(8), Y(2), X(8), Y(0), brick, 1.8) +
            label(137, 67, '上限 2 N', brick, 15) +
            label(267, 120, '8 N', brick, 15) +
            t(180, 205, '越过交点就不能再共同加速', ink, 14)
          )
        }
        return (
          beam({ m: '1 kg', M: '3 kg' }) +
          (i ? '' : arrow(253, 143, 327, 143, brick, 2.8) + t(291, 127, 'F', brick, 16)) +
          (i
            ? arrow(147, 91, 211, 91, teal, 2.8) +
              label(190, 76, '2 N', teal, 15) +
              arrow(115, 35, 179, 35, blue, 2.7) +
              t(232, 41, '2 m/s²', blue, 15)
            : t(181, 58, '最大静摩擦力 2 N', ink, 15)) +
          t(180, 198, i ? '先看仅靠摩擦加速的上块' : '光滑水平地面', ink, 15)
        )
      },
      [
        [
          '上块给出上限',
          String.raw`上块的唯一水平力是静摩擦力。它的加速度最多为 $2/1=2\,\mathrm{m/s^2}$，这也是整体一起运动的加速度上限。`,
        ],
        [
          '整体求拉力',
          String.raw`地面不提供水平力，$F=(3+1)a$。临界时两者仍有共同加速度，代入得 $F_{\max}=4\times2=8\,\mathrm N$。`,
        ],
      ],
      220
    )
    workFigure(
      'P04-4_2',
      '8 N 恒力水平拉动上块，块与板间滑动摩擦力为 3 N',
      (i) => {
        if (i === 2) {
          const X = (n) => 68 + 85 * n
          return (
            rail(19, 137, 340) +
            board(X(0.5) - 43, 115, 254) +
            r(X(0.5) - 2, 115, 4, 22, teal) +
            crate(X(2.5), 115, 44, 27, 'azure') +
            dash(X(0), 49, X(0), 164, gray) +
            dash(X(0.5), 94, X(0.5), 164, teal) +
            dash(X(2.5), 53, X(2.5), 164, blue) +
            dim(X(0), 54, X(2.5), 54, blue) +
            t(177, 39, '块走 2.5 m', blue, 15) +
            dim(X(0), 86, X(0.5), 86, teal) +
            t(69, 110, '0.5 m', teal, 14) +
            dim(X(0.5), 159, X(2.5), 159, brick) +
            t(195, 183, '相对移动 2 m', brick, 15) +
            t(180, 208, '板内绿标和块中心起初对齐', edge, 14)
          )
        }
        if (i === 1)
          return (
            crate(161, 69, 58, 30, 'azure') +
            board(70, 122, 182) +
            arrow(190, 54, 294, 54, brick, 2.9, 9) +
            t(254, 40, '8 N', brick, 15) +
            arrow(132, 54, 93, 54, teal, 2.9, 9) +
            t(108, 40, '3 N', teal, 15) +
            arrow(161, 113, 200, 113, teal, 2.9, 9) +
            t(222, 118, '3 N', teal, 15) +
            t(164, 90, '块 · 5 m/s²', blue, 15) +
            t(164, 170, '板 · 1 m/s²', blue, 15) +
            t(180, 206, '两者都向右加速', ink, 15)
          )
        return (
          beam({ m: '1 kg', M: '3 kg' }) +
          arrow(179, 114, 286, 114, brick, 2.8, 10) +
          t(245, 96, '8 N', brick, 15) +
          t(180, 40, '两者都从静止开始', ink, 16) +
          t(180, 72, '滑动摩擦力 3 N', teal, 15) +
          t(180, 199, '光滑水平面', ink, 15)
        )
      },
      [
        [
          '滑动后分开算',
          String.raw`取向右为正。上块受摩擦力向左，$a_{\text{块}}=(8-3)/1=5\,\mathrm{m/s^2}$。板受摩擦力向右，$a_{\text{板}}=3/3=1\,\mathrm{m/s^2}$。`,
        ],
        [
          '同一秒的位移相减',
          String.raw`由 $x=\tfrac12at^2$ 得到两段对地位移。跟着板看，块只前进了 $\Delta x=2.5-0.5=2\,\mathrm m$。`,
        ],
      ],
      223
    )
    workFigure(
      'P04-4_3',
      '1 kg 小块以 4 m/s 滑上静止的 3 kg 板，动摩擦因数 0.3',
      (i) => {
        if (!i)
          return (
            rail(15, 152, 345) +
            board(69, 130, 213) +
            label(178, 147, '3 kg', ink, 15) +
            ball(69, 119, 11, 'ochre') +
            t(69, 94, '1 kg', ink, 15) +
            arrow(81, 119, 191, 119, blue, 2.8, 9) +
            t(141, 103, '4 m/s', blue, 15) +
            t(184, 32, '块视为质点', ink, 15) +
            t(243, 70, 'μ = 0.3', teal, 15) +
            t(180, 195, '板原来静止，地面光滑', ink, 15)
          )
        const { X, Y, axes, point, trace, fill } = graph({
          x1: 1.45,
          y1: 4.3,
          xt: [0, 0.5, 1],
          yt: [1, 2, 3, 4],
          right: 294,
        })
        return (
          (i === 2
            ? fill(
                [
                  [0, 4],
                  [1, 1],
                  [0, 0],
                ],
                '#ffdda9'
              )
            : '') +
          axes +
          trace(
            [
              [0, 4],
              [1, 1],
            ],
            blue
          ) +
          trace(
            [
              [0, 0],
              [1, 1],
            ],
            teal
          ) +
          point(1, 1) +
          dash(X(1), Y(1), X(1), Y(0), gray) +
          (i === 2
            ? trace(
                [
                  [1, 1],
                  [1.4, 1],
                ],
                plum
              ) +
              label(102, 111, '2 m', brick, 16) +
              label(268, 111, '共同匀速', plum, 14)
            : '') +
          label(165, 69, '块', blue, 15) +
          label(117, 142, '板', teal, 15) +
          t(180, 209, i === 1 ? '交点为 1 s、1 m/s' : '两条线所围的面积是相对位移', ink, 15)
        )
      },
      [
        [
          '同速时刻',
          String.raw`摩擦力大小为 $3\,\mathrm N$，块和板的加速度分别为 $-3$、$+1\,\mathrm{m/s^2}$。令两速度相等，$4-3t=t$，故 $1\,\mathrm s$ 后共速，速度为 $1\,\mathrm{m/s}$。`,
        ],
        [
          '板长取决于面积差',
          String.raw`块和板分别走了 $2.5\,\mathrm m$ 和 $0.5\,\mathrm m$，相对位移是 $2\,\mathrm m$，恰为最小板长。之后不需要摩擦，二者就能保持共同速度。`,
        ],
      ],
      222
    )
    workFigure(
      'P04-4_4',
      '光滑地面上板块一起向右运动，突然向左拉板，刚要相对滑动',
      (i) => {
        return (
          beam({ x: 101, z: 208, m: '1 kg', M: '2 kg' }) +
          arrow(101, 143, i === 2 ? 11 : 32, 143, brick, 2.8, 10) +
          t(62, 130, i === 2 ? '12 N' : 'F', brick, 15) +
          arrow(139, 35, 228, 35, blue, 2.6) +
          t(257, 41, '初速度', blue, 14) +
          (i
            ? arrow(176, 116, 146, 116, teal, 2.7) +
              label(125, 120, '4 N', teal, 14) +
              arrow(235, 77, 168, 77, teal, 2.7) +
              label(263, 82, '4 m/s²', teal, 14)
            : t(182, 75, '最大静摩擦力 4 N', edge, 15)) +
          (i === 2 ? p('M96 92H307V155H96Z', gray, 1.7, 'none', '5 3') : '') +
          t(180, 199, ['下板受力向左', '上块受摩擦，加速度向左', '整体向右运动，加速度向左'][i], ink, 15)
        )
      },
      [
        [
          '临界处还没滑',
          String.raw`下板有相对上块向左滑动的趋势。上块受向左的最大静摩擦力 $4\,\mathrm N$，所以两者向左的共同加速度大小为 $4\,\mathrm{m/s^2}$。`,
        ],
        [
          '整体加速度向左',
          String.raw`对整体，水平方向只有向左的恒力。大小为 $(2+1)\times4=12\,\mathrm N$。初速度向右并不妨碍加速度向左。`,
        ],
      ],
      218
    )
  }

  {
    function ferry(x, y, deg = 0, k = 0.9) {
      return g(
        x,
        y,
        tile(
          -12,
          -19,
          [
            '.....00.....',
            '....0440....',
            '...044440...',
            '..04433440..',
            '..04333340..',
            '.0435335340.',
            '.0422222240.',
            '.0415555140.',
            '.0412222140.',
            '.0412222140.',
            '.0411111140.',
            '.0435555340.',
            '.0434334340.',
            '.0434334340.',
            '.0433333340.',
            '..04400440..',
            '..00000000..',
            '...10..01...',
            '...11..11...',
          ],
          [ink, edge, '#419ec2', orange, ivory, sun],
          2
        ),
        deg,
        k
      )
    }
    function stream(x, y, w, h, c = '#a2dcd8') {
      return crisp(
        r(x, y, w, h, c) +
          rep(Math.floor((w * h) / 630), (j) =>
            r(
              x + 3 + ((j * 41) % (w - 24)),
              y + 4 + ((j * 31) % (h - 8)),
              4 + ((j * 23) % 16),
              j % 2 ? 1 : 2,
              j % 3 ? '#d6f5ee' : '#83c4cb'
            )
          )
      )
    }
    const dock = (x, y) =>
      panel(x - 25, y, 50, 14, 'sand') + rep(4, (i) => r(x - 21 + 11 * i, y + 1, 3, 11, i % 2 ? peach : edge))
    fieldFigure(
      'P05-1',
      '从岸上看船，比较船头与航迹',
      String.raw`河宽 $60\,\mathrm m$，水速 $3\,\mathrm{m/s}$，船对水速率 $5\,\mathrm{m/s}$。船头垂直河岸时过河最快，$12\,\mathrm s$ 到达，但会向下游漂移 $36\,\mathrm m$。`,
      (i) => {
        const a = [0, 3, 4][i],
          b = [5, 4, 3][i]
        const dx = (60 * (3 - a)) / b,
          x = 79,
          y = 166,
          u = 274,
          v = 146
        return (
          rail(10, 42, 176) +
          stream(10, 52, 166, 114) +
          rail(10, y, 176) +
          dock(x, y) +
          dock(x, 38) +
          dash(x, y, x, 52, teal) +
          arrow(107, 144, 154, 144, blue, 2.2) +
          dash(x, y, x + dx * 1.9, 52, brick, 2) +
          bulb(x + dx * 1.9, 52, 4.5, brick) +
          ferry(x + dx * 0.95, 109, (-Math.asin(a / 5) * 180) / Math.PI) +
          t(93, 25, '相对岸的轨迹', ink, 15) +
          t(95, 202, ['向右 36 m', '在正对岸', '向左 20 m'][i], brick, 15) +
          t(270, 25, '速度合成', ink, 15) +
          t(265, 50, '船对水', teal) +
          t(328, 50, '水流', blue) +
          arrow(u, v, u - 14 * a, v - 14 * b, teal, 2.8, 9) +
          arrow(u - 14 * a, v - 14 * b, u + 14 * (3 - a), v - 14 * b, blue, 2.8, 9) +
          arrow(u, v, u + 14 * (3 - a), v - 14 * b, brick, 2.6, 8) +
          dot(u, v, 3.6, ink) +
          t(273, 174, '船对岸', brick, 14) +
          t(272, 202, '用时 ' + 60 / b + ' s', ink, 15)
        )
      },
      [
        ['船头向正对岸'],
        [
          '偏上游一些',
          String.raw`把船速分成向左 $3\,\mathrm{m/s}$ 和向对岸 $4\,\mathrm{m/s}$。向左分量抵消水流，航程最短，用时 $60/4=15\,\mathrm s$。`,
        ],
        [
          '偏得更多',
          String.raw`向左分量增至 $4\,\mathrm{m/s}$，船头偏得过多，实际航迹向上游偏。横渡分量仅 $3\,\mathrm{m/s}$，用时延长至 $20\,\mathrm s$。`,
        ],
      ],
      219
    )
    workFigure(
      'P05-1_0',
      '水流沿岸向右，船对水速率固定，可以调整船头方向',
      (i) => {
        if (i === 1)
          return (
            arc(180, 144, 94, -180, 0, light, 1.9) +
            rep(3, (j) => {
              const a = -90 + 45 * (j - 1),
                [u, v] = xy(180, 144, 94, a)
              return (
                arrow(180, 144, u, v, j === 1 ? brick : teal, 2.8, 9) +
                (j === 1 ? '' : dash(u, v, u, 144, edge))
              )
            }) +
            dim(76, 144, 76, 50, brick) +
            dash(76, 50, 180, 50, brick) +
            dash(98, 144, 274, 144, gray) +
            t(180, 28, '船对水的速率固定', ink, 15) +
            t(180, 180, '比较三个箭头的竖直分量', ink, 15)
          )
        return (
          stream(17, 45, 326, 107) +
          rail(17, 35, 343) +
          rail(17, 152, 343) +
          dock(147, 152) +
          arrow(254, 107, 308, 107, blue, 2.7) +
          label(281, 95, '水流', blue, 15) +
          (i
            ? dash(147, 152, 147, 45, edge) +
              arrow(147, 152, 218, 45, brick, 2.8, 9) +
              ferry(178, 105) +
              label(203, 30, '实际到岸点', brick)
            : rep(3, (j) => {
                const [u, v] = xy(147, 119, 60, -90 + 45 * (j - 1))
                return arrow(147, 119, u, v, teal, 2.2, 8)
              }) +
              bulb(147, 119, 4, edge) +
              t(147, 29, '对岸', ink, 15)) +
          t(180, 191, i ? '横渡最快，仍会漂向下游' : '只求最短时间，可以漂移', ink, 15)
        )
      },
      [
        [
          '比较竖直分量',
          '以图中向上为横渡方向。水流只沿岸，不能帮助横渡。船对水的速率固定，船头越偏，横渡分量越小。',
        ],
        [
          '使横渡分量最大',
          '船头直指正对岸时，横渡分量等于船对水速率，用时最短。水流仍会把船带到正对岸下游。',
        ],
      ],
      209
    )
    workFigure(
      'P05-1_1',
      '河宽 80 m，水速 3 m/s，船对水速率 5 m/s，要求直达正对岸',
      (i) => {
        if (!i)
          return (
            stream(17, 38, 326, 122) +
            rail(17, 28, 343) +
            rail(17, 160, 343) +
            dock(164, 24) +
            dock(164, 160) +
            dash(164, 39, 164, 158, brick, 2.3) +
            bulb(164, 38, 4, brick) +
            dim(58, 38, 58, 160, ink) +
            label(58, 106, '80 m', ink, 15) +
            label(160, 66, '正对岸', brick, 15) +
            arrow(229, 81, 297, 81, blue, 2.8) +
            label(265, 68, '3 m/s', blue, 15) +
            label(251, 136, '船对水 5 m/s', teal, 14) +
            t(180, 199, '实际航线垂直河岸', ink, 15)
          )
        const x = 205,
          y = 151,
          u = 127,
          v = 47
        return (
          arrow(x, y, u, v, teal, 2.8, 10) +
          arrow(u, v, x, v, blue, 2.8, 10) +
          arrow(x, y, x, v, brick, 2.8, 10) +
          dot(x, y, 4, ink) +
          p(`M${x - 10} ${v}v10h10`, gray, 1.5) +
          t(163, 32, '水流 3 m/s', blue, 15) +
          t(98, 106, '船速 5 m/s', teal, 15) +
          t(272, 106, i === 1 ? '横渡分量' : '横渡 4 m/s', brick, 15) +
          (i === 2
            ? dash(u, v, u, y, gray) + dim(u, y, x, y, blue) + label(165, 155, '3 m/s', blue, 14)
            : '') +
          t(180, 188, i === 1 ? '向上游的分量抵消水流' : '河宽 80 m，用时 20 s', ink, 15)
        )
      },
      [
        [
          '闭合速度三角形',
          '红箭头是对岸速度，垂直河岸。绿箭头是船对水的速度，它朝上游的分量大小必须与水速相等。',
        ],
        [
          '求横渡时间',
          String.raw`船对水的速度是斜边，横渡分量为 $\sqrt{5^2-3^2}=4\,\mathrm{m/s}$，所以 $t=80/4=20\,\mathrm s$。`,
        ],
      ],
      215
    )
    workFigure(
      'P05-1_2',
      '河宽 120 m，两段水流同向，船头始终垂直河岸',
      (i) => {
        const x = 92,
          u = x + 8 * 1.25,
          z = x + 56 * 1.25
        return (
          stream(14, 25, 330, 100) +
          stream(14, 125, 330, 50, '#cae9de') +
          rail(14, 15, 344) +
          rail(14, 175, 344) +
          dock(x, 175) +
          dash(14, 125, 344, 125, gray) +
          dim(39, 25, 39, 125, ink) +
          dim(39, 125, 39, 175, ink) +
          label(43, 80, i === 1 ? '16 s' : '80 m', ink) +
          label(43, 154, i === 1 ? '8 s' : '40 m', ink) +
          arrow(211, 84, 307, 84, blue, 2.8, 9) +
          arrow(211, 154, 243, 154, blue, 2.8, 9) +
          label(262, 68, '3 m/s', blue, 15) +
          label(292, 159, '1 m/s', blue, 15) +
          (i === 2
            ? p(`M${x} 175L${u} 125L${z} 25`, brick, 2.8) +
              dot(u, 125, 4, brick) +
              dot(z, 25, 4, brick) +
              dash(x, 175, x, 25, gray) +
              dim(x, 32, z, 32, brick) +
              label((x + z) / 2, 53, '56 m', brick, 15)
            : ferry(x, 154) +
              arrow(x + 37, 156, x + 37, 107, teal, 2.6) +
              (i
                ? arrow(x + 37, 97, x + 37, 48, teal, 2.6) + label(164, 78, '5 m/s', teal)
                : label(x + 37, 86, '船头 ↑', teal))) +
          t(180, 211, ['船头方向向上，船速 5 m/s', '先求各段横渡时间', '两次漂移同向，相加'][i], ink, 15)
        )
      },
      [
        [
          '分水域计时',
          String.raw`水流变快，横渡速率仍为 $5\,\mathrm{m/s}$。先过 $40\,\mathrm m$ 用 $8\,\mathrm s$，再过 $80\,\mathrm m$ 用 $16\,\mathrm s$。`,
        ],
        [
          '拼接实际航线',
          String.raw`下方水域漂移 $1\times8=8\,\mathrm m$，上方水域漂移 $3\times16=48\,\mathrm m$，共 $56\,\mathrm m$。两段实际航迹的斜率不同。`,
        ],
      ],
      226
    )
    workFigure(
      'P05-1_3',
      '河宽 24 m，水速 5 m/s，船对水速率 4 m/s，要求尽量少漂移',
      (i) => {
        if (!i)
          return (
            rail(16, 34, 344) +
            stream(16, 44, 328, 112) +
            rail(16, 156, 344) +
            dock(102, 156) +
            dash(102, 44, 102, 156, gray) +
            ferry(102, 136) +
            label(99, 25, '正对岸', ink, 15) +
            label(105, 76, '船速 4 m/s', teal, 15) +
            arrow(220, 117, 311, 117, blue, 2.8, 10) +
            label(270, 103, '5 m/s', blue, 15) +
            dim(32, 44, 32, 156, edge) +
            label(33, 105, '24 m', ink) +
            t(180, 195, '船头方向选定后保持不变', ink, 15)
          )
        if (i === 1) {
          const x = 41,
            y = 117,
            R = 95,
            u = x + (R * 9) / 25,
            v = y - (R * 12) / 25
          return (
            o(x + R, y, 76, 'none', teal, 1.7) +
            arrow(x, y, x + R, y, blue, 2.8, 10) +
            arrow(x + R, y, u, v, teal, 2.8, 9) +
            arrow(x, y, u, v, brick, 2.9, 9) +
            g(u, v, p('M-10 0v10h10', ink, 1.3), (-Math.atan(4 / 3) * 180) / Math.PI) +
            arc(x, y, 21, (-Math.atan(4 / 3) * 180) / Math.PI, 0, brick) +
            t(x - 12, y + 6, 'O', ink, 14) +
            t(x + R + 12, y + 6, 'A', ink, 14) +
            t(u - 7, v - 10, 'P', ink, 14) +
            t(101, 141, '5', blue, 15) +
            label(119, 82, '4', teal, 15) +
            t(280, 53, '速度圆', ink, 15) +
            t(279, 89, 'OA 是水速', blue, 14) +
            t(279, 122, 'AP 是船速', teal, 14) +
            t(279, 155, 'OP 是合速度', brick, 14) +
            t(180, 218, '单位 m/s，半径 AP 垂直切线 OP', edge, 14)
          )
        }
        return (
          stream(51, 36, 270, 136) +
          rail(51, 26, 321) +
          rail(51, 172, 321) +
          dash(90, 36, 90, 172, gray) +
          arrow(90, 172, 192, 36, brick, 2.8, 10) +
          dim(90, 36, 90, 172, gray) +
          label(90, 108, '24 m', ink, 15) +
          dim(90, 43, 192, 43, brick) +
          label(141, 25, '18 m', brick, 15) +
          arc(90, 172, 37, (-Math.atan(4 / 3) * 180) / Math.PI, 0, brick) +
          label(247, 114, '最少漂移', brick, 15) +
          t(180, 215, '横渡与漂移之比为 4 ∶ 3', ink, 15)
        )
      },
      [
        [
          '用切线找极限',
          String.raw`水速大于船速，无法抵消全部水流。以水速末端 A 为圆心作速度圆。从 O 作上方切线，合速度与下游的夹角最大，漂移最少。`,
        ],
        [
          '用相似关系',
          String.raw`由 $OP=\sqrt{5^2-4^2}=3\,\mathrm{m/s}$，合速度与下游夹角的正切为 $AP/OP=4/3$。航迹方向相同，$24/x=4/3$，故最少漂移 $18\,\mathrm m$。`,
        ],
      ],
      232
    )
    function copter(x, y) {
      return g(
        x,
        y,
        crisp(
          rep(4, (j) =>
            g(
              0,
              0,
              r(-3, -18, 6, 18, edge) +
                tile(
                  -8,
                  -26,
                  ['.11111..', '1..2..1.', '1..2..1.', '1222221.', '1..2..1.', '1..2..1.', '.11111..'],
                  [white, ink, teal],
                  2
                ),
              45 + 90 * j
            )
          ) +
            panel(-8, -11, 16, 22, 'azure') +
            r(-4, -10, 8, 6, sun) +
            r(-4, 4, 8, 5, edge)
        )
      )
    }
    workFigure(
      'P05-1_4',
      '无人机在向东的风中沿南北直线往返，单程 160 m',
      (i) => {
        if (!i)
          return (
            r(14, 15, 332, 171, '#e5f2e5') +
            rep(7, (j) => fir(23 + 44 * j, 175, 0.8 + (j % 2) * 0.25)) +
            dash(127, 45, 127, 152, edge) +
            bulb(127, 38, 5, brick) +
            copter(127, 141) +
            arrow(86, 163, 86, 39, ink, 1.7) +
            t(84, 31, '北', ink) +
            dim(162, 38, 162, 141, teal) +
            label(165, 100, '160 m', teal, 15) +
            arrow(215, 91, 315, 91, blue, 2.8, 10) +
            label(262, 78, '风向东 6 m/s', blue, 14) +
            t(180, 211, '相对空气速率 10 m/s', ink, 15)
          )
        if (i === 2) {
          const { X, Y, axes, trace, point } = graph({
            x1: 42,
            y1: 180,
            xt: [0, 10, 20, 30, 40],
            yt: [80, 160],
            xname: 't (s)',
            yname: '向北的位移 (m)',
            right: 290,
            top: 52,
            left: 54,
          })
          return (
            axes +
            trace(
              [
                [0, 0],
                [20, 160],
              ],
              teal
            ) +
            trace(
              [
                [20, 160],
                [40, 0],
              ],
              blue
            ) +
            point(20, 160) +
            point(40, 0) +
            label(94, 76, '去程', teal, 15) +
            label(265, 76, '返程', blue, 15) +
            t(180, 208, '两段用时相等，合计 40 s', ink, 15)
          )
        }
        return (
          rep(2, (j) => {
            const x = 124 + 161 * j,
              y = 110,
              s = j ? 1 : -1
            return (
              arrow(x, y, x - 45, y + 60 * s, teal, 2.7, 9) +
              arrow(x - 45, y + 60 * s, x, y + 60 * s, blue, 2.7, 9) +
              arrow(x, y, x, y + 60 * s, brick, 2.7, 9) +
              t(x - 25, 24, j ? '返航向南' : '去程向北', ink, 15) +
              label(x - 51, y + 23 * s, '10', teal) +
              label(x - 21, y + 67 * s, '6', blue) +
              label(x + 22, y + 29 * s, '8', brick, 15) +
              dot(x, y, 3, ink)
            )
          }) +
          dash(183, 25, 183, 184, light) +
          t(180, 207, '绿为空速，蓝为风速，红为地速，单位 m/s', ink, 14)
        )
      },
      [
        [
          '抵消横风',
          String.raw`无论北飞还是南飞，机头都要偏西，保持向西的空速分量为 $6\,\mathrm{m/s}$。余下的南北分量为 $\sqrt{10^2-6^2}=8\,\mathrm{m/s}$。`,
        ],
        [
          '两段用时相加',
          String.raw`风一直向东吹，去程与返程都是侧风，地速大小相同。总时间为 $160/8+160/8=40\,\mathrm s$。`,
        ],
      ],
      225
    )
  }

  {
    function cliff(x, y, h) {
      return g(
        x,
        y,
        panel(-31, 0, 31, h, 'slate') +
          panel(-33, -6, 33, 8, 'sand') +
          rep(Math.floor((h - 9) / 14), (j) => r(-26 + 12 * (j % 2), 8 + 14 * j, 10, 3, light))
      )
    }
    fieldFigure(
      'P05-3',
      '飞得一样高，速度方向一样吗',
      String.raw`球从离地 $8.75\,\mathrm m$ 高处以水平 $7\,\mathrm{m/s}$、竖直向上 $15\,\mathrm{m/s}$ 的初速度飞出。忽略阻力，取 $g=10\,\mathrm{m/s^2}$。右图把这一刻的速度拆成两个分量。`,
      (i) => {
        const time = [1, 1.5, 2, 3.5][i],
          vx = 7,
          vy = 15 - 10 * time
        const pos = (s) => [43 + 6 * vx * s, 170 - 6 * (8.75 + 15 * s - 5 * s * s)]
        const x = 259,
          y = 81,
          k = 4
        return (
          rail(11, 170, 199) +
          cliff(43, 117.5, 52.5) +
          curve(pos, 0, 3.5, light, 2.1) +
          curve(pos, 0, time, teal, 2.8) +
          dash(51, 57.5, 145, 57.5, edge) +
          ball(...pos(time), 7, 'ochre') +
          t(110, 27, 't = ' + time + ' s', ink, 15) +
          t(106, 206, ['正在上升', '到最高处', '正在下降', '落地前一刻'][i], ink, 15) +
          dash(208, 16, 208, 207, light) +
          t(281, 27, '速度分解', edge, 15) +
          arrow(x, y, x + k * vx, y, blue, 2.8, 9) +
          (vy
            ? arrow(x + k * vx, y, x + k * vx, y - k * vy, teal, 2.8, 8) +
              arrow(x, y, x + k * vx, y - k * vy, brick, 2.6, 8)
            : '') +
          dot(x, y, 3, ink) +
          t(279, 185, '水平 7 m/s', blue, 15) +
          t(281, 208, '竖直 ' + sign(vy) + ' m/s', teal, 15)
        )
      },
      [
        ['上升中'],
        [
          '最高点',
          String.raw`重力每秒把竖直分速度减小 $10\,\mathrm{m/s}$。第 $1.5\,\mathrm s$ 末它恰为零，球仍以 $7\,\mathrm{m/s}$ 水平向右运动。`,
        ],
        [
          '回到同一高度',
          String.raw`第 $2\,\mathrm s$ 末与第 $1\,\mathrm s$ 末离地高度相同。水平分速度仍相同，竖直分速度由 $+5$ 变为 $-5\,\mathrm{m/s}$，速率相等，速度不同。`,
        ],
        [
          '落到低处',
          String.raw`球上升用 $1.5\,\mathrm s$，从最高点到地面却用 $2\,\mathrm s$。只有回到与出发点同高的位置时，上升时间和下降时间才相等。`,
        ],
      ],
      224
    )
    workFigure(
      'P05-3_0',
      '忽略阻力，球从地面斜向右上方抛出',
      (i) => {
        const path = (s) => [53 + 254 * s, 165 - 425 * s * (1 - s)]
        return (
          coast(165) +
          pier(0, 165, 360, 17) +
          curve(path, 0, 1, teal, 2.8) +
          ball(...path(0.5), 9, 'ochre') +
          (i
            ? arrow(180, 58.75, 241, 58.75, blue, 2.9, 10) +
              label(242, 43, '水平速度', blue, 15) +
              (i === 2
                ? arrow(180, 58.75, 180, 122, brick, 3, 10) + label(208, 115, 'g', brick, 17)
                : dash(121, 58.75, 173, 58.75, blue) + label(123, 39, '切线水平', blue, 15))
            : label(180, 31, '最高点', ink, 15) +
              arrow(53, 165, 83, 114.8, blue, 2.7, 9) +
              label(57, 101, '初速度', blue, 15)) +
          t(180, 206, ['水平初速度不为零', '只有竖直分速度暂时为零', '速度水平，重力加速度向下'][i], ink, 15)
        )
      },
      [
        [
          '沿切线看速度',
          '速度方向沿轨迹切线。到最高点，切线水平，竖直分速度正好变为零，水平分速度保持不变。',
        ],
        ['从受力判断', '球始终受竖直向下的重力，包括在最高点的那一瞬间，所以加速度始终竖直向下。'],
      ],
      222
    )
    workFigure(
      'P05-3_1',
      '从地面斜抛，初速度的水平分量为 6 m/s，向上分量为 10 m/s',
      (i) => {
        const X = (s) => 61 + 114 * s,
          Y = (s) => 153 - 19 * (10 * s - 5 * s * s)
        if (!i)
          return (
            rail(16, 153, 324) +
            ball(61, 153, 7, 'clay') +
            arrow(61, 153, 61, 53, teal, 2.7, 9) +
            arrow(61, 153, 121, 153, blue, 2.7, 9) +
            arrow(61, 153, 121, 53, brick, 3, 10) +
            dash(121, 53, 121, 153, edge) +
            dash(121, 53, 61, 53, edge) +
            t(66, 38, '10 m/s', teal, 15) +
            t(99, 183, '6 m/s', blue, 15) +
            t(243, 82, '出发与落地同高', ink, 15) +
            t(243, 120, 'g = 10 m/s²', edge, 15)
          )
        return (
          rail(16, 153, 324) +
          curve((s) => [X(s), Y(s)], 0, 2, teal, 2.7) +
          rep(5, (j) => ball(X(j / 2), Y(j / 2), 5, j === 2 ? 'ochre' : 'azure')) +
          dash(X(1), Y(1), X(1), 153, gray) +
          t(X(1), 34, '1 s', ink, 15) +
          label(65, 142, '0', ink, 15) +
          label(291, 142, '2 s', ink, 15) +
          (i === 1
            ? dim(61, 183, 175, 183, teal) +
              dim(175, 183, 289, 183, teal) +
              t(117, 206, '上升 1 s', teal, 14) +
              t(234, 206, '下降 1 s', teal, 14)
            : dim(61, 183, 289, 183, blue) + t(175, 206, '水平位移 12 m', blue, 15))
        )
      },
      [
        [
          '先求飞行时间',
          String.raw`竖直分速度从 $10\,\mathrm{m/s}$ 减小到零，用时 $10/10=1\,\mathrm s$。回到地面还要 $1\,\mathrm s$，故总时间为 $2\,\mathrm s$。`,
        ],
        [
          '再算水平位移',
          String.raw`球在水平方向匀速运动。同样的 $2\,\mathrm s$ 内，水平位移为 $6\times2=12\,\mathrm m$。`,
        ],
      ],
      222
    )
    workFigure(
      'P05-3_2',
      '球从 15 m 高处以 4 m/s 水平分量、10 m/s 竖直向上分量抛出',
      (i) => {
        const X = (s) => 98 + 28 * s,
          Y = (s) => 178 - 7 * (15 + 10 * s - 5 * s * s)
        return (
          rail(13, 178, 334) +
          cliff(X(0), Y(0), 105) +
          dim(43, 73, 43, 178, gray) +
          label(43, 131, '15 m', edge, 14) +
          (!i
            ? arrow(98, 73, 122, 73, blue, 2.6, 9) +
              arrow(98, 73, 98, 13, teal, 2.6, 9) +
              arrow(98, 73, 122, 13, brick, 2.8, 9) +
              ball(X(0), Y(0), 6, 'ochre') +
              t(177, 29, '10 m/s', teal, 15) +
              t(162, 84, '4 m/s', blue, 15) +
              t(257, 115, '不计空气阻力', edge, 14) +
              t(257, 144, 'g = 10 m/s²', edge, 14)
            : curve((s) => [X(s), Y(s)], 0, 3, teal, 2.7) +
              dash(98, 73, 285, 73, gray) +
              rep(4, (j) => ball(X(j), Y(j), 6, j > 1 ? 'clay' : 'ochre')) +
              t(127, 22, '1 s', ink, 15) +
              t(189, 58, '2 s', ink, 15) +
              t(211, 172, '3 s', ink, 15) +
              (i === 2
                ? curve((s) => [X(s), Y(s)], 2, 3, brick, 2.6) +
                  dim(259, 73, 259, 178, brick) +
                  label(275, 127, '15 m', brick, 15)
                : label(254, 103, '回到抛出高度', edge, 14))) +
          t(
            180,
            215,
            ['求落地前最后一秒的竖直落差', '2 s 回到抛出高度，3 s 落地', '最后一秒从抛出高度落到地面'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '找最后一秒的起点',
          String.raw`竖直方向 $15+10t-5t^2=0$，正根为 $3\,\mathrm s$。落地前一秒是第 $2\,\mathrm s$ 末，此刻恰好又经过抛出高度。`,
        ],
        [
          '只算竖直落差',
          String.raw`从 $t=2\,\mathrm s$ 到 $t=3\,\mathrm s$，高度从 $15\,\mathrm m$ 变为零，竖直下落 $15\,\mathrm m$。这段水平位移不计入竖直落差。`,
        ],
      ],
      229
    )
    workFigure(
      'P05-3_3',
      '甲斜上抛，同时乙在右方相距 18 m 处由静止释放',
      (i) => {
        const X = (s) => 48 + 120 * s,
          Y = (s) => 184 - 10 * (10 * s - 5 * s * s)
        return (
          rail(12, 184, 326) +
          dim(48, 204, 228, 204, gray) +
          label(141, 210, '18 m', edge, 14) +
          (i === 2
            ? curve((s) => [X(s), Y(s)], 0, 1.5, brick, 2.7) +
              l(228, 34, 228, Y(1.5), blue, 2.7) +
              rep(3, (j) =>
                tint(
                  0.5 + j * 0.16,
                  ball(X(j / 2), Y(j / 2), 6, 'clay') + ball(228, 34 + 50 * (j / 2) ** 2, 6, 'azure')
                )
              ) +
              ball(228, Y(1.5), 8, 'ochre') +
              dash(48, 184, 228, 34, gray, 1.7) +
              dim(296, 34, 296, 184, teal) +
              label(300, 111, '15 m', teal, 15) +
              label(242, 29, '乙', blue) +
              label(67, 170, '甲', brick) +
              label(135, 62, '虚线为初速度方向', ink, 14)
            : ball(48, 184, 8, 'clay') +
              ball(228, 41, 8, 'azure') +
              arrow(48, 184, 120, 124, brick, 2.7, 9) +
              (i
                ? arrow(48, 96, 228, 96, blue, 2.8, 9) + label(137, 117, '1.5 s', brick, 15)
                : arrow(48, 184, 120, 184, teal, 2.6, 9) +
                  arrow(48, 184, 48, 124, teal, 2.6, 9) +
                  label(43, 111, '10 m/s', teal, 14) +
                  label(107, 174, '12 m/s', teal, 14)) +
              dash(228, 41, 228, 184, blue) +
              label(228, 25, '乙', blue, 15) +
              label(56, 36, '甲从地面抛出', ink, 14) +
              dim(279, 41, 279, 184, gray) +
              label(295, 105, 'H ?', edge, 15) +
              t(149, 69, i ? '先对准横坐标' : '高度未定，示意图', edge, 14))
        )
      },
      [
        [
          '水平方向相遇',
          String.raw`乙的水平位置不变，甲以 $12\,\mathrm{m/s}$ 向右匀速运动。两者水平位置相同，必须经过 $18/12=1.5\,\mathrm s$。`,
        ],
        [
          '抵消共同下落量',
          String.raw`两球在相同时间里都因重力下落 $\tfrac12gt^2$，因此乙的释放高度应为 $H=10t=15\,\mathrm m$。此时相撞高度 $15-5(1.5)^2=3.75\,\mathrm m$，满足落地前的条件。`,
        ],
      ],
      227
    )
    workFigure(
      'P05-3_4',
      '从高台斜向上抛，初速度向右 6 m/s、向上 8 m/s',
      (i) => {
        if (!i)
          return (
            cliff(67, 135, 65) +
            ball(67, 135, 7, 'clay') +
            arrow(67, 135, 133, 47, brick, 2.8, 10) +
            arrow(67, 135, 67, 47, teal, 2.6, 9) +
            arrow(67, 135, 133, 135, blue, 2.6, 9) +
            dash(67, 47, 133, 47, gray) +
            dash(133, 47, 133, 135, gray) +
            t(64, 31, '8 m/s', teal, 15) +
            t(113, 158, '6 m/s', blue, 15) +
            t(242, 66, '下降阶段', ink, 15) +
            t(242, 94, '速度与初速度垂直', ink, 14) +
            t(242, 140, 'g = 10 m/s²', edge, 15)
          )
        if (i === 1)
          return (
            arrow(113, 133, 179, 45, blue, 2.8, 10) +
            arrow(113, 133, 179, 182.5, brick, 2.8, 10) +
            dash(113, 133, 179, 133, edge) +
            dash(179, 45, 179, 182.5, edge) +
            g(113, 133, p('M13 0v13h-13', ink, 1.6), (-Math.atan(8 / 6) * 180) / Math.PI) +
            dot(113, 133, 3, ink) +
            t(146, 124, '6', ink, 15) +
            t(194, 98, '8', blue, 15) +
            t(203, 165, '4.5', brick, 15) +
            t(109, 57, '初速度', blue, 15) +
            t(99, 185, '下降速度', brick, 15) +
            t(267, 27, '单位 m/s', edge, 14) +
            t(294, 111, '水平分量', ink, 14) +
            t(294, 134, '保持不变', ink, 14)
          )
        const X = (s) => 54 + 156 * s,
          Y = (s) => 149 - 26 * (8 * s - 5 * s * s)
        return (
          cliff(54, 149, 55) +
          curve((s) => [X(s), Y(s)], 0, 1.25, teal, 2.8) +
          arrow(X(0), Y(0), X(0) + 48, Y(0) - 64, blue, 2.5, 9) +
          arrow(X(1.25), Y(1.25), X(1.25) + 48, Y(1.25) + 36, brick, 2.5, 9) +
          ball(X(1.25), Y(1.25), 6, 'clay') +
          t(289, 74, '1.25 s', brick, 15) +
          dash(X(1.25), Y(1.25), X(1.25), 181, gray) +
          dim(X(0), 181, X(1.25), 181, gray) +
          t(155, 204, '7.5 m', teal, 15) +
          t(180, 28, '水平初速度 6 m/s', ink, 15)
        )
      },
      [
        [
          '平移两个速度矢量',
          String.raw`水平分速度保持 $6\,\mathrm{m/s}$。两个速度矢量垂直，数量积为零，$6\times6+8v_y=0$，得 $v_y=-4.5\,\mathrm{m/s}$。图中竖边标的是大小。`,
        ],
        [
          '回到时间条件',
          String.raw`竖直分速度 $8-10t=-4.5$，解得 $t=1.25\,\mathrm s$。对应的水平位移 $x=6\times1.25=7.5\,\mathrm m$。`,
        ],
      ],
      220
    )
  }

  {
    function rim(x, y, R, key, hue) {
      const [base, b, c, d, e] = pal(hue)
      return (
        o(x, y, R, c, base, 2) +
        o(x, y, R - 5, e, b, 1.3) +
        rep(8, (j) => g(x, y, panel(-3, -R + 6, 6, R - 6, hue, 1), 45 * j)) +
        o(x, y, 11, d, b, 1.4) +
        (key ? label(x, y + 5, key, ink, 15) : '')
      )
    }
    function lines(x, y, a, u, b) {
      const nx = (a - b) / (u - x),
        ny = Math.sqrt(1 - nx ** 2),
        alpha = (Math.acos(nx) * 180) / Math.PI
      const band = (c, w) =>
        arc(x, y, a, alpha, 360 - alpha, c, w) +
        arc(u, y, b, -alpha, alpha, c, w) +
        rep(2, (j) => l(x + a * nx, y + a * (j ? ny : -ny), u + b * nx, y + b * (j ? ny : -ny), c, w))
      return band(ink, 5.5) + band('#83a4a4', 2)
    }
    fieldFigure(
      'P06-1',
      '同轴和皮带，各自传递什么',
      String.raw`左侧两个轮固定在同一转轴上，半径为 $30\,\mathrm{cm}$ 和 $15\,\mathrm{cm}$。大轮 A 带动右轮 B，皮带不打滑，B 的半径为 $20\,\mathrm{cm}$。观察同样长的时间。`,
      (i) => {
        const x = 86,
          u = 265,
          y = 104
        const marks = (center, r, angle, c) =>
          arcArrow(center, y, r, -90, -90 + angle, c, 2.8) +
          dot(center, y - r, 3.5, c) +
          dot(...xy(center, y, r, -90 + angle), 3.5, c)
        return (
          t(86, 23, '同轴双轮', ink, 15) +
          t(265, 23, '皮带轮', ink, 15) +
          rim(x, y, 60, '', 'slate') +
          rim(x, y, 30, '同轴', 'ochre') +
          label(48, 80, 'A', ink, 15) +
          rim(u, y, 40, 'B', 'azure') +
          lines(x, y, 60, u, 40) +
          (i
            ? marks(x, 60, 60, brick) +
              (i === 1
                ? marks(x, 30, 60, brick) + t(x, 186, '转角都是 60°', brick, 15)
                : marks(u, 40, 90, blue) + t(x, 186, '60°', brick, 15) + t(u, 186, '90°', blue, 15))
            : t(x, 187, '30 cm、15 cm', edge, 14) + t(u, 187, '20 cm', edge, 14)) +
          t(
            180,
            218,
            ['先辨认轮与轮怎样连接', '同一时间，同轴轮转角相同', '两轮外缘标出的弧长相等'][i],
            ink,
            14
          )
        )
      },
      [
        ['观察连接'],
        [
          '比较同轴',
          String.raw`若 A 的角速度为 $4\,\mathrm{rad/s}$，同轴小轮也是 $4\,\mathrm{rad/s}$。由 $v=\omega r$，两者轮缘线速度大小分别为 $1.2$ 和 $0.6\,\mathrm{m/s}$。`,
        ],
        [
          '比较皮带',
          String.raw`A、B 两轮边缘走过的弧长相同，线速度大小相同。B 的角速度为 $1.2/0.20=6\,\mathrm{rad/s}$，同样时间能转过更大角度。`,
        ],
      ],
      234
    )
    workFigure(
      'P06-1_0',
      '两个半径不同的轮子以不打滑的皮带传动',
      (i) => {
        const x = 79,
          u = 249,
          y = 104
        const sweep = (X, R, angle, c) =>
          arcArrow(X, y, R, -90, -90 + angle, c, 2.8) +
          dot(X, y - R, 4, c) +
          dot(...xy(X, y, R, -90 + angle), 4, c)
        return (
          rim(x, y, 30, '小', 'ochre') +
          rim(u, y, 60, '大', 'azure') +
          lines(x, y, 30, u, 60) +
          (i
            ? sweep(x, 30, 90, brick) +
              sweep(u, 60, 45, brick) +
              (i === 2
                ? rep(2, (j) => {
                    const radius = j ? 60 : 30,
                      cx = j ? u : x,
                      angle = j ? -45 : 0
                    return (
                      l(cx, y, cx, y - radius, teal, 1.8) +
                      l(cx, y, ...xy(cx, y, radius, angle), teal, 1.8) +
                      arc(cx, y, 18, -90, angle, teal, 2)
                    )
                  })
                : '')
            : arrow(108, 51, 170, 40, teal, 2.7, 9)) +
          t(179, 23, i === 2 ? '小轮转角更大' : '皮带绷紧，不打滑', ink, 15) +
          t(180, 199, ['不同半径的两个轮子', '同一时间，两段红弧等长', '轮缘同速，角速度不同'][i], ink, 15)
        )
      },
      [
        [
          '相同的弧长',
          '皮带不在轮缘上滑动。同一段时间，皮带走多远，两轮边缘就各走多长的弧，线速度大小相同。',
        ],
        [
          '不同的转角',
          String.raw`同样长的弧，在半径较小的轮上对应的圆心角更大。由 $\omega=v/r$，小轮的角速度更大。`,
        ],
      ],
      215
    )
    workFigure(
      'P06-1_1',
      '小球质量不变，转动半径加倍，角速度减半',
      (i) => {
        const pair = (x, R, a, j) => {
          const y = 107
          return (
            o(x, y, R, 'none', light, 1.8) +
            arcArrow(x, y, R - 4, 0, -a, teal, 2.5) +
            l(x, y, x + R, y, edge, 2) +
            wheel(x, y, 6) +
            ball(x + R, y, 7, 'clay') +
            t(x, 27, j ? '调整后' : '原来', ink, 15) +
            (i === 1
              ? arrow(x + R, y, x + R, y - 47, blue, 2.7, 10) + label(x + R - 15, 67, 'v', blue, 15)
              : i === 2
                ? arrow(x + R, y, x + R - (j ? 15 : 30), y, brick, 2.9, 9) +
                  label(x + R / 2, 86, j ? 'F/2' : 'F', brick, 15)
                : label(x + R * 0.5, 89, j ? '2r' : 'r', ink, 15)) +
            t(x, 189, i === 2 ? (j ? '一半' : '原值') : j ? 'ω/2' : 'ω', i === 2 ? brick : teal, 15)
          )
        }
        return (
          pair(90, 32, 120, 0) +
          pair(254, 64, 60, 1) +
          dash(168, 20, 168, 188, light) +
          t(180, 218, ['对比相同时间内的转角', '线速度大小不变', '同样快，轨道弯得更缓'][i], ink, 14)
        )
      },
      [
        [
          '比较线速度',
          String.raw`调整后的角速度减半，半径却加倍。由 $v=\omega r$，两因素正好抵消，线速度大小不变。`,
        ],
        [
          '比较向心力',
          String.raw`由 $F_{\text{向}}=mv^2/r$，在质量和速率不变时，半径加倍，向心力就变为原来的 $1/2$。`,
        ],
      ],
      233
    )
    workFigure(
      'P06-1_2',
      '转盘上的硬币离轴 0.4 m，最大静摩擦力是重力的 0.36 倍',
      (i) => {
        if (i === 2) {
          const { X, Y, axes, trace, point } = graph({
            x1: 11,
            y1: 0.52,
            xt: [0, 3, 6, 9],
            yt: [0.12, 0.24, 0.36, 0.48],
            left: 61,
            right: 251,
            xname: 'ω² (rad²/s²)',
            yname: '所需 f/(mg)',
          })
          return (
            axes +
            trace(
              [
                [0, 0],
                [9, 0.36],
              ],
              teal
            ) +
            trace(
              [
                [9, 0.36],
                [11, 0.44],
              ],
              gray,
              1.9,
              '4 3'
            ) +
            dash(X(0), Y(0.36), X(11), Y(0.36), brick, 1.9) +
            point(9, 0.36) +
            dash(X(9), Y(0.36), X(9), Y(0), brick) +
            label(293, 71, '上限', brick, 15) +
            label(288, 109, 'ω² = 9', teal, 15) +
            t(180, 205, '最大角速度为 3 rad/s', ink, 15)
          )
        }
        return (
          o(109, 107, 85, '#d7eee7', edge, 2) +
          o(109, 107, 65, 'none', teal, 1.5) +
          wheel(109, 107, 9) +
          rep(12, (j) => g(109, 107, r(-2, -82, 4, 7, j % 3 ? light : teal), 30 * j)) +
          o(174, 107, 10, sun, ink, 1.8) +
          o(174, 107, 6, 'none', honey, 1.7) +
          dim(109, 142, 174, 142, edge) +
          label(141, 160, '0.4 m', ink) +
          arcArrow(109, 107, 74, -172, -99, blue, 2.6) +
          (i
            ? arrow(174, 107, 109, 107, brick, 3, 10) +
              label(139, 90, 'f', brick, 16) +
              t(267, 60, '静摩擦向心', ink, 15) +
              t(267, 105, 'f = mω²r', brick, 16) +
              t(267, 148, '上限 0.36 mg', teal, 14)
            : t(267, 65, '转盘俯视图', ink, 15) +
              t(267, 105, '硬币随盘转动', ink, 14) +
              t(267, 144, 'g = 10 m/s²', edge, 15))
        )
      },
      [
        [
          '谁提供向心力',
          String.raw`硬币随水平盘匀速转动，重力和支持力平衡。静摩擦力是唯一的水平力，需满足 $f=m\omega^2r$。`,
        ],
        [
          '在上限处求角速度',
          String.raw`由 $m\omega^2r\le0.36mg$ 得 $\omega^2\le9\,\mathrm{rad^2/s^2}$，故 $\omega_{\max}=3\,\mathrm{rad/s}$。`,
        ],
      ],
      220
    )
    function cab() {
      return tile(
        -31.5,
        -36,
        [
          '......0000000000.....',
          '.....013333333310....',
          '....01354444444310...',
          '....01455544444410...',
          '...0014444444444100..',
          '..011111111111111110.',
          '..012222222222222210.',
          '..035531111111355310.',
          '..033331111111333310.',
          '..000000000000000000.',
          '...0110.........0110.',
          '...0110.........0110.',
        ],
        [ink, '#346682', '#349ac1', '#ffb647', '#dcfbef', ivory],
        3
      )
    }
    const turn = (Math.atan(0.2) * 180) / Math.PI
    workFigure(
      'P06-1_3',
      '外侧高的弯道横截面，倾角正切为 0.2，水平转弯半径 80 m',
      (i) => {
        if (i === 1) {
          const x = 150,
            y = 112
          return (
            arrow(x, y, x - 14, y - 70, teal, 3, 10) +
            arrow(x, y, x, y + 70, brick, 3, 10) +
            dash(x, y, x, y - 70, gray) +
            arrow(x, y - 70, x - 14, y - 70, blue, 2.5, 6) +
            dot(x, y, 4, ink) +
            t(109, 59, 'N', teal, 16) +
            t(179, 177, 'mg', brick, 16) +
            t(156, 29, '向内的分量', blue, 15) +
            t(263, 75, '竖直方向', edge, 14) +
            t(263, 97, 'N cos θ = mg', ink, 15) +
            t(263, 132, '水平向内', edge, 14) +
            t(263, 155, 'N sin θ', blue, 16) +
            t(180, 212, '无侧向摩擦时，合力水平向内', ink, 14)
          )
        }
        return (
          coast(171) +
          g(175, 133, rail(-157, 0, 159, 13) + g(0, 0, cab(), 0, 1.5), -turn) +
          dash(175, 133, 336, 133, gray) +
          arc(175, 133, 65, -turn, 0, ink, 1.7) +
          label(268, 128, 'θ', ink, 16) +
          label(64, 79, '内侧', ink, 15) +
          label(274, 64, '外侧', ink, 15) +
          (i
            ? arrow(171, 114, 84, 131.4, brick, 2.9, 10) + label(72, 116, '静摩擦', brick, 15)
            : label(178, 39, 'tan θ = 0.2', ink, 15)) +
          t(180, 205, i ? '速度稍大时，摩擦沿坡向下' : '圆心在左，水平半径 80 m', ink, 15)
        )
      },
      [
        [
          '分解支持力',
          String.raw`无侧向摩擦时，$N\cos\theta=mg$，$N\sin\theta=mv^2/r$。相除得 $v=\sqrt{rg\tan\theta}=\sqrt{160}\,\mathrm{m/s}$，约为 $12.65\,\mathrm{m/s}$。`,
        ],
        [
          '判断侧滑趋势',
          '车更快时，水平向内的合力需求增大。相对路面，车有向外侧高处滑动的趋势，静摩擦力因此沿坡向下，指向内侧。',
        ],
      ],
      227
    )
    workFigure(
      'P06-1_4',
      '轻绳长 1 m，与竖直方向成 60°，小球做水平匀速圆周运动',
      (i) => {
        const X = 147,
          Y = 32,
          R = 66 * Math.sqrt(3)
        if (i === 2)
          return (
            l(95, 37, 95, 103, gray, 1.6) +
            l(95, 103, 95 + R, 103, blue, 2.2) +
            l(95, 37, 95 + R, 103, teal, 2.8) +
            dot(95, 37, 3, ink) +
            ball(95 + R, 103, 8, 'ochre') +
            p('M95 93H105V103', edge, 1.5) +
            label(52, 73, '0.5 m', edge, 15) +
            label(174, 48, '1 m', teal, 15) +
            label(144, 126, '圆周半径', blue, 14) +
            t(275, 129, 'ω² = g / h', ink, 15) +
            t(180, 173, 'h 是悬点到圆周平面的距离', edge, 15) +
            t(180, 204, 'ω² = 20 rad²/s²', ink, 16)
          )
        return (
          rail(95, 19, 201) +
          ellipse(X, Y + 66, R, 19, 'none', light, 1.8) +
          dash(X, Y, X, Y + 66, edge) +
          l(X, Y, X + R, Y + 66, ink, 2.2) +
          arc(X, Y, 29, 30, 90, gray) +
          label(174, 78, '60°', edge, 15) +
          dot(X, Y, 3, ink) +
          ball(X + R, Y + 66, 9, 'clay') +
          (i
            ? arrow(X + R, Y + 66, X + R - 45 * Math.sqrt(3), Y + 21, teal, 2.8, 10) +
              arrow(X + R, Y + 66, X + R, Y + 111, brick, 2.8, 10) +
              arrow(X + R, Y + 66, X + R - 45 * Math.sqrt(3), Y + 66, blue, 2.7, 9) +
              label(224, 53, 'T', teal, 15) +
              label(287, 144, 'mg', brick, 15) +
              label(218, 124, '向心合力', blue, 15)
            : label(239, 60, '1 m', ink, 15)) +
          t(180, 172, i ? '竖直平衡，水平指向圆心' : '水平圆周的侧视示意', ink, 15) +
          t(180, 205, i ? '绳的水平分量提供向心力' : 'g = 10 m/s²', edge, 15)
        )
      },
      [
        [
          '竖直与水平分开',
          String.raw`设摆线夹角为 $\theta$。竖直方向 $T\cos\theta=mg$，水平合力 $T\sin\theta=m\omega^2r$，圆周半径为 $r=L\sin\theta$。`,
        ],
        [
          '消去半径和张力',
          String.raw`代入半径并约去 $\sin\theta$，得到 $T=m\omega^2L$。于是 $\omega^2=g/(L\cos\theta)=10/0.5=20\,\mathrm{rad^2/s^2}$。`,
        ],
      ],
      221
    )
  }

  {
    function apex(x, y, R, type) {
      const base = y - R
      return (
        arc(x, y, R, -154, -26, light, 1.8, '5 3') +
        (type < 2
          ? l(x, base, x, y, type ? edge : ink, type ? 5 : 1.9) + wheel(x, y, 7)
          : arc(x, y, R + (type === 2 ? 9 : -9), -154, -26, edge, 6) +
            arc(x, y, R + (type === 2 ? 9 : -9), -154, -26, light, 2) +
            dot(x, y, 3.4, ink)) +
        ball(x, base, 7, type === 3 ? 'clay' : 'ochre')
      )
    }
    fieldFigure(
      'P06-2',
      '同样的顶点速度，换一种约束会怎样',
      String.raw`假设质量 $1\,\mathrm{kg}$ 的小球以 $2\,\mathrm{m/s}$ 经过半径 $0.8\,\mathrm m$ 的竖直圆周最高点，$g=10\,\mathrm{m/s^2}$。所需向下合力只有 $5\,\mathrm N$，但轻绳不能向上推球。`,
      (i) => {
        const possible = i === 1 || i === 3
        return (
          apex(93, 139, 67, i) +
          label(93, 30, ['轻绳', '轻杆', '环内侧', '弧面外侧'][i], ink, 15) +
          arrow(93, 72, 32, 72, blue, 2.8) +
          label(49, 57, '2 m/s', blue, 14) +
          t(93, 165, '圆心', ink, 15) +
          dash(186, 16, 186, 185, light) +
          t(274, 29, '若保持圆周运动', ink, 15) +
          arrow(258, 92, 258, 157, brick, 2.8, 10) +
          dot(258, 92, 3.6, ink) +
          label(259, 177, '重力 10 N', brick, 14) +
          (possible ? arrow(258, 92, 258, 59.5, teal, 2.8, 9) : dash(258, 92, 258, 59.5, teal, 2.4)) +
          t(301, 71, possible ? '5 N' : '需 5 N', teal, 14) +
          t(180, 209, possible ? '可以提供向上的推力' : '虚线所需的推力无法提供', possible ? teal : brick, 15)
        )
      },
      [
        ['绳拴球'],
        [
          '改用杆',
          String.raw`杆能推也能拉。在这个速度下，杆向上推球 $5\,\mathrm N$，与重力合成后向下的合力为 $5\,\mathrm N$，恰能沿圆周运动。`,
        ],
        [
          '环的内侧',
          '球在上方轨壁的下面。轨壁能向下推球，却不能把球向上拉住。以给定速度通过环顶的假设不成立。',
        ],
        [
          '弧的外侧',
          String.raw`弧面在球的下方，可以向上推。支持力为 $5\,\mathrm N$ 时，剩下的合力恰好向下。这和车过凸形桥顶的受力方式相同。`,
        ],
      ],
      223
    )
    workFigure(
      'P06-2_0',
      '小球通过最高点，分别考虑轻绳、轻杆和单侧内轨',
      (i) => {
        return (
          rep(3, (j) => {
            const x = 63 + 116 * j
            return (
              apex(x, 139, 58, j) +
              t(x, 25, ['轻绳', '轻杆', '上方轨壁'][j], ink, 15) +
              (j === 1 && i === 2
                ? arrow(x + 13, 81, x + 13, 41, teal, 2.8, 9)
                : i && j !== 1
                  ? arrow(x + 10, 81, x + 10, 124, brick, 2.8, 9)
                  : '') +
              t(
                x,
                164,
                i === 0 ? '圆心' : j === 1 ? (i === 1 ? '可否向上' : '能向上推') : '只能向下',
                i ? (j === 1 ? teal : brick) : ink
              )
            )
          }) +
          t(
            180,
            203,
            ['球位于圆心的正上方', '图中只讨论约束能施加的力', '杆受压时能对球施加向上的推力'][i],
            ink,
            14
          )
        )
      },
      [
        ['先看单向约束', '球在最高点，圆心在正下方。轻绳只能朝圆心拉球，位于球上方的轨壁也只能向下推球。'],
        ['再看轻杆', '轻杆既能拉也能推。顶点速率较小时，重力可能大于所需向心力，这时轻杆能向上推球。'],
      ],
      219
    )
    workFigure(
      'P06-2_1',
      '质量 2 kg 的小球系在 0.8 m 的绳端，以 4 m/s 通过最低点',
      (i) => {
        const x = i ? 86 : 152,
          y = 33,
          R = 115
        return (
          rail(x - 53, 18, x + 53) +
          panel(x - 11, 24, 22, 13, 'slate') +
          l(x, y, x, y + R, ink, 2.3) +
          wheel(x, y, 5) +
          arc(x, y, R, 55, 125, light, 2.2) +
          ball(x, y + R, 10, 'ochre') +
          dim(x - 32, y, x - 32, y + R, gray) +
          label(x - 34, 97, '0.8 m', edge, 14) +
          arrow(x + 10, y + R, x + 73, y + R, blue, 2.6, 9) +
          label(x + 43, y + R - 12, '4 m/s', blue, 15) +
          (i
            ? arrow(239, 120, 239, 150, brick, 2.8, 9) +
              (i === 2
                ? arrow(239, 120, 239, 30, teal, 2.8, 9) + label(206, 51, '60 N', teal, 15)
                : dash(239, 120, 239, 33, teal, 1.9) + t(215, 52, 'T ?', teal, 15)) +
              dot(239, 120, 4, ink) +
              label(212, 164, '20 N', brick, 15) +
              arrow(300, 120, 300, 60, blue, 2.7, 9) +
              t(302, 45, '合力', blue, 14) +
              t(299, 145, '40 N', blue, 15)
            : t(268, 53, '2 kg', ink, 15) + t(268, 91, 'g = 10 m/s²', edge, 15)) +
          t(180, 200, ['轻绳竖直拉紧', '最低点的向心合力指向上方', '张力减去重力等于 40 N'][i], ink, 14)
        )
      },
      [
        [
          '先求向心合力',
          String.raw`最低点的向心方向为竖直向上。合力应为 $mv^2/R=2\times4^2/0.8=40\,\mathrm N$。`,
        ],
        [
          '算出张力',
          String.raw`向上取正，$T-mg=40\,\mathrm N$，因此 $T=60\,\mathrm N$。若把 $40\,\mathrm N$ 直接当张力，就遗漏了重力。`,
        ],
      ],
      214
    )
    function viaduct(x, y, R, small = false) {
      const phi = small ? 47 : 61
      return (
        rail(x - 0.62 * R, y, x + 0.62 * R, 7) +
        rep(4, (j) => {
          const dx = 0.35 * R * (j - 1.5),
            top = y - Math.sqrt(R * R - dx * dx)
          return panel(x + dx - 6, top, 12, y - top + 2, 'slate')
        }) +
        arc(x, y, R - 5, -90 - phi, -90 + phi, edge, 9) +
        arc(x, y, R, -90 - phi, -90 + phi, ink, 2.8) +
        arc(x, y, R - 3, -90 - phi, -90 + phi, ivory, 1.5, '9 5') +
        auto(x, y - R, 'azure', small ? 0.9 : 1.16)
      )
    }
    workFigure(
      'P06-2_2',
      '汽车以 15 m/s 通过半径 45 m 的凸形桥顶',
      (i) => {
        if (!i)
          return (
            coast(165) +
            viaduct(174, 180, 101) +
            dash(174, 79, 174, 180, blue) +
            label(211, 131, '45 m', blue, 15) +
            dot(174, 180, 3.3, ink) +
            arrow(184, 32, 256, 32, brick, 2.7, 9) +
            label(297, 37, '15 m/s', brick, 15) +
            t(178, 213, '过桥顶时，圆心在汽车下方', ink, 14)
          )
        return (
          viaduct(90, 166, 84, true) +
          dot(90, 166, 3.6, ink) +
          arrow(90, 82, 90, 148, blue, 2.8) +
          label(126, 118, 'a', blue, 15) +
          label(90, 191, '圆心', ink, 15) +
          arrow(246, 89, 246, 159, brick, 2.8, 10) +
          label(221, 161, 'mg', brick, 15) +
          (i === 1
            ? dash(246, 89, 246, 44, teal, 1.8) + label(219, 46, 'N ?', teal, 15)
            : arrow(246, 89, 246, 54, teal, 2.8, 10) + label(213, 54, '0.5 mg', teal, 15)) +
          dot(246, 89, 3.6, ink) +
          arrow(303, 89, 303, 124, blue, 2.6, 9) +
          t(304, 73, '合力', blue) +
          t(307, 146, '0.5 mg', blue, 14) +
          t(180, 217, i === 1 ? '向心加速度 5 m/s²' : '重力减去支持力等于半个重力', ink, 14)
        )
      },
      [
        [
          '看桥的弯曲方向',
          String.raw`凸形桥顶圆心在下，向心加速度为 $15^2/45=5\,\mathrm{m/s^2}$，即 $g/2$。合力指向下方。`,
        ],
        [
          '支持力朝上',
          String.raw`向下取正，$mg-N=mv^2/R$。因此 $N/mg=1-v^2/(gR)=0.5$。在此速度下，支持力仍大于零。`,
        ],
      ],
      232
    )
    workFigure(
      'P06-2_3',
      '小球静止释放，从最低点进入半径 2 m 的单侧光滑圆环内侧',
      (i) => {
        const x = i ? 105 : 214,
          y = i ? 111 : 120,
          R = i ? 69 : 64
        if (!i)
          return (
            o(x, y, R + 4, 'none', ink, 7) +
            o(x, y, R + 4, 'none', '#93b7b3', 3.3) +
            p('M27 24Q65 188 126 188H214', ink, 7) +
            p('M27 24Q65 188 126 188H214', '#93b7b3', 3) +
            ball(24, 24, 7, 'ochre') +
            dim(214, 120, 278, 120, edge) +
            label(248, 111, '2 m', ink, 15) +
            dot(x, y, 3.2, ink) +
            label(73, 25, '静止', ink, 14) +
            t(181, 217, '释放处只示意位置，恰能过环顶', ink, 14)
          )
        return (
          o(x, y, R + 3, 'none', edge, 5) +
          ball(x, y + (i === 1 ? -R : R), 8, 'ochre') +
          dot(x, y, 3.6, ink) +
          label(74, 115, '圆心', ink, 14) +
          (i === 1
            ? arrow(x, y - R, x, y - 16, brick, 2.7) +
              label(136, 84, 'mg', brick, 15) +
              arrow(x, y - R, x - 50, y - R, blue, 2.7) +
              t(262, 61, '环顶', ink, 16) +
              t(261, 103, '支持力为零', teal, 15) +
              t(260, 143, 'v² = gR', blue, 16)
            : arrow(257, 145, 257, 163, brick, 2.8, 9) +
              label(282, 167, 'mg', brick, 15) +
              arrow(257, 145, 257, 37, teal, 2.8, 10) +
              label(287, 54, '6 mg', teal, 15) +
              dot(257, 145, 4, ink) +
              t(107, 84, 'v² = 5gR', blue, 15) +
              arrow(x, y + R, x + 67, y + R, blue, 2.8)) +
          t(180, 219, i === 1 ? '重力独自提供向心力' : '环底需要向上的合力 5 mg', ink, 15)
        )
      },
      [
        [
          '先找过顶临界',
          String.raw`环顶处轨壁只能向下推球。恰好保持接触时，支持力降到零，$mg=mv_{\text{顶}}^2/R$，故 $v_{\text{顶}}^2=gR$。`,
        ],
        [
          '由高度差回推',
          String.raw`环顶高出环底 $2R$。由动能定理，$v_{\text{底}}^2=v_{\text{顶}}^2+4gR=5gR$。环底向上为正，$N-mg=5mg$，所以支持力是重力的 $6$ 倍。`,
        ],
      ],
      234
    )
    workFigure(
      'P06-2_4',
      '轻绳始终绷紧，0.5 kg 小球在竖直平面内做完整圆周运动',
      (i) => {
        if (!i)
          return (
            o(154, 110, 76, 'none', light, 2.1) +
            l(154, 34, 154, 186, edge, 2.2) +
            wheel(154, 110, 8) +
            ball(154, 34, 8, 'clay') +
            ball(154, 186, 8, 'azure') +
            arrow(154, 33, 119, 33, teal, 2.6) +
            arrow(154, 186, 225, 186, teal, 2.6) +
            label(237, 37, '最高点', ink, 15) +
            label(267, 192, '最低点', ink, 15) +
            label(123, 82, 'R', ink, 16) +
            label(123, 144, 'R', ink, 16) +
            t(278, 111, '绳始终绷紧', edge, 14) +
            t(180, 222, '同一小球的两个位置', ink, 15)
          )
        if (i === 1)
          return (
            rep(2, (j) => {
              const x = 85 + j * 185,
                y = 109
              return (
                t(x, 23, j ? '最低点' : '最高点', ink, 15) +
                arrow(x - 15, y, x - 15, y + 38, brick, 2.8, 10) +
                t(x - 24, 165, 'mg', brick, 14) +
                arrow(x + 15, y, x + 15, y + (j ? -53 : 36), teal, 2.8, 10) +
                label(x + 28, j ? 47 : 164, j ? 'T底' : 'T顶', teal) +
                dot(x - 15, y, 3, ink) +
                dot(x + 15, y, 3, ink) +
                t(x, 199, j ? '向上为正' : '向下为正', edge, 14)
              )
            }) +
            dash(180, 13, 180, 193, light) +
            t(181, 226, '箭头只表示方向', ink, 14)
          )
        return (
          o(108, 113, 76, 'none', light, 2.2) +
          l(108, 37, 108, 189, ink, 1.8) +
          wheel(108, 113, 6) +
          ball(108, 37, 8, 'clay') +
          ball(108, 189, 8, 'azure') +
          dim(206, 37, 206, 189, gray) +
          label(206, 115, '2R', ink, 15) +
          t(285, 52, '动能差', ink, 15) +
          t(285, 82, '2 mgR', teal, 16) +
          t(285, 128, '张力差', ink, 15) +
          t(285, 157, '6 mg', brick, 16) +
          t(180, 222, '最低点比最高点多 30 N', ink, 15)
        )
      },
      [
        [
          '向心方向会翻转',
          String.raw`顶点向下，$T_{\text{顶}}+mg=mv_{\text{顶}}^2/R$。底点向上，$T_{\text{底}}-mg=mv_{\text{底}}^2/R$。两式中重力前的符号不同。`,
        ],
        [
          '相减消去未知速度',
          String.raw`轻绳不做功，重力做功给出 $v_{\text{底}}^2-v_{\text{顶}}^2=4gR$。底点方程减顶点方程，得 $T_{\text{底}}-T_{\text{顶}}=4mg+2mg=30\,\mathrm N$。`,
        ],
      ],
      241
    )
  }

  {
    // The gridded cube is a ratio model for powers of a length. It does
    // not replace the spherical volume in any calculation.
    function pieces(x, y, n, k, c) {
      const [edge1, base, mid, glow, light1] = pal(c)
      const P = (i, j, z) => [x + k * (i - z) * 0.86, y + k * ((i + z) * 0.48 - j)]
      const side = (a, b, c1, d, color) =>
        p('M' + [a, b, c1, d].map((q) => P(...q).join(' ')).join('L') + 'Z', edge1, 1.1, color)
      return rep(n, (i) =>
        rep(
          n,
          (j) =>
            side([i, n, j], [i + 1, n, j], [i + 1, n, j + 1], [i, n, j + 1], light1) +
            side([n, i, j], [n, i + 1, j], [n, i + 1, j + 1], [n, i, j + 1], mid) +
            side([j, i, n], [j, i + 1, n], [j + 1, i + 1, n], [j + 1, i, n], glow)
        )
      )
    }
    fieldFigure(
      'P07-1',
      '同一颗卫星，怎样量出行星的质量和密度',
      String.raw`把行星看作球体，忽略自转。行星半径 $R=3200\,\mathrm{km}$。卫星的圆轨道离地 $3200\,\mathrm{km}$，周期 $T=3200\pi\,\mathrm s$。先从星球中心向外量。`,
      (i) => {
        const x = 114,
          y = 119,
          R = 47,
          B = x + 2 * R
        const column = (h, msg, c = ice) => star(286, h, msg, c, 15)
        return (
          sky(360, 252) +
          o(x, y, 2 * R, 'none', '#7bb2bf', 1.8) +
          world(x, y, R, 3) +
          transit(B, y, 0.72, -90) +
          dot(x, y, 3, white) +
          (i < 2
            ? dim(x, y, x + R, y, ice) +
              dim(x + R, y, B, y, peach) +
              star(x + R / 2, y + 22, 'R', ice, 16) +
              star(x + 1.5 * R, y + 22, 'h', peach, 16)
            : dim(x, y, B, y, white) + star(x + R, y + 22, 'r', white, 15)) +
          (i === 0
            ? column(51, '行星半径') +
              column(77, '3200 km') +
              column(114, '轨道高度', peach) +
              column(139, '3200 km', peach) +
              column(188, 'r = R + h', sun)
            : i === 1
              ? arcArrow(x, y, 2 * R, -42, -305, mint, 2.7) +
                arrow(B, y - 17, B, y - 69, mint, 2.9) +
                column(55, '绕行一周') +
                column(81, '2πr', mint) +
                column(118, '周期') +
                column(143, '3200π s', peach) +
                column(185, '4 km/s', sun)
              : i === 2
                ? arrow(B, y, B - 33, y, sun, 2.7) +
                  star(B - 20, y - 14, '引力', sun, 14) +
                  column(57, '轨道加速度') +
                  column(83, '2.5 m/s²', sun) +
                  column(124, '乘 r²') +
                  column(148, '得 GM', peach) +
                  column(188, '再除以 G')
                : dim(x - R, y, x, y, peach) +
                  star(x - R / 2, y + 22, 'R', peach, 15) +
                  pieces(281, 82, 2, 21, 'ochre') +
                  column(157, '半径比 2 ∶ 1', peach) +
                  column(187, '体积比 8 ∶ 1', sun)) +
          star(
            180,
            239,
            [
              '两段合起来才是轨道半径',
              '圆周长除以周期，得到卫星速率',
              '引力加速度由圆周运动测出',
              '用行星本身的体积算平均密度',
            ][i],
            ivory,
            14
          )
        )
      },
      [
        ['量半径'],
        ['算速率', String.raw`$r=6400\,\mathrm{km}$。沿圆周匀速走一圈，速率 $v=2\pi r/T=4\,\mathrm{km/s}$。`],
        [
          '称行星',
          String.raw`只受引力，$a=v^2/r=GM/r^2$。把速度和距离都换成国际单位，算得 $a=2.5\,\mathrm{m/s^2}$，所以 $GM=ar^2=1.024\times10^{14}\,\mathrm{m^3/s^2}$。`,
        ],
        [
          '求密度',
          String.raw`质量除以行星体积 $4\pi R^3/3$，得 $\rho=\dfrac{3\pi}{GT^2}(r/R)^3$。图中小方块提示长度比要取三次方。这里 $r/R=2$，该因子等于 $8$。`,
        ],
      ],
      252
    )
    workFigure(
      'P07-1_0',
      '质量不同的两颗卫星在同一圆轨道，忽略相互作用',
      (i) => {
        const x = 114,
          y = 111,
          R = 83
        return (
          sky(360, 237) +
          o(x, y, R, 'none', '#80b3be', 1.8) +
          world(x, y, 31, 1) +
          rep(2, (j) => {
            const m = j ? 3 : 1,
              v = j ? -1 : 1,
              u = x + v * R,
              c = j ? peach : mint
            return (
              transit(u, y, j ? 0.9 : 0.58, j ? 90 : -90) +
              star(u + (j ? 4 : 0), y - 28, j ? '3m' : 'm', c, 15) +
              (i
                ? arrow(u, y, u - v * 16 * (i === 1 ? m : 2.3), y, c, 2.6) +
                  star(u + v * -11, y + 34, i === 1 ? 'F' : 'a', c, 15)
                : '')
            )
          }) +
          star(280, 47, '同一轨道', ivory, 15) +
          star(280, 75, '质量举例', light, 14) +
          star(280, 101, 'm 和 3m', peach, 15) +
          star(280, 144, ['比较三项', '引力随质量', '加速度相等'][i], mint, 15) +
          star(280, 171, ['F、a、动能', '成正比', '速率也相等'][i], ice, 15) +
          star(
            180,
            221,
            ['位置相隔半圈，中心距相同', '箭头表示各自受到的万有引力', '同样的速率，质量越大动能越大'][i],
            ivory,
            14
          )
        )
      },
      [
        [
          '比较引力',
          String.raw`用 $m$ 和 $3m$ 举例。两颗卫星的中心距都为 $r$，由 $F=GMm/r^2$ 知引力大小随卫星质量成正比。`,
        ],
        [
          '比较加速度',
          String.raw`除以各自质量，得到同样的 $a=GM/r^2$。方向各自指向星球中心。圆周速率均为 $\sqrt{GM/r}$，故动能随质量增大。`,
        ],
      ],
      237
    )
    workFigure(
      'P07-1_1',
      '球形行星表面的重力加速度为每二次方秒十二米，观测点离地一个行星半径',
      (i) => {
        const x = 90,
          y = 106,
          R = 67
        return (
          sky(360, 227) +
          world(x, y, R, 2) +
          dot(x, y, 3, white) +
          rep(2, (j) => {
            const u = x + R * (j + 1),
              c = j ? peach : mint
            return (
              dot(u, y, 4, c) +
              dim(u - R, y + 29, u, y + 29, c) +
              star(u - R / 2, y + 49, j ? 'h = R' : 'R', c, 15) +
              (i === 2 || !j
                ? arrow(u, y, u - 60 / (1 + j) ** 2, y, ink, 5, 11) +
                  arrow(u, y, u - 60 / (1 + j) ** 2, y, c, 2.7, 9)
                : '') +
              star(u, y - 18, j ? '高处' : '地表', c, 14)
            )
          }) +
          (i ? dim(x, y + 63, x + 2 * R, y + 63, ice) + star(x + R, y + 83, '2R', ice, 15) : '') +
          star(290, 60, '地表', mint, 15) +
          star(290, 86, '12 m/s²', mint, 15) +
          star(290, 134, i === 1 ? '中心距加倍' : '高处', peach, 15) +
          star(290, 160, ['?', '平方反比', '3 m/s²'][i], peach, 15) +
          star(
            180,
            214,
            ['向左指向行星中心', '引力公式里的距离从中心算起', '高处的加速度为地表的四分之一'][i],
            ice,
            14
          )
        )
      },
      [
        [
          '找中心距',
          String.raw`$h=R$，高处与中心的距离为 $r=R+h=2R$。两处引力加速度分别为 $GM/R^2$ 和 $GM/(2R)^2$。`,
        ],
        [
          '取平方反比',
          String.raw`$a=12(R/2R)^2\,\mathrm{m/s^2}=3\,\mathrm{m/s^2}$。图中两箭头按 $4:1$ 作图。`,
        ],
      ],
      227
    )
    workFigure(
      'P07-1_2',
      '两颗行星分别有近表圆轨道卫星，周期为二小时和三小时',
      (i) => {
        return (
          sky(360, 233) +
          rep(2, (j) => {
            const x = 90 + j * 180,
              y = 106,
              k = 55,
              angle = 360 / (2 + j),
              c = j ? peach : mint
            return (
              star(x, 24, j ? '乙 · 3 h' : '甲 · 2 h', c, 15) +
              world(x, y, 52, 1 + j) +
              o(x, y, k, 'none', ice, 1.65) +
              (i === 2
                ? arcArrow(x, y, k, -90, -90 - angle, c, 3) +
                  dot(x, y - k, 3, white) +
                  transit(...xy(x, y, k, -90 - angle), 0.54, -angle)
                : transit(x, y - k, 0.57) +
                  (i ? dim(x, y, x + k, y, ivory) + star(x + 22, y + 21, 'r ≈ R', ivory, 14) : '')) +
              star(
                x,
                191,
                i === 2 ? (j ? '1 h 转 120°' : '1 h 转 180°') : i === 1 ? '半径因子相消' : '近表圆轨道',
                c,
                14
              )
            )
          }) +
          star(
            180,
            220,
            ['两图分别按各自行星半径缩放', '密度与周期平方成反比', '密度之比  9 ∶ 4'][i],
            ivory,
            14
          )
        )
      },
      [
        [
          '化去半径',
          String.raw`贴近表面时 $r\approx R$，由 $M=4\pi^2r^3/(GT^2)$ 和 $V=4\pi R^3/3$ 得 $\rho\approx3\pi/(GT^2)$。`,
        ],
        [
          '周期平方',
          String.raw`相同的观测时间内，甲星卫星转角更大。$\rho_\text{甲}/\rho_\text{乙}=(3/2)^2=2.25$。无须假设行星半径相同。`,
        ],
      ],
      233
    )
    workFigure(
      'P07-1_3',
      '卫星绕行周期为 T，轨道离行星表面一个行星半径',
      (i) => {
        const x = 109,
          y = 117,
          R = 44
        return (
          sky(360, 248) +
          o(x, y, 2 * R, 'none', '#a6c9d5', 1.7) +
          world(x, y, R, 2) +
          transit(x, y - 2 * R, 0.81) +
          dot(x, y, 3, white) +
          dim(x, y, x, y - R, mint) +
          dim(x, y - R, x, y - 2 * R, peach) +
          star(x + 16, y - 17, 'R', mint, 15) +
          star(x + 31, y - 61, 'h = R', peach, 14) +
          (i ? dim(x - 11, y - 2 * R, x - 11, y, ice) + star(x - 28, y - R, '2R', ice, 15) : '') +
          (i === 2
            ? pieces(244, 86, 1, 16, 'azure') +
              pieces(304, 86, 2, 16, 'ochre') +
              star(244, 139, 'R', ice, 15) +
              star(305, 139, '2R', sun, 15) +
              star(274, 173, '三次方  1 ∶ 8', peach, 14)
            : star(278, 69, '周期 T', ice, 16) +
              star(278, 109, i ? '质量 ∝ r³' : '求平均密度', mint, 15) +
              star(278, 150, i ? '体积 ∝ R³' : '再检查误差', peach, 15)) +
          star(
            180,
            233,
            ['星球半径和离地高度相同', '计算质量与体积用到的半径不同', '误取中心距，会把质量算小'][i],
            ivory,
            14
          )
        )
      },
      [
        [
          '两种半径',
          String.raw`由 $r=2R$ 和 $GM/r^2=4\pi^2r/T^2$ 得 $M=4\pi^2(2R)^3/(GT^2)$。除以 $4\pi R^3/3$，得 $\rho=24\pi/(GT^2)$。`,
        ],
        [
          '错量一半',
          String.raw`若把高度当成轨道半径，半径就从 $2R$ 误取为 $R$。质量估计只剩真值的 $(1/2)^3=1/8$，行星体积不变，密度也只剩真值的 $1/8$。方块展示立方关系。`,
        ],
      ],
      248
    )
    workFigure(
      'P07-1_4',
      '甲乙两星平均密度相同，甲的半径为乙的三倍，各自圆轨道高度等于行星半径',
      (i) => {
        const y = 110
        return (
          sky(360, 240) +
          rep(2, (j) => {
            const x = j ? 280 : 108,
              R = j ? 15 : 45,
              c = j ? peach : mint
            return (
              o(x, y, 2 * R, 'none', c, 1.6) +
              world(x, y, R, j + 1) +
              dot(x, y, 2.3, white) +
              transit(x + 2 * R, y, 0.53, -90) +
              (!i
                ? dim(x, y, x + R, y, c) + dim(x + R, y, x + 2 * R, y, ice)
                : i === 1
                  ? dim(x, y, x + 2 * R, y, ice)
                  : arrow(x + 2 * R, y - 13, x + 2 * R, y - 13 - 1.4 * R, c, 2.6)) +
              star(x, y + 23, j ? '乙' : '甲', ivory, 14) +
              star(
                x,
                i === 1 ? y + 45 : 190,
                i === 2 ? (j ? 'v' : '3v') : i === 1 ? (j ? '质量 M' : '质量 27M') : j ? '半径 R' : '半径 3R',
                c,
                15
              )
            )
          }) +
          star(
            180,
            227,
            [
              '按同一比例画出中心距与行星半径',
              '中心距之比 3 ∶ 1，质量之比 27 ∶ 1',
              '同样的周期，周长越大速率越大',
            ][i],
            ivory,
            14
          )
        )
      },
      [
        [
          '比较质量',
          String.raw`密度相同，由 $M=\rho\cdot4\pi R^3/3$ 得质量比为 $27:1$。两个轨道半径各是对应行星半径的两倍，故轨道半径比为 $3:1$。`,
        ],
        [
          '比较周期和速率',
          String.raw`$T^2=4\pi^2r^3/(GM)$。半径的三次方与质量同比变化，周期比为 $1:1$。再由 $v=2\pi r/T$ 得速率比为 $3:1$。`,
        ],
      ],
      240
    )
  }

  {
    function coastArc(x, y, near, far, col, half = 0) {
      const a = (far + near) / 2,
        b = Math.sqrt(near * far),
        mid = x + near - a
      return curve(
        (z) => [mid + a * Math.cos(z), y - b * Math.sin(z)],
        half * Math.PI,
        (half + 1) * Math.PI,
        col,
        half ? 1.55 : 2.5,
        96,
        half ? '4 4' : 'none'
      )
    }
    fieldFigure(
      'P07-2',
      '轨道升高，两次短点火和中间的滑行各改变什么',
      String.raw`卫星沿半径为 $r$ 的内圆飞行，目标圆轨道半径为 $3r$。两圈都从星球中心量起。右侧的速率条以初始速率为一个单位。`,
      (i) => {
        const x = 124,
          y = 119,
          R = 32,
          A = x + R,
          B = x - 3 * R
        const speed = [1, Math.sqrt(1.5), Math.sqrt(1.5) / 3, 1 / Math.sqrt(3)]
        const bars = (z, value, name, c) =>
          star(284, z, name, c, 14) + r(235, z + 11, 99, 8, '#1a4656') + r(235, z + 11, value * 80, 8, c)
        const u = i < 2 ? A : B,
          k = i < 2 ? -1 : 1
        return (
          sky(360, 256) +
          o(x, y, R, 'none', '#71a6b5', 1.7) +
          o(x, y, 3 * R, 'none', '#71a6b5', 1.7) +
          world(x, y, 17, 1) +
          dot(x, y, 2, white) +
          (i
            ? coastArc(x, y, R, 3 * R, peach) +
              (i !== 3 ? coastArc(x, y, R, 3 * R, peach, 1) : arc(x, y, 3 * R, 0, 360, mint, 2.7))
            : '') +
          dot(A, y, 3, peach) +
          dot(B, y, 3, mint) +
          star(A + 17, y + 7, 'A', peach, 15) +
          star(B + 18, y + 6, 'B', mint, 15) +
          transit(u, y, 0.57, k * 90) +
          arrow(u, y + k * 15, u, y + k * (15 + 46 * speed[i]), sun, 2.9) +
          bars(42, 1, '内圆速率', ice) +
          bars(93, speed[i], ['从 A 出发', 'A 点火后', '刚到 B', 'B 点火后'][i], sun) +
          bars(144, speed[3], '外圆速率', mint) +
          star(284, 199, '速率比较', light, 14) +
          star(
            180,
            241,
            ['从内圆向外圆转移', '沿切线加速，进入转移椭圆', '向外飞行，引力做负功', '在 B 再加速，进入外圆'][
              i
            ],
            ivory,
            15
          )
        )
      },
      [
        [
          '原圆',
          String.raw`$v_0=\sqrt{GM/r}$，目标圆轨道需要 $v_0/\sqrt3$。两条圆轨道没有交点，不能直接从一条跳到另一条。`,
        ],
        [
          '第一次点火',
          String.raw`在 A 点向前加速，低于逃逸速度。位置几乎不动，引力来不及改变，卫星开始偏离原圆，进入以 A 为近心点的椭圆。`,
        ],
        [
          '关机滑行',
          String.raw`沿橙色实线飞向 B，速度逐渐减小。到达 B 时速率还低于外圆所需速率。若不点火，卫星会顺着橙色虚线回到低处。`,
        ],
        [
          '第二次点火',
          String.raw`在 B 再次沿运动方向补速，达到当地圆周速率。两次点火都使速率增加，但中间的下降量更大，所以最后的速率比出发时小。`,
        ],
      ],
      256
    )
    workFigure(
      'P07-2_0',
      '一颗卫星要始终保持在同一地面点的正上方',
      (i) => {
        const x = 114,
          y = 112,
          R = 46
        const ground = (deg, c) => o(...xy(x, y, R, deg), 4, c, ink, 1.3)
        const link = (deg) =>
          l(x, y, ...xy(x, y, 91, deg), sun, 2) +
          ground(deg, sun) +
          transit(...xy(x, y, 91, deg), 0.69, deg - 90)
        return (
          sky(360, 241) +
          (i === 1
            ? world(x, y, R, 2) +
              l(x, y - 77, x, y + 77, ice, 1.6) +
              arrow(x, y - 61, x, y - 84, ice, 1.9) +
              star(x + 20, y - 72, '北', ivory, 14) +
              l(17, y, 211, y, peach, 2.1) +
              l(...xy(x, y, 92, 145), ...xy(x, y, 92, -35), mint, 2.3) +
              ground(0, peach) +
              transit(...xy(x, y, 92, -35), 0.69, -125) +
              star(282, 63, '赤道平面', peach, 15) +
              star(282, 96, '倾斜轨道', mint, 15) +
              star(282, 128, '会离开赤道', ivory, 14) +
              star(282, 157, '侧面观察', ice, 14)
            : (i === 2 ? o(x, y, 91, 'none', '#6195a2', 1.6) : '') +
              world(x, y, R, 2) +
              link(i === 2 ? -90 : 0) +
              (i === 2
                ? dash(x, y, x + 91, y, light) +
                  ground(0, light) +
                  dot(x + 91, y, 3.5, light) +
                  arcArrow(x, y, 91, -4, -78, mint, 2.7) +
                  arcArrow(x, y, R, -8, -81, peach, 2.7) +
                  star(282, 58, '从北极上空看', ivory, 14) +
                  star(282, 96, '卫星转 90°', mint, 14) +
                  star(282, 131, '地面转 90°', peach, 14) +
                  star(282, 167, '同向同步', sun, 15)
                : p('M211 92L231 65H250', ice, 1.6) +
                  p('M160 105L184 55H203', sun, 1.6) +
                  p('M114 117L159 155H209', ivory, 1.6) +
                  star(281, 70, '卫星', ice, 15) +
                  star(229, 60, '地面站', sun, 15) +
                  star(236, 160, '地心', ivory, 15)) +
              dot(x, y, 3.3, white)) +
          star(
            180,
            226,
            ['要求三点始终在同一条射线上', '侧视示意，轨道平面须通过地心', '赤道上空，同向同角速度的圆轨道'][
              i
            ],
            ivory,
            14
          )
        )
      },
      [
        [
          '检查轨道面',
          String.raw`在地心引力作用下，轨道平面通过地心。若卫星绕行时纬度改变，它就会偏离地面站的正上方。能始终保持固定纬度的圆轨道在赤道平面内。`,
        ],
        [
          '检查转角',
          String.raw`还要与地球自转同向，时时具有相同的角速度。赤道平面内的同向同步圆轨道满足条件。轨道若倾斜，即使周期相同，星下点的纬度也会变化。`,
        ],
      ],
      241
    )
    workFigure(
      'P07-2_1',
      '同一星球外两条圆轨道的半径之比为四比一',
      (i) => {
        const x = 114,
          y = 113,
          R = 23
        const coefficient = (j) => (j ? 4 : 1)
        return (
          sky(360, 241) +
          world(x, y, 11, 3) +
          rep(2, (j) => {
            const k = coefficient(j),
              u = x + k * R,
              c = j ? peach : mint
            return (
              o(x, y, k * R, 'none', '#7fb0bd', 1.7) +
              (i === 2
                ? arc(x, y, k * R, 0, j ? -45 : -360, c, 3) +
                  dot(u, y, 3.6, c) +
                  transit(...xy(x, y, k * R, j ? -45 : 0), 0.55, j ? -135 : -90)
                : transit(u, y, 0.55, -90) +
                  (i
                    ? arrow(u, y - 15, u, y - 15 - 40 / Math.sqrt(k), c, 2.7)
                    : dim(x, y + 16 + 24 * j, u, y + 16 + 24 * j, c) +
                      star((x + u) / 2, y + 34 + 24 * j, j ? '4r' : 'r', c, 15)))
            )
          }) +
          star(282, 60, '内圆', mint, 15) +
          star(282, 87, ['半径 r', '速率 v', '已走一圈'][i], mint, 15) +
          star(282, 130, '外圆', peach, 15) +
          star(282, 157, ['半径 4r', '速率 v / 2', '只转 45°'][i], peach, 15) +
          star(
            179,
            227,
            ['都在同一中心天体的引力场中', '外圆周长增至四倍，速率减半', '外圆周期为内圆的八倍'][i],
            ivory,
            14
          )
        )
      },
      [
        ['比较速率', String.raw`由 $v=\sqrt{GM/r}$ 知，轨道半径变为 $4$ 倍，速率变为原来的一半。`],
        [
          '比较周期',
          String.raw`外圆要多走路程，周长为内圆的 $4$ 倍。用 $T=2\pi r/v$，周期比为 $4/(1/2)=8$。也可由 $T^2\propto r^3$ 求出。`,
        ],
      ],
      241
    )
    workFigure(
      'P07-2_2',
      '在 A 点沿圆轨道的切线瞬时加速，关机后进入以 A 为近地点的椭圆',
      (i) => {
        const y = 110,
          R = 78
        if (!i)
          return (
            sky(360, 232) +
            world(152, y, 31, 3) +
            o(152, y, R, 'none', ice, 1.8) +
            coastArc(152, y, R, 1.65 * R, peach) +
            coastArc(152, y, R, 1.65 * R, peach, 1) +
            transit(152 + R, y, 0.77, -90) +
            arrow(152 + R, y - 18, 152 + R, y - 70, sun, 2.7) +
            star(253, y + 6, 'A', sun, 16) +
            star(301, 78, '原圆', ice, 15) +
            star(301, 111, '转移椭圆', peach, 15) +
            star(301, 146, '切向点火', sun, 15) +
            star(180, 218, '只比较 A 附近点火前后两瞬间', ivory, 14)
          )
        return (
          sky(360, 232) +
          rep(2, (j) => {
            const x = 75 + 177 * j,
              R = 51,
              u = x + R
            return (
              world(x, y, 21, 3) +
              o(x, y, R, 'none', '#82bac5', 1.65) +
              (j ? coastArc(x, y, R, 1.65 * R, peach) : '') +
              transit(u, y, 0.56, -90) +
              star(u + 18, y + 5, 'A', sun, 15) +
              dim(x, y + 22, u, y + 22, white) +
              star(x + 24, y + 42, 'r', ivory, 15) +
              (i === 1
                ? arrow(u, y, u - 31, y, sun, 2.8)
                : arrow(u, y, u - 31, y, sun, 2.8) +
                  arrow(u, y - 15, u, y - 15 - 35 * (j ? Math.sqrt(3.3 / 2.65) : 1), mint, 2.7)) +
              star(x + 10, 29, j ? '刚关机' : '点火前', ivory, 15) +
              star(
                x + 10,
                188,
                i === 1 ? '引力加速度' : j ? '速率增大' : '原圆速率',
                i === 1 ? sun : mint,
                14
              )
            )
          }) +
          star(180, 218, i === 1 ? '位置几乎不变，黄色箭头等长' : '按切向点火，绿色速度箭头变长', ivory, 14)
        )
      },
      [
        [
          '同一点看引力',
          String.raw`两瞬间中心距 $r$ 相同。卫星在这两瞬间都只受万有引力，故引力加速度 $GM/r^2$ 大小相同、方向相同。`,
        ],
        [
          '再看速度',
          String.raw`沿速度方向点火对卫星做正功，速率增大。所比较的是 A 点前后两个瞬间，不能套用两个不同半径的圆轨道速率公式。`,
        ],
      ],
      232
    )
    workFigure(
      'P07-2_3',
      '原圆半径为 r、周期两小时，点火后近心距 r、远心距 7r',
      (i) => {
        const x = 236,
          y = 113,
          R = 28,
          A = x + R,
          B = x - 7 * R,
          a = 4 * R,
          mid = x - 3 * R
        const half = (flag) =>
          f(`M${B} ${y}a${a} ${R * Math.sqrt(7)} 0 0 ${flag} ${2 * a} 0Z`, flag ? '#70432b' : '#194a56')
        return (
          sky(360, 236) +
          (i === 2 ? half(0) + half(1) : '') +
          o(x, y, R, 'none', '#8fbecd', 1.65) +
          coastArc(x, y, R, 7 * R, peach) +
          coastArc(x, y, R, 7 * R, peach, 1) +
          world(x, y, 14, 1) +
          dot(B, y, 3, white) +
          transit(A, y, 0.63, -90) +
          star(A + 38, y + 4, '近心点', ice, 14) +
          star(B + 1, y - 13, '远心点', ice, 14) +
          (i < 2
            ? dim(B, y, x, y, peach) +
              dim(x, y, A, y, mint) +
              star((B + x) / 2, y + 22, '7r', peach, 15) +
              star((x + A) / 2 + 1, y + 19, 'r', mint, 16) +
              (i
                ? dot(mid, y, 4, sun) +
                  dim(mid, y - 18, A, y - 18, sun) +
                  star((mid + A) / 2, y - 32, 'a = 4r', sun, 15)
                : '')
            : l(B, y, A, y, ice, 1.7) +
              star(mid, y - 34, '8 h', peach, 16) +
              star(mid, y + 41, '8 h', mint, 16)) +
          star(302, 56, '原圆 2 h', mint, 15) +
          star(
            180,
            222,
            ['上方实线为飞行路径', '长轴为 8r，周期公式使用半长轴', '两半面积相等，各用半个周期'][i],
            ivory,
            14
          )
        )
      },
      [
        [
          '取半长轴',
          String.raw`椭圆长轴的两端是近心点和远心点。焦点到这两点的距离之和为 $r+7r=8r$，半长轴 $a=4r$。`,
        ],
        [
          '完整周期折半',
          String.raw`开普勒第三定律给出 $T_{\text{椭}}=2\times4^{3/2}\,\mathrm h=16\,\mathrm h$。两半椭圆面积相同，按开普勒第二定律，飞行时间相同。首次到远心点用 $8\,\mathrm h$。`,
        ],
      ],
      236
    )
    workFigure(
      'P07-2_4',
      '同平面同向绕地球的两颗卫星，周期四小时和六小时，起始从地心看同向',
      (i) => {
        const x = 118,
          y = 112,
          R = 71
        return (
          sky(360, 239) +
          world(x, y, 35, 2) +
          dot(x, y, 3, white) +
          rep(2, (j) => {
            const k = R * (j ? 1.5 ** (2 / 3) : 1),
              c = j ? peach : mint
            const deg = i === 1 ? (j ? -60 : -90) : 0
            return (
              o(x, y, k, 'none', '#83aebd', 1.6) +
              (!i || i === 2
                ? l(x, y, x + k, y, c, 1.7) + arcArrow(x, y, k, -14, i === 2 ? -335 : -42, c, 2.6)
                : arcArrow(x, y, k, -1, deg + 10, c, 2.6) + l(x, y, ...xy(x, y, k, deg), c, 1.8)) +
              (i === 2
                ? rep(j ? 2 : 3, (a) => o(257 + 25 * a + (j ? 12.5 : 0), 101 + 77 * j, 7, 'none', c, 2.2))
                : '') +
              star(282, 55 + 77 * j, j ? '外圈 6 h' : '内圈 4 h', c, 15) +
              star(
                282,
                81 + 77 * j,
                i === 0
                  ? '初始对齐'
                  : i === 1
                    ? j
                      ? '转过 60°'
                      : '转过 90°'
                    : j
                      ? '走完 2 圈'
                      : '走完 3 圈',
                c,
                14
              )
            )
          }) +
          rep(2, (j) => {
            const k = R * (j ? 1.5 ** (2 / 3) : 1),
              deg = i === 1 ? (j ? -60 : -90) : 0
            return transit(...xy(x, y, k, deg), 0.49, deg - 90)
          }) +
          (i === 1 ? arc(x, y, 48, -90, -60, sun, 2.7) + star(158, 68, '30°', sun, 14) : '') +
          star(
            180,
            226,
            [
              '从地心向外看，两星在同一条射线上',
              '经过一小时，内圈多转三十度',
              '内圈多追一整圈，两星再次同向',
            ][i],
            ivory,
            14
          )
        )
      },
      [
        [
          '一小时后',
          String.raw`内圈每小时转过 $360^\circ/4=90^\circ$，外圈每小时转过 $60^\circ$。从地心看，两星的夹角先以每小时 $30^\circ$ 增大。`,
        ],
        [
          '相差一整圈',
          String.raw`首次再次同向，内星需多转一整圈。$\Delta t=360^\circ/(30^\circ/\mathrm h)=12\,\mathrm h$。只多转半圈时，地球位于两星之间。`,
        ],
      ],
      239
    )
  }

  {
    fieldFigure(
      'P08-1',
      '从起步到匀速，同时看牵引力、功率和加速度',
      String.raw`水平轨道上的机车质量 $4\,\mathrm t$，阻力恒为 $2\,\mathrm{kN}$。以 $6\,\mathrm{kN}$ 的牵引力起步，额定功率为 $72\,\mathrm{kW}$。刚起步时有向前的合力，车速和牵引功率仍为零。`,
      (i) => {
        const v = 12 * i,
          F = i < 2 ? 6 : 6 / i,
          P = F * v,
          a = (F - 2) / 4
        const q = graph({
          x1: 36,
          y1: 6,
          xt: [0, 12, 24, 36],
          yt: [2, 4, 6],
          header: 110,
          top: 129,
          bottom: 200,
          yname: 'F (kN)',
          xname: 'v (m/s)',
          left: 43,
          right: 251,
        })
        return (
          coast(66) +
          elevated(66) +
          engine(123, 66, 0.91, 'jade', i) +
          arrow(125, 20, 125 + 16 * F, 20, teal, 2.7) +
          arrow(125, 20, 93, 20, brick, 2.7) +
          label(64, 26, '2 kN', brick, 15) +
          label(257, 25, F + ' kN', teal, 15) +
          label(270, 55, v + ' m/s', ink, 15) +
          q.axes +
          q.trace(
            [
              [0, 6],
              [12, 6],
            ],
            teal
          ) +
          curve((u) => [q.X(u), q.Y(72 / u)], 12, 36, teal, 2.6) +
          l(q.X(0), q.Y(2), q.X(36), q.Y(2), brick, 1.9) +
          dash(q.X(v), q.Y(F), q.X(v), q.Y(0), blue) +
          q.point(v, F, blue) +
          t(306, 135, '功率', edge, 14) +
          t(306, 157, P + ' kW', ink, 15) +
          t(158, 110, '牵引力随车速变化', teal, 14) +
          t(180, 247, `此时加速度 ${fmt(a)} m/s²`, ink, 15)
        )
      },
      [
        ['从静止起步'],
        [
          '到额定功率',
          String.raw`起步阶段合力恒定，$a=(6-2)/4=1\,\mathrm{m/s^2}$。由 $P=Fv$，当 $v_1=72/6=12\,\mathrm{m/s}$ 时达到额定功率。`,
        ],
        [
          '恒功率加速',
          String.raw`车速加倍到 $24\,\mathrm{m/s}$，功率仍为 $72\,\mathrm{kW}$，牵引力减到 $3\,\mathrm{kN}$。合力向前，故继续加速。`,
        ],
        [
          '极限车速',
          String.raw`当牵引力减到与阻力相等时，加速度趋近于零，车速趋近于 $v_\text{m}=72/2=36\,\mathrm{m/s}$。这个速度高于开始恒功率运行时的车速。`,
        ],
      ],
      263
    )
    workFigure(
      'P08-1_0',
      '起重机用竖直钢索吊着重物，保持高度不变，水平匀速移动',
      (i) => {
        const x = i ? 245 : 99
        const mobile = (u) =>
          panel(u - 23, 32, 46, 19, 'ochre') +
          wheel(u - 12, 32, 7, 'slate') +
          wheel(u + 12, 32, 7, 'slate') +
          l(u, 51, u, 117, ink, 2.2) +
          pulley(u, 122, 8) +
          crate(u, 159, 56, 33, 'sand')
        return (
          coast(178) +
          pier(0, 178, 360, 17) +
          rep(
            2,
            (j) => panel(j ? 325 : 17, 28, 17, 151, 'slate') + panel(j ? 319 : 11, 169, 29, 12, 'slate')
          ) +
          rail(10, 19, 350, 15) +
          tint(0.35, mobile(i ? 99 : 245)) +
          mobile(x) +
          dash(51, 159, 310, 159, edge) +
          arrow(113, 111, 228, 111, blue, 2.9) +
          label(168, 99, '水平移动', blue, 15) +
          (i
            ? arrow(245, 124, 245, 63, brick, 2.9) +
              label(281, 80, '拉力', brick, 15) +
              p('M233 111v-12h12', ink, 1.8) +
              (i === 2 ? dot(245, 111, 3.4, teal) + label(163, 73, '水平分力为零', teal, 15) : '')
            : label(147, 59, '钢索竖直', ink, 14)) +
          t(
            180,
            221,
            ['只看钢索拉力对重物的功', '拉力与重物的位移夹角为 90°', '沿位移方向的分力为零，功为零'][i],
            ink,
            14
          )
        )
      },
      [
        ['辨认夹角', '重物受到竖直向上的拉力，位移却是水平的。沿位移方向，拉力的分量为零。'],
        [
          '核对功',
          String.raw`$W=Fx\cos90^\circ=0$。同样，瞬时功率 $Fv\cos90^\circ$ 也为零。若改为竖直提升，夹角就会改变。`,
        ],
      ],
      235
    )
    workFigure(
      'P08-1_1',
      '箱子以每秒二米水平前进，五十牛的拉力斜向上，与水平面成六十度角',
      (i) => {
        const x = 99,
          y = 145,
          dx = 31,
          dy = dx * Math.sqrt(3),
          u = x + dx,
          v = y - dy
        const hand =
          walker(178, 161, 4.4, -1) +
          g(
            u,
            v,
            crisp(
              r(1, -4, 32, 12, ink) +
                r(8, -2, 24, 7, '#27907b') +
                r(13, -2, 15, 3, mint) +
                r(-4, -5, 15, 15, '#52382b') +
                r(-1, -3, 10, 9, '#efb87a') +
                r(-3, -4, 7, 4, '#ffdf9f')
            )
          )
        return (
          coast(161) +
          pier(0, 161, 360, 12) +
          crate(75, 161, 55, 42, 'sand') +
          (i ? tint(0.2, hand) : hand) +
          arrow(x, y, u, v, brick, 3.2, 9) +
          label(77, 101, '50 N', brick, 15) +
          arrow(68, 189, 191, 189, blue, 2.7) +
          t(235, 194, '2 m/s', blue, 15) +
          dash(x, y, x + 90, y, ink, 1.7) +
          arc(x, y, 22, -60, 0, edge, 1.8) +
          label(x + 48, y - 15, '60°', ink, 15) +
          (i
            ? dash(u, v, u, y, teal, 1.6) +
              arrow(x, y, u, y, teal, 3.2, 8) +
              label(126, 166, '25 N', teal, 14) +
              p(`M${u - 7} ${y}v-7h7`, teal, 1.6)
            : '') +
          (i === 2
            ? label(272, 55, '水平分力', teal, 15) +
              label(272, 81, '× 速率', ink, 15) +
              label(272, 107, '50 W', brick, 16)
            : '') +
          t(
            180,
            219,
            ['蓝箭头为箱子速度，拉力斜向上', '只保留沿速度方向的分力', '功率为沿速度方向的分力乘速率'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '取水平分量',
          String.raw`拉力在速度方向的分量为 $F\cos60^\circ=25\,\mathrm N$。竖直分力没有对应的竖直位移。`,
        ],
        [
          '求瞬时功率',
          String.raw`$P=(F\cos60^\circ)v=25\times2=50\,\mathrm W$。匀速时合力功率为零，拉力本身仍在做正功。`,
        ],
      ],
      230
    )
    function roadCar(force, i) {
      return (
        coast(134) +
        rail(0, 134, 360, 19) +
        rep(12, (j) => r(6 + 30 * j, 144, 15, 2, ivory)) +
        auto(151, 132, 'jade', 1.69) +
        (i ? arrow(153, 68, 153 + 43 * force, 68, teal, 3.2) + label(254, 54, force + ' kN', teal, 15) : '') +
        arrow(153, 68, 110, 68, brick, 3.2) +
        label(109, 54, '1 kN', brick, 15)
      )
    }
    workFigure(
      'P08-1_2',
      '水平道路，质量一吨，牵引功率六十千瓦，阻力一千牛，瞬时车速每秒二十米',
      (i) =>
        roadCar(3, i) +
        arrow(212, 112, 291, 112, blue, 2.9) +
        label(266, 101, '20 m/s', blue, 14) +
        label(180, 23, '牵引功率 60 kW', ink, 15) +
        (i === 2
          ? arrow(153, 176, 239, 176, ink, 2.9) + t(102, 181, '合力 2 kN', ink, 15)
          : t(180, 184, i ? '牵引力 3 kN' : '牵引力大小未知', ink, 15)) +
        t(180, 216, i === 2 ? '加速度向右，大小为 2 m/s²' : '汽车质量 1000 kg', ink, 15),
      [
        [
          '由功率找牵引力',
          String.raw`牵引力与速度同向，$F=P/v=60000/20=3000\,\mathrm N$。恒功率时牵引力随速度而变，取题给的这个时刻。`,
        ],
        [
          '由合力求加速度',
          String.raw`阻力与牵引力相反。合力 $3000-1000=2000\,\mathrm N$，加速度 $a=2000/1000=2\,\mathrm{m/s^2}$。`,
        ],
      ],
      231
    )
    workFigure(
      'P08-1_3',
      '汽车从静止以每二次方秒二米匀加速，牵引功率达到六十千瓦后保持不变',
      (i) => {
        if (!i)
          return (
            roadCar(3, 0) +
            label(181, 24, '质量 1000 kg', ink, 15) +
            arrow(204, 110, 287, 110, blue, 2.9) +
            label(267, 98, '2 m/s²', blue, 15) +
            t(180, 182, '先匀加速，再恒功率', ink, 15) +
            t(180, 213, '切换条件为牵引功率达到 60 kW', ink, 15)
          )
        if (i === 1) {
          const q = graph({ x1: 10, y1: 20, xt: [0, 5, 10], yt: [10, 20], top: 52, bottom: 166, right: 289 })
          return (
            q.fill(
              [
                [0, 0],
                [10, 20],
                [10, 0],
              ],
              fog
            ) +
            q.axes +
            q.trace(
              [
                [0, 0],
                [10, 20],
              ],
              teal
            ) +
            q.point(10, 20) +
            label(201, 44, '达到 60 kW', brick, 15) +
            label(219, 138, '100 m', teal, 16) +
            t(181, 220, '匀加速阶段的速度和位移', ink, 15)
          )
        }
        const q = graph({
          x1: 60,
          y1: 3,
          xt: [0, 20, 40, 60],
          yt: [1, 2, 3],
          top: 45,
          bottom: 171,
          yname: 'F (kN)',
          xname: 'v (m/s)',
          right: 271,
        })
        return (
          q.axes +
          q.trace(
            [
              [0, 3],
              [20, 3],
            ],
            teal
          ) +
          curve((v) => [q.X(v), q.Y(60 / v)], 20, 60, teal, 2.7) +
          q.trace(
            [
              [0, 1],
              [60, 1],
            ],
            brick
          ) +
          q.point(20, 3) +
          q.point(60, 1) +
          label(215, 47, '牵引力', teal, 15) +
          label(113, 122, '恒阻力', brick, 14) +
          t(180, 222, '牵引力逐渐减至与阻力相等', ink, 15)
        )
      },
      [
        [
          '匀加速到切换',
          String.raw`$F=ma+f=3000\,\mathrm N$。切换时 $v_1=P/F=20\,\mathrm{m/s}$，用时 $v_1/a=10\,\mathrm s$。速度与时间图下三角形的面积为 $100\,\mathrm m$。`,
        ],
        [
          '极限车速',
          String.raw`保持 $60\,\mathrm{kW}$ 后，牵引力按 $F=P/v$ 下降。当 $F=f$，合力为零，所以车速趋近 $P/f=60\,\mathrm{m/s}$。第二幅图的横轴是车速。`,
        ],
      ],
      236
    )
    workFigure(
      'P08-1_4',
      '输入功率二千瓦的水泵将水提升八米，效率百分之八十，忽略出水动能',
      (i) => {
        function reservoir(x, y, w, h) {
          return (
            panel(x, y - 5, 6, h + 8, 'slate') +
            panel(x + w - 6, y - 5, 6, h + 8, 'slate') +
            panel(x, y + h, w, 7, 'slate') +
            r(x + 6, y, w - 12, h, '#7ecfd4') +
            r(x + 6, y, w - 12, 3, ice) +
            rep(5, (j) => r(x + 9 + ((j * 33) % (w - 37)), y + 6 + 3 * j, 18, 2, j % 2 ? '#4babbc' : ice))
          )
        }
        return (
          coast(178) +
          reservoir(13, 151, 110, 27) +
          reservoir(227, 57, 119, 31) +
          rep(2, (j) => panel(237 + 97 * j, 95, 8, 88, 'slate')) +
          crisp(
            r(86, 119, 87, 14, ink) +
              r(160, 34, 14, 99, ink) +
              r(168, 34, 93, 14, ink) +
              r(247, 38, 14, 21, ink) +
              r(86, 121, 82, 8, mint) +
              r(163, 37, 8, 90, mint) +
              r(170, 37, 86, 8, mint) +
              r(250, 42, 8, 18, mint) +
              r(77, 123, 12, 48, ink) +
              r(80, 125, 6, 46, mint) +
              r(79, 123, 9, 5, mint)
          ) +
          panel(65, 97, 61, 41, 'azure') +
          wheel(95, 118, 15, 'ochre') +
          arrow(167, 108, 167, 63, teal, 2.5) +
          dim(207, 151, 207, 57, edge) +
          label(199, 110, '8 m', ink, 15, 'end') +
          label(67, 31, '输入 2 kW', blue, 15) +
          label(67, 56, '效率 80%', ink, 14) +
          (i ? label(68, 81, '有效 1.6 kW', teal, 14) : '') +
          (i === 2 ? label(287, 121, '60 s', blue, 15) + label(287, 144, '1200 kg', teal, 15) : '') +
          t(
            180,
            216,
            ['水面高度差决定每千克水增加的势能', '有效功率等于输入功率乘效率', '一分钟的有效功为 96000 J'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '算有效功',
          String.raw`输入功率 $2\,\mathrm{kW}$，提升效率为 $80\%$，有效功率为 $1600\,\mathrm W$。一分钟内增加的重力势能为 $1600\times60=96000\,\mathrm J$。`,
        ],
        [
          '换成质量',
          String.raw`每千克水提升 $8\,\mathrm m$ 需 $80\,\mathrm J$，故每分钟最多提升 $96000/80=1200\,\mathrm{kg}$。`,
        ],
      ],
      231
    )
  }

  {
    fieldFigure(
      'P08-2',
      '从合力随位置的图线追踪动能，先检查能否到达',
      String.raw`小车从原点向右出发，初动能为 $7\,\mathrm J$。图中合力随位置均匀减小。横轴为位置，纵轴是力沿向右方向的分量。`,
      (i) => {
        const q = graph({
          x1: 8,
          y0: -10,
          y1: 6,
          xt: [0, 3, 7, 8],
          yt: [-10, -8, 6],
          left: 52,
          right: 286,
          top: 82,
          bottom: 221,
          header: 63,
          xname: 'x (m)',
          yname: 'F (N)',
        })
        const x = q.X([0, 3, 7, 7][i])
        return (
          r(0, 0, 360, 31, '#dfefee') +
          cloud(163, 23, 0.9) +
          rail(16, 31, 319, 11) +
          cart(x, 31, i === 3 ? 'clay' : 'ochre') +
          (i === 0
            ? arrow(x, 11, x + 48, 11, blue, 2.6)
            : i === 1
              ? arrow(x, 11, x + 48 * Math.sqrt(16 / 7), 11, blue, 2.6)
              : i === 3
                ? arrow(x, 11, x - 48, 11, brick, 2.6)
                : '') +
          label(
            i < 2 ? 279 : 101,
            23,
            ['初动能 7 J', '16 J', '动能为零', '随后向左返回'][i],
            i === 3 ? brick : ink,
            14
          ) +
          (i
            ? q.fill(
                [
                  [0, 0],
                  [0, 6],
                  [3, 0],
                ],
                fog
              )
            : '') +
          (i > 1
            ? q.fill(
                [
                  [3, 0],
                  [7, 0],
                  [7, -8],
                ],
                warm
              ) + dash(q.X(7), q.Y(0), q.X(7), q.Y(-8), brick, 1.7)
            : '') +
          q.axes +
          q.trace(
            [
              [0, 6],
              [3, 0],
            ],
            teal
          ) +
          q.trace(
            [
              [3, 0],
              [8, -10],
            ],
            brick
          ) +
          q.point(3, 0) +
          (i ? label(81, 117, '+9 J', teal, 14) : '') +
          (i > 1 ? label(222, 146, '−16 J', brick, 14) : '') +
          (i === 3
            ? dash(q.X(8), q.Y(0), q.X(8), q.Y(-10), gray) + label(288, 174, '未到达', gray, 14)
            : '') +
          t(
            180,
            267,
            [
              '正方向上，横轴上方表示正功',
              '动能先由 7 J 增至 16 J',
              '正好走到 7 m，余下动能为零',
              '合力仍向左，8 m 处无法到达',
            ][i],
            ink,
            14
          )
        )
      },
      [
        ['读坐标'],
        [
          '前三米',
          String.raw`合力为正，动能增加。正三角形面积为 $\tfrac12\times3\times6=9\,\mathrm J$。到 $3\,\mathrm m$ 处合力为零，动能此时最大，等于 $16\,\mathrm J$。`,
        ],
        [
          '找到零速',
          String.raw`从 $3$ 到 $7\,\mathrm m$，合力做功 $-\tfrac12\times4\times8=-16\,\mathrm J$。恰好消耗全部动能，速度降为零。`,
        ],
        [
          '检查终点',
          String.raw`若直接把 $0$ 到 $8\,\mathrm m$ 的面积都加上，会得到负动能。这里应回到第一次速度为零的位置，检查合力方向。$7\,\mathrm m$ 处合力向左，车会折返。`,
        ],
      ],
      281
    )
    workFigure(
      'P08-2_0',
      '直线运动过程中，合力在某一段做功负十二焦耳',
      (i) => {
        if (!i)
          return (
            coast(128) +
            rail(0, 128, 360, 14) +
            cart(75, 128, 'azure') +
            tint(0.62, cart(286, 128, 'ochre')) +
            dim(75, 164, 286, 164, ink) +
            label(182, 169, '考察这段运动', ink, 15) +
            label(181, 49, '合力功  −12 J', brick, 18) +
            label(74, 83, '状态一', blue, 14) +
            label(285, 83, '状态二', edge, 14) +
            t(180, 211, '初末速度和各个分力都没有给出', ink, 14)
          )
        const bar = (y, n, c, txt) =>
          r(72, y - 12, n * 13, 16, c) +
          t(60, y + 1, txt, ink, 14, 'end') +
          t(84 + n * 13, y + 2, n + ' J', ink, 14, 'start')
        return (
          t(180, 27, '举例取初动能 16 J', ink, 15) +
          bar(61, 16, teal, '初态') +
          bar(99, 4, blue, '末态') +
          dim(124, 104, 280, 104, brick) +
          t(202, 127, '减少 12 J', brick, 14) +
          (i === 2
            ? arrow(178, 167, 255, 167, blue, 2.7) +
              arrow(178, 167, 101, 167, blue, 2.7) +
              t(63, 172, '向左', blue, 14) +
              t(297, 172, '向右', blue, 14)
            : t(181, 166, '末动能 = 初动能 + 合力功', ink, 15)) +
          t(180, 212, i === 2 ? '同样的动能，速度方向可以不同' : '动能变化量等于合力功', ink, 14)
        )
      },
      [
        [
          '合力功与动能',
          String.raw`由 $W_\text{合}=\Delta K$，动能一定减少 $12\,\mathrm J$。图中给出一组可能的初末动能，用来展示变化量。`,
        ],
        [
          '方向不能确定',
          String.raw`$K=\tfrac12mv^2$ 只含速度的平方。合力功为负，不能据此断定末速度为负，也不能要求每个力都做负功。`,
        ],
      ],
      227
    )
    workFigure(
      'P08-2_1',
      '二千克的物块，速率从每秒三米变为每秒五米',
      (i) => {
        return (
          coast(100) +
          rail(0, 100, 360, 11) +
          rep(2, (j) => {
            const v = j ? 5 : 3,
              x = j ? 233 : 55,
              c = j ? teal : blue
            return (
              crate(x, 100, 44, 31, 'sand') +
              arrow(x, 55, x + 19 * v, 55, c, 2.9) +
              label(x + 26, 39, v + ' m/s', c, 15) +
              (i
                ? r(95, 130 + 30 * j, 7 * v * v, 13, c) +
                  t(75, 142 + 30 * j, j ? '末态' : '初态', c, 15, 'end') +
                  t(106 + 7 * v * v, 142 + 30 * j, v * v + ' J', c, 14, 'start')
                : '')
            )
          }) +
          (i === 2
            ? dim(158, 184, 270, 184, brick) + t(215, 205, '增加 16 J', brick, 14)
            : !i
              ? t(182, 163, '质量 2 kg', edge, 16)
              : '') +
          t(180, 231, ['箭头只示意速率大小', '动能按速率的平方比较', '合力做正功 16 J'][i], ink, 15)
        )
      },
      [
        [
          '先各自平方',
          String.raw`$K_\text{初}=\tfrac12\times2\times3^2=9\,\mathrm J$，$K_\text{末}=\tfrac12\times2\times5^2=25\,\mathrm J$。`,
        ],
        [
          '末减初',
          String.raw`$W_\text{合}=K_\text{末}-K_\text{初}=16\,\mathrm J$。先算动能再相减，不能先把两个速率相减再平方。`,
        ],
      ],
      245
    )
    workFigure(
      'P08-2_2',
      '小车质量二千克，初速率每秒二米。合力在前三米从八牛均匀减到零',
      (i) => {
        const q = graph({
          x1: 3,
          y1: 8,
          xt: [0, 1, 2, 3],
          yt: [4, 8],
          left: 53,
          right: 270,
          top: 94,
          bottom: 181,
          header: 74,
          yname: 'F (N)',
          xname: 'x (m)',
        })
        const x = q.X(i === 2 ? 3 : 0)
        return (
          r(0, 0, 360, 34, '#dfefee') +
          cloud(163, 23, 0.9) +
          rail(12, 34, 313, 12) +
          cart(x, 34, i === 2 ? 'jade' : 'azure') +
          arrow(x, 14, x + (i === 2 ? 78 : 39), 14, teal, 2.6) +
          label(i === 2 ? 212 : 143, 21, i === 2 ? '4 m/s' : '2 m/s', blue, 15) +
          (i
            ? q.fill(
                [
                  [0, 0],
                  [0, 8],
                  [3, 0],
                ],
                fog
              )
            : '') +
          q.axes +
          q.trace(
            [
              [0, 8],
              [3, 0],
            ],
            teal
          ) +
          q.point(0, 8, teal) +
          q.point(3, 0, teal) +
          (i ? label(118, 161, '12 J', teal, 15) : '') +
          t(
            180,
            227,
            ['力随位置减小，合力始终非负', '三角形面积等于合力做的功', '4 J 加 12 J，末动能是 16 J'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '读有向面积',
          String.raw`横轴是位置，合力与位移同向。三角形面积 $W_\text{合}=\tfrac12\times3\times8=12\,\mathrm J$。`,
        ],
        [
          '补上初动能',
          String.raw`初动能为 $4\,\mathrm J$，末动能为 $4+12=16\,\mathrm J$，由 $v=\sqrt{2K/m}$ 得末速度大小为 $4\,\mathrm{m/s}$。`,
        ],
      ],
      242
    )
    workFigure(
      'P08-2_3',
      '一千克滑块初速每秒四米，恒受二牛滑动摩擦力。前四米另受从六牛减至零的水平力',
      (i) => {
        const q = graph({
          x1: 4,
          y1: 6,
          xt: [0, 2, 4],
          yt: [2, 4, 6],
          top: 95,
          bottom: 177,
          header: 72,
          yname: '力的大小 (N)',
          xname: 'x (m)',
          left: 54,
          right: 283,
        })
        if (i < 2)
          return (
            r(0, 0, 360, 37, '#dfefee') +
            cloud(163, 23, 0.9) +
            rail(0, 37, 360, 10) +
            crate(i ? 283 : 54, 37, 41, 30, 'sand') +
            arrow(i ? 283 : 54, 19, i ? 283 + 22 * Math.sqrt(6) : 98, 19, blue, 2.6) +
            label(177, 24, i ? '走完 4 m' : '4 m/s', blue, 15) +
            (i
              ? q.fill(
                  [
                    [0, 0],
                    [0, 6],
                    [4, 0],
                  ],
                  fog
                )
              : '') +
            q.axes +
            q.trace(
              [
                [0, 6],
                [4, 0],
              ],
              teal
            ) +
            q.trace(
              [
                [0, 2],
                [4, 2],
              ],
              brick
            ) +
            label(243, 115, '外加力', teal, 14) +
            label(244, 168, '摩擦力', brick, 14) +
            (i ? label(106, 139, '12 J', teal, 15) : '') +
            t(180, 224, i ? '外加力做功 12 J，摩擦力做功 −8 J' : '图中是两个力的大小，方向相反', ink, 14)
          )
        const X = (n) => 44 + 27 * n
        return (
          coast(66) +
          rail(0, 66, 360, 13) +
          rep(3, (j) => crate(X([0, 4, 10][j]), 66, 40, 28, j === 2 ? 'slate' : 'sand')) +
          dim(X(0), 96, X(4), 96, teal) +
          dim(X(4), 96, X(10), 96, brick) +
          t(97, 116, '前 4 m', teal, 14) +
          t(233, 116, '再走 6 m', brick, 14) +
          rep(3, (j) => t(X([0, 4, 10][j]), 24, ['4 m/s', '2√6 m/s', '停止'][j], ink, 15)) +
          r(74, 138, 212, 15, brick) +
          r(74, 162, 84.8, 15, blue) +
          r(158.8, 162, 127.2, 15, teal) +
          t(62, 150, '损耗', brick, 14, 'end') +
          t(62, 174, '来源', ink, 14, 'end') +
          t(115, 175, '8 J', ivory, 14) +
          t(222, 175, '12 J', ivory, 14) +
          t(177, 151, '20 J', ivory, 14) +
          t(180, 224, '摩擦力作用全程，直到滑块第一次停止', ink, 14)
        )
      },
      [
        [
          '前四米',
          String.raw`初动能 $8\,\mathrm J$。外力的功是三角形面积 $12\,\mathrm J$，摩擦力做功 $-2\times4=-8\,\mathrm J$，所以前四米后剩下 $12\,\mathrm J$ 动能。`,
        ],
        [
          '继续滑行',
          String.raw`撤去外力后只要克服摩擦，追加路程 $12/2=6\,\mathrm m$。全程共 $10\,\mathrm m$。也可用 $8+12-2s=0$ 一步求出。`,
        ],
      ],
      239
    )
    workFigure(
      'P08-2_4',
      '一千克小球从沙面上方一点八米处静止下落，陷入沙中零点二米后停下',
      (i) => {
        const y = 31,
          s = 166,
          b = 181
        return (
          coast(s) +
          crisp(
            r(0, s, 360, 40, '#c79057') +
              r(0, s, 360, 18, '#e3b76c') +
              r(0, s, 360, 3, '#fce8a9') +
              rep(114, (j) =>
                r(
                  (j * 83) % 357,
                  s + 4 + ((j * 13) % 34),
                  2 + (j % 2),
                  j % 3 ? 1 : 2,
                  j % 2 ? '#956143' : '#f9cf8a'
                )
              )
          ) +
          ball(101, y, 9, 'ochre') +
          ball(101, b, 9, 'slate') +
          dash(101, 43, 101, 170, edge) +
          dim(51, y, 51, s, edge) +
          dim(51, s, 51, b, brick) +
          label(42, 100, '1.8 m', ink, 14) +
          label(34, 196, '0.2 m', brick, 14) +
          label(148, 36, '静止', ink, 14) +
          label(149, 186, '停止', ink, 14) +
          (i === 1
            ? arrow(132, y, 132, b, teal, 2.6) +
              label(211, 88, '总位移 2 m', teal, 14) +
              label(211, 109, '10 N × 2 m', teal, 14)
            : '') +
          (i === 2
            ? r(157, 88, 83, 12, brick) +
              r(240, 88, 83, 12, teal) +
              l(240, 78, 240, 112, ink, 1.7) +
              label(200, 75, '−20 J', brick, 15) +
              label(283, 75, '+20 J', teal, 15) +
              label(195, 126, '沙的功', brick, 14) +
              label(283, 126, '重力功', teal, 14) +
              label(267, 186, '平均阻力 100 N', brick, 15)
            : '') +
          t(
            179,
            229,
            ['沙面以下的位移也要计入下落距离', '初末动能相同，合力的功为零', '重力做功 20 J，沙做功 −20 J'][
              i
            ],
            ink,
            14
          )
        )
      },
      [
        [
          '全程算重力功',
          String.raw`小球总共下降 $1.8+0.2=2.0\,\mathrm m$。重力做功 $mg(h+d)=20\,\mathrm J$，初速和末速都为零。`,
        ],
        [
          '只在沙中算阻力功',
          String.raw`沙的阻力只在最后 $0.2\,\mathrm m$ 做功。按位移平均，$\bar f\times0.2=20$，故 $\bar f=100\,\mathrm N$。`,
        ],
      ],
      243
    )
  }

  {
    const slide = (x, y, w, h, color = teal, late = false) => {
      const pt = (u) => [x + w * u, y + h * (late ? 0.45 * u + 0.55 * u * u : 2 * u - u * u)]
      return curve(pt, 0, 1, edge, 7) + curve(pt, 0, 1, color, 3.5)
    }
    fieldFigure(
      'P08-3',
      '重力势能、动能和弹性势能依次转化',
      String.raw`质量 $1\,\mathrm{kg}$ 的小滑块从静止释放。固定轨道光滑，末段水平，弹簧的劲度系数为 $100\,\mathrm{N/m}$。取水平轨道为重力势能零面，$g=10\,\mathrm{m/s^2}$。`,
      (i) => {
        const z = [0, 0.2, 1, 1][i],
          h = 1.25 * (1 - z) ** 2,
          x = i < 2 ? 50 + 136 * z : i === 2 ? 210 : 250,
          y = 145 - 80 * h
        const energies = [10 * h, i === 3 ? 0 : 12.5 - 10 * h, i === 3 ? 12.5 : 0]
        let a = 30
        return (
          coast(145) +
          slide(50, 45, 136, 100, mint) +
          rail(186, 142, 341, 11) +
          panel(328, 94, 15, 60, 'slate') +
          spring(i === 3 ? 260 : 220, 134, 328, 7, 9) +
          g(
            x,
            y,
            crate(0, -3, 20, 19, 'ochre'),
            i < 2 ? (Math.atan((200 * (1 - z)) / 136) * 180) / Math.PI : 0
          ) +
          (i === 3
            ? dash(220, 93, 220, 141, brick) +
              dim(220, 98, 260, 98, brick) +
              label(240, 83, '0.5 m', brick, 14)
            : i === 2
              ? arrow(210, 104, 274, 104, blue, 2.7) + label(242, 87, '5 m/s', blue, 15)
              : dim(165, y, 165, 145, teal) + label(203, y + 21, fmt(h) + ' m', teal, 15)) +
          label(
            285,
            28,
            i === 3 ? '首次停下' : i === 2 ? '刚碰弹簧' : i === 1 ? '滑到中途' : '从静止释放',
            ink,
            15
          ) +
          rep(3, (j) => {
            const W = 24 * energies[j],
              c = [teal, blue, brick][j],
              b = a
            a += W
            return (
              r(b, 172, W, 14, c) +
              t(66 + 113 * j, 209, ['重力势能', '动能', '弹性势能'][j], c, 14) +
              t(66 + 113 * j, 230, fmt(energies[j]) + ' J', c, 15)
            )
          }) +
          t(180, 256, '三项之和始终为 12.5 J', ink, 14)
        )
      },
      [
        ['释放'],
        [
          '滑到中途',
          String.raw`高度由 $1.25\,\mathrm m$ 降到 $0.80\,\mathrm m$，重力势能减少 $4.5\,\mathrm J$。轨道支持力始终与速度垂直，这一部分全部转为动能。`,
        ],
        [
          '刚接触',
          String.raw`到达水平面时，$12.5\,\mathrm J$ 全部转化为动能。由 $K=\tfrac12mv^2$，刚碰到弹簧时的速率为 $5\,\mathrm{m/s}$。`,
        ],
        [
          '最大压缩',
          String.raw`第一次停止时，动能为零，能量全部存入弹簧。令 $\tfrac12kx^2=12.5\,\mathrm J$，得压缩量 $x=0.50\,\mathrm m$。`,
        ],
      ],
      270
    )
    workFigure(
      'P08-3_0',
      '重物下落留下纸带记录，已经测出下降高度，需另测经过目标点的速度',
      (i) => {
        const x = (n) => 38 + 7 * n + 6 * n * n,
          events = [x(3), x(4), x(5)]
        return (
          panel(13, 52, 334, 45, 'sand') +
          r(18, 56, 324, 36, '#fff6d6') +
          rep(7, (j) => dot(x(j), 73, j === 4 ? 4 : 3, j === 4 ? brick : ink)) +
          t(x(0), 43, '起点', teal, 14) +
          (i
            ? rep(3, (j) => t(events[j], 43, ['A', 'B', 'C'][j], j === 1 ? brick : ink, 15))
            : t(x(4), 43, '目标点', brick, 15)) +
          dim(x(0), 108, x(4), 108, teal) +
          t((x(0) + x(4)) / 2, 129, 'h', teal, 16) +
          (i
            ? dim(x(3), 149, x(5), 149, blue) +
              t((x(3) + x(5)) / 2, 173, '2T', blue, 15) +
              (i === 2
                ? label(267, 119, 'AC / 2T', blue, 15) +
                  r(events[0], 87, events[2] - events[0], 4, sea) +
                  r(events[1] - 2, 85, 4, 8, brick)
                : '')
            : '') +
          t(
            180,
            208,
            [
              '按打点先后展开，时间间隔相等',
              '在目标点两侧各选一个相邻计数点',
              '用很短一段的平均速度估计瞬时速度',
            ][i],
            ink,
            14
          )
        )
      },
      [
        [
          '另找测速数据',
          String.raw`若只用已知高度代入 $v=\sqrt{2gh}$，就已经假设了要检验的机械能守恒条件。应从纸带另取距离与时间来测速。`,
        ],
        [
          '在两侧取点',
          String.raw`相邻计数点时间间隔为 $T$，用 $v_B\approx AC/(2T)$ 估计 B 点瞬时速度。匀变速时，这段平均速度等于中间时刻的瞬时速度。`,
        ],
      ],
      222
    )
    workFigure(
      'P08-3_1',
      '二千克滑块从静止沿固定光滑曲面下降一点八米',
      (i) => {
        return (
          coast(159) +
          slide(63, 42, 204, 117, mint) +
          rail(267, 156, 70 + 267, 9) +
          dim(30, 42, 30, 159, edge) +
          label(67, 108, '1.8 m', ink, 15) +
          tint(
            i === 2 ? 0.4 : 1,
            g(63, 42, crate(0, -4, 27, 21, 'ochre'), (Math.atan(234 / 204) * 180) / Math.PI)
          ) +
          label(125, 31, '初速为零', ink, 15) +
          label(232, 34, '2 kg', ink, 15) +
          (i
            ? tint(
                0.66,
                g(124.2, 101.67, crate(0, -4, 27, 21, 'ochre'), (Math.atan(163.8 / 204) * 180) / Math.PI)
              ) +
              arrow(131, 93, 131, 149, brick, 2.8) +
              label(259, 86, '重力做正功', brick, 14) +
              label(259, 110, '36 J', brick, 15)
            : '') +
          (i === 2
            ? crate(267, 156, 27, 21, 'ochre') +
              arrow(267, 130, 334, 130, blue, 2.8) +
              label(305, 152, '6 m/s', blue, 14)
            : '') +
          t(
            180,
            201,
            ['用竖直高度差，沿轨路径可弯曲', '重力势能减少，等量转为动能', '速率由下降高度决定'][i],
            ink,
            15
          )
        )
      },
      [
        [
          '看下降高度',
          String.raw`光滑固定轨道的支持力与速度垂直，不做功。重力做功 $mgh=2\times10\times1.8=36\,\mathrm J$。`,
        ],
        [
          '求末速率',
          String.raw`初速为零，所以 $mgh=\tfrac12mv^2$，得 $v=\sqrt{2gh}=6\,\mathrm{m/s}$，与滑块质量无关。`,
        ],
      ],
      216
    )
    workFigure(
      'P08-3_2',
      '质量零点五千克的重物先后通过 A 和 B，实测速率每秒一米、三米，下降零点四三米',
      (i) => {
        const bars = (y, n, msg, c) =>
          t(217, y, msg, c, 14) + r(147, y + 7, n * 76, 11, c) + t(331, y + 18, fmt(n), c, 14)
        return (
          panel(12, 19, 12, 172, 'slate') +
          panel(6, 188, 113, 12, 'slate') +
          rep(2, (j) => {
            const y = 45 + j * 104
            return (
              panel(24, y - 7, 24, 13, 'slate') +
              ball(67, y, 11, 'ochre') +
              label(33, y + 4, j ? 'B' : 'A', ink, 14) +
              arrow(88, y - 9, 88, y - 9 + (1 + 2 * j) * 17, blue, 2.7) +
              label(93, y - 17, j ? '3 m/s' : '1 m/s', blue, 14)
            )
          }) +
          dim(56, 45, 56, 149, teal) +
          label(51, 97, '0.43 m', teal, 14) +
          (i
            ? bars(40, 2.15, '重力势能减少 (J)', teal) + bars(102, 2, '动能增加 (J)', blue)
            : t(235, 59, '两次独立测速', ink, 15) + t(235, 99, '质量 0.50 kg', ink, 15)) +
          (i === 2
            ? dash(147 + 2 * 76, 121, 147 + 2 * 76, 162, edge) +
              dash(147 + 2.15 * 76, 56, 147 + 2.15 * 76, 162, edge) +
              dim(147 + 2 * 76, 161, 147 + 2.15 * 76, 161, brick) +
              t(234, 167, '差 0.15 J', brick, 15)
            : '') +
          t(
            180,
            222,
            ['A 点已有速度，初动能要计入', '两条能量尺的刻度相同', '先分别计算，再相减保留差值'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '两个变化量',
          String.raw`重力势能减少 $mgh=0.5\times10\times0.43=2.15\,\mathrm J$。动能增加 $\tfrac12m(v_B^2-v_A^2)=2.00\,\mathrm J$。`,
        ],
        [
          '比较读数',
          String.raw`前一项比后一项多 $2.15-2.00=0.15\,\mathrm J$。若要解释差异的来源，还要检查阻力和测量误差。`,
        ],
      ],
      237
    )
    workFigure(
      'P08-3_3',
      '小球距竖直弹簧上端零点六米，由静止下落，压缩零点二米后首次停止',
      (i) => {
        const y = i ? 163 : 133
        return (
          coast(219) +
          rail(36, 210, 169, 12) +
          g(107, 210, spring(0, 0, 210 - y, 10, 8), -90) +
          panel(88, y, 38, 5, 'slate') +
          ball(107, 31, 12, 'ochre') +
          (i
            ? ball(107, 151, 12, 'clay') + dash(60, 133, 183, 133, edge)
            : dash(60, 163, 177, 163, teal) + label(179, 176, '最低位置', teal, 14, 'start')) +
          dim(53, 43, 53, 133, blue) +
          dim(53, 133, 53, 163, brick) +
          label(34, 89, '0.6 m', blue, 14) +
          label(32, 155, '0.2 m', brick, 14) +
          (i ? dim(164, 31, 164, 151, edge) + label(206, 90, '0.8 m', ink, 15) : '') +
          label(223, 37, '质量 1 kg', ink, 15) +
          (i === 2
            ? label(266, 127, '弹性势能 8 J', teal, 15) + label(270, 165, 'k = 400 N/m', brick, 15)
            : label(252, 69, i ? '重力做功 8 J' : '从静止释放', ink, 14)) +
          t(180, 247, ['先下落，再压缩', '重力做功覆盖两段位移', '弹簧形变量只取 0.2 m'][i], ink, 14)
        )
      },
      [
        [
          '看总高度',
          String.raw`从释放到初次停止，球共下降 $0.6+0.2=0.8\,\mathrm m$，重力势能减少 $8\,\mathrm J$。两个端点的动能都为零。`,
        ],
        [
          '看形变量',
          String.raw`弹性势能增加 $8\,\mathrm J$，代入 $\tfrac12k(0.2)^2=8$ 得 $k=400\,\mathrm{N/m}$。最低点速度为零，合力无需为零。`,
        ],
      ],
      261
    )
    workFigure(
      'P08-3_4',
      '两条固定光滑轨道从同一点通到同一水平地面，两球的出发速率相同',
      (i) => {
        const y = 45,
          h = 113,
          u = 202,
          v = 302,
          w = 49,
          theta = Math.atan((1.55 * h) / (v - w))
        return (
          coast(158) +
          slide(w, y, u - w, h, mint) +
          slide(w, y, v - w, h, peach, true) +
          rail(13, y + h, 348, 10) +
          ball(w, y, 10, 'ochre') +
          label(105, 25, '同一出发点', ink, 15) +
          label(86, 136, '先陡', teal, 15) +
          label(210, 78, '先缓', brick, 15) +
          (i
            ? dim(330, y, 330, y + h, blue) + label(310, 103, 'h', blue, 16) + dash(w, y, 330, y, edge)
            : '') +
          (i === 2
            ? dash(u, y + h, u, y + h - 23, teal) +
              dash(v, y + h, v + 10, y + h - 20, brick) +
              arrow(u - 62, y + h - 23, u, y + h - 23, teal, 3.1) +
              arrow(
                v + 10 - 62 * Math.cos(theta),
                y + h - 20 - 62 * Math.sin(theta),
                v + 10,
                y + h - 20,
                brick,
                3.1
              )
            : '') +
          t(
            180,
            193,
            ['两球始终紧贴轨道', '只比较初末状态的能量', '两支末速度箭头等长，方向不同'][i],
            ink,
            14
          ) +
          t(180, 215, i === 2 ? '中间过程的用时还需另算' : '轨道形状可以影响运动过程', edge, 14)
        )
      },
      [
        [
          '比较能量',
          String.raw`两球各自满足 $v^2=v_0^2+2gh$。出发速率相同，高度差也相同，所以到达地面时速率相同。`,
        ],
        [
          '看切线方向',
          '末速度沿各自轨道的切线。方向可能不同。用时还取决于各段的路程和速率，仅从始末机械能不能确定两球同时到达。',
        ],
      ],
      229
    )
  }

  {
    function stripe(x, y, u, k = 0.84) {
      return (
        belt(23, y, 336, 28) +
        crate(x, y, 46 * k, 33 * k, 'sand') +
        f(`M${x - 5} ${y - 7}h10l-5 7Z`, white) +
        r(u - 2.5, y, 5, 12, sun)
      )
    }
    const timber = (x, y, w) =>
      panel(x, y, w, 20, 'sand') + rep(Math.floor(w / 24), (j) => r(x + 8 + 24 * j, y + 6, 10, 2, '#c8925d'))
    function accounts(income, outcome, y, max) {
      return [income, outcome]
        .map((rows, j) => {
          let x = 73
          const v = y + j * 54
          return (
            t(62, v + 12, j ? '去向' : '来源', ink, 14, 'end') +
            rows
              .map(([label1, value, c], n) => {
                const W = (value / max) * 258,
                  a = x
                x += W
                return r(a, v, W, 14, c) + t(129 + n * 144, v + 34, label1 + ' ' + value + ' J', c, 14)
              })
              .join('')
          )
        })
        .join('')
    }
    fieldFigure(
      'P08-4',
      '白尖是箱底，黄线是带面标记，跟踪相对滑动',
      String.raw`质量 $1\,\mathrm{kg}$ 的箱子以 $1\,\mathrm{m/s}$ 向右滑上水平带。带速向右 $5\,\mathrm{m/s}$，滑动摩擦力 $2\,\mathrm N$。地面为参考系，接触时白尖对准黄线。`,
      (i) => {
        const time = [0, 1, 2, 2][i],
          K = 0.5 * (1 + 2 * time) ** 2,
          x = time + time ** 2,
          b = 5 * time,
          X = (n) => 50 + n * 25
        const gap = b - x
        return (
          coast(78) +
          stripe(X(x), 78, X(b)) +
          arrow(X(x), 32, X(x) + 19 * (1 + 2 * time), 32, teal, 2.7) +
          label(X(x) + 40, 20, 1 + 2 * time + ' m/s', teal, 15) +
          label(235, 97, '带速 5 m/s', ink, 14) +
          (i < 3
            ? dash(X(0), 111, X(0), 165, edge) +
              (i
                ? dim(X(0), 124, X(x), 124, teal) +
                  dim(X(0), 163, X(b), 163, blue) +
                  dim(X(x), 135, X(b), 135, brick) +
                  label((X(x) + X(b)) / 2, 140, gap + ' m', brick, 14) +
                  t((X(x) + X(0)) / 2, 149, '箱 ' + x + ' m', teal, 14) +
                  t((X(b) + X(0)) / 2, 185, '带 ' + b + ' m', blue, 14)
                : t(180, 149, '同一点起步，分开记位移', ink, 15)) +
              t(180, 225, `${time ? time + ' s 末' : '初始'}，箱动能 ${fmt(K)} J，发热 ${2 * gap} J`, ink, 14)
            : accounts(
                [['电机额外功', 20, teal]],
                [
                  ['动能增加', 12, blue],
                  ['发热', 8, brick],
                ],
                132,
                20
              ) + t(180, 247, '箱和带的总内能增加 8 J', ink, 14))
        )
      },
      [
        ['刚接触'],
        [
          '第一秒末',
          String.raw`摩擦力把箱子向右加速，$a=2\,\mathrm{m/s^2}$。箱子走 $2\,\mathrm m$，带面走 $5\,\mathrm m$，相对滑过 $3\,\mathrm m$，发热 $6\,\mathrm J$。`,
        ],
        [
          '共速',
          String.raw`第 $2\,\mathrm s$ 末共速，箱子走 $6\,\mathrm m$，带面走 $10\,\mathrm m$。没有相对换向，所以 $s_\text{相对}=10-6=4\,\mathrm m$，发热 $8\,\mathrm J$。`,
        ],
        [
          '能量分配',
          String.raw`电机克服箱对带的摩擦力，多做 $2\times10=20\,\mathrm J$ 的功。箱子动能增加 $2\times6=12\,\mathrm J$，余下 $8\,\mathrm J$ 转化为内能。`,
        ],
      ],
      261
    )
    workFigure(
      'P08-4_0',
      '水平带向右匀速运行，刚放上的箱子初速度为零',
      (i) => {
        const x = [76, 101, 176][i],
          u = [76, 180, 284][i]
        return (
          coast(114) +
          stripe(x, 114, u, 1.1) +
          arrow(211, 128, 282, 128, sun, 3.1) +
          label(276, 103, '带速', blue, 15) +
          (i
            ? arrow(x, 92, x + 48, 92, brick, 2.8) +
              label(x + 51, 74, '摩擦力', brick, 15) +
              arrow(x, 57, x + (71 * 50 * i) / 104, 57, teal, 2.7) +
              label(x - 25, 53, 'v', teal, 15)
            : label(x, 54, '静止放上', ink, 15)) +
          (i === 2
            ? dim(x, 156, u, 156, brick) + t((x + u) / 2, 179, '相对滑动', brick, 14)
            : t(180, 173, i ? '摩擦力与箱对地位移同向' : '白尖和黄线从同一位置开始', ink, 14)) +
          t(
            180,
            209,
            ['观察箱子加速的过程', '箱向右走，带面还会走得更快', '箱子动能增加，接触面同时发热'][i],
            ink,
            15
          )
        )
      },
      [
        [
          '看箱子',
          '箱比带慢，相对带向左滑，受到向右的滑动摩擦力。滑动过程中，箱子向右运动，摩擦力对箱子做正功。',
        ],
        [
          '看接触面',
          String.raw`带面比箱子走得更远，接触面有相对滑动。由 $Q=fs_\text{相对}$，接触处产生热量。两件事可以同时发生。`,
        ],
      ],
      225
    )
    workFigure(
      'P08-4_1',
      '上方小块与木板同向向右，分别移动六米、两米，小块始终更快，两者间滑动摩擦力三牛',
      (i) => {
        const X = (s) => 47 + 39 * s
        return (
          coast(118) +
          tint(0.38, crate(X(0), 101, 39, 31, 'sand') + timber(24, 101, 250)) +
          timber(102, 101, 250) +
          crate(X(6), 101, 39, 31, 'ochre') +
          arrow(X(0), 36, X(6), 36, teal, 2.9) +
          label(170, 23, '小块 6 m', teal, 15) +
          arrow(X(0), 145, X(2), 145, blue, 2.9) +
          t(86, 169, '板 2 m', blue, 14) +
          dash(X(0), 45, X(0), 151, edge) +
          r(X(2) - 2, 101, 4, 18, white) +
          r(X(6) - 2, 96, 4, 8, sun) +
          (i
            ? dash(X(2), 96, X(2), 155, edge) +
              dash(X(6), 106, X(6), 155, edge) +
              dim(X(2), 144, X(6), 144, brick) +
              label((X(2) + X(6)) / 2, 149, '相对 4 m', brick, 14)
            : '') +
          (i === 2 ? r(X(2), 105, X(6) - X(2), 5, honey) + label(182, 82, '摩擦 3 N', brick, 15) : '') +
          t(
            180,
            202,
            ['虚影为起点，实图为终点', '从同一起点比较对地位移', '摩擦力乘相对滑动路程，得 12 J'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '以板为参考',
          String.raw`小块始终相对板向右滑，相对滑动路程为 $6-2=4\,\mathrm m$。若出现相对换向，应分段相加。`,
        ],
        [
          '换成热量',
          String.raw`$Q=f_\text{滑}s_\text{相对}=3\times4=12\,\mathrm J$。也可由两次摩擦力功之和 $-3\times6+3\times2=-12\,\mathrm J$ 核验。`,
        ],
      ],
      216
    )
    workFigure(
      'P08-4_2',
      '质量二千克的箱子从静止放上匀速水平带，带速为每秒四米，忽略其他损耗',
      (i) => {
        if (!i)
          return (
            coast(133) +
            stripe(95, 133, 95, 1.2) +
            arrow(158, 146, 249, 146, sun, 3) +
            label(211, 117, '4 m/s', blue, 15) +
            label(95, 65, '初速为零', ink, 15) +
            label(95, 114, '2 kg', ink, 14) +
            panel(263, 57, 62, 59, 'azure') +
            wheel(294, 84, 19, 'ochre') +
            l(294, 85, 337, 147, edge, 3) +
            label(293, 40, '电机', ink, 15) +
            t(180, 202, '电机需克服箱子对带的摩擦力', ink, 14)
          )
        if (i === 1) {
          const q = graph({
            x1: 1,
            y1: 4,
            xt: [0],
            yt: [2, 4],
            top: 51,
            bottom: 153,
            left: 41,
            right: 270,
            header: 21,
            xname: 't',
            yname: 'v (m/s)',
          })
          return (
            q.fill(
              [
                [0, 0],
                [1, 0],
                [1, 4],
              ],
              fog
            ) +
            q.fill(
              [
                [0, 0],
                [0, 4],
                [1, 4],
              ],
              warm
            ) +
            q.axes +
            q.trace(
              [
                [0, 4],
                [1, 4],
              ],
              blue
            ) +
            q.trace(
              [
                [0, 0],
                [1, 4],
              ],
              teal
            ) +
            q.point(1, 4) +
            label(105, 78, '相对滑动', brick, 14) +
            label(205, 136, '箱的位移', teal, 14) +
            dim(41, 178, 270, 178, edge) +
            label(155, 183, '滑动总时间', edge, 14) +
            t(180, 216, '两块三角形等面积，各占矩形的一半', ink, 14)
          )
        }
        return (
          coast(65) +
          stripe(160, 65, 261) +
          accounts(
            [['电机额外功', 32, teal]],
            [
              ['动能增加', 16, blue],
              ['发热', 16, brick],
            ],
            115,
            32
          ) +
          t(180, 224, '带面位移是箱子位移的两倍', ink, 14)
        )
      },
      [
        [
          '读速度图',
          String.raw`设滑动至共速用时 $t$。箱子匀加速，位移为 $\tfrac12vt$，带面位移为 $vt$。相对滑动路程和箱子位移相等。`,
        ],
        [
          '电机的额外功',
          String.raw`箱子动能增加 $\tfrac12mv^2=16\,\mathrm J$。同样大小的摩擦力作用在带上，带面位移加倍，故电机额外做功为 $32\,\mathrm J$。`,
        ],
      ],
      239
    )
    workFigure(
      'P08-4_3',
      '一千克小块向左以每秒六米冲上向右匀速运动的长带，带速每秒二米，摩擦力二牛',
      (i) => {
        if (!i)
          return (
            coast(127) +
            stripe(207, 127, 207, 1.18) +
            label(206, 111, '1 kg', ink, 14) +
            arrow(207, 71, 57, 71, blue, 2.9) +
            label(111, 54, '6 m/s', blue, 15) +
            arrow(231, 140, 281, 140, sun, 2.9) +
            label(285, 108, '2 m/s', blue, 15) +
            t(180, 189, '两者初速度方向相反', ink, 15) +
            t(180, 219, '滑动摩擦力大小为 2 N', brick, 14)
          )
        if (i === 1) {
          const q = graph({
            x1: 4,
            y0: -6,
            y1: 2,
            xt: [0, 1, 2, 3, 4],
            yt: [-6, -3, 2],
            left: 48,
            right: 288,
            top: 50,
            bottom: 172,
          })
          return (
            q.fill(
              [
                [0, -6],
                [0, 2],
                [4, 2],
              ],
              warm
            ) +
            q.axes +
            q.trace(
              [
                [0, 2],
                [4, 2],
              ],
              blue
            ) +
            q.trace(
              [
                [0, -6],
                [4, 2],
              ],
              teal
            ) +
            q.point(3, 0) +
            q.point(4, 2) +
            label(121, 76, '16 m', brick, 15) +
            label(251, 117, '3 s 转向', teal, 14) +
            label(266, 36, '4 s 共速', blue, 14) +
            t(180, 225, '取向右为正，两线间距是相对速度大小', ink, 14)
          )
        }
        return (
          coast(67) +
          stripe(76, 67, 293) +
          accounts(
            [
              ['初动能', 18, blue],
              ['电机功', 16, teal],
            ],
            [
              ['末动能', 2, blue],
              ['发热', 32, brick],
            ],
            117,
            34
          ) +
          t(180, 230, '能量总计均为 34 J', ink, 15)
        )
      },
      [
        [
          '跨过折返点',
          String.raw`加速度向右，$a=2\,\mathrm{m/s^2}$。解 $-6+2t=2$ 得 $t=4\,\mathrm s$。小块对地虽在第 $3\,\mathrm s$ 末转向，相对带的滑动方向未变。两线间面积为 $16\,\mathrm m$。`,
        ],
        [
          '列能量收支',
          String.raw`$Q=2\times16=32\,\mathrm J$，电机额外功 $W=2\times2\times4=16\,\mathrm J$。小块初动能与电机功之和为 $18+16=34\,\mathrm J$，末动能与热量之和为 $2+32=34\,\mathrm J$。`,
        ],
      ],
      244
    )
    workFigure(
      'P08-4_4',
      '光滑地面上是静止的二千克木板，一千克小块以每秒六米滑上，直到共速且未滑出',
      (i) => {
        const y = 106
        if (i === 1) {
          const q = graph({
            x1: 4 / 3,
            y1: 6,
            xt: [0],
            yt: [2, 4, 6],
            left: 49,
            right: 273,
            top: 46,
            bottom: 174,
          })
          return (
            q.fill(
              [
                [0, 0],
                [0, 6],
                [4 / 3, 2],
              ],
              warm
            ) +
            q.axes +
            q.trace(
              [
                [0, 6],
                [4 / 3, 2],
              ],
              teal
            ) +
            q.trace(
              [
                [0, 0],
                [4 / 3, 2],
              ],
              blue
            ) +
            q.point(4 / 3, 2) +
            dash(q.X(4 / 3), q.Y(0), q.X(4 / 3), q.Y(2), brick) +
            t(270, 196, '4/3', ink, 14) +
            label(115, 53, '小块', teal, 14) +
            label(160, 168, '木板', blue, 14) +
            label(115, 115, '4 m', brick, 15) +
            t(180, 225, '小块减速，板加速，到共速时相对滑动结束', ink, 14)
          )
        }
        const a = 54,
          b = a + 40 * (i ? 16 / 3 : 0),
          c = a + 40 * (i ? 4 / 3 : 0)
        return (
          coast(128) +
          rail(0, 126, 360, 14) +
          timber(c - 28, y, 264) +
          crate(b, y, 39, 34, 'sand') +
          (i
            ? tint(0.4, crate(a, y, 39, 34, 'slate') + timber(a - 28, y, c - a)) +
              arrow(b, 56, b + 34, 56, teal, 2.8) +
              arrow(c + 67, 116, c + 101, 116, blue, 2.8) +
              label(257, 28, '2 m/s', teal, 15) +
              dim(c, 161, b, 161, brick) +
              label((b + c) / 2, 166, '相对滑过 4 m', brick, 14) +
              t(180, 204, '动能由 18 J 减到 6 J，发热 12 J', ink, 14)
            : arrow(b, 56, b + 102, 56, teal, 2.8) +
              label(122, 40, '6 m/s', teal, 15) +
              label(54, 95, '1 kg', ink, 14) +
              label(200, 121, '板 2 kg', ink, 14) +
              t(180, 172, '地面光滑，木板原来静止', ink, 15) +
              t(180, 202, '两物体间滑动摩擦力为 3 N', brick, 14))
        )
      },
      [
        [
          '一起解速度',
          String.raw`小块加速度为 $-3\,\mathrm{m/s^2}$，板的加速度为 $1.5\,\mathrm{m/s^2}$。令 $6-3t=1.5t$，得 $t=4/3\,\mathrm s$，共速为 $2\,\mathrm{m/s}$。`,
        ],
        [
          '核对路程和热量',
          String.raw`初动能 $18\,\mathrm J$，共速后总动能为 $\tfrac12\times3\times2^2=6\,\mathrm J$，损失的 $12\,\mathrm J$ 转化为内能。两线间面积为 $4\,\mathrm m$，也有 $Q=3\times4=12\,\mathrm J$。`,
        ],
      ],
      239
    )
  }

  {
    fieldFigure(
      'P14-1',
      '从带符号的速度到力与时间图线',
      String.raw`在水平轨道上取向右为正。$0.50\,\mathrm{kg}$ 的滑块以 $2\,\mathrm{m/s}$ 向左滑行。动量的方向与速度相同，所以初动量是 $-1\,\mathrm{kg\cdot m/s}$。`,
      (i) => {
        const q = graph({
          x1: 0.75,
          y1: 4,
          xt: [0, 0.25, 0.75],
          yt: [2, 4],
          left: 141,
          right: 301,
          top: 51,
          bottom: 164,
          yname: '合力 (N)',
        })
        return (
          tint(0.52, coast(136)) +
          rail(9, 136, 107, 10) +
          cart(i === 2 ? 68 : 72, 136, i === 2 ? 'jade' : 'azure') +
          (i === 2
            ? arrow(53, 87, 77, 87, teal, 2.9) + label(58, 69, '+1 m/s', teal, 15)
            : arrow(84, 87, 36, 87, blue, 2.9) + label(56, 69, '−2 m/s', blue, 15)) +
          label(56, 171, '0.50 kg', ink, 15) +
          (i
            ? q.fill(
                [
                  [0, 0],
                  [0.25, 4],
                  [0.75, 0],
                ],
                fog
              )
            : '') +
          q.axes +
          q.trace(
            [
              [0, 0],
              [0.25, 4],
              [0.75, 0],
            ],
            teal,
            3
          ) +
          (i ? label(205, 145, '+1.5 N·s', teal, 15) : '') +
          t(
            180,
            221,
            ['先把初速度的负号写出来', '合冲量等于图线下的有向面积', '末动量 −1 + 1.5 = +0.5 kg·m/s'][i],
            ink,
            15
          )
        )
      },
      [
        ['初动量'],
        [
          '累积冲量',
          String.raw`三角形的底是总时长 $0.75\,\mathrm s$，高为峰值 $4\,\mathrm N$。合冲量为 $\tfrac12\times0.75\times4=+1.5\,\mathrm{N\cdot s}$。`,
        ],
        [
          '还原末速度',
          String.raw`用 $p_\text{末}=p_\text{初}+I_\text{合}$ 得末动量 $+0.5\,\mathrm{kg\cdot m/s}$。除以质量得到 $+1\,\mathrm{m/s}$。滑块已经反向。`,
        ],
      ],
      238
    )
    workFigure(
      'P14-1_0',
      '同一只球以相同速度落在硬板和软垫上，均停住，软垫延长接触时间',
      (i) => {
        const strip = (x, j) => {
          const w = j ? 122 : 61,
            h = j ? 24 : 48
          return (
            ball(x, 42, 12, 'ochre') +
            arrow(x + 20, 34, x + 20, 76, blue, 2.6) +
            panel(x - 57, 87, 114, j ? 19 : 9, j ? 'jade' : 'slate') +
            label(x, 26, j ? '软垫' : '硬板', ink, 14) +
            (i ? tint(0.72, ball(x, 75, 12, 'ochre')) + label(x - 37, 74, '停', teal, 14) : '') +
            (i === 2
              ? r(x - 65, 178 - h, w, h, j ? mint : peach) +
                l(x - 65, 178 - h, x - 65 + w, 178 - h, edge, 2) +
                t(x, 203, j ? '时间长' : '时间短', edge, 14)
              : '')
          )
        }
        return (
          coast(114) +
          strip(91, 0) +
          strip(269, 1) +
          (i === 2
            ? t(180, 124, '等面积矩形示意', ink, 14) +
              rep(2, (j) => {
                const x = 26 + j * 178
                return arrow(x, 179, x + 144, 179, ink, 1.5) + arrow(x, 179, x, 120, ink, 1.5)
              })
            : i
              ? rep(
                  2,
                  (j) =>
                    arrow(41 + j * 178, 190, 41 + j * 178, 139, brick, 3) +
                    t(97 + j * 178, 171, 'Δp', brick, 17)
                )
              : t(180, 169, '入射速度相同，都没有反弹', ink, 15)) +
          t(
            180,
            229,
            ['只比较接触阶段', '速度从向下变为零，动量变化相同', '宽表示接触时间，高表示平均合力大小'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '看初末状态',
          String.raw`两次都从相同的向下速度变为静止。由 $I_\text{合}=m(0-v_\text{初})$，合冲量大小相等，方向都向上。`,
        ],
        [
          '比较平均力',
          String.raw`等面积的矩形可以代替实际变力。由 $\overline F_\text{合}=I_\text{合}/\Delta t$，软垫制动时间更长，平均合力就更小。`,
        ],
      ],
      245
    )
    workFigure(
      'P14-1_1',
      '零点二千克小球向右撞墙，反弹前后速率分别为十和六米每秒',
      (i) => {
        return (
          coast(144) +
          panel(293, 10, 39, 135, 'slate') +
          rep(6, (j) => panel(298, 14 + 21 * j, 29, 18, 'azure')) +
          ball(110, 48, 11, 'ochre') +
          arrow(126, 48, 226, 48, blue, 3) +
          label(180, 32, '+10 m/s', blue, 15) +
          ball(237, 113, 11, 'ochre') +
          arrow(221, 113, 161, 113, teal, 3) +
          label(183, 96, '−6 m/s', teal, 15) +
          label(59, 77, '0.2 kg', ink, 15) +
          (i
            ? arrow(159, 170, 259, 170, blue, 2.9) +
              arrow(159, 170, 99, 170, teal, 2.9) +
              t(159, 158, '0', ink, 14) +
              t(278, 175, '+2', blue, 15) +
              t(69, 175, '−1.2', teal, 15)
            : t(180, 178, '向右为正，速度箭头按速率作图', ink, 14)) +
          (i === 2
            ? arrow(259, 202, 99, 202, brick, 3) + t(180, 225, '合冲量 −3.2 N·s', brick, 15)
            : t(180, 219, i ? '共起点画初末动量 (kg·m/s)' : '反弹前后，速度方向相反', ink, 14))
        )
      },
      [
        [
          '画出动量',
          String.raw`初动量 $p_1=0.2\times10=+2\,\mathrm{kg\cdot m/s}$，末动量 $p_2=0.2\times(-6)=-1.2\,\mathrm{kg\cdot m/s}$。`,
        ],
        [
          '从初指向末',
          String.raw`从初动量的箭头尖端，指向末动量的箭头尖端。$I_\text{合}=p_2-p_1=-1.2-2=-3.2\,\mathrm{N\cdot s}$，方向向左。`,
        ],
      ],
      240
    )
    workFigure(
      'P14-1_2',
      '二千克小车初速向左三米每秒，合力先线性上升至八牛后线性下降',
      (i) => {
        const q = graph({
          x1: 3,
          y1: 8,
          xt: [0, 1, 2, 3],
          yt: [4, 8],
          yname: '合力 (N)',
          top: 42,
          bottom: 153,
        })
        return (
          (i
            ? q.fill(
                [
                  [0, 0],
                  [2, 8],
                  [3, 0],
                ],
                fog
              )
            : '') +
          q.axes +
          q.trace(
            [
              [0, 0],
              [2, 8],
              [3, 0],
            ],
            teal,
            2.9
          ) +
          (i ? label(q.X(1.65), 130, '+12 N·s', teal, 15) : '') +
          cart(181, 208, 'azure') +
          (i === 2
            ? arrow(213, 194, 270, 194, blue, 2.8) + t(311, 199, '+3 m/s', blue, 15)
            : arrow(149, 194, 92, 194, blue, 2.8) + t(48, 199, '−3 m/s', blue, 15)) +
          t(
            180,
            232,
            ['向右为正 · 小车质量 2 kg', '合冲量取整个三角形的面积', '末动量为 +6 kg·m/s，向右运动'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '三角形面积',
          String.raw`合力在时间轴上方，冲量为正。图线的两个斜边合围成底 $3\,\mathrm s$、高 $8\,\mathrm N$ 的三角形，面积为 $12\,\mathrm{N\cdot s}$。`,
        ],
        [
          '保留初值符号',
          String.raw`小车初动量为 $-6\,\mathrm{kg\cdot m/s}$。末动量 $-6+12=+6\,\mathrm{kg\cdot m/s}$，故 $v=6/2=+3\,\mathrm{m/s}$。`,
        ],
      ],
      246
    )
    workFigure(
      'P14-1_3',
      '小球从一点八米高处落下，接触地面零点一秒，反弹至零点八米',
      (i) => {
        return (
          coast(169) +
          pier(0, 169, 360, 13) +
          ball(70, 32, 11, 'ochre') +
          ball(172, 102, 11, 'ochre') +
          dim(37, 43, 37, 169, teal) +
          dim(209, 113, 209, 169, teal) +
          label(65, 94, '1.8 m', teal, 14) +
          label(234, 149, '0.8 m', teal, 14) +
          ball(122, 158, 11, 'ochre') +
          label(210, 31, '0.5 kg · 0.10 s', ink, 15) +
          (i
            ? arrow(96, 87, 96, 147, blue, 2.8) +
              arrow(150, 154, 150, 114, blue, 2.8) +
              label(98, 71, '−6 m/s', blue, 14) +
              label(148, 89, '+4 m/s', blue, 14)
            : '') +
          (i === 2
            ? ball(302, 137, 9, 'ochre') +
              arrow(302, 137, 302, 38, teal, 3) +
              arrow(302, 137, 302, 146, brick, 2.8) +
              label(317, 26, '55 N', teal, 15) +
              label(327, 158, '5 N', brick, 14)
            : '') +
          t(
            180,
            208,
            ['以地面为高度零点', '接触前、后瞬时速度方向相反', '受力图示意 · 支持力与重力共同作用'][i],
            ink,
            14
          ) +
          t(
            180,
            231,
            ['空气阻力不计', '合冲量向上，大小 5 N·s', '平均合力 50 N，平均支持力 55 N'][i],
            i === 2 ? brick : edge,
            14
          )
        )
      },
      [
        [
          '由高度求速度',
          String.raw`向上为正。接触前 $v_1=-\sqrt{2g\times1.8}=-6\,\mathrm{m/s}$，离地时 $v_2=+4\,\mathrm{m/s}$。动量增加 $0.5[4-(-6)]=5\,\mathrm{kg\cdot m/s}$。`,
        ],
        [
          '还原支持力',
          String.raw`接触中重力也在作用。$(\overline N-mg)\Delta t=\Delta p$，故平均支持力 $\overline N=5/0.10+5=55\,\mathrm N$。`,
        ],
      ],
      246
    )
    workFigure(
      'P14-1_4',
      '每秒五千克水以每秒八米水平冲板，撞后水平速度为零',
      (i) => {
        return (
          coast(166) +
          panel(244, 17, 21, 143, 'slate') +
          panel(224, 155, 60, 13, 'slate') +
          r(38, 78, 202, 27, '#69bcca') +
          r(38, 84, 196, 14, '#c5f4ef') +
          rep(
            2,
            (j) =>
              p(`M216 92Q236 92 236 ${j ? 129 : 57}`, '#78c6d7', 13) +
              p(`M217 92Q236 92 236 ${j ? 129 : 57}`, '#b7e9ef', 6)
          ) +
          panel(7, 64, 51, 55, 'azure') +
          panel(52, 70, 10, 43, 'slate') +
          arrow(99, 91, 179, 91, blue, 3.2) +
          label(139, 69, '8 m/s', blue, 15) +
          label(106, 35, '每秒 5 kg', ink, 15) +
          label(310, 39, '出水', ink, 14) +
          label(310, 62, 'vₓ = 0', ink, 15) +
          (i ? arrow(226, 127, 172, 127, brick, 2.8) + label(119, 134, '板推水', brick, 14) : '') +
          (i === 2 ? arrow(267, 111, 321, 111, teal, 2.8) + label(307, 143, '水推板', teal, 14) : '') +
          t(
            180,
            194,
            ['只研究水平方向的速度变化', '每秒的水损失向右动量 40 kg·m/s', '作用与反作用等大反向'][i],
            ink,
            14
          ) +
          (i === 2 ? t(180, 218, '水向右推板，平均力为 40 N', teal, 15) : '')
        )
      },
      [
        [
          '先研究水',
          String.raw`取一秒内到达的 $5\,\mathrm{kg}$ 水为研究对象。向右为正，水的水平动量变化量为 $5(0-8)=-40\,\mathrm{kg\cdot m/s}$。`,
        ],
        [
          '交换受力物体',
          String.raw`板对水的平均水平力为 $-40/1=-40\,\mathrm N$。由牛顿第三定律，水对板的平均水平力为 $+40\,\mathrm N$。`,
        ],
      ],
      233
    )
  }

  {
    // P14-2's lesson is already in fieldFigures. These five diagrams
    // independently follow the values in the five practice prompts.
    workFigure(
      'P14-2_0',
      '两辆小车在水平轨道迎面碰撞后粘在一起，忽略水平外力',
      (i) => {
        return (
          coast(165) +
          elevated(165) +
          (i
            ? cart(149, 165, 'azure') +
              cart(211, 165, 'ochre') +
              panel(173, 142, 15, 15, 'jade') +
              (i === 1
                ? arrow(167, 72, 88, 72, brick, 3) +
                  arrow(193, 72, 272, 72, brick, 3) +
                  label(92, 55, '−I', brick, 16) +
                  label(268, 55, '+I', brick, 16)
                : label(180, 80, '相对速度为零', teal, 16) + dim(149, 105, 211, 105, teal))
            : cart(75, 165, 'azure') +
              cart(285, 165, 'ochre') +
              arrow(75, 102, 143, 102, blue, 2.8) +
              arrow(285, 102, 217, 102, blue, 2.8) +
              label(75, 76, '甲', blue, 16) +
              label(285, 76, '乙', rust, 16)) +
          label(
            180,
            29,
            ['碰前 · 箭头仅示方向', '碰撞中 · 接触力冲量', '碰后 · 共同运动或静止'][i],
            ink,
            15
          ) +
          t(
            180,
            217,
            ['研究对象包括两辆车', '两车接触力的冲量相互抵消', '总动量不变，部分动能转化为内能等'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '看系统受力',
          '系统不受水平外力。两车相互作用的冲量等大反向，所以水平总动量守恒。每辆车自身的动量会变化。',
        ],
        [
          '看粘连约束',
          '两车从迎面靠近变成共速，原有的相对运动消失。粘连中会有动能转化为内能等，总动能减少。',
        ],
      ],
      232
    )
    workFigure(
      'P14-2_1',
      '二千克小车以每秒六米追上静止的一千克小车，此后粘住',
      (i) => {
        const energy = (y, n, c, lbl) =>
          t(54, y + 12, lbl, ink, 14) + r(95, y, 5 * n, 14, c) + t(95 + n * 5 + 28, y + 13, n + ' J', c, 15)
        return (
          coast(113) +
          rail(0, 113, 360, 9) +
          (i
            ? carrier(135, 113, 2, 'azure') +
              carrier(205, 113, 1, 'ochre') +
              panel(164, 96, 12, 12, 'jade') +
              arrow(189, 54, 249, 54, blue, 3) +
              label(154, 60, '4 m/s', blue, 15)
            : carrier(79, 113, 2, 'azure') +
              carrier(255, 113, 1, 'ochre') +
              arrow(79, 55, 169, 55, blue, 3) +
              label(126, 41, '6 m/s', blue, 15) +
              label(255, 50, '静止', ink, 15)) +
          label(65, 22, '甲 2 kg', blue, 14) +
          label(277, 22, '乙 1 kg', rust, 14) +
          (i === 2
            ? energy(139, 36, teal, '碰前') +
              energy(167, 24, blue, '碰后') +
              dash(215, 182, 215, 202, edge) +
              dash(275, 156, 275, 202, edge) +
              dim(215, 202, 275, 202, brick)
            : t(180, 166, i ? '总动量仍为 +12 kg·m/s' : '水平轨道光滑 · 向右为正', ink, 15)) +
          t(
            180,
            226,
            ['两车末速度相同', '共同质量 3 kg，速度减小', '损失 12 J'][i],
            i === 2 ? brick : ink,
            15
          )
        )
      },
      [
        ['求共同速度', String.raw`锁住后共速。由 $2\times6=(2+1)v$ 得 $v=4\,\mathrm{m/s}$。`],
        [
          '比较总动能',
          String.raw`初动能 $\tfrac12\times2\times6^2=36\,\mathrm J$，末动能 $\tfrac12\times3\times4^2=24\,\mathrm J$。动能损失为 $12\,\mathrm J$。`,
        ],
      ],
      242
    )
    workFigure(
      'P14-2_2',
      '两球从同一高度做平抛。甲单独抛出时射程六十厘米，碰后射程二十厘米',
      (i) => {
        const x = (cm) => 62 + 3.1 * cm,
          y = (t) => 67 + 104 * t * t
        const shot = (cm, c) =>
          curve((z) => [x(cm * z), y(z)], 0, 1, c, 2.8) +
          ball(x(cm), y(1), 5, c === teal ? 'jade' : c === blue ? 'azure' : 'clay')
        return (
          coast(176) +
          pier(0, 176, 360, 12) +
          panel(7, 74, 55, 103, 'slate') +
          dash(x(0), 67, x(0), 181, ink) +
          ball(x(0), 67, 7, 'ochre') +
          shot(60, blue) +
          shot(20, teal) +
          (i === 2 ? shot(80, brick) : '') +
          label(83, 27, '甲的质量为乙的 2 倍', ink, 14) +
          label(213, 76, '甲单独', blue, 14) +
          label(99, 145, '甲', teal, 14) +
          (i
            ? label(289, 27, '等高 · 等时', edge, 14) +
              dim(333, 67, 333, 171, edge) +
              label(314, 120, 'h', edge, 15)
            : '') +
          (i === 2 ? label(323, 151, '乙', brick, 15) : '') +
          t(x(0), 207, '0', ink, 14) +
          t(x(20), 207, '20', teal, 15) +
          t(x(60), 207, '60', blue, 15) +
          (i === 2 ? t(x(80), 207, '80', brick, 15) : '') +
          t(
            180,
            237,
            [
              '对齐各自抛出点的竖直投影 · 单位 cm',
              '同一飞行时间里，射程与初速度成正比',
              '两边同乘飞行时间，直接用射程代速度',
            ][i],
            ink,
            14
          )
        )
      },
      [
        [
          '消去飞行时间',
          String.raw`同高水平抛出，飞行时间均为 $t=\sqrt{2h/g}$。把各水平速度写成 $v=x/t$，动量守恒式中相同的 $t$ 可以约去。`,
        ],
        [
          '代入质量比',
          String.raw`取乙质量为 $m$，所有射程用厘米。$2m\times60=2m\times20+mx_\text{乙}$，得乙的射程为 $80\,\mathrm{cm}$。`,
        ],
      ],
      252
    )
    workFigure(
      'P14-2_3',
      '一千克甲车以每秒六米撞击静止的二千克乙车，弹性碰撞后乙沿光滑斜坡上滑',
      (i) => {
        const ramp = (c, w) => curve((z) => [196 + 128 * z, 165 - 94 * z * z], 0, 1.16, c, w)
        return (
          coast(165) +
          rail(0, 165, 196, 9) +
          ramp(edge, 8) +
          ramp('#70b7ac', 3.5) +
          (!i
            ? carrier(61, 165, 1, 'azure') +
              carrier(148, 165, 2, 'ochre') +
              arrow(59, 105, 131, 105, blue, 2.8) +
              label(93, 85, '+6 m/s', blue, 14) +
              label(160, 112, '静止', ink, 14)
            : carrier(67, 165, 1, 'azure') +
              (i === 1
                ? carrier(166, 165, 2, 'ochre') +
                  arrow(166, 101, 214, 101, blue, 2.8) +
                  label(191, 86, '+4 m/s', blue, 15)
                : tint(0.37, carrier(166, 165, 2, 'ochre')) +
                  g(324, 71, carrier(0, -4, 2, 'ochre', 0.72), (-Math.atan(188 / 128) * 180) / Math.PI) +
                  dash(234, 71, 324, 71, edge) +
                  dim(245, 71, 245, 165, teal) +
                  label(282, 148, '0.8 m', teal, 15)) +
              arrow(67, 101, 43, 101, brick, 2.8) +
              label(57, 86, '−2 m/s', brick, 15)) +
          label(54, 28, '甲 1 kg', blue, 15) +
          label(161, 28, '乙 2 kg', rust, 15) +
          t(
            180,
            203,
            ['弹性碰撞 · 乙随后上坡', '碰后乙能离开甲，排除未碰撞的解', '甲留在平轨上，只对乙用机械能守恒'][
              i
            ],
            ink,
            14
          ) +
          t(180, 227, i === 2 ? '乙的动能全部转化为重力势能' : '水平轨道与斜坡平滑连接', edge, 14)
        )
      },
      [
        [
          '碰撞阶段',
          String.raw`取向右为正。解 $6=v_\text{甲}+2v_\text{乙}$ 和 $36=v_\text{甲}^2+2v_\text{乙}^2$，舍去两车速度都未变的根，得甲 $-2\,\mathrm{m/s}$，乙 $+4\,\mathrm{m/s}$。`,
        ],
        [
          '上坡阶段',
          String.raw`乙上坡后支持力不做功。最高点速度为零，用 $mgh=\tfrac12 mv_\text{乙}^2$，得 $h=4^2/(2\times10)=0.80\,\mathrm m$。`,
        ],
      ],
      242
    )
    workFigure(
      'P14-2_4',
      '四千克小车向右运动，沙袋从正上方自由落下，两者最终相对静止',
      (i) => {
        const basket = (x, y) =>
          carrier(x, y, 4, 'azure', 1.3) +
          panel(x - 30, y - 51, 60, 7, 'slate') +
          panel(x - 35, y - 72, 7, 28, 'slate') +
          panel(x + 28, y - 72, 7, 28, 'slate')
        const x = i === 2 ? 184 : 137
        return (
          coast(178) +
          rail(0, 178, 360, 10) +
          basket(x, 178) +
          crate(184, i === 2 ? 127 : 59, 37, 29, 'ochre') +
          label(121, 25, '沙袋 1 kg', rust, 15) +
          label(69, 116, '车 4 kg', blue, 15) +
          (i === 2
            ? arrow(226, 110, 290, 110, blue, 3) +
              label(261, 91, '4 m/s', blue, 15) +
              arrow(184, 143, 184, 85, teal, 3) +
              label(196, 71, '竖直合冲量', teal, 14)
            : arrow(181, 145, 261, 145, blue, 3) +
              label(222, 127, '5 m/s', blue, 15) +
              arrow(184, 62, 184, 107, brick, 3) +
              label(248, 48, '竖直下落', brick, 14) +
              (i ? dash(184, 87, 307, 87, teal) + label(262, 80, 'vₓ = 0', teal, 14) : '')) +
          t(
            180,
            216,
            [
              '水平轨道光滑 · 沙袋落入车中',
              '总水平动量只来自原来向右运动的车',
              '沙袋的竖直动量发生变化，轨道施加冲量',
            ][i],
            ink,
            14
          )
        )
      },
      [
        [
          '选守恒方向',
          String.raw`轨道光滑，系统所受水平外力为零。沙袋初水平速度为零，水平总动量为 $4\times5=20\,\mathrm{kg\cdot m/s}$。`,
        ],
        [
          '分别核查',
          String.raw`$(4+1)v=20$，所以 $v=4\,\mathrm{m/s}$。竖直总动量从向下变为零，轨道支持力与系统重力的合冲量向上。`,
        ],
      ],
      230
    )
  }

  {
    function boots(x, y, k, d) {
      return walker(x, y - 2, k, d) + crisp(r(x - 13, y - 2, 26, 2, ink) + r(x - 8, y, 16, 2, '#578699'))
    }
    const iceField = (y) =>
      coast(y) +
      r(0, y, 360, 25, '#bbdbdf') +
      rep(35, (n) =>
        r(4 + ((73 * n) % 324), y + 3 + ((13 * n) % 19), 8 + (n % 22), 1.6, n % 2 ? '#8ab7cc' : ivory)
      )
    fieldFigure(
      'P14-3',
      '给甲板做记号，再把位移投到固定岸尺',
      '一名 60 kg 的人在长 5 m、质量 90 kg 的船上，从左端走到右端。初始都静止，忽略水平外力和船体转动。岸上观察者把左端最初的位置标为零。',
      (i) => {
        const X = (m) => 111 + 38 * m,
          a = [0, -1, -2, -2][i],
          b = [0, 1.5, 3, 3][i]
        return (
          horizon(135) +
          water(135, 28) +
          lighthouse(324, 135, 0.96) +
          (i ? tint(0.3, barge(X(2.5), 123, 204, 'slate') + walker(X(0), 123, 1.21)) : '') +
          barge(X(a + 2.5), 134, 204, 'jade') +
          walker(X(b), 134, 1.27) +
          dash(X(0), 48, X(0), 176, ink) +
          label(57, 25, '人 60 kg', ink, 14) +
          label(237, 25, '船 90 kg', ink, 14) +
          (i
            ? dash(X(a), 59, X(a), 176, brick) +
              dash(X(b), 59, X(b), 176, blue) +
              arrow(X(0), 85, X(a), 85, brick, 2.8) +
              arrow(X(0), 63, X(b), 63, blue, 2.8)
            : dim(X(0), 65, X(5), 65, edge) + label(X(2.5), 55, '甲板 5 m', ink, 15)) +
          (i === 3 ? label(61, 56, '−2 m', brick, 14) + label(180, 51, '+3 m', blue, 14) : '') +
          rule(X, 176, -2, 5, 1, [-2, -1, 0, 1, 2, 3, 4, 5]) +
          t(
            180,
            225,
            [
              '岸尺固定 · 单位 m',
              '人已走到甲板中央，船也在移动',
              '人到达右端，相对甲板走了 5 m',
              '人向右 3 m，船向左 2 m',
            ][i],
            ink,
            14
          )
        )
      },
      [
        ['定岸尺'],
        [
          '看中途',
          '人向前走，船后退。人在甲板上走了 2.5 m。图中蓝箭头从岸尺原点指向人，红箭头指向船左端，两支箭头表示各自的对岸位移。',
        ],
        [
          '合位移',
          String.raw`以右为正，人在船上的位移 $5\,\mathrm m$ 是人对岸位移减去船对岸位移。船位移为负，故 $x_\text{人}-x_\text{船}=5\,\mathrm m$。`,
        ],
        [
          '用总动量',
          String.raw`每时每刻 $60v_\text{人}+90v_\text{船}=0$。将各小段时间累加得 $60x_\text{人}+90x_\text{船}=0$。联立得人对岸 $+3\,\mathrm m$，船对岸 $-2\,\mathrm m$。`,
        ],
      ],
      241
    )
    workFigure(
      'P14-3_0',
      '两个静止小车夹着压缩轻弹簧，左车质量较小，右车质量较大',
      (i) => {
        const a = i ? 71 : 113,
          b = i ? 280 : 247
        return (
          coast(128) +
          rail(0, 128, 360, 10) +
          carrier(a, 128, 1, 'azure') +
          carrier(b, 128, 3, 'ochre') +
          (i
            ? arrow(a + 35, 70, a - 33, 70, blue, 2.8) +
              arrow(b - 35, 70, b + 33, 70, blue, 2.8) +
              label(a, 51, 'p₁', blue, 15) +
              label(b, 51, 'p₂', blue, 15)
            : spring(a + 33, 114, b - 33, 7, 6) + label(180, 80, '压缩', brick, 14)) +
          label(a, 26, '轻车', ink, 15) +
          label(b, 26, '重车', ink, 15) +
          (i === 2
            ? t(180, 171, '同样大小的动量 p', ink, 15) +
              t(180, 199, '动能 p² / (2m) 随质量增大而减小', teal, 15)
            : t(180, 181, i ? '两支动量箭头等长、反向' : '光滑轨道 · 初总动量为零', ink, 15))
        )
      },
      [
        [
          '先比动量',
          String.raw`系统初动量为零，水平合外力为零。分离后 $p_1+p_2=0$，两车动量大小相等，方向相反。`,
        ],
        [
          '改写动能',
          String.raw`把 $v=p/m$ 代入 $\tfrac12mv^2$，得动能 $E_k=p^2/(2m)$。在动量大小相同时，较轻的车动能更大。`,
        ],
      ],
      216
    )
    workFigure(
      'P14-3_1',
      '原先静止的六十千克滑冰者把三千克球向右水平抛出，球对地速率八米每秒',
      (i) => {
        return (
          iceField(142) +
          boots(113, 141, 1.85, 1) +
          ball(211, 100, 10, 'ochre') +
          label(112, 47, '人 60 kg', ink, 15) +
          label(231, 47, '球 3 kg', ink, 15) +
          arrow(231, 100, 308, 100, blue, 2.8) +
          label(268, 84, i ? '+24' : '8 m/s', blue, 15) +
          (i
            ? arrow(102, 84, 25, 84, brick, 2.8) +
              label(63, 69, '−24', brick, 14) +
              t(180, 189, '人、球动量大小均为 24 kg·m/s', ink, 14)
            : t(180, 190, '水平系统 · 初总动量为零', ink, 15)) +
          (i === 2
            ? t(180, 219, '人的速度 −0.4 m/s，后退速率 0.4 m/s', teal, 14)
            : i
              ? t(180, 217, '箭头表示动量，等长反向', ink, 14)
              : '')
        )
      },
      [
        [
          '球带走的动量',
          String.raw`球向右带走 $3\times8=24\,\mathrm{kg\cdot m/s}$ 的动量。系统水平总动量为零，人必有同样大小、方向向左的动量。`,
        ],
        [
          '区分速度和速率',
          String.raw`向右为正，人的速度为 $-24/60=-0.4\,\mathrm{m/s}$。题求后退速率，取大小 $0.4\,\mathrm{m/s}$。`,
        ],
      ],
      234
    )
    workFigure(
      'P14-3_2',
      '五十千克的人走过四米长、质量一百五十千克的小船，最初都静止',
      (i) => {
        const x = 101,
          y = 124,
          u = x - 51,
          v = u + 204
        return (
          horizon(128) +
          water(128, 25) +
          tint(i ? 0.36 : 1, barge(x + 102, y - 6, 220, 'slate') + walker(x, y - 6, 1.36)) +
          (i
            ? barge(u + 102, y, 220, 'jade') +
              walker(v, y, 1.36) +
              dash(x, 50, x, 183, edge) +
              dash(u, 65, u, 183, brick) +
              dash(v, 70, v, 183, blue) +
              arrow(x, 77, u, 77, brick, 2.7) +
              arrow(x, 54, v, 54, blue, 2.7) +
              dim(u, 173, v, 173, teal) +
              t((u + v) / 2, 195, '相对船 4 m', teal, 15) +
              (i === 2 ? label(70, 60, '1 m', brick, 14) + label(190, 47, '3 m', blue, 14) : '')
            : dim(x, 68, x + 204, 68, edge) + label(196, 59, '4 m', ink, 15)) +
          label(64, 23, '人 50 kg', ink, 14) +
          label(275, 23, '船 150 kg', ink, 14) +
          t(
            180,
            222,
            [
              '从左端走到右端，忽略水平外力',
              '红箭头与蓝箭头都从原来左端位置起算',
              '船的质量是人的三倍，后退距离为 1 m',
            ][i],
            ink,
            14
          )
        )
      },
      [
        [
          '位移关系',
          '设人对岸向右走 $a$ 米，船对岸向左退 $b$ 米。人相对船走到右端，故两段距离之和 $a+b=4$。',
        ],
        [
          '质量关系',
          String.raw`水平总动量始终为零，所以 $50a=150b$。联立 $a+b=4$，得 $b=1\,\mathrm m$，船向左移动 $1\,\mathrm m$。`,
        ],
      ],
      237
    )
    workFigure(
      'P14-3_3',
      '人和车共八十千克，小包二十千克，一起向右运动。小包相对车向后抛出',
      (i) => {
        return (
          coast(137) +
          rail(0, 137, 360, 10) +
          panel(114, 114, 135, 12, 'azure') +
          wheel(134, 131, 6) +
          wheel(229, 131, 6) +
          walker(173, 114, 1.5, -1) +
          crate(i ? 100 : 137, i ? 86 : 114, 26, 19, 'ochre') +
          label(60, 23, '包 20 kg', ink, 14) +
          label(256, 31, '人和车 80 kg', ink, 14) +
          (i
            ? arrow(173, 56, 73, 56, brick, 3) +
              label(48, 92, '相对车', brick, 14) +
              label(131, 45, '−5 m/s', brick, 15)
            : arrow(213, 90, 273, 90, blue, 3) + label(241, 73, '3 m/s', blue, 15)) +
          (i === 2
            ? arrow(185, 91, 265, 91, blue, 3) +
              label(259, 76, '+4 m/s', blue, 15) +
              arrow(101, 108, 81, 108, teal, 2.8) +
              label(44, 122, '−1 m/s', teal, 14)
            : '') +
          t(
            180,
            182,
            ['抛包前，系统已有向右动量', '小包对地速度 = 车速 − 5 m/s', '对地面，车向右、包向左'][i],
            ink,
            15
          ) +
          t(180, 209, i ? '相对速度和对地速度要分开标' : '车对地向右 · 速度为正', edge, 14)
        )
      },
      [
        [
          '变换参考系',
          String.raw`设抛后车对地速度为 $V$。小包相对车速度为 $-5\,\mathrm{m/s}$，所以小包对地速度是 $V-5$。`,
        ],
        [
          '带入初动量',
          String.raw`向右为正，$(80+20)\times3=80V+20(V-5)$。解得 $V=4\,\mathrm{m/s}$，包对地速度是 $-1\,\mathrm{m/s}$。`,
        ],
      ],
      225
    )
    workFigure(
      'P14-3_4',
      '两名滑冰者起初静止，相距十米，借轻绳互相拉近',
      (i) => {
        const x = 45,
          u = 315,
          v = x + 27 * 6
        return (
          iceField(136) +
          l(x, 104, u, 104, edge, 2.5) +
          boots(x, 135, 1.45, 1) +
          boots(u, 135, 1.45, -1) +
          label(59, 32, '40 kg', blue, 15) +
          label(304, 32, '60 kg', rust, 15) +
          (i
            ? arrow(x, 76, v, 76, blue, 2.6) +
              arrow(u, 76, v, 76, brick, 2.6) +
              dash(v, 40, v, 176, edge) +
              label(v, 29, '相遇处', teal, 14)
            : '') +
          dim(x, 172, u, 172, edge) +
          t(180, 192, '10 m', ink, 15) +
          (i === 2 ? label(127, 60, '6 m', blue, 15) + label(261, 60, '4 m', brick, 15) : '') +
          t(
            180,
            220,
            ['冰面光滑 · 从静止开始', '轻者的位移较大，两段距离之和为 10 m', '位移大小之比为 3 ∶ 2'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '分两段距离',
          '设轻者走 $a$ 米，重者走 $b$ 米。相遇时两者走过的距离之和为 10 m。方向相反，位移的符号也相反。',
        ],
        [
          '找相遇点',
          String.raw`由 $40a=60b$ 得 $a:b=3:2$，故 $a=10\times3/5=6\,\mathrm m$。这是相遇处到轻者出发点的距离。`,
        ],
      ],
      235
    )
  }

  {
    const arrowSigned = (x, y, v, c) => (v ? arrow(x, y, x + v, y, c, 2.7) : o(x, y, 4, ivory, c, 2))
    fieldFigure(
      'P15-1',
      '理想水平弹簧振子的位移、回复力和能量',
      String.raw`总能量 $E=\tfrac12 kA^2$。从右端由静止释放，弹簧形变量最大，动能为零。以右为正，红色回复力指向平衡位置 O。`,
      (i) => {
        const d = [1, 0.6, 0, 0.6][i],
          v = [0, -0.8, -1, 0.8][i],
          x = 185 + 94 * d
        return (
          coast(121) +
          sled(x, 121) +
          dash(91, 94, 91, 151, edge) +
          dash(279, 94, 279, 151, edge) +
          t(91, 160, '−A', ink, 14) +
          t(185, 160, 'O', ink, 15) +
          t(279, 160, '+A', ink, 14) +
          arrowSigned(x, 45, v * 74, blue) +
          arrowSigned(x, 71, -d * 74, brick) +
          label(70, 50, i ? '速度 v' : 'v = 0', blue, 15) +
          label(70, 76, i === 2 ? 'F = 0' : '回复力 F', brick, 15) +
          label(
            209,
            23,
            ['释放时', '向左，经过 0.6A', '第一次经过平衡点', '向右，再次经过 0.6A'][i],
            ink,
            14
          ) +
          r(30, 177, 300 * d * d, 13, teal) +
          r(30 + 300 * d * d, 177, 300 * (1 - d * d), 13, blue) +
          t(93, 216, '势能 ' + fmt(100 * d * d) + '%', teal, 15) +
          t(266, 216, '动能 ' + fmt(100 * (1 - d * d)) + '%', blue, 15)
        )
      },
      [
        ['右端释放'],
        [
          '经过 0.6A',
          String.raw`弹簧伸长量减到 $0.60A$，弹性势能占总能量的 $0.60^2=36\%$。此时速度与回复力同向，速率增大。`,
        ],
        [
          '经过平衡点',
          String.raw`$x=0$，合力和加速度都为零。弹性势能降到零，总能量全部转化为动能，此刻速率最大。`,
        ],
        [
          '再次经过',
          '从左端返回，再次通过右侧同一位置。速度方向与上次相反，回复力方向没变。动能相同，速率相同。',
        ],
      ],
      231
    )
    workFigure(
      'P15-1_0',
      '水平弹簧振子从左端向平衡位置运动，以向右为正',
      (i) => {
        const d = i === 2 ? -0.35 : -0.8,
          x = 185 + 104 * d
        return (
          coast(134) +
          sled(x, 134) +
          dash(81, 95, 81, 168, edge) +
          t(81, 175, '左端', ink, 14) +
          t(185, 175, 'O', ink, 15) +
          arrow(x, 51, x + 68 * Math.sqrt(1 - d * d), 51, blue, 2.8) +
          label(242, 55, '速度 v', blue, 15) +
          (i ? arrow(x, 80, x - 68 * d, 80, brick, 2.8) + label(242, 85, '加速度 a', brick, 15) : '') +
          t(
            180,
            206,
            ['尚未到达平衡位置 O', '弹簧压缩，回复力朝右', '速度箭头变长，加速度箭头变短'][i],
            ink,
            15
          )
        )
      },
      [
        ['判方向', String.raw`左侧 $x<0$，速度向右。由 $a=-kx/m$ 可知加速度也向右，所以速度为正且增大。`],
        ['比大小', String.raw`越接近 O，$|x|$ 越小，回复力也越小。所以加速度为正且减小，到 O 时才降到零。`],
      ],
      222
    )
    workFigure(
      'P15-1_1',
      '位移为四倍余弦函数，角频率五π弧度每秒，观察最初零点六秒',
      (i) => {
        const q = graph({
          x1: 0.6,
          y0: -4,
          y1: 4,
          xt: [0, 0.2, 0.4, 0.6],
          yt: [-4, 4],
          yname: 'x (cm)',
          top: 53,
          bottom: 152,
        })
        return (
          q.axes +
          curve((t) => [q.X(t), q.Y(4 * Math.cos(5 * Math.PI * t))], 0, 0.6, teal, 2.7, 108) +
          (i
            ? rep(4, (j) => q.point(0.2 * j, j % 2 ? -4 : 4, j % 2 ? brick : blue)) +
              dim(q.X(0), 35, q.X(0.4), 35, blue) +
              label(132, 24, 'T = 0.4 s', blue, 14)
            : '') +
          (i === 2 ? rep(3, (j) => t(q.X(0.1 + 0.2 * j), 198, '8 cm', brick, 14)) : '') +
          t(
            180,
            226,
            ['从最右端开始，先向左走', '每次到端点都改变运动方向', '共三段，每段用时半周期，走 8 cm'][i],
            ink,
            15
          )
        )
      },
      [
        [
          '端点计次',
          String.raw`由 $T=2\pi/(5\pi)=0.4\,\mathrm s$，共经历 $1.5$ 个周期。质点从右端出发，在 $0.2$、$0.4$、$0.6\,\mathrm s$ 依次到达左、右、左端。`,
        ],
        [
          '路程相加',
          String.raw`每半个周期恰好走过 $2A=8\,\mathrm{cm}$。路程 $3\times8=24\,\mathrm{cm}$，与首末位置的间距不同。`,
        ],
      ],
      240
    )
    workFigure(
      'P15-1_2',
      '劲度系数一百牛每米，振幅十厘米，小球距平衡位置六厘米',
      (i) => {
        return (
          coast(113) +
          panel(17, 51, 14, 70, 'slate') +
          spring(31, 100, 241, 7, 9) +
          ball(251, 100, 10, 'ochre') +
          rail(0, 110, 360, 10) +
          dash(185, 57, 185, 134, edge) +
          rule((x) => 185 + x * 11, 136, -10, 10, 2, [-10, 0, 6, 10]) +
          label(102, 28, 'k = 100 N/m', ink, 14) +
          label(274, 28, 'm = 0.20 kg', ink, 14) +
          dim(185, 68, 251, 68, teal) +
          label(218, 54, '6 cm', teal, 14) +
          (i
            ? r(45, 175, 270, 14, '#c8deda') +
              r(45, 175, 270 * 0.36, 14, teal) +
              t(96, 211, '势能 0.18 J', teal, 14) +
              (i === 2
                ? r(45 + 270 * 0.36, 175, 270 * 0.64, 14, blue) + t(226, 211, '动能 0.32 J', blue, 14)
                : t(226, 211, '剩余为动能', ink, 14))
            : t(180, 204, '位移单位 cm · 任选右侧位置示意', ink, 14)) +
          t(180, 240, i ? '条形总长对应总能量 0.50 J' : '振幅是端点到平衡位置的距离', ink, 14)
        )
      },
      [
        [
          '两种势能',
          String.raw`端点速度为零，总能量 $E=\tfrac12\times100\times0.10^2=0.50\,\mathrm J$。距平衡点 $6\,\mathrm{cm}$ 时弹性势能为 $\tfrac12\times100\times0.06^2=0.18\,\mathrm J$。`,
        ],
        [
          '取差值',
          String.raw`理想振子机械能守恒，$E_k=0.50-0.18=0.32\,\mathrm J$。位移的正负及此刻的运动方向都不影响动能。`,
        ],
      ],
      254
    )
    workFigure(
      'P15-1_3',
      '等质量的油泥竖直落在经过平衡位置的滑块上并粘住',
      (i) => {
        const center = 185,
          stop = center + 114 / Math.sqrt(2)
        const clay = (x, y) => panel(x - 16, y - 19, 32, 18, 'clay') + r(x - 9, y - 22, 16, 6, rust)
        return (
          coast(147) +
          sled(i === 2 ? stop : center, 147) +
          clay(i === 2 ? stop : center, i ? 113 : 51) +
          label(70, 30, '油泥 m', rust, 15) +
          label(69, 69, '滑块 m', blue, 15) +
          (i === 2
            ? dim(center, 78, stop, 78, teal) +
              label(222, 65, '新振幅', teal, 14) +
              dim(center, 39, center + 114, 39, edge) +
              label(242, 25, '原振幅 A', ink, 14)
            : arrow(center + 23, 120, center + 23 + (i ? 36 : 72), 120, blue, 3) +
              label(279, 110, i ? 'v / 2' : 'v', blue, 16) +
              (i ? label(260, 69, '总质量 2m', ink, 14) : arrow(center, 57, center, 101, brick, 2.9))) +
          t(185, 183, 'O', ink, 15) +
          t(
            180,
            213,
            [
              '碰撞发生在平衡位置，原速率最大',
              '碰撞时间极短 · 先看水平方向',
              '振动能量减半，振幅缩为原来的 1 / √2',
            ][i],
            ink,
            14
          )
        )
      },
      [
        [
          '瞬间粘合',
          String.raw`油泥无初水平动量。短暂碰撞期间，$mv=2mv^\prime$，所以新最大速率 $v^\prime=v/2$。粘住时仍在平衡位置。`,
        ],
        [
          '比较振动能量',
          String.raw`粘合后振动能量为 $\tfrac12(2m)(v/2)^2$，仅为原来的二分之一。弹簧未换，由 $E=\tfrac12 kA^2$ 得 $A^\prime/A=1/\sqrt2$。`,
        ],
      ],
      229
    )
    workFigure(
      'P15-1_4',
      '测振仪读到最大速率零点五米每秒，距平衡位置十二毫米时速率零点三米每秒',
      (i) => {
        if (!i)
          return (
            coast(138) +
            sled(269, 138) +
            label(92, 32, '最大速率', ink, 15) +
            label(92, 57, '0.50 m/s', blue, 15) +
            label(267, 35, '实测速率', ink, 15) +
            label(267, 58, '0.30 m/s', blue, 15) +
            dim(185, 86, 269, 86, teal) +
            label(227, 76, '12 mm', teal, 14) +
            t(180, 188, '分别在平衡点与偏离它的位置读数', ink, 14)
          )
        const q = graph({
          x1: 240,
          y1: 0.25,
          xt: i === 2 ? [0, 144, 225] : [0, 144],
          yt: [0.09, 0.25],
          left: 59,
          right: 254,
          top: 46,
          bottom: 150,
          xname: 'x² (mm²)',
          yname: 'v² (m²/s²)',
        })
        return (
          q.axes +
          q.point(0, 0.25, teal) +
          q.point(144, 0.09, teal) +
          q.trace(
            [
              [0, 0.25],
              [i === 2 ? 225 : 144, i === 2 ? 0 : 0.09],
            ],
            teal
          ) +
          (i === 2
            ? q.point(225, 0, brick) +
              label(274, 87, 'A² = 225 mm²', brick, 14) +
              label(272, 111, 'A = 15 mm', brick, 15)
            : '') +
          t(180, 201, i === 1 ? '速度平方与位移平方呈线性关系' : '端点速度为零，读横轴截距', ink, 14)
        )
      },
      [
        [
          '消去未知参数',
          String.raw`两次读数满足 $v^2/v_\text{最大}^2=1-x^2/A^2$。将速度和位移都平方，得到一条直线。`,
        ],
        [
          '求端点位置',
          String.raw`$A=12/\sqrt{1-(0.30/0.50)^2}=15\,\mathrm{mm}$。图上横轴是位移的平方，要把截距开平方。`,
        ],
      ],
      216
    )
  }

  {
    function timer(x, y, angle, shade = 'jade') {
      return (
        panel(x - 8, y - 44, 16, 10, shade) +
        panel(x - 4, y - 36, 8, 6, 'slate') +
        o(x, y, 33, edge, ink, 1.5) +
        o(x, y, 29, '#f7efce', ink, 1.7) +
        rep(12, (j) => g(x, y, r(-1, -25, 2, j % 3 ? 3 : 5, ink), j * 30)) +
        arrow(x, y, ...xy(x, y, 21, angle - 90), brick, 2.5, 6) +
        dot(x, y, 3, ink)
      )
    }
    fieldFigure(
      'P15-2',
      '单摆的摆长、测时和稳定受迫振动',
      String.raw`测摆长要从悬点量到球心。图中线长 $0.62\,\mathrm m$，球半径 $0.02\,\mathrm m$。把球看作质点，有效摆长为 $0.64\,\mathrm m$。`,
      (i) => {
        if (i === 3) {
          const response = (u) => 1 / Math.hypot(0.625 ** 2 - u ** 2, 0.09 * u)
          const X = (u) => 67 + 205 * u,
            Y = (r) => 163 - 6.45 * r
          return (
            arrow(58, 163, 326, 163, ink, 1.5) +
            arrow(67, 176, 67, 34, ink, 1.5) +
            curve((u) => [X(u), Y(response(u))], 0, 1.2, teal, 2.7, 172) +
            t(64, 23, '稳态振幅', ink, 14) +
            t(265, 207, '驱动频率 (Hz)', ink, 14) +
            t(67, 185, '0', ink, 14) +
            t(X(0.625), 185, '0.625', ink, 14) +
            t(X(1), 185, '1', ink, 14) +
            dash(X(0.625), 39, X(0.625), 163, brick) +
            label(266, 58, '共振区', brick, 15) +
            t(180, 236, '弱阻尼示意 · 振幅使用相对标尺', ink, 14)
          )
        }
        const R = (133 * 0.02) / 0.64
        return (
          coast(172) +
          pendulumGate(84, 159, !!i) +
          bobAt(84, 26, 133, 0, R) +
          pendulumPin(84, 26) +
          dim(125, 26, 125, 159, teal) +
          label(149, 85, '0.64 m', teal, 15) +
          (!i
            ? o(259, 103, 63, '#edf6ef', edge, 1.6) +
              dash(89, 159, 207, 139, edge) +
              l(247, 53, 247, 92, ink, 2) +
              ball(247, 112, 28, 'ochre') +
              dot(247, 112, 3, ink) +
              dim(286, 84, 286, 112, teal) +
              label(305, 102, 'r', teal, 16) +
              l(247, 117, 247, 141, edge, 1.5) +
              label(247, 158, '球心', ink, 14)
            : i === 1
              ? timer(262, 82, 96) + label(262, 144, '16.0 s', ink, 16) + arrow(61, 117, 108, 117, blue, 2.7)
              : label(255, 38, '自由摆动', ink, 14) +
                label(255, 87, 'T₀ = 1.60 s', teal, 16) +
                label(255, 119, 'f₀ = 0.625 Hz', teal, 16)) +
          t(
            180,
            208,
            [
              '小球处局部放大 · 摆长 = 线长 + 半径',
              '每次向右过门才计数 · 共十周期',
              '以同一频率持续驱动会怎样？',
            ][i],
            ink,
            14
          ) +
          t(
            180,
            232,
            ['悬线与球相接处到球心还差 r', '第一次向右过门记为零', '先分清自由振动与受迫振动'][i],
            edge,
            14
          )
        )
      },
      [
        ['量到球心'],
        [
          '多周期计时',
          String.raw`断开驱动。小摆角下，第一次向右过最低点记为零，第十一次向右经过时停止计时。十个周期用时 $16.0\,\mathrm s$，每周期 $1.60\,\mathrm s$。`,
        ],
        [
          '求固有频率',
          String.raw`此摆的固有频率为 $f_0=1/T_0=0.625\,\mathrm{Hz}$。小摆角下，$T_0=2\pi\sqrt{L/g}$，也可用摆长和当地 $g$ 来预测。`,
        ],
        [
          '接入驱动',
          '外力按固定节拍周期性作用，稳定后摆的频率跟随驱动频率。在轻微阻尼下，驱动频率靠近固有频率时，振幅出现明显的峰值。',
        ],
      ],
      251
    )
    workFigure(
      'P15-2_0',
      '球从最低点向右过门，零点九秒后第一次再次过门',
      (i) => {
        const shots = i === 2 ? 3 : 2
        return (
          coast(128) +
          rep(shots, (j) => {
            const x = i === 2 ? 65 + 115 * j : 96 + 168 * j
            return (
              pendulumGate(x, 121, true) +
              bobAt(x, 32, 89, 0, 8) +
              pendulumPin(x, 32) +
              (i || !j
                ? arrow(
                    x + (j === 1 ? 20 : -20),
                    87,
                    x + (j === 1 ? -20 : 20),
                    87,
                    j === 1 ? brick : blue,
                    2.8
                  )
                : label(x + 26, 92, '?', ink, 17)) +
              t(x, 170, ['0 s', '0.90 s', '1.80 s'][j], ink, 15)
            )
          }) +
          t(
            180,
            206,
            ['再过门，方向怎样？', '第一次返回，速度方向相反', '又过半个周期，才同位置同方向'][i],
            ink,
            15
          )
        )
      },
      [
        ['检查方向', '第一次返回光电门，球从右边回到最低点，速度向左。只走了一个周期的一半。'],
        [
          '补齐周期',
          String.raw`从最低点开始，两次相邻过门间隔 $T/2$，所以 $T=2\times0.90=1.80\,\mathrm s$。`,
        ],
      ],
      221
    )
    workFigure(
      'P15-2_1',
      '同一地点，小角度下摆长从三十六厘米改为八十一厘米，原周期一点二秒',
      (i) => {
        return (
          coast(172) +
          rep(2, (j) => {
            const x = 65 + 169 * j,
              L = (j ? 81 : 36) * 1.55
            return (
              bobAt(x, 29, L, 0, 9, j ? 'jade' : 'ochre') +
              pendulumPin(x, 29) +
              dim(x + 30, 29, x + 30, 29 + L, edge) +
              label(x + 65, 36 + L / 2, j ? '81 cm' : '36 cm', ink, 14) +
              (j ? label(x, 54 + L, i === 2 ? '1.80 s' : '?', teal, 15) : '')
            )
          }) +
          label(65, 117, '1.20 s', ink, 15) +
          t(
            180,
            206,
            ['比较从悬点到球心的两段距离', '摆长比 81 / 36 = 9 / 4', '周期之比取摆长比的平方根，为 3 / 2'][i],
            ink,
            14
          ) +
          (i === 2
            ? dim(65, 142, 65 + 54, 142, teal) +
              dim(65, 165, 65 + 81, 165, blue) +
              label(48, 147, 'T₁', teal, 14) +
              label(48, 170, 'T₂', blue, 14)
            : '')
        )
      },
      [
        [
          '取长度比',
          String.raw`两次的小摆角周期都满足 $T=2\pi\sqrt{L/g}$。当地重力加速度相同，$T_2^2/T_1^2=81/36=9/4$。`,
        ],
        [
          '算新周期',
          String.raw`周期之比为 $\sqrt{9/4}=3/2$，因此新周期 $T_2=1.2\times1.5=1.80\,\mathrm s$。`,
        ],
      ],
      221
    )
    workFigure(
      'P15-2_2',
      '一排单摆由零点五赫兹的同一周期力持续驱动，阻尼轻微',
      (i) => {
        if (!i)
          return (
            coast(168) +
            panel(13, 38, 334, 20, 'slate') +
            rep(
              4,
              (j) =>
                bobAt(74 + 77 * j, 57, 44 + 20 * j, 0, 8, j === 2 ? 'jade' : 'ochre') +
                pendulumPin(74 + 77 * j, 57)
            ) +
            panel(16, 64, 30, 47, 'azure') +
            wheel(30, 84, 10, 'slate') +
            arrow(102, 25, 158, 25, blue, 2.7, 8, '', true) +
            label(247, 30, '0.50 Hz 驱动', ink, 15) +
            t(180, 199, '不同摆长 · 比较稳定后的运动', ink, 14)
          )
        if (i === 1)
          return (
            rep(3, (j) => {
              const y = 45 + 55 * j
              return (
                t(35, y + 5, '甲乙丙'[j], ink, 15) +
                l(62, y, 330, y, edge, 1.5) +
                curve(
                  (u) => [62 + 43 * u, y - [9, 20, 13][j] * Math.sin(Math.PI * u)],
                  0,
                  6,
                  [teal, blue, rust][j],
                  2.4,
                  108
                )
              )
            }) +
            dim(62, 21, 148, 21, edge) +
            label(176, 26, '2 s', ink, 14) +
            t(180, 202, '取三只摆，从同向过中点起计时 · 振幅示意', ink, 14)
          )
        return (
          coast(164) +
          bobAt(94, 34, 116, 0, 10) +
          pendulumPin(94, 34) +
          dim(134, 34, 134, 150, teal) +
          label(154, 91, '1 m', teal, 15) +
          label(256, 51, '固有周期 2 s', ink, 15) +
          label(256, 93, '固有频率 0.50 Hz', ink, 14) +
          label(256, 135, '接近共振', teal, 15) +
          t(180, 202, '驱动频率决定节拍，固有频率影响振幅', ink, 14)
        )
      },
      [
        [
          '先读稳态节拍',
          String.raw`受迫振动稳定后，所有摆都以驱动频率 $0.50\,\mathrm{Hz}$ 振动，周期为 $2\,\mathrm s$。振幅可以不同。`,
        ],
        [
          '再判共振',
          String.raw`轻微阻尼时，固有频率接近驱动频率的摆振幅显著增大。令 $2\pi\sqrt{L/g}=2\,\mathrm s$，用 $g=\pi^2\,\mathrm{m/s^2}$ 得 $L=1\,\mathrm m$。`,
        ],
      ],
      218
    )
    workFigure(
      'P15-2_3',
      '同一摆球，测量两组从悬点到球顶的线长及周期平方',
      (i) => {
        const q = graph({
          x1: 1.05,
          y1: 4.3,
          xt: [0, 0.48, 0.98],
          yt: [2, 4],
          left: 48,
          right: 290,
          top: 43,
          bottom: 156,
          xname: 'ℓ (m)',
          yname: 'T² (s²)',
        })
        return (
          q.axes +
          q.point(0.48, 2, teal) +
          q.point(0.98, 4, teal) +
          (i
            ? q.trace(
                [
                  [0, 0.08],
                  [1.04, 4.24],
                ],
                teal
              ) +
              dash(q.X(0.48), q.Y(2), q.X(0.98), q.Y(2), brick) +
              dash(q.X(0.98), q.Y(2), q.X(0.98), q.Y(4), brick)
            : label(177, 62, 'ℓ 只量到球顶', ink, 15)) +
          (i === 1 ? label(223, 125, '0.50 m', brick, 14) + label(314, 85, '2 s²', brick, 14) : '') +
          (i === 2
            ? label(145, 57, '截距 0.08 s²', brick, 15) + label(217, 128, 'r = 0.020 m', teal, 15)
            : '') +
          t(
            180,
            208,
            ['悬线长度没有包含球半径', '两点相减，消去固定的球半径', '直接拿线长当摆长，算出的 g 偏小'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '看斜率',
          String.raw`$T^2=4\pi^2(\ell+r)/g$。图线斜率为 $(4-2)/(0.98-0.48)=4\,\mathrm{s^2/m}$，故 $g=4\pi^2/4=9.87\,\mathrm{m/s^2}$。`,
        ],
        [
          '看截距',
          String.raw`纵截距 $2-4\times0.48=0.08\,\mathrm{s^2}$。除以斜率得 $r=0.020\,\mathrm m$。若用 $\ell$ 代替 $\ell+r$，所算 $g$ 偏小。`,
        ],
      ],
      222
    )
    workFigure(
      'P15-2_4',
      '地面校准的摆钟随平台向上匀加速，真实经过六十秒',
      (i) => {
        return (
          coast(164) +
          panel(22, 16, 122, 152, 'slate') +
          r(32, 25, 102, 131, '#d7f0ee') +
          panel(15, 156, 136, 19, 'azure') +
          bobAt(81, 45, 89, 0, 10) +
          pendulumPin(81, 45) +
          arrow(163, 140, 163, 66, blue, 3) +
          label(223, 51, 'a = 2.1 m/s²', blue, 14) +
          (i === 2
            ? timer(255, 111, 36, 'ochre') + label(255, 168, '钟面 66 s', brick, 15)
            : i
              ? arrow(80, 100, 80, 151, brick, 3) + label(253, 109, 'g + a = 12.1 m/s²', brick, 14)
              : label(254, 100, 'g = 10 m/s²', ink, 14) + label(253, 143, '真实 60 s', ink, 15)) +
          t(
            180,
            207,
            ['向上加速，摆长不变', '等效重力加速度增大，摆动变快', '钟面多走 6 s，指针超过一圈'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '比两个周期',
          String.raw`摆长相同，$T_\text{平台}/T_\text{地面}=\sqrt{10/12.1}=10/11$。向上加速时，一个周期实际用时更短。`,
        ],
        [
          '数摆动次数',
          String.raw`钟面仍按原来的周期计时。真实走过 $60\,\mathrm s$，钟面显示经过 $60T_\text{地面}/T_\text{平台}=66\,\mathrm s$，摆钟走快了。`,
        ],
      ],
      222
    )
  }

  {
    fieldFigure(
      'P16-1',
      '从起振开始，对照同一时刻的波形和固定点的振动',
      String.raw`振源从平衡位置向上起振，周期 $1\,\mathrm s$，振幅 $2\,\mathrm{cm}$，波速 $3\,\mathrm{m/s}$。P 距振源 $2.25\,\mathrm m$。上图是快照，下图只记录 P。`,
      (i) => {
        const now = [0.5, 0.75, 1, 1.5][i],
          front = 3 * now,
          delay = 0.75
        const X = (x) => 48 + 60 * x,
          Y = (y) => 74 - 15 * y,
          y = (t) => (t < 0 ? 0 : 2 * Math.sin(2 * Math.PI * t))
        const U = (t) => 48 + 180 * t,
          V = (d) => 181 - 11 * d
        return (
          coast(119) +
          arrow(48, 74, 336, 74, edge, 1.3) +
          emitter(33, 74, Y(y(now))) +
          signalWire(0, front, 3, (x) => [X(x), Y(y(now - x / 3))], teal) +
          l(X(front), 74, X(4.5), 74, teal, 2.6) +
          dash(X(2.25), 34, X(2.25), 112, brick) +
          o(X(2.25), Y(y(now - delay)), 4.4, sun, ink, 1.3) +
          label(82, 25, 't = ' + fmt(now) + ' s', ink, 14) +
          label(186, 26, 'P', brick, 15) +
          t(X(0), 131, '0', ink, 14) +
          t(X(2.25), 131, '2.25', ink, 14) +
          t(X(4.5), 131, '4.5', ink, 14) +
          label(326, 103, 'x (m)', ink, 14) +
          arrow(48, 181, 334, 181, ink, 1.4) +
          arrow(48, 213, 48, 147, ink, 1.4) +
          l(U(0), 181, U(Math.min(delay, now)), 181, blue, 2.9) +
          (now > delay ? signalWire(delay, now, 1, (t) => [U(t), V(y(t - delay))], blue) : '') +
          o(U(now), V(y(now - delay)), 4.4, sun, ink, 1.3) +
          t(85, 159, 'P 记录', blue, 14) +
          t(330, 161, 't (s)', ink, 14) +
          t(48, 224, '0', ink, 14) +
          t(U(0.75), 224, '0.75', ink, 14) +
          t(U(1.5), 224, '1.5', ink, 14) +
          t(
            180,
            252,
            [
              '传播方向向右，P 处尚未起振',
              '波传到 P，P 即将向上运动',
              'P 到达第一个波峰',
              'P 已经振动四分之三个周期，处于波谷',
            ][i],
            ink,
            14
          )
        )
      },
      [
        ['传播中'],
        [
          '到达 P',
          String.raw`传播到 P 要 $2.25/3=0.75\,\mathrm s$。质点 P 跟随振源开始向上运动，水平位置保持不变。`,
        ],
        [
          '到达波峰',
          String.raw`此刻振源已振动一个周期。P 晚开始 $0.75\,\mathrm s$，实际只振了四分之一周期，位移是 $+2\,\mathrm{cm}$。`,
        ],
        [
          '到达波谷',
          String.raw`此刻 P 已振动 $0.75\,\mathrm s$，位移为 $-2\,\mathrm{cm}$。波传播一个周期就前进 $3\,\mathrm m$，这也是波长。`,
        ],
      ],
      267
    )
    workFigure(
      'P16-1_0',
      '一列横波向右传播，P 点位于从左到右上升的波形斜坡中间',
      (i) => {
        const at = (x, shift) => [x, 105 - 44 * Math.sin(((x - shift - 180) * Math.PI) / 90)]
        return (
          coast(158) +
          arrow(30, 105, 334, 105, gray, 1.4) +
          arrow(43, 159, 43, 32, gray, 1.4) +
          label(45, 20, 'y', ink, 15) +
          label(344, 111, 'x', ink, 15) +
          signalWire(24, 324, 180, (x) => at(x, 0), teal) +
          (i
            ? signalWire(24, 324, 180, (x) => at(x, 21), blue, 2.2, '5 3') +
              dash(180, 68, 180, 156, edge) +
              o(...at(180, 21), 4, blue, ivory, 1)
            : '') +
          o(180, 105, 5, sun, ink, 1.4) +
          label(161, 92, 'P', ink, 16) +
          arrow(211, 33, 289, 33, blue, 2.8) +
          label(167, 38, '传播方向', blue, 14) +
          (i === 2 ? arrow(196, 105, 196, 144, brick, 3.2) + label(245, 145, '向下', brick, 15) : '') +
          t(
            180,
            192,
            ['盯住 P 的横坐标', '虚线是稍后时刻的波形', '原坐标处的位移减小，P 向下运动'][i],
            ink,
            14
          )
        )
      },
      [
        ['平移波形', '把整条波形沿传播方向向右挪一点。锁住 P 的横坐标看，左边稍低的一段移到了 P。'],
        [
          '看纵坐标',
          String.raw`P 的下一瞬间位移比现在小，速度沿 $y$ 轴负向。质点的振动方向与波的传播方向垂直。`,
        ],
      ],
      209
    )
    workFigure(
      'P16-1_1',
      '两波峰相距三点六米，浮标八秒内完成十次全振动',
      (i) => {
        return (
          horizon(87) +
          water(87, 41) +
          signalWire(15, 345, 166, (x) => [x, 86 - 24 * Math.cos((2 * Math.PI * (x - 92)) / 166)], teal, 3) +
          dim(92, 39, 258, 39, edge) +
          dash(92, 39, 92, 62, edge) +
          dash(258, 39, 258, 62, edge) +
          label(175, 27, '3.6 m', ink, 15) +
          transducer(175, 110, 'P', ink) +
          (i
            ? signalWire(
                0,
                8,
                0.8,
                (t) => [32 + 36 * t, 170 + 14 * Math.cos((2 * Math.PI * t) / 0.8)],
                blue,
                2.1
              ) +
              dim(32, 196, 60.8, 196, brick) +
              label(96, 201, '0.8 s', brick, 14)
            : t(180, 177, 'P 在 8 s 内完成 10 次全振动', ink, 15)) +
          t(
            180,
            229,
            ['上图沿传播方向量距离', '下图是浮标 P 的时间记录，共 8 s', '一个周期前进 3.6 m，波速为 4.5 m/s'][
              i
            ],
            ink,
            14
          )
        )
      },
      [
        [
          '先求周期',
          String.raw`相邻波峰的距离是波长 $\lambda=3.6\,\mathrm m$。浮标完成十周期用时 $8\,\mathrm s$，所以 $T=8/10=0.8\,\mathrm s$。`,
        ],
        [
          '把两次测量合起来',
          String.raw`波在一个周期内传播一个波长。$v=\lambda/T=3.6/0.8=4.5\,\mathrm{m/s}$。`,
        ],
      ],
      245
    )
    workFigure(
      'P16-1_2',
      '横波向右传播，波速每秒四米，周期一秒，原点有波峰，观察三米处状态',
      (i) => {
        const X = (x) => 45 + 55 * x,
          Y = (z) => 104 - 42 * Math.cos((Math.PI * z) / 2)
        return (
          coast(158) +
          arrow(27, 104, 334, 104, edge, 1.5) +
          t(326, 139, 'x (m)', ink, 14) +
          label(73, 26, '4 m/s', blue, 15) +
          arrow(109, 22, 179, 22, blue, 2.8) +
          label(261, 28, 'T = 1 s', ink, 14) +
          o(X(0), Y(0), 5, sun, ink, 1.5) +
          dash(X(3), 45, X(3), 153, brick) +
          rep(5, (j) => t(X(j), 179, j + '', ink, 14)) +
          (i
            ? signalWire(0, 5, 4, (x) => [X(x), Y(x)], teal) +
              dim(X(0), 48, X(4), 48, edge) +
              o(X(3), Y(3), 5, sun, ink, 1.5)
            : label(210, 89, '?', brick, 16)) +
          (i === 2
            ? signalWire(0, 5, 4, (x) => [X(x), Y(x - 0.35)], blue, 2.1, '4 3') +
              arrow(X(3), 113, X(3), 151, brick, 2.8)
            : '') +
          t(
            180,
            209,
            [
              '从波速与周期还原水平方向的尺度',
              '波长 4 m，目标点在第二个过零位置',
              '向右平移一点，目标点处位移随时间减小',
            ][i],
            ink,
            14
          )
        )
      },
      [
        [
          '数四分之一波长',
          String.raw`$\lambda=vT=4\,\mathrm m$。从波峰向右，$1\,\mathrm m$ 处第一次过零，$2\,\mathrm m$ 到波谷，$3\,\mathrm m$ 又回到平衡位置。`,
        ],
        [
          '判断运动方向',
          '原来 3 m 左侧的波形较低。波向右传播，这一段随即移过来，3 m 处质点正经过平衡位置向下运动。',
        ],
      ],
      225
    )
    workFigure(
      'P16-1_3',
      '振源向上起振，振幅四厘米，周期零点八秒，问六米处在二点二秒的运动',
      (i) => {
        const X = (t) => 42 + 125 * t,
          Y = (y) => 137 - 10 * y
        if (!i)
          return (
            coast(136) +
            emitter(33, 104, 104) +
            l(48, 104, 337, 104, edge, 2.8) +
            arrow(64, 104, 64, 60, teal, 2.7) +
            label(51, 45, 'O', ink, 15) +
            arrow(145, 48, 204, 48, blue, 2.7) +
            label(264, 52, '5 m/s', blue, 15) +
            transducer(300, 104, 'P', ink) +
            dim(48, 128, 300, 128, edge) +
            t(174, 155, '6 m', ink, 15) +
            t(180, 190, '振幅 4 cm · 周期 0.80 s', ink, 14) +
            t(180, 217, '从 O 起振计时，记录至 2.20 s', ink, 14)
          )
        return (
          arrow(33, 137, 331, 137, edge, 1.5) +
          arrow(42, 184, 42, 69, edge, 1.5) +
          t(42, 49, 'y (cm)', ink, 14) +
          t(334, 166, 't (s)', ink, 14) +
          t(27, Y(4) + 4, '4', ink, 14) +
          t(23, Y(-4) + 4, '−4', ink, 14) +
          t(42, 206, '0', ink, 14) +
          t(X(1.2), 206, '1.2', ink, 14) +
          t(X(2.2), 206, '2.2', ink, 14) +
          l(42, 137, X(1.2), 137, blue, 3) +
          dash(X(1.2), 78, X(1.2), 181, edge) +
          dim(X(1.2), 55, X(2.2), 55, teal) +
          t(255, 33, '振动 1.0 s', teal, 15) +
          label(110, 123, '等待 1.2 s', blue, 14) +
          (i === 2
            ? rep(5, (j) =>
                signalWire(
                  0.2 * j,
                  0.2 * (j + 1),
                  0.8,
                  (t) => [X(1.2 + t), Y(4 * Math.sin((2 * Math.PI * t) / 0.8))],
                  j % 2 ? teal : brick
                )
              ) + dot(X(2.2), Y(4), 4, brick)
            : '') +
          t(180, 239, i === 1 ? '先从总历时里扣掉等待时间' : '五段各走 4 cm，末位移为 +4 cm', ink, 14)
        )
      },
      [
        [
          '分开计时',
          String.raw`传播需 $6/5=1.20\,\mathrm s$。P 点实际振动时间是 $2.20-1.20=1.00\,\mathrm s$，为 $1.25T$。`,
        ],
        [
          '逐段累加',
          String.raw`P 从平衡位置向上起振，每四分之一周期走一个振幅。五段共走 $5\times4=20\,\mathrm{cm}$。末位置在波峰，位移 $+4\,\mathrm{cm}$。`,
        ],
      ],
      255
    )
    workFigure(
      'P16-1_4',
      '两处相距六米，A 向下起振，首次到达波谷需零点二秒。B 在一点三秒时首次到波峰',
      (i) => {
        const X = (t) => 49 + 205 * t,
          Y = (t, j) => 60 + 107 * j + 26 * Math.sin(((t - 0.7 * j) * Math.PI) / 0.4)
        return (
          rep(2, (j) => {
            const base = 60 + 107 * j
            return (
              arrow(43, base, 332, base, edge, 1.3) +
              l(49, base - 5, 49, base + 5, ink, 1.3) +
              t(23, base + 5, j ? 'B' : 'A', ink, 15) +
              t(337, base + 20, 't', ink, 14) +
              (j === 0
                ? signalWire(0, i ? 0.75 : 0.2, 0.8, (t) => [X(t), Y(t, 0)], teal) +
                  t(X(0.2), 107, '0.20 s', teal, 14)
                : dot(X(1.3), base - 26, 4, blue) + t(310, 127, '1.30 s', blue, 14)) +
              (i === 2 && j
                ? l(X(0), base, X(0.7), base, blue, 2.5) +
                  signalWire(0.7, 1.35, 0.8, (t) => [X(t), Y(t, 1)], blue)
                : '')
            )
          }) +
          (i
            ? dot(X(0.6), 34, 4, teal) + t(X(0.6), 22, '0.60 s', teal, 14)
            : t(231, 27, 'AB = 6 m', ink, 14)) +
          (i === 2
            ? dash(X(0.6), 40, X(0.6), 128, edge) +
              dim(X(0.6), 107, X(1.3), 107, brick) +
              t(240, 96, '0.70 s', brick, 14)
            : '') +
          t(
            180,
            223,
            [
              '两点起振方向相同，横轴共用同一秒表',
              'A 先到谷底，再到第一个峰顶',
              '同一个波峰从 A 到 B 用时 0.70 s',
            ][i],
            ink,
            14
          )
        )
      },
      [
        [
          '先定位首峰',
          String.raw`从平衡位置向下到谷底用 $T/4=0.20\,\mathrm s$。第一次到波峰共需 $3T/4=0.60\,\mathrm s$。`,
        ],
        [
          '同状态作差',
          String.raw`A 和 B 首次出现波峰的时差为 $1.30-0.60=0.70\,\mathrm s$。所以 $v=6/0.70\approx8.57\,\mathrm{m/s}$。`,
        ],
      ],
      239
    )
  }

  {
    function films(L, d, i, choice, explanation) {
      const x = 77.625,
        w = 146.5,
        stop = x + (w * d) / L
      const start = choice < 0 ? x + w : x
      const end = stop + (choice > 1 ? w : 0)
      return (
        panel(8, 8, 344, 185, 'slate') +
        r(15, 15, 330, 171, '#153543') +
        rep(9, (j) => l(41 + (j * w) / 4, 39, 41 + (j * w) / 4, 176, '#295460', 1.2)) +
        rep(
          2,
          (j) =>
            phaseAxis(j ? 154 : 63, L, 2, light) +
            frameWave(j ? 154 : 63, L, j ? d : 0, j ? peach : mint) +
            star(29, j ? 158 : 67, j ? '后' : '先', ivory, 14)
        ) +
        dim(x, 28, x + w, 28, light) +
        star(277, 32, 'λ = ' + fmt(L) + ' m', ivory, 14) +
        dash(start, 40, start, 107, ivory) +
        dash(end, 107, end, 131, ivory) +
        arrow(start, 107, end, 107, i ? sun : ivory, 2.7) +
        (i ? o(start, 40, 4, sun, ink, 1) + o(end, 131, 4, sun, ink, 1) : '') +
        star((start + end) / 2, 99, fmt(Math.abs(((end - start) * L) / w)) + ' m', i ? sun : ivory, 14) +
        t(180, 220, explanation, ink, 14)
      )
    }
    fieldFigure(
      'P16-2',
      '同一对波形，换一种波峰配对就会改变传播距离',
      String.raw`两次拍照相隔 $0.50\,\mathrm s$，波长 $4\,\mathrm m$。后一帧比前一帧向右平移 $1.50\,\mathrm m$。箭头跟踪波峰，绳上的质点只在原处上下振动。`,
      (i) =>
        films(
          4,
          1.5,
          i,
          [1, 2, -1][i],
          ['右移最短距离 1.50 m', '右移 5.50 m，波形仍然相同', '也可向左移动 2.50 m'][i]
        ),
      [
        ['短距离右移'],
        [
          '再走一波长',
          String.raw`同一波峰可以移动到相邻的下一个峰。传播距离多 $4\,\mathrm m$，右行速度由 $3\,\mathrm{m/s}$ 变成 $11\,\mathrm{m/s}$。只凭两帧无法分辨。`,
        ],
        [
          '向左也可能',
          String.raw`若传播方向不明，还要沿左侧找最小距离 $4-1.50=2.50\,\mathrm m$。用速度计的范围或某点的瞬时振动方向，可以排除一部分候选值。`,
        ],
      ],
      236
    )
    workFigure(
      'P16-2_0',
      '波长六米，波向右传，后一帧比前一帧等效右移两米',
      (i) =>
        films(
          6,
          2,
          i,
          i === 2 ? 2 : 1,
          ['沿实际传播方向寻找对应波峰', '最近的对应峰向右隔 2 m', '换到下一个峰，向右共走 8 m'][i]
        ) + (i === 1 ? dim(126.46, 181, 272.96, 181, sun) + star(200, 166, '再走 6 m', sun, 14) : ''),
      [
        [
          '先找最小距离',
          String.raw`向右移动 $2\,\mathrm m$ 可重合。每多走 $6\,\mathrm m$，波形又会重复一次。`,
        ],
        [
          '再加整波长',
          String.raw`可能的距离为 $2+6n$ 米，其中 $n=0,1,2,\ldots$。给出的选项中，只有 $8\,\mathrm m$ 满足。`,
        ],
      ],
      236
    )
    workFigure(
      'P16-2_1',
      '波长五米，传播方向向左，零点二秒后照片等效向右平移两米',
      (i) =>
        films(
          5,
          2,
          i,
          i ? -1 : 1,
          ['照片的变化等效于向右平移 2 m', '实际向左，最近的对应波峰相距 3 m', '最小速度 3 / 0.2 = 15 m/s'][i]
        ) + (i === 2 ? star(286, 117, '0.20 s', peach, 14) : ''),
      [
        [
          '沿实际方向量',
          String.raw`后帧波峰在前帧相邻波峰之间。从右边一个峰向左量，到它的距离为 $5-2=3\,\mathrm m$。`,
        ],
        ['取最小值', String.raw`左移距离为 $3+5n$ 米。取 $n=0$ 得最小波速 $3/0.2=15\,\mathrm{m/s}$。`],
      ],
      236
    )
    workFigure(
      'P16-2_2',
      '向右传播的波长四米，零点三秒内等效右移一米，波速介于每秒二十米与四十米之间',
      (i) => {
        if (!i) return films(4, 1, 0, 1, '两帧间隔 0.30 s，波向右传播')
        const X = (x) => 36 + x * 21
        return (
          t(180, 26, '0.30 s 内可能前进的距离 (m)', ink, 14) +
          l(X(0), 80, X(14), 80, edge, 1.4) +
          signalWire(0, 14, 4, (x) => [X(x), 80 - 23 * Math.cos(((x - 1) * Math.PI) / 2)], teal) +
          rep(4, (j) => dash(X(1 + 4 * j), 57, X(1 + 4 * j), 139, edge, 1.35)) +
          r(X(6), 127, 126, 31, fog) +
          l(30, 143, 334, 143, ink, 1.5) +
          rep(
            2,
            (j) =>
              o(X(j ? 12 : 6), 143, 4.2, ivory, edge, 1.6) + t(X(j ? 12 : 6), 119, j ? '12' : '6', edge, 14)
          ) +
          rep(
            4,
            (j) =>
              dot(X(1 + 4 * j), 143, 4.5, j === 2 && i === 2 ? teal : brick) +
              t(X(1 + 4 * j), 173, 1 + 4 * j + '', ink, 14)
          ) +
          (i === 2 ? dim(X(9) - 12, 188, X(9) + 12, 188, teal) + label(X(9), 209, '9 m', teal, 14) : '') +
          t(180, 235, i === 1 ? '阴影内才允许，空心端点不取' : '波速 30 m/s，频率 7.5 Hz', ink, 14)
        )
      },
      [
        [
          '筛选传播距离',
          String.raw`$d=1+4n$ 米。由 $20<v<40$ 得 $6<d=0.3v<12$，允许的传播距离只有 $9\,\mathrm m$。`,
        ],
        [
          '再求频率',
          String.raw`波速为 $9/0.30=30\,\mathrm{m/s}$。用 $f=v/\lambda$，得频率 $30/4=7.5\,\mathrm{Hz}$。`,
        ],
      ],
      250
    )
    workFigure(
      'P16-2_3',
      '一处质点在下降的过零点向下运动，半秒后波形等效右移两米，波长八米',
      (i) => {
        const x = 41 + 293 / 4
        return (
          phaseAxis(75, 8) +
          frameWave(75, 8, 0, teal) +
          t(74, 29, '初始', ink, 14) +
          t(257, 29, 'λ = 8 m', ink, 15) +
          o(x, 75, 5, sun, ink, 1.5) +
          arrow(x, 81, x, 121, brick, 2.8) +
          label(155, 109, '向下', brick, 14) +
          (i
            ? frameWave(75, 8, -0.55, blue, { head: '4 3', w: 2 }) +
              arrow(295, 118, 240, 118, blue, 2.8) +
              label(291, 143, '波向左', blue, 14)
            : '') +
          phaseAxis(177, 8) +
          frameWave(177, 8, 2, blue) +
          t(60, 146, '0.50 s', ink, 14) +
          (i === 2 ? arrow(224.125, 132, 114.25, 132, teal, 2.5) + t(173, 155, '6 m', teal, 14) : '') +
          t(
            180,
            230,
            ['向下表示质点速度，传播方向另判', '向左挪一点，原质点处位移就减小', '允许左移 6 m 或 14 m'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '从局部判波向',
          '初始过零点右边的波形较低。质点下一刻向下，右边较低的部分正在移过来，所以波向左传。',
        ],
        [
          '保留全部解',
          String.raw`最小左移量为 $8-2=6\,\mathrm m$。$v=(6+8n)/0.50<35$，故 $n=0$ 或 $1$，波速为 $12$ 或 $28\,\mathrm{m/s}$。`,
        ],
      ],
      246
    )
    workFigure(
      'P16-2_4',
      '两个水位计相距九米，波周期为零点四秒。甲到峰后零点三秒，乙迎来下一个峰',
      (i) => {
        const X = (x) => 37 + 206 * x
        return (
          horizon(78) +
          water(78, 38) +
          dim(59, 44, 301, 44, ink) +
          label(178, 30, '9 m', ink, 15) +
          transducer(59, 91, '甲', teal) +
          transducer(301, 91, '乙', blue) +
          arrow(143, 72, 212, 72, ink, 2.6) +
          (i ? r(X(0.9), 149, X(9 / 7) - X(0.9), 50, fog) : '') +
          t(180, 140, '从甲到峰时计时 · 乙的峰值时刻 (s)', ink, 14) +
          l(37, 176, 331, 176, edge, 1.6) +
          rep(3, (j) => {
            const t0 = 0.3 + 0.4 * j
            return dot(X(t0), 176, 4.5, i === 2 && j === 2 ? teal : blue) + t(X(t0), 200, fmt(t0), ink, 14)
          }) +
          t(37, 200, '0', ink, 14) +
          (i === 2 ? arrow(37, 160, X(1.1), 160, teal, 2.8) : '') +
          t(
            180,
            232,
            [
              '图中只列前三次峰值 · 周期 0.40 s',
              '同一波峰传播 9 m，用时约 0.90 至 1.29 s',
              '对应第 3 次峰值，传播用时 1.10 s',
            ][i],
            ink,
            14
          )
        )
      },
      [
        [
          '区分记录和传播',
          String.raw`乙最近一次到峰，只给出余下的 $0.30\,\mathrm s$。同一波峰实际用时可为 $0.30+0.40n$ 秒。由 $t=9/v$，用时在 $0.90$ 到约 $1.29\,\mathrm s$ 之间。`,
        ],
        [
          '找出同一个峰',
          String.raw`取 $n=2$ 得传播用时 $1.10\,\mathrm s$。用 $\lambda=vT=(9/1.10)\times0.40\approx3.27\,\mathrm m$。`,
        ],
      ],
      247
    )
  }

  {
    function loudspeaker(x, y) {
      return crisp(
        panel(x - 15, y - 22, 30, 44, 'slate') +
          r(x - 11, y - 17, 22, 34, ink) +
          r(x - 6, y - 14, 12, 4, orange) +
          wheel(x, y + 4, 10, 'azure') +
          r(x + 15, y - 11, 4, 22, edge) +
          r(x + 19, y - 14, 5, 28, ink)
      )
    }
    function intensity(x, y, d, s, L, phase) {
      return (u, v) => {
        const a = Math.hypot(u - x, v - y),
          b = Math.hypot(u - x - d * s, v - y)
        return Math.abs(Math.cos(Math.PI * ((a - b) / (L * s) + phase)))
      }
    }
    fieldFigure(
      'P16-3',
      '沿两振源连线，看路程差如何决定振动强弱',
      String.raw`两源相距 $2.4\,\mathrm m$，同频同相，波长 $0.80\,\mathrm m$，两列波单独引起的振幅均为 $1\,\mathrm{mm}$。图上颜色表示稳定后的合振幅。取理想线性模型，忽略衰减。`,
      (i) => {
        const x = i === 2 ? 198 : 180
        return (
          panel(12, 13, 336, 154, 'slate') +
          intensityMap(20, 21, 80, 34, 4, intensity(72, 89, 2.4, 90, 0.8, i === 3 ? 0.5 : 0)) +
          sourceDisk(72, 89) +
          sourceDisk(288, 89, i === 3 ? peach : sun) +
          label(72, 130, '甲', ink, 14) +
          label(288, 130, '乙', ink, 14) +
          l(80, 89, 280, 89, ink, 1.5) +
          rep(
            2,
            (j) => o(180 + 18 * j, 89, 4.4, ivory, ink, 1.5) + label(172 + 33 * j, 67, j ? 'Q' : 'P', ink, 14)
          ) +
          (i ? o(x, 89, 7.5, 'none', ivory, 2) + o(x, 89, 9.5, 'none', ink, 1.6) : '') +
          gridKey(104, 181, 16) +
          t(75, 192, '0', ink, 14) +
          t(286, 192, '2 mm', ink, 14) +
          t(
            180,
            223,
            [
              '深蓝振幅小，橙黄振幅大',
              'P 在中点，两列波到这里同相',
              'Q 向右偏 0.20 m，路程相差 0.40 m',
              '改为反相振源，P 与 Q 的强弱交换',
            ][i],
            ink,
            14
          )
        )
      },
      [
        ['同相双源'],
        [
          '观察中点 P',
          String.raw`两源到 P 的路程相同，振动节拍相同。合振幅为 $1+1=2\,\mathrm{mm}$。P 每周期仍有两次经过平衡位置。`,
        ],
        [
          '观察 Q',
          String.raw`Q 到两源的距离分别为 $1.4\,\mathrm m$ 和 $1.0\,\mathrm m$。路程差等于半个波长，两个位移反号。由于振幅恰好相同，Q 保持静止。`,
        ],
        [
          '把乙反相',
          '保持间距和波长不变，改成两源反相。此时中点两列波恰好抵消，而相差半波长的 Q 变成加强点。',
        ],
      ],
      238
    )
    workFigure(
      'P16-3_0',
      '固定声源持续发声，静止空气中听者开始迎着声源行走',
      (i) => {
        return (
          coast(131) +
          pier(0, 131, 360, 13) +
          loudspeaker(37, 101) +
          rep(5, (j) => arc(37, 101, 47 + 41 * j, -15, 9, teal, 2.2)) +
          walker(i ? 267 : 304, 131, 1.7, -1) +
          arrow(i ? 260 : 302, 55, i ? 216 : 258, 55, brick, 2.9) +
          label(254, 35, '迎着声源', brick, 15) +
          label(71, 31, '固定声源', ink, 15) +
          (i
            ? dim(84, 62, 125, 62, edge) + label(143, 53, 'λ', edge, 16) + arrow(97, 97, 170, 97, blue, 2.7)
            : '') +
          (i === 2 ? arrow(190, 173, 307, 173, teal, 2.8) + label(109, 177, '相对速率增大', teal, 15) : '') +
          t(
            180,
            210,
            [
              '弧线代表等相位面 · 间距均匀',
              '波源和介质未变，波长和声速不变',
              '每秒遇到的波面数增多，接收频率上升',
            ][i],
            ink,
            14
          )
        )
      },
      [
        ['看空气', '固定声源发射频率不变，空气静止且均匀，声速和波长不因听者运动而改变。'],
        [
          '看听者',
          String.raw`听者迎着波面，以速率 $u$ 向声源接近。若空气中声速为 $v$，接收频率为 $(v+u)/\lambda$，比静止时的 $v/\lambda$ 大。`,
        ],
      ],
      224
    )
    workFigure(
      'P16-3_1',
      '五赫兹水波由深水向浅水传播，速度减半，随后通过零点二五米宽的缝',
      (i) => {
        return (
          r(12, 50, 120, 115, '#b7dce7') +
          r(132, 50, 217, 115, '#cfeae3') +
          l(132, 50, 132, 165, edge, 1.6) +
          rep(3, (j) => l(27 + j * 44, 53, 27 + j * 44, 161, blue, 2.5)) +
          panel(277, 50, 15, 43.75, 'slate') +
          panel(277, 121.25, 15, 43.75, 'slate') +
          dim(309, 93.75, 309, 121.25, edge) +
          label(321, 82, '0.25 m', ink, 14) +
          label(72, 32, '深水 2 m/s', blue, 14) +
          label(202, 32, '浅水 1 m/s', teal, 14) +
          arrow(53, 105, 112, 105, ink, 2.5) +
          (i
            ? label(81, 186, '5 Hz', blue, 15) + label(212, 186, '5 Hz', teal, 15)
            : label(81, 186, '5 Hz', blue, 15)) +
          (i === 2
            ? rep(6, (j) => l(145.5 + j * 22, 53, 145.5 + j * 22, 161, teal, 2.5)) +
              dim(167.5, 94, 189.5, 94, edge) +
              label(209, 126, '0.20 m', teal, 14)
            : '') +
          t(
            180,
            221,
            ['直线表示波峰 · 近似垂直入射示意', '边界固定，波的频率不变', '波速减半，浅水波长也减半'][i],
            ink,
            14
          )
        )
      },
      [
        ['区分两个位置', '先看深浅水交界。频率由波源决定，进入浅水区后还是 5 Hz。后面的缝宽影响衍射程度。'],
        [
          '用当地波速',
          String.raw`浅水区波长为 $\lambda_2=v_2/f=1/5=0.20\,\mathrm m$。不要把水波通过的缝宽当成波长。`,
        ],
      ],
      236
    )
    workFigure(
      'P16-3_2',
      '同频同相两列波到达一点，路程分别为一点三米和一点九米，振幅五毫米和三毫米',
      (i) => {
        const X = (n) => 54 + 132 * n
        if (i === 2)
          return (
            rep(3, (j) => {
              const y = 58 + j * 62,
                c = [teal, brick, blue][j],
                a = [5, -3, 2][j]
              return (
                t(39, y + 5, ['甲', '乙', '合'][j], c, 15) +
                l(76, y, 341, y, edge, 1.3) +
                signalWire(0, 2, 1, (u) => [76 + 131 * u, y - 5 * a * Math.sin(2 * Math.PI * u)], c) +
                label(294, y - 21, Math.abs(a) + ' mm', c, 14)
              )
            }) + t(180, 232, '在该点随时间记录 · 纵向共用同一标尺', ink, 14)
          )
        return (
          t(180, 26, '从两源到同一点的路程', ink, 15) +
          rep(2, (j) => {
            const d = j ? 1.9 : 1.3,
              c = j ? brick : teal,
              y = 84 + j * 57
            return (
              sourceDisk(X(0), y, j ? peach : sun) +
              l(X(0) + 9, y, X(d), y, c, 2.6) +
              dot(X(d), y, 4.5, c) +
              t(X(d), y - 16, fmt(d) + ' m', c, 14) +
              t(127, y - 15, j ? '3 mm' : '5 mm', c, 14)
            )
          }) +
          (i
            ? dash(X(1.3), 85, X(1.3), 176, edge) +
              dim(X(1.3), 174, X(1.9), 174, edge) +
              t(264, 197, '0.60 m', ink, 15) +
              t(112, 193, '相差 1.5 λ', ink, 15)
            : '') +
          t(180, 226, i ? '反相叠加，先比较两个振幅' : '长度按路程作图 · 波长 0.40 m', ink, 14)
        )
      },
      [
        [
          '判断相位',
          String.raw`路程差为 $1.9-1.3=0.6\,\mathrm m$，是波长 $0.4\,\mathrm m$ 的 $1.5$ 倍。同相源传来的两列波在此反相。`,
        ],
        [
          '振幅作差',
          String.raw`一列波在波峰时，另一列到波谷。两者振幅不同，合振幅为 $|5-3|=2\,\mathrm{mm}$，不能完全抵消。`,
        ],
      ],
      248
    )
    workFigure(
      'P16-3_3',
      '同相点波源相距三米，频率二赫兹，波速一点六米每秒，求连线段内加强位置',
      (i) => {
        const X = (x) => 39 + 94 * x
        const spots = [[], [-3, -2, -1, 0, 1, 2, 3], [-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5]][i]
        return (
          panel(7, 13, 346, 128, 'slate') +
          (i
            ? intensityMap(16, 21, 82, 28, 4, intensity(39, 77, 3, 94, 0.8, i === 2 ? 0.5 : 0))
            : r(16, 21, 328, 112, '#c6e5e1')) +
          l(X(0), 77, X(3), 77, ink, 1.8) +
          sourceDisk(X(0), 77) +
          sourceDisk(X(3), 77, i === 2 ? peach : sun) +
          label(44, 52, '甲', ink, 14) +
          label(318, 52, '乙', ink, 14) +
          spots.map((n) => o(X(1.5 + n * 0.4), 77, 4.8, white, ink, 2)).join('') +
          (i
            ? label(180, 119, i === 1 ? '两源同相' : '两源反相', ink, 15)
            : label(180, 119, '2 Hz · 1.6 m/s', ink, 15)) +
          dim(X(0), 159, X(3), 159, edge) +
          t(180, 181, '3.0 m', ink, 14) +
          t(
            180,
            211,
            [
              '只研究两源之间，不含两个端点',
              '圆点为加强点 · 中点和三对对称点',
              '中点改为减弱点 · 其余有四对加强点',
            ][i],
            ink,
            14
          ) +
          (i ? t(180, 232, '颜色示意两列等振幅波的合振幅', edge, 14) : '')
        )
      },
      [
        [
          '先算同相',
          String.raw`波长为 $0.8\,\mathrm m$。从甲量起的位置为 $x$，路程差 $|2x-3|$。同相时加强的路程差为 0、0.8、1.6、2.4 米，中点只算一次，共七个点。`,
        ],
        [
          '交换强弱',
          String.raw`反相时加强的路程差为波长的半整数倍。小于 $3\,\mathrm m$ 的取值为 0.4、1.2、2.0、2.8 米。每个值都对应两点，共八个。`,
        ],
      ],
      247
    )
    workFigure(
      'P16-3_4',
      '同相扬声器到测点路程差零点八五米，声速三百四十米每秒，由一百赫兹起调',
      (i) => {
        const x = (d) => 57 + 149 * d
        return (
          rep(2, (j) => {
            const u = j ? 0.8 + 0.85 : 0.8,
              y = 65 + j * 54
            return (
              loudspeaker(29, y) +
              l(x(0), y, x(u), y, j ? blue : teal, 2.8) +
              dot(x(u), y, 4, j ? blue : teal) +
              r(93, y - 4, 9, 8, '#f5faf7') +
              l(91, y + 5, 97, y - 5, edge, 1.6) +
              l(99, y + 5, 105, y - 5, edge, 1.6)
            )
          }) +
          dim(x(0.8), 35, x(1.65), 35, edge) +
          t(239, 23, '0.85 m', ink, 15) +
          dash(x(0.8), 35, x(0.8), 126, edge) +
          dash(x(1.65), 35, x(1.65), 116, edge) +
          (i
            ? dim(x(0), 159, x(1.7), 159, teal) +
              t(180, 182, i === 1 ? '起点频率时，半波长 1.70 m' : '首次相消时，一个波长 1.70 m', teal, 14)
            : '') +
          (i === 2 ? l(x(0), 159, x(0.85), 159, brick, 3.1) + dot(x(0.85), 159, 3.5, brick) : '') +
          t(
            180,
            213,
            [
              '仅标路程差 · 两段路程均省略相同长度',
              '起始路程差只相当于四分之一波长',
              '升到 200 Hz 时，路程差恰为半个波长',
            ][i],
            ink,
            14
          )
        )
      },
      [
        [
          '先定位起点',
          String.raw`频率为 $100\,\mathrm{Hz}$ 时，$\lambda=340/100=3.40\,\mathrm m$。路程差为四分之一波长。升高频率使波长减小。`,
        ],
        [
          '首次相消',
          String.raw`两源同相、声压振幅相等。随频率升高，首次相消时 $0.85=\lambda/2$，所以 $f=340/1.70=200\,\mathrm{Hz}$。`,
        ],
      ],
      228
    )
  }

  {
    const joined = (x, y, scale = 1) =>
      g(
        x,
        y,
        crate(-18, 0, 36, 29, 'azure') + crate(19, 0, 38, 33, 'ochre') + panel(-5, -17, 10, 13, 'jade'),
        0,
        scale
      )
    const piston = (x, y, k = 9) =>
      panel(332, y - 65, 19, 65, 'slate') +
      panel(x, y - 42, 6, 42, 'slate') +
      spring(x + 6, y - 17, 332, 8, k)
    function energyRows(y, k, rows) {
      return rows
        .map(([name, n, c], j) => {
          const top = y + 26 * j
          return (
            t(87, top + 11, name, ink, 14, 'end') +
            r(100, top, k * n, 12, c) +
            t(109 + k * n, top + 11, fmt(n) + ' J', c, 14, 'start')
          )
        })
        .join('')
    }
    fieldFigure(
      'P31-1',
      '从两块的碰撞到压缩固定弹簧，按时间分段',
      String.raw`光滑水平轨道上，甲块 $1\,\mathrm{kg}$，以 $6\,\mathrm{m/s}$ 向右碰上静止的乙块，乙块质量 $2\,\mathrm{kg}$。短暂碰撞中两块粘住，随后一起压缩右墙上的轻弹簧，$k=75\,\mathrm{N/m}$。`,
      (i) => {
        const top = 103
        const p = i === 2 ? 266 : 216
        return (
          coast(top) +
          rail(0, top, 360, 10) +
          piston(p, top) +
          (i
            ? joined(p - 38, top) +
              (i === 1
                ? arrow(167, 50, 201, 50, blue, 2.9) + label(182, 34, '2 m/s', blue, 15)
                : dash(216, 54, 216, 113, teal) +
                  dim(216, 37, 266, 37, teal) +
                  label(241, 22, '0.4 m', teal, 15))
            : crate(45, top, 36, 29, 'azure', '甲') +
              crate(169, top, 38, 33, 'ochre', '乙') +
              arrow(45, 53, 147, 53, blue, 2.9) +
              label(94, 33, '6 m/s', blue, 15) +
              label(172, 53, '静止', ink, 14)) +
          (i === 1 ? pOutline(131, 58, 83, 55) : '') +
          label(293, 54, '固定端', ink, 14) +
          energyRows(135, 10, [
            [i ? '碰前动能' : '甲动能', 18, teal],
            i === 2 ? ['弹性势能', 6, blue] : [i ? '碰后动能' : '乙动能', i ? 6 : 0, blue],
            ...(i ? [['碰撞损失', 12, brick]] : []),
          ]) +
          t(
            180,
            226,
            [
              '只看碰撞前，记录初动量和初动能',
              '把刚碰后的速度留给下一段',
              '弹簧压缩到极限，动能转为弹性势能',
            ][i],
            ink,
            14
          )
        )
      },
      [
        ['碰前'],
        [
          '刚粘住',
          String.raw`碰撞中水平外力冲量可忽略，$1\times6=(1+2)u$，得 $u=2\,\mathrm{m/s}$。碰后动能为 $6\,\mathrm J$，比碰前少 $12\,\mathrm J$。`,
        ],
        [
          '第一次停下',
          String.raw`压缩中弹簧对两块施加外力。由 $\tfrac12kx^2=6\,\mathrm J$ 得 $x=0.40\,\mathrm m$。已损失在碰撞中的能量无法再存入弹簧。`,
        ],
      ],
      241
    )
    function pOutline(x, y, w, h) {
      return p(`M${x} ${y}h${w}v${h}h-${w}Z`, teal, 1.8, 'none', '5 4')
    }
    workFigure(
      'P31-1_0',
      '小块撞上静止小块，两者粘连后沿光滑曲面上升',
      (i) => {
        const path = (z) => [144 + 183 * z, 157 - 116 * z * z]
        return (
          coast(157) +
          rail(0, 157, 144, 8) +
          curve(path, 0, 1, ink, 6) +
          curve(path, 0, 1, '#76abaa', 2.3) +
          (i
            ? joined(95, 157, 0.86) +
              arrow(75, 99, 145, 99, blue, 2.5) +
              label(109, 82, '共同速度 u', blue, 14)
            : crate(36, 157, 31, 27, 'azure') +
              crate(109, 157, 33, 30, 'ochre') +
              arrow(36, 101, 77, 101, blue, 2.8) +
              label(125, 108, '静止', ink, 14)) +
          (i === 1 ? pOutline(57, 118, 76, 46) : '') +
          (i === 2
            ? tint(0.88, g(286.74, 86.43, joined(0, -3, 0.54), -44.7)) +
              dim(306, 86.43, 306, 157, teal) +
              label(326, 123, 'h', teal, 16) +
              label(238, 42, '速度为零', ink, 14)
            : label(258, 65, '光滑曲面', ink, 14)) +
          t(
            180,
            199,
            ['接触很短，粘住后再上升', '碰撞阶段，水平外力冲量可忽略', '上升阶段，动能全部转成重力势能'][i],
            ink,
            14
          )
        )
      },
      [
        ['分出碰撞', '水平方向总动量守恒。粘住意味着机械能有损失，应先由水平动量求共同速度 $u$。'],
        [
          '再看上升',
          String.raw`固定光滑曲面上的支持力不做功。两块一起上升，由 $\tfrac12Mu^2=Mgh$ 得 $h=u^2/(2g)$。这里 $M$ 为总质量。`,
        ],
      ],
      215
    )
    workFigure(
      'P31-1_1',
      '光滑水平面上质量一千克的物块以每秒八米撞上静止的三千克物块，两者粘住',
      (i) => {
        return (
          coast(80) +
          rail(0, 80, 360, 8) +
          crate(49, 80, 36, 29, 'azure') +
          crate(258, 80, 57, 38, 'ochre') +
          arrow(65, 35, 209, 35, blue, 2.9) +
          label(135, 23, '8 m/s', blue, 15) +
          label(284, 30, '静止', ink, 14) +
          label(47, 113, '1 kg', blue, 14) +
          label(258, 113, '3 kg', rust, 14) +
          (i === 2
            ? energyRows(130, 6, [
                ['碰前动能', 32, teal],
                ['碰后动能', 8, blue],
                ['损失', 24, brick],
              ])
            : rail(0, 183, 360, 9) +
              joined(158, 183) +
              (i
                ? arrow(168, 134, 204, 134, blue, 2.9) + label(241, 136, '2 m/s', blue, 15)
                : label(259, 156, '共速 ?', ink, 15))) +
          t(
            180,
            225,
            ['短暂碰撞，忽略水平外力冲量', '动量不变，共同速度比初速小', '动量相等，动能仍能减少'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '接在一起',
          String.raw`总质量变成 $4\,\mathrm{kg}$，总动量仍为 $8\,\mathrm{kg\cdot m/s}$，共同速度为 $2\,\mathrm{m/s}$。`,
        ],
        [
          '动能作差',
          String.raw`$E_\text{损}=\tfrac12\times1\times8^2-\tfrac12\times4\times2^2=24\,\mathrm J$。`,
        ],
      ],
      239
    )
    workFigure(
      'P31-1_2',
      '小球水平射入静止沙盒，两根等长轻绳平行悬挂，沙盒上摆时保持水平',
      (i) => {
        const box = (x, y, inside) =>
          l(115, 28, x - 25, y - 33, edge, 2) +
          l(165, 28, x + 25, y - 33, edge, 2) +
          panel(x - 32, y - 33, 64, 33, 'sand') +
          r(x - 26, y - 30, 52, 15, '#ffda89') +
          rep(9, (j) => r(x - 24 + j * 5, y - 28 + (j % 5) * 2, 4, 3, j % 2 ? '#da9c49' : '#eab862')) +
          (inside ? ball(x - 11, y - 17, 6, 'clay') : '')
        const y = 187,
          h = 34,
          u = 140 + Math.sqrt(126 ** 2 - (126 - h) ** 2)
        return (
          coast(186) +
          rail(76, 18, 131 + 78, 11) +
          (i === 2
            ? tint(0.35, box(140, y, true)) +
              box(u, y - h, true) +
              arc(140, 61, 126, 90 - (Math.acos((126 - h) / 126) * 180) / Math.PI, 90, edge, 1.8, '4 4') +
              dim(299, y - h, 299, y, teal) +
              label(300, 137, '20 cm', teal, 15) +
              dash(173, y, 305, y, edge) +
              dash(u + 33, y - h, 307, y - h, edge) +
              label(u, 101, '速度为零', ink, 14)
            : box(140, y, !!i) +
              label(246, 171, '0.90 kg', ink, 14) +
              (i
                ? arrow(156, 131, 195, 131, blue, 2.8) + label(243, 136, '2 m/s', blue, 15)
                : ball(34, 170, 7, 'clay') +
                  arrow(45, 170, 94, 170, blue, 2.7) +
                  label(57, 146, '20 m/s', blue, 15) +
                  label(54, 112, '0.10 kg', ink, 14))) +
          t(
            180,
            222,
            ['小球留在沙盒中', '最低点绳竖直，碰撞极短', '盒底升高量也是盒内小球的升高量'][i],
            ink,
            14
          )
        )
      },
      [
        ['先求共速', String.raw`碰撞时水平动量守恒，$0.10\times20=(0.10+0.90)u$，得 $u=2\,\mathrm{m/s}$。`],
        ['再算高度', String.raw`摆动时两绳拉力均与速度垂直。$h=u^2/(2g)=0.20\,\mathrm m=20\,\mathrm{cm}$。`],
      ],
      237
    )
    workFigure(
      'P31-1_3',
      '两块在粗糙段起点碰撞并粘住，经过粗糙段后压缩固定在墙上的轻弹簧',
      (i) => {
        const wall = i === 2 ? 273 : 249
        return (
          coast(125) +
          rail(0, 125, 360, 11) +
          panel(95, 125, 120, 11, 'sand') +
          rep(12, (j) => r(98 + j * 10, 125, 4, 4, brick)) +
          piston(wall, 125, 6) +
          (i === 2
            ? joined(wall - 19, 125, 0.5) +
              tint(0.7, joined(95 - 19, 125, 0.5)) +
              dash(249, 50, 249, 124, edge) +
              dim(249, 53, 273, 53, teal) +
              label(263, 36, '0.20 m', teal, 15) +
              arrow(221, 78, 64, 78, brick, 2.9) +
              label(127, 61, '返回再耗 1.2 J', brick, 14) +
              label(51, 106, '1 m/s', brick, 14)
            : i
              ? joined(76, 125, 0.5) +
                arrow(95, 83, 171, 83, blue, 2.7) +
                label(128, 66, '3 m/s', blue, 15) +
                label(278, 60, '余 1.5 J', teal, 14)
              : crate(27, 125, 21, 18, 'azure') +
                crate(82, 125, 26, 21, 'ochre') +
                arrow(28, 86, 68, 86, blue, 2.7) +
                label(50, 70, '9 m/s', blue, 15) +
                label(60, 33, '甲 0.20 kg', ink, 14) +
                label(173, 33, '乙 0.40 kg', ink, 14) +
                label(286, 70, '75 N/m', ink, 14)) +
          dim(95, 155, 215, 155, edge) +
          label(155, 160, '1.0 m', edge, 14) +
          t(155, 189, 'μ = 0.20', brick, 14) +
          t(
            180,
            224,
            ['碰后立即进入粗糙段', '粘住后剩 2.7 J，去程摩擦耗能 1.2 J', '穿出后还剩 0.30 J 动能'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '去程',
          String.raw`水平动量守恒得 $u=3\,\mathrm{m/s}$，动能由 $8.1$ 降为 $2.7\,\mathrm J$，损失 $5.4\,\mathrm J$。过粗糙段消耗 $\mu MgL=1.2\,\mathrm J$，还剩 $1.5\,\mathrm J$。`,
        ],
        [
          '压缩与返程',
          String.raw`由 $\tfrac12kx^2=1.5\,\mathrm J$ 得 $x=0.20\,\mathrm m$。原路返回再耗 $1.2\,\mathrm J$，仍能穿出。余下 $0.30\,\mathrm J$ 对应速率 $1\,\mathrm{m/s}$。`,
        ],
      ],
      240
    )
    workFigure(
      'P31-1_4',
      '弹丸水平穿过木块后继续向前，木块随后压缩墙上固定的弹簧',
      (i) => {
        return (
          coast(85) +
          rail(0, 85, 360, 9) +
          crate(152, 85, 39, 34, 'sand') +
          ball(212, 69, 6, 'clay') +
          arrow(221, 69, 266, 69, blue, 2.7) +
          label(296, 51, '3 m/s', blue, 15) +
          label(140, 30, '0.90 kg', ink, 14) +
          tint(0.64, ball(28, 69, 6, 'clay')) +
          dash(40, 69, 133, 69, brick) +
          label(52, 47, '0.10 kg', ink, 14) +
          (i === 2 ? label(76, 85, '21 m/s', brick, 15) : '') +
          rail(0, 188, 360, 8) +
          piston(239, 188) +
          crate(219.5, 188, 39, 34, 'sand') +
          dash(201, 118, 201, 188, edge) +
          dim(201, 120, 239, 120, edge) +
          label(220, 111, '0.20 m', ink, 14) +
          (i
            ? tint(0.65, crate(72, 188, 39, 34, 'sand')) +
              arrow(94, 170, 124, 170, blue, 2.7) +
              label(99, 142, '2 m/s', blue, 14) +
              label(285, 141, '1.8 J', teal, 14)
            : label(75, 154, '木块单独压缩', ink, 14) + label(279, 141, '90 N/m', teal, 14)) +
          t(
            180,
            228,
            ['穿出和压缩是两个阶段', '最大压缩量只对应木块的动能', '动量式中还要加上弹丸的末动量'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '由压缩量倒推',
          String.raw`弹簧储能 $\tfrac12kx^2=1.8\,\mathrm J$，等于木块刚被穿出时的动能，故木块速度为 $2.0\,\mathrm{m/s}$。`,
        ],
        [
          '回到穿透阶段',
          String.raw`取向前为正，$0.10v=0.10\times3+0.90\times2$，得入射速率 $21\,\mathrm{m/s}$。损失 $22.05-0.45-1.8=19.8\,\mathrm J$。`,
        ],
      ],
      244
    )
  }

  {
    function board(x, y, L) {
      return crisp(
        panel(x, y, L, 20, 'sand') +
          r(x + 3, y + 3, L - 6, 4, '#efc588') +
          r(x + 3, y + 13, L - 6, 2, '#946345') +
          rep(
            Math.floor((L - 10) / 23),
            (j) =>
              r(x + 8 + j * 23, y + 5 + (j % 4), 17, 1, '#c6915b') +
              r(x + 10 + j * 23, y + 11 + (j % 3), 10, 1, '#f7d699')
          ) +
          rep(
            2,
            (j) => r(x + 3 + j * (L - 9), y + 3, 3, 14, edge) + r(x + 4 + j * (L - 9), y + 6, 1, 3, white)
          )
      )
    }
    function block(x, y) {
      return (
        panel(x - 15, y - 26, 30, 26, 'azure') +
        panel(x - 10, y - 22, 20, 12, 'slate') +
        r(x - 6, y - 18, 12, 4, sun) +
        f(`M${x - 5} ${y - 6}h10l-5 6Z`, white)
      )
    }
    function boardShot(X, y, L, a, b, u, v, scale = 12) {
      return (
        board(X(b), y, X(L) - X(0)) +
        block(X(a), y) +
        (u
          ? arrow(X(a), y - 39, X(a) + u * scale, y - 39, teal, 2.6, Math.min(8, (Math.abs(u) * scale) / 2))
          : '') +
        (v
          ? arrow(
              X(b) + 38,
              y + 10,
              X(b) + 38 + v * scale,
              y + 10,
              blue,
              2.6,
              Math.min(8, (Math.abs(v) * scale) / 2)
            )
          : '')
      )
    }
    fieldFigure(
      'P31-2',
      '以地面为参考，分开追踪小块和木板左端的位置',
      String.raw`光滑地面上，$1\,\mathrm{kg}$ 块以 $+7\,\mathrm{m/s}$ 滑上 $2\,\mathrm{kg}$、长 $10\,\mathrm m$ 板的左端，板速度 $-2\,\mathrm{m/s}$。滑动摩擦力大小 $3\,\mathrm N$。白尖标记小块位置，红色表示在板上滑过的部分。`,
      (i) => {
        const X = (x) => 72 + 20.5 * x,
          time = Math.min(i, 2)
        const u = 7 - 3 * time,
          v = -2 + 1.5 * time
        const a = 7 * time - 1.5 * time ** 2,
          b = -2 * time + 0.75 * time ** 2
        const q = graph({
          x1: 2,
          y1: 7,
          y0: -2,
          xt: [0, 1, 2],
          yt: [-2, 1, 4, 7],
          left: 51,
          right: 292,
          top: 155,
          bottom: 216,
          header: 135,
        })
        return (
          coast(82) +
          boardShot(X, 61, 10, a, b, u, v, 11) +
          r(X(b), 61, X(a) - X(b), 4, brick) +
          label(48, 26, time + ' s', ink, 14) +
          dash(X(0), 49, X(0), 89, ink) +
          rule(X, 88, -2, 12, 1, [-2, 0, 2, 4, 6, 8, 10, 12]) +
          t(349, 111, 'm', ink, 14) +
          (i === 3
            ? q.fill(
                [
                  [0, 7],
                  [2, 1],
                  [0, -2],
                ],
                warm
              ) +
              q.axes +
              q.trace(
                [
                  [0, 7],
                  [2, 1],
                ],
                teal
              ) +
              q.trace(
                [
                  [0, -2],
                  [2, 1],
                ],
                blue
              ) +
              q.point(2, 1) +
              label(120, 185, '9 m', brick, 14) +
              t(164, 135, '块对地', teal, 14) +
              t(236, 135, '板对地', blue, 14)
            : t(66, 148, '对地记录', ink, 14) +
              t(173, 148, '位置 / m', ink, 14) +
              t(285, 148, '速度 / (m/s)', ink, 14) +
              rep(2, (j) => {
                const c = j ? blue : teal,
                  y = 176 + j * 34
                return (
                  t(66, y, j ? '板左端' : '小块', c, 15) +
                  t(173, y, sign(j ? b : a), c, 15) +
                  t(285, y, sign(j ? v : u), c, 15)
                )
              })) +
          t(
            180,
            259,
            [
              '从左端开始，初始相对速度 9 m/s',
              '板还在向左，块相对板滑过 6.75 m',
              '板已向右，共速时小块距右端 1 m',
              '两条速度线之间的面积给出相对位移',
            ][i],
            ink,
            14
          )
        )
      },
      [
        ['刚滑上'],
        [
          '第 1 秒末',
          String.raw`小块受力向左，$a_1=-3\,\mathrm{m/s^2}$。板受力向右，$a_2=1.5\,\mathrm{m/s^2}$。此时小块位置 $5.5\,\mathrm m$，板左端位置 $-1.25\,\mathrm m$。`,
        ],
        [
          '第 2 秒末',
          String.raw`共速时都向右运动，速度为 $1\,\mathrm{m/s}$。板左端虽已折返，仍在原点左侧 $1\,\mathrm m$。相对位移为 $8-(-1)=9\,\mathrm m$。`,
        ],
        [
          '换到速度图',
          String.raw`两条速度线相交前，小块始终相对板向右。相对路程等于三角形面积 $\tfrac12\times9\times2=9\,\mathrm m$。于是发热 $3\times9=27\,\mathrm J$。`,
        ],
      ],
      274
    )
    workFigure(
      'P31-2_0',
      '光滑地面上块和板都向右滑动，小块的速度更大',
      (i) => {
        return (
          coast(144) +
          rail(0, 144, 360, 10) +
          board(41, 124, 264) +
          block(153, 124) +
          arrow(159, 40, 265, 40, teal, 2.8) +
          label(209, 26, '块速度', teal, 14) +
          arrow(212, 135, 264, 135, blue, 2.8) +
          label(265, 119, '板速度', blue, 14) +
          (i
            ? arrow(144, 117, 89, 117, brick, 2.8) +
              label(82, 96, '块受力', brick, 14) +
              arrow(154, 128, 209, 128, brick, 2.8) +
              label(182, 173, '板受力', brick, 14)
            : '') +
          (i === 2
            ? p('M27 53H322V146H27Z', teal, 1.8, 'none', '5 4') + label(207, 79, '系统边界', teal, 14)
            : '') +
          t(
            180,
            209,
            ['小块相对木板有滑动', '一对滑动摩擦力，方向相反', '两者间摩擦力都在虚线框内'][i],
            ink,
            14
          )
        )
      },
      [
        ['对谁受力', '小块相对板向右滑，小块所受的摩擦力向左，板受摩擦力向右，因此小块减速，板加速。'],
        [
          '圈住整体',
          '地面光滑，系统水平合外力为零，水平总动量不变。摩擦力的作用点位移不同，两个功之和为负，有热量产生。',
        ],
      ],
      224
    )
    workFigure(
      'P31-2_1',
      '二千克小块以每秒六米滑上静止的四千克长板，地面光滑',
      (i) => {
        return (
          coast(97) +
          boardShot((v) => 50 + 23 * v, 64, 11, 0, 0, 6, 0) +
          label(171, 30, '6 m/s', teal, 15) +
          label(48, 111, '2 kg', teal, 14) +
          label(239, 105, '板 4 kg，静止', ink, 14) +
          (i === 2
            ? r(36, 138, 36 * 8, 14, brick) +
              r(36, 138, 12 * 8, 14, teal) +
              t(79, 179, '余 12 J', teal, 15) +
              t(232, 179, '生热 24 J', brick, 15)
            : boardShot((v) => 96 + 23 * v, 181, 11, 6, 0, i ? 2 : 0, i ? 2 : 0) +
              label(156, 145, i ? '2 m/s' : '共速 ?', blue, 15)) +
          t(
            180,
            226,
            ['光滑地面，板足够长', '共速时系统动量为 12 kg·m/s', '只在块板接触面发热，初动能 36 J'][i],
            ink,
            14
          )
        )
      },
      [
        ['找共同速度', String.raw`水平动量守恒，$2\times6=(2+4)u$，得 $u=2\,\mathrm{m/s}$。`],
        [
          '检查能量',
          String.raw`初动能为 $\tfrac12\times2\times6^2=36\,\mathrm J$。共速后两者动能之和为 $\tfrac12\times6\times2^2=12\,\mathrm J$，其差 $24\,\mathrm J$ 为热量。`,
        ],
      ],
      240
    )
    workFigure(
      'P31-2_2',
      '三千克木板向右每秒二米，一千克小块从左端以每秒六米向右滑上',
      (i) => {
        const q = graph({
          x1: 1,
          y1: 6,
          xt: [0, 1],
          yt: [2, 4, 6],
          left: 42,
          right: 286,
          top: 120,
          bottom: 211,
          header: 99,
        })
        return (
          coast(74) +
          boardShot((v) => 61 + 46 * v, 51, 5.5, 0, 0, 6, 2, 16) +
          label(214, 23, '6 m/s', teal, 14) +
          label(196, 66, '2 m/s', blue, 14) +
          (i
            ? (i === 2
                ? q.fill(
                    [
                      [0, 2],
                      [0, 6],
                      [1, 3],
                    ],
                    warm
                  )
                : '') +
              q.axes +
              q.trace(
                [
                  [0, 6],
                  [1, 3],
                ],
                teal
              ) +
              q.trace(
                [
                  [0, 2],
                  [1, 3],
                ],
                blue
              ) +
              q.point(1, 3) +
              t(304, q.Y(3) + 5, '3', brick, 14) +
              t(141, 99, '小块', teal, 14) +
              t(225, 99, '木板', blue, 14) +
              (i === 2 ? label(122, 166, '2 m', brick, 15) : '')
            : t(173, 127, '小块 1 kg，长板 3 kg', ink, 15) + t(172, 165, 'μ = 0.30', ink, 15)) +
          t(
            180,
            254,
            ['最短板长由相对滑动距离决定', '共速时，两者的速度都为 3 m/s', '两条速度线之间的面积是 2 m'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '相对减速',
          String.raw`块、板分别有加速度 $-3$、$+1\,\mathrm{m/s^2}$，初始速度差为 $4\,\mathrm{m/s}$，$1\,\mathrm s$ 后共速。`,
        ],
        [
          '找临界板长',
          String.raw`共速前块始终比板快，最多相对滑过 $\tfrac12\times4\times1=2\,\mathrm m$。恰在右端共速，所以最短板长为 $2\,\mathrm m$。`,
        ],
      ],
      268
    )
    workFigure(
      'P31-2_3',
      '三千克木板长六米，一千克小块以每秒八米滑上静止木板',
      (i) => {
        const q = graph({
          x1: 2,
          y1: 8,
          xt: [0, 1, 2],
          yt: [2, 4, 6, 8],
          left: 47,
          right: 291,
          top: 123,
          bottom: 208,
          header: 105,
          yname: '相对位移 (m)',
        })
        const X = (n) => 53 + 37 * n
        return (
          coast(86) +
          boardShot(X, 63, 6, 0, 0, 8, 0, 18) +
          label(119, 46, '8 m/s', teal, 14) +
          label(264, 36, '板静止', blue, 14) +
          (i
            ? q.axes +
              q.trace(
                [
                  [0, 6],
                  [2, 6],
                ],
                brick
              ) +
              curve(
                (s) => [q.X(s), q.Y(8 * s - 2 * s * s)],
                0,
                i === 2 ? 1 : 2,
                teal,
                2.7,
                44,
                i === 1 ? '5 3' : 'none'
              ) +
              (i === 1
                ? label(217, 184, '若板足够长', ink, 14) + q.point(2, 8, teal)
                : dash(q.X(1), q.Y(6), q.X(1), q.Y(0), edge) +
                  q.point(1, 6, teal) +
                  label(234, 191, '滑出', teal, 15))
            : dim(X(0), 111, X(6), 111, edge) +
              label((X(0) + X(6)) / 2, 116, '6 m', edge, 14) +
              t(180, 164, '小块 1 kg，板 3 kg', ink, 15) +
              t(180, 196, 'μ = 0.30', ink, 15)) +
          t(
            180,
            255,
            ['先比较板长和同速所需的距离', '水平红线为右端，虚线为长板预测', '在首次到达右端处截断曲线'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '比较临界距离',
          String.raw`滑动时块、板加速度为 $-3$ 与 $+1\,\mathrm{m/s^2}$。若板足够长，$2\,\mathrm s$ 才共速，需相对滑过 $8\,\mathrm m$。实际板短，小块会滑出。`,
        ],
        [
          '取第一次到达',
          String.raw`$8t-2t^2=6$，取较小根 $1\,\mathrm s$。此时块速 $5\,\mathrm{m/s}$、板速 $1\,\mathrm{m/s}$，都向右。相对滑行 $6\,\mathrm m$，故 $Q=3\times6=18\,\mathrm J$。`,
        ],
      ],
      270
    )
    workFigure(
      'P31-2_4',
      '两千克的块从左端向右滑上向左运动的两千克木板，板长四米',
      (i) => {
        const X = (n) => 104 + n * 53
        return (
          coast(78) +
          boardShot(X, 56, 4, 0, 0, 4, -2, 19) +
          label(226, 22, '块 +4 m/s', teal, 14) +
          label(55, 65, '板 −2 m/s', blue, 14) +
          (i === 2
            ? boardShot(X, 162, 4, 3, -0.6, 1, 1, 19) +
              dash(X(0), 77, X(0), 202, ink) +
              r(X(-0.6), 162, 3.6 * 53, 4, brick) +
              dim(X(3), 114, X(3.4), 114, teal) +
              label(X(3.2), 98, '0.40 m', teal, 14) +
              label(175, 144, '共速 +1 m/s', blue, 14) +
              dim(X(-0.6), 198, X(3), 198, brick) +
              label((X(-0.6) + X(3)) / 2, 203, '3.6 m', brick, 14)
            : dim(X(0), 101, X(4), 101, edge) +
              label(X(2), 106, '4 m', ink, 14) +
              (i
                ? arrow(142, 136, 214, 136, teal, 2.6) +
                  arrow(142, 179, 106, 179, blue, 2.6) +
                  label(261, 142, '块 +4', teal, 14) +
                  label(209, 183, '板 −2', blue, 14) +
                  dim(106, 205, 214, 205, brick) +
                  label(160, 210, '相差 6 m/s', brick, 14)
                : t(180, 161, '两者质量均为 2 kg', ink, 15) + t(180, 196, 'μ = 0.25', ink, 14))) +
          t(180, 239, ['取向右为正，板初速为负', '相对速度每秒减小 5 m/s', '小块共速时仍在板上'][i], ink, 14)
        )
      },
      [
        [
          '先看相对滑动',
          String.raw`初始相对速度为 $4-(-2)=6\,\mathrm{m/s}$，相对加速度为 $-5\,\mathrm{m/s^2}$。共速需 $1.2\,\mathrm s$，滑过 $3.6\,\mathrm m$，小于板长。`,
        ],
        [
          '再定位',
          String.raw`共速为 $(4-2)/2=1\,\mathrm{m/s}$，方向向右。小块距右端 $4-3.6=0.40\,\mathrm m$。板中途改变对地运动方向，相对速度却始终没反向。`,
        ],
      ],
      254
    )
  }

  {
    function receive(x, y, n, open = false) {
      return (
        panel(x, y, n, 15, open ? 'jade' : 'ochre') +
        rep(Math.floor((n - 2) / 9), (j) => r(x + 4 + 9 * j, y + 4, 5, 7, open ? mint : '#723b20'))
      )
    }
    function centre(x, b, d) {
      return sling(x, b, d) + label(x + 10, b - d + 5, 'O', ink, 14)
    }
    fieldFigure(
      'P31-3',
      '从底端进轨，到最高点结束约束，再水平飞出',
      String.raw`半径 $0.625\,\mathrm m$ 的光滑半圆轨道在最高点结束。$0.50\,\mathrm{kg}$ 小球从底端以 $5\sqrt2\,\mathrm{m/s}$ 沿内侧向左入轨。球视为质点，忽略空气阻力，$g=10\,\mathrm{m/s^2}$。`,
      (i) => {
        const x = 116,
          b = 153,
          y = 53,
          v = 5,
          T = 0.5
        return (
          coast(b) +
          pier(0, b + 7, 360, 12) +
          centre(x, b, 50) +
          (i === 0
            ? ball(x, b, 7, 'ochre') +
              arrow(x, b, x - 69, b, blue, 2.8) +
              label(44, 134, 'u', blue, 16) +
              arrow(x - 7, b - 6, x - 7, b - 96, teal, 3) +
              label(145, 82, '45 N', teal, 15) +
              arrow(x + 7, b, x + 7, b + 10, brick, 2.6, 6) +
              label(158, 162, '5 N', brick, 14)
            : i === 1
              ? ball(x, y, 6, 'ochre') +
                dim(33, y, 33, b, edge) +
                label(31, 102, '1.25 m', edge, 14) +
                arrow(x, y, x + 49, y, blue, 2.8) +
                label(154, 35, '5 m/s', blue, 14)
              : i === 2
                ? ball(x, y, 6, 'ochre') +
                  arrow(x - 7, y + 7, x - 7, y + 31, brick, 2.8) +
                  label(86, 86, '5 N', brick, 14) +
                  arrow(x + 7, y + 7, x + 7, y + 79, teal, 2.8) +
                  label(154, 106, '15 N', teal, 14)
                : airArc(x, y, 80, v, T) +
                  ball(x, y, 6, 'ochre') +
                  ball(x + 200, b, 6, 'clay') +
                  rep(4, (j) => dot(x + 40 * (j + 1), y + 4 * (j + 1) ** 2, 3, brick, ivory, 1)) +
                  arrow(x, y, x + 49, y, blue, 2.8) +
                  label(155, 33, '5 m/s', blue, 14) +
                  dim(x, 195, x + 200, 195, teal) +
                  label(216, 200, '2.50 m', teal, 15)) +
          (i < 3
            ? label(257, 72, ['底部向心力', '重力做负功', '顶部向心力'][i], ink, 15) +
              label(257, 109, ['向上 40 N', '动能减 6.25 J', '向下 20 N'][i], ink, 15)
            : '') +
          t(
            180,
            236,
            [
              '支持力扣除重力后，提供向心力',
              '按高度差先估算顶速',
              '重力和支持力合在一起指向圆心',
              '离轨后只受重力，红点相隔 0.10 s',
            ][i],
            ink,
            14
          )
        )
      },
      [
        ['底端'],
        [
          '上滑',
          String.raw`上滑克服重力做功 $mg\cdot2R=6.25\,\mathrm J$。若能到达顶部，剩余动能为 $6.25\,\mathrm J$，顶速为 $5\,\mathrm{m/s}$。`,
        ],
        [
          '查接触',
          String.raw`顶端 $mg+N=mv^2/R=20\,\mathrm N$，故 $N=15\,\mathrm N>0$。上升时所需支持力逐渐减小，最高点还能接触，前面也能贴轨。`,
        ],
        [
          '离轨后',
          String.raw`平抛高度为 $2R$，下落时间 $\sqrt{4R/g}=0.50\,\mathrm s$，水平射程为 $5\times0.50=2.50\,\mathrm m$。`,
        ],
      ],
      251
    )
    workFigure(
      'P31-3_0',
      '竖直光滑半圆轨道内侧仅有单面支持，小球向上运动至最高点',
      (i) => {
        return (
          coast(166) +
          centre(120, 166, 62) +
          (i
            ? ball(120, 42, 7, 'ochre') +
              arrow(120, 42, 183, 42, blue, 2.8) +
              label(154, 26, 'v', blue, 15) +
              arrow(115, 49, 115, 102, brick, 2.8) +
              label(95, 81, 'mg', brick, 14) +
              (i === 1 ? dash(128, 49, 128, 101, teal, 2.8) + label(154, 82, 'N ?', teal, 15) : '') +
              label(253, 81, i === 1 ? '向心力向下' : '临界接触', ink, 15) +
              label(254, 119, i === 1 ? 'N 只能向下' : 'N = 0', teal, 16)
            : ball(120, 166, 7, 'ochre') +
              arrow(206, 166, 129, 166, blue, 2.8) +
              arcArrow(120, 104, 45, 123, 215, teal, 2.4) +
              label(244, 71, '轨道内侧', ink, 15) +
              label(244, 108, '单面支持', ink, 15)) +
          t(
            180,
            207,
            ['要求全程贴着轨道运动', '重力与可能的支持力都指向圆心', '仍要靠水平速度维持向心加速度'][i],
            ink,
            14
          )
        )
      },
      [
        ['画径向力', String.raw`在最高点圆心向下，$mg+N=mv^2/R$。单面轨道只能推球，故 $N\ge0$。`],
        [
          '找临界',
          String.raw`恰能保持接触时 $N=0$，重力独自提供向心力，$v=\sqrt{gR}$。若顶速再小，球会提前离轨。`,
        ],
      ],
      222
    )
    workFigure(
      'P31-3_1',
      '竖直单面光滑半圆轨道半径零点八米，求底端入轨的最低速率',
      (i) => {
        return (
          coast(173) +
          centre(129, 173, 66) +
          ball(129, 173, 6, 'ochre') +
          arrow(222, 173, 137, 173, blue, 2.6) +
          label(190, 155, 'u', blue, 15) +
          (i
            ? ball(129, 41, 6, 'ochre') +
              arrow(129, 41, 167, 41, blue, 2.6) +
              arrow(129, 48, 129, 98, brick, 2.7) +
              label(106, 77, 'mg', brick, 14) +
              label(218, 49, 'v² = 8 m²/s²', blue, 14)
            : label(223, 48, '恰到最高点', ink, 15)) +
          (i === 2
            ? dim(308, 41, 308, 173, teal) + label(300, 107, '1.60 m', teal, 14)
            : dim(280, 107, 280, 173, edge) + label(262, 97, 'R = 0.80 m', edge, 14)) +
          t(
            180,
            214,
            ['能量条件和贴轨条件都要满足', '顶端临界时，支持力刚好为零', '底端速率平方至少为 40 m²/s²'][i],
            ink,
            14
          )
        )
      },
      [
        ['从顶端开始', String.raw`临界时 $mg=mv^2/R$，所以 $v^2=gR=8\,\mathrm{m^2/s^2}$。`],
        [
          '退回底端',
          String.raw`升高 $2R$，由机械能守恒得 $u^2=v^2+4gR=40\,\mathrm{m^2/s^2}$，故初速至少为 $6.32\,\mathrm{m/s}$，已按题意保留两位小数。`,
        ],
      ],
      229
    )
    workFigure(
      'P31-3_2',
      '底速每秒六米，半径零点五米，离轨后落回与最低点等高处',
      (i) => {
        const x = 108,
          b = 148,
          y = 42,
          k = 106,
          T = Math.sqrt(0.2)
        return (
          coast(b) +
          pier(0, b + 7, 360, 13) +
          centre(x, b, k / 2) +
          ball(x, b, 6, 'ochre') +
          arrow(x + 72, b, x + 7, b, blue, 2.8) +
          label(x + 50, b - 17, '6 m/s', blue, 14) +
          (i
            ? arrow(x, y, x + 43, y, blue, 2.7) +
              label(x + 39, y - 17, '4 m/s', blue, 15) +
              ball(x, y, 6, 'ochre')
            : '') +
          (i === 2
            ? airArc(x, y, k, 4, T) +
              ball(x + k * 4 * T, b, 6, 'clay') +
              dim(x, 194, x + k * 4 * T, 194, teal) +
              label(x + 2 * k * T, 199, '1.79 m', teal, 15)
            : i === 1
              ? label(252, 74, 'v² > gR', teal, 16) + label(253, 108, '保持接触', teal, 15)
              : label(210, 88, 'R = 0.50 m', ink, 14)) +
          dim(322, y, 322, b, edge) +
          label(318, 90, i ? '1.0 m' : '2R', edge, 14) +
          t(180, 228, ['轨道在最高点结束', '用能量得顶速，再检查接触', '射程取顶速乘下落时间'][i], ink, 14)
        )
      },
      [
        [
          '能否到顶',
          String.raw`$v^2=6^2-4gR=16\,\mathrm{m^2/s^2}$，超过 $gR=5\,\mathrm{m^2/s^2}$，球能贴轨到顶。`,
        ],
        [
          '算射程',
          String.raw`顶速 $4\,\mathrm{m/s}$，下落高度为 $1\,\mathrm m$。$x=4\sqrt{2/10}\,\mathrm m\approx1.79\,\mathrm m$。`,
        ],
      ],
      241
    )
    workFigure(
      'P31-3_3',
      '半径零点九米，接收区比顶端低一点八米，水平范围一点二至二点四米',
      (i) => {
        const x = 116,
          b = 167,
          y = 41,
          k = 70,
          X = (z) => x + k * z
        return (
          coast(b) +
          pier(0, b + 8, 360, 11) +
          centre(x, b, 0.9 * k) +
          (i
            ? ball(x, y, 6, 'ochre') +
              airArc(x, y, k, 4, 0.6, teal) +
              (i === 1
                ? airArc(x, y, k, 2, 0.6, brick, '5 4') + label(249, 26, '射程对应 2 至 4 m/s', ink, 14)
                : airArc(x, y, k, 3, 0.6, teal) + label(245, 26, '可取 3 至 4 m/s', teal, 14))
            : ball(x, b, 6, 'ochre') +
              label(207, 49, '质量 0.20 kg', ink, 14) +
              label(208, 80, 'R = 0.90 m', ink, 14)) +
          receive(X(1.2), b, X(2.4) - X(1.2)) +
          (i === 2
            ? receive(X(1.8), b, X(2.4) - X(1.8), true) +
              ball(X(1.8), b, 5, 'jade') +
              ball(X(2.4), b, 5, 'jade')
            : '') +
          t(x, 207, '0', ink, 14) +
          t(X(1.2), 207, '1.2', ink, 14) +
          t(X(2.4), 207, '2.4', ink, 14) +
          t(333, 207, 'm', ink, 14) +
          dim(332, y, 332, b, edge) +
          label(330, 100, '1.8 m', edge, 14) +
          t(
            180,
            238,
            ['接收区两端都可以落入', '虚线只按落点倒推，还未检查贴轨', '绿色部分才是实际能接到球的区域'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '由接收区倒推',
          String.raw`下落时间为 $0.60\,\mathrm s$，按射程得顶速应在 $2$ 至 $4\,\mathrm{m/s}$。单面轨道同时要求 $v\ge\sqrt{gR}=3\,\mathrm{m/s}$。`,
        ],
        [
          '取交集再换算',
          String.raw`实际顶速为 $3$ 至 $4\,\mathrm{m/s}$，落点从 $1.80\,\mathrm m$ 起。由 $u^2=v^2+4gR$ 得初速为 $\sqrt{45}$ 至 $\sqrt{52}\,\mathrm{m/s}$。底部支持力最大为 $mg+mu_\text{最大}^2/R=122/9\,\mathrm N$。`,
        ],
      ],
      252
    )
    workFigure(
      'P31-3_4',
      '架高的半圆轨道最低点离地零点八米，射程一点八米，反推底速',
      (i) => {
        const x = 106,
          b = 127,
          y = 47,
          k = 80,
          floor = 191
        return (
          coast(floor) +
          rail(0, floor, 360, 11) +
          panel(x - 8, b + 7, 16, floor - b - 7, 'slate') +
          centre(x, b, k / 2) +
          ball(x + 1.8 * k, floor, 6, 'clay') +
          dim(37, y, 37, b, edge) +
          label(36, 88, '1.0 m', edge, 14) +
          dim(37, b, 37, floor, edge) +
          label(36, 162, '0.8 m', edge, 14) +
          (i
            ? airArc(x, y, k, 3, 0.6) +
              ball(x, y, 6, 'ochre') +
              arrow(x, y, x + 48, y, blue, 2.7) +
              label(157, 30, '3 m/s', blue, 15)
            : label(211, 48, 'R = 0.50 m', ink, 14)) +
          (i === 2
            ? arrow(x - 5, y + 6, x - 5, y + 36, brick, 2.6) +
              arrow(x + 6, y + 6, x + 6, y + 30, teal, 2.5) +
              label(268, 89, 'N = 0.8 mg', teal, 15) +
              ball(x, b, 6, 'ochre') +
              arrow(193, b, x + 7, b, blue, 2.7) +
              label(158, 155, '√29 m/s', blue, 15)
            : dim(312, y, 312, floor, teal) + label(299, 106, i ? '1.8 m' : '落差 ?', teal, 14)) +
          dim(x, 218, x + 1.8 * k, 218, edge) +
          label(x + 0.9 * k, 223, '水平 1.80 m', edge, 14) +
          t(
            180,
            250,
            ['先求真实落差', '飞行 0.60 s，水平速度不变', '检查顶端接触，再用轨道内高度差'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '由落点反推',
          String.raw`下落高度 $h=2R+0.80=1.80\,\mathrm m$，飞行时间 $0.60\,\mathrm s$。顶速为 $1.80/0.60=3\,\mathrm{m/s}$。`,
        ],
        [
          '查接触与底速',
          String.raw`$N/(mg)=v^2/(gR)-1=0.80>0$，能始终贴轨。轨道内的高度变化为 $2R$，故底速为 $\sqrt{v^2+4gR}=\sqrt{29}\,\mathrm{m/s}$。`,
        ],
      ],
      264
    )
  }

  {
    function opticalCart(x, y, c = 'jade') {
      return (
        cart(x, y, c, '', 0.84) +
        panel(x - 7, y - 43, 14, 20, 'slate') +
        r(x - 5, y - 40, 10, 14, ink) +
        r(x - 4, y - 39, 1, 12, ice)
      )
    }
    function fork(x, y) {
      return (
        panel(x - 5, y - 43, 10, 43, 'slate') +
        panel(x - 7, y - 45, 14, 18, 'azure') +
        r(x - 4, y - 39, 8, 8, ink) +
        r(x - 2, y - 37, 4, 4, orange)
      )
    }
    function triangle(q, x0, y0, x1, y1, c = brick) {
      return dash(q.X(x0), q.Y(y0), q.X(x1), q.Y(y0), c) + dash(q.X(x1), q.Y(y0), q.X(x1), q.Y(y1), c)
    }
    fieldFigure(
      'P33-1',
      '把制动小车的挡光记录变成速度图线',
      String.raw`小车向右匀减速。四处光电门测同一条宽 $12\,\mathrm{mm}$ 的窄遮光条通过时间，忽略条宽引起的近似误差。坐标原点设在第一道门。`,
      (i) => {
        const X = (x) => 57 + x * 69
        const data = [
          [0, 3],
          [1.75, 4],
          [3, 6],
          [3.75, 12],
        ]
        const sq = i >= 2
        const q = graph({
          x1: 4,
          y1: sq ? 16 : 4,
          xt: [0, 1, 2, 3, 4],
          yt: sq ? [4, 8, 12, 16] : [1, 2, 3, 4],
          left: 45,
          right: 286,
          top: 120,
          bottom: 208,
          header: 102,
          xname: 'x (m)',
          yname: sq ? 'v² (m²/s²)' : 'v (m/s)',
        })
        return (
          coast(62) +
          rail(0, 62, 360, 11) +
          data.map(([x]) => fork(X(x), 62)).join('') +
          opticalCart(X(0), 62) +
          r(X(0) - 4, 22, 8, 7, ink) +
          r(X(0) - 2, 24, 4, 4, orange) +
          arrow(94, 36, 146, 36, teal, 2.9) +
          (i === 3 ? tint(0.63, opticalCart(X(4), 62, 'ochre')) : '') +
          (i
            ? q.axes +
              (sq
                ? q.trace(
                    [
                      [0, 16],
                      [i === 2 ? 3.75 : 4, i === 2 ? 1 : 0],
                    ],
                    teal
                  )
                : curve((x) => [q.X(x), q.Y(Math.sqrt(16 - 4 * x))], 0, 3.75, teal, 2.8)) +
              data.map(([x, dt]) => q.point(x, (12 / dt) ** (sq ? 2 : 1))).join('') +
              (i === 2
                ? triangle(q, 0, 16, 3, 4) + label(172, 140, '斜率 −4 m/s²', brick, 14)
                : i === 3
                  ? q.point(4, 0, teal) + label(225, 125, '停止位置 4 m', teal, 14)
                  : '')
            : rep(3, (j) => t(60 + 112 * j, 108, ['x (m)', 'Δt (ms)', 'v (m/s)'][j], ink, 15)) +
              data
                .map(
                  ([x, dt], j) =>
                    t(60, 134 + 27 * j, fmt(x), edge, 15) +
                    t(172, 134 + 27 * j, fmt(dt), brick, 15) +
                    t(284, 134 + 27 * j, fmt(12 / dt), teal, 15)
                )
                .join('')) +
          t(
            180,
            257,
            [
              '速度由遮光条宽度除以挡光时间得到',
              '以位移为横轴，速率不随位移均匀减小',
              '速率平方随位移均匀减小',
              '向前外推到车刚好停下为止',
            ][i],
            ink,
            14
          )
        )
      },
      [
        ['实验记录'],
        [
          '速率对位移',
          String.raw`每过相同时间，速度减少相同的量。小车越来越慢，走过相等位移要花更长时间，$v$ 与 $x$ 的图线向下弯曲。`,
        ],
        [
          '平方后作图',
          String.raw`由 $v^2=v_0^2+2ax$ 得斜率为 $2a$，此处为 $-4\,\mathrm{m/s^2}$，故 $a=-2\,\mathrm{m/s^2}$。纵截距为 $16\,\mathrm{m^2/s^2}$。`,
        ],
        [
          '看适用范围',
          String.raw`$v^2=16-4x$，各量用国际单位。横截距 $4\,\mathrm m$ 对应刚停止的位置。再延长会出现负的速度平方，已超出匀减速过程。`,
        ],
      ],
      272
    )
    workFigure(
      'P33-1_0',
      '同一小车总从同一处以相同的非零初速出发，沿直线匀加速',
      (i) => {
        const q = graph({
          x1: 1,
          y1: 5,
          xt: [0],
          yt: [],
          left: 53,
          right: 289,
          top: 133,
          bottom: 218,
          header: 113,
          xname: 'x',
          yname: i === 1 ? 'v' : 'v²',
        })
        return (
          coast(79) +
          rail(0, 79, 360, 9) +
          opticalCart(52, 79) +
          arrow(65, 24, 100, 24, teal, 2.7) +
          label(51, 21, 'v₀', teal, 15) +
          rep(3, (k) => fork(146 + 85 * k, 79)) +
          (i
            ? q.axes +
              (i === 1
                ? curve((x) => [q.X(x), q.Y(Math.sqrt(4 + 21 * x))], 0, 1, blue, 2.7)
                : q.trace(
                    [
                      [0, 0.8],
                      [1, 5],
                    ],
                    teal
                  ) +
                  triangle(q, 0.15, 1.43, 0.82, 4.244) +
                  label(183, 190, '斜率 2a', teal, 14)) +
              t(32, q.Y(i === 1 ? 2 : 0.8) + 5, i === 1 ? 'v₀' : 'v₀²', ink, 14)
            : dim(52, 116, 316, 116, edge) +
              label(184, 121, '位移 x', edge, 15) +
              t(181, 165, '各光电门记录不同位置的速率', ink, 15) +
              t(181, 203, '选择横轴和纵轴', ink, 15)) +
          t(180, 264, ['位置从起点量起', '直接作图，斜率并不恒定', '纵轴取平方，初速度进入截距'][i], ink, 14)
        )
      },
      [
        ['看原关系', String.raw`消去时间，$v=\sqrt{v_0^2+2ax}$。速率随位移变化的曲线斜率随位置改变。`],
        [
          '化为直线',
          String.raw`$v^2=2ax+v_0^2$。横轴取位移，纵轴取速率平方。直线斜率除以 $2$ 得加速度，纵截距给出初速平方。`,
        ],
      ],
      278
    )
    workFigure(
      'P33-1_1',
      '速率平方与位移的拟合直线，经过两组给定坐标',
      (i) => {
        const q = graph({
          x1: 1.2,
          y1: 6,
          xt: [0, 0.2, 0.6, 1, 1.2],
          yt: [1.8, 3, 5, 6],
          left: 50,
          right: 283,
          top: 49,
          bottom: 168,
          header: 21,
          yname: 'v² (m²/s²)',
          xname: 'x (m)',
        })
        return (
          q.axes +
          q.trace(
            [
              [0, 1],
              [1.2, 5.8],
            ],
            teal
          ) +
          q.point(0.2, 1.8) +
          q.point(1, 5) +
          label(104, 120, 'A', brick, 15) +
          label(255, 57, 'B', brick, 15) +
          (i
            ? triangle(q, 0.2, 1.8, 1, 5) +
              label(154, 151, '0.80 m', brick, 14) +
              label(284, 102, '3.2 m²/s²', brick, 14)
            : dash(q.X(0.2), q.Y(1.8), q.X(0.2), q.Y(0), edge) + dash(q.X(1), q.Y(5), q.X(1), q.Y(0), edge)) +
          (i === 2 ? label(165, 33, '斜率 4 m/s²', teal, 15) : '') +
          t(
            180,
            227,
            ['用拟合线上的两点读取变化量', '纵坐标本身就是速率的平方', '加速度是图线斜率的一半'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '取两点差',
          String.raw`$\Delta(v^2)=5.0-1.8=3.2\,\mathrm{m^2/s^2}$，$\Delta x=1.00-0.20=0.80\,\mathrm m$。`,
        ],
        [
          '还原斜率',
          String.raw`$2a=3.2/0.80=4.0\,\mathrm{m/s^2}$，故 $a=2.0\,\mathrm{m/s^2}$。有截距时只用一点的 $v^2/x$ 会算错。`,
        ],
      ],
      241
    )
    workFigure(
      'P33-1_2',
      '遮光条宽度一律取成实际的 1.10 倍，位移和挡光时间均无误',
      (i) => {
        const width = 100
        const row = (y, c, title, w) => t(94, y + 13, title, c, 14, 'end') + r(108, y, w, 14, c)
        return (
          coast(77) +
          rail(0, 77, 125, 9) +
          fork(59, 77) +
          opticalCart(59, 77) +
          panel(168, 33, width, 29, 'slate') +
          r(172, 37, 92, 20, ink) +
          dim(168, 23, 268, 23, teal) +
          label(218, 27, 'd', teal, 15) +
          dim(163, 81, 273, 81, brick) +
          label(218, 86, '1.10d', brick, 15) +
          (i
            ? row(112, teal, '真值', 150) +
              row(147, brick, i === 1 ? '计算速率' : '计算 v²', 150 * (i === 1 ? 1.1 : 1.21)) +
              t(180, 195, i === 1 ? '速率变成 1.10 倍' : '各点纵坐标变成 1.21 倍', ink, 15)
            : t(180, 136, '同一段挡光时间 Δt', ink, 15) + t(180, 180, '只把记录的宽度写大了', ink, 15)) +
          t(
            180,
            230,
            ['上方是遮光条放大示意', '比值尺以真实速率为基准', '横坐标不变，斜率也放大到 1.21 倍'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '看一次测速',
          String.raw`$v=d/\Delta t$，挡光时间不变，若宽度一律取 $1.10d$，全部速率也乘以 $1.10$。`,
        ],
        [
          '看整条直线',
          String.raw`纵坐标 $v^2$ 都乘以 $1.10^2=1.21$，故斜率 $2a$ 和正加速度也成为原来的 $1.21$ 倍，即偏大 $21\%$。`,
        ],
      ],
      245
    )
    workFigure(
      'P33-1_3',
      '水平抛射实验的竖直标尺零点低于发射口，托盘读数为 h，水平距离为 x',
      (i) => {
        const q = graph({
          x1: 0.8,
          y1: 3.2,
          xt: [0, 0.2, 0.4, 0.7],
          yt: [0.32, 0.96, 1.6, 2.56],
          left: 57,
          right: 281,
          top: 49,
          bottom: 170,
          header: 21,
          yname: 'x² (m²)',
          xname: 'h (m)',
        })
        if (i === 2)
          return (
            q.axes +
            q.trace(
              [
                [0, 0.32],
                [0.8, 2.88],
              ],
              teal
            ) +
            q.point(0.2, 0.96, teal) +
            q.point(0.7, 2.56, teal) +
            dash(q.X(0.4), q.Y(1.6), q.X(0.4), q.Y(0), brick) +
            dash(q.X(0), q.Y(1.6), q.X(0.4), q.Y(1.6), brick) +
            q.point(0.4, 1.6) +
            q.point(0, 0.32, brick) +
            label(235, 119, 'x ≈ 1.26 m', brick, 14) +
            t(180, 225, '在 h 为 0.40 m 处读出纵坐标，再开方', ink, 14)
          )
        const x = 111,
          y = 44,
          z = 80,
          b = 171
        return (
          coast(168) +
          panel(22, y - 11, 83, 22, 'azure') +
          r(89, y - 8, 16, 16, ink) +
          ball(x, y, 6, 'ochre') +
          arrow(123, y, 169, y, blue, 2.8) +
          label(151, 29, 'v₀', blue, 14) +
          panel(74, z, 13, b - z + 3, 'sand') +
          rep(12, (j) => r(74, z + j * 8, j % 2 ? 6 : 10, 2, ink)) +
          panel(170, b, 164, 13, 'slate') +
          panel(244, b + 12, 18, 20, 'slate') +
          curve((t) => [x + 164 * t, y + (b - y) * t * t], 0, 1, teal, 2.5, 44, '5 4') +
          ball(x + 164, b, 5, 'clay') +
          dash(x, y + 7, x, b + 26, edge) +
          dash(55, z, 121, z, brick) +
          label(55, z + 5, '0', brick, 15) +
          dim(118, y, 118, z, brick) +
          label(133, 72, 'd', brick, 15) +
          dim(118, z, 118, b, blue) +
          label(135, 130, 'h', blue, 15) +
          dim(x, b + 25, x + 164, b + 25, edge) +
          label(190, b + 30, 'x', ink, 15) +
          (i
            ? dim(314, y, 314, b, teal) + label(310, 112, 'h + d', teal, 15)
            : label(267, 39, '零点在下方', ink, 14)) +
          t(180, 235, i ? '下落时间由实际落差决定' : '在托盘处读取 h', ink, 14)
        )
      },
      [
        [
          '合并两段高度',
          String.raw`实际落差为 $h+d$。由 $x=v_0t$ 得 $x^2=(2v_0^2/g)(h+d)$。斜率 $(2.56-0.96)/(0.70-0.20)=3.20\,\mathrm m$，所以 $v_0=4.0\,\mathrm{m/s}$。`,
        ],
        [
          '截距与预测',
          String.raw`截距为 $0.32\,\mathrm{m^2}$，除以斜率得 $d=0.10\,\mathrm m$。读数为 $0.40\,\mathrm m$ 时 $x=\sqrt{1.60}\,\mathrm m\approx1.26\,\mathrm m$。若用偏小的 $h$ 计算下落时间，会高估初速。`,
        ],
      ],
      250
    )
    workFigure(
      'P33-1_4',
      '同一小车在不同恒力作用下通过相同位移，记录末速度的平方',
      (i) => {
        const q = graph({
          x1: 2.1,
          y1: 7.2,
          y0: -1.2,
          xt: [0, 1, 2],
          yt: i ? [-0.8, 2.4, 5.6] : [2.4, 5.6],
          left: 55,
          right: 285,
          top: 56,
          bottom: 176,
          header: 25,
          yname: 'v² (m²/s²)',
          xname: 'F (N)',
        })
        return (
          q.axes +
          q.trace(
            [
              [1, 2.4],
              [2, 5.6],
            ],
            teal
          ) +
          q.point(1, 2.4) +
          q.point(2, 5.6) +
          (i
            ? q.trace(
                [
                  [0.25, 0],
                  [1, 2.4],
                ],
                teal
              ) +
              q.trace(
                [
                  [0, -0.8],
                  [0.25, 0],
                ],
                edge,
                2,
                '4 3'
              ) +
              q.point(0, -0.8, blue)
            : label(195, 51, '位移 0.80 m', ink, 14)) +
          (i === 1
            ? triangle(q, 1, 2.4, 2, 5.6) +
              label(221, 147, 'ΔF = 1 N', brick, 14) +
              label(168, 47, '斜率 3.2 m/kg', teal, 14)
            : i === 2
              ? q.trace(
                  [
                    [0.25, 1.28],
                    [2, 6.88],
                  ],
                  brick,
                  2.4,
                  '5 3'
                ) +
                arrow(q.X(1.45), q.Y(3.84), q.X(1.45), q.Y(5.12), brick, 2.4, 6) +
                label(147, 51, '同一初速使整线平移', brick, 14)
              : '') +
          t(
            180,
            227,
            ['先标出两组测量值', '虚线是延长线，用来读截距', '初速影响截距，保持斜率不变'][i],
            ink,
            14
          )
        )
      },
      [
        [
          '斜率和截距',
          String.raw`静止出发时 $v^2=(2s/m)(F-f)$。斜率 $3.2\,\mathrm{m/kg}$ 给出 $m=2s/3.2=0.50\,\mathrm{kg}$。延长线的纵截距为 $-0.8\,\mathrm{m^2/s^2}$，得 $f=0.25\,\mathrm N$。`,
        ],
        [
          '改用相同非零初速',
          String.raw`纵坐标多了常量 $v_0^2$，图中虚线示意上移。若仍用原关系，斜率法测得质量不变，推算阻力为 $f-mv_0^2/(2s)$，结果偏小。`,
        ],
      ],
      242
    )
  }
})()
