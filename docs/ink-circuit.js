'use strict'
const inkCircuit = (() => {
  const {
    ink,
    edge,
    teal,
    blue,
    brick,
    rust,
    ivory,
    white,
    sun,
    gray,
    g,
    l,
    p,
    o,
    t,
    dim,
    label,
    arrow,
    ball,
    chip,
  } = islandInk
  const { strip } = inkLab
  const link = (d, c = edge, w = 3.5) => p(d, ink, w) + p(d, c, w - 1.8)
  const joint = (x, y, c = ink) => o(x, y, 3.5, c, ink, 1.4)
  const socket = (x, y, c = 'ochre') => o(x, y, 5.4, ivory, ink, 1.6) + ball(x, y, 3.3, c)
  const galv = (x, y, sym = 'A', radius = 14, c = sym === 'V' ? blue : teal) =>
    o(x, y, radius, ivory, c, 2.3) + t(x, y + 5, sym, c, 15, 'middle', 620)
  const res = (x, y, s = '', size = 52, tone = 'ochre', angle = 0, yoff = -14) => {
    return g(x, y, strip(-size / 2, -8, size, 16, tone), angle) + (s ? label(x, y + yoff, s, ink, 13) : '')
  }
  const variable = (x, y, s = 'R', w = 52, c = 'slate') =>
    res(x, y, '', w, c) +
    arrow(x - w * 0.36, y + 18, x + w * 0.36, y - 13, teal, 2.2, 6) +
    (s ? label(x, y - 17, s, teal, 13) : '')
  const source = (x, y, plusLeft = true, angle = 0, sign = true) =>
    g(
      x,
      y,
      l(-8, plusLeft ? -16 : -8, -8, plusLeft ? 16 : 8, ink, 3) +
        l(8, plusLeft ? -8 : -16, 8, plusLeft ? 8 : 16, ink, 3) +
        (sign ? t(plusLeft ? -22 : 22, -8, '+', brick, 16) : ''),
      angle
    )
  const knife = (x, y, closed = false, c = rust, w = 35) =>
    l(x, y, x + w, closed ? y : y - 20, c, 3.2) + socket(x, y) + socket(x + w, y)
  const lamp = (x, y, on = false, R = 15) =>
    o(x, y, R, on ? sun : white, ink, 2.1) +
    [-1, 1].map((j) => l(x - 0.68 * R, y - j * 0.68 * R, x + 0.68 * R, y + j * 0.68 * R, edge, 2)).join('')
  return { link, joint, socket, galv, res, variable, source, knife, lamp }
})()
