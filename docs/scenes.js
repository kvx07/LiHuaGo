'use strict'
// Scientific situations shown alongside the same numerical curve in a lesson.
// x is always the control value in the stated units. u is an optional playback fraction.
const modelArt = (() => {
  const { p, l, o, rep, g, arrow } = plateKit
  const {
    ink,
    teal,
    honey: gold,
    rust,
    gray,
    fog: pale,
    warm,
    blue,
    ice: sky,
    white,
    t,
    r,
    dot,
    crisp,
    chip,
  } = islandInk
  const fmt = changeFmt,
    rad = (deg) => (Math.PI * deg) / 180
  const bg = '#f5faf7',
    ground = '#bddad3',
    dim = '#365d63'
  // These are live SVGs. Write the material details at source so playback
  // never parses and rasterizes a temporary DOM before painting the frame.
  function readout(x, y, str, warmTone) {
    const rim = warmTone ? '#f7c59b' : '#addfcf',
      fill = warmTone ? '#fff0dd' : '#e1f6eb',
      accent = warmTone ? rust : teal
    return (
      crisp(
        chip(x, y - 14, 165, 30, rim, 3) +
          chip(x, y - 15, 165, 28, fill, 3) +
          r(x + 2, y - 9, 3, 16, rim) +
          r(x + 2, y - 9, 3, 6, accent) +
          r(x + 157, y + 8, 5, 2, rim)
      ) + t(x + 82.5, y + 4, str, accent, 13, 'middle', 650)
    )
  }
  const values = (a, b, y = 178) => readout(10, y, a, false) + readout(185, y, b, true)
  const title = (name, extra = '') =>
    t(13, 21, name, dim, 13, 'start', 650) + (extra ? t(347, 21, extra, dim, 13, 'end') : '')
  function floor(x, y, w) {
    return (
      crisp(
        r(x, y + 1, w, 5, '#cadbd6') +
          r(x, y + 5, w, 1, '#9fbcb6') +
          rep(
            Math.floor(w / 12),
            (i) => r(x + 12 * i + 3, y + 2, 7, 1, white) + r(x + 12 * i + 1, y + 2, 1, 4, '#91aea9')
          )
      ) + l(x, y, x + w, y, ink, 1.6)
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
  function ball(x, y, col = teal, radius = 7) {
    const q = Math.max(1, radius * 0.22)
    return (
      o(x, y, radius, col, ink, 1.2) +
      crisp(
        r(x - q * 2, y - q * 2, q * 2, q, '#ffffffcc') +
          r(x - q * 2, y - q, q, q, '#ffffffb0') +
          r(x - q, y + q, q * 3, q, '#081d3728')
      )
    )
  }
  const wheel = (x, y, radius = 5) =>
    dot(x, y, radius, ink) +
    dot(x, y, radius * 0.65, '#8ba8ae') +
    dot(x, y, radius * 0.33, ink) +
    r(x - 1, y - 1, 1.5, 1.5, white)
  function cart(x, y, label, alt = false, w = 40) {
    const c = alt ? rust : teal,
      left = -w / 2,
      trim = alt ? '#f3b571' : '#83cbb7'
    return g(
      x,
      y,
      crisp(
        chip(left, -32, w, 25, ink, 3) +
          chip(left + 1.5, -30.5, w - 3, 21, trim, 2) +
          r(left + 3, -29, w - 6, 17, alt ? warm : pale) +
          r(left + 3, -29, w - 6, 2, white) +
          r(left - 1, -10, w + 2, 3, ink) +
          r(left, -10, w, 1, c) +
          r(left + 1, -9, 2, 2, trim) +
          r(-left - 3, -9, 2, 2, trim)
      ) +
        wheel(-w * 0.31, -5, 4.6) +
        wheel(w * 0.31, -5, 4.6) +
        t(0, -14.2, label, c, 14, 'middle', 650)
    )
  }
  function spring(x, y, u, n = 10) {
    const d = (u - x - 16) / (4 * n)
    return p('M' + x + ' ' + y + 'h8' + rep(n, () => `l${d} -7l${d * 2} 14l${d} -7`) + 'h8', teal, 1.7)
  }
  function bar(x, y, w, f, c) {
    const n = w * Math.max(0, Math.min(1, f))
    return (
      r(x, y, w, 9, '#deebe6') +
      r(x, y + 8, w, 1, '#c9dcd5') +
      r(x, y, n, 9, c) +
      r(x, y + 1, n, 2, '#ffffff55') +
      r(x, y + 7, n, 2, '#04182e25')
    )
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
        return fieldPlate(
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
          205,
          bg
        )
      },
    }
  }
  return {
    ...plateKit,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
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
