'use strict'
const benchChem = (() => {
  const {
    ink,
    edge,
    ivory,
    white,
    pine,
    teal,
    fog,
    ice,
    blue,
    orange,
    rust,
    peach,
    sun,
    rep,
    l,
    o,
    g,
    f,
    crisp,
    r,
    dot,
    t,
    label,
    tag,
    shelf,
  } = islandInk

  const { screw, face, bracket, clamp, pad } = benchInk
  const { wash, tube, droplet, strip } = inkLab

  const { abs } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  const ppt = (depth = 1, color = white, edge = '#71969a') => {
    const d = depth
    const grain = Math.ceil(8 + 17 * d)
    return (
      f(`M-18 ${-14 - 8 * d}q18 ${-1 - 7 * d} 36 0V-14Q15 -2 0 -2Q-14 -2 -18 -14Z`, color) +
      rep(grain, (i) => {
        const xx = -14 + ((i * 17) % 29),
          yy = -9 - abs(xx) * 0.27 - ((i * 23) % 17) * d
        return crisp(r(xx - 2, yy - 2, 4 + (i % 3), 4, edge) + r(xx - 1, yy - 2, 3 + (i % 3), 3, color))
      })
    )
  }
  const ring = (x, y, c = teal) => o(x, y, 5, ivory, edge, 1.4) + dot(x, y, 2.8, c)
  const rack = (x, y, w) =>
    strip(x, y - 62, w, 13, 'sand') +
    rep(
      2,
      (i) => strip(x + 8 + i * (w - 26), y - 63, 10, 68, 'sand') + screw(x + 13 + i * (w - 26), y - 56)
    ) +
    strip(x - 2, y + 2, w + 4, 12, 'sand') +
    screw(x + 9, y + 8) +
    screw(x + w - 9, y + 8)
  const well = (x, y, color, inner = '', frac = 0.58) => tube(x, y, color, 109, 42, frac, inner)
  const stripNote = (x, y, msg, c = teal, w = 137, base = ivory) => tag(x, y, msg, c, 13, w, base)
  const stage = (y = 190, w = 342, x = 9) => shelf(x, y, x + w, 9, 'slate')
  const dropper = (x, y, c = 'water', tilt = 20, fall = true) =>
    g(
      x,
      y,
      strip(-4, -36, 8, 31, 'slate') +
        r(-2, -25, 4, 19, wash(c)) +
        r(-2, -5, 4, 5, edge) +
        r(-1, -4, 2, 4, wash(c)) +
        strip(-8, -50, 16, 22, 'clay') +
        r(-5, -44, 2, 8, peach),
      tilt
    ) + (fall ? droplet(x, y + 9, c, 0.72) : '')
  const pair = (a, b, note = '') => {
    return (
      pad(8, 7, 344, 175) +
      rack(23, 156, 314) +
      [a, b]
        .map(({ title, name, status, color, inner, more = '', frac = 0.58 }, i) => {
          const x = 102 + 156 * i
          return (
            well(x, 156, color, inner, frac) +
            stripNote(x, 28, title, i ? blue : pine, 139, i ? ice : fog) +
            more +
            label(x, 194, name, ink, 13.5) +
            t(x, 216, status, i ? blue : pine, 13.5)
          )
        })
        .join('') +
      (note ? t(180, 240, note, edge, 12.5) : '')
    )
  }
  const thermo = (x, y, h, fill, c = rust) =>
    g(
      x,
      y,
      strip(-6, -h, 12, h, 'slate') +
        r(-4, 5 - h, 8, h - 9, white) +
        r(-2, -6 - fill * (h - 12), 4, 6 + fill * (h - 12), c) +
        rep(10, (i) => r(i % 5 ? -6 : -9, -h + 7 + (i * (h - 14)) / 10, i % 5 ? 4 : 7, 1.5, edge)) +
        o(0, 0, 6.5, c, edge, 1.6) +
        r(-3, -2, 2, 2, white)
    )
  const watch = (x, y, msg) =>
    face(x, y, 91, 34, 'slate', '#1c3e49') +
    l(x + 10, y + 2, x + 24, y + 2, peach, 4) +
    t(x + 46, y + 22, msg, '#d2ffc1', 13)
  const flame = (x, y, k = 1) =>
    g(
      x,
      y,
      f('M-8 0v-6h-3v-8h4v-7h3v-9h4v6h3v7h4v4h3v8H7v5Z', orange) +
        f('M-4 0v-6h-2v-7h3v-6h3v6h3v4h2v6H3v3Z', sun) +
        f('M-2 0v-4h2v-4h2v8Z', ice),
      0,
      k
    )
  const stand = (x, y, h, w = 60) => strip(x - 4, y, 8, h, 'slate') + bracket(x - 18, y + h - 8, w)
  const tongs = (x, y, w) => strip(x, y - 4, w, 8, 'slate') + clamp(x, y)
  return { ppt, well, rack, pair, stage, dropper, stripNote, thermo, ring, watch, flame, stand, tongs }
})()
