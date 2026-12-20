'use strict'
;
// diagram-kit.js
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
  const cup = (x, y, w = 55, h = 60, ratio = 0.65, f = sky) => inkLab.beaker(x, y, w, h, ratio, f)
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
;
// illustration.js
'use strict'
// Art for data-bearing figures. Keep the measured geometry (rays, vectors,
// graphs, joints) continuous even when the objects around it use a pixel grid.
const islandInk = (() => {
  const { rep, p, l, o, ellipse, g } = plateKit
  const ink = '#153b42',
    edge = '#365c60',
    gray = '#55716f',
    light = '#b2cfc8',
    line = '#d7e8e2',
    ivory = '#fffdf5',
    white = '#ffffff',
    pine = '#125c55',
    teal = '#05776b',
    mint = '#6ed0ae',
    fog = '#d9f3e9',
    ice = '#def4f6',
    blue = '#206697',
    sea = '#2892b6',
    brick = '#a13920',
    orange = '#d9572c',
    rust = '#ba4821',
    peach = '#ffb370',
    warm = '#ffead4',
    honey = '#edac3a',
    sun = '#ffdc74',
    plum = '#72469b',
    lilac = '#efe6fc'
  const paint = {
    jade: [ink, '#176863', '#2ca18b', mint, '#b7efc9', '#f3ffe6'],
    clay: ['#542f2b', '#9f4329', '#e76636', '#ffa95f', '#ffe7a1', '#fff3db'],
    ochre: ['#534230', '#975a2a', '#d18b30', '#f7bd4a', '#ffe58a', '#fff5cf'],
    azure: ['#18374c', '#235475', '#2889b7', '#67c7db', '#adebec', '#f1fffb'],
    slate: ['#173b45', '#345860', '#5b7f88', '#88afb5', '#bad7d6', '#effbfa'],
    sand: ['#52382b', '#8a5033', '#b47546', '#da9d63', '#f1c486', '#ffe1a8'],
    iris: ['#353255', '#69498c', '#9677bb', '#c598dc', '#ebd1fc', '#fff0ff'],
    rose: ['#721d39', '#a63c54', '#e35877', '#fb96a2', '#ffd6c2', '#fff2e7'],
  }
  const pal = (color = 'jade') => (Array.isArray(color) ? color : paint[color] || paint.jade)
  const num = (n) => Math.round(n * 1000) / 1000
  const f = (d, c) => `<path d="${d}" fill="${c}"/>`
  const crisp = (body) => `<g data-material="1" shape-rendering="crispEdges">${body}</g>`
  const group = (body, props) => `<g ${props}>${body}</g>`
  const tint = (opacity, body) => group(body, `opacity="${opacity}"`)
  const layer = (id, body) => group(body, `data-detail="${id}"`)
  const r = (x, y, w, h, c) =>
    w > 0 && h > 0 ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>` : ''
  const dot = (x, y, r, c) => o(x, y, r, c, 'none', 0)
  const bulb = (x, y, rad, c = teal) => o(x, y, rad, white, c, 2.4)
  const glyphs = (x, y, msg, c = ink, size = 14, align = 'middle', weight = 550, halo = '') =>
    `<text x="${num(x)}" y="${num(y)}" font-weight="${weight}" fill="${c}" font-size="${size}" text-anchor="${align}"${halo ? ` stroke="${halo}" stroke-width="3" stroke-linejoin="round" paint-order="stroke"` : ''}>${esc(msg)}</text>`
  const t = (x, y, s, c = ink, n = 14, a = 'middle', w = 550) => glyphs(x, y, s, c, n, a, w)
  const sub = (x, y, s, c = gray, a = 'middle') => t(x, y, s, c, 12.5, a, 500)
  const label = (x, y, s, c = ink, n = 14, a = 'middle', hue = '#fafff8') =>
    glyphs(x, y, s, c, n, a, 650, hue)
  const tag = (x, y, s, c = teal, n = 14, width = 0, fill = white) => {
    const w =
      width || Math.round(13 + [...s].reduce((m, z) => m + (z.charCodeAt(0) > 12000 ? n : 0.62 * n), 0))
    return chip(x - w / 2, y - 15, w, 21, fill) + t(x, y, s, c, n, 'middle', 620)
  }
  const chip = (x, y, w, h, c = white, k = 2) =>
    f(
      `M${x + k} ${y}h${w - 2 * k}v${k}h${k}v${h - 2 * k}h-${k}v${k}h-${w - 2 * k}v-${k}h-${k}v${-h + 2 * k}h${k}Z`,
      c
    )
  const dash = (x, y, u, v, c = '#608f8d', s = 1.25, d = '4 4') => l(x, y, u, v, c, s, d)
  const arrow = (x, y, u, v, c = teal, w = 2.2, head = 8, d = '', twice = false) => {
    const dist = Math.hypot(v - y, u - x)
    if (dist < 0.01) return ''
    const a = Math.atan2(v - y, u - x),
      z = (a * 180) / Math.PI
    const k = Math.min(head, dist * 0.42)
    const dx = 0.72 * k * Math.cos(a),
      dy = 0.72 * k * Math.sin(a)
    const lead = f(`M0 0L${-k} ${-k * 0.48}L${-k * 0.8} 0L${-k} ${k * 0.48}Z`, c)
    return (
      l(x + (twice ? dx : 0), y + (twice ? dy : 0), u - dx, v - dy, c, w, d || 'none') +
      g(u, v, lead, z) +
      (twice ? g(x, y, lead, z + 180) : '')
    )
  }
  const vec = (x, y, u, v, text, tx, ty, c = teal, w = 2.5) =>
    arrow(x, y, u, v, c, w, 8.8) + label(tx, ty, text, c)
  const dim = (x, y, u, v, c = gray, k = 4) => {
    let a = Math.atan2(v - y, u - x)
    const dx = k * Math.sin(a),
      dy = k * Math.cos(a)
    return (
      l(x - dx, y + dy, x + dx, y - dy, c, 1.25) +
      l(u - dx, v + dy, u + dx, v - dy, c, 1.25) +
      l(x, y, u, v, c, 1.25)
    )
  }
  const brace = (x, y, u, text, c = gray, dy = 18) =>
    dim(x, y, u, y, c) + label((x + u) / 2, y + dy, text, c, 13)
  const grid = (x, y, w, h, dx, dy = dx, c = line) =>
    rep(Math.floor(w / dx) + 1, (i) => l(x + i * dx, y, x + i * dx, y + h, c, 1)) +
    rep(Math.floor(h / dy) + 1, (i) => l(x, y + i * dy, x + w, y + i * dy, c, 1))
  const axis = (x, y, u, v, tx = 't', ty = 'v', low = y + 5, from = x - 6) => {
    return (
      arrow(from, y, u, y, ink, 1.65, 7) +
      arrow(x, low, x, v, ink, 1.65, 7) +
      (ty ? t(x - 8, v + 5, ty, ink, 14, 'end') : '') +
      (tx ? t(u + 6, y + 5, tx, ink, 14, 'start') : '')
    )
  }
  const path = (fn, a, b, n = 60) =>
    'M' +
    rep(
      n + 1,
      (i) =>
        fn(a + ((b - a) * i) / n)
          .map(num)
          .join(' ') + ' '
    )
  const curve = (fn, a, b, c = teal, w = 2.4, n = 60, d = 'none') => p(path(fn, a, b, n), c, w, 'none', d)
  const xy = (x, y, r, deg) => [
    x + r * Math.cos((deg * Math.PI) / 180),
    y + r * Math.sin((deg * Math.PI) / 180),
  ]
  const arc = (x, y, r, a, b, c = ink, w = 1.6, d = 'none') =>
    curve((deg) => xy(x, y, r, deg), a, b, c, w, Math.ceil(Math.abs(b - a) / 4), d)
  const arcArrow = (x, y, r, a, b, c = teal, w = 2.1) =>
    arc(x, y, r, a, b - 5 * Math.sign(b - a), c, w) +
    arrow(...xy(x, y, r, b - (1000 / r) * Math.sign(b - a)), ...xy(x, y, r, b), c, w, 7)
  const hatch = (x, y, u, c = gray) =>
    l(x, y, u, y, ink, 1.9) +
    rep(Math.floor((u - x) / 9), (i) => l(x + 9 * i + 6, y + 1, x + 9 * i + 1, y + 6, c, 1.05))
  // Encode runs as paths. No image assets, filters or per-page IDs. All
  // snapshots remain self-contained when printed or copied to the scratchpad.
  function pixels(draw) {
    const bands = new Map()
    const put = (col, x, y, w = 1, h = 1) => {
      if (!col || w <= 0 || h <= 0) return
      if (!bands.has(col)) bands.set(col, [])
      bands.get(col).push(`M${num(x)} ${num(y)}h${num(w)}v${num(h)}h${num(-w)}Z`)
    }
    draw(put)
    return crisp([...bands].map(([c, parts]) => f(parts.join(''), c)).join(''))
  }
  function tile(x, y, map, colors, k = 1) {
    return pixels((q) =>
      map.forEach((row, i) => {
        for (let j = 0; j < row.length; ) {
          let end = j + 1
          while (row[end] === row[j]) end++
          if (row[j] !== '.') q(colors[row[j]], x + j * k, y + i * k, (end - j) * k, k)
          j = end
        }
      })
    )
  }
  // A small shaded sprite with no halo beyond the declared radius.
  function ball(x, y, R = 8, color = 'clay', shine = true) {
    const cols = pal(color)
    const k = R >= 11 ? 2 : 1
    const z = Math.max(3, Math.round(R / k))
    return g(
      x,
      y,
      pixels((q) => {
        for (let j = -z; j < z; j++) {
          for (let i = -z; i < z; i++) {
            const u = (i + 0.5) / z,
              v = (j + 0.5) / z,
              rad = Math.hypot(u, v)
            if (rad > 1) continue
            const intensity = 0.72 * Math.sqrt(Math.max(0, 1 - rad * rad)) - 0.41 * u - 0.55 * v
            const ix =
              rad > 1 - 0.72 / z
                ? 0
                : shine && Math.hypot(u + 0.32, v + 0.42) < 0.22
                  ? 5
                  : intensity > 0.85
                    ? 4
                    : intensity > 0.55
                      ? 3
                      : intensity > 0.18
                        ? 2
                        : intensity > -0.24
                          ? 1
                          : 0
            q(cols[ix], i, j)
          }
        }
      }),
      0,
      R / z
    )
  }
  const panel = (x, y, w, h, color = 'jade', notch = 2) => {
    const [a, b, c, d, e, f] = pal(color)
    return crisp(
      chip(x, y, w, h, a, notch) +
        chip(x + 1.5, y + 1.5, w - 3, h - 3, b, notch / 2) +
        r(x + 2, y + 2, w - 5, h - 5, c) +
        r(x + 2, y + 2, w - 5, 2, e) +
        r(x + 2, y + 4, 2, h - 7, d) +
        r(x + w - 5, y + 4, 2, h - 8, b) +
        r(x + 4, y + 2, Math.min(10, w / 4), 2, f)
    )
  }
  const shelf = (x, y, u, h = 9, color = 'sand') => {
    const [a, b, c, d, e] = pal(color)
    return crisp(
      r(x, y, u - x, h, a) +
        r(x, y + 1.5, u - x, h - 3, b) +
        r(x, y + 1.5, u - x, 2, e) +
        r(x, y + 3.5, u - x, Math.max(1, h - 6), c) +
        rep(
          Math.floor((u - x) / 28),
          (i) => r(x + i * 28 + 7, y + 4, 6 + (i % 3) * 3, 1, d) + r(x + i * 28 + 15, y + 5, 3, 1, b)
        )
    )
  }
  // Separated strokes are between physical objects, never graph ticks.
  const split = (x, y = 12, h = 148) => l(x, y, x, y + h, '#bad4ce', 1.2, '3 4')
  const caption = (x, y, text, c = ink) => t(x, y, text, c, 14, 'middle', 650)
  return {
    ink,
    edge,
    gray,
    light,
    line,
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
    paint,
    pal,
    num,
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
    layer,
    r,
    dot,
    bulb,
    glyphs,
    t,
    sub,
    label,
    tag,
    chip,
    dash,
    arrow,
    vec,
    dim,
    brace,
    grid,
    axis,
    path,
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
    split,
    caption,
  }
})()
const fieldFigures = Object.create(null)
function fieldFigure(id, name, note, draw, views = [], h = 184) {
  if (!bySkill[id] || fieldFigures[id]) throw Error('课程图解 ' + id)
  fieldFigures[id] = { id, name, note, draw, views, h }
}
function fieldSvg(title, body, h = 180, w = 360, base = '#f5faf7') {
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(title)}" viewBox="0 0 ${w} ${h}" data-ink="scene" style="display:block;width:100%;height:auto;font-family:system-ui,sans-serif"><title>${esc(title)}</title>${base ? islandInk.r(0, 0, w, h, base) : ''}${body}</svg>`
}
function fieldPlate(title, body, h = 170, base) {
  return `<div class="island-fig">${fieldSvg(title, body, h, 360, base)}</div>`
}
function fieldContent(id, index = 0) {
  const { name, note, draw, views, h } = fieldFigures[id]
  const text = (index && views[index]?.[1]) || note
  return (
    fieldSvg(views.length ? name + ' · ' + views[index][0] : name, draw(index), h) +
    `<p class="field-notice">${esc(text)}</p>`
  )
}
function fieldLesson(s) {
  const { name, views } = fieldFigures[s.id]
  const tabs =
    views.length > 1
      ? `<div class="field-switch" role="group" aria-label="对照图中的条件">${views.map(([title], i) => btn(esc(title), 'field:' + s.id + ':' + i, '', 'aria-pressed="' + (i === 0) + '"')).join('')}</div>`
      : ''
  return `<figure class="field-lesson ${s.sub === 'P' ? 'physics-fig concept-physics' : 'chem-figure concept-chemistry'}"><figcaption>${esc(name)}</figcaption><div class="field-body" aria-live="polite">${fieldContent(s.id)}</div>${tabs}</figure>`
}
handlers.field = (id, n, el) => {
  const holder = el.closest('.field-lesson')
  if (!holder || el.getAttribute('aria-pressed') === 'true' || !fieldFigures[id]?.views[n]) return
  holder.querySelector('.field-body').innerHTML = pixelFigures.transform(fieldContent(id, +n))
  if (holder.closest('#insight') && (db.scratch[id]?.view || 0) !== +n) readDraft(bySkill[id], 'view', +n)
  holder
    .querySelectorAll('.field-switch button')
    .forEach((a) => a.setAttribute('aria-pressed', a === el ? 'true' : 'false'))
}
;
// ink-machines.js
'use strict'
const inkMachines = (() => {
  const {
    ink,
    edge,
    ivory,
    white,
    honey,
    sun,
    pal,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    group,
    r,
    t,
    chip,
    grid,
    pixels,
    tile,
    panel,
  } = islandInk
  function cloud(x, y, k = 1, c = '#fffef4') {
    return g(
      x,
      y,
      crisp(f('M0 0v-2h6v-3h5v-3h7v-3h10v3h4v3h8v2h4v3Z', c) + r(-7, 2, 19, 1, c) + r(32, 2, 17, 1, c)),
      0,
      k
    )
  }
  // Small negative-space landscape. Heights and silhouettes are generated
  // on the same two-unit grid as the island map, behind all marked data.
  function coast(y = 155, w = 360, trees = false) {
    let s =
      r(0, 0, w, y, '#e2f5f4') +
      r(0, y * 0.25, w, y * 0.75, '#eaf8f4') +
      r(0, Math.floor(y * 0.59), w, y - Math.floor(y * 0.59), '#f1f8ef')
    const horizon = Math.round(y * 0.82)
    const ridge = (color, offset, phase) =>
      pixels((q) => {
        for (let x = 0; x < w; x += 3) {
          const m =
            2 *
            Math.round(
              4.5 * Math.sin(x * 0.034 + phase) +
                2.3 * Math.sin(x * 0.078 + 1) +
                1.3 * Math.cos(0.13 * x + phase) +
                0.72 * Math.sin(0.89 * x)
            )
          const h = Math.max(1, Math.round(y * (offset + m / 154)))
          q(color, x, horizon - h, Math.min(3, w - x), h)
        }
      })
    s +=
      cloud(21, Math.round(y * 0.21), 0.78) +
      cloud(w * 0.73, Math.round(y * 0.25), 1.12) +
      cloud(w * 0.49, Math.round(y * 0.46), 0.6) +
      ridge('#d1e9de', 0.13, 3.7) +
      ridge('#b4dacf', 0.07, 1.1)
    s +=
      r(0, horizon, w, y - horizon, '#a7dcd8') +
      r(0, horizon + 1, w, 2, '#ccede3') +
      pixels((q) => {
        for (let i = 0; i < 50; i++) {
          let x = (i * 187) % w
          q(
            i % 4 ? '#dcf3e6' : '#80c2be',
            x,
            horizon + 2 + ((i * 13) % Math.max(2, y - horizon - 4)),
            Math.min(2 + ((i * 7) % 13), w - x),
            i % 3 ? 1 : 2
          )
        }
      })
    if (trees)
      s += rep(5, (i) => fir(i < 2 ? 9 + i * 15 : w - 10 - (i - 2) * 13, y, [1, 0.65, 0.74, 1.04, 0.49][i]))
    return crisp(s)
  }
  function fir(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        r(-2, -11, 4, 11, '#805b45') +
          f(
            'M-10 -6v-3h3v-4h2v-2h-3v-3h3v-4h2v-2h-3v-3h3v-5h2v-4h2v4h2v5h3v3H3v2h2v4h3v3H5v2h2v4h3v3Z',
            '#307066'
          ) +
          f(
            'M-10 -7v-2h3v-4h2v-2h7v2h-4v3h-3v3ZM-8 -16v-2h3v-4h2v-2h4v3h-2v3h-3v2ZM-6 -25v-2h3v-5h2v-4h2v6h-2v4h-2v1Z',
            '#5ea581'
          ) +
          r(-3, -27, 3, 2, '#b5d882') +
          r(-7, -12, 4, 2, '#92c881')
      ),
      0,
      k
    )
  }
  function pier(x, y, w, h = 16) {
    const n = Math.max(1, Math.floor(w / 28))
    return crisp(
      r(x, y, w, h, '#415a54') +
        r(x, y + 2, w, h - 4, '#557568') +
        pixels((q) => {
          for (let i = 0; i < Math.floor(w / 5); i++) {
            const a = 4 + ((i * 47) % Math.max(4, h - 7)),
              b = 3 + ((i * 7) % 12)
            q(i % 3 ? '#71907c' : '#355459', x + i * 5, y + a, Math.min(b, w - i * 5), 2)
          }
        }) +
        rep(n, (i) => r(x + Math.floor((w * i) / n), y + 2, 2, h - 3, '#384f49')) +
        r(x, y, w, 4, '#739d50') +
        r(x, y, w, 2, '#a5cc68') +
        rep(Math.floor(w / 6), (i) =>
          r(x + 6 * i + 1, y + 2, 2 + (i % 3), i % 2 ? 3 : 5, i % 2 ? '#8fb951' : '#91b565')
        )
    )
  }
  function rail(x, y, u, h = 10) {
    return crisp(
      r(x, y, u - x, h, ink) +
        r(x, y + 1.5, u - x, 1.5, '#d7ece7') +
        r(x, y + 3, u - x, 1.5, '#90b6b2') +
        r(x, y + 4.5, u - x, h - 6, '#52757a') +
        rep(
          Math.floor((u - x) / 22),
          (i) => r(x + 9 + i * 22, y + 4.5, 3, 2.5, ink) + r(x + 9 + i * 22, y + 4.5, 2, 1, '#a5c6c5')
        )
    )
  }
  function wheel(x, y, z = 5, color = 'slate') {
    const [a, b, c, d, e, f] = pal(color)
    return g(
      x,
      y,
      tile(
        -5,
        -5,
        [
          '...0000...',
          '.00111100.',
          '.01333310.',
          '0134554310',
          '0135115310',
          '0135115310',
          '0134554310',
          '.01333310.',
          '.00111100.',
          '...0000...',
        ],
        [ink, edge, c, d, e, f]
      ),
      0,
      z / 5
    )
  }
  function cart(x, y, color = 'jade', key = '', k = 1, man = false) {
    const [a, b, c, d, e, v] = pal(color)
    return g(
      x,
      y,
      crisp(
        r(-29, -11, 58, 5, ink) +
          r(-28, -10, 56, 1.5, '#679393') +
          r(-30, -16, 3, 10, ink) +
          r(27, -16, 3, 10, ink) +
          (man
            ? tile(
                -22,
                -30,
                [
                  '..00000000000.',
                  '..04441155220.',
                  '..04551144220.',
                  '..04441144220.',
                  '00000000000000',
                  '05444444442330',
                  '05544444442220',
                  '00000000000000',
                ],
                pal(color),
                2
              )
            : panel(-26, -29, 52, 20, color)) +
          r(-22, -23, 3, 4, b) +
          r(19, -23, 3, 4, b) +
          wheel(-16, -5) +
          wheel(16, -5)
      ) + (key ? chip(-13, -26, 26, 14, ivory) + t(0, -14, key, ink, 12, 'middle', 680) : ''),
      0,
      k
    )
  }
  function auto(x, y, color = 'jade', k = 1) {
    return g(
      x,
      y,
      tile(
        -32,
        -26,
        [
          '.......000000000000000..........',
          '......05444444044444100.........',
          '.....0501111110111110700........',
          '....050111887701188807700.......',
          '...05011188777011888007700......',
          '..0501118888770118888007700000..',
          '.000000000000000000000000000000.',
          '.045555555555555555555555555550.',
          '00233333331101333333110133334400',
          '09220000222201222222000012229990',
          '00011111101111111110111110111100',
          '..00000000000000000000000000000.',
        ],
        [...pal(color), white, '#91c6c6', '#dffff8', sun],
        2
      ) +
        wheel(-16, -4, 6) +
        wheel(14, -4, 6),
      0,
      k
    )
  }
  function crate(x, y, w = 50, h = 34, color = 'sand', key = '') {
    const [a, b, c, d, e] = pal(color)
    const tx = x - w / 2
    return (
      panel(tx, y - h, w, h, color) +
      crisp(
        r(tx + 6, y - h + 3, 3, h - 5, b) +
          r(tx + w - 9, y - h + 3, 3, h - 5, b) +
          r(tx + 6, y - h + 5, 2, 2, e) +
          r(tx + w - 9, y - h + 5, 2, 2, e) +
          r(tx + 6, y - 6, 2, 2, e) +
          r(tx + w - 9, y - 6, 2, 2, e)
      ) +
      (key
        ? chip(x - 10, y - h / 2 - 8, 20, 16, ivory) + t(x, y - h / 2 + 5, key, ink, 13, 'middle', 650)
        : '')
    )
  }
  function walker(x, y, k = 1, face = 1) {
    return g(
      x,
      y,
      group(
        tile(
          -8,
          -27,
          [
            '....0000000.....',
            '...055555550....',
            '..05566666550...',
            '..05555555550...',
            '.00000000000000.',
            '..01111333330...',
            '..01133333030...',
            '...0333333030...',
            '....03333330....',
            '..000044440.....',
            '.08800000000....',
            '.08702221230....',
            '.08702221330....',
            '.0870222110.....',
            '.08802222730....',
            '..00022222730...',
            '....022222230...',
            '....000000000...',
            '....0110110.....',
            '....01100110....',
            '....0110.0110...',
            '....0110..0110..',
            '...0110....0110.',
            '...0110....0110.',
            '..011110..011110',
            '..000000..000000',
          ],
          [ink, '#34515a', '#17806f', '#ffd497', '#d34b2b', '#e99832', '#ffe07e', '#52c796', '#bc7540']
        ),
        `transform="scale(${face} 1)"`
      ),
      0,
      k
    )
  }
  function spring(x, y, u, h = 7, n = 9, c = edge) {
    const d = ((u - x) * 0.78) / n
    const s =
      `M${x} ${y}h${(u - x) * 0.11}` +
      rep(n, () => `l${d * 0.25} ${-h} ${d * 0.5} ${h * 2} ${d * 0.25} ${-h}`) +
      `H${u}`
    return p(s, c, 2.8) + p(s, '#adcdca', 0.8)
  }
  function pulley(x, y, z = 13) {
    return (
      o(x, y, z, edge, ink, 1.4) +
      o(x, y, z - 2, '#bfd5ca', ink, 1.2) +
      rep(5, (i) => g(x, y, l(0, -z + 3, 0, 0, edge, 1.5), i * 72)) +
      o(x, y, 2.7, honey, ink)
    )
  }
  function belt(x, y, u, h = 28) {
    return (
      crisp(
        r(x, y, u - x, h, '#35535c') + r(x, y + 3, u - x, h - 7, '#829b99') + r(x, y + 3, u - x, 2, '#aabab8')
      ) +
      rep(2, (i) => pulley(i ? u : x, y + h / 2, h / 2)) +
      rep(Math.floor((u - x) / 16), (i) =>
        crisp(r(x + 3 + i * 16, y, 6, 3, ink) + r(x + 3 + i * 16, y + h - 3, 6, 3, ink))
      )
    )
  }
  return { cloud, coast, fir, pier, rail, wheel, cart, auto, crate, walker, spring, pulley, belt }
})()
;
// ink-station.js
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
;
// ink-sky.js
'use strict'
const inkSky = (() => {
  const { gray, light, white, ice, sun, l, g, crisp, r, pixels, panel } = islandInk

  function sky(w = 360, h = 220) {
    return (
      r(0, 0, w, h, '#112e3e') +
      r(0, h * 0.61, w, h * 0.39, '#143545') +
      pixels((q) => {
        for (let i = 0; i < 50; i++) {
          const x = 7 + ((i * 79 + Math.round(Math.sin(11 * i) * 23) + 36) % (w - 14))
          const y = 6 + ((i * i * 47 + 13 * i + 22) % (h - 15))
          q(i % 4 ? '#3e626f' : '#80a6b2', x, y, 1.65, 1.65)
          if (i % 14 === 7) q('#8db7bd', x, y, 2.4, 2.4)
        }
      })
    )
  }
  function globe(x, y, R = 24, moon = false) {
    const colors = moon
      ? ['#627486', '#869aa5', '#adc3c4', '#d9e7d8', '#fff6cf']
      : ['#1e5877', '#267da2', '#3cacc2', '#79d8d8', '#a3f0d6']
    const n = 16
    return g(
      x,
      y,
      pixels((q) => {
        for (let j = -n; j < n; j++)
          for (let i = -n; i < n; i++) {
            const dx = (i + 0.5) / n,
              dy = (j + 0.5) / n
            if (dx * dx + dy * dy > 1) continue
            const c = Math.sqrt(1 - dx * dx - dy * dy) * 0.76 - dx * 0.42 - dy * 0.31
            const crater =
              moon &&
              [
                [-6, 0, 4],
                [6, -5, 3],
                [2, 8, 3],
                [-4, -9, 2],
                [-11, 5, 1],
              ].some(([a, b, R]) => (a - i) ** 2 + (b - j) ** 2 <= R ** 2)
            const gradient = moon ? c : c + 0.17 * Math.sin(j * 1.8 - 0.39 * i + 0.032 * i * i)
            const light = Math.max(0, Math.min(4, Math.round(gradient * 4) - (crater ? 1 : 0)))
            q(colors[light], i, j)
          }
      }),
      0,
      R / n
    )
  }
  function orbiter(x, y, k = 1, deg = 0) {
    const wing = (x) =>
      panel(x, -6, 14, 12, 'azure') + l(x + 7, -4, x + 7, 4, ice, 1) + l(x + 1, 0, x + 13, 0, ice, 1)
    return g(
      x,
      y,
      crisp(r(-22, -1, 44, 3, light) + r(-6, -6, 12, 13, white)) +
        wing(-24) +
        wing(10) +
        panel(-7, -6, 14, 16, 'ochre') +
        crisp(
          r(-4, -10, 8, 4, white) + r(-4, 10, 8, 3, gray) + r(-2, 13, 4, 2, sun) + r(-2, -1, 4, 4, white)
        ),
      deg,
      k
    )
  }
  return { sky, globe, orbiter }
})()
;
// field-kinematics.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    white,
    pine,
    teal,
    fog,
    brick,
    rust,
    warm,
    rep,
    p,
    l,
    g,
    f,
    tint,
    r,
    dot,
    bulb,
    t,
    sub,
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
    ball,
  } = islandInk
  const { coast, fir, pier, rail, auto, walker } = inkMachines

  function stadium(i) {
    const round = i === 1,
      back = i === 2
    const first = 'M42 89A46 46 0 0 1 88 43H272A46 46 0 0 1 318 89'
    const second = 'A46 46 0 0 1 272 135H88A46 46 0 0 1 42 89Z'
    const full = first + second
    const cx = round ? 42 : back ? 180 : 318,
      cy = round ? 89 : back ? 135 : 89
    return (
      r(0, 0, 360, 154, '#e8f3df') +
      rep(9, (j) => r(40 * j, 0, 20, 154, '#e0efd8')) +
      rep(
        2,
        (j) => fir(17 + j * 323, 48, 1.22) + fir(31 + j * 297, 43, 0.87) + fir(15 + j * 330, 144, 0.82)
      ) +
      p(full, '#648878', 24, '#cfe8c5') +
      p(full, '#f9fcf4', 21) +
      p(full, '#edbf91', 18) +
      p(full, '#fff6e8', 1.4) +
      p(full, '#c88e63', 1.15, 'none', '3 5') +
      rep(4, (j) => p(`M${36 + j * 3} 79v20`, j % 2 ? white : edge, 2.7)) +
      p(round ? full : back ? first + 'A46 46 0 0 1 272 135H180' : first, teal, 4.5) +
      arrow(142, 43, 185, 43, teal, 4, 13) +
      (round || back ? arrow(254, 135, 216, 135, teal, 4, 13) : '') +
      (round ? '' : arrow(42, 89, cx, cy, rust, 3, 11)) +
      bulb(42, 89, 5, teal) +
      dot(cx, cy, 5.2, rust) +
      walker(cx, cy - 4, 1.02, i ? -1 : 1) +
      tag(180, 21, '沿跑道走', teal, 13, 83) +
      tag(
        round ? 181 : back ? 115 : 177,
        round ? 93 : 86,
        round ? '回到起点' : back ? '位移' : '位移',
        brick,
        14,
        round ? 87 : 56
      ) +
      (round ? '' : label(75, 78, '起点', teal, 12)) +
      t(83, 177, ['路程 200 m', '路程 400 m', '路程 300 m'][i], pine, 14) +
      t(251, 177, ['位移向右', '位移为 0', '位移斜向右下'][i], brick, 14)
    )
  }
  fieldFigure(
    'P01-1',
    '路程跟着脚步，位移只连首尾',
    '一圈 400 m。走完半圈，绿色轨迹沿着跑道弯曲。橙色箭头从起点直指终点，箭头的长度比走过的路程短。',
    stadium,
    [
      ['走半圈'],
      ['走一圈', '回到起点，位移为零。一圈用时即使不为零，平均速度也是零。平均速率要用 400 m 除以这段时间。'],
      [
        '走四分之三圈',
        '后半段已经向左走，但终点仍在起点的右下方。注意区分这一刻的速度方向和从起点算起的位移方向。',
      ],
    ],
    190
  )
  fieldFigure(
    'P01-2',
    '图线一直上升，车却先慢后快',
    String.raw`取向右为正。$0$ 到 $3\ \mathrm s$，速度由 $-6$ 增至 $0\ \mathrm{m/s}$。图线斜率为正，车向左运动，速率在减小。`,
    (i) => {
      const X = (k) => 53 + k * 42,
        Y = (v) => 76 - 8 * v
      const a = i === 0 ? 1.5 : i === 1 ? 3 : 4.5
      const speed = 2 * a - 6,
        x = 310 + 26 * (a * a - 6 * a)
      return (
        grid(53, 28, 252, 96, 42, 24) +
        tint(i === 2 ? 0.29 : 1, f('M53 124V76H179Z', '#ffdfbd')) +
        tint(i === 0 ? 0.24 : 1, f('M179 76L305 28V76Z', '#abe8ce')) +
        axis(53, 76, 321, 8, 't / s', '', 131, 32) +
        t(69, 17, 'v / (m·s⁻¹)', ink, 13, 'start') +
        t(44, 33, '6', edge, 13, 'end') +
        t(44, 128, '−6', edge, 13, 'end') +
        t(44, 94, '0', edge, 13, 'end') +
        t(179, 94, 3, edge, 13) +
        t(305, 94, 6, edge, 13) +
        l(53, 124, 305, 28, teal, 2.6) +
        (i === 1
          ? label(86, 95, '−9 m', brick, 13) + label(275, 68, '+9 m', pine, 13)
          : dash(X(a), Y(speed), X(a), 76, i ? teal : rust, 1.45)) +
        bulb(X(a), Y(speed), 4, i ? teal : rust) +
        tag(252, 116, ['向左 · 减速', '瞬时静止', '向右 · 加速'][i], i ? teal : brick, 13, 94) +
        rail(20, 183, 340, 8) +
        auto(x, 181, 'clay', 1.02) +
        dash(310, 139, 310, 183, gray) +
        sub(310, 132, '起点', gray) +
        (i === 1
          ? label(154, 169, 'v = 0', ink)
          : vec(
              x + (i ? 34 : -34),
              165,
              x + (i ? 86 : -86),
              165,
              i ? '+3 m/s' : '−3 m/s',
              x + (i ? 57 : -57),
              151,
              i ? teal : rust
            ))
      )
    },
    [
      ['1.5 s'],
      [
        '3 s',
        String.raw`速度刚好为零。加速度仍为 $2\ \mathrm{m/s^2}$，车在这里转向。两块三角形面积带相反符号，到 $6\ \mathrm s$ 恰好抵消。`,
      ],
      [
        '4.5 s',
        String.raw`这时 $v>0$，加速度也为正。车向右加速，经过了与 $1.5\ \mathrm s$ 时相同的位置。相同的位置可以有不同的速度。`,
      ],
    ],
    202
  )
  fieldFigure(
    'P02-1',
    '中间时刻，取前后两段一起算',
    String.raw`图中打点频率为 $50\ \mathrm{Hz}$。两相邻计数点之间另有 4 个点，共 5 个时间间隔，所以 $T=0.10\ \mathrm s$。`,
    (i) => {
      const X = (k) => 40 + 23 * (0.2 * k + 0.04 * k * k)
      const left = i === 2 ? 5 : 0,
        right = i === 1 ? 10 : 15
      return (
        t(28, 24, '计数点', edge, 13, 'start') +
        tag(260, 24, '打点频率 50 Hz', pine, 13, 133, fog) +
        p('M12 57H348L343 65L348 72L343 79L348 86L344 93H13L16 84L12 75L17 66Z', '#a7a187', 1.4, '#fff6d7') +
        r(X(left), 59, X(right) - X(left), 32, i ? '#c8efd9' : '#fff8d8') +
        rep(16, (k) => dot(X(k), 76, k % 5 ? 1.65 : 3.35, ink)) +
        rep(4, (j) => t(X(j * 5), 49, 'ABCD'[j], ink, 14) + dash(X(j * 5), 84, X(j * 5), 113, gray, 1)) +
        rep(3, (j) => brace(X(j * 5), 110, X(j * 5 + 5), `${2 * (j + 1)} cm`, edge, 17)) +
        (i
          ? arrow(X(i * 5), 57, X(i * 5), 70, teal, 2) +
            tag(
              180,
              164,
              i === 1 ? 'B　6 cm ÷ 0.20 s = 0.30 m/s' : 'C　10 cm ÷ 0.20 s = 0.50 m/s',
              pine,
              14,
              303,
              fog
            )
          : tag(180, 164, '相邻计数点相隔 0.10 s', ink, 14, 207, warm))
      )
    },
    [
      ['看时间'],
      [
        '求 B 点速度',
        String.raw`从 A 到 C 用时 $2T$，位移 $6\ \mathrm{cm}$。匀变速直线运动的中间时刻恰在 B，故 $v_B=\frac{x_C-x_A}{2T}$。`,
      ],
      [
        '求 C 点速度',
        String.raw`同理取 BD 段求 $v_C$。两次速度对应时刻相隔 $T$，所以 $a=(v_C-v_B)/T=2.0\ \mathrm{m/s^2}$。`,
      ],
    ],
    191
  )
  fieldFigure(
    'P02-2',
    '后车减速，间距还会先缩小',
    String.raw`前车匀速 $8\ \mathrm{m/s}$，后车初速 $16\ \mathrm{m/s}$，从此刻以 $2\ \mathrm{m/s^2}$ 刹车。初始净间距 24 m。淡色三角形是到两车同速时，后车比前车多走的距离。`,
    (i) => {
      const T = i === 2 ? 2 : i === 1 ? 4 : 0
      const D = i === 2 ? 12 : 24
      const gap = D - 8 * T + T * T,
        left = 65 + T * 17,
        right = left + 48 + gap * 8.5
      const X = (k) => 40 + 31 * k,
        Y = (v) => 160 - 4.9 * v
      const c = gap > 0 ? teal : rust
      return (
        coast(61) +
        rail(0, 61, 360, 7) +
        auto(left, 59.5, 'clay', 0.75) +
        auto(right, 59.5, 'jade', 0.75) +
        label(left, 32, 16 - 2 * T + ' m/s', brick, 13) +
        label(right, 32, '8 m/s', pine, 13) +
        (gap
          ? dim(left + 24, 48, right - 24, 48, ink, 5) +
            tag((left + right) / 2, 17, '间距 ' + gap + ' m', pine, 12, 84)
          : tag(123, 15, '接触', brick, 13, 61, warm)) +
        grid(40, Y(16), 186, 78.4, 62, 39.2) +
        f(`M40 ${Y(16)}V${Y(8)}H${X(4)}Z`, '#e6f3e6') +
        (T ? f(`M40 ${Y(16)}V${Y(8)}H${X(T)}V${Y(16 - 2 * T)}Z`, i === 2 ? '#ffd9ad' : '#9edec9') : '') +
        axis(40, 160, 236, 73, 't / s', '', 165, 28) +
        t(138, 88, 'v / (m·s⁻¹)', ink, 12) +
        rep(3, (k) => t(30, Y(k * 8) + 4, k * 8, edge, 12, 'end')) +
        rep(3, (k) => sub(X((k + 1) * 2), 179, (k + 1) * 2, edge)) +
        l(40, Y(8), X(6), Y(8), teal, 2.7, i === 2 ? '5 4' : 'none') +
        l(40, Y(16), X(6), Y(4), rust, 2.7, i === 2 ? '5 4' : 'none') +
        (i === 2 ? l(40, Y(8), X(2), Y(8), teal, 2.7) + l(40, Y(16), X(2), Y(12), rust, 2.7) : '') +
        dash(X(T), Y(16 - 2 * T), X(T), 160, gray) +
        bulb(X(T), Y(16 - 2 * T), 3.8, rust) +
        bulb(X(T), Y(8), 3.8, teal) +
        label(287, 92, i === 2 ? '提前相撞' : i === 1 ? '两车同速' : '开始刹车', c, 14) +
        t(287, 117, '后车多走', edge, 13) +
        tag(289, 141, 8 * T - T * T + ' m', c, 15, 68, i === 2 ? warm : fog)
      )
    },
    [
      ['刹车瞬间'],
      [
        '4 s 时',
        String.raw`到 $4\ \mathrm s$ 时两车同速，速度差从 8 降到 0。三角形面积为 $\frac12\times4\times8=16\ \mathrm m$，间距还剩 8 m。之后后车更慢，间距又变大。`,
      ],
      [
        '换成 12 m',
        String.raw`初始间距缩短为 12 m。把这段距离代入 $8t-t^2=12$，首次相遇是 $t=2\ \mathrm s$。已经相撞，虚线外推的同速时刻不再适用。`,
      ],
    ],
    191
  )
  fieldFigure(
    'P02-3',
    '经过同一高度，速度方向相反',
    String.raw`竖直上抛初速度 $20\ \mathrm{m/s}$。取向上为正，忽略空气阻力，$g=10\ \mathrm{m/s^2}$。第 1 秒末上升到 15 m，速度为正。`,
    (i) => {
      const s = i + 1,
        x = 76,
        y = (h) => 162 - h * 6.1,
        H = (k) => 20 * k - 5 * k * k
      const X = (k) => 177 + k * 39
      const v = 20 - 10 * s
      return (
        coast(170, 128) +
        pier(0, 170, 128, 17) +
        dash(x, 22, x, 162, gray) +
        rep(
          3,
          (j) => l(15, y(10 * j), 31, y(10 * j), edge, 1.3) + label(27, y(10 * j) - 5, 10 * j, ink, 12)
        ) +
        ball(x, y(H(s)), 8.2, 'clay') +
        (v
          ? arrow(x, y(15) + (v > 0 ? -9 : 9), x, y(15) - Math.sign(v) * 39, teal, 2.4, 9) +
            label(57, v > 0 ? 47 : 101, 'v', teal)
          : label(x, 26, 'v = 0', teal, 13)) +
        arrow(106, y(H(s)), 106, y(H(s)) + 38, rust, 2.7) +
        label(115, y(H(s)) + 23, 'g', rust, 14) +
        t(24, 16, 'h / m', edge, 12) +
        grid(177, y(20), 156, 122, 39, 30.5) +
        axis(177, y(0), 347, 18, '', '') +
        sub(207, 24, 'h / m', ink) +
        sub(340, 153, 't / s', ink, 'end') +
        rep(5, (j) => t(X(j), 180, j, edge, 12)) +
        t(161, y(15) + 4, 15, edge, 13) +
        t(161, y(20) + 4, 20, edge, 13) +
        curve((k) => [X(k), y(H(k))], 0, 4, teal, 2.45) +
        dash(177, y(H(s)), X(s), y(H(s)), rust) +
        dash(X(s), y(H(s)), X(s), y(0), rust) +
        rep(3, (k) => bulb(X(k + 1), y(H(k + 1)), 3.1, teal)) +
        dot(X(s), y(H(s)), 4.2, rust) +
        tag(255, 125, v === 0 ? 'v = 0' : v > 0 ? 'v = +10 m/s' : 'v = −10 m/s', ink, 13, 100, white)
      )
    },
    [
      ['上升 · 1 s'],
      [
        '最高点 · 2 s',
        String.raw`此刻速度为零，重力加速度仍向下。图像在最高点的切线水平，斜率为零。最高点相对抛出点的高度是 $20\ \mathrm m$。`,
      ],
      [
        '下降 · 3 s',
        String.raw`再次经过 15 m 高度时，速度变为 $-10\ \mathrm{m/s}$。两个时刻关于最高点时刻对称。解高度方程后要用运动方向筛选时间。`,
      ],
    ],
    197
  )
})()
;
// ink-lab.js
'use strict'
const inkLab = (() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    pine,
    teal,
    fog,
    ice,
    blue,
    sea,
    brick,
    orange,
    rust,
    warm,
    honey,
    pal,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    group,
    tint,
    r,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    path,
    pixels,
    panel,
    shelf,
  } = islandInk
  const glass = '#2c575e',
    shade = '#82b5bb',
    rim = '#bfdedb',
    clear = '#f1fcfb'
  const colors = {
    water: '#d7f2f1',
    cu: '#73caee',
    ferric: '#ffd46c',
    ferrous: '#c2e9b0',
    litmus: '#9873bf',
    pink: '#f7a1bb',
    copper: '#cb7848',
    perm: '#ae66af',
    red: '#e97274',
    acid: '#e1f2f2',
    chlorine: '#d5eeb2',
  }
  const wash = (c) => colors[c] || c
  const material = (s) => group(s, 'data-material="1"')
  // A cross section. Width, height and fill fraction are measured between
  // the walls, independent of the highlights, lip and graduation marks.
  function beaker(x, y, w = 80, h = 62, fraction = 0.65, color = 'water', inside = '', ticks = true) {
    const height = Math.min(h - 3, Math.max(0, h * fraction)),
      v = h - height,
      wide = w > 55
    return material(
      g(
        x,
        y,
        crisp(
          r(1, 1, w - 2, h - 3, clear) +
            r(1.5, 1, w - 3, 1.5, rim) +
            (height > 1
              ? r(1.5, v, w - 3, height - 1, wash(color)) +
                tint(0.15, r(w - 9, v, 8, height, blue) + r(2, h - 5, w - 4, 3, blue)) +
                r(3, v, w - 6, 1.25, shade) +
                r(w * 0.4, v + 1, w * 0.52, 1, white)
              : '')
        ) +
          inside +
          crisp(
            f(`M-4 -1H1V${h - 4}h2v2h${w - 6}v-2h2V-1h5v2h-3v${h - 3}h-2v2H1v-2h-2V2h-3Z`, glass) +
              r(2, 3, 1.4, h - 7, rim) +
              r(w - 3.5, 3, 1.35, h - 7, shade) +
              r(wide ? 6 : 4, 4, wide ? 3 : 2, Math.floor(h * 0.55), white) +
              r(wide ? 6 : 4, h * 0.7, 2, h * 0.19, white) +
              r(5, h - 3, w - 10, 1, rim) +
              r(w - 8, 5, 1.7, h * 0.28, white) +
              (ticks && w >= 38
                ? rep(7, (i) => r(w - 4 - (i % 2 ? 5 : 9), (h * (i + 1)) / 8, i % 2 ? 5 : 9, 1, '#517681'))
                : '')
          )
      )
    )
  }
  function vessel(cx, bottom, w, h, frac = 0.66, col = 'water', inner = '', ticks = true) {
    return beaker(cx - w / 2, bottom - h, w, h, frac, col, inner, ticks)
  }
  function tube(x, y, c = 'water', h = 66, w = 25, frac = 0.53, inside = '') {
    const d = w / 2,
      half = d - 1.4,
      a = -Math.min(h - 4, Math.max(3, h * frac)),
      z = Math.max(3, -a)
    const outline = `M${-d} ${-h}V${-d}a${d} ${d} 0 0 0 ${w} 0V${-h}`
    return material(
      g(
        x,
        y,
        p(outline, glass, 1.7, clear) +
          (frac > 0
            ? f(
                `M${-half} ${Math.min(a, -d)}V${-d}a${half} ${half} 0 0 0 ${2 * half} 0V${Math.min(a, -d)}Z`,
                wash(c)
              ) +
              p(`M${-half} ${Math.min(a, -d) - 1}q${half} 3 ${2 * half} 0`, edge, 1) +
              tint(
                0.18,
                p(
                  `M${half - 1.5} ${Math.min(a, -d)}V${-d}a${d - 3} ${d - 3} 0 0 1 ${3 - d} ${d - 3}`,
                  blue,
                  3
                )
              )
            : '') +
          inside +
          crisp(
            r(-d + 2, -h + 2, 1.5, h - d - 3, rim) +
              r(-d + 4, -h + 5, 2, h * 0.46, white) +
              r(-d + 4, -h * 0.35, 2, h * 0.15, white) +
              r(d - 3, -h + 1, 1, h - d - 4, shade) +
              chip(-d - 3, -h - 2, w + 6, 5, glass, 1.25) +
              r(-d - 1, -h, w + 2, 1.5, rim)
          )
      )
    )
  }
  function conical(x, y, color = 'water', k = 1, inner = '') {
    const shape = 'M-9 -70V-48L-31 -9Q-34 -1 -26 -1H26Q34 -1 31 -9L9 -48V-70'
    return material(
      g(
        x,
        y,
        p(shape, glass, 1.9, clear) +
          f('M-18 -28H18L30 -8Q32 -2 25 -2H-25Q-32 -2 -30 -8Z', wash(color)) +
          l(-18, -28, 18, -28, shade, 1.2) +
          inner +
          p('M6 -69V-48L28 -9Q30 -4 26 -4H-22', shade, 2.3) +
          crisp(
            r(-6, -68, 2.3, 19, white) +
              r(-9, -47, 3, 5, rim) +
              p('M-9 -43L-23 -16', white, 3.5) +
              r(-26, -12, 3, 5, white) +
              r(7, -20, 12, 1, gray) +
              r(8, -14, 14, 1, gray) +
              r(8, -8, 18, 1, gray) +
              chip(-12, -73, 24, 6, glass, 1.5) +
              r(-10, -71, 20, 2, rim)
          ),
        0,
        k
      )
    )
  }
  function volumetric(x, y, color = 'water', k = 1, dy = 0, stop = true) {
    const outline = 'V-54C-7 -39 -39 -30 -25 -9Q-21 -2 -13 0H13Q21 -2 25 -9C39 -30 7 -39 7 -54'
    return material(
      g(
        x,
        y,
        p(`M-7 -105${outline}V-105`, glass, 2, clear) +
          f(`M-7 ${-85 + dy}${outline}V${-85 + dy}q-7 6 -14 0`, wash(color)) +
          p(`M-6 ${-85 + dy}q6 6 12 0`, teal, 1.2) +
          p(`M-7 -105${outline}V-105`, glass, 1.8) +
          p('M-4 -98V-55C-4 -41 -28 -31 -22 -16', white, 2.6) +
          p('M4 -99V-53C4 -39 35 -29 21 -10Q18 -5 9 -3H-11', shade, 2) +
          l(-12, -82, 12, -82, brick, 1.7) +
          (stop
            ? panel(-11, -111, 22, 10, 'slate')
            : crisp(r(-10, -106, 20, 3, glass) + r(-8, -105, 16, 1, white))),
        0,
        k
      )
    )
  }
  function bubbles(x, y, n = 5, c = sea, step = 5.6) {
    return material(
      rep(n, (i) => {
        let u = x + 6 * Math.sin(i * 5.13),
          v = y - step * i,
          z = 1.75 + ((3 * i) % 5) * 0.43
        return o(u, v, z, clear, c, 1) + r(u - 0.95, v - 1.3, 1.45, 1.4, white)
      })
    )
  }
  function sediment(x, y, w = 70, h = 10, c = '#d7e1da', edge = '#879c94') {
    return crisp(
      r(x, y - h * 0.5, w, h * 0.5, c) +
        pixels((q) => {
          for (let i = 0; i < w; i += 3) {
            const len = 1 + ((i * 17) % Math.max(1, h - 1))
            q(c, x + i, y - len, Math.min(3, w - i), len)
          }
          for (let i = 1; i < w - 2; i += 5) {
            q(i % 2 ? white : edge, x + i, y - Math.min(h * 0.5, 2 + ((i * 7) % h)), 2, 1.5)
          }
        })
    )
  }
  const burette = (x, y, h = 88, level = 0.22, drop = false, color = 'water', alkaline = false) => {
    const z = 7 + level * (h - 30)
    return material(
      g(
        x,
        y,
        crisp(
          r(-6, 0, 12, h - 20, glass) +
            r(-4.5, 0, 9, h - 20, clear) +
            r(-4.5, z, 9, h - z - 20, wash(color)) +
            r(-3.5, 4, 1.6, h - 25, white) +
            r(-8, 0, 16, 2, glass) +
            r(-4, z, 8, 1, sea) +
            rep(Math.floor((h - 30) / 3), (i) => r(i % 5 ? 1 : -2, 5 + 3 * i, i % 5 ? 4 : 7, 1, edge)) +
            r(-3, h - 20, 6, 17, glass) +
            r(-1.5, h - 20, 3, 17, ice) +
            r(-2, h - 4, 4, 4, glass) +
            r(-1, h - 5, 2, 4, wash(color)) +
            (alkaline
              ? group(
                  r(-4, h - 21, 8, 14, '#7e4b34') +
                    r(-3, h - 21, 6, 14, '#e8a960') +
                    r(-2, h - 21, 1.6, 14, '#ffdf88') +
                    o(0, h - 14, 4.8, '#fff1c9', '#744633', 1.5) +
                    o(0, h - 14, 2.75, '#9bc9cb', glass, 1) +
                    r(-1.5, h - 16, 2, 2, white),
                  'data-burette="base"'
                )
              : panel(-11, h - 23, 22, 8, 'slate') + r(-4, h - 21, 8, 4, ivory) + r(-1, h - 24, 2, 10, rust))
        ) + (drop ? droplet(0, 8 + h, color, 0.65) : '')
      )
    )
  }
  function droplet(x, y, c = 'water', k = 1) {
    return g(
      x,
      y,
      f('M0 -8Q1 -6 4 0A5 5 0 1 1 -4 0Z', blue) +
        f('M0 -5Q1 -3 3 1A3.5 3.5 0 1 1 -3 1Z', wash(c)) +
        r(-2, 1, 1.5, 2, white),
      0,
      k
    )
  }
  const bench = (y, w = 360, x = 0) => shelf(x, y, x + w, 8, 'slate')
  const strip = (x, y, w, h, c = 'slate') => {
    const [a, b, k, d, e, f] = pal(c)
    return crisp(
      chip(x, y, w, h, a, 1.5) +
        r(x + 1.5, y + 1.6, w - 3, h - 3, k) +
        r(x + 2, y + 2, w - 6, h - 5, d) +
        r(x + 2, y + 2, 2, h - 6, e) +
        r(x + 3, y + 3, w - 6, 1.5, f) +
        r(x + w - 4, y + 2, 2, h - 4, b)
    )
  }
  function clamp(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        r(-4, -3, 9, 15, ink) +
          r(-3, 1, 7, 9, edge) +
          r(-3, 3, 2, 7, light) +
          r(-6, -5, 13, 7, ink) +
          r(-5, -4, 11, 3, honey)
      ),
      0,
      k
    )
  }
  const salt = (x, y, u, height = 41) => {
    const path = `M${x} ${y}v-${height - 9}q0 -9 9 -9h${u - x - 18}q9 0 9 9v${height - 9}`
    return (
      p(path, glass, 13) +
      p(path, '#b8dfd4', 10) +
      p(path, '#f5fff6', 6) +
      p(path, '#d2f6d1', 3) +
      rep(2, (i) =>
        crisp(r(i ? u - 5 : x - 5, y - 4, 10, 7, '#dbd3ac') + r(i ? u - 5 : x - 5, y + 1, 10, 2, '#a08067'))
      )
    )
  }
  function daniell(bridge = true, right = 'Cu', cation = 'Cu²⁺', mode = 'test') {
    const silver = right === 'Ag',
      show = mode !== 'test',
      electron = mode === 'e',
      ion = mode === 'ion'
    const x1 = 60,
      x2 = 300
    return material(
      bench(126, 324, 18) +
        vessel(89, 126, 116, 64, 0.72, 'water', '', false) +
        vessel(271, 126, 116, 64, 0.72, silver ? 'water' : 'cu', '', false) +
        rep(2, (i) => {
          const x = i ? x2 : x1
          return (
            strip(x - 15, 41, 30, 70, i && !silver ? 'clay' : 'slate') +
            t(x, 64, i ? right : 'Zn', ink, 14, 'middle', 700) +
            tint(0.24, r(x - 14, 80, 28, 30, i && !silver ? '#279bdf' : '#b5dbde')) +
            clamp(x, 33, 0.95)
          )
        }) +
        p('M60 31V20H300V31', ink, 3) +
        p('M61 31V19H301V31', gray, 1) +
        o(180, 20, 14, ivory, ink, 1.8) +
        t(180, 25, 'A', ink, 14, 'middle', 650) +
        (bridge
          ? salt(121, 100, 239, 44) + t(180, ion ? 82 : 76, '盐桥', pine, 13)
          : mode === 'cut'
            ? tag(180, 58, '离子通路断开', brick, 13, 98, warm) +
              dash(119, 83, 241, 83, gray, 1.4) +
              p('M170 74l20 18m-20 0l20 -18', rust, 2.5) +
              t(180, 116, 'I → 0', brick, 14)
            : tag(180, 64, '已取走盐桥', brick, 13, 92, warm)) +
        t(92, 149, show && !silver ? 'ZnSO₄ 溶液' : '溶液中有 Zn²⁺', edge, 14) +
        t(268, 149, show && !silver ? 'CuSO₄ 溶液' : '溶液中有 ' + cation, blue, 14) +
        (electron
          ? arrow(86, 20, 139, 20, orange, 3) +
            arrow(214, 20, 267, 20, orange, 3) +
            label(109, 41, 'e⁻', brick) +
            label(241, 41, 'e⁻', brick)
          : '') +
        (ion
          ? arrow(161, 56, 123, 56, teal, 2) +
            arrow(199, 56, 237, 56, rust, 2) +
            label(140, 46, '阴离子', teal, 12) +
            label(220, 46, '阳离子', rust, 12)
          : '') +
        (show ? tag(25, 42, '−', teal, 16, 20, fog) + tag(335, 42, '+', brick, 16, 20, warm) : '')
    )
  }
  return {
    glass,
    shade,
    rim,
    clear,
    colors,
    wash,
    material,
    beaker,
    vessel,
    tube,
    conical,
    volumetric,
    bubbles,
    sediment,
    burette,
    droplet,
    bench,
    strip,
    clamp,
    salt,
    daniell,
  }
})()
;
// ink-circuit.js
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
;
// ink-crystal.js
'use strict'
// Parallel projection keeps opposite cell edges parallel. At z=0 we look
// at the front face. A site is encoded once, even if several faces share it.
const inkCrystal = (() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    rust,
    num,
    rep,
    p,
    l,
    o,
    g,
    f,
    group,
    dot,
    t,
    sub,
    tag,
    brace,
    ball,
    split,
  } = islandInk
  const positions = ['顶点', '棱心', '面心', '体心']
  const sharing = [8, 4, 2, 1]
  const corners = Array.from({ length: 8 }, (_, i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1])
  const edges = corners.flatMap((a, i) => [1, 2, 4].filter((n) => !(i & n)).map((n) => [a, corners[i + n]]))
  const sites = []
  for (const z of [1, 0.5, 0])
    for (const y of [1, 0.5, 0])
      for (const x of [0, 0.5, 1]) {
        const pos = [x, y, z]
        const kind = pos.filter((k) => k === 0.5).length
        sites.push({ pos, kind })
      }
  function layout(x, y, a = 102) {
    const at = ([i, j, k]) => [x + a * (i + 0.41 * k), y - a * (j + 0.27 * k)]
    const shape = (corners) => corners.map((key) => at(key).map(num).join(' ')).join('L')
    const face = (keys, c) => f('M' + shape(keys.map((i) => corners[i])) + 'Z', c)
    const rack =
      face([0, 1, 3, 2], '#eaf5ef') +
      face([1, 5, 7, 3], '#d0e6e1') +
      face([2, 3, 7, 6], '#dff0e7') +
      edges
        .map(([a, b]) => {
          const back = a === corners[4] || b === corners[4]
          return l(...at(a), ...at(b), back ? '#779d9b' : edge, back ? 1.4 : 1.75, back ? '4 3' : 'none')
        })
        .join('')
    function atoms(types, opts = {}) {
      const { hide = false, radius = a * 0.079 } = opts
      return sites
        .map(({ pos, kind }) => {
          const type = typeof types === 'function' ? types(kind, pos) : types[kind]
          if (!type) return ''
          const [u, v] = at(pos)
          const size = Array.isArray(radius) ? radius[kind] : radius
          const art =
            type === 'hole'
              ? o(u, v, size, ivory, gray, 1) +
                p(
                  `M${u - size * 0.45} ${v - size * 0.45}l${size * 0.9} ${size * 0.9}m0 ${-size * 0.9}l${-size * 0.9} ${size * 0.9}`,
                  gray,
                  1.3
                )
              : dot(u, v, size + 1, white) + ball(u, v, size, type)
          return group(
            art,
            `data-site="${kind}" data-coord="${pos.join(' ')}" data-material="1"${hide !== false && kind !== hide ? ' opacity=".16"' : ''}`
          )
        })
        .join('')
    }
    const diag = (body = true, c = rust) => l(...at([0, 0, 0]), ...at([1, 1, body ? 1 : 0]), c, 2.6)
    return { at, rack, atoms, diag }
  }
  const key = (x, y, name, color = 'jade', size = 13.7) =>
    ball(x, y - 5, 7.35, color) + t(x + 16, y, name, ink, size, 'start', 580)
  const projection = (title, types, lines, options = {}) => {
    const { h = 184, a = 106, axisName = '', diagonal, custom, style = '', subtitle = '' } = options
    const x = 94 - 0.705 * a,
      y = (h + (axisName ? -26 : 0) + 1.27 * a) / 2
    const { at, rack, atoms, diag } = layout(x, y, a)
    const start = (h - (lines.length - 1) * 30 - (subtitle ? 31 : 0)) / 2 + 5
    return fieldPlate(
      title,
      (axisName ? brace(x, y + 13, x + a, axisName, edge, 17) : '') +
        group(
          rack + (diagonal ? diag(diagonal === 'body') : '') + (custom?.(at) || '') + atoms(types),
          `data-crystal="${style || 'cell'}"`
        ) +
        lines
          .map(([name, c], i) =>
            c ? key(207, start + i * 30, name, c) : t(202, start + i * 30, name, edge, 13.4, 'start')
          )
          .join('') +
        (subtitle ? sub(202, start + lines.length * 30, subtitle, gray, 'start') : ''),
      h
    )
  }
  const compare = () => {
    return fieldPlate(
      '同一种金属的甲、乙两种立方晶型。边长之比为四比五，原子球标记各原子的位置。',
      rep(2, (i) => {
        const a = i ? 99 : 79.2,
          x = 90 + i * 180 - a * 0.705
        const { rack, atoms } = layout(x, 144, a)
        return (
          rack +
          atoms(i ? ['jade', null, 'jade'] : ['jade', null, null, 'jade']) +
          tag(x + a * 0.55, 167, i ? '乙 · 每胞 4 个原子' : '甲 · 每胞 2 个原子', ink, 13, 133, '#e2f2ea')
        )
      }) + split(180, 14, 162),
      186
    )
  }
  function exercise(k) {
    const face = ['jade', null, 'jade'],
      salt = ['azure', 'clay', 'azure', 'clay'],
      body = ['jade', null, null, 'jade']
    switch (k) {
      case 'C15-2_0':
        return projection('同种原子位于全部顶点和面心', face, [
          ['同种原子', 'jade'],
          ['顶点与面心'],
          ['无其他原子'],
        ])
      case 'C15-2_1':
        return projection(
          'A、B、O 的位置依次为顶点、体心、六个面心',
          ['jade', null, 'clay', 'iris'],
          [
            ['A · 顶点', 'jade'],
            ['B · 体心', 'iris'],
            ['O · 面心', 'clay'],
          ]
        )
      case 'C15-2_2':
        return projection(
          'X、Y 两类占满的位点，另有八个部分占据的 Z 位点未标出',
          salt,
          [['X · 顶点和面心', 'azure'], ['Y · 棱心和体心', 'clay'], ['内部 8 个 Z 位点'], ['占有率 25%']],
          { subtitle: '内部位置未画出' }
        )
      case 'C15-2_3':
        return projection(
          '氧离子占满顶点和面心，体内另有八个部分占据的金属位点',
          face,
          [['O²⁻ · 顶点和面心', 'jade'], ['内部 8 个金属位'], ['占有率 3/8']],
          { subtitle: '内部位置未画出' }
        )
      case 'C15-2_4':
        return projection(
          '八个 A 顶点与占据四个面心的 B 示意，另有 C 在八个内部位点部分占据',
          (k, v) => (k === 0 ? 'jade' : k === 2 && v[1] === 0.5 ? 'clay' : null),
          [['A · 全部顶点', 'jade'], ['B · 四个面心', 'clay'], ['内部 8 个 C 位点'], ['占有率 ？']],
          { subtitle: '面心位置仅作举例' }
        )
      case 'C15-3_0':
        return projection(
          '立方晶胞边长 400 皮米。体积用立方厘米。',
          [],
          [['立方晶胞'], ['a = 400 pm'], ['V = ？ cm³']],
          { axisName: 'a', a: 95 }
        )
      case 'C15-3_2':
        return projection(
          '立方晶胞边长半纳米，四个化学式单元',
          [],
          [['Z = 4'], ['M = 75 g/mol'], ['ρ = ？ g/cm³']],
          { axisName: '0.50 nm', a: 95 }
        )
      case 'C15-3_4':
        return compare()
      case 'C15-4_0':
        return projection('体心立方标记各原子球心', body, [
          ['体心立方', 'jade'],
          ['球心位置示意'],
          ['最近邻数 ？'],
        ])
      case 'C15-4_1':
        return projection(
          '面心立方硬球沿面对角线相切，球心位置示意',
          face,
          [['等径原子球', 'jade'], ['面对角线相切'], ['仅标球心位置']],
          { axisName: 'a', a: 95, diagonal: 'face' }
        )
      case 'C15-4_2':
        return projection(
          '岩盐晶胞中阴、阳离子的位置，边长 564 皮米',
          salt,
          [['Cl⁻ · 顶点和面心', 'azure'], ['Na⁺ · 棱心和体心', 'clay'], ['以顶点 Cl⁻ 为中心']],
          { axisName: '564 pm', a: 100 }
        )
      case 'C15-4_3':
        return projection(
          '体心立方晶胞。原子球沿体对角线相切，连接球心',
          body,
          [['等径原子球', 'jade'], ['体对角线相切'], ['仅标球心位置']],
          { axisName: 'a', a: 95, diagonal: 'body' }
        )
      case 'C15-4_4':
        return projection(
          '顶点球沿棱相切，空隙中放入体心球。图中仅标球心位置。',
          ['jade', null, null, 'clay'],
          [['A · 顶点球', 'jade'], ['B · 体心球', 'clay'], ['相邻 A 球相切']],
          { subtitle: '仅标球心位置' }
        )
      case 'C26-1_0':
        return projection('理想晶胞中金属离子和氧离子的位置，所有位点均占满', salt, [
          ['O²⁻ · 顶点和面心', 'azure'],
          ['M · 棱心和体心', 'clay'],
          ['所有位点均占满'],
        ])
      case 'C26-1_3':
        return projection(
          '铁氧化物的理想晶胞，实际有百分之五铁位点空缺',
          salt,
          [['O²⁻ · 顶点和面心', 'azure'], ['Fe · 棱心和体心', 'clay'], ['实际铁位缺 5%']],
          { subtitle: '图示为理想占位' }
        )
    }
  }
  return { layout, positions, sharing, corners, edges, sites, key, projection, exercise }
})()
;
// ink-bonds.js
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
;
// bench-ink.js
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
;
// bench-chemistry-kit.js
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
;
// bench-chemistry-quantitative.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    ivory,
    white,
    pine,
    teal,
    fog,
    blue,
    brick,
    rust,
    warm,
    rep,
    p,
    l,
    o,
    g,
    f,
    tint,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    grid,
    curve,
    panel,
  } = islandInk

  const { face, pad } = benchInk
  const { glass, shade, clear, tube, conical, burette, droplet, salt } = inkLab
  const { ppt, rack, pair, stage, stripNote, stand, tongs } = benchChem
  const { max } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  labPlate(31, 263, ({ time, u0, u, supplying, resistance }) => {
    const X = (x) => 49 + 4.5 * x,
      Y = (y) => 214 - 118 * y
    return (
      pad(7, 6, 346, 49) +
      stripNote(
        79,
        36,
        supplying ? '持续供给' : '已停供 ' + time + ' s',
        supplying ? pine : brick,
        114,
        supplying ? fog : warm
      ) +
      stripNote(246, 36, resistance ? '接入 ' + resistance + ' Ω 电阻' : '开路 · 无负载', edge, 157, white) +
      t(13, 78, '端电压 / V', ink, 13, 'start') +
      dash(149, 73, 185, 73, teal, 2.1) +
      t(257, 78, '供给时的稳定电压', pine, 13) +
      grid(49, 96, 270, 118, 27, 11.8, '#d9e6df') +
      arrow(46, 214, 341, 214, edge, 1.8) +
      arrow(49, 218, 49, 86, edge, 1.8) +
      rep(3, (i) => t(35, Y(i * 0.5) + 5, i * 0.5, ink, 13, 'end')) +
      rep(5, (i) => l(X(15 * i), 214, X(15 * i), 218, ink, 1.6) + t(X(15 * i), 234, 15 * i, ink, 13)) +
      dash(49, Y(u0), 323, Y(u0), teal, 2.2, '5 4') +
      (time > 0
        ? dash(X(time), Y(u), X(time), 214, rust, 1.6) +
          curve((s) => [X(s), Y(u0 * Math.exp(-s / 15))], 0, time, rust, 2.5, 60)
        : '') +
      o(X(time), Y(u), 5, rust, white, 1.6) +
      t(180, 256, '停供后经过的时间 / s', edge, 13)
    )
  })
  labPlate(32, 241, ({ volume, control, A, B, ca, cb }) => {
    const totalB = control ? volume : 0
    const glass = (x, vol, color) => tube(x, 165, color, 117, 46, (59 + 5.9 * vol) / 117)
    return (
      pad(7, 8, 346, 173) +
      rack(25, 165, 310) +
      glass(95, volume, ca) +
      glass(265, totalB, cb) +
      stripNote(95, 30, '甲 · 加 KSCN', pine, 131, fog) +
      stripNote(
        265,
        30,
        control ? '乙 · 加等体积水' : '乙 · 未加水',
        control ? pine : brick,
        139,
        control ? fog : warm
      ) +
      dash(38, 126, 322, 126, ink, 1.5, '5 4') +
      label(180, 94, '等高观察', edge, 13) +
      rep(2, (i) => {
        const x = i ? 265 : 95
        return (
          t(x, 202, (10 + (i ? totalB : volume)).toFixed(1) + ' mL', edge, 14) +
          t(x, 226, (i ? B : A).toFixed(3) + ' mmol/L', brick, 13)
        )
      })
    )
  })
  const tipBubble = (x, y, air) => {
    if (air <= 0) return ''
    return o(x, y, 3 + air, ivory, rust, 1.6) + dot(x - 1, y - 1, 1, white)
  }
  labPlate(33, 276, ({ reading, level, stable, color, bubble, shadeName }) => {
    const x = 87,
      base = 90,
      rel = Math.floor((reading + 30) / 10)
    // Ticks on a burette increase downwards. The enlarged meniscus has its
    // minimum on y = base, the i-th minor graduation is 23 px below i - 1.
    const ticks = rep(5, (i) => {
      const tick = rel + i - 2,
        value = tick / 10,
        y = base + 23 * (tick - (reading + 30) / 10)
      if (y < 51 || y > 138 || tick < 0 || tick > 250) return ''
      return l(216, y, tick % 5 ? 238 : 246, y, ink, 1.4) + t(208, y + 4, value.toFixed(1), ink, 13, 'end')
    })
    const y = 26 + level * 3.6
    return (
      pad(8, 5, 344, 256) +
      stand(29, 11, 240, 89) +
      tongs(29, 63, 58) +
      burette(x, 18, 131, (1 + level * 3.6) / 101, false, '#bde0e9', true) +
      l(x - 8, y, x + 8, y, rust, 1.7) +
      rep(
        6,
        (j) =>
          l(x + 7, 26 + 18 * j, x + 16, 26 + 18 * j, gray, 1.6) +
          t(x + 23, 30 + 18 * j, 5 * j, edge, 12.5, 'start')
      ) +
      tipBubble(87, 147, max(0, (bubble - reading) / 10)) +
      conical(87, 248, color, 1.18) +
      stage(248, 139, 13) +
      face(157, 10, 188, 163, 'slate', ivory) +
      t(251, 34, '碱式滴定管 / mL', edge, 13) +
      r(223, 45, 99, 95, clear) +
      p(`M223 ${base - 12}Q272.5 ${base + 12} 322 ${base - 12}V140H223Z`, teal, 1.6, '#c7e6ed') +
      r(224, 44, 4, 97, light) +
      r(318, 44, 4, 97, light) +
      r(234, 46, 4, 92, white) +
      l(223, 44, 223, 141, edge, 2.1) +
      l(322, 44, 322, 141, edge, 2.1) +
      ticks +
      dash(219, base, 328, base, rust, 1.7, '4 2') +
      dot(272.5, base, 2.6, teal) +
      t(251, 160, level.toFixed(2) + ' mL', pine, 15) +
      stripNote(
        251,
        195,
        shadeName,
        shadeName === '粉红色过深' ? brick : pine,
        157,
        shadeName === '粉红色过深' ? warm : color
      ) +
      t(251, 224, stable ? '已振荡并观察 30 s' : '待振荡观察', edge, 13) +
      t(
        251,
        247,
        bubble ? (reading >= bubble ? '原有气泡已排出' : '尖嘴有气泡') : '尖嘴充满溶液',
        bubble ? brick : pine,
        13
      )
    )
  })
  labPlate(34, 239, ({ salt, run, wet, ph, c1, c2 }) => {
    const shade = (x, name, v, c, wet) =>
      g(
        x,
        6,
        t(0, 23, name, ink, 14) +
          panel(-58, 38, 116, 94, 'slate') +
          chip(-54, 42, 108, 86, ivory) +
          f('M-43 45H-3L-30 124H-52Z', line) +
          f('M10 45H45L19 124H-18Z', '#eef9f7') +
          chip(-18, 34, 36, 102, ink) +
          r(-17, 35, 34, 100, wet ? '#d5eff1' : '#fff4d7') +
          (run ? o(0, 90, 14, c, edge, 1) + o(3, 86, 5, c, c, 1) : dash(-11, 88, 11, 88, gray, 1.4)) +
          l(48, 35, 16, 72, edge, 6) +
          l(48, 35, 16, 72, white, 2) +
          (wet ? droplet(-36, 84, '#65ace3', 1.3) : '') +
          t(0, 159, wet ? '试纸已沾水' : '干燥试纸', wet ? blue : edge, 13) +
          stripNote(0, 185, run ? 'pH ≈ ' + v.toFixed(2) : '未点样', pine, 119, fog)
      )
    return (
      pad(8, 6, 344, 201) +
      shade(93, ['NaCl', 'Na₂CO₃', 'NaHCO₃'][salt], ph, c1, wet) +
      shade(266, 'NaCl 对照', 7, c2, false) +
      t(180, 229, '数值由平衡模型计算   ·   试纸只能粗略比色', edge, 13)
    )
  })
  labPlate(35, 249, ({ drop, d, tint }) => {
    const frac = (53 + 5 * drop) / 109
    const control = `rgb(${165 + drop * 6},${215 + drop * 2},238)`
    return pair(
      { title: '甲  ·  加水对照', name: '浅蓝色', status: '无沉淀', color: control, frac },
      {
        title: '乙  ·  加氨水',
        name: drop > 4 ? '蓝色加深' : '浅蓝色',
        status: d ? '浅蓝色沉淀' : '无沉淀',
        color: tint,
        inner: d ? ppt(d / 31, '#69baea', '#2979a6') : '',
        frac,
      },
      drop ? '等量加样   ·   氨水相对用量 ' + drop + ' / 8' : '同一硫酸铜溶液，分取两份'
    )
  })
})()
;
// bench-chemistry-structure.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    line,
    ivory,
    white,
    pine,
    teal,
    blue,
    brick,
    rust,
    honey,
    rep,
    p,
    l,
    g,
    f,
    r,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    axis,
    ball,
  } = islandInk

  const { face, meter, pad, port, wire } = benchInk
  const { clear, beaker, tube, conical, bubbles, droplet, strip } = inkLab
  const { ppt, rack, pair, stage } = benchChem
  const { abs, cos, sin, min } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  const carbons = ['#102e3d', '#1c4650', '#356265', '#56978e', '#a4cbbc', ivory]
  const hydrogens = ['#42616b', '#86acb1', '#b7d2d3', '#e0f3ee', '#fbfff9', white]
  const bead = (x, y, R, isC) => ball(x, y, R, isC ? carbons : hydrogens)
  function ballStick(P, links) {
    const pieces = []
    // Short rod segments and the atom centres are depth sorted together.
    // The second line of C=C is perpendicular to its projected screen axis.
    for (const { a, b, two } of links) {
      const A = P[a],
        B = P[b]
      const angle = Math.atan2(B.y - A.y, B.x - A.x)
      const at = (key, f) => A[key] + (B[key] - A[key]) * f
      const n = 1 + Math.floor(abs(B.z - A.z) / 8)
      for (let i = 0; i < n; i++) {
        const from = i / n,
          to = (i + 1) / n
        pieces.push({
          z: at('z', (i + 0.5) / n),
          markup: rep(two ? 2 : 1, (j) => {
            const offset = two ? (j ? 4.1 : -4.1) : 0,
              dx = sin(angle) * offset,
              dy = -cos(angle) * offset
            const q = [at('x', from) + dx, at('y', from) + dy, at('x', to) + dx, at('y', to) + dy]
            return l(...q, two ? teal : edge, two ? 3.8 : 5.5)
          }),
        })
      }
    }
    for (const { x, y, z, carbon } of P) {
      const R = (carbon ? 14 : 9) * (1 + z / 500)
      pieces.push({ z: z + R * 0.92, markup: bead(x, y, R, carbon) })
    }
    return pieces
      .sort((a, b) => a.z - b.z)
      .map((p) => p.markup)
      .join('')
  }
  const chain = (model) => {
    const points =
      model === 4
        ? [
            [288, 134],
            [255, 134],
            [321, 134],
            [288, 101],
          ]
        : model === 3
          ? [
              [249, 145],
              [274, 121],
              [299, 145],
              [324, 121],
            ]
          : model === 0
            ? [[288, 132]]
            : [
                [263, 132],
                [313, 132],
              ]
    return (
      rep(points.length - 1, (j) => {
        const [x, y] = points[model === 4 ? 0 : j],
          [u, v] = points[j + 1]
        return model === 2
          ? l(x, y - 3, u, v - 3, teal, 2.2) + l(x, y + 3, u, v + 3, teal, 2.2)
          : l(x, y, u, v, edge, 2.5)
      }) + points.map(([x, y]) => bead(x, y, 7, true)).join('')
    )
  }
  labPlate(28, 252, ({ projected, links, spin, twist, model, name, free }) => {
    return (
      pad(6, 7, 219, 212) +
      g(-44, 7, ballStick(projected, links)) +
      face(233, 8, 117, 211, 'slate', ivory) +
      t(292, 34, name, ink, 14) +
      bead(255, 54, 7, true) +
      t(275, 59, '碳', edge, 13) +
      bead(302, 54, 6, false) +
      t(321, 59, '氢', edge, 13) +
      t(292, 88, '碳的连接方式', gray, 13) +
      g(4, 0, chain(model)) +
      t(292, 177, '整体 ' + spin + '°', blue, 13) +
      t(
        292,
        201,
        free
          ? '单键 ' + twist + '°'
          : model === 2
            ? '双键限制旋转'
            : model === 0
              ? '正四面体'
              : '仅显示碳骨架',
        teal,
        13
      ) +
      arrow(26, 236, 49, 236, teal, 1.8, 6, '', true) +
      t(
        199,
        241,
        model >= 3 ? '左右拖动碳骨架，核对支链是否变化' : '左右拖动分子，投影重叠不代表成键',
        edge,
        13
      )
    )
  })
  const copperRod = (x, hot, active) => {
    return (
      l(x, 105, x, 42, rust, 3.1) +
      rep(5, (i) =>
        p(`M${x - 13} ${108 + 8 * i}q12 -8 26 -4q5 3 -26 8`, hot && active ? '#bf5730' : '#192e34', 4.2)
      )
    )
  }
  labPlate(29, 249, ({ test, run }) => {
    if (test === 0)
      return pair(
        { title: '甲  ·  乙醇', name: '乙醇溶液', status: run ? '无明显气泡' : '待加入', color: 'water' },
        {
          title: '乙  ·  乙酸',
          name: '乙酸溶液',
          status: run ? '有气泡' : '待加入',
          color: 'water',
          inner: run ? bubbles(0, -9, 9) : '',
        },
        '分别加 NaHCO₃，观察是否放出气体'
      )
    if (test === 1)
      return pair(
        {
          title: '反应前',
          name: '铜丝表面',
          status: '黑色',
          color: 'water',
          more: copperRod(102, false, run),
        },
        {
          title: run ? '反应后' : '待反应',
          name: '铜丝表面',
          status: run ? '红色' : '黑色',
          color: 'water',
          more: copperRod(258, true, run) + arrow(148, 82, 211, 82, teal, 2.5),
        },
        '加热过的铜丝与乙醇接触，比较颜色'
      )
    return (
      pad(7, 8, 344, 195) +
      chip(16, 19, 137, 165, ivory) +
      t(85, 48, '乙酸 + 乙醇', ink, 14) +
      arrow(79, 62, 79, 128, teal, 2.3) +
      arrow(91, 128, 91, 62, teal, 2.3) +
      t(85, 154, '乙酸乙酯 + 水', pine, 14) +
      rack(180, 184, 151) +
      tube(
        231,
        184,
        'water',
        137,
        49,
        0.46,
        run ? r(-22, -84, 44, 20, '#fff6cc') + l(-22, -84, 22, -84, edge, 1.2) : ''
      ) +
      strip(219, 27, 12, 49, 'slate') +
      strip(159, 24, 72, 11, 'slate') +
      (run ? droplet(225, 85, 'water', 0.84) : '') +
      t(301, 58, '管口高于', edge, 12.5) +
      t(301, 77, '液面', edge, 12.5) +
      (run
        ? arrow(280, 105, 247, 110, rust, 1.8) + t(307, 112, '有机层', brick, 13)
        : t(307, 112, '待接收', edge, 13)) +
      label(307, 155, '水层', blue, 13) +
      t(180, 222, '饱和 Na₂CO₃ 溶液接收   ·   导管不插入液面下', edge, 13) +
      t(180, 242, '分层示意，颜色仅用于区分两相', gray, 12.5)
    )
  })
  labPlate(30, 250, ({ cathode, wet, amps, time, d, run }) => {
    const dipped = (x, y, k, mark) =>
      g(
        x,
        y,
        strip(-12, -60, 24, 60, 'sand') +
          r(-12 - k, 0, 24 + 2 * k, 52, '#6c3429') +
          r(-10 - k, 0, 20 + 2 * k, 50, '#bb633f') +
          r(-8 - k, 0, 4, 47, '#e99b5b') +
          (k > 0 ? dash(-12, 0, -12, 52, ivory, 1.4) + dash(12, 0, 12, 52, ivory, 1.4) : '') +
          (mark ? label(0, -26, '★', brick, 15) : '')
      )
    return (
      pad(8, 7, 345, 186) +
      wire('M74 100V40H286V100', edge) +
      meter(109, 14, 142, '直流电源', amps.toFixed(1) + ' A · ' + time + ' min', 'ochre') +
      port(74, 40, cathode ? 'slate' : 'clay') +
      port(286, 40, cathode ? 'clay' : 'slate') +
      t(74, 27, cathode ? '−' : '+', ink, 18) +
      t(286, 27, cathode ? '+' : '−', ink, 18) +
      beaker(30, 89, 300, 100, 0.74, 'cu', '', false) +
      dipped(74, 115, d, true) +
      dipped(286, 115, -d, false) +
      label(180, 169, 'CuSO₄ 溶液', blue, 14) +
      (run
        ? arrow(cathode ? 238 : 122, 142, cathode ? 122 : 238, 142, teal, 2.6) +
          label(180, 133, 'Cu²⁺ 迁移', pine, 13)
        : '') +
      stage(189) +
      label(74, 219, '待镀片', edge, 13) +
      label(286, 219, '铜片', edge, 13) +
      t(
        180,
        242,
        run
          ? wet
            ? '称量时有残液   ·   示数多 10 mg'
            : '干燥后称量   ·   厚度变化为放大示意'
          : '核对待镀片所在的电极，再通电',
        edge,
        13
      )
    )
  })
  labPlate(36, 248, ({ liquid, dipped, height, run }) => {
    const sy = 139 - height
    return (
      pad(8, 7, 344, 187) +
      conical(
        76,
        186,
        '#f6e5b6',
        1.7,
        rep(4, (j) => ball(-12 + j * 7, -6 - (j % 2) * 2, 2.3, 'slate'))
      ) +
      strip(56, 58, 40, 14, 'slate') +
      beaker(216, 76, 103, 110, 47 / 110, 'water', run && liquid === 1 ? bubbles(64, 101, 6) : '') +
      (height ? r(220, sy, 95, height, '#fff0ab') + l(219, sy, 315, sy, honey, 1.7) : '') +
      wire(`M76 84V24H255V${dipped ? 159 : 97}`, clear, 8) +
      arrow(132, 42, 211, 42, teal, 2.5) +
      label(171, 63, '馏出物', pine, 13) +
      label(76, 161, '反应液', edge, 13) +
      (dipped
        ? l(255, 139, 255, 159, rust, 3.7) +
          arrow(273, 149, 273, 103, brick, 2.4) +
          label(278, 64, '有倒吸风险', brick, 13)
        : (run ? droplet(255, 106, 'water', 0.7) : '') +
          (height ? dim(299, sy, 299, 139, brick, 4) : '') +
          label(289, 64, '液面上方', teal, 13)) +
      stage(186) +
      t(76, 214, '反应端', edge, 13) +
      t(266, 214, ['水', '饱和碳酸钠', '强碱处理'][liquid], edge, 13) +
      t(180, 239, '淡黄色标出有机层的位置，乙酸乙酯实际无色', gray, 12.5)
    )
  })
  const suspension = () =>
    rep(49, (i) => r(-17 + ((i * 23) % 33), -62 + ((i * 7) % 44), 2 + (i % 2), 2 + (i % 2), '#419acd'))
  labPlate(37, 249, ({ added, heated, interfere, a, b }) => {
    const data = (j, name, status) => ({
      title: j ? '乙  ·  对照组' : '甲  ·  实验组',
      name: added ? name : '新制试剂',
      status,
      color: interfere ? '#adddf2' : heated ? 'water' : '#bce4f1',
      inner: interfere
        ? ''
        : heated
          ? ppt(0.95, j ? '#29313a' : '#b84928', j ? '#0e252d' : '#972e11')
          : suspension() + ppt(0.52, '#4babdc', '#2484b4'),
    })
    return pair(
      data(0, '乙醛样品', a),
      data(1, '乙醇样品', b),
      (heated ? '已加热' : '未加热') +
        '   ·   ' +
        (interfere ? '余酸消耗氢氧化铜' : '新制碱性 Cu(OH)₂ 悬浊液')
    )
  })
  labPlate(38, 249, ({ time, cold, i2, neutral, copper, starch, sugar, a, b }) => {
    const name = ['加酸初期', '反应中途', '充分水解后'][time]
    if (!cold)
      return (
        pad(8, 7, 344, 197) +
        t(78, 34, name, ink, 14) +
        beaker(26, 61, 103, 108, 0.65, '#eef1da') +
        stage(169, 134, 11) +
        label(78, 143, '酸性水解液', edge, 13) +
        p('M132 109H184V57H213M184 109V160H213', edge, 2.3) +
        arrow(205, 57, 224, 57, edge, 2.3) +
        arrow(205, 160, 224, 160, edge, 2.3) +
        label(180, 98, '冷却分样', pine, 13) +
        tube(242, 90, 'water', 66, 23, 0) +
        tube(242, 193, 'water', 66, 23, 0) +
        t(302, 47, '甲  加碘液', edge, 13) +
        t(302, 71, '检验淀粉', pine, 13) +
        t(302, 148, '乙  调碱性', edge, 13) +
        t(302, 172, '检验还原糖', pine, 13) +
        t(180, 232, '同一时刻取一份样，冷却后分装到两支试管', edge, 13)
      )
    return pair(
      {
        title: '甲  ·  碘液',
        name: '检验淀粉',
        status: a,
        color: i2 ? (starch ? '#203879' : '#efd470') : 'water',
      },
      {
        title: neutral ? '乙  ·  碱性' : '乙  ·  酸性',
        name: '检验还原糖',
        status: b,
        color: copper && !neutral ? 'cu' : 'water',
        inner:
          copper && neutral ? ppt(0.9, sugar ? '#bd522d' : '#383e3e', sugar ? '#9e361b' : '#172b2e') : '',
      },
      name +
        '   ·   ' +
        (copper && neutral ? '已加铜试剂并加热' : copper ? '余酸使检验失效' : '乙先调碱性再加铜试剂')
    )
  })
})()
;
// bench-chemistry-analysis.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    line,
    ivory,
    white,
    pine,
    teal,
    fog,
    blue,
    brick,
    orange,
    rust,
    warm,
    rep,
    p,
    l,
    o,
    g,
    f,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    grid,
    path,
    xy,
    arc,
    ball,
  } = islandInk

  const { face, pad, port, wire } = benchInk
  const { shade, rim, clear, wash, beaker, volumetric, bubbles, sediment, droplet, strip } = inkLab
  const { ppt, pair, stage, stripNote, stand, tongs } = benchChem
  const { max } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  // At zero offset, the minimum of both quadratic menisci is on the line.
  labPlate(21, 242, ({ mass, level, wash: washed, cool }) => {
    const y = 102 - level * 17
    return (
      pad(7, 8, 347, 191) +
      dash(117, 60, 182, 37, edge) +
      dash(117, 60, 182, 170, edge) +
      volumetric(88, 183, 'water', 1.5, -level * 3, false) +
      label(88, 156, '100 mL', ink, 13) +
      stage(184, 140, 17) +
      face(177, 13, 162, 177, 'slate', ivory) +
      t(258, 35, '平视凹液面', pine, 14) +
      chip(200, 46, 106, 112, clear) +
      p(`M200 ${y - 10}Q253 ${y + 10} 306 ${y - 10}V158H200Z`, teal, 1.8, '#b3dfeb') +
      r(202, 46, 5, 112, rim) +
      r(211, 46, 5, 112, white) +
      r(300, 46, 4, 112, rim) +
      l(200, 46, 200, 158, edge, 2.4) +
      l(306, 46, 306, 158, edge, 2.4) +
      l(193, 102, 316, 102, rust, 2.3) +
      rep(5, (i) => r(311, 67 + i * 17, 10, 1.8, i === 2 ? rust : gray)) +
      dot(253, y, 3.1, pine) +
      t(
        258,
        179,
        level === 0 ? '最低点与刻线相切' : level > 0 ? '最低点高于刻线' : '最低点低于刻线',
        level ? brick : pine,
        12.5
      ) +
      t(79, 219, mass.toFixed(3) + ' g NaCl', edge, 13.5) +
      stripNote(191, 219, washed ? '洗液已转入' : '未洗涤', washed ? pine : brick, 100, washed ? fog : warm) +
      stripNote(297, 219, cool ? '已冷却' : '趁热定容', cool ? pine : brick, 92, cool ? fog : warm)
    )
  })
  const vial = (x, c, used) =>
    g(
      x,
      112,
      strip(-11, -41, 22, 15, 'slate') +
        strip(-18, -27, 36, 42, 'sand') +
        chip(-14, -16, 28, 25, ivory) +
        droplet(0, -4, c, 0.88) +
        label(0, 34, used ? '已加' : '待加', used ? pine : gray, 12)
    )
  labPlate(22, 249, ({ k, m, a, b, ferric, ferrous, sample }) => {
    // The same sample goes into both tubes. Colour is schematic for dilute solution.
    const stock = ferric ? '#f9efcb' : '#e2f3db'
    return pair(
      {
        title: '甲  ·  显色',
        name: 'KSCN',
        status: a,
        color: k && ferric ? '#c5372c' : stock,
        more: vial(55, 'water', k),
      },
      {
        title: '乙  ·  氧化还原',
        name: '酸性 KMnO₄',
        status: b,
        color: m ? (ferrous ? '#faedc7' : '#a360bb') : stock,
        more: vial(307, 'perm', m),
      },
      '样品 ' + 'ABC'[sample] + '   ·   取两份原液，分开检验'
    )
  })
  labPlate(23, 249, ({ prepared, aged, barium, acid, blank, b }) => {
    const showGas = acid && !barium
    const c = 'water'
    return pair(
      {
        title: '甲  ·  实验组',
        name: prepared ? '加 H₂O₂' : '原液',
        status: barium ? '白色沉淀' : '无沉淀',
        color: c,
        inner: barium ? ppt() : '',
      },
      {
        title: '乙  ·  对照组',
        name: prepared ? '加等量水' : '原液',
        status: b,
        color: c,
        inner: (blank ? ppt(blank / 28) : '') + (showGas ? bubbles(1, -17, 7) : ''),
      },
      (aged ? '部分氧化' : '新配制') +
        '   ·   ' +
        (acid ? '已酸化' : '未酸化') +
        '   ·   ' +
        (barium ? '已加 BaCl₂' : '未加 BaCl₂')
    )
  })
  const funnel = (x, y, used) =>
    g(
      x,
      y,
      f('M-54 0H54L5 49V78L-4 85V49Z', clear) +
        p('M-54 0H54L5 49V78L-4 85V49Z', edge, 2) +
        p('M-47 2L-1 47V78', rim, 2.6) +
        f('M-43 6H43L0 47Z', '#f5efd2') +
        p('M-43 6H43L0 47Z', shade, 1.6) +
        (used ? p('M-26 17H26L0 42Z', gray, 1.1, white) + sediment(-20, 22, 40, 6, white) : '')
    )
  labPlate(24, 250, ({ ions, solids, f: filtered, a: acid }) => {
    const h = solids.length * 5
    return (
      pad(7, 6, 346, 183) +
      beaker(
        26,
        66,
        98,
        112,
        filtered ? 0 : 0.68,
        'water',
        !filtered && h ? sediment(4, 109, 90, h, white) : ''
      ) +
      t(75, 36, filtered ? '已转移' : '反应杯', edge, 14) +
      (filtered ? arrow(133, 90, 180, 90, teal, 2.8) : dash(133, 90, 180, 90, gray, 2.2)) +
      stand(317, 16, 166, 48) +
      tongs(244, 46, 75) +
      beaker(208, 92, 95, 86, filtered ? 0.56 : 0, 'water', acid ? bubbles(50, 73, 6) : '') +
      funnel(214, 15, filtered) +
      strip(178, 44, 72, 6, 'slate') +
      label(255, 174, filtered ? '滤液' : '接收杯', edge, 13) +
      stage(180) +
      t(17, 213, filtered ? '滤渣' : '沉淀', edge, 13, 'start') +
      t(67, 213, solids.join('、') || '暂无', ink, 13, 'start') +
      t(17, 238, '杂质', edge, 13, 'start') +
      t(67, 238, ions.join('、') || '已除去', ions.length ? brick : pine, 13, 'start')
    )
  })
  labPlate(25, 249, ({ mode, run, oxide, film, a, b, c1, c2 }) => {
    if (mode)
      return pair(
        {
          title: '甲  ·  实验组',
          name: mode === 1 ? 'NaBr 溶液' : 'KI 溶液',
          status: a,
          color: c1,
          frac: run ? 0.66 : 0.42,
        },
        { title: '乙  ·  对照组', name: '等体积水', status: b, color: c2, frac: run ? 0.66 : 0.42 },
        run
          ? '两份都已加入等量' + (mode === 1 ? '氯水' : '溴水')
          : '记录初始颜色，再加入等量' + (mode === 1 ? '氯水' : '溴水')
      )
    return (
      pad(8, 8, 344, 181) +
      rep(2, (j) => {
        const x = j ? 260 : 100,
          y = run ? 152 : 51
        return (
          beaker(
            x - 56,
            77,
            112,
            104,
            0.72,
            'acid',
            run
              ? j
                ? oxide
                  ? ''
                  : bubbles(52, 65, 4)
                : bubbles(35, 67, 8) + bubbles(62, 68, 8) + bubbles(78, 68, 7)
              : ''
          ) +
          strip(x - 34, y, 68, 12, j ? 'azure' : 'slate') +
          (j && oxide ? p(`M${x - 34} ${y}h68v12h-68Z`, rust, 2.4) : '') +
          (run ? '' : arrow(x, 67, x, 99, teal, 2.1)) +
          stripNote(
            x,
            29,
            j ? (oxide ? '铝片 · 带氧化膜' : '铝片 · 已去膜') : '镁片 · 已去膜',
            j && oxide ? brick : pine,
            137,
            j && oxide ? warm : fog
          ) +
          t(x, 215, run ? (j ? film : '冒泡较快') : '待反应', edge, 14)
        )
      }) +
      stage(181, 339, 10) +
      t(180, 240, '稀盐酸相同   ·   比较相同时间内的反应现象', edge, 13)
    )
  })
  labPlate(26, 267, ({ cur, ref, tmax, s }) => {
    const vmax = max(...[cur, ref].filter(Boolean).map((a) => a.cap * (1 - Math.exp(-a.k * tmax))))
    const cap = Math.ceil(vmax / 10) * 10
    const xx = (v) => 44 + (274 * v) / tmax,
      yy = (v) => 218 - (130 * v) / cap
    const run = (a, color, baseline) => {
      const xy = xx(a.t),
        y = yy(10)
      return (
        p(
          path((t) => [xx(t), yy(a.cap * (1 - Math.exp(-a.k * t)))], 0, tmax, 101),
          color,
          2.4,
          'none',
          baseline ? '5 4' : 'none'
        ) +
        dash(xy, y, xy, 218, color, 1.4, '3 3') +
        (baseline ? o(xy, y, 6, ivory, color, 2.1) : o(xy, y, 4, color, ivory, 1.5))
      )
    }
    return (
      pad(7, 6, 346, 46) +
      stripNote(60, 34, `${(0.1 * (s.conc + 1)).toFixed(2)} mol/L`, pine, 90, ivory) +
      stripNote(147, 34, 20 + s.temp * 10 + ' ℃', s.temp > 0 ? brick : blue, 64, ivory) +
      stripNote(266, 34, s.cat ? '加催化剂' : '未加催化剂', edge, 133, ivory) +
      t(12, 77, 'O₂ 体积 / mL', ink, 13, 'start') +
      l(148, 72, 174, 72, teal, 2.6) +
      t(198, 77, '当前', teal, 13) +
      (ref ? dash(233, 72, 259, 72, brick, 2.6) + t(287, 77, '对照', brick, 13) : '') +
      chip(43, 88, 278, 131, '#eef5ee') +
      grid(44, 88, 274, 130, 27.4, 130 / 10, '#dae7e0') +
      arrow(41, 218, 341, 218, edge, 1.8) +
      arrow(44, 222, 44, 80, edge, 1.8) +
      dash(44, yy(10), 324, yy(10), edge, 1.4) +
      rep(3, (i) => t(xx((tmax * i) / 2), 238, ((i * tmax) / 2).toFixed(1), edge, 12.5)) +
      [0, 10, cap]
        .map((v) => t(33, yy(v) + (v === 0 ? 7 : 4), v, v === 10 ? brick : edge, 13, 'end'))
        .join('') +
      (ref ? run(ref, brick, true) : '') +
      run(cur, teal, false) +
      t(180, 257, '反应时间 / s', edge, 13)
    )
  })
  const indicator = (x, y, sign, reverse) =>
    g(
      x,
      y,
      face(-47, -41, 94, 75, 'slate', ivory) +
        arc(0, 12, 39, -145, -35, edge, 2.2) +
        rep(11, (n) =>
          l(...xy(0, 12, n % 5 ? 34 : 30, -145 + n * 11), ...xy(0, 12, 39, -145 + n * 11), gray, 1.35)
        ) +
        arrow(0, 12, ...xy(0, 12, 38, -90 + 38 * sign), rust, 2.3, 7) +
        ball(0, 12, 4, 'ochre') +
        port(-46, 0, reverse ? 'clay' : 'slate') +
        port(46, 0, reverse ? 'slate' : 'clay') +
        t(-31, 19, reverse ? '+' : '−', ink, 16) +
        t(31, 19, reverse ? '−' : '+', ink, 16)
    )
  labPlate(27, 249, ({ reverse, seen, sign, conventional }) => {
    return (
      pad(7, 7, 346, 199) +
      wire('M68 114V52H92 M121 52H293V114') +
      indicator(180, 52, sign, reverse) +
      l(92, 52, 121, seen ? 52 : 29, orange, 3.6) +
      port(92, 52) +
      port(121, 52) +
      beaker(32, 112, 296, 94, 0.68, 'acid', '', false) +
      strip(57, 107, 22, 83, 'slate') +
      strip(282, 107, 22, 83, 'clay') +
      label(68, 98, 'Zn', edge, 14) +
      label(293, 98, 'Cu', brick, 14) +
      label(180, 184, '稀硫酸', blue, 14) +
      (seen
        ? bubbles(268, 181, 7, blue) +
          bubbles(310, 185, 6, blue) +
          arrow(
            conventional ? 258 : 102,
            103,
            conventional ? 102 : 258,
            103,
            conventional ? rust : teal,
            2.9
          ) +
          t(180, 128, conventional ? '约定电流 I' : '电子 e⁻', conventional ? brick : pine, 14)
        : t(180, 115, '开关断开', edge, 14)) +
      stage(206) +
      t(65, 238, seen ? '锌片逐渐溶解' : '锌片', edge, 13) +
      t(287, 238, seen ? '铜片上有气泡' : '铜片', edge, 13)
    )
  })
})()
;
// bench-physics-light.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    ivory,
    pine,
    teal,
    blue,
    sea,
    brick,
    orange,
    rust,
    peach,
    honey,
    rep,
    p,
    l,
    g,
    f,
    crisp,
    tint,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    dim,
    grid,
    arc,
    ball,
    panel,
  } = islandInk

  const { face, meter, pad, port, wire } = benchInk
  const { strip } = inkLab
  const { PI, cos, round } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  const pin = (x, y, hue) => g(x, y, port(0, 0, hue) + dot(-1, -1, 1, ivory))
  labPlate(14, 246, ({ i, glass, ok, u, shift, d }) => {
    const x = 136,
      z = x + shift,
      z0 = x + d,
      y = 77,
      v = 142,
      c = ok ? teal : rust
    const ans = (Math.atan(shift / 65) * 180) / PI
    return (
      pad(6, 6, 348, 214) +
      strip(13, y, 334, 65, 'azure') +
      r(16, y, 328, 65, '#d2eeeb') +
      f(`M18 ${y + 3}H88L50 ${v - 3}H18Z`, '#e1f4ef') +
      r(16, y, 328, 1.8, blue) +
      r(16, v - 1.8, 328, 1.8, blue) +
      dash(x, 11, x, 144, gray, 1.4) +
      dash(z0, y, z0, v + 64, gray, 1.4) +
      l(x - u * 60, y - 60, x, y, teal, 2.4) +
      l(x, y, z0, v, teal, 2.4) +
      dash(z0, v, z0 + u * 62, v + 62, teal, 2, '4 3') +
      (ok ? '' : dash(x, y, z, v, rust, 1.7, '3 3')) +
      l(z, v, z + u * 62, v + 62, c, 2.3) +
      arc(x, y, 29, 270 - i, 270, teal, 1.8) +
      (ans > 0 ? arc(x, y, 42, 90 - ans, 90, c, 1.8) : '') +
      rep(2, (j) => {
        const b = j ? 53 : 18
        return pin(x - u * b, y - b, 'jade') + pin(z + u * b, v + b, ok ? 'jade' : 'clay')
      }) +
      dot(x, y, 3, ink) +
      dot(z0, v, 3, teal) +
      t(249, 27, '入射角 ' + i + '°', pine, 14) +
      t(249, 50, '按针列作图 ' + fmt(ans, 1) + '°', c, 13) +
      t(55, 112, '玻璃砖' + '甲乙'[glass], blue, 13) +
      dim(308, y + 2, 308, v - 2, blue) +
      label(271, 114, '65 格', blue, 13) +
      tag(61, 171, ok ? '针像重合' : shift < d ? '针列右移 →' : '← 针列左移', c, 13, 94, ivory) +
      t(62, 201, '出射侧', edge, 13) +
      dash(29, 232, 64, 232, teal, 2, '4 3') +
      t(116, 236, '出射光方向', teal, 13) +
      l(191, 232, 226, 232, c, 2.2) +
      t(277, 236, '下方两针连线', c, 13)
    )
  })
  labPlate(15, 255, ({ d, L, dx, D, n, unit, c }) => {
    const z = 31 + D * unit
    const dxPx = dx * unit
    const scale = rep(331, (j) => {
      const power = cos((PI * (j + 0.5 - 16)) / dxPx) ** 2
      return `<rect x="${15 + j}" y="99" width="1" height="57" fill="${c}" opacity="${power.toFixed(3)}"/>`
    })
    const y = 36,
      e = round(d * 32),
      screen = 168 + round((L - 0.6) * 135)
    return (
      pad(8, 5, 345, 61) +
      chip(19, 14, 40, 43, '#183642') +
      strip(21, 21, 13, 30, 'slate') +
      r(34, 31, 21, 10, c) +
      f(`M50 ${y - 5}L93 ${y - e - 4}V${y + e + 4}L50 ${y + 5}Z`, c) +
      r(92, 9, 7, 53, edge) +
      rep(2, (j) => {
        const b = y + (j ? e : -e)
        return (
          r(92, b - 2, 7, 4, c) +
          tint(0.38, f(`M99 ${b - 2}L${screen} 11V61L99 ${b + 2}Z`, c)) +
          l(99, b, screen, y, gray, 1)
        )
      }) +
      strip(screen, 10, 9, 51, 'slate') +
      t(303, 27, 'd = ' + fmt(d) + ' mm', ink, 13) +
      t(303, 49, 'L = ' + fmt(L) + ' m', ink, 13) +
      face(8, 92, 344, 71, 'slate', '#122634') +
      crisp(scale) +
      strip(8, 171, 344, 49, 'ochre') +
      r(12, 174, 335, 42, '#ffe5af') +
      rep(25, (j) => {
        const x = 31 + j * unit
        return l(x, 173, x, j % 2 ? 184 : 194, edge, 1.5) + (j % 4 ? '' : t(x, 211, j, ink, 13))
      }) +
      rep(2, (j) => {
        const x = j ? z : 31,
          offset = (j ? 1 : -1) * (z - 31 < 20 ? 10 : 0)
        return (
          t(x + offset, 84, j ? n : 1, brick, 14) +
          f(`M${x - 4} 86h8l-4 9Z`, orange) +
          l(x, 94, x, 183, ink, 2.7) +
          l(x, 94, x, 183, '#ffbf49', 1.45)
        )
      }) +
      t(19, 243, '测量头分辨率 0.01 mm', gray, 13, 'start') +
      t(337, 243, '刻度单位 mm', ink, 13, 'end')
    )
  })
  // The large cells visualize the same 6 × 6 midpoint estimate as the counter.
  // In outline mode no accepted/rejected square is revealed.
  labPlate(19, 257, ({ edge: rim, dr, mark, inside, accepted, rejected, N, dilution }) => {
    const sample = (y, cell, keep) => {
      const [i, j, mask] = cell,
        c = keep ? teal : brick,
        xx = 138 + 12 * i,
        yy = 119 + 12 * j
      return (
        p(`M${xx - 6} ${yy - 6}h12v12h-12Z`, c, 2) +
        label(xx + (keep ? -15 : 15), yy + 4, keep ? '甲' : '乙', c, 12) +
        face(270, y, 62, 62, 'slate', ivory) +
        rep(36, (k) =>
          r(277 + 8 * Math.floor(k / 6), y + 7 + 8 * (k % 6), 7, 7, mask[k] ? (keep ? teal : peach) : line)
        ) +
        t(301, y + 81, keep ? '甲  记一格' : '乙  舍去', c, 12.5)
      )
    }
    const sampleDrops = () => {
      return (
        strip(296, 30, 12, 67, 'slate') +
        panel(290, 20, 24, 35, 'clay') +
        chip(300, 56, 4, 35, honey) +
        tint(0.75, f('M302 102l8 13v9l-4 4h-8l-4-4v-9Z', honey)) +
        t(302, 153, '1 mL', ink, 14) +
        t(302, 175, N + ' 滴', ink, 14) +
        t(302, 203, '1/' + dilution, brick, 14)
      )
    }
    return (
      face(15, 8, 246, 222, 'slate', '#eaf6f4') +
      p(rim(0), teal, 1.7, '#a4dbca') +
      grid(24, 17, 228, 204, 12, 12, '#8eb9b0') +
      p(rim(dr), rust, 1.9) +
      (mark
        ? sampleDrops()
        : inside.map(([i, j]) => dot(138 + 12 * i, 119 + 12 * j, 1.7, pine)).join('') +
          sample(18, accepted, 1) +
          sample(130, rejected, 0)) +
      t(
        180,
        248,
        mark ? '每格 1 cm²   ·   沿橙线试数方格' : '局部放大   ·   橙线围住半格或以上就记一格',
        edge,
        13
      )
    )
  })
  labPlate(20, 244, ({ v, T, P, time, speed }) => {
    const x = 272 - v * 5,
      hot = T > 301
    return (
      pad(7, 7, 346, 229) +
      meter(208, 14, 136, '绝对压强', fmt(P, 2) + ' kPa', 'azure') +
      meter(18, 14, 137, '气体温度', fmt(T, 1) + ' K', hot ? 'ochre' : 'jade') +
      wire('M272 119H322V67', sea, 7) +
      port(322, 67, 'azure') +
      label(314, 149, '2 mL', blue, 13) +
      strip(50, 79, 225, 81, 'slate') +
      r(54, 85, 218, 69, ivory) +
      r(x, 85, 272 - x, 69, hot ? '#ffe3c7' : '#d4efef') +
      rep(25, (i) =>
        ball(
          x + 6 + ((5 * v - 13) * ((29 * i) % 67)) / 67,
          93 + (53 * ((i * 37) % 61)) / 61,
          2.5,
          hot ? 'clay' : 'azure'
        )
      ) +
      strip(18, 111, x - 18, 17, 'slate') +
      r(26, 112, x - 36, 3, light) +
      strip(39, 73, 14, 94, 'slate') +
      strip(x - 11, 84, 11, 72, 'jade') +
      r(x - 4, 85, 4, 70, ink) +
      f(`M${x - 5} 159h10l-5 10Z`, rust) +
      rep(21, (i) => {
        const j = 272 - i * 10
        return (
          l(j, 158, j, i % 5 ? 175 : 185, ink, i % 5 ? 1.1 : 1.8) + (i % 5 ? '' : t(j, 202, i * 2, ink, 13))
        )
      }) +
      t(315, 192, 'mL', edge, 13) +
      t(
        180,
        228,
        speed ? '压缩后等待 ' + time + ' s   ·   比较压强和温度' : '缓慢压缩，气体和室温保持一致',
        pine,
        13
      )
    )
  })
})()
;
// bench-physics-electric.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    ivory,
    white,
    pine,
    teal,
    fog,
    blue,
    brick,
    orange,
    rust,
    warm,
    sun,
    rep,
    p,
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
    chip,
    dash,
    arrow,
    xy,
    arc,
    ball,
    panel,
  } = islandInk

  const { face, meter, bracket, pad, port, wire } = benchInk
  const { strip } = inkLab
  const { abs, round } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  const battery = (x, y, emf) =>
    g(
      x,
      y,
      l(-19, -7, 19, -7, ink, 3.2) +
        l(-10, 8, 10, 8, ink, 3.2) +
        t(-14, -14, '+', brick, 16) +
        label(0, 33, emf, pine, 13)
    )
  const readout = (x, y, key, value, c = teal) =>
    g(
      x,
      y,
      o(0, 0, 16, white, c, 2.5) +
        t(0, 5, key, c, 16, 'middle', 640) +
        (value
          ? face(-49, 23, 98, 31, 'slate', '#163946') +
            t(0, 43, value, c === blue ? '#bcecfb' : '#c4efc6', 13.5)
          : '')
    )
  const load = (x, y, name, tone = 'ochre', change = false) =>
    g(
      x,
      y,
      (tone === 'ochre' ? panel(-27, -10, 54, 20, tone) : strip(-27, -10, 54, 20, tone)) +
        chip(-22, -6, 44, 12, ivory) +
        t(0, -17, name, ink, 13) +
        (change ? arrow(-21, 23, 18, -12, teal, 2.4) : '')
    )
  const charge = (x, y, u) =>
    rep(7, (j) => {
      const v = x + 8 * j
      if (j >= round((7 * u) / 6)) return ''
      return (
        l(v - 2, y - 4, v + 2, y - 4, brick, 1.3) +
        l(v, y - 6, v, y - 2, brick, 1.3) +
        l(v - 2, y + 22, v + 2, y + 22, blue, 1.3)
      )
    })
  labPlate(7, 234, ({ mode, R, C, time, current, U }) => {
    return (
      pad(7, 7, 346, 220) +
      wire('M37 98V55H103', mode ? light : teal) +
      wire('M37 113V171H313V115') +
      wire('M103 90H78V171', mode ? teal : light) +
      wire('M165 55H313V97') +
      battery(37, 105, '6 V') +
      port(78, 171, 'jade') +
      load(230, 55, R + ' kΩ') +
      readout(170, 171, 'A') +
      meter(107, 87, 124, '数字电流计', fmt(current, 3) + ' mA') +
      tag(100, 32, '充电', mode ? gray : pine, 13, 51, mode ? ivory : fog) +
      tag(97, 75, '放电', mode ? pine : gray, 13, 51, mode ? fog : ivory) +
      l(165, 55, 103, mode ? 90 : 55, rust, 3.4) +
      port(103, 55, mode ? 'slate' : 'ochre') +
      port(103, 90, mode ? 'ochre' : 'slate') +
      port(165, 55) +
      l(284, 97, 342, 97, ink, 3.4) +
      l(284, 115, 342, 115, ink, 3.4) +
      charge(289, 97, U) +
      label(276, 140, C + ' μF', blue, 13) +
      (abs(current) > 0.0005 ? arrow(mode ? 218 : 289, 171, mode ? 289 : 218, 171, rust, 2.9, 9) : '') +
      t(22, 211, '充电电流取正', edge, 13, 'start') +
      t(340, 211, 't = ' + time.toFixed(1) + ' s', edge, 13, 'end')
    )
  })
  const sleeve = (tick, d) => {
    const x0 = 48,
      faceX = x0 + 200 * d,
      y = 105
    return (
      t(95, 24, '固定套筒 / mm', edge, 13) +
      t(260, 24, '可动刻度', edge, 13) +
      strip(10, 51, 250, 108, 'slate') +
      r(17, 60, 220, 89, '#edf3e6') +
      r(17, 61, 220, 5, white) +
      r(17, 136, 220, 10, line) +
      l(17, y, faceX, y, ink, 1.8) +
      l(x0, 70, x0, y, ink, 2) +
      l(x0 + 100, y, x0 + 100, 136, ink, 2) +
      t(x0 - 4, 87, '0', edge, 14, 'end') +
      t(x0 + 100, 178, '0.5', ink, 13) +
      g(
        faceX,
        y,
        f('M0 -53L24 -69H130V69H24L0 53Z', ink) +
          f('M2 -51L25 -66H128V66H25L2 51Z', '#acc9c6') +
          crisp(
            rep(5, (j) => r(103 + 5 * j, -63, 3, 126, j % 2 ? gray : edge)) +
              r(19, -36, 81, 17, '#d4e8dc') +
              r(19, -36, 81, 3, white)
          ) +
          rep(13, (j) => {
            const y = 8 * (j - 6),
              n = tick + 6 - j
            return l(3, y, n % 5 ? 34 : 51, y, ink, n % 5 ? 1.4 : 2) + (n % 5 ? '' : t(68, y + 4, n, ink, 13))
          }) +
          l(-26, 0, 42, 0, rust, 2.2) +
          arrow(-27, 0, -2, 0, rust, 2, 6)
      ) +
      t(176, 208, '看半毫米刻度是否露出，再读对齐的格数', pine, 13)
    )
  }
  const vernier = (v, start) => {
    return (
      t(16, 27, '主尺 / mm', edge, 14, 'start') +
      t(335, 27, '游标 10 等分', edge, 13, 'end') +
      face(6, 38, 347, 68, 'slate', ivory) +
      rep(14, (j) => {
        const x = 14 + j * 24
        return l(x, 106, x, j % 5 ? 77 : 69, ink, j % 5 ? 1.35 : 1.8) + t(x, 62, 10 + j, ink, 12.5)
      }) +
      face(start - 11, 106, 238, 61, 'jade', fog) +
      rep(11, (j) => {
        const x = start + j * 21.6
        return (
          l(x, 106, x, 132, j === v ? rust : edge, j === v ? 2.4 : 1.35) +
          t(x, 150, j, j === v ? brick : ink, 13)
        )
      }) +
      l(start + v * 21.6, 80, start + v * 21.6, 106, rust, 2.4) +
      arrow(start, 197, start, 167, teal, 2.2) +
      t(206, 192, '看零线左侧的整数刻度', pine, 13)
    )
  }
  const ruler = (left, right) => {
    const x = 28 + 6 * left,
      u = 28 + 6 * right
    return (
      pad(7, 12, 346, 184) +
      t(180, 32, '移动导线，避开磨损的零刻线', edge, 13) +
      panel(16, 98, 327, 62, 'ochre') +
      r(21, 103, 315, 52, '#ffe5af') +
      rep(51, (n) => {
        const x = 28 + n * 6
        return l(x, 99, x, n % 5 ? 113 : 127, ink, 1.3) + (n % 5 ? '' : t(x, 146, n, ink, 12.5))
      }) +
      strip(x, 64, u - x, 12, 'clay') +
      rep(2, (j) => {
        const a = j ? u : x
        return dash(a, 54, a, 114, rust, 1.7) + arrow(a, 48, a, 62, rust, 2, 6)
      }) +
      t(180, 184, '最小分度 1 mm', edge)
    )
  }
  labPlate(8, 222, (data) =>
    data.tool === 0
      ? sleeve(data.tick, data.d)
      : data.tool === 1
        ? vernier(data.n, data.start)
        : ruler(data.a, data.b)
  )
  labPlate(9, 246, ({ mode, U, I, L, d }) => {
    const joint = mode ? 48 : 164
    return (
      pad(7, 7, 346, 229) +
      wire('M34 95V44H325V198H34V110') +
      battery(34, 102, '直流') +
      wire(`M${joint} 44V111H288V44`, '#5596b7') +
      port(joint, 44, 'azure') +
      port(288, 44, 'azure') +
      readout(106, 44, 'A', I.toFixed(4) + ' A') +
      readout(207, 111, 'V', U.toFixed(3) + ' V', blue) +
      load(213, 44, '金属丝', 'clay') +
      load(150, 198, '变阻器', 'slate', true) +
      label(60, 174, mode ? '内接' : '外接', pine) +
      label(263, 220, `${L} cm · Φ${d.toFixed(2)} mm`, edge, 12.5)
    )
  })
  const rangeDial = (ratio, ohm, labels, unit) => {
    const dial = (v, h) => xy(114, 135, h, -157 + 134 * v)
    const rim = ohm ? teal : brick
    const values = ohm
      ? [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          18,
          20,
          25,
          30,
          40,
          50,
          60,
          80,
          100,
          150,
          300,
          Infinity,
        ].map((v) => 15 / (15 + v))
      : Array.from({ length: 51 }, (_, i) => i / 50)
    return (
      arc(114, 135, 83, -157, -23, rim, 2.3) +
      values
        .map((v) => {
          const major = labels.some(([t]) => abs(v - t) < 1e-5)
          return l(...dial(v, major ? 68 : 74), ...dial(v, 83), edge, major ? 2 : 1.15)
        })
        .join('') +
      labels
        .map(([v, name]) => {
          const [x, y] = dial(v, 97)
          return t(x, y + 4, name, rim, 13)
        })
        .join('') +
      arrow(114, 135, ...dial(ratio, 81), rust, 2.4, 6) +
      o(114, 135, 10, ink, edge, 2) +
      ball(114, 135, 5, 'ochre') +
      label(145, 142, unit, ink, 14)
    )
  }
  const plugs = (link, obj, valid) => {
    const u = 244,
      v = 330,
      y = 133
    const test = link === 0 ? '短接' : link === 1 ? '独立元件' : link === 2 ? '并联' : '串联'
    let external = ''
    if (link === 0) external = strip(u, y - 4, v - u, 8, 'slate')
    if (link === 1) external = l(u, y, v, y, edge, 3) + load(287, y, '元件' + '甲乙丙'[obj])
    if (link > 1)
      external =
        wire(`M${u} ${y}V62H277 M296 62H${v}V${y}`, '#57757a', 3) +
        l(277, 49, 277, 75, ink, 3) +
        l(296, 55, 296, 69, ink, 3) +
        t(263, 52, '+', brick, 15) +
        (link === 3
          ? g(v, 96, strip(-17, -7, 34, 14, 'ochre'), 90) + label(291, 99, '150 Ω', edge, 12.5)
          : l(u, 99, v, 99, ink, 2) +
            strip(265, 92, 43, 14, 'ochre') +
            t(287, 88, '150 Ω', edge, 12.5) +
            dot(u, 99, 3, ink) +
            dot(v, 99, 3, ink))
    return (
      external +
      wire(`M63 173V212H${u}V${y}`, rust, 4) +
      wire(`M164 173V200H${u - 7} Q${u} 185 ${u + 7} 200H${v}V${y}`, gray, 4) +
      port(63, 173, 'clay') +
      port(164, 173, 'slate') +
      port(u, y, 'clay') +
      port(v, y, 'slate') +
      tag(286, 27, test, edge, 14, 90) +
      tag(287, 171, valid ? '已连接' : '保护断开', valid ? pine : brick, 13, 76, valid ? fog : warm)
    )
  }
  labPlate(10, 231, ({ Ω, m, gear, link, obj, valid, ratio, labels }) => {
    const unit = Ω ? 'Ω' : gear === 3 ? 'V' : 'mA'
    return (
      face(6, 9, 217, 180, 'slate', ivory) +
      rangeDial(ratio, Ω, labels, unit) +
      panel(18, 156, 193, 28, 'slate') +
      chip(78, 160, 75, 19, ivory) +
      t(115, 175, Ω ? '× ' + m : gear === 3 ? '10 V' : '50 mA', ink, 13.5) +
      plugs(link, obj, valid) +
      label(41, 178, '+', ivory, 15, 'middle', edge) +
      label(185, 178, '−', ivory, 15, 'middle', edge)
    )
  })
  labPlate(11, 225, ({ R, leak, cell, U, I }) => {
    return (
      pad(7, 8, 346, 210) +
      wire('M39 98V41H325V172H39V113') +
      battery(39, 105, '甲乙'[cell]) +
      wire('M100 41V172', '#5194ac', 3.8) +
      port(100, 41, 'azure') +
      port(100, 172, 'azure') +
      readout(100, 103, 'V', '', blue) +
      readout(204, 41, 'A', '') +
      meter(142, 75, 117, '端电压', U.toFixed(4) + ' V', 'azure') +
      face(227, 25, 86, 29, 'slate', '#163946') +
      t(270, 44, I.toFixed(4) + ' A', '#c4efc6', 12.6) +
      load(206, 172, R + ' Ω', 'slate', true) +
      t(95, 207, leak ? '电压表内阻 60 Ω' : '电压表视为理想表', blue, 13) +
      (leak ? arrow(100, 55, 100, 79, blue, 2.5, 7) : '') +
      label(289, 150, '负载', edge, 13)
    )
  })
  const milli = (x, y, I, leads) => {
    const pos = (v, d) => xy(0, 0, d, -90 + 12 * v)
    return g(
      x,
      y,
      face(-67, -93, 134, 132, 'slate', ivory) +
        arc(0, 0, 49, -150, -30, edge, 2.2) +
        rep(21, (i) => {
          const v = i / 2 - 5
          return l(...pos(v, i % 2 ? 44 : 39), ...pos(v, 49), edge, i % 2 ? 1 : 1.7)
        }) +
        [-5, 0, 5]
          .map((v) => t(...pos(v, 60), v === -5 ? '−5' : v === 0 ? '0' : '+5', v === 0 ? ink : blue, 13))
          .join('') +
        arrow(0, 0, ...pos(I, 49), rust, 2.6, 6) +
        ball(0, 0, 6, 'ochre') +
        t(33, 4, 'mA', ink, 13) +
        panel(-60, 14, 120, 19, 'slate') +
        port(-37, 24, leads ? 'slate' : 'clay') +
        port(37, 24, leads ? 'clay' : 'slate') +
        t(-19, 29, leads ? '−' : '+', white, 15) +
        t(19, 29, leads ? '+' : '−', white, 15)
    )
  }
  labPlate(16, 231, ({ pole, move, leads, I, x }) => {
    const coils = (part) =>
      rep(10, (j) => {
        const xx = 135 + j * 7
        const d = part
          ? `M${xx} 64C${xx + 10} 64 ${xx + 10} 139 ${xx} 139`
          : `M${xx} 139C${xx - 10} 139 ${xx - 10} 64 ${xx} 64`
        return p(d, part ? '#693423' : edge, 5) + p(d, part ? '#e7924f' : '#a36f51', 2.6)
      })
    return (
      pad(7, 8, 347, 193) +
      wire('M135 137V190H318V155', leads ? rust : gray, 4) +
      wire('M198 136V176H244V155', leads ? gray : rust, 4) +
      strip(123, 60, 88, 11, 'slate') +
      strip(123, 132, 88, 11, 'slate') +
      coils(0) +
      g(
        x,
        101,
        strip(0, -16, 47, 32, pole ? 'clay' : 'azure') +
          strip(45, -16, 45, 32, pole ? 'azure' : 'clay') +
          rep(
            2,
            (j) =>
              chip(10 + 44 * j, -11, 23, 22, ivory) +
              t(21 + 44 * j, 6, 'SN'[pole ^ j], pole ^ j ? brick : blue, 16)
          )
      ) +
      coils(1) +
      tag(56, 34, ['插入', '静止', '拔出'][move], move === 1 ? gray : brick, 14, 66, ivory) +
      (move === 1 ? '' : arrow(move ? 93 : 22, 57, move ? 22 : 93, 57, brick, 2.5)) +
      t(165, 36, '20 匝', edge, 14) +
      t(281, 29, leads ? '反接' : '正接', edge, 14) +
      milli(281, 130, I, leads) +
      t(180, 222, '正接时，负读数对应从磁铁一侧看电流逆时针', edge, 13)
    )
  })
  labPlate(17, 238, ({ a, b, U, V, loss }) => {
    const coil = (x, N, side) => {
      const h = N / 25,
        u = 110 - 4.5 * h,
        v = u + h * 9
      return (
        wire(
          `M${x} ${u + 4}H${side ? 289 : 71}V61H${side ? 316 : 44}V159H${side ? 289 : 71}V${v - 5}H${x}`,
          side ? rust : teal
        ) +
        rep(h, (i) => strip(x - 25, u + 9 * i, 50, 9, side ? 'clay' : 'jade')) +
        t(x, 199, N + ' 匝', side ? brick : pine, 14)
      )
    }
    return (
      pad(6, 7, 349, 202) +
      crisp(
        rep(5, (i) => {
          const d = i * 3 + 1
          return p(
            `M${92 + d} ${36 + d}H${268 - d}V${182 - d}H${92 + d}Z`,
            [ink, edge, '#8fb1b2', gray, light][i],
            6
          )
        })
      ) +
      p('M122 64H238V154H122Z', ink, 5) +
      p('M114 58H246V161H114Z', '#779ca2', 14) +
      (loss ? dash(107, 52, 156, 19, blue, 1.6) + dash(156, 19, 200, 53, blue, 1.6) : '') +
      coil(105, a, 0) +
      coil(255, b, 1) +
      readout(316, 110, 'V', '', rust) +
      readout(44, 110, '∿', '', teal) +
      t(46, 30, U + ' V', pine, 14) +
      t(314, 30, fmt(V, 3) + ' V', brick, 14) +
      label(180, 101, '交流', ink, 14) +
      label(180, 124, '50 Hz', ink, 13) +
      t(180, 229, loss ? '副线圈少链接 4% 的磁通量' : '理想耦合，原副线圈每匝磁通量相同', edge, 13)
    )
  })
  const beacon = (x, y, on) =>
    g(
      x,
      y,
      crisp(
        (on ? f('M-10 -16L-38 -28V-4Z', '#ffcb52') + f('M10 -16L38 -28V-4Z', '#ffe597') : '') +
          r(-3, -44, 6, 13, edge) +
          r(-15, -31, 30, 25, ink) +
          r(-10, -27, 20, 18, on ? sun : gray) +
          r(-7, -26, 7, 16, on ? '#fffedf' : '#a4bab2') +
          r(-1, -28, 3, 20, edge) +
          rep(3, (j) => r(-8 - j * 5, -39 + 4 * j, 16 + 10 * j, 4, [brick, rust, orange][j])) +
          r(-20, -8, 40, 6, ink) +
          rep(
            5,
            (j) =>
              r(-13 - j, -1 + 8 * j, 26 + 2 * j, 8, ink) +
              r(-9 - j, -1 + 8 * j, 18 + 2 * j, 8, j % 2 ? rust : ivory) +
              r(3 + j, -1 + 8 * j, 6, 8, j % 2 ? brick : light)
          ) +
          r(-4, 24, 8, 16, edge) +
          r(-24, 39, 48, 8, ink) +
          r(-17, 40, 32, 4, gray)
      ) + bracket(-29, 44, 58)
    )
  labPlate(18, 230, ({ flip, logic, on, lux, P, U, R, threshold }) => {
    const leg = (y, photo) =>
      strip(63, y - 22, 23, 44, photo ? 'ochre' : 'jade') +
      label(94, y - 3, photo ? '光敏' : '定值', photo ? brick : pine, 13, 'start') +
      t(94, y + 14, fmt(photo ? P : R, 2) + ' kΩ', ink, 12, 'start') +
      (photo ? rep(2, (j) => arrow(20, y - 22 + 17 * j, 56, y - 6 + 17 * j, rust, 2.4, 7)) : '')
    return (
      pad(6, 6, 349, 218) +
      wire('M74 32V194M74 111H181M154 151H181', teal, 3.5) +
      port(74, 31, 'clay') +
      t(74, 21, '+6 V', brick, 13) +
      leg(70, flip) +
      leg(157, !flip) +
      rep(3, (j) => l(59 + 5 * j, 194 + 6 * j, 89 - 5 * j, 194 + 6 * j, ink, 2.5)) +
      port(74, 111, 'jade') +
      p('M181 85L246 131L181 177Z', edge, 2.6, '#d1e7e5') +
      t(194, 117, logic ? '−' : '+', ink, 15) +
      t(194, 157, logic ? '+' : '−', ink, 15) +
      label(156, 103, fmt(U, 3) + ' V', pine, 12) +
      port(154, 151, 'slate') +
      t(177, 195, '阈值 ' + fmt(threshold) + ' V', edge, 13) +
      wire('M246 131H292', on ? rust : gray, 3.5) +
      chip(259, 53, 89, 141, on ? '#1b4049' : '#d1e5e6') +
      beacon(304, 116, on) +
      t(304, 188, on ? '灯亮' : '灯灭', on ? '#ffe190' : edge, 13) +
      t(303, 28, lux + ' lx', ink, 14)
    )
  })
})()
;
// bench-physics-motion.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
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
    sun,
    pal,
    num,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    r,
    dot,
    bulb,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    grid,
    axis,
    curve,
    xy,
    arc,
    ball,
    panel,
  } = islandInk
  const { spring } = inkMachines
  const { screw, face, meter, bracket, clamp, post, track, gauge, trolley, drum, pad } = benchInk
  const { strip } = inkLab
  const { abs, PI, cos, sin, round, min } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  const clock = (x, y) =>
    g(
      x,
      y,
      face(0, 0, 61, 52, 'slate', '#294f5a') +
        strip(4, -5, 51, 8, 'slate') +
        rep(6, (k) => crisp(r(6 + 9 * k, -4, 4, 6, ink) + r(6 + 9 * k, -4, 4, 1, light))) +
        rep(2, (k) => panel(8 + 35 * k, 40, 10, 16, 'ochre')) +
        panel(9, 30, 43, 9, 'azure') +
        t(30, 21, '50 Hz', ivory, 13)
    )
  labPlate(0, 218, ({ n, a, L, H, X, cx, scale, time }) => {
    const x = 127 + (186 * X(18 * time)) / X(18)
    const marks = Math.floor(X(18) / 5)
    return (
      pad(6, 5, 348, 81) +
      track(12, 76, 336) +
      clock(23, 16) +
      r(9, 55, x - 20, 7, ink) +
      r(10, 56, x - 21, 5, '#fff0c2') +
      r(30, 52, 6, 14, edge) +
      r(72, 52, 6, 14, edge) +
      trolley(x, 76, '小车') +
      arrow(105, 28, 237, 28, teal) +
      label(168, 20, '释放方向', pine, 13) +
      face(11, 113, 338, 38, 'slate', ivory) +
      r(cx(L), 119, cx(n) - cx(L), 26, fog) +
      r(cx(n), 119, cx(H) - cx(n), 26, warm) +
      rep(19, (i) =>
        i <= 18 * time
          ? dot(cx(i), 132, i === n ? 3.5 : i === L || i === H ? 2.8 : 1.8, i === n ? rust : teal)
          : ''
      ) +
      [L, n, H]
        .map(
          (i, j) =>
            dash(cx(i), 111, cx(i), 127, gray, 1) + label(cx(i), 108, 'ABC'[j], j === 1 ? brick : pine, 14)
        )
        .join('') +
      gauge(23, 155, scale * 5 * marks, marks, 2) +
      t(180, 192, '每格 5 mm   ·   每个时间间隔 0.020 s', edge, 13) +
      t(180, 211, 'A 到 B、B 到 C 各有 ' + (n - L) + ' 个时间间隔', pine, 13)
    )
  })
  const hangingCoil = (x, y, h, n, tone = 'jade') => {
    const k = (h - 19) / n,
      c = pal(tone)
    return (
      p(`M${x} ${y}v7l-12 2`, ink, 2.1) +
      rep(n, (j) => {
        const top = y + 9 + j * k
        return (
          p(`M${x - 12} ${top}l24 ${k * 0.5}`, c[2], 2.4) +
          p(`M${x + 12} ${top + k * 0.5}l-24 ${k * 0.5}`, c[0], 2.2)
        )
      }) +
      p(`M${x - 12} ${y + h - 10}l12 3v7`, ink, 2.2)
    )
  }
  labPlate(1, 227, ({ m, axis, spring, y }) => {
    return (
      pad(9, 9, 342, 195) +
      post(42, 12, 196) +
      bracket(12, 204, 207) +
      bracket(33, 13, 144) +
      clamp(43, 17) +
      hangingCoil(125, 22, y - 22, 9, spring ? 'azure' : 'jade') +
      t(81, 44, spring ? '乙' : '甲', ink, 13) +
      gauge(248, 22, 140, 20, 5, true) +
      rep(5, (i) => t(266, 27 + 35 * i, String(i * 5), ink, 13)) +
      t(284, 27, 'cm', gray, 13, 'start') +
      dash(56, 106, 231, 106, teal) +
      label(80, 99, '原长', pine, 13) +
      arrow(125, y, 230, y, rust, 2.2) +
      (m ? drum(125, y + 9) + label(177, y + 21, m + ' g', brick, 13) : bulb(125, 106, 3.2, teal)) +
      (m ? dim(301, 106, 301, y, rust, 5) : '') +
      label(319, 88, 'x', brick) +
      label(259, 198, axis ? '读弹簧总长度 L' : '读伸长量 x', teal, 14)
    )
  })
  labPlate(2, 225, ({ A, B, X, Y, F, pull }) => {
    const x = 114,
      y = 101
    const u = x + X,
      v = y + Y,
      mark = x + 16 * pull
    return (
      pad(10, 8, 340, 178) +
      strip(20, 84, 14, 35) +
      screw(27, 91) +
      screw(27, 111) +
      p(`M28 101Q64 86 114 101Q75 116 28 101Z`, edge, 3) +
      p(`M28 101Q64 86 114 101Q75 116 28 101Z`, peach, 1.6) +
      label(49, 81, '橡皮条', edge, 13) +
      rep(2, (j) => {
        const [dx, dy] = j ? B : A
        return (
          dash(x + dx, y + dy, u, v, gray, 1.4) +
          arrow(x, y, x + dx, y + dy, blue, 2.5) +
          label(x + dx + 12, y + dy + (j ? 11 : -7), j ? 'F₂' : 'F₁', blue, 13)
        )
      }) +
      arrow(x, y, u, v, orange, 2.7) +
      dash(83, 127, 109, 105, gray, 1.1) +
      bulb(x, y, 4, ink) +
      label(75, 136, 'O', ink) +
      dot(u, v, 4.6, brick) +
      o(mark, y, 8, 'none', teal, 2.4) +
      meter(237, 18, 102, '单力表', pull.toFixed(1) + ' N') +
      dot(36, 204, 4, brick) +
      t(49, 209, '两力的合力', brick, 13, 'start') +
      bulb(195, 204, 5, teal) +
      t(208, 209, '单力表对应的力', teal, 13, 'start')
    )
  })
  labPlate(3, 223, ({ M, F, x, drag, time }) => {
    const u = 57 + 168 * x * time * time
    return (
      pad(8, 7, 345, 134) +
      meter(12, 10, 100, '传感器', fmt(F) + ' N', 'ochre') +
      meter(127, 10, 101, '计时器', (time * 0.6).toFixed(2) + ' s', 'azure') +
      meter(243, 10, 105, '位移', fmt(x * time * time * 100, 2) + ' cm') +
      track(12, 131, 336) +
      trolley(u, 131, fmt(M) + ' kg') +
      arrow(u + 22, 111, u + 22 + 40 * F, 111, rust, 2.4, 8) +
      label(u + 28 + 18 * F, 97, 'F', brick) +
      (drag ? arrow(u - 22, 111, u - 30, 111, blue, 2, 4) + label(u - 26, 95, 'f', blue) : '') +
      dash(u, 131, u, 164, teal, 1.6) +
      dot(u, 157, 3, teal) +
      gauge(57, 161, 168 * 1.5, 30, 5) +
      rep(4, (k) => t(57 + 84 * k, 196, fmt(k * 0.5), ink, 13)) +
      t(337, 196, 'm', gray, 13) +
      t(178, 216, drag ? '尚有 0.2 N 阻力，方向向左' : '阻力已补偿，合力等于拉力', drag ? blue : pine, 13)
    )
  })
  labPlate(4, 243, ({ a, b, X, time }) => {
    // The weight travels downward at the left. The adjacent strip is a
    // copy read in chronological order, never a second falling object.
    const y = (n) => 63 + 210 * X(n),
      Y = y(time * 18)
    return (
      pad(7, 7, 115, 220) +
      bracket(10, 11, 111) +
      post(25, 17, 218) +
      r(56, 11, 16, Y - 10, ivory) +
      l(57, 12, 57, Y, gray, 1) +
      l(71, 12, 71, Y, gray, 1) +
      g(64, 38, clock(-30, -26), 0, 0.78) +
      drum(64, Y + 7) +
      arrow(102, 79, 102, 161, rust) +
      chip(129, 9, 41, 212, '#ffedc9') +
      t(149, 33, '纸带', gray, 13) +
      l(136, 42, 161, 42, gray, 1) +
      rep(19, (j) =>
        j <= 18 * time
          ? dot(147, y(j), j === a || j === b ? 3.4 : 1.45, j === a ? rust : j === b ? teal : ink)
          : ''
      ) +
      rep(2, (k) => {
        const j = k ? b : a,
          t0 = 29 + 107 * k
        return (
          face(212, t0 - 13, 134, 94, 'slate', ivory) +
          dash(151, y(j), 199, t0 + 34, k ? teal : rust) +
          tag(192, t0 + 38, k ? 'B' : 'A', k ? pine : brick, 14, 24, k ? fog : warm) +
          rep(3, (q) => {
            const row = t0 + 13 + 24 * q
            return (
              (q === 1 ? r(219, row - 15, 120, 21, k ? fog : warm) : '') +
              t(222, row, ['前一点', '中心点', '后一点'][q], edge, 12.5, 'start') +
              t(333, row, fmt(1000 * X(j - 1 + q), 3), q === 1 ? (k ? pine : brick) : ink, 13.5, 'end')
            )
          })
        )
      }) +
      t(270, 233, '纸带读数 / mm', ink, 13)
    )
  })
  const camera = (x, y) =>
    g(
      x,
      y,
      strip(-8, -21, 18, 7) +
        panel(-19, -15, 33, 25, 'slate') +
        dot(-3, -3, 10, ink) +
        o(-3, -3, 6, ice, blue, 2) +
        dot(-3, -3, 3, teal) +
        r(-16, -12, 5, 3, sun) +
        r(14, -9, 4, 9, edge)
    )
  labPlate(5, 225, ({ vx, ms, T, X, Y, tilt, time }) => {
    const at = (t) => [47 + 136 * X(t), 44 + 136 * Y(t)]
    const chute = `M7 10Q27 ${44 - (10 * tilt) / vx} 47 44`
    return (
      face(7, 32, 343, 162, 'slate', ivory) +
      grid(47, 44, 284, 142, 13.6, 13.6, '#dfede6') +
      p(chute, ink, 6) +
      p(chute, '#8ba59e', 3) +
      arrow(42, 44, 338, 44, gray, 1.35, 7) +
      arrow(47, 40, 47, 182, gray, 1.35, 7) +
      label(332, 61, 'x', gray, 13) +
      label(32, 176, 'y', gray, 13) +
      camera(319, 23) +
      t(171, 21, '曝光间隔  ' + ms + ' ms', ink, 14) +
      rep(5, (j) => {
        if (j > 4 * time) return ''
        const [a, b] = at(j * T)
        return dash(a, 44, a, b, light, 1) + dash(47, b, a, b, light, 1)
      }) +
      curve(at, 0, 4 * T * time, teal, 2.1) +
      rep(5, (j) => (j <= 4 * time ? o(...at(j * T), 2.85, ivory, teal, 1.6) : '')) +
      ball(...at(4 * T * time), 4, 'clay') +
      t(15, 214, '小格 10 cm', edge, 13, 'start') +
      t(
        344,
        214,
        tilt ? '出口向下，竖直初速度不为零' : '出口水平，竖直初速度为零',
        tilt ? brick : pine,
        13,
        'end'
      )
    )
  })
  const turntable = (() => {
    return (
      o(102, 101, 91, ink, edge, 1.1) +
      o(102, 101, 86, '#88aaa8', light, 3) +
      o(102, 101, 80, ivory, edge, 1.7) +
      rep(3, (k) => o(102, 101, (k + 1) * 22, 'none', light, 1.1, '3 4')) +
      rep(32, (k) => {
        const a = (360 * k) / 32,
          b = k % 4 === 0
        return l(...xy(102, 101, b ? 77 : 81, a), ...xy(102, 101, 86, a), ink, b ? 1.8 : 1)
      }) +
      rep(4, (k) => screw(...xy(102, 101, 82, k * 90 + 45), 1.2))
    )
  })()
  labPlate(6, 225, ({ r: radius, m, t: angle, F, ω, mode }) => {
    const a = (angle * 180) / PI,
      dist = 2.2 * radius
    const spot = xy(102, 101, dist, a)
    return (
      turntable +
      arc(102, 101, dist, 0, 360, teal, 1.3, '3 3') +
      g(102, 101, strip(2, -4, dist + 4, 8, 'slate'), a) +
      ball(102, 101, 6, 'azure') +
      ball(...spot, round(6 + m / 48), 'ochre') +
      arrow(...spot, ...xy(102, 101, 4, a), rust, 3.1, 8) +
      meter(209, 12, 140, '向心力传感器', fmt(F, 3) + ' N', 'ochre') +
      meter(209, 73, 140, '角速度', fmt(ω, 3) + ' rad/s', 'azure') +
      t(279, 151, '半径 ' + radius + ' cm', ink) +
      t(279, 174, '球质量 ' + m + ' g', edge, 13) +
      t(104, 213, '俯视 · 箭头表示力的方向', edge, 12.5) +
      tag(278, 207, mode ? '固定线速度' : '固定角速度', pine, 13, 123, fog)
    )
  })
  const gate = (x, lit, num) =>
    g(
      x,
      0,
      strip(-8, 59, 16, 92, 'slate') +
        strip(-17, 44, 34, 21, 'slate') +
        chip(-13, 48, 26, 11, '#1b3d42') +
        r(-8, 50, 16, 7, lit ? sun : mint) +
        r(-2, 65, 4, 74, gray) +
        l(-14, 74, 14, 74, lit ? orange : rust, 2) +
        label(0, 34, '光电门 ' + num, pine, 13)
    )
  const glider = (x, y, name, tone, V) => {
    const w = abs(V) * 5
    return g(
      x,
      y,
      strip(-3, -78, 6, 51, 'slate') +
        chip(-3, -73, 6, 24, ink) +
        strip(-7, -38, 14, 9, tone) +
        panel(-20, -33, 40, 25, tone) +
        r(-23, -19, 3, 6, ink) +
        r(20, -19, 3, 6, ink) +
        chip(-12, -29, 24, 17, ivory) +
        t(0, -16, name, ink, 13) +
        strip(-19, -8, 38, 6, 'slate') +
        rep(6, (i) => r(-17 + 6 * i, -2, 3, 2, sea)) +
        (w > 0.0001 ? arrow(0, -48, Math.sign(V) * (9 + w), -48, tone === 'jade' ? teal : rust, 2.6, 7) : '')
    )
  }
  labPlate(12, 217, ({ x, y, u, w, v, m, M, kind, time }) => {
    const at = (a) => min(abs(x - a), abs(y - a)) < 3
    return (
      pad(7, 8, 346, 162) +
      gate(106, at(106), 1) +
      gate(250, at(250), 2) +
      track(10, 148, 340) +
      glider(x, 148, '甲', 'ochre', time < 0 ? v : u) +
      glider(y, 148, '乙', 'jade', time < 0 ? 0 : w) +
      tag(38, 37, time < 0 ? '碰前' : time === 0 ? '接触' : '碰后', time < 0 ? blue : brick, 13, 50, ivory) +
      arrow(297, 52, 341, 52, edge, 2) +
      t(318, 37, '正向', edge, 13) +
      tag(58, 191, '甲  ' + m + ' g', brick, 13, 90, warm) +
      tag(154, 191, '乙  ' + M + ' g', pine, 13, 89, fog) +
      t(281, 191, kind ? '粘连后同速' : '弹性碰撞', ink, 13) +
      t(180, 212, '挡光条宽 20 mm   ·   箭头表示速度方向', edge, 12.5)
    )
  })
  const bob = (x, y, tone = 'ochre') =>
    g(x, y, strip(-3, -12, 6, 9, 'slate') + ball(0, 0, 9, tone) + dot(0, 0, 1.6, ink))
  labPlate(13, 234, ({ L, n, degree, A, a, duration, delay }) => {
    const d = 148 * L,
      ox = 119,
      oy = 33,
      bx = ox + d * sin(a),
      by = oy + d * cos(a)
    return (
      pad(6, 7, 212, 215) +
      post(34, 9, 213) +
      bracket(26, 14, 153) +
      clamp(34, 18) +
      strip(113, 19, 12, 15, 'ochre') +
      dash(ox, oy, ox, 207, gray, 1.35) +
      dash(ox, oy, ox - d * sin(A), oy + d * cos(A), blue) +
      dash(ox, oy, ox + d * sin(A), oy + d * cos(A), blue) +
      arc(ox, oy, d, 90 - degree, 90 + degree, teal, 2.3) +
      g(ox, oy, strip(-3, -1, 6, 4, 'slate')) +
      l(ox, oy, bx, by, ink, 2.1) +
      ball(ox, oy, 4, 'clay') +
      bob(bx, by) +
      arrow(99, 199, 139, 199, teal, 2.5) +
      label(119, 216, '向右过中点计次', pine, 12.5) +
      strip(250, 17, 19, 10, 'ochre') +
      strip(306, 17, 19, 10, 'slate') +
      meter(227, 25, 124, '累计 ' + n + ' 个周期', duration.toFixed(2) + ' s', 'azure') +
      t(289, 95, delay ? '停表晚 0.20 s' : '理想计时', delay ? brick : gray, 13) +
      face(227, 111, 124, 109, 'slate', ivory) +
      t(289, 135, '摆角 ' + degree + '°', edge, 13) +
      t(289, 157, '线长 ' + round(100 * L - 2) + ' cm', edge, 13) +
      t(289, 179, '半径 2 cm', edge, 13) +
      l(242, 188, 336, 188, light, 1.2) +
      t(289, 208, '摆长量到球心', teal, 13)
    )
  })
})()
