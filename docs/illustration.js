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
