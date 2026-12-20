'use strict'
;
// paper-mechanics.js
'use strict'
// Physics exam teaching diagrams. Each named question is interpreted on its own.
// Pixel props describe the apparatus. Point locations and annotated quantities
// are drawn continuously, with one coordinate transform per experiment.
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
    group,
    tint,
    r,
    dot,
    bulb,
    t,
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
    hatch,
    pixels,
    tile,
    ball,
    panel,
    shelf,
  } = islandInk
  const { cloud, coast, fir, pier, rail, wheel, cart, auto, crate, walker, spring, pulley, belt } =
    inkMachines
  const { sky, globe, orbiter } = inkSky
  const fmt = (n) => String(+n.toFixed(3)).replace('-', '−')
  const signed = (n) => (n > 0 ? '+' : '') + fmt(n)
  const legend = (y, s, c = ink) => t(180, y, s, c, 14)
  const star = (x, y, s, c = white, size = 14, anchor = 'middle') =>
    label(x, y, s, c, size, anchor, '#112e3e')
  const pale = '#96efdb',
    cold = '#a7def8'
  const bright = (x, y, c = teal, s = 4) => o(x, y, s, c, white, 1.2)
  const ruled = (X, y, a, b, step, values, color = ink) => {
    let out = l(X(a), y, X(b), y, color, 1.6)
    for (let k = a; k <= b + 1e-8; k += step) {
      const main = values.some((n) => Math.abs(k - n) < 1e-8)
      out += l(X(k), y - 2, X(k), y + (main ? 7 : 3), color, 1.4)
      if (main) out += t(X(k), y + 23, fmt(k), color, 14)
    }
    return out
  }
  function scaleFace(x, y, radius, hand = 0) {
    const face = pal('slate')
    return (
      o(x, y, radius, face[2], ink, 2) +
      o(x, y, radius - 4, ivory, edge, 1.7) +
      rep(12, (j) => g(x, y, l(0, 4 - radius, 0, 10 - radius, ink, 1.6), j * 30)) +
      g(x, y, arrow(0, 0, 0, 13 - radius, brick, 2.6, 5), hand) +
      o(x, y, 3, ink, ivory, 1)
    )
  }
  function winch(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        panel(-20, -14, 40, 28, 'slate') +
          panel(-15, -11, 30, 20, 'ochre') +
          r(-13, -6, 26, 3, honey) +
          r(-12, 0, 24, 4, brick) +
          r(-3, -10, 6, 19, edge) +
          rep(2, (j) => panel(-19 + j * 32, -9, 6, 19, 'azure'))
      ),
      0,
      k
    )
  }

  // Joint positions, in sprite pixels. The head and limbs can be articulated
  // independently of the displacement of the athlete's reference point.
  function athlete(x, y, k = 2, pose = 'run', angle = 0) {
    const joints = {
      run: [
        [5, -29],
        [3, -23],
        [0, -13],
        [-4, -23],
        [-7, -17],
        [8, -17],
        [13, -22],
        [-5, -6],
        [-13, -10],
        [9, -12],
        [6, -2],
      ],
      climb: [
        [1, -28],
        [0, -22],
        [0, -13],
        [-7, -20],
        [-7, -27],
        [6, -27],
        [9, -33],
        [-7, -12],
        [-6, -5],
        [7, -8],
        [5, -2],
      ],
      dive: [
        [1, -30],
        [0, -23],
        [4, -14],
        [-4, -31],
        [-2, -38],
        [5, -30],
        [1, -38],
        [1, -7],
        [-3, -1],
        [9, -8],
        [12, -2],
      ],
      turn: [
        [0, -29],
        [0, -22],
        [2, -13],
        [-7, -23],
        [-10, -28],
        [7, -21],
        [4, -16],
        [10, -13],
        [11, -6],
        [-5, -9],
        [-11, -13],
      ],
      stand: [
        [0, -30],
        [0, -24],
        [0, -14],
        [-4, -17],
        [-5, -12],
        [5, -17],
        [4, -12],
        [-3, -8],
        [-3, -2],
        [3, -8],
        [4, -2],
      ],
    }
    const [head, s, h, ...limbs] = Array.isArray(pose) ? pose : joints[pose]
    const skin = '#f6bc83',
      shirt = '#3189aa',
      navy = '#184e67',
      shoe = '#e98746'
    const sprite = pixels((q) => {
      function stroke(a, b, w, c) {
        const dx = b[0] - a[0],
          dy = b[1] - a[1],
          n = Math.max(Math.abs(dx), Math.abs(dy), 1)
        for (let j = 0; j <= n; j++)
          q(c, Math.round(a[0] + (j * dx) / n) - w, Math.round(a[1] + (j * dy) / n) - w, 2 * w + 1, 2 * w + 1)
      }
      function limb(n, arm) {
        const a = arm ? s : h,
          b = limbs[2 * n],
          c = limbs[2 * n + 1]
        stroke(a, b, 2, ink)
        stroke(b, c, 2, ink)
        stroke(a, b, 1, arm ? shirt : navy)
        stroke(b, c, 1, skin)
        if (!arm) {
          q(ink, c[0] - 2, c[1] - 1, 6, 4)
          q(shoe, c[0] - 1, c[1], 4, 2)
        }
      }
      limb(2, false)
      limb(0, true)
      stroke(s, h, 4, ink)
      stroke(s, h, 3, shirt)
      q('#e4f3ca', s[0] - 2, s[1] + 1, 5, 3)
      q(ink, h[0] - 4, h[1] - 1, 8, 4)
      limb(3, false)
      limb(1, true)
      q(ink, head[0] - 3, head[1] - 3, 7, 8)
      q(ink, head[0] - 2, head[1] - 4, 5, 2)
      q(skin, head[0] - 1, head[1] - 1, 5, 5)
      q(skin, head[0] - 2, head[1] + 1, 3, 2)
      q(ink, head[0] + 2, head[1], 1, 2)
      q(shoe, head[0] - 3, head[1] - 2, 7, 1)
    })
    return g(x, y, sprite, angle, k)
  }
  function pod(x, y, k = 1, angle = 0) {
    return g(
      x,
      y,
      pixels((q) => {
        const dark = '#1b3239',
          lo = '#6a6260',
          mid = '#c89a63',
          lit = '#efc37b'
        for (let j = 0; j <= 22; j++) {
          const w = 7 + Math.round(Math.sqrt(1 - (1 - j / 22) ** 2) * 9)
          q(dark, -w, j - 13, 2 * w, 1)
          if (j && j < 21) {
            q(lo, 1 - w, j - 13, 2 * w - 2, 1)
            q(j < 6 ? lit : mid, 1 - w, j - 13, w + 6, 1)
            q(lit, 2 - w, j - 13, 3, 1)
          }
        }
        q(dark, -8, -16, 16, 4)
        q(light, -7, -15, 14, 2)
        q(dark, -15, 8, 30, 4)
        q(gray, -13, 9, 26, 2)
        q(dark, -10, 12, 20, 1)
        q(dark, -7, -7, 10, 10)
        q(ice, -6, -6, 8, 8)
        q(blue, -5, -5, 6, 6)
        q(cold, -5, -5, 4, 2)
        q(dark, 7, -6, 3, 4)
        q(sun, 8, -6, 1, 2)
      }),
      angle,
      k
    )
  }
  function chute(x, y, k = 1) {
    return g(
      x,
      y,
      rep(5, (j) => l(-32 + 16 * j, -56, -6 + 3 * j, -12, edge, 1.3)) +
        pixels((q) => {
          for (let j = 0; j < 23; j++) {
            const w = Math.max(4, Math.round(Math.sqrt(1 - (1 - j / 22) ** 2) * 35))
            q(ink, -w, j - 78, 2 * w, 1)
            if (j > 0 && j < 22) {
              q('#f3804d', -w + 1, j - 78, 2 * w - 2, 1)
              q('#fff7db', -Math.floor(0.6 * w), j - 78, Math.floor(1.2 * w), 1)
              q('#d65935', -Math.floor(0.22 * w), j - 78, Math.floor(0.44 * w), 1)
            }
          }
        }) +
        pod(0, 0, 0.75),
      0,
      k
    )
  }

  function coaster(x, y, k = 1, angle = 0) {
    return g(
      x,
      y,
      crisp(
        panel(-47, -12, 83, 24, 'slate') +
          rep(
            5,
            (j) =>
              r(35 + 3 * j, -11 + 2 * j, 4, 22 - 4 * j, ink) + r(35 + 3 * j, -9 + 2 * j, 3, 18 - 4 * j, light)
          ) +
          r(-44, -9, 78, 18, '#62948d') +
          rep(8, (j) =>
            panel(-10 + 11 * (j % 4), -8 + Math.floor(j / 4) * 8, 11, 8, ['clay', 'ochre', 'azure'][j % 3])
          ) +
          panel(-35, -8, 17, 16, 'slate') +
          r(-29, -6, 6, 12, ivory) +
          rep(3, (j) => r(-25, -5 + 4 * j, 2, 2, blue)) +
          r(-47, -3, 14, 6, ink) +
          r(-48, -1, 13, 2, white)
      ),
      angle,
      k
    )
  }
  function waterMap(h) {
    return (
      r(0, 0, 360, h, '#ccecf0') +
      pixels((q) => {
        for (let j = 0; j < 95; j++) {
          const x = (j * 73) % 344,
            y = (j * 31 + j * j * 13) % (h - 6)
          q(j % 2 ? '#ecf9f4' : '#abd6dd', x, y, 6 + (j % 8), 2)
        }
      })
    )
  }
  function truck(x, y, k = 1, a = 0, shade = 'ochre') {
    return g(
      x,
      y,
      crisp(
        panel(-31, -15, 63, 10, 'slate') +
          panel(-28, -31, 39, 19, shade) +
          r(-24, -26, 31, 3, ivory) +
          r(-24, -19, 31, 2, edge) +
          panel(10, -26, 18, 16, 'jade') +
          r(14, -23, 11, 8, blue) +
          r(14, -22, 6, 3, ice) +
          r(26, -13, 5, 4, sun) +
          wheel(-18, -5, 6, 'slate') +
          wheel(18, -5, 6, 'slate')
      ),
      a,
      k
    )
  }
  function drone(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        panel(-13, -8, 26, 14, 'slate') +
          panel(-9, -13, 18, 8, 'jade') +
          r(-8, -4, 16, 5, ink) +
          r(-6, -3, 3, 3, sun) +
          r(3, -3, 3, 3, mint) +
          rep(
            2,
            (j) =>
              r(-29 + 39 * j, -5, 20, 4, edge) +
              panel(-29 + 49 * j, -13, 9, 13, 'azure') +
              r(-38 + 49 * j, -17, 27, 4, ink) +
              r(-35 + 49 * j, -16, 21, 1, ivory) +
              r(-11 + 19 * j, 3, 3, 13, edge) +
              r(-16 + 21 * j, 14, 11, 3, ink)
          )
      ),
      0,
      k
    )
  }

  // A shaded band must be bounded by the plotted series itself. In particular,
  // signed areas may pass below the time axis.
  function band(fn, a, b, base, c, n = 56) {
    const u = fn(a)[0],
      v = fn(b)[0]
    return f(
      'M' +
        u +
        ' ' +
        base +
        rep(
          n + 1,
          (j) =>
            'L' +
            fn(a + ((b - a) * j) / n)
              .map((z) => +z.toFixed(2))
              .join(' ')
        ) +
        'L' +
        v +
        ' ' +
        base +
        'Z',
      c
    )
  }
  function paperGraph(x, b, u, y, vertical = 'v', horizontal = 't', low = b + 5) {
    return (
      grid(x, y + 8, u - x - 12, Math.max(low, b) - y - 10, 24, 24) +
      axis(x, b, u, y, horizontal, vertical, low) +
      label(x - 12, b + 18, 'O', ink, 14)
    )
  }
  function slopeAt(x, y, dx, dy, c = brick) {
    return (
      dash(x, y, x + dx, y, c, 1.45) +
      dash(x + dx, y, x + dx, y + dy, c, 1.45) +
      l(x - dx * 0.42, y - dy * 0.42, x + dx * 1.1, y + dy * 1.1, c, 2.5) +
      bright(x, y, c, 4)
    )
  }

  // A running frame with separate ankle, knee and elbow hinges.
  function android(x, y, k = 1, color = 'ochre') {
    function joint(x, y, u, v) {
      return (
        l(x, y, u, v, ink, 8) + l(x, y, u, v, light, 4) + o(x, y, 4.6, ink, ivory, 1) + dot(x, y, 2, honey)
      )
    }
    return g(
      x,
      y,
      joint(2, -23, -11, -10) +
        joint(-11, -10, -22, -18) +
        panel(-29, -21, 12, 6, 'slate') +
        joint(4, -39, -7, -42) +
        joint(-7, -42, -15, -32) +
        crisp(
          panel(-5, -42, 19, 20, color) +
            panel(-4, -27, 15, 8, 'slate') +
            r(1, -39, 5, 10, light) +
            panel(1, -56, 17, 15, 'slate') +
            r(4, -53, 14, 8, ink) +
            r(9, -51, 8, 3, '#6bf9e8')
        ) +
        joint(5, -38, 14, -29) +
        joint(14, -29, 23, -40) +
        joint(4, -20, 17, -19) +
        joint(17, -19, 10, -5) +
        panel(6, -6, 16, 6, 'slate') +
        r(10, -3, 10, 2, honey),
      0,
      k
    )
  }
  function ski(x, y, k = 1, a = 0) {
    return g(
      x,
      y,
      l(-32, -23, 17, -22, edge, 1.8) +
        l(-34, -17, 16, -21, edge, 1.8) +
        athlete(0, -2, 1, [
          [12, -29],
          [4, -25],
          [-8, -15],
          [12, -22],
          [16, -21],
          [14, -18],
          [9, -16],
          [1, -10],
          [-5, -2],
          [8, -11],
          [3, -2],
        ]) +
        p('M-21 -1H22l4 -4', brick, 3),
      a,
      k
    )
  }

  function lanes(y, h) {
    return pixels((q) => {
      q('#a35239', 0, y, 360, h)
      for (let j = 0; j < 3; j++) {
        q(j === 1 ? '#d78452' : '#c76d50', 0, y + 2 + (j * h) / 3, 360, h / 3 - 3)
        q(ivory, 0, y + (j * h) / 3, 360, 2)
      }
      q(ivory, 0, y + h, 360, 2)
    })
  }

  function table(y, x = 22, u = 338, legs = 0) {
    return (
      shelf(x, y, u, 12, 'sand') +
      (legs ? rep(2, (j) => panel(j ? u - 26 : x + 12, y + 12, 14, legs, 'sand')) : '')
    )
  }
  function block(x, y, w = 42, h = 27, shade = 'sand') {
    return (
      panel(x - w / 2, y - h, w, h, shade) +
      crisp(r(x - w / 2 + 5, y - h + 5, w - 10, 4, ivory) + r(x - w / 2 + 5, y - 7, w - 10, 2, edge))
    )
  }
  function dynamometer(x, y, k = 1, a = 0) {
    return g(
      x,
      y,
      crisp(
        panel(5, -10, 62, 20, 'ochre') +
          r(10, -7, 52, 14, ivory) +
          rep(11, (j) => r(11 + 5 * j, -6, 1, j % 5 ? 5 : 11, ink)) +
          r(37, -7, 3, 14, brick)
      ) + p('M5 0H0M67 0H78Q85 0 83 5T76 7', ink, 2),
      a,
      k
    )
  }
  function bus(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        panel(-38, -33, 77, 26, 'slate') +
          r(-36, -31, 73, 19, pal('jade')[3]) +
          panel(-42, -26, 86, 21, 'jade') +
          r(-39, -12, 78, 3, ivory) +
          rep(5, (j) => panel(-37 + 13 * j, -28, 12, 13, 'azure') + r(-34 + 13 * j, -26, 7, 3, ice)) +
          r(30, -28, 8, 11, blue) +
          r(31, -27, 5, 4, ice) +
          r(40, -14, 4, 5, sun) +
          rep(2, (j) => wheel(-24 + j * 45, -6, 7, 'slate'))
      ),
      0,
      k
    )
  }
  function airliner(x, y, k = 1, a = 0) {
    return g(
      x,
      y,
      crisp(
        pixels((q) => {
          for (let j = 0; j < 17; j++) {
            const w = 104 - Math.max(0, 22 - 2 * j, j * 3 - 29)
            q(ink, -49, -11 + j, w, 1)
            if (j !== 0 && j !== 16) q(j < 11 ? ivory : '#e98e36', -47, -11 + j, w - 4, 1)
          }
          q(ink, -50, -25, 9, 23)
          q('#e1742d', -48, -24, 5, 20)
          q(ink, -42, -18, 6, 13)
          q('#f4aa50', -41, -17, 3, 11)
          q(ink, 28, -11, 9, 7)
          q(blue, 29, -10, 7, 4)
          for (let j = 0; j < 7; j++) q(blue, -26 + 7 * j, -8, 4, 4)
          q(ink, -21, 2, 38, 3)
          q(ink, -36, 6, 6, 6)
          q(ink, 23, 6, 6, 6)
          q(ink, -39, 10, 77, 4)
          q('#e47e40', -37, 11, 70, 1)
          for (let j = 0; j < 4; j++) q('#76a6b0', -29 + j * 5, 5 - j, 23, 1)
          q(ink, -58, -9, 18, 3)
        })
      ),
      a,
      k
    )
  }

  function metro(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        panel(-48, -23, 96, 22, 'slate') +
          r(-44, -20, 88, 14, ivory) +
          r(-44, -8, 88, 3, teal) +
          rep(7, (j) => panel(-41 + j * 12, -18, 10, 9, 'azure')) +
          rep(3, (j) => wheel(-34 + 34 * j, -2, 4, 'slate'))
      ),
      0,
      k
    )
  }

  // A distinguishable timing head, low pulley and paper guide. The string
  // direction is set in board coordinates, the hanger remains vertical.
  function ticker(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        panel(-23, -10, 46, 10, 'slate') +
          panel(-18, -20, 36, 13, 'ochre') +
          r(-16, -19, 32, 7, ivory) +
          panel(-12, -32, 24, 16, 'jade') +
          r(-9, -30, 15, 3, pale) +
          r(-1, -18, 3, 8, ink) +
          r(-3, -12, 8, 3, brick) +
          rep(2, (j) => panel(-18 + 30 * j, -30, 6, 11, j ? 'clay' : 'azure'))
      ),
      0,
      k
    )
  }
  function tapeBench(x, y, a = 0, z = 144, c = 'ochre', k = 1) {
    return g(
      x,
      y,
      table(0, 7, 267) +
        r(z, -16, 288 - z, 6, ink) +
        r(z, -15, 288 - z, 4, ivory) +
        ticker(227, 0) +
        l(0, -12, z, -12, ink, 1.9) +
        cart(z, 0, c) +
        pulley(0, -1, 11) +
        g(
          -11,
          -1,
          l(0, 0, 0, 31, ink, 1.8) +
            panel(-11, 30, 22, 21, 'slate') +
            r(-8, 34, 16, 7, honey) +
            r(-8, 44, 16, 3, light),
          -a
        ),
      a,
      k
    )
  }
  // Spaces on a vernier with N divisions span exactly N−1 main divisions.
  function caliperDetail(y, z, step, divs, start, n = divs) {
    const val = Math.floor(z),
      m = Math.round((z - val) * divs)
    const X = (a) => 21 + (a - start) * step,
      H = (j) => X(z + j * (1 - 1 / divs))
    const main = Math.floor(317 / step) + 1,
      zero = H(0),
      match = H(m)
    return (
      crisp(
        panel(11, y - 51, 338, 60, 'slate') +
          r(14, y - 47, 332, 47, '#e1edee') +
          panel(zero - 11, y, Math.min(358 - zero, H(n) - zero + 29), 56, 'jade') +
          r(zero - 8, y, Math.min(352 - zero, H(n) - zero + 23), 50, '#d5f2e7')
      ) +
      l(15, y, 345, y, edge, 1.7) +
      rep(main, (j) => {
        const a = start + j,
          x = X(a)
        return (
          l(x, y, x, y - (a % 10 ? (a % 5 ? 14 : 20) : 24), ink, 1.5) +
          (a % 10 ? '' : label(x, y - 28, String(a / 10), ink, 14))
        )
      }) +
      rep(
        n + 1,
        (j) =>
          l(H(j), y, H(j), y + (j % 5 ? 15 : 23), ink, 1.5) +
          (j % 5 ? '' : label(H(j), y + 40, '' + j, ink, 14))
      ) +
      l(zero, y, zero, y + 24, teal, 2.8) +
      l(match, y - 22, match, y + 24, brick, 2.8) +
      label(divs === 20 ? 35 : 315, y - 29, 'cm', ink, 14)
    )
  }
  function tapePoints(y, dots, names, focus = [], x = 19, w = 322) {
    return (
      panel(x, y - 32, w, 49, 'sand') +
      r(x + 3, y - 29, w - 6, 43, ivory) +
      dots
        .map((u, j) => {
          const c = focus.includes(j) ? brick : ink
          return dot(u, y, 3.5, c) + (names[j] ? label(u, y - 9, '' + names[j], c, 14) : '')
        })
        .join('')
    )
  }
  function markerCone(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        rep(
          6,
          (j) =>
            r(-j - 2, 3 * j - 20, 4 + 2 * j, 4, ink) +
            r(-j - 1, 3 * j - 19, 2 + 2 * j, 3, j === 3 ? ivory : orange)
        ) + panel(-10, -5, 20, 5, 'clay')
      ),
      0,
      k
    )
  }

  function layers(draw) {
    let body = ''
    draw((c, x, y, w, h) => (body += r(x, y, w, h, c)))
    return crisp(body)
  }

  function coil(x, y, u, v, h = 6, n = 9, c = edge) {
    const d = Math.hypot(u - x, v - y),
      a = (Math.atan2(v - y, u - x) * 180) / Math.PI
    return g(x, y, spring(0, 0, d, h, n, c), a)
  }
  function ceiling(x, y, u) {
    return (
      panel(x, y - 9, u - x, 10, 'slate') +
      l(x, y, u, y, ink, 2) +
      rep(Math.floor((u - x - 5) / 10), (j) => l(x + 3 + j * 10, y - 2, x + 9 + j * 10, y - 8, gray, 1.4))
    )
  }
  function hoop(x, y, w, shade = 'slate') {
    const c = pal(shade)
    return ellipse(x, y, w, 12, c[2], ink) + ellipse(x, y - 1, w - 5, 8, c[4], edge)
  }
  function hinge(x, y, k = 1) {
    return g(x, y, o(0, 0, 6, ink, ivory, 1.3) + o(0, 0, 3, honey, edge, 1.2), 0, k)
  }
  function carrier(x, y, k = 1, color = 'sand') {
    return g(
      x,
      y,
      panel(-9, -12, 18, 12, 'slate') +
        panel(-17, -6, 34, 29, color) +
        r(-13, -2, 26, 4, ivory) +
        r(-14, 16, 28, 3, edge),
      0,
      k
    )
  }

  function outlined(x, y, u, v, c = teal, w = 3, head = 8) {
    return arrow(x, y, u, v, ivory, w + 2, head + 3) + arrow(x, y, u, v, c, w, head)
  }
  function skeletonSled(x, y, k = 1, a = 15) {
    return g(
      x,
      y,
      crisp(
        panel(-40, -10, 79, 8, 'slate') +
          r(-36, -9, 69, 4, honey) +
          rep(2, (j) => r(-27 + j * 40, -4, 12, 4, ink)) +
          panel(-35, -20, 54, 12, 'azure') +
          r(-30, -18, 28, 4, skyBlue) +
          r(-14, -16, 30, 5, pal('jade')[4]) +
          r(-39, -19, 7, 7, ink) +
          panel(15, -26, 18, 18, 'clay') +
          r(25, -22, 8, 7, ink) +
          r(27, -21, 5, 3, ice) +
          panel(-45, -23, 15, 10, 'slate')
      ),
      a,
      k
    )
  }
  const skyBlue = '#8cf4ea'

  {
    function paddle(x, y, a = 0, k = 1) {
      return g(
        x,
        y,
        pixels((q) => {
          const C = ['#203848', '#68342e', '#b34339', '#d25a47', '#f39370']
          q(C[0], -6, 16, 12, 22)
          q('#c59362', -4, 16, 8, 20)
          q('#f4d198', -3, 17, 3, 17)
          for (let i = -10; i <= 10; i++) {
            const n = Math.round(8.4 * Math.sqrt(1 - (i / 10.5) ** 2))
            q(C[0], -2 * n, 2 * i, 4 * n, 2)
            if (n > 1) q(C[2], 2 - 2 * n, 2 * i, 4 * n - 4, 2)
            if (n > 2) q(C[3], 2 - 2 * n, 2 * i, 2 * n, 2)
            if (n > 4 && i < 1) q(C[4], 4 - 2 * n, 2 * i, 2, 2)
          }
        }),
        a,
        k
      )
    }
    function ping(x, y, R, mark = 0) {
      const [a, b] = xy(x, y, R * 0.63, mark)
      return (
        o(x, y, R, ivory, edge, 2.1) +
        arc(x, y, R - 4, 37, 158, '#c3d5c5', 4.6) +
        arc(x, y, R - 4, 218, 286, white, 4.2) +
        dot(a, b, 3.3, brick) +
        dot(x, y, 2.6, ink)
      )
    }
    examFigure(
      'P2022-浙江（1月）-2',
      '发球时观察球拍和乒乓球，球面标出一个红点',
      (i) => {
        if (i === 2)
          return (
            coast(156) +
            rep(2, (j) => {
              const x = 89 + 182 * j
              return (
                ping(x, 98, 31, j ? 35 : -35) +
                arrow(x, 38, x + 52, 38, blue, 2.6) +
                arcArrow(x, 98, 43, j ? 69 : 106, j ? -73 : 246, brick, 2.7) +
                label(x, 158, j ? '逆时针转动' : '顺时针转动', brick, 14)
              )
            }) +
            legend(198, '球心速度相同，仍可能有不同的自转')
          )
        if (i === 1)
          return (
            coast(161) +
            r(69, 23, 10, 137, edge) +
            r(79, 26, 6, 131, '#b73c35') +
            ping(146, 96, 61, -35) +
            dash(85, 96, 205, 96, edge) +
            bright(85, 96, teal) +
            arrow(85, 96, 85, 31, teal, 3.2) +
            label(44, 30, '摩擦力', teal, 14) +
            label(154, 119, '球心', ink, 14) +
            label(39, 121, '接触处', ink, 14) +
            arcArrow(146, 96, 70, -48, 39, brick, 2.8) +
            label(270, 104, '转动改变', brick, 15) +
            legend(198, '以拍面向上擦过球的瞬间为例')
          )
        return (
          coast(146) +
          panel(20, 148, 322, 14, 'azure') +
          rep(2, (j) => panel(53 + 239 * j, 162, 15, 18, 'slate')) +
          grid(242, 108, 62, 40, 6, 5, edge) +
          panel(302, 102, 7, 46, 'slate') +
          paddle(79, 81, 27, 1.65) +
          ping(155, 55, 19, -49) +
          label(241, 50, '发球技术', ink, 15) +
          legend(201, '只跟踪球心，能看见哪些动作？')
        )
      },
      [
        [
          '看球拍怎样接触',
          '发球时拍面可以擦过球面。图中摩擦力沿切线，能改变球的转动。同一球心位置不足以描述整个接触过程。',
        ],
        [
          '保留自转信息',
          '两个球的球心可以向同一方向运动，球面红点却绕各自球心向相反方向转。要比较发球技术，需要保留大小和自转，不能把球当成质点。',
        ],
      ],
      216
    )
    examFigure(
      'P2022-辽宁-1',
      '桥式起重机的俯视图，桥架沿固定轨道移动，小车沿桥架移动',
      (i) => {
        const X = (d) => 89 + 18 * d,
          Y = (h) => 157 - 18 * h
        const truss = (x, h) =>
          panel(x - 8, 19, 16, 162, 'ochre') +
          rep(
            8,
            (j) =>
              r(x - 6, 28 + j * 18, 12, 12, j % 2 ? '#ad5f2b' : '#cc7133') +
              l(x - 5, 39 + j * 18, x + 5, 29 + j * 18, ivory, 1.5)
          ) +
          rep(2, (j) => panel(x - 18, 15 + j * 161, 36, 14, 'slate')) +
          winch(x, Y(h), 0.78)
        return (
          r(0, 0, 360, 193, '#eaf4ef') +
          grid(17, 29, 324, 144, 18) +
          rail(15, 18, 345, 10) +
          rail(15, 177, 345, 10) +
          tint(i ? 0.28 : 0.57, truss(X(0), 0)) +
          tint(i ? 0.46 : 1, truss(X(8), 6)) +
          label(48, 158, '起', ink, 14) +
          label(277, 53, '末', ink, 14) +
          (i === 0
            ? dim(X(0), 83, X(8), 83, teal) +
              label(161, 75, '桥架 8 m', teal, 15) +
              dim(266, Y(0), 266, Y(6), blue) +
              label(306, 113, '车 6 m', blue, 14)
            : arrow(X(0), Y(0), X(8), Y(0), teal, 2.9) +
              arrow(X(8), Y(0), X(8), Y(6), blue, 2.9) +
              p('M220 157V144H233', ink, 1.5) +
              label(161, 148, '8 m', teal, 15) +
              label(265, 118, '6 m', blue, 15)) +
          (i === 2 ? arrow(X(0), Y(0), X(8), Y(6), brick, 3) + label(149, 92, '10 m', brick, 15) : '') +
          bright(X(0), Y(0), brick) +
          bright(X(8), Y(6), ink) +
          legend(217, ['俯视桥架，虚影是起始位置', '把两个分位移首尾相接', '从起点直接指向终点'][i])
        )
      },
      [
        [
          '选地面为参考',
          String.raw`沿轨道与沿桥架的方向垂直。小车随桥架移动 $8\,\mathrm m$，还相对桥架移动 $6\,\mathrm m$。两支箭头是位移的分解，无需假设先后顺序。`,
        ],
        [
          '取合位移',
          String.raw`两个分位移合成直角三角形的斜边，大小 $\sqrt{8^2+6^2}=10\,\mathrm m$。两个长度直接相加得不到对地位移。`,
        ],
      ],
      232
    )
    function calorimeter(x, y) {
      return (
        panel(x - 21, y - 21, 42, 39, 'slate') +
        panel(x - 17, y - 17, 34, 31, 'azure') +
        r(x - 13, y - 8, 26, 18, '#9bdddc') +
        r(x + 7, y - 27, 3, 30, ink) +
        p(`M${x - 12} ${y - 14}v19h13v-19`, brick, 3) +
        r(x + 5, y - 31, 7, 7, honey)
      )
    }
    function thermometer(x, y) {
      return (
        panel(x - 9, y - 32, 18, 53, 'slate') +
        r(x - 5, y - 28, 9, 44, ivory) +
        r(x - 3, y - 11, 5, 27, orange) +
        o(x, y + 16, 9, orange, ink, 2) +
        rep(6, (j) => r(x + 9, y - 24 + j * 6, j % 2 ? 6 : 9, 2, ink))
      )
    }
    function drive(x, y) {
      return (
        panel(x - 24, y - 18, 47, 38, 'azure') +
        panel(x - 21, y - 13, 11, 27, 'slate') +
        r(x + 18, y - 3, 12, 6, ink) +
        rep(3, (j) => r(x - 6 + j * 7, y - 14, 3, 29, '#9ed8f0')) +
        panel(x - 22, y + 16, 45, 6, 'slate')
      )
    }
    function magnet(x, y) {
      return (
        panel(x - 25, y - 20, 50, 15, 'clay') +
        panel(x - 25, y + 5, 50, 15, 'azure') +
        panel(x - 25, y - 17, 12, 34, 'slate') +
        rep(4, (j) => l(x + 11 * j - 10, y - 6, x + 11 * j - 10, y + 5, teal, 1.7)) +
        ellipse(x + 5, y, 22, 4, 'none', honey, 2.3)
      )
    }
    examFigure(
      'P2023-浙江（1月）-1',
      '国际单位制中的四个单位符号与仪器用途示意',
      (i) => {
        if (i === 2)
          return (
            g(115, 98, thermometer(0, 0), 0, 2.1) +
            t(244, 80, '热力学温度', ink, 16) +
            t(244, 117, '开尔文   K', teal, 21) +
            l(188, 129, 296, 129, teal, 2) +
            legend(191, 'K 区分大小写，符号前不加度号')
          )
        return (
          coast(133) +
          panel(11, 125, 338, 11, 'slate') +
          [calorimeter, thermometer, drive, magnet]
            .map((fn, j) => {
              const x = 47 + 88 * j
              return (
                (i && j === 1 ? g(x, 85, fn(0, 0), 0, 1.37) : fn(x, 93)) +
                label(x, 33, ['J', 'K', 'W', 'Wb'][j], ink, 18) +
                (i ? t(x, 160, ['能量', '热力学温度', '功率', '磁通量'][j], j === 1 ? teal : edge, 14) : '')
              )
            })
            .join('') +
          (i ? r(110, 166, 53, 3, teal) : '') +
          legend(199, i ? '热力学温度是七个基本量之一' : '各个符号对应什么物理量？')
        )
      },
      [
        [
          '先配对',
          '焦耳 J 用于能量，开尔文 K 用于热力学温度，瓦特 W 用于功率，韦伯 Wb 用于磁通量。先看哪个量属于国际单位制的基本量。',
        ],
        [
          '查基本单位',
          String.raw`热力学温度的基本单位是开尔文，符号 $\mathrm K$。其余三项均可由别的单位组合得到，例如 $\mathrm W=\mathrm J/\mathrm s$。`,
        ],
      ],
      214
    )
    function stationPair(x, y, k = 1, angle = 0) {
      const solar = (a, b) =>
        panel(a, b, 38, 16, 'azure') +
        rep(4, (j) => r(a + 4 + j * 8, b + 3, 6, 10, j % 2 ? '#235a91' : '#286898')) +
        r(a + 2, b + 7, 33, 2, '#71a5c8')
      return g(
        x,
        y,
        crisp(
          rep(2, (j) => r(-33, -31 + j * 36, 6, 28, light) + solar(-50, -40 + j * 64)) +
            panel(-68, -11, 79, 22, 'slate') +
            r(-65, -8, 73, 15, '#dce3d4') +
            r(-63, -6, 70, 3, white) +
            rep(3, (j) => r(-58 + j * 22, -11, 4, 22, edge)) +
            panel(-48, -14, 26, 28, 'slate') +
            r(-45, -10, 20, 20, '#d6e3d7') +
            panel(7, -7, 11, 14, 'ochre') +
            panel(17, -10, 15, 20, 'slate') +
            panel(31, -13, 32, 26, 'slate') +
            r(34, -10, 25, 20, white) +
            r(36, -5, 21, 4, orange) +
            panel(61, -8, 11, 16, 'azure') +
            r(68, -5, 10, 10, gray) +
            rep(2, (j) => r(45, -27 + j * 39, 4, 17, light) + solar(29, -35 + j * 54))
        ),
        angle,
        k
      )
    }
    examFigure(
      'P2023-浙江（1月）-3',
      '神舟十五号飞船与天和核心舱完成对接，在轨运行',
      (i) => {
        if (i === 2)
          return (
            sky(360, 214) +
            rep(2, (j) => {
              const y = 55 + 82 * j
              return (
                stationPair(174, y, 0.8) +
                star(54, y + 4, j ? '稍后' : '此刻', ivory) +
                bright(174 - 27, y, pale) +
                bright(174 + 38, y, sun)
              )
            }) +
            dash(147, 24, 147, 164, pale) +
            dash(212, 24, 212, 164, sun) +
            star(270, 91, '相对位置不变', pale, 14) +
            star(180, 199, '选天和为参考，神舟十五号静止', white)
          )
        const a = xy(74, 158, 134, -57),
          b = xy(74, 158, 134, -5)
        return (
          sky(360, 214) +
          globe(74, 158, 49) +
          arc(74, 158, 134, -96, 21, '#a8cdd3', 1.8, '5 5') +
          (i
            ? tint(0.52, stationPair(...a, 0.63, 27)) +
              stationPair(...b, 0.63, 68) +
              dash(74, 158, ...a, pale) +
              dash(74, 158, ...b, pale) +
              bright(...a, sun) +
              bright(...b, sun) +
              star(248, 46, '对地位置改变', sun) +
              star(278, 102, '同一组合体')
            : stationPair(197, 94, 1.34) +
              star(141, 32, '天和核心舱', pale) +
              star(286, 33, '神舟十五号', sun) +
              star(226, 175, '已完成对接')) +
          star(72, 163, '地球', white) +
          star(230, 201, i ? '选地球为参考' : '先选参考对象')
        )
      },
      [
        [
          '看地球',
          '把地球作为参考系，标出组合体先后两个位置。飞船和核心舱一起绕地球运行，相对地球的位置都在变化。',
        ],
        [
          '看核心舱',
          '把两个时刻的天和核心舱对齐。两舱连接处固定，飞船相对核心舱的位置保持不变。对核心舱而言，飞船静止。',
        ],
      ],
      214
    )
    examFigure(
      'P2024-江西-3',
      '沿同一直线用坐标描述位置，比较零时刻与第一秒末',
      (i) => {
        const X = (x) => 35 + 38 * x
        return (
          coast(123) +
          rail(13, 123, 344, 11) +
          ruled(X, 141, 0, 7, 1, [0, 1, 2, 3, 4, 5, 6, 7]) +
          t(333, 166, 'm', ink, 14) +
          (i
            ? tint(0.61, cart(X(1), 123, 'slate')) +
              cart(X(6), 123, 'ochre') +
              dash(X(1), 88, X(1), 149, teal) +
              dash(X(6), 88, X(6), 149, blue) +
              label(X(1), 82, '初位置', teal, 14) +
              label(X(6), 82, '末位置', blue, 14) +
              (i === 2
                ? arrow(X(1), 55, X(6), 55, brick, 3) + label(170, 39, '位移 +5 m', brick, 16)
                : label(180, 34, 'x(0) = 1 m　 x(1) = 6 m', ink, 15))
            : label(180, 49, 'x = 1 + 2t + 3t²', ink, 18) + label(180, 89, 't 从 0 s 到 1 s', teal, 15)) +
          legend(203, ['位置用米，时间用秒', '初始时刻物体已在原点右边', '末位置减初位置，得到位置变化量'][i])
        )
      },
      [
        [
          '标两个时刻',
          String.raw`$x(0)=1\,\mathrm m$，$x(1)=1+2+3=6\,\mathrm m$。在同一根坐标轴上标出这两点。`,
        ],
        [
          '作位移箭头',
          String.raw`速度描述位置变化的快慢和方向。第一秒内 $\Delta x=x(1)-x(0)=5\,\mathrm m$，物体向正方向移动。`,
        ],
      ],
      218
    )
    examFigure(
      'P2024-浙江（1月）-1',
      '分辨时间、力、电容和磁感应强度所用的国际单位制符号',
      (i) => {
        if (i === 2)
          return (
            coast(154) +
            scaleFace(100, 104, 67, 66) +
            arcArrow(100, 104, 44, 270, 336, teal, 2.5) +
            label(250, 77, '时间', ink, 17) +
            label(247, 118, '秒   s', teal, 22) +
            legend(196, '小写 s 是国际单位制的基本单位符号')
          )
        return (
          coast(157) +
          (i ? magnet(78, 91) : scaleFace(52, 93, 27, 45) + g(123, 93, magnet(0, 0), 0, 0.84)) +
          spring(50, 135, 117, 5, 8) +
          g(
            79,
            47,
            panel(-14, -18, 9, 28, 'azure') +
              panel(5, -18, 9, 28, 'clay') +
              l(-24, -4, -14, -4, edge, 2) +
              l(14, -4, 24, -4, edge, 2)
          ) +
          (i
            ? rep(3, (j) =>
                t(214, 43 + 46 * j, ['F = C/V', 'T = Wb/m²', 'N = kg·m/s²'][j], blue, 15, 'start')
              ) +
              label(154, 43, '电容', ink, 14) +
              label(156, 89, '磁感应强度', ink, 14) +
              label(156, 135, '力', ink, 14) +
              l(203, 23, 203, 151, light, 2)
            : rep(4, (j) =>
                label(184 + (j % 2) * 75, 64 + Math.floor(j / 2) * 59, ['s', 'N', 'F', 'T'][j], ink, 22)
              )) +
          legend(196, i ? '这三个等式都把单位写成组合形式' : '读仪器时，哪些单位能由其他单位组合？')
        )
      },
      [
        [
          '找导出单位',
          String.raw`牛顿 $\mathrm N$、法拉 $\mathrm F$、特斯拉 $\mathrm T$ 分别是力、电容、磁感应强度的单位，均可用其他单位表示。注意此处 $\mathrm F$ 是单位符号。`,
        ],
        ['看钟表读数', '时间是基本量，秒是国际单位制中时间的基本单位，符号为小写 s。'],
      ],
      211
    )
  }

  {
    function wall(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          panel(-39, -111, 78, 116, 'slate') +
            r(-36, -107, 72, 108, '#bfd3cd') +
            rep(7, (j) => r(-33 + (j % 2) * 9, j * 14 - 102, 54, 2, '#abc5bf'))
        ) +
          [
            [23, -80],
            [-17, -66],
            [-15, -12],
            [12, -5],
            [-28, -30],
            [23, -44],
            [-23, -93],
          ]
            .map(([a, b], j) => panel(a - 6, b - 4, 13, 8, j % 2 ? 'clay' : 'ochre'))
            .join('') +
          athlete(0, 0, 2.45, 'climb'),
        0,
        k
      )
    }
    examFigure(
      'P2024-浙江（1月）-2',
      '入水、转体、百米赛跑和攀岩动作中的运动员',
      (i) => {
        if (i === 1)
          return (
            coast(158) +
            wall(99, 167, 1.32) +
            rep(2, (j) => bright(j ? 79 : 128, j ? 151 : 61, brick, 5)) +
            l(138, 61, 205, 61, brick, 1.6) +
            l(91, 151, 207, 151, brick, 1.6) +
            label(261, 65, '手的抓握点', brick, 14) +
            label(264, 155, '脚的支撑点', brick, 14) +
            label(255, 112, '身体姿态', ink, 15) +
            legend(211, '只剩一个位置点，手脚的分布就丢失了')
          )
        if (i === 2)
          return (
            coast(146) +
            r(0, 145, 360, 34, '#cd7658') +
            rep(2, (j) => r(0, 149 + j * 24, 360, 2, ivory)) +
            rep(2, (j) => r(43 + 269 * j, 145, 3, 34, white)) +
            tint(0.45, athlete(44, 139, 2.15)) +
            athlete(313, 139, 2.15) +
            arrow(44, 51, 313, 51, teal, 3) +
            bright(44, 51, teal) +
            label(180, 33, '100 m', teal, 16) +
            scaleFace(176, 110, 25, 123) +
            label(99, 131, '起点', ink, 14) +
            label(251, 131, '终点', ink, 14) +
            legend(210, '全程平均速度看位移和用时')
          )
        return (
          coast(145) +
          r(6, 132, 82, 16, '#5ab6c2') +
          rep(5, (j) => r(9 + 15 * j, 135, 8, 2, white)) +
          athlete(37, 40, 2.06, 'dive', 164) +
          athlete(130, 116, 2.34, 'turn', -11) +
          r(175, 127, 90, 17, '#c97050') +
          r(176, 135, 87, 2, ivory) +
          athlete(220, 123, 2.1) +
          wall(314, 143, 0.94) +
          rep(4, (j) => t(45 + j * 90, 172, ['入水', '转体', '百米跑', '攀岩'][j], ink, 14)) +
          legend(209, '各项目研究的运动细节有什么不同？')
        )
      },
      [
        [
          '检查动作细节',
          '攀岩要看手脚各落在哪个支点。入水要看姿态，空中转体要看身体怎样转动。这些研究都需要保留身体各处的位置。',
        ],
        [
          '只看全程',
          '直道百米比赛中，研究全程平均速度需要运动员的位移和用时。把他看成一个点，仍能表示这两个量。',
        ],
      ],
      225
    )
    function bulbLoop(x, y, k = 1) {
      return g(
        x,
        y,
        p('M-50 22V-22H50V22Z', edge, 3.5) +
          panel(-29, 12, 58, 20, 'azure') +
          r(-23, 17, 24, 5, light) +
          r(20, 16, 3, 12, white) +
          r(16, 21, 11, 2, white) +
          o(0, -22, 15, '#ffdf8b', ink, 2) +
          p('M-10 -32L10 -12M-10 -12L10 -32', rust, 2),
        0,
        k
      )
    }
    examFigure(
      'P2024-浙江（6月）-1',
      '比较位移、时间、电流和热量的物理含义',
      (i) => {
        if (i === 1)
          return (
            coast(161) +
            rep(2, (j) => {
              const y = 72 + j * 71
              return (
                l(43, y, 320, y, edge, 2) +
                walker(j ? 77 : 288, y, 1.4, j ? -1 : 1) +
                arrow(j ? 288 : 77, y - 16, j ? 110 : 255, y - 16, j ? brick : teal, 2.8) +
                bright(j ? 288 : 77, y - 16, j ? brick : teal) +
                label(180, y - 33, j ? '向西' : '向东', j ? brick : teal, 14)
              )
            }) +
            legend(198, '交换起点与终点，位移反向')
          )
        if (i === 2)
          return (
            rep(2, (j) => {
              const x = 91 + j * 177
              return (
                bulbLoop(x, 85, 1.08) +
                arrow(x + 44, 103, x + 44, 63, brick, 2.6) +
                arrow(x + 68, j ? 65 : 103, x + 68, j ? 103 : 65, blue, 2.6) +
                t(x, 150, j ? '记作负' : '记作正', blue, 14)
              )
            }) +
            legend(24, '橙色为实际电流，蓝色为选定正方向') +
            legend(187, '更换正方向，电流的正负改变') +
            legend(209, '电流按代数规则相加')
          )
        return (
          coast(137) +
          walker(48, 95, 2.25) +
          scaleFace(128, 65, 25, 75) +
          bulbLoop(216, 71, 0.73) +
          calorimeterAt(313, 75) +
          rep(4, (j) => label([48, 128, 216, 313][j], 133, ['位移', '时间', '电流', '热量'][j], ink, 14)) +
          legend(182, '哪个量合成时还要按空间方向作图？')
        )
      },
      [
        ['交换首尾', '同一段路反向走，两次位移大小相等、方向相反。位移合成时要把箭头首尾相接，属于矢量。'],
        [
          '有方向的标量',
          '电流有规定方向，大小和正负按代数规则处理，不能按空间中的矢量相加。时间和热量也是标量。',
        ],
      ],
      224
    )
    function calorimeterAt(x, y) {
      return (
        panel(x - 20, y - 15, 40, 32, 'slate') +
        panel(x - 15, y - 11, 30, 26, 'clay') +
        rep(3, (j) => p(`M${x - 10 + 10 * j} ${y - 21}q5 -4 0 -8t0 -8`, brick, 2))
      )
    }
    examFigure(
      'P2025-四川-1',
      '只沿竖直尺度记录返回舱的初末高度与用时',
      (i) => {
        if (i === 2)
          return (
            arrow(71, 169, 324, 169, ink, 1.7, 7) +
            arrow(71, 173, 71, 21, ink, 1.7, 7) +
            r(68, 155, 6, 9, '#f5faf7') +
            p('M71 155L66 158L76 161L71 164', ink, 1.5) +
            t(35, 23, '高度 (m)', ink, 14) +
            t(295, 194, '130 s', ink, 14) +
            t(71, 194, '0', ink, 14) +
            t(43, 55, '3090', ink, 14) +
            t(43, 153, '2010', ink, 14) +
            dash(71, 148, 295, 148, edge) +
            dash(295, 148, 295, 169, edge) +
            l(71, 50, 295, 148, blue, 2.8) +
            bright(71, 50, blue) +
            bright(295, 148, blue) +
            arrow(252, 50, 252, 148, teal, 2.6) +
            label(298, 103, '1080 m', teal, 15) +
            label(188, 49, '约 8.3 m/s', blue, 16) +
            legend(219, '两点连线的斜率给出竖直平均速度')
          )
        const Y = (h) => 165 - (h - 2010) / 9
        return (
          coast(182) +
          l(197, 18, 197, 182, ink, 2) +
          rep(13, (j) => l(191 + (j % 2 ? 0 : -4), Y(2010 + 90 * j), 202, Y(2010 + 90 * j), edge, 1.6)) +
          rep(2, (j) => {
            const y = Y(j ? 2010 : 3090)
            return (
              dash(85, y, 190, y, gray) +
              pod(80, y, 1.27) +
              label(252, y + 5, j ? '2010 m' : '3090 m', ink, 15)
            )
          }) +
          (i ? arrow(150, Y(3090), 150, Y(2010), teal, 2.8) + label(87, 110, '1080 m', teal, 15) : '') +
          label(266, 107, '用时 130 s', blue, 15) +
          legend(217, i ? '竖直位移由两个高度之差确定' : '竖直投影，横向位置略去')
        )
      },
      [
        [
          '读高度差',
          String.raw`返回舱从 $3090\,\mathrm m$ 降到 $2010\,\mathrm m$。竖直方向位移向下，大小为 $1080\,\mathrm m$。`,
        ],
        [
          '除以用时',
          String.raw`问的是竖直平均速度的大小，取 $|\Delta h|/\Delta t=1080/130\,\mathrm{m/s}\approx8.3\,\mathrm{m/s}$。连线只用来求平均值，实际下降可以有变速。`,
        ],
      ],
      232
    )
    function seaBot(x, y, k = 1, scoop = false) {
      const point = scoop ? [59, -1] : [61, -39]
      return g(
        x,
        y,
        crisp(
          panel(-40, -19, 80, 18, 'slate') +
            rep(6, (j) => panel(-37 + 13 * j, -16, 9, 12, 'slate') + r(-34 + j * 13, -13, 3, 5, ink)) +
            panel(-34, -33, 67, 16, 'ochre') +
            panel(-19, -48, 37, 18, 'azure') +
            r(-16, -44, 31, 8, ink) +
            r(-14, -43, 11, 5, '#99e6ee') +
            r(0, -59, 3, 12, edge) +
            panel(-4, -60, 11, 6, 'ochre')
        ) +
          pulley(-28, -31, 11) +
          p(`M-39 -31Q-42 -58 -61 -46`, edge, 4) +
          l(24, -27, 42, -47, edge, 9) +
          l(24, -27, 42, -47, honey, 5) +
          l(42, -47, ...point, edge, 8) +
          l(42, -47, ...point, honey, 4) +
          o(42, -47, 5, ivory, edge, 2) +
          g(...point, p('M12 -7L0 0L10 12', ink, 4), scoop ? 50 : 0),
        0,
        k
      )
    }
    function seabed(y, h) {
      return (
        r(0, 0, 360, y, '#d7eef2') +
        r(0, 0.55 * y, 360, 0.45 * y, '#bfe0e9') +
        pixels((q) => {
          q('#e2d4b8', 0, y, 360, h - y)
          for (let j = 0; j < 90; j++) {
            const d = Math.round(3 + 2 * Math.sin(j * 0.49))
            q('#afad9f', j * 4, y - d, 4, d + 2)
            q(j % 2 ? '#c9b58b' : '#fdf0cc', (j * 37) % 347, y + 3 + 3 * (j % 3), 5, 1.5)
          }
        }) +
        rep(9, (j) => o(20 + j * 37, 30 + ((j * 113) % (y - 72)), (j % 3) + 2, 'none', '#90b6c1', 1.1))
      )
    }
    examFigure(
      'P2025-浙江（1月）-2',
      '水下敷缆机器人的履带、作业臂和敷设路线示意',
      (i) => {
        if (i === 2)
          return (
            r(0, 0, 360, 189, '#d8eff1') +
            grid(22, 23, 315, 144, 45, 36, '#b3d4db') +
            p('M22 139 Q53 88 112 112 T212 84 T333 65', blue, 3.2) +
            panel(12, 130, 20, 18, 'slate') +
            panel(324, 56, 18, 18, 'ochre') +
            dash(212, 84, 212, 167, brick) +
            dash(22, 84, 212, 84, brick) +
            bright(212, 84, brick, 6) +
            label(218, 56, '整机位置', brick, 14) +
            label(96, 154, '敷设线路', blue, 14) +
            legend(213, '远看线路，只需在图上标出一个点')
          )
        return (
          seabed(163, 179) +
          p('M0 159Q66 146 82 108L88 94', edge, 5) +
          seaBot(175, 160, 1.43, i === 1) +
          (i
            ? tint(0.32, seaBot(175, 160, 1.43)) +
              arrow(303, 97, 303, 147, brick, 2.7) +
              label(266, 57, '机械臂摆动', brick, 14) +
              label(98, 44, '履带位置不变', ink, 14)
            : label(227, 42, '水下敷缆机器人', ink, 15)) +
          legend(212, i ? '同一处停机，臂端仍能移动' : '搜寻、挖沟、敷埋，需要哪些信息？')
        )
      },
      [
        [
          '看局部动作',
          '机器人原地作业，机械臂仍可能移动。研究挖沟、转弯姿态和臂端动作时，一个位置点不足以反映部件运动。',
        ],
        [
          '换到路线图',
          '只需在敷设线路上定位整机，且整机尺寸与线路尺度相比可以忽略时，可选一个代表点，建立质点模型。',
        ],
      ],
      227
    )
    examFigure(
      'P2025-浙江（6月）-2',
      '神舟十九号返回舱从空中下降到着陆，观察轨迹与临近着陆时的运动',
      (i) => {
        const path = (u) => [54 + 211 * (2 * u - u * u), 27 + 142 * u]
        if (i === 2)
          return (
            coast(170) +
            pier(0, 172, 360, 12) +
            pod(124, 131, 1.65) +
            arrow(76, 69, 76, 137, blue, 2.8) +
            label(53, 67, 'v', blue, 15) +
            arrow(169, 139, 169, 70, brick, 2.8) +
            label(188, 74, 'a', brick, 15) +
            label(263, 96, '向下减速', ink, 15) +
            label(262, 124, '人处于超重', brick, 14) +
            legend(214, '接近地面时，与地心的距离减小')
          )
        return (
          coast(175) +
          pier(0, 175, 360, 13) +
          curve(path, 0, 1, teal, 2.5, 48, i ? 'none' : '5 4') +
          (i
            ? rep(5, (j) => bright(...path(j / 4), blue, 4.8)) +
              label(219, 39, '质心轨迹示意', teal, 15) +
              arrow(...path(0), ...path(1), brick, 2.6) +
              label(120, 124, '位移', brick, 14)
            : pod(54, 27, 1.06, 12) +
              chute(238, 119, 1.12) +
              pod(265, 161, 0.87) +
              label(105, 111, '下降过程示意', ink, 14)) +
          legend(214, i ? '同一段运动，沿轨迹量得路程' : '研究目标不同，是否需要舱体尺寸？')
        )
      },
      [
        [
          '看长距离轨迹',
          '研究返回舱整体运行轨迹时，可忽略舱体尺寸，看作质点。沿轨迹量得路程，除以时间得平均速率。平均速度的大小要用位移大小除以时间。',
        ],
        [
          '再看减速阶段',
          '临近着陆，返回舱向下运动却在减速，加速度向上，宇航员超重。越接近地面，地心距越小，地球对舱的引力越大。',
        ],
      ],
      229
    )
    function brush(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          panel(-5, -98, 10, 78, 'sand') +
            panel(-6, -32, 12, 14, 'slate') +
            f('M-6 -19H6V-8H4V-4H2V0H-1V-4H-3V-8H-6Z', ink) +
            r(-3, -18, 2, 7, gray) +
            panel(-5, -101, 10, 7, 'ochre')
        ),
        24,
        k
      )
    }
    examFigure(
      'P2025-黑吉辽内-1',
      '临摹“力”时笔尖从 a 经 b 回到 a 的局部路径示意',
      (i) => {
        const path = 'M96 162 C51 95 71 42 126 42 C185 42 151 112 96 162'
        return (
          r(24, 14, 157, 175, '#fff3d6') +
          grid(25, 14, 156, 174, 39, 43.5, '#ebd7ac') +
          p(path, '#293c40', 9) +
          p(path, ivory, 1.5) +
          bright(96, 162, brick) +
          bright(126, 42, teal) +
          label(97, 184, 'a', brick, 15) +
          label(126, 30, 'b', teal, 15) +
          (i === 1
            ? arrow(96, 162, 63, 113, brick, 2.7) +
              arrow(138, 124, 96, 162, blue, 2.7) +
              label(252, 82, '去向 b', brick, 15) +
              label(252, 120, '返回 a', blue, 15)
            : i === 2
              ? o(96, 162, 10, 'none', brick, 2.4) +
                l(110, 162, 214, 162, brick, 1.8) +
                label(258, 167, '起终点重合', brick, 14) +
                label(257, 97, '位移为零', teal, 16)
              : arrow(71, 121, 68, 100, sun, 2.3, 7) +
                arrow(145, 103, 134, 119, sun, 2.3, 7) +
                brush(226, 159, 1.32)) +
          legend(
            212,
            ['只追踪笔尖经 b 回到 a 的这一段', '两次经过 a 的切线方向不同', '沿笔迹走过了非零路程'][i]
          )
        )
      },
      [
        [
          '追踪局部方向',
          '笔尖在曲线上运动，速度沿当时的切线。看 a 附近，去往 b 的方向与从 b 回到 a 的方向不同，所受滑动摩擦力的方向也不同。',
        ],
        ['比较起终点', '位移只由初末位置决定，笔尖最后回到 a，位移为零。路程要沿笔迹累计，显然大于零。'],
      ],
      226
    )
  }

  {
    function car(x, b) {
      return (
        panel(x - 26, b - 26, 100, 12, 'slate') +
        wheel(x - 14, b - 10, 10, 'ochre') +
        wheel(x + 53, b - 10, 10, 'ochre') +
        walker(x, b - 26, 2.72, -1) +
        r(x - 34, b - 80, 26, 8, ink) +
        r(x - 32, b - 78, 22, 4, '#e7954b')
      )
    }
    examFigure(
      'P2026-四川-2',
      '匀速小车上的人沿水平方向抛球，地面的人看到直线轨迹',
      (i) => {
        if (i === 2)
          return (
            coast(156) +
            arrow(117, 55, 230, 55, blue, 3.2) +
            arrow(230, 125, 117, 125, brick, 3.2) +
            dash(117, 55, 117, 125, edge) +
            dash(230, 55, 230, 125, edge) +
            label(171, 37, '小车对地', blue, 14) +
            label(171, 151, '小球相对车', brick, 14) +
            label(171, 94, '合成后为零', teal, 15) +
            legend(192, '小球刚离手时的水平速度关系')
          )
        return (
          coast(157) +
          rail(0, 157, 360, 12) +
          car(156, 157) +
          ball(117, 81, 8, 'ochre') +
          walker(306, 157, 2.1, -1) +
          label(311, 82, '乙', ink, 15) +
          label(155, 38, '甲', ink, 15) +
          arrow(205, 109, 278, 109, blue, 2.7) +
          label(250, 135, '车速', blue, 14) +
          (i
            ? dash(117, 91, 117, 157, brick, 2.4) +
              arrow(87, 83, 87, 139, brick, 2.8) +
              label(44, 112, '重力', brick, 14)
            : dash(41, 81, 106, 81, edge, 2) +
              dash(175, 81, 239, 81, edge, 2) +
              label(68, 63, '抛出方向？', ink, 14)) +
          legend(197, i ? '直线轨迹必须沿竖直方向' : '沿水平方向抛出，乙看到直线')
        )
      },
      [
        [
          '先看地面',
          '球离手后只受向下的重力。若对地水平初速度不为零，轨迹就会弯曲。既然地面观察到直线运动，球的对地水平速度应为零。',
        ],
        [
          '再看小车',
          String.raw`$v_\text{球对地}=v_\text{球对车}+v_\text{车对地}$。两项水平速度等大反向，球相对车向后抛。刚离手时球对地速度为零，加速度仍为 $g$。`,
        ],
      ],
      212
    )
    examFigure(
      'P2026-广西-3',
      '平陆运河中货轮通过桥区和沿航道前进的俯视示意',
      (i) => {
        const bridge = panel(154, 9, 42, 171, 'slate') + rep(8, (j) => r(170, 18 + j * 20, 8, 11, ivory))
        if (i === 2)
          return (
            waterMap(181) +
            p('M33 148Q65 145 99 110T186 84T265 71T330 40', blue, 2.8) +
            bright(33, 148, teal) +
            bright(330, 40, teal) +
            coaster(186, 84, 0.45, 12) +
            label(181, 46, '沿航道 10 km', blue, 16) +
            label(41, 171, '起', teal, 15) +
            label(304, 29, '终', teal, 15) +
            legend(210, '长距离航行的平均速率取路程除以用时')
          )
        return (
          waterMap(180) +
          rep(2, (j) => panel(0, 5 + j * 163, 360, 12, 'sand')) +
          bridge +
          (i
            ? coaster(105, 93, 1) +
              coaster(244, 93, 1) +
              dash(155, 74, 155, 137, teal) +
              dash(197, 74, 197, 137, teal) +
              label(79, 45, '船头刚进入', ink, 14) +
              label(274, 45, '船尾刚离开', ink, 14) +
              dim(105, 144, 244, 144, edge) +
              label(174, 149, '船长 + 桥宽', ink, 14)
            : coaster(79, 91, 1.15) +
              arrow(51, 59, 120, 59, teal, 2.7) +
              label(270, 80, '固定桥面', ink, 14) +
              label(265, 109, '货轮向右驶来', ink, 14)) +
          legend(210, i ? '整船过桥，需要考虑船身长度' : '分析不同任务对船身尺寸的要求')
        )
      },
      [
        [
          '先看船尾',
          '船头进入桥区到船尾刚离开，船还要多前进一个船长。分析过桥时间、调头或避碰时，需要知道船的尺寸。',
        ],
        [
          '放大观察尺度',
          String.raw`沿航道航行 $10\,\mathrm{km}$，只求平均速率时，可用船上一个代表点记录走过的路程和用时。此时可以把船看作质点。`,
        ],
      ],
      225
    )
    function weight(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          panel(-45, -5, 90, 10, 'slate') +
            r(-22, -3, 44, 4, ivory) +
            rep(
              2,
              (j) =>
                panel(-40 + 59 * j, -18, 21, 36, 'azure') +
                panel(-36 + 64 * j, -22, 9, 44, 'slate') +
                r(-34 + 64 * j, -17, 2, 29, ice)
            )
        ),
        0,
        k
      )
    }
    examFigure(
      'P2026-河北-1',
      '哑铃每次竖直举高半米再放回，重复十次',
      (i) => {
        if (i === 2)
          return (
            coast(148) +
            rep(10, (j) => {
              const x = 25 + j * 34
              return (
                arrow(x - 4, 139, x - 4, 53, teal, 2.5, 8) +
                arrow(x + 4, 53, x + 4, 139, brick, 2.5, 8) +
                bright(x, 147, ink, 3.3) +
                label(x, 174, String(j + 1), ink, 14)
              )
            }) +
            label(180, 28, '每轮都回到同一高度', ink, 15) +
            legend(212, '十轮结束，位移仍为零')
          )
        return (
          coast(179) +
          weight(122, 152, 1.23) +
          tint(0.55, weight(122, 52, 1.23)) +
          dim(265, 52, 265, 152, edge) +
          label(303, 106, '0.5 m', edge, 15) +
          (i
            ? arrow(47, 152, 47, 52, teal, 2.6) +
              arrow(203, 52, 203, 152, brick, 2.6) +
              label(46, 36, '上举', teal, 14) +
              label(201, 181, '放回', brick, 14) +
              label(124, 107, '一轮', ink, 15)
            : label(122, 106, '重复 10 次', ink, 14)) +
          legend(212, i ? '向上和向下的位移相互抵消' : '虚影为每轮举起的位置')
        )
      },
      [
        [
          '先看一次',
          String.raw`向上为正，举起时位移 $+0.5\,\mathrm m$，放回时位移 $-0.5\,\mathrm m$。相加得到这一轮的位移为零。`,
        ],
        [
          '再看十次',
          String.raw`不管重复几次，结束时都回到原处，总位移仍为零。若问路程，才把往返长度相加，十次共 $10\,\mathrm m$。`,
        ],
      ],
      227
    )
    function plane(x, y, k = 1, a = 0) {
      return g(
        x,
        y,
        pixels((q) => {
          for (let i = 2; i < 19; i++) {
            const z = Math.abs(i - 10)
            q(ink, -17 + z * 2, -4 - i, 34 - z * 4, 1)
          }
          for (let j = 0; j < 9; j++) {
            const w = 4 + j * 2
            q(ink, -w, -5 + j * 2, 2 * w, 2)
            q('#90b9be', 2 - w, -5 + j * 2, 2 * w - 4, 2)
          }
          q(ink, -5, -25, 10, 43)
          q('#cedcd6', -3, -24, 6, 40)
          q(blue, -2, -18, 4, 11)
          q(ink, -15, 14, 30, 5)
          q(light, -12, 15, 24, 2)
        }),
        a,
        k
      )
    }
    function ship(x, y, k = 1, a = 0) {
      return g(
        x,
        y,
        crisp(
          panel(-45, -12, 87, 24, 'slate') +
            r(-41, -9, 80, 16, '#688588') +
            r(41, -9, 3, 18, ink) +
            r(-39, -8, 77, 1, ivory) +
            r(-39, 0, 77, 1, ivory) +
            rep(6, (n) => r(-36 + n * 13, -4, 8, 1, honey)) +
            panel(-10, 2, 26, 13, 'slate') +
            panel(-6, 4, 15, 7, 'azure') +
            r(-4, 5, 9, 3, ice) +
            rep(3, (j) => r(-36 + 9 * j, 4, 6, 2, light) + r(-35 + 9 * j, 2, 2, 6, light)) +
            rep(2, (j) => r(22 + 9 * j, 4, 6, 2, light) + r(23 + 9 * j, 2, 2, 6, light))
        ),
        a,
        k
      )
    }
    function sub(x, y, k = 1) {
      return g(
        x,
        y,
        panel(-21, -14, 42, 27, 'ochre') +
          panel(-12, -23, 20, 9, 'slate') +
          rep(
            2,
            (j) => o(-11 + j * 21, -1, 6, ice, ink, 1.8) + p(`M${-17 + 34 * j} 12v9h${-8 + 16 * j}`, edge, 4)
          ),
        0,
        k
      )
    }
    examFigure(
      'P2026-浙江（1月）-2',
      '舰艇远航、飞机姿态、飞船对接和潜水器回舱四类观察',
      (i) => {
        if (i === 2)
          return (
            waterMap(177) +
            p('M39 132Q93 42 155 84 T258 95L322 42', teal, 3) +
            rep(2, (j) => bright(j ? 322 : 39, j ? 42 : 132, brick, 5)) +
            ship(155, 84, 0.46, 34) +
            bright(155, 84, sun) +
            label(211, 46, '航行路径', ink, 15) +
            label(179, 152, '以船上一个点代表全船', teal, 15) +
            legend(208, '远航尺度下，可以忽略舰体大小')
          )
        if (i === 1)
          return (
            coast(166) +
            tint(0.43, plane(115, 100, 2, 0)) +
            plane(115, 100, 2, 48) +
            o(115, 100, 4, sun, ink, 1.6) +
            arcArrow(115, 100, 67, -90, -42, brick, 2.7) +
            label(242, 83, '同一位置', teal, 15) +
            label(242, 112, '不同朝向', brick, 15) +
            legend(208, '研究飞行姿态，要保留机身和机翼的方位')
          )
        return (
          coast(157) +
          ship(54, 75, 0.74, 13) +
          plane(139, 77, 1.3, 20) +
          orbiter(222, 77, 1.33, 25) +
          sub(305, 77, 1.25) +
          rep(4, (j) =>
            label([54, 139, 222, 305][j], 137, ['航行', '飞行姿态', '对接', '回舱'][j], ink, 14)
          ) +
          legend(208, '如果只保留位置，哪些细节会丢失？')
        )
      },
      [
        [
          '试着只留一个点',
          '同一个位置，飞机可有不同的朝向。对接时还要对准接口，潜水器回舱时还要调整方位。这些任务都不能只看整体位置。',
        ],
        ['选择代表点', '研究舰艇长距离航行路径时，船长、船宽相对航程很小，保留船上代表点沿途的位置即可。'],
      ],
      224
    )
    function heatCell(x, y) {
      return (
        panel(x - 32, y - 38, 64, 76, 'slate') +
        r(x - 28, y - 34, 56, 68, ivory) +
        r(x - 28, y - 8, 56, 42, '#6ac7cf') +
        r(x - 28, y - 8, 56, 3, ice) +
        panel(x - 5, y - 32, 10, 57, 'sand') +
        r(x - 2, y - 11, 4, 28, orange) +
        o(x, y + 16, 6, orange, edge, 1)
      )
    }
    examFigure(
      'P2026-浙江（6月）-1',
      '辨别位移、电场强度、磁感应强度与热量所用的合成法则',
      (i) => {
        if (i === 2)
          return (
            coast(147) +
            rep(2, (j) => {
              const x = 79 + 184 * j
              return (
                heatCell(x, 91) +
                arrow(x + 86 - j * 42, 92, x + 42 + j * 42, 92, j ? blue : brick, 3) +
                label(x, 34, j ? '放热' : '吸热', j ? blue : brick, 15) +
                label(x, 165, j ? 'Q < 0' : 'Q > 0', j ? blue : brick, 15)
              )
            }) +
            legend(202, '以吸热为正，正负表示能量传递情况')
          )
        if (i === 1)
          return (
            coast(151) +
            dash(231, 144, 281, 44, edge) +
            dash(98, 44, 281, 44, edge) +
            arrow(48, 144, 231, 144, teal, 2.9) +
            arrow(48, 144, 98, 44, blue, 2.9) +
            arrow(48, 144, 281, 44, brick, 3) +
            label(119, 168, '分量一', teal, 14) +
            label(51, 76, '分量二', blue, 14) +
            label(235, 98, '合矢量', brick, 15) +
            legend(202, '位移、电场强度、磁感应强度都按矢量合成')
          )
        return (
          coast(138) +
          walker(42, 108, 1.8) +
          rep(
            2,
            (j) =>
              panel(99 + 55 * j, 53, 10, 56, j ? 'azure' : 'clay') +
              label(104 + 55 * j, 41, j ? '−' : '+', ink, 15)
          ) +
          magnetSample(225, 81) +
          g(311, 81, heatCell(0, 0), 0, 0.76) +
          rep(4, (j) =>
            label([46, 132, 225, 311][j], 149, ['位移', '电场强度', '磁感应强度', '热量'][j], ink, 14)
          ) +
          legend(202, '出现正负号的量一定是矢量吗？')
        )
      },
      [
        ['看合成法则', '两个不共线的位移用平行四边形法则合成。电场强度与磁感应强度也要按空间方向合成。'],
        [
          '看热量的符号',
          '约定物体吸热为正、放热为负，多次热传递按代数法相加。正负号没有表示空间方向，热量是标量。',
        ],
      ],
      217
    )
    function magnetSample(x, y) {
      return (
        panel(x - 26, y - 13, 27, 26, 'clay') +
        panel(x + 1, y - 13, 27, 26, 'azure') +
        label(x - 12, y + 5, 'N', ink, 14) +
        label(x + 14, y + 5, 'S', ink, 14)
      )
    }
    examFigure(
      'P2026-陕晋青宁-1',
      '无人机和货车分别从山上 P 到山下 Q 仓库，路线只作示意',
      (i) => {
        const road = 'M51 53L92 53Q111 53 125 79L146 111H220Q254 111 270 158L279 174'
        const flight = 'M51 53Q200 5 279 174'
        return (
          coast(174) +
          f('M0 53H93L146 111H229L279 174H0Z', '#b5ceab') +
          pixels((q) => {
            for (let j = 0; j < 60; j++) {
              const x = j * 4,
                z = x <= 105 ? 75 : x <= 130 ? 121 : 143
              q(j % 3 ? '#9eba91' : '#8db38b', x, z + Math.floor(4 * Math.cos(j)), 4, Math.min(21, 170 - z))
            }
          }) +
          panel(288, 138, 49, 36, 'sand') +
          panel(283, 129, 58, 11, 'ochre') +
          panel(301, 148, 23, 26, 'slate') +
          p(road, edge, 8) +
          p(road, ivory, 2, 'none', '6 5') +
          p(flight, blue, 2.5, 'none', '5 4') +
          (i === 0
            ? truck(179, 109, 0.83) +
              l(201, 69, 211, 82, edge, 1.8) +
              l(221, 69, 211, 82, edge, 1.8) +
              drone(211, 62, 0.85) +
              crate(211, 87, 19, 14, 'sand')
            : i === 1
              ? label(278, 61, '飞行路径', blue, 14) + label(147, 148, '行车路径', edge, 14)
              : arrow(51, 53, 279, 174, brick, 3) + label(168, 90, '同一位移', brick, 15)) +
          bright(51, 53, teal, 5) +
          bright(279, 174, teal, 5) +
          label(51, 33, 'P', ink, 16) +
          label(265, 191, 'Q', ink, 16) +
          legend(
            220,
            ['两种运输都从 P 出发，送到 Q', '路线可不同，用时也未必相等', '位移由装货点直接指向仓库'][i]
          )
        )
      },
      [
        [
          '分别追踪路线',
          '两条路线共用起点和终点，具体路径可以不同。因此路程未必相同，题目也没约定用时相同。',
        ],
        [
          '只连起终点',
          String.raw`两次运输的位移都是 $\overrightarrow{PQ}$。平均速度还要除以各自的用时，不能仅凭位移相同就断定平均速度相同。`,
        ],
      ],
      235
    )
    examFigure(
      'P2026-黑吉辽-1',
      '沿 G331 从丹东到额济纳旗，比较总里程与首尾直线距离',
      (i) => {
        if (i === 1)
          return (
            r(0, 0, 360, 180, '#e9f5f2') +
            rep(2, (j) => {
              const k = 0.036,
                n = j ? 2000 : 7500,
                x = 44,
                y = 64 + 70 * j
              return (
                t(x, y - 22, j ? '位移大小' : '路程', j ? brick : teal, 14, 'start') +
                r(x, y, 270, 12, '#d2e3de') +
                r(x, y, k * n, 12, j ? brick : teal) +
                t(314, y - 22, '约 ' + n + ' km', j ? brick : teal, 14, 'end')
              )
            }) +
            legend(206, '用同一把长度尺比较')
          )
        if (i === 2)
          return (
            coast(147) +
            rail(13, 147, 332, 10) +
            auto(81, 147, 'jade', 1.55) +
            scaleFace(258, 99, 56, 58) +
            label(254, 29, '速度计', ink, 15) +
            label(78, 68, '整车位置', teal, 14) +
            bright(81, 126, brick, 5) +
            legend(205, '速度计读瞬时速率，长途轨迹可只记位置')
          )
        return (
          coast(135) +
          rail(18, 135, 342, 12) +
          auto(68, 135, 'jade', 1.34) +
          label(194, 39, '丹东至额济纳旗', ink, 15) +
          label(222, 76, '总里程约 7500 km', teal, 15) +
          label(225, 108, '直线距离约 2000 km', brick, 15) +
          legend(205, '沿公路量与只连首尾，两种距离各表示什么？')
        )
      },
      [
        [
          '把两种长度分开',
          String.raw`沿弯曲路线累加，总里程约 $7500\,\mathrm{km}$，是路程。首尾直线距离约 $2000\,\mathrm{km}$，是位移大小。`,
        ],
        [
          '看研究尺度',
          '全国尺度的自驾轨迹只需跟踪汽车所在位置，车身尺寸可忽略，可以用质点描述。某时刻速度计显示的是瞬时速率。',
        ],
      ],
      220
    )
  }

  {
    examFigure(
      'P2022-上海-8',
      '两物从静止开始做直线运动，位移图像均为抛物线',
      (i) => {
        const X = (s) => 47 + 121 * s,
          Y = (s, j) => 170 - (j ? 27 : 91) * s * s
        return (
          paperGraph(47, 170, 332, 19, 'x') +
          dash(X(1), 33, X(1), 170, edge, 1.6) +
          rep(2, (j) => {
            const c = j ? teal : blue,
              y = Y(1, j),
              end = j ? 2.17 : 1.19
            return (
              curve((s) => [X(s), Y(s, j)], 0, end, c, 2.6) +
              label(X(end) + 15, Y(end, j) + 5, j ? 'Ⅱ' : 'Ⅰ', c, 16) +
              (i === 1
                ? slopeAt(X(1), y, 32, (-2 * (170 - y) * 32) / 121, brick)
                : i === 2
                  ? dash(47, y, X(1), y, c, 1.8) +
                    bright(X(1), y, c) +
                    label(29, y + 4, j ? 'xⅡ' : 'xⅠ', c, 14)
                  : bright(X(1), y, c))
            )
          }) +
          label(X(1), 191, 't₀', ink, 16) +
          (!i
            ? label(101, 54, '从静止出发', ink, 14)
            : i === 1
              ? label(86, 59, '比较切线', brick, 15)
              : label(96, 54, 'x = ½at²', ink, 16)) +
          legend(
            220,
            ['两曲线在同一时刻如何比较？', '切线越陡，瞬时速度越大', '同一时刻，位移较大的加速度也较大'][i]
          )
        )
      },
      [
        [
          '过两点作切线',
          String.raw`在 $x$ 对 $t$ 的图上，切线斜率给瞬时速度。在 $t_0$ 处，Ⅰ、Ⅱ 斜率均为正，Ⅰ 这条更陡，所以 $v_\text{Ⅰ}>v_\text{Ⅱ}$。`,
        ],
        [
          '再比两点的高度',
          String.raw`两条都是从静止出发的抛物线，满足 $x=\frac12at^2$。时间相同，Ⅰ 的位移较大，故 $a_\text{Ⅰ}>a_\text{Ⅱ}$。`,
        ],
      ],
      235
    )
    function snowRun(i) {
      const path = 'M15 17L111 97H184L322 176.35L341 187.275'
      return (
        coast(192) +
        f('M219 130L275 112H360V192H219Z', '#94bab0') +
        rep(5, (j) => fir(283 + j * 16, 115, 0.65 + (j % 3) * 0.28)) +
        f(path + 'H15Z', '#cfe2e4') +
        p(path, white, 10) +
        p(path, edge, 2.6) +
        curve((z) => [184 + 138 * z, 97 + 79.35 * z * z], 0, 1, blue, 2.3, 40, '5 4') +
        [
          [39, 37, 'M', 33, 63],
          [111, 97, 'N', 105, 122],
          [184, 97, 'P', 181, 122],
          [322, 176.35, 'Q', 337, 166],
        ]
          .map(([x, y, s, u, v]) => bright(x, y, ink, 4) + label(u, v, s, ink, 15))
          .join('') +
        (i
          ? arrow(66, 47, 109, 47 + 43 / 1.2, brick, 3) +
            label(138, 44, 'g sin θ', brick, 15) +
            dot(146, 82, 4, teal) +
            label(146, 70, 'a = 0', teal, 14) +
            arrow(253, 60, 253, 113, brick, 3) +
            label(270, 79, 'g', brick, 16) +
            l(39, 37, 39, 79, edge, 1.5) +
            l(39, 79, 89.4, 79, edge, 1.5) +
            arc(89.4, 79, 17, 180, 219.8, edge, 1.8) +
            label(61, 74, 'θ', ink, 14)
          : ski(76, 67.83, 1.23, 39.8) +
            label(175, 35, '水平滑出', blue, 14) +
            arrow(184, 58, 237, 58, blue, 2.7)) +
        legend(218, i ? '斜面、平台、空中，分段找合力' : '从 M 静止滑下，在 N 处不损失机械能')
      )
    }
    examFigure(
      'P2022-广东-3',
      '滑雪者经直坡、水平段和空中三段运动到达 Q 点',
      (i) => {
        if (i < 2) return snowRun(i)
        const sin = 60 / Math.hypot(72, 60)
        const k = 275 / (120 / sin + 72 + 138),
          N = 46 + (120 * k) / sin,
          P = N + 72 * k,
          Q = 321
        return (
          grid(46, 28, 276, 138, 23) +
          axis(46, 166, 334, 20, 't', 'a') +
          rep(3, (j) => dash([N, P, Q][j], 32, [N, P, Q][j], 166, gray)) +
          l(46, 166 - 115 * sin, N, 166 - 115 * sin, brick, 3.5) +
          l(N, 166, P, 166, teal, 4) +
          l(P, 51, Q, 51, blue, 3.5) +
          label(102, 72, 'g sin θ', brick, 15) +
          label((N + P) / 2, 148, '0', teal, 15) +
          label((P + Q) / 2, 39, 'g', blue, 16) +
          [46, N, P, Q].map((x, j) => t(x, 193, 'MNPQ'[j], ink, 15)).join('') +
          legend(218, '加速度大小分三段，最后一段最大')
        )
      },
      [
        [
          '分别找合力',
          String.raw`斜面上只有重力沿坡分量使人加速，$a=g\sin\theta$。平台上支持力抵消重力，$a=0$。离开 P 后只受重力，$a=g$。`,
        ],
        [
          '辨认分段图',
          String.raw`忽略 N 处极短的转向过程，三段加速度大小与 C 一致。平抛后水平速度为 $v_P$，竖直速度大小为 $g\Delta t$，合速度大小 $\sqrt{v_P^2+(g\Delta t)^2}$ 随时间非线性增大。`,
        ],
      ],
      232
    )
    // The two smooth test traces enclose equal total areas. Only the running
    // order and shape are significant; the time scale has no numerical ticks.
    examFigure(
      'P2022-河北-1',
      '百米训练前后两次测速图，按原题保留各关键时刻的相对趋势',
      (i) => {
        const paths = [
          'M40 166Q62 64 88 43 Q102 22 122 32 C141 46 152 25 170 29 C205 43 235 45 276 51 Q292 54 308 58',
          'M40 166Q62 72 88 51 Q102 33 122 32 C141 35 152 26 170 29 C205 29 235 45 276 45 Q289.806 45 303.612 39',
        ]
        if (i === 2)
          return (
            rep(2, (j) => {
              const x = 39 + j * 174,
                c = j ? teal : brick,
                y = j ? 73 : 55
              return (
                label(x + 59, 24, j ? '训练后' : '训练前', c, 15) +
                axis(x, 151, x + 120, 42) +
                dash(x + 15, 45, x + 15, 151, edge) +
                curve(
                  (s) => [x + 15 + s * 85, y + (j ? -1 : 1) * (j ? 22 * s * s : 19 * s + 3 * s * s)],
                  0,
                  1,
                  c,
                  3
                ) +
                bright(x + 15, y, c) +
                label(x + 14, 174, 't₃', ink, 15) +
                arrow(x + 27, 100, x + 94, j ? 79 : 118, c, 2.4) +
                label(x + 66, 139, j ? '继续加速' : '速度下降', c, 15)
              )
            }) + legend(205, '速度为正，上升段加速，下降段减速')
          )
        return (
          (i ? f(paths[0] + 'V166Z', warm) + tint(0.6, f(paths[1] + 'V166Z', '#b2e4d5')) : '') +
          paperGraph(40, 166, 331, 18) +
          [88, 122, 276]
            .map((x, j) => dash(x, 39, x, 166, gray, 1.5) + label(x, 188, ['t₁', 't₂', 't₃'][j], ink, 14))
            .join('') +
          p(paths[0], brick, 2.6, 'none', '5 4') +
          p(paths[1], teal, 2.6) +
          (i
            ? label(176, 85, '各自的整块面积', ink, 15) + label(176, 116, '都是 100 m', brick, 16)
            : label(233, 90, '训练前', brick, 14) +
              l(153, 85, 198, 85, brick, 2.5, '5 4') +
              label(233, 121, '训练后', teal, 14) +
              l(153, 116, 198, 116, teal, 2.5)) +
          legend(218, i ? '两次终点相同，冲线时刻不同' : '两次均从静止出发，比较测速曲线的趋势')
        )
      },
      [
        [
          '先核对总面积',
          String.raw`全程速度不为负，两条曲线下各自的总面积都是 $100\,\mathrm m$。但 $0$ 到 $t_2$ 这段，训练前曲线整体较高，路程更长。`,
        ],
        [
          '盯住末段斜率',
          String.raw`只看 $t_3$ 之后，两次速度都为正。训练前速度下降，是减速。训练后速度上升，是加速。`,
        ],
      ],
      233
    )
    examFigure(
      'P2023-上海-5',
      '百米短跑第三道选手在发令后 3.298 秒到达 30 米线',
      (i) => {
        if (i === 2) {
          const X = (z) => 56 + 194 * z,
            Y = (z) => 173 - 113 * z
          return (
            paperGraph(56, 173, 333, 21, 'x') +
            dash(56, Y(1), X(1), Y(1), edge) +
            dash(X(1), Y(1), X(1), 173, edge) +
            curve((z) => [X(z), Y(z * z)], 0, 1, blue, 2.6) +
            curve((z) => [X(z), Y(z * z * (1.6 - 0.6 * z))], 0, 1, teal, 2.6) +
            l(X(0.76), Y(0.52), X(1.13), Y(1.26), blue, 2.2) +
            l(X(0.76), Y(0.664), X(1.13), Y(1.182), teal, 2.2) +
            bright(X(1), Y(1), brick, 4.5) +
            label(30, 65, '30 m', ink, 14) +
            label(249, 195, '3.298 s', ink, 15) +
            label(134, 42, '可能的运动', ink, 14) +
            label(294, 95, '斜率不同', brick, 14) +
            legend(221, '经过同一时空点，可以有不同的切线')
          )
        }
        return (
          coast(172) +
          lanes(68, 105) +
          r(258, 68, 4, 107, white) +
          athlete(254, 134, 1.27) +
          label(260, 53, '30 m', ink, 15) +
          label(118, 54, '第 3 道', ink, 15) +
          (i
            ? r(39, 68, 4, 107, white) +
              label(41, 54, '起点', ink, 14) +
              arrow(41, 87, 260, 87, ink, 2.6) +
              label(137, 132, 'Δx = 30 m', ink, 15) +
              label(179, 200, '30 m ÷ 3.298 s ≈ 9.10 m/s', teal, 16)
            : panel(94, 8, 172, 29, 'slate') +
              r(99, 12, 162, 21, ink) +
              t(180, 28, '计时  3.298 s', sun, 15) +
              rep(2, (j) => r(19, 92 + j * 59, 80, 2, ivory)) +
              label(180, 209, '只记录这个时刻的比赛位置', ink, 14)) +
          (i ? label(180, 24, '发令后 3.298 s', blue, 16) : '')
        )
      },
      [
        [
          '连起点和照片',
          String.raw`第 3 道选手此时刚好跑到 $30\,\mathrm m$ 线。直道上的平均速度大小 $v_1=\Delta x/\Delta t=30/3.298\,\mathrm{m/s}\approx9.10\,\mathrm{m/s}$。`,
        ],
        [
          '想两条可能曲线',
          String.raw`这张照片只固定了图上的一个点。不同的运动曲线可以通过它，切线斜率却不同。缺少邻近时刻的位置或运动规律，不能确定 $v_2$。`,
        ],
      ],
      235
    )
    examFigure(
      'P2023-江苏-1',
      '手机记录电梯上升速度，图中保留实测曲线的主要趋势',
      (i) => {
        const X = (z) => 66 + 3.9 * z,
          Y = (v) => 135 - 86 * v
        const trace =
          'M85.5 139 Q101 148 105 139 Q109 113 112 123 Q116 135 124.5 135 H144 C161 135 166 44 183 44 Q202 42 222 45 C238 50 242 132 261 135 H339'
        return (
          (i ? r(X(20), 28, i === 1 ? 117 : 39, 107, i === 1 ? fog : warm) : '') +
          grid(66, 49, 273, 129, 39, 43) +
          axis(66, 135, 342, 20, '', '', 178) +
          label(34, 24, 'v (m/s)', ink, 14) +
          label(321, 167, 't (s)', ink, 14) +
          [0, 1, 0.5, -0.5].map((n) => label(38, Y(n) + 5, fmt(n), ink, 14)).join('') +
          rep(5, (j) => label(X(20 + 10 * j), 192, String(20 + 10 * j), ink, 14)) +
          p(trace, blue, 2.6) +
          (i === 1
            ? arrow(82, 129, 82, 51, teal, 2.4) +
              label(111, 79, '上升', teal, 14) +
              label(197, 24, '速度为正', teal, 15)
            : i === 2
              ? bright(X(20), 135, brick) +
                bright(X(30), 44, brick) +
                arrow(126, 114, 152, 45, brick, 2.6) +
                label(124, 30, '速度增大', brick, 14)
              : label(213, 25, '电梯上行记录', ink, 14)) +
          legend(
            220,
            [
              '按原图趋势示意，保留起初的微小波动',
              '先找时间轴上方的曲线',
              '20 至 30 s，上行速度从零增至约 1 m/s',
            ][i]
          )
        )
      },
      [
        [
          '先看上升方向',
          String.raw`以上为正，速度曲线高于时间轴，电梯在上升。即使曲线开始向下弯，正速度仍然对应上升。`,
        ],
        [
          '再找上升中的加速',
          String.raw`从 $20.0\,\mathrm s$ 到 $30.0\,\mathrm s$，速度由零增大。之后平台近似匀速，接着正速度减小，最终停下。`,
        ],
      ],
      235
    )
    examFigure(
      'P2023-湖北-8',
      '质点从静止出发，加速度随时间作周期为 2t₀ 的正弦变化',
      (i) => {
        const X = (z) => 42 + 91 * z,
          A = (z) => [X(z), 109 - 64 * Math.sin(Math.PI * z)],
          V = (z) => [X(z), 164 - 58 * (1 - Math.cos(Math.PI * z))]
        if (i === 2)
          return (
            band(V, 0, 3, 164, fog) +
            paperGraph(42, 164, 334, 16) +
            dash(X(0.5), 106, X(1.5), 106, brick, 2) +
            rep(
              2,
              (j) =>
                dash(X(0.5 + j), 106, X(0.5 + j), 164, brick) +
                label(X(0.5 + j), 184, j ? '3t₀/2' : 't₀/2', brick, 14)
            ) +
            curve(V, 0, 3, teal, 2.8, 120) +
            [0.5, 1.5, 2].map((z) => bright(...V(z), brick)).join('') +
            label(X(2), 184, '2t₀', ink, 14) +
            label(X(3), 184, '3t₀', ink, 14) +
            label(133, 184, 't₀', ink, 15) +
            label(133, 131, '速度相等', brick, 14) +
            label(227, 83, 'v ≥ 0', teal, 16) +
            legend(215, '速度回到零时，位移已经增大')
          )
        return (
          (i ? band(A, 0, 1, 109, '#b8edd8') + band(A, 1, 2, 109, '#ffd7ba') : '') +
          paperGraph(42, 109, 335, 18, 'a', 't', 184) +
          curve(A, 0, 3, blue, 2.6, 120) +
          rep(3, (j) => label(X(j + 1) + 4, j % 2 ? 134 : 93, ['t₀', '2t₀', '3t₀'][j], ink, 14)) +
          (i
            ? label(X(0.5), 90, '正', teal, 16) +
              label(X(1.5), 142, '负', brick, 16) +
              dim(X(0), 26, X(2), 26, teal) +
              label(X(1), 30, '大小相等', teal, 14)
            : label(177, 28, '初速度为零', ink, 14)) +
          legend(215, i ? '前一周期的有向面积和为零' : '正弦曲线，横轴标记三个半周期')
        )
      },
      [
        [
          '算速度改变量',
          String.raw`加速度图与时间轴围成的有向面积等于 $\Delta v$。第一个半周期速度从零增大，第二个半周期等量减小，所以 $2t_0$ 时回到最小速度零。`,
        ],
        [
          '用对称性再看半段',
          String.raw`从 $t_0/2$ 到 $3t_0/2$，正负面积也恰好相消，两时刻速度相等。全程速度不为负，位移一直增大，最远处在 $3t_0$。`,
        ],
      ],
      230
    )
  }

  {
    function mars(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          panel(-23, -11, 47, 13, 'ochre') +
            r(-28, -12, 59, 2, ink) +
            panel(3, -26, 5, 14, 'slate') +
            panel(-4, -31, 19, 8, 'sand') +
            r(8, -29, 4, 3, ink) +
            r(-19, -26, 2, 14, edge) +
            r(-23, -26, 6, 5, ivory) +
            rep(
              2,
              (j) =>
                panel(-35 + 38 * j, -18, 31, 7, 'azure') +
                rep(4, (n) => r(-28 + 38 * j + n * 6, -17, 1, 4, ice))
            ) +
            rep(3, (j) => wheel(-20 + j * 20, 3, 6, 'slate'))
        ),
        0,
        k
      )
    }
    examFigure(
      'P2023-福建-1',
      '祝融号两段火星行程，对照沿途长度和两点间直线距离',
      (i) => {
        if (i === 2)
          return (
            r(0, 0, 360, 184, '#f7eadb') +
            rep(2, (j) => {
              const c = j ? brick : teal,
                y = 57 + j * 78,
                W = j ? 304 : 234
              return (
                label(36, y - 24, j ? '平均速率' : '平均速度大小', c, 14, 'start') +
                label(328, y - 24, j ? '约 13.2 米/天' : '约 10.2 米/天', c, 15, 'end') +
                r(38, y, 0.9 * W, 14, c) +
                label(38 + 0.45 * W, y + 12, W + ' m', c, 14)
              )
            }) +
            legend(213, '同样除以 23 天，分子要按所求量选')
          )
        // The two polylines have arc lengths 234 and 121.6 in viewBox
        // coordinates, giving 585 m and 304 m at 0.4 px per metre.
        return (
          r(0, 0, 360, 180, '#f0d4b4') +
          rep(7, (j) =>
            g(
              19 + 53 * j,
              33 + ((j * 43) % 117),
              ellipse(0, 0, 11 + j, 5 + j * 0.6, '#dca780', 'none', 0) +
                ellipse(-1, -2, 10 + j, 4 + j * 0.6, '#f3dabb', 'none', 0),
              -18
            )
          ) +
          pixels((q) => {
            for (let j = 0; j < 62; j++)
              q(j % 2 ? '#d7a378' : '#ffe4c7', (j * 83) % 348, (j * 13) % 173, 3 + (j % 5), 2)
          }) +
          rep(2, (j) => {
            const length = (j ? 234 : 463) * 0.4,
              amplitude = j ? 16.5752 : 30.4375
            const path = (z) => [
              length * z,
              amplitude * (Math.sin(2 * Math.PI * z) + 0.23 * Math.sin(4 * Math.PI * z)),
            ]
            return g(
              j ? 202.189 : 33,
              j ? 64.672 : 140,
              curve(path, 0, 1, ivory, 5, 100) +
                curve(path, 0, 1, ink, 2.4, 100, '3 3') +
                (i ? arrow(0, 0, length, 0, j ? teal : brick, 3.1) : ''),
              j ? 0 : -24
            )
          }) +
          [
            [33, 140, 'O'],
            [202.189, 64.672, 'M'],
            [295.789, 64.672, 'N'],
          ]
            .map(([x, y, s], j) => bright(x, y, ink) + label(x + (j === 2 ? 17 : -12), y - 11, s, ink, 15))
            .join('') +
          mars(296, 126, 1.34) +
          (i
            ? label(95, 82, '约 463 m', brick, 15) +
              label(249, 26, '约 234 m', teal, 15) +
              label(162, 158, '后段用时 23 天', teal, 15)
            : label(75, 57, '585 m · 61 天', ink, 14) + label(264, 29, '304 m · 23 天', ink, 14)) +
          legend(212, i ? '只连 M、N，取这一段的位移大小' : '两段长度沿路线量取，路线形状仅作示意')
        )
      },
      [
        [
          '从 M 重新算起',
          String.raw`全程路程是 $585+304=889\,\mathrm m$。只问后一段，M 到 N 走了 $304\,\mathrm m$，而两点的直线距离约为 $234\,\mathrm m$。`,
        ],
        [
          '区分两种平均值',
          String.raw`平均速度大小用位移大小除以用时，约为 $234/23\approx10.2$ 米/天。平均速率取路程除以用时，约为 $304/23\approx13.2$ 米/天。`,
        ],
      ],
      228
    )
    // The illustrative curved ramp is a cycloidal arc. Using that same
    // geometry for its speed chart avoids an arbitrary mismatch of shapes.
    examFigure(
      'P2023-辽宁-3',
      '相同小物块沿光滑曲轨和直轨从 M 到 N，两条速率图作趋势示意',
      (i) => {
        const ramp = (z) => [z - Math.sin(z), 1 - Math.cos(z)]
        const ratio = Math.PI / Math.hypot(2, Math.PI)
        if (i === 2) {
          const X = (z) => 45 + 253 * z,
            V = (z) => 172 - 130 * z
          const s = 0.52,
            x = X(s),
            va = V(s),
            vb = V(Math.sin((Math.PI * s) / (2 * ratio)))
          return (
            paperGraph(45, 172, 334, 20) +
            dash(45, 42, 298, 42, edge) +
            l(45, 172, 298, 42, blue, 2.6) +
            curve((z) => [X(z * ratio), V(Math.sin((Math.PI * z) / 2))], 0, 1, teal, 2.8) +
            dash(x, 32, x, 172, edge) +
            bright(x, va, blue) +
            bright(x, vb, teal) +
            arrow(x + 14, va, x + 14, vb, brick, 2.2, 6, '', true) +
            label(103, 55, '乙', teal, 16) +
            label(255, 107, '甲', blue, 16) +
            label(x, 195, '同一时刻', ink, 14) +
            legend(220, '同时还在下滑时，乙速率较大，动能也较大')
          )
        }
        const diagram = (k) =>
          l(0, 0, Math.PI * k, 2 * k, blue, 2.6) +
          curve((z) => ramp(z).map((n) => n * k), 0, Math.PI, teal, 2.8) +
          bright(0, 0, ink) +
          bright(Math.PI * k, 2 * k, ink)
        if (i === 1)
          return (
            coast(175) +
            shelf(14, 175, 319, 10, 'slate') +
            panel(30, 37, 10, 138, 'slate') +
            rep(4, (j) => tint(0.66, panel(73 + j * 42, 64 + j * 26.738, 6, 111 - j * 26.738, 'slate'))) +
            g(35, 36, diagram(69)) +
            label(25, 24, 'M', ink, 14) +
            label(265, 191, 'N', ink, 14) +
            ball(125, 36 + 180 / Math.PI, 8, 'ochre') +
            arrow(142, 86, 215, 86 + 146 / Math.PI, brick, 2.9) +
            label(242, 87, '沿坡分力恒定', brick, 14) +
            label(72, 164, 'Ⅰ', teal, 16) +
            label(235, 144, 'Ⅱ', blue, 16) +
            legend(220, '甲图是直线，斜率恒定，对应直轨Ⅱ')
          )
        return (
          g(26, 48, diagram(42)) +
          label(25, 32, 'M', ink, 14) +
          label(166, 152, 'N', ink, 14) +
          label(48, 144, 'Ⅰ', teal, 15) +
          label(126, 82, 'Ⅱ', blue, 15) +
          axis(201, 154, 336, 30) +
          dash(201, 52, 320, 52, gray) +
          l(201, 154, 320, 52, brick, 2.6) +
          curve((z) => [201 + 119 * ratio * z, 154 - 102 * Math.sin((Math.PI * z) / 2)], 0, 1, plum, 2.8) +
          label(232, 68, '乙', plum, 15) +
          label(302, 115, '甲', brick, 15) +
          label(91, 181, '光滑轨道', ink, 14) +
          label(269, 181, '速率图像', ink, 14) +
          legend(220, '从静止同时出发，哪一条轨道对应甲？')
        )
      },
      [
        [
          '先认直线',
          String.raw`速率曲线的斜率给出沿轨道的加速度。直轨Ⅱ坡度固定，沿坡加速度 $g\sin\theta$ 恒定，对应甲。曲轨Ⅰ渐缓，乙的速率曲线也渐平。`,
        ],
        [
          '在相同横坐标比高低',
          String.raw`两物块还在下滑时，同一时刻有 $v_\text{甲}<v_\text{乙}$。质量相同，按 $E_k=\frac12mv^2$，甲的动能较小。到 N 时两者末速相同，抵达时刻不同。`,
        ],
      ],
      234
    )
    examFigure(
      'P2023-重庆-8',
      '载物无人机高度曲线中的两段直线与中间过渡段',
      (i) => {
        if (i === 2)
          return (
            coast(175) +
            drone(80, 58, 1.53) +
            l(66, 79, 66, 118, edge, 2) +
            l(94, 79, 94, 118, edge, 2) +
            panel(53, 108, 54, 31, 'sand') +
            panel(46, 139, 68, 7, 'slate') +
            vec(185, 91, 185, 51, '支持力', 184, 40, teal) +
            vec(185, 91, 185, 158, '重力', 214, 148, brick) +
            bright(185, 91, ink) +
            vec(278, 70, 278, 130, 'a', 296, 101, brick) +
            label(289, 52, 'FM 段', ink, 15) +
            label(180, 189, '支持力小于重力', brick, 15) +
            legend(219, '即使还在上升，也可以处于失重状态')
          )
        const X = (z) => 49 + 3.1 * z,
          Y = (h) => 174 - 1.85 * h
        const points = [
          [10.5, 16],
          [21, 58],
          [41, 58],
          [55, 30],
        ]
        return (
          grid(49, 26, 279, 148, 31, 37) +
          axis(49, 174, 341, 15, '', '') +
          label(77, 19, 'y/m', ink, 14) +
          label(324, 197, 't/s', ink, 14) +
          [0, 20, 40, 60, 80].map((z) => label(X(z), 196, '' + z, ink, 14)).join('') +
          [20, 40, 60, 80].map((z) => label(29, Y(z) + 5, '' + z, ink, 14)).join('') +
          curve((z) => [X(10.5 * z), Y(z * z * (6 + 10 * z))], 0, 1, blue, 2.4) +
          curve(
            (z) => [X(21 + 20 * z), Y(58 + 80 * z - 120 * z * z + 40 * z * z * z)],
            0,
            1,
            i ? brick : blue,
            2.6
          ) +
          curve((z) => [X(55 + 30 * z), Y(30 * (1 - z) * (1 - z))], 0, 1, blue, 2.4) +
          rep(2, (j) =>
            l(
              ...points[j * 2].map((n, k) => (k ? Y(n) : X(n))),
              ...points[j * 2 + 1].map((n, k) => (k ? Y(n) : X(n))),
              i ? teal : blue,
              2.7
            )
          ) +
          (i
            ? dash(X(10.5), Y(16), X(21), Y(16), teal) +
              dash(X(21), Y(16), X(21), Y(58), teal) +
              label(169, 116, '+4 m/s', teal, 14) +
              label(264, 72, '−2 m/s', teal, 14)
            : label(255, 34, 'EF 与 MN 为直线', ink, 14)) +
          points
            .map(
              ([z, h], j) =>
                bright(X(z), Y(h), ink) +
                label(X(z) + (j < 2 ? -15 : 17), Y(h) + (j < 2 ? -3 : -6), 'EFMN'[j], ink, 14)
            )
            .join('') +
          legend(221, i ? 'FM 的切线斜率从正变负，持续减小' : '对照两段直线方程读取速度变化')
        )
      },
      [
        [
          '从方程读斜率',
          String.raw`EF 段 $y=4t-26$，速度为 $+4\,\mathrm{m/s}$。MN 段速度为 $-2\,\mathrm{m/s}$。FM 段总动量变化量大小是 $2\times|-2-4|=12\,\mathrm{kg\cdot m/s}$。`,
        ],
        [
          '从斜率变化看失重',
          String.raw`FM 段速度由正减到负，加速度向下。载物随无人机一起运动，向上的作用力小于重力。MN 段匀速下降，动能不变、重力势能减小，机械能减少。`,
        ],
      ],
      235
    )
    examFigure(
      'P2024-广东-7',
      '木块自弹簧上方释放，向下为正，跟踪到首次回到原处',
      (i) => {
        if (!i)
          return (
            coast(177) +
            shelf(82, 177, 226, 10, 'slate') +
            g(148, 177, spring(0, 0, 74, 18, 7), -90) +
            panel(119, 19, 58, 28, 'sand') +
            r(125, 24, 46, 3, warm) +
            dash(56, 47, 246, 47, edge) +
            dash(104, 103, 246, 103, edge) +
            dim(236, 47, 236, 103, ink) +
            label(260, 80, 'H', ink, 15) +
            arrow(66, 47, 66, 167, teal, 2.6) +
            label(48, 46, 'O', ink, 15) +
            label(46, 167, 'y', teal, 15) +
            legend(216, '木块从静止释放，起点为坐标原点')
          )
        if (i === 1)
          return (
            paperGraph(49, 72, 328, 14, 'F', 'y', 182) +
            l(49, 53, 209, 53, teal, 3) +
            l(209, 53, 289, 167, brick, 3) +
            dash(209, 53, 209, 72, edge) +
            label(209, 97, 'H', ink, 15) +
            label(28, 56, 'mg', teal, 14) +
            label(130, 37, '只受重力', teal, 14) +
            label(109, 142, '接触后斜率为 −k', brick, 14) +
            bright(209, 53, ink) +
            bright(209 + 160 / 12, 72, ink) +
            legend(216, '继续向下压缩，合力先过零再反向')
          )
        // Free fall followed by a harmonic compression. Dimensionless sample
        // m = g = H = 1 and k = 12 keeps both diagrams to the same scale in y/H.
        const w = Math.sqrt(12),
          tf = Math.SQRT2,
          turn = tf + (Math.PI - Math.atan(Math.sqrt(24))) / w
        const X = (s) => 47 + (267 * s) / (2 * turn),
          Y = (z) => 172 - 88 * z
        const fall = (s) => {
          const u = Math.min(s, 2 * turn - s)
          return u < tf
            ? (u * u) / 2
            : 1 + (1 - Math.cos(w * (u - tf))) / 12 + (tf * Math.sin(w * (u - tf))) / w
        }
        return (
          paperGraph(47, 172, 335, 18, 'y') +
          dash(47, Y(1), 314, Y(1), gray) +
          label(27, Y(1) + 5, 'H', ink, 14) +
          curve((s) => [X(s), Y(fall(s))], 0, 2 * turn, teal, 2.8, 130) +
          dash(X(turn), Y(1.5), X(turn), 172, gray) +
          l(137, 40, 224, 40, brick, 2.4) +
          bright(X(turn), 40, brick) +
          label(180, 25, 'v = 0', brick, 15) +
          label(180, 115, '最低点', ink, 14) +
          legend(216, '向下为正，图上的最大位移对应最低位置')
        )
      },
      [
        [
          '先画合力图',
          String.raw`接触前只有重力，$F=mg$。接触后弹簧形变量是 $y-H$，合力 $F=mg-k(y-H)$，从 $mg$ 连续减小。这张图只示意趋势。`,
        ],
        [
          '用转折点验位移图',
          String.raw`木块在最低点速度为零，位移图在最高处有水平切线。忽略能量损失，返回时按相反次序经历相同的速率，图像关于最低点对应的时刻对称，符合 C。`,
        ],
      ],
      231
    )
    function basket(x, y, k) {
      return g(
        x,
        y,
        ball(0, 0, 12, 'clay') + p('M-12 0H12 M0 -12V12 M-7 -9Q-1 0 -7 9 M7 -9Q1 0 7 9', ink, 1.5),
        -17,
        k
      )
    }
    examFigure(
      'P2024-河北-3',
      '篮球下落后连续反弹，选取前两次弹起的速度趋势',
      (i) => {
        if (i === 2)
          return (
            coast(173) +
            shelf(0, 173, 360, 12, 'sand') +
            rep(3, (j) => {
              const x = 54 + 125 * j,
                y = [52, 157, 89.8][j]
              return (
                dash(x, y, x, 173, edge) +
                basket(x, y, 1.3) +
                label(x, y - 27, ['a', 'b、c', 'd'][j], ink, 16)
              )
            }) +
            dim(88, 52, 88, 157, teal) +
            dim(269, 90, 269, 157, brick) +
            label(174, 62, 'a 比 d 高', teal, 16) +
            legend(216, 'b、c 是同一次触地前后的位置')
          )
        const X = (z) => 47 + 102 * z,
          Y = (v) => 99 - 12.5 * v
        const up = [
          [0.6, 5],
          [1.6, 4],
        ]
        const points = [
          [1.1, 0],
          [1.6, -5],
          [1.6, 4],
          [2, 0],
        ]
        return (
          (i
            ? rep(2, (j) => {
                const [s, v] = up[j],
                  end = points[j * 3][0]
                return f('M' + X(s) + ' 99V' + Y(v) + 'L' + X(end) + ' 99Z', j ? peach : mint)
              })
            : '') +
          paperGraph(47, 99, 334, 18, 'v', 't', 186) +
          p('M47 99L108.2 174V36.5L210.2 161.5V49L291.8 149V67', blue, 2.5) +
          points
            .map(
              ([s, v], j) =>
                bright(X(s), Y(v), brick) +
                label(X(s) + [0, 16, -15, 4][j], Y(v) + [24, 12, -8, 25][j], 'abcd'[j], ink, 15)
            )
            .join('') +
          (i
            ? label(126, 27, '第一次', teal, 14) + label(261, 32, '第二次', brick, 14)
            : label(110, 27, '向上为正', ink, 14)) +
          legend(216, i ? '正面积给出每次从地面上升的高度' : '前几次反弹的速度变化示意')
        )
      },
      [
        [
          '找每次反弹后的零速点',
          String.raw`反弹后，速度由正减到零，篮球达到这一跳的最高点。图中的 a、d 属于这种时刻。两块正三角形的面积分别表示这两次上升的高度。`,
        ],
        [
          '以地面为共同基准',
          '第一次弹起对应的正面积更大，所以 a 比 d 高。b、c 对应同一次碰地前后，位置都在地面附近。四点中 a 最高。',
        ],
      ],
      231
    )
    examFigure(
      'P2024-甘肃-2',
      '兰州地铁列车在东方红广场和兰州大学站之间的速度记录',
      (i) => {
        const X = (s) => 51 + 2.84 * s
        return (
          (i ? f('M51 152L122 48H261.16L317.96 152Z', i === 1 ? fog : '#d8eee9') : '') +
          grid(51, 48, 267, 104, 28.4, 26) +
          axis(51, 152, 337, 21, '', '') +
          label(43, 17, 'v (m/s)', ink, 14) +
          label(324, 131, 't/s', ink, 14) +
          label(28, 53, '20', ink, 14) +
          dash(51, 48, 122, 48, gray) +
          [0, 25, 74, 94].map((s) => label(X(s), 173, '' + s, ink, 14)).join('') +
          dash(X(25), 48, X(25), 152, gray) +
          dash(X(74), 48, X(74), 152, gray) +
          p('M51 152L122 48H261.16L317.96 152', blue, 2.7) +
          (i === 0
            ? metro(192, 110, 1.22) + legend(213, '东方红广场　至　兰州大学')
            : i === 1
              ? label(191, 95, '图线下方面积', teal, 14) +
                label(191, 122, '路程', teal, 15) +
                legend(213, '速度不小于零，各段路程可以直接相加')
              : dim(X(25), 29, X(74), 29, teal) +
                label(191, 34, '49 s', teal, 15) +
                dim(X(0), 189, X(94), 189, brick) +
                label(191, 195, '94 s', brick, 15) +
                label(191, 105, '约 1430 m', teal, 16) +
                legend(221, '梯形面积为两底之和乘高再除以二'))
        )
      },
      [
        [
          '先圈区域',
          String.raw`速度一直不为负，速度图与时间轴所围的面积就是站间路程。若只算匀速段，漏掉了起步和制动的两个三角形。`,
        ],
        [
          '按梯形计算',
          String.raw`全程 $94\,\mathrm s$，中间平台持续 $74-25=49\,\mathrm s$。梯形高 $20\,\mathrm{m/s}$，路程约为 $(94+49)\times20/2=1430\,\mathrm m$。`,
        ],
      ],
      235
    )
    examFigure(
      'P2024-福建-3',
      '电动汽车加速、短暂过渡与制动的速度曲线',
      (i) => {
        const X = (s) => 47 + 44 * s,
          Y = (v) => 166 - 4 * v
        return (
          (i === 2 ? f('M201 49V166H311Z', warm) : i === 1 ? f('M47 166H179V46Z', fog) : '') +
          grid(47, 46, 264, 120, 44, 20) +
          axis(47, 166, 339, 22, '', '') +
          label(38, 17, 'v (m/s)', ink, 14) +
          label(327, 152, 't/s', ink, 14) +
          [10, 20, 30].map((v) => label(28, Y(v) + 5, '' + v, ink, 14)).join('') +
          [0, 1, 2, 3, 3.5, 5, 6].map((s) => label(X(s), 187, '' + s, ink, 14)).join('') +
          dash(179, 46, 179, 166, edge) +
          dash(201, 49, 201, 166, edge) +
          l(47, 166, 179, 46, i === 1 ? teal : blue, i === 1 ? 3.6 : 2.6) +
          p('M179 46Q187 49 201 49', plum, 2.8) +
          l(201, 49, 311, 166, i === 2 ? brick : blue, i === 2 ? 3.6 : 2.6) +
          (i === 1
            ? label(132, 138, '3 s', teal, 15) +
              label(220, 125, '30 m/s', teal, 14) +
              label(201, 25, '加速斜率 10 m/s²', teal, 15)
            : i === 2
              ? label(244, 142, '2.5 s', brick, 15) +
                label(270, 38, '略低于 30 m/s', brick, 14) +
                l(47, 66, 201, 66, brick, 1.4, '4 4') +
                label(98, 61, '25 m/s', brick, 14) +
                bright(201, 49, brick)
              : label(195, 25, '过渡段为曲线', plum, 14)) +
          legend(
            219,
            [
              '只在标出的两段直线上读斜率',
              '先用起点到 3 s 的直线求加速度',
              '制动段更陡，斜率为负，绝对值更大',
            ][i]
          )
        )
      },
      [
        [
          '先求加速段斜率',
          String.raw`前 $3.0\,\mathrm s$ 速度从零线性增加到 $30\,\mathrm{m/s}$，故 $a_1=10\,\mathrm{m/s^2}$。这段的平均速度是 $15\,\mathrm{m/s}$。`,
        ],
        [
          '制动要从直线起点算',
          String.raw`中间半秒是曲线。从 $3.5\,\mathrm s$ 到 $6.0\,\mathrm s$，速度从高于 $25\,\mathrm{m/s}$ 降到零，所以 $|a_2|>25/2.5=10\,\mathrm{m/s^2}$。不必猜过渡段末速的精确值。`,
        ],
      ],
      234
    )
  }

  {
    function ironDisk(x, y) {
      return (
        ball(x, y, 9, 'slate') + o(x, y, 6, '#8fabae', ink, 1.3) + l(x - 3, y - 2, x + 2, y - 2, white, 1.5)
      )
    }
    examFigure(
      'P2024-贵州-1',
      '高速相机等时记录铁圆盘在颗粒中的五个位置',
      (i) => {
        const y = [25, 65.42, 119, 152.84, 179.63]
        if (i === 2)
          return (
            rep(2, (j) => {
              const x = 91 + 178 * j
              return (
                r(x - 76, 6, 152, 185, j ? warm : ice) +
                label(x, 27, j ? '向下减速' : '向下加速', ink, 15) +
                ironDisk(x, 102) +
                vec(x, 102, x, 153, 'G', x + 19, 147, brick) +
                vec(x, 102, x, j ? 41 : 72, 'f', x + 18, j ? 60 : 77, teal) +
                label(x, 184, j ? 'f > G' : 'f < G', ink, 16)
              )
            }) + legend(218, '两图中重力相同，介质作用力可发生变化')
          )
        return (
          panel(19, 5, 124, 191, 'slate') +
          r(24, 10, 114, 181, '#edd2a5') +
          pixels((q) => {
            for (let j = 0; j < 142; j++) {
              const x = 26 + ((53 * j + 7 * j * j) % 109),
                v = 12 + ((67 * j) % 175)
              q(j % 3 ? '#b6744e' : '#cf9761', x, v, 3, 3)
            }
          }) +
          y.map((z) => ironDisk(81, z)).join('') +
          (i
            ? rep(4, (j) => {
                const width = (y[j + 1] - y[j]) * 2.65
                return (
                  r(174, 28 + 39 * j, width, 14, j < 2 ? teal : brick) + dim(116, y[j], 116, y[j + 1], edge)
                )
              }) + label(245, 186, '各段下落距离', ink, 14)
            : label(245, 42, '铁质小圆盘', ink, 15) +
              l(176, 37, 91, 25, ink, 1.6) +
              label(239, 79, '颗粒介质', brick, 15) +
              l(174, 74, 132, 94, brick, 1.6) +
              label(245, 146, '相邻记录等时', teal, 15)) +
          legend(219, i ? '等时位移先增大、后减小' : '从上往下，逐段观察圆盘间距')
        )
      },
      [
        [
          '逐段量间距',
          '相邻两幅影像的时间差相同，间距正比于这段的平均速率。间距先增大、后减小，下落过程可能先加速再减速。',
        ],
        [
          '顺着合力判加速度',
          String.raw`向下为正，$ma=G-f$。向下加速需要 $f<G$，向下减速需要 $f>G$。题目问可能情形，无须假定介质作用力恒定。`,
        ],
      ],
      233
    )
    examFigure(
      'P2024-重庆-1',
      '滑雪者先在水平雪道匀速前进，再沿斜雪道匀减速到 N 停下',
      (i) => {
        if (i === 2) {
          const tau = (259 * 137) / (137 + 2 * Math.hypot(126, 88.2)),
            x = 48 + tau
          return (
            paperGraph(48, 166, 333, 19) +
            dash(x, 54, x, 166, edge) +
            l(48, 54, x, 54, teal, 3) +
            l(x, 54, 307, 166, brick, 3) +
            bright(x, 54, ink) +
            bright(307, 166, brick) +
            label(79, 37, '匀速', teal, 15) +
            label(141, 98, '连接处', ink, 14) +
            label(245, 78, '等斜率下降', brick, 14) +
            label(305, 189, 'N', ink, 15) +
            legend(215, '两段在同一速率处相接，末速恰为零')
          )
        }
        const snow = 'M0 147H183Q192 147 203 139.3L347 38.5'
        return (
          coast(175) +
          f('M0 166L86 140H170L219 117L290 125H360V186H0Z', '#aecbbd') +
          (i ? '' : rep(3, (j) => fir(208 + 23 * j, 126 + j * 3, 1 + (j % 2) * 0.18))) +
          f(snow + 'V177H0Z', '#cadae2') +
          p(snow, white, 7) +
          p(snow, edge, 1.5) +
          bright(55, 147, ink) +
          label(55, 171, 'M', ink, 15) +
          bright(318, 58.8, ink) +
          label(321, 39, 'N', ink, 15) +
          (i
            ? rep(3, (j) => arrow(29 + j * 53, 123, 72 + j * 53, 123, teal, 2.6)) +
              rep(3, (j) => {
                const dx = (43 * Math.sqrt(1 - (j + 0.1) / 3.1)) / Math.hypot(1, 0.7),
                  x = 203 + j * 38,
                  y = 139.3 - j * 26.6
                return arrow(x - 10, y - 18, x - 10 + dx, y - 18 - 0.7 * dx, brick, 2.7)
              }) +
              label(99, 94, '等长速度箭头', teal, 14) +
              label(231, 41, '越来越短', brick, 14)
            : ski(85, 147, 1.93) +
              arrow(128, 111, 187, 111, blue, 2.5) +
              label(76, 53, '水平雪道', ink, 15) +
              label(283, 146, '上坡', ink, 14)) +
          legend(215, i ? '沿雪道看箭头长度，N 点速度为零' : '两段雪道平滑相接')
        )
      },
      [
        ['先看箭头长短', '只画速度大小。水平段匀速，速度箭头等长。进入斜坡，箭头逐渐缩短，到 N 恰好变为零。'],
        [
          '把速率接起来',
          '水平段图线水平。上坡时做匀减速运动，速度大小随时间线性减小。交接时速率没有突变，所以两段首尾相接。',
        ],
      ],
      230
    )
    function dragon(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          pixels((q) => {
            for (let j = 0; j < 15; j++) {
              q(ink, -94 + 2 * j, -15 + j, 193 - 4 * j, 1)
              if (j && j < 14) q(j < 5 ? '#edaf45' : '#b74924', -92 + 2 * j, -15 + j, 189 - 4 * j, 1)
            }
            for (let j = 0; j < 4; j++) {
              q(ink, 84 + j * 3, -21 - j * 4, 10, 9)
              q('#e8a237', 86 + 3 * j, -20 - j * 4, 6, 7)
            }
            q(ink, 87, -43, 19, 15)
            q(ink, 102, -38, 12, 10)
            q(ink, 89, -49, 5, 8)
            q(honey, 89, -41, 15, 11)
            q(honey, 103, -36, 9, 6)
            q(peach, 90, -47, 2, 9)
            q(white, 96, -39, 6, 6)
            q(ink, 99, -38, 3, 3)
            q(ink, 108, -36, 3, 2)
            q(ink, 95, -28, 17, 3)
            q(brick, 97, -28, 12, 1)
            q(ink, -98, -23, 13, 10)
            q(orange, -96, -21, 9, 6)
          }) +
            rep(7, (j) =>
              g(
                -68 + j * 21,
                -15,
                panel(-5, -15, 9, 16, 'jade') +
                  panel(-2, -23, 9, 10, 'sand') +
                  r(-3, -23, 12, 3, brick) +
                  p('M-10 21L7 -10', edge, 2.6) +
                  p('M-11 22L-6 13', honey, 4)
              )
            )
        ),
        0,
        k
      )
    }
    examFigure(
      'P2025-江西-9',
      '无人机参考系中龙舟交替加速和减速，每次都从零速开始',
      (i) => {
        const X = (s) => 52 + 131 * s
        const vel = (z) => (z < 0.4 ? 1.5 * z : 1 - z)
        if (i === 1)
          return (
            grid(52, 44, 262, 120, 26.2, 40) +
            axis(52, 164, 340, 20, '', '') +
            label(38, 18, 'v (m/s)', ink, 14) +
            label(337, 149, 't/s', ink, 14) +
            rep(
              2,
              (j) =>
                f('M' + X(j) + ' 164L' + X(j + 0.4) + ' 44L' + X(j + 1) + ' 164Z', j ? warm : fog) +
                dash(X(j + 0.4), 44, X(j + 0.4), 164, edge) +
                l(X(j), 164, X(j + 0.4), 44, teal, 2.9) +
                l(X(j + 0.4), 44, X(j + 1), 164, brick, 2.9)
            ) +
            label(31, 49, '0.6', ink, 14) +
            [0, 0.4, 1, 1.4, 2].map((z) => label(X(z), 187, '' + z, ink, 14)).join('') +
            label(139, 143, '0.3 m', teal, 14) +
            label(270, 143, '0.3 m', brick, 14) +
            legend(217, '同一参考系内，每个周期前进 0.3 m')
          )
        if (i === 2)
          return (
            rep(2, (j) => {
              const x = 41 + j * 176
              return (
                axis(x, 160, x + 121, 26, 't', j ? 'Eₖ' : 'x/m') +
                (j
                  ? ''
                  : rep(2, (k) => {
                      const y = 160 - 0.3 * 172 * (k + 1)
                      return (
                        dash(x, y, x + 55 * (k + 1), y, edge) +
                        label(x - 19, y + 4, k ? '0.6' : '0.3', ink, 13)
                      )
                    })) +
                rep(2, (n) => {
                  const pt = (z) => [
                    x + 55 * (n + z),
                    160 -
                      (j
                        ? 106 * (vel(z) / 0.6) ** 2
                        : 172 * (0.3 * n + (z < 0.4 ? 0.75 * z * z : 0.3 - 0.5 * (1 - z) ** 2))),
                  ]
                  return (
                    curve(pt, 0, 0.4, teal, 2.7) +
                    curve(pt, 0.4, 1, brick, 2.7) +
                    bright(...pt(0.4), ink, 3.5) +
                    label(x + (1 + n) * 55, 181, n + 1 + ' s', ink, 13)
                  )
                }) +
                label(x + 55, 23, j ? '动能随速度平方变' : '位置始终前移', ink, 14)
              )
            }) + legend(217, '绿段划桨，橙段停桨，黑点标出交接时刻')
          )
        return (
          coast(120) +
          waterMapAt(122, 49) +
          drone(84, 49, 1.23) +
          dragon(172, 159, 1.35) +
          arrow(144, 48, 295, 48, teal, 2.6) +
          label(218, 33, '无人机匀速', teal, 15) +
          label(179, 90, '相对无人机的速率变化', ink, 15) +
          label(180, 194, '0.4 s 从 0 加至 0.6 m/s', teal, 14) +
          label(180, 218, '随后 0.6 s 减至 0', brick, 14)
        )
      },
      [
        [
          '重画一个周期',
          String.raw`相对无人机，前 $0.4\,\mathrm s$ 加速度为 $+1.5\,\mathrm{m/s^2}$，后 $0.6\,\mathrm s$ 为 $-1\,\mathrm{m/s^2}$。速度图是重复三角形，每块面积 $0.3\,\mathrm m$。`,
        ],
        [
          '用斜率和平方核对',
          String.raw`位置曲线斜率等于相对速度，从零增大再减到零，位置仍在增加。$E_k=\tfrac12mv^2$，每段都向上弯，峰顶有折角。位置图 A 与速度图 B 符合。`,
        ],
      ],
      233
    )
    function waterMapAt(y, h) {
      return g(0, y, waterMap(h))
    }
    examFigure(
      'P2025-海南-3',
      '汽车通过 ETC 通道时各段速度随时间的变化趋势',
      (i) => {
        return (
          (i === 2 ? r(129, 112, 89, 54, fog) : '') +
          paperGraph(42, 166, 335, 19) +
          rep(3, (j) => {
            const x = [129, 218, 272][j],
              y = j === 2 ? 40 : 112
            return dash(x, y, x, 166, edge) + label(x, 188, ['t₁', 't₂', 't₃'][j], ink, 15)
          }) +
          l(42, 49, 129, 112, i === 1 ? brick : blue, i === 1 ? 3.4 : 2.7) +
          l(129, 112, 218, 112, i === 2 ? teal : blue, i === 2 ? 3.5 : 2.7) +
          p('M218 112L272 40H314', blue, 2.7) +
          (i === 1
            ? dash(42, 49, 129, 49, edge) +
              arrow(129, 49, 129, 112, brick, 2.5) +
              label(99, 32, 'Δt', ink, 14) +
              label(153, 83, 'Δv', brick, 14) +
              label(188, 141, '初段斜率为负', brick, 14)
            : i === 2
              ? arrow(174, 163, 174, 114, teal, 2.4) +
                label(175, 93, '速度不为零', teal, 14) +
                label(244, 28, '随后加速', ink, 14)
              : panel(112, 29, 72, 26, 'slate') +
                r(117, 34, 62, 16, teal) +
                t(148, 47, 'ETC', white, 14) +
                auto(170, 112, 'jade', 1.25)) +
          legend(
            216,
            [
              '观察图线上各段的方向和高度',
              '速度减小且斜率不变，汽车匀减速',
              '平台高于时间轴，汽车在匀速前进',
            ][i]
          )
        )
      },
      [
        [
          '比初段与末段',
          String.raw`从 $0$ 到 $t_1$，速度为正、斜率为负且恒定，是匀减速直线运动。$t_2$ 到 $t_3$ 斜率为正，加速度方向反过来，速度方向未变。`,
        ],
        [
          '检查平台高度',
          String.raw`从 $t_1$ 到 $t_2$，水平线只说明加速度为零。它仍在时间轴上方，汽车保持正的速度通过收费口。`,
        ],
      ],
      231
    )
    examFigure(
      'P2025-湖南-2',
      '物块沿固定光滑斜面上滑，分解速度和加速度',
      (i) => {
        if (i === 2)
          return (
            rep(2, (j) => {
              const x = 42 + j * 176
              return (
                axis(x, 161, x + 124, 24, 'y', j ? 'vᵧ' : 'vᵧ²') +
                (j
                  ? curve((z) => [x + 108 * (1 - z * z), 161 - 109 * z], 1, 0, teal, 2.8)
                  : l(x, 52, x + 108, 161, blue, 2.8)) +
                bright(x, 52, ink) +
                bright(x + 108, 161, ink) +
                label(x + 51, 190, j ? '取正平方根' : '一次关系', j ? teal : blue, 14)
              )
            }) + legend(218, '上滑时竖直速度为正，越接近最高点越陡')
          )
        return (
          coast(177) +
          f('M25 170L281 40V170Z', '#c5d9cd') +
          shelf(16, 170, 327, 9, 'slate') +
          l(25, 170, 281, 40, edge, 3) +
          arc(25, 170, 45, -26.923, 0, ink, 1.5) +
          label(89, 160, 'θ', ink, 15) +
          g(145, 109.0625, panel(-24, -23, 48, 23, 'sand') + r(-20, -19, 40, 5, peach), -26.923) +
          (i
            ? arrow(242, 91, 142, 141.78, brick, 2.8) +
              dash(142, 141.78, 242, 141.78, edge) +
              arrow(242, 91, 242, 141.78, brick, 2.6) +
              label(269, 124, 'aᵧ', brick, 15) +
              label(116, 46, 'a = g sin θ', brick, 15)
            : arrow(123, 76, 213, 30.297, teal, 2.8) +
              label(133, 41, '初速度', teal, 14) +
              label(224, 144, '光滑斜面', ink, 14)) +
          legend(216, i ? '沿坡向下的加速度，竖直分量大小也恒定' : '以竖直向上为正，研究上滑过程')
        )
      },
      [
        [
          '投影到竖直方向',
          String.raw`设斜面倾角为 $\theta$，沿坡加速度大小为 $g\sin\theta$。再投影一次，竖直向下的分量大小 $a_y=g\sin^2\theta$，也是常量。`,
        ],
        [
          '认清纵轴',
          String.raw`上滑时 $v_y^2=v_{0y}^2-2a_yy$，所以 $v_y^2$ 随 $y$ 线性减小。要画的是 $v_y$，应取正平方根，曲线越来越陡，选 C。`,
        ],
      ],
      232
    )
    examFigure(
      'P2025-福建-14',
      '百米自由泳入水后前程游、匀速游和冲刺游的分段速率',
      (i) => {
        if (i === 2) {
          const Y = (v) => 169 - 56 * v
          return (
            f('M61 169V57L285 45.8V169Z', fog) +
            axis(61, 169, 333, 18, '', '') +
            label(46, 17, 'v (m/s)', ink, 14) +
            label(327, 192, 't/s', ink, 14) +
            dash(61, Y(2), 285, Y(2), edge) +
            dash(285, Y(2.2), 285, 169, edge) +
            l(61, Y(2), 285, Y(2.2), teal, 3) +
            label(34, 62, '2.0', teal, 14) +
            label(302, 42, '2.2', teal, 14) +
            label(61, 191, '44.4', ink, 14) +
            label(285, 191, '46.4', ink, 14) +
            label(163, 91, '冲刺 2.0 s', ink, 15) +
            label(163, 132, '面积 4.2 m', teal, 16) +
            legend(220, '斜率为 0.1 m/s²，梯形面积给出位移')
          )
        }
        const X = (z) => 59 + 5.6 * (z - 0.9),
          Y = (v) => 169 - 100 * (v - 1.6)
        const times = [0.9, 10.4, 44.4, 46.4]
        return (
          (i
            ? grid(67, 45, 225, 120, 25, 20) +
              axis(67, 165, 320, 18, '', '') +
              label(41, 20, 'v (m/s)', ink, 14) +
              label(324, 184, 't/s', ink, 14) +
              l(67, 45, 292, 125, teal, 2.8) +
              dash(67, 85, 292, 85, brick, 2) +
              dash(292, 125, 292, 165, edge) +
              [2, 2.4, 2.8]
                .map((v) => label(45, Y(v) + 1, v.toFixed(1), v === 2.4 ? brick : ink, 14))
                .join('') +
              bright(179.5, 85, brick) +
              label(246, 65, '平均值', brick, 15) +
              label(67, 185, '0.9', ink, 14) +
              label(292, 185, '10.4', ink, 14) +
              label(45, 170, '1.6', ink, 14)
            : grid(59, 49, 255, 120, 28, 20) +
              axis(59, 169, 340, 18, '', '') +
              label(41, 18, 'v (m/s)', ink, 14) +
              label(333, 151, 't/s', ink, 14) +
              [1.6, 2, 2.2, 2.8].map((v) => label(37, Y(v) + 5, v.toFixed(1), ink, 14)).join('') +
              times
                .map(
                  (z, j) =>
                    dash(X(z), Y([2.8, 2, 2, 2.2][j]), X(z), 169, edge) +
                    label(
                      X(z) + (j === 2 ? -11 : j === 3 ? 11 : 0),
                      191,
                      ['t₀', 't₁', 't₂', 't₃'][j],
                      ink,
                      14
                    )
                )
                .join('') +
              p('M59 49L112.2 129H302.6L313.8 109', blue, 2.8) +
              label(207, 77, '匀速 2.0 m/s', ink, 15)) +
          legend(220, i ? '匀变速段的平均速度取初末速度的均值' : '四时刻依次为 0.9、10.4、44.4、46.4 秒')
        )
      },
      [
        [
          '放大前程游',
          String.raw`这一段做匀减速直线运动。取两个端点速率的算术平均，$\bar v=(2.8+2.0)/2=2.4\,\mathrm{m/s}$。`,
        ],
        [
          '单独看冲刺的最后两秒',
          String.raw`$\Delta t=46.4-44.4=2.0\,\mathrm s$，故 $a=(2.2-2.0)/2.0=0.1\,\mathrm{m/s^2}$。末段位移为 $(2.0+2.2)\times2.0/2=4.2\,\mathrm m$。`,
        ],
      ],
      235
    )
    examFigure(
      'P2025-贵州-1',
      '人形机器人直线跑步，比较前十秒和第二十至三十秒',
      (i) => {
        if (i === 2)
          return (
            coast(174) +
            rep(2, (j) => {
              const x = 55,
                y = 80 + j * 87,
                c = j ? brick : teal
              return (
                rail(24, y, 341, 9) +
                tint(0.35, android(x, y, 0.93)) +
                android(x + 208 - j * 104, y, 0.93) +
                arrow(x + 6, y - 13, x + 208 - j * 104 - 19, y - 13, c, 2.8) +
                label(107, y - 51, j ? '20 至 30 s' : '0 至 10 s', ink, 14) +
                label(319, y - 20, j ? '1 m/s' : '2 m/s', c, 14)
              )
            }) +
            legend(213, '用时相同，位移大的速度也大')
          )
        const X = (s) => 50 + 5.28 * s,
          Y = (x) => 168 - 3.1 * x
        return (
          grid(50, 44, 264, 124, 52.8, 31) +
          axis(50, 168, 338, 22, '', '') +
          label(37, 20, 'x/m', ink, 14) +
          label(327, 153, 't/s', ink, 14) +
          rep(6, (j) => label(X(j * 10), 189, '' + 10 * j, ink, 14)) +
          rep(4, (j) => label(28, Y(10 * (j + 1)) + 5, '' + 10 * (j + 1), ink, 14)) +
          p('M50 168L102.8 106H155.6L261.2 44L314 75', blue, 2.6) +
          (i
            ? rep(2, (j) => {
                const x = X(10 + j * 20),
                  b = j ? 106 : 168,
                  h = j ? 75 : 106,
                  c = j ? brick : teal
                return (
                  arrow(x, b, x, h, c, 2.6) +
                  dash(x - 52.8, b, x, b, c) +
                  label(x + 29, h + 23, j ? '10 m' : '20 m', c, 14)
                )
              })
            : android(101, 85, 1.12)) +
          legend(216, i ? '从每段起点的纵坐标量到终点' : '横轴为时间，纵轴为位置')
        )
      },
      [
        [
          '只算两段的增量',
          String.raw`前十秒位移是 $20-0=20\,\mathrm m$。从第 20 秒末到第 30 秒末，位移是 $30-20=10\,\mathrm m$，不能只比较末位置。`,
        ],
        [
          '用斜率核对速度',
          String.raw`两段都是直线，分别用位移除以 $10\,\mathrm s$，得 $v_1=2\,\mathrm{m/s}$，$v_2=1\,\mathrm{m/s}$。第一段更陡。`,
        ],
      ],
      231
    )
  }

  {
    examFigure(
      'P2026-山东-2',
      '等间距树木出现的时刻与树木编号的关系，隧道内暂停记录',
      (i) => {
        const X = (n) => 50 + 16 * n
        const H = [179, 176, 172, 167, 161, 154, 145, 134, 120, 88, 71, 60, 52, 45, 39, 34, 30]
        if (i === 2)
          return (
            coast(148) +
            rail(12, 147, 336, 9) +
            rep(4, (j) => fir(39 + 91 * j, 147, 1.2) + label(39 + 91 * j, 180, '' + (j + 5), ink, 15)) +
            rep(3, (j) => {
              const x = 39 + j * 91
              return (
                dim(x, 95, x + 91, 95, edge) +
                r(x + 22, 77 - (H[5 + j] - H[6 + j]) * 4, 47, (H[5 + j] - H[6 + j]) * 4, brick)
              )
            }) +
            label(84, 22, '分段用时', brick, 14) +
            label(181, 203, '树木编号', ink, 14) +
            legend(228, '间距相同，每段用时逐渐增大，车在减速')
          )
        return (
          axis(50, 189, 329, 16, 'N', 't') +
          label(50, 209, '0', ink, 14) +
          rep(17, (n) => {
            const c = n < 9 ? blue : teal,
              x = X(n),
              y = H[n]
            return (
              (n && n !== 9 ? l(x - 16, H[n - 1], x, y, c, 2.3) : '') +
              bright(x, y, c, 3.3) +
              (n && n % 3 === 0 ? label(x, 209, String(n), ink, 14) : '')
            )
          }) +
          [0, 5, 8, 9, 12]
            .map(
              (n, j) =>
                dash(50, H[n], X(n), H[n], gray) +
                label(29, H[n] + 5, ['t₁', 't₂', 't₃', 't₄', 't₅'][j], ink, 14)
            )
            .join('') +
          (i
            ? [5, 6, 7]
                .map(
                  (n) =>
                    l(X(n), H[n], X(n + 1), H[n], brick, 1.7) +
                    l(X(n + 1), H[n], X(n + 1), H[n + 1], brick, 2.8)
                )
                .join('') +
              label(257, 135, '相邻时差', brick, 15) +
              label(110, 36, '等宽台阶', ink, 14)
            : label(103, 37, '时刻 t', ink, 15) +
              label(255, 129, 't₃ 至 t₄', ink, 14) +
              label(255, 154, '通过隧道', ink, 14)) +
          legend(230, i ? '比较 t₂ 至 t₃，相邻编号的时差' : '横轴读树木序号，纵轴读出现时刻')
        )
      },
      [
        [
          '每次只前进一个编号',
          String.raw`树木等距，横轴增加一格代表通过同样长的一段路。纵坐标的差才是该段用时。$t_2$ 到 $t_3$ 对应 5 号到 8 号树。`,
        ],
        [
          '读每段的时差',
          String.raw`这三段对应的台阶越来越高，说明同样的路程耗时增加，汽车在减速。$t_4$ 到 $t_5$ 对应 9 号到 12 号树，也是三个间距。`,
        ],
      ],
      244
    )
    function football(x, y, k = 1) {
      return g(
        x,
        y,
        o(0, 0, 12, ivory, ink, 1.8) +
          rep(5, (n) => g(0, 0, p('M0 -3V-10', ink, 1.4) + f('M-4 -11H4L2 -8H-2Z', ink), n * 72)) +
          f('M0 -5L5 -2L3 4H-3L-5 -2Z', ink),
        0,
        k
      )
    }
    examFigure(
      'P2026-广东-4',
      '足球队员从静止加速再减速停止，五秒直线跑过二十米',
      (i) => {
        if (!i)
          return (
            coast(127) +
            r(0, 127, 360, 47, '#82b47c') +
            rep(6, (j) => r(j * 60, 127, 30, 47, '#98c480')) +
            r(12, 143, 336, 2, ivory) +
            rep(2, (j) => r(j ? 296 : 51, 127, 3, 47, ivory)) +
            tint(0.63, athlete(51, 142, 1.88, 'stand')) +
            athlete(168, 142, 2.25, 'run') +
            athlete(295, 142, 1.88, 'stand') +
            football(319, 134, 0.9) +
            label(51, 55, '静止', ink, 14) +
            label(292, 55, '停下', ink, 14) +
            label(178, 33, '用时 5 s', teal, 16) +
            dim(53, 187, 296, 187, ink) +
            label(175, 193, '20 m', ink, 15) +
            legend(222, '先匀加速，再匀减速，接球点在右侧')
          )
        const X = (z) => 47 + 53 * z,
          Y = (v) => 168 - 14 * v
        const peak = i === 1 ? 2.35 : 4
        return (
          f('M47 168L' + X(peak) + ' 56L312 168Z', fog) +
          grid(47, 56, 265, 112, 53, 28) +
          axis(47, 168, 338, 18, '', '') +
          label(44, 16, 'v (m/s)', ink, 14) +
          label(335, 155, 't/s', ink, 14) +
          l(47, 168, X(peak), 56, blue, 2.8) +
          l(X(peak), 56, 312, 168, blue, 2.8) +
          dash(47, 56, X(peak), 56, edge) +
          label(29, 61, '8', ink, 15) +
          label(47, 190, '0', ink, 14) +
          label(312, 190, '5', ink, 14) +
          (i === 1
            ? dash(X(peak), 56, X(peak), 168, edge) +
              label(178, 141, '面积 20 m', teal, 15) +
              label(215, 31, '峰值时刻可变', ink, 14)
            : dash(X(peak), 56, X(peak), 168, edge) +
              label(X(peak), 190, '4', ink, 14) +
              dash(47, Y(6), X(3), Y(6), brick) +
              dash(X(3), Y(6), X(3), 168, brick) +
              label(29, Y(6) + 5, '6', brick, 15) +
              label(X(3), 190, '3', brick, 14) +
              bright(X(3), Y(6), brick, 5) +
              label(203, 32, '举例  a = 2 m/s²', brick, 15)) +
          legend(221, i === 1 ? '三角形底边为 5 s，由面积反推峰值' : '先加速 4 s，第 3 秒末就满足两个条件')
        )
      },
      [
        [
          '先把峰值定下来',
          String.raw`速度图是三角形，面积为位移。$\tfrac12\times5\times v_\text{峰}=20$，故峰值为 $8\,\mathrm{m/s}$。两段各自用时小于 $5\,\mathrm s$，加速度大小都超过 $1.6\,\mathrm{m/s^2}$。`,
        ],
        [
          '举一条可行图线',
          String.raw`令前 $4\,\mathrm s$ 匀加速，最后 $1\,\mathrm s$ 匀减速。第 $3$ 秒末，速度为 $6\,\mathrm{m/s}$，加速度大小为 $2\,\mathrm{m/s^2}$，可以同时成立。`,
        ],
      ],
      235
    )
    function robotArm(x, y, a = -32) {
      const [u, v] = xy(0, 0, 73, a)
      const [m, n] = xy(u, v, 66, 28)
      function arm(x, y, u, v) {
        return (
          l(x, y, u, v, ink, 21) + l(x, y, u, v, '#dc8d27', 16) + l(x, y, u, v, sun, 4) + pulley(x, y, 12)
        )
      }
      return g(
        x,
        y,
        panel(-26, -5, 52, 16, 'slate') +
          arm(0, 0, u, v) +
          arm(u, v, m, n) +
          pulley(m, n, 10) +
          panel(m - 7, n + 9, 14, 13, 'slate') +
          p(`M${m - 13} ${n + 33}v-12h26v12`, ink, 3.5)
      )
    }
    examFigure(
      'P2026-江西-5',
      '精密生产线机器人在不同匀速段间过渡，需要避免加速度突变',
      (i) => {
        if (!i)
          return (
            grid(20, 21, 320, 143, 20) +
            shelf(12, 165, 334, 13, 'slate') +
            panel(39, 132, 89, 33, 'azure') +
            robotArm(80, 121, -63) +
            belt(185, 146, 316, 18) +
            crate(211, 146, 29, 22, 'sand') +
            crate(287, 146, 29, 22, 'sand') +
            label(252, 34, '速度调节', ink, 15) +
            label(251, 62, '如何减轻冲击？', ink, 14) +
            legend(210, '检查各段速度图线的交接位置')
          )
        const v = (z) => (i === 1 ? z : (1 - Math.cos(Math.PI * z)) / 2)
        return (
          axis(43, 102, 332, 16) +
          axis(43, 156, 332, 117, 't', 'a', 193) +
          rep(2, (j) => {
            const x = 78 + 149 * j,
              c = i === 1 ? brick : teal
            return (
              curve((z) => [x + 74 * z, 84 - 50 * (j ? 1 - v(z) : v(z))], 0, 1, c, 2.7) +
              curve(
                (z) => [
                  x + 74 * z,
                  156 - (j ? -1 : 1) * (i === 1 ? 20 : Math.PI * 10 * Math.sin(Math.PI * z)),
                ],
                0,
                1,
                c,
                2.7
              ) +
              rep(
                2,
                (n) =>
                  dash(x + 74 * n, 24, x + 74 * n, 187, gray) +
                  bright(x + 74 * n, 84 - 50 * (j ? 1 - n : n), ink)
              )
            )
          }) +
          p('M43 84H78 M152 34H227 M301 84H319 M43 156H78 M152 156H227 M301 156H319', blue, 2.5) +
          (i === 1 ? label(189, 68, '折角', brick, 15) : label(190, 70, '相切', teal, 15)) +
          legend(216, i === 1 ? '折角两侧斜率不同，加速度会突变' : '各段切线平滑衔接，加速度连续过渡')
        )
      },
      [
        [
          '沿速度图像移动切线',
          String.raw`加速度就是速度图像的斜率。若斜线直接接水平线，速度虽连续，斜率却突然变为零，机械部件仍会受到冲击。`,
        ],
        [
          '检查过渡的两端',
          '加速和减速都应从零斜率平滑开始，再回到零斜率，与前后的匀速段相切。B 的各处连接符合要求。',
        ],
      ],
      231
    )
    examFigure(
      'P2026-浙江（6月）-2',
      '机器人半程马拉松，观察弯道方向变化和全程计时',
      (i) => {
        if (i === 2)
          return (
            lanes(102, 69) +
            r(235, 102, 5, 70, ivory) +
            android(192, 138, 1.61, 'jade') +
            walker(287, 136, 2.6, -1) +
            arrow(304, 49, 236, 49, brick, 2.4) +
            label(270, 31, '裁判相对后退', brick, 14) +
            label(82, 44, '路程 ÷ 用时', teal, 15) +
            label(82, 76, '平均速率', teal, 15) +
            legend(215, '站在冲刺机器人的参考系中，裁判在向后运动')
          )
        const s = 'M57 166H190A70 70 0 0 0 190 26H57'
        return (
          grid(21, 16, 314, 164, 22) +
          p(s, '#af6044', 37) +
          p(s, '#ce7955', 33) +
          p(s, ivory, 2, 'none', '7 5') +
          (i
            ? rep(2, (j) => {
                const a = j ? -39 : 39,
                  [x, y] = xy(190, 96, 70, a),
                  [u, v] = xy(x, y, 57, a - 90)
                const [h, k] = xy(x, y, 43, a + 180)
                return arrow(x, y, u, v, teal, 3) + arrow(x, y, h, k, blue, 2.8) + bright(x, y, ink)
              }) +
              bright(190, 96, blue) +
              label(126, 101, '弯道内侧', blue, 14) +
              label(309, 125, '速度', teal, 14) +
              label(309, 147, '沿切线', teal, 14)
            : android(83, 164, 1.62, 'jade') +
              label(133, 32, '弯道示意', ink, 14) +
              label(184, 91, '21.0975 km', ink, 15) +
              label(184, 115, '50 分 26 秒', ink, 14)) +
          legend(215, i ? '蓝箭头为法向加速度，始终指向弯道内侧' : '转弯时，速度的哪些特征发生变化？')
        )
      },
      [
        [
          '只看弯道上一小段',
          String.raw`速度沿轨迹的切线方向。即使速率保持不变，只要在转弯，方向就在变，有指向弯道内侧的法向加速度 $a_n=v^2/r$。`,
        ],
        [
          '再辨全程与冲刺',
          String.raw`$21.0975\,\mathrm{km}$ 除以 $50$ 分 $26$ 秒得到平均速率。平均速度大小还要知道起终点的直线距离。相对冲刺机器人，裁判在后退，研究跑姿时也要保留机身结构。`,
        ],
      ],
      231
    )
    function jet(x, y, k = 1) {
      return g(
        x,
        y,
        layers((q) => {
          for (let j = 0; j < 12; j++) {
            q(ink, -40, 2 - j, 85 - Math.max(0, 2 * j - 8), 1)
            if (j > 0 && j < 11) q('#a6b6bc', -39, 2 - j, 82 - Math.max(0, 2 * j - 8), 1)
          }
          q(ink, -39, -24, 8, 18)
          q('#96a8b1', -37, -22, 4, 15)
          q(ink, -35, -18, 7, 10)
          q('#96a8b1', -33, -16, 3, 6)
          q(ink, 6, -16, 15, 8)
          q(blue, 8, -14, 11, 5)
          q(ice, 9, -13, 7, 2)
          q(ink, -49, -7, 15, 5)
          q('#ef9229', -52, -6, 13, 3)
          for (let j = 0; j < 5; j++) q('#3f5e73', -26 + 4 * j, 1 - j, 21, 1)
          q(ink, -38, 0, 68, 2)
          q(ink, -38, -9, 69, 2)
          q(ink, -25, -6, 3, 1)
          q(ivory, -33, -6, 36, 1)
          q(ink, 18, -5, 16, 1)
          q(ink, -39, -2, 7, 2)
          q(ink, 37, -4, 3, 2)
          q(brick, -36, -20, 3, 3)
          q(ink, -37, -14, 4, 2)
          q(ink, -23, 1, 3, 6)
          q(ink, 29, 1, 3, 6)
          q(ink, -25, 6, 7, 3)
          q(ink, 27, 6, 7, 3)
        }),
        0,
        k
      )
    }
    examFigure(
      'P2026-湖南-1',
      '舰载机起飞过程中第 2 秒内的速度线段',
      (i) => {
        if (!i)
          return (
            coast(145) +
            shelf(22, 145, 340, 15, 'slate') +
            jet(132, 128, 1.85) +
            label(180, 39, '第 2 s 内', ink, 16) +
            label(119, 71, '初速 30 m/s', blue, 15) +
            label(267, 71, '末速 50 m/s', blue, 15) +
            arrow(244, 112, 335, 112, blue, 2.8) +
            legend(207, '题图只给出一秒钟的直线段')
          )
        const Y = (v) => 163 - 2.4 * v
        return (
          (i === 1 ? r(167, 39, 121, 124, ice) : f('M167 91H288V43Z', fog)) +
          grid(46, 43, 242, 120, 60.5, 24) +
          axis(46, 163, 338, 17, '', '') +
          label(50, 16, 'v (m/s)', ink, 14) +
          label(328, 182, 't/s', ink, 14) +
          rep(3, (j) => label(46 + j * 121, 185, '' + j, ink, 14)) +
          rep(2, (j) => {
            const x = 167 + 121 * j,
              v = 30 + 20 * j,
              y = Y(v)
            return dash(46, y, x, y, edge) + dash(x, y, x, 163, edge) + label(25, y + 4, '' + v, ink, 14)
          }) +
          l(167, 91, 288, 43, blue, 2.9) +
          (i === 1
            ? dim(167, 127, 288, 127, brick) + label(228, 132, '1 s', brick, 15)
            : l(167, 91, 288, 91, teal, 2.3) +
              arrow(288, 91, 288, 43, brick, 2.6) +
              label(302, 31, '+20 m/s', brick, 14) +
              label(226, 127, '20 m/s²', teal, 16)) +
          legend(217, i === 1 ? '第 2 秒从第 1 秒末算起' : '沿线段作直角三角形，读斜率')
        )
      },
      [
        [
          '先确定横坐标',
          String.raw`第 $2$ 秒内指 $t=1\,\mathrm s$ 到 $t=2\,\mathrm s$，时间间隔只有 $1\,\mathrm s$。起点速度是 $30\,\mathrm{m/s}$。`,
        ],
        [
          '求速度变化率',
          String.raw`直线段末速度为 $50\,\mathrm{m/s}$，斜率恒定。$a=(50-30)/(2-1)=20\,\mathrm{m/s^2}$。`,
        ],
      ],
      232
    )
    function riceField() {
      return (
        coast(160) +
        r(0, 139, 360, 47, '#c6ce9b') +
        rep(18, (j) => {
          const x = 7 + j * 19,
            y = 155 + 14 * Math.cos(j * 1.2)
          return g(x, y, p('M-6 -10L0 2L7 -12M0 2V-10', pine, 2))
        })
      )
    }
    function sled(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          layers((q) => {
            for (let j = 0; j < 17; j++) {
              q(ink, -45 + j, -15 + j, 90 - 2 * j, 1)
              if (j > 0 && j < 16) q('#d89f5a', -43 + j, -15 + j, 86 - 2 * j, 1)
            }
            q(ink, -46, -33, 7, 20)
            q(ochreFill, -44, -31, 3, 16)
            q(ink, 40, -23, 7, 10)
            q(ochreFill, 42, -21, 3, 6)
            q(ink, -11, -20, 27, 8)
            q('#864c33', -10, -19, 25, 3)
            q(ink, -14, -51, 16, 15)
            q('#f5be88', -12, -49, 12, 10)
            q(ink, -11, -46, 2, 2)
            q(ink, -26, -52, 39, 4)
            q(honey, -24, -51, 35, 2)
            q(ink, -16, -57, 21, 6)
            q(honey, -14, -56, 17, 5)
            q(ink, -9, -38, 22, 18)
            q('#3e8290', -7, -36, 18, 14)
            for (let j = 0; j < 16; j++) q(ink, -7 - j, -34 + Math.floor(0.52 * j), 5, 7)
            for (let j = 0; j < 16; j++) q('#f9c394', -6 - j, -32 + Math.floor(0.52 * j), 3, 3)
            q(ink, -19, -22, 25, 8)
            q('#514161', -17, -20, 20, 4)
            q(ink, -21, -17, 6, 12)
            q('#f3b77c', -19, -16, 3, 8)
            q(ink, -27, -9, 9, 4)
            q('#6d3c2a', -18, -6, 3, 2)
            q('#eab27b', -25, -8, 6, 2)
            q('#f1c577', 0, -12, 36, 2)
            q('#864d27', -9, -7, 38, 2)
            q('#5b300a', -6, -43, 6, 2)
            q('#73362a', -12, -41, 3, 1)
            q('#90442c', -18, -52, 29, 1)
            q('#e6e6ad', -5, -55, 8, 1)
            q('#0e5865', 0, -33, 8, 10)
            q('#80c9b0', -5, -35, 3, 5)
          })
        ),
        0,
        k
      )
    }
    const ochreFill = '#d6943f'
    examFigure(
      'P2026-黑吉辽-2',
      '人跨坐在秧马上抬脚，与秧马一起减速前行',
      (i) => {
        if (i === 2)
          return (
            riceField() +
            sled(175, 159, 1.83) +
            vec(220, 81, 305, 81, '加速度', 266, 62, brick) +
            arrow(175, 157, 278, 157, teal, 3) +
            label(265, 136, '摩擦力', teal, 15) +
            label(183, 29, '向左前进', ink, 15) +
            legend(217, '秧田对秧马的摩擦力指向后方')
          )
        if (i === 1)
          return (
            rep(2, (j) => {
              const y = 48 + j * 61
              return (
                arrow(286, y, j ? 178 : 71, y, blue, 3) +
                label(316, y + 4, j ? '后来' : '原来', blue, 14) +
                dash(j ? 178 : 71, y + 7, j ? 178 : 71, 166, gray)
              )
            }) +
            arrow(71, 166, 178, 166, brick, 3) +
            label(236, 171, '速度变化', brick, 14) +
            legend(217, '同向的速度箭头变短，速度变化量向右')
          )
        return (
          riceField() +
          sled(195, 155, 1.99) +
          arrow(111, 85, 35, 85, blue, 2.9) +
          label(69, 68, '前进', blue, 14) +
          label(292, 58, '双脚抬起', ink, 14) +
          legend(217, '人和秧马一起滑行，速度逐渐减小')
        )
      },
      [
        [
          '把两支速度箭头的尾端对齐',
          String.raw`图中左方是前方。后来速度仍向左，但箭头缩短。由原速度箭头的尖端连向后来速度的尖端，$\Delta\vec v$ 指向右方。`,
        ],
        [
          '从人和秧马整体看',
          String.raw`$\vec a=\Delta\vec v/\Delta t$ 指向后方。人在秧马上一起减速，二者加速度相同。秧田的摩擦力向后，座面对人的支持力和人对座面的压力作用在不同物体上。`,
        ],
      ],
      232
    )
  }

  {
    examFigure(
      'P2022-浙江（1月）-19',
      '钢架雪车先在水平直道加速，再进入十五度斜道',
      (i) => {
        if (!i) {
          const x = 134 + 170 * Math.cos(Math.PI / 12),
            y = 83 + 170 * Math.sin(Math.PI / 12)
          return (
            coast(178) +
            f('M25 83H134L343 139V174H25Z', '#d3e8ec') +
            p('M25 83H134L343 139', blue, 3) +
            skeletonSled(213, 104.17, 1.15) +
            dash(134, y, x, y, edge) +
            arc(x, y, 72, 180, 195, edge, 1.5) +
            label(202, 128, '15°', ink, 14) +
            [
              [32, 83],
              [134, 83],
              [x, y],
            ]
              .map(([u, v], j) => bright(u, v, ink) + label(u, v + 22, 'ABC'[j], ink, 15))
              .join('') +
            dim(32, 51, 134, 51, edge) +
            label(83, 55, '12 m', ink, 14) +
            label(211, 47, '20 m', ink, 14) +
            label(135, 24, '过 B 时 8 m/s', blue, 14) +
            legend(211, '从 A 静止出发，抵达 C 共用 5.0 s')
          )
        }
        if (i === 1)
          return (
            f('M48 167L207 87L313 47V167Z', fog) +
            f('M48 167L207 87V167Z', warm) +
            axis(48, 167, 335, 17, '', '') +
            label(43, 16, 'v (m/s)', ink, 14) +
            label(334, 154, 't/s', ink, 14) +
            dash(207, 87, 207, 167, gray) +
            dash(48, 87, 207, 87, gray) +
            dash(48, 47, 313, 47, gray) +
            dash(313, 47, 313, 167, gray) +
            p('M48 167L207 87L313 47', blue, 2.8) +
            [0, 3, 5].map((z) => label(48 + 53 * z, 188, '' + z, ink, 14)).join('') +
            label(28, 91, '8', ink, 15) +
            label(27, 51, '12', ink, 15) +
            label(154, 151, '12 m', brick, 15) +
            label(262, 133, '20 m', teal, 15) +
            legend(215, '先用三角形求时间，再用梯形求末速')
          )
        return (
          coast(173) +
          f('M20 71L340 156.74H20Z', '#c3e0e6') +
          l(20, 71, 340, 156.74, blue, 3) +
          skeletonSled(165, 109.85, 1.04) +
          arrow(136, 85, 65, 65.98, brick, 3) +
          label(84, 46, '阻力 f', brick, 14) +
          arrow(229, 97, 322, 121.92, teal, 3) +
          label(271, 79, '重力沿坡分量', teal, 14) +
          label(172, 154, 'a = 2 m/s²', ink, 15) +
          legend(213, '沿坡向下的合力等于 220 N')
        )
      },
      [
        [
          '把总时间拆开',
          String.raw`AB 平均速率为 $4\,\mathrm{m/s}$，用时 $12/4=3\,\mathrm s$，加速度为 $8/3\,\mathrm{m/s^2}$。BC 只剩 $2\,\mathrm s$，由 $20=\frac{8+v_C}{2}\times2$ 得 $v_C=12\,\mathrm{m/s}$。`,
        ],
        [
          '沿斜道列式',
          String.raw`斜段加速度 $a=(12-8)/2=2\,\mathrm{m/s^2}$。对人和车整体，沿坡向下为正，$mg\sin15^\circ-f=ma$。用题给近似值，$f=110(10\times0.26-2)=66\,\mathrm N$。`,
        ],
      ],
      230
    )
    examFigure(
      'P2022-浙江（6月）-17',
      '打点纸带的 O、A、B 与用弹簧秤探究合力的实验',
      (i) => {
        const X = (z) => 36 + 44 * z
        if (i === 2) {
          const pt = (z, v) => [52 + 418 * z, 173 - v * 96]
          return (
            grid(52, 29, 250.8, 144, 20.9, 14.4) +
            axis(52, 173, 333, 17, '', '') +
            label(46, 16, 'v (m/s)', ink, 14) +
            label(332, 192, 't/s', ink, 14) +
            [0, 0.3, 0.6, 0.9, 1.2, 1.5].map((v) => label(30, 178 - 96 * v, fmt(v), ink, 14)).join('') +
            rep(6, (j) => label(52 + 41.8 * (j + 1), 193, fmt((j + 1) / 10), ink, 14)) +
            l(...pt(0, 0.11), ...pt(0.63, 0.11 + 1.9 * 0.63), blue, 2.5) +
            [0.3, 0.5, 0.66, 0.87, 1.04, 1.26]
              .map((v, j) => bright(...pt((j + 1) / 10, v), brick, 4))
              .join('') +
            dash(...pt(0.1, 0.3), ...pt(0.6, 0.3), teal) +
            dash(...pt(0.6, 0.3), ...pt(0.6, 1.25), teal) +
            label(139, 64, '约 1.9 m/s²', blue, 15) +
            legend(224, '取拟合直线相距较远的两点算斜率')
          )
        }
        if (i === 3)
          return (
            coast(185) +
            r(12, 141, 268, 22, '#a7ceca') +
            g(
              35,
              98,
              table(12, 0, 247) +
                l(62, -1, 248, -1, ink, 2) +
                cart(73, 12, 'jade') +
                pulley(247, 10, 11) +
                g(
                  258,
                  10,
                  l(0, 0, 0, 35, ink, 2) +
                    panel(-19, 35, 38, 5, 'slate') +
                    rep(2, (j) => panel(-13, 20 + j * 7, 26, 7, 'ochre')),
                  -3
                ),
              3
            ) +
            f('M35 122L35 141H154V128Z', '#9a724a') +
            label(83, 43, '调整倾斜程度', ink, 14) +
            label(247, 61, '砝码盘和砝码', ink, 14) +
            label(164, 190, '细绳仍与木板平行', ink, 14) +
            legend(221, '改变拉力前，先补偿小车运动中的阻力')
          )
        if (i === 4)
          return (
            panel(24, 8, 312, 184, 'sand') +
            r(31, 15, 298, 170, '#f2dfba') +
            l(212, 100, 304, 100, brick, 5) +
            o(304, 100, 6, ink, ivory, 2) +
            rep(2, (j) =>
              g(212, 100, l(0, 0, 160, 0, edge, 1.8) + (j ? '' : dynamometer(66, 0, 1)), j ? 155 : 205)
            ) +
            dash(62, 100, 212, 100, teal, 2) +
            bright(212, 100, ink) +
            label(224, 82, 'O', ink, 15) +
            label(91, 88, '合力方向', teal, 14) +
            label(242, 38, '先测一侧', ink, 14) +
            label(106, 176, '换侧再测', ink, 14) +
            label(244, 156, '橡皮条', brick, 14) +
            legend(222, '一只弹簧秤，三次把结点拉到同一个 O')
          )
        return (
          panel(21, 28, 318, 50, 'slate') +
          r(24, 31, 312, 44, ivory) +
          [0, 0.25, 0.6, 1.1, 1.6, 2.15, 2.75, 3.59, 4.37, 5.2, 6.2]
            .map((z) => dot(X(z), 62, 3.1, ink))
            .join('') +
          [0, 2.15, 6.2].map((z, j) => label(X(z), 50, 'OAB'[j], ink, 15)).join('') +
          r(22, 78, 316, 67, '#f6d9a1') +
          l(22, 78, 338, 78, edge, 1.8) +
          rep(69, (n) => {
            const x = X(n / 10)
            return (
              l(x, 78, x, n % 10 === 0 ? 108 : n % 5 === 0 ? 101 : 94, ink, 1.25) +
              (n % 10 ? '' : label(x, 130, '' + n / 10, ink, 14))
            )
          }) +
          label(329, 130, 'cm', ink, 14) +
          (i
            ? dash(X(6.2), 66, X(6.2), 163, brick, 2) +
              dash(X(0), 66, X(0), 163, brick, 2) +
              dim(X(0), 163, X(6.2), 163, brick) +
              label(177, 171, '6.20 cm', brick, 16)
            : label(181, 180, '从 O 开始计时和测位移', ink, 15)) +
          legend(221, i ? '毫米刻度尺读数，估读到下一位' : '只保留判读所需的纸带与标尺')
        )
      },
      [
        [
          '纸带读数',
          String.raw`计时起点是 O，B 到 O 之间有两段计数点间距。按尺读出 B 在 $6.20\,\mathrm{cm}$ 附近，不能只量 AB。`,
        ],
        [
          '图线求斜率',
          String.raw`测速点有误差，画一条靠近各点的直线。图中取 $0.10\,\mathrm s$ 和 $0.60\,\mathrm s$ 附近，$a\approx(1.25-0.30)/0.50=1.9\,\mathrm{m/s^2}$。`,
        ],
        [
          '改小车装置',
          '用这套器材研究加速度与力、质量的关系，需要调木板倾角补偿阻力，并把钩码换为砝码盘和砝码，以便细调拉力。对应 B、C。',
        ],
        [
          '等效拉伸',
          '橡皮条、细绳和弹簧秤都要贴近且平行于木板，选 D。先用手配合弹簧秤测一侧分力，再保持两绳方向换侧测量，最后用单力拉到 O，至少三次。',
        ],
      ],
      238
    )
    examFigure(
      'P2022-湖北-6',
      '两种列车均在四个中间站停车，出站和进站加速度大小相同',
      (i) => {
        if (!i)
          return (
            coast(156) +
            rail(20, 154, 339, 13) +
            rep(
              6,
              (j) =>
                panel(30 + j * 58, 129, 10, 25, 'slate') +
                o(35 + j * 58, 125, 7, white, ink, 2) +
                label(35 + j * 58, 188, j === 0 ? 'W' : j === 5 ? 'G' : String(j), ink, 14)
            ) +
            metro(116, 106, 1.9) +
            label(270, 55, '1080 km', teal, 16) +
            label(111, 35, '等间距停靠', ink, 15) +
            legend(219, '中途各站两种列车停车时间相同')
          )
        if (i === 1)
          return (
            grid(44, 47, 270, 117, 22.5, 23.4) +
            axis(44, 164, 336, 20, 't', '速度') +
            r(44, 47, 270, 117, fog) +
            f('M44 47H82L44 164Z M276 47H314V164Z', peach) +
            p('M44 164L82 47H276L314 164', blue, 3) +
            label(21, 51, 'v', ink, 15) +
            label(177, 101, '面积为单段路程 s', teal, 15) +
            dim(44, 183, 82, 183, edge) +
            dim(276, 183, 314, 183, edge) +
            label(63, 200, 'v/a', ink, 14) +
            label(295, 200, 'v/a', ink, 14) +
            legend(223, '两块橙色面积合并，相当于 v/a 时间的匀速路程')
          )
        const Y = (j) => 60 + j * 70
        return (
          rep(2, (j) => {
            const v = j ? 90 : 30,
              w = (216000 / v) * 0.037,
              d = (v / 0.5) * 0.037,
              y = Y(j)
            return (
              label(38, y - 23, j ? '高铁 90 m/s' : '普速 30 m/s', ink, 14, 'start') +
              r(38, y, w, 16, teal) +
              r(38 + w, y, d, 16, brick) +
              label(324, y - 23, j ? '2580 s' : '7260 s', ink, 15, 'end')
            )
          }) +
          legend(179, '每段节约 4680 s，共五段') +
          legend(218, '全程节约 6 小时 30 分')
        )
      },
      [
        [
          '把梯形补成矩形',
          String.raw`四个中间站分出五段，每段 $s=216000\,\mathrm m$。加、减速各用 $v/a$。两个缺角合成的面积是 $v^2/a$，所以 $vt=s+v^2/a$。图只示意补形。`,
        ],
        [
          '两种速度分别代入',
          String.raw`按 $t=s/v+v/a$，最高速度为 $30$ 和 $90\,\mathrm{m/s}$ 时每段分别用 $7260$ 和 $2580$ 秒。停车时间抵消，节约 $5(7260-2580)=23400\,\mathrm s$。`,
        ],
      ],
      238
    )
    examFigure(
      'P2022-辽宁-7',
      '物块沿水平桌面滑行一米，一秒后从另一端滑落',
      (i) => {
        if (!i)
          return (
            coast(170) +
            table(114, 36, 299, 66) +
            block(58, 114) +
            dim(36, 54, 299, 54, edge) +
            label(174, 60, '1 m', ink, 16) +
            arrow(96, 93, 176, 93, blue, 2.7) +
            label(136, 84, 'v₀', blue, 15) +
            label(246, 92, '用时 1 s', ink, 14) +
            legend(217, '物块沿桌面中线滑到右端')
          )
        const Y = (v) => 169 - 62 * v
        return (
          grid(55, 45, 231, 124, 38.5, 31) +
          axis(55, 169, 333, 18, '', '') +
          label(48, 18, 'v (m/s)', ink, 14) +
          label(329, 190, 't/s', ink, 14) +
          label(55, 191, '0', ink, 14) +
          label(286, 191, '1', ink, 14) +
          dash(55, Y(1), 286, Y(1), brick, 1.6) +
          dash(286, 45, 286, 169, edge) +
          label(32, Y(1) + 4, '1', brick, 15) +
          (i === 1
            ? l(55, Y(2), 286, Y(0), gray, 2.1, '4 4') +
              l(55, Y(1.6), 286, Y(0.4), blue, 2.7) +
              label(32, Y(2) + 4, '2', ink, 14) +
              bright(170.5, Y(1), brick) +
              label(177, 51, '中点速度 1 m/s', brick, 14)
            : l(55, Y(1.5), 286, Y(0.5), teal, 2.8) +
              label(31, Y(1.5) + 4, '1.5', teal, 14) +
              label(312, Y(0.5) + 5, '0.5', teal, 14) +
              dash(55, Y(0.5), 286, Y(0.5), edge) +
              label(206, 49, '斜率 −1 m/s²', teal, 15)) +
          legend(217, i === 1 ? '虚线恰好在边缘停住，滑落需保留正末速' : '初速取 1.5 m/s 时，末速为 0.5 m/s')
        )
      },
      [
        [
          '先设末速',
          String.raw`平均速度为 $1\,\mathrm{m/s}$，所以 $v_0+v=2\,\mathrm{m/s}$。滑落要求末速 $v>0$，初速小于 $2\,\mathrm{m/s}$，减速的加速度大小也小于 $2\,\mathrm{m/s^2}$。`,
        ],
        [
          '检查可行的一组量',
          String.raw`初速取 $1.5\,\mathrm{m/s}$，末速为 $0.5\,\mathrm{m/s}$。由 $v_0-v=\mu gt$ 得 $\mu=0.10$，可行。一般还需 $\mu<0.20$，排除另两个摩擦因数。`,
        ],
      ],
      232
    )
    examFigure(
      'P2023-上海-10',
      '估计物体在数米长的通道内加速通过数百次的累计用时',
      (i) => {
        if (i === 1)
          return (
            f('M55 168L294 46V168Z', fog) +
            axis(55, 168, 335, 21, 't', 'v') +
            l(55, 168, 294, 46, blue, 2.8) +
            dash(55, 46, 294, 46, edge) +
            dash(294, 46, 294, 168, edge) +
            dash(55, 107, 294, 107, brick, 1.8) +
            bright(174.5, 107, brick) +
            label(175, 33, '末速约 1000 m/s', blue, 14) +
            label(158, 92, '平均约 500 m/s', brick, 14) +
            label(208, 152, '面积约数米', ink, 14) +
            legend(211, '为估数量级，按从静止匀加速处理')
          )
        if (i === 2)
          return (
            rep(3, (j) => {
              const v = [0.01, 1, 5][j],
                w = (260 * v) / 5,
                y = 38 + j * 61
              return (
                label(25, y - 8, ['约一次', '约百次', '约数百次'][j], ink, 14, 'start') +
                label(330, y - 8, ['百分之一秒', '秒级', '数秒'][j], teal, 14, 'end') +
                r(25, y, 260, 10, line) +
                r(25, y, w, 10, teal) +
                bright(25 + w, y + 5, teal, 3)
              )
            }) + legend(213, '一次的时间乘次数，只估数量级')
          )
        return (
          grid(23, 21, 314, 150, 20) +
          rep(2, (j) => panel(34, 75 + 63 * j, 287, 12, 'slate')) +
          block(207, 137, 34, 35, 'azure') +
          arrow(232, 116, 315, 116, blue, 2.5) +
          label(237, 53, '末速约 1000 m/s', blue, 14) +
          dim(35, 172, 320, 172, edge) +
          label(180, 178, '数米', ink, 15) +
          legend(213, '将一次加速过程抽象为直线运动')
        )
      },
      [
        [
          '先估一次',
          String.raw`只需估计数量级。若粗略按从静止匀加速处理，平均速度约为末速度的一半。数米除以每秒几百米，单次约 $10^{-2}\,\mathrm s$。`,
        ],
        [
          '再按次数累加',
          String.raw`$10^{-2}\,\mathrm s$ 乘数百，结果是几秒，最接近 $5\,\mathrm s$。这是数量级估计，不能当作实际测量值。`,
        ],
      ],
      229
    )
    examFigure(
      'P2023-山东-6',
      '公交车匀减速通过 R、S、T，两段路程之比为一比二',
      (i) => {
        if (!i)
          return (
            coast(146) +
            rail(19, 146, 341, 11) +
            bus(155, 146, 1.67) +
            dim(37, 52, 133, 52, edge) +
            dim(133, 52, 325, 52, edge) +
            label(85, 58, 'L', ink, 15) +
            label(229, 58, '2L', ink, 15) +
            label(85, 29, '10 m/s', teal, 15) +
            label(229, 29, '5 m/s', brick, 15) +
            [37, 133, 325].map((x, j) => bright(x, 146, ink) + label(x, 179, 'RST'[j], ink, 15)).join('') +
            legend(215, '上方标的是各段平均速度，公交车持续减速')
          )
        const X = (z) => 49 + 53 * z,
          Y = (v) => 165 - 11 * v
        if (i === 1)
          return (
            rep(2, (j) => {
              const y = j ? 129 : 55,
                x = j ? X(1) : X(0),
                u = j ? X(5) : X(1),
                c = j ? brick : teal
              return (
                dim(x, y, u, y, c) +
                rep(j ? 4 : 1, (n) => panel(x + 53 * n, y + 8, 53, 11, j ? 'clay' : 'jade')) +
                label((x + u) / 2, y - 13, j ? '4τ' : 'τ', c, 15) +
                label(x, y + 42, j ? 'S' : 'R', ink, 14) +
                label(u, y + 42, j ? 'T' : 'S', ink, 14)
              )
            }) +
            label(233, 66, '每格代表相同时间', ink, 14) +
            legend(215, '路程加倍，平均速度减半，时间变成四倍')
          )
        return (
          grid(49, 33, 265, 132, 26.5, 11) +
          axis(49, 165, 339, 16, 't', '') +
          label(49, 17, 'v (m/s)', ink, 14) +
          [0, 1, 5].map((s, j) => label(X(s), 186, 'RST'[j], ink, 14)).join('') +
          l(X(0), Y(11), X(5), Y(1), blue, 2.7) +
          [
            [0.5, 10],
            [3, 5],
            [5, 1],
          ]
            .map(([s, v], j) => {
              const x = X(s),
                y = Y(v),
                c = [teal, brick, ink][j]
              return (
                dash(49, y, x, y, c) +
                dash(x, y, x, 165, c) +
                bright(x, y, c) +
                label(29, y + 4, '' + v, c, 14)
              )
            })
            .join('') +
          label(X(0.5), 186, '½τ', teal, 14) +
          label(X(3), 186, '3τ', brick, 14) +
          label(229, 45, '每 τ 减 2 m/s', ink, 14) +
          legend(216, '平均速度落在各自时间段的中间时刻')
        )
      },
      [
        [
          '用距离除以平均速度',
          String.raw`令 RS 长 $L$，用时 $\tau=L/10$。ST 长 $2L$，用时 $2L/5=4\tau$。到 T 的时刻为 $5\tau$。`,
        ],
        [
          '对准两个时间中点',
          String.raw`匀减速时，$\tau/2$ 和 $3\tau$ 的瞬时速度分别为 $10$ 和 $5\,\mathrm{m/s}$。间隔 $2.5\tau$ 减少 $5\,\mathrm{m/s}$，从 $3\tau$ 到 T 还要减少 $4\,\mathrm{m/s}$，故末速为 $1\,\mathrm{m/s}$。`,
        ],
      ],
      230
    )
    examFigure(
      'P2023-辽宁-13',
      '水陆两栖飞机先汲水滑行，再带水爬升一百米',
      (i) => {
        if (i === 1)
          return (
            f('M48 166L295 42V166Z', fog) +
            axis(48, 166, 333, 19, '', '') +
            label(40, 17, 'v (m/s)', ink, 14) +
            label(325, 188, 't/s', ink, 14) +
            l(48, 166, 295, 42, blue, 2.7) +
            dash(48, 42, 295, 42, edge) +
            dash(295, 42, 295, 166, edge) +
            dash(48, 104, 295, 104, brick, 1.6) +
            label(27, 47, '80', ink, 15) +
            label(27, 109, '40', brick, 15) +
            label(295, 187, '40', ink, 15) +
            label(123, 78, '平均速度', brick, 14) +
            label(213, 147, '1600 m', teal, 15) +
            legend(217, '先用三角形面积求时间，再求斜率')
          )
        if (i === 2)
          return (
            grid(19, 25, 320, 161, 20) +
            rep(2, (j) => {
              const y = j ? 152 : 77,
                w = 51 * (j ? 5 : 3.2)
              return (
                label(31, y - 28, j ? '攀升结束' : '刚离水', ink, 15, 'start') +
                label(326, y - 28, j ? '100 m/s' : '80 m/s', ink, 14, 'end') +
                r(24, y, w, 20, teal) +
                t(24 + w * 0.5, y + 15, j ? '动能 5.0' : '动能 3.2', white, 14) +
                (j ? r(24 + w, y, 51, 20, brick) + t(24 + w + 25.5, y + 15, '1.0', white, 14) : '')
              )
            }) +
            legend(215, '绿色为动能，橙色为重力势能，单位 10⁷ J')
          )
        return (
          coast(168) +
          airliner(77, 147, 0.99) +
          airliner(250, 58, 0.98, -10) +
          dash(141, 161, 250, 75, blue, 2) +
          dim(326, 72, 326, 161, edge) +
          label(299, 123, '100 m', ink, 14) +
          label(91, 103, '80 m/s', blue, 15) +
          label(244, 23, '100 m/s', blue, 15) +
          label(147, 188, '水面滑行 1600 m', ink, 14) +
          legend(218, '攀升阶段只追踪汲取的水')
        )
      },
      [
        [
          '先看水面段',
          String.raw`匀加速滑行的平均速度为 $40\,\mathrm{m/s}$，故 $t=1600/40=40\,\mathrm s$，$a=80/40=2\,\mathrm{m/s^2}$。`,
        ],
        [
          '从离水时开始算增量',
          String.raw`取水面为零势能面。离水时已有动能，攀升时动能增加 $\tfrac12m(100^2-80^2)=1.8\times10^7\,\mathrm J$，势能增加 $mgh=1.0\times10^7\,\mathrm J$，合计 $2.8\times10^7\,\mathrm J$。`,
        ],
      ],
      232
    )
  }

  {
    function opticBench(y, fringe) {
      const lamp =
        panel(22, y - 13, 39, 26, 'slate') +
        r(49, y - 9, 11, 18, sun) +
        r(52, y - 5, 9, 10, ivory) +
        r(36, y + 11, 9, 22, edge)
      const housing = crisp(
        panel(174, y - 22, 102, 44, 'slate') +
          r(175, y - 14, 100, 28, '#224a58') +
          rep(2, (j) => r(180 + j * 85, y + 18, 8, 16, edge))
      )
      return (
        shelf(17, y + 33, 341, 9, 'slate') +
        lamp +
        housing +
        (fringe
          ? rep(
              2,
              (j) =>
                panel(88 + 47 * j, y - 23, 11, 56, 'slate') +
                (j
                  ? r(88 + 47 * j, y - 8, 11, 4, ivory) + r(88 + 47 * j, y + 4, 11, 4, ivory)
                  : r(88, y - 2, 11, 4, ivory))
            ) +
            label(93, y - 29, '单缝', ink, 14) +
            label(140, y - 29, '双缝', ink, 14) +
            panel(274, y - 12, 48, 24, 'slate') +
            o(235, y, 28, '#163540', ink, 2) +
            rep(7, (n) => r(213 + 7 * n, y - 13 - (n % 6 ? 6 : 0), 3, n % 6 ? 38 : 26, '#a0fbce'))
          : panel(299, y - 26, 10, 59, 'sand') +
            r(297, y - 19, 7, 36, ivory) +
            l(62, y, 297, y, honey, 11) +
            dash(62, y, 299, y, brick, 1.7) +
            label(43, y - 22, '调光源', teal, 14) +
            label(224, y - 31, '遮光筒固定', ink, 14) +
            label(305, y - 31, '光屏', ink, 14))
      )
    }
    examFigure(
      'P2024-广东-11',
      '木板与小车、五十分度游标卡尺和双缝干涉的实验',
      (i) => {
        if (i === 2)
          return (
            caliperDetail(88, 41.22, 16.5, 50, 39, 15) +
            label(99, 22, '零线越过 41 mm', teal, 14) +
            arrow(57.63, 169, 57.63, 140, teal, 2) +
            arrow(235.5, 169, 235.5, 115, brick, 2) +
            label(229, 189, '第 11 条对齐', brick, 14) +
            legend(220, '局部放大，游标下方按最小格数标注')
          )
        if (i === 3)
          return opticBench(56, false) + opticBench(162, true) + legend(229, '先照亮光屏，再用测量头观察条纹')
        // The paper is drawn as recorded, increasing intervals towards the left.
        const d = [16.29, 13.43, 10.59, 7.72, 4.88, 2.01]
        const xs = [0, ...d].reduce((a, z) => [...a, (a.at(-1) ?? 26) + 5.6 * z], [])
        if (!i)
          return (
            coast(130) +
            f('M55 97H311V79Z', '#87634b') +
            tapeBench(53, 83, -4, 154, 'jade', 0.98) +
            label(91, 34, '50 Hz', blue, 15) +
            label(268, 24, '打点计时器', ink, 14) +
            label(286, 126, '右端垫高', ink, 14) +
            tapePoints(177, xs, []) +
            legend(225, '相邻计数点之间省略了四个点')
          )
        return (
          legend(25, '顺着纸带从密到疏，按三个间隔一组') +
          tapePoints(87, xs, []) +
          r(xs[0], 93, xs[3] - xs[0], 7, teal) +
          r(xs[3], 93, xs[6] - xs[3], 7, brick) +
          [0, 1]
            .map((j) => {
              const a = xs[3 * j],
                b = xs[3 * j + 3],
                c = j ? brick : teal
              return (
                dim(a, 125, b, 125, c) +
                label((a + b) / 2, 151, j ? '14.61 cm' : '40.31 cm', c, 15) +
                label((a + b) / 2, 180, '3T', c, 14)
              )
            })
            .join('') +
          arrow(308, 45, 250, 45, brick, 2) +
          legend(222, '两个相邻等时段的位移之差为 a(3T)²')
        )
      },
      [
        [
          '合段逐差',
          String.raw`垫高右端，使重力沿板的分量补偿阻力。每五个打点周期取一点，$T=5/50=0.10\,\mathrm s$。把六段合成两段，各用时 $3T$，位移相差约 $0.257\,\mathrm m$，故 $a=0.257/(0.30)^2\approx2.86\,\mathrm{m/s^2}$。`,
        ],
        [
          '对齐游标',
          String.raw`50 分度，每格差 $0.02\,\mathrm{mm}$。主尺读游标零线左侧的整毫米，再加第 11 条对应的小数，$41+11\times0.02=41.22\,\mathrm{mm}=4.122\,\mathrm{cm}$。`,
        ],
        [
          '沿轴调光',
          '遮光筒固定，先调光源让光束沿轴线照亮光屏。撤屏装上单缝、双缝和测量头，调好测量头，再缓慢转动单缝，直到目镜中干涉条纹清晰。',
        ],
      ],
      242
    )
    function skating(x, y, k = 1) {
      return g(
        x,
        y,
        athlete(0, -4, 1, [
          [6, -30],
          [4, -23],
          [-1, -14],
          [-5, -22],
          [-9, -16],
          [12, -19],
          [14, -25],
          [-10, -10],
          [-17, -2],
          [7, -8],
          [4, -2],
        ]) +
          rep(2, (j) =>
            g(j ? 4 : -17, 0, r(-4, -4, 9, 2, ink) + rep(3, (n) => o(-3 + 3 * n, -1.5, 1.4, ink, honey, 0.5)))
          ),
        0,
        k
      )
    }
    examFigure(
      'P2024-广西-13',
      '穿轮滑鞋的同学匀减速滑过等距锥筒',
      (i) => {
        const x = (n) => 40 + 69 * (n - 1)
        if (i === 1) {
          const X = (n) => 50 + 280 * n,
            Y = (v) => 167 - 52 * v
          return (
            grid(50, 37, 252, 130, 28, 26) +
            axis(50, 167, 335, 16, '', '') +
            label(44, 17, 'v (m/s)', ink, 14) +
            label(331, 187, 't/s', ink, 14) +
            l(X(0), Y(2.45), X(0.9), Y(1.55), blue, 2.8) +
            [
              [0.2, 2.25],
              [0.65, 1.8],
            ]
              .map(([s, v], j) => {
                const c = j ? brick : teal
                return (
                  dash(X(s), Y(v), X(s), 167, c) +
                  bright(X(s), Y(v), c) +
                  label(X(s), Y(v) - 17, j ? '1.80' : '2.25', c, 15) +
                  label(X(s), 187, fmt(s), c, 14)
                )
              })
              .join('') +
            dim(X(0.2), 128, X(0.65), 128, edge) +
            label(X(0.425), 134, '0.45 s', ink, 14) +
            [0, 0.4, 0.9].map((z) => label(X(z), 187, fmt(z), ink, 14)).join('') +
            legend(219, '每段平均速度标在对应时间段的中间时刻')
          )
        }
        const stop = x(1 + 2.45 ** 2 / (2 * 0.9))
        return (
          coast(147) +
          lanes(146, 32) +
          skating(i ? stop : x(1) + 9, 144, 2.2) +
          rep(5, (j) => markerCone(x(j + 1), 173, 1.45) + label(x(j + 1), 198, String(j + 1), ink, 14)) +
          (i
            ? dim(x(1), 45, stop, 45, teal) +
              label((x(1) + stop) / 2, 36, '约 3.00 m', teal, 15) +
              dash(stop, 45, stop, 178, brick, 1.8) +
              label(stop + 33, 45, '停', brick, 15) +
              legend(225, '距 1 号，4 号在 2.7 m 处，5 号在 3.6 m 处')
            : rep(
                2,
                (j) =>
                  dim(x(j + 1), 57, x(j + 2), 57, edge) +
                  label(x(j + 1.5), 40, j ? '0.5 s' : '0.4 s', ink, 14)
              ) +
              arrow(111, 104, 199, 104, blue, 2.9) +
              label(260, 111, '向右减速', blue, 14) +
              legend(225, '每两个相邻锥筒间隔 0.9 m'))
        )
      },
      [
        [
          '两段取中点',
          String.raw`$0.9/0.4=2.25$，$0.9/0.5=1.80$，单位均为 $\mathrm{m/s}$。两个中间时刻相隔 $(0.4+0.5)/2=0.45\,\mathrm s$，加速度大小为 $(2.25-1.80)/0.45=1.0\,\mathrm{m/s^2}$。`,
        ],
        [
          '停距从 1 号量起',
          String.raw`从第一段中间时刻倒推 $0.20\,\mathrm s$，过 1 号的速度为 $2.45\,\mathrm{m/s}$。停距 $s=v_1^2/(2|a|)\approx3.00\,\mathrm m$，能再滑过三个间隔，最远经过 4 号。`,
        ],
      ],
      239
    )
    function door(x, y, k) {
      return crisp(
        panel(x, y, k, 117, 'slate') +
          r(x + 5, y + 5, k - 10, 104, '#a0cfd0') +
          r(x + 5, y + 61, k - 10, 11, teal) +
          r(x + 5, y + 63, k - 10, 2, mint) +
          rep(3, (n) => rep(9, (j) => r(x + 15 + n * 11 + j * 2, y + 42 - j * 2, 3, 4, ivory)))
      )
    }
    examFigure(
      'P2024-海南-5',
      '两扇感应门同时向两侧滑开，平移距离各为两米',
      (i) => {
        if (!i)
          return (
            panel(19, 29, 322, 147, 'slate') +
            r(23, 38, 314, 130, edge) +
            rep(
              2,
              (j) =>
                r(25 + j * 233, 43, 77, 119, '#bddfe5') +
                door(102 + 78 * j, 45, 78) +
                dim(j ? 258 : 24, 183, j ? 336 : 102, 183, ink) +
                label(j ? 297 : 63, 189, '2 m', ink, 15)
            ) +
            panel(153, 24, 54, 19, 'slate') +
            r(160, 28, 40, 8, ink) +
            r(171, 30, 15, 3, pale) +
            arrow(124, 102, 43, 102, brick, 3.2) +
            arrow(236, 102, 317, 102, brick, 3.2) +
            legend(217, '从静止开始，4 s 后完全打开并停下')
          )
        return (
          grid(52, 39, 256, 130, 32, 26) +
          f('M52 169L180 39L308 169Z', fog) +
          (i === 2 ? f('M52 169L180 39V169Z', warm) : '') +
          axis(52, 169, 337, 18, '', '') +
          label(46, 17, 'v (m/s)', ink, 14) +
          label(334, 191, 't/s', ink, 14) +
          p('M52 169L180 39L308 169', blue, 2.9) +
          dash(180, 39, 180, 169, edge) +
          [0, 2, 4].map((z) => label(52 + 64 * z, 191, '' + z, ink, 14)).join('') +
          (i === 1
            ? label(179, 139, '面积 2 m', teal, 15) + label(180, 26, '最高速度', blue, 14)
            : dash(52, 39, 180, 39, brick) +
              l(52, 169, 180, 39, brick, 3) +
              label(32, 44, '1', brick, 15) +
              label(113, 73, '1 m/s', brick, 14) +
              dim(52, 149, 180, 149, brick) +
              label(116, 155, '2 s', brick, 14)) +
          legend(219, i === 1 ? '取单扇门的移动方向为正，图线左右对称' : '加速段斜率等于这扇门的加速度')
        )
      },
      [
        [
          '盯住一扇门',
          String.raw`加、减速时速度变化量大小相等，加速度大小也相等，因此各用一半时间。单扇门的位移为 $2\,\mathrm m$，三角形面积满足 $\tfrac12\times4v_{\max}=2$。`,
        ],
        [
          '用单边的斜率',
          String.raw`最高速度为 $1\,\mathrm{m/s}$，从静止到最高速度只用 $2\,\mathrm s$，加速度大小为 $1/2=0.50\,\mathrm{m/s^2}$。`,
        ],
      ],
      233
    )
    examFigure(
      'P2025-北京-16',
      '纸带先连接小车，另一次缠在圆盘边缘研究转动',
      (i) => {
        if (!i || i === 1)
          return (
            table(103, 54, 319) +
            tapeBench(45, 91, 0, 139, 'jade') +
            tapePoints(170, [43, 152, 315], 'ABC', i ? [1] : []) +
            (i
              ? arrow(153, 56, 85, 56, teal, 2.7) +
                label(119, 40, '调平行', teal, 14) +
                label(269, 36, '通电再放车', brick, 14) +
                dim(43, 204, 315, 204, brick) +
                label(179, 210, 'x₂', brick, 15) +
                legend(237, '左端连车，跨过 A 到 C 的总时间是 2T')
              : label(66, 34, '可调滑轮', ink, 14) +
                label(253, 37, '打点计时器', ink, 14) +
                dim(43, 201, 152, 201, edge) +
                label(97, 207, 'x₁', ink, 14) +
                dim(43, 227, 315, 227, edge) +
                label(181, 233, 'x₂', ink, 14))
          )
        if (i === 2) {
          const X = (z) => 36 + 15 * z,
            xs = [0, 3.59, 8, 13.22, 19.24].map(X)
          return (
            legend(24, '圆盘纸带，每隔 0.10 s 取一点') +
            tapePoints(73, xs, 'ABCDE', [1]) +
            [0, 1]
              .map((j) => {
                const a = xs[2 * j],
                  b = xs[2 * j + 2],
                  c = j ? teal : brick
                return (
                  r(a, 80, b - a, 6, c) +
                  dim(a, 114, b, 114, c) +
                  label((a + b) / 2, 137, j ? '11.24 cm' : '8.00 cm', c, 15)
                )
              })
              .join('') +
            dim(X(0), 167, X(19.24), 167, ink) +
            label(180, 173, '19.24 cm', ink, 15) +
            label(179, 209, '两合段的位移相差 3.24 cm', teal, 14) +
            legend(238, '作差时，每个合段的时间都取 0.20 s')
          )
        }
        return (
          legend(23, '打 B 点时，纸带与轮缘的速率相同') +
          o(138, 112, 66, '#7c9ca7', ink, 3) +
          o(138, 112, 60, '#cfe4dd', ink, 2) +
          rep(8, (j) => g(138, 112, panel(-4, -53, 8, 49, 'slate'), j * 45 + 22.5)) +
          wheel(138, 112, 11, 'ochre') +
          l(138, 181, 327, 181, ink, 8) +
          l(138, 181, 327, 181, ivory, 5) +
          ticker(289, 193, 1) +
          arrow(138, 178, 138, 112, brick, 3.2) +
          label(167, 147, 'aₙ', brick, 16) +
          arrow(138, 178, 48, 178, blue, 3.1) +
          label(59, 205, '0.40 m/s', blue, 14) +
          bright(138, 178, ink) +
          label(139, 205, '轮缘', ink, 14) +
          label(275, 93, 'R = 0.10 m', ink, 14) +
          legend(238, '指向圆心的加速度与切向加速度分开算')
        )
      },
      [
        [
          '对准后再放车',
          String.raw`先调滑轮使线与板平行，再通电，最后释放小车，顺序 C、B、A。先打出的点密，左端连车。B 是 AC 的时间中点，故 $v_B=x_2/(2T)$。`,
        ],
        [
          '合并两段求加速度',
          String.raw`在圆盘实验中，$AC=8.00\,\mathrm{cm}$，$CE=(19.24-8.00)\,\mathrm{cm}$。纸带加速度为 $a=(0.1124-0.0800)/0.20^2=0.81\,\mathrm{m/s^2}$。`,
        ],
        [
          '转向还要向心力',
          String.raw`用 AC 段的平均速度得 $v_B=0.0800/0.20=0.40\,\mathrm{m/s}$。纸带无相对滑动时，轮缘各点速率相同，M 点的向心加速度 $a_n=v_B^2/R=1.6\,\mathrm{m/s^2}$。`,
        ],
      ],
      251
    )
  }

  {
    function signpost(x, y, name, k = 1) {
      return g(
        x,
        y,
        crisp(
          panel(-6, -59, 12, 59, 'slate') + panel(-23, -76, 46, 32, 'jade') + r(-19, -72, 38, 23, ivory)
        ) + t(0, -55, name, ink, 15),
        0,
        k
      )
    }
    examFigure(
      'P2025-安徽-4',
      '汽车由甲站到乙站，途中经过加速、匀速与减速三个阶段',
      (i) => {
        if (!i)
          return (
            coast(169) +
            rail(20, 151, 340, 15) +
            signpost(39, 151, '甲') +
            signpost(321, 151, '乙') +
            auto(115, 151, 'ochre', 1.4) +
            arrow(175, 138, 235, 138, blue, 2.7) +
            dim(39, 45, 321, 45, edge) +
            label(180, 51, '8x', ink, 16) +
            dim(39, 188, 74.25, 188, edge) +
            label(57, 194, 'x', teal, 15) +
            label(187, 106, '匀速用时 t', blue, 14) +
            legend(223, '两站车速都为零，加减速的加速度大小相同')
          )
        const x = 40,
          dx = 34.5
        if (i === 1)
          return (
            grid(21, 23, 318, 151, 26.5, 25) +
            dim(x, 58, x + 8 * dx, 58, edge) +
            label(178, 50, '8x', ink, 15) +
            rep(8, (j) => panel(x + j * dx, 86, dx, 29, j === 0 || j === 7 ? 'clay' : 'jade')) +
            [0, 1, 7]
              .map((j, n) => {
                const a = x + j * dx,
                  b = a + (n === 1 ? 6 : 1) * dx,
                  c = n === 1 ? teal : brick
                return dim(a, 138, b, 138, c) + label((a + b) / 2, 163, n === 1 ? '6x' : 'x', c, 15)
              })
              .join('') +
            legend(193, '两端速度变化量大小相同，位移也相等') +
            legend(223, '中间六格为匀速段，所以 vt = 6x', teal)
          )
        return (
          f('M45 162L101 46H269V162Z', fog) +
          f('M45 162L101 46V162ZM269 46V162H325Z', warm) +
          axis(45, 162, 343, 17, '', 'v') +
          dash(101, 46, 101, 162, brick) +
          dash(269, 46, 269, 162, brick) +
          p('M45 162L101 46H269L325 162', blue, 2.6) +
          label(185, 31, 'v = 6x / t', blue, 15) +
          label(79, 144, 'x', brick, 15) +
          label(187, 115, '6x', teal, 15) +
          label(291, 144, 'x', brick, 15) +
          dim(101, 184, 269, 184, teal) +
          label(185, 189, 't', teal, 15) +
          label(325, 189, '时间', ink, 14) +
          legend(223, '第一块三角形的底为 v/a，面积为 v²/(2a)')
        )
      },
      [
        [
          '先分路程',
          String.raw`加、减速两段都是零与速度 $v$ 之间的变化，时间均为 $v/a$，平均速度均为 $v/2$。两端各占 $x$，余下的匀速段满足 $vt=6x$。`,
        ],
        [
          '用峰值连接两式',
          String.raw`加速段 $v^2=2ax$，代入 $v=6x/t$ 得 $36x^2=2axt^2$。两站分开，$x>0$，约掉一个 $x$ 得 $x=at^2/18$。`,
        ],
      ],
      238
    )
    function pulse(x, y, n, k = 1) {
      return g(
        x,
        y,
        rep(n, (j) =>
          g(j * 32, 0, p('M0 0H5L7 -2L9 0H12L14 4L16 -14L18 6L20 0H24L26 -3L29 0H32', brick, 1.9))
        ),
        0,
        k
      )
    }
    examFigure(
      'P2025-广西-3',
      '乘客以脉搏次数估计动车由进站到停稳的位移',
      (i) => {
        if (!i)
          return (
            coast(130) +
            rail(16, 109, 341, 16) +
            metro(94, 108, 1.5) +
            signpost(301, 109, '站') +
            arrow(177, 85, 254, 85, blue, 2.8) +
            label(218, 65, '36 km/h', blue, 15) +
            pulse(39, 174, 8, 1.1) +
            label(70, 146, '60 次/分', brick, 14) +
            legend(211, '减速期间共计 70 次，动车最终停下')
          )
        if (i === 1)
          return (
            grid(18, 17, 325, 149, 16, 17) +
            label(178, 38, '每 60 s 约跳 60 次', ink, 14) +
            pulse(30, 90, 6, 1.56) +
            rep(7, (j) => l(30 + 49.92 * j, 110, 30 + 49.92 * j, 122, edge, 1.5)) +
            l(30, 117, 329.52, 117, edge, 1.5) +
            dim(30, 140, 79.92, 140, brick) +
            label(55, 161, '约 1 s', brick, 14) +
            label(223, 159, '70 次约为 70 s', teal, 15) +
            legend(211, '先把脉搏当作计时器，结果只取近似值')
          )
        return (
          f('M53 42L307 165H53Z', fog) +
          axis(53, 165, 333, 18, '', '') +
          label(46, 17, 'v (m/s)', ink, 14) +
          label(334, 187, 't/s', ink, 14) +
          l(53, 42, 307, 165, blue, 2.8) +
          dash(53, 103.5, 307, 103.5, brick, 1.7) +
          bright(180, 103.5, brick) +
          label(28, 47, '10', blue, 15) +
          label(28, 108, '5', brick, 15) +
          label(52, 186, '0', ink, 14) +
          label(307, 186, '70', ink, 14) +
          label(224, 80, '平均 5 m/s', brick, 15) +
          label(121, 143, '约 350 m', teal, 15) +
          legend(215, '把时速先换成米每秒，再求三角形面积')
        )
      },
      [
        [
          '估计计时尺度',
          String.raw`脉搏频率约为 $60/60=1\,\mathrm{Hz}$。把每次间隔估为 $1\,\mathrm s$，则 70 次对应约 $70\,\mathrm s$。`,
        ],
        [
          '用平均速度估距离',
          String.raw`初速 $36\,\mathrm{km/h}=10\,\mathrm{m/s}$。匀减速到停，平均速度为 $(10+0)/2=5\,\mathrm{m/s}$。距离约为 $5\times70=350\,\mathrm m$。`,
        ],
      ],
      230
    )
    function barrier(x, y) {
      return g(
        x,
        y,
        crisp(
          rep(2, (j) => panel(-28 + j * 48, -43, 9, 43, 'slate')) +
            panel(-34, -41, 68, 26, 'ochre') +
            r(-31, -38, 62, 19, ivory) +
            rep(4, (n) => rep(9, (j) => r(-21 + n * 14 - j, -37 + j * 2, 7, 2, brick))) +
            rep(2, (j) => panel(-30 + j * 48, -52, 12, 14, 'clay'))
        )
      )
    }
    examFigure(
      'P2025-江苏-1',
      '辅助驾驶测试中，汽车检测到障碍后匀减速直至停车',
      (i) => {
        if (!i)
          return (
            coast(156) +
            rail(14, 145, 343, 15) +
            auto(86, 145, 'jade', 1.75) +
            barrier(293, 145) +
            rep(3, (j) => arc(146, 128, 18 + 10 * j, -36, 19, teal, 2)) +
            arrow(71, 79, 189, 79, blue, 3) +
            label(131, 62, '12 m/s', blue, 15) +
            label(291, 66, '障碍物', ink, 14) +
            legend(183, '制动后 2 s 停下') +
            legend(215, '求制动过程中加速度的大小')
          )
        if (i === 1)
          return (
            grid(19, 18, 322, 158, 20, 20) +
            rep(2, (j) => {
              const y = 62 + j * 74
              return (
                auto(70, y + 9, j ? 'slate' : 'jade', 1.25) +
                label(72, y + 33, j ? '2 s' : '0 s', ink, 14) +
                (j
                  ? bright(135, y, blue) + label(174, y + 5, 'v = 0', blue, 15)
                  : arrow(135, y, 310, y, blue, 3) + label(221, y - 11, 'v₀ = 12 m/s', blue, 15))
              )
            }) +
            legend(211, '向右为正，末速减初速得到 −12 m/s')
          )
        return (
          grid(52, 40, 244, 126, 30.5, 21) +
          axis(52, 166, 330, 17, '', '') +
          label(44, 17, 'v (m/s)', ink, 14) +
          label(329, 189, 't/s', ink, 14) +
          l(52, 40, 296, 166, blue, 3) +
          dash(52, 40, 296, 40, edge) +
          arrow(296, 40, 296, 166, brick, 2.6) +
          label(228, 72, '−12 m/s', brick, 15) +
          label(28, 44, '12', ink, 15) +
          label(30, 108, '6', ink, 14) +
          dash(52, 103, 174, 103, teal) +
          dash(174, 103, 174, 166, teal) +
          bright(174, 103, teal) +
          rep(3, (j) => label(52 + j * 122, 188, '' + j, ink, 14)) +
          legend(218, '速度每秒减少 6 m/s，加速度大小取正值')
        )
      },
      [
        [
          '保留速度变化的符号',
          String.raw`选行车方向为正，末速为零。先算 $\Delta v=v-v_0=0-12=-12\,\mathrm{m/s}$，负号表明速度在减小。`,
        ],
        [
          '除以用时再取大小',
          String.raw`图线斜率 $a=\Delta v/\Delta t=-12/2=-6\,\mathrm{m/s^2}$，方向与行车方向相反。题目问大小，所以回答 $6\,\mathrm{m/s^2}$。`,
        ],
      ],
      232
    )
    function gate(x, y, n) {
      return g(
        x,
        y,
        panel(-11, -57, 22, 55, 'slate') +
          panel(-13, -53, 26, 32, 'azure') +
          r(-7, -44, 14, 16, ink) +
          r(-6, -39, 12, 4, sun) +
          r(-12, -14, 24, 7, edge) +
          r(-6, -9, 12, 6, light) +
          label(0, -71, '光电门 ' + n, ink, 14)
      )
    }
    examFigure(
      'P2025-浙江（1月）-14',
      '打点纸带上的计数点与气垫导轨上的两道光电门',
      (i) => {
        if (!i)
          return (
            legend(26, '电火花计时器，打点频率 50 Hz') +
            table(109, 51, 322) +
            tapeBench(44, 97, 0, 166, 'jade') +
            tapePoints(181, [35, 99, 166, 237, 312], ['0', '1', '2', '3', '4']) +
            legend(225, '每五个打点周期选一个计数点')
          )
        if (i === 1) {
          const X = (z) => 40 + (z - 8.9) * 35
          return (
            label(176, 25, '取第 2 至第 4 个计数点', ink, 14) +
            tapePoints(79, [X(8.9), X(12.7), X(16.72)], ['2', '3', '4'], [1]) +
            r(22, 97, 316, 36, '#f6d9a1') +
            rep(89, (j) => {
              const x = X(8.5 + j * 0.1)
              return l(x, 97, x, j % 5 ? 109 : 122, ink, 1.1)
            }) +
            [8.9, 16.72]
              .map((a) => dash(X(a), 84, X(a), 142, teal, 1.9) + label(X(a), 157, a.toFixed(2), teal, 14))
              .join('') +
            label(181, 155, '单位 cm', ink, 14) +
            dim(X(8.9), 185, X(16.72), 185, teal) +
            label(180, 190, '7.82 cm', teal, 15) +
            legend(224, '跨两段求平均，得到点 3 的瞬时速度')
          )
        }
        if (i === 2)
          return (
            coast(159) +
            f('M54 133H305V115Z', '#99704f') +
            tapeBench(50, 121, -4, 167, 'jade', 0.98) +
            label(100, 34, '细线与板平行', teal, 14) +
            arrow(186, 69, 74, 76.83, teal, 2.6) +
            label(260, 39, '靠近计时器', ink, 14) +
            label(243, 152, '补偿阻力', ink, 14) +
            legend(188, '电火花计时器按额定电压使用') +
            legend(224, '先通电，再放车，尽量用足纸带长度')
          )
        if (i === 3)
          return (
            caliperDetail(84, 10, 11, 20, 4) +
            arrow(87, 170, 87, 135, brick, 2.4) +
            label(212, 172, '零线恰好对齐 1 cm', brick, 15) +
            legend(223, '每格差 0.05 mm，读数保留至 0.01 mm')
          )
        return (
          grid(17, 14, 325, 169, 20, 20) +
          panel(39, 130, 298, 25, 'slate') +
          r(43, 135, 286, 4, pale) +
          rep(2, (j) => panel(73 + j * 209, 153, 20, 20, 'slate')) +
          l(31, 116, 284, 116, edge, 1.8) +
          pulley(31, 126, 10) +
          l(21, 126, 21, 169, ink, 1.9) +
          panel(9, 168, 24, 19, 'ochre') +
          gate(87, 130, 2) +
          gate(205, 130, 1) +
          panel(252, 105, 71, 24, 'jade') +
          panel(280, 67, 14, 39, 'slate') +
          dim(280, 47, 294, 47, edge) +
          label(287, 31, 'd', ink, 15) +
          dim(87, 183, 205, 183, edge) +
          label(146, 189, 'x', ink, 15) +
          arrow(250, 79, 223, 79, teal, 2.5) +
          legend(226, '同一遮光条，先过门 1，后过门 2')
        )
      },
      [
        [
          '点 3 的速度',
          String.raw`相邻计数点时间 $T=5/50=0.10\,\mathrm s$。取点 2 与点 4 读数之差，$v_3=(16.72-8.90)\times10^{-2}/(2T)=0.391\,\mathrm{m/s}$。`,
        ],
        [
          '核对装置',
          '补偿阻力的条件中，重力沿板分量和摩擦力都正比于质量，换质量无需重调。图中为电火花计时器，不能按 8 V 交流供电。调滑轮使线平行于板，小车靠近计时器，先通电后释放，选 C、D。',
        ],
        [
          '宽度保留末尾零',
          String.raw`游标 20 格对应主尺 19 毫米，分度值为 $0.05\,\mathrm{mm}$。游标零刻线与主尺 $10\,\mathrm{mm}$ 刻线重合，读 $d=10.00\,\mathrm{mm}$。`,
        ],
        [
          '遮光时间换速度',
          String.raw`薄遮光条通过每道门的平均速度可近似为瞬时速度，即 $v_i\approx d/\Delta t_i$。由 $v_2^2-v_1^2=2ax$，得 $a=\frac{d^2}{2x}\left(\frac{1}{\Delta t_2^2}-\frac{1}{\Delta t_1^2}\right)$。`,
        ],
      ],
      241
    )
  }

  {
    function slidingRow(y, open) {
      const a = open ? 180 : 36
      return (
        panel(23, y - 6, 314, 53, 'slate') +
        rep(2, (j) => r(31, y + j * 20, 298, 19, '#244452') + r(31, y + 7 + j * 20, 298, 5, '#98c3c5')) +
        panel(180, y + 21, 144, 18, 'ochre') +
        panel(a, y + 1, 144, 18, 'jade') +
        rep(3, (j) => r(a + 9 + j * 47, y + 5, 30, 4, ivory)) +
        panel(a + 7, y + 4, 10, 12, 'slate') +
        panel(302, y + 24, 10, 12, 'slate')
      )
    }
    examFigure(
      'P2025-湖北-7',
      '俯视双轨门，拉动一扇门板后撤力，门板滑至另一端',
      (i) => {
        if (!i)
          return (
            dim(36, 24, 324, 24, edge) +
            label(180, 30, 'L', ink, 15) +
            slidingRow(44, false) +
            slidingRow(147, true) +
            arrow(107, 117, 251, 117, teal, 3) +
            label(179, 123, '水平拉动', teal, 14) +
            legend(222, '两扇门板各宽 L/2，移动的门板恰好停在边缘')
          )
        // Time in units of sqrt(L/μg), speed in units of sqrt(Lμg).
        const X = (z) => 48 + 174 * z,
          Y = (v) => 169 - 126 * v
        const T = i === 1 ? 1.5 : 1.25,
          V = 1 / T,
          U = T - V
        return (
          grid(48, 43, 261, 126, 29, 21) +
          axis(48, 169, 335, 16, 't', 'v') +
          f('M48 169L' + X(U) + ' ' + Y(V) + 'L' + X(T) + ' 169Z', fog) +
          l(48, 169, X(U), Y(V), teal, 2.7) +
          l(X(U), Y(V), X(T), 169, blue, 2.9) +
          dash(X(U), Y(V), X(U), 169, edge) +
          (i === 1
            ? label(X(U), 67, '撤力', teal, 14) +
              label(275, 100, '斜率 −μg', blue, 14) +
              label(181, 147, '面积 L/2', ink, 14) +
              label(117, 187, '拉动', teal, 14) +
              label(252, 187, '滑行', blue, 14) +
              legend(222, '总用时 T，峰值速度 v，三角形面积等于位移')
            : dash(48, Y(1), X(1), 169, brick, 2.6, '5 3') +
              label(141, 41, '极限图线', brick, 14) +
              label(279, 97, '斜率不变', blue, 14) +
              dim(48, 190, X(1), 190, brick) +
              label(135, 195, '用时下限', brick, 14) +
              legend(222, '把拉动时间压到趋近零，峰值逼近 μgT'))
        )
      },
      [
        [
          '位移锁定面积',
          String.raw`撤力后只有阻力沿运动方向，减速段斜率为 $-\mu g$。速度图围成三角形，$\tfrac12vT=L/2$，即 $vT=L$。同样的位移，用时越短，峰值就越高。`,
        ],
        [
          '用滑行时间求下限',
          String.raw`滑行时间为 $v/(\mu g)$，短于总用时，故 $L=vT<\mu gT^2$。拉力足够大、拉动时间趋近零时，整个过程趋近匀减速，用时趋近 $\sqrt{L/(\mu g)}$。`,
        ],
      ],
      237
    )
    examFigure(
      'P2025-重庆-3',
      '轻轨和汽车同时向左，汽车从直道 NO 驶入圆弧 OP',
      (i) => {
        if (!i)
          return (
            coast(187) +
            rep(4, (j) => panel(37 + 87 * j, 61, 11, 51, 'slate')) +
            rail(19, 60, 341, 10) +
            metro(288, 60, 1.03) +
            p('M332 122H116A65 65 0 0 0 51 187', edge, 20) +
            p('M332 122H116A65 65 0 0 0 51 187', light, 15) +
            p('M332 122H116A65 65 0 0 0 51 187', white, 1.5, 'none', '5 5') +
            group(auto(0, 0, 'ochre', 1.1), 'transform="translate(287 123) scale(-1 1)"') +
            arrow(205, 37, 132, 37, blue, 2.7) +
            arrow(205, 98, 132, 98, brick, 2.7) +
            label(168, 26, '2v₀', blue, 15) +
            label(168, 87, '2v₀', brick, 15) +
            [
              [288, 60, 'M', 26],
              [288, 122, 'N', 87],
              [116, 122, 'O', 109],
              [51, 187, 'P', 210],
            ]
              .map(([x, y, n, w]) => bright(x, y, ink) + label(x, w, n, ink, 14))
              .join('') +
            dim(116, 153, 288, 153, edge) +
            label(202, 159, 's', ink, 15) +
            legend(229, '列车匀速，汽车先匀减速，再以 v₀ 过弯')
          )
        if (i === 1)
          return (
            grid(55, 42, 248, 126, 31, 21) +
            f('M55 42H303V105Z', warm) +
            f('M55 42L303 105V168H55Z', fog) +
            axis(55, 168, 334, 17, 't', '速率') +
            l(55, 42, 303, 42, blue, 2.7) +
            l(55, 42, 303, 105, brick, 2.7) +
            dash(303, 42, 303, 168, edge) +
            dash(55, 105, 303, 105, edge) +
            label(32, 47, '2v₀', ink, 15) +
            label(34, 109, 'v₀', ink, 15) +
            label(192, 29, '列车', blue, 14) +
            label(230, 110, '汽车', brick, 14) +
            label(145, 145, '汽车路程 s', teal, 15) +
            label(303, 191, '到 O', ink, 14) +
            legend(227, '从出发到汽车到 O，两车运动时间相同')
          )
        return (
          rep(2, (j) => {
            const n = j ? 3 : 4,
              y = j ? 78 : 39
            return (
              label(45, y + 14, j ? '汽车' : '轻轨', j ? teal : blue, 14) +
              rep(n, (k) => panel(73 + 55 * k, y, 55, 19, j ? 'jade' : 'azure')) +
              label(73 + 55 * n + 22, y + 15, j ? 's' : '4s/3', ink, 14)
            )
          }) +
          arc(126, 196, 66, 180, 270, edge, 17) +
          arc(126, 196, 66, 180, 270, light, 12) +
          arrow(126, 130, 50, 130, blue, 2.5) +
          label(72, 119, 'v₀', blue, 15) +
          arrow(126, 130, 126, 196, brick, 2.8) +
          label(149, 169, 'R', ink, 14) +
          bright(126, 130, ink) +
          label(146, 129, 'O', ink, 14) +
          label(243, 166, 'aₙ = v₀² / R', brick, 15) +
          legend(228, '进入圆弧后，用弯道速率求向心加速度')
        )
      },
      [
        [
          '共用一段时间',
          String.raw`只看 NO 段。汽车平均速率为 $(2v_0+v_0)/2=3v_0/2$，所以用时 $t=2s/(3v_0)$。列车在同样时间内一直以 $2v_0$ 行驶。`,
        ],
        [
          '分清两段速度',
          String.raw`列车已走 $2v_0t=4s/3$。进入 OP 后，汽车速率为 $v_0$，向心加速度为 $v_0^2/R$，方向时刻指向圆心。`,
        ],
      ],
      242
    )
    function landing(x, y) {
      return g(
        x,
        y,
        crisp(
          panel(-34, -9, 68, 9, 'slate') +
            r(-30, -7, 60, 2, mint) +
            rep(2, (j) => panel(-32 + j * 55, -18, 9, 14, 'ochre') + r(-29 + j * 55, -16, 3, 6, sun))
        )
      )
    }
    examFigure(
      'P2026-四川-13',
      '无人机返航时先水平匀速、减速，最后竖直降落',
      (i) => {
        if (i === 1)
          return (
            grid(49, 48, 255, 117, 15, 19.5) +
            r(49, 48, 105, 117, fog) +
            f('M154 48L304 165H154Z', warm) +
            axis(49, 165, 336, 17, '', '') +
            label(46, 17, 'v (m/s)', ink, 14) +
            label(333, 186, 't/s', ink, 14) +
            p('M49 48H154L304 165', blue, 2.9) +
            dash(154, 48, 154, 165, brick) +
            label(27, 53, '10', ink, 15) +
            label(100, 119, '70 m', teal, 15) +
            label(204, 139, '50 m', brick, 15) +
            [0, 7, 17].map((s) => label(49 + 15 * s, 186, '' + s, ink, 14)).join('') +
            legend(221, '水平段的末速度为零，减速段平均速度为 5 m/s')
          )
        const x = 75,
          y = 60,
          k = 1.5,
          u = x + 120 * k,
          b = y + 90 * k
        return (
          coast(210) +
          landing(u, b + 8) +
          dim(x, y - 31, u, y - 31, edge) +
          label(165, 35, '120 m', ink, 15) +
          dim(x - 28, y, x - 28, b, edge) +
          label(45, 132, '90 m', ink, 14) +
          l(x, y, u, y, blue, 2.5) +
          l(u, y, u, b, blue, 2.5) +
          dash(x, b, u, b, edge) +
          drone(x, y, 1) +
          (i
            ? arrow(x, y, u, b, brick, 3.1) +
              label(170, 134, '150 m', brick, 16) +
              label(158, 84, '17 s', blue, 14) +
              label(285, 137, '33 s', blue, 14) +
              legend(231, '总位移从返航点直指降落点，总用时 50 s')
            : bright(x + 70 * k, y, ink) +
              drone(u, y, 0.8) +
              dim(x + 70 * k, 91, u, 91, edge) +
              label(218, 97, '50 m', ink, 15) +
              label(120, 99, '10 m/s', blue, 15) +
              label(298, 135, '下降 33 s', blue, 14) +
              legend(231, '最后 50 m 水平距离内匀减速'))
        )
      },
      [
        [
          '分开水平两段',
          String.raw`匀速段用时 $(120-50)/10=7\,\mathrm s$。减速段从 $10\,\mathrm{m/s}$ 降到零，平均速度 $5\,\mathrm{m/s}$，用时 $10\,\mathrm s$，加速度大小为 $1\,\mathrm{m/s^2}$。`,
        ],
        [
          '取首尾连线',
          String.raw`位移大小为 $\sqrt{120^2+90^2}=150\,\mathrm m$。三段共用 $7+10+33=50\,\mathrm s$，平均速度大小为 $150/50=3\,\mathrm{m/s}$。把路程相加再除时间得到的是平均速率。`,
        ],
      ],
      245
    )
    function impactReader(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          panel(-41, -21, 82, 42, 'slate') +
            r(-36, -16, 46, 31, ink) +
            rep(11, (j) => {
              const h = 4 + 20 * Math.exp(-((j - 5.5) ** 2) / 2)
              return r(-35 + 4 * j, 12 - h, 3, h, pale)
            }) +
            panel(14, -15, 20, 14, 'ochre') +
            r(17, -12, 13, 6, sun) +
            rep(2, (j) => wheel(18 + 13 * j, 8, 5, 'jade'))
        ),
        0,
        k
      )
    }
    examFigure(
      'P2026-广东-11',
      '小球冲击发光薄膜，按视频帧与光强估算压缩时间',
      (i) => {
        if (!i)
          return (
            table(193, 15, 343) +
            panel(29, 20, 12, 173, 'slate') +
            panel(29, 17, 158, 13, 'slate') +
            panel(82, 26, 43, 22, 'azure') +
            ball(103, 58, 10, 'slate') +
            l(103, 72, 103, 147, gray, 1.7, '3 5') +
            arrow(124, 79, 124, 133, blue, 2.3) +
            rep(2, (j) => panel(51 + 91 * j, 151, 15, 42, 'slate')) +
            panel(61, 144, 87, 9, 'jade') +
            panel(95, 167, 16, 14, 'slate') +
            p('M103 181V186H213V170H246', edge, 3) +
            impactReader(284, 170) +
            label(166, 53, '电磁铁', ink, 14) +
            label(193, 96, '30.0 g', ink, 15) +
            label(181, 144, '薄膜', teal, 14) +
            label(284, 134, '光谱仪', ink, 14) +
            legend(228, '相邻帧间隔 0.02 s，光强峰值 158 a.u.')
          )
        if (i === 1) {
          const Y = (z) => 49 + 11 * (26.26 - z)
          return (
            panel(32, Y(13.34), 111, 10, 'jade') +
            [26.26, 20, 13.34]
              .map(
                (z, j) =>
                  ball(92, Y(z) - 11, 11, 'slate') +
                  label(60, Y(z) - 6, 'ABC'[j], ink, 15) +
                  dash(75, Y(z), 145, Y(z), edge)
              )
              .join('') +
            [
              [26.26, 20],
              [20, 13.34],
            ]
              .map(
                ([a, b], j) =>
                  dim(134, Y(a), 134, Y(b), edge) +
                  label(153, (Y(a) + Y(b)) / 2 + 4, j ? 's₂' : 's₁', ink, 15)
              )
              .join('') +
            [26.26, 20]
              .map((z, j) => {
                const y = j ? 155 : 57
                return (
                  r(251, y - 45, 80, 91, '#f6d9a1') +
                  rep(11, (n) => {
                    const reading = (j ? 205 : 268) - n,
                      ty = y + (z - reading / 10) * 80
                    return (
                      l(251, ty, reading % 5 ? 265 : 278, ty, ink, 1.35) +
                      (reading % 5 ? '' : label(302, ty + 5, (reading / 10).toFixed(1), ink, 14))
                    )
                  }) +
                  l(218, y, 275, y, brick, 2) +
                  label(211, y + 5, z.toFixed(2), brick, 14) +
                  label(211, y - 15, j ? 'B' : 'A', ink, 14)
                )
              })
              .join('') +
            legend(229, '都读球的下沿，两次刻度之差为 6.26 cm')
          )
        }
        if (i === 2)
          return (
            grid(58, 39, 242, 133, 22, 19) +
            axis(58, 172, 332, 17, 't', 'v') +
            r(53, 151, 10, 15, '#f8fcf7') +
            p('M58 149V153L53 156L63 160L58 163V167', ink, 1.7) +
            l(58, 145, 300, 57, blue, 2.7) +
            rep(
              3,
              (j) =>
                bright(58 + j * 121, 145 - j * 44, j === 2 ? brick : blue) +
                label(58 + j * 121, 193, 'ABC'[j], ink, 15) +
                dash(58 + j * 121, 145 - j * 44, 58 + j * 121, 172, edge)
            ) +
            label(178, 86, '3.23 m/s', blue, 14) +
            label(275, 39, '3.43 m/s', brick, 14) +
            dash(179, 101, 300, 101, brick) +
            arrow(300, 101, 300, 57, brick, 2.6) +
            label(254, 127, '增加 0.20 m/s', brick, 14) +
            legend(229, '先用 AC 求 B 的速度，再推进一个周期')
          )
        const X = (n) => 54 + 6 * (n - 140),
          Y = (n) => 170 - 4.4 * (n - 90)
        return (
          grid(54, 38, 240, 132, 12, 8.8) +
          axis(54, 170, 337, 20, '', '') +
          label(45, 18, 'F/N', ink, 14) +
          label(317, 211, 'Iₚ (a.u.)', ink, 14) +
          [90, 100, 110, 120].map((z) => label(31, Y(z) + 4, '' + z, z === 100 ? brick : ink, 14)).join('') +
          [140, 150, 158, 170, 180]
            .map((z) => label(X(z), 191, '' + z, z === 158 ? brick : ink, 14))
            .join('') +
          l(X(140), Y(91), X(180), Y(111), blue, 2.5) +
          dash(X(158), 170, X(158), Y(100), brick, 2) +
          dash(54, Y(100), X(158), Y(100), brick, 2) +
          bright(X(158), Y(100), brick) +
          label(155, 63, '峰值 100 N', brick, 15) +
          legend(232, '按题给估算式，压缩时间约 2.06 ms')
        )
      },
      [
        [
          '同一位置读尺',
          String.raw`看球的下沿，A、B 的读数分别约为 $26.26$ 和 $20.00\,\mathrm{cm}$，故 $s_1=6.26\,\mathrm{cm}$。已知 $s_2=6.66\,\mathrm{cm}$，两段用时相等。`,
        ],
        [
          '由中点推到末端',
          String.raw`$v_1=(s_1+s_2)/(2T)=3.23\,\mathrm{m/s}$。由 $s_2-s_1=gT^2$，一个周期增速 $(s_2-s_1)/T=0.20\,\mathrm{m/s}$。所以 $v_2=(3s_2-s_1)/(2T)=3.43\,\mathrm{m/s}$。图中仅放大速度变化。`,
        ],
        [
          '从光强读冲击力',
          String.raw`沿 $I_p=158$ 向上读标定线，得峰值 $F\approx100\,\mathrm N$。按题给模型，压缩阶段以 $F/2$ 近似平均力，忽略重力冲量，有 $t\approx 2mv_2/F=2.06\times10^{-3}\,\mathrm s$。`,
        ],
      ],
      247
    )
  }

  {
    function mountain(y) {
      return g(
        0,
        y,
        crisp(
          rep(14, (j) => {
            const a = 99 + 5 * j,
              b = 264 - 4 * j
            return r(a, -49 - j * 5, b - a, 6, j < 5 ? '#729b85' : j < 10 ? '#598578' : '#3a6c67')
          }) +
            panel(88, -53, 186, 53, 'slate') +
            r(93, -47, 176, 47, '#234558') +
            rep(5, (j) => r(105 + 36 * j, -43, 11, 3, sun))
        )
      )
    }
    function trainSpot(x, y) {
      return (
        metro(x, y, 1.14) +
        r(x - 5, y - 23, 10, 11, brick) +
        r(x - 3, y - 21, 6, 5, sun) +
        bright(x, y - 17, brick, 4)
      )
    }
    examFigure(
      'P2026-贵州-1',
      '乘客用手机记录自己随车进入和离开隧道的时刻',
      (i) => {
        if (!i)
          return (
            coast(160) +
            rail(13, 148, 345, 13) +
            mountain(148) +
            trainSpot(93, 148) +
            trainSpot(269, 148) +
            label(60, 59, '60 m/s', blue, 15) +
            label(296, 59, '50 m/s', blue, 15) +
            dim(93, 178, 269, 178, edge) +
            label(181, 184, '200 s', ink, 15) +
            legend(217, '橙色窗格标记乘客所在的座位')
          )
        if (i === 1)
          return (
            rep(2, (j) => {
              const y = j ? 164 : 75,
                x = j ? 269 : 93
              return (
                rail(23, y, 336, 12) +
                panel(86, y - 49, 190, 47, 'slate') +
                r(93, y - 44, 176, 45, '#234558') +
                trainSpot(x, y) +
                dash(93, y - 60, 93, y + 16, brick, 1.6) +
                dash(269, y - 60, 269, y + 16, brick, 1.6) +
                label(j ? 48 : 309, y - 21, j ? '出洞' : '入洞', ink, 14)
              )
            }) +
            dim(93, 192, 269, 192, brick) +
            label(180, 197, '座位的位移', brick, 14) +
            legend(225, '同一座位从入口到出口，位移等于隧道长')
          )
        return (
          f('M50 43L301 64V169H50Z', fog) +
          axis(50, 169, 334, 18, '', '') +
          label(43, 17, 'v (m/s)', ink, 14) +
          label(332, 190, 't/s', ink, 14) +
          p('M50 43L301 64', blue, 2.8) +
          dash(301, 64, 301, 169, edge) +
          dash(50, 53.5, 301, 53.5, brick, 1.7) +
          bright(175.5, 53.5, brick) +
          label(29, 48, '60', ink, 14) +
          label(29, 70, '50', ink, 14) +
          dash(50, 64, 301, 64, edge) +
          label(178, 98, '平均速度 55 m/s', teal, 15) +
          label(178, 135, '11000 m', teal, 16) +
          label(50, 193, '0', ink, 14) +
          label(294, 193, '200', ink, 14) +
          legend(224, '匀减速，图线下方的梯形面积就是位移')
        )
      },
      [
        [
          '跟踪同一座位',
          '计时从乘客进隧道开始，到乘客出隧道结束。两次计时对应同一个座位，它的位移正好是隧道长，因此无需引入列车长度。',
        ],
        [
          '求梯形面积',
          String.raw`匀减速时，乘客相对地面的平均速度为 $(60+50)/2=55\,\mathrm{m/s}$。隧道长约为 $55\times200=11000\,\mathrm m=11\,\mathrm{km}$。`,
        ],
      ],
      239
    )
    function trafficLight(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          panel(-4, -60, 8, 60, 'slate') +
            panel(-14, -87, 28, 50, 'slate') +
            r(-10, -83, 20, 42, ink) +
            wheel(0, -72, 8, 'clay') +
            wheel(0, -52, 8, 'jade') +
            r(-4, -77, 8, 9, orange) +
            r(-4, -57, 8, 9, mint)
        ),
        0,
        k
      )
    }
    examFigure(
      'P2026-重庆-14',
      '汽车从静止加速后以十五米每秒匀速，通过相邻的三个路口',
      (i) => {
        if (!i)
          return (
            coast(149) +
            rail(19, 143, 341, 13) +
            rep(3, (j) => {
              const x = 43 + 137 * j
              return (
                trafficLight(x, 143, 0.94) +
                label(x, 28, [0, 30, 90][j] + ' s', teal, 15) +
                label(x, 178, 'ABC'[j], ink, 15)
              )
            }) +
            auto(100, 143, 'azure', 1.02) +
            rep(
              2,
              (j) =>
                dim(43 + j * 137, 191, 180 + j * 137, 191, edge) + label(111 + j * 137, 197, '600 m', ink, 14)
            ) +
            legend(228, '上方标出题设给定的各路口绿灯开启时刻')
          )
        if (i === 1)
          return (
            grid(55, 40, 250, 126, 25, 21) +
            f('M55 40H155L55 166Z', warm) +
            f('M55 166L155 40H305V166Z', fog) +
            axis(55, 166, 337, 18, '', '') +
            label(45, 17, 'v (m/s)', ink, 14) +
            label(332, 186, 't/s', ink, 14) +
            p('M55 166L155 40H305', blue, 2.7) +
            dash(155, 40, 155, 166, edge) +
            dash(305, 40, 305, 166, edge) +
            label(30, 46, '15', ink, 14) +
            dash(55, 103, 155, 103, brick) +
            label(31, 108, '7.5', ink, 14) +
            label(84, 65, '少走', brick, 14) +
            label(133, 146, '150 m', teal, 14) +
            label(229, 113, '450 m', teal, 15) +
            [0, 20, 50].map((z) => label(55 + z * 5, 187, '' + z, ink, 14)).join('') +
            legend(228, '50 s 通过 B，橙色缺角和加速段面积相等')
          )
        if (i === 2)
          return (
            grid(53, 41, 265, 126, 26.5, 21) +
            f('M53 41H159L53 167Z', warm) +
            f('M53 167L159 41H318V167Z', fog) +
            axis(53, 167, 340, 19, '', '') +
            label(45, 18, 'v (m/s)', ink, 14) +
            label(339, 191, 't', ink, 14) +
            p('M53 167L159 41H318', blue, 2.7) +
            dash(159, 41, 159, 167, edge) +
            dash(318, 41, 318, 167, edge) +
            label(32, 46, '15', ink, 14) +
            label(237, 109, '1200 m', teal, 15) +
            label(159, 189, '15/a', ink, 14) +
            label(304, 189, '到 C', teal, 14) +
            label(233, 27, '缺角面积 225/(2a)', brick, 14) +
            legend(228, '以 15 m/s 走完全程只需 80 s，起步多用 7.5/a 秒')
          )
        const X = (t) => 46 + 2.4 * t
        return (
          legend(25, '对照两个路口的通过时刻') +
          rep(2, (j) => {
            const y = j ? 135 : 66,
              s = j ? 90 : 30,
              end = s + 30,
              u = j ? 90 : 50
            return (
              label(25, y + 13, j ? 'C' : 'B', ink, 15) +
              r(X(0), y, 288, 16, line) +
              r(X(s), y, 72, 16, teal) +
              dim(X(u), y - 8, X(u + 10), y - 8, brick) +
              [s, end, u, u + 10]
                .filter((v, n, a) => a.indexOf(v) === n)
                .map((v) => label(X(v), j && v === 100 ? y - 16 : y + 37, '' + v, ink, 14))
                .join('') +
              label(j ? 140 : 240, y - 1, j ? '90 至 100 s' : '50 至 60 s', brick, 14)
            )
          }) +
          legend(202, '绿色标出相关的绿灯时段，橙线为通过时段') +
          legend(231, '起步越慢，通过两个路口的时刻都越晚')
        )
      },
      [
        [
          '先看 50 s 到 B',
          String.raw`加速段平均速度为 $7.5\,\mathrm{m/s}$。若全程匀速，$50\,\mathrm s$ 可走 $750\,\mathrm m$。实际少走 $150\,\mathrm m$，这块三角形恰与加速段面积相等，故加速位移 $150\,\mathrm m$，用时 $20\,\mathrm s$。`,
        ],
        [
          '改用到 C 的时间',
          String.raw`加速时间 $15/a$，比全程匀速少走 $225/(2a)$ 米。故 $t_C=80+7.5/a$。由 $90\le t_C\le100$ 得 $10\le7.5/a\le20$，所以 $0.375\le a\le0.75$，单位 $\mathrm{m/s^2}$。`,
        ],
        [
          '回查 B 路口',
          String.raw`加速位移最大为 $225/(2\times0.375)=300\,\mathrm m$，到 B 前已匀速。B、C 两路口相隔 $600/15=40\,\mathrm s$，故 $50\,\mathrm s\le t_B\le60\,\mathrm s$。按题中理想化模型，最迟到 B 恰在绿灯结束时。`,
        ],
      ],
      246
    )
    examFigure(
      'P2026-陕晋青宁-11',
      '测量打点纸带上 P 的速度，再联系 Q 求平均加速度',
      (i) => {
        const xs = [49, 64, 83, 105, 125, 148, 171, 195, 223, 263, 303, 342, 382, 421, 461, 501].map(
          (a) => 29 + 0.66 * (a - 49)
        )
        const names = xs.map((_, j) => (j === 4 ? 'P' : j === 14 ? 'Q' : ''))
        if (!i)
          return (
            table(101, 23, 337) +
            ticker(132, 99, 1.9) +
            r(170, 70, 142, 10, edge) +
            r(170, 72, 142, 6, ivory) +
            r(37, 70, 59, 10, edge) +
            r(37, 72, 59, 6, ivory) +
            label(244, 45, '50 Hz', blue, 15) +
            tapePoints(166, xs, names) +
            legend(217, '按打点先后，从左到右标出 P、Q')
          )
        if (i === 1) {
          const X = (z) => 48 + 132 * (z - 2)
          return (
            legend(24, '先打点，待稳定后再拉动纸带') +
            tapePoints(75, [X(2.4), X(2.98), X(3.62)], ['', 'P', ''], [1]) +
            r(26, 92, 306, 52, '#f7dba3') +
            rep(23, (j) => {
              const x = X(1.9 + j * 0.1)
              return l(x, 92, x, j % 5 === 1 ? 121 : 107, ink, 1.35)
            }) +
            rep(3, (j) => label(X(2 + j), 137, '' + (2 + j), ink, 14)) +
            [2.4, 3.62]
              .map((z) => dash(X(z), 79, X(z), 149, teal, 1.7) + label(X(z), 169, z.toFixed(2), teal, 15))
              .join('') +
            label(177, 169, 'cm', ink, 14) +
            dim(X(2.4), 190, X(3.62), 190, edge) +
            label(179, 196, '2T', ink, 14) +
            legend(225, '两侧点间的 1.22 cm 跨过两个打点间隔')
          )
        }
        return (
          tapePoints(65, xs, names, [4, 14]) +
          dim(xs[4], 106, xs[14], 106, teal) +
          label(183, 112, '10T = 0.20 s', teal, 15) +
          label(54, 151, 'P', ink, 15) +
          label(54, 188, 'Q', ink, 15) +
          rep(2, (j) => {
            const y = 146 + j * 37,
              v = j ? 0.56 : 0.305,
              u = 78 + 235 * v
            return arrow(78, y, u, y, blue, 2.8) + label(u + 51, y + 5, v.toFixed(3) + ' m/s', blue, 14)
          }) +
          legend(225, '平均加速度看两端的速度差和中间的总时间')
        )
      },
      [
        [
          '跨过 P 取两点',
          String.raw`先通电再拉动，选 B。$T=1/50=0.02\,\mathrm s$。左右邻点约为 $2.40$ 和 $3.62\,\mathrm{cm}$。用两点间平均速度估计 $v_P=0.0122/(2T)=0.305\,\mathrm{m/s}$。`,
        ],
        [
          '数间隔再求变化率',
          String.raw`从 P 到 Q 数出十个间隔，历时 $10T=0.20\,\mathrm s$。平均加速度为 $(0.560-0.305)/0.20\approx1.28\,\mathrm{m/s^2}$，保留三位有效数字。`,
        ],
      ],
      240
    )
  }

  {
    examFigure(
      'P2024-北京-2',
      '汽车匀速行驶后开始制动，用两秒匀减速至停下',
      (i) => {
        if (!i)
          return (
            coast(156) +
            rail(14, 146, 346, 13) +
            auto(84, 146, 'clay', 1.56) +
            auto(285, 146, 'clay', 1.56) +
            arrow(60, 80, 154, 80, blue, 3) +
            label(110, 62, '10 m/s', blue, 15) +
            scaleFace(193, 122, 20, 12) +
            label(285, 73, '停', brick, 15) +
            dim(84, 181, 285, 181, edge) +
            label(184, 187, '制动距离', ink, 14) +
            legend(219, '从开始制动到车辆停稳，用时 2 s')
          )
        if (i === 1)
          return (
            grid(51, 42, 246, 126, 20.5, 21) +
            f('M51 42L297 168H51Z', fog) +
            axis(51, 168, 334, 17, '', '') +
            label(45, 17, 'v (m/s)', ink, 14) +
            label(334, 188, 't/s', ink, 14) +
            l(51, 42, 297, 168, blue, 2.8) +
            dash(51, 105, 297, 105, brick, 1.7) +
            bright(174, 105, brick) +
            dash(174, 105, 174, 168, brick) +
            label(27, 47, '10', blue, 15) +
            label(29, 110, '5', brick, 15) +
            [0, 1, 2].map((z) => label(51 + 123 * z, 190, '' + z, ink, 14)).join('') +
            label(227, 87, '平均 5 m/s', brick, 15) +
            legend(221, '只画制动后两秒，末速度为零')
          )
        return (
          legend(26, '将制动距离按每秒分开核对') +
          rail(18, 130, 342, 11) +
          [
            [0, 0],
            [1, 7.5],
            [2, 10],
          ]
            .map(([s, z]) => {
              const x = 48 + 25.5 * z
              return auto(x, 130, 'clay', 0.83) + dash(x, 133, x, 167, edge) + label(x, 94, s + ' s', ink, 14)
            })
            .join('') +
          rep(2, (j) => {
            const a = j ? 239.25 : 48,
              b = j ? 303 : 239.25,
              c = j ? brick : teal
            return dim(a, 170, b, 170, c) + label((a + b) / 2, 193, j ? '2.5 m' : '7.5 m', c, 15)
          }) +
          legend(223, '越刹越慢，两秒合计走 10 m')
        )
      },
      [
        [
          '从踩下制动开始',
          String.raw`制动前的匀速路程不计入。匀减速到停，速度图是三角形，平均速度为 $(10+0)/2=5\,\mathrm{m/s}$。`,
        ],
        [
          '按两秒核对',
          String.raw`制动距离 $s=\bar vt=5\times2=10\,\mathrm m$。第一秒从 10 降到 5，走 $7.5\,\mathrm m$。第二秒从 5 降到 0，走 $2.5\,\mathrm m$，合计也为 $10\,\mathrm m$。`,
        ],
      ],
      239
    )
    examFigure(
      'P2026-北京-4',
      '水平直道刹车测试，已知车辆质量、合力与初速度',
      (i) => {
        if (!i)
          return (
            coast(154) +
            rail(16, 144, 344, 12) +
            auto(130, 144, 'azure', 2.28) +
            markerCone(42, 153, 1.36) +
            markerCone(313, 153, 1.36) +
            arrow(144, 68, 262, 68, blue, 2.9) +
            label(206, 51, '30 m/s', blue, 15) +
            label(118, 181, '质量 2.0 × 10³ kg', ink, 15) +
            legend(217, '刹车过程中合力大小为 2.0 × 10⁴ N')
          )
        if (i === 1)
          return (
            rail(27, 125, 334, 14) +
            auto(186, 125, 'azure', 1.95) +
            arrow(183, 93, 59, 93, brick, 3.5) +
            label(99, 72, '合力', brick, 15) +
            arrow(201, 61, 309, 61, blue, 3) +
            label(252, 42, '行驶方向', blue, 14) +
            arrow(184, 171, 60, 171, brick, 3) +
            label(253, 176, 'a = −10 m/s²', brick, 15) +
            legend(219, '取行驶方向为正，合力和加速度都指向后方')
          )
        return (
          grid(52, 40, 246, 126, 27.333, 21) +
          axis(52, 166, 335, 17, '', '') +
          label(66, 17, 'v² (m²/s²)', ink, 14) +
          label(330, 189, 'x/m', ink, 14) +
          l(52, 40, 298, 166, blue, 2.9) +
          dash(52, 40, 298, 40, edge) +
          dash(298, 40, 298, 166, edge) +
          label(27, 45, '900', ink, 14) +
          label(52, 189, '0', ink, 14) +
          label(296, 189, '45', teal, 15) +
          label(182, 68, '斜率 2a', brick, 15) +
          label(140, 143, 'v² = 900 − 20x', blue, 14) +
          bright(298, 166, teal) +
          legend(219, '纵轴取速度的平方，横截距为停车距离')
        )
      },
      [
        [
          '先由合力求加速度',
          String.raw`合力使车减速。取行驶方向为正，$a=-F/m=-10\,\mathrm{m/s^2}$。给的是合力大小，可直接用牛顿第二定律。`,
        ],
        [
          '速度平方随位移变化',
          String.raw`未知时间，直接用 $v^2=v_0^2+2ax$。停车时 $v=0$，得到 $0=30^2-20x$，所以 $x=45\,\mathrm m$。`,
        ],
      ],
      234
    )
    examFigure(
      'P2026-河南-10',
      '飞行器同向调整间距，每两秒记录一次两机间距',
      (i) => {
        const ds = [281, 294, 297, 290, 273, 248, 227, 212, 203, 200, 200]
        const x = (j) => 39 + j * 27.5,
          y = (v) => 181 - (v - 200) * 0.65
        if (!i)
          return (
            coast(98) +
            drone(77, 64, 0.94) +
            drone(241, 64, 0.94) +
            arrow(65, 32, 121, 32, blue, 2.7) +
            arrow(231, 32, 287, 32, blue, 2.7) +
            label(159, 91, '两机同向', ink, 14) +
            dim(119, 65, 198, 65, edge) +
            label(159, 70, '间距', ink, 14) +
            ds
              .map(
                (v, j) =>
                  dot(x(j), y(v), 3.7, blue) +
                  l(x(j), 186, x(j), 192, edge, 1.5) +
                  (j % 2 ? '' : label(x(j), 210, '' + 2 * j, ink, 14))
              )
              .join('') +
            label(x(0), y(281) - 11, '281', ink, 14) +
            label(x(2), y(297) - 11, '297', ink, 14) +
            label(x(5), y(248) - 11, '248', ink, 14) +
            label(x(9), y(200) - 11, '200', ink, 14) +
            legend(237, '横向为时间（s），点的高度表示间距（m）')
          )
        if (i === 1)
          return (
            legend(24, '相邻两次间距作差，时间跨度都是 2 s') +
            rep(2, (j) => {
              const yy = j ? 142 : 53,
                c = j ? teal : blue
              return (
                label(55, yy + 19, j ? '10–18 s' : '0–8 s', c, 14) +
                rep(4, (n) => {
                  const a = ds[n + 1 + 5 * j] - ds[n + 5 * j],
                    u = 100 + 58 * n
                  return (
                    panel(u, yy, 54, 29, j ? 'jade' : 'azure') + label(u + 27, yy + 20, signed(a), ink, 15)
                  )
                }) +
                label(214, yy + 56, j ? '依次多 6 m' : '依次少 10 m', c, 15)
              )
            }) +
            legend(237, '间距的二阶差分除以 (2 s)²，得到相对加速度')
          )
        const X = (z) => 53 + 13.3 * z,
          Y = (v) => 93 - 5.4 * v
        if (i === 2)
          return (
            grid(53, 39, 266, 135, 26.6, 27) +
            axis(53, 93, 339, 17, '', '', 184) +
            label(49, 17, 'u (m/s)', ink, 14) +
            label(334, 81, 't/s', ink, 14) +
            l(X(0), Y(9), X(9), Y(-13.5), blue, 2.7) +
            l(X(9), Y(-13.5), X(18), Y(0), teal, 2.7) +
            l(X(18), Y(0), X(20), Y(0), teal, 3) +
            [
              [6, -6],
              [9, -13.5],
              [12, -9],
              [18, 0],
            ]
              .map(([s, v], j) => {
                const u = X(s),
                  w = Y(v),
                  c = j === 1 ? brick : j ? teal : blue
                return dash(u, 93, u, w, c) + bright(u, w, c) + label(u, 82, '' + s, c, 14)
              })
              .join('') +
            dash(53, Y(-13.5), X(9), Y(-13.5), brick) +
            label(27, Y(-13.5) + 5, '−13.5', brick, 14) +
            label(33, Y(9) + 4, '9', blue, 14) +
            label(106, 145, '−6', blue, 14) +
            label(233, 157, '−9', teal, 14) +
            legend(205, 'u 表示间距变化率，最低点在 9 s') +
            legend(237, '最大相对速率取 |u| 的最大值')
          )
        return (
          f('M51 96V37L185 96Z', fog) +
          f('M185 96L312 152V96Z', warm) +
          axis(51, 96, 337, 19, '', '', 169) +
          label(46, 17, 'u (m/s)', ink, 14) +
          label(329, 82, 't/s', ink, 14) +
          p('M51 37L185 96L312 152', blue, 2.8) +
          label(30, 42, '9', teal, 14) +
          label(185, 118, '3.6', ink, 14) +
          label(310, 83, '7', ink, 14) +
          label(107, 83, '增加', teal, 14) +
          label(267, 117, '减少', brick, 14) +
          dash(312, 96, 312, 152, brick) +
          label(280, 167, '−8.5', brick, 14) +
          legend(202, '前 7 s，间距净增加 1.75 m') +
          legend(237, '原来相距 281 m，此时相距 282.75 m')
        )
      },
      [
        [
          '用间距作两次差',
          String.raw`取 $s$ 为两机间距，$u$ 为间距变化率。前段二阶差分为 $-10\,\mathrm m$，后段为 $6\,\mathrm m$，除以 $2^2$ 得两段相对加速度为 $-2.5$ 和 $1.5\,\mathrm{m/s^2}$。M 匀速、N 先加速，前段差分为负，说明 N 在后。N 的加速度大小为 $2.5\,\mathrm{m/s^2}$。`,
        ],
        [
          '延长两段直线',
          String.raw`用 4 至 8 秒、10 至 14 秒的平均值，得 $u_6=-6$、$u_{12}=-9$，单位均为 $\mathrm{m/s}$。令 $-6-2.5(t-6)=-9+1.5(t-12)$，解得 $t=9\,\mathrm s$。此时 N 最快，$u=-13.5\,\mathrm{m/s}$，相对速率最大。`,
        ],
        [
          '复查第 7 秒末',
          String.raw`倒推 $u_0=-6+2.5\times6=9\,\mathrm{m/s}$。前 7 秒间距变化 $9\times7-\tfrac12\times2.5\times7^2=1.75\,\mathrm m$。此时间距 $282.75\,\mathrm m$，故选 C、D。`,
        ],
      ],
      251
    )
    function louge(x, y, a, k = 1) {
      return g(
        x,
        y,
        athlete(0, -4, 1, [
          [8, -23],
          [6, -16],
          [2, -6],
          [3, -13],
          [-4, -9],
          [2, -13],
          [-5, -10],
          [-6, -10],
          [-15, -2],
          [-8, -11],
          [-13, -2],
        ]) + crisp(panel(-20, -6, 37, 6, 'ochre') + r(-23, -9, 6, 6, brick)),
        a,
        k
      )
    }
    examFigure(
      'P2026-陕晋青宁-14',
      '两名游客先后沿斜滑道下行，再进入水平滑道',
      (i) => {
        const a = (Math.asin(1 / 3) * 180) / Math.PI
        if (!i)
          return (
            coast(185) +
            f('M20 147H139L335 77.7V166H20Z', '#c19566') +
            p('M20 147H139L335 77.7', ink, 4) +
            louge(238, 112, -a, 1.6) +
            dash(139, 147, 319, 147, edge) +
            arc(139, 147, 65, 360 - a, 360, edge) +
            label(221, 140, 'θ', ink, 15) +
            [
              [310, 86.54],
              [139, 147],
              [29, 147],
            ]
              .map(([u, v], j) => bright(u, v, ink) + label(u, v + 27, 'ABC'[j], ink, 15))
              .join('') +
            label(212, 46, 'AB 长 36 m', ink, 15) +
            label(74, 123, 'μ₂ = 0.10', ink, 14) +
            legend(200, '甲从 A 静止下滑，6 s 到 B') +
            legend(231, '此时乙以 5 m/s 从 A 开始下滑')
          )
        if (i === 1)
          return (
            p('M21 172L339 59.57', ink, 4) +
            louge(192, 111.54, -a, 2.1) +
            arrow(181, 100, 87, 133.23, teal, 3) +
            label(95, 106, 'mg sin θ', teal, 15) +
            arrow(214, 105, 251.6, 91.71, brick, 3) +
            label(225, 70, '阻力', brick, 14) +
            label(110, 32, '沿坡方向受力', blue, 14) +
            label(225, 165, 'a = 2 m/s²', teal, 15) +
            legend(205, '垂直于斜面方向平衡，N = mg cos θ') +
            legend(235, '沿斜面向下，mg sin θ − μ₁N = ma')
          )
        if (i === 2)
          return (
            grid(17, 14, 326, 171, 20, 21) +
            label(37, 43, 'A', ink, 15) +
            panel(57, 24, 270, 27, 'jade') +
            label(187, 43, '重力势能 7200 J', ink, 15) +
            label(37, 97, 'B', ink, 15) +
            panel(57, 77, 162, 27, 'azure') +
            panel(219, 77, 108, 27, 'clay') +
            label(138, 96, '动能 4320 J', ink, 14) +
            label(273, 96, '损失 2880 J', ink, 14) +
            arrow(293, 143, 114, 143, blue, 2.8) +
            label(181, 169, '动量大小 720 kg·m/s', blue, 14) +
            legend(203, '落差 12 m，以 B 所在平面为零势能面') +
            legend(234, '甲初动量为零，动量变化量的大小等于末动量大小')
          )
        return (
          grid(48, 35, 256, 132, 32, 11) +
          f('M48 35L304 79V167H48Z', fog) +
          axis(48, 167, 337, 18, '', '') +
          label(56, 18, '速率 (m/s)', ink, 14) +
          label(332, 189, 't/s', ink, 14) +
          l(48, 35, 304, 79, teal, 2.8) +
          l(48, 112, 304, 24, brick, 2.8) +
          [5, 12].map((v) => label(27, 172 - 11 * v, '' + v, ink, 14)).join('') +
          dash(304, 24, 304, 167, edge) +
          label(305, 189, '4', ink, 15) +
          label(318, 84, '8', ink, 14) +
          label(100, 37, '甲', teal, 15) +
          label(272, 26, '乙', brick, 15) +
          label(175, 139, '甲走了 40 m', teal, 15) +
          legend(212, '甲到 B 时重新计时，甲减速，乙加速') +
          legend(237, '乙到 B 时，甲已沿水平段前进 40 m')
        )
      },
      [
        [
          '先由时间求斜面加速度',
          String.raw`$36=\tfrac12a\times6^2$，得 $a=2\,\mathrm{m/s^2}$，甲到 B 的速率 $12\,\mathrm{m/s}$。由沿坡合力得 $\mu_1=(g\sin\theta-a)/(g\cos\theta)=\sqrt2/10$。`,
        ],
        [
          '逐项算能量与动量',
          String.raw`甲在 AB 上的机械能损失为 $mg(36\sin\theta)-\tfrac12mv_B^2=2880\,\mathrm J$。初动量为零，动量变化量大小 $mv_B=720\,\mathrm{kg\cdot m/s}$。`,
        ],
        [
          '从甲到 B 同步计时',
          String.raw`乙在斜面满足 $36=5t+t^2$，正根 $t=4\,\mathrm s$。甲在水平段加速度大小为 $1\,\mathrm{m/s^2}$，需 12 秒才停。4 秒内甲走 $12\times4-4^2/2=40\,\mathrm m$，就是此时两人间距。`,
        ],
      ],
      252
    )
  }

  {
    function grating(x, y, k = 1) {
      return g(
        x,
        y,
        panel(-29, -111, 58, 116, 'slate') +
          rep(
            5,
            (j) =>
              r(-25, -108 + 22 * j, 50, 22, j % 2 ? ivory : ink) +
              r(-22, -106 + 22 * j, 2, 17, j % 2 ? light : edge)
          ),
        0,
        k
      )
    }
    examFigure(
      'P2022-辽宁-12',
      '等宽遮光带与透光带相间的光栅板自由通过光电传感器',
      (i) => {
        if (!i)
          return (
            table(184, 15, 344) +
            panel(42, 26, 11, 158, 'slate') +
            panel(33, 101, 91, 11, 'slate') +
            panel(96, 87, 25, 38, 'azure') +
            panel(186, 87, 25, 38, 'azure') +
            l(119, 105, 187, 105, sun, 4) +
            grating(154, 124, 0.95) +
            arrow(240, 42, 240, 106, blue, 2.6) +
            label(282, 80, '下落', blue, 15) +
            dim(111, 23, 111, 44, edge) +
            label(91, 40, 'd', ink, 15) +
            p('M211 108H229V153H248', edge, 2.5) +
            panel(246, 120, 92, 54, 'slate') +
            r(251, 125, 82, 41, ink) +
            p('M255 156H266V135H291V156H311V135H328', pale, 2) +
            label(156, 158, '传感器', ink, 14) +
            legend(225, '相邻两条带等宽，记录每条带通过的时间')
          )
        if (i === 1) {
          const ts = [73.04, 38.67, 30.0],
            X = (s) => 56 + 1.77 * s
          return (
            legend(26, '同样宽度 d = 4.50 cm，逐段比较') +
            rep(3, (j) => {
              const a = ts.slice(0, j).reduce((x, z) => x + z, 0)
              return (
                panel(X(a), 90, X(ts[j]) - X(0), 31, j === 1 ? 'sand' : 'slate') +
                label((X(a) + X(a + ts[j])) / 2, 111, ['遮 1', '透 2', '遮 3'][j], ink, 14) +
                dim(X(a), 70, X(a + ts[j]), 70, j === 2 ? brick : edge) +
                label((X(a) + X(a + ts[j])) / 2, 58, ts[j].toFixed(2), j === 2 ? brick : ink, 14)
              )
            }) +
            label(29, 59, 'ms', ink, 14) +
            arrow(55, 144, 330, 144, edge, 1.8) +
            label(310, 165, '时间', ink, 14) +
            legend(192, '第三段只用 0.03000 s') +
            legend(226, '0.0450 m ÷ 0.03000 s = 1.5 m/s', teal)
          )
        }
        if (i === 2) {
          const x = 49,
            a = 219,
            u = 309,
            xa = (x + a) / 2,
            xb = (a + u) / 2
          // Choose the intercept so the two trapezoids have exactly equal area.
          const w = a - x,
            b = u - a,
            slope = 0.36,
            v0 = (0.5 * slope * (2 * w * b + b * b - w * w)) / (w - b)
          const Y = (z) => 171 - v0 - (z - x) * slope
          return (
            band((z) => [z, Y(z)], x, a, 171, fog, 1) +
            band((z) => [z, Y(z)], a, u, 171, warm, 1) +
            axis(49, 171, 336, 17, 't', 'v') +
            l(x, Y(x), u, Y(u), blue, 2.6) +
            dash(a, Y(a), a, 171, edge) +
            dash(u, Y(u), u, 171, edge) +
            [xa, xb]
              .map((z, j) => {
                const c = j ? brick : teal
                return (
                  dash(z, Y(z), z, 171, c) +
                  bright(z, Y(z), c) +
                  label(z, Y(z) - 15, j ? 'd/Δt₂' : 'd/Δt₁', c, 15)
                )
              })
              .join('') +
            dim(xa, 29, xb, 29, edge) +
            label(199, 21, '相隔半个总时长', ink, 14) +
            label(xa, 192, 'Δt₁', teal, 15) +
            label(xb, 192, 'Δt₂', brick, 15) +
            legend(226, '两块面积都是 d，两个速度取各段中间时刻')
          )
        }
        return (
          grid(16, 19, 328, 164, 20, 20) +
          grating(162, 156, 0.93) +
          arrow(168, 107, 168, 194, brick, 3.5) +
          arrow(152, 107, 152, 63, teal, 2.6) +
          label(92, 68, '空气阻力', teal, 14) +
          label(207, 188, '重力', brick, 14) +
          arrow(246, 53, 246, 148, blue, 2.6) +
          label(278, 107, '下落', blue, 14) +
          legend(228, '若受空气阻力，下落加速度小于 g')
        )
      },
      [
        [
          '先量带宽再测速',
          String.raw`用刻度尺测带宽 $d$。第 3 条带通过时间为 $30.00\times10^{-3}\,\mathrm s$，平均速度为 $0.0450/0.03000=1.5\,\mathrm{m/s}$，保留两位有效数字。`,
        ],
        [
          '对准中间时刻',
          String.raw`两速度分别为 $d/\Delta t_1$ 和 $d/\Delta t_2$，对应时刻相差 $(\Delta t_1+\Delta t_2)/2$。后速减前速，再除以该时间差，得 $g=\frac{2d(\Delta t_1-\Delta t_2)}{\Delta t_1\Delta t_2(\Delta t_1+\Delta t_2)}$。`,
        ],
        [
          '判断误差方向',
          String.raw`若板在下落过程中受到向上的空气阻力 $f$，则 $ma=mg-f$，实测加速度小于 $g$，可解释测量值偏小。`,
        ],
      ],
      243
    )
    function cesium(x, y, k = 1) {
      return g(
        x,
        y,
        rep(13, (j) => {
          const a = 2.39 * j,
            d = Math.sqrt(j) * 4.3
          return ball(Math.round(d * Math.cos(a)), Math.round(d * Math.sin(a)), 4, j % 2 ? 'jade' : 'azure')
        }),
        0,
        k
      )
    }
    examFigure(
      'P2023-广东-3',
      '喷泉钟的真空腔内，激光关闭后观察铯原子团的竖直运动',
      (i) => {
        if (!i)
          return (
            panel(79, 18, 116, 165, 'slate') +
            r(90, 27, 94, 151, '#143743') +
            r(96, 30, 5, 142, '#457180') +
            rep(
              3,
              (j) => panel(66, 34 + j * 58, 25, 14, 'ochre') + panel(183, 34 + j * 58, 25, 14, 'ochre')
            ) +
            panel(65, 177, 145, 13, 'slate') +
            cesium(137, 147, 1.04) +
            arrow(137, 122, 137, 61, pale, 3.1) +
            star(161, 78, 'v₀', pale, 15) +
            arrow(256, 99, 256, 37, teal, 2.8) +
            label(289, 66, '正向', teal, 14) +
            label(272, 131, '真空腔', ink, 15) +
            label(272, 162, '激光已关闭', ink, 14) +
            legend(221, '原子团上升到最高点后再下落')
          )
        if (i === 1)
          return (
            grid(50, 32, 259, 143, 22, 20) +
            axis(50, 113, 339, 17, 't', 'v', 184) +
            l(50, 33, 310, 163, blue, 2.9) +
            bright(210, 113, brick) +
            label(22, 38, 'v₀', blue, 15) +
            label(131, 55, '上升', blue, 15) +
            label(207, 94, '最高点', brick, 14) +
            label(266, 176, '下落', blue, 15) +
            label(156, 152, '斜率 −g', ink, 15) +
            legend(218, '正速度连续减至零，然后变为负速度')
          )
        return (
          grid(48, 27, 265, 145, 21, 23) +
          axis(48, 87, 338, 17, 't', 'a', 183) +
          l(48, 145, 310, 145, brick, 3) +
          dash(210, 87, 210, 145, edge) +
          bright(210, 145, brick) +
          label(29, 150, '−g', brick, 15) +
          label(210, 78, '到顶', ink, 14) +
          rep(3, (j) => cesium(79 + j * 91, 38, 0.7) + arrow(79 + j * 91, 52, 79 + j * 91, 75, brick, 2.3)) +
          label(180, 178, '始终向下', brick, 15) +
          legend(221, '速度过零时重力仍在，加速度保持 −g')
        )
      },
      [
        [
          '先看速度是否变号',
          String.raw`向上为正。关闭激光后 $v=v_0-gt$，到顶后 $v<0$。速度图线应直穿时间轴，斜率全程相同，排除折返向上或斜率改变的图。`,
        ],
        [
          '再看加速度方向',
          String.raw`上升、最高点、下降三个阶段都只受重力。即使最高点速度为零，仍有 $a=-g$，故加速度图是时间轴下方的一条水平线，选 D。`,
        ],
      ],
      236
    )
    function stone(x, y, k = 1, shade = 'slate') {
      const c = pal(shade)
      return g(
        x,
        y,
        crisp(
          rep(10, (j) => {
            const n = [4, 7, 8, 10, 11, 11, 10, 9, 8, 5][j],
              v = 2 * j - 10
            return (
              r(-n, v, 2 * n, 2, ink) +
              (j > 0 && j < 9 ? r(1 - n, v, 2 * n - 2, 2, j > 6 ? c[1] : j > 3 ? c[2] : c[3]) : '')
            )
          }) +
            r(-5, -5, 8, 3, c[4]) +
            r(3, 1, 4, 3, c[1]) +
            r(-6, 3, 3, 2, c[1])
        ),
        0,
        k
      )
    }
    function rocks(x, y, k = 1) {
      return g(
        x,
        y,
        stone(-12, 0) +
          stone(12, 0, 1.26, 'sand') +
          crisp(
            r(-22, -2, 47, 4, ink) +
              r(-22, -1, 47, 2, honey) +
              rep(
                2,
                (j) =>
                  r(-14 + 26 * j, -10 - 2 * j, 4, 20 + 4 * j, ink) +
                  r(-13 + 26 * j, -10 - 2 * j, 2, 20 + 4 * j, honey)
              )
          ),
        0,
        k
      )
    }
    examFigure(
      'P2024-广西-3',
      '将一千克石块单独释放，再与另一石块绑好从同一高度释放',
      (i) => {
        if (!i)
          return (
            coast(160) +
            dash(21, 86, 337, 86, edge) +
            stone(85, 86, 2.25) +
            rocks(251, 86, 2) +
            label(85, 42, 'P₁', ink, 15) +
            label(251, 42, 'P₂', ink, 15) +
            label(85, 139, '1 kg', ink, 15) +
            label(251, 139, '1 kg 和 2 kg', ink, 15) +
            legend(183, '两次均从静止释放，不计空气阻力') +
            legend(215, '比较第 1 s 末的速度大小')
          )
        if (i === 1)
          return (
            stone(85, 49, 1.8) +
            rocks(248, 49, 1.55) +
            label(85, 22, '1 kg', ink, 15) +
            label(248, 22, '3 kg', ink, 15) +
            arrow(85, 49, 85, 91, brick, 3.1) +
            arrow(248, 49, 248, 175, brick, 3.1) +
            label(126, 89, '10 N', brick, 15) +
            label(287, 169, '30 N', brick, 15) +
            label(107, 148, 'a = mg / m', teal, 16) +
            legend(216, '重力增大为三倍，质量也增大为三倍')
          )
        return (
          coast(182) +
          dash(27, 39, 331, 39, edge) +
          dash(27, 157, 331, 157, edge) +
          [0, 1]
            .map((j) => {
              const u = j ? 236 : 87,
                body = j ? rocks : stone
              return (
                tint(0.32, body(u, 39, 1.22)) +
                body(u, 68.5, 1.22) +
                body(u, 157, 1.22) +
                arrow(u + 40, 122, u + 40, 179, blue, 2.9)
              )
            })
            .join('') +
          label(176, 28, '0 s', ink, 14) +
          label(176, 76, '0.5 s', ink, 14) +
          label(176, 153, '1 s', ink, 14) +
          legend(217, '相同时刻下降同样高度，1 s 末速率同为 10 m/s')
        )
      },
      [
        [
          '比较重力与质量之比',
          String.raw`对绑好的石块取整体，外力只有重力。无论质量为 $1\,\mathrm{kg}$ 还是 $3\,\mathrm{kg}$，都有 $a=mg/m=g$。`,
        ],
        [
          '从同一初速度计时',
          String.raw`两次都从静止开始自由下落，所以 $v_1=v_2=gt$。第 1 秒末两者速度大小都是 $10\,\mathrm{m/s}$，与此相符的是 B。`,
        ],
      ],
      233
    )
  }

  {
    function lotus(x, y, k = 1) {
      return g(
        x,
        y,
        layers((q) => {
          for (let j = 0; j < 51; j++) {
            const u = Math.round(4 * Math.sin(j * 0.11))
            q('#256659', u, j, 2, 2)
          }
          for (const d of [-7, 7, -4, 4, 0]) {
            for (let j = 0; j < 14; j++) {
              const w = Math.max(1, Math.round(4 * Math.sin((j * Math.PI) / 13)))
              const a = Math.round((d * (14 - j)) / 11)
              const b = j - 14 + Math.abs(d)
              q('#963f67', a - w, b, 2 * w + 1, 1)
              if (w > 1) q(j > 7 ? '#e15f87' : '#f6a1b4', a - w + 1, b, 2 * w - 1, 1)
              if (j < 9) q('#ffdfd1', a, b, 1, 1)
            }
          }
          q('#d87722', -4, 1, 9, 4)
          q(honey, -3, 1, 7, 3)
          q(sun, -2, 0, 4, 2)
        }),
        0,
        k
      )
    }
    function koi(x, y, k = 1, a = 0) {
      return g(
        x,
        y,
        layers((q) => {
          const red = '#cd4624',
            coral = '#f27f35'
          for (let j = 0; j < 12; j++) {
            q(ink, -12 + j, -25 + 2 * j, 9, 2)
            q(red, -10 + j, -25 + 2 * j, 6, 2)
            q(ink, 5 - j, -28 + j, 8, 2)
            q(coral, 6 - j, -28 + j, 5, 2)
          }
          for (let j = 0; j < 38; j++) {
            const w = 2 + Math.round(7 * Math.sin((Math.PI * (j + 2)) / 40) ** 1.1)
            const d = Math.round(2 * Math.cos(j * 0.16)),
              v = j - 46
            q(ink, d - w, v, 2 * w + 1, 1)
            if (j > 0 && j < 37) {
              q((j > 4 && j < 13) || (j > 26 && j < 31) ? coral : '#fff3d7', d - w + 1, v, 2 * w - 1, 1)
              q((j > 4 && j < 13) || j > 26 ? red : '#c09064', d - w + 1, v, Math.max(w - 3, 1), 1)
            }
          }
          q(ink, 3, -43, 5, 1)
          q(ink, 1, -40, 4, 4)
          q(white, 3, -40, 1, 1)
          q(coral, -3, -46, 5, 3)
          q(coral, -6, -24, 5, 5)
          for (let j = 0; j < 7; j++) {
            q(ink, -j, -30 + j, 6, 2)
            q(coral, 1 - j, -30 + j, 4, 1)
          }
          for (let j = 0; j < 10; j++)
            for (const sign of [-1, 1]) {
              const u = sign * Math.round(0.9 * j)
              q(ink, u - 3, -10 + j, 7, 1)
              if (j < 9) q(j > 5 ? red : coral, u - 2, -10 + j, 5, 1)
            }
        }),
        a,
        k
      )
    }
    function pond(h = 125) {
      return (
        coast(190) +
        r(0, h, 360, 190 - h, '#74bdba') +
        pixels((q) => {
          for (let j = 0; j < 62; j++)
            q(j % 2 ? '#92d2c6' : '#b8e8cf', (j * 47) % 345, h + 3 + ((j * 71) % (187 - h)), 8 + (j % 8), 1)
        }) +
        [
          [49, h + 6],
          [80, 175],
          [291, h + 19],
        ]
          .map(([x, y], j) =>
            g(
              x,
              y,
              layers((q) => {
                for (let i = 0; i < 10; i++) {
                  const w = Math.round(23 * Math.sqrt(1 - ((i - 4.5) / 5) ** 2))
                  q(i > 7 ? pine : teal, -w, i - 5, 2 * w, 1)
                  if (i < 5) q('#87c56c', -w + 2, i - 5, 2 * w - 4, 1)
                  if (i >= 5) q('#74bdba', -2, i - 5, i * 2, 1)
                }
              }),
              0,
              j === 1 ? 1.4 : 1
            )
          )
          .join('')
      )
    }
    examFigure(
      'P2022-浙江（6月）-3',
      '荷塘中，鱼摆尾击水跃起取食花瓣',
      (i) => {
        if (!i)
          return (
            pond() +
            lotus(192, 51, 2.2) +
            koi(138, 156, 2.25, 20) +
            rep(6, (j) => r(91 + j * 16, 132 + (j % 3) * 4, 12, 3, ice)) +
            label(270, 64, '荷花', ink, 14) +
            label(69, 98, '摆尾', ink, 14) +
            legend(220, '从击水到跃起，观察鱼与水的相互作用')
          )
        if (i === 1)
          return (
            pond(82) +
            koi(174, 131, 2.32, 8) +
            outlined(146, 120, 116, 60, brick, 3.6) +
            outlined(146, 120, 176, 180, blue, 3.6) +
            bright(146, 120, ink) +
            label(78, 48, '水推鱼尾', brick, 15) +
            label(223, 177, '鱼尾推水', blue, 15) +
            legend(219, '两支箭头分别画在鱼和水上，方向相反')
          )
        return (
          pond(154) +
          lotus(189, 42, 2.6) +
          koi(139, 139, 2.15, 22) +
          outlined(163, 83, 163, 146, brick, 3) +
          label(125, 120, '重力', brick, 15) +
          label(264, 99, '腾空瞬间', ink, 15) +
          legend(219, '腾空后仍受重力，上升不代表受力平衡')
        )
      },
      [
        [
          '分别圈出鱼和水',
          '鱼尾向下后方推水，水同时反向推鱼尾，两个力大小相等。只研究鱼的运动时，画水对鱼的力。鱼对水的力作用在水上，不能拿来抵消。',
        ],
        [
          '区分击水与腾空',
          '出水时排开水的体积减小，浮力随之减小。鱼靠击水获得向上的速度，腾空后仍受重力。研究摆尾动作还得保留身体各部分，不能把整条鱼缩成质点。选 C。',
        ],
      ],
      234
    )
    function relay(x, y, k, rear) {
      const pose = rear
        ? [
            [-11, -29],
            [-7, -24],
            [4, -15],
            [-17, -20],
            [-26, -16],
            [-15, -23],
            [-25, -17],
            [-5, -9],
            [-10, -2],
            [13, -10],
            [22, -3],
          ]
        : [
            [-13, -31],
            [-9, -25],
            [4, -15],
            [-14, -17],
            [-10, -12],
            [-16, -20],
            [-22, -16],
            [-8, -12],
            [-16, -2],
            [9, -9],
            [7, -2],
          ]
      const ankles = rear ? [-10, 22] : [-16, 7]
      return g(
        x,
        y,
        athlete(0, -4, 1, pose) +
          crisp(
            panel(pose[0][0] - 4, pose[0][1] - 8, 9, 5, rear ? 'clay' : 'azure') +
              r(pose[0][0] - 4, pose[0][1] - 3, 5, 2, ink) +
              ankles
                .map((u, j) => g(u, rear && j ? -1 : 0, r(-4, -5, 8, 3, edge) + r(-6, -2, 13, 2, ink)))
                .join('')
          ),
        0,
        k
      )
    }
    function rink() {
      return (
        r(0, 0, 360, 179, '#cfebe9') +
        layers((q) => {
          for (let i = 0; i < 70; i++) {
            q(i % 5 ? '#7499a0' : '#bb7767', (i * 53) % 350, 29 + ((i * 71) % 46), 9, 9)
            q('#e8c299', ((i * 53) % 350) + 2, 24 + ((i * 71) % 46), 5, 6)
          }
        }) +
        r(0, 65, 360, 19, blue) +
        r(0, 71, 360, 8, ice) +
        r(0, 82, 360, 4, honey) +
        r(0, 86, 360, 108, '#e1f5f7') +
        p('M0 129Q103 158 360 122', sea, 2.1) +
        p('M0 172Q165 204 360 169', brick, 1.8)
      )
    }
    examFigure(
      'P2022-海南-1',
      '短道速滑接力中，甲从后方推乙完成交接',
      (i) => {
        if (i === 2) {
          const fn = (s, j) => [61 + 242 * s, 104 + (j ? 1 : -1) * 55 * Math.sin(Math.PI * s) ** 2]
          return (
            grid(61, 37, 242, 130, 22, 13) +
            rep(
              2,
              (j) =>
                band((s) => fn(s, j), 0, 1, 104, j ? warm : fog) +
                curve((s) => fn(s, j), 0, 1, j ? brick : teal, 2.7)
            ) +
            axis(61, 104, 334, 16, 't', 'F', 177) +
            label(182, 37, 'F₁', teal, 15) +
            label(182, 182, 'F₂', brick, 15) +
            label(61, 125, '开始', ink, 14) +
            label(300, 125, '分开', ink, 14) +
            legend(205, '示例曲线，两块面积大小相同、符号相反') +
            legend(232, '同一接触时间内，两力的冲量等大反向')
          )
        }
        return (
          rink() +
          relay(125, 164, 3, false) +
          relay(225, 164, 3, true) +
          label(111, 39, '乙', ink, 16) +
          label(230, 39, '甲', ink, 16) +
          (i
            ? outlined(144, 104, 66, 104, teal, 3.5) +
              outlined(144, 104, 222, 104, brick, 3.5) +
              bright(144, 104, ink) +
              label(76, 129, 'F₁', teal, 16) +
              label(211, 129, 'F₂', brick, 16) +
              legend(228, '甲对乙的力指向前，乙对甲的力同时指向后')
            : arrow(154, 185, 70, 185, blue, 2.6) +
              label(222, 190, '滑行方向', blue, 14) +
              legend(228, '甲推乙的力记作 F₁，乙推甲的力记作 F₂'))
        )
      },
      [
        [
          '找手与背的接触',
          '甲的手推乙，乙同时反推甲。相互作用的两个力分别作用在乙、甲身上，每一时刻都大小相等、方向相反，与谁加速更快无关。',
        ],
        [
          '把整个交接过程算进去',
          String.raw`取滑行方向为正。即使推力随时间变化，每一小段时间都有 $F_1\Delta t=-F_2\Delta t$。全程相加，两个冲量也等大反向，选 A。`,
        ],
      ],
      246
    )
    function bag(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          panel(-7, -5, 14, 10, 'ochre') +
            rep(13, (j) => {
              const w = 7 + Math.min(j * 2, 11, 41 - j * 3)
              return (
                r(-w, j * 2 + 5, 2 * w, 3, ink) +
                r(2 - w, j * 2 + 5, 2 * w - 4, 2, j < 7 ? '#82cab0' : '#4e9f90')
              )
            }) +
            r(-12, 31, 24, 2, ink) +
            r(-9, 10, 4, 8, pale)
        ),
        0,
        k
      )
    }
    function coins(x, y, stacks = 1, n = 5) {
      return g(
        x,
        y,
        crisp(
          rep(stacks, (j) =>
            rep(n, (h) =>
              g(
                31 * j,
                -6 * h,
                panel(-13, -7, 26, 7, 'ochre') + r(-10, -5, 20, 1, sun) + r(-4, -5, 2, 3, ivory)
              )
            )
          )
        )
      )
    }
    examFigure(
      'P2022-湖南-11',
      '用一元硬币逐组标定橡皮筋，再将玩具放入同一个袋子',
      (i) => {
        if (!i)
          return (
            table(185) +
            panel(44, 21, 11, 164, 'slate') +
            panel(27, 18, 161, 12, 'slate') +
            l(130, 30, 130, 120, ink, 8) +
            l(130, 30, 130, 120, orange, 4) +
            bag(130, 126, 1.65) +
            dim(86, 30, 86, 120, edge) +
            label(87, 82, 'l', ink, 16) +
            coins(212, 186, 4) +
            coins(228, 155, 3) +
            label(256, 89, '每枚 6.05 g', ink, 15) +
            label(257, 115, '每组五枚', ink, 14) +
            legend(224, '逐次加硬币，稳定后测橡皮筋的长度')
          )
        if (i === 2)
          return (
            legend(25, '换上玩具后，放大观察两端的刻度') +
            rep(2, (j) => {
              const x = 57 + 161 * j,
                y = j ? 55 : 67,
                u = j ? y + 24.5 : y
              return (
                r(x, 44, 77, 129, '#f3daab') +
                rep(j ? 16 : 15, (k) => {
                  const v = y + k * 7
                  return (
                    l(x, v, x + (k % 10 === 0 ? 30 : k % 5 ? 14 : 21), v, ink, 1.5) +
                    (k % 10 ? '' : label(x + 52, v + 5, '' + (j * 15 + k / 10), ink, 14))
                  )
                }) +
                r(x - 25, j ? 41 : u, 13, j ? u - 41 : 161 - u, orange) +
                l(x - 32, u, x + 26, u, brick, 2.1) +
                label(x + 14, 197, j ? '15.35 cm' : '0.00 cm', brick, 15)
              )
            }) +
            legend(228, '毫米刻度尺，要再估读一位')
          )
        const X = (n) => 52 + 8.8 * n,
          Y = (z) => 169 - 18.5 * (z - 10),
          xx = X(21),
          yy = Y(15.35)
        return (
          grid(52, 39.5, 264, 129.5, 22, 9.25) +
          axis(52, 169, 337, 18, '', '') +
          label(42, 18, 'l/cm', ink, 14) +
          label(327, 210, 'n/枚', ink, 14) +
          rep(7, (j) => label(X(j * 5), 190, '' + j * 5, ink, 14)) +
          [10, 12, 14, 16].map((z) => label(31, Y(z) + 4, '' + z, ink, 14)).join('') +
          l(X(3.4), Y(8.997 + 0.3026 * 3.4), X(26.4), Y(8.997 + 0.3026 * 26.4), blue, 2.7) +
          [10.51, 12.02, 13.54, 15.05, 16.56].map((z, j) => bright(X(5 * (j + 1)), Y(z), blue)).join('') +
          (i === 1
            ? label(136, 51, '实测五组数据', blue, 14) + legend(229, '横轴为硬币数，纵轴为橡皮筋长度')
            : arrow(52, yy, xx, yy, brick, 2.1) +
              arrow(xx, yy, xx, 169, brick, 2.1) +
              bright(xx, yy, brick) +
              label(115, yy - 9, '15.35 cm', brick, 14) +
              label(270, 136, '约 21 枚', brick, 14) +
              legend(229, '相同长度对应相同载荷，袋子自身的影响抵消'))
        )
      },
      [
        [
          '先用硬币标定',
          String.raw`每次多加 5 枚，橡皮筋增长约 $1.51\,\mathrm{cm}$。在测量范围里，五个点接近直线。画一条贴近各点的线，无需强迫它经过坐标原点。`,
        ],
        [
          '读橡皮筋两端',
          String.raw`上端对齐零线。下端在 $15.3$ 与 $15.4\,\mathrm{cm}$ 两条刻线中间，估读为 $15.35\,\mathrm{cm}$。`,
        ],
        [
          '从长度反查硬币数',
          String.raw`沿 $15.35\,\mathrm{cm}$ 水平找到直线，再竖直向下读得 $n\approx21$。同一个袋子、同样的橡皮筋长度，玩具质量约为 $21\times6.05=127.05\,\mathrm g$，保留三位有效数字得 $127\,\mathrm g$。`,
        ],
      ],
      244
    )
  }

  {
    function plateStack(x, y, n, k = 1) {
      return g(
        x,
        y,
        panel(-79, 26, 10, 145, 'slate') +
          panel(69, 26, 10, 145, 'slate') +
          hoop(0, 169, 80) +
          hoop(0, 24, 81, 'ochre') +
          rep(2, (j) => coil(j ? 57 : -57, 22, j ? 57 : -57, 67 + 14 * n, 7, 10)) +
          hoop(0, 69 + 14 * n, 65, 'slate') +
          panel(-38, 18 + 14 * n, 76, 50, 'azure') +
          r(-32, 22 + 14 * n, 10, 41, cold) +
          rep(n, (j) => {
            const h = 20 + 14 * (n - j - 1)
            return (
              f('M-48 ' + h + 'h96l-9 14h-78Z', '#dceae9') +
              p('M-48 ' + h + 'l9 14h78l9 -14', edge, 1.5) +
              ellipse(0, h, 48, 8, ivory, edge)
            )
          }) +
          coil(0, 34, 0, 79 + 14 * n, 7, 10),
        0,
        k
      )
    }
    examFigure(
      'P2023-山东-2',
      '暖盘车三根相同弹簧悬吊托盘，取走一个盘子后余盘升高',
      (i) => {
        if (!i)
          return (
            plateStack(126, 14, 6) +
            dim(223, 34, 223, 48, edge) +
            label(278, 47, '1.0 cm', ink, 14) +
            label(280, 94, '每个盘子', ink, 14) +
            label(280, 116, '300 g', ink, 15) +
            label(282, 156, '三根弹簧', teal, 14) +
            legend(225, '稳定后最上面的盘子恰好恢复到原来的高度')
          )
        if (i === 1)
          return (
            plateStack(87, 32, 6, 0.81) +
            plateStack(265, 32, 5, 0.81) +
            dash(19, 48.2, 341, 48.2, teal, 1.8) +
            label(87, 24, '取走前', ink, 14) +
            label(265, 24, '取走后', ink, 14) +
            dash(139, 155.93, 235, 155.93, brick) +
            dash(199, 144.59, 242, 144.59, brick) +
            arrow(186, 189, 186, 156, brick, 2.4) +
            legend(222, '少一个盘子的重量，托盘和三根弹簧下端都升高 1 cm')
          )
        return (
          ceiling(35, 29, 325) +
          rep(3, (j) => {
            const x = 86 + 94 * j
            return (
              coil(x, 29, x, 118, 10, 7) +
              arrow(x + 22, 96, x + 22, 59, teal, 2.5) +
              label(x, 154, '少 1 N', brick, 15)
            )
          }) +
          panel(54, 117, 252, 12, 'slate') +
          label(181, 189, '合计减小 3 N', brick, 15) +
          legend(226, '每根弹簧的伸长量减少 0.010 m')
        )
      },
      [
        [
          '比较两次静止状态',
          String.raw`取走一个盘子后，托盘总重减少 $0.300\times10=3.0\,\mathrm N$。取走前后最上面高度相同，说明托盘升高一个盘距，三根弹簧各缩短 $1.0\,\mathrm{cm}$。`,
        ],
        [
          '分担力的变化',
          String.raw`三根弹簧的弹力都减小 $k\Delta x$，合起来 $3k\Delta x=3.0\,\mathrm N$。每根分担 $1.0\,\mathrm N$，故 $k=1.0/0.010=100\,\mathrm{N/m}$。`,
        ],
      ],
      241
    )
    function hoist() {
      const x = 135,
        y = 96,
        z = 15,
        a = (48 * Math.PI) / 180,
        s = Math.sin(a),
        c = Math.cos(a)
      const h = 105,
        u = x + 2 * z * c + h * s,
        v = y + 2 * z * s - h * c
      const L = x - z * c - ((y + z * s - 21) * s) / c
      return (
        table(183) +
        ceiling(17, 21, 334) +
        l(u, 21, u, v, edge, 3) +
        hinge(L, 21) +
        pulley(x, y, z) +
        pulley(u, v, z) +
        l(L, 21, x - z * c, y + z * s, ink, 2.1) +
        arc(x, y, z, 42, 138, ink, 2.1) +
        l(x + z * c, y + z * s, u - z * c, v - z * s, ink, 2.1) +
        arc(u, v, z, 222, 360, ink, 2.1) +
        l(u + z, v, u + z, 129, ink, 2.1) +
        l(x, y, x, 139, ink, 2.3) +
        carrier(x, 148, 1.09) +
        athlete(293, 182, 2.6, [
          [-1, -32],
          [-1, -25],
          [1, -15],
          [-10, -20],
          [-17, -21],
          [-8, -17],
          [-17, -27],
          [-8, -9],
          [-10, -2],
          [7, -8],
          [11, -2],
        ])
      )
    }
    examFigure(
      'P2023-海南-3',
      '工人向下拉绳，通过斜绳支承的动滑轮缓慢提升重物',
      (i) => {
        if (!i)
          return (
            hoist() +
            label(89, 119, '动滑轮', ink, 14) +
            label(287, 56, '定滑轮', ink, 14) +
            arrow(200, 172, 200, 126, teal, 2.8) +
            label(59, 164, '缓慢上升', teal, 14) +
            legend(222, '比较人、绳与滑轮之间的作用力')
          )
        if (i === 1)
          return (
            hoist() +
            outlined(248, 109, 248, 64, teal, 3.4) +
            outlined(248, 109, 248, 154, brick, 3.4) +
            bright(248, 109, ink) +
            label(197, 82, '绳拉人', teal, 14) +
            label(201, 147, '人拉绳', brick, 14) +
            legend(222, '人还受绳的拉力，支持力与重力不能单独平衡')
          )
        return (
          legend(24, '只看两段绳支承动滑轮的作用') +
          rep(2, (j) => {
            const x = j ? 262 : 98,
              y = 94,
              a = j ? 56 : 30,
              h = 42,
              dx = h * Math.tan((a * Math.PI) / 180)
            return (
              pulley(x, y, 12) +
              dash(x, y - 58, x, y, edge) +
              rep(2, (n) => outlined(x, y, x + (n ? dx : -dx), y - h, teal, 2.7)) +
              arc(x, y, 25, -90, -90 + a, brick, 1.6) +
              label(x + (j ? 18 : 12), y - 30, 'θ', brick, 14) +
              arrow(x, y, x, y + 2 * h, brick, 2.7) +
              label(x + 22, y + 46, 'G', brick, 14) +
              label(x, 194, j ? '夹角较大' : '夹角较小', ink, 14)
            )
          }) +
          legend(228, '竖直分量之和固定，绳越斜，张力越大')
        )
      },
      [
        [
          '交换施力与受力物体',
          '人向下拉绳，绳同时向上拉人，这是同一次相互作用的两个力，选 B。工人静止，支持力与绳的拉力一起平衡重力。',
        ],
        [
          '再看绳的倾斜角',
          String.raw`把重物与动滑轮作为整体，总重记为 $G$。缓慢提升时近似平衡，两段绳与竖直方向夹角为 $\theta$，则 $2T\cos\theta=G$。动滑轮升高时夹角增大，张力随之增大。`,
        ],
      ],
      242
    )
    function springPair(y, base = 167, h = 107) {
      return (
        rep(2, (j) => {
          const x = 180 + (j ? h : -h)
          return (
            panel(x - 4, base - 20, 8, 40, 'slate') + coil(x, base, 180, y, 5.4, 10) + hinge(x, base, 0.93)
          )
        }) + ball(180, y, 12, 'ochre')
      )
    }
    examFigure(
      'P2024-安徽-6',
      '两根轻弹簧原长时水平，把中间的小球缓慢提到 P 再撤去拉力',
      (i) => {
        if (!i)
          return (
            tint(0.53, springPair(167)) +
            springPair(68) +
            arrow(180, 55, 180, 14, blue, 3.1) +
            label(227, 37, 'F = 2mg', blue, 15) +
            dash(180, 80, 180, 153, edge) +
            label(209, 74, 'P', ink, 15) +
            label(46, 173, 'M', ink, 15) +
            label(314, 173, 'N', ink, 15) +
            label(180, 198, 'O', ink, 15) +
            legend(228, 'O 处弹簧均为原长，P 处保持静止')
          )
        if (i === 1)
          return (
            grid(20, 19, 320, 157, 20, 20) +
            rep(2, (j) => {
              const x = 91 + 166 * j,
                y = 112,
                m = 21,
                n = (m * 107) / 99
              return (
                ball(x, y, 11, 'ochre') +
                outlined(x, y, x, y + 2 * m, brick, 3) +
                label(x + 29, y + 42, 'mg', brick, 14) +
                rep(2, (k) => outlined(x, y, x + (k ? n : -n), y + m, teal, 2.8)) +
                (j
                  ? label(x, 50, '撤力后', ink, 15)
                  : outlined(x, y, x, y - 4 * m, blue, 3) + label(x + 29, 41, '2mg', blue, 14)) +
                label(x, 196, j ? '合力向下' : '合力为零', ink, 14)
              )
            }) +
            legend(229, '只撤掉向上的 2mg，弹簧形变瞬间不变')
          )
        const h = 107,
          b = 179,
          z = 99
        return (
          tint(0.34, springPair(b - z, b, h)) +
          springPair(b - 0.53 * z, b, h) +
          dash(73, b, 287, b, edge) +
          dash(180, b - z, 180, b, edge) +
          label(180, 53, '越靠近 O，弹簧越接近原长', ink, 14) +
          label(202, b - z + 4, 'P', ink, 14) +
          label(180, b + 20, 'O', ink, 14) +
          outlined(180, 137, 180, 174, brick, 2.7) +
          label(212, 167, '向下', brick, 14) +
          legend(230, '向下加速度由 2g 减至 g，速率持续增加')
        )
      },
      [
        [
          '先研究撤力瞬间',
          String.raw`撤力前小球静止，向上拉力 $2mg$ 平衡重力和两弹簧的竖直分力之和。撤力瞬间弹簧长度不变，合力立即变为向下 $2mg$，加速度大小为 $2g$。`,
        ],
        [
          '分辨速度和加速度',
          String.raw`越接近 O，弹簧伸长量越小，弹力在竖直方向的占比也越小。到 O 时弹力为零。向下加速度一直为正，尽管从 $2g$ 减至 $g$，速率仍然增大，选 A。`,
        ],
      ],
      244
    )
  }

  {
    function scissors(x, y, k = 1) {
      return g(
        x,
        y,
        rep(2, (j) =>
          g(
            0,
            0,
            l(-15, 0, 23, 0, ink, 3.6) + l(-14, 0, 21, 0, light, 1.5) + o(-19, 0, 5, ivory, brick, 2.6),
            j ? 23 : -23
          )
        ) + hinge(0, 0, 0.52),
        0,
        k
      )
    }
    function linkedChain(x) {
      return (
        ceiling(x - 44, 18, x + 44) +
        l(x, 18, x, 45, ink, 2) +
        coil(x, 45, x, 102, 6, 5) +
        l(x, 102, x, 150, ink, 2) +
        coil(x, 150, x, 207, 6, 5) +
        [45, 102, 150, 207]
          .map(
            (y, j) =>
              ball(x, y, 10, ['slate', 'jade', 'ochre', 'azure'][j]) +
              label(x - 26, y + 5, 'ABCD'[j], ink, 14) +
              label(x + 29, y + 5, ['4m', '3m', '2m', 'm'][j], ink, 14)
          )
          .join('')
      )
    }
    examFigure(
      'P2024-湖南-3',
      '四球由细线与弹簧串接静止悬挂，准备剪断 B、C 间的细线',
      (i) => {
        if (!i)
          return (
            linkedChain(182) +
            label(123, 33, 'O', ink, 14) +
            scissors(162, 126, 1.03) +
            label(83, 131, '剪断处', brick, 14) +
            label(235, 78, '轻弹簧', teal, 14) +
            label(238, 187, '轻弹簧', teal, 14) +
            legend(246, '球从上到下质量依次为 4m、3m、2m、m')
          )
        if (i === 1)
          return (
            r(61, 82, 103, 143, fog) +
            r(65, 189, 96, 35, warm) +
            linkedChain(109) +
            dash(159, 72, 231, 72, teal) +
            dash(159, 177, 231, 177, brick) +
            label(265, 51, '悬挂 B、C、D', teal, 14) +
            label(264, 77, '6mg', teal, 15) +
            label(265, 151, '只悬挂 D', brick, 14) +
            label(263, 182, 'mg', brick, 15) +
            legend(246, '剪断前，分别取每根弹簧下方的球为整体')
          )
        return (
          rep(2, (j) => {
            const x = j ? 255 : 93,
              y = 113,
              k = 14
            return (
              ball(x, y, 10, j ? 'ochre' : 'jade') +
              label(x - 32, y + 5, j ? 'C' : 'B', ink, 15) +
              (j
                ? outlined(x + 8, y, x + 8, y + k, teal, 2.8, 6) + label(x + 37, y + 26, 'mg', teal, 14)
                : outlined(x, y, x, y - 6 * k, teal, 3) + label(x + 33, 46, '6mg', teal, 14)) +
              outlined(x - (j ? 7 : 0), y, x - (j ? 7 : 0), y + (j ? 2 : 3) * k, brick, 3) +
              label(j ? x - 36 : x + 34, y + 39, j ? '2mg' : '3mg', brick, 14) +
              label(x, 193, j ? '合力向下 3mg' : '合力向上 3mg', ink, 14) +
              label(x, 219, j ? 'a = 1.5g' : 'a = g', j ? brick : teal, 15)
            )
          }) +
          label(258, 54, '重力、弹力同向', ink, 14) +
          legend(248, '线的张力消失，弹簧的弹力在这一瞬间保留')
        )
      },
      [
        [
          '先算静止时的弹力',
          String.raw`上弹簧托住 B、C、D，弹力为 $(3+2+1)mg=6mg$。下弹簧只托住 D，弹力为 $mg$。剪线瞬间，弹簧长度还来不及改变。`,
        ],
        [
          '分开研究 B、C',
          String.raw`B 的合力向上，$a_B=(6mg-3mg)/(3m)=g$。下弹簧对 C 向下拉，和重力相加，$a_C=(2mg+mg)/(2m)=1.5g$，方向向下。`,
        ],
      ],
      262
    )
    function bucket(x, y, k = 1) {
      return g(
        x,
        y,
        p('M-19 21L0 0L19 21', ink, 2.2) +
          hinge(0, 0, 0.61) +
          crisp(
            panel(-20, 20, 40, 37, 'slate') +
              r(-15, 26, 7, 23, light) +
              panel(-24, 18, 48, 8, 'ochre') +
              r(-17, 51, 35, 3, edge)
          ),
        0,
        k
      )
    }
    function beaker(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          panel(-20, -54, 40, 54, 'slate') +
            r(-17, -51, 34, 46, ice) +
            r(-17, -37, 34, 32, sea) +
            r(-15, -36, 5, 27, cold) +
            r(-24, -55, 47, 3, edge) +
            rep(8, (j) => r(12 - (j % 2) * 4, -46 + 5 * j, 6 + (j % 2) * 4, 1.5, ink))
        ),
        0,
        k
      )
    }
    examFigure(
      'P2025-四川-11',
      '弹簧平放在桌面，细绳跨过光滑金属杆后悬挂可加水的小桶',
      (i) => {
        if (!i)
          return (
            table(96, 26, 235, 70) +
            panel(21, 27, 11, 69, 'slate') +
            l(32, 86, 62, 86, ink, 2) +
            hinge(34, 86, 0.86) +
            coil(62, 86, 191, 86, 9, 10) +
            l(191, 86, 236, 86, ink, 2) +
            ball(236, 94, 8, 'slate') +
            l(244, 94, 244, 130, ink, 2) +
            bucket(244, 130, 1) +
            beaker(312, 179, 0.94) +
            label(121, 55, '弹簧水平', ink, 14) +
            label(245, 46, '光滑金属杆', ink, 14) +
            label(304, 109, '量水', blue, 14) +
            legend(220, '每次加入 50 mL 水，稳定后再量长度')
          )
        if (i === 1) {
          const z = 82 + 110 * 1.14
          return (
            legend(26, '原长读数，左端系绳点已对齐零线') +
            coil(19, 82, z, 82, 12, 10) +
            l(z, 82, 330, 82, ink, 2) +
            bright(z, 82, brick) +
            r(36, 102, 301, 59, '#f6d9a1') +
            rep(27, (j) => {
              const x = 38 + j * 11
              return l(x, 102, x, (j - 4) % 10 === 0 ? 133 : (j - 4) % 5 === 0 ? 126 : 116, ink, 1.3)
            }) +
            rep(3, (j) => label(82 + j * 110, 151, String(j + 12), ink, 14)) +
            dash(z, 84, z, 165, brick, 2) +
            label(z, 187, '13.14 cm', brick, 15) +
            legend(226, '毫米刻度尺，估读到 0.01 cm')
          )
        }
        const X = (s) => 71 + s * 0.76,
          Y = (v) => 166 - 1900 * v
        return (
          grid(71, 33, 228, 133, 38, 19) +
          axis(71, 166, 335, 16, '', '') +
          label(64, 17, 'x/m', ink, 14) +
          label(291, 207, 'V / (10⁻⁶ m³)', ink, 14) +
          rep(4, (j) => label(X(j * 100), 188, '' + j * 100, ink, 14)) +
          l(X(0), Y(0.0056), X(300), Y(0.0656), blue, 2.8) +
          (i === 2
            ? dash(X(50), Y(0.0156), X(250), Y(0.0156), brick, 1.6) +
              dash(X(250), Y(0.0156), X(250), Y(0.0556), brick, 1.6) +
              label(133, 53, '斜率 200 m⁻²', blue, 15) +
              label(201, 130, '体积变化', brick, 14) +
              label(304, 106, 'Δx', brick, 14) +
              legend(232, '横轴用立方米，斜率等于 ρg/k')
            : bright(X(0), Y(0.0056), brick) +
              label(36, 159, '0.0056', brick, 14) +
              label(151, 54, '空桶也有重量', ink, 14) +
              arrow(180, 88, 82, Y(0.0056) - 5, brick, 2.4) +
              legend(232, '水体积为零时，截距给出空桶引起的伸长量'))
        )
      },
      [
        [
          '先找不受拉时的长度',
          String.raw`平放时看两个系绳点。左端在零线，右端在 $13.1$ 与 $13.2\,\mathrm{cm}$ 间，估读原长 $l_0=13.14\,\mathrm{cm}$。之后每次用 $x=l-l_0$ 作图。`,
        ],
        [
          '用斜率求劲度系数',
          String.raw`平衡时 $kx=(m+\rho V)g$。将 $V$ 用立方米表示，斜率 $\rho g/k=200\,\mathrm{m^{-2}}$，故 $k=1000\times9.8/200=49\,\mathrm{N/m}$。`,
        ],
        [
          '用截距求空桶质量',
          String.raw`令 $V=0$，此时弹簧仍伸长 $x_0=0.0056\,\mathrm m$。由 $kx_0=mg$ 得 $m=49\times0.0056/9.8=0.028\,\mathrm{kg}$。`,
        ],
      ],
      246
    )
    examFigure(
      'P2025-甘肃-8',
      '弹簧悬挂 A，A 下方用细线悬挂 B，静止后剪线',
      (i) => {
        if (!i)
          return (
            ceiling(100, 20, 244) +
            coil(172, 20, 172, 112, 9, 8) +
            l(172, 112, 172, 192, edge, 2) +
            ball(172, 112, 17, 'ochre') +
            ball(172, 192, 12, 'jade') +
            scissors(150, 151, 1.12) +
            label(123, 117, 'A', ink, 15) +
            label(217, 117, '2m', ink, 15) +
            label(124, 197, 'B', ink, 15) +
            label(215, 197, 'm', ink, 15) +
            label(228, 65, 'k', teal, 16) +
            legend(231, '剪断两球间的线，弹簧上端仍固定')
          )
        if (i === 1)
          return (
            rep(2, (j) => {
              const x = j ? 268 : 92,
                y = 102
              return (
                ball(x, y, 16, 'ochre') +
                outlined(x, y, x, y - 66, teal, 3.2) +
                label(x + 33, 50, '3mg', teal, 14) +
                outlined(x - 7, y, x - 7, y + 44, brick, 3) +
                label(x - 42, 139, '2mg', brick, 14) +
                (j
                  ? arrow(x + 48, 142, x + 48, 98, blue, 2.6) + label(x + 52, 87, 'a', blue, 15)
                  : outlined(x + 8, y, x + 8, y + 22, blue, 2.9) + label(x + 37, 129, 'mg', blue, 14)) +
                label(x, 188, j ? '剪后瞬间' : '剪前平衡', ink, 15)
              )
            }) + legend(231, '只看 A，向下的细线拉力突然消失')
          )
        return (
          ceiling(19, 20, 257) +
          [1, 2, 3]
            .map((j, n) => {
              const x = 47 + n * 84,
                y = 61 + 38 * j
              return coil(x, 20, x, y, 7, 6) + ball(x, y, 13, n === 1 ? 'jade' : 'ochre')
            })
            .join('') +
          ['原长', '最高点', '平衡点', '最低点']
            .map((s, j) => {
              const y = 61 + 38 * j
              return dash(j ? 47 + 84 * (j - 1) : 30, y, 273, y, edge) + label(308, y + 5, s, ink, 14)
            })
            .join('') +
          rep(3, (j) => dim(269, 61 + j * 38, 269, 99 + j * 38, teal)) +
          legend(210, '相邻水平线相差 mg/k') +
          legend(235, '最高点和最低点关于新平衡点对称')
        )
      },
      [
        [
          '只去掉细线拉力',
          String.raw`剪前弹簧托住总质量 $3m$，向上弹力为 $3mg$。剪后瞬间伸长不变，A 的合力变成向上的 $mg$，所以 $a_A=mg/(2m)=g/2$。`,
        ],
        [
          '以新平衡点为中心',
          String.raw`剪线后 A 单独振动，平衡伸长为 $2mg/k$，经过这里时速率最大。初始最低点伸长 $3mg/k$，振幅 $mg/k$。最高点仍伸长 $mg/k$，没有到达原长，选 B、C。`,
        ],
      ],
      250
    )
    function screw(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          panel(-9, -115, 18, 15, 'slate') +
            panel(-18, -105, 36, 62, 'slate') +
            panel(-20, -98, 40, 31, 'jade') +
            r(-15, -63, 30, 17, ivory) +
            rep(10, (j) => r(-13 + j * 3, -54, 1, j % 5 ? 8 : 12, ink)) +
            panel(-10, -45, 20, 20, 'sand') +
            panel(-6, -25, 12, 25, 'slate') +
            r(-4, -22, 4, 19, ivory) +
            r(-10, -33, 20, 4, edge)
        ),
        0,
        k
      )
    }
    examFigure(
      'P2025-重庆-11',
      '竖直安装螺旋测微器，测微螺杆将弹簧压在压力传感器上',
      (i) => {
        if (!i)
          return (
            table(195, 26, 321) +
            panel(53, 24, 10, 171, 'slate') +
            panel(42, 83, 136, 12, 'slate') +
            screw(155, 129, 0.97) +
            coil(155, 129, 155, 173, 10, 6) +
            panel(112, 173, 86, 22, 'jade') +
            r(122, 180, 36, 8, ink) +
            label(252, 119, '测微螺杆', ink, 14) +
            label(227, 153, '弹簧', ink, 14) +
            label(269, 189, '压力传感器', ink, 14) +
            legend(232, '改变弹簧长度，记录对应弹力')
          )
        if (i === 1) {
          const x = (z) => 42 + 23.8 * z,
            u = x(7.415),
            y = (n) => 105 + (41.5 - n) * 13.5
          return (
            panel(13, 58, 302, 101, 'slate') +
            r(18, 63, 292, 90, ivory) +
            l(20, 105, 315, 105, ink, 1.8) +
            rep(
              8,
              (j) =>
                l(x(j), 105, x(j), 125, ink, 1.6) +
                (j < 7 ? l(x(j + 0.5), 105, x(j + 0.5), 85, ink, 1.6) : '') +
                (j % 5 ? '' : label(x(j), 145, '' + j, ink, 14))
            ) +
            panel(u, 25, 128, 155, 'slate') +
            r(u + 4, 30, 119, 145, '#daefef') +
            rep(10, (j) => {
              const n = 37 + j
              return (
                l(u, y(n), u + (n % 5 ? 40 : 64), y(n), ink, 1.6) +
                (n % 5 ? '' : label(u + 87, y(n) + 5, '' + n, ink, 15))
              )
            }) +
            l(184, 105, u + 44, 105, brick, 2.2) +
            label(112, 43, '固定刻度 7 mm', teal, 14) +
            label(300, 110, '41.5 格', brick, 14) +
            legend(205, '7.5 mm 的半毫米刻线尚未露出') +
            legend(233, '7.000 mm + 0.415 mm = 7.415 mm')
          )
        }
        const X = (n) => 50 + 18 * (n - 4),
          Y = (z) => 171 - 49 * z,
          F = (n) => 0.184 * (17.6 - n)
        return (
          grid(50, 24, 252, 147, 18, 24.5) +
          axis(50, 171, 336, 13, '', '') +
          label(37, 17, 'F/N', ink, 14) +
          label(329, 156, 'l/mm', ink, 14) +
          rep(3, (j) => label(30, Y(j) + 5, '' + j, ink, 14)) +
          [4, 6, 8, 10, 12, 14, 16].map((a) => label(X(a), 191, '' + a, ink, 14)).join('') +
          l(X(5.4), Y(F(5.4)), X(17.6), Y(0), blue, 2.5) +
          (i === 2
            ? [6, 16].map((a) => bright(X(a), Y(F(a)), teal)).join('') +
              dash(X(6), Y(F(6)), X(6), Y(F(16)), teal) +
              dash(X(6), Y(F(16)), X(16), Y(F(16)), teal) +
              label(146, 133, '10.0 mm', teal, 15) +
              label(200, 52, '下降约 1.84 N', blue, 14) +
              legend(231, '两点取自拟合直线，横向变化换成 0.0100 m')
            : bright(X(17.6), 171, brick) +
              label(X(17.6), 191, '17.6', brick, 14) +
              arrow(254, 103, X(17.6), 163, brick, 2.3) +
              label(207, 69, '弹力降为零', brick, 15) +
              legend(231, '直线与长度轴相交的位置对应弹簧原长'))
        )
      },
      [
        [
          '两部分相加',
          String.raw`固定刻度露出 $7\,\mathrm{mm}$，还没到 $7.5\,\mathrm{mm}$。基准线约对准第 $41.5$ 格，补上 $41.5\times0.01=0.415\,\mathrm{mm}$，合计 $7.415\,\mathrm{mm}$。`,
        ],
        [
          '斜率取绝对值',
          String.raw`受压时 $F=k(l_0-l)$，长度增加，弹力减小。沿直线从 $6.0$ 到 $16.0\,\mathrm{mm}$，弹力约减小 $1.84\,\mathrm N$。所以 $k\approx1.84/0.0100=184\,\mathrm{N/m}$。`,
        ],
        [
          '横截距读原长',
          String.raw`当 $F=0$ 时，弹簧恰好恢复原长。延长拟合直线到横轴，读得 $l_0=17.6\,\mathrm{mm}$，保留三位有效数字。`,
        ],
      ],
      249
    )
    examFigure(
      'P2026-浙江（1月）-3',
      '运动员俯卧在钢架雪车上，沿有阻力的斜赛道滑行',
      (i) => {
        const h = 109,
          s = Math.sin(Math.PI / 10),
          c = Math.cos(Math.PI / 10)
        const track = () =>
          l(170 - 153 * c, h - 153 * s, 170 + 160 * c, h + 160 * s, edge, 4) + skeletonSled(170, h, 1.35, 18)
        if (!i)
          return (
            coast(176) +
            rep(5, (j) => fir(28 + j * 28, 57 + j * 7, 1.1)) +
            f('M0 59L360 171V198H0Z', '#c4dde2') +
            l(0, 59, 360, 171, ivory, 8) +
            l(0, 59, 360, 171, edge, 2) +
            skeletonSled(164, 110, 1.71, 17.28) +
            arrow(229, 90, 306, 114, blue, 2.8) +
            label(271, 78, '滑行方向', blue, 14) +
            legend(227, '赛道倾斜，运动员与钢架雪车一起滑行')
          )
        if (i === 1)
          return (
            track() +
            g(170, h, outlined(0, -12, 0, -88, teal, 3.4), 18) +
            g(170, h, outlined(-35, 0, -109, 0, brick, 2.9), 18) +
            outlined(174, 98, 174, 184, blue, 3.2) +
            label(251, 38, '支持力', teal, 15) +
            label(66, 55, '阻力', brick, 15) +
            label(205, 174, '重力', blue, 15) +
            legend(205, '重力竖直，支持力垂直赛道，两者不共线') +
            legend(232, '有阻力做负功，转弯时速度方向也变化')
          )
        return (
          track() +
          g(
            170,
            h,
            outlined(0, 0, 0, -85, teal, 3.5) + outlined(0, 0, 0, 85, brick, 3.5) + hinge(0, 0, 0.76),
            18
          ) +
          label(257, 40, '赛道推车', teal, 15) +
          label(85, 166, '车压赛道', brick, 15) +
          legend(229, '同一接触处，沿法线方向等大反向')
        )
      },
      [
        [
          '先检查整体受力',
          '赛道倾斜，重力与支持力方向并不相反。阻力做负功，整体机械能减少。转弯时即便速率不变，速度方向仍改变，所以有加速度。',
        ],
        [
          '交换施力和受力对象',
          '单看雪车与赛道的接触面。赛道对雪车有垂直于赛道的支持力，雪车同时对赛道有等大的压力，方向相反，作用在两个物体上。选 D。',
        ],
      ],
      248
    )
  }
})()
;(() => {
  const { t, r, l, dot, g, vec, tag, arc, arrow, axis, grid, label, dash, ink, teal, blue, gray, rust } =
    islandInk
  const { belt, crate, spring } = inkMachines
  examFigure(
    'P2024-安徽-4',
    '物块从下端静止放上传送带，带面匀速上行，中途达到带速',
    (k) => {
      const a = k === 2 ? 135 : 51,
        cx = 41 + a * Math.cos(Math.PI / 6) - 6,
        cy = 150 - a / 2 - 12 * Math.cos(Math.PI / 6)
      const system = g(
        41,
        150,
        belt(0, 0, 176, 17) +
          crate(a, 0, 30, 24, 'sand') +
          (k ? arrow(a, -12, a + (k === 2 ? 26.5 : 43), -12, rust) + arrow(a, -12, a, -58, teal) : ''),
        -30
      )
      return (
        r(0, 0, 360, 184, '#eef7f1') +
        dash(41, 150, 137, 150) +
        arc(41, 150, 48, -30, 0, gray) +
        t(110, 137, 'θ', gray) +
        system +
        arrow(87, 164, 133, 137, blue) +
        label(159, 158, '带速 v₀', blue) +
        (k
          ? dot(cx, cy, 2.8, ink) +
            vec(cx, cy, cx, cy + 53, 'mg', cx + 16, cy + 53, ink) +
            label(cx - 33, cy - 36, 'N', teal) +
            label(cx + 27, cy - 35, k === 2 ? '静摩擦' : '滑动摩擦', rust)
          : label(45, 92, '轻放', ink)) +
        (k
          ? grid(233, 49, 95, 88, 19, 22) +
            axis(233, 137, 338, 37, 't', 'v') +
            t(219, 77, 'v₀', blue) +
            dash(233, 73, 330, 73, blue) +
            dash(283, 73, 283, 137, gray) +
            t(283, 154, 't₀') +
            l(233, 137, 283, 73, teal, 2.7) +
            (k === 2 ? l(283, 73, 329, 73, teal, 2.7) : '') +
            dot(283, 73, 3, teal)
          : tag(274, 74, 't₀ 时共速') + t(274, 102, '之后如何运动？', teal)) +
        t(
          180,
          200,
          k === 0 ? '沿斜面向上取正方向' : k === 1 ? '共速前，合力沿斜面向上' : '共速后，沿斜面合力为零',
          ink
        )
      )
    },
    [
      [
        '滑动阶段',
        String.raw`取物块为研究对象。带面相对物块向上，滑动摩擦力沿斜面向上。由能加速上行可知 $a=\mu g\cos\theta-g\sin\theta>0$，且 $a$ 恒定。`,
      ],
      [
        '检查共速后',
        String.raw`共速后所需静摩擦力为 $mg\sin\theta$，小于原滑动摩擦力，能保持同速。$v$ 先线性增大再保持不变，$a$ 在 $t_0$ 由正值突变为零。选 C。`,
      ],
    ],
    213
  )
  examFigure(
    'P2025-福建-8',
    '长水平带上由轻弹簧相连的 A、B，带速 1 m/s，初速分别为 2 m/s 和零',
    (k) => {
      const a = 82,
        b = k === 0 ? 270 : 225
      return (
        r(0, 0, 360, 150, '#eaf6f3') +
        belt(29, 105, 331, 24) +
        crate(a, 105, 48, 34, 'sand', 'A') +
        crate(b, 105, 58, 38, 'jade', 'B') +
        spring(a + 24, 85, b - 29, 8, 8) +
        vec(140, 141, 205, 141, '带速 1 m/s', 260, 146, blue) +
        (k === 0
          ? vec(a, 46, a + 110, 46, '2 m/s', 136, 34, teal) +
            tag(b, 30, '静止', gray) +
            t(82, 65, '1 kg') +
            t(b, 61, '2 kg') +
            t(180, 177, '初始弹簧处于原长', gray)
          : k === 1
            ? vec(a, 58, a - 53, 58, '5 N', 54, 46, rust) +
              vec(b, 57, b + 53, 57, '5 N', 252, 45, rust) +
              t(180, 20, '共速前，相对带面滑动方向相反') +
              t(180, 171, '两摩擦力抵消，弹簧力是内力', teal) +
              t(180, 193, '1 × 2 = 1 × 1 + 2vB', ink)
            : t(180, 21, 'A 首次与带同速') +
              vec(a, 58, a + 70, 58, '1 m/s', 121, 46, teal) +
              vec(b, 53, b + 35, 53, '0.5 m/s', 279, 37, teal) +
              t(180, 170, '两道划痕之和由摩擦生热确定', ink) +
              t(180, 192, '再逐时比较两块相对带面的速率', rust))
      )
    },
    [
      [
        '两物块和弹簧',
        String.raw`A 相对带面向右滑，B 相对带面向左滑，两摩擦力各 $5\ \mathrm N$。系统水平动量守恒，$v_A+2v_B=2$。A 首次达到 $1\ \mathrm{m/s}$ 时，B 的速度为 $0.5\ \mathrm{m/s}$。`,
      ],
      [
        '划痕分配',
        String.raw`初动能 $2\ \mathrm J$，末动能和弹性势能各 $0.75\ \mathrm J$，差值为摩擦热，故两划痕总长 $0.5/5=0.10\ \mathrm m$。除初始时刻，$v_A-1<1-v_B=v_A/2$，A 的划痕短于 $0.05\ \mathrm m$。选 B、D。`,
      ],
    ],
    208
  )
})()
;(() => {
  const {
    t,
    r,
    p,
    g,
    ball,
    dim,
    vec,
    arrow,
    label,
    curve,
    dash,
    rep,
    ink,
    teal,
    blue,
    gray,
    rust,
    pine,
    mint,
    peach,
    tile,
    bulb,
    dot,
  } = islandInk
  const { coast, pier, wheel } = inkMachines
  function rider(x, y) {
    return g(
      x,
      y,
      wheel(-13, -6, 6) +
        wheel(13, -6, 6) +
        p('M-13 -6L-2 -7L6 -16L13 -6M-2 -7L-9 -16', rust, 2.8) +
        tile(
          -13,
          -33,
          [
            '......aaa..',
            '.....abbba.',
            '.....abccc.',
            '.....aadd..',
            '...eeeaa...',
            '..efeeed...',
            '.efee.aaddd',
            '..aaa......',
            'aaaaaa.....',
            '.....aa....',
            '....aa.....',
            '....aaa....',
          ],
          { a: ink, b: peach, c: '#dcf9ff', d: rust, e: blue, f: mint },
          2
        )
    )
  }
  examFigure(
    'P2024-海南-3',
    '骑车人从左侧平台水平飞出，跨过 25 m 宽的河流，落在右侧较低平台',
    (k) => {
      const x = 70,
        y = 86,
        u = 295,
        z = 131
      return (
        coast(156, 360) +
        pier(0, y, x, 70) +
        pier(u, z, 65, 25) +
        dash(x, y, u + 33, y, gray) +
        dim(320, y, 320, z) +
        label(338, 114, k === 2 ? '5 m' : 'h', rust, 13) +
        rider(x - 20, y) +
        vec(x, y - 25, x + 90, y - 25, '25 m/s', 115, 49, teal) +
        dim(x, 27, u, 27) +
        label(182, 20, '河宽 25 m', ink) +
        (k === 1
          ? arrow(x, y + 9, u, y + 9, blue) + label(183, 113, '水平方向用时 1 s', blue)
          : curve((i) => [x + 225 * i, y + 45 * i * i], 0, 1, teal, 2.2, 48, k ? 'none' : '5 4')) +
        (k === 2
          ? rep(5, (i) => ball(x + (225 * i) / 4, y + 45 * (i / 4) ** 2, 4, 'clay')) +
            vec(204, 102, 204, 143, 'g', 219, 140, rust)
          : '') +
        t(
          180,
          178,
          ['忽略阻力，把人和车视为一个质点', '水平方向不受力，速度不变', '竖直初速度为零，重力使它下落'][k]
        )
      )
    },
    [
      [
        '水平定时间',
        String.raw`忽略空气阻力，离开平台后只有重力。水平方向有 $25\ \mathrm m=(25\ \mathrm{m/s})t$，过河的时间为 $1\ \mathrm s$。`,
      ],
      [
        '竖直求落差',
        String.raw`同一秒内，竖直初速度为零，$h=gt^2/2=5\ \mathrm m$。两平台高度差是这段时间内的竖直位移大小。选 B。`,
      ],
    ],
    192
  )
  examFigure(
    'P2024-浙江（1月）-8',
    '水从离地 2h 处水平喷出，穿过高 h 的桶口中心，落到桶底远端 A',
    (k) => {
      const start = 49,
        end = 283,
        bottom = 156,
        top = 34,
        mid = 95
      const center = start + (end - start) / Math.sqrt(2),
        left = 2 * center - end
      const pt = (t) => [start + (end - start) * t, top + (bottom - top) * t * t]
      return (
        r(0, 0, 360, 167, '#e8f6f5') +
        r(0, 24, 47, 21, ink) +
        r(0, 26, 47, 17, '#7a9b9c') +
        r(0, 27, 45, 4, '#c8dcd7') +
        r(39, 21, 10, 27, ink) +
        r(41, 23, 5, 23, gray) +
        r(left, mid, end - left, 61, '#d9ecdc') +
        p(`M${left} 95V156H283V95`, pine, 4) +
        r(left - 4, mid, 11, 5, teal) +
        r(end - 6, mid, 11, 5, teal) +
        dim(21, top, 21, bottom) +
        label(22, 100, '2h') +
        dim(322, mid, 322, bottom) +
        label(336, 131, 'h') +
        dash(46, top, 302, top, gray) +
        dash(55, mid, end + 25, mid, gray) +
        dash(center, mid, center, bottom, teal) +
        dim(left, 174, end, 174) +
        label(center, 178, 'D') +
        curve(pt, 0, 1, blue, 2.7) +
        rep(10, (j) => dot(...pt((j + 1) / 10), 2.6, '#408faa')) +
        bulb(center, mid, 4, teal) +
        label(center + 6, mid - 13, k ? 't₁' : '中心', teal) +
        dot(end, bottom, 4, rust) +
        label(end + 16, bottom + 6, 'A', rust) +
        (k
          ? arrow(58, top, 110, top, teal) +
            label(85, 25, 'v₀', teal) +
            label(252, 23, '到桶口下落 h', ink) +
            label(252, 55, '到桶底下落 2h', ink) +
            label(304, 139, 't₂', rust)
          : '') +
        (k === 2
          ? arrow(center, 125, end, 125, rust, 2, 7, '', true) + label((center + end) / 2, 119, 'D/2', rust)
          : '') +
        t(180, 204, ['只研究一个水滴的运动', '两个时刻都从离开管口算起', '桶内的水平位移对应时间差'][k])
      )
    },
    [
      [
        '从同一起点计时',
        String.raw`水滴刚离开管口时竖直速度为零。到桶口中心的时间 $t_1=\sqrt{2h/g}$，到底的时间 $t_2=\sqrt{4h/g}$。经过桶口时竖直速度已经不为零。`,
      ],
      [
        '取桶内一段',
        String.raw`从桶口中心到桶底边沿的水平位移是 $D/2$，满足 $v_0(t_2-t_1)=D/2$，所以 $v_0=\dfrac{D}{2(2-\sqrt{2})}\sqrt{g/h}$。选 C。`,
      ],
    ],
    217
  )
})()
;(() => {
  const {
    t,
    r,
    tile,
    dash,
    arrow,
    vec,
    curve,
    tag,
    ink,
    teal,
    mint,
    pine,
    blue,
    gray,
    rust,
    peach,
    bulb,
    label,
    dim,
    rep,
  } = islandInk
  const frog = (x, y) =>
    tile(
      x - 16,
      y - 18,
      [
        '...kk..kk...',
        '..kwkggkwk..',
        '..kggggggk..',
        '.kgghhhgggk.',
        'kgkggkkggkk.',
        'kgghhhhhhgk.',
        '.kkggggggk..',
        'kkk.k...kkk.',
      ],
      { k: ink, g: '#6dac56', h: '#dfeda7', w: '#fff' },
      2.4
    )
  const bug = (x, y) =>
    tile(
      x - 8,
      y - 10,
      ['.bb..bb.', 'bwwbbwbb', '.bbkkbb.', '..kyyk..', '.kkyykk.', '..kkkk..'],
      { k: ink, b: blue, w: '#fff', y: peach },
      2
    )
  examFigure(
    'P2022-重庆-14',
    '蛙从 M 水平跳出，虫从 x 轴静止起飞，向左上方做匀加速直线运动',
    (k) => {
      // Use H as a common scale. For k=3/4 draw both admissible meetings.
      const x = 101,
        y = 159,
        H = 113
      const source = [1.68, 1 + (2 * Math.sqrt(2)) / 3, 4 / 3, 26 / 15, 14 / 15][k]
      const sourceX = x + H * source
      function paths(z, c, txt) {
        const dx = H * (source - (4 * z) / 3),
          h = H * (1 - z)
        const px = x + dx,
          py = y - H * z
        return (
          curve((a) => [x + dx * a, y - H + h * a * a], 0, 1, c, 2.2, 55) +
          dash(px, py, sourceX, y, c, 1.7, '5 3') +
          bulb(px, py, 4, c) +
          label(px + (dx < 0 ? -16 : 18), py - 7, txt, c)
        )
      }
      return (
        r(0, 0, 360, 185, '#eaf7f1') +
        r(0, 159, 360, 4, '#afdbb7') +
        arrow(18, y, 343, y, ink, 1.4) +
        arrow(x, y + 7, x, 15, ink, 1.4) +
        t(346, 177, 'x') +
        t(86, 17, 'y') +
        t(x - 9, y + 18, 'O') +
        dim(35, y - H, 35, y) +
        label(35, 102, 'H', teal) +
        dash(35, y - H, x, y - H, gray) +
        t(x - 28, y - H - 13, 'M') +
        frog(x, y - H) +
        bug(sourceX, y) +
        t(sourceX, y + 19, '虫起点', rust, 13) +
        (!k
          ? vec(x + 21, y - H, x + 84, y - H, 'v', x + 52, 37, teal) +
            vec(sourceX - 6, y - 4.5, sourceX - 62, y - 46.5, 'a', sourceX - 49, y - 57, rust) +
            label(sourceX - 53, y - 11, '37°', rust) +
            tag(218, 80, '蛙、虫计时起点不同')
          : k === 1
            ? paths(0.75, teal, '相遇') +
              dash(x, y - H * 0.75, x + H * (source - 1), y - H * 0.75, gray) +
              label(65, y - H * 0.75 + 5, '3H/4', blue)
            : k === 2
              ? r(28, y - H * 0.25, 297, H * 0.25, '#ffceba66') +
                dash(35, y - H * 0.25, 321, y - H * 0.25, rust) +
                label(167, 150, '蛙不能先出发', rust) +
                paths(0.5, teal, '相遇')
              : paths(0.4, teal, '①') + paths(0.85, blue, '②')) +
        t(
          180,
          203,
          [
            '向右为正，分别记录蛙和虫的用时',
            '从相遇高度分别倒推竖直位移',
            '虫的用时至少等于蛙的用时',
            '同一出发点，两次向右平跳',
            '另一个出发点，第二次向左平跳',
          ][k]
        )
      )
    },
    [
      [
        '最大速率',
        String.raw`相遇高度为 $3H/4$，蛙下落 $H/4$，故 $t=\sqrt{H/(2g)}$。虫沿直线飞行，水平位移大小为 $(3H/4)\cot37^\circ=H$。由位移比得蛙的最大速率 $4\sqrt{gH}/3$。`,
      ],
      [
        '限制出发范围',
        String.raw`设相遇高度 $zH$。虫竖直加速度为 $g/3$，飞行时间至少等于蛙的下落时间，故 $1/4\le z\le 1$。允许的虫起点满足 $|x/H-4z/3|\le4\sqrt{2(1-z)}/3$。左端最小值在 $z=1/4$ 取得，右端最大值在 $z=1/2$ 取得，故 $(1-\sqrt6)H/3\le x\le2H$。`,
      ],
      [
        '两次同向',
        String.raw`设虫用时为蛙的 $k$ 倍，则 $H=gt^2/2+gk^2t^2/6$。当 $k=\sqrt2$、$\sqrt{17}$ 时，虫的水平位移大小依次为 $8H/15$、$17H/15$，蛙的跳跃时间之比为 $2:1$。两次都向右则 $x-8H/15=2(x-17H/15)$，解得 $x=26H/15$，$v=\sqrt{30gH}/5$。`,
      ],
      [
        '两次反向',
        String.raw`若起点在两个临界横坐标之间，第一次向右、第二次向左。$x-8H/15=2(17H/15-x)$，得 $x=14H/15$，$v=\sqrt{30gH}/15$。若都向左，第一次的水平距离反而较短，与用时比矛盾。`,
      ],
    ],
    218
  )
})()
