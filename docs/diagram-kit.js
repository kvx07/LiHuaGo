'use strict'
// Small geometry library for original figures. All labels report givens, never option positions.
const plateKit = (() => {
  const ink = '#193d40',
    teal = '#147368',
    gold = '#e9a441',
    rust = '#ba4a22',
    gray = '#698887',
    pale = '#e6f4ef',
    warm = '#fff0dd',
    blue = '#3377a1',
    sky = '#e2f1f8',
    white = '#fff'
  const t = (x, y, s, c = ink, n = 14, a = 'middle') =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" fill="' +
    c +
    '" font-size="' +
    n +
    '" text-anchor="' +
    a +
    '">' +
    esc(s) +
    '</text>'
  const p = (d, c = ink, w = 1.7, f = 'none', dash = 'none') =>
    '<path d="' +
    d +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" fill="' +
    f +
    '" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="' +
    dash +
    '"/>'
  const l = (x, y, u, v, c = ink, w = 1.7, dash = 'none') =>
    p('M' + x + ' ' + y + 'L' + u + ' ' + v, c, w, 'none', dash)
  const b = (x, y, w, h, f = pale, c = ink, r = 4) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="' +
    f +
    '" stroke="' +
    c +
    '" stroke-width="1.4" rx="' +
    r +
    '"/>'
  const o = (x, y, r = 4, f = teal, c = ink, w = 1.4) =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    f +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '"/>'
  const ellipse = (x, y, rx, ry, f = pale, c = ink) =>
    '<ellipse cx="' +
    x +
    '" cy="' +
    y +
    '" rx="' +
    rx +
    '" ry="' +
    ry +
    '" fill="' +
    f +
    '" stroke="' +
    c +
    '" stroke-width="1.4"/>'
  const rep = (num, fn) => Array.from({ length: num }, (_, i) => fn(i)).join('')
  const g = (x, y, body, ang = 0, scale = 1) =>
    '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + scale + ')">' + body + '</g>'
  const arrow = (x, y, u, v, c = teal, w = 1.8) =>
    l(x, y, u, v, c, w) + g(u, v, p('M0 0L-7 -3V3Z', c, 1, c), (Math.atan2(v - y, u - x) * 180) / Math.PI)
  const dim = (x, y, u, label, c = gray) =>
    p('M' + x + ' ' + (y - 5) + 'v10m0 -5H' + u + 'm0 -5v10', c, 1.2) + t((x + u) / 2, y + 18, label, ink, 13)
  const lab = (x, y, text, width = 110, alt = false, n = 14) =>
    b(x - width / 2, y - 15, width, 30, alt ? warm : pale, 'none', 6) +
    t(x, y + 5, text, alt ? rust : teal, n)
  const graph = (fn, a, z, color = teal, width = 2) =>
    p('M' + rep(Math.ceil(z - a) + 1, (i) => [a + i, fn(a + i).toFixed(2)].join(' ') + ' '), color, width)
  const pic = (title, body, h = 150) =>
    '<div class="island-fig"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ' +
    h +
    '" role="img" aria-label="' +
    esc(title) +
    '" style="display:block;width:100%;height:auto;font:14px system-ui,sans-serif"><title>' +
    esc(title) +
    '</title>' +
    body +
    '</svg></div>'
  const grid = (x, y, w, h, dx, dy) =>
    rep(Math.floor(w / dx) + 1, (i) => l(x + i * dx, y, x + i * dx, y + h, pale, 1)) +
    rep(Math.floor(h / dy) + 1, (i) => l(x, y + i * dy, x + w, y + i * dy, pale, 1))
  const wave = (x, y, len, period, a = 12, color = teal, phase = 0) =>
    graph((i) => y - a * Math.sin(((i - x) * 2 * Math.PI) / period + phase), x, x + len, color)
  const cup = (x, y, w = 55, h = 60, ratio = 0.65, f = sky) =>
    g(
      x,
      y,
      b(1, h * (1 - ratio), w - 2, h * ratio - 1, f, 'none', 0) +
        p('M-4 0H0V' + (h - 3) + 'q0 3 3 3h' + (w - 6) + 'q3 0 3 -3V0h4', ink) +
        l(2, h * (1 - ratio), w - 2, h * (1 - ratio), teal, 1.2) +
        rep(4, (i) => l(2, (h * (i + 1)) / 5, 6 + (i % 2) * 3, (h * (i + 1)) / 5, gray, 1))
    )
  const drop = (x, y, c = blue) =>
    g(x, y, p('M0 -8C0 -6 -5 0 -5 3a5 5 0 1 0 10 0C5 0 0 -6 0 -8Z', c, 1.4, sky))
  const split = (x = 180) => l(x, 20, x, 132, '#d2e5df', 1.2, '3 4')
  const particle = (x, y, sign, r = 12) =>
    o(x, y, r, sign === '+' ? warm : sky, sign === '+' ? rust : blue) +
    t(x, y + 5, sign, sign === '+' ? rust : blue)
  // Process and comparison figures use a common colour key, read left-to-right or top-to-bottom.
  const flow = (title, nodes, over = [], under = []) => {
    const n = nodes.length,
      d = n === 2 ? 194 : 118
    const width = n === 2 ? 124 : 90
    return pic(
      title,
      nodes
        .map((node, i) => {
          const x = 180 + (i - (n - 1) / 2) * d
          return (
            lab(x, 65, node, width, i === n - 1, 13) +
            (i < n - 1 ? arrow(x + width / 2 + 4, 65, x + d - width / 2 - 4, 65, gray) : '') +
            (over[i] ? t(x, 29, over[i], gray, 13) : '') +
            (under[i] ? t(x, 106, under[i], ink, 13) : '')
          )
        })
        .join(''),
      128
    )
  }
  const compare = (title, top, rows) => {
    const h = 49 + rows.length * 35,
      cols = top.length,
      w = 336 / cols
    return pic(
      title,
      [top, ...rows]
        .map(
          (row, i) =>
            b(12, 8 + i * 35, 336, 33, i === 0 ? pale : i % 2 ? white : '#f5f8f6', 'none', 4) +
            row
              .map((cell, j) =>
                t(12 + w * (j + 0.5), 30 + 35 * i, cell, i === 0 ? teal : cell === '？' ? rust : ink, 13)
              )
              .join('')
        )
        .join(''),
      h
    )
  }
  return {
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
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    flow,
    compare,
  }
})()
