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
  const site = (title, lead, figure, ...steps) => ({ title, lead, figure, steps })
  const lab = (title, lead, spec) => ({ title, lead, mount: harborWorkshop(spec) })
  const pick = (prompt, options, feedback, hints, why) => ({ prompt, options, feedback, hints, why })
  const ask = (prompt, answer, unit, feedback, hints, why, decimals) => ({
    prompt,
    answer,
    unit,
    feedback,
    hints,
    why,
    decimals,
  })
  const pane = (title, body, h = 202, color = '#f5faf7') => fieldPlate(title, body, h, color)
  const frame = (draws) => (index, done) => draws[index](done)
  const rule = (X, Y, a, b, step, labels, c = ink) => {
    let body = l(X(a), Y, X(b), Y, c, 1.6)
    for (let n = a; n <= b + 1e-5; n += step) {
      const mark = labels.some((value) => Math.abs(value - n) < 1e-8)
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
  // Shores are separate from the measured rails and waterline.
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
  function beacon(x, y, on = false) {
    return g(
      x,
      y,
      crisp(
        r(-4, -13, 8, 10, ink) +
          r(-2, -11, 4, 5, on ? '#7cffa3' : sun) +
          r(-6, -3, 12, 3, edge) +
          (on ? r(-1, -17, 2, 3, teal) + r(-8, -14, 3, 2, teal) + r(5, -14, 3, 2, teal) : '')
      )
    )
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
  function pairShot(y, x1, x2, v1, v2, m1, m2, name, special = false) {
    const speed = (x, v) => {
      const color = v >= 0 ? blue : brick
      return (
        (v
          ? arrow(x, y - 47, x + Math.sign(v) * Math.max(14, 9.5 * Math.abs(v)), y - 47, color, 2.7)
          : l(x - 7, y - 47, x + 7, y - 47, ink, 2) + o(x, y - 47, 3.7, ivory, ink, 2)) +
        label(x, y - 60, sign(v) + ' m/s', color, 14)
      )
    }
    return (
      rail(0, y, 360, 8) +
      carrier(x1, y, m1, 'azure') +
      carrier(x2, y, m2, 'ochre') +
      (special ? panel((x1 + x2) / 2 - 6, y - 18, 12, 13, 'jade') : '') +
      speed(x1, v1) +
      speed(x2, v2) +
      label(22, y - 15, name, ink, 14)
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
  const cyclePosition = (s, L) => ((s % L) + L) % L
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

  // P01-1. Three different frames: shore, deck and a moving scan line.
  {
    function afloat(done) {
      return pane(
        done ? '跟船看，灯塔向西退，蓝箱相对船不动。' : '甲板上的蓝箱已固定。船对岸向东开，东在右边。',
        horizon(114) +
          water(114, 46) +
          cloud(138, 57, 0.75, ivory) +
          lighthouse(done ? 34 : 100, 114) +
          (done
            ? tint(0.32, lighthouse(100, 114)) +
              arrow(88, 75, 47, 75, brick, 2.6) +
              label(66, 63, '向西', brick, 14)
            : '') +
          barge(235, 123, 198) +
          crate(209, 123, 41, 29, 'azure') +
          walker(161, 123, 0.8) +
          crisp(
            r(274, 93, 40, 30, ink) +
              r(276, 95, 36, 26, ivory) +
              r(281, 84, 26, 9, ink) +
              r(279, 98, 30, 9, sea) +
              r(293, 98, 3, 9, ivory) +
              r(287, 110, 10, 11, edge) +
              r(291, 67, 2, 18, ink) +
              r(293, 68, 13, 7, orange)
          ) +
          (done
            ? label(230, 63, '跟船看', teal, 16)
            : arrow(176, 71, 278, 71, teal, 2.7) + label(231, 58, '船对岸', teal, 16)) +
          label(318, 25, '东 →', ink, 15) +
          t(180, 187, done ? '蓝箱相对甲板静止' : '蓝箱固定在甲板上', ink, 16)
      )
    }
    const X = (n) => 142 + 6 * n
    const move = ([dir, speed]) => (dir ? -1 : 1) * (speed + 1) * 4
    function deck(v, done) {
      const n = 8 + move(v)
      return pane(
        `出发时车在岸上零点正前方。4 秒后船前进 8 米，车沿甲板${move(v) > 0 ? '向东' : '向西'}走了 ${Math.abs(move(v))} 米。岸上的接货点在负 4 米处。`,
        horizon(105) +
          water(105, 38) +
          tint(0.65, barge(X(0), 50, 228, 'slate') + cart(X(0), 50, 'ochre', '', 0.55)) +
          label(19, 23, '出发', gray, 14, 'start') +
          label(326, 23, '东 →', ink, 15, 'end') +
          label(24, 91, '4 s 末', ink, 15, 'start') +
          dash(X(0), 51, X(0), 153, gray, 1.5) +
          barge(X(8), 120, 228) +
          cart(X(n), 120, 'ochre', '', 0.55) +
          dash(X(n), 120, X(n), 154, brick, 1.5) +
          dot(X(n), 119, 3, brick) +
          (done ? arrow(X(0), 79, X(n), 79, brick, 2.3) + label(166, 84, '−4 m', brick, 15, 'start') : '') +
          rule(X, 153, -16, 30, 2, [-16, -8, -4, 0, 8, 16, 24]) +
          arrow(X(-4), 193, X(-4), 180, brick, 2) +
          t(X(-4), 208, '接货点', brick, 15) +
          t(335, 202, '岸上坐标 (m)', ink, 14, 'end'),
        217
      )
    }
    function cancel(done) {
      const X = (n) => 150 + 11 * n
      return pane(
        done
          ? '船对岸向东 8 米，车对船向西 8 米，车对岸位移为零。'
          : '四秒内船的中点向东走 8 米，车相对中点向西走 8 米。',
        water(67, 32) +
          barge(X(8), 61, 217) +
          cart(X(0), 61, 'ochre', '', 0.52) +
          arrow(X(0), 28, X(8), 28, teal, 2.8) +
          t(136, 33, '船对岸', teal, 15, 'end') +
          t(248, 33, '8 m', teal, 15, 'start') +
          dash(X(8), 75, X(8), 147, teal, 1.4) +
          dash(X(0), 63, X(0), 147, brick, 1.4) +
          arrow(X(8), 115, X(0), 115, brick, 2.8) +
          t(136, 120, '车对船', brick, 15, 'end') +
          t(248, 120, '8 m', brick, 15, 'start') +
          t(77, 62, '东 →', ink, 16) +
          rule(X, 146, -12, 12, 2, [-12, -8, -4, 0, 4, 8, 12]) +
          t(180, 194, done ? '车对岸的起终点重合' : '岸上坐标 (m)', done ? teal : ink, 15),
        206
      )
    }
    function readings(i, done) {
      if (i === 2) {
        const x = (n) => 178 + 11 * n
        return pane(
          done
            ? '车对船向东 4 米，再向西 22 米，位移为负 18 米，路程为 26 米。'
            : '甲板上的坐标。小车从正 6 米先到正 10 米，再退到负 12 米。',
          t(180, 22, '甲板坐标 (m) · 东为正', ink, 15) +
            rule(x, 76, -13, 13, 1, [-12, 0, 6, 10]) +
            arrow(x(6), 52, x(10), 52, teal, 2.7) +
            t(x(6) - 10, 57, '先向东', teal, 15, 'end') +
            arrow(x(10), 122, x(-12), 122, brick, 2.7) +
            label(170, 128, '再向西', brick, 15) +
            (done
              ? arrow(x(6), 162, x(-12), 162, blue, 2.4) + label(145, 184, '位移 −18 m', blue, 15)
              : t(180, 167, '路程与位移一样吗？', ink, 16)),
          197
        )
      }
      if (i === 1 && done) {
        const X = (n) => 181 + 10 * n
        return pane(
          '从甲板上看，车从正 6 米到负 12 米，6 秒内相对位移负 18 米，平均速度负 3 米每秒。',
          t(180, 22, '换到甲板坐标 (m)', ink, 15) +
            barge(181, 101, 302) +
            tint(0.5, cart(X(6), 101, 'ochre', '', 0.72)) +
            cart(X(-12), 101, 'ochre', '', 0.72) +
            arrow(X(6), 60, X(-12), 60, brick, 2.6) +
            label(155, 50, '6 s · 位移 −18 m', brick, 15) +
            dash(X(6), 102, X(6), 139, gray) +
            dash(X(-12), 102, X(-12), 139, brick) +
            rule(X, 139, -15, 15, 1, [-12, -6, 0, 6, 12]) +
            t(180, 190, '平均速度 −3 m/s', teal, 16)
        )
      }
      const x = (n) => 149 + 8 * n
      function ship(a, b, y) {
        return (
          barge(x(a), y, 224) +
          cart(x(b), y, 'ochre', '', 0.58) +
          label(x(b), y - 25, `车 ${sign(b)}`, brick, 14) +
          dot(x(a), y + 6, 3, sun) +
          label(x(a), y + 33, `中点 ${sign(a)}`, teal, 14)
        )
      }
      return pane(
        (i ? '用两次车对船的位置读数计算平均速度。' : '从船中点量出车在甲板上的位置。') +
          (done ? '第二次车在中点以西 12 米。' : '岸上坐标，向东为正。'),
        t(14, 22, '岸上坐标 (m)', ink, 14, 'start') +
          t(327, 22, '东 →', ink, 15, 'end') +
          ship(2, 8, 60) +
          ship(8, -4, 154) +
          label(11, 62, '0 s', gray, 14, 'start') +
          label(11, 155, '6 s', gray, 14, 'start') +
          (done || i
            ? arrow(x(8), 106, x(-4), 106, brick, 2.25) +
              label(x(8) + 8, 111, '车对船 −12 m', brick, 14, 'start')
            : '') +
          (i ? arrow(x(2), 15, x(8), 15, teal, 1.9) + label(262, 20, '+6 m', teal, 14) : ''),
        202
      )
    }
    function scan(i, done) {
      const field = i === 2 ? 36 : 0
      const last = field ? 14 : 10
      function shot(time, y) {
        const beam = i ? 160 : 121 + 6 * time,
          stern = beam - 90 + 9 * time,
          center = beam + field / 2
        return (
          water(y + 5, 23) +
          barge(stern + 45, y, 90, 'azure') +
          (field
            ? r(beam, y - 35, field, 35, '#ffe1ae') +
              dash(beam + field, y - 35, beam + field, y + 20, brick, 1.6)
            : '') +
          p(`M${center - 8} ${y - 47}h16v9h-16Z`, ink, 2, peach) +
          r(center - 4, y - 38, 8, 4, ink) +
          (!i ? arrow(center + 13, y - 42, center + 43, y - 42, brick, 2.1) : '') +
          dash(beam, y - 34, beam, y + 20, brick, 1.8, '4 2') +
          dot(beam + (time ? field : 0), y, 3.5, brick)
        )
      }
      return pane(
        done
          ? [
              '拍摄期间船相对镜头向东移动一个船长。',
              '船对镜头每秒前进 3 米，10 秒完成扫描。',
              '拍摄范围多 12 米，船要相对镜头前进 42 米，用时 14 秒。',
            ][i]
          : '上图为船头刚进入拍摄范围，下图为船尾刚要离开。镜头和船均向东运动。',
        shot(0, 68) +
          shot(last, 160) +
          t(25, 31, '开始', ink, 16, 'start') +
          dim(i ? 70 : 31, 54, i ? 160 : 121, 54, teal) +
          label(i ? 115 : 76, 48, '30 m', teal, 14) +
          t(210, 31, i ? '跟着镜头看' : '镜头向东 2 m/s', brick, 14, 'start') +
          t(210, 62, i ? '船相对镜头向东' : '船向东 5 m/s', teal, 14, 'start') +
          t(26, 125, '结束', ink, 16, 'start') +
          (field ? label(178, 57, '12 m', brick, 13) : '') +
          (done
            ? arrow(30, 163, 120 + field, 163, teal, 2.4) +
              label(28, 152, field ? '相对走 42 m' : '相对走 30 m', teal, 14, 'start')
            : '') +
          t(180, 210, done && i ? `用时 ${last} s` : field ? '橙色带为拍摄范围' : '虚线为扫描线', gray, 14),
        222
      )
    }

    islandMissions['P01-1'] = {
      title: '灯船引航栈',
      crew: 'flight',
      brief: '让甲板车在指定时刻对准岸上的接货点。',
      intro: '引航船得沿岸匀速前行。接货吊钩挂在岸上，装药箱的小车却跑在甲板上，得把两边的坐标对齐。',
      observe: site(
        '站到甲板上看灯塔',
        '船沿直线向东开。蓝箱系在甲板上，你也站在甲板上不走动。岸上的灯塔固定不动。',
        (_, done) => afloat(done),
        pick(
          '以甲板为参考系，灯塔和蓝箱分别怎样运动？',
          ['灯塔向西，蓝箱静止', '灯塔静止，蓝箱向东', '灯塔和蓝箱都向西'],
          [
            '以你站的位置为准，灯塔退向船尾，箱子还在脚边。',
            '这是岸上的人会看到的情形。你和岸边的距离会一直不变吗？',
            '蓝箱已经系牢。把脚下的甲板当作地面，箱子会滑走吗？',
          ],
          ['想象自己在甲板上画一个原点。', '比较每个物体与这个原点的相对位置有没有改变。'],
          '选谁作参考系，就把谁当作不动。研究同一物体，选的参考系不同，描述的运动也可以不同。'
        )
      ),
      operate: lab(
        '在移动的甲板上对准岸标',
        String.raw`船相对岸以 $2\,\mathrm{m/s}$ 向东匀速航行。小车起初在船的中点，正对岸上的零点。车沿甲板匀速行驶，忽略起步时间。`,
        {
          goal: String.raw`调好小车，让它在第 $4$ 秒末正对岸上 $-4\,\mathrm m$ 的接货点。东为正。`,
          controls: [
            { name: '车相对甲板的方向', labels: ['向东', '向西'] },
            { name: '车相对甲板的速率', labels: ['1 m/s', '2 m/s', '3 m/s', '4 m/s'] },
          ],
          picture: deck,
          meters: (v) => [
            ['船对岸位移', '+8 m'],
            ['车对船位移', sign(move(v)) + ' m'],
          ],
          check: (v) =>
            move(v) > 0
              ? '小车和船都在向东。接货点在零点哪一边？'
              : move(v) > -12
                ? '小车还在接货点东侧。先抵消船向东走的距离，再向西多走一段。'
                : move(v) < -12
                  ? '小车已经越过接货点，退得太远了。'
                  : true,
          hints: [
            '从岸上的零点开始，先画船中点的位移。',
            '把小车相对甲板的位移接到船的位移末端。',
            String.raw`车对船的速度记为 $u$，以 $\mathrm{m/s}$ 为单位。按东正西负列式 $8+4u=-4$。`,
          ],
          submit: '对准吊钩',
          pass: '船向东走 8 m，小车相对船向西走 12 m。相加得到车对岸的位移为 −4 m，正对接货点。',
        }
      ),
      discover: site(
        '谁说小车没走',
        String.raw`换一次试车。小车从甲板中点出发，船向东匀速开，小车相对甲板向西匀速开。图中记录的是同一段 $4\,\mathrm s$。`,
        (_, done) => cancel(done),
        pick(
          '小车对岸的位移为零。这能说明什么？',
          ['小车对岸的起点和终点重合', '小车相对甲板没动', '船这段时间也没动'],
          [
            '位移由起点和终点确定。',
            '看红箭头，小车在甲板上一直往西走。',
            '看绿箭头，船中点和岸上标记的距离改变了。',
          ],
          ['先把两支箭头按首尾连接起来。', '从岸边出发的箭头和回到岸标的箭头是否一样长？'],
          String.raw`两个位移相加得到 $8\,\mathrm m+(-8\,\mathrm m)=0$。这次两种速度都恒定，小车也一直对岸静止。若中间允许往返，仅凭总位移为零就不能断定它没动过。`
        )
      ),
      derive: site(
        '从同一时刻的位置相减开始',
        String.raw`换一组航行记录。图上两次读数都是岸上坐标，以东为正。甲板坐标以船中点为原点，也以东为正。`,
        readings,
        pick(
          String.raw`第 $6$ 秒末，小车在甲板上的坐标是多少？`,
          [String.raw`$-12\,\mathrm m$`, String.raw`$+12\,\mathrm m$`, String.raw`$-4\,\mathrm m$`],
          [
            '从中点量到车，朝西量出 12 米。',
            '距离大小对了。坐标还要看小车在船中点哪一侧。',
            '这是岸上坐标。现在零点跟着船中点走。',
          ],
          [
            '只读下方这一张快照。',
            '从岸上原点走到车，可先走到船中点，再从中点走到车。',
            String.raw`$x_{\text{车对船}}=x_{\text{车对岸}}-x_{\text{中点对岸}}$。`,
          ],
          String.raw`同一时刻，车相对船的位置由两者的岸上坐标相减得到。这里是 $(-4-8)\,\mathrm m=-12\,\mathrm m$。甲板的零点换了位置，正方向仍然向东。`
        ),
        ask(
          String.raw`这 $6$ 秒内，车相对船的平均速度是多少？向东为正。`,
          -3,
          'm/s',
          '要比较两次甲板坐标。末坐标除以时间会漏掉起点的偏移。',
          [
            '先用上图确定车最初在甲板上的坐标。',
            '用末坐标减初坐标，得到车相对船的位移。',
            String.raw`$\bar v_{\text{车对船}}=\dfrac{x_{\text{末}}-x_{\text{初}}}{6\,\mathrm s}$。`,
          ],
          String.raw`初坐标 $+6\,\mathrm m$，末坐标 $-12\,\mathrm m$，相对位移为 $-18\,\mathrm m$。除以时间得 $-3\,\mathrm{m/s}$。把两次位置相减的式子分别代入，就得到 $\bar v_{\text{车对船}}=\bar v_{\text{车对岸}}-\bar v_{\text{船对岸}}$。`
        ),
        ask(
          String.raw`若车在甲板上先从 $+6\,\mathrm m$ 开到 $+10\,\mathrm m$，再折回到 $-12\,\mathrm m$，每段都不折返，车在甲板上走的路程是多少？`,
          26,
          'm',
          '路程要统计两段实际走过的长度。换向后，它们会抵消吗？',
          ['把折返点标出来，分别算两段的坐标变化。', '每段的长度等于这段位移的绝对值。'],
          String.raw`去程向东 $4\,\mathrm m$，回程向西 $22\,\mathrm m$。路程 $4+22=26$ 米，位移仍为 $-18$ 米。里程表累计路程，平均速度用位移来算。`
        )
      ),
      guide: site(
        '飞行相机扫过整条船',
        String.raw`长 $30\,\mathrm m$ 的船向东匀速行驶，速率 $5\,\mathrm{m/s}$。相机平行航线向东匀速飞，速率 $2\,\mathrm{m/s}$。镜头始终竖直朝下，起初只拍正下方一条横线。`,
        scan,
        pick(
          '从船头碰到扫描线，到船尾碰到扫描线，哪个模型能求出扫描时间？',
          [
            '保留船长，在相机参考系中看船的运动',
            '把船缩成一个点，跟踪它到达扫描线',
            '只用船长除以船对岸的速率',
          ],
          [
            '船头和船尾先后经过同一条相对相机固定的线。',
            '把船缩成点后，船头、船尾经过的两个时刻还能区分吗？',
            '扫描线也会沿航向移动，船对岸走过的距离会超过船长。',
          ],
          ['把镜头固定在画面中央。', '找出两次对齐的各是哪一端。'],
          '若要求整条船通过，就必须保留船的长度。选相机作参考系，扫描线固定，两次对齐之间船相对镜头恰好移动一个船长。'
        ),
        ask(
          '扫描整条船需要多少秒？',
          10,
          's',
          '速度要和所取的位移相对于同一参考系。',
          ['求船相对相机每秒前进几米。', '船和镜头同向，船相对镜头的速度由两个速度相减得到。'],
          String.raw`相对速度为 $(5-2)\,\mathrm{m/s}=3\,\mathrm{m/s}$，扫描需要 $10\,\mathrm s$。这段时间船对岸走了 $50\,\mathrm m$，镜头也前移了 $20\,\mathrm m$。`
        ),
        ask(
          String.raw`镜头改拍沿航线宽 $12\,\mathrm m$ 的区域。从船头刚进入到船尾刚离开，镜头能拍到船的时间有多长？`,
          14,
          's',
          '进入和离开发生在拍摄区的两条不同边界。标出首尾两次对齐。',
          [
            '以镜头为参考系，把拍摄区画成一段固定的区间。',
            '跟踪船尾。刚开始时船尾离拍摄区入口还差一个船长。',
          ],
          String.raw`船头刚碰到入口时，船尾距出口还有 $(30+12)\,\mathrm m$。除以相对速率 $3\,\mathrm{m/s}$，得到 $14\,\mathrm s$。若问整艘船能否同时入镜，还要比较船长与拍摄宽度。`
        )
      ),
    }
  }

  {
    // The pointer is at the cabin centre. The drawing of the cage is symbolic.
    function shaft() {
      return crisp(
        r(28, 8, 72, 188, '#113144') +
          r(32, 11, 64, 181, '#345665') +
          r(44, 10, 40, 184, '#132d42') +
          rep(
            9,
            (j) =>
              r(29, 14 + j * 20, 70, 4, '#234253') +
              r(30, 14 + j * 20, 68, 1, '#72908e') +
              r(33, 18 + j * 20, 6, 3, honey) +
              r(88, 18 + j * 20, 6, 3, sun)
          ) +
          rep(2, (j) => r(40 + 44 * j, 9, 4, 186, edge) + r(40 + 44 * j, 9, 2, 186, '#a7cbd1')) +
          r(63, 9, 2, 178, '#86979b') +
          r(34, 190, 59, 3, ink) +
          rep(7, (i) => r(35 + i * 8, 190, 4, 3, honey))
      )
    }
    function cabin(y, ghost = false) {
      return tint(
        ghost ? 0.45 : 1,
        g(
          64,
          y,
          crisp(
            r(-18, -13, 36, 26, ink) +
              r(-16, -12, 32, 22, honey) +
              r(-14, -9, 28, 16, ink) +
              r(-12, -7, 10, 11, blue) +
              r(2, -7, 10, 11, blue) +
              r(-11, -6, 8, 4, '#95e4e0') +
              r(3, -6, 8, 4, '#95e4e0') +
              r(-16, 9, 32, 2, orange) +
              r(-16, -12, 32, 2, sun) +
              r(16, -2, 4, 4, white) +
              f('M-20 -5 V5 L-28 0Z', white)
          )
        )
      )
    }
    const mark = (n, y, c = ink) => t(23, y + 5, fmt(n), c, 14, 'end') + l(27, y, 36, y, c, 1.6)
    function below(done) {
      const { X, Y, axes, point, trace } = graph({
        x1: 3,
        y0: -8,
        y1: 0,
        xt: [0, 1, 2, 3],
        yt: [-8, -6, -4, -2, 0],
        yname: 'x (m)',
        left: 147,
        top: 51,
        bottom: 163,
      })
      return pane(
        done
          ? '位置从负 8 米增加到负 2 米，升降笼向上匀速运动。'
          : '向上为正，地面为零。位置图线是一条从零秒负 8 米到三秒负 2 米的直线。',
        shaft() +
          mark(0, Y(0)) +
          mark(-8, Y(-8)) +
          mark(-2, Y(-2)) +
          cabin(Y(-8), true) +
          cabin(Y(-2)) +
          axes +
          trace(
            [
              [0, -8],
              [3, -2],
            ],
            brick
          ) +
          point(3, -2) +
          (done
            ? arrow(92, 157, 92, 87, sun, 2.5) +
              dash(X(3), Y(-8), X(3), Y(-2), teal) +
              label(255, 137, '升高 6 m', teal, 15)
            : t(249, 21, '地面为零点', gray, 14)),
        207
      )
    }
    const motion = ([i, j]) => {
      const time = j + 1,
        a = -i
      return { time, a, v: 6 + a * time, x: 6 * time + (a * time ** 2) / 2 }
    }
    function lift(v, done) {
      const { time, a, v: speed, x } = motion(v)
      const level = (x) => 174 - 5.8 * x
      const { X, Y, axes, trace, point, fill } = graph({
        x1: 4,
        y0: -6,
        y1: 6,
        xt: [0, 1, 2, 3, 4],
        yt: [-6, -3, 0, 3, 6],
        left: 147,
        top: 42,
        bottom: 164,
      })
      return pane(
        `指令持续 ${time} 秒，速度从每秒正 6 米变为每秒 ${speed} 米。左边白尖指示升降笼的位置，红线标记 9 米。`,
        shaft() +
          mark(0, level(0)) +
          mark(24, level(24)) +
          r(28, level(9) - 2, 72, 4, '#ed8050') +
          mark(9, level(9), brick) +
          cabin(level(x)) +
          t(16, 20, 'm', ink, 14) +
          (done
            ? fill(
                [
                  [0, 0],
                  [0, 6],
                  [3, 0],
                ],
                '#f9d799'
              )
            : '') +
          axes +
          trace(
            [
              [0, 6],
              [time, speed],
            ],
            brick
          ) +
          point(time, speed) +
          dash(X(time), Y(speed), X(time), 164, gray, 1.3) +
          (done ? label(187, 97, '9 m', brick, 16) : '') +
          t(246, 21, `a = ${fmt(a)} m/s²`, teal, 15),
        205
      )
    }
    function last(done) {
      const { X, Y, axes, trace, point, fill } = graph({
        x1: 4,
        y0: -2,
        y1: 6,
        xt: [0, 1, 2, 3, 4],
        yt: [-2, 0, 2, 4, 6],
      })
      return pane(
        done
          ? '第 4 秒内速度由零变为负 2 米每秒，向下走 1 米。'
          : '速度从第 0 秒正 6 米每秒匀变到第 4 秒负 2 米每秒。',
        r(X(3), 39, X(4) - X(3), 123, lilac) +
          (done
            ? fill(
                [
                  [3, 0],
                  [4, 0],
                  [4, -2],
                ],
                peach
              )
            : '') +
          axes +
          trace(
            [
              [0, 6],
              [4, -2],
            ],
            teal
          ) +
          trace(
            [
              [3, 0],
              [4, -2],
            ],
            brick
          ) +
          point(3, 0) +
          point(4, -2) +
          label(220, 20, '只看最后 1 s', plum, 15) +
          (done ? label(218, 159, '−1 m', brick, 15) : t(269, 85, '方向？', plum, 14))
      )
    }
    function proof(i, done) {
      if (i === 2) {
        const { X, Y, axes, point } = graph({
          x1: 3,
          y1: 6,
          xt: [0, 1, 2, 3],
          yt: [0, 2, 4, 6],
          yname: 'x (m)',
        })
        return pane(
          done
            ? '位置曲线在第 2 秒末斜率为零，位置为正 2 米。'
            : '位置图的起点为正 6 米，到第 1 秒末降为正 3 米。请补全曲线。',
          axes +
            curve((z) => [X(z), Y((z - 2) ** 2 + 2)], 0, done ? 3 : 1, blue, 3) +
            point(0, 6, blue) +
            (done
              ? l(X(1.35), Y(2), X(2.65), Y(2), brick, 2.4) +
                point(2, 2) +
                point(3, 3, blue) +
                label(210, 81, '此处切线水平', brick, 15) +
                arrow(217, 89, X(2), Y(2) - 5, brick, 1.5)
              : t(231, 100, '后面怎么画？', blue, 16))
        )
      }
      const { X, Y, axes, trace, fill, point } = graph({
        x1: 3,
        y0: -4,
        y1: 2,
        xt: [0, 1, 2, 3],
        yt: [-4, -2, 0, 2],
      })
      const area =
        i && done
          ? fill(
              [
                [0, 0],
                [0, -4],
                [2, 0],
              ],
              '#b9ddd9'
            ) +
            fill(
              [
                [2, 0],
                [3, 0],
                [3, 2],
              ],
              '#fbd796'
            )
          : ''
      return pane(
        (i ? '计算速度图线与时间轴之间的面积。' : '求速度图线的斜率。') +
          (done
            ? i
              ? '下方负 4 米，上方正 1 米，合位移负 3 米。'
              : '3 秒内速度变化量是正 6 米每秒。'
            : '速度由负 4 米每秒均匀增加到正 2 米每秒。'),
        area +
          axes +
          trace(
            [
              [0, -4],
              [3, 2],
            ],
            blue
          ) +
          point(0, -4, blue) +
          point(3, 2, blue) +
          (done && !i
            ? arrow(X(0), Y(-4), X(3), Y(-4), teal, 2.3) +
              arrow(X(3), Y(-4), X(3), Y(2), brick, 2.3) +
              label(165, 153, '3 s', teal, 14) +
              label(291, 121, '+6 m/s', brick, 14, 'end')
            : i
              ? point(2, 0) +
                label(180, 22, '按时间轴分成两段', teal, 15) +
                (done ? label(93, 107, '−4 m', teal, 15) + label(273, 71, '+1 m', brick, 15) : '')
              : label(150, 56, '求斜率', blue, 15))
      )
    }
    function approach(i, done) {
      const gap = i === 2 ? 1.5 : 3
      if (i === 2 && done) {
        const { X, Y, axes, point } = graph({
          x1: 4,
          y0: -0.5,
          y1: 1.5,
          xt: [0, 1, 2, 3, 4],
          yt: [-0.5, 0, 0.5, 1, 1.5],
          yname: '乙位置 − 甲位置 (m)',
        })
        return pane(
          '乙车位置减去甲车位置，在第 1 秒和第 3 秒末两次变为零。',
          axes +
            curve((z) => [X(z), Y(gap - 2 * z + 0.5 * z * z)], 0, 4, teal, 2.7) +
            point(1, 0) +
            point(3, 0) +
            label(173, 74, '两次并排', brick, 16)
        )
      }
      const { X, Y, axes, point, trace, fill } = graph({
        x1: 4,
        y1: 6,
        xt: [0, 1, 2, 3, 4],
        yt: [0, 2, 4, 6],
      })
      return pane(
        `起初乙在甲前方 ${gap} 米。甲速度从每秒 6 米匀减到 2 米，乙保持每秒 4 米。` +
          (done ? (i ? '两秒前甲多走了 2 米，最近仍差 1 米。' : '第 2 秒末两车速度相同。') : ''),
        (i && done
          ? fill(
              [
                [0, 6],
                [2, 4],
                [0, 4],
              ],
              '#ffda9f'
            )
          : '') +
          axes +
          trace(
            [
              [0, 6],
              [4, 2],
            ],
            brick
          ) +
          trace(
            [
              [0, 4],
              [4, 4],
            ],
            teal,
            2.5,
            '7 3'
          ) +
          label(103, 45, '甲', brick, 15) +
          label(266, 70, '乙', teal, 15) +
          t(218, 20, `初始间隔 ${gap} m`, ink, 15) +
          (i || done
            ? point(2, 4, plum) +
              dash(X(2), Y(4), X(2), Y(0), plum, 1.4) +
              label(228, 141, i === 1 && done ? '最近还差 1 m' : '第 2 秒末同速', plum, 15)
            : '') +
          (i === 1 && done ? label(77, 74, '2 m', ink, 14) : '')
      )
    }

    islandMissions['P01-2'] = {
      title: '海崖升降井',
      crew: 'belt',
      brief: '给升降笼设一段减速指令，停准对接层。',
      intro: '崖下的升降井换了记录器。值班员保留了两张曲线图，先认出纵轴的量，才能给电机写指令。',
      observe: site(
        '在零点下面，正往哪儿走',
        '地面是位置零点，取向上为正。图上纵轴记录升降笼的位置，左边淡色笼表示出发处。',
        (_, done) => below(done),
        pick(
          '记录的三秒内，升降笼怎样运动？',
          ['匀速上升', '匀速下降', '上升得越来越快'],
          [
            '位置随时间均匀增加，图线斜率为正常量。',
            '位置为负只说明笼子在地面下。看相邻两次位置的变化。',
            '每秒增加的位置相同，速度有没有变大？',
          ],
          [
            '把时间拨到第一秒末，笼子离地面更近还是更远？',
            '位置图线越陡，单位时间内位置变化越大。沿直线段比较各处的斜率。',
          ],
          String.raw`位置从 $-8\,\mathrm m$ 变到 $-2\,\mathrm m$，位移是 $+6\,\mathrm m$。用位移除以时间得到速度 $+2\,\mathrm{m/s}$。位置为负和速度为正可以同时发生。`
        )
      ),
      operate: lab(
        '让白尖停在红线处',
        String.raw`从井内零刻度处开始计时，初速度向上，大小 $6\,\mathrm{m/s}$。向上为正。指令结束前，电机保持所选加速度，即使途中速度降到零也不切换。`,
        {
          goal: String.raw`指令结束时，升降笼要恰好停在 $9\,\mathrm m$ 处。右图记录速度。`,
          controls: [
            { name: '加速度', labels: ['0', '−1 m/s²', '−2 m/s²', '−3 m/s²'], start: 1 },
            { name: '持续时间', labels: ['1 s', '2 s', '3 s', '4 s'], start: 1 },
          ],
          picture: lift,
          meters: (v) => [
            ['初速度', '+6 m/s'],
            ['末速度', sign(motion(v).v) + ' m/s'],
          ],
          check: (v) => {
            const { v: speed, x } = motion(v)
            if (speed > 0) return '指令结束时还在上升。看看速度图线何时能降到时间轴。'
            if (speed < 0) return '图线穿过了时间轴，升降笼已经折返。缩短指令或减小加速度的大小。'
            return x === 9 ? true : '停住了，但停得太低。想让它停下前多走一段，可以怎样改变减速时间？'
          },
          hints: [
            '停住意味着末速度为零。先让速度线的终点落在时间轴上。',
            '速度均匀降到零，平均速度等于初速度的一半。',
            String.raw`在减速段用 $9\,\mathrm m=\tfrac12 v_0 t$ 求时间，再用 $a=(0-v_0)/t$。`,
          ],
          pass: '3 秒内从每秒上升 6 米匀减到零，平均每秒上升 3 米。图中三角形的面积正是 9 米。',
          submit: '执行指令',
        }
      ),
      discover: site(
        '速度线穿过时间轴',
        String.raw`把 $-2\,\mathrm{m/s^2}$ 的指令延长到 $4\,\mathrm s$。速度线穿过了时间轴，最后一秒发生了什么？`,
        (_, done) => last(done),
        pick(
          String.raw`第 $3$ 秒末到第 $4$ 秒末，升降笼怎么走？`,
          ['向下，速率从零增大', '向上，速率仍在减小', '停在原处不动'],
          [
            '速度变成负值，且离零越来越远。',
            '最后一段图线在时间轴下方，负速度对应哪个方向？',
            '速度只有一个瞬间为零。若一直停住，速度线应贴着哪条轴？',
          ],
          ['先用速度的符号确定方向。', '速率是速度的大小。纵坐标从零走到负数，绝对值如何变化？'],
          String.raw`最后一秒内 $v$ 与 $a$ 都为负，向下越走越快。这段平均速度为 $-1\,\mathrm{m/s}$，升降笼从 $9\,\mathrm m$ 处退到 $8\,\mathrm m$ 处。`
        )
      ),
      derive: site(
        '斜率、面积和转向',
        String.raw`另一次记录中，升降笼初位置为 $+6\,\mathrm m$，速度在 $3\,\mathrm s$ 内从 $-4\,\mathrm{m/s}$ 均匀变为 $+2\,\mathrm{m/s}$。向上为正。`,
        proof,
        ask(
          '这段时间内的加速度是多少？',
          2,
          'm/s²',
          '要用速度的变化量。拿两个速率直接相减会漏掉方向改变的部分。',
          [
            '竖直读出末速度、初速度，保留正负号。',
            String.raw`$a=\dfrac{\Delta v}{\Delta t}$。图线向右上方倾斜，斜率的符号是什么？`,
          ],
          String.raw`$\Delta v=[2-(-4)]\,\mathrm{m/s}=+6\,\mathrm{m/s}$。每秒速度增加 $2\,\mathrm{m/s}$，所以 $a=+2\,\mathrm{m/s^2}$。前两秒虽在下降，加速度仍向上。`
        ),
        ask(
          '三秒内的位移是多少？',
          -3,
          'm',
          '每段的位移要带符号，也别把末位置当成位移。',
          [
            '先找速度为零的时刻，分别算向下和向上走过的距离。',
            '匀变速的一段，用两端速度的平均值乘时间，等于速度线和时间轴之间的有向面积。',
            String.raw`时间轴下方取负，上方取正。先算 $-\tfrac12\times 2\times 4$，再加上回升段的面积。`,
          ],
          String.raw`前两秒平均速度是 $-2\,\mathrm{m/s}$，位移为 $-4\,\mathrm m$。最后一秒回升 $1\,\mathrm m$，合位移为 $-3\,\mathrm m$，路程为 $5\,\mathrm m$。一般地，把时间切成很短的小段，累加每小段的 $v\Delta t$，就是图线与时间轴之间的有向面积。`
        ),
        pick(
          String.raw`改画位置图。第 $2$ 秒末的点应有什么特征？`,
          [
            String.raw`位置为 $2\,\mathrm m$，切线水平`,
            String.raw`位置为零，切线水平`,
            '位置最低，图线斜率也最小',
          ],
          [
            '从正 6 米下降 4 米，恰在此时改变方向。',
            '速度降到零只能确定切线斜率，不能替你确定位置。',
            '斜率从负值开始一直增大。位置最低的时候，斜率刚好经过零。',
          ],
          ['位置图的纵坐标是初位置加位移。', '位置图线某一点的切线斜率表示该时刻的速度。'],
          String.raw`$x=6\,\mathrm m-4\,\mathrm m=2\,\mathrm m$。速度先负后正，位置先减小再增大。在最低点速度为零，但加速度仍为正。`
        )
      ),
      guide: site(
        '同速那一刻，两车并排吗',
        String.raw`两辆检修车沿平行直轨同向行驶。开始时乙在甲前方 $3\,\mathrm m$。速度图线为直线段，两车可以并排通过。`,
        approach,
        pick(
          '两条速度线的交点能直接告诉你什么？',
          ['两车此刻速度相同', '两车此刻位置相同', '两车此刻加速度相同'],
          [
            '交点的两个坐标分别是共同的时刻和速度。',
            '若要由交点断定位置相同，纵轴该记录什么？',
            '看交点两侧，两条直线的斜率相同吗？',
          ],
          ['分别读横轴和纵轴的物理量。', '速度图线的高度表示速度，倾斜程度反映速度的变化率。'],
          String.raw`第 $2$ 秒末两车同速。此前甲快，间距减小。此后乙快，若甲还没追上，间距就会增大。是否并排要检查初始间隔和两车的位移差。`
        ),
        ask(
          '这四秒内，两车沿轨道方向的最小间隔是多少？',
          1,
          'm',
          '甲比乙多走的距离是消除的间隔。先判断这段距离够不够追上。',
          ['先求从开始到同速，甲比乙多走了多远。', '两条速度线之间的三角形面积，等于这一段两车的位移差。'],
          String.raw`前 $2\,\mathrm s$ 内，甲多走 $\tfrac12\times2\times2=2$ 米，仍落后 $1\,\mathrm m$。此后甲比乙慢，故这个间隔最小。`
        ),
        pick(
          String.raw`若初始间隔改为 $1.5\,\mathrm m$，速度图不变，四秒内有几次并排？`,
          ['两次', '仅一次', '没有并排'],
          [
            '同速前甲先赶上乙，之后乙又追回来。',
            '同速之后，原本领先的车还能保持领先吗？',
            '同速前消除的间隔已超过了新的初始间隔。',
          ],
          [
            '分别考虑同速前后两段，谁比谁多走？',
            '把乙的位置减去甲的位置。只要这个差从正变负或从负变正，中间就有一次并排。',
          ],
          String.raw`位置差从 $+1.5\,\mathrm m$ 减到 $-0.5\,\mathrm m$，又增回 $+1.5\,\mathrm m$。两段各过零一次。用图线面积列式，取国际单位制，$1.5-2t+0.5t^2=0$，得到 $t=1\,\mathrm s$ 或 $3\,\mathrm s$。`
        )
      ),
    }
  }

  {
    // Distances are in centimetres in the recorder, times in seconds.
    // Numbering progresses in time even though a real tape moves past a fixed pin.
    function paper(y, h = 32) {
      return crisp(
        r(8, y - h / 2, 344, h, '#b49b70') +
          r(8, y - h / 2 + 1, 344, h - 2, '#fff4d5') +
          rep(
            34,
            (i) =>
              r(14 + i * 10, y - h / 2 + 3, 4, 2, '#d4bb87') + r(14 + i * 10, y + h / 2 - 5, 4, 2, '#d4bb87')
          )
      )
    }
    function pin(x, y, major = true, c = ink) {
      return major ? o(x, y, 4, c, ivory, 1.05) : dot(x, y, 1.8, gray)
    }
    function timer(done) {
      const points = [30, 60, 105, 165, 240, 330]
      return pane(
        done
          ? '相邻点间都是五十分之一秒，后面的间隔内小车走得更远。'
          : '计时器稳定地每秒打 50 个点。纸带沿时间顺序展开，相邻点越来越远。',
        r(0, 0, 360, 100, '#e3efea') +
          panel(16, 47, 104, 39, 'slate') +
          panel(27, 22, 51, 28, 'jade') +
          crisp(
            r(86, 13, 20, 55, ink) +
              r(89, 15, 14, 51, edge) +
              r(73, 12, 64, 11, ink) +
              r(75, 14, 60, 3, mint) +
              r(116, 21, 14, 27, ink) +
              r(118, 22, 10, 21, honey) +
              r(122, 47, 3, 12, ink) +
              r(16, 60, 142, 6, '#fcf4ca') +
              r(143, 48, 4, 32, edge) +
              rep(5, (i) => r(32 + i * 8, 26, 4, 19, '#df8b46'))
          ) +
          t(244, 29, '连续打点', ink, 16) +
          t(244, 55, '50 Hz', teal, 20) +
          arrow(180, 75, 309, 75, teal, 2.4) +
          paper(129) +
          points.map((x) => pin(x, 129)).join('') +
          (done
            ? rep(
                5,
                (i) =>
                  dim(points[i], 156, points[i + 1], 156, teal) +
                  t((points[i] + points[i + 1]) / 2, 177, 'T', teal, 15)
              ) + t(180, 201, '每段 T = 0.02 s', ink, 15)
            : t(180, 177, '按先后顺序排开的小点', gray, 15)),
        214
      )
    }
    const run = ([i, a]) => {
      const u = (i + 2) / 10
      const pos = (k) => 5 * u * k + (a * k * k) / 8
      const s = (n) => pos(2 * n) - pos(2 * n - 2)
      return { pos, s, u, a }
    }
    const sample = run([1, 3])
    function imprint(m, y, c, details = false) {
      const X = (i) => 24 + m.pos(i) * 9.4
      return (
        paper(y) +
        rep(7, (i) => pin(X(i), y, i % 2 === 0, c)) +
        (details
          ? rep(3, (i) => {
              const a = X(2 * i),
                b = X(2 * i + 2)
              return dim(a, y - 25, b, y - 25, c) + t((a + b) / 2, y - 31, fmt(m.s(i + 1)), c, 14)
            })
          : '')
      )
    }
    function recorder(v, done) {
      const m = run(v)
      return pane(
        `样带连续三段的点距为 4.5、7.5、10.5 厘米。试带三段依次为 ${[1, 2, 3].map((i) => fmt(m.s(i))).join('、')} 厘米。`,
        t(18, 20, '样带 · 相邻大点的间距 (cm)', ink, 15, 'start') +
          imprint(sample, 75, teal, true) +
          label(333, 115, '试带', brick, 15, 'end') +
          imprint(m, 143, brick) +
          rep(4, (i) =>
            dash(
              24 + sample.pos(i * 2) * 9.4,
              80,
              24 + sample.pos(i * 2) * 9.4,
              162,
              done ? teal : gray,
              1.35,
              '3 4'
            )
          ) +
          rule((x) => 24 + x * 9.4, 170, 0, 34, 1, [0, 5, 10, 15, 20, 25, 30]) +
          t(339, 193, 'cm', ink, 13) +
          (done ? t(180, 215, '间距每次增加 3 cm', teal, 15) : ''),
        228
      )
    }
    function gaps(done) {
      function row(u, y) {
        const vals = [0, u, 2 * u + 2, 3 * u + 6]
        const X = (i) => 34 + 13.7 * vals[i]
        return (
          paper(y) +
          rep(4, (i) => pin(X(i), y, true, teal)) +
          rep(
            3,
            (i) =>
              dim(X(i), y - 24, X(i + 1), y - 24, gray) +
              t((X(i) + X(i + 1)) / 2, y - 31, fmt(u + 2 * i), ink, 15)
          ) +
          (done ? rep(2, (i) => label(X(i + 1), y + 28, '+2', brick, 14)) : '')
        )
      }
      return pane(
        done
          ? '两条纸带的相邻等时位移都相差 2 厘米。'
          : '两条纸带计数周期相同，甲各段位移为 3、5、7 厘米，乙各段为 5、7、9 厘米。',
        t(180, 22, '相邻计数点的间距 (cm)', ink, 15) +
          row(3, 76) +
          row(5, 165) +
          label(18, 81, '甲', teal, 15) +
          label(18, 170, '乙', teal, 15),
        206
      )
    }
    function midpoint(done) {
      const { axes, X, Y, trace, point } = graph({ x1: 2, y1: 6, xt: [0, 1, 2], yt: [0, 2, 4, 6] })
      return pane(
        done
          ? '两秒内的平均速度与第 1 秒末的瞬时速度均为每秒 4 米。'
          : '速度在两秒内从每秒 2 米均匀增加到每秒 6 米。',
        (done
          ? r(X(0), Y(4), X(2) - X(0), Y(0) - Y(4), '#d2eee4') +
            f(`M${X(0)} ${Y(2)}V${Y(4)}H${X(1)}Z`, '#f9da95') +
            f(`M${X(1)} ${Y(4)}H${X(2)}V${Y(6)}Z`, '#f9da95')
          : '') +
          axes +
          trace(
            [
              [0, 2],
              [2, 6],
            ],
            brick
          ) +
          (done
            ? dash(X(0), Y(4), X(2), Y(4), teal, 2.2) +
              point(1, 4) +
              label(187, 20, '两块黄色三角形等大', teal, 15)
            : label(150, 57, '哪一刻等于平均速度？', blue, 14))
      )
    }
    function adjacent(done) {
      const { X, Y, axes, trace, point, fill } = graph({
        x1: 2,
        y1: 5,
        xt: [0, 1, 2],
        yt: [0, 1, 2, 3, 4, 5],
      })
      return pane(
        done
          ? '两个一秒时段的中点也相距一秒，速度相差两米每秒。'
          : '每段时长一秒，比较这两段的位移差与加速度的关系。',
        fill(
          [
            [0, 0],
            [0, 1],
            [1, 3],
            [1, 0],
          ],
          '#d2eee4'
        ) +
          fill(
            [
              [1, 0],
              [1, 3],
              [2, 5],
              [2, 0],
            ],
            '#ffdfa4'
          ) +
          axes +
          trace(
            [
              [0, 1],
              [2, 5],
            ],
            brick
          ) +
          l(X(1), Y(0), X(1), Y(3), ink, 1.6) +
          label(X(0.5), 152, '前段', ink, 14) +
          label(X(1.5), 152, '后段', ink, 14) +
          (done
            ? point(0.5, 2) +
              point(1.5, 4) +
              dash(X(0.5), Y(2), X(1.5), Y(2), teal, 1.6) +
              arrow(X(1.5), Y(2), X(1.5), Y(4), teal, 2) +
              label(185, 22, '比较两段的中点速度', teal, 15)
            : label(130, 56, '每段都是 1 s', blue, 14))
      )
    }
    function gate(done) {
      const X = (n) => 38 + n * 9
      return pane(
        done
          ? '以初速度每秒 0.30 米、加速度每二次方秒 10 米为例，前 20 毫秒挡片仅前进 8 毫米。'
          : '挡光片宽 20 毫米，遮光共 40 毫秒。小车向右加速。',
        t(179, 20, done ? '举例 · 初速 0.30 m/s，加速度 10 m/s²' : '挡片前沿的位置', ink, 15) +
          rep(3, (i) => {
            const y = 56 + 38 * i,
              x = X([0, 8, 20][i])
            return (
              r(31, y - 7, 193, 13, line) +
              (i === 1 && !done
                ? label(125, y + 5, '时间中点？', gray, 14)
                : crisp(r(x - 6, y - 10, 12, 20, ink) + r(x - 4, y - 8, 8, 16, i === 1 ? honey : mint))) +
              t(252, y + 5, [0, 20, 40][i] + ' ms', i === 1 ? brick : ink, 15, 'start')
            )
          }) +
          dash(X(0), 70, X(0), 152, gray) +
          dash(X(20), 140, X(20), 152, gray) +
          (done ? dash(X(8), 102, X(8), 152, brick) : '') +
          rule(X, 152, 0, 20, 2, done ? [0, 8, 10, 20] : [0, 10, 20]) +
          t(246, 173, 'mm', ink, 14) +
          t(177, 197, '0 为刚开始遮光时的位置', gray, 14),
        209
      )
    }
    const lengths = [2.15, 3.62, 5.03, 6.49, 7.9, 9.37]
    const L = (n) => lengths.slice(0, n).reduce((a, b) => a + b, 0)
    function record(i, done) {
      if (!i) {
        // Each complete A–B or B–C interval contains three equal clock periods.
        const X = (j) => 32 + (j * 0.04 * 0.12 + 0.5 * (j * 0.04) ** 2) * 5100
        return pane(
          done
            ? 'A 到 B 共有三段，每段 0.04 秒，总计 0.12 秒。'
            : '放大纸带上的 A、B、C。相邻两个大点间还有两个小点。',
          t(180, 25, '局部放大 · 25 Hz', ink, 16) +
            paper(94, 43) +
            rep(7, (j) => pin(X(j), 94, j % 3 === 0, j < 4 ? brick : teal)) +
            rep(3, (j) => label(X(j * 3), 64, 'ABC'[j], ink, 15)) +
            (done
              ? rep(
                  3,
                  (j) => dim(X(j), 128, X(j + 1), 128, brick) + t((X(j) + X(j + 1)) / 2, 151, 'T', brick, 15)
                ) + t(180, 186, '3 个周期 · 每周期 0.04 s', teal, 15)
              : t(180, 159, 'A 到 B 跨过几个周期？', gray, 16))
        )
      }
      const X = (n) => 25 + 9 * L(n)
      return pane(
        i === 1
          ? done
            ? '从 C 到 E 的时间中点就是 D，位移为 11.52 厘米。'
            : 'A 到 G 连续六段，D 在 C、E 的时间中点。'
          : done
            ? 'A 到 D 与 D 到 G 时长均为 0.36 秒，位移相差 12.96 厘米。'
            : 'A 到 D 长 10.80 厘米，D 到 G 长 23.76 厘米。',
        t(180, 21, '只标出计数点', ink, 15) +
          paper(69) +
          rep(
            7,
            (n) => pin(X(n), 69, true, i === 1 && n === 3 ? brick : teal) + t(X(n), 49, 'ABCDEFG'[n], ink, 14)
          ) +
          (i === 1
            ? dim(X(2), 95, X(3), 95, teal) +
              dim(X(3), 95, X(4), 95, brick) +
              t((X(2) + X(3)) / 2, 114, '5.03', teal, 14) +
              t((X(3) + X(4)) / 2, 114, '6.49', brick, 14) +
              t(190, 115, 'cm', ink, 14) +
              (done
                ? dim(X(2), 135, X(4), 135, brick) +
                  label(101, 155, '11.52 cm', brick, 15) +
                  label(229, 154, '用时 0.24 s', ink, 15)
                : '') +
              t(180, 188, '求 D 点速度', gray, 15)
            : dim(X(0), 96, X(3), 96, teal) +
              dim(X(3), 96, X(6), 96, brick) +
              t((X(0) + X(3)) / 2, 118, '10.80 cm', teal, 14) +
              t((X(3) + X(6)) / 2, 118, '23.76 cm', brick, 14) +
              r(28, 141, 152, 9, mint) +
              r(180, 141, 152, 9, peach) +
              rep(7, (n) => l(28 + (n * 152) / 3, 138, 28 + (n * 152) / 3, 153, ink, 1.3)) +
              t(104, 174, '0.36 s', teal, 15) +
              t(256, 174, '0.36 s', brick, 15) +
              (done ? t(180, 199, '位移相差 12.96 cm', brick, 15) : '')),
        210
      )
    }
    islandMissions['P02-1'] = {
      title: '星点记录室',
      crew: 'belt',
      brief: '调起步速度和加速度，让试带印迹重合。',
      intro: '轨道车控制器进了水，只留下完好的纸带。修好打点器后，可以用点迹还原控制器的起步设定。',
      observe: site(
        '打点器留下的空白',
        String.raw`打点器以 $50\,\mathrm{Hz}$ 稳定工作，没有漏点。小车沿直线单向运动，图中各点按打点先后从左到右排开。`,
        (_, done) => timer(done),
        pick(
          '相邻的点越隔越远，说明什么？',
          ['相同时间内小车走得越来越远', '每隔更长的时间才打出一个点', '仅凭点距增大，就能断定加速度恒定'],
          [
            '打点器每次等候的时间一样。空白越长，这段时间内的平均速率就越大。',
            '频率稳定，两个连续原始点的间隔时长不随车速变。',
            '每段走得更多，增量就一定相等吗？',
          ],
          ['分清打点节奏和纸带移动的快慢。', String.raw`频率为 $f$ 时，打出连续两个点的时间间隔是 $1/f$。`],
          String.raw`每隔 $0.02\,\mathrm s$ 打一个点。要进一步检验加速度是否近似恒定，可以看相邻等时位移之差是否近似相等。`
        )
      ),
      operate: lab(
        '复原三段点距',
        String.raw`试带按 $20\,\mathrm{Hz}$ 连续打点。每两个大点之间另有一个小点。第一个大点为计时起点，车此后做匀变速直线运动。`,
        {
          goal: '让试带的四个大点都对准样带。两条带的第一个点已经对齐。',
          controls: [
            { name: '起点速度', labels: ['0.2 m/s', '0.3 m/s', '0.4 m/s', '0.5 m/s'] },
            { name: '加速度', labels: ['0', '1 m/s²', '2 m/s²', '3 m/s²', '4 m/s²'], start: 1 },
          ],
          picture: recorder,
          meters: (v) => [
            ['第一段位移', fmt(run(v).s(1)) + ' cm'],
            ['第二段位移', fmt(run(v).s(2)) + ' cm'],
          ],
          check: (v) => {
            const m = run(v)
            if (m.a !== 3)
              return (
                '试带的相邻点距增加得' +
                (m.a > 3 ? '太快' : '太慢') +
                '。固定读数，只换起点速度，看它能不能改变这个增量。'
              )
            return m.u === sample.u
              ? true
              : '现在每段都比上一段多走 3 cm。保持加速度，试着把第一段调' + (m.u > sample.u ? '短。' : '长。')
          },
          hints: [
            '先比较第二段比第一段长多少。再检查第一段本身。',
            '两个大点之间跨两个打点周期，所以每段用时 0.1 s。',
            String.raw`记每段用时为 $T$。相邻等时位移差为 $aT^2$，首段长度是 $v_0T+\tfrac12 aT^2$。统一用米和秒。`,
          ],
          submit: '叠合纸带',
          pass: '每 0.1 s 多走 3 cm，对应加速度 3 m/s²。第一段共走 4.5 cm，其中 3 cm 来自起点速度。',
        }
      ),
      discover: site(
        '初速度变了，点距差呢',
        '甲、乙都是向右做匀加速直线运动的小车。两条纸带上，相邻计数点的时间间隔都相同。',
        (_, done) => gaps(done),
        pick(
          '比较甲、乙两车的加速度，怎样判断？',
          ['一样大', '乙更大，因为乙每一段走得更多', '甲更大，因为甲第一段更短'],
          [
            '比较相邻两段的位移增量，都增加了 2 cm。',
            '同样时间内走得多，可能只是出发时速度大。',
            '出发得慢不代表速度增加得更快。比较连续两段的变化。',
          ],
          [
            '把每条记录的第二段减去第一段。',
            '相邻各段时长相等，比较位移差就是比较两个相邻时段平均速度的变化。',
          ],
          String.raw`若每段持续 $T$ 秒，两车每相邻两段的平均速度都相差 $0.02/T$ 米每秒。它们用相同的时间增加了同样多的速度，因而加速度相同。`
        )
      ),
      derive: site(
        '从平均速度走到点距差',
        '小车沿直线匀加速。先读两段速度图线，再看只有一段遮光记录的光电门。',
        frame([midpoint, adjacent, gate]),
        ask(
          String.raw`第一张图里，全程平均速度等于第 $1$ 秒末的速度。这个速度是多少？`,
          4,
          'm/s',
          '匀变速的一段，短时内的速度读数按等量改变。看全段的中间时刻。',
          ['横轴中点对应竖直高度，读出速度。', '用速度图线和时间轴围成的梯形面积除以总时间。'],
          String.raw`梯形的面积除以底边时长，得到两端速度的平均值 $\bar v=(v_0+v_1)/2$。速度随时间线性变化，这正是时间中点的速度。把黄色三角形从右上移到左侧，面积不变。`
        ),
        pick(
          String.raw`第二张图的两段都是 $1\,\mathrm s$。推广到每段都是 $T$，后段位移减前段位移等于什么？`,
          [String.raw`$aT^2$`, String.raw`$aT$`, String.raw`$2aT^2$`],
          [
            '两个中点相距一个时段。先比较速度，再把速度差乘以一段时间。',
            '加速度乘时间的单位是速度。还要怎样才能得到位移？',
            '从第一段的中点走到第二段的中点，究竟经过几段完整的时间？',
          ],
          [
            '把每段等效为以时间中点的速度做匀速运动。',
            '两个时间中点相隔一个 T。两个中点速度相差多少？',
            String.raw`设两个中点速度是 $v_1,v_2$。用 $\Delta x=(v_2-v_1)T$。`,
          ],
          String.raw`$v_2-v_1=aT$，故 $x_2-x_1=aT^2$。如果一段跨了多个打点周期，$T$ 必须用这一整段的时间。两段不等时，就要分别计算平均速度。`
        ),
        pick(
          String.raw`宽 $20\,\mathrm{mm}$ 的挡片通过光电门，遮光 $40\,\mathrm{ms}$。忽略光束宽度，用挡片宽度除以遮光时间，精确等于哪一时刻的速度？`,
          ['遮光时间过半时', '挡片恰好通过一半宽度时', '刚开始遮光时'],
          [
            '求得的是遮光段平均速度，匀变速时等于时间中点的瞬时速度。',
            '前半段时间运动较慢，走过的距离会小于一半。',
            '刚开始遮光时速度还小于遮光段平均速度。',
          ],
          ['先确定宽度除以时间给出什么平均量。', '匀加速时，前后两个等长时段内的位移一样吗？'],
          String.raw`这里 $\bar v=0.020/0.040=0.50$ 米每秒。若初速 $0.30\,\mathrm{m/s}$、加速度 $10\,\mathrm{m/s^2}$，前半段只走 $8\,\mathrm{mm}$。常用窄挡片来减小测量这一小段平均速度与指定位置瞬时速度的差别。`
        )
      ),
      guide: site(
        '把六段记录都用上',
        String.raw`匀加速实验中，计时器频率 $25\,\mathrm{Hz}$。A 到 G 是连续的计数点，每两计数点之间另有两个原始点。各段长度以厘米计，末位有读数误差。`,
        record,
        ask(
          '相邻计数点的时间间隔是多少秒？',
          0.12,
          's',
          '从 A 走到 B，每跨过一个空隙才算经过一个打点周期。',
          ['把 A 和 B 之间的两个小点也画出来。', '先求一个打点周期，再乘这段跨过的周期数。'],
          String.raw`四个点围出三个间隔，$T=3/25\,\mathrm s=0.12\,\mathrm s$。给原始点编号时，从零开始数时间间隔。`
        ),
        ask(
          '用紧邻 D 的两段记录，估算小车到达 D 点时的瞬时速度。',
          0.48,
          'm/s',
          'C 到 E 的位移要除以两个计数间隔的总时长。注意把厘米换成米。',
          ['找出以 D 为时间中点的一段。', '把 CD、DE 相加，求这整段的平均速度。'],
          String.raw`$CE=(5.03+6.49)\,\mathrm{cm}=0.1152\,\mathrm m$。时间为 $2T=0.24\,\mathrm s$，得到 $v_D\approx0.48\,\mathrm{m/s}$。`
        ),
        ask(
          '把前三段与后三段分别合并，用图中的两组长度估算加速度。',
          1,
          'm/s²',
          '合并后，一段的持续时间也变了。不要仍用相邻两个计数点的时间间隔。',
          ['把 A 到 D 和 D 到 G 各当作一次完整采样。', '用两大段的位移差除以一大段用时的平方。'],
          String.raw`位移差 $0.2376-0.1080=0.1296$ 米，$\displaystyle a\approx\frac{0.1296}{0.36^2}\,\mathrm{m/s^2}=1\,\mathrm{m/s^2}$。这等价于把第 4、5、6 段分别与第 1、2、3 段作差后取平均，再除以 $3T^2$。较长的间隔也能减小读数误差的相对影响。`
        )
      ),
    }
  }

  {
    const distance = (v, b, lag, t) => {
      const s = Math.max(0, Math.min(t - lag, v / b))
      return v * Math.min(t, lag) + s * (v - (b * s) / 2)
    }
    function roadway(y) {
      return crisp(
        r(0, y, 360, 22, '#264952') +
          r(0, y, 360, 3, '#538983') +
          rep(15, (i) => r(i * 24 + 4, y + 9, 14, 2, '#fbecb2')) +
          r(0, y + 18, 360, 4, '#7d9e97')
      )
    }
    const car = (nose, y, color = 'jade', k = 0.7) => auto(nose - 32 * k, y - 1, color, k)
    function response(done) {
      const { axes, X, Y, trace } = graph({
        x1: 4.5,
        y1: 8,
        xt: [0, 1, 2, 3, 4],
        yt: [0, 4, 8],
        top: 120,
        bottom: 176,
        header: 106,
      })
      return pane(
        done
          ? '从收到信号到开始制动，车以每秒 8 米前进 1 秒，走了 8 米。'
          : '传感器在零时刻发出信号。前一秒速度图线保持在每秒 8 米处。',
        horizon(65) +
          roadway(65) +
          car(105, 65, 'slate') +
          dash(105, 32, 105, 76, brick, 1.5) +
          label(72, 25, '收到信号', ink, 15) +
          (done
            ? car(241, 65) + dim(105, 42, 241, 42, teal) + label(173, 34, '8 m', teal, 15)
            : arrow(127, 52, 246, 52, teal, 2.7) + label(190, 41, '8 m/s', teal, 15)) +
          (done ? r(X(0), Y(8), X(1) - X(0), Y(0) - Y(8), '#ffe1aa') : '') +
          axes +
          trace(
            [
              [0, 8],
              [1, 8],
              [4, 0],
              [4.5, 0],
            ],
            teal
          ) +
          dash(X(1), Y(8), X(1), Y(0), gray) +
          arrow(154, 111, X(1) + 4, Y(8) - 2, brick, 1.5) +
          label(205, 115, '此时才制动', brick, 14),
        211
      )
    }
    const plan = ([j, k]) => {
      const d = 22 + 4 * j,
        b = [2, 3, 4, 6][k],
        end = 0.5 + 12 / b
      return { d, b, end, advance: distance(12, b, 0.5, end) }
    }
    function forecast(v, done) {
      const { d, b, end, advance } = plan(v)
      const edge = 216,
        start = edge - 5.5 * d,
        nose = start + 5.5 * advance
      const { axes, X, Y, trace, point } = graph({
        x1: 7,
        y1: 12,
        xt: [0, 1, 2, 3, 4, 5, 6, 7],
        yt: [0, 6, 12],
        top: 127,
        bottom: 187,
        header: 110,
      })
      return pane(
        `信号灯设在线前 ${d} 米，减速度大小为每二次方秒 ${b} 米。图中为预测的停车位置与速度图。`,
        horizon(72) +
          roadway(72) +
          beacon(start, 62, done) +
          l(start, 60, start, 78, gray, 2.4) +
          dash(start, 27, start, 69, teal, 1.6, '3 3') +
          dim(start, 29, edge, 29, teal) +
          label((start + edge) / 2, 20, `${d} m`, ink, 15) +
          r(edge - 2, 43, 4, 50, '#cc4419') +
          label(edge + 4, 42, '红线', brick, 14, 'start') +
          car(nose, 72, 'ochre', 0.65) +
          f(`M${nose - 5} 82l5 -8l5 8Z`, white) +
          (done ? label(269, 74, '差 2 m', teal, 15) : '') +
          axes +
          trace(
            [
              [0, 12],
              [0.5, 12],
              [end, 0],
              [7, 0],
            ],
            teal
          ) +
          point(0.5, 12) +
          point(end, 0) +
          dash(X(0.5), Y(12), X(0.5), Y(0), brick, 1.5) +
          label(211, 112, '收到信号开始计时', ink, 14),
        219
      )
    }
    function parked(done) {
      const { axes, X, Y, trace, fill, point } = graph({
        x1: 6,
        y1: 12,
        xt: [0, 0.5, 2, 3, 4.5, 6],
        yt: [0, 6, 12],
      })
      return pane(
        done
          ? '停下后图线贴着时间轴，最后 1.5 秒的位移为零。'
          : '起速每秒 12 米，保持半秒后均匀减速，4.5 秒时停车，记录至 6 秒。',
        (done
          ? fill(
              [
                [0, 0],
                [0, 12],
                [0.5, 12],
                [4.5, 0],
              ],
              '#fbd89a'
            )
          : '') +
          axes +
          trace(
            [
              [0, 12],
              [0.5, 12],
              [4.5, 0],
              [6, 0],
            ],
            teal
          ) +
          point(0.5, 12) +
          dash(X(0.5), Y(12), X(0.5), Y(0), brick, 1.35) +
          trace(
            [
              [4.5, 0],
              [6, 0],
            ],
            brick,
            3.1
          ) +
          (done
            ? label(122, 138, '共 30 m', ink, 16) +
              label(274, 121, '0 m', brick, 16) +
              arrow(271, 127, 271, 154, brick, 1.5)
            : label(235, 72, '记录到第 6 秒末', ink, 15))
      )
    }
    function braking(i, done) {
      const { axes, X, Y, trace, fill, point } = graph({
        x1: 6.5,
        y1: 10,
        xt: [0, 0.8, 2, 3.8, 5.8],
        yt: [0, 4, 10],
      })
      if (i === 2) {
        const left = 30,
          k = 1.9
        function trip(j, y) {
          const m = j ? 2 : 1,
            a = left + m * 8 * k,
            b = a + m * m * 25 * k
          return (
            t(24, y - 16, `初速 ${m * 10} m/s`, ink, 15, 'start') +
            r(left, y, 8 * k * m, 15, mint) +
            (done || !j
              ? r(a, y, b - a, 15, peach) +
                l(b, y - 6, b, y + 21, brick, 1.5) +
                t((a + b) / 2, y + 35, m * m * 25 + ' m', brick, 14)
              : label(a + 46, y + 14, '制动段？', brick, 15))
          )
        }
        return pane(
          done
            ? '初速加倍，延时段距离变为两倍，制动段距离变为四倍。'
            : '初速由每秒 10 米提高到每秒 20 米。延时段和匀减速段用两种颜色表示。',
          t(167, 20, '延时段', teal, 14) +
            r(116, 10, 18, 10, mint) +
            t(264, 20, '制动段', brick, 14) +
            r(213, 10, 18, 10, peach) +
            trip(0, 62) +
            trip(1, 139) +
            (done ? dim(left, 191, left + 116 * k, 191, gray) + t(288, 196, '116 m', ink, 15) : ''),
          209
        )
      }
      const shade = i
        ? fill(
            [
              [3.8, 0],
              [3.8, 4],
              [5.8, 0],
            ],
            '#f9d182'
          )
        : r(X(0), Y(10), X(0.8) - X(0), Y(0) - Y(10), '#acf0cb') +
          fill(
            [
              [0.8, 0],
              [0.8, 10],
              [5.8, 0],
            ],
            '#f9d182'
          )
      return pane(
        i
          ? done
            ? '停车前两秒的初速为每秒 4 米，最后走过 4 米。'
            : '停车前的最后两秒，从第 3.8 秒末到第 5.8 秒末。'
          : done
            ? '延时段走 8 米，制动段走 25 米。'
            : '速度保持 0.8 秒后均匀下降，到第 5.8 秒末为零。',
        (done || i ? shade : '') +
          axes +
          trace(
            [
              [0, 10],
              [0.8, 10],
              [5.8, 0],
              [6.5, 0],
            ],
            teal
          ) +
          dash(X(0.8), Y(0), X(0.8), Y(10), gray) +
          point(5.8, 0) +
          (i
            ? dash(X(3.8), Y(0), X(3.8), Y(4), brick) +
              label(235, 69, done ? '末段起速 4 m/s' : '末段用时 2 s', brick, 15) +
              (done ? label(214, 153, '4 m', brick, 14) : '')
            : done
              ? label(61, 113, '8 m', teal, 14) + label(138, 139, '25 m', brick, 15)
              : label(209, 54, '先匀速，再减速', ink, 14))
      )
    }
    function pursuit(i, done) {
      const front = (t) => distance(10, 2, 0, t),
        back = (t) => distance(14, 5, 1, t)
      if (i === 3) {
        if (!done) {
          const X = (x) => 32 + 7.5 * x
          return pane(
            '初始间隔改为 10 米。按计划各自刹停后，前车仍比后车靠前 1.4 米。两次快照的间隔不能说明过程中的最小间隔。',
            t(180, 20, '只比较起点和预计停车点', ink, 15) +
              dim(X(0), 44, X(10), 44, teal) +
              label((X(0) + X(10)) / 2, 37, '10 m', teal, 14) +
              rail(12, 70, 345, 7) +
              ball(X(0), 63, 7, 'clay') +
              ball(X(10), 63, 7, 'jade') +
              arrow(136, 59, 218, 59, teal, 2.2) +
              t(271, 63, '同向', ink, 15) +
              dash(X(33.6), 111, X(33.6), 160, brick, 1.6) +
              dash(X(35), 111, X(35), 160, teal, 1.6) +
              r(X(0), 127, 33.6 * 7.5, 8, peach) +
              r(X(10), 141, 25 * 7.5, 8, mint) +
              t(55, 116, '后车', brick, 15) +
              t(137, 170, '前车', teal, 15) +
              dim(X(33.6), 106, X(35), 106, ink) +
              label(289, 96, '差 1.4 m', ink, 14) +
              t(180, 197, '中途会碰到吗？', ink, 16),
            209
          )
        }
        const { X, Y, axes, point } = graph({
          x1: 5,
          y1: 10,
          y0: -2,
          xt: [0, 1, 2, 3, 4, 5],
          yt: [-2, 0, 5, 10],
          yname: '前车尾位置 − 后车头位置 (m)',
        })
        const gap = (z) => 10 + front(z) - back(z)
        const contact = 3 - Math.sqrt(2 / 3)
        return pane(
          '按各自计划延长的间隔曲线在第 3 秒末出现负值，说明此前已发生接触。接触后的虚线不能当成真实运动。',
          axes +
            curve((z) => [X(z), Y(gap(z))], 0, contact, teal, 2.6, 48) +
            curve((z) => [X(z), Y(gap(z))], contact, 5, brick, 2.6, 64, '5 3') +
            point(contact, 0) +
            point(3, -1) +
            arrow(X(contact), 106, X(contact), 133, ink, 1.7) +
            label(X(contact), 99, '首次接触', ink, 14) +
            label(250, 67, '虚线为推算', brick, 15)
        )
      }
      const { X, Y, axes, trace, fill, point } = graph({
        x1: 5,
        y1: 14,
        xt: [0, 1, 2, 3, 3.8, 5],
        yt: [0, 4, 8, 10, 14],
      })
      const a = point(1, 14) + point(1, 8, teal) + l(X(1), Y(14), X(1), Y(8), plum, 2)
      return pane(
        '前车立即从每秒 10 米减速，后车从每秒 14 米延迟 1 秒再制动。' +
          (done
            ? ['第 1 秒末的速度差为每秒 6 米。', '第 3 秒末速度线相交。', '前 3 秒共追近 11 米。'][i]
            : ''),
        (i === 2 && done
          ? fill(
              [
                [0, 10],
                [0, 14],
                [1, 14],
                [3, 4],
              ],
              '#ffdb9c'
            )
          : '') +
          axes +
          trace(
            [
              [0, 10],
              [5, 0],
            ],
            teal
          ) +
          trace(
            [
              [0, 14],
              [1, 14],
              [3.8, 0],
              [5, 0],
            ],
            brick
          ) +
          label(142, 51, '后车', brick, 14) +
          label(83, 131, '前车', teal, 14) +
          (i === 0
            ? a + (done ? label(73, 63, '6 m/s', plum, 14) : '')
            : i === 2 || done
              ? point(3, 4, plum) +
                dash(X(3), Y(4), X(3), Y(0), plum) +
                label(255, 94, i === 2 && done ? '追近 11 m' : '第 3 秒末同速', plum, 14)
              : '') +
          label(200, 21, '按各自计划运动', gray, 14)
      )
    }

    islandMissions['P02-2'] = {
      title: '雾门制动坪',
      crew: 'belt',
      brief: '移动触发器并调制动力，停在红线前。',
      intro: '海雾遮住了车道标线。检修车改用感应器触发制动，系统接到信号后还要等一小段时间才响应。',
      observe: site(
        '收到信号，车立即减速吗',
        '试车员在零时刻发出制动信号。图中纵轴是车速，取向前为正。',
        (_, done) => response(done),
        pick(
          '信号发出后的第一秒，检修车怎样运动？',
          ['速度没变，仍在前进', '静止等待指令', '已经开始匀减速'],
          [
            '水平的速度线在时间轴上方。',
            '静止时速度应为零。现在速度线的高度是多少？',
            '看图线从哪一时刻开始向下倾斜。',
          ],
          ['先看纵轴。水平线表示纵轴的量不变。', '找出速度的数值，再乘第一段的时长。'],
          String.raw`这段延时中速度始终为 $8\,\mathrm{m/s}$，车已经前进了 $8\,\mathrm m$。算从发现情况到停稳的总距离时，应当把它单列出来。`
        )
      ),
      operate: lab(
        '校准停车位置',
        String.raw`车头通过感应器时速度为 $12\,\mathrm{m/s}$。系统延时 $0.5\,\mathrm s$，期间车速不变，随后匀减速至停。试车道没有障碍物，白尖标出停车时的车头。`,
        {
          goal: String.raw`选择感应器的位置和减速度，使车头停在红线前 $2\,\mathrm m$ 处。`,
          controls: [
            { name: '感应器距红线', labels: ['22 m', '26 m', '30 m', '34 m'] },
            { name: '减速度大小', labels: ['2 m/s²', '3 m/s²', '4 m/s²', '6 m/s²'] },
          ],
          picture: forecast,
          meters: (v) => [
            ['延时段前进', '6 m'],
            ['制动用时', fmt(plan(v).end - 0.5) + ' s'],
          ],
          check: (v) => {
            const { d, advance } = plan(v),
              gap = d - advance
            if (gap < 0) return '车头越过了红线。可以提前触发，也可以缩短制动段。'
            if (gap < 2) return '车头离红线太近，还要留足两米。'
            if (gap > 2) return '车头停得太早，离红线还有两米以上。保持一个设置，再改变另一项。'
            return true
          },
          hints: [
            '先找速度图的水平段。改变制动力会改变这部分位移吗？',
            '所需距离包括延时段、制动段和预留的两米。',
            String.raw`设减速度大小为 $b$。制动时长为 $v_0/b$，制动位移为 $\tfrac12 v_0(v_0/b)$。`,
          ],
          pass: '延时段走了 6 m，制动段走了 18 m。从 26 m 处触发，到停稳时正好还剩 2 m。',
          submit: '核对停车点',
        }
      ),
      discover: site(
        '停住后的记录怎么算',
        String.raw`另一份记录中，车速从 $12\,\mathrm{m/s}$ 保持半秒，再以大小 $3\,\mathrm{m/s^2}$ 的加速度减到零，之后停在原地。`,
        (_, done) => parked(done),
        ask(
          String.raw`从收到信号起的前 $6$ 秒，车共走了多少米？`,
          30,
          'm',
          '速度降为零以后保持为零。匀减速公式只能用到车停下的时刻。',
          [
            '先求什么时候停车，注意区分制动用时和总时间。',
            '位移等于一个矩形和一个三角形的面积之和。',
            String.raw`用 $12\times0.5+\tfrac12\times12\times4$，检查每个时间分别对应哪一段。`,
          ],
          String.raw`第 $4.5$ 秒末已停稳。延时段走 $6\,\mathrm m$，制动段走 $24\,\mathrm m$。余下 $1.5\,\mathrm s$ 没有位移。若把速度线继续斜着画下去，就相当于让车倒行了。`
        )
      ),
      derive: site(
        '把制动段单独取出来',
        String.raw`车速 $10\,\mathrm{m/s}$，系统延时 $0.8\,\mathrm s$，制动时加速度恒为 $-2\,\mathrm{m/s^2}$，直至停稳。`,
        braking,
        ask(
          '从发出信号到停住，车走了多少米？',
          33,
          'm',
          '制动段的平均速度只有制动初速度的一半，延时段的速度却始终等于初速度。',
          [
            '先把速度图分成恒速和减速两段。',
            '制动段用时等于初速度除以减速度大小。',
            String.raw`设初速度 $v_0$，延时 $\tau$，减速度大小 $b$。总位移 $v_0\tau+\tfrac12 v_0(v_0/b)$。`,
          ],
          String.raw`先匀速走 $8\,\mathrm m$，再用 $5\,\mathrm s$ 减速，平均速度 $5\,\mathrm{m/s}$，又走 $25\,\mathrm m$。因此总距离是 $33\,\mathrm m$。制动距离单指第二段。`
        ),
        ask(
          '停车前最后两秒，车前进了多少米？',
          4,
          'm',
          '图中的小三角形才对应最后两秒。它的高度并非刚开始刹车的速度。',
          ['从停车的瞬间沿时间轴往回看。', '速度每秒减少 2 m/s。退回两秒，车速应为多少？'],
          String.raw`停车前 $2\,\mathrm s$ 的车速为 $4\,\mathrm{m/s}$。最后两秒平均速度为 $2\,\mathrm{m/s}$，走了 $4\,\mathrm m$。一般地，只要最后 $\Delta t$ 完全落在制动段内，位移为 $\tfrac12 b(\Delta t)^2$。`
        ),
        pick(
          '把车速加倍，延时与减速度大小不变。从信号发出到停止的距离怎样变？',
          ['超过两倍，小于四倍', '恰好变为两倍', '恰好变为四倍'],
          [
            '延时段和制动段放大的倍数不同，两段都有非零长度。',
            '车速越大，需要减速的时间也越长。',
            '制动段确实变为四倍。延时段的时间也加倍了吗？',
          ],
          ['分别比较速度图中的矩形和三角形。', '车速加倍时，三角形的底和高都加倍。'],
          String.raw`延时段由 $8\,\mathrm m$ 增至 $16\,\mathrm m$，制动段由 $25\,\mathrm m$ 增至 $100\,\mathrm m$，合计 $116\,\mathrm m$。把两段分开，才能看清速度的影响。`
        )
      ),
      guide: site(
        '两车都停稳时，间隔最小吗',
        String.raw`同向两车，初始前车尾与后车头相隔 $14\,\mathrm m$。前车初速 $10\,\mathrm{m/s}$，立刻以 $2\,\mathrm{m/s^2}$ 的减速度制动。后车先以 $14\,\mathrm{m/s}$ 行驶 $1\,\mathrm s$，再以 $5\,\mathrm{m/s^2}$ 的减速度制动。两车刹停后都不倒退。`,
        pursuit,
        ask(
          '后车刚开始制动时，两车速度相差多少？',
          6,
          'm/s',
          '两辆车使用同一只秒表。后车开始制动时，前车已经减速了一秒。',
          ['先在横轴上定位后车开始减速的时刻。', '读出这一时刻两条图线的高度差。'],
          String.raw`此时前车速度为 $8\,\mathrm{m/s}$，后车仍为 $14\,\mathrm{m/s}$。后车每秒多走的距离将逐渐减少。`
        ),
        ask(
          '从前车开始制动算起，两车第一次同速是在第几秒末？',
          3,
          's',
          '如果从后车制动时才开始计时，要把第一秒补回来。还需检查求出的时刻双方是否仍在运动。',
          [
            '两车都减速时，速度差每秒减少多少？',
            String.raw`共用从零开始的计时，取国际单位制，解 $10-2t=14-5(t-1)$。`,
          ],
          String.raw`第 $3$ 秒末两车速度都是 $4\,\mathrm{m/s}$，都还没停。此前后车较快，此后前车较快，直至两车完全停止。`
        ),
        ask(
          '整个过程中，两车最小间隔是多少米？',
          3,
          'm',
          '从初始间隔中减去追近的距离。第一秒也在追近。',
          [
            '后车的速度线在上方时，间隔一直缩小。',
            '用同速前两条线之间的面积，第一段是梯形，第二段是三角形。',
          ],
          String.raw`第一秒追近 $(4+6)/2=5$ 米，接下来两秒再追近 $6$ 米。最多共追近 $11\,\mathrm m$，最小间隔 $14-11=3$ 米。之后间隔不再减小。`
        ),
        pick(
          String.raw`只把初始间隔改为 $10\,\mathrm m$。按各自计划算，停车点还相隔 $1.4\,\mathrm m$，能保证不追尾吗？`,
          ['不能，第一次同速前就会接触', '能，两个停车点没有重合', '不能，两车恰在第一次同速时接触'],
          [
            '按原计划最多追近 11 米，已经超过初始间隔。',
            '终点安全并不能说明中途间隔始终为正。',
            '只有初始间隔刚好等于最大追近距离，才会在同速时恰好接触。',
          ],
          ['把初始间隔与按计划最多追近的距离相比。', '两车一旦接触，之后按原计划延长的曲线就只是假设。'],
          String.raw`第 $2$ 秒末共追近 $9.5\,\mathrm m$，第 $3$ 秒末按计划应追近 $11\,\mathrm m$。所以第 $3$ 秒内就发生接触。把各自的曲线继续延长会得到负间隔，那是实际运动已经改变的信号。`
        )
      ),
    }
  }

  {
    const height = (h, u, t) => h + u * t - 5 * t * t
    function rock(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          r(0, 0, 17, 178, '#102f3f') +
            rep(
              8,
              (i) =>
                r(2, i * 22 + 1, 13, 20, '#456873') +
                r(4, i * 22 + 3, 11, 2, '#7d9ea0') +
                r(10, i * 22 + 9, 7, 7, '#264752') +
                r(2, i * 22 + 17, 9, 4, '#234959') +
                r(6, i * 22 + 11, 3, 4, i % 2 ? '#ffce62' : '#699498')
            )
        ),
        0,
        k
      )
    }
    function release(done) {
      const y = done ? 58 : 138,
        where = done ? 83 : 138
      return pane(
        done
          ? '开锁半秒后，小球仍在上升，速度向上，重力加速度向下。'
          : '吊臂匀速上行，小球随吊臂向上。开锁没有额外推力。',
        r(0, 0, 360, 195, '#deeff0') +
          rock(16, 6) +
          rock(326, 6) +
          rep(2, (i) => l(63 + i * 39, 0, 63 + i * 39, y, gray, 2.6)) +
          panel(44, y - 33, 78, 37, 'slate') +
          crisp(
            r(112, y - 29, 74, 8, ink) +
              r(120, y - 28, 63, 3, honey) +
              r(164, y - 22, 10, 12, edge) +
              r(159, y - 14, 20, 5, ink) +
              r(49, y - 23, 48, 7, mint)
          ) +
          arrow(135, y - 34, 135, y - 49, teal, 2.5) +
          label(240, y - 22, '吊臂向上', teal, 15) +
          ball(169, where, 9, 'ochre') +
          (done
            ? dash(51, 138, 306, 138, gray) +
              arrow(194, 83, 194, 53, teal, 2.5) +
              label(202, 70, 'v 向上', teal, 15, 'start') +
              arrow(169, 92, 169, 125, brick, 2.6) +
              label(181, 113, 'g 向下', brick, 15, 'start') +
              label(120, 158, '释放位置', gray, 14)
            : label(240, 145, '刚开锁', ink, 15)) +
          water(176, 27),
        206
      )
    }
    const flight = ([i, j]) => {
      const h = [0, 5, 10, 20][i],
        u = 10 + j * 5
      return { h, u, y: height(h, u, 2), v: u - 20 }
    }
    function well(v, done) {
      const { h, u, y } = flight(v)
      const { X, Y, axes, point } = graph({
        x1: 2,
        y1: 50,
        xt: [0, 0.5, 1, 1.5, 2],
        yt: [0, 10, 20, 30, 40, 50],
        left: 151,
        top: 41,
        bottom: 173,
        yname: 'y (m)',
      })
      return pane(
        `发射高度 ${h} 米，初速向上每秒 ${u} 米，光门在 30 米处。左侧为第 2 秒末的实景位置，右侧为高度随时间的曲线。`,
        r(10, 9, 91, 188, '#173146') +
          rock(11, 12) +
          rock(83, 12) +
          r(29, 173, 54, 15, '#255268') +
          r(29, 174, 54, 2, mint) +
          rep(3, (i) => r(30 + 17 * i, 180, 11, 1, ice)) +
          r(31, Y(h) + 6, 48, 5, edge) +
          r(33, Y(h) + 6, 44, 2, honey) +
          tint(0.55, ball(55, Y(h), 6, 'ochre')) +
          r(23, Y(30) - 4, 12, 8, ink) +
          r(76, Y(30) - 4, 12, 8, ink) +
          r(26, Y(30) - 2, 9, 4, orange) +
          r(76, Y(30) - 2, 9, 4, orange) +
          l(35, Y(30), 76, Y(30), done ? mint : peach, 2.2) +
          ball(55, Y(y), 7, 'clay') +
          (u !== 20 ? arrow(69, Y(y), 69, Y(y) - 2 * (u - 20), white, 2.1, 7) : '') +
          axes +
          dash(X(0), Y(30), X(2), Y(30), brick, 2, '5 3') +
          curve((t) => [X(t), Y(height(h, u, t))], 0, 2, blue, 2.8) +
          point(0, h, blue) +
          point(2, y) +
          t(247, 21, done ? '向下穿过光门' : '虚线为光门高度', done ? teal : brick, 14),
        209
      )
    }
    function twins(done) {
      const { X, Y, axes, point } = graph({
        x1: 4,
        y1: 30,
        xt: [0, 1, 2, 3, 4],
        yt: [0, 10, 25, 30],
        yname: 'y (m)',
      })
      return pane(
        done
          ? '两次经过同一光门。上升时速度为正 10 米每秒，下降时为负 10 米每秒。'
          : '高度随时间先增后减，1 秒与 3 秒时高度都为 25 米。',
        axes +
          curve((t) => [X(t), Y(height(10, 20, t))], 0, 4, blue, 3) +
          dash(X(0), Y(25), X(4), Y(25), gray, 1.6) +
          rep(
            2,
            (i) =>
              point(1 + i * 2, 25, i ? brick : teal) +
              dash(X(1 + i * 2), Y(25), X(1 + i * 2), Y(0), gray, 1.25)
          ) +
          (done
            ? arrow(X(1) + 14, Y(25) + 39, X(1) + 14, Y(25) + 6, teal, 2.5) +
              arrow(X(3) - 14, Y(25) + 6, X(3) - 14, Y(25) + 39, brick, 2.5) +
              label(133, 123, '+10 m/s', teal, 14) +
              label(225, 123, '−10 m/s', brick, 14)
            : label(169, 102, '两次同高', blue, 16))
      )
    }
    function vertical(i, done) {
      if (i === 0) {
        return pane(
          done
            ? '过最高点的瞬间，速度为零，重力方向向下，加速度为负 10 米每二次方秒。'
            : '三个时刻小球都只受重力。中图为最高点，判断此时的加速度。',
          horizon(158) +
            water(158, 36) +
            rep(3, (j) => {
              const x = 73 + 104 * j,
                y = [116, 61, 116][j]
              return (
                dash(x, 44, x, 150, gray) +
                ball(x, y, 9, 'ochre') +
                t(x, 22, ['上升', '最高点', '下降'][j], ink, 15) +
                (j === 1
                  ? label(x - 19, y + 5, 'v = 0', teal, 14, 'end')
                  : arrow(x - 16, y, x - 16, y + (j - 1) * 33, teal, 2.6) +
                    label(x - 25, y + 4, 'v', teal, 15, 'end')) +
                (j !== 1 || done
                  ? arrow(x, y + 9, x, y + 38, brick, 2.5) + label(x + 17, y + 33, 'mg', brick, 14, 'start')
                  : label(x, y + 36, 'a = ?', brick, 15))
              )
            }) +
            label(180, 184, '按三个时刻分栏示意', ink, 14),
          204
        )
      }
      if (i === 1) {
        const { X, Y, axes, point, trace, fill } = graph({
          x1: 3,
          y0: -20,
          y1: 10,
          xt: [0, 1, 2, 3],
          yt: [-20, -10, 0, 10],
        })
        return pane(
          done
            ? '一秒后到达最高点，增加 5 米高度。三秒末以每秒 20 米向下落地。'
            : '初速度为每秒正 10 米。先确定最高点，再接着画下落段。',
          (done
            ? fill(
                [
                  [0, 10],
                  [1, 0],
                  [0, 0],
                ],
                '#fcd695'
              ) +
              fill(
                [
                  [1, 0],
                  [3, 0],
                  [3, -20],
                ],
                '#c4e4e9'
              )
            : '') +
            axes +
            trace(
              [
                [0, 10],
                [1, 0],
              ],
              teal
            ) +
            point(1, 0) +
            (done
              ? trace(
                  [
                    [1, 0],
                    [3, -20],
                  ],
                  brick
                ) +
                point(3, -20) +
                label(71, 69, '5 m', teal, 14) +
                label(250, 107, '−20 m', blue, 15)
              : label(243, 118, '落地时 v = ?', brick, 15))
        )
      }
      const Y = (h) => 156 - 5.9 * h
      return pane(
        done
          ? '从最高点下落，第一秒落下 5 米，第二秒落下 15 米。'
          : '以最高点为新计时起点。小球由静止自由下落，2 秒后着地。',
        hatch(60, 165, 302) +
          dash(113, 29, 113, 158, gray) +
          rep(3, (k) => {
            const y = Y(20 - 5 * k * k)
            return ball(113, y, 7, k === 1 ? 'clay' : 'ochre') + t(85, y + 5, k + ' s', ink, 14, 'end')
          }) +
          dim(146, Y(20), 146, Y(15), teal) +
          dim(146, Y(15), 146, Y(0), brick) +
          t(166, 55, done ? '5 m' : '第一秒', teal, 15, 'start') +
          t(166, 116, done ? '15 m' : '第二秒', brick, 15, 'start') +
          dim(259, Y(20), 259, Y(0), ink) +
          t(270, 104, '20 m', ink, 15, 'start') +
          t(180, 193, '从最高点重新计时', gray, 14),
        204
      )
    }
    function meeting(i, done) {
      if (i === 0) {
        return pane(
          done
            ? '两球都以加速度 g 向下运动，速度差不变。'
            : '甲从地面竖直向上抛出，乙同时从 50 米高处静止释放。二者在平行的竖直线上运动。',
          horizon(151) +
            water(164, 32) +
            r(0, 151, 360, 14, edge) +
            dash(119, 36, 119, 151, gray) +
            dash(231, 36, 231, 151, gray) +
            ball(119, 144, 7, 'clay') +
            ball(231, 36, 7, 'azure') +
            dim(49, 36, 49, 144, ink) +
            label(49, 94, '50 m', ink, 14) +
            arrow(119, 134, 119, 76, teal, 2.6) +
            label(119, 66, '20 m/s', teal, 15) +
            label(231, 21, '乙 · 静止释放', blue, 15) +
            (done
              ? arrow(146, 112, 146, 145, brick, 2.5) +
                arrow(256, 38, 256, 71, brick, 2.5) +
                label(158, 133, 'g', brick, 16) +
                label(270, 61, 'g', brick, 16)
              : '') +
            label(116, 186, '甲 · 竖直上抛', brick, 15)
        )
      }
      if (i === 1) {
        const { axes, point, trace } = graph({
          x1: 3,
          y1: 60,
          xt: [0, 1, 2, 2.5, 3],
          yt: [0, 10, 30, 50],
          yname: '乙高度 − 甲高度 (m)',
        })
        return pane(
          done ? '高度差从 50 米匀速减小，2.5 秒时为零。' : '每秒消去 20 米高度差。一秒后还差 30 米。',
          axes +
            trace(
              [
                [0, 50],
                [done ? 2.5 : 1, done ? 0 : 30],
              ],
              teal
            ) +
            point(1, 30) +
            (done
              ? point(2.5, 0) + label(248, 103, '同高', teal, 15)
              : label(237, 122, '何时为零？', teal, 15))
        )
      }
      const { axes, X, Y, point } = graph({
        x1: 4,
        y1: i === 2 ? 50 : 80,
        xt: [0, 1, 2, 2.5, 3, 4],
        yt: i === 2 ? [0, 10, 20, 30, 40, 50] : [0, 20, 40, 60, 80],
        yname: 'y (m)',
      })
      return pane(
        i === 2
          ? done
            ? '第 2 秒末甲转向，第 2.5 秒末同高，甲乙均在下降。'
            : '画出甲和乙的高度曲线，比较同高时刻与甲的最高点。'
          : done
            ? '若乙从 80 米静止释放，两球将在 4 秒末一起触地，未在空中同高。'
            : '甲回地面计时 4 秒。改变乙的释放高度，寻找刚好同时触地的情形。',
        axes +
          curve((t) => [X(t), Y(height(0, 20, t))], 0, 4, brick, 2.8) +
          label(82, 116, '甲', brick, 14) +
          (i === 2 || done
            ? curve(
                (t) => [X(t), Y(height(i === 2 ? 50 : 80, 0, t))],
                0,
                i === 2 ? Math.sqrt(10) : 4,
                blue,
                2.8
              ) + label(187, 54, '乙', blue, 14)
            : label(195, 72, '乙从多高处释放？', blue, 15)) +
          (i === 2
            ? point(2.5, 18.75, teal) +
              (done ? dash(X(2), Y(20), X(2), Y(0), brick) + label(253, 90, '甲已过最高点', brick, 14) : '')
            : done
              ? point(4, 0, teal) + label(255, 63, '恰好同时触地', teal, 15)
              : '')
      )
    }
    islandMissions['P02-3'] = {
      title: '潮眼光井',
      crew: 'flight',
      brief: '调节高度与初速度，让探测球下穿光门。',
      intro: '潮眼井里的光门只在规定时刻接收信号。探测球来回都会经过它，得让下降的那一次赶上开门。',
      observe: site(
        '刚松手，球就向下走吗',
        String.raw`井口的吊臂正以 $8\,\mathrm{m/s}$ 向上匀速运动。开锁时没有额外推力，此后探测球只受重力。取 $g=10\,\mathrm{m/s^2}$。`,
        (_, done) => release(done),
        pick(
          '开锁后的短时间内，探测球如何运动？',
          ['继续向上，速率减小', '立刻向下，由静止开始加速', '继续向上，速率不变'],
          [
            '它保留开锁前向上的速度，重力让这个速度逐渐减小。',
            '开锁前球对吊臂静止。它对井壁也静止吗？',
            '开锁后吊臂不再托住球，重力还在。',
          ],
          [
            '把井壁当作参考系，先读开锁前一瞬的速度。',
            '开锁没有给球瞬间的速度改变量，再判断此后重力产生的加速度。',
          ],
          String.raw`向上为正，开锁后 $v_0=+8\,\mathrm{m/s}$，$a=-g$。半秒后 $v=(8-10\times0.5)\,\mathrm{m/s}=+3\,\mathrm{m/s}$。它落在吊臂后面，却仍在上升。`
        )
      ),
      operate: lab(
        '让下降的球经过光门',
        String.raw`探测球竖直向上射出。以井底为零，向上为正，忽略空气阻力，$g=10\,\mathrm{m/s^2}$。发射台随即移开，光门不阻挡球。`,
        {
          goal: String.raw`在第 $2$ 秒末，球要向下穿过离井底 $30\,\mathrm m$ 的光门。`,
          controls: [
            { name: '发射点高度', labels: ['0 m', '5 m', '10 m', '20 m'] },
            { name: '向上初速度', labels: ['10 m/s', '15 m/s', '20 m/s', '25 m/s'] },
          ],
          picture: well,
          meters: (v) => [
            ['第 2 秒末速度', sign(flight(v).v) + ' m/s'],
            ['最高点时刻', fmt(flight(v).u / 10) + ' s'],
          ],
          check: (v) => {
            const { y, v: speed } = flight(v)
            if (speed === 0) return '这时恰在最高点。刚好够到光门也不算穿过去，得让它更早转向。'
            if (speed > 0) return '速度还是正的。怎样让小球在规定时刻前就转为下降？'
            if (y < 30) return '此刻已经在下降，但位置偏低。要在下降的同时到达光门，再比较发射高度和初速度。'
            return y === 30 ? true : '下降时仍高过光门，试着降低发射点。'
          },
          hints: [
            '先看最高点时刻，锁定有可能下降通过的初速度。',
            '竖直上抛是加速度一直向下的匀变速直线运动。从发射点算出位移，再加初始高度。',
            String.raw`取国际单位制，需要同时满足 $h+2v_0-20=30$ 和 $v_0-20<0$。`,
          ],
          pass: '从 20 m 高处以 15 m/s 向上发射，1.5 s 达最高点。第 2 秒末球在 30 m 处，速度为 −5 m/s，方向正确。',
          submit: '核对光门记录',
        }
      ),
      discover: site(
        '同一光门，两次闪光',
        String.raw`换一组设置。球从 $10\,\mathrm m$ 高处以 $20\,\mathrm{m/s}$ 竖直向上抛出。忽略阻力，$g=10\,\mathrm{m/s^2}$，向上为正。`,
        (_, done) => twins(done),
        pick(
          String.raw`光门在 $25\,\mathrm m$ 处。第 $1$ 秒末与第 $3$ 秒末，探测球两次经过光门。哪一项相同？`,
          ['速率', '速度方向', '从这次通过到落地的时间'],
          [
            '两次都离最高点时刻一秒。',
            '看高度图线的切线，一次向上倾斜，一次向下倾斜。',
            '两次经过光门的时刻相差两秒，落地事件却只有一次。',
          ],
          ['第 2 秒末速度为零。向前、向后各看一秒。', String.raw`同用 $v=v_0-gt$，分清速度符号和速度大小。`],
          String.raw`两次速度分别为 $+10\,\mathrm{m/s}$ 和 $-10\,\mathrm{m/s}$。无阻力时，同一高度到顶点的高度差相同，上升、下降时速率相同，方向相反。`
        )
      ),
      derive: site(
        '从上抛接到自由落体',
        String.raw`球从地面上方 $15\,\mathrm m$ 处以 $10\,\mathrm{m/s}$ 竖直上抛。取向上为正，只受重力，$g=10\,\mathrm{m/s^2}$。`,
        vertical,
        pick(
          '最高点处，加速度是多少？',
          [String.raw`$-10\,\mathrm{m/s^2}$`, String.raw`$0$`, String.raw`$+10\,\mathrm{m/s^2}$`],
          [
            '重力仍向下，合力没有因转向而消失。',
            '最高点只是在这一瞬间速度等于零。',
            '重力指向地面，先确认规定的正方向。',
          ],
          ['把球单独拿出来，看看最高点有没有新的力。', String.raw`沿竖直方向写出 $ma=-mg$。`],
          String.raw`整个空中阶段都有 $a=-g$。上升时速度减到零，之后变为负值，球从最高点开始做自由落体运动。`
        ),
        ask(
          '落地前一瞬，球的速度是多少？注意符号。',
          -20,
          'm/s',
          '从抛出点到地面的位移为负。由速度平方求出速率后，还要根据落地方向选符号。',
          [
            '可以分两段算，也可以从出发到落地全程用同一个加速度。',
            String.raw`从抛出点算，$\Delta y=-15\,\mathrm m$，代入 $v^2-v_0^2=2a\Delta y$。`,
          ],
          String.raw`取国际单位制，$v^2=10^2+2\times(-10)\times(-15)=400$。落地时方向向下，$v=-20\,\mathrm{m/s}$。图线给出另一种看法，先上升 $5\,\mathrm m$，再从静止下落 $20\,\mathrm m$。`
        ),
        ask(
          '从最高点重新计时，第二秒内的下落距离是多少？',
          15,
          'm',
          '第二秒内只包括从第一秒末到第二秒末。先把这一段两端的时刻标出来。',
          ['从最高点开始，初速度为零。', '用前两秒的总下落距离减去第一秒的下落距离。'],
          String.raw`从静止下落的距离为 $s=\tfrac12 gt^2$。第一秒下落 $5\,\mathrm m$，前两秒共下落 $20\,\mathrm m$，第二秒内下落 $15\,\mathrm m$。这段时间的平均速率也正好是 $15\,\mathrm{m/s}$。`
        )
      ),
      guide: site(
        '两束竖直光路上的探测球',
        String.raw`相邻两条竖直轨迹上，甲球自地面竖直上抛，初速 $20\,\mathrm{m/s}$。乙球同时从离地 $50\,\mathrm m$ 处由静止释放。忽略阻力，$g=10\,\mathrm{m/s^2}$。球落地后停止。`,
        meeting,
        pick(
          '两球都在空中时，乙的高度减去甲的高度怎样变化？',
          ['按恒定速率减小', '减小得越来越快', '甲到最高点后就不再变化'],
          [
            '两球每秒的速度变化相同。',
            '乙在加速下降时，甲的速度也发生着同样的变化。',
            '甲开始下降时，乙已经有了向下的速度。',
          ],
          ['向上为正，分别写两球的加速度。', '两球高度差的变化率是它们速度的差。'],
          String.raw`用国际单位制写出 $y_{\text{甲}}=20t-5t^2$，$y_{\text{乙}}=50-5t^2$。相减后重力带来的二次项抵消，乙比甲高 $50-20t$ 米。`
        ),
        ask(
          '从开始运动算起，两球在空中同高需多少秒？',
          2.5,
          's',
          '同高和同速是两个条件。要找的是高度差为零的时刻。',
          ['初始高度差是 50 m。', '用初始高度差除以每秒缩小的高度差，再检查两球是否已落地。'],
          String.raw`$t=50/20=2.5$ 秒，代回任一高度式得 $18.75\,\mathrm m$。两球此刻都在空中，解有效。`
        ),
        ask(
          '两球同高时，甲的速度是多少？向上为正。',
          -5,
          'm/s',
          '同高时，甲可能已经过了最高点。把同高时间与上升时间比较。',
          ['求出从上抛到最高点经过多久。', '从开始计时，甲全程都可以用同一个速度公式。'],
          String.raw`甲在第 $2$ 秒末已到最高点。同高时 $v_{\text{甲}}=(20-10\times2.5)\,\mathrm{m/s}=-5\,\mathrm{m/s}$，乙也在下降，下降得更快。`
        ),
        pick(
          String.raw`只改变乙球的释放高度 $H>0$。要求两球在空中齐平，$H$ 的取值范围是什么？`,
          [String.raw`$H<80\,\mathrm m$`, String.raw`$H\le80\,\mathrm m$`, String.raw`$H<20\,\mathrm m$`],
          [
            '临界情况是两球同时触地，题意要求更早齐平。',
            '检查等号。两球恰好都在地面时，高度大于零吗？',
            '乙球也在下降，初始高度可以大于甲球能到达的最高点。',
          ],
          ['找出甲在空中运动的总时长。', '把按自由运动算出的齐平时刻和甲回地面的时刻相比。'],
          String.raw`甲在空中共 $4\,\mathrm s$。取国际单位制，齐平时刻 $t=H/20$ 必须小于 $4$，故 $H<80\,\mathrm m$。此时甲的高度为正，乙与它同高，也尚未着地。`
        )
      ),
    }
  }

  {
    const fix = (x, y) => panel(x - 6, y - 24, 12, 48, 'slate') + wheel(x, y - 16, 3) + wheel(x, y + 16, 3)
    const ring = (x, y) => o(x, y, 10, honey, ink, 2) + o(x, y, 5.5, ivory, edge, 1.6) + dot(x, y, 2, ink)
    function recoil(done) {
      return pane(
        done
          ? '压缩的弹簧向右推车。小车同时向左推弹簧。'
          : '一端固定的水平弹簧被小车压短，接触面光滑，准备解锁。',
        t(238, 26, '弹簧原长', gray, 15) +
          tint(0.58, spring(39, 50, 300, 10, 12)) +
          fix(32, 50) +
          dash(300, 54, 300, 155, gray) +
          rail(23, 152, 335) +
          cart(219, 152, 'ochre') +
          fix(32, 137) +
          spring(39, 137, 189, 10, 12) +
          (done
            ? arrow(189, 105, 126, 105, brick, 2.7) +
              arrow(189, 105, 252, 105, teal, 2.7) +
              label(115, 93, '车推簧', brick, 15) +
              label(262, 93, '簧推车', teal, 15)
            : dim(189, 94, 300, 94, brick) + label(245, 87, '压缩量', brick, 15) + beacon(270, 152)) +
          t(178, 188, done ? '力分别作用于簧和车' : '压缩后锁住小车', ink, 15)
      )
    }
    const pair = ([i, j]) => {
      const length = 24 + 2 * i,
        k = [50, 100, 200, 300][j]
      const ext = ((length - 20) * k) / (100 + k)
      return { length, k, x: 10 + ext, left: ext, right: length - 20 - ext }
    }
    function double(v, done) {
      const { length, k, x, left, right } = pair(v)
      const X = (n) => 27 + 10 * n
      return pane(
        `两端距离 ${length} 厘米，右簧劲度系数 ${k} 牛每米。环平衡在左端以右 ${fmt(x)} 厘米处。`,
        t(76, 23, '左簧 100 N/m', teal, 15) +
          t(253, 23, `右簧 ${k} N/m`, blue, 15) +
          r(17, 38, 326, 72, '#e4f0ed') +
          rail(21, 88, 339, 11) +
          fix(X(0) - 6, 70) +
          fix(X(length) + 6, 70) +
          spring(X(0), 70, X(x), 10, 9, teal) +
          spring(X(x), 70, X(length), 10, 9, blue) +
          ring(X(x), 70) +
          l(X(14), 107, X(14), 138, brick, 1.8) +
          f(`M${X(14) - 5} 109h10l-5 -7Z`, brick) +
          dash(X(x), 79, X(x), 132, ink, 1.5, '3 3') +
          rule(X, 131, 0, 30, 1, [0, 5, 10, 14, 20, 25, 30]) +
          t(345, 154, 'cm', ink, 13) +
          dim(X(0), 170, X(length), 170, gray) +
          label((X(0) + X(length)) / 2, 191, `两端相距 ${length} cm`, gray, 14) +
          (done
            ? label(85, 51, `伸长 ${fmt(left)} cm`, teal, 14) +
              label(226, 51, `伸长 ${fmt(right)} cm`, blue, 14)
            : label(X(14), 50, '红标为目标', brick, 14)),
        205
      )
    }
    function interactions(done) {
      return pane(
        done
          ? '两个弹簧施加在同一滑环上的力互相平衡。环对左簧的力和左簧对环的力是相互作用力。'
          : '两弹簧水平拉住一个静止的滑环。观察两支作用在滑环上的水平力。',
        t(181, 21, '只看滑环的水平受力', ink, 15) +
          arrow(181, 54, 101, 54, teal, 2.6) +
          arrow(181, 54, 261, 54, blue, 2.6) +
          ring(181, 54) +
          label(59, 59, '左簧拉环', teal, 15) +
          label(300, 59, '右簧拉环', blue, 15) +
          dash(26, 88, 334, 88, line, 1.6) +
          fix(35, 141) +
          spring(41, 141, 175, 10, 9, teal) +
          ring(181, 141) +
          t(241, 118, done ? '相互作用力' : '只取左侧接触处', ink, 15) +
          (done
            ? arrow(181, 164, 261, 164, brick, 2.7) +
              label(261, 187, '环拉左簧', brick, 14) +
              arrow(181, 164, 101, 164, teal, 2.7) +
              label(101, 187, '左簧拉环', teal, 14)
            : t(257, 161, '谁拉谁？', gray, 15)),
        201
      )
    }
    function calibration(i, done) {
      if (i === 2) {
        const X = (n) => 34 + 17 * n
        return pane(
          done
            ? '弹簧比原长短 2 厘米，向右推环，弹力为 3 牛。'
            : '把原长 12 厘米的弹簧压到 10 厘米，环与弹簧右端连接。',
          fix(X(0) - 6, 47) +
            tint(0.55, spring(X(0), 47, X(12), 10, 11)) +
            fix(X(0) - 6, 119) +
            spring(X(0), 119, X(10), 10, 11, blue) +
            ring(X(10), 119) +
            dim(X(0), 21, X(12), 21, gray) +
            t(254, 26, '12 cm', gray, 14, 'start') +
            dash(X(12), 50, X(12), 162, gray) +
            dim(X(0), 156, X(10), 156, ink) +
            t(119, 177, '10 cm', ink, 15) +
            (done
              ? arrow(X(10) + 11, 119, 306, 119, brick, 2.6) + label(269, 103, '3 N', brick, 16)
              : label(272, 96, '弹力？', ink, 15)),
          192
        )
      }
      const { axes, X, Y, trace, point } = graph({
        x1: 20,
        y1: 10,
        xt: [0, 4, 8, 12, 14, 18],
        yt: [0, 3, 6, 9],
        right: 285,
        xname: 'l (cm)',
        yname: 'F (N)',
      })
      return pane(
        (i ? '比较两个标定点的斜率。' : '读取弹力为零时的弹簧长度。') +
          (done && i ? '长度增加 4 厘米时，弹力增加 6 牛。' : '长度为 14、18 厘米时，拉力分别为 3、9 牛。'),
        axes +
          trace(
            [
              [12, 0],
              [18, 9],
            ],
            blue
          ) +
          point(14, 3) +
          point(18, 9) +
          (i && done
            ? arrow(X(14), Y(3), X(18), Y(3), teal, 2.4) +
              arrow(X(18), Y(3), X(18), Y(9), teal, 2.4) +
              label(237, 146, '4 cm', teal, 14) +
              label(287, 92, '6 N', teal, 14)
            : i
              ? label(137, 63, '劲度系数？', ink, 15)
              : done
                ? point(12, 0) +
                  label(133, 121, '原长 12 cm', teal, 14) +
                  arrow(144, 128, X(12) - 3, Y(0) - 4, teal, 1.8)
                : label(128, 63, '横轴是总长', ink, 15))
      )
    }
    const coil = (x, y, y2) => g(x, y, spring(0, 0, y2 - y, 8, 12, teal), 90)
    function hanger(i, done) {
      const length = !i ? 25 : i === 3 ? 25 : i === 2 ? 26 : 23
      const y0 = 27,
        y = y0 + Math.min(25, length) * 4
      const rope = i
        ? r(53, y0, 80, 4, edge) +
          (length === 26
            ? p(`M130 31 Q111 64 135 97 Q144 110 130 ${y}`, brick, 2.4)
            : l(130, y0, 130, y, brick, 2.4))
        : ''
      const values = [
        ['25 cm', '0 N'],
        ['23 cm', '4 N'],
        ['25 cm', '0 N'],
        ['25 cm', '0 N'],
      ]
      return pane(
        [
          '只挂弹簧，弹簧原长 20 厘米。',
          '加上长 23 厘米的限位绳。',
          '换成长 26 厘米的限位绳。',
          '换成长 25 厘米的限位绳。',
        ][i] + (done ? `平衡后弹簧长 ${values[i][0]}。` : ''),
        panel(34, 12, 121, 16, 'slate') +
          (done
            ? rope +
              coil(i ? 65 : 96, y0, y) +
              r(i ? 58 : 84, y, i ? 78 : 24, 6, ink) +
              l(96, y + 3, 96, y + 17, ink, 2.2) +
              ball(96, y + 26, 12, 'ochre')
            : coil(65, y0, y0 + 80) +
              (i ? l(130, y0, 130, y0 + length * 4, brick, 2.4) + dot(130, y0 + length * 4, 3, ink) : '') +
              arrow(95, 132, 95, 155, gray, 2, 7, '3 4') +
              ball(95, 172, 12, 'ochre')) +
          t(250, 37, done ? '平衡后' : '挂球前', gray, 15) +
          t(250, 72, done ? '簧长 ' + values[i][0] : '簧原长 20 cm', teal, 15) +
          t(250, 104, i ? `绳长 ${length} cm` : '不接限位绳', brick, 15) +
          t(250, 139, done && i ? '绳张力 ' + values[i][1] : '球重 10 N', ink, 15) +
          t(234, 187, i ? '绳与簧错开示意' : '轻弹簧自重不计', gray, 14)
      )
    }
    islandMissions['P03-1'] = {
      title: '回簧装配间',
      crew: 'belt',
      brief: '选弹簧、移锚点，让定位环停在红标处。',
      intro: '吊车的定位环靠两根弹簧回位。右边的弹簧丢了，得挑一根装回去，还要给拉伸量留出安全余量。',
      observe: site(
        '谁在推小车',
        '小车把轻弹簧压短，锁扣刚松开。轨道光滑，弹簧仍在弹性限度内。',
        (_, done) => recoil(done),
        pick(
          '弹簧向右推车的力由谁的形变产生？',
          ['弹簧的形变', '小车外壳的形变', '锁扣的形变'],
          [
            '受压的弹簧要恢复原长，向右推开小车。',
            '小车外壳的形变能对弹簧施力。题中要找的力作用在哪个物体上？',
            '锁扣已经松开，小车还受到谁的推力？',
          ],
          [
            '把受力物体圈出来。',
            '接触处的两个物体都可能形变。对方施加在小车上的弹力，来自谁恢复原状的趋势？',
          ],
          '弹簧形变产生推车的力，小车形变也产生推弹簧的力。这一对力等大反向，分别作用在两个物体上。判断受力时，先把施力者和受力者写清楚。'
        )
      ),
      operate: lab(
        '给定位环换簧',
        String.raw`两根原长均为 $10\,\mathrm{cm}$ 的水平轻弹簧分别接在环的两侧，左簧劲度系数为 $100\,\mathrm{N/m}$。环沿光滑直杆移动，忽略环宽。图示每组设置的静止平衡位置，弹簧均在弹性限度内。`,
        {
          goal: String.raw`左端为零。让环平衡在 $14\,\mathrm{cm}$ 红标处，且右簧伸长量不超过 $3\,\mathrm{cm}$。`,
          controls: [
            { name: '两固定端的距离', labels: ['24 cm', '26 cm', '28 cm', '30 cm'] },
            { name: '右簧劲度系数', labels: ['50 N/m', '100 N/m', '200 N/m', '300 N/m'] },
          ],
          picture: double,
          meters: (v) => [
            ['左簧拉力', fmt(pair(v).left) + ' N'],
            ['右簧总长', fmt(pair(v).right + 10) + ' cm'],
          ],
          check: (v) => {
            const { x, right, k } = pair(v)
            if (x < 14)
              return k === 300
                ? '环偏左。右簧已是最硬的一档，试着增大两个固定端的距离。'
                : '环还在红标左边。保持两端距离，换更硬的右簧，看看环怎么移动。'
            if (x > 14) return '环偏右。若要减小左簧的伸长量，可以缩短两端距离，或换软一点的右簧。'
            return right > 3 ? '环对准了，但右簧拉得太长。能否让它拉得更短，同时保持同样的拉力？' : true
          },
          hints: [
            '先求红标处左簧伸长了多少。',
            '环静止时两个水平拉力等大。理想弹簧拉力等于劲度系数乘伸长量。',
            String.raw`右簧也需提供 $4\,\mathrm N$。用 $\Delta l=F/k$ 试算可用的伸长量，再把左右簧的总长度相加。`,
          ],
          pass: '左簧伸长 4 cm，右簧伸长 2 cm。右簧硬一倍，所以两簧对环的拉力都是 4 N。',
          submit: '检查回位',
        }
      ),
      discover: site(
        '两个相反的力如何配对',
        '定位环静止，左右弹簧都被拉长。只看水平方向。',
        (_, done) => interactions(done),
        pick(
          '与左簧对环的拉力构成相互作用力的是哪个力？',
          ['环对左簧的拉力', '右簧对环的拉力', '环对右簧的拉力'],
          [
            '交换同一对物体的施力者和受力者，得到另一侧的力。',
            '这两个力都作用于环，恰好使它在水平方向平衡。',
            '虽然也由环施力，但它作用于另一个弹簧。',
          ],
          ['只圈出左簧和环的连接处。', '把“甲对乙”改写成“乙对甲”，物体名称一个也不能换。'],
          '相互作用力分别作用在两物体上，运动中也等大反向。平衡力作用于同一物体上。若环开始加速，左右拉力可以不等，左簧和环之间那一对力仍然等大。'
        )
      ),
      derive: site(
        '弹力图线为什么不从原点出发',
        '把一根理想轻弹簧水平放置，左端固定。记录右端受到的拉力大小与静止时的弹簧长度，均未超出弹性限度。',
        calibration,
        ask(
          '这根弹簧的原长是多少厘米？',
          12,
          'cm',
          '读横轴前，先想弹簧不受拉力时对应图线的哪一个点。',
          ['原长是没有发生形变时的长度。', '沿直线找到拉力降到零的位置，再读横坐标。'],
          String.raw`这里横轴表示总长 $l$。在 $l=12\,\mathrm{cm}$ 时，拉力为零，故 $l_0=12\,\mathrm{cm}$。伸长量要由 $l-l_0$ 得到。`
        ),
        ask(
          '用图上的两个标定点求劲度系数。',
          150,
          'N/m',
          '用拉力之差除以长度之差，分母要换成米。',
          [
            '看拉力从 3 N 变到 9 N 时，长度增加多少。',
            String.raw`用 $F=k(l-l_0)$ 写两个状态，两式相减便会消去原长。`,
          ],
          String.raw`拉力增加 $6\,\mathrm N$，长度增加 $4\,\mathrm{cm}=0.04\,\mathrm m$。所以 $k=6/0.04=150$ 牛每米。用两个相距较远的点求斜率，读数误差的相对影响通常较小。`
        ),
        pick(
          String.raw`把右端接到环上，现将弹簧压到 $10\,\mathrm{cm}$。弹簧对环的弹力怎样？`,
          ['向右，3 N', '向左，3 N', '向右，15 N'],
          [
            '压短 2 厘米，右端有向右复原的趋势。',
            '弹簧已经比原长短，若解除限制，右端会往哪边移动？',
            '乘劲度系数的是形变量的大小。总长中有多少是形变？',
          ],
          ['先判断弹簧受到的是拉伸还是压缩。', String.raw`弹力大小 $F=k|l-l_0|$。方向由恢复原长的趋势确定。`],
          String.raw`压缩量为 $0.02\,\mathrm m$，弹力为 $3\,\mathrm N$。若改为拉到 $14\,\mathrm{cm}$，大小仍为 $3\,\mathrm N$，方向改为向左。`
        )
      ),
      guide: site(
        '限位绳真的受力了吗',
        String.raw`重 $10\,\mathrm N$ 的小球挂在原长 $20\,\mathrm{cm}$、劲度系数 $200\,\mathrm{N/m}$ 的竖直轻弹簧下端。可以在相同两挂点之间加一条不可伸长的轻绳。只分析静止状态，弹簧在弹性限度内。`,
        hanger,
        ask(
          '先不装绳。小球静止时，弹簧总长是多少厘米？',
          25,
          'cm',
          '由平衡求出的是弹簧拉力，再除以劲度系数得到伸长量。最后检查问的是哪一种长度。',
          ['只画小球，向上有哪些力？', '把伸长量换成厘米后，加到原长上。'],
          String.raw`弹簧承担全部重力，因此伸长 $10/200=0.05$ 米，即 $5\,\mathrm{cm}$，总长为 $25\,\mathrm{cm}$。这是判断绳会不会绷紧的基准。`
        ),
        ask(
          String.raw`装上长 $23\,\mathrm{cm}$ 的限位绳。小球静止时，绳的张力是多少？`,
          4,
          'N',
          '限位绳拉直后，弹簧仍在拉球。算出弹簧已承担的部分。',
          [
            '若绳松弛，弹簧会拉长到 25 cm。这条绳允许吗？',
            '把实际挂点间距代入弹簧的形变量，再写小球的竖直平衡。',
          ],
          String.raw`绳拉直，弹簧只能伸长 $3\,\mathrm{cm}$。弹力 $200\times0.03=6$ 牛，余下的 $4\,\mathrm N$ 由绳承担。`
        ),
        pick(
          String.raw`改接长 $26\,\mathrm{cm}$ 的绳，哪种状态成立？`,
          ['绳松弛，弹簧长 25 cm', '绳拉直，弹簧长 26 cm', '绳与弹簧各承受 5 N'],
          [
            '只靠弹簧便能达到平衡，此时绳还有一厘米余量。',
            '若弹簧拉至 26 cm，它单独产生的拉力比球重还大。轻绳能否向下推球？',
            '共同连接不意味着均分。先检查绳长是否允许绳被拉直。',
          ],
          ['假设绳绷紧，算弹簧拉力。', '轻绳只能提供拉力。如果平衡要求负的绳张力，就要舍弃这一假设。'],
          String.raw`拉至 $26\,\mathrm{cm}$ 将产生 $12\,\mathrm N$ 弹力，无法与 $10\,\mathrm N$ 的重力平衡。实际绳松弛、张力为零。`
        ),
        ask(
          String.raw`若绳恰为 $25\,\mathrm{cm}$，外观看上去是直的，张力有多大？`,
          0,
          'N',
          '把这个长度代回弹簧的弹力关系，比较弹力和重力。',
          ['绳长恰好等于没有绳时的平衡长度。', '只由竖直方向的合力为零确定张力。'],
          String.raw`弹簧恰好承担 $10\,\mathrm N$，绳张力为零。几何上刚拉直的临界状态，可以没有张力。`
        )
      ),
    }
  }

  {
    function wall(x, y, height) {
      return crisp(
        r(x, y, 20, height, ink) +
          r(x + 2, y, 4, height, '#8aa7a3') +
          rep(
            Math.floor(height / 15),
            (i) =>
              r(x + 7, y + i * 15 + 1, 11, 13, '#5e7d7a') +
              r(x + 8, y + i * 15 + 1, 9, 3, '#bfd0b8') +
              r(x + 2, y + i * 15 + 5, 2, 6, ivory)
          )
      )
    }
    function shoe(P, pull, weight, shown, friction = 0) {
      const k = 2.25
      return pane(
        `打磨头重 ${weight} 牛。顶杆水平向右推 ${P} 牛。${pull ? '绳竖直向上拉 ' + pull + ' 牛。' : '未接绳。'}` +
          (shown ? `摩擦力向${friction > 0 ? '上' : '下'}，大小 ${Math.abs(friction)} 牛。` : '摩擦力待判。'),
        r(9, 9, 139, 179, '#d8eeed') +
          wall(122, 10, 177) +
          rail(10, 164, 122, 13) +
          panel(16, 80, 38, 49, 'slate') +
          crisp(
            r(53, 95, 26, 19, edge) +
              r(53, 99, 26, 4, ice) +
              r(69, 84, 11, 41, ink) +
              r(72, 87, 5, 35, light) +
              r(77, 89, 3, 32, ivory) +
              rep(5, (i) => r(22, 91 + i * 6, 22, 4, i < Math.round(P / 4) ? honey : '#26434d'))
          ) +
          panel(80, 82, 41, 45, 'ochre') +
          r(119, 83, 3, 43, '#9b4935') +
          (pull ? l(101, 36, 101, 83, ink, 2.5) + pulley(101, 33, 12) + r(97, 33, 8, 3, gray) : '') +
          label(78, 155, '光滑顶杆', ink, 14) +
          panel(231, 82, 49, 44, 'slate') +
          arrow(231 - P * k, 104, 231, 104, blue, 2.6) +
          label(206, 92, 'P', blue, 16) +
          arrow(280 + P * k, 104, 280, 104, teal, 2.6) +
          label(309, 92, 'N', teal, 16) +
          (pull
            ? arrow(255, 82, 255, 82 - pull * k, teal, 2.6) + label(270, 89 - pull * k, 'F', teal, 16)
            : '') +
          arrow(255, 126, 255, 126 + weight * k, ink, 2.6) +
          t(272, 128 + weight * k, 'G', ink, 16) +
          (shown
            ? arrow(282, 104, 282, 104 - friction * k, brick, 2.8) +
              label(296, 111 - friction * k, 'f', brick, 16)
            : '') +
          t(253, 190, shown ? '已补上摩擦力' : '摩擦力待判', shown ? brick : gray, 15),
        202
      )
    }
    const trial = ([i, j]) => {
      const P = [6, 10, 12, 18][i],
        F = 6 + 6 * j
      const required = 18 - F,
        limit = 0.5 * P,
        moves = Math.abs(required) > limit
      return {
        P,
        F,
        required,
        limit,
        status: moves ? (required > 0 ? '开始下滑' : '开始上滑') : '保持静止',
        moves,
      }
    }
    function switchForce(done) {
      return pane(
        done
          ? '绳拉 12 牛时静摩擦向上，拉 24 牛时静摩擦向下。'
          : '同样的打磨头，绳分别向上拉 12 牛和 24 牛，两次都保持静止。',
        rep(2, (i) => {
          const x = 87 + 179 * i,
            pull = i ? 24 : 12
          return (
            t(x, 22, '墙面压力 18 N', gray, 14) +
            wall(x + 22, 39, 120) +
            panel(x - 22, 86, 44, 34, 'ochre') +
            arrow(x, 86, x, 86 - 2 * pull, teal, 2.6) +
            label(x - 12, 92 - 2 * pull, pull + ' N', teal, 14, 'end') +
            arrow(x, 120, x, 156, ink, 2.5) +
            t(x - 9, 151, '18 N', ink, 14, 'end') +
            (done
              ? arrow(x + 19, 103, x + 19, i ? 115 : 91, brick, 2.6) +
                t(x, 185, i ? '摩擦向下 6 N' : '摩擦向上 6 N', brick, 15)
              : t(x, 185, '摩擦力？', gray, 15))
          )
        }) + l(178, 18, 178, 185, line, 1.6),
        203
      )
    }
    function friction(i, done) {
      if (!i)
        return pane(
          done
            ? '水平方向加速度为零，两侧水平力大小均为 20 牛。'
            : '顶杆向右压 20 牛。墙对打磨头的力只画出了法向分量，求其大小。',
          wall(216, 14, 136) +
            panel(140, 54, 76, 57, 'ochre') +
            arrow(55, 82, 140, 82, blue, 2.8) +
            label(88, 66, '20 N', blue, 15) +
            l(301, 82, 216, 82, white, 5.2) +
            arrow(301, 82, 216, 82, teal, 2.8) +
            label(272, 66, done ? '20 N' : 'N ?', teal, 15) +
            arrow(176, 111, 176, 162, ink, 2.8) +
            label(161, 151, '12 N', ink, 14, 'end') +
            t(180, 190, '先看水平方向 · 未画摩擦力', gray, 14)
        )
      const F = i === 2 ? 3 : 17
      return pane(
        `沿竖直墙面方向，重力 12 牛，向上拉力 ${F} 牛。${i === 3 ? '已在下滑。' : '从静止试放。'}` +
          (done ? (i === 1 ? '需要向下 5 牛静摩擦力。' : '向上滑动摩擦力为 6 牛。') : ''),
        t(180, 21, i === 3 ? '已在下滑' : '从静止试放', ink, 15) +
          wall(136, 44, 117) +
          panel(87, 98, 49, 29, 'ochre') +
          arrow(110, 98, 110, 98 - F * 3.4, teal, 2.6) +
          label(94, 103 - F * 3.4, F + ' N', teal, 15, 'end') +
          arrow(110, 127, 110, 168, ink, 2.6) +
          label(94, 165, '12 N', ink, 15, 'end') +
          (i === 3 ? arrow(54, 81, 54, 133, blue, 2.6) + t(38, 105, 'v', blue, 16) : '') +
          (done ? arrow(130, 108, 130, i === 1 ? 125 : 87.6, brick, 2.7) : '') +
          t(257, 60, '最大静摩擦力', ink, 14) +
          r(192, 78, 128, 8, mint) +
          t(257, 109, done ? '8 N' : '0.40 × 20 N', teal, 15) +
          t(257, 154, done ? (i === 1 ? '静摩擦向下' : '滑动摩擦向上') : '能否用静摩擦？', brick, 15) +
          t(181, 192, '沿墙方向的力', gray, 14)
      )
    }
    function measured(i, done) {
      if (i < 2) {
        const { X, Y, axes, trace, point } = graph({
          x1: 5,
          y1: 10,
          xt: [0, 1, 2, 3, 4, 5],
          yt: [0, 3, 6, 9],
          yname: '摩擦力大小 (N)',
        })
        return pane(
          '摩擦力在前三秒从零增加到 9 牛，开始滑动后降到 6 牛并保持不变。' +
            (done ? (i ? '滑动段摩擦力为 6 牛。' : '第 2 秒末还是静摩擦，第 5 秒末已是滑动摩擦。') : ''),
          axes +
            trace(
              [
                [0, 0],
                [3, 9],
              ],
              teal
            ) +
            point(3, 9, teal) +
            trace(
              [
                [3, 6],
                [5, 6],
              ],
              brick
            ) +
            o(X(3), Y(6), 3.8, white, brick, 1.8) +
            dash(X(3), Y(9), X(3), Y(6), gray, 1.2) +
            (i || done ? label(104, 67, '静摩擦', teal, 15) + label(258, 120, '滑动摩擦', brick, 15) : '') +
            (i === 0 && done
              ? point(2, 6, teal) + point(5, 6) + dash(X(2), Y(6), X(5), Y(6), gray, 1.2)
              : i && done
                ? label(241, 78, '6 N', brick, 15)
                : '')
        )
      }
      return pane(
        done
          ? '拉力向上分量 8 牛，水平分量 6 牛。支持力 12 牛，只能提供 5.4 牛的最大静摩擦力。'
          : '物块置于水平木板上，受斜向右上 10 牛拉力，重力 20 牛。',
        hatch(25, 153, 335) +
          crate(79, 153, 62, 40, 'sand') +
          arrow(79, 127, 139, 47, teal, 2.7) +
          label(77, 73, '10 N', teal, 16) +
          dash(79, 127, 178, 127, gray) +
          arc(79, 127, 36, -53.13, 0, ink) +
          t(127, 106, 'θ', ink, 15) +
          (done
            ? dash(139, 47, 139, 127, blue, 1.5) +
              label(161, 87, '8 N', blue, 14) +
              label(111, 145, '6 N', blue, 14) +
              t(259, 76, '支持力 12 N', ink, 15) +
              t(259, 115, '静摩擦上限 5.4 N', brick, 14)
            : t(253, 69, 'sin θ = 0.8', ink, 16) + t(253, 108, 'cos θ = 0.6', ink, 16)) +
          t(180, 186, '仍用原来的接触材料', gray, 14)
      )
    }
    islandMissions['P03-2'] = {
      title: '岩壁检修台',
      crew: 'belt',
      brief: '调压紧力和绳拉力，找到将要上滑的边界。',
      intro: '竖井的打磨头由顶杆压在墙上。控制器需要一条界线，刚好能拽住打磨头，再加一点拉力就会让它上滑。',
      observe: site(
        '谁托住了打磨头',
        String.raw`光滑的水平顶杆把重 $12\,\mathrm N$ 的打磨头压在竖直粗糙墙面上。没有吊绳，它仍能静止。忽略转动。`,
        (_, done) => shoe(20, 0, 12, done, 12),
        pick(
          '哪个力平衡了打磨头的重力？',
          ['墙给打磨头向上的静摩擦力', '水平顶杆的推力', '墙给打磨头的支持力'],
          [
            '如果墙面光滑，打磨头就会向下滑。现在墙面阻止了这种趋势。',
            '光滑顶杆沿水平方向推，竖直分量多大？',
            '墙面竖直，支持力垂直于墙面。',
          ],
          ['重力竖直向下，想保持静止，必有一个力向上。', '接触面可以沿法线提供支持力，沿切线提供摩擦力。'],
          '顶杆的推力与墙面的支持力都沿水平方向。重力使打磨头有沿墙下滑的趋势，静摩擦力向上，恰好等于重力。'
        )
      ),
      operate: lab(
        '找到上滑的临界状态',
        String.raw`打磨头重 $18\,\mathrm N$。光滑顶杆向右推，吊绳竖直向上拉。最大静摩擦力为墙面压力的 $0.50$ 倍。每次从静止试放，忽略转动。`,
        {
          goal: '使打磨头仍旧静止，静摩擦力已向下达到上限。再增加一点绳拉力就会上滑。',
          controls: [
            { name: '水平推力 P', labels: ['6 N', '10 N', '12 N', '18 N'] },
            { name: '绳拉力 F', labels: ['6 N', '12 N', '18 N', '24 N'] },
          ],
          picture: (v, done) => shoe(trial(v).P, trial(v).F, 18, done, -6),
          meters: (v) => [
            ['最大静摩擦力', fmt(trial(v).limit) + ' N'],
            ['试放状态', trial(v).status],
          ],
          check: (v) => {
            const { required, limit, moves } = trial(v)
            if (required >= 0)
              return required === 0
                ? '现在绳拉力刚好抵消重力。还没有向上滑的趋势。'
                : '若墙光滑，打磨头会向下滑。需要更强的向上拉力。'
            if (moves) return '已经向上滑了。增大压力，让最大静摩擦力也变大。'
            return -required === limit
              ? true
              : '静摩擦力还没到上限。保持绳拉力，逐级减小压力，找到刚好不滑的状态。'
          },
          hints: [
            '假想墙面暂时光滑，绳拉力要多大才会让打磨头有上滑趋势？',
            '竖直方向用绳拉力减重力，得到所需的向下静摩擦力。',
            String.raw`墙面支持力大小 $N=P$。上滑边界满足 $F-18\,\mathrm N=0.50P$，而且 $F>18\,\mathrm N$。`,
          ],
          pass: '绳向上拉 24 N，重力向下 18 N，缺少向下 6 N。压力为 12 N 时，静摩擦力刚好能补齐。',
          submit: '试放打磨头',
        }
      ),
      discover: site(
        '同样压紧，摩擦力能换向吗',
        String.raw`打磨头重 $18\,\mathrm N$。两次墙面压力都为 $18\,\mathrm N$，最大静摩擦力为 $9\,\mathrm N$。绳拉力先后调到 $12\,\mathrm N$ 和 $24\,\mathrm N$，两次都保持静止。`,
        (_, done) => switchForce(done),
        pick(
          '从左图到右图，静摩擦力怎样变化？',
          ['大小不变，方向由上变下', '始终向上，大小随拉力增大', '始终等于 9 N，只改变方向'],
          [
            '两次都差 6 N 才平衡，但要补的方向不同。',
            '重力没有变，绳拉力超过重力后，打磨头有向哪边滑的趋势？',
            '9 N 是能提供的上限。实际需要多大？',
          ],
          ['先忽略墙面的摩擦，比较拉力和重力。', '未滑动时，静摩擦力恰好补足竖直方向的合力。'],
          String.raw`取向上为正，静止时 $f=G-F$，两次分别为 $+6\,\mathrm N$ 和 $-6\,\mathrm N$。把绳拉力连续调大，经过 $18\,\mathrm N$ 时摩擦力恰为零。`
        )
      ),
      derive: site(
        '先算需要多少，再查能否提供',
        String.raw`换用重 $12\,\mathrm N$ 的打磨头。水平顶杆光滑，推力 $20\,\mathrm N$。粗糙竖直墙面的最大静摩擦力为压力的 $0.40$ 倍，动摩擦因数 $0.30$。不计转动。`,
        friction,
        ask(
          '打磨头受到的墙面支持力多大？',
          20,
          'N',
          '支持力方向垂直于墙面。重力在这个方向有分量吗？',
          ['从正对墙面的方向观察，打磨头不会陷进墙里。', '打磨头水平方向只有顶杆推力和墙的支持力。'],
          String.raw`水平方向合力为零，$N=P=20\,\mathrm N$。所以最大静摩擦力为 $8\,\mathrm N$，若发生滑动，滑动摩擦力大小为 $6\,\mathrm N$。`
        ),
        pick(
          String.raw`绳向上拉 $17\,\mathrm N$，打磨头从静止试放，墙的摩擦力怎样？`,
          ['向下 5 N', '向下 8 N', '向上 5 N'],
          [
            '只需向下 5 N 就能平衡，没超出上限。',
            '静摩擦力会在上限内随实际需要调节。',
            '若摩擦力再向上，绳拉力和摩擦力之和还能平衡重力吗？',
          ],
          ['先假设打磨头保持静止，求所需摩擦力。', '只要大小不超过 8 N，这个假设就能成立。'],
          String.raw`绳拉力比重力大 $5\,\mathrm N$，所以需要 $5\,\mathrm N$ 向下的静摩擦力。这时没有相对滑动，不用 $\mu N$ 计算实际摩擦力。`
        ),
        ask(
          String.raw`另一次只用 $3\,\mathrm N$ 向上拉。试放后，打磨头滑动时摩擦力的大小是多少？`,
          6,
          'N',
          '想托住打磨头需要 9 N，先检查能不能保持静止。',
          ['若所需静摩擦力超过上限，接触面间就会发生相对滑动。', '发生滑动后改用动摩擦因数乘支持力大小。'],
          String.raw`$12-3=9$ 牛，超过静摩擦上限，打磨头下滑。实际滑动摩擦力向上，大小为 $0.30\times20\,\mathrm N=6\,\mathrm N$。`
        ),
        pick(
          String.raw`打磨头正在下滑，突然把绳拉力调回 $17\,\mathrm N$。速度还没降到零时，墙的摩擦力怎样？`,
          ['仍向上 6 N', '立刻向下 5 N', '立刻向下 6 N'],
          [
            '此时打磨头相对墙仍向下滑，摩擦力方向还没改变。',
            '向下 5 N 是静止时需要的摩擦力。先检查现在是否静止。',
            '绳拉力可以改变速度。它刚变化时，下滑速度立即反向了吗？',
          ],
          ['分开看速度方向和合力方向。', '只有相对滑动消失后，才要重新判断能否保持相对静止。'],
          '在下滑尚未停止时，滑动摩擦力始终向上。此时合力也向上，所以下滑变慢。停下后，才转为向下 5 N 的静摩擦力。'
        )
      ),
      guide: site(
        '从摩擦力记录反查材料',
        String.raw`重 $20\,\mathrm N$ 的木块静置在水平板上。水平拉力从零开始均匀增大，图中记录摩擦力的大小。假设最大静摩擦力与压力成正比，动摩擦因数恒定。`,
        measured,
        pick(
          String.raw`第 $2$ 秒末与第 $5$ 秒末的摩擦力大小相等，接触状态也相同吗？`,
          ['前者为静摩擦，后者为滑动摩擦', '都是静摩擦', '都是滑动摩擦'],
          [
            '摩擦力随拉力增大的阶段与大小不再改变的阶段要分开判断。',
            '拉力仍在增大，若持续静止，水平摩擦力应怎样变？',
            '压力没变。若一直在滑动，前段的摩擦力为何能持续增大？',
          ],
          ['找到图线突然降低的时刻。', '水平拉动时，滑动摩擦力大小恒定。静摩擦力在上限内能随拉力改变。'],
          String.raw`木块从静止开始。第 $3$ 秒末附近先达到静摩擦上限 $9\,\mathrm N$，随后开始滑动，摩擦力降到 $6\,\mathrm N$。只看一次读数不能认定接触状态。`
        ),
        ask(
          '这两种材料之间的动摩擦因数为多少？',
          0.3,
          '',
          '选用滑动后的平台读数，峰值对应最大静摩擦力。',
          ['拉力沿水平方向，先确定支持力。', '用滑动摩擦力与支持力之比求动摩擦因数。'],
          String.raw`$\mu=6/20=0.30$。另有最大静摩擦力与压力之比 $9/20=0.45$，两者要分开使用。`
        ),
        pick(
          String.raw`换成斜向右上的 $10\,\mathrm N$ 拉力，$\sin\theta=0.8$，$\cos\theta=0.6$。从静止释放，木块会向右滑吗？`,
          [
            '会，水平拉力超过新的静摩擦上限',
            '不会，水平拉力小于原来的 9 N',
            '刚好不滑，水平拉力等于原来的 6 N',
          ],
          [
            '向上的分力减小了压力，静摩擦上限也随之降低。',
            '原来的上限对应 20 N 的压力。拉力改为斜向上后，压力还一样吗？',
            '判断能否开始滑动要查现在的静摩擦上限。此前的滑动读数不能替代它。',
          ],
          ['把拉力分解，根据竖直平衡更新支持力。', '按相同材料的静摩擦上限与压力之比，计算新的上限。'],
          String.raw`压力为 $(20-8)\,\mathrm N=12\,\mathrm N$，最大静摩擦力降为 $0.45\times12\,\mathrm N=5.4\,\mathrm N$，小于水平分力 $6\,\mathrm N$。木块滑动后，摩擦力为 $0.30\times12\,\mathrm N=3.6\,\mathrm N$。`
        )
      ),
    }
  }

  {
    function lamp(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          r(-2, 0, 4, 11, ink) +
            r(-15, 9, 30, 24, ink) +
            r(-13, 11, 26, 19, honey) +
            r(-10, 14, 20, 13, '#ffce43') +
            r(-8, 14, 16, 13, '#fff9b0') +
            r(-6, 15, 8, 9, white) +
            r(-15, 17, 30, 2, ink) +
            r(-2, 12, 4, 19, ink) +
            r(-17, 9, 34, 4, edge) +
            r(-12, 5, 24, 4, edge) +
            r(-10, 4, 20, 2, mint) +
            r(-17, 30, 34, 4, edge) +
            r(-8, 34, 16, 3, ink) +
            r(-3, 37, 6, 4, orange)
        ),
        0,
        k
      )
    }
    function spread(done) {
      return pane(
        done
          ? '同样大的两拉力，夹角增大时，向上的合力变小。'
          : '两根同样长的绳以相同的力对称向上拉。左图夹角较小，右图夹角较大。',
        horizon(144) +
          water(144, 54) +
          rep(2, (i) => {
            const x = i ? 267 : 91,
              y = 126,
              dx = i ? 60 : 45,
              dy = i ? 45 : 60
            return (
              arrow(x, y, x - dx, y - dy, teal, 2.8) +
              arrow(x, y, x + dx, y - dy, teal, 2.8) +
              (done
                ? arrow(x, y, x, y - 2 * dy, brick, 2.6) +
                  dash(x - dx, y - dy, x, y - 2 * dy, gray, 1.3) +
                  dash(x + dx, y - dy, x, y - 2 * dy, gray, 1.3)
                : dash(x, y, x, 24, gray, 1.3)) +
              lamp(x, y, 0.88) +
              wheel(x, y, 6, 'ochre') +
              label(x, 185, i ? '开口较大' : '开口较小', ink, 15)
            )
          }) +
          dash(178, 15, 178, 179, line),
        204
      )
    }
    const anchors = [
      [4, 3],
      [3, 4],
      [0, 5],
    ]
    const forces = ([i, j]) => {
      const [x, y] = anchors[i],
        T = 20 + 10 * j
      return { x, y, T, h: (x * T) / 5, v: (y * T) / 5 }
    }
    function crane(v, done) {
      const { x, y, T, h, v: up } = forces(v)
      const X = (n) => 95 + n * 15,
        Y = (n) => 122 - n * 15
      const r = 1.42,
        baseX = 267,
        baseY = 137
      const ax = baseX - h * r,
        ay = baseY - up * r,
        bx = ax + 24 * r,
        by = ay - 18 * r,
        end = by + 50 * r
      return pane(
        `左锚点在环左方 ${x} 米、上方 ${y} 米，张力 ${T} 牛。右锚点在环右方 4 米、上方 3 米。右图把两绳拉力和重力首尾相接。`,
        horizon(147) +
          water(147, 54) +
          rail(11, 27, 178) +
          panel(12, 33, 11, 132, 'slate') +
          panel(165, 33, 11, 132, 'slate') +
          rep(3, (i) => {
            const [dx, dy] = anchors[i],
              active = i === v[0]
            return wheel(X(-dx), Y(dy), active ? 7 : 5, active ? 'ochre' : 'slate')
          }) +
          l(X(-x), Y(y), X(0), Y(0), blue, 3) +
          l(X(0), Y(0), X(4), Y(3), teal, 3) +
          pulley(X(4), Y(3), 7) +
          lamp(X(0), Y(0), 0.98) +
          wheel(X(0), Y(0), 6, 'ochre') +
          label(55, 120, T + ' N', blue, 14) +
          label(143, 120, '30 N', teal, 14) +
          label(94, 183, '灯重 50 N', ink, 14) +
          islandInk.r(180, 0, 180, 207, '#eff8f5') +
          t(268, 21, '三个力首尾相接', ink, 15) +
          arrow(baseX, baseY, ax, ay, blue, 2.7) +
          arrow(ax, ay, bx, by, teal, 2.7) +
          arrow(bx, by, bx, end, brick, 2.7) +
          dash(baseX, baseY, bx, end, gray, 1.6, '3 3') +
          dot(baseX, baseY, 3, ink) +
          bulb(bx, end, 4, done ? teal : brick) +
          t(266, 192, done ? '首尾重合' : '从黑点出发', ink, 15),
        207
      )
    }
    function balance(done) {
      return pane(
        done
          ? '两根绳各拉 30 牛，水平分量抵消，竖直分量共 36 牛，仍少 14 牛。'
          : '灯重 50 牛，两根绳沿左右对称的方向各拉 30 牛，水平与竖直长度比 4 比 3。',
        t(182, 21, '每根绳拉力 30 N', ink, 16) +
          arrow(181, 98, 117, 50, teal, 2.8) +
          arrow(181, 98, 245, 50, blue, 2.8) +
          arrow(181, 98, 181, 178, brick, 2.8) +
          dot(181, 98, 4, ink) +
          t(197, 180, '50 N', brick, 15, 'start') +
          dash(117, 50, 117, 98, teal) +
          dash(245, 50, 245, 98, blue) +
          dash(117, 98, 245, 98, gray) +
          label(149, 117, done ? '24 N' : '4', teal, 14) +
          label(214, 117, done ? '24 N' : '4', blue, 14) +
          label(96, 78, done ? '18 N' : '3', teal, 14) +
          label(269, 78, done ? '18 N' : '3', blue, 14) +
          (done ? label(87, 152, '向上共 36 N', teal, 14) : label(89, 152, '只给方向比', gray, 14))
      )
    }
    function resolve(i, done) {
      const x = 162,
        y = i === 1 ? 94 : 124
      if (i === 2) {
        return pane(
          done
            ? '左绳向左 15 牛、向上 8 牛，合成为 17 牛。'
            : '左绳拉力的水平、竖直分量互相垂直，求合力大小。',
          arrow(280, 146, 85, 146, blue, 2.8) +
            arrow(85, 146, 85, 42, blue, 2.8) +
            p('M85 130h16v16', gray, 1.6) +
            t(178, 171, '15 N', blue, 16) +
            t(53, 101, '8 N', blue, 16) +
            arrow(280, 146, 85, 42, brick, 2.8) +
            label(191, 72, done ? '17 N' : '左绳拉力？', brick, 16)
        )
      }
      const parts = done
      return pane(
        i
          ? done
            ? '右绳向上 20 牛，左绳向上 8 牛，两者合计 28 牛。'
            : '右绳向右 15 牛、向上 20 牛，向下的重力为 28 牛。'
          : done
            ? '拉力 25 牛，水平分量 15 牛。'
            : '右绳的水平与竖直方向比为 3 比 4，绳拉力 25 牛。',
        (i
          ? arrow(x, y, x + 48, y - 64, teal, 2.8) +
            label(139, 46, '25 N', teal, 15) +
            dash(x, y, x + 48, y, blue, 1.6) +
            dash(x + 48, y, x + 48, y - 64, blue, 1.6) +
            label(193, 115, '15 N', blue, 15) +
            label(245, 68, '20 N', blue, 15) +
            arrow(x, y, x - 48, y - 25.6, blue, 2.5) +
            (done
              ? dash(x - 48, y, x - 48, y - 25.6, gray) +
                dash(x - 48, y, x, y, gray) +
                label(82, 88, '8 N', blue, 15)
              : '') +
            arrow(x, y, x, y + 89.6, brick, 2.6) +
            label(144, 180, '28 N', brick, 14, 'end')
          : arrow(x, y, x + 63, y - 84, teal, 2.8) +
            label(149, 72, '25 N', teal, 15) +
            dash(x, y, x + 63, y, blue, 1.6) +
            dash(x + 63, y, x + 63, y - 84, blue, 1.6) +
            label(195, 145, parts ? '15 N' : '3 m', blue, 15) +
            label(255, 87, parts ? '20 N' : '4 m', blue, 15) +
            t(182, 179, '绳长 5 m', ink, 15)) + dot(x, y, 4, ink),
        205
      )
    }
    // A force triangle has a fixed vertical side. The endpoint of the
    // left-hand tension moves along one line as the other direction turns.
    function swing(i, done) {
      if (i === 0) {
        return pane(
          done ? '绳拉力的合力固定竖直向上，大小 45 牛。' : '左绳方向不变，右绳逐渐向上转动，绳结位置固定。',
          horizon(151) +
            water(151, 45) +
            l(165, 124, 65, 49, blue, 3) +
            wheel(65, 49, 8) +
            l(165, 124, 300, 124, teal, 2.8) +
            wheel(300, 124, 7, 'ochre') +
            dash(165, 124, 246, 16, teal, 1.6) +
            arcArrow(165, 124, 94, 0, -52, teal, 2.3) +
            dash(65, 49, 65, 124, gray) +
            dash(65, 124, 165, 124, gray) +
            label(46, 93, '3', blue, 15) +
            label(116, 142, '4', blue, 15) +
            label(110, 25, '左绳方向比', blue, 14) +
            lamp(165, 124, 1) +
            wheel(165, 124, 6, 'ochre') +
            (done
              ? arrow(165, 124, 165, 52, brick, 2.8) + label(193, 52, '45 N', brick, 15)
              : label(285, 58, '缓慢抬升', teal, 14)) +
            label(167, 188, '灯重 45 N', ink, 15)
        )
      }
      const limit = i === 3
      // Left cable has direction (−.8, .6); the permitted right directions
      // either include the perpendicular (.6, .8) or stop earlier at (.8, .6).
      const x = 228,
        y = 172,
        k = 3.2
      const point = (T) => [x - 0.8 * T * k, y - 0.6 * T * k]
      const target = [x, y - 45 * k]
      const best = point(27),
        cap = point(37.5)
      const spot = limit ? cap : best
      const value = limit ? '37.5 N' : '36 N'
      const showPerp = i !== 1 || done
      return pane(
        [
          '',
          done ? '从固定终点到左拉力所在直线的垂线最短。' : '两绳合力固定，第二根绳所需的拉力长度怎样比较？',
          done
            ? '右绳与左绳垂直时，右拉力为 36 牛。'
            : '左绳对应的水平、竖直长度比为 4 比 3，求竖直合力在垂线方向的分量。',
          done
            ? '右绳未转到垂直位置，允许范围内最小张力为 37.5 牛。'
            : '右绳的最大斜率为四分之三，够不到垂足。',
        ][i],
        arrow(x, y, ...target, ink, 2.6) +
          label(262, 97, '45 N', ink, 15) +
          dash(...point(60), x, y, blue, 1.7) +
          arrow(x, y, ...spot, blue, 2.7) +
          label(80, 89, '左绳方向', blue, 14) +
          (limit ? dash(...best, ...target, gray, 1.6) + dot(...best, 3, gray) : '') +
          (showPerp
            ? arrow(...spot, ...target, teal, 2.7) +
              (limit ? '' : p(`M${best[0] + 8} ${best[1] + 6}l6 -8l-8 -6`, blue, 1.8)) +
              label(157, 43, done ? value : '右绳？', teal, 15)
            : [12, 37.5, 49].map((T) => arrow(...point(T), ...target, teal, 1.8, 7)).join('')) +
          dot(...target, 4, ink) +
          label(268, 31, '终点', ink, 14) +
          dot(x, y, 4, ink) +
          label(267, 177, '起点', ink, 14) +
          t(110, 188, limit ? '右绳角度受限' : showPerp ? '作垂线' : '试画几种方向', gray, 14)
      )
    }

    islandMissions['P03-3'] = {
      title: '双索灯架',
      crew: 'belt',
      brief: '给港灯挑一个锚点和一档拉力，卸下定位销。',
      intro: '港灯的右索还能用，左侧锚点却被风吹断了。换一个锚点，再调绞盘拉力，让灯在拔销后仍然悬稳。',
      observe: site(
        '拉得一样用力，合力一样吗',
        '两根绳对称拉住灯钩。只比较绳的合力，每根绳的拉力大小都保持不变。',
        (_, done) => spread(done),
        pick(
          '把两根绳之间的夹角调大，合力怎样变化？',
          ['减小', '增大', '保持不变'],
          [
            '水平方向的分量彼此抵消，每根绳能用于向上拉的分量都变小了。',
            '绳张得更开时，拉力变得更接近水平方向。',
            '力有方向。即使大小不变，向上的分量也可能改变。',
          ],
          [
            '想象两根绳都竖直，再想象它们水平向两边拉。',
            '以两力为相邻边画平行四边形，看从共同起点出发的对角线。',
          ],
          String.raw`两绳关于竖直线对称。若各与竖直方向夹角为 $\alpha$，合力大小为 $2T\cos\alpha$。夹角越大，向上分量越小。一般地，两力合力大小在 $|F_1-F_2|$ 与 $F_1+F_2$ 之间。`
        )
      ),
      operate: lab(
        '配平三支力箭头',
        String.raw`港灯重 $50\,\mathrm N$，两缆拉力都作用在同一个灯环上。右锚点在环右方 $4\,\mathrm m$、上方 $3\,\mathrm m$，右缆恒拉 $30\,\mathrm N$。左锚点坐标也从环量起。`,
        {
          goal: '选左锚点和左缆拉力。拔去定位销后，灯环要保持平衡。蓝、绿和红箭头依次是左缆力、右缆力、重力。',
          controls: [
            { name: '左锚点', labels: ['左 4 m，上 3 m', '左 3 m，上 4 m', '正上方 5 m'] },
            { name: '左缆拉力', labels: ['20 N', '30 N', '40 N', '50 N'] },
          ],
          picture: crane,
          meters: (v) => [
            ['左缆向左分量', fmt(forces(v).h) + ' N'],
            ['左缆向上分量', fmt(forces(v).v) + ' N'],
          ],
          check: (v) => {
            const { h, v: up } = forces(v)
            if (h !== 24)
              return h < 24
                ? '水平方向偏向右侧。左缆向左分量不够，注意拉力大小和角度都有影响。'
                : '水平方向偏向左侧。左缆向左分量过大。'
            return up === 32 ? true : '水平方向已经平衡。两根缆向上提的力还不够，试试更陡的左缆。'
          },
          hints: [
            '右侧三支箭头若能首尾相接成闭合的三角形，合力就是零。',
            '每根缆的水平、竖直分量之比等于锚点与灯环的横、竖距离之比。',
            String.raw`右缆向右 $24\,\mathrm N$，向上 $18\,\mathrm N$。左缆要抵消水平分量，还要补足竖直方向余下的部分。`,
          ],
          pass: '左缆拉力向左 24 N、向上 32 N，抵消了右缆的水平分量。两缆合计向上 50 N，三力首尾闭合。',
          submit: '试拔定位销',
        }
      ),
      discover: site(
        '抵消了水平分量就够了吗',
        String.raw`用两根对称钢缆，各拉 $30\,\mathrm N$。每根缆从灯环到锚点的水平距离与竖直距离之比都是 $4:3$。灯重 $50\,\mathrm N$。`,
        (_, done) => balance(done),
        pick(
          '撤掉其余约束后，灯环能保持平衡吗？',
          ['不能，竖直方向合力向下', '能，两根绳正好对称', '不能，两个 30 N 加起来超过灯重'],
          [
            '两根绳的向上分量加起来只有 36 N。',
            '两根绳关于竖直轴对称，能保证哪一个方向平衡？',
            '两个力的方向有夹角，不能直接相加大小。',
          ],
          ['先只看水平方向，再单独看竖直方向。', '每条缆的长度对应五份，其中竖直方向占三份。'],
          String.raw`每根缆向上拉 $30\times3/5=18$ 牛。两缆向上共 $36\,\mathrm N$，相较于重力还差 $14\,\mathrm N$。平衡要求每个方向的合力都为零。`
        )
      ),
      derive: site(
        '从锚点的坐标还原力',
        String.raw`换成重 $28\,\mathrm N$ 的灯。两绳拉住灯环，使它静止。右锚点在灯环右方 $3\,\mathrm m$、上方 $4\,\mathrm m$，右绳拉力为 $25\,\mathrm N$。`,
        resolve,
        ask(
          '右绳拉力的水平分量有多大？',
          15,
          'N',
          '先看水平距离在绳长中占多少。水平和竖直的比例不要颠倒。',
          ['力沿绳，力的三角形与长度的三角形相似。', '水平分量与拉力大小之比为 3 比 5。'],
          String.raw`绳长 $\sqrt{3^2+4^2}=5$ 米。右绳拉力分解为向右 $15\,\mathrm N$、向上 $20\,\mathrm N$。两个分量合起来才等效于原来的一个力。`
        ),
        ask(
          '左绳拉力的竖直分量有多大？',
          8,
          'N',
          '灯重由两根绳的竖直分量一起承担。右绳已经承担多少？',
          ['只圈出灯环和灯组成的整体。', '竖直方向合力为零，向上的两个分量之和等于重力。'],
          String.raw`左绳竖直分量为 $(28-20)\,\mathrm N=8\,\mathrm N$，水平方向还需要向左 $15\,\mathrm N$。`
        ),
        ask(
          '左绳的拉力有多大？',
          17,
          'N',
          '两个分量互相垂直。拉力对应直角三角形的斜边。',
          ['把水平、竖直分量按首尾相接画成直角三角形。', '用两直角边的平方和求斜边长度。'],
          String.raw`$T=\sqrt{15^2+8^2}\,\mathrm N=17\,\mathrm N$。还可以推知左绳在水平方向与竖直方向的距离之比为 $15:8$。`
        )
      ),
      guide: site(
        '缓慢转动右绳，什么时候最省力',
        String.raw`灯重 $45\,\mathrm N$，左绳方向固定，水平、竖直距离之比为 $4:3$。灯环位置固定，右绳从水平向右逐渐转到竖直向上。每次调整后均平衡，允许绳张力恰好为零。`,
        swing,
        pick(
          '右绳转动时，有哪个力或合力一定不变？',
          ['两根绳拉力的合力', '左绳的拉力', '右绳的拉力'],
          [
            '两绳合力始终与不变的重力平衡。',
            '方向不变并不意味着大小也不变。右绳接近竖直时，还有多大的水平分量需要抵消？',
            '方向改变了，即使大小碰巧相同，这个力也发生了变化。',
          ],
          ['从灯环整体的受力出发。', '把两根绳的拉力合成一个力，余下的重力有没有变？'],
          '两绳的合力固定竖直向上，大小为 45 N。用两根绳的拉力首尾相接，起点和终点就固定了。'
        ),
        pick(
          '把左绳拉力画在前，右绳拉力接在后。第二支箭头在什么情形下最短？',
          ['右绳与左绳垂直', '右绳与左绳对称', '右绳竖直向上'],
          [
            '右绳箭头的起点只能在蓝色直线上移动，终点固定。',
            '对称对应两绳等大。题目只要求右绳最小。',
            '竖直时右绳要承担全部重力，还能否让左绳分担一些？',
          ],
          ['把右绳拉力的终点看成固定点。', '从点到直线的所有线段中，哪一条最短？还要检查这个方向是否允许。'],
          '向蓝色直线作垂线，垂足在左绳方向的射线上，且所需右绳方向在转动范围内。所以两绳垂直时，右绳拉力最小。'
        ),
        ask(
          '右绳拉力的最小值是多少？',
          36,
          'N',
          '把竖直向上的 45 N 分解到左绳方向及其垂线方向。',
          [
            '左绳向左 4 份、向上 3 份，与它垂直且向右上的方向，水平和竖直各占几份？',
            '右绳最省力时方向为向右 3 份、向上 4 份，取竖直合力在这个方向的投影。',
          ],
          String.raw`将竖直的 $45\,\mathrm N$ 投影到垂线方向，得到 $T_{\min}=45\times4/5=36$ 牛。此时左绳拉力为 $27\,\mathrm N$。`
        ),
        ask(
          String.raw`栏杆限制了右绳的转角。现在右绳从水平转起，最陡时水平与竖直之比为 $4:3$。最小拉力变成多少？`,
          37.5,
          'N',
          '先看原来的垂线方向能否达到。不能达到时，要在允许的线段中找最短的。',
          [
            '右绳转得越陡，箭头越接近垂线。允许范围中最陡的方向与左绳关于竖直线对称。',
            '在这个边界，两绳各自分担一半的重力。',
          ],
          String.raw`原来的最优方向更陡，已不可达。最接近垂线的方向恰是两绳对称的位置，$2T\times3/5=45\,\mathrm N$，所以 $T=37.5\,\mathrm N$。求极值后要检查角度范围。`
        )
      ),
    }
  }

  {
    function constant(done) {
      return pane(
        done
          ? '等时拍下的位置等间隔，向右的牵引力与向左的阻力平衡。'
          : '小车沿水平直线运动。连续四次等时曝光，车头每次都前进一米。',
        t(180, 23, '每隔 0.5 s 拍一次', ink, 16) +
          rail(16, 92, 344) +
          rep(4, (i) => {
            const x = 50 + 84 * i
            return (
              tint(0.54 + i * 0.15, cart(x, 92, 'azure', '', 0.73)) +
              dash(x, 96, x, 133, gray) +
              t(x, 151, i + ' m', ink, 15)
            )
          }) +
          rule((n) => 50 + n * 84, 125, 0, 3, 0.25, []) +
          arrow(177, 53, 246, 53, teal, 2.6) +
          label(258, 58, '牵引力', teal, 14, 'start') +
          (done ? arrow(177, 53, 108, 53, brick, 2.6) + label(94, 58, '阻力', brick, 14, 'end') : '') +
          t(182, 188, done ? '合力为零，速度不变' : '小车始终受到阻力', done ? teal : gray, 15)
      )
    }
    const reading = ([i, j]) => {
      const m = (2 + i) / 5,
        F = [1.8, 2.3, 2.4, 2.8, 3.3][j]
      return { m, F, a: (F - 0.8) / m, net: F - 0.8 }
    }
    function lane(y, m, F, a, c) {
      const X = (t) => 36 + 35 * a * t * t
      const x = X(1)
      const drag = F - m * a
      return (
        rail(16, y, 344, 10) +
        rep(2, (i) => pulley(24 + 314 * i, y + 8, 7)) +
        cart(x, y, c, '', 0.69) +
        rep(Math.round(m * 5) - 2, (i) => panel(x - 13, y - 25 - i * 5, 26, 5, 'slate', 1)) +
        arrow(x + 22, y - 11, x + 22 + F * 15, y - 11, teal, 2.5) +
        arrow(x - 22, y - 11, x - 22 - drag * 15, y - 11, brick, 2.5) +
        rep(3, (i) => pinMark(X(i / 2), y + 18))
      )
    }
    const pinMark = (x, y) => f(`M${x} ${y - 6}l4 7h-8Z`, brick)
    function experiment(v, done) {
      const { m, F, a } = reading(v)
      return pane(
        `两车从静止出发，记录 0、0.5 和 1 秒的位置。第二组总质量 ${m} 千克，牵引力 ${F} 牛，阻力 0.8 牛。`,
        r(8, 8, 344, 73, '#e4f0eb') +
          r(8, 92, 344, 73, '#f9eddc') +
          t(20, 27, '原车 · 0.4 kg', ink, 15, 'start') +
          t(334, 27, '牵引 2.4 N', teal, 14, 'end') +
          lane(60, 0.4, 2.4, 5, 'jade') +
          t(20, 111, `换装 · ${fmt(m)} kg`, ink, 15, 'start') +
          t(334, 111, `牵引 ${F} N`, teal, 14, 'end') +
          lane(144, m, F, a, 'ochre') +
          rule((s) => 36 + s * 70, 175, 0, 4, 0.25, [0, 1, 2, 3, 4]) +
          t(333, 197, 'm', ink, 14) +
          (done ? t(179, 217, '同样的合力，位移减半', teal, 15) : ''),
        227
      )
    }
    function groups(done) {
      return pane(
        done
          ? '两次加速度都减半。A 组同时改变了合力，B 组保持合力不变。'
          : '原组净力 2 牛、质量 0.4 千克，A 组净力 1 牛、质量 0.4 千克，B 组净力 2 牛、质量 0.8 千克。',
        t(40, 22, '组别', gray, 14) +
          t(142, 22, '质量 (kg)', ink, 14) +
          t(267, 22, '合力 (N)', teal, 14) +
          rep(3, (i) => {
            const y = 55 + i * 47
            return (
              t(40, y + 4, ['原', 'A', 'B'][i], done && i === 2 ? brick : ink, 16) +
              r(88, y - 8, i === 2 ? 84 : 42, 15, '#b1ddd7') +
              t(188, y + 5, i === 2 ? '0.8' : '0.4', ink, 14) +
              arrow(223, y, i === 1 ? 253 : 283, y, teal, 2.8) +
              t(304, y + 5, i === 1 ? '1' : '2', teal, 15) +
              l(16, y + 21, 342, y + 21, line, 1.4)
            )
          }) +
          t(
            180,
            195,
            done ? '原组与 B 组只改变了质量' : 'A、B 的加速度都是原组的一半',
            done ? teal : ink,
            15
          ),
        206
      )
    }
    function forceLine(i, done) {
      if (i === 2) {
        const { X, Y, axes, point, trace } = graph({
          x1: 2.5,
          y1: 5,
          xt: [0, 0.5, 1, 1.5, 2, 2.5],
          yt: [0, 1, 2, 3, 4, 5],
          xname: '1/m (kg⁻¹)',
          yname: 'a (m/s²)',
          right: 265,
        })
        return pane(
          done
            ? '加速度与质量倒数成正比，图线斜率是恒定的合力 2 牛。'
            : '横坐标是质量的倒数，纵坐标是加速度。读出这条过原点直线的斜率。',
          axes +
            trace(
              [
                [0, 0],
                [2.5, 5],
              ],
              blue
            ) +
            rep(4, (j) => point([0.5, 1, 2, 2.5][j], [1, 2, 4, 5][j])) +
            (done
              ? arrow(X(1), Y(2), X(2), Y(2), teal, 2) +
                arrow(X(2), Y(2), X(2), Y(4), teal, 2) +
                label(126, 44, '斜率 2 N', teal, 14)
              : label(112, 53, '合力不变', ink, 15))
        )
      }
      const net = i === 1 || done
      const { axes, trace, point, X, Y } = graph({
        x1: 3,
        y1: 4,
        xt: net ? [0, 0.5, 1, 1.5, 2, 2.5, 3] : [0, 0.6, 1.1, 1.6, 2.1, 2.6],
        yt: [0, 1, 2, 3, 4],
        xname: net ? '合力 (N)' : '拉力 (N)',
        yname: 'a (m/s²)',
        right: 272,
      })
      const d = net ? 0 : 0.6
      return pane(
        net
          ? i && done
            ? '合力增加 1.5 牛，加速度增加 3 米每二次方秒，质量为 0.50 千克。'
            : '横轴改为合力后图线过原点。'
          : '横轴为牵引力的大小。加速度图线在 0.6 牛处经过横轴。',
        axes +
          trace(
            [
              [d, 0],
              [2 + d, 4],
            ],
            blue
          ) +
          rep(4, (j) => point(d + (j + 1) / 2, j + 1)) +
          (i && done
            ? dash(X(0.5), Y(1), X(2), Y(1), teal) +
              dash(X(2), Y(1), X(2), Y(4), teal) +
              label(200, 151, '1.5 N', teal, 14)
            : label(107, 48, net ? '已扣除阻力' : '存在阻力', ink, 15))
      )
    }
    function pans(i, done) {
      if (i === 3) {
        const { X, Y, axes, trace, point } = graph({
          x1: 5,
          y1: 5,
          xt: [0, 1, 2, 3, 4, 5],
          yt: [0, 1, 2, 3, 4, 5],
          xname: 'mg (N)',
          yname: 'a (m/s²)',
          right: 283,
        })
        return pane(
          done
            ? '从车上移，系统总质量不变，加速度与盘重成正比。另加砝码，总质量增加，曲线低于原直线。'
            : '横轴为盘侧重力。蓝线是总质量保持 1 千克时的关系，预测另加砝码时的图线。',
          axes +
            trace(
              [
                [0, 0],
                [5, 5],
              ],
              blue
            ) +
            label(111, 58, '从车上移', blue, 15) +
            point(2, 2) +
            (done
              ? curve((w) => [X(w), Y(w / (0.8 + w / 10))], 2, 5, brick, 2.8) +
                label(251, 125, '另加', brick, 15)
              : label(245, 119, '另加？', brick, 15))
        )
      }
      if (i === 1) {
        return pane(
          done
            ? '只看车侧。水平力是轻绳拉力，大小为 1.6 牛。'
            : '只看小车和车上砝码，合计 0.80 千克，右边是轻绳。',
          rail(18, 130, 341) +
            cart(119, 130, 'jade', '', 1.55) +
            panel(81, 68, 76, 17, 'slate') +
            panel(87, 58, 62, 10, 'ochre') +
            t(118, 39, '0.80 kg', ink, 16) +
            l(158, 102, 315, 102, ink, 1.7) +
            arrow(165, 67, 278, 67, blue, 2.8) +
            label(221, 50, done ? 'T = 1.6 N' : 'T ?', blue, 16) +
            arrow(72, 166, 178, 166, teal, 2.8) +
            t(246, 171, 'a = 2 m/s²', teal, 15)
        )
      }
      const swap = i === 2
      const T = swap ? 2.1 : 1.6,
        G = swap ? 3 : 2
      return pane(
        (swap
          ? '移一枚砝码后，车侧 0.70 千克，盘侧 0.30 千克。'
          : '原装置，车侧 0.80 千克，盘侧 0.20 千克。') +
          (done ? (swap ? `悬盘侧重力 ${G} 牛，绳张力 ${T} 牛。` : '张力小于重力。') : '悬盘在加速下降。'),
        rail(12, 87, 192) +
          pier(17, 97, 166, 15) +
          cart(78, 87, 'jade', '', 1.2) +
          panel(55, 39, 46, 14, 'slate') +
          (!swap ? panel(60, 28, 36, 10, 'ochre') : '') +
          t(79, 21, swap ? '0.70 kg' : '0.80 kg', ink, 15) +
          pulley(191, 79, 14) +
          p('M109 65H191A14 14 0 0 1 205 79V121', ink, 2.2) +
          p('M181 155L205 121L229 155Z', ink, 1.7) +
          panel(176, 155, 58, 8, 'slate') +
          panel(191, 143, 28, 12, 'slate') +
          (swap ? panel(196, 134, 18, 9, 'ochre') : '') +
          t(205, 185, swap ? '0.30 kg' : '0.20 kg', ink, 15) +
          arrow(137, 52, 176, 52, teal, 2.5) +
          arrow(233, 98, 233, 137, teal, 2.5) +
          t(251, 120, 'a', teal, 15) +
          t(304, 21, '只看悬盘', ink, 14) +
          arrow(302, 95, 302, 95 + G * 25, brick, 2.7) +
          t(314, 156, G + ' N', brick, 14, 'start') +
          (done
            ? arrow(302, 95, 302, 95 - T * 25, blue, 2.7) +
              label(278, 44, swap ? T + ' N' : 'T < 2 N', blue, 14)
            : dash(302, 95, 302, 53, blue, 1.6) + t(302, 45, 'T ?', blue, 15)) +
          dot(302, 95, 4, ink) +
          t(84, 148, i < 2 ? '车与盘加速度' : '系统总质量', gray, 14) +
          t(84, 174, i < 2 ? '大小 2 m/s²' : done ? '1.00 kg，a = 3 m/s²' : '1.00 kg', ink, 15)
      )
    }
    islandMissions['P04-1'] = {
      title: '惯性轨道所',
      crew: 'tower',
      brief: '控制合力不变，配重让轨道车加速度减半。',
      intro: '车上换了记录笔，拖曳阻力也变了。研究员想检验加速度和质量的关系，必须重新校准牵引装置。',
      observe: site(
        '车一直在走，需要多少牵引力',
        '检修车沿水平直轨匀速向右。它受到水平牵引力和向左的阻力，竖直方向的力平衡。',
        (_, done) => constant(done),
        pick(
          '牵引力与阻力的大小有什么关系？',
          ['相等', '牵引力更大', '牵引力为零'],
          [
            '图中相邻两次记录的时间、位移都相同。',
            '如果牵引力更大，车速会怎样变化？',
            '确实不需要向右的合力来维持匀速，但这里还存在向左的阻力。',
          ],
          ['先判断速度是否发生变化。', '若速度保持不变，加速度和合力应各为多少？'],
          '惯性使物体能够保持原来的速度。力的合成效果决定速度怎样变化。车向右匀速时，牵引力恰好平衡阻力。'
        )
      ),
      operate: lab(
        '给第二组配平合力',
        String.raw`原车质量 $0.4\,\mathrm{kg}$，受牵引力 $2.4\,\mathrm N$、阻力 $0.4\,\mathrm N$。换装后阻力恒为 $0.8\,\mathrm N$。两车均从静止起沿水平直轨向右匀加速，红色三角记录 $0$、$0.5$、$1$ 秒的位置。`,
        {
          goal: '要检验质量对加速度的影响。让第二组合力与原组相同，加速度降为原来的一半。',
          controls: [
            { name: '换装后总质量', labels: ['0.4 kg', '0.6 kg', '0.8 kg', '1.0 kg'] },
            { name: '向右牵引力', labels: ['1.8 N', '2.3 N', '2.4 N', '2.8 N', '3.3 N'], start: 2 },
          ],
          picture: experiment,
          meters: (v) => [
            ['原车 1 秒位移', '2.5 m'],
            ['换装车 1 秒位移', fmt(reading(v).a / 2) + ' m'],
          ],
          check: (v) => {
            const { net, a } = reading(v)
            if (Math.abs(net - 2) > 1e-6)
              return Math.abs(a - 2.5) < 1e-6
                ? '加速度确实减半了，但合力也变了，没法单独判断质量的影响。'
                : net < 2
                  ? '第二组的合力较小。换装后要克服更大的阻力，不能只看牵引力。'
                  : '第二组的合力偏大。先从牵引力中减去阻力。'
            return Math.abs(a - 2.5) < 1e-6 ? true : '合力已经控制住。现在只调质量，观察第一秒位移。'
          },
          hints: [
            '控制变量先检查合力。原车向右的合力是牵引力减阻力。',
            '从静止起匀加速，经过同样时间，位移之比等于加速度之比。',
            String.raw`由 $a=F_{\text{合}}/m$，合力固定时，质量应增至多少倍？`,
          ],
          submit: '提交对照组',
          pass: '两次合力都是 2 N。总质量从 0.4 kg 增至 0.8 kg，第一秒位移从 2.5 m 减至 1.25 m，说明加速度减半。',
        }
      ),
      discover: site(
        '结果一样，两次试验都有效吗',
        'A、B 两组相对原组的加速度都减半。表中列出实际总质量和合力。',
        (_, done) => groups(done),
        pick(
          '要单独检验质量对加速度的影响，选哪两组对照？',
          ['原组和 B', '原组和 A', 'A 和 B'],
          [
            '合力保持 2 N，只有质量加倍。',
            '原组和 A 的质量没有变，反而适合研究合力的作用。',
            '这两组质量、合力同时变化，不能单独分离质量的作用。',
          ],
          ['先圈出要研究的变量。', '要看质量变了会怎样，合力应保持相同。'],
          '把两组数据对照，只能说明这两个质量下的结果。要检验反比例关系，还需要多组质量并作图。'
        )
      ),
      derive: site(
        '把牵引力换成合力',
        String.raw`另一台小车始终向右运动。质量不变时改变向右的牵引力，用力传感器读数作横轴。阻力始终为 $0.6\,\mathrm N$。`,
        forceLine,
        pick(
          '横轴改成什么量，才能使这条加速度图线经过原点？',
          [
            String.raw`牵引力减去 $0.6\,\mathrm N$`,
            String.raw`牵引力加上 $0.6\,\mathrm N$`,
            '牵引力除以小车质量',
          ],
          [
            '改用水平方向合力，零合力对应零加速度。',
            '牵引力向右，阻力向左，两个力的方向相同吗？',
            '这一步只改变了横轴数值的比例，没能把零加速度的点移到原点。',
          ],
          ['先找图线与横轴的交点。', '取向右为正，列出小车水平方向所受的两个力。'],
          String.raw`牛顿第二定律写成 $F_{\text{牵}}-f=ma$。车在向右运动，当牵引力刚好为 $0.6\,\mathrm N$ 时，合力为零，加速度也为零。`
        ),
        ask(
          '改用合力作横轴。读图求小车质量。',
          0.5,
          'kg',
          '先看纵轴是谁。纵轴为加速度时，读出的斜率要怎样变成质量？',
          ['从图中找一组非零的合力和加速度。', String.raw`合力 $F_{\text{合}}=ma$，所以图中斜率为 $1/m$。`],
          String.raw`合力增加 $1.5\,\mathrm N$，加速度增加 $3\,\mathrm{m/s^2}$。斜率为 $2\,\mathrm{kg^{-1}}$，质量是倒数 $0.50\,\mathrm{kg}$。`
        ),
        ask(
          '再换实验，保持合力不变，横轴改用质量的倒数。读这张新图，合力是多少？',
          2,
          'N',
          '这次的横轴是质量的倒数。把牛顿第二定律写成纵轴量等于常量乘横轴量。',
          [
            '找两个相隔较远的实验点，计算斜率。',
            String.raw`$a=F_{\text{合}}\cdot(1/m)$。看哪个量正好对应斜率。`,
          ],
          String.raw`横轴由 $1$ 增至 $2\,\mathrm{kg^{-1}}$，纵轴从 $2$ 增至 $4\,\mathrm{m/s^2}$。斜率为 $2\,\mathrm N$，即保持不变的合力。`
        )
      ),
      guide: site(
        '移一枚砝码，为什么要从车上取',
        String.raw`水平光滑轨道上，车侧总质量 $0.80\,\mathrm{kg}$，盘侧 $0.20\,\mathrm{kg}$。轻绳水平拉车，跨过光滑轻滑轮，悬盘竖直加速下降。测得加速度大小 $2\,\mathrm{m/s^2}$，取 $g=10\,\mathrm{m/s^2}$。`,
        pans,
        pick(
          '现在只研究悬盘和盘内砝码。绳张力与它们的总重力相比怎样？',
          ['张力较小', '两者相等', '张力较大'],
          [
            '悬盘加速度向下，所受合力也向下。',
            '若两个力恰好平衡，悬盘的速度还能不断增大吗？',
            '这里悬盘下降得越来越快。若张力更大，加速度应向哪边？',
          ],
          ['把悬盘和盘内砝码一起圈出来。', '加速度的方向和合力方向相同。'],
          String.raw`向下为正，盘侧质量记作 $m$，有 $mg-T=ma$。绳张力小于盘侧重力，相差 $ma$。轻绳两端拉力相等并不表示悬盘平衡。`
        ),
        ask(
          '求绳对小车的水平拉力大小。',
          1.6,
          'N',
          '可以隔离小车，也可以利用悬盘的运动，结果应一致。',
          ['车侧水平方向只有绳的拉力。', '车与悬盘的加速度大小相同。'],
          String.raw`用车侧质量 $M$ 得 $T=Ma=1.6\,\mathrm N$。若直接把悬盘侧的 $2\,\mathrm N$ 当成张力，结果偏大。只有 $a$ 远小于 $g$ 时，$m(g-a)$ 才近似等于 $mg$。`
        ),
        ask(
          String.raw`把车上的一枚 $0.10\,\mathrm{kg}$ 砝码移到悬盘，重新从静止释放。加速度大小变为多少？`,
          3,
          'm/s²',
          '新车侧和新盘侧的质量都变了。把两边沿运动方向的方程相加。',
          [
            '总质量有没有变？悬盘侧用来驱动系统的重力呢？',
            String.raw`以车向右、盘向下分别为正，$T=Ma$，$mg-T=ma$。相加消去张力。`,
          ],
          String.raw`两式相加得 $mg=(M+m)a$。现在盘侧重力为 $3\,\mathrm N$，被加速的总质量仍是 $1.00\,\mathrm{kg}$，所以 $a=3\,\mathrm{m/s^2}$。`
        ),
        pick(
          '若从最初的设置开始，改为不断从外面往悬盘加砝码，保持车侧质量不变，加速度还能与盘侧总重力严格成正比吗？',
          ['不能，被加速的总质量也在增大', '能，悬盘越重，驱动力越大', '能，因为绳两端拉力始终相等'],
          [
            '分子、分母同时变化，不能把总质量视为常量。',
            '一起增大只能说明变化方向，正比还要求比值不变。',
            '两端张力相等有助于消去张力，不能保证系统的总质量固定。',
          ],
          ['比较“移一枚”和“另加一枚”两个操作。', '写出加速度与盘侧总重力的比值。'],
          String.raw`$a/(mg)=1/(M+m)$。车侧不减重时，比值会随悬盘质量的增大而减小。若从车上移砝码到悬盘，总质量不变，才便于检验这一比例关系。`
        )
      ),
    }
  }

  {
    // y locates the weighing plate. A released cable gives zero plate force.
    function shaft(x) {
      return crisp(
        r(x - 69, 0, 138, 196, '#c9e3e1') +
          r(x - 54, 0, 108, 196, '#e6f2ee') +
          rep(
            4,
            (j) =>
              r(x - 58, 17 + j * 49, 116, 7, '#93b6b9') +
              r(x - 58, 18 + j * 49, 116, 2, white) +
              rep(11, (k) => r(x - 52 + k * 10, 21 + j * 49, 3, 2, '#618a90'))
          ) +
          rep(2, (j) => {
            const dx = x + (j ? 51 : -64)
            return (
              panel(dx, 0, 13, 196, 'slate') +
              rep(24, (k) => r(dx + 3, 3 + k * 8, k % 4 === 1 ? 7 : 4, 2, k % 4 === 1 ? sun : ivory))
            )
          })
      )
    }
    function cabin(x, y, m, T, done = false) {
      return (
        (T
          ? l(x, 0, x, y - 46, ink, 2.7) + l(x + 4, 0, x + 4, y - 46, edge, 1.8)
          : p(`M${x} 0v${y - 69}q0 10 11 12`, ink, 2.6)) +
        rep(2, (j) => {
          const x0 = x + (j ? 40 : -48)
          return panel(x0, y - 46, 8, 56, 'azure') + wheel(x0 + 4, y - 39, 5) + wheel(x0 + 4, y + 3, 5)
        }) +
        panel(x - 45, y - 51, 90, 10, 'slate') +
        panel(x - 10, y - 55, 20, 9, T ? 'ochre' : 'slate') +
        panel(x - 42, y + 5, 84, 7, 'azure') +
        panel(x - 30, y, 60, 6, done ? 'jade' : 'ochre', 1) +
        crate(x, y, 48, 12 + 3 * m, 'clay') +
        label(x, y - 4 - m, m + ' kg', ink) +
        rep(2, (j) => panel(x + (j ? 27 : -35), y - 38, 8, 9, done ? 'jade' : 'ochre'))
      )
    }
    function ascent(done) {
      const { X, Y, axes, trace, point } = graph({
        x1: 2.1,
        y1: 7,
        xt: [0, 1, 2],
        yt: [2, 4, 6],
        left: 207,
        right: 306,
        top: 47,
        bottom: 160,
      })
      return pane(
        done ? '向上运动，速度逐渐减小，加速度向下。' : '升降厢向上，速度在两秒内从六米每秒匀减至两米每秒。',
        shaft(78) +
          cabin(78, 120, 4, 80) +
          arrow(163, 120, 163, 64, blue, 2.65, 9) +
          label(163, 57, 'v', blue, 15) +
          (done ? arrow(178, 113, 178, 164, brick, 2.65, 9) + label(178, 179, 'a', brick, 15) : '') +
          axes +
          trace(
            [
              [0, 6],
              [2, 2],
            ],
            blue
          ) +
          point(0, 6) +
          point(2, 2) +
          t(180, 218, done ? '上升得越来越慢，加速度向下' : '以竖直向上为正方向', done ? brick : ink, 15),
        232
      )
    }
    const read = ([i, j]) => {
      const m = 2 * (i + 1),
        T = [0, 80, 96, 120, 144][j],
        a = T / (m + 6) - 10
      return { m, T, a, N: m * (10 + a), dy: -2 + 0.5 * a, v: -2 + a }
    }
    function drop(choice, done) {
      const { m, T, N, dy, v } = read(choice)
      const { X, Y, axes, trace, point } = graph({
        x1: 1.11,
        y0: -12,
        y1: 6,
        xt: [0, 0.5, 1],
        yt: [-12, -6, 0, 6],
        left: 210,
        right: 307,
        top: 43,
        bottom: 168,
      })
      return pane(
        `第 1 秒末的升降厢和速度图。载荷 ${m} 千克，向上为正，末速度 ${fmt(v)} 米每秒。${done ? '传感器读数 48 牛。' : ''}`,
        shaft(78) +
          cabin(78, 91 - 11 * dy, m, T, done) +
          dash(11, 91, 49, 91, teal, 2.2) +
          dash(107, 91, 145, 91, teal, 2.2) +
          axes +
          trace(
            [
              [0, -2],
              [1, v],
            ],
            blue
          ) +
          point(0, -2) +
          point(1, v) +
          t(78, 220, '虚线为起始秤面', teal) +
          t(258, 220, done ? '压力 ' + fmt(N) + ' N' : '第 1 秒末', done ? teal : ink, 16),
        235
      )
    }
    function equal(i, done) {
      if (i === 1)
        return pane(
          done
            ? '自由下落期间，厢和货箱同以重力加速度下降。重力仍在，支持力为零。'
            : '缆绳完全松开，升降厢与货箱自由下落，忽略空气阻力。',
          shaft(78) +
            cabin(78, 157, 4, 0) +
            arrow(164, 76, 164, 130, blue, 2.7) +
            label(164, 65, 'a', blue) +
            crate(242, 91, 63, 36, 'clay') +
            t(242, 29, '单看货箱', ink, 16) +
            (done ? '' : dash(242, 74, 242, 39, teal, 1.8) + label(299, 56, '支持力？', teal)) +
            arrow(242, 74, 242, 148, brick, 2.7) +
            dot(242, 74, 3, ink) +
            t(242, 170, '重力 40 N', brick, 15) +
            t(239, 211, done ? '支持力为零' : '秤还需要托住它吗', done ? teal : edge, 15),
          229
        )
      const { axes, trace, X, Y } = graph({
        x1: 1.2,
        y0: -5,
        y1: 5,
        xt: [0, 0.5, 1],
        yt: [-4, -2, 2, 4],
        left: 49,
        right: 291,
      })
      return pane(
        done
          ? '两段速度图线的斜率相同，支持力相等。'
          : '货箱相同。甲上行速度从二米每秒增到四米每秒，乙下行速度从负四米每秒增至负二米每秒。',
        axes +
          trace(
            [
              [0, 2],
              [1, 4],
            ],
            teal
          ) +
          trace(
            [
              [0, -4],
              [1, -2],
            ],
            blue
          ) +
          label(194, 44, '甲', teal, 15) +
          label(195, 167, '乙', blue, 15) +
          (done
            ? arrow(X(0), Y(2), X(1), Y(2), gray, 1.8) +
              arrow(X(1), Y(2), X(1), Y(4), brick, 1.9) +
              arrow(X(0), Y(-4), X(1), Y(-4), gray, 1.8) +
              arrow(X(1), Y(-4), X(1), Y(-2), brick, 1.9)
            : '') +
          t(180, 207, done ? '同一秒内，速度都增加 2 m/s' : '取竖直向上为正方向', ink, 15),
        219
      )
    }
    function freebody(i, done) {
      const part = i === 2
      if (i === 0)
        return pane(
          done
            ? '把升降厢与货箱圈在一起，接触面上两力互为作用力和反作用力。'
            : '升降厢八千克，货箱两千克。缆绳以一百一十牛的力向上拉升降厢。',
          shaft(78) +
            cabin(78, 128, 2, 110) +
            arrow(78, 76, 78, 16, blue, 3, 10) +
            label(118, 45, '110 N', blue) +
            (done ? p('M27 68H129V149H27Z', teal, 2.6, 'none', '6 3') : '') +
            crate(242, 75, 60, 28, 'clay') +
            panel(196, 115, 92, 14, 'azure') +
            arrow(242, 75, 242, 24, teal, 2.6) +
            arrow(242, 115, 242, 166, brick, 2.6) +
            label(296, 38, '厢托箱', teal, 15) +
            label(296, 160, '箱压厢', brick, 15) +
            t(245, 98, '拆开接触面', edge, 14) +
            t(180, 216, done ? '两力在系统内部抵消' : '哪些力应计入整体合力', ink, 15),
          230
        )
      const up = part ? 22 : 110,
        w = part ? 20 : 100,
        k = part ? 2.5 : 0.5
      return pane(
        (part ? '只看货箱。' : '圈住升降厢和货箱。') +
          (done
            ? part
              ? '支持力为 22 牛。'
              : '整体向上加速度为 1 米每二次方秒。'
            : part
              ? '重力 20 牛，求支持力。'
              : '总重力 100 牛。'),
        shaft(78) +
          cabin(78, 128, 2, 110) +
          p(part ? 'M50 106H106V130H50Z' : 'M27 68H129V149H27Z', teal, 2.4, 'none', '5 3') +
          t(249, 23, part ? '隔离货箱' : '厢与箱整体', ink, 15) +
          (part && !done
            ? dash(234, 104, 234, 45, teal, 2.1)
            : arrow(234, 104, 234, 104 - up * k, part ? teal : blue, 3, 10)) +
          arrow(234, 104, 234, 104 + w * k, brick, 3, 10) +
          dot(234, 104, 4, ink) +
          t(248, 60, part ? (done ? 'N = 22 N' : 'N ?') : '110 N', part ? teal : blue, 15, 'start') +
          t(248, 159, w + ' N', brick, 15, 'start') +
          (part || done ? arrow(182, 121, 182, 87, teal, 2.8) + t(182, 75, 'a', teal, 15) : '') +
          t(180, 217, part || done ? '共同的加速度向上，大小 1 m/s²' : '沿竖直方向列式', ink, 15),
        230
      )
    }
    function contact(i, done) {
      const separate = i === 3
      if (i === 1)
        return pane(
          done
            ? '隔离右箱。接触力向右十一牛，另受向左三牛，合力向右八牛。'
            : '只看四千克的右箱。左侧受到推力，右侧另有三牛向左的力。',
          rail(21, 145, 339) +
            tint(0.24, crate(115, 145, 62, 41, 'ochre')) +
            crate(184, 145, 76, 52, 'azure') +
            label(184, 125, '4 kg', ink, 15) +
            (done ? arrow(102, 79, 212, 79, teal, 2.8) : dash(102, 79, 212, 79, teal, 2)) +
            arrow(280, 79, 250, 79, brick, 2.8) +
            t(152, 61, done ? '11 N' : '接触力？', teal, 15) +
            t(266, 61, '3 N', brick, 15) +
            arrow(144, 31, 223, 31, blue, 2.5) +
            t(248, 37, '2 m/s²', blue, 14, 'start') +
            t(180, 184, done ? '合力 8 N，方向向右' : '右箱与左箱仍接触', ink, 15)
        )
      if (i === 2) {
        const { axes, trace, point } = graph({
          x1: 39,
          y1: 11,
          xt: [0, 10, 20, 30],
          yt: [2, 4, 6, 8, 10],
          right: 285,
          yname: 'a (m/s²)',
          xname: 'F (N)',
        })
        return pane(
          done
            ? '假定各自运动。右箱所受拉力为三十牛时，两箱加速度恰好都为七点五。'
            : '没有接触力时，橙线是左箱的加速度。蓝线是右箱的加速度，横轴是右箱受到的向右拉力。',
          axes +
            trace(
              [
                [0, 7.5],
                [37, 7.5],
              ],
              brick
            ) +
            (done
              ? trace(
                  [
                    [0, 0],
                    [37, 37 / 4],
                  ],
                  blue
                ) + point(30, 7.5)
              : trace(
                  [
                    [0, 0],
                    [16, 4],
                  ],
                  blue
                )) +
            label(100, 66, '左箱', brick) +
            label(174, 136, '右箱', blue) +
            t(180, 205, done ? '相同自由加速度，恰好不用互推' : '假设接触力已降为零', ink, 15),
          220
        )
      }
      const split = done && separate
      const u = 133,
        v = 202 + (split ? 37 : 0)
      return pane(
        separate
          ? split
            ? '右箱自己加速更快，两箱分开。'
            : '左箱受向右十五牛，右箱受向右三十五牛。'
          : done
            ? '两箱整体向右，外力之差为十二牛。'
            : '左箱受向右十五牛，右箱受向左三牛。',
        rail(16, 137, 344, 9) +
          panel(29, 146, 304, 9, 'slate') +
          crate(u, 137, 62, 41, 'ochre') +
          label(u, 122, '2 kg', ink) +
          crate(v, 137, 76, 52, 'azure') +
          label(v, 117, '4 kg', ink) +
          arrow(separate ? 56 : 16, 72, separate ? 101 : 106, 72, brick, 2.8) +
          t(73, 56, '15 N', brick, 15) +
          (separate
            ? arrow(228, 72, 333, 72, blue, 2.8) + t(282, 56, '35 N', blue, 15)
            : arrow(282, 72, 264, 72, blue, 2.8) + t(278, 56, '3 N', blue, 15)) +
          (done && !separate
            ? p('M94 78H249V141H94Z', teal, 2, 'none', '4 3') +
              arrow(141, 31, 213, 31, teal, 2.8) +
              t(241, 37, '12 N', teal, 15)
            : '') +
          (split ? arrow(126, 34, 186, 34, teal, 2.5) + arrow(211, 34, 281, 34, teal, 2.5) : '') +
          t(180, 189, split ? '右箱加速度更大' : '两箱起初静止，刚好接触', ink, 15)
      )
    }
    islandMissions['P04-2'] = {
      title: '深井升降台',
      crew: 'belt',
      brief: '让试验厢准时停稳，校准秤面压力。',
      intro: '升降台检修后，速度表已经恢复，秤面读数却丢了。用试验厢和标准砝码，找回它的标定点。',
      observe: site(
        '往上走，就会压得更重吗',
        '检修厢正在上升，速度越来越小，货箱始终随厢运动。把厢内的秤换成以牛为单位的压力传感器。',
        (_, done) => ascent(done),
        pick(
          '这一段传感器读数与货箱重力相比怎样？',
          ['较小', '较大', '相等'],
          [
            '厢在上升，可速度的变化量向下。',
            '上升说明速度向上。看图线的斜率，加速度也向上吗？',
            '随厢运动只说明加速度相同。两者都在减速，合力为零吗？',
          ],
          [
            '在速度图中找一前一后两个时刻。',
            '以向上为正，末速度减初速度是正数还是负数？',
            '箱子只受重力和秤的支持力，合力方向与加速度一致。',
          ],
          '货箱加速度向下，重力大于支持力。货箱压秤的力与秤托货箱的力大小相等，所以秤的读数小于货箱重力。'
        )
      ),
      operate: lab(
        '用末速度和压力校准制动',
        String.raw`空厢 $6\,\mathrm{kg}$，初速度向下 $2\,\mathrm{m/s}$。装入砝码后从该速度开始计时，缆绳向上施加恒力，模拟 $1\,\mathrm{s}$。忽略阻力，取 $g=10\,\mathrm{m/s^2}$。`,
        {
          goal: '恰在第 1 秒末速度为零，且这一秒内砝码对秤面的压力为 48 N。图中向上为正。',
          controls: [
            { name: '砝码质量', labels: ['2 kg', '4 kg', '6 kg'] },
            { name: '缆绳拉力', labels: ['松缆', '80 N', '96 N', '120 N', '144 N'], start: 1 },
          ],
          meters: (v) => {
            const { v: end, dy } = read(v)
            return [
              ['末速度', fmt(end) + ' m/s'],
              ['竖直位移', fmt(dy) + ' m'],
            ]
          },
          picture: drop,
          check: (v) => {
            const { T, N, v: end } = read(v)
            if (!T) return '松开缆绳后，砝码和厢都自由下落，秤面无需托住砝码。'
            if (end > 0) return '第 1 秒末已改为上行。对当前总质量，这个拉力使厢提前停下又反向。'
            if (end < 0)
              return N === 48
                ? '秤面压力符合目标，可升降厢还在下行。改变砝码后，要重新看整厢的制动情况。'
                : '第 1 秒末还在下降。若总质量不变，怎样加大向上的加速度？'
            return N === 48
              ? true
              : N < 48
                ? '停车时刻合适，但压力偏小。保持加速度相同，试着增加砝码，再调缆绳。'
                : '停车时刻合适，但压力偏大。换轻一些的砝码后，还要维持相同的制动加速度。'
          },
          hints: [
            '停车要求一秒内速度由 −2 m/s 变为零。先从速度变化求加速度。',
            '隔离砝码，秤的支持力减去砝码重力，等于砝码质量乘加速度。支持力大小要达到 48 N。',
            String.raw`向上为正。设砝码质量为 $m$，缆绳拉力为 $T$。有 $48=m(g+a)$，$T=(6+m)(g+a)$。`,
          ],
          submit: '试验制动',
          pass: '厢与砝码共 10 kg，受 120 N 拉力，向上合力 20 N，恰用 1 秒刹停。砝码向上的合力是 8 N，支持力为 48 N。',
        }
      ),
      discover: site(
        '速度方向相反，秤能读到同一个数吗',
        '相同的货箱分别随甲、乙两台升降厢运动。甲向上加速，乙向下减速，两次速度随时间的关系如图。',
        equal,
        pick(
          '比较两台厢内秤的示数。',
          ['相同，都大于箱重', '甲大，乙小于箱重', '乙大，甲小于箱重'],
          [
            '速度方向不同，斜率却相同。',
            '下降过程中速度大小在减小，乙的加速度指向哪里？',
            '货箱超重时秤的支持力大于重力，合力朝哪边？',
          ],
          ['读两条直线在一秒内的速度变化量。', '用同一个正方向，比较加速度而非速度。'],
          String.raw`两条图线斜率都是 $+2\,\mathrm{m/s^2}$。两货箱向上的合力相等，秤面提供的支持力都比重力大，且增量相同。`
        ),
        pick(
          '另一次测试中，4 kg 货箱和升降厢从同一初速度开始自由下落。忽略空气阻力，此时秤显示什么？',
          ['读数为零，货箱仍受重力', '读数为零，货箱不再受重力', '读数等于货箱重力'],
          [
            '仅靠重力已能让货箱与厢一同下落。',
            '如果重力消失，货箱自由下落的加速度由什么提供？',
            '支持力等于重力时，货箱合力会变成零。',
          ],
          ['完全失重时，货箱仍在加速。', '若货箱只受重力，它与升降厢的加速度有何区别？'],
          String.raw`向上为正，自由下落时 $a=-g$。由 $N-mg=-mg$ 得 $N=0$。完全失重意味着没有压秤，并不意味着重力消失。`
        )
      ),
      derive: site(
        '秤面上的两个力，何时能抵消',
        String.raw`换一台空厢质量 $8\,\mathrm{kg}$ 的装置，内有 $2\,\mathrm{kg}$ 的货箱。两者相对静止。缆绳竖直向上拉力 $110\,\mathrm N$，忽略阻力，取 $g=10\,\mathrm{m/s^2}$。`,
        freebody,
        pick(
          '把厢和货箱一起作为研究对象，哪些力需要计入整体的竖直合力？',
          ['缆绳拉力和两者的重力', '再加上厢对箱的支持力', '缆绳拉力和厢的重力'],
          [
            '缆绳与地球都在选定的系统外。',
            '厢对箱有力，箱对厢也有一个力。两者都在系统内，能只记一个吗？',
            '货箱随厢一起运动，地球对它的引力也作用于系统。',
          ],
          ['先在图上把研究对象圈起来。', '接触面两侧的物体都在圈内，两个相互作用力合起来怎样？'],
          '对厢和货箱分别列式再相加，厢托箱与箱压厢两个力等大反向，恰好消去。只研究货箱时，支持力就必须保留。'
        ),
        ask(
          '向上为正，求共同加速度。',
          1,
          'm/s²',
          '看整体。缆绳承担厢和箱的总重力，还要让两者一起加速。',
          ['外力的代数和为缆绳拉力减总重力。', String.raw`把竖直方向的合力除以 $(8+2)\,\mathrm{kg}$。`],
          String.raw`$110-(8+2)\times10=(8+2)a$，得 $a=+1\,\mathrm{m/s^2}$。正号说明加速度向上。`
        ),
        ask(
          '货箱对厢底的压力有多大？',
          22,
          'N',
          '把货箱单独圈出来。压厢底的力作用在厢底上，先算作用在货箱上的支持力。',
          ['货箱仍使用上一步的共同加速度。', String.raw`隔离货箱，向上为正，$N-2g=2a$。`],
          String.raw`货箱受支持力 $N=2(10+1)=22\,\mathrm N$。由牛顿第三定律，货箱对厢底的压力大小也为 $22\,\mathrm N$，方向向下。`
        )
      ),
      guide: site(
        '换成水平接触，何时必须分开算',
        String.raw`光滑水平轨道上，左、右两箱质量依次为 $2\,\mathrm{kg}$、$4\,\mathrm{kg}$，起初静止且刚好接触。左箱受向右 $15\,\mathrm N$ 的恒力，右箱受向左 $3\,\mathrm N$ 的恒力。`,
        contact,
        ask(
          '两箱共同向右运动。求加速度大小。',
          2,
          'm/s²',
          '外力方向相反。画出整体边界，别把箱间接触力算进去。',
          ['右箱受向左的力，沿向右的正方向应取负号。', '以两箱为整体，用水平合力除以总质量。'],
          String.raw`整体水平合力为 $15-3=12\,\mathrm N$，总质量 $6\,\mathrm{kg}$，所以 $a=2\,\mathrm{m/s^2}$。`
        ),
        ask(
          '左箱对右箱的推力大小是多少？',
          11,
          'N',
          '右箱还受到原来的向左外力。推力要先抵消这部分，再提供向右合力。',
          ['只画右箱。它的水平合力为 8 N。', String.raw`向右为正，接触力记作 $C$，有 $C-3=4a$。`],
          String.raw`$C=4\times2+3=11\,\mathrm N$。隔离左箱复核，$15-11=2\times2$ 同样成立。`
        ),
        ask(
          String.raw`重新从静止开始，保留左箱的力，把右箱原有的力改为向右拉力 $F$。恰好不再互相挤压、仍能一起运动时，$F$ 多大？`,
          30,
          'N',
          '临界处接触力为零。两箱各自只受一个水平力，仍要得到相同的加速度。',
          ['先算没有接触力时左箱的加速度。', String.raw`临界时 $\dfrac{15}{2}=\dfrac{F}{4}$。`],
          String.raw`左箱独自以 $7.5\,\mathrm{m/s^2}$ 加速。右箱质量是左箱的两倍，达到相同加速度需要 $30\,\mathrm N$ 的拉力。`
        ),
        pick(
          String.raw`若右箱的向右拉力改为 $35\,\mathrm N$，两箱从上述初态开始怎样运动？`,
          ['立刻分开，右箱加速度更大', '共同加速，接触力改为向左拉右箱', '共同加速，两箱间接触力为零'],
          [
            '右箱独自运动时加速度更大。',
            '箱面只能挤压，没有粘连时不能传递拉力。',
            '零接触力时，两个外力能分别产生一样的加速度吗？',
          ],
          ['把现在的力与恰好不挤压时的力比较。', '若强行假设一起运动，左箱要靠什么力让右箱慢些？'],
          String.raw`无接触时，右箱的加速度为 $35/4=8.75\,\mathrm{m/s^2}$，大于左箱。要让两箱保持接触，就得让箱面拉住右箱，这不可能，故分开。`
        )
      ),
    }
  }

  {
    function skate(x, z, y, w = 208) {
      return (
        panel(x - w / 2, y, w, 16, 'sand') +
        crisp(
          rep(Math.floor((w - 12) / 18), (i) =>
            r(x - w / 2 + 4 + 18 * i, y + 7, 12, 1.5, i % 2 ? honey : peach)
          ) +
            r(x - 6, y, 12, 16, ink) +
            r(x - 3, y + 2, 6, 12, mint)
        ) +
        crate(z, y, 38, 27, 'azure') +
        f(`M${z - 6} ${y - 24}h12l-6 10Z`, sun)
      )
    }
    const slide = (x, y, u) =>
      rail(x, y, u, 11) + r(x + 2, y + 3, u - x - 4, 2, '#a4f3e0') + r(x + 2, y + 7, u - x - 4, 1.5, ice)
    function together(done) {
      return pane(
        done
          ? '上块受向右牵引力和向左静摩擦力。下板受到向右的静摩擦力。'
          : '水平光滑轨道上，上块被向右拉动，带着下板一起向右加速。',
        horizon(118) +
          water(118, 36) +
          pier(0, 150, 360, 14) +
          slide(21, 137, 339) +
          skate(164, 164, 121, 208) +
          arrow(185, 107, 260, 107, brick, 2.9, 10) +
          label(229, 94, '牵引力', brick, 15) +
          (done
            ? arrow(163, 112, 118, 112, teal, 2.7) +
              arrow(163, 129, 208, 129, teal, 2.7) +
              label(99, 104, '板对块', teal, 15) +
              label(230, 138, '块对板', teal, 15)
            : label(86, 108, '下板', ink) + label(149, 85, '上块', ink)) +
          arrow(133, 52, 192, 52, blue, 2.8) +
          label(219, 58, 'a', blue, 16) +
          t(180, 188, done ? '接触处有一对静摩擦力' : '两者相对静止', ink, 15)
      )
    }
    // P = upper block pulled. The ground is perfectly smooth. Positions
    // after one second, with 16 drawing units per metre.
    const trial = ([location, index]) => {
      const P = !location,
        F = [5, 10, 12, 15, 20, 25][index],
        need = ((P ? 3 : 2) * F) / 5
      const f = need <= 6 ? need : 3
      const a = (P ? F - f : f) / 2,
        A = (P ? f : F - f) / 3
      return { P, F, need, a, A }
    }
    function sled(v, done) {
      const { P, F, a, A } = trial(v)
      const x = 119 + 8 * A,
        z = 119 + 8 * a
      const y = P ? 122 : 144,
        u = P ? z + 19 : x + 104
      return pane(
        `${P ? '牵引上块' : '牵引下板'}，拉力 ${F} 牛。上下两排为出发和一秒末的位置。黄标在块上，绿标在板上。`,
        t(181, 21, '黄标随块，绿标随板', edge, 14) +
          r(15, 31, 330, 58, ice) +
          r(15, 98, 330, 63, '#f1e9dc') +
          tint(0.72, skate(119, 119, 67)) +
          t(306, 66, '开始', edge, 15) +
          slide(15, 152, 345) +
          skate(x, z, 136) +
          arrow(u, y, u + F * 2.6, y, brick, 2.7, 9) +
          label(302, 114, F + ' N', brick, 15) +
          dash(119, 56, 119, 177, gray) +
          rule((d) => 119 + 16 * d, 176, -5, 12, 1, [-4, -2, 0, 2, 4, 6, 8, 10, 12]) +
          t(334, 198, 'm', ink) +
          t(
            180,
            222,
            done ? '静摩擦力使下板向右加速' : '下排为第 1 秒末，横轴固定在地面',
            done ? teal : ink,
            14
          ),
        235
      )
    }
    function twoPulls(done) {
      return pane(
        done
          ? '上块受拉时所需摩擦力超过上限，发生相对滑动。下板受拉时板块一起运动。'
          : '两次都以十二牛向右拉，甲拉上块，乙拉下板。比较一秒末两处标记。',
        rep(2, (j) => {
          const y = j ? 160 : 71,
            x = 120 + 8 * (j ? 2.4 : 1),
            z = 120 + 8 * (j ? 2.4 : 4.5)
          return (
            slide(21, y + 16, 337) +
            skate(x, z, y) +
            t(19, y - 18, j ? '乙' : '甲', ink, 16) +
            arrow(
              j ? x + 104 : z + 20,
              j ? y + 8 : y - 13,
              j ? x + 169 : z + 85,
              j ? y + 8 : y - 13,
              brick,
              2.7
            ) +
            t(273, y - 24, '12 N', brick, 15) +
            dash(120, y - 33, 120, y + 27, gray) +
            (done ? label(170, y - 38, j ? '两标仍对齐' : '两标已错开', j ? teal : brick, 14) : '')
          )
        }) + t(180, 215, done ? '拉力相同，所需静摩擦力不同' : '黄标在块上，绿标在板上', ink, 15),
        230
      )
    }
    function limit(i, done) {
      if (i === 2) {
        const { X, Y, axes, trace, point } = graph({
          x1: 27,
          y1: 8,
          xt: [0, 5, 10, 15, 20, 25],
          yt: [1, 3, 5, 7],
          xname: 'F (N)',
          yname: '所需静摩擦力 (N)',
          left: 46,
          right: 293,
        })
        return pane(
          done
            ? '拉上块时所需静摩擦力为拉力的五分之四。拉板时只需五分之一，最大拉力二十五牛。'
            : '图示拉上块时所需的静摩擦力。虚线为上限。比较改拉下板时的斜率。',
          axes +
            trace(
              [
                [0, 0],
                [6.25, 5],
              ],
              brick
            ) +
            trace(
              [
                [6.25, 5],
                [10, 8],
              ],
              brick,
              2,
              '4 3'
            ) +
            dash(X(0), Y(5), X(27), Y(5), edge, 1.7) +
            point(6.25, 5, brick) +
            label(188, 52, '拉块', brick, 15) +
            (done
              ? trace(
                  [
                    [0, 0],
                    [25, 5],
                  ],
                  teal
                ) +
                point(25, 5, teal) +
                label(254, 122, '拉板', teal, 15)
              : label(234, 132, '拉板？', teal, 15)) +
            t(180, 207, done ? '临界拉力取决于拉的是谁' : '水平虚线为摩擦力上限', ink, 15),
          222
        )
      }
      if (i === 1) {
        const { X, Y, axes, trace, point } = graph({
          x1: 8,
          y1: 7,
          xt: [0, 2, 4, 6, 8],
          yt: [2, 4, 5, 6],
          xname: 'F (N)',
          yname: '所需静摩擦力 (N)',
          right: 293,
        })
        return pane(
          done
            ? '上限五牛与所需静摩擦力直线交于横坐标六点二五牛。'
            : '假设一直共同加速，外力逐渐增大，所需静摩擦力相应增大。找斜线和上限的交点。',
          axes +
            trace(
              [
                [0, 0],
                [done ? 6.25 : 8, done ? 5 : 6.4],
              ],
              brick
            ) +
            dash(X(0), Y(5), X(8), Y(5), teal, 2) +
            label(117, 62, '上限 5 N', teal, 15) +
            (done
              ? point(6.25, 5) +
                dash(X(6.25), Y(5), X(6.25), Y(0), brick) +
                label(266, 116, '6.25 N', brick, 15)
              : '') +
            t(180, 206, done ? '再加力就改为滑动摩擦' : '假设两者一起运动', ink, 15),
          221
        )
      }
      return pane(
        done
          ? '整体加速度零点八米每二次方秒。板的水平力为三点二牛。'
          : '上块一千克，下板四千克，水平拉力四牛施加在上块。假设二者一起运动。',
        slide(21, 133, 338) +
          skate(160, 160, 117, 238) +
          arrow(180, 103, 260, 103, brick, 2.8) +
          label(250, 73, '4 N', brick, 16) +
          t(160, 73, '1 kg', ink, 15) +
          label(87, 130, '4 kg', ink, 14) +
          (done
            ? arrow(160, 126, 224, 126, teal, 2.8) +
              label(251, 133, '3.2 N', teal) +
              arrow(113, 39, 178, 39, blue, 2.8) +
              t(243, 45, '0.8 m/s²', blue, 15)
            : p('M33 84H287V132H33Z', edge, 1.65, 'none', '5 3')) +
          t(181, 183, done ? '下板只靠摩擦获得加速度' : '假设成立，要靠多大的摩擦', ink, 15)
      )
    }
    function pulse(i, done) {
      if (i === 3) {
        const x = 66,
          y = 126,
          L = 6,
          end = L * 30
        return pane(
          done
            ? '可滑长度只有六米，黄标已到板端，离开时还存在相对速度。'
            : '把上块看作质点。长六米的板从左端起载，上块和板都从静止开始。',
          t(180, 28, '跟着板看', ink, 16) +
            panel(x, y, end, 17, 'sand') +
            r(x, y - 2, 4, 20, mint) +
            r(x + end - 4, y - 2, 4, 20, orange) +
            ball(done ? x + end : x, y - 9, 9, 'ochre') +
            dim(x, y + 34, x + end, y + 34, gray) +
            t(x + end / 2, 185, '6 m', ink, 15) +
            (done
              ? arrow(x + end, y - 9, 316, y - 9, brick, 2.8) + label(245, 85, '仍相对向右', brick, 15)
              : arrow(x + 8, y - 15, x + 73, y - 15, brick) + label(x + 36, 90, '10 N', brick, 15)) +
            (done ? dash(x + 7.5 * 30, y - 17, x + 7.5 * 30, 174, teal) + label(285, 186, '7.5 m', teal) : '')
        )
      }
      if (!i && !done)
        return pane(
          '小块在板的左端，向右施加十牛，持续一秒后撤力。两者初速度都为零。',
          t(180, 29, '从静止起，拉 1 s 后松手', ink, 16) +
            slide(20, 147, 338) +
            panel(57, 131, 242, 16, 'sand') +
            ball(57, 120, 11, 'ochre') +
            arrow(69, 120, 182, 120, brick, 2.8, 10) +
            label(127, 106, '10 N', brick, 15) +
            t(57, 91, '1 kg', blue, 15) +
            label(245, 145, '3 kg', teal, 15) +
            t(233, 66, '静摩擦上限 4 N', edge) +
            t(240, 91, '滑动摩擦 3 N', edge) +
            t(180, 202, '先检验两者能否一起运动', ink, 15),
          222
        )
      const full = i === 2 || (i === 1 && done)
      const { X, Y, axes, trace, point, fill } = graph({
        x1: 3,
        y1: 8,
        xt: full ? [0, 1, 2, 2.5, 3] : [0, 1, 2, 3],
        yt: [1, 3, 5, 7],
        top: 46,
        bottom: 164,
        left: 48,
        right: 292,
      })

      return pane(
        '一秒末块速度七米每秒，板速度一米每秒。' +
          (full ? '两速度曲线在二点五秒时相交。' : '一秒末撤去外力。'),
        (i === 2 && done
          ? fill(
              [
                [0, 0],
                [1, 7],
                [1, 1],
              ],
              '#ffe2b8'
            ) +
            fill(
              [
                [1, 7],
                [2.5, 2.5],
                [1, 1],
              ],
              '#b2e3dc'
            )
          : '') +
          axes +
          dash(X(1), Y(8), X(1), Y(0), edge, 1.7) +
          trace(
            [
              [0, 0],
              [1, 7],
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
          point(1, 7, blue) +
          point(1, 1, teal) +
          (full
            ? trace(
                [
                  [1, 7],
                  [2.5, 2.5],
                ],
                blue
              ) +
              trace(
                [
                  [1, 1],
                  [2.5, 2.5],
                ],
                teal
              ) +
              point(2.5, 2.5) +
              dash(X(2.5), Y(2.5), X(2.5), Y(0), brick)
            : i === 1
              ? arrow(X(1), Y(7), X(1.6), Y(5.2), blue) + arrow(X(1), Y(1), X(1.6), Y(1.6), teal)
              : label(224, 93, '撤力后', edge, 15)) +
          label(129, 32, '撤力', ink, 15) +
          label(97, 67, '块', blue, 15) +
          label(85, 143, '板', teal, 15) +
          t(
            180,
            214,
            [
              '一秒末相对速度 6 m/s',
              done ? '撤力后再过 1.5 s 共速' : '比较两条图线的斜率',
              done ? '橙色 3 m，绿色 4.5 m' : '两条图线之间的面积表示什么',
            ][i],
            ink,
            15
          ),
        229
      )
    }

    islandMissions['P04-4'] = {
      title: '浮轨装卸桥',
      crew: 'belt',
      brief: '让货块带动滑板，把静摩擦用到上限。',
      intro:
        '风暴吹断了滑板的牵引环，检修队在试验架上改用上方货块牵引。先找出能一起加速的极限，防止货物滑落。',
      observe: site(
        '只拉货块，滑板为什么能跟上',
        '光滑水平轨道上，传动装置只向右拉上块。上块带着下板一起向右加速，彼此没有滑动。',
        (_, done) => together(done),
        pick(
          '上块受到下板的哪种水平作用力？',
          ['向左的静摩擦力', '向右的静摩擦力', '没有摩擦力'],
          [
            '要带动下板，上块先得给它向右的摩擦力。',
            '下板靠什么力向右加速？板对块的力与块对板的力方向相反。',
            '相对静止时可能有静摩擦力。去掉接触处的摩擦，下板还能跟上吗？',
          ],
          ['先单独看下板。轨道不提供水平力。', '下板合力与加速度同向。再交换施力者与受力者。'],
          '下板要向右加速，只能靠上块给它向右的静摩擦力。根据牛顿第三定律，下板同时给上块一个向左的静摩擦力。'
        )
      ),
      operate: lab(
        '更换牵引位置，试出最大静摩擦',
        String.raw`上块 $2\,\mathrm{kg}$，板 $3\,\mathrm{kg}$，地面光滑。最大静摩擦力 $6\,\mathrm N$，滑动摩擦力 $3\,\mathrm N$。从静止水平向右恒力牵引，比较 $1\,\mathrm s$ 末的位置。板足够长。`,
        {
          goal: '让两者不相对滑动，且板受到上块向右的静摩擦力，大小恰好达到上限。',
          controls: [
            { name: '牵引位置', labels: ['拉上块', '拉下板'], start: 1 },
            { name: '向右拉力', labels: ['5 N', '10 N', '12 N', '15 N', '20 N', '25 N'], start: 2 },
          ],
          picture: sled,
          meters: (v) => {
            const { a, A } = trial(v)
            return [
              ['上块末速度', fmt(a) + ' m/s'],
              ['下板末速度', fmt(A) + ' m/s'],
            ]
          },
          check: (v) => {
            const { P, need } = trial(v)
            if (need > 6) return '两标已经错开，末速度也不同。若强行一起运动，所需的静摩擦力超过上限了。'
            if (!P)
              return need === 6
                ? '摩擦力确实达到上限，可下板正在带动上块，板受到的摩擦力向左。'
                : '两者保持相对静止，但此时是下板带动上块。先想板受到的摩擦力应朝哪边。'
            return need === 6 ? true : '牵引位置正确。现在板的加速度偏小，要它获得更大的加速度还需提高拉力。'
          },
          hints: [
            '板要靠摩擦向右加速，先选直接牵引谁。',
            '在没有滑动的前提下，板的质量乘共同加速度，就是上块对板的摩擦力大小。',
            String.raw`达到上限时先由 $3a=6$ 求出板的加速度，再把整体代入 $F=(2+3)a$。`,
          ],
          submit: '核对牵引',
          pass: '只拉上块 10 N，两者共同加速度为 2 m/s²，下板所需摩擦力恰好为 6 N。再增加拉力便会发生滑动。',
        }
      ),
      discover: site(
        '一样大的力，两种滑动结果',
        String.raw`仍是 $2\,\mathrm{kg}$ 的上块、$3\,\mathrm{kg}$ 的板，地面光滑，最大静摩擦力 $6\,\mathrm N$，滑动摩擦力 $3\,\mathrm N$。两次都从静止开始，用 $12\,\mathrm N$ 的力向右拉。`,
        (_, done) => twoPulls(done),
        pick(
          '为什么甲拉块时两标错开，乙拉板时仍能对齐？',
          ['甲需要摩擦带动更重的板，所需静摩擦力超限', '甲的水平合外力更大', '乙的摩擦力始终为零'],
          [
            '若无相对滑动，两次共同加速度相同，但要靠摩擦带动的质量不同。',
            '两次水平外力都是 12 N。接触处的摩擦力是系统内力。',
            '乙的上块没有被直接拉。若摩擦力为零，上块怎样加速？',
          ],
          ['先假设两次都能一起运动，求共同加速度。', '隔离没有被直接拉的那一件，比较它所需的摩擦力。'],
          String.raw`若共同加速，$a=12/5=2.4\,\mathrm{m/s^2}$。甲需要 $3a=7.2\,\mathrm N$，超过上限，必然滑动。乙只需 $2a=4.8\,\mathrm N$，假设成立。`
        )
      ),
      derive: site(
        '假设一起走，再检查能不能',
        String.raw`换成上块 $1\,\mathrm{kg}$、板 $4\,\mathrm{kg}$，最大静摩擦力 $5\,\mathrm N$。从静止开始，水平面仍然光滑。下面比较两种加力位置。`,
        limit,
        ask(
          '先以 4 N 水平向右拉上块。若二者一起加速，下板所需的摩擦力多大？',
          3.2,
          'N',
          '这一次是上块带动板。求出整体加速度后，只隔离没有被拉的下板。',
          ['两者间的力在整体内抵消。', '板的水平合力就是上块给它的摩擦力。'],
          String.raw`整体 $a=4/(1+4)=0.8\,\mathrm{m/s^2}$。板需要 $f=4a=3.2\,\mathrm N$，小于最大静摩擦力，一起运动的假设成立。`
        ),
        ask(
          '仍拉上块，想保持两者不相对滑动，允许的最大拉力是多少？',
          6.25,
          'N',
          '5 N 限制的是板获得的推力。外加拉力还得让上块加速。',
          [
            '把刚才计算中的已知 4 N 拉力换成未知 F。',
            String.raw`板所需 $f=4F/5$，临界时 $f$ 等于最大静摩擦力。`,
          ],
          String.raw`$4F/5=5\,\mathrm N$，解得 $F=6.25\,\mathrm N$。若所需值超过上限，必须撤销共同加速度的假设。`
        ),
        ask(
          '同一套器材，改为只拉下板。保持不相对滑动的最大拉力变为多少？',
          25,
          'N',
          '把靠摩擦加速的质量换成上块质量，系统总质量不变。',
          ['此时上块只受一个水平力。', '先求上块在静摩擦上限下能获得的加速度。'],
          String.raw`上块的 $1\,\mathrm{kg}$ 只靠摩擦带动，最大加速度为 $5\,\mathrm{m/s^2}$，故最大拉力为 $(1+4)\times5=25\,\mathrm N$。`
        )
      ),
      guide: site(
        '中途撤力后，还要留多长的板',
        String.raw`光滑水平面上，$1\,\mathrm{kg}$ 小块在 $3\,\mathrm{kg}$ 长板左端，均静止。最大静摩擦力 $4\,\mathrm N$，滑动摩擦力 $3\,\mathrm N$。向右拉小块 $10\,\mathrm N$，持续 $1\,\mathrm s$ 后撤力。块视为质点，先按板足够长计算。`,
        pulse,
        ask(
          '撤力瞬间，小块相对板向右的速度是多少？',
          6,
          'm/s',
          '先检验能否共同加速。若已滑动，两物体所受的摩擦力大小都改为 3 N。',
          [
            '假设一起运动，看板需要的摩擦力是否超过 4 N。',
            '滑动时分别求块和板向右的加速度。',
            String.raw`取向右为正，$v_{\text{相对}}=(a_{\text{块}}-a_{\text{板}})t$。`,
          ],
          String.raw`若共速，板需要 $3\times10/4=7.5\,\mathrm N$，已超限。滑动时块的加速度为 $(10-3)/1=7\,\mathrm{m/s^2}$，板为 $3/3=1\,\mathrm{m/s^2}$。一秒后两速度相差 $6\,\mathrm{m/s}$。`
        ),
        ask(
          '从撤力开始计时，再经过多久两者速度相同？',
          1.5,
          's',
          '撤力不会让已有的相对速度立刻消失。小块相对板仍向右滑动，板继续加速。',
          ['撤力以后，块向右减速，板向右加速。', '两条速度图线的斜率之差，就是相对速度每秒的变化量。'],
          String.raw`撤力后 $a_{\text{块}}=-3\,\mathrm{m/s^2}$，$a_{\text{板}}=1\,\mathrm{m/s^2}$。相对速度每秒减小 $4\,\mathrm{m/s}$，再经 $6/4=1.5\,\mathrm s$ 为零。`
        ),
        ask(
          '要让小块始终不滑出，板至少要多长？',
          7.5,
          'm',
          '从起动算起，取两条速度图线围成的全部面积。撤力前后都发生了相对滑动。',
          [
            '两物体的位移相减，就是块相对板向右移动的距离。',
            '相对速度先从 0 增至 6 m/s，再降为 0。共速后没有水平外力。',
          ],
          String.raw`相对位移为 $\frac12\times6\times1+\frac12\times6\times1.5=7.5\,\mathrm m$。共速后不需摩擦即可保持匀速，故这就是最小板长。`
        ),
        pick(
          '若实际板长只有 6 m，撤力后先发生什么？',
          ['小块从右端滑出，离板时仍比板快', '先共速，之后一起匀速', '撤力瞬间就已离板'],
          [
            '撤力时尚有 3 m 可滑，但共速还需相对滑动 4.5 m。',
            '要先共速，整块板至少要容纳多大的相对位移？',
            '撤力瞬间要比较的是相对位移。块对地的位移里包含了板的运动。',
          ],
          ['分别比较撤力时和假设共速时的相对位移。', '只有在接触仍存在时，才能继续使用前面的摩擦力。'],
          String.raw`撤力时相对位移为 $3\,\mathrm m$，若能共速则需 $7.5\,\mathrm m$。实际长度介于两者之间，故滑出发生在撤力之后、共速之前。离板后两者不再互相施加摩擦力。`
        )
      ),
    }
  }

  {
    function launch(x, y, a, k = 1) {
      return g(
        x,
        y,
        tile(
          -11,
          -17,
          [
            '.....0.....',
            '....010....',
            '...01110...',
            '..0144410..',
            '..0145410..',
            '.014555410.',
            '.034555430.',
            '.033333330.',
            '00311111300',
            '01345554310',
            '01342224310',
            '01342224310',
            '00333333300',
            '.013333310.',
            '.011111110.',
            '..0011100..',
            '....000....',
          ],
          [ink, '#396a6f', '#247e95', '#df7234', '#ffdf98', ivory],
          2
        ),
        a,
        k
      )
    }
    function inlet(x) {
      return crisp(
        r(0, 0, 360, 228, '#94b972') +
          r(0, 34, 360, 160, '#9dd9da') +
          r(0, 42, 360, 144, '#b3e5e2') +
          rep(65, (j) =>
            r(
              6 + ((j * 47) % 331),
              40 + ((j * 71) % 143),
              3 + (j % 18),
              1 + (j % 2),
              j % 3 ? '#d5f3e7' : '#7abfc9'
            )
          ) +
          rep(2, (j) => {
            const y = j ? 194 : 20
            return (
              rail(0, y, 360, 14) +
              panel(x - 30, j ? 194 : 10, 60, 24, j ? 'ochre' : 'jade') +
              rep(4, (k) => panel(x - 24 + 13 * k, j ? 196 : 14, 9, 18, 'sand')) +
              rep(5, (k) => panel(205 + k * 27, j ? 212 : 4, 20, 10, 'slate'))
            )
          })
      )
    }
    const course = ([i, j]) => {
      const speed = [5, 7.5, 8, 10, 12][i],
        sine = [0, 0.6, 0.8][j],
        cos = [1, 0.8, 0.6][j]
      const vx = 6 - speed * sine,
        vy = speed * cos,
        dt = 80 / vy
      return { speed, sine, vx, vy, dt, dx: vx * dt }
    }
    function crossing(choice, done) {
      const { sine, dx } = course(choice)
      const start = 126,
        end = start + 2 * dx
      const angle = (-Math.asin(sine) * 180) / Math.PI
      return pane(
        `河宽八十米，水流向右。虚线为船对岸轨迹，船头固定。${done ? '正好十秒到达正对面。' : ''}`,
        inlet(start) +
          dim(20, 34, 20, 194, edge) +
          label(32, 117, '80 m', ink, 15) +
          label(57, 22, '目标码头', pine, 15) +
          label(60, 219, '出发', ink, 15) +
          dash(start, 34, start, 194, pine, 1.5, '4 4') +
          arrow(252, 165, 324, 165, blue, 2.5, 9) +
          label(288, 154, '水流 6 m/s', blue, 14) +
          dash(start, 194, end, 34, brick, 2.4, '5 3') +
          rep(3, (i) => {
            const t = (i + 1) / 4
            return tint(0.35 + 0.3 * i, launch(start + 2 * dx * t, 194 - 160 * t, angle, 0.82))
          }) +
          bulb(start, 194, 4, brick) +
          (done
            ? beacon(start + 39, 26, true) + label(189, 103, '10 s 抵达', teal, 16)
            : bulb(end, 34, 5.2, brick)),
        228
      )
    }
    function compare(done) {
      return pane(
        done
          ? '两船在垂直岸线方向速率相同，横渡时间相同，流速更快的一组向右漂得更远。'
          : '同一条小船先后两次过河，船头均垂直对岸。两次流速不同。',
        rep(2, (j) => {
          const x = j ? 202 : 31,
            drift = j ? 81 : 27
          return (
            r(x - 20, 43, 165, 123, '#b4e3df') +
            rail(x - 20, 33, x + 145) +
            rail(x - 20, 166, x + 145) +
            t(x + 61, 22, j ? '涨潮后' : '涨潮前', ink, 15) +
            arrow(x + 50, 132, x + 50 + drift, 132, blue, 2.6, 9) +
            label(x + 84, 121, j ? '3 m/s' : '1 m/s', blue) +
            dash(x, 166, x, 43, gray) +
            dash(x, 166, x + drift, 43, teal, 2, '5 3') +
            launch(x + drift * 0.28, 166 - 123 * 0.28, 0, 0.83) +
            (done
              ? dim(x, 50, x + drift, 50, brick) + bulb(x + drift, 43, 3.5, brick)
              : t(x + 110, 85, '船头 ↑', edge))
          )
        }) + t(182, 203, done ? '到岸同样快，漂移距离不同' : '船对水速率不变，河宽不变', ink, 15),
        220
      )
    }
    function compensation(i, done) {
      if (i === 1) {
        return pane(
          done
            ? '船头全部指向上游才能恰好抵消水流，这样没有过河分量。'
            : '船对水速率与水流速率都是六米每秒。',
          arrow(50, 88, 194, 88, teal, 2.9, 10) +
            t(122, 67, '水对岸 6 m/s', teal, 15) +
            (done
              ? arrow(194, 115, 50, 115, blue, 2.9, 10) +
                label(121, 140, '船对水 6 m/s', blue, 15) +
                label(284, 94, '合速度为零', brick)
              : launch(250, 88, -32, 1.4) + label(234, 163, '船头方向待定', blue, 15)) +
            t(181, 199, done ? '没有垂直河岸的速度分量' : '要求沿岸方向总速度为零', ink, 15),
          214
        )
      }
      return pane(
        done
          ? '两次都能抵消水流，垂直速度越大的船用时越少。'
          : '水流向右六米每秒，两船相对水的向上游分量一样。甲过河分量为四点五米每秒，乙为八米每秒。',
        rep(2, (j) => {
          const x = j ? 274 : 116,
            h = j ? 96 : 54
          return (
            arrow(x, 150, x - 72, 150, teal, 2.6, 8) +
            arrow(x, 150, x - 72, 150 - h, blue, 2.8, 9) +
            dash(x - 72, 150 - h, x, 150 - h, gray) +
            dash(x - 72, 150 - h, x - 72, 150, blue) +
            label(x - 23, 169, '6', teal, 15) +
            label(x - 91, 155 - h / 2, j ? '8' : '4.5', blue, 14) +
            t(x - 35, 28, j ? '乙' : '甲', ink, 16) +
            (done
              ? arrow(x, 150, x, 150 - h, brick, 2.8, 9) +
                label(x + 25, 139 - h / 2, j ? '快' : '慢', brick, 15)
              : '')
          )
        }) + t(180, 202, '船对水速度分解，单位 m/s', edge, 14),
        217
      )
    }
    function straight(i, done) {
      const x = 208,
        y = 158,
        u = 118,
        v = 38
      const show = i === 1 || done
      return pane(
        show
          ? '船对水速度向上游倾斜，抵消水流后合速度指向对岸。'
          : '以向下游为横轴正向，要让船的实际航迹垂直河岸。',
        r(12, 34, 335, 130, ice) +
          r(12, 163, 335, 9, light) +
          r(12, 25, 335, 9, light) +
          dash(x, y, x, v, gray) +
          dash(u, v, u, y, gray) +
          arrow(x, y, u, v, blue, 3, 10) +
          arrow(u, v, x, v, teal, 3, 10) +
          label(159, 22, '水速 6 m/s', teal, 14) +
          label(63, 87, '船对水 10 m/s', blue, 15) +
          dot(x, y, 4, ink) +
          (show
            ? arrow(x, y, u, y, blue, 2.6) + label(164, 184, '−6 m/s', blue, 15)
            : label(164, 184, '沿岸分量？', blue, 15)) +
          (i && done
            ? arrow(x, y, x, v, brick, 3) + label(260, 104, '8 m/s', brick, 15)
            : label(272, 103, '实际航向 ↑', ink, 15)) +
          arrow(256, 151, 329, 151, edge, 1.7, 7) +
          t(336, 155, '+', edge, 15) +
          t(180, 213, i && done ? '只用横渡分量计算过河时间' : '从蓝箭头起点连到绿箭头终点', ink, 15),
        227
      )
    }
    function air(i, done) {
      // East wind OA, airspeed AP. OP is the actual ground velocity.
      const x = 54,
        y = 123,
        R = 13 * 15,
        radius = 5 * 15
      const phi = Math.asin(5 / 13),
        u = x + R * Math.cos(phi) ** 2,
        v = y - R * Math.sin(phi) * Math.cos(phi)
      if (i === 3) {
        const W = 60,
          s = 1.6,
          d = 144
        return pane(
          done
            ? '离公路目标的最近落点仍偏东一百四十四米，赶不到接应区。'
            : '北边六十米有一条公路，接应区从正北目标向东延伸一百三十米。',
          r(10, 54, 338, 25, '#658181') +
            dash(16, 67, 344, 67, white, 1.5, '10 6') +
            r(44, 54, 130 * s, 6, mint) +
            t(145, 42, '接应区 130 m', teal, 15) +
            dim(44, 67, 44, 67 + s * W, edge) +
            label(45, 132, '60 m', edge, 14) +
            bulb(44, 67 + s * W, 4, blue) +
            label(63, 201, '起飞点', ink, 15) +
            (done
              ? arrow(44, 67 + s * W, 44 + d * s, 67, brick, 2.9) +
                bulb(44 + d * s, 67, 4, brick) +
                label(294, 104, '144 m', brick, 14)
              : arrow(237, 142, 317, 142, blue, 2.5) + label(280, 132, '东向风', blue, 14)) +
            t(191, 222, done ? '最近落点也超出 14 m' : '向北为图中上方', ink, 15),
          235
        )
      }
      if (i === 2 && done) {
        const ox = 71,
          oy = 164,
          u = 287,
          v = 74
        return pane(
          '地速夹角的正切等于北移六十米除以东移一百四十四米。',
          r(21, 68, 318, 11, light) +
            dash(28, 74, 329, 74, white, 1.5, '8 6') +
            dim(ox, oy, ox, v, teal) +
            dim(ox, v, u, v, teal) +
            label(42, 121, '60 m', teal, 15) +
            label(180, 58, '144 m', teal, 15) +
            dash(ox, oy, u, oy, gray) +
            dash(u, oy, u, v, gray) +
            arc(ox, oy, 51, (-phi * 180) / Math.PI, 0, brick) +
            arrow(ox, oy, u, v, brick, 2.8, 10) +
            dot(ox, oy, 3.5, ink) +
            label(153, 155, 'α', brick, 16) +
            t(180, 26, '公路沿东西方向', ink, 15) +
            t(181, 207, '北移量与东移量之比等于 5 ∶ 12', ink, 15),
          225
        )
      }
      const tangent = i > 0 || done
      return pane(
        tangent
          ? '从原点向速度圆作上方切线，切点为 P。半径 AP 与地速 OP 垂直。'
          : '图中向东为右。风速矢量 OA 向右，飞机对空气的速度矢量从 A 出发，长度固定。',
        arrow(x, y, x + R, y, teal, 2.8, 10) +
          o(x + R, y, radius, 'none', blue, 1.7) +
          t(x - 13, y + 5, 'O', ink, 15) +
          t(x + R + 7, y + 18, 'A', ink, 15) +
          label(151, 145, '风速 13 m/s', teal, 15) +
          t(127, 27, '向北 ↑', edge, 15) +
          (tangent
            ? arrow(x + R, y, u, v, blue, 2.7, 9) +
              arrow(x, y, u, v, brick, 2.8, 10) +
              g(u, v, p('M-10 0v10h10', ink, 1.35), (-phi * 180) / Math.PI) +
              arc(x, y, 44, (-phi * 180) / Math.PI, 0, brick) +
              t(u - 10, v - 8, 'P', ink, 15) +
              label(277, 71, '5 m/s', blue, 14) +
              label(128, 70, i > 1 || (i === 1 && done) ? '12 m/s' : '地速', brick, 15)
            : rep(3, (j) => {
                const [u, v] = xy(x + R, y, radius, 210 + 48 * j)
                return arrow(x + R, y, u, v, blue, 1.9, 7) + dash(x, y, u, v, brick, 1.7)
              }) + label(128, 60, '半径 5 m/s', blue, 14)) +
          t(
            180,
            219,
            [
              done ? '切线给出最大的偏北角' : '怎样让地速尽量偏北',
              done ? '直角三角形的另一条直角边' : '求 OP 的长度',
              '看地速与正东的夹角',
            ][i],
            ink,
            14
          ),
        231
      )
    }
    islandMissions['P05-1'] = {
      title: '双汊渡口',
      crew: 'pilot',
      brief: '调船头和航速，按时靠上对岸码头。',
      intro:
        '涨潮后，救援艇必须在闸门开启的那一刻到达对岸码头。掌舵时看到的船头方向，和岸上的人看到的航向并不相同。',
      observe: site(
        '水流变快，船就会晚到吗',
        '两次横渡都把船头垂直指向河对岸。河岸平直平行，水流沿岸向右，船对水速率不变。',
        (_, done) => compare(done),
        pick(
          '涨潮后沿岸流速变为原来的三倍。只比较到达对岸所需的时间，结果怎样？',
          ['时间不变', '时间变为三倍', '时间缩短'],
          [
            '水只沿河岸流动，不会改变横渡的分速度。',
            '变成三倍的是沿岸流速。过河时间由哪个方向的分速度决定？',
            '船对岸的速率确实增大，但实际航程也变长了。',
          ],
          ['把航迹分成沿岸和垂直岸线两个方向看。', '两次都要跨过相同河宽。看垂直方向的速度。'],
          String.raw`垂直河岸的分速度等于船对水速率 $v$。河宽为 $d$，两次所需时间都是 $d/v$。水流改变的是同一时间里沿岸漂移的距离。`
        )
      ),
      operate: lab(
        '对准开闸时刻',
        String.raw`河宽 $80\,\mathrm m$，水流以 $6\,\mathrm{m/s}$ 向右。船头偏角从正对岸方向向上游量起。保持船头和船对水速率不变，图中虚线为预计航迹。`,
        {
          goal: '精确到达正对岸的目标码头，且全程恰好用 10 s。艇可视为质点。',
          controls: [
            { name: '船对水速率', labels: ['5 m/s', '7.5 m/s', '8 m/s', '10 m/s', '12 m/s'] },
            {
              name: '船头偏向上游',
              labels: ['正对岸', String.raw`$\sin\theta=0.6$`, String.raw`$\sin\theta=0.8$`],
            },
          ],
          picture: crossing,
          meters: (z) => {
            const { vx, vy } = course(z)
            return [
              ['沿岸分量（右正）', sign(vx) + ' m/s'],
              ['横渡分量', fmt(vy) + ' m/s'],
            ]
          },
          check: (z) => {
            const { vx, dt } = course(z)
            if (vx > 0)
              return dt === 10
                ? '时间吻合，但被水冲向右边。需增加向上游的分量，并保持横渡分量不变。'
                : '还会向下游漂移。先看船对水的向左分量能否抵消水流。'
            if (vx < 0) return '航迹向左偏。向上游的分量超过了水速。'
            return dt > 10
              ? '航线对准了，横渡分量还不够大。增大船速后要相应减小偏角。'
              : dt < 10
                ? '到得太早。保持沿岸分量抵消，减小横渡分量。'
                : true
          },
          hints: [
            '向右为正。合速度的水平分量必须为零，才能对准码头。',
            '要用 10 s 横渡 80 m，合速度向上的分量应为多少？',
            String.raw`设船对水速率为 $v$。要同时满足 $v\sin\theta=6$ 和 $v\cos\theta=80/10$。`,
          ],
          submit: '核准航线',
          pass: '向左 6 m/s 刚好抵消水流，横渡速率为 8 m/s。两分量合成的船对水速率为 10 m/s，正好 10 s 到达。',
        }
      ),
      discover: site(
        '能对准码头，还要比什么',
        String.raw`水速 $6\,\mathrm{m/s}$。甲、乙两船相对水向上游的分量都为 $6\,\mathrm{m/s}$，横渡分量分别为 $4.5$ 和 $8\,\mathrm{m/s}$。`,
        compensation,
        pick(
          '两船同时出发，谁先到正对面的码头？',
          ['乙先到', '甲先到', '同时到'],
          [
            '虽然航迹重合，乙的横渡分量更大。',
            '两船的上游分量相同。船头偏向上游更多，并不会让它更快横渡。',
            '两船都能抵消水流，只说明航向相同。',
          ],
          ['先抵消沿河方向的两个速度分量。', '剩下的速度决定多久走完同样宽的河面。'],
          String.raw`同样河宽 $d$，两船用时依次为 $d/4.5$、$d/8$。即使都能到达同一地点，时间也可能不同。`
        ),
        pick(
          '若另一艘船对水的速率恰好等于水速，保持某个船头方向，能直接到达正对岸吗？',
          ['不能，抵消水流后横渡分量为零', '能，指向正上游就行', '能，船头垂直河岸就行'],
          [
            '要既抵消水流又能横渡，船速必须严格大于水速。',
            '船速全部用来抵消水流，船相对岸还能移动吗？',
            '这个方向让船最快到河对面，却没有抵消水流。',
          ],
          ['要到正对岸，沿岸速度之和必须为零。', '问自己，抵消掉整股水流，还剩多少速度用于横渡？'],
          '两速度大小相同且方向相反时，合速度为零。偏离正上游一点，就会产生向下游的漂移，无法沿直线到正对岸。'
        )
      ),
      derive: site(
        '沿岸分量和横渡分量分开算',
        String.raw`河宽 $90\,\mathrm m$，流速 $6\,\mathrm{m/s}$，船对水速率 $10\,\mathrm{m/s}$。要沿直线到正对岸，规定向下游为正。`,
        straight,
        ask(
          '船对水速度沿岸方向的分量是多少？',
          -6,
          'm/s',
          '这是有方向的分量。向上游与正方向相反。',
          ['先写船对岸的沿岸分量。', '船对水的沿岸分量加上水对岸的沿岸分量，结果要为零。'],
          String.raw`船对岸速度是矢量和。沿岸方向有 $0=v_x+6$，所以 $v_x=-6\,\mathrm{m/s}$，即向上游。`
        ),
        ask(
          '这次直达正对岸需要多少时间？',
          11.25,
          's',
          '先求横渡速率。船对水速率是直角三角形的斜边。',
          ['两个垂直分量的平方和等于原速度大小的平方。', String.raw`$t=d/v_y$。这里的分母是横渡速率。`],
          String.raw`$v_y=\sqrt{10^2-6^2}=8\,\mathrm{m/s}$。船在横渡方向的速度不受沿岸水流影响，所以 $t=90/8=11.25\,\mathrm s$。`
        )
      ),
      guide: site(
        '侧风太强，接应车该停在哪里',
        String.raw`一架无人机离东西向公路 $60\,\mathrm m$，在路的南侧。风正向东吹，风速 $13\,\mathrm{m/s}$，无人机对空气速率只有 $5\,\mathrm{m/s}$。航向选定后相对空气保持不变，在同一水平面内飞行。`,
        air,
        pick(
          '以 O 为速度原点，风速画成 OA。怎样在公路上找到距正北目标最近的落点？',
          ['从 O 作速度圆上方的切线', '无人机机头朝正北', '无人机机头朝正西'],
          [
            '地速指向越偏北，同样北移量对应的东移量越小。',
            '机头朝北让北向分量最大，适合最短时间。这里要求最少东移。',
            '风比空速大，机头朝西时仍只向东漂，无法北移。',
          ],
          [
            '把无人机相对空气的速度从 A 接出去。末端只能落在以 A 为圆心的圆上。',
            '让从 O 出发的合速度尽量偏北。哪条射线刚好还能碰到圆？',
          ],
          '风比空速大，地速一定有向东分量。地速与正东夹角越大，飞到公路时越靠西。上方切线是仍与速度圆相交的最大偏北方向。'
        ),
        ask(
          '切点为 P。此时地速 OP 的大小是多少？',
          12,
          'm/s',
          '半径 AP 垂直切线 OP。风速在这个三角形里是斜边。',
          ['连接圆心和切点，找出直角。', '风速的平方等于地速和空速的平方和。'],
          String.raw`$OA=13\,\mathrm{m/s}$，$AP=5\,\mathrm{m/s}$。由 $AP\perp OP$，得 $OP=\sqrt{13^2-5^2}=12\,\mathrm{m/s}$。`
        ),
        ask(
          '到公路时，无人机最少向东偏移多少米？',
          144,
          'm',
          '地速方向与实际位移方向相同。地速的大小不能直接当作北向分量。',
          [
            '地速与正东方向的夹角，其正切等于 AP 与 OP 之比。',
            String.raw`把这个正切也写成北移量除以东移量，北移量为 $60\,\mathrm m$。`,
          ],
          String.raw`设地速与正东夹角为 $\alpha$，则 $\tan\alpha=AP/OP=5/12=60/x$。解得最小东移量 $x=144\,\mathrm m$。`
        ),
        pick(
          '接应区从正北目标向东延伸 130 m。沿任何固定航向能否到达？',
          ['不能，最近还差 14 m', '能，朝正北飞 12 秒', '能，把机头再向西偏'],
          [
            '与所有固定航向中的最小东移量比较即可。',
            '朝正北飞可以最快到路上，但这 12 秒会向东漂移多远？',
            '再向西偏会缩小北向速度分量，延长受风时间。',
          ],
          ['落在接应区，东移量不能超过 130 m。', '先前的切线给出了所有可能航向中的最小东移量。'],
          String.raw`$144>130$，接应车至少还要往东开 $14\,\mathrm m$。若机头朝正北飞，虽然只需 $12\,\mathrm s$ 就能到公路，但会东移 $156\,\mathrm m$。`
        )
      ),
    }
  }

  {
    const probe = (x, y, c = 'azure') =>
      g(
        x,
        y,
        tile(-7, -7, ['..000..', '.04440.', '0433340', '0432530', '0433340', '.03330.', '..000..'], pal(c), 2)
      )
    function scanner(x, y, k = 1) {
      return g(
        x,
        y,
        tile(
          -16,
          -12,
          [
            '........0000....',
            '.......044330...',
            '......0433330...',
            '.....0433330....',
            '....0433330.....',
            '...0433330......',
            '...033330.......',
            '..0011100000....',
            '.023554333330...',
            '02344433222230..',
            '01111111111110..',
            '00..........00..',
          ],
          pal('slate')
        ),
        0,
        k
      )
    }
    function tracks(done) {
      const X = (t) => 44 + t * 86,
        Y = (t, b) => 176 - 6.4 * ((b ? 0 : 12 * t) + 17 - 5 * t * t)
      return pane(
        done
          ? '两球受到同样的重力加速度。橙球上升再下降，蓝球从抛出时起下降。'
          : '两球从同一点同时向右飞出，水平初速度相同。蓝球平抛，橙球斜上抛。',
        r(16, 13, 327, 163, '#dff0f3') +
          rail(13, 176, 335) +
          panel(19, 67.2, 25, 108.8, 'slate') +
          // The common horizontal scale is set by v0x=86/6.4 m/s.
          rep(2, (j) => {
            const c = j ? blue : brick
            return (
              curve((t) => [X(t), Y(t, j)], 0, 1.8, c, 2.4) +
              rep(3, (k) => {
                const t = 0.6 * (k + 1)
                return dot(X(t), Y(t, j), 4, c)
              })
            )
          }) +
          (done
            ? rep(3, (k) => {
                const t = 0.6 * (k + 1)
                return dash(X(t), Y(t, 1) - 5, X(t), Y(t, 0) + 5, teal)
              }) + label(261, 114, '水平位置相同', teal, 14)
            : '') +
          label(255, 38, '斜上抛', brick, 15) +
          label(255, 143, '平抛', blue, 15) +
          t(180, 207, '每隔相同时间记录一次', ink, 15),
        224
      )
    }
    const intercept = ([i, j]) => {
      const vx = [4, 6, 8, 12][i],
        vy = [10, 12.5, 15, 20][j]
      const align = 24 / (vx + 4),
        floor = Math.min(vy / 5, Math.sqrt(6))
      const t = Math.min(floor, align),
        h = 30 - 5 * t * t,
        rise = vy * t - 5 * t * t
      return { vx, vy, speed: Math.hypot(vx, vy), t, h, rise, ground: floor < align }
    }
    function trial(v, done) {
      const { vx, vy, h, rise, t: clock, ground } = intercept(v)
      const X = (x) => 37 + 5.2 * x,
        Y = (y) => 188 - 5.2 * y
      const target = (s) => [X(24 - 4 * s), Y(30 - 5 * s * s)]
      const net = (s) => [X(vx * s), Y(vy * s - 5 * s * s)]
      const [u, w] = target(clock),
        [z, b] = net(clock)
      return pane(
        `同一时钟下，接收器和信标在 ${fmt(clock)} 秒时的高度分别为 ${fmt(rise)} 米和 ${fmt(h)} 米。${done ? '符合会合高度和初速限制。' : ''}`,
        horizon(164) +
          water(164, 25) +
          pier(0, 188, 360, 17) +
          r(205, 16, 142, 156, '#f5f9eb') +
          t(275, 39, ground ? '先触地' : '水平位置重合', ink, 15) +
          t(275, 65, fmt(clock) + ' s', gray, 15) +
          l(217, 76, 335, 76, light, 1.3) +
          t(272, 98, '接收器高度', brick, 14) +
          t(275, 119, fmt(rise) + ' m', brick, 15) +
          t(272, 143, '信标高度', blue, 14) +
          t(275, 164, fmt(h) + ' m', blue, 15) +
          dash(12, Y(8), 194, Y(8), pine, 1.8) +
          label(174, Y(8) - 8, '8 m', pine) +
          dim(X(0), 12, X(24), 12, edge) +
          label(99, 17, '24 m', ink) +
          dim(18, Y(0), 18, Y(30), edge) +
          label(28, 95, '30 m', ink, 14) +
          scanner(37, 188, 1.5) +
          probe(...target(0)) +
          arrow(151, 32, 121, 32, blue, 2.6, 8) +
          curve(target, 0, clock, blue, 2.55) +
          curve(net, 0, clock, brick, 2.55) +
          rep(
            3,
            (j) =>
              dot(...target(((j + 1) * clock) / 4), 3, blue) + dot(...net(((j + 1) * clock) / 4), 3, brick)
          ) +
          (ground ? '' : dash(u, w, u, b, gray)) +
          probe(u, w) +
          o(z, b, 10, 'none', brick, 2.8) +
          (done ? o(z, b, 14, 'none', teal, 2.5) + beacon(288, 200, true) : '') +
          t(180, 228, done ? '同一时刻到达同一位置' : '两条轨迹上的点按同一时刻配对', ink, 14),
        242
      )
    }
    function gravity(done) {
      const start = [78, 151],
        end = [228, 51]
      return pane(
        done
          ? '减去相同的加速度，两者的相对加速度为零。'
          : '同一时刻，接收器和信标各受重力，两个加速度方向和大小相同。',
        probe(...start, 'clay') +
          probe(...end) +
          arrow(78, 158, 78, 196, blue, 2.9, 9) +
          arrow(228, 58, 228, 96, blue, 2.9, 9) +
          t(94, 182, 'g', blue, 16) +
          t(245, 83, 'g', blue, 16) +
          label(55, 136, '接收器', brick, 15) +
          label(235, 29, '信标', blue, 15) +
          (done
            ? dash(...start, ...end, teal, 2.2) +
              rep(3, (i) => dot(78 + 37.5 * (i + 1), 151 - 25 * (i + 1), 4, teal)) +
              label(245, 138, '相对匀速', teal, 15)
            : label(263, 153, '同一重力场', ink, 15)) +
          t(180, 220, done ? '图示能会合时的相对轨迹' : '只考虑两者都还在空中的阶段', ink, 14),
        234
      )
    }
    function parabola(i, done) {
      if (i === 2) {
        const { X, Y, axes, trace, point } = graph({
          x1: 2.5,
          y0: -12,
          y1: 12,
          xt: [0, 0.6, 1.2, 1.8, 2.4],
          yt: [-12, -6, 6, 12],
          yname: '竖直速度 (m/s)',
          right: 291,
        })
        return pane(
          done
            ? '竖直分速度依次为正六、负六米每秒，重力功率依次为负三十、正三十瓦。'
            : '读出零点六秒和一点八秒的竖直分速度，重力方向始终向下。',
          axes +
            trace(
              [
                [0, 12],
                [2.4, -12],
              ],
              blue
            ) +
            point(0.6, 6) +
            point(1.8, -6) +
            (done
              ? label(155, 53, '−30 W', brick, 15) + label(190, 145, '+30 W', teal, 15)
              : label(160, 56, '上升', edge, 15) + label(193, 149, '下降', edge, 15)) +
            t(180, 207, '向上为正，重力方向不变', ink, 15),
          221
        )
      }
      const X = (t) => 40 + 11 * 9 * t,
        Y = (t) => 163 - 11 * (4 + 12 * t - 5 * t * t)
      const at = i ? 2.4 : 1.2
      return pane(
        i
          ? done
            ? '回到抛出高度时，水平位移二十一点六米。'
            : '只考虑回到抛出高度以前的飞行。'
          : done
            ? '飞到最高处用一点二秒，最高点比抛出点高七点二米。'
            : '从四米高台斜上抛，初速度的水平和竖直分量为九和十二米每秒。',
        rail(13, 163, 332) +
          panel(13, 119, 27, 44, 'slate') +
          dash(40, 119, 311, 119, gray) +
          curve((t) => [X(t), Y(t)], 0, i ? 2.4 : 1.2, teal, 2.6) +
          (i
            ? dash(X(1.2), Y(1.2), X(1.2), 119, gray) +
              t(158, 24, '1.2 s', edge) +
              arrow(X(1.2), Y(1.2), X(1.2) + 42, Y(1.2), blue, 2.5)
            : arrow(40, 119, 94, 119, blue, 2.5) +
              arrow(40, 119, 40, 47, brick, 2.5) +
              label(100, 138, '9 m/s', blue, 15) +
              label(47, 35, '12 m/s', brick, 15)) +
          probe(X(at), Y(at), 'ochre') +
          (i && done
            ? dim(40, 145, X(2.4), 145, brick) + label(161, 151, '21.6 m', brick, 15)
            : !i
              ? dim(219, Y(1.2), 219, 119, brick) + label(260, 84, done ? '7.2 m' : '升高？', brick, 15)
              : '') +
          t(
            180,
            206,
            [
              done ? '上升 1.2 s 后，竖直分速度为零' : '抛出点离地 4 m',
              done ? '回到出手高度用了 2.4 s' : '水平初速度为 9 m/s',
            ][i],
            ink,
            15
          ),
        222
      )
    }
    function meet(i, done) {
      if (i === 1 || i === 3) {
        const { X, Y, axes, trace, point } = graph({
          x1: 2.12,
          y1: 12.5,
          xt: [0, 0.5, 1, 1.5, 2],
          yt: [3.75, 7.5, 10],
          right: 290,
          yname: '离地高度 (m)',
          left: 58,
        })
        const slope = i === 3 ? 4 : 2
        return pane(
          i === 3
            ? done
              ? '两高度曲线没有交点。'
              : '平台上升得更快，尝试比较两者的高度。'
            : done
              ? '半秒和一点五秒时高度相同，后一次球正在下降。'
              : '两条高度曲线有两个交点。只考虑球正在下降的交点。',
          axes +
            curve((t) => [X(t), Y(12 * t - 5 * t * t)], 0, 2.08, brick, 2.7) +
            (i === 1 || done
              ? trace(
                  [
                    [0, 3.75],
                    [2.08, 3.75 + slope * 2.08],
                  ],
                  blue
                )
              : trace(
                  [
                    [0, 3.75],
                    [0.55, 3.75 + slope * 0.55],
                  ],
                  blue
                )) +
            (i === 1 && done
              ? point(0.5, 4.75, gray) +
                point(1.5, 6.75, teal) +
                arrow(170, 60, X(1.5) - 4, Y(6.75) - 5, teal, 1.8, 7) +
                dash(X(1.5), Y(6.75), X(1.5), Y(0), teal) +
                label(144, 55, '后一次', teal, 15)
              : '') +
            label(96, 77, '平台', blue, 14) +
            label(226, 149, '球', brick, 15) +
            t(
              180,
              206,
              i === 3
                ? done
                  ? '最高也比平台低 0.55 m'
                  : '换成 4 m/s 上升的接收台'
                : done
                  ? '只取竖直速度为负的时刻'
                  : '高度相同还要看速度方向',
              ink,
              15
            ),
          220
        )
      }
      const x = 56,
        y = 168,
        k = 17,
        d = 9 * k,
        h = 3.75 * k
      const moved = i === 2
      return pane(
        moved
          ? done
            ? '球的水平分速度为六米每秒，一点五秒抵达九米外的接收台。'
            : '一秒半时，球高度等于平台高度。求水平初速度。'
          : '接收台在九米外，初始高度三点七五米，以两米每秒匀速上升。球从地面上抛，竖直初速度十二米每秒。',
        rail(14, y, 331) +
          panel(240, 27, 12, 141, 'slate') +
          rep(14, (j) => r(242, 33 + 9 * j, 6, 2, ivory)) +
          panel(x + d - 25, y - h, 60, 9, 'azure') +
          arrow(278, y - h, 278, y - h - 40, blue, 2.6, 9) +
          label(307, 88, '2 m/s', blue, 14) +
          scanner(x, y, 1.5) +
          ball(x, y, 5, 'clay') +
          (moved
            ? panel(x + d - 25, y - 6.75 * k, 60, 9, 'jade') +
              (done
                ? curve((t) => [x + 6 * k * t, y - k * (12 * t - 5 * t * t)], 0, 1.5, brick, 2.8) +
                  ball(x + d, y - 6.75 * k, 5, 'clay')
                : dash(x, y - 6.75 * k, x + d, y - 6.75 * k, teal)) +
              label(176, 27, 't = 1.5 s', teal, 15)
            : arrow(x, y, x, y - 99, brick, 2.6, 9) +
              label(83, 53, '12 m/s', brick, 15) +
              dim(223, y, 223, y - h, edge) +
              label(283, 143, '3.75 m', edge, 15) +
              (done ? arrow(126, 86, 126, 135, teal, 2.8) + label(145, 72, 'g', teal, 16) : '')) +
          dim(x, 190, x + d, 190, edge) +
          t(x + d / 2, 211, '9 m', edge, 14) +
          (moved && done ? label(287, 206, '6 m/s', brick, 16) : ''),
        225
      )
    }
    islandMissions['P05-3'] = {
      title: '风眼接收场',
      crew: 'flight',
      brief: '调整初速度，让接收器在空中接住信标。',
      intro:
        '高空气球放出了记录风速的信标。它正在向左飞行，同时不断下落。用地面试验台预演，在限定高度以上把它接住。',
      observe: site(
        '抛得更高，就一定更靠前吗',
        '从同一处同时向右抛出两球，橙球斜上抛，蓝球平抛。水平初速度相同，忽略空气阻力。',
        (_, done) => tracks(done),
        pick(
          '在两球都未落地的同一时刻，比较它们的水平位置。',
          ['水平位置相同', '橙球总在前面', '蓝球总在前面'],
          [
            '两球水平初速度相同，也都没有水平加速度。',
            '橙球的初速较大，多出的是哪个方向的分量？',
            '蓝球的速度更早指向下方，这改变了水平分量吗？',
          ],
          ['找出两球离手后各自受到的力。', '只看水平分运动，比较两球在相同时间里的位移。'],
          String.raw`重力竖直向下，水平方向两球都做匀速运动。由 $x=v_{0x}t$，水平位置相同。竖直方向完全可以处于不同高度。`
        )
      ),
      operate: lab(
        '同步调试空中接收器',
        String.raw`信标在右方 $24\,\mathrm m$、上方 $30\,\mathrm m$ 处以 $4\,\mathrm{m/s}$ 水平向左飞出。同时从地面斜向右上方抛出接收器。两者视为质点，只受重力，$g=10\,\mathrm{m/s^2}$。图示到水平位置相同或先触地为止。`,
        {
          goal: '在离地至少 8 m 处会合，且接收器初速大小不超过 18 m/s。只看轨迹相交还不够。',
          controls: [
            { name: '初速度向右分量', labels: ['4 m/s', '6 m/s', '8 m/s', '12 m/s'] },
            { name: '初速度向上分量', labels: ['10 m/s', '12.5 m/s', '15 m/s', '20 m/s'] },
          ],
          picture: trial,
          meters: (z) => [['接收器初速', fmt(intercept(z).speed) + ' m/s']],
          check: (z) => {
            const { ground, h, rise, speed } = intercept(z)
            if (ground)
              return '还没到同一水平位置，就已有一方触地。需要缩短追近所用时间，或让接收器多飞一会儿。'
            if (Math.abs(rise - h) > 1e-6)
              return rise < h
                ? '横向已对准，接收器还在下方。保持水平分量，试着增加向上分量。'
                : '横向已对准，可接收器越过了信标的高度。保持水平分量，试着减小向上分量。'
            if (h < 8) return '确实相遇，但位置太低。让两者更早横向对准，再调整向上的分量。'
            if (speed > 18)
              return '相遇位置足够高，初速却超过设备上限。试着让相遇时间稍晚，并同步调整两个分量。'
            return true
          },
          hints: [
            '先调水平分量，它决定两者需要多久才能缩短 24 m 的水平距离。',
            '同一时间里，两者因重力下落的距离完全相同。只需让向上的初速度在这段时间内补足 30 m。',
            String.raw`设两个分量为 $u_x,u_y$。联立 $(u_x+4)t=24$ 与 $u_yt=30$，再查高度和初速限制。`,
          ],
          submit: '检验会合',
          pass: '两秒时都在右方 16 m、离地 10 m 处。接收器初速大小 17 m/s，满足两项限制。只让两条轨迹相交，无法保证同时到达。',
        }
      ),
      discover: site(
        '哪一项能从两个位置式里消去',
        String.raw`从同一时刻开始观察，信标的初始竖直速度为零，接收器的为 $u_y$，二者初始高度差为 $H$。在触地前只受重力，取向上为正。`,
        (_, done) => gravity(done),
        pick(
          '用接收器的高度减去信标的高度，得到的相对高度怎样随时间变化？',
          [String.raw`$u_yt-H$`, String.raw`$u_yt-H-\frac12gt^2$`, String.raw`$u_yt-H-gt^2$`],
          [
            '两式中同样的重力项抵消。',
            '信标也在下落。若只减去初始高度，就把它当成悬停了。',
            '两物体受重力的方向相同，作差时要连同符号一起减。',
          ],
          [
            '分别写出两者在同一时刻的高度。',
            String.raw`接收器高度为 $u_yt-\frac12gt^2$，信标高度为 $H-\frac12gt^2$。`,
          ],
          String.raw`两位置相减，得到 $u_yt-H$。由于两者水平加速度也同为零，完整的相对加速度为零。若相对速度非零，彼此看到的是匀速直线运动。`
        )
      ),
      derive: site(
        '从位置到速度，再看重力的作用',
        String.raw`质量 $0.5\,\mathrm{kg}$ 的球从 $4\,\mathrm m$ 高处斜上抛，初速度水平、竖直分量分别为 $9$、$12\,\mathrm{m/s}$。忽略阻力，向上为正，$g=10\,\mathrm{m/s^2}$。`,
        parabola,
        ask(
          '从抛出点算起，球最多再升高多少？',
          7.2,
          'm',
          '只取竖直分运动。题目问升高量，起点离地高度暂时不用加。',
          [
            '到达最高点时，竖直速度刚好减为零。',
            '竖直速度从 12 m/s 匀减到 0。这段的平均竖直速度为两端速度的平均值。',
          ],
          String.raw`由 $v_y=12-10t=0$ 得 $t=1.2\,\mathrm s$。升高量为 $\frac{12+0}{2}\times1.2=7.2\,\mathrm m$。此时离地 $11.2\,\mathrm m$，水平速度仍为 $9\,\mathrm{m/s}$。`
        ),
        ask(
          '球再次经过抛出高度时，水平位移是多少？',
          21.6,
          'm',
          '回到原高度与落到地面是两个不同时刻。竖直位移为零时，取正时间解。',
          [String.raw`令 $12t-5t^2=0$。`, '再用相同的飞行时间求水平方向位移。'],
          String.raw`再次通过原高度时 $t=2.4\,\mathrm s$，恰为上升时间的两倍。水平位移为 $9\times2.4=21.6\,\mathrm m$。落地点更低，落地用时更长。`
        ),
        pick(
          String.raw`重力的瞬时功率为 $P=-mgv_y$，正值表示重力在给球增加动能。比较 $0.6\,\mathrm s$ 与 $1.8\,\mathrm s$ 两时刻。`,
          ['先负后正，大小相等', '都为负，大小相等', '都为正，后一次更大'],
          [
            '两时刻距最高点时刻一样远，竖直速度大小相等，方向相反。',
            '第二次重力与竖直分速度同向还是反向？',
            '第一次球还在升高，重力当时是在帮它加速还是使它减速？',
          ],
          ['从纵轴读出竖直分速度，保留正负号。', '水平速度与重力垂直，不影响重力的功率。'],
          String.raw`两次 $v_y$ 分别为 $+6$ 和 $-6\,\mathrm{m/s}$。代入 $P=-mgv_y$ 得 $-30\,\mathrm W$ 和 $+30\,\mathrm W$。若只知道两次速率相同，还不能判断功率符号。`
        )
      ),
      guide: site(
        '接收台由电机匀速提升',
        String.raw`球从地面向右上抛，竖直初速度为 $12\,\mathrm{m/s}$。右方 $9\,\mathrm m$ 的接收台从高 $3.75\,\mathrm m$ 处同时以 $2\,\mathrm{m/s}$ 匀速上升。球和台都看成点，忽略空气阻力，取 $g=10\,\mathrm{m/s^2}$。要求球下降时落到台上。`,
        meet,
        pick(
          '这次从接收台看球，球的加速度如何？',
          ['竖直向下，大小为 g', '相对加速度为零', '竖直向上，大小为 g'],
          [
            '台匀速运动，没有加速度。',
            '上一次抵消重力项，依靠的是哪两个加速度相同？',
            '选择上升的参考物，会改变速度。若参考物匀速，它会改变加速度吗？',
          ],
          ['分别写出球和平台的加速度。', '用球的加速度减去台的加速度。'],
          '电机维持平台匀速，台的加速度为零。相减后球仍以重力加速度向下加速，不能把相对运动当成匀速直线运动。'
        ),
        ask(
          '要在球下降时会合，应选抛出后多少秒？',
          1.5,
          's',
          '同高度有两次。先求两根，再排除球竖直速度仍向上的时刻。',
          [
            '球的高度由初速度和重力决定，台的高度是一次函数。',
            String.raw`列 $12t-5t^2=3.75+2t$，并检查 $12-10t$ 的符号。`,
          ],
          String.raw`两解为 $0.5\,\mathrm s$ 和 $1.5\,\mathrm s$。前一时刻球竖直速度为 $+7\,\mathrm{m/s}$，后一时刻为 $-3\,\mathrm{m/s}$。题设要下降，取后者。`
        ),
        ask(
          '水平初速度应取多大？',
          6,
          'm/s',
          '水平方向没有加速度。先确定会合时间，再让球恰好在这个时间走完水平距离。',
          ['平台一直在同一竖直线上。', '使用与竖直方向相同的会合时刻。'],
          String.raw`水平初速度 $v_x=9/1.5=6\,\mathrm{m/s}$。第一次同高度时，球只走了 $3\,\mathrm m$，与接收台还没有相遇。`
        ),
        pick(
          '只把台的上升速度改为 4 m/s，球的竖直初速度不变。还能靠调整球的水平初速度会合吗？',
          ['不能，球始终达不到台的高度', '可以，把球的水平初速度加倍', '可以，等球下降得更久'],
          [
            '两条高度曲线已无交点。',
            '水平分量会改变竖直方向的相对追及距离吗？',
            '球开始下降后，与上升的接收台之间的高度差怎样变化？',
          ],
          [
            '从台上看，球起初以 8 m/s 的竖直速度接近它。',
            '算相对竖直速度减为零之前，球最多能缩短多少竖直距离。',
          ],
          String.raw`球相对台最多升高 $\frac{(12-4)^2}{2g}=3.2\,\mathrm m$，而初始差距为 $3.75\,\mathrm m$。连高度都无法相同，调水平初速度也无济于事。`
        )
      ),
    }
  }

  {
    function drum(x, y, R, hue = 'jade') {
      const [a, b, c, d, e] = pal(hue)
      return g(
        x,
        y,
        o(0, 0, R, c, a, 2) +
          o(0, 0, R * 0.83, b, e, 1.6) +
          rep(6, (j) =>
            g(
              0,
              0,
              panel(-R * 0.1, -R * 0.85, 0.2 * R, 0.8 * R, hue, 1) + crisp(r(-1, -R * 0.73, 2, 3, e)),
              j * 60
            )
          ) +
          o(0, 0, R * 0.35, d, a, 1.3) +
          o(0, 0, R * 0.19, ivory, a, 1.5) +
          crisp(r(-2, -2, 4, 4, b))
      )
    }
    // Both straight belt segments are common external tangents. The
    // contact points move when a different driven pulley is installed.
    function coupled(R) {
      const x = 43,
        u = 140,
        y = 101,
        A = 24,
        B = R * 80
      const nx = (A - B) / (u - x),
        ny = Math.sqrt(1 - nx * nx)
      const phi = (Math.acos(nx) * 180) / Math.PI
      const loop = (c, w) =>
        arc(x, y, A, phi, 360 - phi, c, w) +
        arc(u, y, B, -phi, phi, c, w) +
        rep(2, (j) => {
          const sy = j ? ny : -ny
          return l(x + A * nx, y + A * sy, u + B * nx, y + B * sy, c, w)
        })
      return (
        drum(x, y, A, 'ochre') +
        drum(u, y, B, 'azure') +
        loop(ink, 5) +
        loop('#739598', 1.7) +
        arrow(
          x + A * nx + 14,
          y - A * ny + (14 * nx) / ny - 9,
          x + A * nx + 48,
          y - A * ny + (48 * nx) / ny - 9,
          brick,
          2.4
        ) +
        label(x, y + 5, 'A', ink, 15) +
        label(u, y + 5, 'B', ink, 15)
      )
    }
    function table(x, y, R) {
      return g(
        x,
        y,
        o(0, 0, R, light, ink, 2.1) +
          o(0, 0, R - 4, '#e3f2ef', teal, 1.7) +
          rep(24, (j) => g(0, 0, crisp(r(-1, -R + 4, 2, j % 3 ? 3 : 6, gray)), 15 * j)) +
          rep(3, (j) => o(0, 0, (R * (j + 1)) / 4, 'none', '#abd2c7', 1.45)) +
          wheel(0, 0, 7, 'ochre')
      )
    }
    function paint(done) {
      return pane(
        done
          ? '同一次转动，两点扫过相同圆心角，离轴较远的点走的弧更长。'
          : '圆盘上有两枚标记，离轴的距离不同，随盘一同转动相同的时间。',
        table(112, 106, 87) +
          rep(2, (j) => {
            const R = j ? 66 : 33,
              c = j ? brick : teal
            return (
              arc(112, 106, R, -90, 0, c, 3.2) +
              dot(112, 106 - R, 4, c) +
              dot(112 + R, 106, 4, c) +
              label(116 + R, 128, j ? '乙' : '甲', c, 14)
            )
          }) +
          dash(112, 106, 112, 25, gray) +
          dash(112, 106, 193, 106, gray) +
          arcArrow(112, 106, 78, -89, -26, blue, 2.1) +
          t(273, 48, '同轴刚性转动', ink, 15) +
          t(271, 84, '甲半径 10 cm', teal, 15) +
          t(271, 113, '乙半径 20 cm', brick, 15) +
          (done
            ? arrow(236, 145, 269, 145, teal, 2.7) +
              arrow(236, 174, 302, 174, brick, 2.7) +
              t(274, 202, '线速度之比 1 ∶ 2', ink, 14)
            : t(273, 166, '都转过四分之一圈', edge, 14)),
        218
      )
    }
    const set = ([i, j]) => {
      const R = [0.2, 0.3, 0.4, 0.6][i],
        r = [0.1, 0.15, 0.2, 0.3][j],
        omega = 2.4 / R
      return { R, r, omega, v: omega * r, a: omega * omega * r }
    }
    function mill(choice, done) {
      const { R, r, v } = set(choice)
      const x = 282,
        y = 103,
        u = x + 145 * r
      return pane(
        `俯视传动装置和同轴转盘。B 轮半径 ${R} 米，传感器置于距转轴 ${r} 米处。箭头表示安装位置的切向速度。`,
        t(97, 24, '传动轮 A 和 B', ink, 15) +
          t(278, 24, '同轴转盘 C', ink, 15) +
          dash(202, 11, 202, 182, light) +
          coupled(R) +
          t(49, 175, '0.30 m', edge, 14) +
          t(142, 175, fmt(R) + ' m', blue, 14) +
          table(x, y, 61) +
          arcArrow(x, y, 48, -170, -90, blue, 2.3) +
          l(x, y, u, y, brick, 2.3) +
          ball(u, y, 5, 'clay') +
          arrow(u, y, u, y + 16 * v, brick, 2.7, 9) +
          (done ? arrow(u, y, x, y, teal, 2.7, 9) : '') +
          t(281, 184, '距轴 ' + fmt(r) + ' m', brick, 14) +
          t(180, 216, done ? '静摩擦足够，传感器能跟上' : '右图红箭头为盘面该处的速度', ink, 15),
        233
      )
    }
    function link(i, done) {
      if (i === 1) {
        const x = 113,
          y = 105
        return pane(
          done
            ? '传感器在水平面内只受静摩擦，静摩擦指向转轴。'
            : '传感器未滑动，随圆盘顺时针做匀速圆周运动。标出的速度向下。',
          table(x, y, 84) +
            ball(x + 58, y, 8, 'clay') +
            arrow(x + 58, y + 8, x + 58, y + 76, brick, 2.8, 9) +
            label(192, 153, 'v', brick, 16) +
            (done ? arrow(x + 49, y, x, y, teal, 2.7) + label(x + 39, y - 18, '静摩擦', teal, 14) : '') +
            label(93, 113, '轴', ink, 14) +
            t(270, 60, '水平转盘俯视图', ink, 15) +
            t(271, 105, '转速恒定', ink, 15) +
            t(272, 140, done ? '合力指向圆心' : '传感器未滑动', teal, 15) +
            t(180, 211, done ? '向心力由传感器受到的静摩擦力提供' : '竖直方向的力平衡', ink, 14),
          226
        )
      }
      return pane(
        done
          ? 'A、B 轮缘的线速度大小相同，B、C 同轴，角速度相同。'
          : 'A、B 用不打滑的带相连。转盘 C 固定在 B 轴上。',
        g(5, 10, coupled(0.4)) +
          dash(205, 22, 205, 183, light) +
          table(278, 111, 50) +
          label(278, 116, 'C', ink, 15) +
          t(102, 32, done ? '轮缘线速度相同' : '皮带不打滑', ink, 15) +
          t(280, 34, 'B 和 C', ink, 15) +
          t(282, 54, '同轴固定', ink, 14) +
          (done
            ? arcArrow(278, 111, 40, -160, -62, blue, 2.5) + arcArrow(145, 111, 21, -160, -62, blue, 2.5)
            : '') +
          t(180, 204, done ? 'B 与 C 每秒转过的角度相同' : '传动关系要一段一段判断', teal, 15),
        220
      )
    }
    function triangles(i, done) {
      if (i === 2) {
        const x = 145,
          y = 116
        return pane(
          done
            ? '质量零点五千克，半径二米，速率四米每秒。需要的向心力为四牛，水平静摩擦上限为三牛。'
            : '半径二米，速率四米每秒，试求需要的向心力。',
          table(x, y, 86) +
            ball(x + 64, y, 8, 'clay') +
            l(x, y, x + 54, y, teal, 1.9) +
            label(177, 98, '2 m', ink, 15) +
            arrow(x + 64, y + 8, x + 64, y + 66, brick, 2.7, 10) +
            label(248, 158, '4 m/s', brick, 15) +
            t(267, 30, '传感器 0.5 kg', ink, 15) +
            (done
              ? arrow(x + 56, y, x, y, teal, 2.8) +
                label(184, 137, '需 4 N', teal) +
                t(180, 222, '上限只有 3 N，无法保持相对静止', brick, 14)
              : t(180, 222, '假设能随盘一起转动', ink, 15)),
          235
        )
      }
      const x = 58,
        y = 107,
        A = xy(x, y, 78, -25),
        B = xy(x, y, 78, 25)
      const X = 266,
        Y = 58,
        C = xy(X, Y, 86, 65),
        D = xy(X, Y, 86, 115)
      return pane(
        done
          ? i
            ? '两个矢量三角形相似。速度变化量与速率之比，等于弦长与半径之比。'
            : '平移两个速度箭头后，速度变化量从初速度末端指向末速度末端。'
          : '左图标出转动前后的半径，右图把两支速度箭头平移到共同起点。',
        t(96, 24, '半径转过的角', ink, 15) +
          t(265, 24, '速度转过的角', ink, 15) +
          l(x, y, ...A, teal, 2.5) +
          l(x, y, ...B, blue, 2.5) +
          dot(x, y, 3, ink) +
          arc(x, y, 78, -44, 44, gray, 1.5) +
          dot(...A, 3.6, teal) +
          dot(...B, 3.6, blue) +
          (i
            ? arrow(...A, ...xy(...A, 25, 65), teal, 2, 7) + arrow(...B, ...xy(...B, 25, 115), blue, 2, 7)
            : '') +
          label(93, 74, 'r', teal, 16) +
          label(93, 150, 'r', blue, 16) +
          arrow(X, Y, ...C, teal, 2.7) +
          arrow(X, Y, ...D, blue, 2.7) +
          dot(X, Y, 3, ink) +
          t(305, 95, 'v₁', teal, 16) +
          t(231, 95, 'v₂', blue, 16) +
          arc(x, y, 24, -25, 25, ink) +
          arc(X, Y, 24, 65, 115, ink) +
          (i || done ? arrow(...C, ...D, brick, 2.7, 9) + label(268, 161, 'Δv', brick, 16) : '') +
          (i
            ? l(...A, ...B, brick, 2.5) + label(162, 118, '弦长', brick, 14)
            : label(109, 189, '圆周上取两点', edge, 14)) +
          (i ? label(93, 191, done ? '对应边成比例' : '速度垂直半径', teal, 15) : '') +
          t(264, 189, done || i ? '末速度减初速度' : '速率相同', edge, 14),
        214
      )
    }
    function glider(x, y) {
      return g(
        x,
        y,
        crisp(
          r(-61, -3, 122, 6, ink) +
            r(-59, -2, 118, 2, '#deeef1') +
            r(-56, 0, 112, 2, blue) +
            rep(2, (j) => panel(j ? 41 : -56, -6, 15, 13, 'clay') + r(j ? 32 : -62, -8, 30, 2, edge)) +
            panel(-7, -17, 14, 29, 'azure') +
            panel(-15, -6, 30, 18, 'slate') +
            r(-9, -4, 18, 7, '#8fcce0') +
            r(-7, -3, 7, 2, white) +
            r(-2, 3, 4, 6, sun)
        )
      )
    }
    function banking(i, done) {
      if (i === 3)
        return pane(
          done
            ? '倾角固定，速率加倍后半径变为四倍，周期变为两倍。'
            : '比较同一倾角下的两次飞行，速率之比为一比二。',
          o(99, 102, 17.25, 'none', teal, 2.6) +
            dot(99, 102, 3, teal) +
            arrow(99, 84.75, 137, 84.75, teal, 2.6) +
            t(101, 67, 'v', teal, 16) +
            (done
              ? o(254, 102, 69, 'none', blue, 2.6) +
                dot(254, 102, 3, blue) +
                arrow(254, 33, 330, 33, blue, 2.8) +
                t(299, 22, '2v', blue, 16)
              : label(258, 112, '轨道大小？', blue, 16)) +
            t(180, 196, done ? '半径变为 4 倍，周期变为 2 倍' : '俯视航迹，保持机翼倾角不变', ink, 15),
          210
        )
      if (i === 2)
        return pane(
          done
            ? '转弯半径一百二十米。指向圆心的水平合力二十二点五牛，速率三十米每秒。'
            : '从正上方观察，圆心在左，半径一百二十米，水平合力二十二点五牛。',
          o(139, 105, 85, 'none', light, 2.4) +
            dot(139, 105, 4, ink) +
            arrow(224, 105, 139, 105, teal, 2.8, 10) +
            label(182, 91, '22.5 N', teal, 14) +
            arrow(224, 105, 224, 36, blue, 2.7, 9) +
            label(270, 54, done ? '30 m/s' : 'v ?', blue, 15) +
            dim(139, 135, 224, 135, edge) +
            label(181, 157, '120 m', ink, 14) +
            t(180, 211, done ? '加速度大小为 7.5 m/s²' : '只看水平面', ink, 15),
          226
        )
      const x = 162,
        y = 107
      return pane(
        done
          ? i
            ? '升力的水平分量指向圆心，大小为二十二点五牛。'
            : '升力竖直分量平衡三十牛的重力，升力大小为三十七点五牛。'
          : '从飞机正面看，机翼倾斜，升力垂直机翼，向左上方，重力竖直向下。',
        horizon(169) +
          water(169, 23) +
          g(x, y, glider(0, 0), (-Math.atan(0.75) * 180) / Math.PI, 1.22) +
          dash(x, y, x, 19, gray) +
          arrow(x, y, x - 54, y - 72, teal, 3.1, 11) +
          arrow(x, y, x, y + 72, brick, 3.1, 11) +
          arc(x, y, 33, -126.87, -90, ink) +
          label(146, 64, 'θ', ink, 15) +
          label(74, 32, i || done ? '37.5 N' : '升力', teal, 15) +
          label(193, 174, '30 N', brick, 15) +
          (i || done
            ? arrow(x, y, x, y - 72, blue, 2.7) +
              dash(x - 54, y - 72, x, y - 72, blue) +
              label(194, 38, '30 N', blue, 14)
            : '') +
          (i && done
            ? arrow(x, y, x - 54, y, teal, 2.7) +
              dash(x - 54, y - 72, x - 54, y, teal) +
              label(67, 102, '22.5 N', teal, 14)
            : '') +
          label(266, 125, '圆心在左侧', ink, 15) +
          t(180, 214, i ? '升力水平分量提供向心力' : '高度不变，竖直方向平衡', ink, 15),
        228
      )
    }
    islandMissions['P06-1'] = {
      title: '回旋测风台',
      crew: 'belt',
      brief: '配传动轮和放置半径，让风速计稳稳转动。',
      intro: '测风台利用转盘校准传感器。盘面没有固定夹，传感器要达到指定速率，又不能在盘面上打滑。',
      observe: site(
        '同一块转盘，谁走得更快',
        '水平圆盘匀速转动，甲乙两点离转轴的距离分别是 10 cm、20 cm。在同一段时间里，它们都转过了四分之一圈。',
        (_, done) => paint(done),
        pick(
          '这段时间里乙的线速度大小是甲的多少倍？',
          ['2 倍', '1 倍', '0.5 倍'],
          [
            '同样时间内，乙走过的弧长是甲的两倍。',
            '相同的是转过的角度。两个圆的周长相同吗？',
            '走过更长弧线的一点，速率应该更大还是更小？',
          ],
          [
            '把两点走过的弧画出来，比较长度。',
            '转过一圈时，路程是圆的周长。相同的四分之一圈，路程也正比于半径。',
          ],
          String.raw`把一圈的角度 $2\pi$ 除以周期 $T$，得到角速度 $\omega$。匀速圆周运动中 $v=2\pi r/T=\omega r$。同轴刚性转动时角速度相同，线速度大小与半径成正比。`
        )
      ),
      operate: lab(
        '匹配盘面速度与静摩擦',
        String.raw`半径 $0.30\,\mathrm m$ 的主动轮 A 以 $8\,\mathrm{rad/s}$ 匀速旋转，经不打滑的皮带带动 B。B 与水平转盘 C 固定在同一根轴上。传感器和盘面间的最大静摩擦力是重力的 $0.6$ 倍。取 $g=10\,\mathrm{m/s^2}$。`,
        {
          goal: '匀速运行时，令传感器所在处的线速度为 1.2 m/s，且传感器能相对盘静止。不考虑起动过程。',
          controls: [
            { name: '从动轮 B 的半径', labels: ['0.2 m', '0.3 m', '0.4 m', '0.6 m'] },
            { name: '传感器到 C 轴的距离', labels: ['0.1 m', '0.15 m', '0.2 m', '0.3 m'], start: 1 },
          ],
          picture: mill,
          meters: (v) => [
            ['皮带速率', '2.4 m/s'],
            ['B 角速度', fmt(set(v).omega) + ' rad/s'],
          ],
          check: (v) => {
            const { v: speed, a } = set(v)
            if (Math.abs(speed - 1.2) > 1e-6)
              return speed < 1.2
                ? '盘面该处太慢。半径不变时，提高转盘角速度会怎样？'
                : '盘面该处太快。固定放置位置，试着换更大的从动轮。'
            if (a > 6) return '盘面速度合适，但静摩擦不足。在相同线速度下，换到更大的放置半径，再降低转速。'
            return true
          },
          hints: [
            'A 和 B 的轮缘线速度大小相同，B 和 C 的角速度相同。',
            '若传感器随盘一起转，静摩擦力要提供向心力。线速度相同时，放得越靠外，所需向心力反而越小。',
            String.raw`盘面该处 $v=\omega_B r$，还要满足 $mv^2/r\le0.6mg$。`,
          ],
          submit: '核准转速',
          pass: 'B 与 C 的角速度都为 4 rad/s。在 0.3 m 处线速度为 1.2 m/s，向心加速度为 4.8 m/s²，低于静摩擦可提供的 6 m/s²。',
        }
      ),
      discover: site(
        '同一套传动，哪两个量相同',
        'A、B 两轮用不打滑的皮带相连，水平转盘 C 固定在 B 轮轴上。转盘上放有小传感器。',
        link,
        pick(
          '如果把 B 换成更大的轮，A 的转速不变，C 的角速度怎样变化？',
          ['变小', '不变', '变大'],
          [
            '轮缘速率不变，半径变大，B 的角速度变小。',
            '皮带限制的是轮缘的线速度大小。B 与 C 同轴，才有相同角速度。',
            '同样时间内，皮带走过同样长度。更大的轮缘转过多少圈？',
          ],
          [
            '先处理不打滑的皮带，再处理同一根轴。',
            String.raw`$\omega_B=v_{\text{带}}/R_B$，$\omega_C=\omega_B$。`,
          ],
          '同一条皮带使两轮缘的线速度大小相同。增大 B 的半径，相同轮缘速度对应更小的角速度，C 也一起慢下来。'
        ),
        pick(
          '传感器没滑动，随盘匀速圆周运动。它所受的静摩擦力指向哪里？',
          ['指向转轴', '沿切线向前', '等于零'],
          [
            '速度的方向一直在变，水平合力必须指向圆心。',
            '切线方向的力会使速率变化，和匀速圆周运动不符。',
            '若没有水平合力，传感器会沿切线做怎样的运动？',
          ],
          ['竖直方向的重力和支持力平衡。', '向心力是按作用效果命名的。能提供水平合力的实际力有哪些？'],
          '传感器水平只受静摩擦力，正是它不断改变速度方向。受力图里画了这个静摩擦力，就不再额外画一个向心力。'
        )
      ),
      derive: site(
        '速率没变，速度为什么会变',
        String.raw`取一小段匀速圆周运动，前后两个速度的大小都为 $v$。把速度箭头平移到一起，看速度矢量的差。`,
        triangles,
        pick(
          String.raw`初速度为 $\vec v_1$，末速度为 $\vec v_2$。速度变化量怎样画？`,
          ['从初速度箭头的末端指向末速度箭头的末端', '两支箭头首尾相加', '两个速率相减，得到零'],
          [
            '给初速度加上这支箭头，正好得到末速度。',
            '要找的是把初速度变到末速度所需的增量。',
            '速率只表示大小，改变方向也会产生速度变化量。',
          ],
          [String.raw`先写 $\vec v_2=\vec v_1+\Delta\vec v$。`, '把两个速度起点重合，想想缺少哪一条边。'],
          String.raw`$\Delta\vec v=\vec v_2-\vec v_1$。方向从初速度末端指向末速度末端。时间间隔越短，这一方向越接近从该处指向圆心的方向。`
        ),
        pick(
          String.raw`两支速度都垂直于各自的半径，两个等腰三角形的顶角相等。若弦长为 $d$，变化量大小 $|\Delta\vec v|$ 等于什么？`,
          [String.raw`$vd/r$`, String.raw`$vr/d$`, String.raw`$d/v$`],
          [
            '相似三角形对应边之比相等。',
            '当两点越来越近，速度变化量应该变小还是变大？',
            '弦长除以速率的单位是秒。速度变化量需要什么单位？',
          ],
          [
            '弦长对应速度变化量，半径对应速率。',
            String.raw`由相似关系，$\dfrac{|\Delta\vec v|}{v}=\dfrac{d}{r}$。`,
          ],
          String.raw`由相似关系，$|\Delta\vec v|=vd/r$。再除以时间间隔，得到 $(v/r)(d/\Delta t)$。间隔越短，弦长越接近弧长，$d/\Delta t$ 越接近 $v$，故 $a=v^2/r=\omega^2r$。`
        ),
        ask(
          '圆盘上的传感器质量 0.5 kg，距轴 2 m，最大静摩擦力为 3 N。若要跟着盘以 4 m/s 做匀速圆周运动，需要多大的静摩擦力？',
          4,
          'N',
          '把速率平方后再除以半径，得到的是向心加速度，还需要根据质量求力。',
          ['水平方向静摩擦力提供合力。', String.raw`用 $f=mv^2/r$。再与静摩擦力上限比较。`],
          String.raw`所需 $f=0.5\times4^2/2=4\,\mathrm N$。静摩擦力上限仅 $3\,\mathrm N$，假设不成立。`
        )
      ),
      guide: site(
        '把转盘模型移到空中',
        String.raw`质量 $3\,\mathrm{kg}$ 的巡检机在水平面内匀速转弯，半径 $120\,\mathrm m$。推力与阻力抵消。升力与竖直方向成 $\theta$ 角，$\sin\theta=0.6$，$\cos\theta=0.8$，取 $g=10\,\mathrm{m/s^2}$。`,
        banking,
        ask(
          '升力的大小是多少？',
          37.5,
          'N',
          '飞行高度保持不变，需要平衡重力的只是升力的竖直分量。',
          ['先沿竖直方向列式。', '升力与竖直方向的夹角已知，竖直分量用余弦。'],
          String.raw`竖直方向 $L\cos\theta=mg$，故 $L=30/0.8=37.5\,\mathrm N$。若把整个升力都用来平衡重力，飞机就无法转弯。`
        ),
        ask(
          '提供向心加速度的合力多大？',
          22.5,
          'N',
          '只看水平面。升力中剩下的水平分量指向圆心。',
          ['把升力继续分解到水平方向。', '竖直方向分量已和重力抵消。'],
          String.raw`向心力来自升力的水平分量，$F=L\sin\theta=22.5\,\mathrm N$。也可用 $mg\tan\theta$ 直接求。`
        ),
        ask(
          '这次转弯的飞行速率是多少？',
          30,
          'm/s',
          '向心加速度的大小与速率的平方成正比。',
          ['先用向心力除以质量。', String.raw`由 $a=v^2/R$ 反求 $v$。`],
          String.raw`$a=22.5/3=7.5\,\mathrm{m/s^2}$，$v=\sqrt{7.5\times120}=30\,\mathrm{m/s}$。`
        ),
        pick(
          '若保持倾角不变，改为以原来两倍的速率做另一段匀速水平转弯，周期如何变？',
          ['变为原来 2 倍', '变为原来一半', '保持不变'],
          [
            '转弯半径变为 4 倍，速率变为 2 倍。',
            '若保持半径固定，这样算是对的。这次固定的是倾角。',
            '向心加速度不变，不能直接推出角速度不变。',
          ],
          [String.raw`倾角不变，$a=g\tan\theta$ 不变。`, String.raw`先比较 $R=v^2/a$，再用 $T=2\pi R/v$。`],
          String.raw`同一倾角下合力不变。速率加倍，半径要变为原来的四倍，飞一圈的路程也变为四倍，用时是原来的两倍。`
        )
      ),
    }
  }

  {
    // The outer wall can only push inward. Motion is drawn to the FIRST
    // limiting event (turning point, release, or the top of the loop).
    function run(R, h) {
      const low = h <= R
      const passes = h >= 2.5 * R
      const cos = passes ? -1 : low ? 1 - h / R : (2 - (2 * h) / R) / 3
      const height = R * (1 - cos),
        speed = Math.sqrt(Math.max(0, 20 * (h - height)))
      return {
        R,
        h,
        angle: Math.acos(cos),
        height,
        speed,
        base: 10 + (20 * h) / R,
        state: passes ? '通过环顶' : low ? '中途折返' : '提前脱轨',
      }
    }
    const data = ([i, j]) => run(i + 2, [1.5, 4, 5.8, 6.8, 7.8, 9.8][j])
    function tower(x, y, h) {
      return g(
        x,
        y - h,
        crisp(
          r(-12, 0, 24, h, '#37565a') +
            r(-9, 0, 18, h, '#7fa099') +
            rep(
              Math.floor(h / 14),
              (i) => r(-6, 3 + 14 * i, 12, 8, i % 3 ? '#365360' : '#ffc96a') + r(-6, 3 + 14 * i, 2, 8, light)
            ) +
            r(-15, h - 8, 30, 8, edge)
        ) + panel(-17, -5, 34, 7, 'slate')
      )
    }
    function ramp(R, h, angle, speed, stage) {
      const k = 15,
        x = 164,
        Y = 185,
        radius = R * k,
        y = Y - radius,
        x0 = 47,
        top = Y - h * k
      const at = (t) => [x + radius * Math.sin(t), y + radius * Math.cos(t)]
      const [u, v] = at(angle)
      const chute = `M${x0} ${top}Q69 ${Y} 99 ${Y}H${x}`
      return (
        tower(43, 199, 197 - top) +
        g(
          x,
          y,
          o(0, 0, radius + 4, 'none', ink, 7) +
            o(0, 0, radius + 4, 'none', '#92b4af', 3.5) +
            rep(12, (j) =>
              g(0, 0, crisp(r(-2, -radius - 6, 4, 4, edge) + r(-1, -radius - 6, 2, 2, ivory)), 30 * j)
            )
        ) +
        g(0, 4, p(chute, ink, 8) + p(chute, '#89a4a1', 3)) +
        panel(72, 189, 144, 11, 'slate') +
        panel(147, 189, 34, 11, 'ochre') +
        rep(6, (j) => r(151 + 5 * j, 191, 2, 7, ink)) +
        dim(17, top, 17, Y, edge) +
        label(25, (Y + top) / 2, h + ' m', edge, 14) +
        dot(x, y, 2.8, edge) +
        l(x, y, x - radius, y, edge, 1.6) +
        label(x, y + 6, R + ' m', ink, 14) +
        ball(x0, top, 5, 'ochre') +
        (stage
          ? p(chute, teal, 2.5) +
            curve(at, 0, angle, teal, 2.9) +
            dash(x, y, u, v, gray, 1.4) +
            arrow(
              u,
              v,
              u + 6.5 * speed * Math.cos(angle),
              v - 6.5 * speed * Math.sin(angle),
              ivory,
              5.8,
              12
            ) +
            arrow(u, v, u + 6.5 * speed * Math.cos(angle), v - 6.5 * speed * Math.sin(angle), brick, 2.8, 9) +
            ball(u, v, 6, 'clay') +
            dot(u, v, 2.3, ivory)
          : '')
      )
    }
    function lineTest(v, done) {
      const { R, h, angle, speed, state, base } = data(v)
      return pane(
        `环半径 ${R} 米，从 ${h} 米高处由静止释放。${state}。${done ? '最低点压力为六十二牛。' : ''}`,
        horizon(160) +
          water(160, 34) +
          pier(0, 192, 360, 13) +
          ramp(R, h, angle, speed, true) +
          r(243, 26, 108, 146, '#f9f8e9') +
          t(297, 48, '跟踪终点', gray, 14) +
          t(297, 76, state, state === '通过环顶' ? teal : brick, 16) +
          l(252, 89, 342, 89, light, 1.6) +
          t(297, 116, done ? '底部压力' : '此处速率', edge, 15) +
          t(297, 144, done ? fmt(base) + ' N' : fmt(speed) + ' m/s', ink, 15) +
          (done ? beacon(225, 194, true) : '') +
          t(
            180,
            227,
            done
              ? '保持接触，未超载'
              : state === '中途折返'
                ? '到达折返点，速率减至零'
                : '绿线为轨迹，橙箭头为速度',
            ink,
            14
          ),
        242
      )
    }
    function level(done) {
      const r = run(4, 8)
      return pane(
        done ? '球到顶前已失去接触。' : '从与环顶同高处由静止滑下，内环只有外侧轨壁。',
        ramp(r.R, r.h, r.angle, r.speed, done) +
          dash(47, 65, 187, 65, gray) +
          label(103, 51, '等高', ink, 15) +
          t(282, 89, done ? '提前脱轨' : '能否过顶', done ? brick : ink, 16) +
          t(283, 122, '忽略阻力', edge, 14) +
          t(180, 229, done ? '还需要向心加速度' : '质点沿轨道内侧运动', ink, 15),
        242
      )
    }
    function testTop(i, done) {
      if (i === 1)
        return pane(
          done
            ? '临界时重力独自提供向心力，压力为零，仍有切向速度。'
            : '球恰好能沿内侧过顶。顶部重力竖直向下，圆心在下方。',
          arc(114, 132, 88, -179, -1, ink, 5) +
            ball(114, 44, 8, 'ochre') +
            dot(114, 132, 3.5, ink) +
            t(115, 157, '圆心', ink, 15) +
            arrow(114, 44, 114, 105, brick, 2.9, 10) +
            label(142, 90, 'mg', brick, 16) +
            (done ? '' : dash(94, 44, 94, 81, teal, 2) + label(62, 91, 'N ?', teal, 14)) +
            arrow(114, 44, 54, 44, blue, 2.8, 10) +
            label(52, 32, 'v', blue, 16) +
            t(269, 77, done ? '支持力为零' : '临界过顶', teal, 16) +
            t(269, 113, '只接触外侧壁', edge, 14) +
            t(180, 195, done ? '合力仍指向下方的圆心' : '过顶时速度沿切线', ink, 15),
          211
        )
      const d = run(4, 9)
      return pane(
        done
          ? '途中支持力已降为零，球不再沿圆弧。'
          : '从环半径的二点二五倍高度开始下滑。按高度差估算，若能到顶会有剩余动能。',
        ramp(d.R, d.h, d.angle, d.speed, done) +
          dim(89, 50, 89, 65, brick) +
          label(95, 38, '多 1 m', brick, 15) +
          t(289, 84, done ? '仍会脱轨' : '有余速？', ink, 16) +
          t(289, 114, '环顶高 8 m', edge, 14) +
          t(180, 227, done ? '所需支持力不能为负' : '从 9 m 高处释放', ink, 15),
        241
      )
    }
    function load(i, done) {
      const upper = i !== 1
      const v2 = upper ? 40 : 120
      const ringX = 97,
        Y = 118,
        R = 65,
        y = upper ? Y - R : Y + R
      if (i === 0)
        return pane(
          done
            ? '从六米高处到四米高的环顶，下降两米，速率平方为四十。'
            : '释放高度六米，环顶高四米。求按高度差推得的环顶速率平方。',
          ramp(2, 6, Math.PI, Math.sqrt(40), false) +
            dim(112, 95, 112, 125, blue) +
            label(118, 82, '2 m', blue, 15) +
            t(266, 45, '重力做正功', ink, 15) +
            t(266, 78, '动能增加', ink, 15) +
            (done
              ? arrow(164, 125, 121, 125, brick, 2.7) +
                ball(164, 125, 6, 'ochre') +
                t(284, 139, '40 m²/s²', brick, 16)
              : t(285, 139, '速率平方？', brick, 14)) +
            t(180, 221, '先按全程保持接触计算', edge, 14),
          238
        )
      const mass = 0.5,
        G = mass * 10,
        net = (mass * v2) / 2,
        N = upper ? net - G : net + G
      const px = 254,
        py = upper ? 92 : 145,
        k = upper ? 8 : 2.5
      return pane(
        upper
          ? done
            ? '顶部重力与支持力都向下，各为五牛。'
            : '顶部圆心方向向下。'
          : done
            ? '底部支持力向上三十五牛，重力向下五牛。'
            : '底部圆心方向向上，求支持力。',
        o(ringX, Y, R, 'none', edge, 4) +
          dot(ringX, Y, 3, edge) +
          dash(ringX, Y, ringX, y, gray) +
          ball(ringX, y, 7, 'ochre') +
          arrow(ringX, y, ringX + (upper ? -1 : 1) * Math.sqrt(v2) * 5, y, blue, 2.7, 9) +
          label(ringX, Y - 11, '圆心', ink, 14) +
          label(ringX, upper ? 207 : 32, 'v² = ' + v2 + ' m²/s²', blue, 14) +
          t(256, 23, upper ? '最高点' : '最低点', ink, 15) +
          arrow(px - 10, py, px - 10, py + G * k, brick, 2.9, 10) +
          dot(px - 10, py, 2.6, ink) +
          label(px - 27, py + G * k + 16, '5 N', brick, 14) +
          (done
            ? arrow(px + 10, py, px + 10, py + (upper ? 1 : -1) * N * k, teal, 2.9, 10) +
              label(px + 47, upper ? py + N * k + 15 : py - N * k + 4, N + ' N', teal, 15)
            : dash(px + 10, py, px + 10, py + (upper ? 45 : -63), teal, 1.7) +
              t(px + 49, upper ? 141 : 83, 'N ?', teal, 15)) +
          dot(px + 10, py, 2.6, ink) +
          t(260, 201, upper ? '向下为正' : '向上为正', edge, 15),
        222
      )
    }
    function rod(i, done) {
      if (i === 3) {
        return pane(
          done
            ? '替换成轻绳后，绳无法提供所需的推力，球未到顶时就已脱离圆周。'
            : '若把杆换成等长轻绳，使小球从最低点获得同一速度，能否再走完全程？',
          rep(2, (j) => {
            const x = 92 + j * 173
            // Release for the string would occur at cos θ = −5/6,
            // measured from the downward vertical.
            const angle = !done ? 0 : j ? Math.acos(-5 / 6) : Math.PI
            const at = (a) => [x + 61 * Math.sin(a), 111 + 61 * Math.cos(a)]
            const [u, v] = at(angle)
            return (
              o(x, 111, 61, 'none', light, 1.8) +
              (done ? curve(at, 0, angle, j ? blue : teal, 2.8) : arrow(x, 172, x + 53, 172, brick, 2.7)) +
              l(x, 111, u, v, edge, j ? 1.8 : 5) +
              ball(u, v, 6, 'clay') +
              wheel(x, 111, 6) +
              t(x, 23, j ? '轻绳' : '轻杆', ink, 15) +
              (done && j ? arrow(u, v, u + 38 * Math.cos(angle), v - 38 * Math.sin(angle), brick, 2.8) : '')
            )
          }) + t(180, 207, done ? '绳张力降至零后，圆周约束失效' : '最低点速率均为 7.5 m/s', ink, 15),
          223
        )
      }
      if (i === 2)
        return pane(
          done
            ? '从最高点到最低点下降二点五米，底部速率为七点五米每秒。'
            : '最高点速率二点五米每秒。只靠重力改变动能。求经过最低点的速率。',
          o(132, 111, 74, 'none', edge, 3) +
            wheel(132, 111, 8) +
            l(132, 111, 132, 37, gray, 4) +
            dash(132, 111, 132, 185, gray, 3) +
            ball(132, 37, 7, 'clay') +
            ball(132, 185, 7, 'azure') +
            arrow(132, 37, 101, 37, brick, 2.8, 9) +
            label(83, 22, '2.5 m/s', brick, 15) +
            dim(244, 37, 244, 185, teal) +
            label(282, 112, '2.5 m', teal, 15) +
            (done ? arrow(132, 185, 225, 185, blue, 2.8, 10) : '') +
            label(181, 215, done ? '7.5 m/s' : '底部速率？', blue, 15),
          230
        )
      return pane(
        done
          ? i
            ? '重力四牛，杆推球向上二牛，合力向下二牛。'
            : '杆端小球到顶时的向心加速度为五米每二次方秒。'
          : '小球从最上方经过，固定转轴在正下方一点二五米，球速向左二点五米每秒。',
        o(99, 119, 70, 'none', light, 2.2) +
          l(99, 119, 99, 49, edge, 5) +
          wheel(99, 119, 9) +
          ball(99, 49, 8, 'clay') +
          arrow(99, 49, 49, 49, blue, 2.8) +
          label(57, 32, '2.5 m/s', blue, 14) +
          label(137, 89, '1.25 m', ink, 14) +
          t(99, 146, '转轴', edge, 14) +
          (i
            ? arrow(243, 97, 243, 161, brick, 2.8, 9) +
              t(261, 155, '4 N', brick, 15, 'start') +
              (done
                ? arrow(243, 97, 243, 65, teal, 2.8, 9) +
                  t(259, 69, '2 N', teal, 15, 'start') +
                  arrow(315, 97, 315, 129, ink, 2.7, 9) +
                  t(314, 155, '合力', ink, 14)
                : t(266, 63, '杆的作用？', teal, 15)) +
              dot(243, 97, 4, ink)
            : t(260, 63, '刚性轻杆', ink, 15) +
              t(260, 98, '质量 0.4 kg', ink, 15) +
              t(260, 143, done ? '5 m/s²，向下' : '向心加速度？', teal, 15)) +
          t(180, 213, i ? '实际所需合力小于重力' : '杆始终沿半径方向作用', ink, 14),
        228
      )
    }
    islandMissions['P06-2'] = {
      title: '潮洞试环',
      crew: 'belt',
      brief: '调释放高度和半径，让球安全过顶。',
      intro:
        '运输试环的上方只有一侧轨壁，下方还装着压力计。检修组要找到既不脱离轨道、又不让压力计超量程的方案。',
      observe: site(
        '从环顶同样高的地方出发',
        '一颗小球从静止沿光滑斜轨进入竖直圆环内侧。接头平滑，只有外侧轨壁能把球推向圆心。忽略空气阻力，球看作质点。',
        (_, done) => level(done),
        pick(
          '若释放点与环顶等高，能否保持接触沿圆弧通过最高点？',
          ['不能，在到顶前已失去接触', '能，到顶时速度为零就行', '能，轨壁能拉住小球'],
          [
            '要到达同样高度又保持圆弧运动，还得看顶点需要的合力。',
            '若瞬时速率为零，需要多大的向心力？此时重力会消失吗？',
            '看看球在哪一侧接触轨壁。轨壁只能推球。',
          ],
          [
            '忽略摩擦，到同一高度时速度大小相同。',
            '若真到顶，指向圆心的方向就是向下。重力和轨壁的力怎样合成？',
          ],
          String.raw`若能沿轨抵达等高点，速率应回到零。但顶点重力向下，轨壁只能再向下推，径向合力不可能为零。因此球在到顶前已经脱离圆弧。`
        )
      ),
      operate: lab(
        '查验环顶速率和底部压力',
        String.raw`质量 $1\,\mathrm{kg}$ 的小球从距环底 $h$ 处静止释放。轨道光滑，球沿环内侧运动，只有外侧轨壁。忽略阻力，取 $g=10\,\mathrm{m/s^2}$。每下降 $\Delta h$，速率的平方增加 $2g\Delta h$。`,
        {
          goal: '保持接触通过环顶，顶点速率恰为 6 m/s。同时要求球在环底对轨道的压力不超过 65 N。',
          controls: [
            { name: '圆环半径', labels: ['2 m', '3 m', '4 m'] },
            { name: '释放高度', labels: ['1.5 m', '4 m', '5.8 m', '6.8 m', '7.8 m', '9.8 m'], start: 1 },
          ],
          picture: lineTest,
          meters: (v) => {
            const { h, height } = data(v)
            return [
              ['环底速率', fmt(Math.sqrt(20 * h)) + ' m/s'],
              ['跟踪终点高度', fmt(height) + ' m'],
            ]
          },
          check: (v) => {
            const { speed, state, base } = data(v)
            if (state === '中途折返') return '沿圆弧上升到原高度时，速率已降为零。还得从更高处释放。'
            if (state === '提前脱轨')
              return '小球还没到顶，轨壁就已不再挤压它。即使按高度差算出顶点速度，也要检验能否保持接触。'
            if (Math.abs(speed - 6) > 1e-6)
              return speed < 6
                ? '能到顶，但速率偏低。固定半径，提高释放点。'
                : '通过最高点时太快了。固定半径时，释放点与顶点的高差决定速率。'
            return base > 65
              ? '能按目标速度过顶，但底部压力过大。试用较大半径，再调释放高度以保持顶点速率。'
              : true
          },
          hints: [
            '先看从释放点到环顶的高度差。高度都从环底算起，环顶高为两倍半径。',
            String.raw`按 $v_{\text{顶}}^2=2g(h-2R)$ 找预选值，还要检验 $v_{\text{顶}}^2\ge gR$。`,
            String.raw`环底圆心在上方。由 $N-mg=mv_{\text{底}}^2/R$，代入 $v_{\text{底}}^2=2gh$ 检查压力上限。`,
          ],
          submit: '检验试环',
          pass: '半径 3 m，高度 7.8 m。顶点速度 6 m/s，轨道仍向下推球 2 N。底部支持力 62 N，压力与它等大，没有超量程。',
        }
      ),
      discover: site(
        '还有动能，为什么仍会掉下',
        String.raw`半径 $4\,\mathrm m$ 的环顶高 $8\,\mathrm m$。小球由 $9\,\mathrm m$ 高处静止释放。轨道内侧光滑，只有外侧壁。若能到顶，按高度差计算 $v_{\text{顶}}^2=20\,\mathrm{m^2/s^2}$，取 $g=10\,\mathrm{m/s^2}$。`,
        testTop,
        pick(
          '这个顶点速率能在保持接触时实现吗？',
          ['不能，单靠重力就超过所需向心力', '能，只要到顶时速率大于零', '能，轨壁向上推球减小合力'],
          [
            '所需向心加速度只有 5 m/s²，顶点的重力加速度向下就有 10 m/s²。',
            '能够升到该高度，只是能量条件。还有一个受力条件。',
            '在圆环内侧，顶点处的轨壁在球的上方。',
          ],
          ['求 $v^2/R$，比较重力加速度的大小。', '轨壁能向上拉球，抵消一部分重力吗？'],
          String.raw`顶点向下为正，$mg+N=mv^2/R$。代入会得到负的 $N$，与轨壁只能向下推矛盾，说明球早已脱离，不能继续沿这条圆弧计算。`
        ),
        pick(
          '若增大释放高度，恰好能不断开接触通过最高点，顶点哪一个量为零？',
          ['轨道对球的支持力', '球的速度', '球的合力'],
          [
            '重力已足够提供此刻的向心力。',
            '速度为零时，需要的向心力也为零，向下的重力怎么抵消？',
            '没有支持力时仍有重力。',
          ],
          ['临界时轨壁刚好不再需要挤压小球。', '把向心力方程中的支持力取最小允许值。'],
          String.raw`顶点支持力最小允许值为零，此时 $mg=mv_{\text{顶}}^2/R$，仍有切向速度 $\sqrt{gR}$。沿环上升时速率减小，重力指向圆心的分量逐渐增大，所需支持力在环顶最小。临界情况仍能通过。`
        )
      ),
      derive: site(
        '同一条轨道，正方向跟着圆心换',
        String.raw`另一颗质量 $0.5\,\mathrm{kg}$ 的球从高出环底 $6\,\mathrm m$ 处静止释放，沿光滑轨道进入半径 $2\,\mathrm m$ 的圆环内侧。取 $g=10\,\mathrm{m/s^2}$，忽略空气阻力。`,
        load,
        ask(
          '先假设它能保持接触到达最高点。求此处速率的平方。',
          40,
          'm²/s²',
          '环顶在环底上方两倍半径处。重力只用实际下降的高度。',
          [
            '光滑轨道的支持力垂直速度，不改变动能。',
            String.raw`从静止下降到环顶，重力做功等于动能增量，$mg(h-2R)=\tfrac12mv^2$。`,
          ],
          String.raw`环顶比出发点低 $6-4=2\,\mathrm m$。重力做功 $10\,\mathrm J$，所以 $v_{\text{顶}}^2=2g(h-2R)=40\,\mathrm{m^2/s^2}$。这大于 $gR$，接触条件满足。`
        ),
        ask(
          '环底速率平方为 120 m²/s²。环底支持力多大？',
          35,
          'N',
          '最低点沿半径指向圆心为向上。支持力既要抵消重力，还要提供向心合力。',
          ['先求径向合力大小。', String.raw`$N_{\text{底}}-mg=mv_{\text{底}}^2/R$。`],
          String.raw`环底需要向上的合力 $0.5\times120/2=30\,\mathrm N$。因此支持力为 $30+5=35\,\mathrm N$。球对轨道的压力也为 $35\,\mathrm N$。`
        ),
        ask(
          '到最高点时，轨道对球的支持力又有多大？',
          5,
          'N',
          '最高点重力与支持力同向。两个力一起提供向心力。',
          ['把正方向改成向下。', String.raw`$mg+N_{\text{顶}}=mv_{\text{顶}}^2/R$。`],
          String.raw`所需向下合力为 $0.5\times40/2=10\,\mathrm N$。扣除重力，支持力为 $10-5=5\,\mathrm N$。沿径向列式时，两处指向圆心的方向正好相反。`
        )
      ),
      guide: site(
        '把圆环换成刚性轻杆',
        String.raw`轻杆长 $1.25\,\mathrm m$，一端绕固定水平轴转动，另一端连 $0.4\,\mathrm{kg}$ 小球。在竖直面内，球经过最高点的速率为 $2.5\,\mathrm{m/s}$。忽略阻力和轴摩擦，$g=10\,\mathrm{m/s^2}$。`,
        rod,
        ask(
          '最高点需要的向心加速度大小是多少？',
          5,
          'm/s²',
          '速度沿切线，圆心在下方。加速度大小由瞬时速率和半径决定。',
          ['把轻杆长度作为圆周半径。', String.raw`$a_{\text{向}}=v^2/R$。`],
          String.raw`$2.5^2/1.25=5\,\mathrm{m/s^2}$，方向向下。此时所需合力只有 $0.4\times5=2\,\mathrm N$，小于重力。`
        ),
        pick(
          '此刻轻杆对小球的作用力如何？',
          ['向上推 2 N', '向下拉 2 N', '向上推 6 N'],
          [
            '向上推力抵消部分重力，合力仍向下。',
            '若杆也向下拉，合力会比重力更小吗？',
            '向上推 6 N 会使合力指向上方，圆心到底在哪里？',
          ],
          ['所需合力是 2 N，重力为 4 N。', '刚性杆既能受拉，也能受压。'],
          String.raw`向下为正，杆的作用力为 $2-4=-2\,\mathrm N$，即杆向上推球。轻杆允许这种状态，不能套用轻绳的临界速率。`
        ),
        ask(
          '从顶点继续运动，经过最低点时的速率是多少？',
          7.5,
          'm/s',
          '轻杆的力始终垂直速度，重力做功由下降的高度决定。',
          ['从顶到底下降了两倍杆长。', String.raw`列 $v_{\text{底}}^2-v_{\text{顶}}^2=2g\cdot2R$。`],
          String.raw`$v_{\text{底}}=\sqrt{2.5^2+4\times10\times1.25}=7.5\,\mathrm{m/s}$。此式来自重力做功与动能变化，不能把速率直接相加。`
        ),
        pick(
          '换成等长轻绳，球从最低点以相同的 7.5 m/s 出发。还能绷紧轻绳沿圆周通过最高点吗？',
          ['不能，未到顶轻绳就会松弛', '能，高度差不变', '能，轻绳此时向上推球'],
          [
            '相同底部速率意味着相同的能量条件，轻绳的约束条件却更苛刻。',
            '若能按圆周到顶，仍需要与轻杆一样的向上推力。这根绳能做到吗？',
            '柔软轻绳只能沿绳拉球。',
          ],
          ['先假设能到顶，算出假想顶点速率。', '不靠杆的推力时，重力会不会大于所需的向心力？'],
          String.raw`假设绳始终绷紧，顶点仍需向上 $2\,\mathrm N$ 的力。轻绳不能推球，故假设不成立。等价地检验 $v_{\text{顶}}^2=6.25<gR=12.5$。`
        )
      ),
    }
  }

  {
    function coastLab(done) {
      const a = done ? arrow(186, 98, 115, 109, sun, 2.9, 10) + star(146, 87, '引力', sun, 15) : ''
      return pane(
        done ? '引力指向星球中心，舱内小球与卫星一起加速。' : '舱内的小球没有挤压秤面，卫星沿圆轨道绕行。',
        sky(360, 222) +
          world(63, 117, 43) +
          arc(63, 117, 124, -58, 46, '#7bbccb', 1.7) +
          transit(185.5, 98, 0.9, 13) +
          a +
          arrow(181, 77, 173, 25, mint, 2.8) +
          star(147, 30, 'v', mint, 15) +
          panel(222, 29, 123, 142, 'slate') +
          r(230, 38, 107, 125, '#143a48') +
          star(284, 62, '观测舱', ice, 15) +
          ball(284, 99, 10, 'ochre') +
          panel(245, 127, 78, 11, 'azure') +
          t(283, 156, '0 N', mint, 15) +
          star(179, 205, done ? '卫星和球都在自由下落' : '忽略推力和空气阻力', ivory, 15),
        222
      )
    }
    // R is in thousands of kilometres and mu in 10^14 SI.
    const estimate = ([i, j]) => {
      const R = 3 + i,
        mu = [0.9, 1.4, 1.6, 1.8, 2.5][j],
        r = R + 4
      return { R, mu, r, surface: (100 * mu) / (R * R), speed2: (100 * mu) / r, orbit: (100 * mu) / (r * r) }
    }
    function cal(v, done) {
      const { R, r, mu, surface, speed2 } = estimate(v)
      const x = 113,
        y = 118,
        scale = 10.5,
        q = x + r * scale,
        b = x + R * scale
      return pane(
        `行星半径 ${1000 * R} 千米，卫星越过地表上方4000 千米。两段长度相接，圆轨道从星球中心量起。地表重力加速度为 ${fmt(surface)} 米每二次方秒。${done ? '模型吻合。' : ''}`,
        sky(360, 246) +
          o(x, y, r * scale, 'none', '#7fb7c5', 1.8) +
          world(x, y, R * scale) +
          transit(q, y, 0.68, -90) +
          arrow(q, y - 10, q, y - 10 - 9 * Math.sqrt(speed2), mint, 2.7, 9) +
          dot(b, y, 2.6, sun) +
          dot(x, y, 3, white) +
          dim(x, y + 13, b, y + 13, white) +
          dim(b, y + 13, q, y + 13, peach) +
          star((x + b) / 2, y + 34, 'R') +
          star((b + q) / 2, y + 34, 'h', peach) +
          star(285, 47, '半径 R', light) +
          star(285, 71, 1000 * R + ' km', ivory, 15) +
          star(285, 108, '高度 h', peach) +
          star(285, 132, '4000 km', peach, 15) +
          star(285, 166, '地表 g', sun, 14) +
          panel(230, 175, 110, 13, 'slate') +
          l(235, 181, 335, 181, ink, 6) +
          l(235, 181, 235 + 3.4 * surface, 181, sun, 6) +
          l(269, 171, 269, 191, ivory, 1.9) +
          star(285, 208, done ? '10 m/s²' : '白线 10 m/s²', sun, 14) +
          star(181, 235, done ? '中心距 8000 km，符合观测' : '绿箭头表示卫星速度', ice, 14),
        246
      )
    }
    function twins(done) {
      const radii = [35, 43.75],
        colors = [mint, peach]
      return pane(
        done
          ? '两颗卫星的轨道半径都为8000 千米，中心天体质量相等，卫星的加速度大小相等。'
          : '甲星半径4000 千米，轨道高度4000 千米。乙星半径5000 千米，轨道高度3000 千米。',
        sky(360, 236) +
          rep(2, (j) => {
            const x = 90 + 180 * j,
              R = radii[j],
              y = 111
            return (
              o(x, y, 70, 'none', '#679aa7', 1.6) +
              world(x, y, R, j ? 3 : 1) +
              transit(x + 70, y, 0.58, -90) +
              star(x, 24, j ? '乙星' : '甲星', colors[j], 15) +
              dot(x, y, 3, white) +
              dim(x, y, x + R, y, white) +
              dim(x + R, y, x + 70, y, peach) +
              star(x, 198, j ? '5000 + 3000' : '4000 + 4000', colors[j], 15) +
              (done
                ? arrow(x + 70, y, x + 51, y, sun, 2.6, 8) + star(x, 221, '8000 km', sun, 15)
                : star(x, 221, '半径 + 高度  /  km', light, 14))
            )
          }),
        236
      )
    }
    function measure(i, done) {
      const x = 111,
        y = 116,
        r = 78
      if (i === 2)
        return pane(
          done
            ? '同质量不同半径的两颗行星，可具有相同卫星轨道，却有不同密度。'
            : '圆轨道的半径和周期已确定，中心天体的地表位置仍未知。',
          sky(360, 227) +
            rep(2, (j) => {
              const u = 93 + 174 * j
              return (
                o(u, 110, 69, 'none', '#7eafbd', 1.6) +
                transit(u, 41, 0.68) +
                (done
                  ? world(u, 110, j ? 46 : 23, j ? 1 : 2)
                  : o(u, 110, 37, 'none', gray, 2) + star(u, 116, '?', ivory, 21)) +
                star(
                  u,
                  204,
                  done ? (j ? '同质量，体积大' : '同质量，体积小') : 'r、T 相同',
                  j ? peach : mint,
                  15
                )
              )
            }),
          227
        )
      return pane(
        i
          ? '卫星离行星中心八百万米，圆周速率四千米每秒。'
          : '一圈轨道量得半径8000 千米，周期四千倍圆周率秒。',
        sky(360, 230) +
          world(x, y, 35, 2) +
          o(x, y, r, 'none', '#80b6c2', 1.9) +
          transit(x + r, y, 0.8, -90) +
          l(x, y, x + r, y, ice, 1.7) +
          dot(x, y, 3, white) +
          star(151, 139, 'r', ice, 16) +
          (i
            ? arrow(x + r, y, x + r - 44, y, sun, 2.7, 9) + star(142, 93, '引力', sun, 14)
            : arcArrow(x, y, r, -36, -142, mint, 2.6)) +
          arrow(x + r, y - 17, x + r, y - 70, mint, 2.7) +
          star(280, 58, 'r = 8000 km', ivory, 15) +
          star(278, 96, 'T = 4000π s', peach, 15) +
          star(280, 134, i || done ? 'v = 4 km/s' : 'v ?', mint, 15) +
          (i ? star(281, 172, done ? '已求出 GM' : 'GM ?', sun, 15) : '') +
          star(180, 214, i ? '引力加速度等于向心加速度' : '一周期走过整个圆周', ice, 15),
        230
      )
    }
    function shadow(i, done) {
      const x = 110,
        y = 118,
        R = 58,
        k = Math.SQRT2,
        angle = i === 0 && !done ? 0 : 1
      const atm = i === 3 && done
      const points = (t) => [x + R * k * Math.cos(t), y + R * k * Math.sin(t)]
      const body =
        sky(360, 240) +
        r(x - R * k, y - R, R * k, 2 * R, '#234457') +
        o(x, y, R * k, 'none', '#6395a3', 1.8) +
        arc(x, y, R * k, 135, 225, peach, 3.6) +
        world(x, y, atm ? R / 1.1 : R, 1) +
        (atm ? o(x, y, R, 'none', sun, 1.9) + star(275, 88, '遮挡层', sun, 15) : '') +
        dot(x, y, 3.4, white) +
        rep(2, (j) => {
          const [u, v] = points(((j ? 1 : -1) * 3 * Math.PI) / 4)
          return (
            arrow(u, v, 336, v, ice, 1.9, 7) + dot(u, v, 3.5, sun) + (angle ? l(x, y, u, v, mint, 2.1) : '')
          )
        }) +
        dash(x - R * k, y, x, y, gray) +
        star(273, 45, '信号向右', ice, 15) +
        (i <= 1 ? star(274, 152, '左侧橙弧', peach, 14) + star(273, 202, '信号被遮挡', peach, 14) : '')
      if (i === 0)
        return pane(
          done
            ? '遮挡占周期四分之一，圆心角九十度，半角为四十五度。'
            : '接收器在右侧极远处。橙弧表示被遮挡的四分之一圆周。',
          body +
            (done
              ? arc(x, y, 33, 180, 225, sun, 1.9) +
                star(64, 111, '45°', sun, 15) +
                star(271, 104, '整段 90°', sun, 15)
              : transit(...points(Math.PI), 0.62, -90) + star(267, 105, '遮挡 T/4', ivory, 16)),
          240
        )
      if (i === 1)
        return pane(
          done
            ? '半径垂直切线。遮挡半角的正弦等于行星半径与轨道半径之比。'
            : '上侧光线与行星相切，找圆心、切点和卫星之间的直角三角形。',
          body +
            l(x, y, x, y - R, sun, 2.4) +
            p('M100 60v10h10', '#0a4b57', 2.5) +
            star(125, 90, 'R', sun, 16) +
            star(70, 98, 'r', mint, 15) +
            (done ? star(262, 102, 'R / r = sin 45°', ivory, 15) : star(253, 105, 'R / r ?', ivory, 16)),
          240
        )
      return pane(
        i === 2
          ? '正弦关系给出轨道半径是星球半径的根号二倍。'
          : done
            ? '遮挡层的半径大于实体半径，误认为实体会把体积估大。'
            : '若星球还有一层会遮住信号的大气，测得的是遮挡层的半径。',
        body +
          (i === 2
            ? star(272, 103, 'r = √2 R', mint, 16) +
              star(278, 147, done ? '体积比需立方' : '换成密度', ice, 15) +
              (done ? star(270, 204, '比例 2√2', sun, 16) : '')
            : star(269, 143, done ? '实体更小' : '有遮挡层', mint, 15) +
              star(268, 203, done ? '密度被低估' : '如何修正', ice, 15)),
        240
      )
    }
    islandMissions['P07-1'] = {
      title: '远星测量室',
      crew: 'flight',
      brief: '用轨道和地表读数反推出行星参数。',
      intro: '观测站保住了两组遥测数据，却丢失了行星半径和质量。重建一颗模型行星，让两组数据同时吻合。',
      observe: site(
        '舱内的秤显示零，引力去哪了',
        '卫星靠行星引力做匀速圆周运动，舱内小球随它一起绕行，压力秤显示零。忽略舱内不同位置的微小引力差。',
        (_, done) => coastLab(done),
        pick(
          '小球所受的合力如何？',
          ['由引力提供，指向行星中心', '秤显示零，所以合力为零', '沿速度方向向前'],
          [
            '没有秤的作用力，小球也能和卫星一起绕行。',
            '秤直接测量的是接触力。小球做圆周运动时速度方向在变。',
            '沿切线的合力会改变速率。题中卫星做匀速圆周运动。',
          ],
          ['比较自由下落的升降厢。', '小球和卫星都有指向中心的加速度。哪一个真实的力能提供它？'],
          '卫星和舱内小球都在引力作用下一起自由下落。横向速度使它们持续绕行。秤面不需要托住小球，秤无示数，引力依然存在。'
        )
      ),
      operate: lab(
        '复原球形行星',
        String.raw`忽略自转。观测器沿高度 $4000\,\mathrm{km}$ 的圆轨道飞行。改变行星半径 $R$ 与质量参数 $GM$，卫星保持相同的离地高度。引力加速度大小为 $GM/r^2$，其中 $r$ 是到行星中心的距离。`,
        {
          goal: '两条记录必须同时成立。地表重力加速度 10 m/s²，圆轨道速率的平方为 20 km²/s²。',
          controls: [
            { name: '行星半径 R', labels: ['3000 km', '4000 km', '5000 km'] },
            {
              name: String.raw`$GM$（单位 $10^{14}\,\mathrm{m^3/s^2}$）`,
              labels: ['0.9', '1.4', '1.6', '1.8', '2.5'],
            },
          ],
          picture: cal,
          meters: (z) => {
            const { speed2, orbit } = estimate(z)
            return [
              ['轨道 v²', fmt(speed2) + ' km²/s²'],
              ['轨道引力加速度', fmt(orbit) + ' m/s²'],
            ]
          },
          check: (z) => {
            const { speed2, surface } = estimate(z)
            if (Math.abs(speed2 - 20) > 1e-6)
              return Math.abs(surface - 10) < 1e-6
                ? '地表读数对了。改变半径后，需要同步调整质量参数，才能继续维持地表读数。'
                : speed2 < 20
                  ? '轨道速率偏小。轨道半径不变时，试着增大中心天体质量。'
                  : '轨道速率偏大。固定质量参数，增大轨道半径会怎样？'
            if (Math.abs(surface - 10) > 1e-6)
              return surface > 10
                ? '卫星吻合，地表重力加速度太强。试着增大半径，再配合调整质量参数。'
                : '卫星吻合，地表重力加速度太弱。试着减小半径，再配合调整质量参数。'
            return true
          },
          hints: [
            '卫星距离中心不是 4000 km。轨道半径要把行星半径和轨道高度相加。',
            String.raw`$GM/r^2=v^2/r$，即 $GM=v^2r$。若用国际单位，$20\,\mathrm{km^2/s^2}=2\times10^7\,\mathrm{m^2/s^2}$。`,
            String.raw`先用 $GM=10R^2$ 保住地表数据，再检查 $GM/(R+h)$ 是否等于轨道速率的平方。`,
          ],
          submit: '核对模型',
          pass: '行星半径 4000 km，轨道半径 8000 km。卫星处引力加速度只有地表的四分之一。轨道半径乘当地引力加速度就得到 v²。',
        }
      ),
      discover: site(
        '两次高度不同，轨道加速度相同吗',
        '两颗球形行星质量相同。甲星半径 4000 km，卫星离地 4000 km。乙星半径 5000 km，卫星离地 3000 km。两颗卫星都做圆周运动。',
        (_, done) => twins(done),
        pick(
          '比较两颗卫星所受的引力加速度大小。',
          ['相等', '甲星卫星更小，因为离地更高', '乙星卫星更大，因为行星更大'],
          [
            '两次中心距相同，中心天体质量也相同。',
            '引力公式里是到星球中心的距离，高度只是其中一段。',
            '行星半径更大，不代表质量更大。题中两个质量相等。',
          ],
          ['把各自的高度接在半径的末端。', String.raw`用 $a=GM/r^2$ 比较，星球半径并不单独出现在分子里。`],
          String.raw`两次轨道半径都是 $8000\,\mathrm{km}$。同样的 $M$ 和 $r$ 决定了同样的引力加速度。只要卫星的引力不显著影响行星运动，这个加速度也与卫星质量无关。`
        )
      ),
      derive: site(
        '量一圈需要多久，就能称出行星吗',
        String.raw`卫星绕球形行星做圆周运动，轨道半径 $r=8000\,\mathrm{km}$，周期 $T=4000\pi\,\mathrm s$。只考虑中心天体提供的万有引力。`,
        measure,
        ask(
          '先求卫星的轨道速率。',
          4,
          'km/s',
          '一周期走过的是整个圆周长。按题目单位，半径可直接用千米代入。',
          ['一圈的长度为 $2\\pi r$。', '路程除以一圈所用时间，两个圆周率可以约去。'],
          String.raw`$v=2\pi r/T=4\,\mathrm{km/s}$。周期与半径共同决定圆周速率，接着就能算出向心加速度。`
        ),
        ask(
          String.raw`把 $GM$ 写成 $k\times10^{14}\,\mathrm{m^3/s^2}$，求 $k$。`,
          1.28,
          '',
          '先将半径和速率换成米、米每秒。用引力等于向心力消去卫星质量。',
          [
            String.raw`卫星质量记为 $m$。列出 $\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}$。`,
            String.raw`$GM=rv^2$，其中 $v=4000\,\mathrm{m/s}$。`,
          ],
          String.raw`代入 $GM=rv^2$，得 $8\times10^6\times4000^2=1.28\times10^{14}\,\mathrm{m^3/s^2}$。若知道引力常量 $G$，再除以它就得到中心天体质量。`
        ),
        pick(
          '若只知道轨道半径、周期和引力常量，还缺什么才能计算这颗行星的平均密度？',
          ['行星自身半径', '卫星自身质量', '行星自转周期'],
          [
            '还需用半径算出行星体积。',
            '在引力提供向心力的方程里，卫星质量已经约去。',
            '自转周期不直接给出行星体积。',
          ],
          ['密度等于质量除以体积。', '轨道包围的球体和行星本身一样大吗？'],
          String.raw`由 $GM=4\pi^2r^3/T^2$ 得中心天体质量。再除以行星体积 $4\pi R^3/3$，得 $\rho=\dfrac{3\pi}{GT^2}\left(\dfrac rR\right)^3$。只有近地轨道才可令 $r\approx R$。`
        )
      ),
      guide: site(
        '从信号中断时间反推密度',
        String.raw`信标绕不透明球形行星做周期为 $T$ 的圆周运动。接收器在轨道平面内极远处，信号向右平行直线传播。每圈被行星挡住 $T/4$，忽略大气和信号传播时差。`,
        shadow,
        ask(
          '遮挡区间以朝左的半径为对称轴。从这条轴转到遮挡边界要转多少度？',
          45,
          '°',
          '全部遮挡弧对应四分之一圈。题目只取关于对称轴的一半。',
          ['匀速圆周运动中，转过的角度与时间成正比。', '完整遮挡弧对应 360° 的四分之一，再平分。'],
          '整段遮挡弧对应 90°。从朝左的半径向上或向下各转 45°，信标发出的射线刚好擦过行星表面。'
        ),
        pick(
          String.raw`设行星半径为 $R$，轨道半径为 $r$。用刚才求出的半角，怎样表示两者关系？`,
          [String.raw`$R=r\sin45^\circ$`, String.raw`$R=r\tan45^\circ$`, String.raw`$r=R\sin45^\circ$`],
          [
            '轨道半径是斜边，行星半径是半角所对直角边。',
            '正切对应两条直角边。轨道半径处在直角三角形的哪条边上？',
            '若乘正弦后变小，轨道半径就会小于行星半径。',
          ],
          ['连接行星中心和信号线的切点。', '切点处的行星半径垂直于信号线。'],
          String.raw`边界位置上，$R$ 是轨道半径在竖直方向的投影，所以 $R/r=\sin45^\circ$，即 $r/R=\sqrt2$。`
        ),
        pick(
          String.raw`行星平均密度是 $\dfrac{3\pi}{GT^2}$ 的多少倍？`,
          [String.raw`$2\sqrt2$`, String.raw`$\sqrt2$`, String.raw`$1/(2\sqrt2)$`],
          [
            '半径之比要取三次方。',
            '星球体积和轨道公式分别含半径的几次方？',
            '用轨道包围的球体体积去除质量，所得密度会偏大还是偏小？',
          ],
          [String.raw`先由 $M=4\pi^2r^3/(GT^2)$ 求质量。`, String.raw`再除以 $4\pi R^3/3$，留下 $(r/R)^3$。`],
          String.raw`比较可得倍数为 $(r/R)^3=(\sqrt2)^3=2\sqrt2$。这里恰好能从时间比例求半径之比，无需知道半径各自多大。`
        ),
        pick(
          '若信号其实在大气层外缘就被完全阻断，大气质量可忽略，却仍把遮挡半径当实体半径，算出的实体平均密度怎样？',
          ['偏小', '偏大', '不变'],
          [
            '质量估计不变，用来计算体积的半径偏大。',
            '若把半径估大，同样的质量除以更大的体积，结果怎样？',
            '遮挡半径已经包含了一层质量可忽略的大气。',
          ],
          ['信号判断的是遮挡边界。这个边界在实体表面之外。', '同一条轨道测出的质量不变，分母会怎样变化？'],
          '误把遮挡半径当实体半径，所用半径偏大，体积也偏大，所得密度偏小。这个问题要检验的是遮挡边界能否代表真实表面。'
        )
      ),
    }
  }

  {
    // A on the right, B on the left. The primary sits at a focus.
    // a=(rA+rB)/2, c=(rB-rA)/2, b²=a²−c²=rA*rB.
    function leg(x, y, A, B, from, to, color, w = 2.5, d = 'none') {
      const center = x + (A - B) / 2
      return curve(
        (t) => [center + ((A + B) / 2) * Math.cos(t), y - Math.sqrt(A * B) * Math.sin(t)],
        from * Math.PI,
        to * Math.PI,
        color,
        w,
        100,
        d
      )
    }
    function boost(done) {
      const x = 143,
        y = 110,
        R = 67
      return pane(
        done ? '切向加速，实际轨道从右端向外偏出原圆。' : '卫星在圆轨道右端沿切线向上运动，点火后同向增速。',
        sky(360, 243) +
          o(x, y, R, 'none', '#79afbe', 1.9) +
          world(x, y, 33, 3) +
          (done ? leg(x, y, R, 1.9 * R, 0, 0.97, peach, 2.8) : '') +
          transit(x + R, y, 0.78, -90) +
          arrow(x + R + 7, y - 19, x + R + 7, y - 78, mint, 2.8) +
          star(255, 40, '加速后', mint, 15) +
          arrow(x + R - 8, y - 19, x + R - 8, y - 19 - 59 / Math.sqrt(3.8 / 2.9), ice, 2.8) +
          star(173, 78, '原速', ice, 15) +
          arrow(x + R, y, x + R - 39, y, sun, 2.5) +
          star(190, 140, '引力', sun) +
          star(279, 99, '点火位置', ice, 14) +
          star(279, 124, '暂不变', ice, 14) +
          star(181, 225, done ? '先偏出原圆，仍会绕回' : '速度低于当地逃逸速度', done ? peach : ice, 15),
        243
      )
    }
    // First kick: s is v² in units of the original local circular v².
    // For tangential motion v²/vc²=2−r/a. A preset does not assume
    // students can derive this formula. They read the orbit it produces.
    const flight = ([i, j]) => {
      const s = [1, 1.2, 4 / 3, 1.5][i],
        B = s / (2 - s)
      const arrival = (24 * s) / B ** 2,
        circular = 24 / B
      const after = j === 2 ? circular : j === 1 ? arrival : arrival * 0.9 ** 2
      const u = after / circular
      return { s, B, arrival, circular, after, C: (B * u) / (2 - u) }
    }
    function transfer(v, done) {
      const { s, B, after, C } = flight(v)
      const x = 129,
        y = 129,
        k = 36.5,
        A = x + k,
        b = x - k * B
      const arc1 = leg(x, y, k, k * B, 0, 1, peach, 2.9)
      const arc2 = leg(x, y, k * C, k * B, 1, 2, mint, 2.9)
      const rest = leg(x, y, k * C, k * B, 2, 3, mint, 1.6, '4 4')
      return pane(
        `A 在右，B 在左。橙色表示第一段，绿色表示第二次操作后轨道。B 距中心 ${fmt(B * 5000)} 千米，后续轨道最近距 ${fmt(C * 5000)} 千米。`,
        sky(360, 261) +
          o(x, y, k, 'none', '#527c8a', 1.8) +
          o(x, y, k * 2, 'none', ivory, 1.8) +
          rest +
          arc1 +
          arc2 +
          world(x, y, k * 0.44, 2) +
          dot(x, y, 2.5, white) +
          arrow(A, y - 16, A, y - 16 - 8 * Math.sqrt(24 * s), peach, 2.9) +
          arrow(b, y + 5, b, y + 5 + 8 * Math.sqrt(after), mint, 2.9) +
          transit(A, y, 0.59, -90) +
          dot(b, y, 4.1, sun) +
          star(A + 18, y + 5, 'A', peach, 16) +
          star(b - 2, y - 14, 'B', sun, 16) +
          star(292, 45, '白圈为目标', ivory, 14) +
          star(292, 85, '先走橙弧', peach, 14) +
          star(292, 110, 'A  →  B', peach, 15) +
          star(292, 151, '再走绿弧', mint, 14) +
          star(292, 176, '从 B 出发', mint, 14) +
          star(292, 202, ['减速 10%', '保持原速', '取圆周速率'][v[1]], mint, 14) +
          star(
            180,
            251,
            done ? '两次增速，留在目标圆轨道' : '箭头表示各点操作后的速度',
            done ? mint : ice,
            14
          ),
        261
      )
    }
    function apogee(_, done) {
      const x = 134,
        y = 112,
        A = 48,
        B = 96
      return pane(
        done
          ? '到达远心点的速率低于当地圆轨道速率，需同向加速。'
          : 'B 是转移轨道的远心点。绿色速率表对应当地圆轨道，橙色是卫星到达时的速率。',
        sky(360, 242) +
          o(x, y, A, 'none', '#5a8a98', 1.5) +
          o(x, y, B, 'none', '#92bbc7', 1.8) +
          leg(x, y, A, B, 0, 1, peach) +
          (done ? leg(x, y, B, B, 1, 1.75, mint, 2.6) : leg(x, y, A, B, 1, 2, peach, 1.5, '4 4')) +
          world(x, y, 23, 2) +
          dot(x + A, y, 3.5, peach) +
          star(x + A + 7, y + 23, 'A', peach, 14) +
          transit(x - B, y, 0.73, 90) +
          star(x - B + 20, y + 4, 'B', sun, 15) +
          arrow(x - B, y + 18, x - B, y + 56, peach, 2.8) +
          star(291, 48, 'B 点速率', ivory, 15) +
          star(291, 79, '到达时', peach) +
          l(246, 93, 246 + 90 * Math.sqrt(2 / 3), 93, peach, 6) +
          star(291, 122, '圆周运动', mint) +
          l(246, 136, 336, 136, mint, 6) +
          (done
            ? arrow(246 + 90 * Math.sqrt(2 / 3), 93, 336, 93, mint, 2.7, 7) + star(291, 173, '补足差额', mint)
            : '') +
          star(181, 230, done ? '若不点火，会沿椭圆返回' : '虚线表示不点火的后续轨道', ice, 14),
        242
      )
    }
    function compare(i, done) {
      const x = 114,
        y = 114,
        R = 47,
        B = 2 * R
      const rows = (u, v, color = ivory) => star(289, u, v, color, 15)
      const circle =
        sky(360, 243) +
        o(x, y, R, 'none', mint, 1.8) +
        o(x, y, B, 'none', peach, 1.8) +
        world(x, y, 21) +
        dot(x, y, 3, white)
      if (i === 2)
        return pane(
          done
            ? '转移椭圆的长轴是两端到焦点的距离之和，半长轴为一个半内圆半径。'
            : '焦点把转移椭圆的长轴分成内、外半径两段。',
          circle +
            leg(x, y, R, B, 0, 2, sun, 2.3) +
            dim(x - B, y, x, y, peach) +
            dim(x, y, x + R, y, mint) +
            star(x - B / 2, y - 12, '2r', peach, 15) +
            star(x + R / 2 + 7, y - 12, 'r', mint, 15) +
            (done
              ? dim(x - B, y + 24, x + R, y + 24, white) + star(x + (R - B) / 2, y + 44, '2a = 3r', ivory, 15)
              : '') +
            rows(64, '椭圆近心距', mint) +
            rows(86, 'r', mint) +
            rows(125, '椭圆远心距', peach) +
            rows(148, '2r', peach) +
            rows(185, done ? 'a = 1.5r' : 'a ?', sun) +
            star(180, 230, '焦点在星球中心', ivory, 14),
          243
        )
      return pane(
        i
          ? done
            ? '内圈走完一周时，外圈只转过约 127 度。'
            : '内外两圆轨道的半径比为一比二，比较绕行时间。'
          : '同一中心天体，内外两圆轨道半径之比为一比二，比较圆周速率。',
        circle +
          transit(x + R, y, 0.65, -90) +
          transit(x + B, y, 0.65, -90) +
          (i === 0
            ? rep(2, (j) => {
                const u = x + (j ? B : R)
                return done
                  ? arrow(u, y - 17, u, y - 17 - 46 / (j ? Math.SQRT2 : 1), j ? peach : mint, 2.6)
                  : star(u, y - 27, '?', j ? peach : mint, 16)
              })
            : arcArrow(x, y, R, -24, -333, mint, 2.9) +
              (done
                ? arcArrow(x, y, B, -12, -360 / (2 * Math.SQRT2), peach, 3.2)
                : arcArrow(x, y, B, -12, -347, peach, 2.9))) +
          rows(60, '内轨半径 r', mint) +
          rows(93, '外轨半径 2r', peach) +
          rows(139, i ? '周期之比' : '速率之比') +
          rows(166, done ? (i ? '2√2' : '1 / √2') : '外轨 ÷ 内轨', sun) +
          star(
            181,
            229,
            i ? (done ? '内圈走完一圈时，外圈只走了部分弧' : '多走了多远，速度又变了多少') : '引力提供向心力',
            ice,
            15
          ),
        243
      )
    }
    function meeting(i, done) {
      const x = 122,
        y = 122,
        R = 98,
        A = (R * 7) / 25,
        B = x - R,
        P = x + A
      const beta = (360 * 3.2) / 12.5,
        alpha = 180 - beta
      const launch = i >= 3 || (i === 2 && done),
        estimate = (i === 1 && done) || i === 2
      const theta = i === 3 && !done ? alpha + 10 : alpha
      const [u, v] = xy(x, y, R, -theta)
      const lengths =
        dim(B, y + 24, x, y + 24, ice) +
        dim(x, y + 24, P, y + 24, ice) +
        star((B + x) / 2, y + 44, '25', ice, 15) +
        star((P + x) / 2, y + 44, '7', ice, 15)
      const focus = x + (A - R) / 2
      const halfLength = (A + R) / 2
      const swept = (a, c) => f(`M${B} ${y}a${halfLength} ${Math.sqrt(R * A)} 0 0 ${a} ${A + R} 0Z`, c)
      return pane(
        [
          '右端 A 位于内圆，左端 B 位于外圆，两点也是转移椭圆的顶点。',
          '飞船从右端 A 沿上方椭圆弧飞到左端 B。',
          '与飞船同向绕行的信标也要在相同时刻抵达 B。',
          '若信标领先角偏大，需选择合适的点火时刻。',
        ][i],
        sky(360, 253) +
          o(x, y, R, 'none', '#85b2c6', 1.6) +
          (i === 1 && done ? swept(0, '#13545a') + swept(1, '#784431') : '') +
          o(x, y, A, 'none', '#85b2c6', 1.6) +
          world(x, y, 14, 1) +
          leg(x, y, A, R, 0, 1, peach, 2.7) +
          leg(x, y, A, R, 1, 2, peach, 1.2, '5 4') +
          l(B, y, P, y, white, 1.25) +
          dot(B, y, 3.6, sun) +
          transit(P, y, 0.56, -90) +
          star(P + 20, y + 5, 'A', peach, 15) +
          star(B + 1, y - 12, 'B', sun, 15) +
          (i === 0 ? lengths : '') +
          (i === 0 && done
            ? dot(focus, y, 3.5, mint) +
              dim(focus, y - 10, P, y - 10, sun) +
              star((focus + P) / 2, y - 16, 'a', sun, 16)
            : '') +
          (i === 1
            ? done
              ? star(focus, y - 23, '3.2 h', peach) + star(focus, y + 32, '3.2 h', mint)
              : arrow(focus + 8, y - Math.sqrt(R * A), focus - 8, y - Math.sqrt(R * A), peach, 2.5) +
                star(focus, y + 33, 'a = 16', ivory, 15)
            : '') +
          (i < 2 ? star(288, 53, '距离单位', light) + star(288, 77, '1000 km', ivory, 15) : '') +
          (launch
            ? arc(x, y, 51, 0, -theta, sun, 2) +
              l(x, y, u, v, mint, 1.7) +
              transit(u, v, 0.6, 90 - theta) +
              star(282, 53, '信标领先角', ivory) +
              star(282, 80, fmt(theta) + '°', sun, 16) +
              (i === 3 && !done ? '' : arcArrow(x, y, R, -theta - 10, -166, mint, 2.7))
            : '') +
          (i === 2 && !done
            ? star(291, 55, '信标飞行', mint) +
              star(291, 79, '3.2 h', mint, 16) +
              arcArrow(x, y, R, -5, -40, mint, 2.6)
            : '') +
          star(
            288,
            117,
            i === 0 ? '半长轴' : i === 1 ? '飞行时间' : i === 2 ? '相遇在 B' : '点火窗口',
            ivory,
            15
          ) +
          star(
            288,
            143,
            i === 0
              ? done
                ? '16000 km'
                : 'a ?'
              : i === 1
                ? done
                  ? '3.2 h'
                  : 'Δt ?'
                : i === 2
                  ? done
                    ? '同步到达'
                    : '何时出发'
                  : done
                    ? '等内圈追近'
                    : '调整时刻',
            peach,
            15
          ) +
          (estimate ? star(288, 189, '外圈 12.5 h', ice, 14) : '') +
          star(
            180,
            242,
            i < 2 ? '橙色实线是转移弧' : i === 3 ? '以飞船当前半径向右作图' : '二者同向，逆时针绕行',
            ice,
            14
          ),
        253
      )
    }

    islandMissions['P07-2'] = {
      title: '天穹中继站',
      crew: 'pilot',
      brief: '规划两次点火，让中继星稳定在目标轨道。',
      intro:
        '中继星仍能接收指令。新轨道更高，通信覆盖更远。选择两次短暂的点火方案，让它到站后一直留在新轨道。',
      observe: site(
        '顺着切线加速，卫星怎样走',
        '卫星原来做匀速圆周运动。推进器沿运动方向短暂加速，关机时速率仍低于当地逃逸速度。忽略点火期间的位置变化。',
        (_, done) => boost(done),
        pick(
          '关机后，卫星将怎样运动？',
          ['逐渐远离星球，进入椭圆轨道', '立刻切换到更高的圆轨道', '速率变大，会一直沿直线飞走'],
          [
            '起初速率比当地圆周速率大，轨道会偏向原圆外部。',
            '点火时位置几乎没有变。更高的圆轨道能经过这个点吗？',
            '关机只撤去推力，万有引力持续改变速度。',
          ],
          [
            '先描出加速后的一小段，看它还会不会弯曲。',
            String.raw`同一位置的引力不变，而沿原圆所需的 $mv^2/r$ 增大。`,
          ],
          '点火后，若还要沿原圆走，需要更大的向心力。当地引力不足以让它这样拐弯，轨迹偏到原圆外侧。速率仍低于逃逸速度，卫星会沿椭圆绕回。'
        )
      ),
      operate: lab(
        '给中继星安排两次点火',
        String.raw`初始圆轨道半径为 $5000\,\mathrm{km}$。A 点选切向速率的平方，模拟器绘出到对侧 B 点的轨迹。再选 B 点动作。所有点火时间都很短，关机后只受引力。`,
        {
          goal: '把卫星从内圈送到半径 10000 km 的白圈。到达 B 后，后续轨迹必须始终与白圈重合。',
          controls: [
            {
              name: String.raw`A 点 $v^2$（单位 $\mathrm{km^2/s^2}$）`,
              labels: ['24 原速', '28.8', '32', '36'],
            },
            { name: 'B 点动作', labels: ['减速 10%', '原速滑行', '调至当地圆周速率'], start: 1 },
          ],
          picture: transfer,
          meters: (v) => {
            const { B, arrival, circular } = flight(v)
            return [
              ['B 点中心距', fmt(5000 * B) + ' km'],
              ['到达 B 时 v²', fmt(arrival) + ' km²/s²'],
              ['当地圆轨道 v²', fmt(circular) + ' km²/s²'],
            ]
          },
          check: (v) => {
            const { B, C } = flight(v)
            if (B < 2 - 1e-6)
              return B === 1
                ? 'A 点保持原速，轨道没有升高。先尝试向前加速。'
                : '橙弧离白圈还差一点。若想让 B 更远，第一段要给多少速度？'
            if (B > 2 + 1e-6) return '橙弧已穿过白圈，B 点落在白圈外。将第一段的增速收小一点。'
            if (C < B - 1e-6)
              return v[1] === 0
                ? 'B 点已到站。减速后，卫星回落到比内圈还低的位置。比较到达速率和当地圆周速率。'
                : '橙弧到达白圈，但绿色轨迹仍向内弯。看看 B 点还缺多少速度。'
            return true
          },
          hints: [
            '先固定 B 点动作，单独调 A，观察 B 点到中心的距离。',
            '橙弧要与白圈相切。若穿过白圈才到达 B，第一次加速就太多了。',
            String.raw`在 B 点比较 $v_{\text{到达}}^2$ 和 $v_{\text{圆}}^2$。要沿圆稳定飞行，两者之间的差额怎么处理？`,
          ],
          submit: '核验航线',
          pass: 'A 点加速进入椭圆。到达 B 时速率仍小于当地圆周速率，需再沿切线加速，卫星才能留在外圆。',
        }
      ),
      discover: site(
        '到了远心点，还要再加速吗',
        String.raw`转移轨道在 B 点与外圆相切。卫星刚到 B 时 $v^2=8\,\mathrm{km^2/s^2}$，当地圆轨道需要 $v^2=12\,\mathrm{km^2/s^2}$。`,
        apogee,
        pick(
          '若关闭发动机滑行，为什么会再次靠近星球？',
          [
            '当地引力大于以此速率沿外圆运动所需的向心力',
            '远心点的引力突然增大',
            '卫星会停在远心点，再从静止落下',
          ],
          [
            '同一半径比较速率平方，就能比较所需向心力。',
            '引力取决于距离。接近远心点时，距离逐渐增大。',
            '速度还有沿切线的分量。远心点只是径向速率减到零。',
          ],
          [
            '先检查到达时是否仍有切向速度。',
            String.raw`当地引力等于 $mv_{\text{圆}}^2/r$，代入大小关系与 $mv^2/r$ 比较。`,
          ],
          String.raw`B 点处引力是按到达速率留在外圆所需向心力的 $12/8=1.5$ 倍。若不点火，轨道向内弯回。沿切线补速才能转入外圆。`
        )
      ),
      derive: site(
        '圆轨道更高，速率和周期怎样变',
        String.raw`同一行星外有两个圆轨道，半径分别为 $r$ 和 $2r$。只研究关机后各自在圆轨道上的稳定运动。`,
        compare,
        pick(
          '外圆与内圆的速率之比是多少？',
          [String.raw`$1/\sqrt2$`, String.raw`$\sqrt2$`, String.raw`$1/2$`],
          [
            '外圆速率的平方减半。',
            '半径大了，引力按距离的平方减弱，速度还能更大吗？',
            '你比较的可能是速率平方。再开一次平方根。',
          ],
          [
            String.raw`列出 $GMm/r^2=mv^2/r$。考察 $v^2$ 如何随 $r$ 改变。`,
            String.raw`$v^2=GM/r$，把分母换成 $2r$。`,
          ],
          String.raw`$v=\sqrt{GM/r}$，外圆的稳定速率只有原来的 $1/\sqrt2$。两次点火都在加速，中间这段向高处飞行的过程却在减速。`
        ),
        pick(
          '外圆与内圆的周期之比是多少？',
          [String.raw`$2\sqrt2$`, String.raw`$\sqrt2$`, String.raw`$4$`],
          ['一圈更长，绕行速率更小。', '还需考虑外圆一圈有多长。', '若速率减半才会得到四倍。检查外圆速率。'],
          [
            String.raw`从 $T=2\pi r/v$ 开始，分别比较分子和分母。`,
            String.raw`外圆周长是内圆的两倍，速率为内圆的 $1/\sqrt2$。`,
          ],
          String.raw`$T=2\pi\sqrt{r^3/(GM)}$。半径变成两倍，周期变成 $\sqrt{2^3}=2\sqrt2$ 倍。对同一中心天体，圆轨道满足 $T^2/r^3$ 为常量。`
        ),
        ask(
          String.raw`开普勒第三定律把这条规律推广到椭圆，用半长轴 $a$ 代替 $r$。两圆间的相切转移椭圆，$a$ 是内圆半径的几倍？`,
          1.5,
          '倍',
          '星球中心是焦点。椭圆从近心点一直量到远心点，才是完整长轴。',
          ['两端分居星球两侧。把两段中心距接起来。', String.raw`$2a=r+2r$。`],
          String.raw`$a=(r+2r)/2=1.5r$。用 $T^2/a^3$ 算出的是完整椭圆周期，从近心点到远心点用时为它的一半。`
        )
      ),
      guide: site(
        '追上一直在移动的信标',
        String.raw`飞船与信标绕同一行星，在同一平面逆时针绕行。飞船在内圆，信标在外圆。内圆半径 $7000\,\mathrm{km}$，外圆半径 $25000\,\mathrm{km}$，外圆周期 $12.5\,\mathrm h$。飞船从内圆 A 点切向点火，沿转移椭圆到外圆 B 点，计划与信标相遇。`,
        meeting,
        ask(
          '求转移椭圆的半长轴。',
          16000,
          'km',
          '轨道数据已从星球中心量起。找出图中从 A 到 B 的完整长度。',
          ['A 和 B 是转移椭圆的近心点和远心点。', '半长轴为两段中心距之和的一半。'],
          'A 到 B 是长轴，长 32000 km。折半得到半长轴 16000 km。'
        ),
        ask(
          '忽略点火时间，从 A 首次飞到 B 用多少小时？',
          3.2,
          'h',
          '核对开普勒第三定律中的幂次，再检查飞船实际飞了几圈。',
          [
            String.raw`$\dfrac{T_{\text{椭}}}{T_{\text{外}}}=\sqrt{(16/25)^3}$。`,
            '先开方得到 4/5，再取三次方。求出的完整周期还需折半。',
          ],
          String.raw`$T_{\text{椭}}=12.5\times(4/5)^3=6.4\,\mathrm h$。长轴平分椭圆面积，按开普勒第二定律，两半所用时间相同。飞行时间为 $3.2\,\mathrm h$。`
        ),
        pick(
          '从星球中心看，第一次点火时信标应在飞船前方还是后方，角度约为多少？',
          ['前方约 88°', '前方约 92°', '后方约 88°'],
          [
            '信标还要继续向前走，两段角度之和是半圈。',
            '这个角度是飞行期间信标转过的角度。还需从相遇方向倒推。',
            '若信标落后，沿原方向到 B 至少需要半圈。',
          ],
          ['信标匀速转动，先算它在 3.2 h 内转过的角度。', 'B 在 A 的对侧。用半圈减去信标转过的角度。'],
          String.raw`信标转过 $360^\circ\times3.2/12.5=92.16^\circ$。从 B 沿反向倒推，出发时信标要领先 $180^\circ-92.16^\circ=87.84^\circ$。`
        ),
        pick(
          '若此刻信标比所需位置又向前多走了 10°，两星均仍在各自圆轨道。点火点可以随飞船移动，如何等到最近的合适时机？',
          ['等飞船相对信标多转 10°', '等信标自身转过 10°', '等待两者和星球中心连成同向的一条直线'],
          [
            '内圆转得快，会缩小信标的领先角。',
            '这段时间飞船也在公转。应跟踪两者角度之差。',
            '若同向对齐，信标就没有预留的领先角了。',
          ],
          [
            '谁的角速度更大？内圆飞船能否追近外圆信标？',
            String.raw`两者的相对角速度为 $\omega_{\text{内}}-\omega_{\text{外}}$。`,
          ],
          String.raw`内圈周期短，角速度更大。只要 $(\omega_{\text{内}}-\omega_{\text{外}})\Delta t=10^\circ$，领先角就恰好回到需要的数值。两角速度须使用同一种单位，例如度每小时。`
        )
      ),
    }
  }

  {
    function drawbridge(done) {
      const x = 44,
        y = 173,
        angle = -23,
        L = 162
      const [u, v] = xy(x, y, L, angle)
      return pane(
        done
          ? '桥面抬起时，箱子瞬时速度垂直桥面。支持力沿速度方向，静摩擦力与速度垂直。'
          : '桥左端铰接。放在桥上的箱子跟着桥面缓慢抬起，图中标出它沿圆弧上升的路线。',
        horizon(172) +
          water(172, 42) +
          pier(0, 169, 53, 45) +
          pier(303, 169, 57, 45) +
          lighthouse(325, 168, 0.66) +
          dash(x, y, 302, y, edge, 1.6) +
          tint(0.36, crate(x + L, y, 37, 30, 'sand')) +
          arcArrow(x, y, L, -1, -19, blue, 2.4) +
          g(
            x,
            y,
            rail(0, 0, 258, 14) +
              rep(10, (j) => r(7 + 25 * j, 7, 13, 4, honey)) +
              crate(L, 0, 37, 30, 'sand'),
            angle
          ) +
          wheel(x, y, 11, 'ochre') +
          dot(u, v, 4.1, ivory) +
          (done
            ? g(
                u,
                v,
                arrow(0, 0, 0, -69, brick, 2.8) +
                  arrow(0, 0, 29, 0, teal, 2.9) +
                  arrow(-28, 0, -28, -55, blue, 2.7) +
                  p('M0 -9h9v9', ink, 1.5),
                angle
              ) +
              label(188, 39, '支持力', brick, 15) +
              label(126, 77, 'v', blue, 16) +
              label(263, 90, '静摩擦力', teal, 14)
            : label(177, 48, '缓慢抬起，箱子不滑', ink, 15)) +
          label(48, 148, '铰链', edge, 14) +
          label(251, 152, '运动弧', blue, 14) +
          t(180, 236, done ? '功率看力在速度方向的分量' : '忽略箱子大小，观察底部的白点', ink, 14),
        250
      )
    }
    const train = ([i, j]) => {
      const F = [2, 2.5, 3, 4][i],
        P = [24, 30, 36, 48][j],
        a = (F - 1) / 2,
        v = P / F
      return { F, P, a, v, time: v / a, s: (v * v) / (2 * a), limit: P }
    }
    function railLab(z, done) {
      const { F, P, v, s } = train(z),
        X = (n) => 67 + 1.65 * n,
        x = X(Math.min(140, s)),
        over = s > 140
      const q = graph({
        x1: 24,
        y1: 48,
        xt: [0, 6, 12, 18, 24],
        yt: [24, 36, 48],
        left: 44,
        right: 266,
        top: 157,
        bottom: 245,
        header: 138,
        xname: 'v (m/s)',
        yname: 'P (kW)',
      })
      return pane(
        `机车在切换到恒功率时速率为 ${fmt(v)} 米每秒，距起点 ${fmt(s)} 米。橙线为前段，绿线为后段。${over ? '位置在画面外。' : ''}`,
        coast(76) +
          elevated(76) +
          engine(x, 76, 0.8, 'jade', z[1]) +
          (over ? arrow(x + 11, 91, x + 44, 91, sun, 2.7) : f(`M${x - 6} 90h12l-6 10Z`, sun)) +
          l(X(60), 103, X(90), 103, mint, 8) +
          rule(X, 103, 0, 140, 10, [0, 60, 90, 140], ink) +
          t(332, 125, 'm', ink, 14) +
          label(
            182,
            21,
            over ? '切换点在 140 m 以外' : done ? '切换点落在指定区间' : '黄尖指向切换位置',
            done ? teal : ink,
            15
          ) +
          q.axes +
          q.trace(
            [
              [0, 0],
              [v, P],
            ],
            brick
          ) +
          (v < 24
            ? q.trace(
                [
                  [v, P],
                  [24, P],
                ],
                teal
              )
            : '') +
          dash(q.X(v), q.Y(P), q.X(v), q.Y(0), brick) +
          q.point(v, P, brick) +
          t(309, 176, '恒牵引力', brick, 14) +
          t(309, 205, '恒功率', teal, 14) +
          t(179, 286, '下图横轴是车速，折点对应切换时刻', edge, 14),
        298
      )
    }
    function transition(i, done) {
      const v = [0, 10, 15],
        F = [3, 3, 2],
        color = [blue, teal, brick]
      if (i === 0)
        return pane(
          done
            ? '机车已经有牵引力，刚起步时速度为零，瞬时牵引功率仍为零。'
            : '水平轨道上机车刚要起步。牵引力 3000 牛，阻力 1000 牛，初速度为零。',
          coast(149) +
            fir(25, 149, 0.86) +
            fir(350, 149, 0.79) +
            fir(328, 149, 1.17) +
            elevated(149) +
            engine(160, 149, 1.26, 'azure') +
            arrow(154, 98, 227, 98, brick, 2.8) +
            arrow(154, 98, 154 - 73 / 3, 98, blue, 2.8) +
            label(221, 79, '3 kN', brick, 15) +
            label(112, 79, '1 kN', blue, 15) +
            t(177, 32, '刚要起步，v = 0', ink, 16) +
            t(180, 194, done ? 'P = 0，合力却不为零' : '此刻的牵引功率是多少', done ? teal : ink, 15),
          210
        )
      const q = graph({
        x1: 30,
        y1: 4,
        xt: [0, 10, 15, 30],
        yt: [1, 2, 3],
        xname: 'v (m/s)',
        yname: 'F (kN)',
        left: 42,
        right: 271,
        top: 49,
        bottom: 179,
      })
      return pane(
        done
          ? '在恒功率段，10 米每秒时牵引力 3000 牛，15 米每秒时为 2000 牛。牵引力仍大于恒定阻力。'
          : '横轴是车速。牵引力先恒定，到十米每秒时进入恒功率阶段。阻力始终为 1000 牛。',
        q.axes +
          q.trace(
            [
              [0, 3],
              [10, 3],
            ],
            brick
          ) +
          curve((n) => [q.X(n), q.Y(30 / n)], 10, 30, teal, 2.7) +
          l(q.X(0), q.Y(1), q.X(30), q.Y(1), blue, 2.1) +
          label(250, 137, '阻力', blue, 14) +
          label(150, 38, '恒功率 30 kW', teal, 15) +
          rep(2, (j) => q.point(v[j + 1], F[j + 1], color[j + 1])) +
          (done
            ? dash(q.X(15), q.Y(2), q.X(15), q.Y(0), brick) +
              arrow(q.X(15), q.Y(1), q.X(15), q.Y(2), brick, 2.4) +
              label(188, 113, '合力', brick, 14)
            : '') +
          t(179, 229, done ? '牵引力仍大于阻力，继续加速' : '比较两个标记处的牵引力', ink, 15),
        244
      )
    }
    function tug(i, done) {
      const x = 102,
        y = 113,
        dx = 108,
        dy = 81
      return pane(
        [
          '牵引力与水平前进方向成约三十七度，三角形边长比为三比四比五。',
          '平车向右走十八米，历时九秒。',
          '平车沿水平轨道运动，末速率为每秒三米。',
        ][i],
        coast(133) +
          rail(0, 133, 360, 12) +
          cart(x, 133, 'azure') +
          crate(x, 117, 36, 22, 'sand') +
          arrow(x, y, x + dx, y - dy, brick, 3.1, 9) +
          label(143, 54, '5 kN', brick, 15) +
          arrow(x, y, x + 172, y, ink, 1.8) +
          arc(x, y, 48, -36.87, 0, edge, 1.6) +
          label(181, 100, 'θ', ink, 16) +
          (i || done
            ? dash(x + dx, y - dy, x + dx, y, teal, 1.6) +
              arrow(x, y, x + dx, y, teal, 2.6) +
              label(158, 136, '4 kN', teal, 14)
            : '') +
          (i === 2 ? arrow(224, 89, 314, 89, blue, 2.7) + label(268, 76, '3 m/s', blue, 15) : '') +
          (i === 1
            ? dim(59, 165, 302, 165, teal) + t(181, 189, '18 m，历时 9 s', teal, 15)
            : t(179, 181, i === 2 ? '只看末时刻的速度' : 'cos θ = 0.8', ink, 15)) +
          t(
            181,
            218,
            [
              done ? '沿位移方向的分力 4 kN' : '哪一分力对平车做功',
              done ? '平均牵引功率 8 kW' : '计算这段时间的平均功率',
              done ? '瞬时牵引功率 12 kW' : '计算末时刻的瞬时功率',
            ][i],
            done ? teal : ink,
            15
          ),
        232
      )
    }
    function uphill(i, done) {
      if (i === 3) {
        const q = graph({
          x1: 12,
          y1: 48,
          xt: [0, 4, 8, 12],
          yt: [24, 48],
          top: 52,
          bottom: 173,
          yname: 'P (kW)',
        })
        return pane(
          done
            ? '前八秒三角形面积为一百九十二千焦，后四秒矩形面积也为一百九十二千焦。'
            : '牵引功率先从零均匀升高，八秒末达到四十八千瓦，此后保持不变。',
          (done
            ? q.fill(
                [
                  [0, 0],
                  [8, 48],
                  [8, 0],
                ],
                warm
              ) +
              q.fill(
                [
                  [8, 0],
                  [8, 48],
                  [12, 48],
                  [12, 0],
                ],
                fog
              )
            : '') +
            q.axes +
            q.trace(
              [
                [0, 0],
                [8, 48],
              ],
              brick
            ) +
            q.trace(
              [
                [8, 48],
                [12, 48],
              ],
              teal
            ) +
            q.point(8, 48) +
            dash(q.X(8), q.Y(48), q.X(8), q.Y(0), edge) +
            (done
              ? label(q.X(5.2), q.Y(12), '192 kJ', brick, 15) + label(q.X(10), q.Y(22), '192 kJ', teal, 15)
              : '') +
            t(179, 221, done ? '牵引功等于两块面积之和' : '车速未必均匀增大，先看功率', ink, 14),
          235
        )
      }
      const slope = (-Math.asin(0.15) * 180) / Math.PI
      const limit = i === 2,
        x = 151,
        y = 135,
        a = limit ? 4 : 6
      return pane(
        i === 0
          ? '机车沿斜轨上行。每走二十米升高三米。'
          : '机车沿斜轨上行，牵引力沿斜轨向上，重力分力与阻力沿斜轨向下。',
        coast(163) +
          g(
            x,
            y,
            rail(-140, 0, 204, 13) +
              engine(0, 0, 0.91, 'clay', 3) +
              (i || done ? arrow(0, -54, 13 * a, -54, teal, 2.7) + arrow(0, -54, -52, -54, brick, 2.7) : ''),
            slope
          ) +
          (i || done
            ? label(93, 67, '4 kN', brick, 15) +
              label(213, 49, limit ? (done ? '4 kN' : 'F ?') : '6 kN', teal, 15)
            : '') +
          (i
            ? label(182, 22, i === 1 ? '达到额定功率的瞬间' : '速度趋于稳定时', ink, 15)
            : label(182, 22, '沿坡走 20 m，上升 3 m', ink, 15)) +
          t(
            180,
            187,
            i === 0
              ? done
                ? '重力分力 3 kN，另有阻力 1 kN'
                : '先把重力投影到沿坡方向'
              : i === 1
                ? done
                  ? '切换时速度 8 m/s，历时 8 s'
                  : '启动牵引力保持 6 kN'
                : done
                  ? '牵引力平衡两项阻力'
                  : '仍保持牵引功率 48 kW',
            ink,
            15
          ) +
          t(180, 214, i === 2 && done ? '最终趋近 12 m/s' : '质量 2000 kg，沿直轨上行', edge, 14),
        229
      )
    }

    islandMissions['P08-1'] = {
      title: '栈桥机务段',
      crew: 'belt',
      brief: '校准货运机车切换到恒功率的地点和车速。',
      intro:
        '桥面刚抬起去接上层栈道，机务段要试送一车备件。让机车从静止出发，在绿色区段按目标车速转入恒功率运行。',
      observe: site(
        '随桥面抬升，哪个力在做功',
        '左端固定的活动桥缓慢向上转动。货箱随桥面一起抬高，没有相对滑动。视箱为质点，取地面为参考系。',
        (_, done) => drawbridge(done),
        pick(
          '抬升过程中，桥面对货箱的两个力分别怎样做功？',
          ['支持力做正功，静摩擦力不做功', '支持力不做功，静摩擦力做正功', '货箱对桥面不动，两个力都不做功'],
          [
            '速度沿圆弧的切线，支持力沿速度方向。',
            '支持力与桥面垂直。箱子的速度方向沿桥面还是垂直桥面？',
            '地面上的观察者看见货箱正在升高。要看它对地的位移。',
          ],
          [
            '连起铰链和箱底白点。白点绕铰链走一条圆弧。',
            '瞬时速度沿圆弧切线。找出哪个力与速度同向，哪个力与速度垂直。',
          ],
          '货箱对地速度垂直桥面，支持力沿这个方向做正功，静摩擦力沿桥面，始终不做功。遇到活动的接触面，要先画出受力点的实际速度。'
        )
      ),
      operate: lab(
        '设定起步牵引力与额定功率',
        String.raw`水平线上机车质量 $2\,\mathrm t$，总阻力恒为 $1\,\mathrm{kN}$。先以恒定牵引力 $F$ 起步，牵引功率 $P=Fv$ 达到额定值后转为恒功率。下图按车速画出实际功率。`,
        {
          goal: '切换时车速须为 12 m/s，且位置在距起点 60 至 90 m 的绿色区段内。',
          controls: [
            { name: '起步牵引力', labels: ['2 kN', '2.5 kN', '3 kN', '4 kN'], start: 2 },
            { name: '额定牵引功率', labels: ['24 kW', '30 kW', '36 kW', '48 kW'], start: 1 },
          ],
          picture: railLab,
          meters: (v) => {
            const { a, s, time } = train(v)
            return [
              ['起步加速度', fmt(a) + ' m/s²'],
              ['切换用时', fmt(time) + ' s'],
              ['切换位置', fmt(s) + ' m'],
            ]
          },
          check: (z) => {
            const { s, v } = train(z)
            if (v < 12) return '从折点向下读车速，切换太早。先保留牵引力，提高额定功率试一试。'
            if (v > 12) return '折点对应的车速太高。若保持起步牵引力，调低额定功率会怎样？'
            if (s < 60) return '车速合适，位置却还在绿段前。减小起步加速度，再配合调整额定功率。'
            if (s > 90) return '车速合适，但驶过绿段才切换。需要更快地到达这个速度，再配合调整额定功率。'
            return true
          },
          hints: [
            '功率图从零升到额定值。折点对应的车速要正好落在 12 m/s。',
            String.raw`由 $P=Fv$，用千牛乘米每秒恰好得到千瓦。先找到几组满足车速的设置。`,
            String.raw`起步加速度由合力决定，$a=(F-f)/m$。从静止到同一速度，位移 $x=v^2/(2a)$，用它检查绿色区段。`,
          ],
          submit: '核验切换',
          pass: '3 kN 的牵引力克服 1 kN 阻力，起步加速度为 1 m/s²。12 s 后达到 12 m/s，行驶了 72 m，牵引功率恰好为 36 kW。',
        }
      ),
      discover: site(
        '启动和加速时，功率怎样变化',
        '另一次平直轨道测试，机车先以 3 kN 的恒定牵引力从静止起步，达到 30 kW 后保持功率不变。阻力始终为 1 kN。',
        transition,
        pick(
          '刚起步、速度仍为零的瞬间，牵引功率和加速度怎样？',
          ['牵引功率为零，加速度向前', '牵引功率和加速度都为零', '牵引功率已达 30 kW，加速度向前'],
          [
            '功率取决于速度，加速度取决于合力。',
            '此刻前后两个力一样大吗？',
            '额定值是上限。要达到它，还要有一定车速。',
          ],
          [String.raw`对照两个式子 $P=Fv$ 与 $ma=F-f$。`, '分别把初速度零和两个力的数值代入。'],
          String.raw`初速为零，所以 $P=0$。此刻合力向前且大小为 $2\,\mathrm{kN}$，加速度已经向前。机车启动时不能从零速直接套用非零恒功率下的 $F=P/v$。`
        ),
        pick(
          '从 10 m/s 加速到 15 m/s 期间，哪种描述正确？',
          ['速度继续增大，加速度逐渐减小', '牵引力减小，所以速度也减小', '牵引功率不变，牵引力也保持不变'],
          [
            '牵引力虽在减小，仍大于阻力。',
            '先判断合力方向，再看速率变化。',
            '若车速升高而牵引力不变，二者的乘积能否不变？',
          ],
          [
            '横轴为车速。看牵引力曲线与蓝色阻力线的相对位置。',
            String.raw`恒功率段 $F=P/v$。比较 $v=15\,\mathrm{m/s}$ 时牵引力与阻力。`,
          ],
          '牵引力从 3 kN 降到 2 kN，仍大于 1 kN 的阻力。合力和加速度都向前，但大小在减小。只有当牵引力等于阻力时，速度才不再增大。'
        )
      ),
      derive: site(
        '从位移方向上的分力推出功率',
        String.raw`绳以恒力 $5\,\mathrm{kN}$ 牵引水平运动的平车，拉力与前进方向夹角为 $\theta$，$\cos\theta=0.8$。平车在 $9\,\mathrm s$ 内前进 $18\,\mathrm m$，末速率 $3\,\mathrm{m/s}$。`,
        tug,
        ask(
          '绳的拉力在平车运动方向上的分力有多大？',
          4,
          'kN',
          '绳力沿斜边。平车水平向右运动，取出沿运动方向的分量。',
          ['从力的箭头向水平线作垂线。', String.raw`水平投影是 $F\cos\theta$。`],
          String.raw`$F_x=5\times0.8=4\,\mathrm{kN}$。平车没有竖直位移，只有水平分力做功，所以恒力功为 $W=Fx\cos\theta$。`
        ),
        ask(
          '拉力在这一段的平均功率是多少？',
          8,
          'kW',
          '平均功率要用整段做的功除以全程所用时间。',
          [
            '先用水平分力乘位移，得到千焦为单位的功。',
            String.raw`$\overline P=W/\Delta t=F_x\,\Delta x/\Delta t$。`,
          ],
          String.raw`$W=4\times18=72\,\mathrm{kJ}$，平均功率 $\overline P=72/9=8\,\mathrm{kW}$。也可以用水平分力乘水平平均速度。`
        ),
        ask(
          '拉力在末时刻的瞬时功率是多少？',
          12,
          'kW',
          '现在只问一个时刻。换用此刻的速度，仍保留夹角的影响。',
          [
            '只看末时刻附近一小段时间，位移除以时间接近哪个速度？',
            String.raw`$P=Fv\cos\theta$，速度用末时刻的 $3\,\mathrm{m/s}$。`,
          ],
          String.raw`当时间间隔趋近于零，$\Delta x/\Delta t$ 趋于瞬时速度。于是 $P=F_xv=4\times3=12\,\mathrm{kW}$。平均功率和末时刻功率不能混用。`
        )
      ),
      guide: site(
        '机车换到上坡线',
        String.raw`质量 $2\,\mathrm t$ 的机车从静止沿直坡向上。沿坡走 $20\,\mathrm m$ 就升高 $3\,\mathrm m$，另有恒阻力 $1\,\mathrm{kN}$。牵引力先保持 $6\,\mathrm{kN}$，功率达到 $48\,\mathrm{kW}$ 后保持功率不变。取 $g=10\,\mathrm{m/s^2}$。`,
        uphill,
        ask(
          '沿斜坡方向，所有阻碍机车上行的力合计多大？',
          4,
          'kN',
          '题中的阻力不包含重力沿坡分力。斜边对应沿坡路程。',
          [
            '用上升高度除以沿坡路程，就是倾角的正弦。',
            String.raw`沿坡向下有 $mg\sin\theta$ 和题中另给的恒阻力。`,
          ],
          String.raw`机车重 $20\,\mathrm{kN}$，下滑分力为 $20\times3/20=3\,\mathrm{kN}$。加上另给的阻力，共 $4\,\mathrm{kN}$。`
        ),
        ask(
          '起步后多少秒，牵引功率第一次达到额定值？',
          8,
          's',
          '切换速度由牵引力决定，加速度由合力决定。两个地方用的力不相同。',
          [
            String.raw`先用 $v_1=P_\text{额}/F$，再用 $a=(F-f_\text{总})/m$。`,
            '从静止匀加速到切换速度，用时为速度除以加速度。',
          ],
          String.raw`切换速度 $v_1=48/6=8\,\mathrm{m/s}$。起步加速度 $a=(6-4)/2=1\,\mathrm{m/s^2}$，由 $v_1=at$ 得 $t=8\,\mathrm s$。`
        ),
        ask(
          '坡道足够长，机车的速度最终趋近多少？',
          12,
          'm/s',
          '切换时机车还在加速。要找最终趋近的速度，应令合力趋于零。',
          [
            '在恒功率段，加速度越来越小。',
            '当牵引力与沿坡总阻力相等时，额定功率等于它们中任一力的大小乘车速。',
          ],
          String.raw`$P_\text{额}/v_{\max}=f_\text{总}$，故 $v_{\max}=48/4=12\,\mathrm{m/s}$。这个值大于刚切换时的 $8\,\mathrm{m/s}$，符合继续加速的过程。`
        ),
        ask(
          '不求 12 s 末的速度，直接算前 12 s 牵引力做的总功。',
          384,
          'kJ',
          '看清图的两轴。前段牵引力恒定，功率却是从零上升的。',
          [
            '一小段内的功约为功率乘时间，把各段相加。',
            String.raw`$P$ 对 $t$ 的图线下，先取底为 $8\,\mathrm s$ 的三角形，再取宽为 $4\,\mathrm s$ 的矩形。`,
          ],
          String.raw`前段速度均匀增大，所以功率随时间均匀增大。两段合计 $W=\tfrac12\times8\times48+4\times48=384\,\mathrm{kJ}$。这是牵引力做的功，还未扣除阻力的功。`
        )
      ),
    }
  }

  {
    function panels(done) {
      const triangle = (j) => {
        const x = 34 + 172 * j,
          y = 145,
          c = j ? blue : teal
        return (
          t(x + 49, 22, j ? '乙 · 计时器' : '甲 · 位置尺', ink, 15) +
          (done ? f(`M${x} ${y}v-82l102 82Z`, j ? ice : fog) : '') +
          arrow(x - 6, y, x + 121, y, ink, 1.6) +
          arrow(x, y + 4, x, y - 101, ink, 1.6) +
          l(x, y - 82, x + 102, y, c, 2.7) +
          dot(x, y - 82, 3, c) +
          dot(x + 102, y, 3, c) +
          t(x - 9, y - 77, '6', ink, 14, 'end') +
          t(x - 5, y + 19, '0', ink, 14, 'end') +
          t(x + 102, y + 19, '4', ink, 14) +
          t(x + 37, y - 89, 'F (N)', ink, 14) +
          t(x + 116, y + 41, j ? 't (s)' : 'x (m)', c, 15, 'end') +
          (done ? label(x + 30, y - 14, j ? 'N·s' : 'J', c, 15) : '')
        )
      }
      return pane(
        done
          ? '甲为牛乘米，表示功。乙为牛乘秒，表示冲量。'
          : '两幅三角形图的纵轴都是合力，甲的横轴是位置，乙的横轴是时间。',
        triangle(0) +
          triangle(1) +
          t(180, 220, done ? '先验单位，再认面积表示什么' : '纵轴相同，横轴不同', ink, 15),
        235
      )
    }
    function stator(x, y, w, c, active = true) {
      const [a, b, body, d, e] = pal(c)
      const n = Math.floor((w - 6) / 8)
      return crisp(
        panel(x, y, w, 20, c) +
          r(x + 4, y + 5, w - 8, 10, a) +
          rep(n, (i) => r(x + 5 + 8 * i, y + 6, 5, 8, body) + r(x + 5 + 8 * i, y + 6, 3, 8, active ? e : d)) +
          r(x + w / 2 - 4, y + 15, 8, 3, active ? e : b)
      )
    }
    function railPods(bounds, y, mark) {
      const x = bounds[0],
        u = bounds.at(-1)
      return (
        rail(x - 30, y, u + 30, 10) +
        rep(bounds.length - 1, (j) =>
          stator(
            bounds[j] + 2,
            y + 9,
            bounds[j + 1] - bounds[j] - 4,
            j % 2 ? 'jade' : 'clay',
            bounds[j] < mark
          )
        ) +
        bounds.map((pos) => l(pos, y + 1, pos, y + 28, ivory, 1.1)).join('') +
        panel(x - 24, y + 9, 20, 19, 'slate') +
        panel(u + 4, y + 9, 20, 19, 'slate') +
        beacon(u + 15, y + 9, mark >= u) +
        beacon(x - 15, y + 9, true)
      )
    }
    // Each magnetic section supplies a fixed resultant force over its length.
    // Integrating beyond the first zero of kinetic energy is not allowed.
    const trial = ([i, j]) => {
      const u = 2 + i,
        F = [4, 6, 8, 12, 14][j],
        K = u * u
      if (K < 12) return { u, F, K, end: K / 6, exit: null }
      const exit = K - 12 + 2 * F - 4
      return { u, F, K, end: 6, exit }
    }
    function blocks(z, done) {
      const { u, F, K, end, exit } = trial(z)
      const q = graph({
        x1: 6,
        y0: -6,
        y1: 14,
        xt: [0, 2, 4, 6],
        yt: [-6, -2, F],
        xname: 'x (m)',
        yname: 'F (N)',
        left: 48,
        right: 288,
        header: 118,
        top: 136,
        bottom: 246,
      })
      const { X, Y } = q,
        b = X(end),
        stop = exit === null
      const segments = [
        [0, 2, -6],
        [2, 4, F],
        [4, 6, -2],
      ]
      const coils = segments
        .map(([a, d, force], j) => {
          const c = force > 0 ? teal : brick
          return (
            q.trace(
              [
                [a, force],
                [d, force],
              ],
              c,
              2.7
            ) +
            arrow((X(a) + X(d)) / 2 - 2.4 * force, 78, (X(a) + X(d)) / 2 + 2.4 * force, 78, c, 2.5) +
            t((X(a) + X(d)) / 2, 103, sign(force) + ' N', c, 14)
          )
        })
        .join('')
      const fill = segments
        .map(([a, d, force]) =>
          a >= end
            ? ''
            : q.fill(
                [
                  [a, 0],
                  [a, force],
                  [Math.min(d, end), force],
                  [Math.min(d, end), 0],
                ],
                force > 0 ? fog : warm
              )
        )
        .join('')
      return pane(
        `初速度 ${u} 米每秒。各段合力依次为负六牛、正 ${F} 牛、负二牛。${stop ? '车在第一段转向。' : '车到达最右端。'}`,
        horizon(63) +
          railPods([0, 2, 4, 6].map(X), 30, b) +
          cart(b, 30, done ? 'jade' : 'ochre', '', 0.91) +
          (stop
            ? arrow(b, 10, b - 38, 10, brick, 2.5) + label(207, 20, '首次转向，v = 0', brick, 15)
            : arrow(b, 13, b + 8 * Math.sqrt(exit), 13, blue, 2.7) +
              label(180, 20, done ? '已按指定速度通过' : '到达出口', done ? teal : ink, 15)) +
          dot(b, 30, 3.3, sun) +
          fill +
          q.axes +
          coils +
          (stop ? dash(b, Y(-6), b, Y(0), blue, 1.9) + q.point(end, 0, blue) : '') +
          t(
            180,
            288,
            done
              ? '先减 12 J，再加 16 J，最后减 4 J'
              : stop
                ? '红箭头表示合力，转向时速度为零'
                : '只给小车走过的区间着色',
            done ? teal : edge,
            14
          ),
        301
      )
    }
    function firstZero(i, done) {
      const { X, Y, axes, fill, point, trace } = graph({
        x1: 4,
        y0: -5,
        y1: 8,
        xt: [0, 2, 4],
        yt: [-5, 8],
        top: 101,
        bottom: 206,
        left: 56,
        right: 288,
        header: 84,
        yname: 'F (N)',
        xname: 'x (m)',
      })
      const reached = i === 1 && done,
        x = reached ? X(1.6) : X(0)
      return pane(
        reached
          ? '初动能八焦，在一点六米处被负功耗尽，小车没能到达正力区。'
          : '小车从原点以四米每秒向右出发，前两米合力向左五牛，之后两米向右八牛。',
        horizon(61) +
          railPods([X(0), X(2), X(4)], 33, x) +
          cart(x, 33, 'ochre') +
          (reached
            ? arrow(x, 13, x - 47, 13, brick, 2.5) + label(242, 19, '转向，v = 0', brick, 15)
            : arrow(x, 13, x + 55, 13, blue, 2.5) + label(160, 19, '4 m/s', blue, 15)) +
          (done
            ? fill(
                [
                  [0, 0],
                  [0, -5],
                  [reached ? 1.6 : 2, -5],
                  [reached ? 1.6 : 2, 0],
                ],
                warm
              )
            : '') +
          axes +
          trace(
            [
              [0, -5],
              [2, -5],
            ],
            brick
          ) +
          trace(
            [
              [2, 8],
              [4, 8],
            ],
            teal
          ) +
          (reached
            ? dash(X(1.6), Y(-5), X(1.6), Y(0), blue, 1.9) +
              point(1.6, 0, blue) +
              label(X(1.6), Y(0) - 10, '1.6 m', blue, 15)
            : done
              ? label(114, 192, '需 10 J', brick, 14)
              : '') +
          t(
            180,
            251,
            [
              done ? '先检查第一段能否走完' : '两段相加，正功似乎更多',
              done ? '后段的正功没有发生' : '动能降到零时，小车在哪里',
            ][i],
            ink,
            14
          ),
        264
      )
    }
    function ramp(i, done) {
      if (!i)
        return pane(
          done
            ? '把短段的加速度换成合力除以质量，功等于这一段的动能变化。'
            : '在很短的一段把合力看成常量，比较首尾速率及位移。',
          coast(112) +
            rail(0, 112, 360, 12) +
            cart(65, 112, 'azure') +
            cart(279, 112, 'ochre') +
            arrow(65, 67, 111, 67, blue, 2.8) +
            arrow(279, 67, 342, 67, blue, 2.8) +
            label(86, 47, 'v₁', blue, 17) +
            label(306, 47, 'v₂', blue, 17) +
            arrow(140, 92, 205, 92, brick, 2.8) +
            label(174, 74, 'F', brick, 16) +
            dim(65, 141, 279, 141) +
            t(172, 162, 'Δx', edge, 16) +
            t(181, 196, done ? 'F Δx = ½ m v₂² − ½ m v₁²' : 'v₂² − v₁² = 2 a Δx', done ? teal : ink, 16),
          211
        )
      const q = graph({
        x1: 8,
        y0: -2,
        y1: 6,
        xt: [0, 3, 6, 8],
        yt: [-2, 2, 4, 6],
        top: 43,
        bottom: 172,
        left: 48,
        right: 286,
        yname: 'F (N)',
        xname: 'x (m)',
      })
      return pane(
        '小车向右运动。合力从六牛线性减至负二牛，在六米处过零。',
        (i >= 2
          ? q.fill(
              [
                [0, 0],
                [0, 6],
                [6, 0],
              ],
              fog
            ) +
            q.fill(
              [
                [6, 0],
                [8, -2],
                [8, 0],
              ],
              warm
            )
          : done
            ? q.fill(
                [
                  [0, 0],
                  [0, 6],
                  [6, 0],
                ],
                fog
              )
            : '') +
          q.axes +
          q.trace(
            [
              [0, 6],
              [6, 0],
            ],
            teal
          ) +
          q.trace(
            [
              [6, 0],
              [8, -2],
            ],
            brick
          ) +
          q.point(0, 6, teal) +
          q.point(8, -2) +
          (done || i > 1 ? q.point(6, 0) + label(q.X(6), q.Y(0) - 18, '6 m', brick, 14) : '') +
          (done && i === 2 ? label(103, 116, '+18 J', teal, 15) + label(261, 178, '−2 J', brick, 14) : '') +
          (i === 3 ? label(109, 115, '+18 J', teal, 15) + label(263, 177, '−2 J', brick, 14) : '') +
          t(
            180,
            225,
            [
              null,
              done ? '合力由正变负，速度先增后减' : '速率最大的位置在哪里',
              done ? '两段有向面积相加' : '横轴下方的面积要带负号',
              done ? '动能由 9 J 增加到 25 J' : '初动能加上总功，得到末动能',
            ][i],
            ink,
            14
          ),
        239
      )
    }
    function decode(i, done) {
      if (i < 2) {
        const q = graph({
          x1: 6,
          y1: 18,
          xt: [0, 2, 6],
          yt: [5, 9, 17],
          top: 39,
          bottom: 160,
          left: 51,
          right: 278,
          yname: '动能 (J)',
          xname: 'x (m)',
        })
        const [a, b, c] = i ? [0, 2, teal] : [2, 6, brick],
          u = i ? 9 : 17,
          v = i ? 17 : 5
        return pane(
          '动能图的三个折点依次为零米九焦、两米十七焦和六米五焦。只在前两米施加水平拉力。',
          q.axes +
            q.trace(
              [
                [0, 9],
                [2, 17],
              ],
              teal
            ) +
            q.trace(
              [
                [2, 17],
                [6, 5],
              ],
              brick
            ) +
            q.point(0, 9, teal) +
            q.point(2, 17) +
            q.point(6, 5, brick) +
            (done
              ? q.trace(
                  [
                    [a, u],
                    [b, u],
                    [b, v],
                  ],
                  c,
                  1.6,
                  '4 3'
                ) + label(q.X((a + b) / 2), q.Y(u) + (i ? 21 : -8), i ? '+8 J / 2 m' : '−12 J / 4 m', c, 14)
              : '') +
            t(
              180,
              211,
              i
                ? done
                  ? '合力 4 N，拉力还要克服摩擦'
                  : '有拉力时，图线斜率表示哪个力'
                : done
                  ? '撤力后，只有摩擦力做功'
                  : '从撤力后的斜率找摩擦力',
              ink,
              14
            ),
          225
        )
      }
      const q = graph({
        x1: 6,
        y1: 14,
        xt: [0, 2, 6],
        yt: [3, 14],
        left: 47,
        right: 284,
        top: 49,
        bottom: 172,
        yname: '力的大小 (N)',
        xname: 'x (m)',
      })
      return pane(
        '拉力由原点处十四牛线性减到两米处零，此后消失。另一条水平线表示摩擦力大小始终为三牛。',
        (i === 3
          ? q.fill(
              [
                [0, 0],
                [0, 14],
                [2, 0],
              ],
              fog
            ) +
            (done
              ? tint(
                  0.7,
                  q.fill(
                    [
                      [0, 0],
                      [0, 3],
                      [6, 3],
                      [6, 0],
                    ],
                    warm
                  )
                )
              : '')
          : '') +
          q.axes +
          q.trace(
            [
              [0, 14],
              [2, 0],
              [6, 0],
            ],
            teal
          ) +
          q.trace(
            [
              [0, 3],
              [6, 3],
            ],
            brick
          ) +
          label(172, 60, '新拉力', teal, 15) +
          label(233, 134, '摩擦力大小', brick, 14) +
          (i === 2 && done
            ? dash(q.X(11 / 7), q.Y(3), q.X(11 / 7), q.Y(0), brick) +
              q.point(11 / 7, 3) +
              label(146, 122, '相等', ink, 14)
            : '') +
          (i === 3 && done
            ? label(150, 93, '+14 J', teal, 14) + label(213, q.Y(1.5) + 5, '−18 J', brick, 14)
            : '') +
          t(
            180,
            223,
            i === 2
              ? done
                ? '两力相等时，速度由增转减'
                : '比较拉力与摩擦力的大小'
              : done
                ? '刚好到达，末动能为零'
                : '把刚好到达的条件代入',
            ink,
            14
          ),
        238
      )
    }

    islandMissions['P08-2'] = {
      title: '磁轨分拣廊',
      crew: 'belt',
      brief: '调节入口速度和推力，让小车按限速穿过三段磁轨。',
      intro:
        '样品要送往地下实验室。入口磁轨会把小车推回去，后两段能调速。让它穿过第一段，再以指定速度经过出口。',
      observe: site(
        '形状相同的图，面积都能当功吗',
        '小车沿直线向右运动，两块屏都记录合力的水平分量。甲按位置采样，乙按时间采样。横纵轴采用图中单位。',
        (_, done) => panels(done),
        pick(
          '哪幅图能直接用三角形面积表示合力做的功？',
          ['只有甲图', '只有乙图', '两图都可以'],
          [
            '甲图的面积单位是牛乘米，也就是焦耳。',
            '时间乘力的单位是牛秒。做功需要力与什么量相乘？',
            '两个三角形外形相同，底边表示的物理量却不同。',
          ],
          ['从图中读出三角形底边的单位。', '把底边与高的单位相乘，能否得到焦耳？'],
          String.raw`甲图面积单位 $\mathrm{N\cdot m}=\mathrm J$，对应功。乙图面积单位是 $\mathrm{N\cdot s}$，对应冲量，表示力随时间的累积作用。今后遇到面积问题，先读横纵轴和单位。`
        )
      ),
      operate: lab(
        '配送小车能否到达出口',
        String.raw`小车质量 $2\,\mathrm{kg}$，从 $x=0$ 向右进入磁轨。三段各长 $2\,\mathrm m$。合力依次为 $-6\,\mathrm N$、可调的正值、$-2\,\mathrm N$。向右为正。模拟到首次转向或出轨为止。`,
        {
          goal: '从右端出口通过，速率恰好 4 m/s。用有向面积判断每段增加或减少了多少动能。',
          controls: [
            { name: '进入第一段时的速率', labels: ['2 m/s', '3 m/s', '4 m/s', '5 m/s'] },
            { name: '中段向右合力', labels: ['4 N', '6 N', '8 N', '12 N', '14 N'] },
          ],
          picture: blocks,
          meters: (v) => {
            const { K, end, exit } = trial(v)
            return [
              ['入轨动能', K + ' J'],
              ['到达位置', fmt(end) + ' m'],
              ['出口速率', exit === null ? '未到达' : fmt(Math.sqrt(exit)) + ' m/s'],
            ]
          },
          check: (v) => {
            const { exit, K } = trial(v)
            if (exit === null)
              return `入轨动能只有 ${K} J。第一段每前进 1 m 就要减少 6 J。若到不了第二段，调中段推力能帮忙吗？`
            if (exit > 16)
              return K === 25
                ? '已经通过。即使用最小推力，出轨也太快。试着降低入口速度。'
                : '通过了，但出口动能太多。固定入口速度，收小绿色区域。'
            if (exit < 16) return '通过了，出口动能偏小。中段的正功够不够补回前后两段的负功？'
            return true
          },
          hints: [
            '先看轨道前两米。沿前进方向，负的合力会使动能减少。',
            String.raw`初动能为 $\tfrac12mv_0^2$，要通过第一段，至少要抵得过 $6\times2=12\,\mathrm J$ 的减少量。`,
            String.raw`目标动能为 $\tfrac12\times 2\times4^2\,\mathrm J$。算初动能再加上三段有向面积 $-12+2F-4$，其中 $F$ 的数值以牛为单位。`,
          ],
          submit: '试送样品',
          pass: '初动能 16 J，第一段末还剩 4 J，中段补入 16 J，末段又减掉 4 J。最终动能回到 16 J，全程没有提前转向。',
        }
      ),
      discover: site(
        '正功比负功多，怎么还会折返',
        String.raw`换一台 $1\,\mathrm{kg}$ 小车，从原点以 $4\,\mathrm{m/s}$ 向右出发。前 $2\,\mathrm m$ 合力向左 $5\,\mathrm N$，后 $2\,\mathrm m$ 向右 $8\,\mathrm N$。力只随位置改变。`,
        firstZero,
        pick(
          '有人把两段功相加，算出总功为正，断定车能到终点。要先检查什么？',
          ['初动能能否让车穿过前 2 m', '两段长度是否恰好相等', '末段的力是否大于前段的力'],
          [
            '如果提前转向，小车根本不会进入正功区。',
            '每一段都可以按自己的长度算功，不要求等长。',
            '再大的推力，也要等车进入那一段才起作用。',
          ],
          [
            '从原点向右逐步累加，动能会先增大还是先减小？',
            String.raw`初动能为 $8\,\mathrm J$。假如走完第一段，合力应做多少功？`,
          ],
          String.raw`初动能为 $\tfrac12\times1\times4^2=8\,\mathrm J$。走完前两米需克服 $10\,\mathrm J$ 的负功，动能不能为负，所以这个终点无法达到。`
        ),
        ask(
          '小车第一次转向的位置距原点多少米？',
          1.6,
          'm',
          '先在第一段寻找速度减为零的位置。力仍然向左，随后会反向运动。',
          ['转向点处动能为零，所受合力并未变为零。', String.raw`列 $8-5x=0$，并检查 $x$ 是否在前两米内。`],
          String.raw`$x=8/5=1.6\,\mathrm m$。第一段的合力始终向左，车会从这里折返。后面图上的正面积并没有转化为小车的动能。`
        )
      ),
      derive: site(
        '从一小段位移到整片面积',
        String.raw`质量 $2\,\mathrm{kg}$ 的小车从原点以 $3\,\mathrm{m/s}$ 向右出发。合力沿直线随位置均匀变化，起点 $6\,\mathrm N$，到 $8\,\mathrm m$ 处为 $-2\,\mathrm N$。`,
        ramp,
        pick(
          String.raw`把很短一段内的合力近似看作恒力，用 $v_2^2-v_1^2=2a\Delta x$ 和 $F=ma$ 消去加速度。这段功 $F\Delta x$ 对应什么？`,
          [
            String.raw`$\tfrac12mv_2^2-\tfrac12mv_1^2$`,
            String.raw`$\tfrac12m(v_2-v_1)^2$`,
            String.raw`$m(v_2-v_1)$`,
          ],
          [
            '每一小段的功都对应动能的变化。',
            '先各自平方再相减，与速度变化量的平方不同。若减速，功也要能为负。',
            '这个式子单位为千克米每秒，少了一个速度因子。',
          ],
          ['把位移式两边同乘质量，再用合力替代质量乘加速度。', '等式两边还要同除以 2。'],
          String.raw`$F\Delta x=\tfrac12mv_2^2-\tfrac12mv_1^2$。连续相加时，上一段末动能与下一段初动能相消。分段越来越细，各段功之和就是合力对位置图线的有向面积。`
        ),
        ask(
          '小车向右运动时，在哪个位置速率最大？填写位置坐标。',
          6,
          'm',
          '合力为正时动能还会增加，为负时动能开始减少。',
          ['找合力由正变负的位置。', '从 6 N 减到 −2 N 用了 8 m，每前进 1 m 力减小 1 N。'],
          String.raw`前 $6\,\mathrm m$，合力做正功。其后合力做负功。小车在 $x=6\,\mathrm m$ 处动能最大，速率也最大。`
        ),
        ask(
          '从原点走到 8 m 处，合力总共做多少功？',
          16,
          'J',
          '把横轴上下两个三角形分开。图中纵坐标已经是合力。',
          ['横轴上方的三角形底为 6 m，高为 6 N。', '下方三角形底为 2 m，高的大小为 2 N，它对应负功。'],
          String.raw`总功 $W=\tfrac12\times6\times6-\tfrac12\times2\times2=16\,\mathrm J$。即使扣去末段负功，动能依然大于零，车能到达指定位置。`
        ),
        ask(
          '求到达 8 m 处的速率。',
          5,
          'm/s',
          '总功是动能的变化量。小车入轨时已经具有动能。',
          [
            String.raw`$K_\text{末}=K_\text{初}+W$，初动能为 $9\,\mathrm J$。`,
            String.raw`$v=\sqrt{2K_\text{末}/m}$。`,
          ],
          String.raw`$K_\text{末}=9+16=25\,\mathrm J$。代入 $\tfrac12mv^2=25\,\mathrm J$ 得 $v=5\,\mathrm{m/s}$。速度的方向还需由运动过程判断。`
        )
      ),
      guide: site(
        '换一种图，反推牵引装置',
        String.raw`滑块质量 $2\,\mathrm{kg}$，沿水平直槽向右滑动。前 $2\,\mathrm m$ 受到向右的恒拉力，之后撤力，全程受恒定滑动摩擦力。仪器记录的是动能随位置的变化。`,
        decode,
        ask(
          '求滑动摩擦力的大小。',
          3,
          'N',
          '先用只有摩擦力做功的一段。由动能变化和位移反推合力。',
          ['撤力后动能从 17 J 减到 5 J，滑过 4 m。', String.raw`由 $\Delta K=-f\Delta x$ 计算摩擦力大小。`],
          String.raw`撤力后 $-4f=5-17$，得 $f=3\,\mathrm N$。动能与位置图线的斜率给出该段合力沿运动方向的分量。`
        ),
        ask(
          '前 2 m 的拉力是多少？',
          7,
          'N',
          '前一段的斜率是合力分量，还需要补偿摩擦。',
          ['前 2 m 动能由 9 J 增至 17 J。', String.raw`列 $(F-f)\Delta x=\Delta K$。`],
          String.raw`合力为 $(17-9)/2=4\,\mathrm N$，所以拉力为 $4+3=7\,\mathrm N$。若把斜率当成拉力，就会漏掉摩擦力做的负功。`
        ),
        pick(
          '保持原初速，把恒拉力改成从 14 N 随位置均匀减到零的拉力，仍只拉前 2 m。速率最大的位置怎样变化？',
          ['提前到两力相等的位置', '仍在 2 m 处，因为拉力总功相同', '在起点，因为起点拉力最大'],
          [
            '合力由正变负的时刻提前了。',
            '总功相同能保证同一末位置的动能相同，却不能保证中间变化相同。',
            '拉力最大处合力仍为正，接下来还会加速。',
          ],
          ['图中两条曲线画的是力的大小，方向相反。', '比较拉力降到 3 N 的位置和拉力降到零的位置。'],
          String.raw`新拉力的总功仍为 $14\,\mathrm J$。当 $14-7x=3$，即 $x=11/7\,\mathrm m$ 时合力为零，随后转为负值。最大速率出现得更早。`
        ),
        ask(
          '保留新拉力，改动初速度。若要刚好滑到 6 m 处停下，初速率应是多少？',
          2,
          'm/s',
          '先算拉力和摩擦力各自做的功，再从末动能为零倒推初动能。',
          [
            '三角形的面积是拉力的功，滑动摩擦力在全程 6 m 内做负功。',
            String.raw`$0=\tfrac12mv_0^2+\tfrac12\times14\times2-3\times6$。`,
          ],
          String.raw`拉力做功 $14\,\mathrm J$，摩擦力做功 $-18\,\mathrm J$，初动能需为 $4\,\mathrm J$，故 $v_0=2\,\mathrm{m/s}$。动能先增大再一直减小，首次为零恰在终点。`
        )
      ),
    }
  }

  {
    function hoist(done) {
      return pane(
        done
          ? '电机通过弹簧上端向系统输入能量，小球匀速升高，弹簧长度不变。'
          : '电机匀速向上牵引竖直弹簧上端。弹簧下方的小球跟随上升，弹簧伸长量不变。',
        coast(179) +
          pier(0, 179, 360, 15) +
          rail(18, 8, 342, 12) +
          rep(2, (j) => {
            const x = 85 + j * 189,
              y = 85 - j * 44
            return (
              pulley(x, 22, 14, 'slate') +
              l(x, 35, x, y, edge, 2.4) +
              panel(x - 9, y - 3, 18, 8, 'ochre') +
              g(x, y + 4, spring(0, 0, 52, 7, 7), 90) +
              ball(x, y + 69, 13, 'ochre') +
              dim(x + 23, y + 4, x + 23, y + 56, teal) +
              label(x + 40, y + 36, 'L', teal, 16) +
              (done ? arrow(x - 31, y + 2, x - 31, y - 28, brick, 2.6) : '') +
              label(x - 41, 177, j ? '后来' : '起初', ink, 14)
            )
          }) +
          dash(99, 154, 195, 154, edge) +
          dash(195, 110, 261, 110, edge) +
          arrow(192, 154, 192, 110, blue, 2.7) +
          label(163, 138, '升高', blue, 14) +
          t(180, 219, done ? '电机在系统外，拉力做正功' : '弹簧长度不变，小球匀速上升', ink, 15),
        233
      )
    }
    const shot = ([i, j]) => {
      const x = 0.1 + 0.05 * i,
        h = [0.25, 0.6, 0.85, 1.05, 1.15, 1.6][j],
        E = 100 * x * x,
        U = 5 * h,
        pass = E > U
      return { x, h, E, U, pass, force: 200 * x, v: pass ? 2 * Math.sqrt(E - U) : 0 }
    }
    function runner(x, y, theta = 0, c = 'ochre') {
      return g(
        x,
        y,
        crisp(
          panel(-11, -13, 22, 13, c) +
            r(-7, -17, 14, 5, ink) +
            r(-5, -16, 9, 3, ice) +
            r(-3, -25, 6, 9, ink) +
            r(-1, -24, 2, 7, honey) +
            r(-8, -10, 15, 4, '#203d50') +
            r(-6, -9, 5, 2, ivory) +
            r(2, -9, 4, 2, mint) +
            r(-2, -3, 4, 3, sun)
        ),
        theta
      )
    }
    function beam(x, y, open) {
      return crisp(
        panel(x - 16, y - 39, 32, 7, 'slate') +
          r(x - 16, y - 33, 6, 33, edge) +
          r(x + 11, y - 33, 5, 33, edge) +
          panel(x - 7, y - 42, 14, 9, 'azure') +
          r(x - 4, y - 41, 8, 5, open ? mint : peach) +
          r(x - 1, y - 33, 2, 23, open ? '#47ba9a' : '#dc6c51') +
          r(x - 15, y - 2, 31, 3, edge)
      )
    }
    function launch(z, done) {
      const { x, h, E, U, force, pass, v } = shot(z)
      const H = 70 * h,
        y = 178,
        gate = y - H,
        release = 95 - 115 * x
      const a = 125,
        b = 248,
        L = b - a
      const Y = (s) => y - (H * (1 - Math.cos(Math.PI * s))) / 2
      const path = (offset, c, w) => curve((s) => [a + L * s, Y(s) + offset], 0, 1, c, w, 80)
      const at = pass ? 1 : Math.acos(1 - (2 * E) / U) / Math.PI
      const stop = a + at * L,
        theta = (-Math.atan((Math.PI * H * Math.sin(Math.PI * at)) / (2 * L)) * 180) / Math.PI
      const rack = (yy, value, c, msg) =>
        t(55, yy + 5, msg, ink, 14) +
        r(105, yy - 6, 224, 12, '#dde9e6') +
        r(105, yy - 6, (224 * value) / 9, 12, c)
      return pane(
        `压缩 ${fmt(100 * x)} 厘米，台高 ${fmt(h)} 米。${pass ? '通过光门，遮光 ' + fmt(20 / v) + ' 毫秒。' : '动能耗尽，未到平台。'}`,
        horizon(174) +
          tint(
            0.84,
            crisp(
              rep(2, (j) => {
                const u = 161 + j * 56
                return (
                  r(u, 55 - 29 * j, 20, 123 + 29 * j, '#a9c9c9') +
                  r(u + 3, 55 - 29 * j, 8, 123 + 29 * j, '#c0dada') +
                  r(u - 4, 53 - 29 * j, 28, 5, '#97bbbb') +
                  r(u - 2, 47 - 29 * j, 24, 6, '#b0cccc') +
                  r(u + 1, 45 - 29 * j, 17, 2, ice) +
                  rep(
                    6,
                    (k) => r(u + 2, 62 + 11 * k, 5, 6, '#87b3b8') + r(u + 10, 62 + 11 * k, 5, 6, '#87b3b8')
                  )
                )
              }) +
                rep(
                  4,
                  (j) =>
                    r(151 + 23 * j, 89, 3, 15, '#91b5ba') + f(`M${154 + 23 * j} 89h3l20 15h-4Z`, '#91b5ba')
                ) +
                r(147, 87, 100, 4, '#91b5ba') +
                r(147, 104, 100, 4, '#91b5ba') +
                r(8, 0, 9, 174, '#86abad') +
                r(11, 4, 3, 168, '#bcdddc') +
                r(0, 0, 270, 6, '#749da2') +
                r(0, 2, 269, 2, '#abc9c9') +
                r(150, 5, 5, 172, '#91b5ba') +
                r(150, 97, 5, 10, '#adcacf') +
                r(0, 93, 155, 8, '#abcac9') +
                rep(12, (j) => r(12 * j, 95, 6, 3, '#739b9e'))
            )
          ) +
          rep(4, (j) => {
            const u = 177 + 41 * j,
              k = j < 2 ? Y((u - a) / L) : gate
            return panel(u - 5, k + 6, 10, 189 - k, 'slate') + panel(u - 10, 189, 20, 8, 'slate')
          }) +
          rail(9, y, a, 12) +
          path(6, ink, 12) +
          path(5, light, 6) +
          path(4, ivory, 1.3) +
          rail(b, gate, 326, 12) +
          panel(8, y - 36, 12, 37, 'slate') +
          spring(19, y - 8, release, 6, 7) +
          tint(0.48, runner(release + 11, y)) +
          dash(95, y - 37, 95, y - 2, edge) +
          dim(release, y - 33, 95, y - 33, brick) +
          label(63, y - 47, fmt(100 * x) + ' cm', brick, 14) +
          beam(283, gate, pass) +
          dim(339, y, 339, gate, ink) +
          (pass
            ? runner(283, gate, 0, done ? 'jade' : 'ochre') +
              arrow(298, gate - 16, 298 + 8 * v, gate - 16, teal, 2.8)
            : runner(stop, Y(at), theta) + dot(stop, Y(at), 3.1, honey)) +
          label(324, 20, 'B 光门', ink, 14) +
          label(85, 28, done ? '成功送达' : pass ? '通过光门' : '中途回滑', done ? teal : ink, 16) +
          label(85, 55, `台高 ${fmt(h)} m`, blue, 15) +
          label(85, 79, `弹力 ${fmt(force)} N`, force > 55 ? brick : teal, 15) +
          rack(220, E, teal, '初始弹能') +
          rack(247, U, honey, '上升所需') +
          t(180, 282, done ? '剩余能量是末动能，遮光 10 ms' : '虚影是起点，两条能量尺采用相同比例', ink, 14),
        296
      )
    }
    function reference(_, done) {
      const y = 147,
        base = done ? 123 : 147
      return pane(
        done
          ? '上移零势能面后，滑块在 A 点与 B 点的重力势能都减小相同的数值。'
          : '滑块从 A 到 B，B 高出五十五厘米。准备把重力势能的零面向上平移十五厘米。',
        coast(172) +
          rail(28, y, 135, 11) +
          curve((z) => [135 + 92 * z, y - 44 * (1 - Math.cos(Math.PI * z)) + 5], 0, 1, edge, 9) +
          rail(227, 59, 338, 11) +
          runner(105, y) +
          runner(279, 59) +
          label(73, 141, 'A', ink, 15) +
          label(311, 53, 'B', ink, 15) +
          dim(332, y, 332, 59, edge) +
          label(293, 100, '55 cm', ink, 15) +
          dash(14, base, 350, base, brick, 2) +
          label(213, base - 10, done ? '新零面' : '原零面', brick, 14) +
          (done
            ? dash(14, y, 350, y, edge) +
              arrow(30, y, 30, base, brick, 2.2) +
              label(53, y + 19, '15 cm', brick, 14)
            : '') +
          t(180, 197, done ? '两个势能都减去 mg × 0.15 m' : '改选零面，两个位置本身不变', ink, 15),
        211
      )
    }
    function hanging(i, done) {
      const ext = [0, 0.04, 0.04, 0.08][i],
        c = ext * 900,
        y = 92 + c,
        w = 54,
        k = 50 * ext
      const bars = (msg, value, n, color) =>
        star(241, 44 + n * 48, msg, ice, 14, 'start') +
        r(235, 54 + n * 48, 108, 9, '#264b57') +
        r(235, 54 + n * 48, (108 * value) / 0.16, 9, color)
      const energy = i >= 2,
        unknown = !done && (i === 1 || i === 3)
      return pane(
        `竖直弹簧上端固定。球从弹簧自然长度处静止释放，${unknown ? '求图中伸长量。' : '此图伸长量为 ' + fmt(ext * 100) + ' 厘米。'}`,
        crisp(
          r(0, 0, 360, 250, '#14313e') +
            panel(11, 7, 202, 211, 'slate') +
            r(16, 13, 192, 199, '#183a45') +
            rep(19, (j) => r(21, 23 + 10 * j, j % 4 ? 5 : 10, 1, '#49757b')) +
            rep(8, (j) => r(197, 27 + 24 * j, 5, 11, '#2c5962')) +
            rep(7, (j) => r(235 + 14 * j, 191, 10, 3, j < 1 + i ? '#d6c965' : '#39616a'))
        ) +
          panel(29, 8, 162, 12, 'slate') +
          g(108, 20, spring(0, 0, y - 32, 7, 9, ice), 90) +
          ball(108, y, 13, 'ochre') +
          dash(35, 92, 179, 92, light) +
          star(52, 81, '原长', light, 14) +
          (i
            ? dim(158, 92, 158, y, mint) +
              star(185, (y + 92) / 2 + 6, unknown ? 'x ?' : fmt(100 * ext) + ' cm', mint, 14)
            : '') +
          (!energy || done
            ? arrow(108, y, 108, y + w, peach, 2.8) +
              star(82, y + 45, 'mg', peach, 14) +
              (i
                ? l(108, y, 125, y, ice, 1.2) +
                  arrow(125, y, 125, y - (w * k) / 2, mint, 2.8) +
                  star(150, y - (w * k) / 2, '弹力', mint, 14)
                : '')
            : '') +
          (energy
            ? unknown
              ? star(282, 77, '最低点', mint, 15) + star(282, 110, 'v = 0', sun, 15)
              : bars('重力势能减少', 2 * ext, 0, peach) +
                bars('弹性势能增加', 25 * ext ** 2, 1, mint) +
                (done
                  ? bars('动能', Math.max(0, 2 * ext - 25 * ext ** 2), 2, sun)
                  : star(284, 145, '动能 ?', sun, 15))
            : star(266, 46, '重 2 N', peach, 15) +
              star(266, 77, 'k = 50 N/m', ice, 15) +
              star(269, 141, i ? (done ? '两力相等' : '速度最大时') : '从静止释放', mint, 15)) +
          star(
            182,
            237,
            [
              done ? '重力势能分给了弹簧和小球' : '能量在三个去处之间转移',
              done ? '伸长 4 cm 时，速度达到最大' : '速度最大，加速度是否也最大',
              done ? '此时有一半转为动能' : '比较两个能量条的长度',
              done ? '最低点速度为零，合力向上' : '第一次下降到最低点',
            ][i],
            ice,
            14
          ),
        250
      )
    }
    function logs(i, done) {
      if (i === 0)
        return pane(
          done
            ? '窄遮光片宽二厘米，遮光五毫秒，速度约每秒四米。'
            : '重物在光门 A、B 间下落，B 在 A 下方零点八米，遮光片宽二厘米，B 的遮光时间为五毫秒。',
          coast(194) +
            panel(25, 17, 13, 174, 'slate') +
            panel(12, 187, 129, 13, 'slate') +
            rep(2, (j) => {
              const y = 46 + j * 115
              return (
                panel(32, y - 7, 76, 14, 'slate') +
                panel(83, y - 14, 14, 28, 'azure') +
                r(96, y - 2, 42, 4, orange) +
                panel(137, y - 14, 14, 28, 'azure') +
                label(71, y + 5, j ? 'B' : 'A', ink, 15)
              )
            }) +
            dim(166, 46, 166, 161, edge) +
            label(196, 108, '0.8 m', ink, 14) +
            panel(107, 153, 19, 16, 'ochre') +
            r(126, 159, 8, 4, ink) +
            arrow(117, 63, 117, 132, teal, 2.9) +
            t(281, 42, '窄遮光片', ink, 15) +
            panel(264, 57, 30, 39, 'ochre') +
            dim(307, 57, 307, 96, edge) +
            t(282, 119, '2 cm', ink, 15) +
            t(284, 155, '遮光 5 ms', teal, 15) +
            t(181, 220, done ? '测速用片宽和遮光时间' : '光门间距用于测量下降高度', ink, 14),
          235
        )
      const q = graph({
        x1: 0.8,
        y1: 16,
        xt: [0, 0.32, 0.64, 0.8],
        yt: [1, 7, 16],
        top: 45,
        bottom: 181,
        header: 19,
        yname: 'v² (m²/s²)',
        xname: 'h (m)',
        left: 49,
        right: 284,
      })
      return pane(
        '重物每次以相同初速度通过 A。B 处速率平方与下降高度的拟合直线从纵轴的一出发，到达零点八米处的十六。',
        q.axes +
          q.trace([
            [0, 1],
            [0.8, 16],
          ]) +
          rep(5, (j) => q.point(0.16 * (j + 1), 4 + 3 * j)) +
          (i === 1 && done
            ? q.point(0, 1) +
              arrow(91, 136, q.X(0) + 4, q.Y(1) - 5, brick, 2.4) +
              label(123, 121, '初速平方', brick, 14)
            : '') +
          (i > 1
            ? q.trace(
                [
                  [0, 1],
                  [0.8, 1],
                  [0.8, 16],
                ],
                blue,
                1.7,
                '5 3'
              ) + (done || i === 3 ? label(234, 140, '差 15', blue, 14) : '')
            : '') +
          t(
            180,
            229,
            [
              null,
              done ? '截距等于 A 处的速率平方' : '把下降高度向零推回去',
              done ? '势能减少 3.2 J，动能增加 3 J' : '动能的变化取决于纵坐标之差',
              done ? '机械能减少 0.2 J，平均阻力 0.25 N' : '按位移平均，能量损失除以高度差',
            ][i],
            ink,
            14
          ),
        243
      )
    }

    islandMissions['P08-3'] = {
      title: '弹簧升降井',
      crew: 'tower',
      brief: '调弹簧和站台，让样品以规定速率通过光门。',
      intro:
        '升降井的电机停了。备用弹簧可以把样品送上高台。你要让样品升得足够高，又能以规定速度通过出口光门。',
      observe: site(
        '球匀速升高，系统机械能守恒吗',
        '电机拉动竖直轻弹簧上端匀速上升。下端小球随它一起匀速上升，弹簧长度不变。忽略阻力，将小球、弹簧和地球看作一个系统。',
        (_, done) => hoist(done),
        pick(
          '这个系统的机械能怎样变化？',
          ['增大，电机在向系统做正功', '不变，小球的合力为零', '减小，弹簧释放了弹性势能'],
          [
            '重力势能增加，动能和弹性势能都不变。',
            '合力为零只说明小球动能不变。它的位置也不变吗？',
            '弹簧伸长量不变，它储存的能量也不变。',
          ],
          ['分别看速率、高度和弹簧形变量。', '电机在所选系统之外。它施力的弹簧上端也在移动。'],
          '球上升时重力势能增加。电机的拉力在向上的位移中做正功，向系统输入了能量。判断机械能是否守恒，先圈出系统，再寻找能量的来源和去向。'
        )
      ),
      operate: lab(
        '调试备用弹簧发射台',
        String.raw`质量 $0.50\,\mathrm{kg}$ 的滑块从静止释放，弹簧恢复原长后与滑块分离。固定导槽光滑，滑块始终在槽内。$k=200\,\mathrm{N/m}$，$g=10\,\mathrm{m/s^2}$。高台末段水平，遮光片宽 $2\,\mathrm{cm}$。`,
        {
          goal: '站台至少升高 0.8 m。光门要记录到 10 ms，发射时弹力不能超过 55 N。',
          controls: [
            { name: '弹簧压缩量', labels: ['10 cm', '15 cm', '20 cm', '25 cm', '30 cm'] },
            { name: '站台高度', labels: ['0.25 m', '0.6 m', '0.85 m', '1.05 m', '1.15 m', '1.6 m'] },
          ],
          picture: launch,
          meters: (v) => {
            const { E, U, pass, v: speed } = shot(v)
            return [
              ['初始弹性势能', fmt(E) + ' J'],
              ['上升所需势能', fmt(U) + ' J'],
              ['遮光时间', pass ? fmt(20 / speed) + ' ms' : '未通过'],
            ]
          },
          check: (z) => {
            const { h, force, pass, v } = shot(z)
            if (force > 55)
              return '压缩过多。即使光门读数合适，起始弹力也超过了限制。先降低弹力，再重选站台。'
            if (!pass)
              return '上升到这个高度所需的能量超过弹簧能提供的能量。比较两条能量尺，再增加压缩量或降低平台。'
            if (h < 0.8) return '已经通过光门，不过高度还够不到接收口。提高平台后，再补足上升需要的势能。'
            if (v > 2 + 1e-6) return '遮光时间过短。到达高台时动能太多，试着减少弹簧提供的能量。'
            if (v < 2 - 1e-6) return '遮光时间过长。到达高台时动能不足，提高初始弹性势能。'
            return true
          },
          hints: [
            '遮光片匀速通过水平平台上的光门。把宽度换成米、时间换成秒，用宽度除以时间。',
            String.raw`弹簧释放 $\tfrac12kx^2$，其中 $mgh$ 用于升高，剩下的变成动能。`,
            String.raw`同时检查 $\tfrac12kx^2=mgh+\tfrac12mv^2$ 和 $kx\le55\,\mathrm N$。压缩量 $x$ 要用米。`,
          ],
          submit: '试送到高台',
          pass: '压缩 25 cm，起始弹力 50 N，弹性势能 6.25 J。升高 1.05 m 后剩下 1 J 动能，对应 2 m/s。宽 2 cm 的遮光片用时 10 ms。',
        }
      ),
      discover: site(
        '把零势能面向上挪',
        String.raw`质量 $0.2\,\mathrm{kg}$ 的滑块从 A 升到高出 $55\,\mathrm{cm}$ 的 B。原先以 A 为重力势能零面，现改用高出 A 点 $15\,\mathrm{cm}$ 的水平面。取 $g=10\,\mathrm{m/s^2}$。`,
        reference,
        pick(
          '更换零势能面后，滑块从 A 到 B 增加的重力势能怎样变化？',
          ['仍为 1.1 J', '减为 0.8 J', '增为 1.4 J'],
          [
            '新零面改变了两点的势能数值，未改变势能差。',
            '0.8 J 是新零面下 B 的势能。此时 A 的势能还为零吗？',
            '两个位置用同一个新零面。它们相对零面的高度同时减小。',
          ],
          [
            '在新零面下，A 的高度取负值，B 取正值。',
            String.raw`用 $\Delta E_p=mg(h_B-h_A)$，观察两处都减去的 $0.15\,\mathrm m$。`,
          ],
          String.raw`新零面下 $E_{pA}=-0.3\,\mathrm J$，$E_{pB}=0.8\,\mathrm J$，差仍为 $1.1\,\mathrm J$。同一问题选定零面后，前后状态都要按这个零面计算。`
        )
      ),
      derive: site(
        '下落的球把能量给了谁',
        String.raw`竖直轻弹簧上端固定，劲度系数 $50\,\mathrm{N/m}$。质量 $0.2\,\mathrm{kg}$ 的球挂在下端，从弹簧原长处由静止释放。忽略阻力和弹簧内耗，$g=10\,\mathrm{m/s^2}$。`,
        hanging,
        pick(
          String.raw`小球下降 $x$ 时，速度大小为 $v$。哪条能量关系正确？`,
          [
            String.raw`$mgx=\tfrac12mv^2+\tfrac12kx^2$`,
            String.raw`$mgx=\tfrac12mv^2$`,
            String.raw`$mgx=\tfrac12mv^2+kx^2$`,
          ],
          [
            '起初弹簧处于原长，随后增加的弹性势能也来自重力势能。',
            '小球下降时弹簧也在伸长。除了动能，还需要记录哪一项？',
            '弹力从零逐渐增大。不能全程用最大的力来计算。',
          ],
          [
            '把小球、弹簧、地球圈在一起。固定端没有位移。',
            '弹力大小与伸长量成正比。弹力大小对伸长量图线下的三角形面积为弹性势能的增量。',
          ],
          String.raw`重力做功 $mgx$，弹簧对球做功 $-\tfrac12 kx^2$。由动能定理 $mgx-\tfrac12kx^2=\tfrac12mv^2$。把势能项移到同一边，就得到系统机械能守恒的关系。`
        ),
        ask(
          '第一次下落中，球的速度达到最大时，弹簧伸长多少厘米？',
          4,
          'cm',
          '先看合力从向下转为向上的位置。最低点的速度反而为零。',
          ['重力恒定向下，弹力向上并随伸长量增大。', String.raw`令 $kx=mg$，把算得的米换成厘米。`],
          String.raw`$x=mg/k=0.04\,\mathrm m=4\,\mathrm{cm}$。在这之前小球向下加速，此后仍在下降，却开始减速。`
        ),
        ask(
          '此时球的动能最大，数值为多少焦耳？',
          0.04,
          'J',
          '重力势能共减少 0.08 J。其中一部分已经存入弹簧。',
          [
            '计算弹性势能时用伸长量的平方，单位用米。',
            String.raw`$K=2\times0.04-\tfrac12\times50\times0.04^2$，结果单位为焦耳。`,
          ],
          String.raw`重力势能减少 $0.08\,\mathrm J$，弹性势能增加 $0.04\,\mathrm J$，余下 $0.04\,\mathrm J$ 转化为动能。`
        ),
        ask(
          '第一次到达最低点，弹簧一共伸长多少厘米？',
          8,
          'cm',
          '最低点瞬时速度为零。此刻合力要能让球向上返回。',
          [String.raw`代入 $v=0$，得 $mgx=\tfrac12kx^2$。`, '这个方程有两个解。排除对应释放点的零解。'],
          String.raw`非零解为 $x=2mg/k=0.08\,\mathrm m$。最低点弹力为 $4\,\mathrm N$，大于重力 $2\,\mathrm N$，小球开始向上返回。`
        )
      ),
      guide: site(
        '从独立测速检验机械能',
        String.raw`一只质量 $0.40\,\mathrm{kg}$ 的重物每次都以相同速率向下通过光门 A。改变光门 B 到 A 的竖直距离 $h$，测得 B 处速率 $v$。遮光片很窄，沿运动方向宽 $2.0\,\mathrm{cm}$。取 $g=10\,\mathrm{m/s^2}$。`,
        logs,
        ask(
          String.raw`$h=0.80\,\mathrm m$ 时，B 门的遮光时间为 $5.0\,\mathrm{ms}$。求 B 处速率的近似值。`,
          4,
          'm/s',
          '用遮光片宽度除以遮光时间。两个光门之间的高度差不参与这一步。',
          [
            '遮光时间只对应窄片经过光束的过程。',
            String.raw`$2.0\,\mathrm{cm}=0.020\,\mathrm m$，$5.0\,\mathrm{ms}=0.0050\,\mathrm s$。`,
          ],
          String.raw`$v_B\approx0.020/0.0050=4.0\,\mathrm{m/s}$。这里独立测量速度，若预先假定机械能守恒来反算速度，实验就失去了检验作用。`
        ),
        pick(
          String.raw`多次记录的 $v^2$ 对 $h$ 图线近似为直线。纵轴截距为 $1\,\mathrm{m^2/s^2}$，它代表什么？`,
          ['A 处速率的平方', '重物下降时的加速度', 'B 门处多得的动能'],
          [
            '高度差趋于零时，两个光门对应的位置趋于重合。',
            '加速度要从速度平方对高度的变化率求，单位也不同。',
            '纵轴单位为速度的平方，不能直接作动能。',
          ],
          ['先看横轴为零对应什么情境。', '若 B 门无限接近 A 门，B 处速度会接近哪一个速度？'],
          String.raw`截距是 $h=0$ 时的 $v^2$。因此 $v_A^2=1\,\mathrm{m^2/s^2}$，初动能为 $0.20\,\mathrm J$。不能把通过 A 当作从静止释放。`
        ),
        ask(
          '在 0.80 m 的下降过程中，重力势能的减少量比动能的增加量多多少？',
          0.2,
          'J',
          '先算重力势能减少量，再减掉动能的增量。注意不要漏掉初动能。',
          [
            String.raw`$\Delta K=\tfrac12m(v_B^2-v_A^2)$。`,
            String.raw`图上两端的纵坐标之差为 $16-1$。比较 $\Delta K$ 与 $mgh$。`,
          ],
          String.raw`$mgh=3.2\,\mathrm J$，$\Delta K=\tfrac12\times0.40\times(16-1)=3.0\,\mathrm J$，差额为 $0.20\,\mathrm J$。仅凭一组数据还不能排除测量误差。`
        ),
        ask(
          '若多次测量已排除明显误差，差额全部来自阻力做功，求这段内按位移平均的阻力大小。',
          0.25,
          'N',
          '机械能的减少量等于克服阻力做的功。对应位移是 A 和 B 之间的距离。',
          ['设想一个恒定阻力，在相同距离内做同样多的负功。', String.raw`$\bar f\,h=mgh-\Delta K$。`],
          String.raw`$\bar f=0.20/0.80=0.25\,\mathrm N$。也可用图线斜率 $k=\Delta(v^2)/h$ 得 $\bar f=m(g-k/2)$，两种计算相互核验。`
        )
      ),
    }
  }

  {
    function polisher(x, y, s = 1) {
      return g(
        x,
        y,
        crisp(
          panel(-19, -54, 38, 20, 'slate') +
            rep(2, (j) => wheel(-10 + j * 20, -44, 6, 'slate')) +
            panel(-12, -38, 24, 16, 'azure') +
            r(-8, -35, 15, 8, ink) +
            rep(3, (j) => r(-6 + 5 * j, -34, 2, 5, '#74bec4')) +
            r(-6, -22, 12, 11, ink) +
            r(-4, -22, 5, 10, '#c3e3e3') +
            r(-2, -22, 1, 10, white) +
            panel(-11, -15, 22, 9, 'ochre') +
            r(-5, -7, 10, 4, '#492c26') +
            r(-2, -3, 4, 3, orange) +
            r(-1, -2, 2, 2, ivory)
        ),
        0,
        s
      )
    }
    function plate(y) {
      return crisp(
        panel(5, y, 350, 20, 'slate') +
          r(8, y + 2, 344, 9, '#69ada5') +
          r(8, y + 2, 344, 2, '#b7ebcf') +
          rep(13, (j) => r(17 + j * 26, y + 5, 12, 1, '#d2eee3') + r(24 + j * 26, y + 7, 8, 1, '#4e9c98')) +
          rep(11, (j) => r(21 + 31 * j, y + 13, 4, 2, ink) + r(22 + 31 * j, y + 13, 2, 1, ice))
      )
    }
    function fixed(done) {
      return pane(
        done
          ? '打磨头固定不动，摩擦力在头上不做功。板向右滑动，板受到向左的摩擦力。'
          : '打磨头被夹具固定。板由电动机带动，持续向右匀速运动。',
        coast(119) +
          rail(0, 27, 360, 12) +
          plate(113) +
          rep(5, (j) => pulley(34 + 72 * j, 146, 13)) +
          elevated(159) +
          polisher(158, 113, 1.48) +
          panel(116, 18, 84, 12, 'slate') +
          label(85, 72, '固定夹具', ink, 15) +
          arrow(205, 122, 311, 122, blue, 2.9) +
          label(272, 104, '板的速度', blue, 15) +
          (done
            ? arrow(161, 106, 212, 106, brick, 2.8) +
              arrow(155, 121, 104, 121, brick, 2.8) +
              label(229, 78, '头受摩擦力', brick, 14) +
              label(78, 102, '板受摩擦力', brick, 14)
            : '') +
          t(180, 208, done ? '头不动，板相对它在滑' : '打磨头对地位移为零', ink, 15),
        223
      )
    }
    const glide = ([i, j]) => {
      const u = 1 + i,
        a = (j + 1) / 2,
        at = Math.min(4, u / a)
      const left = u * at - (a * at * at) / 2,
        end = 8 * a - 4 * u,
        right = end + left
      return { u, a, at, end, left, right, heat: 3 * (left + right) }
    }
    function path(x, k, y, start, end, c) {
      const S = x + k * start,
        E = x + k * end
      return arrow(S, y, E, y, c, 2.4, 8) + dot(S, y, 2.4, c)
    }
    function polish(z, done) {
      const { u, a, at, end, left, right } = glide(z)
      const x = 152,
        k = 14,
        stop = x + k * end,
        pivot = x - k * left
      const { axes, trace, fill, point, X, Y } = graph({
        x1: 4,
        y1: 8,
        xt: [0, 1, 2, 3, 4],
        yt: [2, 4, 6, 8],
        top: 174,
        bottom: 268,
        header: 155,
        left: 45,
        right: 286,
      })
      return pane(
        `上图随板观察，头向左滑 ${fmt(left)} 米，随后向右滑 ${fmt(right)} 米。下图记录对地速度。`,
        horizon(62) +
          rail(0, 18, 360, 11) +
          plate(62) +
          r(x - 2, 62, 4, 18, ivory) +
          r(x - 1, 62, 2, 18, sun) +
          polisher(stop, 62) +
          r(pivot, 64, k * left, 4, honey) +
          r(pivot, 69, k * right, 3, '#006458') +
          path(x, k, 93, 0, -left, brick) +
          (right > 1e-8 ? path(x, k, 106, -left, end, teal) : '') +
          dash(x, 80, x, 116, ink) +
          t(x, 133, '0', ink, 15) +
          t(79, 133, '板上原标记', ink, 14) +
          t(267, 133, '随板看滑动', edge, 14) +
          fill(
            [
              [0, 0],
              [0, u],
              [at, u],
              [at, a * at],
            ],
            warm
          ) +
          (at < 4
            ? fill(
                [
                  [at, u],
                  [4, u],
                  [4, 4 * a],
                ],
                fog
              )
            : '') +
          axes +
          trace(
            [
              [0, u],
              [4, u],
            ],
            blue
          ) +
          trace(
            [
              [0, 0],
              [4, 4 * a],
            ],
            brick
          ) +
          (at < 4 || Math.abs(4 * a - u) < 1e-6 ? point(at, u) : '') +
          t(138, 155, '头对地', brick, 14) +
          t(224, 155, '板对地', blue, 14) +
          t(
            180,
            313,
            done ? '回到标记，两次相对滑动都发热' : '把两线之间的面积分段比较',
            done ? teal : ink,
            14
          ),
        325
      )
    }
    function scratch(i, done) {
      const { X, Y, trace, axes, point, fill } = graph({
        x1: 6,
        y0: -3,
        y1: 3,
        xt: [0, 3, 6],
        yt: [-3, 3],
        left: 46,
        right: 288,
        top: 115,
        bottom: 214,
        header: 92,
        yname: '头相对板的速度 (m/s)',
      })
      const x = 269,
        k = 41,
        z = x - k * 4.5
      return pane(
        '以板为参考，打磨头速度从负三米每秒均匀变到正三米每秒，中间经过一次零速度。',
        rail(0, 13, 360, 12) +
          plate(55) +
          polisher(x, 55, 0.89) +
          (done || i
            ? path(x, k, 46, 0, -4.5, brick) + path(x, k, 33, -4.5, 0, teal) + r(z, 57, x - z, 5, honey)
            : '') +
          (done || i
            ? fill(
                [
                  [0, 0],
                  [0, -3],
                  [3, 0],
                ],
                warm
              ) +
              (i
                ? fill(
                    [
                      [3, 0],
                      [6, 3],
                      [6, 0],
                    ],
                    fog
                  )
                : '')
            : '') +
          axes +
          trace(
            [
              [0, -3],
              [3, 0],
            ],
            brick
          ) +
          trace(
            [
              [3, 0],
              [6, 3],
            ],
            teal
          ) +
          point(3, 0) +
          (done || i ? label(X(1), Y(-0.8), '4.5 m', brick, 14) : '') +
          (i && done ? label(X(5), Y(0.7), '4.5 m', teal, 14) : '') +
          t(
            181,
            259,
            i
              ? done
                ? '同一处擦过两次，热量相加'
                : '发热要计入几次经过'
              : done
                ? '擦痕只覆盖一段 4.5 m 的区域'
                : '头相对板先向左，再向右',
            ink,
            14
          ),
        273
      )
    }
    function opposite(i, done) {
      const sign = i === 2 ? -1 : 1,
        k = 26,
        x = 119
      return pane(
        `只看一对滑动摩擦力。甲向右移动七米，乙向${sign === 1 ? '右' : '左'}移动三米。两者间滑动摩擦力大小为五牛。`,
        coast(136) +
          plate(125) +
          crate(181, 125, 48, 34, 'sand', '甲') +
          label(236, 141, '乙', ink, 15) +
          (i || done
            ? arrow(162, 101, 105, 101, brick, 2.8) +
              arrow(166, 136, 223, 136, brick, 2.8) +
              label(105, 84, '5 N', brick, 14) +
              label(261, 121, '5 N', brick, 14)
            : '') +
          arrow(x, 36, x + 7 * k, 36, teal, 2.8) +
          label(207, 25, '甲向右 7 m', teal, 15) +
          arrow(x, 173, x + 3 * k * sign, 173, blue, 2.8) +
          label(253, 179, sign === 1 ? '乙向右 3 m' : '乙向左 3 m', blue, 15) +
          dash(x, 45, x, 68, edge) +
          dash(x, 149, x, 181, edge) +
          (done && i
            ? dim(x + 3 * k * sign, 193, x + 7 * k, 193, brick) +
              label(
                (2 * x + 3 * k * sign + 7 * k) / 2,
                198,
                i === 2 ? '相对滑过 10 m' : '相对滑过 4 m',
                brick,
                14
              )
            : '') +
          t(
            180,
            225,
            [
              done ? '对甲做负功，对乙做正功' : '两个位移箭头按相同比例画出',
              done ? '合计做功 −20 J，发热 20 J' : '把两次功连同正负号相加',
              done ? '摩擦力对两者都做负功' : '反向运动，重新判断功的正负',
            ][i],
            ink,
            14
          ),
        241
      )
    }
    function motor(i, done) {
      if (i <= 1) {
        const { X, Y, axes, trace, fill, point } = graph({
          x1: 2,
          y1: 6,
          xt: [0, 1, 2],
          yt: [2, 4, 6],
          left: 53,
          right: 287,
          top: 136,
          bottom: 221,
          header: 112,
        })
        const until = i || done
        return pane(
          until
            ? '共速前，箱速从每秒六米降到每秒二米，带速始终每秒二米。'
            : '木箱向右冲上慢带，起始箱速为每秒六米，带速每秒二米。',
          coast(68) +
            belt(25, 58, 332, 24) +
            crate(88, 58, 42, 31, 'sand') +
            arrow(114, 38, 204, 38, teal, 2.9) +
            label(164, 25, '6 m/s', teal, 15) +
            arrow(230, 69, 260, 69, sun, 2.8) +
            label(276, 48, '2 m/s', blue, 15) +
            (until
              ? (i && done
                  ? fill(
                      [
                        [0, 2],
                        [0, 6],
                        [2, 2],
                      ],
                      warm
                    )
                  : '') +
                axes +
                trace(
                  [
                    [0, 2],
                    [2, 2],
                  ],
                  blue
                ) +
                trace(
                  [
                    [0, 6],
                    [2, 2],
                  ],
                  teal
                ) +
                point(2, 2) +
                (i && done ? label(X(0.56), Y(3), '4 m', brick, 14) : '')
              : arrow(186, 151, 131, 151, brick, 2.8) +
                label(154, 132, '4 N', brick, 15) +
                label(228, 157, '箱所受摩擦力', ink, 14) +
                label(179, 199, '质量 2 kg', ink, 16)) +
            t(
              180,
              270,
              i
                ? done
                  ? '两线之间是相对滑动的路程'
                  : '先比较两物体对地位移'
                : done
                  ? '箱在减速，直到与带同速'
                  : '箱比带快，箱受力向左',
              ink,
              14
            ),
          284
        )
      }
      if (i === 2)
        return pane(
          done
            ? '箱子损失的三十二焦动能中，十六焦成为内能，十六焦由电机回收。'
            : '箱子推着带向前，电机保持带速恒定。标出箱损失的能量与摩擦热。',
          coast(111) +
            belt(24, 87, 312, 28) +
            crate(122, 87, 44, 34, 'sand') +
            panel(295, 48, 48, 36, 'azure') +
            wheel(318, 66, 11, 'ochre') +
            arrow(128, 72, 74, 72, brick, 2.7) +
            label(61, 45, '箱受力', brick, 14) +
            arrow(127, 101, 181, 101, sun, 2.7) +
            label(223, 76, '带受摩擦力', brick, 14) +
            label(315, 34, '电机', blue, 15) +
            r(40, 145, 280, 12, teal) +
            t(180, 136, '箱的动能减少 32 J', teal, 14) +
            r(40, 181, 140, 12, honey) +
            r(180, 181, 140, 12, done ? sea : light) +
            t(109, 215, '发热 16 J', brick, 14) +
            t(250, 215, done ? '回收 16 J' : '其余能量', blue, 14) +
            t(180, 246, done ? '电机对传送带做负功' : '传送带匀速，动能不变', ink, 14),
          260
        )
      const q = graph({
        x1: 12,
        y1: 36,
        xt: done ? [0, 2, 6, 10, 12] : [0, 2, 6, 12],
        yt: [16, 36],
        top: 47,
        bottom: 190,
        yname: '发热量 (J)',
        xname: 'u (m/s)',
        right: 268,
      })
      return pane(
        done
          ? '发热量随带速变化，在带速为每秒二米和每秒十米时发热量都为十六焦。'
          : '改变带速，已知每秒二米时发热十六焦，每秒六米时不滑动。',
        q.axes +
          q.point(2, 16) +
          q.point(6, 0) +
          (done
            ? curve((v) => [q.X(v), q.Y((6 - v) ** 2)], 0, 12, teal, 2.8) +
              dash(q.X(10), q.Y(16), q.X(10), q.Y(0), brick) +
              q.point(10, 16) +
              label(q.X(2), q.Y(16) - 14, '带慢', brick, 14) +
              label(q.X(10), q.Y(16) - 14, '带快', brick, 14)
            : label(q.X(2) + 30, q.Y(16) - 9, '16 J', brick, 15) + label(227, 91, '改变带速', teal, 15)) +
          t(180, 231, done ? '相对速度大小相同，也可能方向相反' : '横轴是向右的带速', ink, 14),
        245
      )
    }

    islandMissions['P08-4'] = {
      title: '镜板研磨室',
      crew: 'belt',
      brief: '让打磨头回到板上原标记，又达到规定发热量。',
      intro:
        '反光镜板留下了一道划痕。板和打磨头各有一台电机。让打磨头沿原路研磨，回到板上的起始标记，校准接触面的发热量。',
      observe: site(
        '打磨头固定，接触面会不会发热',
        '先把打磨头固定在地面支架上，板由电机带动，向右匀速通过。接触面有滑动摩擦，耗散的机械能全部转化为内能。',
        (_, done) => fixed(done),
        pick(
          '以地面为参考，板对打磨头的摩擦力做功与接触面发热的情况怎样？',
          ['对打磨头不做功，接触面发热', '对打磨头不做功，接触面不发热', '对打磨头做正功，接触面发热'],
          [
            '打磨头没有位移，板却从它下方滑过。',
            '两物体间有无相对滑动？板的电机一直在克服什么力？',
            '做功取决于受力物体的位移。板向右走了，打磨头走了吗？',
          ],
          [
            '分开问。打磨头对地移动了多远？板从它下方滑过了多远？',
            '摩擦力对单个物体做功看该物体的位移。摩擦生热看两个接触面相对滑过的路程。',
          ],
          '打磨头对地不动，摩擦力对它的功为零。板向右滑动，受到向左的摩擦力。电机为维持匀速而做的功，最终转化为接触处的内能。'
        )
      ),
      operate: lab(
        '按擦痕校准两台电机',
        String.raw`打磨头从静止向右匀加速，板向右匀速。两台电机分别控制它们的对地运动，历时 $4\,\mathrm s$。头尖很窄，滑动摩擦力为 $3\,\mathrm N$，不考虑磨损。若出现共速，也只持续一瞬间。`,
        {
          goal: '4 s 末头尖正对板上原标记，且这段时间产生 12 J 热量。图上原标记的位置记作 0。',
          controls: [
            { name: '板对地速度', labels: ['1 m/s', '2 m/s', '3 m/s'] },
            { name: '头对地加速度', labels: ['0.5 m/s²', '1 m/s²', '1.5 m/s²', '2 m/s²'] },
          ],
          picture: polish,
          meters: (v) => {
            const { end, left, right } = glide(v)
            return [
              ['相对末位置', sign(end) + ' m'],
              ['向左擦过', fmt(left) + ' m'],
              ['向右擦过', fmt(right) + ' m'],
            ]
          },
          check: (v) => {
            const { end, right, heat } = glide(v)
            if (end < 0)
              return right < 1e-7
                ? '头始终没有追上板的速度。增大头的加速度，让它有时间往回擦。'
                : '末位置还在标记左边。头向右擦过的距离不够，再加快一些。'
            if (end > 0) return '头已越过标记。固定头的加速度，增大板的速度，或者让头加速慢些。'
            if (heat < 12)
              return '位置对上了，但往返距离太短。保持两条速度线的交点时刻，试着把两段距离都增大。'
            if (heat > 12) return '位置对上了，发热却太多。保持两段路程相等，再让两段都变短。'
            return true
          },
          hints: [
            '先比较两条速度线。头慢时向板的左侧擦，头快时向右侧擦。',
            String.raw`回到标记，需要两次路程相等。也可令 $\tfrac12at^2=v_\text{板}t$，这里 $t=4\,\mathrm s$。`,
            String.raw`往返产生的热量相加。总滑动路程应为 $12/3=4\,\mathrm m$，每次各滑多远？`,
          ],
          submit: '检查研磨效果',
          pass: '前 2 s 头向左擦过 2 m，后 2 s 向右擦回 2 m。板上相对位移为零，相对滑动路程共 4 m，发热 12 J。',
        }
      ),
      discover: site(
        '擦痕多长，头就只滑了多远吗',
        String.raw`改用另一块板，记录打磨头相对板的速度。$6\,\mathrm s$ 内相对速度从 $-3\,\mathrm{m/s}$ 均匀增至 $+3\,\mathrm{m/s}$。头尖宽度忽略，滑动摩擦力为 $2\,\mathrm N$。`,
        scratch,
        ask(
          '从板上看，留下的擦痕从最左到最右有多长？',
          4.5,
          'm',
          '要找板上被擦过的范围。来回都经过的同一段只量一次。',
          [
            '相对速度在第 3 s 末为零，头尖到达最左侧。',
            '前半段滑动路程是底为 3 s、高的大小为 3 m/s 的三角形面积。',
          ],
          String.raw`前三秒相对位移为 $-\tfrac12\times3\times3=-4.5\,\mathrm m$。后三秒又回到原处，只是沿同一段擦痕走回来。擦痕长 $4.5\,\mathrm m$。`
        ),
        ask(
          '这 6 s 内接触处产生多少热量？',
          18,
          'J',
          '同一段板被滑过两次。两次都在消耗机械能。',
          ['相对滑动路程是两块面积大小之和。', String.raw`$Q=f(s_\text{去}+s_\text{回})$。`],
          String.raw`总滑动路程为 $4.5+4.5=9\,\mathrm m$，故 $Q=2\times9=18\,\mathrm J$。相对位移为零，擦痕长 $4.5\,\mathrm m$，滑动路程却是 $9\,\mathrm m$。三者各有用途。`
        )
      ),
      derive: site(
        '把一对摩擦力做的功相加',
        '起初甲在乙的上面，两者都向右运动，甲始终比乙快。这段时间内甲对地向右移动 7 m，乙向右移动 3 m。滑动摩擦力大小为 5 N，耗散的机械能都转化为内能。',
        opposite,
        pick(
          '分别判断摩擦力对甲、乙做的功。',
          ['对甲做负功，对乙做正功', '对甲、乙都做负功', '一对力等大反向，做功之和为零'],
          [
            '甲相对乙向右滑，甲受到向左的摩擦力，乙受到向右的摩擦力。',
            '看乙受到的摩擦力和乙对地位移是否同向。',
            '力等大反向，但两个受力物体的位移不相同。',
          ],
          [
            '先站在乙上观察甲的相对运动，再判断甲受到的摩擦力方向。',
            '换回地面参考系，在两个物体上分别比较摩擦力与各自位移。',
          ],
          '甲受到向左的摩擦力，和甲的位移相反。乙受到向右的摩擦力，和乙的位移同向。判断摩擦力方向要看相对滑动，判断功的正负还要看受力物体的位移。'
        ),
        ask(
          '分别算出两次功再相加。由机械能的损失求发热量。',
          20,
          'J',
          '甲的摩擦力功为负，乙的为正。发热量取这两个功之和的相反数。',
          [
            String.raw`$W_\text{甲}=-5\times7\,\mathrm J$，$W_\text{乙}=+5\times3\,\mathrm J$。`,
            String.raw`提出公因数 $-5$，会留下两个位移之差。`,
          ],
          String.raw`两功之和为 $-35+15=-20\,\mathrm J$，转化为 $20\,\mathrm J$ 内能。这一段滑动方向不变，所以 $Q=-(W_\text{甲}+W_\text{乙})=f(x_\text{甲}-x_\text{乙})$。`
        ),
        ask(
          '若甲依旧向右移动 7 m，乙改为全程向左移动 3 m，滑动摩擦力不变。此时发热多少？',
          50,
          'J',
          '运动方向相反时，要带符号代入位移，或直接求两者相对滑过的距离。',
          ['现在两物体所受的摩擦力都与各自位移相反。', String.raw`向右为正，乙的位移为 $-3\,\mathrm m$。`],
          String.raw`相对滑过 $7-(-3)=10\,\mathrm m$，发热 $50\,\mathrm J$。总结为 $Q=fs_\text{相对}$。相对滑动若换向，应分段算路程再相加。`
        )
      ),
      guide: site(
        '快箱冲上慢带，电机能回收多少',
        String.raw`质量 $2\,\mathrm{kg}$ 的箱子以 $6\,\mathrm{m/s}$ 向右冲上足够长的水平带。带面向右匀速 $2\,\mathrm{m/s}$，滑动摩擦力为 $4\,\mathrm N$。电机可以回收机械能，忽略传动损耗。`,
        motor,
        ask(
          '从接触到箱子与带同速，需要多少时间？',
          2,
          's',
          '箱子先比带快，摩擦力使箱子减速。目标速度应取带速。',
          [String.raw`先用 $a=-f/m$，向右为正。`, '初末速度之差的大小是 4 m/s，除以加速度大小。'],
          String.raw`箱的加速度为 $-2\,\mathrm{m/s^2}$。令 $6-2t=2$，得 $t=2\,\mathrm s$。此后箱、带之间不再相对滑动。`
        ),
        ask(
          '共速前，接触处一共产生多少热量？',
          16,
          'J',
          '图中的两条速度线都以地面为参考。认出两条线夹出的面积表示什么。',
          ['箱子对地位移为 8 m。带面通过的长度要另算。', '相对滑动路程为两条速度线之间的三角形面积。'],
          String.raw`两条线的间距是相对速度大小，夹出的面积为 $\tfrac12\times2\times4=4\,\mathrm m$。所以 $Q=4\times4=16\,\mathrm J$。`
        ),
        pick(
          '仅考虑这次运箱对电机能量的影响，哪项正确？',
          ['电机回收 16 J', '电机另外输出 16 J', '电机回收 32 J'],
          [
            '箱对带的摩擦力向右，电机为维持带速需做负功。',
            '箱比带快，箱对带的摩擦力是在推动传送带还是阻碍它？',
            '箱子损失的动能中，还有一部分转化成内能。',
          ],
          [
            '在箱和带上分别画摩擦力。看带受到的摩擦力与带面位移是否同向。',
            '传送带动能不变。箱对带的摩擦力做多少正功，理想电机就回收多少能量。',
          ],
          String.raw`箱子在带上向右相对滑动，给带向右的力。该力做功 $4\times(2\times2)=16\,\mathrm J$。电机回收 $16\,\mathrm J$。核对箱初动能 $36\,\mathrm J$，等于末动能 $4\,\mathrm J$、热量 $16\,\mathrm J$ 与回收能量之和。`
        ),
        ask(
          '只改带速，仍向右匀速。还有另一种带速能让箱子滑到共速时也发热 16 J。求这种带速。',
          10,
          'm/s',
          '热量能确定相对滑动路程。初始相对速度的方向却可能相反。',
          [
            String.raw`设带速为 $u$，从初始相对速率 $|6-u|$ 到零，共速用时 $|6-u|/2$。`,
            String.raw`用相对速度图的三角形面积，$4=\tfrac12|6-u|\cdot|6-u|/2$。注意两个分支。`,
          ],
          String.raw`相对速度大小同为 $4\,\mathrm{m/s}$，因此 $|6-u|=4$。除原来的 $2\,\mathrm{m/s}$，还可取 $10\,\mathrm{m/s}$。后一种情况下带更快，箱子加速，电机会输出能量。仅凭热量不能判定摩擦力方向。`
        )
      ),
    }
  }

  {
    function returns(done) {
      return pane(
        done
          ? '两球初动量相同。乙球最后向上反弹，动量变化量比甲球大。'
          : '甲球落下不反弹，乙球从同样的向下速度开始碰撞并向上反弹。',
        coast(155) +
          rep(2, (j) => {
            const x = 87 + 178 * j
            return (
              panel(x - 62, 155, 124, 18, j ? 'slate' : 'jade') +
              label(x, 23, j ? '乙 · 反弹' : '甲 · 停住', ink, 15) +
              ball(x - 29, 57, 12, 'ochre') +
              arrow(x - 29, 72, x - 29, 123, blue, 2.9) +
              label(x - 45, 108, 'v', blue, 15) +
              (j
                ? ball(x + 26, 123, 12, 'ochre') + arrow(x + 26, 110, x + 26, 76, teal, 2.9)
                : ball(x + 26, 143, 12, 'ochre') + label(x + 26, 112, '0', ink, 16)) +
              (done
                ? arrow(x, 143, x, 143 - 51 - j * 34, brick, 3.1) + label(x + 7, 43, 'Δp', brick, 15)
                : '')
            )
          }) +
          t(180, 199, done ? '红箭头表示动量变化量' : '两球碰撞前的速度相同', ink, 15) +
          t(180, 222, done ? '反弹还要获得向上的动量' : '只比较接触这段时间', edge, 14),
        235
      )
    }
    // F(t) is a symmetric upward triangle, gravity is a separate force.
    // Its centroid is at T/2, so displacement = average of endpoint
    // velocities times duration, even though acceleration is variable.
    const impulse = ([i, j]) => {
      const peak = [60, 80, 90, 120][i],
        T = [0.2, 0.25, 0.4, 0.5][j]
      const coil = (peak * T) / 2,
        gravity = -20 * T,
        v = -4 + (coil + gravity) / 2
      return { peak, T, coil, gravity, v, y: ((v - 4) * T) / 2 }
    }
    function elevator(z, done) {
      const { peak, T, v, y } = impulse(z),
        start = 92,
        end = start - 56 * y
      const q = graph({
        x1: 0.5,
        y1: 120,
        xt: [...new Set([0, T, 0.5])],
        yt: [20, peak],
        left: 165,
        right: 303,
        top: 59,
        bottom: 192,
        header: 30,
        yname: '电磁力 (N)',
      })
      const car = (h) =>
        panel(30, h - 14, 54, 29, 'slate') +
        crate(57, h + 10, 31, 20, 'ochre') +
        rep(
          2,
          (j) => r(31 + 46 * j, h - 8, 6, 15, '#153b42') + r(32 + 46 * j, h - 7, 4, 13, done ? mint : sun)
        )
      return pane(
        `竖直导轨中，灰色虚影是开始位置。电磁力峰值 ${peak} 牛，历时 ${T} 秒。脉冲结束时速度 ${sign(v)} 米每秒。`,
        r(0, 0, 124, 233, '#143844') +
          rep(2, (j) => {
            const x = 9 + j * 79
            return (
              panel(x, 7, 17, 217, 'slate') +
              rep(
                9,
                (n) =>
                  panel(x - 1, 12 + 23 * n, 19, 16, 'azure') +
                  r(x + j * 8, 15 + 23 * n, 8, 9, Math.abs(19 + 23 * n - end) < 42 ? mint : gray)
              )
            )
          }) +
          rep(11, (j) => r(107, 13 + j * 20, 8, 2, light)) +
          tint(0.32, car(start)) +
          dash(25, start, 112, start, light) +
          car(end) +
          (Math.abs(v) > 1e-7 ? arrow(75, end, 75, end - 8 * v, ivory, 2.8) : '') +
          q.fill(
            [
              [0, 0],
              [T / 2, peak],
              [T, 0],
            ],
            fog
          ) +
          q.axes +
          q.trace(
            [
              [0, 0],
              [T / 2, peak],
              [T, 0],
            ],
            teal,
            2.8
          ) +
          q.point(T / 2, peak, teal) +
          q.trace(
            [
              [0, 20],
              [0.5, 20],
            ],
            brick,
            1.8,
            '5 3'
          ) +
          label(255, 158, '重力大小', brick, 14) +
          t(
            180,
            257,
            done ? '峰值合力 60 N，结束时向上 1 m/s' : '虚影是起点，实图是脉冲结束时',
            done ? teal : ink,
            14
          ),
        271
      )
    }
    function equalArea(_, done) {
      const q = graph({
        x1: 0.5,
        y1: 80,
        xt: [0, 0.25, 0.5],
        yt: [20, 40, 80],
        left: 48,
        right: 288,
        top: 47,
        bottom: 171,
        yname: '电磁力 (N)',
      })
      return pane(
        done
          ? '电磁力冲量相等。甲耗时短，重力向下的冲量较小。'
          : '电磁力脉冲甲峰值八十牛，历时零点二五秒。乙峰值四十牛，历时零点五秒。',
        (done
          ? q.fill(
              [
                [0, 0],
                [0.5, 0],
                [0.5, 20],
                [0, 20],
              ],
              warm
            ) +
            q.fill(
              [
                [0, 0],
                [0.25, 0],
                [0.25, 20],
                [0, 20],
              ],
              '#f8ccaa'
            )
          : '') +
          q.axes +
          q.trace(
            [
              [0, 0],
              [0.125, 80],
              [0.25, 0],
            ],
            teal
          ) +
          q.trace(
            [
              [0, 0],
              [0.25, 40],
              [0.5, 0],
            ],
            blue
          ) +
          label(91, 51, '甲', teal, 15) +
          label(189, 97, '乙', blue, 15) +
          (done
            ? q.trace(
                [
                  [0, 20],
                  [0.5, 20],
                ],
                brick,
                1.9,
                '5 3'
              ) + label(251, 134, '重力大小', brick, 14)
            : '') +
          t(180, 222, done ? '两个重力冲量大小相差 5 N·s' : '比较各自脉冲持续时间里的合冲量', ink, 14),
        236
      )
    }
    function reversal(i, done) {
      if (!i)
        return pane(
          done
            ? '用末动量减去初动量。恒定合力乘以时间等于动量变化量。'
            : '第一秒合力向右，初速度向左，末速度向右。',
          coast(120) +
            rail(0, 120, 360, 12) +
            cart(66, 120, 'ochre') +
            cart(280, 120, 'azure') +
            arrow(280, 62, 200, 62, blue, 2.8) +
            label(240, 47, 'v₁', blue, 16) +
            arrow(66, 62, 106, 62, blue, 2.8) +
            label(86, 47, 'v₂', blue, 16) +
            arrow(131, 99, 197, 99, brick, 2.7) +
            label(165, 79, '合力 F', brick, 14) +
            t(180, 164, '第一段 · 经历 Δt', ink, 15) +
            t(180, 196, done ? 'F Δt = mv₂ − mv₁' : 'v₂ − v₁ = a Δt', done ? teal : ink, 16),
          211
        )
      const q = graph({
        x1: 3,
        y0: -1,
        y1: 3,
        xt: [0, 1, 2, 3],
        yt: [-1, 1, 3],
        top: 48,
        bottom: 171,
        yname: 'F (N)',
      })
      return pane(
        done && i === 2
          ? '两段末动量分别为+1、−1 千克米每秒，过程中发生两次转向。'
          : '第一秒合力为正三牛，后两秒为负一牛。正方向向右。',
        (done || i === 2
          ? q.fill(
              [
                [0, 0],
                [0, 3],
                [1, 3],
                [1, 0],
              ],
              fog
            )
          : '') +
          (i === 2 && done
            ? q.fill(
                [
                  [1, 0],
                  [1, -1],
                  [3, -1],
                  [3, 0],
                ],
                warm
              )
            : '') +
          q.axes +
          q.trace(
            [
              [0, 3],
              [1, 3],
            ],
            teal
          ) +
          q.trace(
            [
              [1, -1],
              [3, -1],
            ],
            brick
          ) +
          (done || i === 2 ? label(q.X(0.5), 95, '+3 N·s', teal, 14) : '') +
          (i === 2 && done
            ? label(q.X(2), 163, '−2 N·s', brick, 14) +
              label(204, 50, '动量符号', ink, 14) +
              label(205, 78, '−  →  +  →  −', ink, 15)
            : '') +
          t(
            180,
            222,
            i === 1
              ? done
                ? '初动量 −2，加上冲量后变为 +1'
                : '先确定初动量的符号'
              : done
                ? '动量过零且变号，方向随之改变'
                : '合力改变方向，速度会立刻换向吗',
            ink,
            14
          ),
        237
      )
    }
    function vane(i, done) {
      const x = 186,
        y = 113,
        R = 48,
        pt = xy(x, y, R, -30),
        L = i === 3 && done ? 98 : 49
      const [a, b] = pt,
        u = a - 0.5 * L,
        v = b - (L * Math.sqrt(3)) / 2
      const jet = (color, w) =>
        l(55, y + R, x, y + R, color, w) +
        arc(x, y, R, 90, -30, color, w) +
        l(a, b, a - 33, b - 33 * Math.sqrt(3), color, w)
      return pane(
        [
          '水流经固定弯槽改变方向，入射流量由横截面和流速决定。',
          '出水速度与向右水平线夹角为 120 度。',
          '进出弯槽的水流水平分速度方向相反。',
          '喷水截面不变，考察加倍流速后的冲击。',
        ][i],
        coast(188) +
          pier(0, 188, 360, 14) +
          panel(223, 140, 17, 49, 'slate') +
          panel(212, 179, 47, 11, 'slate') +
          arc(x, y, R + 11, 93, -32, ink, 9) +
          arc(x, y, R + 11, 93, -32, '#588585', 4) +
          jet('#78c6d7', 14) +
          jet('#bcf2f4', 7) +
          panel(3, 137, 61, 49, 'azure') +
          panel(56, 145, 16, 32, 'slate') +
          wheel(28, 161, 14, 'slate') +
          arrow(85, 161, 85 + L, 161, blue, 3) +
          arrow(a, b, u, v, blue, 2.9) +
          (i
            ? dash(a, b, 303, b, edge) + arc(a, b, 28, -120, 0, edge, 1.7) + label(279, 66, '120°', ink, 15)
            : label(89, 115, '4 cm²', teal, 15)) +
          (i === 1 && done
            ? dash(u, v, u, b, teal) + arrow(a, b, u, b, teal, 2.9) + label(167, 96, '−5 m/s', teal, 15)
            : '') +
          (i === 2 && done
            ? arrow(244, 128, 311, 128, brick, 2.9) + label(289, 115, '60 N', brick, 15)
            : '') +
          label(116, 143, i === 3 && done ? '20 m/s' : '10 m/s', blue, 15) +
          label(
            89,
            40,
            [
              done ? '4 kg/s' : '每秒质量 ?',
              done ? '水平分量向左' : '看水平分量',
              done ? '水推弯槽向右' : '水流减小了什么',
              done ? '力增至四倍' : '流速加倍',
            ][i],
            ink,
            14
          ) +
          t(
            180,
            226,
            [
              '取一秒内通过喷口的一段水柱',
              '出水速率不变，方向改变',
              '先求弯槽对水的力，再取反向',
              '同时检查每秒质量与速度变化量',
            ][i],
            ink,
            14
          ),
        240
      )
    }

    islandMissions['P14-1'] = {
      title: '磁刹竖井',
      crew: 'cell',
      brief: '调制动脉冲，让下行的急救箱反向提升。',
      intro: '急救箱正沿导轨下落。用电磁制动器让它转向，送回上方的接收架。瓶装药品经不起过大的瞬时合力。',
      observe: site(
        '停住和反弹，谁的动量改变更多',
        '两球质量相同，落到地垫前速度相同。甲球接触后停住，乙球反弹向上。只看接触阶段。',
        (_, done) => returns(done),
        pick(
          '哪颗球所受的合冲量更大？比较大小。',
          ['乙球', '甲球', '一样大'],
          [
            '反弹还得产生向上的动量。',
            '先想两者都从向下的速度减到零，哪一个还需要继续改变速度？',
            '两球的初动量相同，末动量却不同。',
          ],
          ['取向上为正，落下时的动量为负。', '合冲量等于末动量减去初动量。比较从负值到零和从负值到正值。'],
          String.raw`若入射速率为 $v$，反弹速率为 $u$，甲的动量从 $-mv$ 变为零，乙的动量从 $-mv$ 变为 $mu$。合冲量依次为 $mv$ 和 $m(v+u)$，都向上。`
        )
      ),
      operate: lab(
        '调节制动电磁铁',
        String.raw`急救箱质量 $2\,\mathrm{kg}$，开始以 $4\,\mathrm{m/s}$ 向下运动。电磁铁施加竖直向上的三角形力脉冲。只考虑此力和重力，取向上为正，$g=10\,\mathrm{m/s^2}$。`,
        {
          goal: '脉冲结束时箱子恰好以 1 m/s 向上运动。全程合力大小不得超过 65 N。',
          controls: [
            { name: '电磁力峰值', labels: ['60 N', '80 N', '90 N', '120 N'] },
            { name: '脉冲总时长', labels: ['0.20 s', '0.25 s', '0.40 s', '0.50 s'] },
          ],
          picture: elevator,
          meters: (z) => {
            const { coil, gravity, v } = impulse(z)
            return [
              ['电磁力冲量', fmt(coil) + ' N·s'],
              ['重力冲量', fmt(gravity) + ' N·s'],
              ['末速度', sign(v) + ' m/s'],
            ]
          },
          check: (z) => {
            const { peak, v } = impulse(z)
            if (peak - 20 > 65)
              return '电磁力达到峰值时，减掉重力后合力仍超限。把脉冲调低，再用时间补足冲量。'
            if (v < 0) return '还在下落。电磁力冲量先要抵消重力冲量，剩下的才用来改变动量。'
            if (v === 0) return '箱子在结束时恰好停住。还需要一段向上的动量变化，才能向上运动。'
            if (v < 1) return '已向上运动，速度略小。增加净冲量，再检查峰值限制。'
            if (v > 1) return '向上速度过大。缩短作用时间或降低电磁力峰值试试。'
            return true
          },
          hints: [
            '三角形面积是电磁力冲量。重力在整个脉冲期间一直向下。',
            String.raw`目标合冲量为 $m[v_\text{末}-(-4)]$。开始和结束时合力向下，大小等于重力。`,
            String.raw`检查 $\tfrac12 F_\text{峰}T-mgT=\Delta p$，同时满足 $F_\text{峰}-mg\le65\,\mathrm N$。`,
          ],
          submit: '试运行制动器',
          pass: '电磁力冲量 20 N·s，重力冲量 −10 N·s。合冲量 +10 N·s，使速度从 −4 m/s 变到 +1 m/s。峰值合力只有 60 N。',
        }
      ),
      discover: site(
        '电磁力的冲量相同，末速度呢',
        '同一只 2 kg 的箱子以同样的初速度下落。甲、乙两个三角形脉冲面积相同，甲只持续 0.25 s，乙持续 0.50 s。箱子重 20 N。',
        equalArea,
        pick(
          '向上为正。比较各自脉冲刚结束时的速度数值，哪一个更大？',
          ['甲更大', '乙更大', '相同'],
          [
            '甲的重力冲量绝对值更小。',
            '乙持续得久，额外累积的重力冲量指向哪里？',
            '两个三角形只记录了电磁力。脉冲期间的合力还包含哪一项？',
          ],
          [
            '在各自的脉冲宽度内，想象画一个高为 20 N 的矩形。',
            '把重力的矩形面积从电磁力的三角形面积中减去，比较净结果。',
          ],
          String.raw`电磁力冲量同为 $10\,\mathrm{N\cdot s}$。重力冲量分别是 $-5$ 和 $-10\,\mathrm{N\cdot s}$，所以甲的末速度比乙大 $5/2=2.5\,\mathrm{m/s}$。这里比较的是带正负号的速度。`
        )
      ),
      derive: site(
        '从牛顿第二定律推出合冲量',
        String.raw`在水平轨道上取向右为正。质量 $0.5\,\mathrm{kg}$ 的小车初速度为 $-4\,\mathrm{m/s}$。前 $1\,\mathrm s$ 合力为 $+3\,\mathrm N$，接下来 $2\,\mathrm s$ 合力为 $-1\,\mathrm N$。`,
        reversal,
        pick(
          '在合力恒定的一段时间内，把速度变化量乘上质量，会得到哪个式子？',
          [
            String.raw`$m(v_2-v_1)=F_\text{合}\Delta t$`,
            String.raw`$m(|v_2|-|v_1|)=F_\text{合}\Delta t$ 总成立`,
            String.raw`$m(v_2-v_1)=F_\text{合}\Delta x$`,
          ],
          [
            '速度变化量等于加速度乘时间。',
            '若以原速率反弹，只取速率就会误算为零。',
            '力和位移相乘得到功。现在需要的是力对时间的累积。',
          ],
          [String.raw`在 $v_2-v_1=a\Delta t$ 两边乘质量。`, String.raw`用 $F_\text{合}=ma$ 代换。`],
          String.raw`定义动量 $p=mv$，恒力冲量 $I=F\Delta t$。于是 $I_\text{合}=p_2-p_1$。分段相加时，中间各项消去，所以变力的合冲量可由合力对时间图线下的有向面积求出。`
        ),
        ask(
          '第 1 s 末，小车的动量是多少？保留正负号。',
          1,
          'kg·m/s',
          '动量先乘质量，并保留初速度的负号，再加上第一段的合冲量。',
          [String.raw`$p_0=0.5\times(-4)\,\mathrm{kg\cdot m/s}$。`, '第一秒合冲量是正值，大小为 3 N·s。'],
          String.raw`$p_1=-2+3=+1\,\mathrm{kg\cdot m/s}$。动量已变为正，说明小车在第一段就从向左运动改成向右运动。`
        ),
        pick(
          '从开始到第 3 s 末，小车一共转向几次？',
          ['两次', '一次', '没有转向'],
          [
            '两段内的动量各过零并变号一次。',
            '力只变了一次方向，动量却不一定只变一次方向。',
            '仅比较初末方向会漏掉中间的转向。',
          ],
          ['第一段末动量已为正。再算第二段的冲量。', '把 0、1、3 s 三个时刻的动量带符号写在一行。'],
          String.raw`后两秒合冲量为 $-2\,\mathrm{N\cdot s}$，末动量为 $-1\,\mathrm{kg\cdot m/s}$。动量依次从负值到正值再回负值，两段内各转向一次。`
        )
      ),
      guide: site(
        '水流在弯槽中转向',
        String.raw`水平水射流以 $10\,\mathrm{m/s}$ 向右进入固定的光滑弯槽，离开时速度与向右方向成 $120^\circ$，速率不变。喷口面积 $4\,\mathrm{cm^2}$，水的密度 $1000\,\mathrm{kg/m^3}$。流动稳定，忽略重力在转弯时的影响。`,
        vane,
        ask(
          '每秒通过喷口的水有多少千克？',
          4,
          'kg/s',
          '把一秒内的水想成一段水柱。横截面积要换成平方米。',
          [
            '一秒长的水柱长 10 m。截面面积乘长度得到体积。',
            String.raw`$4\,\mathrm{cm^2}=4\times10^{-4}\,\mathrm{m^2}$，质量流量为 $\rho Sv$。`,
          ],
          String.raw`时间 $\Delta t$ 内水柱长 $v\Delta t$，质量 $\Delta m=\rho Sv\Delta t$。所以 $\Delta m/\Delta t=4\,\mathrm{kg/s}$。`
        ),
        ask(
          '向右为正，水离开弯槽时的水平分速度是多少？',
          -5,
          'm/s',
          '速度指向左上方。求水平投影时保留负号。',
          ['夹角从水平向右量起，可直接乘余弦。', String.raw`$\cos120^\circ=-1/2$。`],
          String.raw`$v_{x2}=10\cos120^\circ=-5\,\mathrm{m/s}$。虽然速率不变，水平分速度从 $+10$ 变到了 $-5$。`
        ),
        ask(
          '求水对弯槽的平均水平作用力。向右为正。',
          60,
          'N',
          '用动量定理先求弯槽对水的力，题目要的是它的反作用力。',
          [
            '每秒 4 kg 水通过。用每秒质量乘水平速度变化量。',
            String.raw`$F_{\text{槽对水},x}=4(-5-10)\,\mathrm N$。最后交换施力物体和受力物体。`,
          ],
          '弯槽对水施加向左 60 N 的平均水平力。由牛顿第三定律，水对弯槽的平均水平力为 +60 N。'
        ),
        pick(
          '保持喷口面积和转弯角度不变，将入射速率加倍。出水速率仍与入射相同，水平作用力变成几倍？',
          ['4 倍', '2 倍', '8 倍'],
          [
            '每秒流过的水更多，每千克水动量的改变量也更大。',
            '除了速度变化量，每秒通过的质量有没有变化？',
            '动量对速度是一次关系。找出两个各随速率增大的因子。',
          ],
          [String.raw`质量流量为 $\rho Sv$。`, String.raw`另一个因子为 $v(1-\cos120^\circ)$。`],
          String.raw`$F_x=\rho Sv^2(1-\cos120^\circ)$。两个速率因子各变成两倍，故作用力变成四倍。若题目另给恒定的质量流量，比例关系就会不同。`
        )
      ),
    }
  }

  {
    function contact(_, done) {
      return pane(
        done ? '作用与反作用同步，冲量等大反向。' : '质量不同的两辆货车相撞，接触时间相同。',
        coast(135) +
          elevated(135) +
          carrier(137, 135, 4, 'azure', 1.3) +
          carrier(223, 135, 1, 'ochre', 1.3) +
          label(133, 35, '甲 · 重载', blue, 16) +
          label(229, 35, '乙 · 轻载', rust, 16) +
          (done
            ? arrow(174, 70, 92, 70, brick, 3.2) +
              arrow(186, 70, 268, 70, brick, 3.2) +
              t(180, 189, 'I 甲 = − I 乙', brick, 17)
            : arrow(63, 110, 91, 110, blue, 3) +
              arrow(308, 110, 272, 110, blue, 3) +
              t(180, 189, '只比较碰撞期间两车相互作用的冲量', ink, 14)),
        207
      )
    }
    const impact = ([i, j]) => {
      const a = i + 1,
        b = 6 - a,
        s = [0, 2, 3, 6][j],
        p0 = 4 * a - 2 * b
      const u = (p0 - b * s) / 6,
        v = (p0 + a * s) / 6
      return { a, b, s, p0, u, v, loss: (16 * a + 4 * b - a * u * u - b * v * v) / 2 }
    }
    function dispatch(z, done) {
      const { a, b, u, v, s } = impact(z)
      return pane(
        `甲车 ${a} 千克，乙车 ${b} 千克。碰后速度分别为 ${fmt(u)} 和 ${fmt(v)} 米每秒。`,
        coast(202) +
          pairShot(85, 95, 265, 4, -2, a, b, '初') +
          pairShot(190, 145 + 11 * u, 215 + 11 * v, u, v, a, b, '末', !s) +
          t(87, 228, '甲 · ' + a + ' kg', blue, 15) +
          t(270, 228, '乙 · ' + b + ' kg', rust, 15) +
          t(
            180,
            253,
            done ? '乙车驶向右站，甲车恰好停住' : '上图碰前，下图碰后 · 箭头只示方向',
            done ? teal : ink,
            14
          ),
        269
      )
    }
    function options(_, done) {
      const rows = [
        [2, 0],
        [-3, 5],
        [0, 2],
      ]
      return pane(
        done
          ? '甲记录中后车仍追前车。乙记录总动能增加。丙记录可行。'
          : '同一场碰撞的三套读数，左车蓝色，右车黄色。单位米每秒。',
        t(180, 22, '碰后速度候选值 (m/s)', ink, 15) +
          rep(3, (i) => {
            const y = 87 + 68 * i
            return (
              r(8, y - 52, 344, 57, i % 2 ? '#e5f1ef' : '#eff6f2') +
              rail(52, y, 238, 7) +
              carrier(94, y, 1, 'azure', 0.72) +
              carrier(197, y, 1, 'ochre', 0.72) +
              t(27, y - 18, '甲乙丙'[i], ink, 16) +
              rows[i]
                .map((v, j) => {
                  const x = j ? 197 : 94
                  return (
                    (v
                      ? arrow(x, y - 33, x + v * 9, y - 33, blue, 2.6)
                      : l(x - 4, y - 33, x + 4, y - 33, ink, 2)) + t(x - 11, y - 39, sign(v), ink, 14)
                  )
                })
                .join('') +
              t(
                301,
                y - 17,
                done ? ['仍在靠拢', '动能增加', '可以分开'][i] : '可行吗',
                done ? (i === 2 ? teal : brick) : edge,
                14
              )
            )
          }),
        238
      )
    }
    function inelastic(i, done) {
      const q = graph({
        x1: 2,
        y0: -1,
        y1: 1,
        xt: [],
        yt: [],
        xname: 't',
        yname: 'F',
        left: 54,
        right: 311,
        top: 40,
        bottom: 185,
      })
      if (i === 0)
        return pane(
          done ? '碰撞中两个内力冲量相加为零。' : '蓝线是乙受甲的力，红线是甲受乙的力。曲线为示意。',
          (done
            ? q.fill(
                [
                  [0, 0],
                  [1, 1],
                  [2, 0],
                ],
                fog
              ) +
              q.fill(
                [
                  [0, 0],
                  [1, -1],
                  [2, 0],
                ],
                warm
              )
            : '') +
            q.axes +
            q.trace(
              [
                [0, 0],
                [1, 1],
                [2, 0],
              ],
              blue,
              2.8
            ) +
            q.trace(
              [
                [0, 0],
                [1, -1],
                [2, 0],
              ],
              brick,
              2.8
            ) +
            label(96, 49, '乙受力', blue, 14) +
            label(96, 183, '甲受力', brick, 14) +
            (done ? label(181, 88, '+I', blue, 17) + label(181, 150, '−I', brick, 17) : '') +
            t(180, 224, done ? '两块有向面积之和为零' : '同一接触时间内的力 · 图线示意', ink, 14),
          239
        )
      const answer = i === 1 ? 2 : 1
      return pane(
        i === 1 ? '碰前迎面，碰后粘在一起。' : '碰后两车并未粘住，记录显示甲以一米每秒向右运动。',
        coast(208) +
          pairShot(84, 87, 273, 3, -1, 3, 1, '初') +
          label(82, 116, '甲 · 3 kg', blue, 14) +
          label(278, 116, '乙 · 1 kg', rust, 14) +
          rail(0, 200, 360, 8) +
          carrier(i === 1 ? 145 : 108, 200, 3, 'azure') +
          carrier(i === 1 ? 215 : 252, 200, 1, 'ochre') +
          (i === 1
            ? panel(174, 182, 12, 13, 'jade') +
              (done
                ? arrow(215, 146, 215 + 14 * answer, 146, blue, 3) + label(147, 151, '+2 m/s', blue, 15)
                : label(180, 149, '共同速度 ?', ink, 14))
            : arrow(108, 150, 122, 150, blue, 3) +
              label(82, 153, '+1', blue, 15) +
              (done
                ? arrow(252, 150, 322, 150, blue, 3) + label(234, 153, '+5', blue, 15)
                : label(252, 149, '?', ink, 16))) +
          t(180, 238, i === 1 ? '锁扣闭合' : '锁扣打开 · 速度单位 m/s', ink, 14),
        253
      )
    }
    function detector(i, done) {
      const gate = (x, side) => {
        const w = 17
        return (
          panel(x - w, 54, 2 * w, 65, 'slate') +
          panel(x - w + 5, 60, 2 * w - 10, 51, 'azure') +
          r(x - 5, 64, 10, 42, ink) +
          r(x - 3, 66, 6, 38, side ? sun : '#b1ece3') +
          panel(x - w - 2, 110, 2 * w + 4, 9, 'slate')
        )
      }
      const result = i > 1 || (i === 1 && done)
      return pane(
        [
          '挡光片宽十二毫米，碰后甲向左通过光电门。',
          '乙碰后向右通过光电门，挡光时间待测。',
          '以两门测得的碰前、碰后速度比较总动能。',
          '若整条轨道变为斜轨，测量跨过滑行与碰撞。',
        ][i],
        coast(125) +
          (i === 3
            ? g(
                180,
                66,
                rail(-165, 36, 165, 8) +
                  carrier(-10, 36, 2, 'azure') +
                  carrier(56, 36, 4, 'ochre') +
                  (done ? arrow(40, -12, 106, -12, brick, 3) : ''),
                11
              )
            : rail(0, 119, 360, 8) +
              gate(46, false) +
              gate(314, true) +
              carrier(119, 119, 2, 'azure') +
              carrier(241, 119, 4, 'ochre') +
              r(110, 70, 18, 13, ink) +
              r(232, 70, 18, 13, ink) +
              arrow(118, 54, 74, 54, blue, 2.8) +
              arrow(242, 54, 286, 54, blue, 2.8)) +
          label(180, 27, i === 3 ? '改为斜轨，增大两门间距' : '碰后 · 两车分别通过左右光电门', ink, 14) +
          (i === 3
            ? t(180, 161, '单次碰撞很短，两门间滑行较久', ink, 14) +
              t(
                180,
                193,
                done ? '沿轨道重力分量的冲量可能不可忽略' : '哪一段的外力冲量可能较大？',
                done ? brick : ink,
                14
              )
            : rep(2, (j) => {
                const x = 14 + j * 180,
                  active = !j || result,
                  L = j ? 60 : 120,
                  c = j ? rust : blue
                return (
                  t(x + 76, 151, j ? (result ? '乙 · 30 ms' : '乙 · ?') : '甲 · 60 ms', c, 15) +
                  (active
                    ? p(`M${x} 165h14v24h${L}v-24H${x + 150}`, c, 2.6)
                    : dash(x, 165, x + 150, 165, edge)) +
                  t(
                    x + 77,
                    218,
                    j ? (result ? '+0.4 m/s' : '待推断') : i || done ? '−0.2 m/s' : '向左为负',
                    c,
                    15
                  )
                )
              })) +
          (i === 2 && done ? t(180, 245, '总动能 0.162 J → 0.036 J', brick, 15) : ''),
        i === 3 ? 212 : i === 2 ? 262 : 233
      )
    }

    islandMissions['P14-2'] = {
      title: '对接编组场',
      crew: 'belt',
      brief: '分配车重并调整缓冲器，把乙车送上右侧支线。',
      intro: '两辆运货车将正面碰撞。提前分配载荷，选好缓冲器，让从右侧驶来的乙车折返，同时防止甲车倒滑回库。',
      observe: site(
        '轻车和重车迎面相撞',
        '甲车比乙车重得多，两车沿同一轨道迎面相撞。只比较接触过程中两车给对方的冲量。',
        contact,
        pick(
          '哪辆车受到对方的冲量更大？',
          ['大小相等', '甲车', '乙车'],
          [
            '接触力每一刻都等大反向，作用时间也相同。',
            '重车的质量较大，能说明它受到的力更大吗？',
            '轻车速度通常改变得更多。还要乘上哪个量才能比较动量变化？',
          ],
          ['回忆作用力和反作用力。', '把两车的接触力分别对同一段时间累加。'],
          String.raw`每一小段时间，两车的接触力都等大反向。累加得到 $I_\text{甲}=-I_\text{乙}$。质量不同会造成速度变化量大小不同。`
        )
      ),
      operate: lab(
        '调车载荷和缓冲器',
        String.raw`左车甲以 $+4\,\mathrm{m/s}$、右车乙以 $-2\,\mathrm{m/s}$ 入场。向右为正，总质量 $6\,\mathrm{kg}$，忽略水平外力。缓冲器决定碰后分离速率 $s=v_\text{乙}^\prime-v_\text{甲}^\prime$，零表示锁在一起。`,
        {
          goal: '两车要分开。乙车向右恰以 2 m/s 返回，甲车不得向左倒退，允许停住。',
          controls: [
            { name: '质量分配 · 甲 / 乙', labels: ['1 / 5 kg', '2 / 4 kg', '3 / 3 kg', '4 / 2 kg'] },
            { name: '碰后分离速率', labels: ['0 · 锁紧', '2 m/s', '3 m/s', '6 m/s'] },
          ],
          picture: dispatch,
          meters: (z) => {
            const { p0, loss } = impact(z)
            return [
              ['初总动量', sign(p0) + ' kg·m/s'],
              ['损失动能', fmt(loss) + ' J'],
            ]
          },
          check: (z) => {
            const { s, u, v } = impact(z)
            if (!s) return '锁紧后两车始终共速。要让乙车单独驶上支线，就要选非零的分离速率。'
            if (u < 0) return '甲车已被弹回。把一部分质量移到甲车，或者降低缓冲器的分离速率。'
            if (v > 2) return '乙车返回太快。减小分离速率，或把部分质量移给乙车，看看总动量怎样改变。'
            return true
          },
          hints: [
            '碰前甲在左、乙在右。碰后甲可以停住，也可以缓慢向右。',
            String.raw`若 $v_\text{乙}^\prime=2\,\mathrm{m/s}$ 且甲不倒退，$s$ 的上限是多少？`,
            String.raw`把 $v_\text{甲}^\prime=2-s$ 代入 $4m_\text{甲}-2m_\text{乙}=m_\text{甲}v_\text{甲}^\prime+2m_\text{乙}$。`,
          ],
          submit: '试验缓冲器',
          pass: '甲、乙各 3 kg。初总动量为 +6 kg·m/s。甲停住，乙带走全部动量。总动能从 30 J 减到 6 J，减少的 24 J 转化为内能等。',
        }
      ),
      discover: site(
        '筛查三组碰后读数',
        '另有两辆各 1 kg 的车迎面相撞，左车和右车的初速度分别为 +4、−2 m/s。忽略水平外力，碰撞无额外能量释放。图中每行左、右两数是碰后速度。',
        options,
        pick(
          '三组读数的总动量都对。哪一组还同时满足其他条件？',
          ['丙', '甲', '乙'],
          [
            '总动能降低，右车确实能离开左车。',
            '左车仍比右车快，能是碰撞已经结束的状态吗？',
            '将两个速度分别平方，再求碰后总动能。能量从哪里来？',
          ],
          ['碰后要么共速，要么两车间距增大。', '初总动能为 10 J。排除末总动能反而更大的记录。'],
          String.raw`甲的左车仍在追右车。乙组末动能为 $(3^2+5^2)/2=17\,\mathrm J$，超过初动能。丙组末动能为 $2\,\mathrm J$，两车分离，可以实现。若有弹簧释放储能，动能约束须另作判断。`
        )
      ),
      derive: site(
        '两个动量定理怎样合成一个',
        String.raw`水平光滑轨道上，甲质量 $3\,\mathrm{kg}$，初速度 $+3\,\mathrm{m/s}$，乙质量 $1\,\mathrm{kg}$，初速度 $-1\,\mathrm{m/s}$。考虑沿轨道方向的运动。`,
        inelastic,
        pick(
          '分别对两辆车使用动量定理，再相加。两车总动量变化量等于什么？',
          ['系统所受合外力的冲量', '两个接触力的冲量大小之和', '每一辆车的动量变化量都等于零'],
          [
            '内力冲量成对抵消。',
            '两个接触力方向相反，面积要带符号。',
            '两车都受到接触力。求和以后才看出哪个量不受内力影响。',
          ],
          ['画一个虚线框把两车一起圈起来。', '框内两车相互作用，内力冲量为一正一负。哪些力来自框外？'],
          String.raw`对两车分别写 $\Delta p_1=I_{\text{外}1}+I$、$\Delta p_2=I_{\text{外}2}-I$。相加得到 $\Delta p_\text{总}=I_\text{外}$。水平方向无外力，所以总动量守恒。`
        ),
        ask(
          '若碰后锁在一起，两车共同速度是多少？',
          2,
          'm/s',
          '先求带符号的初总动量，再除以共同运动的总质量。',
          ['向左的乙车初动量取负号。', String.raw`$3\times3-1\times1=(3+1)v$。`],
          String.raw`初总动量为 $+8\,\mathrm{kg\cdot m/s}$，共同速度 $v=8/4=+2\,\mathrm{m/s}$。方程里只有一个未知量，因为锁扣给出了共速条件。`
        ),
        pick(
          '若不锁紧，测得碰后甲以 +1 m/s 运动。此次碰撞属于哪一类？',
          ['弹性碰撞', '损失了部分动能的碰撞', '动能增加，读数不可信'],
          [
            '用动量求乙速度后，两车动能之和恰好不变。',
            '甲损失的动能可能变成乙的动能。比较系统总量。',
            '乙速率较大，还要乘上各自的质量才能比较动能。',
          ],
          [
            String.raw`$8=3\times1+v_\text{乙}^\prime$。`,
            String.raw`分别计算两车的 $\tfrac12 mv^2$，比较总和。`,
          ],
          String.raw`乙速度为 $+5\,\mathrm{m/s}$，快于左车，符合分离条件。初末总动能分别为 $(27+1)/2$ 和 $(3+25)/2$，同为 $14\,\mathrm J$，故为弹性碰撞。`
        )
      ),
      guide: site(
        '从光电门记录还原一次碰撞',
        String.raw`水平气垫导轨两端各设光电门。甲、乙质量分别为 $0.2\,\mathrm{kg}$ 和 $0.4\,\mathrm{kg}$，各装 $12\,\mathrm{mm}$ 宽的挡光片。向右为正。碰前甲以 $+1.2\,\mathrm{m/s}$、乙以 $-0.3\,\mathrm{m/s}$ 相向运动，碰后都反向。忽略阻力。`,
        detector,
        ask(
          '碰后甲向左通过左门，遮光 60 ms。它的速度是多少？',
          -0.2,
          'm/s',
          '片宽除以遮光时间得到速率。再根据通过哪一侧的门标符号。',
          ['毫米除以毫秒，数值就是米每秒。', '甲现在向左，速度为负。'],
          String.raw`甲在门口匀速，$v_\text{甲}^\prime=-12/60=-0.2\,\mathrm{m/s}$。光电门直接给出时间，方向需要从运动过程判断。`,
          1
        ),
        ask(
          '若水平动量守恒，乙碰后通过右门的遮光时间是多少？',
          30,
          'ms',
          '先由动量守恒求乙的速度，再用挡光片宽度除以它的速率。',
          [
            String.raw`初总动量为 $0.2\times1.2-0.4\times0.3$。`,
            String.raw`$0.12=0.2\times(-0.2)+0.4v_\text{乙}^\prime$。`,
          ],
          String.raw`$v_\text{乙}^\prime=0.4\,\mathrm{m/s}$，所以遮光时间为 $0.012/0.4=0.030\,\mathrm s=30\,\mathrm{ms}$。`
        ),
        ask(
          '右门实测值恰好等于预测值。两车在碰撞中损失的动能是多少？用毫焦表示。',
          126,
          'mJ',
          '动能是标量，初动能之和减去末动能之和。1 J 等于 1000 mJ。',
          [
            String.raw`初动能为 $(0.2\times1.2^2+0.4\times0.3^2)/2$。`,
            String.raw`末动能为 $(0.2\times0.2^2+0.4\times0.4^2)/2$。`,
          ],
          String.raw`损失动能 $\Delta E=0.162-0.036=0.126\,\mathrm J=126\,\mathrm{mJ}$。精确符合动量守恒的记录，也可能显示总动能减少。`
        ),
        pick(
          '把轨道改为斜轨，两个门仍远离碰撞处。若碰撞时间很短，哪种判断更稳妥？',
          [
            '碰撞瞬间可近似守恒，门间滑行还需另算',
            '只要碰撞短，用门口速度代替碰撞瞬时速度就总是准确',
            '斜轨上两车内力不再相互抵消',
          ],
          [
            '沿轨道的重力分量在整段滑行中都有冲量。',
            '碰撞短，两个门与撞击点之间的滑行时间也一定短吗？',
            '轨道倾角不会改变内力成对出现的规律。',
          ],
          ['把过程分成滑行、接触、再次滑行三段。', '估算沿轨道重力分量与各段历时的乘积。'],
          '接触时间极短、外力冲量相对很小时，碰撞前后沿轨道总动量近似不变。若门离碰撞点较远，应先由滑行距离和加速度推回碰撞前后的瞬时速度。'
        )
      ),
    }
  }

  {
    const drift = ([i, j]) => {
      const M = [60, 90, 120, 180][i],
        d = j + 2,
        hull = (-60 * d) / (M + 60)
      return { M, d, hull, cargo: d + hull }
    }
    function mobile(_, done) {
      return pane(
        done ? '向右行走的人获得向右动量，船获得等量向左动量。' : '浮船初始静止，甲板上的人开始向右走。',
        horizon(111) +
          water(111, 45) +
          lighthouse(305, 111, 0.9) +
          barge(174, 108, 229) +
          walker(122, 108, 1.5, 1) +
          arrow(141, 71, 191, 71, blue, 3) +
          label(181, 51, '人', blue, 15) +
          (done ? arrow(177, 135, 127, 135, brick, 3) + label(210, 140, '船', brick, 15) : '') +
          t(180, 184, done ? '水平总动量始终为零' : '岸边灯塔静止 · 船向哪边动？', ink, 15),
        200
      )
    }
    function gantry(x, done) {
      return crisp(
        panel(322, 14, 28, 135, 'slate') +
          panel(317, 131, 37, 20, 'ochre') +
          rep(
            5,
            (i) =>
              r(327, 19 + i * 22, 17, 18, ink) +
              r(328, 20 + i * 22, 15, 16, '#92b7ab') +
              rep(8, (k) => r(328 + 2 * k, 20 + 2 * k + i * 22, 3, 2, edge))
          ) +
          panel(x - 31, 8, 382 - x, 18, 'ochre') +
          rep(14, (i) => r(x - 27 + i * 12, 12, 7, 10, edge) + r(x - 26 + i * 12, 13, 5, 8, '#d1e6d0')) +
          panel(x - 17, 7, 34, 22, 'azure') +
          wheel(x, 18, 8, 'slate') +
          r(x - 5, 29, 3, 31, ink) +
          r(x + 2, 29, 3, 31, ink) +
          panel(x - 10, 57, 20, 14, done ? 'jade' : 'ochre') +
          r(x - 2, 70, 4, 11, ink) +
          r(x - 2, 79, 11, 4, ink) +
          r(x + 6, 75, 4, 7, ink)
      )
    }
    function load(z, done) {
      const { M, d, hull, cargo } = drift(z),
        X = (a) => 116 + 30 * a,
        s = X(hull),
        a = X(cargo)
      return pane(
        `吊钩固定在 3 米处。船左移 ${fmt(-hull)} 米，货箱中心到达 ${fmt(cargo)} 米处。`,
        horizon(145) +
          water(145, 46) +
          gantry(X(3), done) +
          label(76, 38, '船体 ' + M + ' kg', ink, 15) +
          label(73, 60, '箱子 60 kg', ink, 15) +
          label(260, 58, '岸吊', ink, 15) +
          dash(X(3), 83, X(3), 196, done ? teal : brick, 2) +
          tint(0.32, barge(X(3), 137, 216, 'slate') + crate(X(0), 137, 31, 28, 'slate')) +
          barge(s + 90, 145, 216, 'jade') +
          rep(7, (i) => r(s + 30 * i - 1, 146, 2, 6, ivory)) +
          panel(a - 15, 139, 30, 7, 'slate') +
          wheel(a - 10, 141, 4) +
          wheel(a + 10, 141, 4) +
          crate(a, 137, 30, 29, 'ochre') +
          r(a - 5, 104, 10, 4, ink) +
          r(a - 3, 105, 6, 2, done ? mint : sun) +
          dash(X(0), 82, X(0), 198, ink) +
          dash(a, 114, a, 198, blue) +
          arrow(X(0), 169, s, 169, brick, 2.7) +
          arrow(X(0), 181, a, 181, blue, 2.7) +
          rule(X, 201, -3, 6, 1, [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6]) +
          t(
            180,
            250,
            done ? '对准 3 m，船只向左移了 1 m' : '固定岸尺 (m) · 红为船，蓝为货箱',
            done ? teal : ink,
            14
          ),
        265
      )
    }
    function quay(_, done) {
      return pane(
        done ? '船向左移动，箱子相对岸的位移小于相对船的位移。' : '箱子沿船向右，船后退。灰影为初始位置。',
        horizon(115) +
          water(115, 31) +
          tint(0.35, barge(218, 107, 216, 'slate') + crate(133, 107, 30, 28, 'slate')) +
          barge(162, 115, 216, 'jade') +
          crate(247, 115, 30, 28, 'ochre') +
          dash(133, 37, 133, 165, ink) +
          dash(247, 37, 247, 165, blue) +
          dash(77, 57, 77, 165, brick) +
          dim(133, 46, 247, 46, blue) +
          label(190, 27, '箱对岸', blue, 15) +
          arrow(133, 65, 77, 65, brick, 2.5) +
          label(43, 70, '船', brick, 14) +
          dim(77, 161, 247, 161, teal) +
          t(162, 183, '箱对船', teal, 15) +
          t(
            180,
            215,
            done ? '箱对船位移 = 箱对岸位移 − 船对岸位移' : '哪两个位置之间的距离等于沿船移动量？',
            ink,
            14
          ),
        231
      )
    }
    function movingDeck(i, done) {
      // One tick equals one metre. In the third stage, the entire system
      // coasts 2 m in addition to the displacement from internal motion.
      const u = i === 2 ? 2 : 0,
        xf = 132 + 40 * (u - 0.9),
        xa = xf + 144
      return pane(
        i === 2
          ? '人船系统原先一起向右漂移，人在四秒内走到船右端。'
          : '人从甲板左端走到右端，船平动，人与船之间只有内力。',
        coast(124) +
          water(124, 33) +
          tint(0.34, barge(204, 120, 162, 'slate') + walker(132, 120, 1.1, 1)) +
          barge(xf + 72, 128, 162, 'jade') +
          walker(xa, 128, 1.15, 1) +
          label(72, 25, '人 40 kg', ink, 14) +
          label(278, 25, '船 120 kg', ink, 14) +
          dash(132, 40, 132, 191, edge) +
          dash(xf, 57, xf, 191, brick) +
          dash(xa, 50, xa, 191, blue) +
          arrow(132, 49, xa, 49, blue, 2.6) +
          arrow(132, 70, xf, 70, brick, 2.6) +
          label(83, 53, '人对岸', blue, 14) +
          label(53, 75, '船对岸', brick, 14) +
          dim(xf, 173, xa, 173, teal) +
          t(xf + 72, 192, '人对船 3.6 m', teal, 14) +
          t(
            180,
            225,
            [
              done ? '40 x 人 + 120 x 船 = 0' : '先看每一小段时间里的动量',
              done ? '人对岸 +2.7 m，船对岸 −0.9 m' : '两支箭头各自从同一岸上坐标起算',
              done ? '随整体多向右漂 2 m，船向右 1.1 m' : '整体最初以 0.5 m/s 向右，走了 4 s',
            ][i],
            ink,
            14
          ),
        240
      )
    }
    function swing(i, done) {
      const s = Math.sqrt(0.51),
        L = 102,
        dx = s * L,
        tip = 130
      const support = (x, theta) => {
        const a = x + dx * theta,
          b = 41 + (theta ? 0.7 : 1) * L
        return (
          panel(x - 28, 35, 13, 141, 'slate') +
          panel(x - 29, 28, 45, 15, 'azure') +
          panel(x - 60, 166, 143, 10, 'azure') +
          rep(2, (j) => wheel(x - 42 + j * 108, 181, 7)) +
          l(x, 41, a, b, ink, 2.1) +
          o(x, 41, 4.3, honey, ink, 1.4) +
          ball(a, b, 12, 'ochre')
        )
      }
      const x = tip + dx / 4
      return pane(
        '小球从右上方静止释放。绳长两米，球下降零点六米，悬点只能水平运动。',
        coast(188) +
          rail(0, 188, 360, 10) +
          tint(0.33, support(tip, 1)) +
          support(x, 0) +
          label(299, 32, '球 1 kg', rust, 14) +
          label(299, 58, '车 3 kg', blue, 14) +
          (i === 3
            ? arrow(x + 13, 131, x + 13, 72, teal, 2.8) +
              label(x + 35, 80, 'T', teal, 16) +
              arrow(x + 13, 146, x + 13, 178, brick, 2.8) +
              label(x + 45, 163, 'mg', brick, 15)
            : dash(tip + dx, 41 + 0.7 * L, 280, 41 + 0.7 * L, edge) +
              dash(x + 20, 143, 280, 143, edge) +
              dim(270, 41 + 0.7 * L, 270, 143, teal) +
              label(306, 132, '0.6 m', teal, 14)) +
          label(61, 65, '绳长 2 m', ink, 14) +
          (i !== 3 && (i || done)
            ? arrow(x - 15, 143, x - 75, 143, blue, 2.6) + arrow(x + 56, 154, x + 76, 154, blue, 2.6)
            : '') +
          (done
            ? [
                label(262, 171, 'V', blue, 14) + label(47, 148, '−3V', blue, 14),
                r(237, 75, 27, 9, rust) +
                  r(237, 90, 9, 9, blue) +
                  label(305, 84, '4.5 J', rust, 14) +
                  label(305, 103, '1.5 J', blue, 14),
                arrow(x + 5, 96, x - 75, 96, teal, 3) + label(49, 101, '相对', teal, 14),
                arrow(x + 111, 148, x + 111, 99, teal, 3) + label(304, 124, 'a 向上', teal, 14),
              ][i]
            : '') +
          t(
            180,
            221,
            [
              done ? '车向右与球向左的动量恰好抵消' : '小球第一次到最低点时，车怎么动？',
              done ? '重力势能减少 6 J，车和球都获得动能' : '初始静止 · 分别写出车和球的动能',
              done ? '相对车向左 4 m/s' : '绳子绕着随车移动的悬点转动',
              done ? '球的竖直加速度向上，大小 8 m/s²' : '竖直合力提供球在最低点的向心加速度',
            ][i],
            ink,
            14
          ),
        236
      )
    }

    islandMissions['P14-3'] = {
      title: '浮桥接驳口',
      crew: 'pilot',
      brief: '趁水流平静，把浮桥上的货箱移到岸吊正下方。',
      intro: '浮桥的系缆断了，电动货箱沿甲板滚动时，整座桥也会移动。选择浮桥和行程，让岸吊恰好勾住箱子。',
      observe: site(
        '浮船上的第一步',
        '人和小船起初相对岸静止。忽略水的阻力，船不转动。人迈步向右走时，鞋底向后蹬甲板。',
        mobile,
        pick(
          '人在向右加速的同时，船会怎样？',
          ['向左加速', '仍然静止', '向右加速'],
          [
            '鞋底向左推船，船向右推人。',
            '总动量为零时，每个物体的动量也必须为零吗？',
            '只有内力，若两者都向右加速，系统水平动量怎样改变？',
          ],
          ['画出鞋底和甲板互相施加的水平力。', '人有向右的动量，船必须有反向动量，才能保持初始的总动量。'],
          '人与船在水平方向不受外力。人向右获得动量时，船向左获得等量动量。船较重，向左的速率通常较小。'
        )
      ),
      operate: lab(
        '对准岸吊的吊钩',
        '船形浮桥和 60 kg 货箱起初都静止。岸尺原点对着货箱中心。货箱向右沿甲板走完选定行程并停稳。忽略水平方向水阻，船体只平动。',
        {
          goal: '让箱子中心正对岸尺 3 m 处。船体向左移不得超过 1.5 m，以免撞上暗礁。',
          controls: [
            { name: '船体质量', labels: ['60 kg', '90 kg', '120 kg', '180 kg'] },
            { name: '货箱相对船体的行程', labels: ['2 m', '3 m', '4 m', '5 m', '6 m'] },
          ],
          picture: load,
          meters: (z) => {
            const { hull, cargo } = drift(z)
            return [
              ['船对岸位移', sign(hull) + ' m'],
              ['箱对岸位移', sign(cargo) + ' m'],
            ]
          },
          check: (z) => {
            const { hull, cargo } = drift(z)
            if (hull < -1.50001)
              return '船退得太远，会碰上暗礁。试用更重的船体。相同行程下，哪一支箭头会缩短？'
            if (cargo < 3) return '箱子还没到岸吊下方。增大行程，或用较重的船减小后退量。'
            if (cargo > 3) return '箱子已越过吊钩。试缩短行程，或让较轻的船多退一点。'
            return true
          },
          hints: [
            '甲板上的 3 m 行程会被船向左的位移抵消一部分。',
            '若箱子对岸位移为 3 m，船又最多只退 1.5 m，那么选定行程应在哪个范围？',
            String.raw`设船后退距离为 $b$，船体质量为 $M$，则 $60\times3=Mb$，甲板行程等于 $3+b$。`,
          ],
          submit: '试接货箱',
          pass: '选 180 kg 船体，箱子沿甲板走 4 m。船后退 1 m，货箱对岸才是 3 m。质量较大的船体后退较少。',
        }
      ),
      discover: site(
        '对岸尺读数还是对船尺读数',
        String.raw`岸上的人看到浮船后退，货箱向右。以右为正，船和箱子对岸位移分别记为 $x_\text{船}$ 和 $x_\text{箱}$。`,
        quay,
        pick(
          '箱子相对船移动的距离怎样表示？',
          [
            String.raw`$x_\text{箱}-x_\text{船}$`,
            String.raw`$x_\text{箱}+x_\text{船}$`,
            String.raw`$x_\text{箱}$`,
          ],
          [
            '从箱子的位移中扣除甲板本身的位移。',
            '船的位移为负，此式反而会缩短相对距离。',
            '岸尺记录的是箱子对岸的位移。甲板也在移动。',
          ],
          ['想象在箱子原来的位置给甲板画一道线。', '这道线随船向左退，末位置和箱子末位置的间距就是所求。'],
          String.raw`甲板起点相对岸移动了 $x_\text{船}<0$。从这个移动后的起点量到箱子末位置，得到 $x_\text{箱}-x_\text{船}$，数值上等于两段距离之和。`
        )
      ),
      derive: site(
        '把每一瞬间的动量关系累加',
        '40 kg 的人从 120 kg 浮船左端走向右端，两端相距 3.6 m。忽略水平外力，船不转动。先考虑两者初始都静止，向右为正。',
        movingDeck,
        pick(
          '人可以时快时慢。下面哪个关系对全程的对岸位移仍成立？',
          [
            String.raw`$40x_\text{人}+120x_\text{船}=0$`,
            String.raw`$40x_\text{人}=120x_\text{船}$`,
            String.raw`$x_\text{人}+x_\text{船}=3.6\,\mathrm m$`,
          ],
          [
            '各小段的质量乘位移相加都为零。',
            '人和船的位移方向相反。等号两边符号一致吗？',
            '船长是相对位移。这里记录的两个对岸位移都带符号。',
          ],
          [
            String.raw`每一瞬间都有 $40v_\text{人}+120v_\text{船}=0$。`,
            String.raw`两边同乘很短的时间 $\Delta t$，再把每小段累加。`,
          ],
          String.raw`取足够短的时间，$v\Delta t$ 近似为该段位移。把各段累加，分段越细越接近精确值，得到 $40x_\text{人}+120x_\text{船}=0$。无需假设人始终匀速。`
        ),
        ask(
          '船最终对岸的位移是多少？保留方向符号。',
          -0.9,
          'm',
          '由质量关系先把人的位移写成船位移的倍数。注意两者方向相反。',
          [String.raw`$x_\text{人}=-3x_\text{船}$。`, String.raw`$x_\text{人}-x_\text{船}=3.6\,\mathrm m$。`],
          String.raw`联立得 $x_\text{船}=-0.9\,\mathrm m$，$x_\text{人}=2.7\,\mathrm m$。人对岸只走了船长的四分之三。`,
          1
        ),
        ask(
          '改为人、船开始一起以 0.5 m/s 向右运动，人用 4 s 走到另一端。此时船对岸位移是多少？',
          1.1,
          'm',
          '初始总动量不再为零。可以先站在和初始人船一起匀速运动的观察者角度计算。',
          [
            '对这个匀速观察者，人和船初始静止，相对运动问题与前面相同。',
            '换回岸上坐标，把观察者 4 s 内的位移加回来。',
          ],
          String.raw`观察者向右移动 $0.5\times4=2\,\mathrm m$。相对观察者，船向左退 $0.9\,\mathrm m$，所以船对岸位移为 $2-0.9=+1.1\,\mathrm m$。整体的初速度不能丢掉。`,
          1
        )
      ),
      guide: site(
        '悬点可以移动的单摆',
        String.raw`光滑水平轨道上，$3\,\mathrm{kg}$ 的小车装有固定支架，支架质量已计入。长 $2\,\mathrm m$ 的不可伸长轻绳悬挂 $1\,\mathrm{kg}$ 小球。球从最低点右上方高 $0.6\,\mathrm m$ 处由静止释放，车也静止。取 $g=10\,\mathrm{m/s^2}$，忽略阻力。`,
        swing,
        pick(
          '第一次到最低点时，设车向右速度为 V，球对地的水平速度为多少？向右为正。',
          [String.raw`$-3V$`, String.raw`$-V/3$`, String.raw`$+3V$`],
          [
            '小球质量较小，需要反向且速率更大。',
            '要使两部分动量大小相同，哪一部分速度更大？',
            '若都向右，水平初动量为零的条件还能满足吗？',
          ],
          [
            '小球受绳拉力，车与支架受绳的反作用。把车和球圈为一个系统。',
            String.raw`最低点二者都沿水平方向运动，$3V+v_\text{球}=0$。`,
          ],
          String.raw`车和球的水平总动量为零。由 $3V+v_\text{球}=0$ 得球对地速度 $-3V$，指向左。竖直方向有轨道支持力，不能照搬。`
        ),
        ask(
          '小车在这一瞬间的速率是多少？',
          1,
          'm/s',
          '重力势能的减少要分给两个物体的动能。只对球列机械能守恒会漏掉车。',
          [
            '支持力不做功。绳拉力对球、车做功的代数和为零。',
            String.raw`$1\times10\times0.6=\tfrac12\times3V^2+\tfrac12(3V)^2$。`,
          ],
          String.raw`理想轻绳两端沿绳的速度分量相同，拉力做功相互抵消。对系统用机械能守恒，$6=6V^2$，所以 $V=1\,\mathrm{m/s}$。`
        ),
        ask(
          '这一瞬间，小球相对悬点的速率是多少？',
          4,
          'm/s',
          '画出球和悬点对地速度箭头，二者恰好反向。',
          ['悬点与车同速，球向左、悬点向右。', String.raw`$v_\text{相对}=v_\text{球}-V$。题目求大小。`],
          String.raw`相对速度为 $-3-1=-4\,\mathrm{m/s}$。描述绳绕着悬点转动的快慢，要取这个相对速率。`
        ),
        ask(
          '求球在最低点受到的绳拉力大小。',
          18,
          'N',
          '悬点只能水平移动。球在最低点的竖直加速度，可由相对悬点的运动求出。',
          [
            '悬点的竖直加速度为零。此时沿绳向上的加速度等于相对运动的向心加速度。',
            String.raw`$T-mg=m v_\text{相对}^2/L$。`,
          ],
          String.raw`悬点的竖直坐标不变。球在最低点的竖直加速度向上，大小 $4^2/2=8\,\mathrm{m/s^2}$。故 $T=1\times(10+8)=18\,\mathrm N$。直接代球对地速率会算小。`
        )
      ),
    }
  }

  {
    const angle = (seconds) => Math.PI * 2 * seconds
    const phase = [0, 1 / 6, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4, 5 / 6, 1]
    function shutter([i, j]) {
      const A = [5, 8, 10, 12][i],
        s = phase[j],
        x = +(A * Math.cos(angle(s))).toFixed(6)
      const v = +(-A * 0.1 * Math.sin(angle(s))).toFixed(6)
      return { A, s, x, v, kinetic: (v * v) / 2 }
    }
    function lens(z, done) {
      const { A, s, x, v } = shutter(z),
        u = 185 + 9 * x
      const X = (n) => 58 + 258 * n,
        Y = (n) => 193 - n * 4
      const hue = done ? mint : sun
      return pane(
        `滑块的位移为 ${sign(x)} 厘米，速度 ${sign(v)} 米每秒。当前时刻标在位移图上。`,
        coast(92) +
          panel(210, 8, 40, 24, 'slate') +
          panel(220, 31, 20, 8, 'azure') +
          r(220, 14, 20, 9, ink) +
          r(222, 15, 16, 6, hue) +
          p('M230 39V101', done ? teal : brick, 2.2, 'none', '4 2') +
          label(96, 30, '光闸在 +5 cm', ink, 15) +
          sled(u, 94, 185, done) +
          label(185, 121, '0', ink, 14) +
          (v ? arrow(u, 49, u + v * 39, 49, blue, 3) : label(u, 54, '静止', ink, 14)) +
          r(6, 128, 348, 136, '#152f3d') +
          r(7, 129, 346, 2, '#60838c') +
          rep(9, (j) => l(X(j / 8), 141, X(j / 8), 246, '#2b555d', 1.1)) +
          rep(5, (j) => l(58, Y(5 * j - 10), 316, Y(5 * j - 10), '#2f5d63', 1.1)) +
          arrow(50, Y(0), 331, Y(0), ice, 1.3) +
          arrow(58, 247, 58, 136, ice, 1.3) +
          t(30, 149, 'x(cm)', ivory, 14) +
          t(33, Y(-10) + 5, '−10', ivory, 14) +
          t(338, 184, 't', ivory, 15) +
          dash(58, Y(5), 316, Y(5), '#df876b', 1.5) +
          t(31, Y(5) + 5, '+5', peach, 14) +
          curve((n) => [X(n), Y(A * Math.cos(angle(n)))], 0, 1, '#8fe7c1', 2.7) +
          dash(X(s), 143, X(s), 244, hue, 1.7) +
          o(X(s), Y(x), 4.5, hue, ink, 1.5) +
          t(X(0), 256, '0', ivory, 14) +
          t(X(0.5), 256, 'T / 2', ivory, 14) +
          t(X(1), 256, 'T', ivory, 15) +
          t(
            180,
            284,
            done ? '从左向右经过目标，接收窗开启' : '上方看运动方向，下方读位移',
            done ? teal : ink,
            14
          ),
        298
      )
    }
    function first(_, done) {
      return pane(
        done ? '弹簧拉力使小车从右端向左加速。' : '滑块由右端静止释放。弹簧伸长，虚线处为平衡位置。',
        coast(134) +
          sled(279, 134) +
          dim(185, 57, 279, 57, teal) +
          label(232, 41, '伸长', teal, 15) +
          label(185, 171, 'O', ink, 15) +
          label(279, 171, '右端', ink, 15) +
          (done ? arrow(270, 80, 205, 80, brick, 3) + label(157, 72, '回复力', brick, 15) : '') +
          t(180, 209, done ? '合力指向 O，滑块将向左运动' : '水平轨道光滑 · 释放时速度为零', ink, 14),
        224
      )
    }
    function dual(_, done) {
      const X = (t) => 56 + 258 * t,
        Y = (z) => 111 - 61 * z
      return pane(
        done ? '两个时刻位移相同，图线斜率相反。' : '余弦形位移图上同一条水平线与曲线有两个交点。',
        arrow(36, 111, 331, 111, ink, 1.6) +
          arrow(56, 187, 56, 25, ink, 1.6) +
          t(337, 116, 't', ink, 15) +
          t(30, 28, 'x', ink, 15) +
          t(32, Y(0.5) + 5, 'A/2', edge, 14) +
          dash(X(0), Y(0.5), X(1), Y(0.5), edge) +
          curve((t) => [X(t), Y(Math.cos(angle(t)))], 0, 1, teal, 2.7) +
          rep(2, (j) => {
            const z = j ? 5 / 6 : 1 / 6,
              a = X(z),
              b = Y(0.5),
              m = (61 * 2 * Math.PI * Math.sin(angle(z))) / 258
            return (
              (done ? arrow(a - 18, b - m * 18, a + 18, b + m * 18, blue, 2.7) : '') +
              o(a, b, 4.5, sun, ink, 1.5) +
              label(a, 47, j ? '乙' : '甲', ink, 15)
            )
          }) +
          t(180, 216, done ? '切线斜率一负一正，速度反向' : '取甲、乙两点，都在平衡位置右侧', ink, 14),
        230
      )
    }
    function exchange(i, done) {
      const x = -12,
        k = 5.7
      return pane(
        '水平弹簧振子在平衡位置左侧十二厘米，向右运动。两端与平衡位置相距各二十厘米。',
        coast(108) +
          sled(185 + k * x, 102) +
          label(89, 24, 'k = 50 N/m', ink, 14) +
          label(264, 24, '0.50 kg', ink, 14) +
          arrow(185 + k * x, 48, 185 + k * x + 64, 48, blue, 2.7) +
          label(i === 2 && done ? 219 : 196, 53, i === 2 && done ? '+1.6 m/s' : 'v', blue, 15) +
          rule((a) => 185 + k * a, 127, -20, 20, 2, [-20, -12, 0, 20]) +
          dash(185 + k * x, 100, 185 + k * x, 131, edge) +
          t(335, 133, 'cm', ink, 14) +
          (!i
            ? done
              ? arrow(143, 78, 210, 78, brick, 2.8) + label(246, 84, '+6 N', brick, 14)
              : label(243, 85, 'F ?', brick, 15)
            : r(44, 168, 272, 12, '#cedfdb') +
              r(44, 168, 272 * 0.36, 12, teal) +
              (done || i > 1 ? r(44 + 272 * 0.36, 168, 272 * 0.64, 12, blue) : '') +
              t(93, 206, '势能 0.36 J', teal, 14) +
              t(229, 206, done || i > 1 ? '动能 0.64 J' : '剩下多少？', blue, 14)) +
          t(
            180,
            236,
            [
              done ? 'F / m = +12 m/s²' : '正方向向右，位移为负',
              done ? '总能量 1 J，右段为动能' : '端点的弹性势能就是总能量',
              done ? '速率 1.6 m/s，当前向右' : '动能只能给出速率，方向另判',
            ][i],
            ink,
            14
          ),
        249
      )
    }
    function echo(i, done) {
      const duration = i < 2 ? 1.6 : 2.4
      const q = graph({
        x1: duration,
        y0: -6,
        y1: 6,
        yt: [-6, 3, 6],
        xt: i < 2 ? [0, 0.2, 0.4, 1.4] : [0, 0.6, 1.2, 1.8, 2.4],
        yname: 'x (cm)',
        top: 47,
        bottom: 164,
      })
      const wave = (n) => [q.X(n), q.Y(6 * Math.sin(angle(n / 1.2) + Math.PI / 6))]
      return pane(
        '简谐运动的位移图，初位移三厘米并向右运动，相邻波峰分别出现在零点二秒和一点四秒。',
        q.axes +
          (i !== 3 || done ? curve(wave, 0, duration, teal, 2.8) : '') +
          (i === 0
            ? rep(2, (j) => q.point(0.2 + 1.2 * j, 6, blue)) +
              (done ? dim(q.X(0.2), 35, q.X(1.4), 35, blue) + label(180, 26, '1.2 s', blue, 15) : '')
            : i === 1
              ? q.point(0, 3, blue) +
                q.point(0.4, 3, blue) +
                (done ? q.point(1.2, 3, brick) + label(q.X(1.2), 58, '同向', brick, 14) : '')
              : i === 2
                ? dash(q.X(2.2), 46, q.X(2.2), 164, brick) +
                  label(q.X(2.2), 26, '2.2 s', brick, 14) +
                  (done
                    ? rep(4, (j) => q.point(0.2 + 0.6 * j, j % 2 ? -6 : 6, blue)) + q.point(2.2, -3, brick)
                    : '')
                : rep(5, (j) => q.point(0.6 * j, j % 2 ? -3 : 3, brick)) +
                  (done
                    ? curve(
                        (n) => [q.X(n), q.Y(6 * Math.sin(angle(n / 0.4) + Math.PI / 6))],
                        0,
                        duration,
                        blue,
                        1.7,
                        140
                      )
                    : '')) +
          t(
            180,
            222,
            [
              done ? '相邻波峰相差一个周期' : '找两个相邻波峰的横坐标',
              done ? '第二个同向经过的时刻是 1.2 s' : '0 s 和 0.4 s 的位移都是 +3 cm',
              done ? '逐段相加，3 + 12 + 12 + 12 + 3' : '按每次速度变号分段',
              done ? '两条周期不同的曲线都通过所有采样点' : '只保留每 0.6 s 一次的采样',
            ][i],
            ink,
            14
          ),
        237
      )
    }

    islandMissions['P15-1'] = {
      title: '弹簧扫描廊',
      crew: 'belt',
      brief: '调整弹簧滑块，让它向右经过接收窗时触发光闸。',
      intro:
        '扫描廊的滑片来回振动，每个周期会两次经过接收窗。传感器只读取向右扫过的信号。校准它的位置和触发方向。',
      observe: site(
        '速度为零，接着会怎样',
        '在光滑水平导轨上，滑块连接轻弹簧，弹簧左端固定。O 是弹簧恰好保持原长时滑块中心所在的位置。',
        first,
        pick(
          '把滑块拉到 O 右侧后由静止释放。刚松手时的加速度怎样？',
          ['向左', '向右', '为零'],
          [
            '伸长的弹簧把它向左拉。',
            '回想拉伸的橡皮筋想缩向哪一端。',
            '刚松手时速度为零。此时弹簧的形变量也是零吗？',
          ],
          ['重力与支持力在竖直方向抵消。', '只看弹簧的水平拉力，合力方向决定加速度方向。'],
          '在右端，弹簧伸长，回复力向左。刚释放时速度虽为零，加速度却向左且大小最大。滑块随即开始向左运动。'
        )
      ),
      operate: lab(
        '设置接收窗的曝光时刻',
        String.raw`取向右为正。质量 $1\,\mathrm{kg}$、劲度系数 $100\,\mathrm{N/m}$ 的理想水平弹簧振子从最右端释放。横轴为时间，竖轴为位移。$T$ 表示一个周期。`,
        {
          goal: '曝光时，滑块中心须正对 +5 cm 的光闸并向右运动。只停在窗下无法读取。',
          controls: [
            { name: '振幅 A', labels: ['5 cm', '8 cm', '10 cm', '12 cm'] },
            { name: '曝光时刻', labels: ['0', 'T/6', 'T/4', 'T/3', 'T/2', '2T/3', '3T/4', '5T/6', 'T'] },
          ],
          picture: lens,
          meters: (z) => {
            const { x, v, kinetic } = shutter(z)
            return [
              ['位移', sign(x) + ' cm'],
              ['速度', sign(v) + ' m/s'],
              ['动能', fmt(kinetic) + ' J'],
            ]
          },
          check: (z) => {
            const { x, v, A } = shutter(z)
            if (A === 5) return '光闸恰好在右端。到端点时速度为零，要穿过光闸先要增大振幅。'
            if (x < 0) return '滑块在平衡位置左侧。找曲线回到时间轴上方的那一段。'
            if (!x) return '此时速率最大，位置却在平衡点。要找它从左侧回来后继续上升的那段曲线。'
            if (v <= 0) return '在右半边还不够。曲线下降时滑块正在向左走。找同一高度的上升段。'
            if (x < 5) return '运动方向符合，滑块还在光闸左侧。保持相同时刻，试着增大振幅。'
            if (x > 5) return '方向符合，但滑块已越过光闸。保持相同时刻，试着减小振幅。'
            return true
          },
          hints: [
            '理想弹簧振子的振幅决定两端位置。先保证右端在光闸右侧。',
            '位移图中，斜率为正意味着向右运动。找回到右侧且位移还在增大的部分。',
            String.raw`$x=A\cos(2\pi t/T)$。最后四分之一周期，位移从零增大到 $A$。`,
          ],
          submit: '触发扫描',
          pass: '振幅为 10 cm。在 T/6 和 5T/6 处位移同为 +5 cm。前者正向左，后者正向右，所以只在后一次曝光。',
        }
      ),
      discover: site(
        '同一位置的两张照片',
        '一次完整振动中，甲、乙两时刻的位移同为振幅的一半。水平弹簧振子的正方向向右，不计阻力。',
        dual,
        pick(
          '比较甲、乙两时刻的加速度和速度，哪个判断符合图线？',
          ['加速度相同，速度相反', '速度相同，加速度相反', '速度和加速度都相同'],
          [
            '相同形变量产生相同的回复力，甲、乙处的图线斜率却反号。',
            '加速度由合力决定。两次经过同一位置，弹簧拉力的方向变了吗？',
            '照片只能看出位置。甲、乙两点对应的图线是都上升，还是一升一降？',
          ],
          [
            '两次都在平衡位置右侧，弹簧伸长量一样。',
            '看位移随时间是增大还是减小。斜率的符号就是速度的符号。',
          ],
          String.raw`回复力 $F=-kx$ 仅由位移决定。两次弹性势能相同，总能量不变，所以速率相同。图中甲处位移减小，乙处增大，速度分别向左、向右。`
        )
      ),
      derive: site(
        '从回复力算到动能',
        String.raw`一水平弹簧振子质量 $0.50\,\mathrm{kg}$，劲度系数 $50\,\mathrm{N/m}$，振幅 $20\,\mathrm{cm}$。现在它在平衡点左侧 $12\,\mathrm{cm}$ 处向右运动，不计摩擦。取向右为正。`,
        exchange,
        ask(
          '此时加速度是多少？保留正负号。',
          12,
          'm/s²',
          '先用米表示位移，左侧的位移为负。回复力与位移方向相反。',
          [String.raw`$x=-0.12\,\mathrm m$，弹簧回复力为 $-kx$。`, String.raw`$a=-kx/m$。`],
          String.raw`由胡克定律和牛顿第二定律，$a=-kx/m=-50\times(-0.12)/0.50=+12\,\mathrm{m/s^2}$。只要位移一定，加速度就确定。`
        ),
        ask(
          '此时振子的动能是多少？',
          0.64,
          'J',
          '从端点到这里，弹性势能减少多少，动能就增加多少。留意位移平方。',
          [
            String.raw`在两端，速度为零，总能量为 $\tfrac12kA^2$。`,
            String.raw`动能 $E_k=\tfrac12k(A^2-x^2)$。`,
          ],
          String.raw`总能量为 $1.00\,\mathrm J$，此刻弹性势能为 $\tfrac12\times50\times0.12^2=0.36\,\mathrm J$。相减剩下 $0.64\,\mathrm J$ 动能。`,
          2
        ),
        ask(
          '此时的速度是多少？取向右为正。',
          1.6,
          'm/s',
          '动能先确定速率。回题目找此刻的运动方向。',
          [String.raw`由 $\tfrac12mv^2=0.64\,\mathrm J$ 得到速率。`, '题目说明振子向右运动，速度应取正值。'],
          String.raw`$|v|=\sqrt{2\times0.64/0.5}=1.6\,\mathrm{m/s}$。此时向右，所以速度为 $+1.6\,\mathrm{m/s}$。下次回到相同位置，速度将取负号。`,
          1
        )
      ),
      guide: site(
        '从频闪记录追踪振子',
        String.raw`位移图记录了振幅 $6\,\mathrm{cm}$ 的简谐运动。最初位移为 $+3\,\mathrm{cm}$，正在向右运动。相邻两次到达最右端的时刻为 $0.2\,\mathrm s$ 和 $1.4\,\mathrm s$。`,
        echo,
        ask(
          '该振子的周期是多少？',
          1.2,
          's',
          '相邻两个波峰对应同一位置、同一运动状态，间隔恰为一个周期。',
          ['两个波峰都对应最右端。', '用后一个波峰的横坐标减去前一个。'],
          String.raw`一个周期后，质点的位移和速度同时重复。相邻波峰间隔 $T=1.4-0.2=1.2\,\mathrm s$。`,
          1
        ),
        pick(
          '在 0.4 s 时振子第一次回到 +3 cm。它为什么还没完成一个周期？',
          ['此时速度向左，与最初反向', '此时加速度向右，与最初反向', '此时速率比最初大'],
          ['同一位置还要检验运动方向。', '同一位置的回复力完全相同。', '同一位置的弹性势能怎样比较？'],
          ['看曲线在该点随时间上升还是下降。', '把运动状态写成一对数值，分别为位移与速度。'],
          '从上升段回到下降段，位移相同，速度反向。首次同时回到原来位移和原来速度的时刻是 1.2 s。'
        ),
        ask(
          '从 0 到 2.2 s，振子一共经过多少路程？',
          42,
          'cm',
          '路程按每次转向分段，每段用两端位移之差的绝对值。',
          [
            '先标出 0.2、0.8、1.4、2.0 s 的四次转向。',
            '从 0.4 s 到 2.2 s 相隔 1.8 s，也就是 1.5 个周期。振子位移同样大小，符号相反。',
          ],
          String.raw`$2.2\,\mathrm s$ 时位移为 $-3\,\mathrm{cm}$。第一段走 $3\,\mathrm{cm}$，中间三段各 $12\,\mathrm{cm}$，最后再走 $3\,\mathrm{cm}$，总路程 $42\,\mathrm{cm}$。`
        ),
        pick(
          '若完整图线丢失，仅余每 0.6 s 拍下的红点，振幅已知，周期未知。哪项成立？',
          ['周期 1.2 s 或 0.4 s 都可能', '周期只能是 1.2 s', '周期一定是 0.6 s'],
          [
            '两次采样之间可能漏下一个或多个完整周期。',
            '如果每次之间多振动一整周，两张照片是否变了？',
            '若间隔恰好等于周期，拍下来的位置应相同。',
          ],
          ['连续红点的位移互为相反数。半周期后有此特点。', '间隔若是 1.5 个周期，采到的位移也互为相反数。'],
          String.raw`若 $T=1.2\,\mathrm s$，每次间隔对应半周期。若 $T=0.4\,\mathrm s$，则对应一个半周期。两种振动从同一位移向右出发，会留下相同的红点。`
        )
      ),
    }
  }

  {
    // Linear small-angle pendulum, arc displacement in metres. The external
    // tangential drive and viscous damping per unit mass stay fixed:
    // x'' + 0.6 x' + g x/L = 0.040 cos(2πft). Plot t=0 at a detected crossing.
    function receiver([i, j]) {
      const line = [14, 23, 34, 62][i],
        L = (line + 2) / 100,
        f = [5 / 8, 5 / 6, 1, 5 / 4][j]
      const w = 2 * Math.PI * f,
        f0 = 1 / (2 * Math.sqrt(L))
      const amplitude = 40 / Math.hypot(Math.PI ** 2 / L - w * w, 0.6 * w)
      return { line, L, f, w, f0, amplitude, elapsed: 6 / f }
    }
    function relay(z, done) {
      const { line, L, w, amplitude, f, f0 } = receiver(z),
        y = 38 + 250 * L
      const X = (t) => 154 + t * 30,
        Y = (x) => 154 - 2.5 * x
      const signal = done ? mint : sun
      return pane(
        `摆长 ${fmt(100 * L)} 厘米，驱动频率 ${fmt(f)} 赫兹。稳态振幅 ${fmt(amplitude)} 毫米。下方显示六秒内的过门记录。`,
        coast(230) +
          panel(4, 222, 121, 14, 'slate') +
          panel(11, 21, 15, 203, 'slate') +
          panel(9, 12, 109, 14, 'azure') +
          pendulumGate(71, y, done) +
          bobAt(71, 38, 250 * L, 0, 5) +
          pendulumPin(71, 38) +
          dim(108, 38, 108, y - 5, teal) +
          label(94, 61, line + ' cm', teal, 14) +
          label(64, 247, '球半径 2 cm', ink, 14) +
          r(130, 7, 224, 51, '#143944') +
          r(131, 8, 222, 2, '#609895') +
          t(242, 28, '固有频率 ' + fmt(f0) + ' Hz', ivory, 14) +
          t(242, 49, '驱动频率 ' + fmt(f) + ' Hz', signal, 14) +
          r(130, 65, 224, 171, '#143944') +
          r(131, 66, 222, 2, '#609895') +
          t(241, 87, '稳态位移 (mm)', ivory, 14) +
          rep(7, (j) => l(X(j), 99, X(j), 208, '#345a65', 1)) +
          rep(5, (j) => l(X(0), Y(-16 + j * 8), X(6), Y(-16 + j * 8), '#345a65', 1)) +
          arrow(X(0), Y(-20), X(0), Y(21), ivory, 1.3) +
          arrow(X(0), Y(0), X(6) + 8, Y(0), ivory, 1.3) +
          dash(X(0), Y(8), X(6), Y(8), '#ec9265', 1.5) +
          t(141, Y(8) + 5, '8', peach, 14) +
          t(141, Y(0) + 5, '0', ivory, 14) +
          curve((s) => [X(s), Y(amplitude * Math.sin(w * s))], 0, 6, '#80e4d6', 2.5, 260) +
          rep(Math.floor(12 * f + 0.0001) + 1, (n) =>
            o(X(n / (2 * f)), Y(0), 2.65, n % 2 ? peach : mint, '#11343d', 0.9)
          ) +
          rep(4, (j) => t(X(j * 2), 224, j === 3 ? '6 s' : String(j * 2), ivory, 14)) +
          t(
            180,
            273,
            done ? '12 次间隔共 6 s，峰值越过 8 mm' : '圆点标出每次过门，起点只作计时基准',
            done ? teal : ink,
            14
          ),
        288
      )
    }
    function crossing(_, done) {
      return pane(
        '光电门在最低点，摆球正在向右经过。',
        coast(154) +
          pendulumGate(100, 129, done) +
          arc(100, 32, 97, 72, 108, edge, 1.5) +
          tint(0.36, bobAt(100, 32, 97, 18, 9)) +
          bobAt(100, 32, 97, 0, 9) +
          pendulumPin(100, 32) +
          arrow(84, 102, 135, 102, blue, 2.8) +
          label(167, 105, '初', blue, 15) +
          (done ? arrow(135, 73, 84, 73, brick, 2.8) + label(184, 78, '再过门', brick, 14) : '') +
          label(269, 41, '从最低点计时', ink, 15) +
          label(267, 137, done ? '速度方向相反' : '多久再过门？', done ? brick : ink, 14) +
          t(180, 193, done ? '回到同一位置还要比较速度方向' : '摆角放大示意 · 从最低点出发', ink, 14),
        208
      )
    }
    function waveforms(_, done) {
      const trace = (y, a, c) =>
        l(96, y, 331, y, edge, 1.2) +
        curve((z) => [96 + 58 * z, y - a * Math.sin(z * 2 * Math.PI)], 0, 4, c, 2.6, 148)
      return pane(
        '两个单摆受到同频驱动。稳态后两行各记录四个完整周期，甲的振幅大于乙。时间原点各自取向右过中点的时刻。',
        t(181, 24, '各自从向右经过最低点起计时', ink, 14) +
          t(47, 71, '甲', teal, 16) +
          t(47, 98, '0.25 m', teal, 14) +
          t(47, 149, '乙', blue, 16) +
          t(47, 176, '0.64 m', blue, 14) +
          rep(
            5,
            (j) => dash(96 + j * 58, 36, 96 + j * 58, 188, line) + t(96 + j * 58, 207, j + '', ink, 14)
          ) +
          trace(81, 30, teal) +
          trace(161, (30 * receiver([3, 2]).amplitude) / receiver([1, 2]).amplitude, blue) +
          (done ? dim(96, 127, 154, 127, brick) + label(193, 131, '1 s', brick, 14) : '') +
          t(180, 236, done ? '每行四秒都振动四次，振幅却不同' : '时间 (s) · 纵轴使用相同标尺', ink, 14),
        251
      )
    }
    function tangent(i, done) {
      if (i === 2) {
        return pane(
          done
            ? '悬点到球心为四十九厘米，算得周期一点四秒。'
            : '线长四十七厘米，摆球半径二厘米，要求用小角度单摆测周期。',
          coast(178) +
            bobAt(85, 38, 137, 0, 5.59) +
            pendulumPin(85, 38) +
            dim(50, 38, 50, 169.41, edge) +
            label(56, 110, '47 cm', edge, 15) +
            dash(91, 175, 174, 175, teal) +
            o(239, 132, 51, '#e6f3ed', edge, 1.5) +
            l(239, 83, 239, 107, ink, 2.5) +
            ball(239, 132, 25, 'ochre') +
            dot(239, 132, 3, ink) +
            dim(272, 107, 272, 132, teal) +
            label(309, 126, '2 cm', teal, 15) +
            label(236, 57, '球顶与球心', ink, 14) +
            (done ? dim(146, 38, 146, 175, teal) + label(148, 80, '49 cm', teal, 14) : '') +
            t(180, 214, done ? '有效摆长 0.49 m，周期 1.4 s' : '从悬点沿绳量到哪里？', ink, 14),
          229
        )
      }
      const a = 28,
        L = 124,
        x = 116,
        y = 36,
        [u, v] = xy(x, y, L, 90 - a)
      const s = Math.sin((a * Math.PI) / 180),
        c = Math.cos((a * Math.PI) / 180)
      return pane(
        '摆球偏到右侧，摆角放大示意。弧长以向右为正。',
        dash(x, y, x, y + L + 20, edge) +
          arc(x, y, L, 90 - a, 90, teal, 2.6) +
          bobAt(x, y, L, a, 10) +
          pendulumPin(x, y) +
          arc(x, y, 50, 90 - a, 90, edge, 1.8) +
          t(129, 109, 'θ', ink, 16) +
          t(183, 88, 'L', ink, 16) +
          t(98, 171, 'O', ink, 15) +
          (i
            ? label(143, 185, done ? 's ≈ L sinθ' : '弧长 s', teal, 14) +
              label(272, 115, done ? 'F ≈ −mgs / L' : 's = Lθ', ink, 15)
            : arrow(u, v, u, v + 66, brick, 2.8) +
              label(u + 34, v + 53, 'mg', brick, 14) +
              (done
                ? arrow(u, v, u - 66 * s * c, v + 66 * s * s, teal, 3) +
                  dash(u - 66 * s * c, v + 66 * s * s, u, v + 66, edge) +
                  label(61, 132, '切向分量', teal, 15)
                : '')) +
          t(
            180,
            236,
            i
              ? done
                ? '小角度下，切向合力与弧长近似成正比'
                : '摆角用弧度，取偏右为正'
              : done
                ? '切向分量指向最低点一侧'
                : '摆角放大示意 · 沿切向分解重力',
            ink,
            14
          ),
        251
      )
    }
    function delayed(i, done) {
      if (i === 3) {
        const theta = (Math.acos(0.64) * 180) / Math.PI
        const [a, b] = xy(161, 61, 123, 90 + theta)
        return pane(
          '船体向右匀加速，摆线平衡方向向左偏。等效重力的竖直分量仍等于重力。',
          horizon(166) +
            water(166, 40) +
            barge(182, 166, 270) +
            panel(170, 44, 14, 123, 'slate') +
            panel(136, 43, 60, 12, 'ochre') +
            dash(161, 61, 161, 167, edge) +
            bobAt(161, 61, 123, -theta, 10) +
            pendulumPin(161, 61) +
            arc(161, 61, 37, 90, 90 + theta, edge, 1.5) +
            label(136, 112, 'θ', ink, 16) +
            arrow(219, 72, 300, 72, blue, 2.8) +
            label(260, 50, '船加速', blue, 15) +
            label(268, 130, 'cos θ = 0.64', ink, 15) +
            (done
              ? arrow(161, 61, a, b, teal, 3) +
                arrow(161, 61, 161, b, brick, 2.8) +
                dash(a, b, 161, b, edge) +
                label(60, 99, '等效 g', teal, 14) +
                label(173, 125, 'g', brick, 16)
              : '') +
            t(180, 232, done ? '等效重力加速度的竖直分量为 g' : '在新平衡方向两侧小角度摆动', ink, 14),
          246
        )
      }
      if (i === 2)
        return pane(
          '有效摆长零点六四米，周期一点六秒。',
          coast(166) +
            pendulumGate(97, 140, true) +
            bobAt(97, 26, 114, 0, 9) +
            pendulumPin(97, 26) +
            dim(143, 26, 143, 140, teal) +
            label(175, 90, '0.64 m', teal, 15) +
            label(261, 38, '周期 1.60 s', ink, 15) +
            (done ? label(265, 124, 'g = 9.87 m/s²', blue, 15) : '') +
            t(180, 205, '测得周期后，用摆长反推当地 g', ink, 14),
          219
        )
      const X = (n) => 59 + (234 * n) / 30,
        Y = (sec) => 180 - sec * 2.95
      return pane(
        '标称十周期测时十六点二秒，三十周期测时四十八点二秒。每次总计时多一个固定延迟。',
        arrow(53, 180, 327, 180, ink, 1.6) +
          arrow(59, 186, 59, 20, ink, 1.6) +
          t(32, 24, 't (s)', ink, 14) +
          t(342, 185, 'N', ink, 15) +
          rep(2, (j) => {
            const n = j ? 30 : 10,
              sec = j ? 48.2 : 16.2
            return (
              dash(X(n), 180, X(n), Y(sec), edge) +
              dash(59, Y(sec), X(n), Y(sec), edge) +
              t(X(n), 203, n + '', ink, 14) +
              t(30, Y(sec) + 5, fmt(sec), ink, 14) +
              dot(X(n), Y(sec), 4, blue)
            )
          }) +
          (i || done
            ? l(X(10), Y(16.2), X(30), Y(48.2), teal, 2.7) +
              label(226, 115, '多 20 周期', teal, 14) +
              label(226, 141, '多 32.0 s', teal, 14)
            : '') +
          (i && done ? label(157, 29, '固定延迟 0.20 s', brick, 15) : '') +
          t(180, 231, i ? '按周期数 N 算真实用时，再与读数比较' : '横轴是完整周期数 N', ink, 14),
        245
      )
    }

    islandMissions['P15-2'] = {
      title: '潮钟校准室',
      crew: 'tower',
      brief: '调悬线和驱动频率，让潮钟稳稳敲响。',
      intro: '风暴过后，潮钟的摆球还在动，摆幅却够不到两侧的拾音器。换一条合适的悬线，再校准敲击节奏。',
      observe: site(
        '光电门何时再次计数',
        '先断开外部驱动，让摆球在很小的角度内自由摆动。球从最低点向右穿过光电门，开始计时。',
        crossing,
        pick(
          '第一次再次通过光电门时，摆球朝哪边运动？已经过了多长时间？',
          ['向左，半个周期', '向右，一个周期', '向左，四分之一个周期'],
          [
            '球在右端转向，回到门口时朝左。',
            '回到最低点的途中，会先从哪一侧过门？',
            '从最低点出发，四分之一周期后刚好到达哪里？',
          ],
          ['把一个周期分成最低点、右端、最低点、左端、最低点。', '上述四段各需四分之一周期。'],
          '过门到达右端用四分之一周期，从右端返回又用四分之一周期。两次相邻过门间隔半个周期。同方向通过门的相邻两次，才相隔一个周期。'
        )
      ),
      operate: lab(
        '匹配潮钟的节拍和摆幅',
        String.raw`球半径 $2\,\mathrm{cm}$，线长量到球顶。取 $g=\pi^2\,\mathrm{m/s^2}$。在相同微弱阻尼、相同幅值的正弦驱动力下调节频率。图示稳定后的小角度摆动，忽略摆球大小对转动的影响。`,
        {
          goal: '从一次过门开始计时，再过门 12 次恰用 6 s。还要让摆球沿弧长的振幅至少达到 8 mm。',
          controls: [
            { name: '悬线长度', labels: ['14 cm', '23 cm', '34 cm', '62 cm'] },
            { name: '驱动频率', labels: ['5/8 Hz', '5/6 Hz', '1 Hz', '5/4 Hz'] },
          ],
          picture: relay,
          meters: (z) => {
            const { elapsed, amplitude } = receiver(z)
            return [
              ['再过门 12 次用时', fmt(elapsed) + ' s'],
              ['稳态振幅', fmt(amplitude) + ' mm'],
            ]
          },
          check: (z) => {
            const { elapsed, amplitude, f, f0 } = receiver(z)
            if (elapsed > 6.0001) return '过门太慢。先保持悬线不变，提高驱动频率。看稳定后的节拍跟谁走。'
            if (elapsed < 5.9999) return '过门太快。一个周期内经过最低点两次，先把驱动频率调低。'
            if (amplitude < 8)
              return f0 > f
                ? '节拍准确，摆幅不足。摆的固有频率较高，试着加长悬线。'
                : '节拍准确，摆幅不足。固有频率较低，试着缩短悬线。'
            return true
          },
          hints: [
            '起点过门算第零次。相邻两次间隔半个周期，所以再过门 12 次对应 6 个周期。',
            '稳定后的周期跟随外部驱动。要增大振幅，再把固有频率调到驱动频率附近。',
            String.raw`用 $T_0=2\pi\sqrt{L/g}$ 反推有效摆长 $L$。悬线长度比 $L$ 少一个球半径。`,
          ],
          submit: '检验钟声',
          pass: '1 Hz 驱动让摆球 6 s 摆动 6 周。23 cm 悬线加 2 cm 球半径，固有周期也是 1 s。接近共振时，稳态振幅约 10.6 mm。',
        }
      ),
      discover: site(
        '两只摆为什么同拍不同幅',
        '甲、乙两只摆的有效摆长分别为 0.25 m 和 0.64 m。取 $g=\\pi^2\\,\\mathrm{m/s^2}$。同一周期性驱动力让它们持续小角度摆动。图中记录了稳定后各自的位移，竖直方向共用同一标尺。',
        waveforms,
        pick(
          '读图可以得出什么结论？',
          ['二者都以 1 Hz 振动，甲振幅更大', '甲频率更高，因为曲线更陡', '乙摆更长，稳定后周期一定更长'],
          [
            '看横向重复间隔读周期，看竖向极值读振幅。',
            '位移曲线的斜率代表速度。斜率大也可能是振幅更大。',
            '摆长决定自由摆动周期。现在有持续驱动，应先看实测记录。',
          ],
          ['数一数两排在四秒内各完成多少次完整振动。', '再比较两条图线离各自平衡位置的最大距离。'],
          '稳定受迫振动的频率跟随驱动力。这里两者都是每秒振动一次。甲的固有频率更接近驱动频率，弱阻尼时会有较大的稳态振幅。'
        )
      ),
      derive: site(
        '为什么长摆摆得慢',
        '回到自由摆动，忽略阻力。从最低点 O 沿摆球圆弧向右量有向弧长 $s$。摆线与竖直方向的夹角用弧度表示，向右偏时取正。',
        tangent,
        pick(
          '摆球偏到右边时，质量为 m，摆角为 $\\theta$。沿切向的合力怎样写？',
          [String.raw`$-mg\sin\theta$`, String.raw`$-mg\cos\theta$`, String.raw`$+mg\sin\theta$`],
          [
            '绳拉力沿半径，重力沿切线的分量指向最低点一侧。',
            '若摆角为零，这个式子会给出多大的切向力？',
            '向右偏时，切向回复力应该把球拉回哪一侧？',
          ],
          ['绳沿半径拉，切向投影为零。', '重力与半径向外方向夹角为摆角。用正弦求垂直于半径的分量。'],
          String.raw`取向右偏为正，重力切向分量 $F_s=-mg\sin\theta$。最低点该分量为零，重力和拉力沿半径方向的合力可以不为零。`
        ),
        pick(
          '小角度下有 $\\sin\\theta\\approx\\theta$。与 $a=-\\omega^2s$ 对照，固有角频率的平方是多少？',
          [String.raw`$g/L$`, String.raw`$L/g$`, String.raw`$mg/L$`],
          [
            '切向力除以质量，再用弧长代换角度。',
            '角频率平方的单位应是秒的负二次方。',
            '质量同时出现在力和牛顿第二定律里，可以约去。',
          ],
          [
            String.raw`有效摆长为 $L$，弧长 $s=L\theta$。`,
            String.raw`$a_s=-g\sin\theta\approx-gs/L$。比较 $s$ 的系数。`,
          ],
          String.raw`小角度下，$\omega_0^2=g/L$，于是 $T_0=2\pi/\omega_0=2\pi\sqrt{L/g}$。摆长越大，同一弧长偏移产生的切向加速度越小。`
        ),
        ask(
          String.raw`悬线长 47 cm，球半径 2 cm。取 $g=\pi^2\,\mathrm{m/s^2}$，小摆角自由振动周期是多少？`,
          1.4,
          's',
          '球作为质点时，摆长从悬点量到球心。厘米要换算为米。',
          ['线长加一个半径，得到有效摆长。', String.raw`$T_0=2\pi\sqrt{0.49/\pi^2}\,\mathrm s$。`],
          String.raw`$L=(47+2)\,\mathrm{cm}=0.49\,\mathrm m$，故 $T_0=1.4\,\mathrm s$。这个公式对应自由振动。接通驱动后，稳定周期要看驱动。`,
          1
        )
      ),
      guide: site(
        '排除计时器固定延迟',
        String.raw`有效摆长 $0.64\,\mathrm m$。每次测量结束时，计时器会多记相同的一小段时间。测 10 个完整周期记为 $16.2\,\mathrm s$，测 30 个记为 $48.2\,\mathrm s$。忽略其他误差。`,
        delayed,
        ask(
          '排除固定延迟后，单摆的真实周期是多少？',
          1.6,
          's',
          '直接用一次读数除以周期数，延迟也会被计入。两次总计时相减可以抵消它。',
          [String.raw`总读数 $t_N=NT+\delta$。`, String.raw`$48.2-16.2=(30-10)T$。`],
          String.raw`多 20 个周期，多用 $32.0\,\mathrm s$，斜率为 $T=32.0/20=1.60\,\mathrm s$。`,
          1
        ),
        ask(
          '计时器每次多记了多少秒？',
          0.2,
          's',
          '用任一次测量的总读数减去实际运动的总时间。',
          ['10 个完整周期共用 16.0 s。', '延迟每次测量只有一份，不随周期数增加。'],
          String.raw`$\delta=16.2-10\times1.6=0.20\,\mathrm s$。代入第二组也有 $48.2-30\times1.6=0.20\,\mathrm s$。`,
          1
        ),
        ask(
          String.raw`按小角度模型求当地重力加速度，取 $\pi^2=9.87$。`,
          9.87,
          'm/s²',
          '代入真实周期，先把周期公式两边平方。',
          [String.raw`$T^2=4\pi^2L/g$。`, String.raw`$g=4\pi^2\times0.64/1.6^2$。`],
          String.raw`$g=4\pi^2 L/T^2=9.87\,\mathrm{m/s^2}$。若忽略固定延迟，周期会偏大，反推的重力加速度会偏小。`,
          2
        ),
        ask(
          String.raw`把摆移到向右匀加速的船上，平衡线与竖直方向夹角满足 $\cos\theta=0.64$。已知等效重力沿平衡线，其竖直分量仍为 $g$。新周期是多少？`,
          1.28,
          's',
          '在船上用等效重力代替 g，比较两次周期之比。',
          [String.raw`$g_\text{效}\cos\theta=g$。`, String.raw`$T_\text{新}/T=\sqrt{g/g_\text{效}}$。`],
          String.raw`在船上观察，单摆在新平衡位置附近小角度摆动。$T_\text{新}=1.60\sqrt{\cos\theta}=1.28\,\mathrm s$。平衡线倾斜的角度可以较大，围绕它的摆角仍需很小。`,
          2
        )
      ),
    }
  }

  {
    const source = (t, T) => (t < 0 ? 0 : 3 * Math.sin((2 * Math.PI * t) / T))
    function broadcast([i, j]) {
      const v = [2, 3, 4, 6][i],
        T = [0.4, 0.8, 1, 1.2, 1.6][j]
      const wave = (x, t = 2.5) => source(t - x / v, T)
      return { v, T, wave, a: wave(4.4), b: wave(6) }
    }
    function receivers(z, done) {
      const { wave, T, v, a, b } = broadcast(z),
        front = 2.5 * v,
        delay = 6 / v
      const X = (x) => 49 + 34 * x,
        Y = (y) => 76 - 10 * y
      const U = (t) => 49 + 109 * t,
        V = (y) => 217 - 8 * y
      const trace = signalWire(0, Math.min(8, front), v * T, (x) => [X(x), Y(wave(x))])
      const history = delay <= 2.5 ? signalWire(delay, 2.5, T, (t) => [U(t), V(wave(6, t))], mint) : ''
      return pane(
        `2.50 秒时的绳形与接收点 B 的振动图。A 位移 ${sign(a)} 厘米，B 位移 ${sign(b)} 厘米。`,
        coast(124) +
          tint(0.7, r(0, 111, 360, 27, '#e7f5ea')) +
          arrow(49, Y(0), 337, Y(0), gray, 1.3) +
          emitter(34, 76, Y(wave(0))) +
          trace +
          (front < 8 ? l(X(front), Y(0), X(8), Y(0), teal, 2.8) : '') +
          t(101, 23, '2.50 s · 绳形快照', ink, 15) +
          label(341, 100, 'x', ink, 14) +
          rep(2, (j) => {
            const x = j ? 6 : 4.4,
              y = wave(x),
              u = X(x),
              c = j ? blue : brick
            return (
              dash(u, 33, u, 123, c, 1.4) +
              o(u, Y(y), 4.6, done ? mint : sun, ink, 1.3) +
              label(u, 36, j ? 'B' : 'A', c, 14) +
              label(u, 135, j ? '6 m' : '4.4 m', c, 14)
            )
          }) +
          label(49, 136, '0', ink, 14) +
          r(6, 151, 348, 128, '#123641') +
          t(180, 174, 'B 点位移 (cm)', ivory, 15) +
          rep(
            6,
            (j) =>
              l(U(0.5 * j), 184, U(0.5 * j), 248, '#376364', 1) + t(U(0.5 * j), 269, fmt(0.5 * j), ivory, 14)
          ) +
          arrow(49, 250, 49, 181, ivory, 1.3) +
          arrow(49, 217, 335, 217, ivory, 1.3) +
          t(337, 239, 't (s)', ivory, 14) +
          rep(
            2,
            (j) =>
              t(29, V(j ? -3 : 3) + 5, j ? '−3' : '+3', ivory, 14) +
              dash(49, V(j ? -3 : 3), U(2.5), V(j ? -3 : 3), '#426f70', 1)
          ) +
          l(U(0), V(0), U(Math.min(delay, 2.5)), V(0), mint, 2.7) +
          (history ? tint(0.94, history) : '') +
          o(U(2.5), V(b), 4, done ? mint : sun) +
          t(
            180,
            299,
            done ? 'A、B 相隔半个波长，同时到达相反极值' : '上图按位置看，下图按时间看',
            done ? teal : ink,
            14
          ),
        314
      )
    }
    function bead(_, done) {
      const q = (x) => [-20 + x, 98 - 38 * Math.cos((Math.PI * (x - 90)) / 105)]
      return pane(
        '绳上有一枚红色标记，简谐横波向右传播。',
        horizon(143) +
          water(143, 30) +
          emitter(29, 98, q(63)[1]) +
          signalWire(63, 365, 210, q, edge, 3.5) +
          arrow(186, 34, 261, 34, blue, 3) +
          label(120, 39, '波向右', blue, 15) +
          (done
            ? signalWire(63, 365, 210, (x) => [x - 20, q(x - 35)[1]], blue, 2.1, '5 4') +
              dash(175, 39, 175, 149, edge) +
              arrow(190, 134, 190, 118, brick, 2.8) +
              o(175, q(160)[1], 5, ivory, brick, 2.2)
            : '') +
          ball(175, q(195)[1], 7, 'clay') +
          t(180, 208, done ? '虚线是稍后的波形，标记在原处上下振动' : '红色标记一开始位于波谷', ink, 14),
        223
      )
    }
    function late(i, done) {
      if (!i) {
        const q = graph({
          x1: 3,
          y0: -2,
          y1: 2,
          xt: [0, 0.5, 1, 1.5, 2, 2.5, 3],
          yt: [-2, 2],
          top: 44,
          bottom: 161,
          yname: 'y (cm)',
        })
        const y = (t) => 2 * Math.sin(2 * Math.PI * (t - 1))
        return pane(
          '一个固定点的振动记录。一秒前静止，此后每秒完成一次振动。',
          q.axes +
            q.trace(
              [
                [0, 0],
                [1, 0],
              ],
              teal
            ) +
            signalWire(1, 3, 1, (t) => [q.X(t), q.Y(y(t))]) +
            (done
              ? dash(q.X(1), 29, q.X(1), 161, brick) +
                dim(q.X(1), 32, q.X(2), 32, brick) +
                label(q.X(1.5), 23, '1 s', brick, 14)
              : '') +
            t(180, 217, done ? '前 1 s 在等待，后 2 s 才振动' : '横轴为时间 · 记录同一个质点', ink, 14),
          232
        )
      }
      const X = (x) => 43 + 44 * x,
        Y = (y) => 112 - 24 * y
      return pane(
        '波向右传播，波峰位于一米和五米处。这是同一时刻的空间图。',
        arrow(34, 112, 327, 112, ink, 1.5) +
          arrow(43, 177, 43, 38, ink, 1.5) +
          t(329, 140, 'x (m)', ink, 14) +
          t(43, 21, 'y (cm)', ink, 14) +
          signalWire(0, 6, 4, (n) => [X(n), Y(2 * Math.sin((n * Math.PI) / 2))]) +
          rep(7, (j) => t(X(j), 187, String(j), ink, 14)) +
          (done
            ? dim(X(1), 48, X(5), 48, blue) +
              label(175, 33, '4 m', blue, 14) +
              rep(2, (j) => dash(X(j ? 5 : 1), 48, X(j ? 5 : 1), 164, edge))
            : '') +
          t(180, 223, done ? '同一时刻，两波峰间距为一波长' : '沿绳看相邻两个波峰', ink, 14),
        238
      )
    }
    function phaseStep(i, done) {
      const X = (x) => 41 + 32 * x,
        Y = (y) => 100 - 34 * y
      const at = (x, t) => [X(x), Y(Math.cos(2 * Math.PI * (x / 6 - t / 1.5)))]
      const t2 = [1.5, 0.75, 1.25][i]
      return pane(
        '原波形在六米内重复一次，周期一点五秒，向右传播。',
        arrow(30, 100, 319, 100, edge, 1.4) +
          arrow(41, 143, 41, 37, edge, 1.3) +
          t(22, 45, 'y', ink, 14) +
          t(333, 126, 'x (m)', ink, 14) +
          signalWire(0, 8, 6, (x) => at(x, 0), teal, 2.7) +
          rep(9, (j) => t(X(j), 166, j + '', ink, 14)) +
          (i
            ? dash(X(2), 47, X(2), 178, edge) +
              label(X(2), 37, 'P', blue, 15) +
              dash(X(5), 47, X(5), 178, edge) +
              label(X(5), 37, 'Q', brick, 15)
            : '') +
          (done
            ? signalWire(0, 8, 6, (x) => at(x, t2), brick, 1.9, '5 4') +
              (i
                ? arrow(X(2), 186, X(5), 186, brick, 2.6) + o(...at(5, t2), 4.7, sun, ink, 1.5)
                : arrow(41, 38, X(6), 38, blue, 2.6) + t(151, 26, '6 m', blue, 14))
            : !i
              ? arrow(128, 38, 169, 38, blue, 2.8) + t(232, 39, '波向右', blue, 14)
              : '') +
          t(
            180,
            214,
            [
              done ? '过 1.5 s，波峰前进 6 m' : '同一个波峰在一个周期内前进多远？',
              done ? '虚线为 0.75 s 后，Q 重复先前 P 的状态' : 'P 到 Q 相距 3 m',
              done ? '虚线为 1.25 s 后，P 在谷底，Q 在峰顶' : '相隔半个波长，两点位移怎样比较？',
            ][i],
            ink,
            14
          ),
        229
      )
    }
    function west(i, done) {
      const X = (x) => 57 + 22 * x,
        Y = (y) => 119 - 13 * y
      const val = (x) => 4 * Math.cos((Math.PI * (x + 2)) / 6)
      return pane(
        '波形向左传播，O 的位移为正二厘米，右侧最近的波谷在四米处，波峰在十米处。',
        arrow(8, 119, 337, 119, ink, 1.5) +
          arrow(57, 177, 57, 42, ink, 1.5) +
          t(34, 22, 'y (cm)', ink, 14) +
          t(328, 144, 'x (m)', ink, 14) +
          signalWire(0, 12, 12, (x) => [X(x), Y(val(x))], teal, 2.8) +
          rep(7, (j) => t(X(2 * j), 197, j * 2 + '', ink, 14)) +
          [4, 2, -4].map((v) => label(30, Y(v) + 4, fmt(v), ink, 14)).join('') +
          label(112, 40, '4 m/s', blue, 14) +
          arrow(242, 35, 153, 35, blue, 2.8) +
          o(X(0), Y(2), 4.6, peach, ink, 1.5) +
          label(77, 71, 'O', ink, 15) +
          (!i && done ? arrow(72, Y(2), 72, 134, brick, 2.8) : '') +
          (i ? dash(X(0), Y(2), X(8), Y(2), edge) + (done ? o(X(8), Y(2), 4.7, sun, ink, 1.6) : '') : '') +
          (i === 2 && done ? o(X(4), Y(-4), 4.7, peach, ink, 1.6) + o(X(10), Y(4), 4.7, sun, ink, 1.6) : '') +
          t(
            180,
            230,
            [
              done ? '右边稍低的部分将到达 O，O 向下运动' : '向左传播时，O 会先接到哪一侧的波形？',
              done ? '再一次出现 +2 cm 的位置在右侧 8 m' : '向右寻找另一个位移为 +2 cm 的位置',
              done ? '先向下走 6 cm，再向上走 8 cm' : '从起始到首次到达波峰，O 如何走？',
            ][i],
            ink,
            14
          ),
        245
      )
    }

    islandMissions['P16-1'] = {
      title: '风索信号台',
      crew: 'flight',
      brief: '调节绳波，让两处探头同时读到一低一高。',
      intro:
        '两座岸塔间的信号索修好了。调节索的张力来切换波速，再给振源设置周期。两处感应器要在同一时刻分别触到上下限。',
      observe: site(
        '红标记会不会被波带走',
        '红色标记牢固涂在一根长绳上。一列简谐横波正向右传播，标记此刻刚好处于波谷。',
        bead,
        pick(
          '过很短一段时间，红色标记将怎样变化？',
          ['留在原横坐标并向上运动', '跟着波谷向右移动', '静止在波谷'],
          [
            '绳上的物质点横向振动，向右传播的是波形。',
            '波谷会右移，标记是否会从一段绳跑到另一段绳？',
            '波谷处瞬时速度为零。回复力还在作用吗？',
          ],
          ['想象波形整体向右移动一点。把眼睛留在原来标记的横坐标。', '移过来的那段绳形将比此刻更高。'],
          '横波中，质点的振动方向垂直于波的传播方向。此刻标记在最低点，随后向上运动。向右的波谷则由不同质点依次形成。'
        )
      ),
      operate: lab(
        '发送一段连续的简谐波',
        String.raw`索原来静止。$t=0$ 时，左端从平衡位置向上起振，振幅 $3\,\mathrm{cm}$。波向右传播，不考虑反射、衰减。A、B 距左端分别为 $4.4\,\mathrm m$、$6\,\mathrm m$。`,
        {
          goal: '从左端起振算起，2.50 s 时 A 恰在波谷，B 恰在波峰，并且两者之间没有别的波峰。',
          controls: [
            { name: '波速挡位', labels: ['2 m/s', '3 m/s', '4 m/s', '6 m/s'] },
            { name: '振源周期', labels: ['0.40 s', '0.80 s', '1.00 s', '1.20 s', '1.60 s'] },
          ],
          picture: receivers,
          meters: (z) => {
            const { v, a, b } = broadcast(z)
            return [
              ['传到 B 需', fmt(6 / v) + ' s'],
              ['A 位移', sign(a) + ' cm'],
              ['B 位移', sign(b) + ' cm'],
            ]
          },
          check: (z) => {
            const { v, T, a, b } = broadcast(z)
            if (2.5 * v < 6) return '此刻波还没有传到 B。看下图，B 的记录仍是一条水平线。先提高波速。'
            if (Math.abs(b - 3) > 0.0001)
              return 'B 没在最高点。从 2.50 s 减掉等待波传来的时间，剩下的才是 B 已经振动的时间。'
            if (v * T < 3.1999)
              return 'B 到了波峰，但波峰挤得太密。相邻波峰与波谷的间隔应恰好等于两探头的间距。'
            if (v * T > 3.2001 || Math.abs(a + 3) > 0.0001)
              return 'B 到了波峰，A 却没在相邻波谷。要让波峰和波谷间距减小，看看波速与周期的乘积。'
            return true
          },
          hints: [
            'A 和 B 相距 1.6 m。如果它们是相邻的波谷与波峰，相当于半个波长。',
            String.raw`先找满足 $vT=3.2\,\mathrm m$ 的设置。`,
            String.raw`B 开始向上振动后，经过 $T/4$ 第一次到波峰。检查 $2.50-6/v$ 比 $T/4$ 多几个整周期。`,
          ],
          submit: '复测两端信号',
          pass: '波长 3.2 m。波传到 B 用 1.50 s，B 振动 1.00 s，等于一个整周期再加四分之一周期，正好到波峰。A 与 B 相隔半个波长，恰在波谷。',
        }
      ),
      discover: site(
        '一条记录是时间，另一条是空间',
        '同一列简谐横波。第一张图记录某一固定质点随时间的位移，第二张图是整段绳在某一时刻的照片。',
        late,
        ask(
          '第一张图中，波到达以后质点的振动周期是多少？',
          1,
          's',
          '先去掉起振前的水平段，再找两个同向过零点。',
          ['质点从 1 s 时才开始向上振动。', '下次向上经过平衡位置是在 2 s。'],
          '1 s 与 2 s 时，质点同向经过平衡位置。一次完整振动用 1 s，前面的等待时间不属于振动周期。'
        ),
        ask(
          '第二张图中，波长是多少？',
          4,
          'm',
          '横轴单位已经换成米。找两个相邻波峰的横坐标。',
          ['相邻波峰间是一整个空间周期。', '两个波峰分别位于 1 m、5 m 处。'],
          String.raw`波长 $\lambda=5-1=4\,\mathrm m$。一个周期是时间间隔，一个波长是空间距离。`
        )
      ),
      derive: site(
        '一个周期内波峰传多远',
        String.raw`另一列向右传播的简谐波，波长 $6\,\mathrm m$，周期 $1.5\,\mathrm s$。图中 P 在 $2\,\mathrm m$ 处，Q 在 $5\,\mathrm m$ 处。两点都已起振。`,
        phaseStep,
        ask(
          '从一个波峰走到下一个波峰原来的位置，恰好经过一个周期。波速是多少？',
          4,
          'm/s',
          '追踪向右平移的同一个波峰。路程用波长，时间用周期。',
          [
            '固定点经过一个周期重复原来的状态，波形恰向右平移一个波长。',
            String.raw`$v=\lambda/T$，代入 6 m 和 1.5 s。`,
          ],
          String.raw`一个周期波向前传播一个波长。所以 $v=\lambda/T=\lambda f=4\,\mathrm{m/s}$。质点本身上下运动，不能把振幅当成传播距离。`
        ),
        ask(
          'P 此刻的振动状态沿绳向右传到 Q 要多少秒？',
          0.75,
          's',
          '这段延迟只看两点沿传播方向的距离与波速。',
          ['沿绳的水平间距是 3 m。', String.raw`$\Delta t=(x_Q-x_P)/v$。`],
          String.raw`延迟为 $3/4=0.75\,\mathrm s$。Q 会在半个周期后重复 P 此刻的位移和运动方向。`,
          2
        ),
        pick(
          '当 P 位于波谷时，Q 一定处于什么状态？',
          ['波峰', '波谷', '经过平衡位置，向上运动'],
          [
            '两点相距半个波长，位移始终相反。',
            '两点要处在同一种状态，间隔应为几个波长？',
            '什么时候会从波谷到达平衡位置，经过四分之一还是半个周期？',
          ],
          ['先看从 P 到 Q 传播所需的时间占几个周期。', '想象 P 自己的位移图，波谷前半个周期是什么位置？'],
          String.raw`Q 重复 P 在半个周期以前的状态。简谐振动相隔半个周期，位移和速度都反号。P 到波谷时 Q 恰好到波峰。`
        )
      ),
      guide: site(
        '波向左传，寻找第一次',
        String.raw`图示 $t=0$ 时刻一列简谐横波的波形，波以 $4\,\mathrm{m/s}$ 向左传播。O 在 $x=0$，初位移 $+2\,\mathrm{cm}$。图中 $x=8\,\mathrm m$ 处位移也为 $+2\,\mathrm{cm}$。向上为正。`,
        west,
        pick(
          'O 此刻的运动方向如何？',
          ['向下', '向上', '向左'],
          [
            '右边相邻点的位移更低，它的状态将传到 O。',
            '向左传播，应该从 O 的哪一侧看即将移来的波形？',
            '向左是整列波的传播方向。',
          ],
          ['画一个很小的向左平移箭头。', '看 O 右边紧挨着的部分，高于还是低于 O？'],
          '波形向左平移，O 处将出现它右边原来稍低的位移，所以此刻向下。换成向右传播时，这个判断需要反过来。'
        ),
        ask(
          '从现在算起，O 第一次再次出现 +2 cm 位移还要多久？',
          2,
          's',
          '找沿传播方向会先抵达 O 的等高点。只要求位移相同，不要求速度相同。',
          ['在 O 的右侧找下一处与 O 等高的位置。', '这处等高点在 8 m。平移用时等于距离除以波速。'],
          String.raw`$t=8/4=2\,\mathrm s$。该处曲线沿 $x$ 正向上升，所以传到 O 后，O 将向上经过这个高度。`
        ),
        ask(
          '从现在到 O 第一次到达波峰，O 处质点一共走过多少厘米？',
          14,
          'cm',
          '波峰向左移动的距离是水平距离。质点走过的路程要分成竖直的两段。',
          ['从此刻开始，O 先向下到最低点，再向上到最高点。', '依次记录三个位移 +2、−4、+4 cm。'],
          String.raw`O 向下走 $6\,\mathrm{cm}$，再向上走 $8\,\mathrm{cm}$，路程是 $14\,\mathrm{cm}$。同期波峰向左传播 $10\,\mathrm m$，两种距离不能混用。`
        )
      ),
    }
  }

  {
    const guess = ([i, j]) => {
      const v = [10, 15, 35, 40, 60, 65][j],
        d = 0.4 * v,
        dx = i ? -d : d
      return { v, d, dx, right: cyclePosition(dx, 10) }
    }
    function shutter(z, done) {
      const { v, d, dx, right } = guess(z),
        dir = Math.sign(dx),
        start = dir > 0 ? 43 : 329
      const X = (x) => start + dir * x * 11
      return pane(
        `候选波向${dir > 0 ? '右' : '左'}，传播 ${d} 米。折合向右移动 ${right} 米。看实线能否对准记录虚线。`,
        r(0, 0, 360, 183, '#143643') +
          r(0, 178, 360, 5, '#79a3a2') +
          rep(21, (j) =>
            l(41 + (293 * j) / 20, 34, 41 + (293 * j) / 20, 171, j % 5 ? '#214752' : '#37636d', 1)
          ) +
          t(94, 22, '初始波形', ivory, 15) +
          t(253, 22, 'P 初始振动方向', ivory, 14) +
          phaseAxis(62, 10, 2, light) +
          frameWave(62, 10, 0, mint) +
          o(187.5, 62, 4.8, sun, ink, 1.5) +
          arrow(187.5, 62, 187.5, 62 + dir * 30, peach, 2.8) +
          star(211, 57, 'P', ivory, 15) +
          t(105, 111, '实线 · 复原', mint, 14) +
          t(266, 111, '虚线 · 照片', peach, 14) +
          phaseAxis(143, 10, 2, light) +
          frameWave(143, 10, right, done ? '#9cf5a9' : mint, { w: 3.5 }) +
          frameWave(143, 10, 4, peach, { head: '6 5', w: 2.1 }) +
          t(180, 206, '实际传播距离 · 每大格 10 m', ink, 14) +
          rep(3, (j) =>
            r(
              Math.min(X(j * 10), X(j === 2 ? 26 : (j + 1) * 10)),
              218,
              j === 2 ? 66 : 110,
              22,
              j % 2 ? '#dbe7ea' : '#c7e5dd'
            )
          ) +
          rep(27, (j) => l(X(j), 238, X(j), j % 5 ? 243 : 247, edge, 1.3)) +
          rep(3, (j) => t(X(j * 10), 264, 10 * j + '', ink, 14)) +
          arrow(start, 229, X(d), 229, blue, 3.3) +
          t(
            180,
            291,
            done ? '向左 16 m，等效于向右 4 m' : `向${dir > 0 ? '右' : '左'} ${d} m · 波速 ${v} m/s`,
            done ? teal : ink,
            15
          ),
        308
      )
    }
    function indistinct(_, done) {
      return pane(
        '两幅完全相同的波形照片，中间隔了一小段时间。',
        coast(182) +
          rep(
            2,
            (j) =>
              phaseAxis(61 + j * 85, 7) +
              frameWave(61 + j * 85, 7, 0, j ? blue : teal) +
              label(22, 67 + j * 85, j ? '后' : '先', ink, 14)
          ) +
          (done
            ? arrow(77.625, 97, 224.125, 97, brick, 2.9) +
              label(283, 103, '一个 λ', brick, 15) +
              dash(77.625, 38, 77.625, 97, edge) +
              dash(224.125, 97, 224.125, 123, edge)
            : '') +
          t(180, 210, done ? '后来这里的波峰，可能是别处传来的' : '两帧重合，波就没有传播吗？', ink, 14),
        226
      )
    }
    function remainder(_, done) {
      return pane(
        '一列向左传播的简谐波，波长九米。第二张照片等效于第一张向右平移三米。',
        rep(
          2,
          (j) =>
            phaseAxis(53 + j * 100, 9) +
            frameWave(53 + j * 100, 9, 3 * j, j ? blue : teal) +
            label(21, 58 + j * 100, j ? '后' : '先', ink, 14)
        ) +
          dim(77.625, 16, 224.125, 16, edge) +
          label(282, 22, '9 m', ink, 14) +
          (done
            ? arrow(224.125, 98, 126.4583, 98, brick, 2.9) +
              label(59, 103, '6 m', brick, 15) +
              dash(224.125, 30, 224.125, 98, edge)
            : arrow(77.625, 98, 126.4583, 98, blue, 2.8) +
              dash(77.625, 30, 77.625, 98, edge) +
              label(164, 103, '3 m', blue, 15)) +
          dash(126.4583, 98, 126.4583, 130, edge) +
          t(180, 212, done ? '同一波峰位置有多种配对方式' : '波向左，找左侧最近的对应波峰', ink, 14),
        226
      )
    }
    function spacing(i, done) {
      const X = (x) => 316 - 8 * x
      return pane(
        '波长九米，向左传播。左移六米及多走整波长后对应相同的照片。',
        phaseAxis(54, 9) +
          frameWave(54, 9, -6, blue) +
          dim(41, 17, 187.5, 17, edge) +
          label(254, 23, 'λ = 9 m', ink, 15) +
          t(180, 110, '向左传播的距离 (m)', ink, 14) +
          ((i === 1 && done) || i === 2 ? r(X(24), 124, X(6) - X(24), 37, fog) : '') +
          arrow(332, 141, 25, 141, ink, 1.5) +
          rep(4, (j) => {
            const d = 6 + 9 * j,
              x = X(d)
            return (
              l(x, 136, x, 148, edge, 1.5) +
              t(x, 166, i || done || j === 0 ? d + '' : '?', ink, 15) +
              (i || done
                ? o(
                    x,
                    140,
                    4.3,
                    i && (done || i === 2) ? (j === 1 || j === 2 ? teal : brick) : blue,
                    white,
                    1.3
                  )
                : '')
            )
          }) +
          t(316, 166, '0', ink, 15) +
          (i === 2 && done ? label(124, 129, '96', teal, 14) + label(196, 129, '60', teal, 14) : '') +
          (done || i === 2 ? dim(196, 183, 268, 183, teal) + label(232, 204, '9 m', teal, 14) : '') +
          t(
            180,
            235,
            [
              done ? '最小左移量 6 m，再加整波长' : '每再走多少米，照片就重复？',
              done ? '只保留 15 m 和 24 m' : '严格区分上下限处的等号',
              done ? '15 m 和 24 m 对应 60、96 m/s' : '两帧间隔 0.25 s',
            ][i],
            ink,
            14
          ),
        250
      )
    }
    function camera(i, done) {
      const snapshots = [0, 3, 1],
        times = ['0 s', '0.30 s', '0.50 s']
      const row = (j, y) =>
        phaseAxis(y, 12) +
        frameWave(y, 12, snapshots[j], j ? blue : teal, { amplitude: 18 }) +
        label(63, y - 25, times[j], ink, 14) +
        (j
          ? label(234, y - 25, '等效右移 ' + snapshots[j] + ' m', blue, 14)
          : label(232, y - 25, '波长 12 m', teal, 14))
      if (i === 3) {
        const shifts = done ? [7.5, -10.5] : [10, -14]
        return pane(
          done
            ? '第三张在零点一五秒时拍摄，两种方向的波形不重合。'
            : '在零点二秒时拍第三张，两种方向的波形重合。比较其他拍摄时刻。',
          t(180, 26, done ? 't = 0.15 s' : '先试 t = 0.20 s', ink, 15) +
            phaseAxis(100, 12) +
            frameWave(100, 12, shifts[0], teal, { amplitude: 31, w: 3.3 }) +
            frameWave(100, 12, shifts[1], brick, { amplitude: 31, w: 2.2, head: '5 4' }) +
            t(91, 166, '实线 · 向右 50 m/s', teal, 14) +
            t(269, 166, '虚线 · 向左 70 m/s', brick, 14) +
            t(180, 211, done ? '新照片能区分两种运动' : '两种复原结果仍然重合', ink, 14),
          226
        )
      }
      return pane(
        '两次拍摄都与零时刻作比较。三张照片的波长相同。',
        row(0, 52) +
          row(1, 122) +
          row(2, 192) +
          (done
            ? rep(3, (j) => dot(41 + (293 * (3 + snapshots[j])) / 24, 34 + 70 * j, 4, brick)) +
              (i === 2
                ? arrow(290, 104, 254, 104, brick, 2.7) + arrow(290, 174, 254, 174, brick, 2.7)
                : arrow(120, 104, 156, 104, teal, 2.7) +
                  (i === 1 ? arrow(120, 174, 156, 174, teal, 2.7) : ''))
            : '') +
          t(
            180,
            242,
            [
              done ? '候选波速 10、50、90 m/s' : '先用前两帧，暂按向右传播',
              done ? '只剩 50 m/s，两次分别前进 15 m、25 m' : '把候选波速代入第二个时差',
              done ? '向左分别走 21 m、35 m 也能对齐' : '方向未知时，再试向左传播',
            ][i],
            ink,
            14
          ),
        257
      )
    }

    islandMissions['P16-2'] = {
      title: '频闪暗房',
      crew: 'flight',
      brief: '校准波向和波速，使两张照片与现场读数都对上。',
      intro:
        '档案里只剩两张波形照片。技术员给初始探头附了一条运动方向记录。对齐两帧，再用现场线索排掉看似相同的复原方案。',
      observe: site(
        '一模一样的两张照片',
        '一列持续传播的简谐横波，前后拍了两张照片。相机不动，两次波形恰好重合。',
        indistinct,
        pick(
          '下面哪种情形可能出现？',
          ['波前进了一个波长', '波前进了半个波长', '照片重合说明绳上各点都未运动'],
          [
            '平移一个波长后，下一轮峰谷正好补到原来位置。',
            '平移半个波长，原来的波峰位置会被什么替代？',
            '两张照片之间的运动是否都拍到了？',
          ],
          ['先给第一张照片中的某个波峰做标记。', '把这个波峰移动到相邻波峰原来的位置，再比较其余部分。'],
          '在连续的周期波列中，沿传播方向每移动一个波长，波形就重复一次。照片完全相同，仍可能已经传播一个或多个完整波长。'
        )
      ),
      operate: lab(
        '复原第二张波形照片',
        String.raw`波长为 $10\,\mathrm m$。两帧相隔 $0.40\,\mathrm s$。照片显示整列波等效向右移动 $4\,\mathrm m$。初始帧中，P 位于上升的过零点。图中竖箭头显示你的方案预言的运动方向。`,
        {
          goal: '使下图实线与照片虚线重合。现场记录还要求 P 初始向上运动，且波速大于 25 m/s、小于 50 m/s。',
          controls: [
            { name: '传播方向', labels: ['向右', '向左'] },
            { name: '波速', labels: ['10 m/s', '15 m/s', '35 m/s', '40 m/s', '60 m/s', '65 m/s'] },
          ],
          picture: shutter,
          meters: (z) => {
            const { d, right } = guess(z)
            return [
              ['实际路程', d + ' m'],
              ['等效右移', right + ' m'],
            ]
          },
          check: (z) => {
            const { d, right, v, dx } = guess(z)
            if (dx > 0)
              return right === 4
                ? '两帧对上了，但 P 的初始速度向下。要让 P 向上，哪侧较高的部分需要传过来？'
                : '同时检查初始 P 的速度。现在右移会让较低的位置先到达 P。'
            if (right !== 4) return `向左 ${d} m 后波峰没对上。先从一个波长中扣去照片显示的右移量。`
            if (v <= 25) return '照片与初始方向都吻合，但速度低于仪器记录。试着让波多走一个完整波长。'
            if (v >= 50) return '方向、形状相符，但超过速度上限。可否在相同时间内少走一个波长？'
            return true
          },
          hints: [
            'P 右边紧挨着的一段位置较高。若要 P 向上，须让右侧波形先到 P。',
            '等效右移 4 m，相当于向左移动 6 m，再加若干个 10 m。',
            String.raw`根据速度范围，距离满足 $25\times0.40<d<50\times0.40$。`,
          ],
          submit: '显影核对',
          pass: '波向左传播 16 m，等效于右移 4 m，速度 40 m/s。若只核对照片，向右 35 m/s 也会重合，但初始 P 的速度方向不符。',
        }
      ),
      discover: site(
        '看起来右移，实际可以左移',
        '另一列简谐波向左传播，波长为 9 m。第二张照片等效于第一张向右移动 3 m。',
        remainder,
        ask(
          '向左传播的最小可能距离是多少？',
          6,
          'm',
          '看第二张照片的第一个波峰。第一张照片中，哪一个波峰从右边过来所走的路最短？',
          ['第一张照片的相邻两个峰相距一个波长。', '最小右移量与最小左移量的和为 9 m。'],
          '在第一张照片的相邻两峰之间，目标波峰距离左峰 3 m，距离右峰 6 m。已知波向左传播，应从右峰量起，最少传播 6 m。'
        )
      ),
      derive: site(
        '把重复次数写进方程',
        String.raw`仍用刚才的两帧。波长为 $9\,\mathrm m$，波向左，最小左移量为 $6\,\mathrm m$。两张照片相隔 $0.25\,\mathrm s$。`,
        spacing,
        pick(
          '令 n 为非负整数，实际传播距离 d 的所有可能值怎样写？单位为米。',
          [String.raw`$d=6+9n$`, String.raw`$d=3+9n$`, String.raw`$d=6+4.5n$`],
          [
            '每多走整整一个波长，第二张照片仍然不变。',
            '3 m 是向右的最小平移量。已经知道波向左。',
            '多走半个波长，会交换波峰和波谷。',
          ],
          ['先放入最小左移量 6 m。', '其余允许的移动必须不改变余下波形，取整倍波长。'],
          String.raw`一个普通波峰和相邻波峰的外观相同。若两帧之间还漏下 $n$ 个整周期，就有 $v\Delta t=6+9n$，并且 $n=0,1,2,\ldots$。`
        ),
        pick(
          String.raw`仪器记录 $24\,\mathrm{m/s}<v\le96\,\mathrm{m/s}$。哪些传播距离还可能成立？`,
          ['15 m 和 24 m', '6 m、15 m 和 24 m', '只有 15 m'],
          ['下限不可取，上限可取。', '当距离为 6 m 时，对应速度恰好是多少？', '注意上限处的不等号含等号。'],
          ['把速度范围两边都乘 0.25 s，变成对距离的限制。', String.raw`$6<d\le24$，再代入 $d=6+9n$。`],
          String.raw`$6<6+9n\le24$，所以 $0<n\le2$。保留 $n=1,2$，距离分别为 $15\,\mathrm m$ 和 $24\,\mathrm m$。`
        ),
        ask(
          '这两种方案对应的频率相差多少？',
          4,
          'Hz',
          '两种距离相差一个波长。先用共同的时差求速度差，再除以波长。',
          [String.raw`$\Delta v=9/0.25$。`, String.raw`同一波长对应 $\Delta f=\Delta v/\lambda$。`],
          String.raw`速度为 $60$ 和 $96\,\mathrm{m/s}$。频率差 $(96-60)/9=4\,\mathrm{Hz}$。相邻解相差一个整周期，所以频率间隔也可直接写成 $1/\Delta t$。`
        )
      ),
      guide: site(
        '换一个拍摄间隔，能唯一确定吗',
        String.raw`某列简谐波的波长为 $12\,\mathrm m$，速率小于 $100\,\mathrm{m/s}$。与 $t=0$ 比，$0.30\,\mathrm s$ 时等效右移 $3\,\mathrm m$，$0.50\,\mathrm s$ 时等效右移 $1\,\mathrm m$。`,
        camera,
        pick(
          '先假定向右传播。仅用 0.30 s 那一帧和速度上限，可得到哪些候选波速？',
          ['10、50、90 m/s', '10、30、50 m/s', '只有 10 m/s'],
          [
            '实际距离是 3 m、15 m 或 27 m。',
            '波每多走一整波长，速度应增加多少？',
            '3 m 只是最小右移量。30 m 以内还有哪些同样的波形？',
          ],
          [String.raw`右移距离为 $3+12n$ 米。`, '0.30 s 内前进不足 30 m。'],
          String.raw`$v=(3+12n)/0.30=10+40n$。因 $v<100\,\mathrm{m/s}$，所以 $n=0,1,2$。`
        ),
        ask(
          '依然假设向右传播，同时符合 0.50 s 那一帧的速度是多少？',
          50,
          'm/s',
          '对第二帧的时差也从 0 s 算起。将三个候选速度分别乘 0.50 s。',
          ['得到 5、25、45 m。', '减掉若干个 12 m 后，余量应为 1 m。'],
          String.raw`只有 $25=2\times12+1$，所以右行波速为 $50\,\mathrm{m/s}$。`
        ),
        ask(
          '若向左传播，同时满足这三张照片的波速是多少？',
          70,
          'm/s',
          '要把两次等效右移都换成最小左移量。两个间隔可以分别漏过不同数目的整波长。',
          [
            '0.30 s 时最少左移 9 m，0.50 s 时最少左移 11 m。',
            '先从 0.30 s 得出候选 30、70 m/s，再按 0.50 s 检验。',
          ],
          String.raw`左移 $21\,\mathrm m$ 和 $35\,\mathrm m$，分别相当于右移 $3\,\mathrm m$ 和 $1\,\mathrm m$。两者对应同一波速 $70\,\mathrm{m/s}$。`
        ),
        pick(
          '要用补拍的一张照片区分这两个候选方案，应选哪个时刻？',
          ['0.15 s', '0.10 s', '0.40 s'],
          [
            '0.15 s 时，两种波形相差一个半波长。',
            '0.10 s 内两种方案相向的平移量之和恰是一个波长。',
            '0.40 s 时，两列候选波的平移量之和是 48 m。',
          ],
          [
            '两种候选波方向相反，比较差异要把两段路程相加。',
            String.raw`若 $(50+70)t$ 为 $12\,\mathrm m$ 的整数倍，波形仍会重合。`,
          ],
          String.raw`$t=0.15\,\mathrm s$ 时，右移 $7.5\,\mathrm m$ 与左移 $10.5\,\mathrm m$ 相差 $18\,\mathrm m$，即 $1.5$ 个波长。峰谷交换，最容易分辨。`
        )
      ),
    }
  }

  {
    const S = [
      [84, 117],
      [276, 117],
    ]
    // Signed r1−r2 values of +1 m at P and −2 m at Q.
    const sensors = [
      [180 + (32 * 7) / 12, 117 - 32 * Math.sqrt(16 - (43 / 12) ** 2)],
      [180 - (32 * 4) / 3, 117 - 32 * Math.sqrt(9 - (5 / 3) ** 2)],
    ]
    const response = ([i, j]) => {
      const w = 4 / [1, 1.5, 2, 2.5, 3][i],
        phase = [0, 0.25, 0.5, -0.25][j]
      const strength = (x, y) => {
        const [a, b] = S.map(([u, v]) => Math.hypot(x - u, y - v) / 32)
        return Math.abs(Math.cos(Math.PI * ((a - b) / w + phase)))
      }
      const [A, B] = sensors.map((pt) => 2 * strength(...pt))
      return { w, strength, A, B }
    }
    const samples = new Map()
    function basin(z, done) {
      const { w, strength, A, B } = response(z),
        key = z.join('-')
      if (!samples.has(key)) samples.set(key, intensityMap(20, 13, 80, 40, 4, strength))
      return pane(
        `稳态振幅俯视图。波长 ${fmt(w)} 米，P 的合振幅为 ${fmt(A)} 毫米，Q 为 ${fmt(B)} 毫米。深蓝振幅小，橙黄振幅大。`,
        panel(8, 4, 344, 180, 'slate') +
          r(16, 9, 328, 169, ink) +
          samples.get(key) +
          rep(2, (j) => {
            const [x, y] = sensors[j]
            return (
              S.map(([u, v]) => dash(u, v, x, y, ivory, 1.4)).join('') +
              o(x, y, 6.4, ink, ivory, 1.8) +
              dot(x, y, 2.4, done ? mint : sun) +
              label(x + (j ? -15 : 15), y - 5, j ? 'Q' : 'P', ink, 16)
            )
          }) +
          rep(2, (j) => sourceDisk(...S[j], j ? mint : sun) + label(S[j][0], 148, j ? '乙' : '甲', ink, 15)) +
          gridKey(120, 196, 13) +
          t(93, 207, '0', ink, 14) +
          t(277, 207, '2 mm', ink, 14) +
          t(180, 234, '稳态振幅 · 甲、乙到探头的距离', ink, 14) +
          t(93, 259, 'P　4 m、3 m', brick, 15) +
          t(264, 259, 'Q　3 m、5 m', blue, 15) +
          t(180, 283, done ? 'P 稳定相消，Q 振幅最大' : '先看两条虚线的路程差', done ? teal : ink, 14),
        297
      )
    }
    function vanish(_, done) {
      const bump = (x, c, s) =>
        Math.abs(x - c) < 39 ? s * (1 + Math.cos((Math.PI * (x - c)) / 39)) * 0.5 : 0
      const at = (x, c, s) => [x, 113 - 42 * bump(x, c, s)]
      return pane(
        '绳上两个形状相同、方向相反的单脉冲相向传播。一个向上凸起，一个向下凹进。',
        coast(160) +
          (done
            ? rep(2, (j) => curve((x) => at(x, 180, j ? -1 : 1), 22, 338, j ? brick : blue, 2, 148, '4 3')) +
              l(22, 113, 338, 113, ink, 3)
            : curve((x) => [x, 113 - 42 * (bump(x, 91, 1) + bump(x, 269, -1))], 22, 338, teal, 3.1, 148)) +
          arrow(76, 48, 134, 48, blue, 2.8) +
          arrow(284, 48, 226, 48, brick, 2.8) +
          label(180, 26, '两脉冲相向而行', ink, 14) +
          t(180, 192, done ? '重合瞬间，各点位移相加都为零' : '两脉冲形状完全相同，高低刚好相反', ink, 14) +
          t(180, 216, done ? '稍后还会各自沿原方向继续传播' : '两者恰好完全重合时，绳形怎样？', edge, 14),
        231
      )
    }
    function silent(_, done) {
      const trace = (t) => [56 + 132 * t, 115 - 50 * Math.sin(Math.PI * 2 * t)]
      return pane(
        '记录甲、乙两个位置随时间的位移。甲始终为零，乙仅在特定时刻为零。',
        arrow(41, 115, 336, 115, edge, 1.4) +
          arrow(56, 188, 56, 24, edge, 1.4) +
          t(33, 26, 'y', ink, 15) +
          t(342, 137, 't', ink, 15) +
          curve(trace, 0, 2, blue, 2.8, 92) +
          l(56, 115, 320, 115, brick, 2.8) +
          label(126, 41, '乙', blue, 15) +
          label(200, 142, '甲', brick, 15) +
          dash(188, 55, 188, 184, ink) +
          o(188, 115, 4.5, sun, ink, 1.3) +
          (done ? dim(278, 65, 278, 165, blue) + label(304, 146, '2A', blue, 14) : '') +
          t(180, 211, done ? '乙的位移周期变化，振幅并不为零' : '同一时刻，两条记录都经过零点', ink, 14),
        225
      )
    }
    function overlap(i, done) {
      const R = 35,
        P = [69, 48]
      return pane(
        '甲、乙相距四米，D 到甲三米、到乙五米。一列波比另一列多走两米。',
        coast(169) +
          panel(33, 24, 210, 150, 'azure') +
          r(40, 30, 195, 138, '#d2e9e7') +
          l(P[0], P[1], P[0], P[1] + 3 * R, blue, 2.4) +
          l(P[0], P[1], P[0] + 4 * R, P[1] + 3 * R, brick, 2.4) +
          dash(69, 153, 209, 153, edge) +
          sourceDisk(69, 153) +
          sourceDisk(209, 153, mint) +
          label(63, 125, '3 m', blue, 15) +
          label(154, 96, '5 m', brick, 15) +
          label(139, 157, '4 m', ink, 14) +
          label(70, 193, '甲', blue, 15) +
          label(210, 193, '乙', brick, 15) +
          o(...P, 5, sun, ink, 1.5) +
          label(89, 48, 'D', ink, 15) +
          (i || done
            ? label(297, 46, '路程差', ink, 14) + label(297, 71, '2 m', ink, 15)
            : label(297, 70, '谁先到？', ink, 14)) +
          (i || done ? label(297, 108, '传播时差', ink, 14) + label(297, 132, '0.50 s', ink, 15) : '') +
          (i && done
            ? label(297, 172, ['', '相差半周期', '相差一周期'][i], i === 1 ? brick : teal, 14)
            : '') +
          t(
            180,
            222,
            [
              done ? '先到 D 的波已单独作用半秒' : '两源同时起振，波速相同',
              done ? '两列波都到达后，位移恰好反向' : '两源同相，振动周期为 1 s',
              done ? '乙再晚半个周期发出，到 D 时同相' : '乙改为晚半个周期起振',
            ][i],
            ink,
            14
          ),
        236
      )
    }
    function reef(i, done) {
      if (i === 2) {
        return pane(
          '在同一浅水区，波分别通过宽二米和二十米的两处狭缝。两侧图使用相同空间比例。',
          rep(2, (j) => {
            const x = 12 + 176 * j,
              gap = j ? 70 : 7
            return (
              r(x, 36, 158, 164, j ? '#cfe5e8' : '#d1e5e8') +
              rep(4, (n) => l(x + 5 + n * 11.2, 37, x + 5 + n * 11.2, 199, blue, 1.9)) +
              panel(x + 47, 36, 11, 82 - gap, 'slate') +
              panel(x + 47, 118 + gap, 11, 82 - gap, 'slate') +
              t(x + 76, 24, j ? '缝宽 20 m' : '缝宽 2 m', ink, 15) +
              (done
                ? rep(7, (n) => {
                    const radius = 11.2 * (n + 1)
                    return j
                      ? l(x + 58 + radius, 48, x + 58 + radius, 188, teal, 2.1)
                      : arc(x + 58, 118, radius, -90, 90, teal, 2.1)
                  })
                : '')
            )
          }) +
            t(
              180,
              226,
              done ? '出射波面示意 · 较窄的缝使波明显散开' : '波长 1.6 m · 两侧空间标尺相同',
              ink,
              14
            ),
          240
        )
      }
      if (i === 3) {
        return pane(
          '巡检船沿波的传播直线迎着波峰驶来，船速二米每秒。',
          horizon(113) +
            water(113, 67) +
            rep(7, (j) => l(28 + 46 * j, 116, 28 + 46 * j, 177, teal, 3.1)) +
            barge(234, 113, 91, 'ochre') +
            walker(238, 113, 1.3, -1) +
            arrow(226, 55, 186, 55, brick, 3) +
            label(253, 56, '2 m/s', brick, 15) +
            arrow(35, 85, 115, 85, blue, 3) +
            label(73, 67, '4 m/s', blue, 15) +
            dim(74, 148, 120, 148, edge) +
            label(96, 139, '1.6 m', ink, 14) +
            (done ? arrow(34, 199, 154, 199, teal, 3) + t(236, 204, '相对速率 6 m/s', teal, 15) : '') +
            t(180, 233, done ? '船上每秒遇到 3.75 个波峰' : '同一直线上相向运动 · 波峰间距不变', ink, 14),
          247
        )
      }
      // Frontal traces share their intersections at the depth boundary.
      const wavelets = (sine, above) => {
        const slope = -sine / Math.sqrt(1 - sine * sine)
        return rep(11, (j) => {
          const x = 178 + (j - 4) * 91.2
          const d = ((above ? 19 : 199) - 106) / slope
          const u = Math.max(12, Math.min(x, x + d)),
            v = Math.min(348, Math.max(x, x + d))
          return u < v
            ? l(u, 106 + (u - x) * slope, v, 106 + (v - x) * slope, above ? '#76abbb' : '#75b0a8', 2.4)
            : ''
        })
      }
      const drawRay = (sine, L, sgn, c) => {
        const dx = L * sine,
          dy = L * Math.sqrt(1 - sine ** 2)
        return sgn < 0 ? arrow(178 - dx, 106 - dy, 178, 106, c, 3) : arrow(178, 106, 178 + dx, 106 + dy, c, 3)
      }
      return pane(
        '波从深水斜入浅水，入射角从法线量起为三十度。',
        r(12, 19, 336, 87, '#c8e5ed') +
          r(12, 106, 336, 93, '#dcf0de') +
          wavelets(0.5, true) +
          (i || done ? wavelets(1 / 3, false) : '') +
          l(12, 106, 348, 106, ink, 1.6) +
          dash(178, 19, 178, 200, ink, 1.6) +
          drawRay(0.5, 89, -1, blue) +
          (i || done ? drawRay(1 / 3, 89, 1, teal) : '') +
          arc(178, 106, 38, 240, 270, edge, 1.7) +
          label(184, 53, '30°', blue, 14) +
          label(69, 43, '深水 6 m/s', blue, 14) +
          label(68, 157, '浅水 4 m/s', teal, 14) +
          (i ? label(260, 145, done ? 'sin θ₂ = 1/3' : 'θ₂ ?', ink, 14) : label(266, 57, '2.5 Hz', ink, 15)) +
          t(
            180,
            230,
            i
              ? done
                ? '折射方向更靠近法线'
                : '角度从虚线法线量起'
              : done
                ? '节拍不变，波峰间距变小'
                : '斜线表示波峰 · 箭头表示传播方向',
            ink,
            14
          ),
        244
      )
    }

    islandMissions['P16-3'] = {
      title: '双源静音湾',
      crew: 'tower',
      brief: '调整两台振源，让一个探头安静，另一个振动最强。',
      intro:
        '水槽一侧要清除沉积物，另一端的精密探头却怕振动。用两台同步振源，把强振动区和静止区分别移到指定位置。',
      observe: site(
        '相遇时，绳子还在振动吗',
        '同一绳上两个形状完全相同、上下相反的单脉冲相向而行。它们在绳上传播时不衰减。',
        vanish,
        pick(
          '两个脉冲的中心恰好重合时，会看到什么？',
          ['绳瞬时拉成直线，随后两脉冲继续传播', '两个脉冲永久消失', '向上的脉冲撞回来，向下的也原路返回'],
          [
            '同一点处两个位移代数相加，恰好为零。',
            '那一刻位移为零意味着每个点的速度也为零吗？',
            '相遇处没有固定端或障碍物。',
          ],
          [
            '找两个脉冲中相对应的点。',
            '同一位置的位移一个向上，一个向下，大小相同。相遇前后各自仍按原规律传播。',
          ],
          '在线性波模型中，每一点的合位移等于两列波各自引起的位移之和。完全重合时位移抵消，绳暂时变直，各质点不一定静止。两脉冲继续沿原方向传播。'
        )
      ),
      operate: lab(
        '给两处探头分配振幅',
        String.raw`甲、乙两源同频，振动方向相同，波速 $4\,\mathrm{m/s}$。用理想线性模型，忽略衰减和反射。每一列波单独引起 $1\,\mathrm{mm}$ 振幅。图上两组距离分别从甲、乙量起。`,
        {
          goal: '调频率和起振节拍。稳态后，P 的合振幅为零，Q 的合振幅达到 2 mm。深蓝是弱区，橙黄是强区。',
          controls: [
            { name: '两源共同频率', labels: ['1 Hz', '1.5 Hz', '2 Hz', '2.5 Hz', '3 Hz'] },
            { name: '起振节拍', labels: ['同相', '乙超前 1/4 周期', '反相', '甲超前 1/4 周期'] },
          ],
          picture: basin,
          meters: (z) => {
            const { w, A, B } = response(z)
            return [
              ['波长', fmt(w) + ' m'],
              ['P 合振幅', fmt(A) + ' mm'],
              ['Q 合振幅', fmt(B) + ' mm'],
            ]
          },
          check: (z) => {
            const { A, B } = response(z)
            if (A < 0.0001 && B > 1.9999) return true
            if (A < 0.0001)
              return 'P 已相消，但 Q 还没有同相叠加。比较两处路程差时，要留意每处究竟是哪一列波先到。'
            if (B > 1.9999) return 'Q 已达到最大振幅。P 的两列波需要错开半个周期，才会一直相消。'
            if (A > 1.9999 && B < 0.0001)
              return '两处的强弱恰好相反。在频率不变的情况下，把一个源的相位改变半个周期试试。'
            if (z[1] !== 0)
              return '先让两源同时同向起振，只比较路程差与波长的关系，看看能否让 P 落在最深的蓝色区域。'
            return '若两源同相，路程差是整波长时加强，半个波长的奇数倍时减弱。现在 P 的路程差为 1 m。'
          },
          hints: [
            '分别取到同一探头的两段距离之差。P 相差 1 m，Q 相差 2 m。',
            '先让甲、乙同相。如果到 P 的路程差是半个波长，到 Q 的路程差就是一个波长。',
            String.raw`从这一波长出发，使用 $f=v/\lambda$ 选频率。`,
          ],
          submit: '启动双源',
          pass: '两源同相，频率 2 Hz，波长 2 m。到 P 的路程相差半个波长，位移相消。到 Q 的路程相差一个波长，两列波同相，合振幅 2 mm。',
        }
      ),
      discover: site(
        '看一张照片能认出静止点吗',
        '图中记录的是相同频率的两列波叠加后，在甲、乙两处的合位移随时间的变化。虚线处两者都为零。',
        silent,
        pick(
          '在这两处中，哪一处可以确认为稳定相消？',
          ['只有甲', '只有乙', '甲和乙都可以'],
          [
            '甲的整条时间记录都为零。',
            '乙在其他时刻有明显的正负位移。',
            '这一个时刻重合，整条时间记录也重合吗？',
          ],
          ['振幅看的是偏离平衡位置的最大距离。', '沿时间轴继续观察。哪一点在不断地过零，哪一点始终为零？'],
          '甲始终不动，振幅为零。乙只是此刻经过平衡位置，其他时刻仍有位移。稳定干涉中，强弱分布描述的是振幅，不能用某一瞬间的位移代替。'
        )
      ),
      derive: site(
        '路程差怎样变成到达时差',
        String.raw`两个振源甲、乙相距 $4\,\mathrm m$，均从平衡位置向上起振。周期 $1\,\mathrm s$，波速 $4\,\mathrm{m/s}$。D 距甲 $3\,\mathrm m$、距乙 $5\,\mathrm m$，两列波在 D 处振幅相等，振动方向相同。`,
        overlap,
        ask(
          '两源同时起振。第一列波到达 D 后，还要等多久第二列波才到？',
          0.5,
          's',
          '两段路分别除以相同的波速，再求时差。',
          ['先确定甲、乙哪一源离 D 更近。', String.raw`$\Delta t=(5-3)/4$。`],
          String.raw`甲的波经过 $0.75\,\mathrm s$ 到达，乙的波需 $1.25\,\mathrm s$，相差 $0.50\,\mathrm s$。只到达一列波的那段时间还不能谈两波干涉。`,
          1
        ),
        pick(
          '两波均到达 D 后，这里将怎样振动？',
          ['始终相消', '振幅加倍', '时而加强、时而减弱'],
          [
            '相差半个周期，两个位移始终反号。',
            '从甲来的波已先振了半周期。两波在 D 还能同时向上起振吗？',
            '两波同频，路程差不变，到达同一点的相位差会变化吗？',
          ],
          [
            '上一问的时差占周期的几分之几？',
            '同一质点相隔半个周期的位移正好反号。还要利用两列波等振幅的条件。',
          ],
          String.raw`$\lambda=vT=4\,\mathrm m$，路程差 $2\,\mathrm m$ 对应半周期。两波在 D 处振幅相同且反相，合振幅为零。若振幅不同，减弱处仍会振动。`
        ),
        pick(
          '改为乙比甲晚 0.50 s 才从平衡位置向上起振。两波均到达后，D 怎样振动？',
          ['稳定加强', '仍始终相消', '频率减半'],
          [
            '发出晚半周期，传播又多用半周期。',
            '两源的起振节拍也变了，只看路程差会漏掉哪段时间？',
            '推迟启动没有改变单位时间内完成的振动次数。',
          ],
          ['乙到 D 更远，又比甲晚起振。两段延迟需要相加。', '起振时间差加上传播时间差，比较总延迟和周期。'],
          String.raw`乙的同一状态晚 $0.50+0.50=1.00\,\mathrm s$ 到达，刚好晚一个完整周期。此后两列波在 D 同相，合振幅是单列波振幅的两倍。`
        )
      ),
      guide: site(
        '从礁区到防波堤',
        String.raw`一列频率 $2.5\,\mathrm{Hz}$ 的平面水波从深水斜入浅水，波速从 $6\,\mathrm{m/s}$ 变为 $4\,\mathrm{m/s}$。边界固定，入射方向与法线成 $30^\circ$。只考虑透过的波。`,
        reef,
        ask(
          '浅水区相邻波峰间的垂直距离是多少？',
          1.6,
          'm',
          '固定边界两侧的振动节拍相同，波速可以变。相邻波峰线之间的垂直距离就是波长。',
          ['波源每秒发出 2.5 个周期的波。', String.raw`浅水区仍用 $f=2.5\,\mathrm{Hz}$，$\lambda=v/f$。`],
          String.raw`边界两边在同一点不能有不同的振动频率。浅水区波长为 $4/2.5=1.6\,\mathrm m$。深水区波长为 $2.4\,\mathrm m$。`,
          1
        ),
        pick(
          String.raw`设折射角为 $\theta_2$，也从法线量。相邻波峰线在边界上的交点间距相同，由此可得什么？`,
          [String.raw`$\sin\theta_2=1/3$`, String.raw`$\sin\theta_2=3/4$`, String.raw`$\sin\theta_2=1/2$`],
          [
            '波速降低，传播方向更靠近法线。',
            '速度变小时，波峰间的垂直距离也应缩小。',
            '若方向不变，新的波峰线还能在原交点连续相接吗？',
          ],
          [
            String.raw`设沿边界相邻交点间距为 $D$，垂直于波峰线的距离为 $D\sin\theta$。`,
            String.raw`$\lambda_1/\sin30^\circ=\lambda_2/\sin\theta_2$。`,
          ],
          String.raw`$\sin\theta_2=(1.6/2.4)\sin30^\circ=1/3$。传播方向朝法线偏转，这种跨过边界的转向属于折射。`
        ),
        pick(
          '浅水中波沿堤面法线入射，堤上两处相距很远的开口宽 2 m 和 20 m。哪里更容易看到波绕到开口后方两侧？',
          ['2 m 开口后', '20 m 开口后', '宽度不影响绕射'],
          [
            '开口宽度与波长接近，衍射明显。',
            '更宽的开口可能让更多能量通过。题目比较的是向侧方扩散的程度。',
            '比较开口宽度与波长的比值。',
          ],
          ['回到浅水区的波长 1.6 m。', '当开口尺寸与波长相近或更小时，衍射更明显。'],
          '2 m 和波长同一数量级，开口后波峰线明显弯曲。这里介质没有改变，辨认出的现象是衍射。宽开口的边缘也有衍射。'
        ),
        ask(
          '巡检船在无水流的浅水区以 2 m/s 沿原波列迎着波峰驶来。船上每秒遇到多少个波峰？',
          3.75,
          'Hz',
          '船迎波行驶，要用波峰相对船的速率除以相邻峰间距。',
          ['在水的参考系中，波速仍为 4 m/s。船与波峰相向，接近速率为 6 m/s。', '相邻峰间距仍为 1.6 m。'],
          String.raw`单位时间内波峰相对船移动 $4+2=6\,\mathrm m$，船上遇峰频率为 $6/1.6=3.75\,\mathrm{Hz}$。相对运动使接收频率改变，属于多普勒效应。`,
          2
        )
      ),
    }
  }

  {
    function piston(_, done) {
      return pane(
        '两辆车在水平轨道粘连，之后碰到右端固定的弹簧。只取两车为系统。',
        coast(141) +
          elevated(141) +
          carrier(92, 141, 2, 'azure') +
          carrier(162, 141, 3, 'ochre') +
          panel(121, 123, 12, 14, 'jade') +
          panel(320, 49, 22, 93, 'slate') +
          spring(196, 125, 320, 8, 10) +
          arrow(87, 79, 159, 79, blue, 2.7) +
          label(123, 60, '共同速度', blue, 14) +
          (done
            ? arrow(203, 88, 153, 88, brick, 3) +
              label(245, 87, '弹簧推力', brick, 14) +
              p('M49 36H202V154H49Z', teal, 1.8, 'none', '6 4')
            : '') +
          label(269, 31, '弹簧右端固定', ink, 14) +
          t(180, 193, done ? '虚线框只圈住两辆车，弹簧在框外' : '两辆车已经粘住，接下来受谁推动？', ink, 14),
        210
      )
    }
    function buffer([i, j]) {
      const M = [1, 2, 4, 6][i],
        force = [3, 6, 12, 18][j],
        speed = 12 / (M + 2)
      const K = 0.5 * (M + 2) * speed ** 2,
        loss = 36 - K
      // F x + ½ kx² = K, with k=12 N/m. Select the positive root.
      const x = (2 * K) / (Math.sqrt(force ** 2 + 24 * K) + force)
      return { M, force, speed, K, loss, x, peak: force + 12 * x }
    }
    function brakes(z, done) {
      const { M, force, loss, x, peak } = buffer(z),
        X = (d) => 113 + 94 * d,
        a = X(x)
      const deck = (end) =>
        carrier(end - 68, 171, 2, 'azure', 0.68) +
        carrier(end - 23, 171, M, 'ochre', 0.68) +
        panel(end - 50, 158, 10, 9, 'jade')
      const widths = [loss, force * x, 6 * x * x],
        colors = [brick, blue, teal]
      let u = 27
      return pane(
        `待挂车辆 ${M} 千克，阻力 ${force} 牛。最大压缩量 ${fmt(x)} 米，制动合力最大 ${fmt(peak)} 牛。`,
        coast(82) +
          rail(0, 82, 360, 9) +
          carrier(56, 82, 2, 'azure') +
          carrier(199, 82, M, 'ochre') +
          arrow(95, 62, 145, 62, blue, 2.8) +
          label(65, 30, '甲 2 kg', blue, 15) +
          label(124, 48, '6 m/s', ink, 14) +
          label(198, 30, `乙 ${M} kg`, rust, 15) +
          label(290, 63, '碰前静止', ink, 14) +
          r(0, 92, 360, 90, '#e5efeb') +
          rail(0, 171, 360, 9) +
          panel(329, 96, 21, 76, 'slate') +
          tint(0.23, deck(X(0))) +
          deck(a) +
          panel(a - 1, 125, 10, 46, done ? 'jade' : 'slate') +
          spring(a + 9, 157, 329, 6, 7) +
          r(a + 8, 132, 322 - a, 6, edge) +
          r(a + 10, 133, 320 - a, 2, ivory) +
          panel(285, 125, 44, 20, 'azure') +
          rep(6, (j) => r(289 + 6 * j, 130, 4, 10, j < force / 3 ? orange : ink)) +
          dash(X(0), 124, X(0), 185, edge) +
          dash(X(1), 98, X(1), 186, done ? teal : brick, 1.9) +
          label(60, 116, '最大压缩', ink, 14) +
          label(X(1) + 31, 116, '目标', done ? teal : brick, 14) +
          rule(X, 188, 0, 2, 0.25, [0, 1, 2]) +
          t(333, 210, 'm', ink, 14) +
          widths
            .map((n, i) => {
              const bar = r(u, 227, n * 8.5, 14, colors[i])
              u += n * 8.5
              return (
                bar +
                t(65 + 115 * i, 263, ['碰撞损失', '阻尼耗能', '弹簧储能'][i], colors[i], 14) +
                t(65 + 115 * i, 286, fmt(n) + ' J', colors[i], 14)
              )
            })
            .join(''),
        300
      )
    }
    function restored(_, done) {
      return pane(
        '碰后两车压缩弹簧并驱动阻尼器，达到第一次停止的位置。',
        coast(143) +
          rail(0, 143, 360, 10) +
          panel(319, 42, 23, 102, 'slate') +
          carrier(111, 143, 2, 'azure') +
          carrier(181, 143, 3, 'ochre') +
          panel(141, 125, 11, 12, 'jade') +
          panel(214, 71, 11, 72, 'slate') +
          spring(225, 126, 319, 7, 7) +
          panel(266, 77, 53, 24, 'azure') +
          r(225, 84, 48, 9, edge) +
          r(225, 85, 48, 3, light) +
          label(282, 50, '阻尼器', blue, 15) +
          label(135, 48, '弹簧', teal, 15) +
          p('M135 58L245 115', teal, 1.6, 'none', '4 3') +
          (done ? arrow(215, 76, 150, 76, teal, 3) + r(273, 82, 34, 10, orange) : '') +
          t(180, 185, done ? '弹簧有恢复原长的趋势，阻尼器发热' : '两车第一次停下，能量去了哪里？', ink, 14),
        202
      )
    }
    function ledger(i, done) {
      if (i === 2) {
        return pane(
          '两车粘住后，速度为每秒三米，而后沿光滑斜坡上升。',
          coast(163) +
            rail(0, 163, 144, 8) +
            curve((t) => [144 + 188 * t, 163 - 97 * t * t], 0, 1, edge, 7) +
            curve((t) => [144 + 188 * t, 163 - 97 * t * t], 0, 1, '#6fb6aa', 2.7) +
            carrier(50, 163, 2, 'azure', 0.75) +
            carrier(101, 163, 1, 'ochre', 0.75) +
            panel(70, 146, 10, 12, 'jade') +
            arrow(75, 107, 139, 107, blue, 2.7) +
            label(104, 87, '3 m/s', blue, 15) +
            (done
              ? tint(
                  0.78,
                  g(297, 94, carrier(-17, -2, 2, 'azure', 0.51) + carrier(17, -2, 1, 'ochre', 0.51), -40)
                )
              : '') +
            dim(237, 97, 237, 163, teal) +
            label(221, 70, done ? '升高 0.45 m' : '最大高度 ?', teal, 15) +
            t(180, 205, done ? '动能减至零，重力势能增加 13.5 J' : '上升阶段没有摩擦或碰撞', ink, 14),
          220
        )
      }
      return pane(
        '左车质量二千克，初速度向右每秒五米。右车质量一千克，初速度向左每秒一米。',
        coast(186) +
          pairShot(79, 73, 268, 5, -1, 2, 1, '初') +
          label(172, 34, '正方向向右', ink, 14) +
          label(76, 110, '2 kg', blue, 14) +
          label(273, 110, '1 kg', rust, 14) +
          rail(0, 182, 360, 8) +
          carrier(134, 182, 2, 'azure') +
          carrier(204, 182, 1, 'ochre') +
          panel(163, 165, 12, 13, 'jade') +
          (i || done
            ? arrow(219, 128, 253, 128, blue, 2.8) + label(284, 133, '+3 m/s', blue, 14)
            : label(172, 136, '共速 ?', ink, 14)) +
          (i && done ? r(52, 205, 255, 12, brick) + r(52, 205, 135, 12, teal) : '') +
          t(
            180,
            238,
            [
              done ? '两车总动量 +9 kg·m/s，碰后共速' : '碰撞极短 · 两车粘住',
              done ? '保留 13.5 J，损失 12 J' : '把碰前、碰后的总动能分别相加',
            ][i],
            ink,
            14
          ),
        252
      )
    }
    function challenge(i, done) {
      if (i < 2) {
        const theta = (Math.acos(0.2) * 180) / Math.PI,
          reb = (Math.acos(0.8) * 180) / Math.PI
        return pane(
          '摆球下落零点八米，在最低点与静止小车正碰，反弹后回升零点二米。',
          coast(165) +
            rail(125, 165, 360, 10) +
            carrier(178, 165, 3, 'azure') +
            arc(136, 37, 110, 90, 90 + theta, edge, 1.6, '5 3') +
            tint(0.35, bobAt(136, 37, 110, -theta, 9)) +
            bobAt(136, 37, 110, 0, 9) +
            pendulumPin(136, 37) +
            label(59, 27, '1 kg', ink, 15) +
            label(234, 144, '3 kg', ink, 15) +
            dim(22, 59, 22, 147, edge) +
            label(58, 96, '0.8 m', ink, 14) +
            (i
              ? tint(0.79, bobAt(136, 37, 110, -reb, 9, 'clay')) +
                dim(86, 125, 86, 147, brick) +
                label(53, 174, '0.2 m', brick, 14) +
                arrow(123, 144, 91, 144, brick, 2.7) +
                (done
                  ? arrow(202, 108, 234, 108, blue, 2.7) + label(258, 95, '2 m/s', blue, 15)
                  : label(233, 90, 'v ?', blue, 15))
              : done
                ? arrow(136, 116, 200, 116, blue, 2.7) + label(240, 120, '4 m/s', blue, 15)
                : '') +
            t(
              180,
              208,
              i
                ? done
                  ? '摆球向左反弹，小车向右运动'
                  : '反弹高度可以给出离开瞬间的速率'
                : '先看摆球从释放点到最低点的过程',
              ink,
              14
            ),
          223
        )
      }
      const theta = (Math.atan(0.75) * 180) / Math.PI,
        C = 184
      return pane(
        '小车滑上粗糙斜坡。斜面向右上，倾角的正弦为零点六，余弦为零点八。',
        coast(178) +
          rail(0, 178, 80, 9) +
          f('M80 178 Q94 178 110 166 L314 13V178Z', '#d5e5da') +
          p('M80 178 Q94 178 110 166 L314 13', edge, 6) +
          arc(94, 178, 56, -theta, 0, edge, 1.7) +
          label(184, 163, 'θ', ink, 15) +
          tint(0.48, carrier(50, 178, 3, 'azure')) +
          g(94 + 0.8 * C, 178 - 0.6 * C, carrier(0, -3, 3, 'azure', 0.83), -theta) +
          dim(128, 190, 112 + 0.8 * C, 202 - 0.6 * C, teal) +
          label(261, 142, i === 3 || done ? '0.25 m' : 's ?', teal, 15) +
          (i === 2
            ? arrow(83, 123, 139, 81, blue, 2.8) + label(65, 108, '2 m/s', blue, 14)
            : (done ? arrow(196, 71, 132, 119, brick, 3) : '') + label(101, 66, '能否返回？', ink, 14)) +
          t(
            180,
            220,
            i === 2
              ? '上滑时，重力分力与摩擦力都沿坡向下'
              : done
                ? '静摩擦力有上限，车会沿坡返回'
                : '此刻速度为零，先比较沿坡的力',
            ink,
            14
          ),
        234
      )
    }

    islandMissions['P31-1'] = {
      title: '缓冲机库',
      crew: 'belt',
      brief: '分开计算碰撞和制动，让编组车停在检修点。',
      intro:
        '救援车要先接上工具车，再由弹簧和阻尼器共同制动。接头受损和刹车过载都会中断运输。为车组匹配载荷与阻力。',
      observe: site(
        '碰撞后还能把动量沿用到底吗',
        '两车在水平光滑轨道上碰撞并粘住，随后一起压缩右端固定在墙上的弹簧。只取两辆车作为系统。',
        piston,
        pick(
          '压缩过程中，两车系统的水平总动量怎样变化？',
          ['向右的总动量逐渐减小', '仍等于刚碰后的总动量', '左车受到右车的力，所以系统向右的总动量增大'],
          [
            '弹簧给车组向左的外力。',
            '把两辆车圈起来。弹簧的另一端连在系统内还是系统外？',
            '两车之间的力是一对内力，改变系统总动量的力来自哪里？',
          ],
          ['分清两车相互作用与弹簧对车组的力。', '向右为正。外力冲量为负时，系统动量怎样变？'],
          '短暂碰撞时水平外力冲量可以忽略，适合用水平动量守恒。压缩过程中，弹簧给车组的外力不断累积冲量。到最大压缩处，车组动量减至零。'
        )
      ),
      operate: lab(
        '把停车位置调到检修标线',
        String.raw`甲车 $2\,\mathrm{kg}$，以 $6\,\mathrm{m/s}$ 撞上静止的乙车并粘住。短暂碰撞结束后，两车开始压缩原长弹簧，劲度系数 $12\,\mathrm{N/m}$，同时受到阻尼器的恒定阻力。不计轨道摩擦。`,
        {
          goal: '让两车第一次停止时恰好压缩 1 m。碰撞损失不超过 20 J，制动阶段弹簧与阻尼器的合力大小不超过 25 N。',
          controls: [
            { name: '乙车质量', labels: ['1 kg', '2 kg', '4 kg', '6 kg'] },
            { name: '阻尼器的阻力', labels: ['3 N', '6 N', '12 N', '18 N'] },
          ],
          picture: brakes,
          meters: (z) => {
            const { x, loss, peak } = buffer(z)
            return [
              ['碰撞损失', fmt(loss) + ' J'],
              ['最大压缩量', fmt(x) + ' m'],
              ['制动力峰值', fmt(peak) + ' N'],
            ]
          },
          check: (z) => {
            const { loss, x, peak } = buffer(z)
            if (loss > 20)
              return '接头过载。碰撞已在阻尼器工作前结束，调阻尼器无法挽回损失。换一辆轻些的乙车。'
            if (peak > 25)
              return '合制动力超限。检查阻力与最大弹力之和。若恰好停到标线仍超限，试着减小碰后的动能。'
            if (x < 0.99999) return '停得太早。阻尼器在相同行程内消耗的能量太多，试着减小阻力。'
            if (x > 1.00001)
              return '越过了标线。看看碰后还剩多少动能，压缩 1 m 的弹簧能储存多少？差额要由阻尼器消耗。'
            return true
          },
          hints: [
            '先只比较车组碰前、碰后的动能。选好质量后固定读数，检查单独改变阻力会影响哪一段。',
            String.raw`共同速度 $u=12/(2+M)$，碰后留下 $K=\tfrac12(2+M)u^2$。`,
            String.raw`若压缩到 $x=1\,\mathrm m$，应有 $K=Fx+\tfrac12kx^2$。再检查 $F+kx$ 是否超限。`,
          ],
          submit: '试车并检查接头',
          pass: '乙车 2 kg，碰后速度 3 m/s，损失 18 J。余下 18 J 中，阻尼器消耗 12 J，弹簧储存 6 J。第一次停止时合制动力达到 24 N。',
        }
      ),
      discover: site(
        '动能为零以后，能量都损失了吗',
        '同样的制动装置中，车组刚压缩弹簧到最大位置。理想弹簧不损失能量，阻尼器只消耗机械能。',
        restored,
        pick(
          '此时撤去阻尼器，车组可以从哪里重新获得动能？',
          ['压缩的弹簧', '碰撞已损失的动能', '阻尼器刚才克服阻力消耗的能量'],
          [
            '弹簧恢复时能对车组做正功。',
            '碰撞产生的形变与内能会自动还原成车组动能吗？',
            '阻尼器的作用是耗散机械能，哪一部分存在可恢复形变中？',
          ],
          [
            '把能量分成碰撞损失、阻尼耗能和存储的弹性势能。',
            '哪一部分能在撤去阻尼器后通过做功直接回到车组？',
          ],
          String.raw`第一次停止时，碰后动能已经分成阻尼耗能和弹性势能。撤去阻尼器后，至弹簧恢复原长，车组最多从弹簧得到 $\tfrac12kx^2$ 的动能。`
        )
      ),
      derive: site(
        '给碰后速度单独留一格',
        String.raw`水平光滑轨道上，$2\,\mathrm{kg}$ 的甲车以 $+5\,\mathrm{m/s}$ 与 $1\,\mathrm{kg}$、速度 $-1\,\mathrm{m/s}$ 的乙车迎面碰撞并粘连。之后一起沿光滑曲面上升。取 $g=10\,\mathrm{m/s^2}$，两车作为质点。`,
        ledger,
        ask(
          '两车刚粘住时共同速度是多少？向右为正。',
          3,
          'm/s',
          '把碰撞单独圈出来。初总动量要计入向左的乙车。',
          ['乙车的初动量保留负号。', String.raw`$2\times5+1\times(-1)=3u$。`],
          String.raw`碰撞时水平动量守恒，$u=(10-1)/3=3\,\mathrm{m/s}$。这个速度也是后续上坡的初速度。`
        ),
        ask(
          '短暂碰撞中损失的机械能是多少？',
          12,
          'J',
          '碰撞时高度未变。分别算碰前两辆车的动能与刚粘住时车组的动能。',
          [
            String.raw`初动能为 $\tfrac12\times2\times5^2+\tfrac12\times1\times(-1)^2$。`,
            String.raw`碰后动能为 $\tfrac12\times3\times3^2$。`,
          ],
          String.raw`碰前总动能为 $25.5\,\mathrm J$，碰后为 $13.5\,\mathrm J$，差值 $12\,\mathrm J$。总动量保持不变，总动能可以减少。`
        ),
        ask(
          '粘住后两车最多升高多少米？',
          0.45,
          'm',
          '在上坡阶段，可转化为重力势能的是碰后动能。',
          ['固定光滑轨道的支持力不做功。', String.raw`$\tfrac12(2+1)u^2=(2+1)gh$。`],
          String.raw`$h=u^2/(2g)=9/20=0.45\,\mathrm m$。若误把初始的 $25.5\,\mathrm J$ 全用于上升，就漏掉了碰撞损失。`,
          2
        )
      ),
      guide: site(
        '摆球敲车，车沿粗糙坡面上滑',
        String.raw`$1\,\mathrm{kg}$ 的摆球从比最低点高 $0.80\,\mathrm m$ 处静止释放，到最低点与静止的 $3\,\mathrm{kg}$ 滑车水平正碰，反弹后升高 $0.20\,\mathrm m$。碰撞极短，忽略空气阻力。滑车视为质点，从光滑平轨滑入斜坡，过渡段平滑且极短，取 $g=10\,\mathrm{m/s^2}$。`,
        challenge,
        ask(
          '摆球碰前瞬间的速率是多少？',
          4,
          'm/s',
          '从静止下摆，绳拉力始终与速度垂直。使用碰前下降的高度。',
          ['机械能守恒只用到碰撞前一刻。', String.raw`$\tfrac12mv^2=mg\times0.80$。`],
          String.raw`摆球碰前速率 $\sqrt{2g\times0.80}=4\,\mathrm{m/s}$，水平向右。`
        ),
        ask(
          '滑车刚被撞出时的速率是多少？',
          2,
          'm/s',
          '利用反弹上升高度反推摆球碰后速率。反弹方向向左，速度取负。',
          [
            String.raw`反弹速度 $v^\prime=-\sqrt{2g\times0.20}$。`,
            String.raw`最低点瞬间绳拉力竖直，水平方向有 $1\times4=1\times v^\prime+3V$。`,
          ],
          String.raw`摆球反弹速度为 $-2\,\mathrm{m/s}$。所以 $4=-2+3V$，得滑车速度为 $2\,\mathrm{m/s}$。此处不需要预设碰撞类型。`
        ),
        ask(
          String.raw`坡面足够长，$\sin\theta=0.60$、$\cos\theta=0.80$，动摩擦因数 $0.25$。滑车沿坡上行多远后停止？`,
          0.25,
          'm',
          '上滑过程中，重力沿坡分量和摩擦力都使车减速。要求沿坡距离。',
          [
            String.raw`上滑阻力合计 $Mg(\sin\theta+\mu\cos\theta)$。`,
            String.raw`$\tfrac12MV^2=Mg(\sin\theta+\mu\cos\theta)s$。`,
          ],
          String.raw`上滑加速度大小为 $10(0.60+0.25\times0.80)=8\,\mathrm{m/s^2}$。上滑距离 $s=2^2/(2\times8)=0.25\,\mathrm m$。`,
          2
        ),
        pick(
          String.raw`已知最大静摩擦力为支持力的 $0.50$ 倍。滑车到达上滑终点后会怎样？`,
          ['会返回，回到底端速率比刚上坡时小', '会一直停在坡上', '会返回，回到底端速率仍为 2 m/s'],
          [
            '最大静摩擦力无法平衡下滑分力，返回还要再次克服摩擦力。',
            '比较重力沿坡分力与最大静摩擦力，能否平衡？',
            '上下两次的摩擦力都与对应的位移反向，两次做功的符号各是什么？',
          ],
          [
            String.raw`沿坡重力为 $0.60Mg$，最大静摩擦力为 $0.50\times0.80Mg$。`,
            '一旦下滑，改用滑动摩擦力，方向沿坡向上。',
          ],
          String.raw`最大静摩擦力只有 $0.40Mg$，不足以平衡。下滑时加速度大小为 $10(0.60-0.25\times0.80)=4\,\mathrm{m/s^2}$，回到底端速率 $\sqrt{2\times4\times0.25}=\sqrt2\,\mathrm{m/s}$。`
        )
      ),
    }
  }

  {
    function meeting(_, done) {
      return pane(
        '气垫台上，长板向左匀速，小箱从左边缘向右滑上。两支速度箭头表示对地速度。',
        coast(146) +
          elevated(146) +
          slipway(115, 125, 219) +
          dockChest(115, 125, 1.5) +
          arrow(115, 62, 241, 62, teal, 3) +
          label(182, 43, '箱 +8 m/s', teal, 15) +
          arrow(140, 136, 77, 136, blue, 3) +
          label(55, 111, '板 −4 m/s', blue, 14) +
          (done ? arrow(164, 95, 296, 95, brick, 3) + label(275, 118, '相对 +12 m/s', brick, 14) : '') +
          t(180, 197, done ? '箱前进，左边缘同时向后退' : '从板的左边缘看小箱', ink, 15),
        211
      )
    }
    function brakeTest([i, j]) {
      const mu = [0.3, 0.45, 0.6, 0.9][i],
        L = [7, 10, 13, 19][j],
        F = mu * 10
      // Relative speed starts at +12. Censor each trace at first edge hit.
      const a = (F * 4) / 3,
        need = 72 / a,
        off = L < need,
        t = off ? (2 * L) / (12 + Math.sqrt(144 - 2 * a * L)) : 12 / a
      const A = 8 * t - (F * t * t) / 2,
        B = -4 * t + (F * t * t) / 6,
        u = 8 - F * t,
        V = -4 + (F * t) / 3
      return { L, F, off, t, A, B, u, V, margin: off ? 0 : L - need, heat: F * (A - B) }
    }
    function arrest(z, done) {
      const { L, F, off, t: time, A, B, u, V, margin } = brakeTest(z)
      const X = (n) => 108 + n * 12
      const q = graph({
        x1: 3,
        y1: 8,
        y0: -4,
        xt: [0, 1, 2, 3],
        yt: [-4, 4, 8],
        left: 40,
        right: 293,
        top: 221,
        bottom: 303,
        header: 201,
      })
      const grain = (x, y) =>
        slipway(x, y, L * 12, L) +
        rep((z[0] + 1) * 4, (i) => r(x + 3 + (i * (L * 12 - 4)) / ((z[0] + 1) * 4), y, 2, 3, ink))
      return pane(
        `上图对地记录初末位置。板长 ${L} 米，滑动摩擦力 ${fmt(F)} 牛。${off ? '从右边缘滑出' : '同速时距右端 ' + fmt(margin) + ' 米'}。下图对地速度随时间变化。`,
        coast(146) +
          r(0, 77, 360, 69, '#deeeec') +
          rail(0, 71, 360, 6) +
          rail(0, 145, 360, 6) +
          grain(X(0), 50) +
          dockChest(X(0), 50) +
          arrow(125, 36, 213, 36, teal, 2.6) +
          label(169, 23, '+8 m/s', teal, 14) +
          arrow(104, 61, 60, 61, blue, 2.6) +
          label(58, 47, '−4 m/s', blue, 14) +
          label(286, 39, '初始', ink, 14) +
          grain(X(B), 124) +
          dockChest(X(A), 124) +
          r(X(B), 124, X(A) - X(B), 4, '#c04a29') +
          r(X(B + L - 1) - 1.5, 124, 3, 18, done ? mint : sun) +
          (off ? label(281, 110, '滑出', brick, 15) : label(281, 110, '共速', teal, 15)) +
          dash(X(0), 76, X(0), 156, ink) +
          rule(X, 154, -8, 20, 1, [-8, 0, 8, 16]) +
          t(342, 176, 'm', ink, 14) +
          q.fill(
            [
              [0, 8],
              [time, u],
              [time, V],
              [0, -4],
            ],
            warm
          ) +
          q.axes +
          q.trace(
            [
              [0, 8],
              [time, u],
            ],
            teal
          ) +
          q.trace(
            [
              [0, -4],
              [time, V],
            ],
            blue
          ) +
          q.point(time, u, teal) +
          (off ? q.point(time, V, blue) : '') +
          t(126, 201, '箱对地', teal, 14) +
          t(201, 201, '板对地', blue, 14) +
          t(296, 201, done ? '终点合格' : '黄线为目标', done ? teal : ink, 14),
        335
      )
    }
    function pads(_, done) {
      const q = graph({
        x1: 3,
        y1: 12,
        xt: [0, 1.5, 3],
        yt: [6, 12],
        top: 113,
        bottom: 195,
        header: 93,
        left: 47,
        right: 286,
        yname: '相对速度 (m/s)',
      })
      return pane(
        '足够长的木板，分别试用三牛和六牛的摩擦力。相对速度都从每秒十二米均匀降到零。',
        coast(55) +
          slipway(25, 43, 309, 12) +
          dockChest(44, 43) +
          (done
            ? r(43, 44, 270, 4, blue) +
              r(43, 50, 135, 4, brick) +
              tint(0.56, dockChest(313, 43) + dockChest(178, 43))
            : '') +
          (done
            ? q.fill(
                [
                  [0, 0],
                  [3, 0],
                  [0, 12],
                ],
                ice
              ) +
              q.fill(
                [
                  [0, 0],
                  [1.5, 0],
                  [0, 12],
                ],
                warm
              )
            : '') +
          q.axes +
          q.trace(
            [
              [0, 12],
              [3, 0],
            ],
            blue
          ) +
          q.trace(
            [
              [0, 12],
              [1.5, 0],
            ],
            brick
          ) +
          t(202, 94, '3 N', blue, 15) +
          t(272, 94, '6 N', brick, 15) +
          (done ? label(115, 36, '9 m', brick, 14) + label(247, 36, '18 m', blue, 14) : '') +
          t(180, 249, done ? '力增至两倍，相对路程减半' : '分别滑到共速，哪一次发热多？', ink, 14),
        263
      )
    }
    function smaller(i, done) {
      const x = (s) => 47 + s * 24,
        w = i >= 2 ? 4.5 : 6
      const extra = i === 3 || done,
        T = i >= 2 ? 1 : 2,
        a = 7 * T - T * T,
        b = T + (T * T) / 2
      const base =
        coast(86) +
        slipway(x(0), 61, w * 24) +
        dockChest(x(0), 61) +
        arrow(65, 40, 184, 40, teal, 2.8) +
        label(123, 24, '箱 +7 m/s', teal, 14) +
        arrow(202, 72, 219, 72, blue, 2.6) +
        label(284, 76, '板 +1 m/s', blue, 14) +
        label(268, 36, i >= 2 ? '长 4.5 m' : '长板', ink, 14)
      if (!i) {
        const q = graph({
          x1: 2.35,
          y1: 7,
          xt: [0],
          yt: [1, 7],
          top: 127,
          bottom: 216,
          header: 103,
          left: 53,
          right: 286,
        })
        return pane(
          '小箱一千克，长板二千克，两者初速度同向。',
          base +
            q.axes +
            q.point(0, 7, teal) +
            q.point(0, 1, blue) +
            (done
              ? q.trace(
                  [
                    [0, 7],
                    [2, 3],
                  ],
                  teal
                ) +
                q.trace(
                  [
                    [0, 1],
                    [2, 3],
                  ],
                  blue
                ) +
                q.point(2, 3) +
                dash(q.X(2), q.Y(3), q.X(2), 216, brick) +
                t(q.X(2), 237, '2', brick, 14)
              : label(174, 153, '箱向左受力 2 N', teal, 14) + label(176, 199, '板向右受力 2 N', blue, 14)) +
            t(180, 262, done ? '速度相等为止，两条线在此相交' : '两条线的斜率分别是多少？', ink, 14),
          277
        )
      }
      if (i === 2) {
        const q = graph({
          x1: 2,
          y1: 6,
          xt: [0, 1, 2],
          yt: [3, 6],
          top: 132,
          bottom: 218,
          header: 108,
          left: 51,
          right: 284,
          yname: '相对位移 (m)',
        })
        return pane(
          '板长改为四点五米。相对位移随时间增加。',
          base +
            q.axes +
            q.trace(
              [
                [0, w],
                [2, w],
              ],
              brick
            ) +
            label(229, q.Y(w) + 20, '右端', brick, 14) +
            (done
              ? curve((s) => [q.X(s), q.Y(6 * s - 1.5 * s * s)], 0, 1, teal, 3) +
                q.point(1, 4.5, teal) +
                dash(q.X(1), q.Y(4.5), q.X(1), q.Y(0), teal)
              : '') +
            t(180, 264, done ? '只画到第一次碰到右端' : '相对滑动的时间要在共速前截断', ink, 14),
          278
        )
      }
      return pane(
        i === 1 ? '共速需要两秒。两秒后板与箱向右移动不同距离。' : '箱从左端滑至右端，对地运动时间一秒。',
        base +
          r(0, 90, 360, 85, '#deeeec') +
          (extra
            ? slipway(x(b), 148, w * 24) +
              dockChest(x(a), 148) +
              dash(x(0), 84, x(0), 202, ink) +
              dim(x(0), 110, x(a), 110, teal) +
              label((x(a) + x(0)) / 2, 115, '箱 ' + a + ' m', teal, 14) +
              dim(x(0), 188, x(b), 188, blue) +
              t(78, 212, '板 ' + b + ' m', blue, 14) +
              (done
                ? dim(x(b), 188, x(a), 188, brick) +
                  t(i === 3 ? 185 : 214, 212, '滑过 ' + w + ' m', brick, 14)
                : '')
            : label(180, 129, '箱、板两秒内分别走了多远？', ink, 15)) +
          t(
            180,
            249,
            i === 1
              ? '以箱刚滑上板时的位置为共同起点'
              : done
                ? '箱走了 6 m，摩擦发热 9 J'
                : '发热要用哪一个距离？',
            ink,
            14
          ),
        264
      )
    }

    function dockFloor(i, done) {
      const q = graph({
        x1: 3,
        y1: 9,
        xt: [0, 1, 2, 3],
        yt: [1, 5, 9],
        top: 130,
        bottom: 221,
        header: 109,
        left: 45,
        right: 285,
      })
      const fixed =
        coast(74) +
        slipway(57, 53, 253, 10) +
        dockChest(57, 53) +
        panel(0, 74, 360, 13, 'slate') +
        rep(36, (j) => r(2 + j * 10, 74, 5, 3, '#e5ad5b')) +
        arrow(80, 39, 213, 39, teal, 2.9) +
        label(145, 25, '箱 9 m/s', teal, 14) +
        label(273, 40, '板静止', blue, 14)
      if (!i)
        return pane(
          '箱子从左端滑上长板，板与地面也有摩擦。下方只画板的水平受力。',
          fixed +
            slipway(97, 166, 142, 6) +
            arrow(164, 166, 260, 166, teal, 2.8) +
            label(218, 149, '箱对板 4 N', teal, 15) +
            (done
              ? arrow(164, 187, 92, 187, brick, 2.8) + label(122, 216, '地面对板 3 N', brick, 15)
              : dash(164, 187, 82, 187, brick, 2) + label(111, 216, '地面对板 ?', brick, 15)) +
            label(89, 120, '板 2 kg', ink, 14) +
            t(180, 260, done ? '板向右滑，合力为 1 N' : '若想保持板静止，地面能提供多大摩擦力？', ink, 14),
          275
        )
      const both = i === 3 || (i === 2 && done)
      return pane(
        '箱和板从初始接触起的对地速度。共速前，箱做匀减速运动，板做匀加速运动。',
        fixed +
          (i >= 2 || done
            ? q.fill(
                [
                  [0, 0],
                  [2, 1],
                  [0, 9],
                ],
                warm
              )
            : '') +
          (i === 3 && done
            ? q.fill(
                [
                  [0, 0],
                  [2, 1],
                  [3, 0],
                ],
                ice
              )
            : '') +
          q.axes +
          (i >= 2 || done
            ? q.trace(
                [
                  [0, 9],
                  [2, 1],
                ],
                teal
              ) +
              q.trace(
                [
                  [0, 0],
                  [2, 1],
                ],
                blue
              ) +
              q.point(2, 1)
            : q.point(0, 9, teal) +
              q.point(0, 0, blue) +
              label(157, 150, '箱  −4 m/s²', teal, 14) +
              label(184, 193, '板  +0.5 m/s²', blue, 14)) +
          (both
            ? q.trace(
                [
                  [2, 1],
                  [3, 0],
                ],
                ink
              )
            : '') +
          (i === 3 && done
            ? label(239, 187, '板共走 1.5 m', blue, 14)
            : i === 2 || done
              ? label(104, 193, '9 m', brick, 15)
              : '') +
          t(135, 110, '箱对地', teal, 14) +
          t(227, 110, '板对地', blue, 14) +
          t(
            180,
            274,
            [
              null,
              done ? '共速用两秒，其间箱相对板滑过 9 m' : '两条速度线围成的面积就是临界板长',
              done ? '共速后两者一起减速' : '先假设两者可以一起减速，再检验',
              done ? '板与地面滑动发热 4.5 J' : '统计板的全部对地位移',
            ][i],
            ink,
            14
          ),
        289
      )
    }

    islandMissions['P31-2'] = {
      title: '气垫接驳厂',
      crew: 'belt',
      brief: '在迎面滑来的舱板上把货箱接稳。',
      intro:
        '检修艇带来一只急件箱。货箱向右滑来，接驳板正向左滑去。板多长、表面多粗糙，箱子才会沿板滑到指定位置停稳？',
      observe: site(
        '从板上看箱子',
        String.raw`对地向右为正。箱子从板的左端滑上，初速度为 $+8\,\mathrm{m/s}$。此时整块板向左滑，速度为 $-4\,\mathrm{m/s}$。`,
        meeting,
        pick(
          '接触瞬间，箱子相对板的速度是多少？',
          ['+12 m/s', '+4 m/s', '−12 m/s', '+8 m/s'],
          [
            '箱向右，板向左，两者距离变化得更快。',
            '把向左的板速代入速度差，别漏掉符号。',
            '是站在板上看箱子，先写箱子的速度。',
            '换到板上观察，原点已经不再对地静止。',
          ],
          [
            '把板左端当作坐标原点，考虑左端与箱的间距如何变化。',
            String.raw`在很短的 $\Delta t$ 内，间距变化量约为 $8\Delta t-(-4)\Delta t$。`,
          ],
          String.raw`相对速度是 $v_\text{箱}-v_\text{板}=8-(-4)=12\,\mathrm{m/s}$。板在左退，箱在右进，相对速度的大小比任一对地速率都大。`
        )
      ),
      operate: lab(
        '让箱子停在板上黄线处',
        String.raw`$1\,\mathrm{kg}$ 的箱子视为质点，初速度 $+8\,\mathrm{m/s}$，从左端滑上质量 $3\,\mathrm{kg}$、速度 $-4\,\mathrm{m/s}$ 的舱板。气垫台水平光滑，各板质量相同。取 $g=10\,\mathrm{m/s^2}$。下图横尺固定在地面，红痕记录相对滑动。`,
        {
          goal: '箱、板在 1.8 s 内达到同速，此时箱恰距板右端 1 m。为保护箱内仪器，滑动摩擦力不超过 7 N。',
          controls: [
            { name: '动摩擦因数', labels: ['0.30', '0.45', '0.60', '0.90'] },
            { name: '舱板长度', labels: ['7 m', '10 m', '13 m', '19 m'] },
          ],
          picture: arrest,
          meters: (z) => {
            const { t, off, F, margin } = brakeTest(z)
            return [
              [off ? '滑出时刻' : '共速时刻', fmt(t) + ' s'],
              ['距右端', fmt(margin) + ' m'],
              ['摩擦力', fmt(F) + ' N'],
            ]
          },
          check: (z) => {
            const { off, F, t, margin } = brakeTest(z)
            if (F > 7) return '摩擦力超过仪器的承受限度。换一组较光滑的面，再用板长补偿。'
            if (off) return '两条速度线还没相交，箱已滑到右端。增大允许范围内的摩擦力，或换长板。'
            if (t > 1.8) return '虽已同速，但用时过长。仅加长板并不能让速度差消失得更快。观察两条线的斜率。'
            if (margin > 1)
              return '箱停在黄线左侧。两条线夹的面积给出相对滑动距离，这时板右端还应再多留 1 m。'
            if (margin < 1) return '箱越过黄线。保持粗糙程度不变，查看加长舱板能否留足距离。'
            return true
          },
          hints: [
            '对地速度相等时才停止滑动，此时箱和板可能还在一起向左运动。',
            String.raw`两物体所受摩擦力大小均为 $f$，相对速度每秒减少 $f/1+f/3$，先核对时间与受力限制。`,
            String.raw`共速用时 $t$，相对滑过 $s=\tfrac12\times12t$。板长要比 $s$ 多出黄线至右端的距离。`,
          ],
          submit: '核对接驳记录',
          pass: '摩擦力 6 N，箱、板分别以 6 与 2 m/s² 的加速度大小改变速度。1.5 s 后两者都向左运动，速度为 −1 m/s。箱相对板滑过 9 m，用 10 m 板恰好。',
        }
      ),
      discover: site(
        '换粗糙面，发热一定增多吗',
        String.raw`用相同的初速度与质量重做接驳实验。这次两块板都足够长，滑动摩擦力分别为 $3\,\mathrm N$、$6\,\mathrm N$。图示相对速度。`,
        pads,
        pick(
          '从刚接触到达到同速，两次接驳产生的热量怎样比较？',
          ['一样多', '第二次是第一次的两倍', '第二次是第一次的一半'],
          [
            '第二次相对滑动的路程正好减半。',
            '力增大时，两次相对滑动路程相同吗？',
            '路程减半，同时还要乘以滑动摩擦力的大小。',
          ],
          [
            '先读两条斜线与横轴所围的面积，分别比较滑动距离。',
            String.raw`前后两次的相对路程分别是 $\tfrac12\times12\times3$ 与 $\tfrac12\times12\times1.5$。用 $Q=fs$ 检查。`,
          ],
          String.raw`$Q_1=3\times18=54\,\mathrm J$，$Q_2=6\times9=54\,\mathrm J$。系统水平动量守恒，两次初动能相同、末共速相同，损失的动能就相同。若提前滑出，末速度条件改变，结论要重查。`
        )
      ),
      derive: site(
        '从速度图上找临界长度',
        String.raw`水平光滑台面上，$1\,\mathrm{kg}$ 的箱子从 $2\,\mathrm{kg}$ 板的左端滑入。初始时箱和板都向右，对地速度分别为 $7$ 与 $1\,\mathrm{m/s}$，滑动摩擦力为 $2\,\mathrm N$。忽略箱子尺寸。`,
        smaller,
        ask(
          '先想象板足够长。两者多久达到同速？',
          2,
          's',
          '箱向左受力，板向右受力。分别写出加速度，再比较速度。',
          [
            String.raw`由 $F=ma$ 得 $a_\text{箱}=-2\,\mathrm{m/s^2}$，$a_\text{板}=+1\,\mathrm{m/s^2}$。`,
            String.raw`令 $7-2t=1+t$。`,
          ],
          String.raw`$t=2\,\mathrm s$ 后两者速度同为 $3\,\mathrm{m/s}$。系统无需水平外力，之后两者可一起匀速，摩擦力随之消失。`
        ),
        ask(
          '要使箱恰在板右端共速，板长应为多少？',
          6,
          'm',
          '板的左端也在移动。箱在两秒内的对地位移只给出了第一项。',
          [
            String.raw`由匀变速运动的平均速度，$x_\text{箱}=\tfrac{7+3}2\times2$，$x_\text{板}=\tfrac{1+3}2\times2$。`,
            '在同速前，箱一直相对板向右滑。两者位移之差就是最小板长。',
          ],
          String.raw`箱走 $10\,\mathrm m$，板走 $4\,\mathrm m$，箱相对板走 $6\,\mathrm m$。也可以直接算两条速度线之间的面积 $\tfrac12(7-1)\times2$。`
        ),
        ask(
          String.raw`若板长改成 $4.5\,\mathrm m$，箱多久从右端滑出？`,
          1,
          's',
          '同速前相对速度为正，先达到板长时就滑出，后面的根已经失去物理意义。',
          [
            String.raw`$x_\text{箱}=7t-t^2$，$x_\text{板}=t+\tfrac12t^2$。`,
            String.raw`令 $6t-1.5t^2=4.5$，只保留不超过 $2\,\mathrm s$ 的解。`,
          ],
          String.raw`方程有 $1\,\mathrm s$、$3\,\mathrm s$ 两个根。第 $1\,\mathrm s$ 末箱速为 $5\,\mathrm{m/s}$，板速为 $2\,\mathrm{m/s}$，箱已滑出，原加速度不能再用。`
        ),
        ask(
          '短板上这段相对滑动一共产生多少热量？',
          9,
          'J',
          '箱对地走过的距离包含了板的移动，求热只能用两接触面之间滑过的路程。',
          ['箱从左端滑到右端，全程相对板向右。', String.raw`$Q=fL$。`],
          String.raw`相对滑动路程就是板长，$Q=2\times4.5=9\,\mathrm J$。此时仍有速度差，不可把假想共速时的能量损失全计进去。`
        )
      ),

      guide: site(
        '地面也粗糙，共速能维持吗',
        String.raw`$1\,\mathrm{kg}$ 小箱以 $9\,\mathrm{m/s}$ 从左端滑上粗糙地面上的静止长板，板质量 $2\,\mathrm{kg}$。箱与板间最大静摩擦力为 $5\,\mathrm N$，滑动摩擦力为 $4\,\mathrm N$。箱在板上时，地面对板的最大静摩擦力为 $3.5\,\mathrm N$，滑动摩擦力为 $3\,\mathrm N$。箱视为质点。`,
        dockFloor,
        ask(
          '箱刚滑上时，板的加速度大小是多少？',
          0.5,
          'm/s²',
          '箱对板有向右的滑动摩擦力。先判断板能否静止，再确定地面的摩擦力。',
          [
            String.raw`板若静止需地面提供向左 $4\,\mathrm N$ 的力，是否超过上限？`,
            String.raw`板一旦滑动，向右为正，有 $2a_\text{板}=4-3$。`,
          ],
          String.raw`所需静摩擦力超过 $3.5\,\mathrm N$。板向右滑，受水平合力 $1\,\mathrm N$，得 $a_\text{板}=0.50\,\mathrm{m/s^2}$。地面对板有水平冲量，箱板总动量并不守恒。`,
          1
        ),
        ask(
          '为使箱在首次共速前不从右端滑出，板至少应有多长？',
          9,
          'm',
          '两者分别受力。箱子向右减速，板向右加速。',
          [
            String.raw`共速前，$v_\text{箱}=9-4t$，$v_\text{板}=0.5t$。`,
            '令两速度相等求时间，再用初末相对速度的平均值乘这段时间。',
          ],
          String.raw`在 $t=2\,\mathrm s$ 达到共速 $1\,\mathrm{m/s}$。这段时间相对滑过 $\tfrac12\times9\times2=9\,\mathrm m$。`
        ),
        pick(
          '若板足够长，达到同速后，箱和板接着会怎样？',
          [
            '一起减速，小箱受向左的静摩擦力',
            '一起匀速，箱与板的摩擦力消失',
            '箱继续相对板向右滑动',
            '一起减速，小箱受向右的静摩擦力',
          ],
          [
            '地面使整体减速，箱只需 1 N 的静摩擦力。',
            '还在运动的板与地面之间有无相对滑动？',
            '先检查能否一起减速，需要的静摩擦力是否超过上限？',
            '小箱要与板一起减速，所受水平合力朝哪个方向？',
          ],
          [
            String.raw`若一起运动，整体加速度为 $-3/(1+2)$。`,
            '为使箱获得该加速度，静摩擦力的大小和方向应如何？',
          ],
          String.raw`整体加速度为 $-1\,\mathrm{m/s^2}$，箱只需向左 $1\,\mathrm N$ 的静摩擦力，未超上限。两者保持同速，再过 $1\,\mathrm s$ 停止。`
        ),
        ask(
          '从刚接触直到一起停止，仅计算板与地面的接触处，产生的热量是多少？',
          4.5,
          'J',
          '此处只计算下方接触面，地面固定，取板在两段内的全部路程。',
          [
            '板先加速两秒，后减速一秒。分别读速度图中板的线与时间轴所围的面积。',
            String.raw`$Q_\text{下}=3\times(\tfrac12\times2\times1+\tfrac12\times1\times1)$。`,
          ],
          String.raw`板对地走了 $1.5\,\mathrm m$，下方发热 $4.5\,\mathrm J$。核验时再加上箱板之间的 $4\times9=36\,\mathrm J$，正好等于箱初动能 $40.5\,\mathrm J$。`,
          1
        )
      ),
    }
  }

  {
    function airborne(_, done) {
      return pane(
        '球沿半圆轨道运动，最高点恰在轨道尽头。到达尽头前轨道仍有压力。',
        coast(169) +
          pier(0, 175, 360, 12) +
          sling(116, 167, 64) +
          ball(116, 39, 8, 'ochre') +
          label(93, 22, '离轨前', ink, 14) +
          arrow(116, 39, 172, 39, blue, 2.7) +
          label(149, 26, 'v', blue, 15) +
          arrow(109, 48, 109, 101, brick, 2.6) +
          label(88, 77, 'mg', brick, 14) +
          arrow(123, 48, 123, 86, teal, 2.6) +
          label(139, 82, 'N', teal, 15) +
          r(190, 7, 2, 165, '#9dbcc1') +
          label(255, 22, '离轨后', ink, 14) +
          ball(230, 39, 8, 'ochre') +
          arrow(230, 39, 286, 39, blue, 2.7) +
          label(302, 41, 'v', blue, 15) +
          (done
            ? arrow(230, 48, 230, 101, brick, 2.6) +
              label(253, 78, 'mg', brick, 14) +
              airArc(230, 39, 16, Math.sqrt(68), 0.8, teal, '5 3') +
              label(240, 140, '只受重力', ink, 14)
            : label(264, 107, '还受哪些力？', ink, 15)) +
          t(180, 215, done ? '支持力消失，重力保持不变' : '比较轨道尽头前后的两个瞬间', ink, 14),
        229
      )
    }
    function launcher([i, j]) {
      const R = [0.8, 1, 1.6, 2][i],
        K = [8, 16, 16.4, 20, 23.2][j],
        u2 = 4 * K
      const base = 5 + (2 * K) / R,
        top2 = u2 - 40 * R,
        valid = top2 >= 10 * R - 1e-8
      const turn = u2 <= 20 * R
      // On the arc N = m(u²/R − 2g + 3g cos θ).
      const cos = valid ? -1 : turn ? 1 - u2 / (20 * R) : (20 - u2 / R) / 30
      const theta = Math.acos(cos)
      const v = Math.sqrt(Math.max(0, u2 - 20 * R * (1 - cos)))
      const T = Math.sqrt(0.4 * R)
      return {
        R,
        K,
        base,
        valid,
        turn,
        theta,
        v,
        T,
        x: valid ? v * T : null,
        top: valid ? (0.5 * top2) / R - 5 : null,
      }
    }
    function transfer(z, done) {
      const { R, K, base, valid, turn, theta, v, T, x } = launcher(z)
      const label1 = valid ? '越过顶端' : turn ? '途中折返' : '提前离轨'
      const k = 43,
        x0 = 127,
        b = 202,
        rad = k * R,
        y = b - rad,
        a = b - 2 * rad,
        goal = x0 + k * 3.2
      const at = (h) => [x0 - rad * Math.sin(h), y + rad * Math.cos(h)]
      const [u, w] = at(theta),
        X = (n) => x0 + k * n
      const endX = valid ? X(x) : u,
        endY = valid ? b : w
      const force = base * 3.5
      return pane(
        `半径 ${R} 米，底部动能 ${K} 焦。${label1}。底部压力 ${fmt(base)} 牛。轨迹画到落地、首次离轨或折返处。`,
        horizon(151) +
          water(151, 69) +
          tint(0.58, lighthouse(323, 185, 0.73)) +
          pier(0, b + 6, 360, 15) +
          sling(x0, b, rad) +
          panel(122, b + 4, 52, 14, 'ochre') +
          rep(8, (j) => r(126 + 6 * j, b + 6, 2, 10, ink)) +
          panel(goal - 15, b + 2, 30, 16, done ? 'jade' : 'slate') +
          f(`M${goal - 6} ${b + 3}h12l-6 8Z`, sun) +
          dash(goal, 146, goal, b, brick, 2) +
          dot(x0, b, 4, ink) +
          ball(x0, b, 5.5, 'ochre') +
          curve(at, 0, theta, teal, 3) +
          (valid
            ? airArc(x0, a, k, v, T, teal) +
              arrow(x0, a, x0 + v * 10, a, blue, 2.6) +
              ball(x0, a, 5.5, 'ochre') +
              rep(4, (j) => {
                const q = (T * (j + 1)) / 5
                return dot(x0 + v * k * q, a + 5 * k * q * q, 3.6, brick, ivory, 1)
              })
            : turn
              ? ''
              : arrow(u, w, u - v * 10 * Math.cos(theta), w - v * 10 * Math.sin(theta), blue, 2.9)) +
          ball(endX, endY, 6, done ? 'jade' : 'clay') +
          label(x0 + 12, y + 5, 'R', ink, 15) +
          label(260, 27, label1, valid ? teal : brick, 15) +
          label(42, 23, `${R} m`, ink, 15) +
          rule(X, 225, 0, 5, 0.2, [0, 1, 2, 3, 4, 5]) +
          t(60, 247, '水平距离 (m)', ink, 14) +
          t(67, 280, '底部压力', ink, 15) +
          r(121, 267, 224, 13, '#dceae7') +
          r(121, 267, force, 13, base > 32 ? brick : teal) +
          l(233, 257, 233, 285, ink, 2) +
          t(233, 303, '32 N 上限', ink, 14),
        315
      )
    }
    function ratio(_, done) {
      return pane(
        '右侧的接收台与圆弧底端等高。顶速降低时，小球更接近脱轨条件。',
        coast(167) +
          pier(0, 176, 360, 11) +
          sling(121, 167, 64) +
          ball(121, 39, 6, 'ochre') +
          dash(121, 48, 121, 173, edge) +
          dim(151, 39, 151, 167, edge) +
          label(155, 111, '2R', ink, 14) +
          arrow(121, 39, 183, 39, blue, 2.8) +
          label(162, 27, 'v', blue, 15) +
          (done
            ? airArc(121, 39, 64, Math.sqrt(10), Math.sqrt(0.4), teal) +
              dim(121, 207, 249, 207, teal) +
              label(185, 213, '最小 2R', teal, 15) +
              ball(249, 167, 6, 'ochre')
            : label(259, 107, '最小射程？', ink, 15)) +
          t(180, 242, done ? '临界时重力恰好提供向心力' : '既要水平飞出，又要全程贴轨', ink, 14),
        256
      )
    }
    function bridge(i, done) {
      const x = 116,
        y = 117,
        k = 34,
        radius = 1.2 * k,
        top = y - 2 * radius,
        b = y + 2.6 * k
      return pane(
        '球从离地二点六米的圆弧底端以每秒八米入轨。半径一点二米。轨道在最高点结束。',
        coast(b) +
          rail(0, b, 360, 10) +
          slipSupports(x, y, b) +
          sling(x, y, radius) +
          arrow(x + 70, y, x, y, blue, 2.8) +
          label(x + 44, y + 24, '8 m/s', blue, 14) +
          ball(x, y, 6, 'ochre') +
          dim(34, top, 34, y, edge) +
          label(36, 82, '2.4 m', edge, 14) +
          dim(34, y, 34, b, edge) +
          label(36, 165, '2.6 m', edge, 14) +
          (done || i
            ? arrow(x, top, x + 40, top, blue, 2.6) +
              ball(x, top, 6, 'ochre') +
              label(172, 25, '4 m/s', blue, 15)
            : label(x + 30, top, 'v ?', ink, 15)) +
          (i === 1
            ? arrow(x - 5, top + 8, x - 5, top + 50, brick, 2.6) +
              label(87, 73, 'mg', brick, 14) +
              (done
                ? arrow(x + 6, top + 8, x + 6, top + 22, teal, 2.6) + label(154, 69, 'N = 1 N', teal, 14)
                : label(157, 71, 'N ?', teal, 14))
            : '') +
          (i >= 2
            ? dash(324, top, 165, top, edge) +
              dim(324, top, 324, b, teal) +
              label(314, 102, i === 2 && !done ? 'h ?' : '5 m', teal, 15) +
              (i === 3 && done
                ? airArc(x, top, k, 4, 1, teal) +
                  ball(x + k * 4, b, 6, 'ochre') +
                  dim(x, 226, x + 4 * k, 226, teal) +
                  label(x + 2 * k, 232, '4 m', teal, 15)
                : '')
            : label(255, 101, i ? '圆心在正下方' : '轨道光滑', ink, 14)) +
          t(
            180,
            262,
            [
              done ? '动能减小，重力势能增加' : '先按能量关系试算顶速',
              done ? 'N 为正，最高点仍有支持力' : '两个力都沿半径指向圆心',
              done ? '离轨时竖直分速度为零' : '计算离轨点到地面的落差',
              done ? '飞行一秒后落地' : '水平方向匀速运动',
            ][i],
            ink,
            14
          ),
        276
      )
    }
    function slipSupports(x, y, b) {
      return (
        panel(x - 8, y + 5, 16, b - y - 5, 'slate') +
        panel(x - 17, b - 9, 34, 9, 'slate') +
        rep(3, (j) => panel(x - 6, y + 16 + 20 * j, 12, 8, 'ochre'))
      )
    }
    function fenceTest(i, done) {
      const x = 108,
        k = 135,
        b = 168,
        a = b - 0.8 * k,
        post = x + 0.9 * k,
        y = b - 0.35 * k
      const trace = (v) => airArc(x, a, k, v, 0.4, teal)
      return pane(
        '单面半圆轨道半径零点四米，顶端正下方以右零点九米立有高零点三五米的薄板。',
        coast(b) +
          pier(0, b + 6, 360, 14) +
          sling(x, b, 0.4 * k) +
          ball(x, a, 6, 'ochre') +
          ball(x, b, 6, 'clay') +
          panel(post - 5, y, 10, b - y + 6, 'ochre') +
          r(post - 6, y, 12, 3, brick) +
          dim(post + 52, y, post + 52, b, brick) +
          label(post + 57, (y + b) / 2, '0.35 m', brick, 14) +
          dim(x, 207, post, 207, edge) +
          label((x + post) / 2, 213, '0.90 m', ink, 14) +
          dash(x, 181, x, 213, edge) +
          dash(post, 187, post, 213, edge) +
          (i === 0 || i === 3
            ? dim(24, a, 24, b, ink) +
              label(26, 114, '0.8 m', ink, 14) +
              dash(post, a, post, y, edge) +
              dash(x, a, post, a, edge) +
              label(post + 44, 94, i === 3 || done ? '0.45 m' : '落差 ?', edge, 14) +
              (i === 3 || done
                ? trace(3) + dot(post, y, 4, brick) + label(175, 37, '3 m/s 擦过', teal, 15)
                : '')
            : i === 1
              ? arrow(x, a + 7, x, a + 49, brick, 2.6) +
                label(x + 29, a + 27, 'mg', brick, 14) +
                (done
                  ? airArc(x, a, k, 2, 0.4, brick, '5 4') + label(226, 37, '2 m/s 时落在板前', brick, 14)
                  : label(223, 57, '贴轨的临界条件？', teal, 14))
              : arrow(x - 6, b - 7, x - 6, b - 97, teal, 3) +
                label(x - 28, b - 55, 'N', teal, 15) +
                arrow(x + 7, b, x + 7, b + 9, brick, 2.6, 6) +
                label(x + 31, b + 3, 'mg', brick, 14) +
                label(221, 55, done ? 'u ≤ 6 m/s' : '底部速度上限？', ink, 15)) +
          t(
            180,
            247,
            [
              done ? '水平移动 0.90 m 最多用 0.30 s' : '刚擦过板顶时，水平方向走了多远？',
              done ? '这里跨障碍比贴轨更难' : '检查能越过薄板的球能否贴轨',
              done ? '支持力最大为十倍重力' : '底部向心力等于支持力减重力',
              done ? '最低点初速在 5 至 6 m/s 之间' : '把顶速下限换成底速下限',
            ][i],
            ink,
            14
          ),
        261
      )
    }

    islandMissions['P31-3'] = {
      title: '半环投送塔',
      crew: 'flight',
      brief: '调整投送轨道，把样品球送到隔岸的收集孔。',
      intro:
        '海峡上空架起半环轨道。样品球沿内壁上滑，从环顶水平飞出。发射过慢会半途失去支持，过快又可能压坏底座。选一组能安全抵达的参数。',
      observe: site(
        '轨道尽头，速度和加速度',
        String.raw`小球在光滑单面半圆轨道内侧运动，最高点恰好是轨道尽头。到达最高点时轨道仍给球向下的支持力 $N>0$，离开后不计空气阻力。`,
        airborne,
        pick(
          '比较刚离开轨道与离开前一瞬，下列哪项正确？',
          [
            '速度连续，加速度大小减小',
            '速度不变，加速度仍与离开前相同',
            '竖直速度突然向下增大',
            '加速度立即变成零',
          ],
          [
            '支持力消失，竖直合力从大于重力减至重力。',
            '离轨前向心加速度对应的合力中包含哪些力？',
            '通过尽头所用的时间趋于零，有限重力产生的冲量有多大？',
            '离轨后还有重力，它会使速度的哪一分量发生变化？',
          ],
          ['先找离开前后分别有哪些实际作用力。', '速度的突变需要瞬间获得有限冲量，加速度由当下的合力决定。'],
          String.raw`轨道平滑结束，没有碰撞，瞬时速度保持水平。离轨前加速度向下，大小为 $g+N/m$，离轨后只剩 $g$。若恰好 $N=0$，两侧加速度也相等。`
        )
      ),
      operate: lab(
        '让落点对准收集孔',
        String.raw`质量 $0.50\,\mathrm{kg}$ 的样品球视为质点，从最低点向左进入内侧单面光滑半圆轨道。最高点处轨道结束，收集孔与最低点等高。取 $g=10\,\mathrm{m/s^2}$，忽略空气阻力。发生提前离轨或折返时，记录到该处为止。`,
        {
          goal: '使球沿轨道到达顶端并水平飞出，恰落入正下方以右 3.20 m 的收集孔，轨道所受压力不超过 32 N。允许恰好贴轨。',
          controls: [
            { name: '轨道半径', labels: ['0.8 m', '1.0 m', '1.6 m', '2.0 m'] },
            { name: '最低点动能', labels: ['8 J', '16 J', '16.4 J', '20 J', '23.2 J'] },
          ],
          picture: transfer,
          meters: (z) => {
            const { base, x, top, valid, turn } = launcher(z)
            return [
              ['底部压力', fmt(base) + ' N'],
              ['顶端压力', valid ? fmt(top) + ' N' : '未到顶'],
              ['水平射程', valid ? fmt(x) + ' m' : turn ? '折返' : '提前离轨'],
            ]
          },
          check: (z) => {
            const { base, x, valid, turn } = launcher(z)
            if (turn) return '上升到途中速度已减至零。要爬升两倍半径，还要在顶端留有速率，先增加初动能。'
            if (!valid)
              return '支持力在上半段已经减至零。即使按高度差试算有剩余动能，也要检查速度够不够贴轨。'
            if (base > 32) return '底座过载。初速度越大、转弯半径越小，底部所需向心力越大。试用大一些的半径。'
            if (x < 3.2 - 1e-6) return '射程偏小。保持半径，增加底部动能，同时检查底部压力。'
            if (x > 3.2 + 1e-6) return '越过收集孔。减小初动能，注意复查顶端是否还能保持接触。'
            return true
          },
          hints: [
            String.raw`从最低点到最高点，动能减少 $2mgR$。先用剩余动能求顶速 $v$。`,
            String.raw`最高点需 $v^2\ge gR$，达到最高点后，射程 $x=v\sqrt{4R/g}$。`,
            String.raw`轨道底部速度最大，向心力又要扣除重力。此处压力 $N=mg+2K_\text{底}/R$ 最大。`,
          ],
          submit: '核验投送记录',
          pass: '半径 1.6 m、动能 20 J。底部压力 30 N，顶端余下 4 J 动能，顶速 4 m/s，重力恰好提供向心力。飞行 0.8 s 到达目标。',
        }
      ),
      discover: site(
        '射程还有一个下限',
        String.raw`轨道半径固定为 $R$，接收台与轨道最低点等高，忽略压力上限。球必须沿内壁到达最高点，再水平飞出。`,
        ratio,
        pick(
          '能做到的最小水平射程是多少？',
          [String.raw`$2R$`, String.raw`$R$`, '可以任意接近零', String.raw`$4R$`],
          [
            '临界顶速乘以飞行时间就是最小射程。',
            '竖直方向下降的是直径。重新核对下落时间。',
            '内侧单面轨道不能把球向上拉住。',
            '把临界顶速与飞行时间分别写成根式，再相乘。',
          ],
          [String.raw`临界时 $mg=mv^2/R$。`, String.raw`从高度 $2R$ 平抛，下落时间由 $2R=gt^2/2$ 给出。`],
          String.raw`顶速至少为 $\sqrt{gR}$，飞行时间为 $\sqrt{4R/g}$，所以 $x_\text{最小}=2R$。若把半径增到 $2\,\mathrm m$，即使压低顶速也无法正常落在 $3.2\,\mathrm m$ 处。`
        )
      ),
      derive: site(
        '轨道架高后，区分两个高度',
        String.raw`质量 $0.30\,\mathrm{kg}$ 的小球以 $8\,\mathrm{m/s}$ 从底端滑入半径 $1.2\,\mathrm m$ 的单面光滑半圆轨道内侧。底端离地 $2.6\,\mathrm m$，最高点处轨道结束。取 $g=10\,\mathrm{m/s^2}$，忽略球的大小和空气阻力。`,
        bridge,
        ask(
          '先假定球能到达最高点，按机械能守恒得到的顶速是多少？',
          4,
          'm/s',
          '比较轨道底端和顶端的高度差，球还没开始平抛。',
          ['支持力始终垂直速度，轨道上仅重力做功。', String.raw`$v^2=8^2-2g(2R)$。`],
          String.raw`上升 $2R=2.4\,\mathrm m$，故 $v^2=64-48=16\,\mathrm{m^2/s^2}$，试算顶速为 $4\,\mathrm{m/s}$。接着检查贴轨条件。`
        ),
        ask(
          '在最高点离轨前，轨道给球的支持力大小是多少？',
          1,
          'N',
          '顶端重力与支持力都指向圆心。合力提供向心力。',
          [String.raw`$mg+N=mv^2/R$。`, String.raw`先算 $0.30\times4^2/1.2$，再扣除球的重力。`],
          String.raw`$N=4-3=1\,\mathrm N>0$。上滑时，速率减小，重力向内的分量增大，所需支持力不断减小。最高点仍有支持，说明全程能贴轨。`
        ),
        ask(
          '离开轨道后，球在空中飞行多久才落地？',
          1,
          's',
          '离轨时速度沿水平方向，竖直初速度为零。落差要从最高点算到地面。',
          [String.raw`$h=2.6+2R$。`, String.raw`$h=\tfrac12gt^2$。`],
          String.raw`平抛的落差 $h=5\,\mathrm m$，所以 $t=\sqrt{2h/g}=1\,\mathrm s$。别与轨道内上升的 $2.4\,\mathrm m$ 混用。`
        ),
        ask(
          '落地点与最高点的正下方相距多少？',
          4,
          'm',
          '水平速度取离轨速度，离轨后没有水平加速度。',
          ['在最高点分割两个阶段。', String.raw`$x=v_\text{顶}t$。`],
          String.raw`$x=4\times1=4\,\mathrm m$。底部的 $8\,\mathrm{m/s}$ 只用于轨道内的能量关系。`
        )
      ),
      guide: site(
        '飞越挡板，还要保护底座',
        String.raw`单面光滑半圆轨道半径 $0.40\,\mathrm m$，最低点与地面等高。球沿内侧上滑，从最高点水平向右飞出，需越过距最高点正下方 $0.90\,\mathrm m$、高 $0.35\,\mathrm m$ 的薄板。允许擦过顶边，底部压力不得超过球重的十倍。球视为质点，取 $g=10\,\mathrm{m/s^2}$，忽略空气阻力。`,
        fenceTest,
        ask(
          '若恰好擦过板顶，水平飞出速率是多少？',
          3,
          'm/s',
          '先求最高点与板顶的高度差。飞至薄板的时间短于完整落地时间。',
          [
            String.raw`允许下降 $0.80-0.35=0.45\,\mathrm m$。`,
            String.raw`$0.45=5t^2$，再由 $0.90=vt$ 求顶速。`,
          ],
          String.raw`飞至薄板最多用 $0.30\,\mathrm s$，所以顶速至少为 $3\,\mathrm{m/s}$。顶速再大，抵达薄板上方所用的时间会更短。`
        ),
        ask(
          '只考虑单面轨道的接触条件，最低顶速是多少？',
          2,
          'm/s',
          '最高点重力能提供恰好所需的向心力时，轨道作用力为零。',
          [String.raw`$mg=mv^2/R$。`, String.raw`将 $R=0.40\,\mathrm m$ 代入。`],
          String.raw`贴轨只需 $v\ge2\,\mathrm{m/s}$，越过薄板却需 $v\ge3\,\mathrm{m/s}$，两个下限要取更严格的一个。`
        ),
        ask(
          '只考虑底部压力限制，最低点的入轨速率最大是多少？',
          6,
          'm/s',
          '圆心在最低点上方。支持力方向向上，重力方向向下。',
          [
            String.raw`球对轨道的压力与轨道支持力等大，写出 $N-mg=mu^2/R$。`,
            String.raw`代入 $N=10mg$，求 $u^2$。`,
          ],
          String.raw`$u^2\le9gR=36\,\mathrm{m^2/s^2}$，所以初速不能超过 $6\,\mathrm{m/s}$。`
        ),
        pick(
          '同时满足三项要求的入轨速率范围是哪一个？',
          [
            String.raw`$5\le u\le6\,\mathrm{m/s}$`,
            String.raw`$\sqrt{20}\le u\le6\,\mathrm{m/s}$`,
            String.raw`$3\le u\le6\,\mathrm{m/s}$`,
            String.raw`$u\ge5\,\mathrm{m/s}$`,
          ],
          [
            '入轨下限来自越障，入轨上限来自压力。',
            '这个下限只够贴轨，到达薄板上方时高度是否足够？',
            '左边的数是顶速下限，需要先按高度差换算。',
            '高速时首先要检查底座压力。',
          ],
          [
            String.raw`入轨速率 $u$ 与顶速 $v$ 满足 $u^2=v^2+4gR$。`,
            String.raw`代入 $v=3\,\mathrm{m/s}$ 求 $u$ 的下限，再和压力限制取交集。`,
          ],
          String.raw`$u_\text{最小}=\sqrt{3^2+4\times10\times0.40}=5\,\mathrm{m/s}$。擦过板顶与达到压力上限都允许，故两端都取等号。`
        )
      ),
    }
  }

  {
    const sample = [
      [40, 0.3],
      [110, 0.4],
      [200, 0.5],
      [310, 0.6],
      [440, 0.7],
    ]

    // Every drawing uses the same suspension. The extension difference
    // from another reading is proportional to the added mass difference.
    function tray(x, b, m, k = 1) {
      const h = 5 + m / 32
      return g(
        x,
        b,
        p('M-19 -8V-25L0 -35L19 -25V-8', edge, 2.4) +
          crisp(
            r(-2, -36, 4, 5, edge) +
              panel(-21, -9, 42, 9, 'azure') +
              r(-17, -6, 34, 3, ice) +
              panel(-12, -h - 9, 24, h, 'ochre') +
              r(-9, -h - 7, 18, 2, '#fff1b7')
          ),
        0,
        k
      )
    }
    function samples(n) {
      const X = (j) => (n === 3 ? 62 + 118 * j : 58 + 62 * j),
        k = n === 3 ? 1.3 : 0.84
      return (
        rail(12, 6, 336, 10) +
        rep(n, (j) => {
          const x = X(j),
            m = sample[j][0],
            b = n === 3 ? 104 + 0.16 * (m - 40) : 62 + 0.08 * (m - 40)
          return (
            panel(x - 10, 14, 20, 6, 'slate') +
            g(x, 18, spring(0, 0, b - 18 - k * 35, 4 * k, 4), 90) +
            tray(x, b, m, k)
          )
        })
      )
    }
    function weigh(_, done) {
      return pane(
        '弹簧吊盘上依次放四十、一百一十、二百克的砝码。测得小振幅周期零点三、零点四、零点五秒。',
        coast(136) +
          samples(3) +
          rep(
            3,
            (j) =>
              t(62 + 118 * j, 159, sample[j][0] + ' g', ink, 15) +
              t(62 + 118 * j, 184, sample[j][1].toFixed(2) + ' s', teal, 15)
          ) +
          (done
            ? rep(
                2,
                (j) =>
                  dim(62 + j * 118, 207, 180 + j * 118, 207, blue) +
                  label(121 + 118 * j, 213, j ? '+90 g' : '+70 g', blue, 14)
              )
            : '') +
          t(180, 248, done ? '时间增量相同，质量增量不同' : '上排是外加质量，下排是周期', ink, 14),
        261
      )
    }
    const addMass = [0, 20, 50, 80, 120]
    function calibration([i, j]) {
      const c = addMass[j]
      const points = sample.map(([m, T]) => [m + c, [T, T * T, 1 / T][i]])
      const [mmax, ymax] = points.at(-1),
        slope = ymax / mmax
      const fits = points.every(([m, y]) => Math.abs(slope * m - y) < 1e-8)
      const first = points[0],
        gap = first[1] - first[0] * slope
      return { points, slope, c, fits, gap }
    }
    function calibrationChart(z, done) {
      const { points, slope, c, fits } = calibration(z)
      const j = z[0],
        Ymax = [0.8, 0.6, 4][j]
      const q = graph({
        x1: 600,
        y1: Ymax,
        xt: [0, 150, 300, 450, 600],
        yt: [1, 2, 3, 4].map((n) => (n * Ymax) / 4),
        yname: ['T (s)', 'T² (s²)', '1/T (s⁻¹)'][j],
        xname: 'M (g)',
        left: 44,
        right: 292,
        top: 174,
        bottom: 286,
        header: 154,
      })
      return pane(
        `各组外加质量和周期列在图上。横坐标是每组外加质量加 ${c} 克。${fits ? '五个实测点都在参考线上' : '图中的橙线连接测量点与参考线'}。`,
        coast(93) +
          samples(5) +
          t(15, 111, 'g', ink, 14) +
          t(15, 132, 's', teal, 14) +
          rep(
            5,
            (i) =>
              t(58 + 62 * i, 111, sample[i][0], ink, 14) +
              t(58 + 62 * i, 132, sample[i][1].toFixed(2), teal, 14)
          ) +
          q.axes +
          q.trace([[0, 0], points.at(-1)], done ? teal : blue, 2.65) +
          points
            .map(
              ([x, y]) =>
                (Math.abs(y - slope * x) > 0.0001
                  ? l(q.X(x), q.Y(y), q.X(x), q.Y(slope * x), brick, 2.5)
                  : '') + q.point(x, y, done ? teal : ink)
            )
            .join('') +
          t(208, 154, c ? `M = m + ${c} g` : 'M = m', ink, 14) +
          t(180, 334, done ? '五组点与原点共线' : '橙色竖线标出点与参考线的偏差', done ? teal : brick, 14),
        348
      )
    }
    function readIntercept(i, done) {
      const q = graph({
        x1: 0.5,
        y1: 0.55,
        xt: [0, 0.1, 0.2, 0.3, 0.4, 0.5],
        yt: [0.1, 0.2, 0.3, 0.4, 0.5],
        left: 54,
        right: 281,
        top: 45,
        bottom: 189,
        header: 21,
        xname: 'm (kg)',
        yname: 'T² (s²)',
      })
      return pane(
        '横坐标只取外加质量，单位为千克。纵轴取周期平方，纵截距为零点零五平方秒。',
        q.axes +
          q.trace(
            [
              [0, 0.05],
              [0.5, 0.55],
            ],
            teal
          ) +
          sample.map(([m, T]) => q.point(m / 1000, T * T, ink)).join('') +
          q.point(0, 0.05, brick) +
          (i
            ? dash(q.X(0.04), q.Y(0.09), q.X(0.44), q.Y(0.09), blue) +
              dash(q.X(0.44), q.Y(0.09), q.X(0.44), q.Y(0.49), blue) +
              label(q.X(0.25), q.Y(0.09) - 11, '0.40 kg', blue, 14) +
              label(q.X(0.44) + 34, q.Y(0.27), '0.40 s²', blue, 14)
            : label(159, 181, '截距 0.050 s²', brick, 14)) +
          (done && !i
            ? q.point(0, 0.05, brick) + label(191, 42, '空盘也能振动', ink, 14)
            : done && i
              ? label(145, 44, '斜率 1 s²/kg', teal, 14)
              : '') +
          t(180, 241, i ? '质量用千克，斜率的单位是 s²/kg' : '把拟合线延长到外加质量为零', ink, 14),
        255
      )
    }
    function slopeData(i, done) {
      const q = graph({
        x1: 1,
        y1: 9,
        xt: [0, 0.25, 0.5, 0.75, 1],
        yt: [1, 3, 5, 7, 9],
        left: 44,
        right: 288,
        top: 142,
        bottom: 239,
        header: 122,
        xname: 'x (m)',
        yname: 'v² (m²/s²)',
      })
      const a = (Math.atan(0.75) * 180) / Math.PI
      const measure = (x, c) =>
        g(87 + 0.8 * x, 23 + 0.6 * x, panel(-5, -20, 10, 21, 'slate') + r(-3, -14, 6, 5, c), a)
      const base =
        coast(99) +
        f('M87 23L190 100H87Z', '#bcd7d3') +
        p('M87 23L190 100', edge, 5) +
        g(87, 23, crate(11, -3, 16, 16, 'ochre'), a) +
        measure(32, brick) +
        measure(96, teal) +
        arc(190, 100, 47, 180, 180 + a, edge, 1.9) +
        label(125, 82, 'θ', ink, 15) +
        label(44, 35, 'x = 0', ink, 14) +
        label(250, 47, 'A   0.25 m', brick, 14) +
        label(250, 78, 'B   0.75 m', teal, 14)
      return pane(
        '滑块沿斜坡下滑，A、B 两个光电门测出速率。起点位置定为零，沿斜面向下为正。',
        base +
          (i || done
            ? q.axes +
              q.trace(
                [
                  [0, 1],
                  [1, 9],
                ],
                teal
              ) +
              q.point(0.25, 3, brick) +
              q.point(0.75, 7, blue) +
              (i === 1 && done
                ? dash(q.X(0.25), q.Y(3), q.X(0.75), q.Y(3), brick) +
                  dash(q.X(0.75), q.Y(3), q.X(0.75), q.Y(7), brick)
                : '') +
              (i === 2 && done ? q.point(0, 1, brick) + label(136, 144, '截距 1 m²/s²', brick, 14) : '') +
              (i === 3 ? label(219, 230, done ? 'μ = 0.25' : 'μ ?', brick, 15) : '')
            : t(180, 151, '沿斜面选择同一个坐标原点', ink, 14) +
              t(180, 193, 'A 处速率 √3 m/s', brick, 15) +
              t(180, 232, 'B 处速率 √7 m/s', teal, 15)) +
          t(
            180,
            289,
            [
              done ? '横轴取沿坡位移，纵轴取速率平方' : '先把运动公式化成直线关系',
              done ? '斜率为 8 m/s²，加速度是它的一半' : '从两个点读出横纵坐标的改变量',
              done ? '起点速率为 1 m/s' : '横坐标为零时，纵坐标是什么？',
              done ? '重力分力减去摩擦力提供加速度' : '已知斜率，接下来列沿坡方向的受力式',
            ][i],
            ink,
            14
          ),
        303
      )
    }
    function shoot(i, done) {
      const q = graph({
        x1: 6,
        y1: 9,
        xt: [0, 1, 2, 3, 4, 5, 6],
        yt: [3, 6, 9],
        left: 47,
        right: 288,
        top: 151,
        bottom: 240,
        header: 129,
        yname: 'x² (m²)',
        xname: 'L (m)',
      })
      const X = (n) => 47 + n * 31,
        y = 59,
        edgeX = X(4),
        floor = y + 31 * 1.25
      const rebound = i === 3 && done
      const deck =
        coast(floor) +
        panel(28, y, edgeX - 28, 11, 'slate') +
        panel(edgeX - 19, y + 10, 13, floor - y - 10, 'slate') +
        panel(27, floor, 314, 10, 'slate') +
        rep(15, (j) => r(X(0) + 8 * j, y, 4, 4, brick)) +
        ball(X(0), y, 5, 'ochre') +
        arrow(X(0), 43, X(0) + 49, 43, teal, 2.6) +
        label(X(0) + 22, 32, 'u', teal, 14) +
        dim(X(0), 82, edgeX, 82, edge) +
        label(X(2), 87, 'L', ink, 15) +
        airArc(edgeX, y, 31, Math.sqrt(12), 0.5, teal) +
        ball(edgeX, y, 5, 'ochre') +
        dim(314, y, 314, floor, ink) +
        label(311, 48, '1.25 m', ink, 14) +
        dim(edgeX, 36, edgeX + 31 * Math.sqrt(3), 36, ink) +
        label(199, 26, 'x', ink, 15) +
        dash(edgeX, y, edgeX, floor, ink)
      return pane(
        '改变台面粗糙段长度，测量同一高度平抛后的水平射程。图线经过一米对应七点五平方米、四米对应三平方米两点。',
        deck +
          (i || done
            ? q.axes +
              q.trace(
                [
                  [0, 9],
                  [5.6, 0.6],
                ],
                teal
              ) +
              q.point(1, 7.5, brick) +
              q.point(4, 3, blue) +
              (i === 1 && done
                ? dash(q.X(1), q.Y(3), q.X(4), q.Y(3), brick) + dash(q.X(1), q.Y(3), q.X(1), q.Y(7.5), brick)
                : '') +
              (i === 2 && done ? q.point(0, 9, brick) : '') +
              (rebound
                ? q.point(6, 0, brick) +
                  q.trace(
                    [
                      [5.6, 0.6],
                      [6, 0],
                    ],
                    brick,
                    2,
                    '3 3'
                  )
                : '') +
              (i
                ? label(
                    239,
                    150,
                    ['', 'A (1, 7.5)', 'B (4, 3)', rebound ? '临界 6 m' : '长度还能增加吗？'][i],
                    ink,
                    14
                  )
                : '')
            : label(178, 153, '台面段末速 v', ink, 15) +
              label(174, 191, '平抛段初速 v', ink, 15) +
              t(180, 232, '用同一个 v 消去中间量', ink, 14)) +
          t(
            180,
            292,
            [
              done ? '射程平方与粗糙段长度成线性关系' : '保持台高与进入粗糙段的速率不变',
              done ? '斜率为 −1.5 m' : '用两点算斜率，保留正负号',
              done ? '无粗糙段时射程为 3 m' : '把直线延长至横坐标为零',
              done ? '更长时会先停下，平抛模型失效' : '只在滑到台边并飞出时适用',
            ][i],
            ink,
            14
          ),
        306
      )
    }

    islandMissions['P33-1'] = {
      title: '潮衡标定室',
      crew: 'tower',
      brief: '校准一台弹簧秤，找回未登记的空盘质量。',
      intro:
        '计量室的砝码刻字还清晰，吊盘的质量标记却被海水冲掉。现在只能读出每次小振动的周期。找一组能把这些读数连成直线的坐标。',
      observe: site(
        '用相同的增量检查直线',
        String.raw`同一只竖直轻弹簧挂同一吊盘，逐次改变盘中砝码的总质量 $m$。每次均让吊盘在平衡位置附近做小振动，得到周期 $T$。本节把给出的记录看作精确值。`,
        weigh,
        pick(
          String.raw`横轴取 $m$、纵轴取 $T$。这三组记录能落在同一条直线上吗？`,
          ['不能，相邻两段的斜率不同', '能，每段周期都增加 0.10 s', '能，质量和周期都在增大'],
          [
            '周期增量相同，质量增量却不同。',
            '分别看看增加同样的周期，需要增加多少质量。',
            '同时增大只能说明变化趋势，直线还要求哪一个比值不变？',
          ],
          [
            '先比较三次记录的外加质量，后一次减前一次。',
            String.raw`若在一条直线上，任两点的 $\Delta T/\Delta m$ 应相同。`,
          ],
          String.raw`$40\to110\,\mathrm g$ 增加 $70\,\mathrm g$，$110\to200\,\mathrm g$ 增加 $90\,\mathrm g$。两段 $\Delta T$ 同为 $0.10\,\mathrm s$，故斜率不同。换一种纵坐标后再比较。`
        )
      ),
      operate: lab(
        '变换坐标，校准空盘',
        String.raw`已知周期 $T=2\pi\sqrt{(m+m_0)/k}$，$k$ 为劲度系数，$m_0$ 为空盘质量。上排记录外加质量 $m$，下排记录周期。横轴 $M$ 取外加质量加上试选的空盘质量。蓝线连原点与最右一个点。`,
        {
          goal: '选择纵坐标和空盘质量，让五组理想记录全部落在同一条过原点的直线上。判据是每一个点都吻合。',
          controls: [
            { name: '纵坐标', labels: ['周期 T', '周期平方 T²', '周期倒数 1/T'] },
            { name: '试选空盘质量', labels: addMass.map((m) => m + ' g') },
          ],
          picture: calibrationChart,
          meters: (z) => {
            const { points, slope, gap } = calibration(z)
            const [x, y] = points[0],
              unit = [' s', ' s²', ' s⁻¹'][z[0]]
            return [
              ['左端点横坐标', x + ' g'],
              ['左端实测值', fmt(y) + unit],
              ['左端参考值', fmt(x * slope) + unit],
              ['左端实测减参考', sign(Math.abs(gap) > 1e-8 ? gap : 0) + unit],
            ]
          },
          check: (z) => {
            const { fits, gap } = calibration(z)
            if (fits) return true
            if (z[0] === 2)
              return '周期的倒数随质量增大而减小。过原点的正斜率直线不可能描述这组点。回到周期表达式，想想怎样消去根号。'
            if (z[0] === 0)
              return '仅修改质量会把所有点水平移动相同距离，点连成的曲线仍有弯曲。想想如何把根号中的量单独留下。'
            return gap > 0
              ? '除最右端外，测量点在蓝线之上。每组的横坐标都偏小，试着给横轴多补一些空盘质量。'
              : '测量点在蓝线下方。补入的空盘质量可能过多。试着减少修正量，观察最左端点的偏差。'
          },
          hints: [
            '先固定一个空盘质量，切换纵轴。寻找五个点自身共线的那一种。',
            String.raw`将周期公式两边同时平方，$T^2=(4\pi^2/k)(m+m_0)$。`,
            String.raw`在正确修正下，每两组 $T^2/M$ 都应相同。用第一组与最后一组，可列 $0.09/(40+m_0)=0.49/(440+m_0)$，质量用克。`,
          ],
          submit: '检验标定线',
          pass: '纵轴取周期平方，把横轴统一补上 50 g 后所有点与原点共线。这个修正有明确含义，弹簧带动的是砝码和吊盘的总质量。',
        }
      ),
      discover: site(
        '有截距也能读出物理量',
        String.raw`回到同一组记录。这次横轴只取外加质量 $m$，换算为千克，纵轴取周期平方 $T^2$。拟合线纵截距为 $0.050\,\mathrm{s^2}$。已知 $T=2\pi\sqrt{(m+m_0)/k}$。`,
        readIntercept,
        pick(
          '不强制拟合线通过原点的理由是什么？',
          [
            '外加质量为零时，空盘仍有质量和振动周期',
            '有纵截距就说明测量有误',
            '周期平方是正数，所有这类图线都不可能过原点',
          ],
          [
            '截距来自未计入横轴、却参与振动的吊盘。',
            '把外加质量取零代回关系式，理论上纵坐标为零吗？',
            '若改用总质量，原关系式中还能留下常数项吗？',
          ],
          [String.raw`将 $T^2$ 写成 $Am+B$ 的形式。`, String.raw`截距 $B=4\pi^2m_0/k$，检查它与吊盘的关系。`],
          String.raw`直线可写为 $T^2=Am+Am_0$。外加质量为零不等于振动质量为零。先根据理论解释截距，不能直接把它当成误差删掉。`
        ),
        ask(
          String.raw`已知直线过 $(0.040,0.090)$ 与 $(0.440,0.490)$，按图中单位计算，反推出的空盘质量是多少克？`,
          50,
          'g',
          '横轴现在用千克。先用两点差值确定斜率，再用截距除以斜率。',
          [String.raw`$A=(0.490-0.090)/(0.440-0.040)$。`, String.raw`$m_0=B/A$，算得的质量还需换算为克。`],
          String.raw`斜率 $A=1\,\mathrm{s^2/kg}$。空盘质量 $m_0=0.050\,\mathrm{kg}=50\,\mathrm g$。用斜率还能求出 $k=4\pi^2/A$。`
        )
      ),
      derive: site(
        '由两个光电门读出斜面参数',
        String.raw`小滑块由 $x=0$ 处以非零初速度沿粗糙斜面下滑，做匀加速直线运动。$x$ 为沿坡位移，测速位置为 $0.25\,\mathrm m$ 与 $0.75\,\mathrm m$，速率分别为 $\sqrt3\,\mathrm{m/s}$ 与 $\sqrt7\,\mathrm{m/s}$。取 $g=10\,\mathrm{m/s^2}$。`,
        slopeData,
        pick(
          String.raw`没有测出运动时间，选择怎样的直线关系可以把初速和加速度分开？`,
          [
            String.raw`$v^2=2ax+v_0^2$`,
            String.raw`$v^2=2ax$`,
            String.raw`$v=v_0+ax$`,
            String.raw`$v=(2a)x^2+v_0$`,
          ],
          [
            '初速进入截距，加速度进入斜率。',
            '题中滑块从原点出发时速率已非零。',
            '加速度乘时间才是速度增量，位移与时间的量纲不同。',
            '检查位移平方的系数是否能由加速度直接给出。',
          ],
          [String.raw`匀加速时 $v-v_0=at$，$v+v_0=2x/t$。`, '将这两个等式分别相乘，消去时间。'],
          String.raw`得到 $(v-v_0)(v+v_0)=2ax$，即 $v^2=2ax+v_0^2$。横轴取沿坡位移，纵轴取速率的平方。`
        ),
        ask(
          '小滑块沿斜面向下的加速度大小是多少？',
          4,
          'm/s²',
          '纵坐标已经是速率平方。斜率等于加速度的两倍。',
          [
            String.raw`$\Delta(v^2)=7-3$，$\Delta x=0.75-0.25$，均用国际单位。`,
            String.raw`$a=\Delta(v^2)/(2\Delta x)$。`,
          ],
          String.raw`斜率为 $8\,\mathrm{m/s^2}$，于是 $a=4\,\mathrm{m/s^2}$。虽然斜率的单位与加速度相同，仍要检查关系式中的倍数。`
        ),
        ask(
          '滑块通过坐标原点的速率是多少？',
          1,
          'm/s',
          '用任意一组数据代入已知斜率的直线。截距是初速的平方。',
          [String.raw`$v_0^2=3-8\times0.25$。`, '速率取非负平方根。'],
          String.raw`$v_0^2=1\,\mathrm{m^2/s^2}$，所以 $v_0=1\,\mathrm{m/s}$。过原点拟合会让估出的斜率偏大。`
        ),
        ask(
          String.raw`已知 $\sin\theta=0.60$、$\cos\theta=0.80$，只计重力和斜面作用力，求动摩擦因数。`,
          0.25,
          '',
          '沿坡重力向下，滑动摩擦力向上。前面由图读出的是合力产生的加速度。',
          [
            String.raw`$ma=mg\sin\theta-\mu mg\cos\theta$。`,
            String.raw`$\mu=(g\sin\theta-a)/(g\cos\theta)$。`,
          ],
          String.raw`$\mu=(6-4)/8=0.25$。图线给出加速度，再由受力关系推得接触面的性质。`,
          2
        )
      ),
      guide: site(
        '由落点测台面粗糙程度',
        String.raw`小球每次以相同速率 $u$ 滑入长度可调的水平粗糙段，紧接着从台边水平飞出。台高 $H=1.25\,\mathrm m$。测粗糙段长 $L$、落点到台边正下方的距离 $x$，球视为不计转动的滑块，忽略空气阻力。取 $g=10\,\mathrm{m/s^2}$。`,
        shoot,
        pick(
          String.raw`滑动摩擦因数为 $\mu$，哪种直线关系符合模型？`,
          [
            String.raw`$x^2=\dfrac{2H}{g}u^2-4\mu HL$`,
            String.raw`$x^2=\dfrac{2H}{g}u^2-2\mu HL$`,
            String.raw`$x^2=\dfrac{2H}{g}u^2+4\mu HL$`,
            String.raw`$x^2=4\mu HL$`,
          ],
          [
            '台边速度是两个运动阶段共用的量。',
            '滑动阶段的速度平方变化量含系数 2，平抛时间的平方也含系数 2。',
            '增大粗糙段长度，离台速率应该变大还是变小？',
            '粗糙段变为零时，小球仍有水平初速度。',
          ],
          [
            String.raw`沿台面有 $v^2=u^2-2\mu gL$。`,
            String.raw`平抛段有 $x^2=v^2t^2$，$t^2=2H/g$。代入消去台边速率。`,
          ],
          String.raw`消去 $v$ 得 $x^2=(2H/g)u^2-4\mu HL$。横轴取 $L$，纵轴取 $x^2$，斜率应为负且单位是米。`
        ),
        ask(
          String.raw`拟合线经 $(1.0\,\mathrm m,7.5\,\mathrm{m^2})$ 和 $(4.0\,\mathrm m,3.0\,\mathrm{m^2})$。求动摩擦因数。`,
          0.3,
          '',
          '纵轴的单位为平方米，横轴单位为米。保留斜率负号。',
          [String.raw`斜率 $k=(3.0-7.5)/(4.0-1.0)$，单位为米。`, String.raw`$\mu=-k/(4H)$。`],
          String.raw`$k=-1.5\,\mathrm m$，故 $\mu=1.5/(4\times1.25)=0.30$。`,
          2
        ),
        ask(
          '球滑入粗糙段时的速率是多少？',
          6,
          'm/s',
          '求纵截距，对应没有粗糙段时的射程平方，接着用下落时间换算速率。',
          [String.raw`$b=7.5+1.5\times1.0$，单位为平方米。`, String.raw`$u=\sqrt{bg/(2H)}$。`],
          String.raw`截距 $9.0\,\mathrm{m^2}$ 表示无粗糙段时水平射程 $3.0\,\mathrm m$。下落时间 $0.50\,\mathrm s$，所以 $u=6.0\,\mathrm{m/s}$。`
        ),
        pick(
          String.raw`若把粗糙段长改为 $6.2\,\mathrm m$，应怎样使用这条拟合线？`,
          [
            '小球在台边前已停下，不能再按平抛预测',
            '把算出的负数取绝对值后开平方',
            '令水平距离为零，小球到达台边后竖直下落',
          ],
          [
            '直线给出的是模型适用范围内的预测。',
            '速率平方若变成负数，说明此前发生了什么事件？',
            '检查小球刚好停下的位置与台边是否重合。',
          ],
          [
            String.raw`先令 $x^2=0$，求出台边速率恰好为零时的临界长度。`,
            String.raw`由 $u^2/(2\mu g)$ 可另算小球完全停下所需的滑行距离。`,
          ],
          String.raw`$9-1.5L=0$ 给出 $L=6.0\,\mathrm m$。若粗糙段长 $6.2\,\mathrm m$，球会在台边前 $0.20\,\mathrm m$ 停下，实验没有空中落点，不能把负值当作射程平方。`
        )
      ),
    }
  }
})()
