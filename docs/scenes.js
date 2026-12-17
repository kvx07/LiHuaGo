'use strict'
// Scientific situations shown alongside the same numerical curve in a lesson.
// x is always the control value in the stated units. u is an optional playback fraction.
const modelArt = (() => {
  const { ink, teal, gold, rust, gray, pale, warm, blue, sky, white, t, p, l, b, o, rep, g, arrow, pic } =
    plateKit
  const fmt = changeFmt,
    rad = (deg) => (Math.PI * deg) / 180
  const bg = '#f5f8f6',
    ground = '#c9dcd5',
    dim = '#58726d'
  const values = (s1, s2, y = 178) =>
    b(10, y - 16, 165, 32, pale, 'none', 7) +
    b(185, y - 16, 165, 32, warm, 'none', 7) +
    t(92.5, y + 5, s1, teal, 13) +
    t(267.5, y + 5, s2, rust, 13)
  const title = (name, extra = '') =>
    t(13, 21, name, dim, 13, 'start') + (extra ? t(347, 21, extra, dim, 13, 'end') : '')
  function floor(x, y, w) {
    return (
      b(x, y, w, 6, bg, 'none', 1) +
      rep(Math.floor(w / 10), (i) => l(x + 10 * i + 2, y + 5, x + 10 * i + 7, y, ground, 1.4)) +
      l(x, y, x + w, y, ink, 1.6)
    )
  }
  function segment(x, y, u, v, c = teal, w = 2.4) {
    const len = Math.hypot(x - u, y - v)
    if (len < 0.02) return ''
    return len > 8 ? arrow(x, y, u, v, c, w) : l(x, y, u, v, c, w)
  }
  function east(x, y, s, c = teal) {
    return segment(x, y, x + s, y, c)
  }
  function north(x, y, s, c = teal) {
    return segment(x, y, x, y - s, c)
  }
  function ball(x, y, col = teal, r = 7) {
    return (
      o(x, y, r, col, ink, 1.2) + o(x - r * 0.33, y - r * 0.37, Math.max(1, r * 0.25), '#ffffff9c', 'none')
    )
  }
  const wheel = (x, y, r = 5) => o(x, y, r, ink, ink) + o(x, y, r * 0.42, '#b8d2d1', 'none')
  function cart(x, y, label, alt = false, w = 40) {
    const c = alt ? rust : teal
    return g(
      x,
      y,
      b(-w / 2, -31, w, 25, alt ? warm : pale, c, 4) +
        wheel(-w * 0.31, -5, 4.6) +
        wheel(w * 0.31, -5, 4.6) +
        t(0, -13, label, c, 14)
    )
  }
  function spring(x, y, u, n = 10) {
    const d = (u - x - 16) / (4 * n)
    return p('M' + x + ' ' + y + 'h8' + rep(n, () => `l${d} -7l${d * 2} 14l${d} -7`) + 'h8', teal, 1.7)
  }
  function bar(x, y, w, f, c) {
    return b(x, y, w, 9, '#e9efec', 'none', 4) + b(x, y, Math.max(0, Math.min(w, w * f)), 9, c, 'none', 4)
  }
  function row(y, label, f, v, c = teal, w = 98) {
    return (
      t(14, y + 4, label, ink, 13, 'start') + bar(w, y - 5, 256 - w, f, c) + t(345, y + 4, v, c, 14, 'end')
    )
  }
  const dots = (x, y, n, step = 13, c = teal, cap = 12) =>
    rep(n, (i) => o(x + (i % cap) * step, y + Math.floor(i / cap) * step, step * 0.29, c, 'none'))
  const graph = (fn, n = 100, c = teal, w = 2, dash = 'none') =>
    p(
      'M' +
        rep(
          n + 1,
          (i) =>
            fn(i / n)
              .map((v) => Number(v.toFixed(2)))
              .join(' ') + ' '
        ),
      c,
      w,
      'none',
      dash
    )
  const dash = (x, y, u, v, c = gray) => l(x, y, u, v, c, 1.2, '4 4')
  function scene(id, name, note, fn, duration = 0) {
    if (probeScenes[id] || !changes[id]?.fn) throw Error('Invalid scene ' + id)
    const m = changes[id]
    probeScenes[id] = {
      title: name,
      note,
      duration,
      draw: (x, u = 1) => {
        const v = m.fn(x)
        return pic(
          name +
            '。' +
            m.x +
            fmt(x, m.xu) +
            '，' +
            m.y +
            fmt(v, m.yu) +
            '。' +
            (typeof note === 'function' ? note(x, u) : note),
          fn(x, v, u),
          205
        )
      },
    }
  }
  return {
    ...plateKit,
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    values,
    title,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    dots,
    graph,
    dash,
  }
})()
