'use strict'
const inkBonds = (() => {
  const { ink, teal, brick, rep, l, o, label, xy, ball, dot } = islandInk
  // Ring vertices start at the top and run clockwise. Double bonds sit
  // inside the shared edge so a fused ring never needs an extra carbon.
  function polygon(x, y, R, n = 6, a = -90) {
    return Array.from({ length: n }, (_, j) => xy(x, y, R, a + (j * 360) / n))
  }
  function skeleton(pts, double = [], c = ink, offset = 4, w = 1.95, accent = c, omit = []) {
    return rep(pts.length, (j) => {
      const [x, y] = pts[j],
        [u, v] = pts[(j + 1) % pts.length]
      if (omit.includes(j)) return ''
      const k = offset / Math.hypot(u - x, v - y)
      const dx = k * (u - x),
        dy = k * (v - y)
      return (
        l(x, y, u, v, double.includes(j) ? accent : c, w) +
        (double.includes(j)
          ? l(
              x + dx * 0.72 - dy,
              y + dy * 0.72 + dx,
              u - dx * 0.72 - dy,
              v - dy * 0.72 + dx,
              accent,
              w * 0.87
            )
          : '')
      )
    })
  }
  function ring(x, y, R, d = [], c = ink, accent = c, start = -90) {
    return skeleton(polygon(x, y, R, 6, start), d, c, Math.min(5, R * 0.164), R >= 28 ? 2.3 : 1.9, accent)
  }
  const bond = (x, y, u, v, n = 1, c = ink, b = 4, w = 1.9) => {
    const a = Math.atan2(v - y, u - x)
    return rep(n, (i) => {
      const h = (i - (n - 1) / 2) * b
      return l(x - h * Math.sin(a), y + h * Math.cos(a), u - h * Math.sin(a), v + h * Math.cos(a), c, w)
    })
  }
  function species(x, y, s, c = brick, n = 14) {
    return label(x, y + n * 0.34, s, c, n)
  }
  // Electron-shell comparison. Radii are schematic. Only the population
  // of each layer and the number on the nucleus encode measured counts.
  function shells(x, y, charge, pop, R = 49, col = 'jade') {
    return (
      rep(pop.length, (j) => {
        const h = ((j + 1) * R) / pop.length
        return (
          o(x, y, h, 'none', '#79a9a3', 1.4) +
          rep(pop[j], (k) => dot(...xy(x, y, h, (360 * k) / pop[j] + (j % 2 ? 22.5 : -73)), 3.1, teal))
        )
      }) +
      ball(x, y, 14, col) +
      label(x, y + 4, '+' + charge, ink, 12.5)
    )
  }
  return { polygon, skeleton, ring, bond, species, shells }
})()
