'use strict'
const inkStation = (() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    teal,
    ice,
    blue,
    brick,
    pal,
    rep,
    p,
    l,
    o,
    g,
    f,
    r,
    dot,
    label,
    xy,
    arc,
    ball,
    panel,
  } = islandInk
  const { wheel } = inkMachines

  function tower(x, y, k = 1) {
    return g(
      x,
      y,
      p('M-22 0L0 -87L22 0M-16 -23H16L-9 -54H9L-16 -23M-22 0L14 -22M22 0L-14 -22', edge, 3.5) +
        rep(2, (i) => panel(-29 + i * 41, -9, 17, 11, 'slate')) +
        rep(3, (i) => panel(-17 + i * 4, -33 - i * 18, 34 - i * 8, 6, 'clay')) +
        r(-2, -101, 4, 20, edge) +
        ball(0, -103, 5, 'clay'),
      0,
      k
    )
  }
  function signalWave(x, y, left = false, n = 3) {
    return g(
      x,
      y,
      rep(n, (i) => arc(0, 0, 11 + i * 8, -43, 43, i % 2 ? blue : teal, 2.3)),
      left ? 180 : 0
    )
  }
  function rotor(x, y, R, c = 'azure', n = 3, ang = 0) {
    return g(
      x,
      y,
      rep(n, (i) =>
        g(
          0,
          0,
          f('M-4 0L-8 -13L-3 -34H1L3 -12L2 0Z', ink) + f('M-3 -3L-6 -13L-2 -32H0V-6Z', pal(c)[3]),
          (i * 360) / n
        )
      ) + wheel(0, 0, 6, 'slate'),
      ang,
      R / 34
    )
  }
  function turbine(x, y, k = 1) {
    return g(
      x,
      y,
      f('M-8 0H8L4 -81H-4Z', edge) +
        f('M-5 -4H1V-80H-2Z', ice) +
        rotor(0, -78, 37, 'slate', 3, 18) +
        panel(-10, -6, 20, 7, 'slate'),
      0,
      k
    )
  }
  function pv(x, y, k = 1) {
    return g(
      x,
      y,
      rep(2, (i) => r(-25 + i * 46, -24, 5, 25, edge)) +
        f('M-41 -13L-28 -50H40L28 -13Z', ink) +
        rep(12, (i) =>
          g(
            (i % 4) * 16 - 26 - 4 * Math.floor(i / 4),
            -47 + 11 * Math.floor(i / 4),
            f('M0 0H15L12 10H-3Z', i % 3 ? blue : '#3482b1') + l(6, 1, 3, 8, ice, 1.1)
          )
        ) +
        f('M-41 -13H28V-9H-41Z', gray),
      0,
      k
    )
  }
  function compass(x, y, R, angle = 0) {
    return g(
      x,
      y,
      o(0, 0, 40, edge, ink, 2) +
        o(0, 0, 37, ivory, light, 3) +
        rep(24, (j) => l(...xy(0, 0, 36, j * 15), ...xy(0, 0, j % 3 ? 32 : 29, j * 15), gray, 1.2)) +
        g(0, 0, f('M-6 0L0 -28L6 0Z', brick) + f('M-6 0L0 28L6 0Z', blue), angle) +
        ball(0, 0, 4, 'ochre'),
      0,
      R / 40
    )
  }
  function flux(x, y, into = true, z = 6, c = blue) {
    return (
      o(x, y, z, ice, c, 1.5) +
      (into
        ? p(`M${x - z * 0.5} ${y - z * 0.5}l${z} ${z}m0 ${-z}l${-z} ${z}`, c, 1.5)
        : dot(x, y, z * 0.4, c))
    )
  }
  function charge(x, y, negative = false) {
    return (
      ball(x, y, 10, negative ? 'azure' : 'clay') +
      l(x - 5, y, x + 5, y, ink, 2) +
      (negative ? '' : l(x, y - 5, x, y + 5, ink, 2))
    )
  }
  const magnet = (x, y, w = 85, h = 27, n = true) =>
    g(
      x,
      y,
      rep(
        2,
        (i) =>
          panel((i * w) / 2 - w / 2, -h / 2, w / 2, h, Boolean(i) === n ? 'azure' : 'clay') +
          label(((i - 0.5) * w) / 2, 5, Boolean(i) === n ? 'S' : 'N', ink, 14)
      )
    )
  return { tower, signalWave, rotor, turbine, pv, compass, flux, charge, magnet }
})()
