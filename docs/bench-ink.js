'use strict'
// The experiment supplies all measured quantities to its renderer. Sprites
// are local to the diagram, so the same artwork also survives a zoom or print.
const labPlates = Object.create(null)
function labPlate(index, height, draw) {
  if (labPlates[index] || !Number.isInteger(index) || typeof draw !== 'function')
    throw Error('重复式样 ' + index)
  labPlates[index] = { height, draw }
}
function labDiagram(index, title, body) {
  return fieldSvg(title, body, labPlates[index].height, 360, '#f5f9f6').replace(
    '<svg ',
    `<svg data-bench="${index}" `
  )
}
const benchInk = (() => {
  const {
    ink,
    edge,
    gray,
    white,
    ivory,
    teal,
    light,
    brick,
    rep,
    p,
    l,
    g,
    t,
    label,
    o,
    crisp,
    chip,
    ball,
    r,
    panel,
    grid,
    arrow,
  } = islandInk
  const { wheel } = inkMachines
  const { strip } = inkLab
  const finish = (n) => Number(n.toFixed(3))
  const screw = (x, y, s = 1) =>
    g(
      x,
      y,
      crisp(r(-2, -2, 4, 4, ink) + r(-1, -1, 3, 3, light) + r(-1, -1, 2, 1, white) + r(0, 0, 2, 1, edge)),
      0,
      s
    )
  const face = (x, y, w, h, hue = 'slate', fill = ivory) => {
    return (
      panel(x, y, w, h, hue, 4) +
      chip(x + 5, y + 5, w - 10, h - 10, fill) +
      rep(2, (i) => screw(x + 3 + i * (w - 7), y + 4) + screw(x + 3 + i * (w - 7), y + h - 5))
    )
  }
  const meter = (x, y, w, name, value, hue = 'jade') => {
    const clr = hue === 'ochre' ? '#ffda7b' : hue === 'azure' ? '#b9e9fc' : '#b4f1c5'
    return (
      face(x, y, w, 52, 'slate', '#143843') +
      chip(x + 6, y + 5, w - 12, 18, '#285461') +
      t(x + w / 2, y + 18, name, '#fff9e9', 12.5) +
      t(x + w / 2, y + 41, value, clr, 15, 'middle', 650)
    )
  }
  const bracket = (x, y, w, color = 'slate') =>
    panel(x, y, w, 9, color) + screw(x + 5, y + 4) + screw(x + w - 5, y + 4)
  const clamp = (x, y, a = 0) =>
    g(x, y, strip(-12, -7, 24, 14, 'slate') + strip(1, -4, 14, 8, 'ochre') + screw(-5, 0, 1.3), a)
  const post = (x, y, h) => strip(x - 4, y, 8, h, 'slate') + bracket(x - 21, y + h - 7, 42)
  const slot = (x, y, h = 53, tone = 'ochre') =>
    strip(x - 5, y, 10, h, tone) + r(x - 1, y + 4, 2, h - 8, edge)
  const track = (x, y, w) =>
    crisp(
      rep(
        2,
        (n) => r(x + 12 + n * (w - 36), y + 8, 12, 6, edge) + r(x + 9 + n * (w - 36), y + 12, 18, 3, ink)
      ) +
        r(x, y, w, 10, ink) +
        r(x + 1, y + 1, w - 2, 7, gray) +
        r(x + 1, y + 1, w - 2, 2, white) +
        r(x + 1, y + 5, w - 2, 2, '#78a5a5') +
        rep(Math.floor(w / 32), (k) => r(x + 5 + 32 * k, y + 5, 4, 1, light))
    )
  const gauge = (x, y, w, n, major = 5, vert = false, tone = 'sand') => {
    const width = 15
    const body =
      panel(0, 0, w + 8, width + 2, tone) +
      r(1, 1, w + 6, width - 1, '#ffe9aa') +
      rep(n + 1, (k) =>
        l(4 + (k * w) / n, 1, 4 + (k * w) / n, k % major === 0 ? 13 : 8, edge, k % major === 0 ? 1.5 : 1)
      )
    return g(x, y, g(-4, 0, body), vert ? 90 : 0)
  }
  const trolley = (x, y, name = '', tone = 'jade') =>
    g(
      x,
      y,
      panel(-26, -30, 52, 22, tone) +
        strip(-28, -12, 56, 6) +
        wheel(-16, -5, 5) +
        wheel(16, -5, 5) +
        (name ? chip(-22, -27, 44, 15, ivory) + t(0, -15, name, ink, 12) : '') +
        r(-31, -21, 5, 5, ink) +
        r(26, -21, 5, 5, ink)
    )
  const drum = (x, y, mode = 'ochre') =>
    g(
      x,
      y,
      strip(-17, -3, 34, 15, mode) +
        strip(-20, 12, 40, 5, 'slate') +
        r(-4, -8, 8, 6, edge) +
        r(-2, -6, 4, 2, white) +
        screw(-11, 4) +
        screw(11, 4)
    )
  const cli = (x, y, value, color = teal) => label(x, y, value, color, 13)
  const pad = (x, y, w, h) =>
    chip(x, y, w, h, '#ecf4eb') + grid(x + 1, y + 1, w - 2, h - 2, 12, 12, '#deebdf')
  const port = (x, y, hue = 'ochre') => o(x, y, 5.5, ivory, ink, 1.5) + ball(x, y, 3.4, hue)
  const wire = (d, c = teal, w = 4.5) => p(d, ink, w) + p(d, c, w - 1.7)
  // Primary readings always use the same domain as the computed values.
  // Leave a full baseline for the x-axis labels even for signed values.
  function graph({ xname, yname, pts, xmax, ymax, neg, curve }) {
    const floor = 151,
      top = 38,
      origin = neg ? (floor + top) / 2 : floor
    const x = (v) => 59 + (265 * v) / xmax,
      y = (v) => origin - ((origin - top) * v) / ymax
    const num = (v) => (Math.abs(v) < 0.001 && v !== 0 ? v.toExponential(1) : finish(v))
    const frame =
      chip(53, 31, 277, 127, '#ecf4eb') +
      grid(59, top, 265, floor - top, 265 / 20, (floor - top) / 12, '#deebdf') +
      rep(5, (i) => {
        const xx = x((xmax * i) / 4),
          v = ymax * (neg ? i / 2 - 1 : i / 4),
          yy = y(v)
        return (
          l(xx, top, xx, floor, '#c2ddd7', 1) +
          l(59, yy, 324, yy, '#c2ddd7', 1) +
          (i % 2
            ? ''
            : t(xx, 174, num((xmax * i) / 4), gray, 12.5) + t(49, yy + 4, num(v), gray, 12.5, 'end'))
        )
      }) +
      arrow(56, origin, 343, origin, edge, 1.7, 7) +
      arrow(59, floor + 5, 59, 25, edge, 1.7, 7) +
      t(11, 18, yname, ink, 13, 'start') +
      t(346, 197, xname, ink, 13, 'end')
    const path =
      curve.length > 1
        ? p(
            curve.map(([a, b], i) => (i ? 'L' : 'M') + finish(x(a)) + ' ' + finish(y(b))).join(' '),
            teal,
            2.3
          )
        : ''
    return fieldSvg(
      '实验图像，横轴 ' + xname + '，纵轴 ' + yname,
      frame + path + pts.map(([a, b]) => o(x(a), y(b), 4.5, brick, white, 1.8)).join(''),
      205
    )
  }
  return {
    screw,
    face,
    meter,
    bracket,
    clamp,
    post,
    slot,
    track,
    gauge,
    trolley,
    drum,
    cli,
    pad,
    port,
    wire,
    graph,
  }
})()
