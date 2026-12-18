'use strict'
// Reading and closed-book practice share the original problem figure. Keep the
// labels to observable quantities, apparatus and variables in the prompt.
const guidePlates = Object.create(null)
function guideDrawing(id, title, draw, h = 150) {
  if (!handbook[id] || guidePlates[id]) throw Error('手册题图索引 ' + id)
  guidePlates[id] = () => plateKit.pic(title, draw(), h)
}
function guideIllustration(l) {
  const raw = guidePlates[l.id]?.() || ''
  return raw && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw, l.id) : raw
}
function guideFrame(l) {
  const raw = guideIllustration(l)
  return raw ? `<div class="guide-sketch">${figureFrame(raw, '放大题图并标注')}</div>` : ''
}
;(() => {
  const {
    pic,
    lab,
    t,
    l,
    b,
    p,
    g,
    rep,
    o,
    cup,
    compare,
    arrow,
    ink,
    teal,
    rust,
    sky,
    pale,
    gray,
    blue,
    white,
    warm,
    grid,
    dim,
  } = plateKit
  guideDrawing(
    'PB113b',
    '速度随时间从 −2 m/s 均匀增至 2 m/s',
    () =>
      grid(56, 27, 240, 100, 60, 25) +
      arrow(39, 77, 322, 77, ink) +
      arrow(56, 136, 56, 12, ink) +
      l(56, 127, 296, 27, teal, 2.5) +
      o(56, 127, 3.5, white, teal, 2) +
      o(296, 27, 3.5, white, teal, 2) +
      l(296, 27, 296, 79, blue, 1.4, '4 3') +
      l(60, 27, 296, 27, blue, 1.4, '4 3') +
      t(69, 18, 'v / (m·s⁻¹)', ink, 13, 'start') +
      t(335, 82, 't / s', ink, 13) +
      t(39, 33, '2') +
      t(35, 132, '−2') +
      t(41, 96, '0') +
      t(296, 97, '4')
  )
  guideDrawing(
    'PS112c',
    '同质量球，左球以每秒 4 米接近静止的右球，寻求可行分离速度',
    () =>
      rep(2, (i) => l(22, 57 + i * 65, 338, 57 + i * 65, gray, 1)) +
      rep(
        4,
        (i) =>
          o(i % 2 ? 225 : 131, i < 2 ? 40 : 105, 16, i % 2 ? warm : pale, i % 2 ? rust : teal) +
          t(i % 2 ? 225 : 131, i < 2 ? 45 : 110, 'm', ink, 14)
      ) +
      t(46, 45, '碰前') +
      t(46, 110, '碰后') +
      arrow(150, 40, 198, 40) +
      t(175, 28, '4 m/s', teal, 13) +
      t(279, 45, '静止', rust) +
      t(96, 110, 'v₁？', teal) +
      t(267, 110, 'v₂？', rust),
    138
  )
})()
// A shared drawing vocabulary keeps line widths and label sizes consistent
// while allowing each question to use its own diagram and unknowns.
const guideKit = (() => {
  const {
    p,
    l,
    b,
    o,
    t,
    g,
    arrow,
    lab,
    ink,
    gray,
    white,
    teal,
    pale,
    warm,
    rust,
    sky,
    blue,
    gold,
    rep,
    ellipse,
  } = plateKit
  const register = (id, fn) => {
    if (!handbook[id] || guidePlates[id]) throw Error('手册题图索引 ' + id)
    guidePlates[id] = fn
  }
  const table = (id, ...args) => register(id, () => plateKit.compare(...args))
  const flow = (id, ...args) => register(id, () => plateKit.flow(...args))
  const dash = (x, y, u, v, c = gray) => l(x, y, u, v, c, 1.25, '4 4')
  const guide = (x, y, s, c = ink) => t(x, y, s, c, 13)
  const ground = (x, y, u, c = ink) =>
    l(x, y, u, y, c) +
    rep(Math.floor((u - x) / 9), (i) => l(x + i * 9 + 7, y + 1, x + i * 9 + 2, y + 6, gray, 1))
  const spring = (x, y, u, h = 7, c = ink, n = 7) => {
    const d = ((u - x) * 0.78) / n
    return g(
      x,
      y,
      l(0, 0, (u - x) * 0.11, 0, c) +
        p(
          `M${(u - x) * 0.11} 0` +
            rep(n, () => `l${d / 4} ${-h} ${d / 2} ${h * 2} ${d / 4} ${-h}`) +
            `H${u - x}`,
          c,
          1.65
        )
    )
  }
  const box = (x, y, text = '', w = 50, h = 34, hot = false) =>
    b(x - w / 2, y - h, w, h, hot ? warm : pale, hot ? rust : teal, 2) +
    (text ? t(x, y - h / 2 + 5, text) : '')
  const cart = (x, y, hot = false, w = 46) =>
    g(
      x,
      y,
      b(-w / 2, -23, w, 17, hot ? warm : pale, hot ? rust : teal, 3) +
        b(-w / 2 + 5, -29, w * 0.55, 6, hot ? '#ffd599' : '#b8dac7', ink, 1) +
        rep(2, (i) => o((i - 0.5) * w * 0.6, -5, 5, white, ink, 2))
    )
  const person = (x, y, k = 1, c = teal) =>
    g(
      x,
      y,
      o(0, -51, 7, warm, ink) +
        p('M-15 -21L-9 -37Q0 -41 9 -37L15 -21M-8 -1V-20H8V-1', ink, 4) +
        b(-9, -39, 18, 21, c, c, 5),
      0,
      k
    )
  const axis = (x = 54, y = 119, ux = 320, uy = 20, tx = 't', ty = 'v') =>
    arrow(x - 8, y, ux, y, ink) +
    arrow(x, y + 6, x, uy, ink) +
    t(ux + 13, y + 5, tx) +
    t(x - 12, uy + 4, ty) +
    guide(x - 13, y + 17, 'O', gray)
  const arc = (x, y, r, a, z, c = rust, w = 1.55) => {
    const q = (d) => [x + r * Math.cos((d * Math.PI) / 180), y + r * Math.sin((d * Math.PI) / 180)].join(' ')
    return p(
      'M' +
        q(a) +
        'A' +
        r +
        ' ' +
        r +
        ' 0 ' +
        (Math.abs(z - a) > 180 ? 1 : 0) +
        ' ' +
        (z > a ? 1 : 0) +
        ' ' +
        q(z),
      c,
      w
    )
  }
  const cross = (x, y, rx = 5, c = blue) =>
    p(`M${x - rx} ${y - rx}l${rx * 2} ${rx * 2}m0 ${-rx * 2}l${-2 * rx} ${rx * 2}`, c, 1.5)
  const frame = (x, y, w, h, cols = 5, rows = 3, out = false, c = blue) =>
    b(x, y, w, h, sky, 'none', 3) +
    rep(rows * cols, (i) => {
      const u = x + (((i % cols) + 0.5) * w) / cols,
        v = y + ((Math.floor(i / cols) + 0.5) * h) / rows
      return out ? o(u, v, 4, white, c, 1) + o(u, v, 1.25, c, c, 0.8) : cross(u, v, 3.1, c)
    })
  const orbit = (x, y, r, c = blue) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="1.35" stroke-dasharray="4 3"/>`
  const coil = (x, y, n = 6, c = teal, w = 9, h = 29) =>
    rep(n, (i) => ellipse(x + i * w, y, w * 0.78, h, 'none', c))
  const ticks = (x, y, len, n = 10, c = ink, h = 8, sign = 1) =>
    l(x, y, x + len, y, c) +
    rep(n + 1, (i) => l(x + (len * i) / n, y, x + (len * i) / n, y + sign * (i % 5 ? h * 0.6 : h), c, 1.25))
  const sun = (x, y, r = 15) =>
    o(x, y, r, '#ffdc91', rust) + rep(12, (i) => g(x, y, l(0, -r - 4, 0, -r - 8, rust, 1.7), i * 30))
  const wire = (d, c = ink) => p(d, c, 2.25)
  const em = (x, y, s, r = 16, c = teal) => o(x, y, r, white, c, 1.6) + t(x, y + 5, s, c)
  const vector = (x, y, u, v, label, c = teal, dx = 0, dy = -9) =>
    arrow(x, y, u, v, c, 2.2) + t((x + u) / 2 + dx, (y + v) / 2 + dy, label, c)
  const band = (x, y, w, h, c = pale) => b(x, y, w, h, c, 'none', 4)
  const atom = (x, y, s, r = 12, c = teal, f = pale) => o(x, y, r, f, c) + t(x, y + 4.8, s, c, 13)
  const flask = (x, y, f = sky) =>
    g(
      x,
      y,
      p('M-20 -29H20L29 -10Q32 -2 25 -2H-25Q-32 -2 -29 -10Z', 'none', 0, f) +
        p('M-11 -67H-8V-49L-30 -10Q-34 0 -25 0H25Q34 0 30 -10L8 -49V-67H11', ink) +
        l(-18, -29, 18, -29, blue, 1.2)
    )
  const tube = (x, y, f = sky, h = 65, w = 24, volume = 0.5) =>
    g(
      x,
      y,
      p(
        `M${-w / 2 + 1} ${-h * volume}V${-w / 2}a${w / 2 - 1} ${w / 2 - 1} 0 0 0 ${w - 2} 0V${-h * volume}Z`,
        'none',
        0,
        f
      ) + p(`M${-w / 2 - 3} ${-h}h3V${-w / 2}a${w / 2} ${w / 2} 0 0 0 ${w} 0V${-h}h3`, ink)
    )
  return {
    ...plateKit,
    draw: guideDrawing,
    table,
    flow,
    dash,
    guide,
    ground,
    spring,
    box,
    cart,
    person,
    axis,
    arc,
    cross,
    frame,
    orbit,
    coil,
    ticks,
    sun,
    wire,
    em,
    vector,
    band,
    atom,
    flask,
    tube,
  }
})()
Object.assign(
  guideKit,
  (() => {
    const { g, l, b, p, t, o, ink, rust, teal, pale, sky, blue, warm, white, gray, rep, guide, arrow } =
      guideKit
    const res = (x, y, s = '', w = 47, hot = false, n = 13) =>
      b(x - w / 2, y - 9, w, 18, hot ? warm : pale, hot ? rust : teal, 1) +
      (s ? t(x, y + 5, s, hot ? rust : teal, n) : '')
    const cell = (x, y) =>
      l(x - 5, y - 15, x - 5, y + 15, ink, 1.8) +
      l(x + 5, y - 8, x + 5, y + 8, ink, 3.5) +
      b(x - 4, y - 1.8, 7.5, 3.6, white, 'none', 0)
    const node = (x, y) => o(x, y, 3, ink, ink, 0.6)
    const slide = (x, y, s = 'R', w = 75) =>
      res(x, y, s, w) + arrow(x - w / 2 - 6, y + 21, x + w / 2 + 6, y - 21, rust, 1.6)
    const cap = (x, y) => g(x, y, b(-6, -3, 12, 6, white, 'none') + p('M-6 -18V18M6 -18V18', teal, 2.8))
    const plate = (x, y, w, plus = true, num = 5) =>
      g(
        x,
        y,
        b(0, -3, w, 6, plus ? warm : sky, plus ? rust : blue, 1) +
          rep(num, (i) => t((w * (i + 0.5)) / num, plus ? -8 : 18, plus ? '+' : '−', plus ? rust : blue, 14))
      )
    const lamp = (x, y, r = 15) =>
      o(x, y, r, warm, rust) +
      p(
        'M' +
          (x - r * 0.7) +
          ' ' +
          (y - r * 0.7) +
          'l' +
          r * 1.4 +
          ' ' +
          r * 1.4 +
          'm0 -' +
          r * 1.4 +
          'l-' +
          r * 1.4 +
          ' ' +
          r * 1.4,
        rust
      )
    const turn = (x, y, c = teal) => g(x, y, p('M-8 -5H8M-8 5H8M-2 -13V13', c, 2))
    return { res, cell, node, slide, cap, plate, lamp, turn }
  })()
)
Object.assign(
  guideKit,
  (() => {
    const {
      g,
      p,
      l,
      b,
      o,
      t,
      rep,
      arrow,
      lab,
      ink,
      rust,
      teal,
      gray,
      pale,
      warm,
      sky,
      blue,
      white,
      cup,
      ellipse,
      guide,
      drop,
      atom,
      draw,
      tube,
      flask,
    } = guideKit
    const solid = '#d2e4df',
      pink = '#ffccd5',
      violet = '#e0d5f5',
      aqua = '#b5e3f7',
      sand = '#ebcd99',
      grn = '#c5e7c7'
    const water = (x, y, tag = '') =>
      g(
        x,
        y,
        l(0, -7, -16, 6) +
          l(0, -7, 16, 6) +
          atom(0, -7, 'O', 10, rust, warm) +
          rep(2, (i) => atom(32 * i - 16, 6, tag || 'H', tag ? 12 : 8, blue, sky))
      )
    const jar = (x, y, w = 92, h = 71, f = sky, q = 0.72) => g(x, y, cup(-w / 2, -h, w, h, q, f))
    const bottle = (x, y, formula = '', f = sky) =>
      g(
        x,
        y,
        p('M-28 -49H28V-4H-28Z', 'none', 0, f) +
          p('M-14 -84V-68Q-30 -65 -30 -52V-4Q-30 0 -26 0H26Q30 0 30 -4V-52Q30 -65 14 -68V-84Z') +
          b(-17, -90, 34, 12, solid, ink, 2) +
          b(-26, -47, 52, 29, white, gray, 2) +
          guide(0, -28, formula)
      )
    const vol = (x, y, f = sky) =>
      g(
        x,
        y,
        p(
          'M-7 -82H7V-54C7 -39 37 -31 24 -10Q21 -4 13 -2H-13Q-21 -4 -24 -10C-37 -31 -7 -39 -7 -54Z',
          'none',
          0,
          f
        ) +
          p('M-8 -105V-54C-8 -39 -39 -30 -25 -9Q-21 -2 -13 0H13Q21 -2 25 -9C39 -30 8 -39 8 -54V-105Z') +
          b(-11, -111, 22, 10, solid, ink, 2) +
          l(-13, -82, 13, -82, rust, 1.35)
      )
    const gas = (x, y, s, f = pale, c = teal, w = 95, h = 52) =>
      g(x, y, b(-w / 2, -h / 2, w, h, f, c, 8) + t(0, 5, s, ink, 14))
    const bubble = (x, y, n = 6, c = blue) =>
      rep(n, (i) => o(x + 7 * Math.sin(5 * i), y - 5.2 * i, 1.9 + (i % 3) * 0.75, white, c, 1))
    const filter = (x, y) =>
      g(x, y, p('M-36 -79H36L4 -34V-7L-4 -2V-34Z', ink, 1.6, white) + p('M-26 -73L0 -39L26 -73', gray, 1.3))
    const tubes = (id, title, labels, inks, actions, under = []) =>
      draw(id, title, () =>
        labels
          .map((s, i) => {
            const x = 180 + (i - (labels.length - 1) / 2) * (labels.length === 2 ? 158 : 112)
            return (
              tube(x, 109, inks[i], 72, 30) +
              guide(x, 25, s) +
              guide(x, 134, under[i] || '') +
              (i
                ? arrow(
                    x - (labels.length === 2 ? 112 : 79),
                    73,
                    x - (labels.length === 2 ? 49 : 33),
                    73,
                    gray
                  )
                : '') +
              (actions?.[i] || '')
            )
          })
          .join('')
      )
    const reaction = (id, name, sides, edge, under = '', over = '') =>
      draw(
        id,
        name,
        () => {
          const d = typeof sides[0] === 'string' ? [sides] : sides
          const y0 = (over ? 28 : 2) + (d.length === 1 ? 46 : 37)
          return (
            (over ? guide(180, 21, over) : '') +
            d
              .map(([a, b], i) => {
                const y = y0 + i * 51,
                  label = Array.isArray(edge) ? edge[i] : edge
                return (
                  lab(80, y, a, 124, false, 14) +
                  arrow(149, y, 211, y, gray) +
                  lab(280, y, b, 124, true, 14) +
                  (label ? guide(180, y - 9, label) : '')
                )
              })
              .join('') +
            (under ? guide(180, y0 + (d.length - 1) * 51 + 41, under) : '')
          )
        },
        (over ? 26 : 0) + dHeight(sides) + (under ? 31 : 0)
      )
    function dHeight(sides) {
      return typeof sides[0] === 'string' ? 86 : 77 + (sides.length - 1) * 51
    }
    const bond = (x, y, u, v, n = 1, c = ink, w = 1.8, sep = 4.5) => {
      const d = Math.hypot(u - x, v - y)
      return g(
        x,
        y,
        rep(n, (i) => l(0, (i - (n - 1) * 0.5) * sep, d, (i - (n - 1) * 0.5) * sep, c, w)),
        (Math.atan2(v - y, u - x) * 180) / Math.PI
      )
    }
    const centerText = (x, y, s, c = ink, f = white, w = 21) =>
      b(x - w / 2, y - 10, w, 20, f, 'none', 1) + t(x, y + 5, s, c, 14)
    const sample = (x, y, label, w = 83, h = 57, hot = false) =>
      g(
        x,
        y,
        p(`M${-w / 2} ${-h}V-2H${w / 2}V${-h}`, ink, 1.4) +
          b(-w / 2 - 3, -h - 6, w + 6, 10, solid, ink, 2) +
          b(-w / 2 + 2, -h + 5, w - 4, h - 8, hot ? warm : pale, 'none', 1) +
          t(0, -h / 2 + 6, label, hot ? rust : teal)
      )
    const scale = (x, y, label) =>
      g(
        x,
        y,
        b(-63, -39, 126, 39, solid, ink, 3) +
          b(-49, -33, 79, 27, white, gray, 2) +
          guide(-9, -15, label) +
          o(45, -19, 6, white, teal) +
          b(-47, -46, 94, 7, white, ink, 1)
      )
    const pile = (x, y, c = sand) =>
      g(
        x,
        y,
        p('M-23 0Q-2 -28 23 0Z', gray, 1.3, c) +
          rep(6, (i) => o(-15 + 6 * i, -2 - (i % 3) * 1.6, 1, gray, gray, 0.5))
      )
    return {
      solid,
      pink,
      violet,
      aqua,
      sand,
      grn,
      water,
      jar,
      bottle,
      vol,
      gas,
      bubble,
      filter,
      tubes,
      reaction,
      bond,
      centerText,
      sample,
      scale,
      pile,
    }
  })()
)
Object.assign(
  guideKit,
  (() => {
    const {
      g,
      l,
      b,
      o,
      p,
      t,
      guide,
      arrow,
      em,
      pale,
      white,
      blue,
      teal,
      ink,
      gray,
      rust,
      rep,
      jar,
      solid,
      sky,
      aqua,
    } = guideKit
    const electrode = (x, y, metal, fill = solid, w = 22, h = 68) =>
      g(x, y, b(-w / 2, 0, w, h, fill, ink, 1) + (metal ? t(0, h * 0.5 + 5, metal, ink, 13) : ''))
    const bridge = (x = 180, y = 89) =>
      g(
        x,
        y,
        p('M-53 0V-26Q-53 -39 -41 -39H41Q53 -39 53 -26V0', ink, 12) +
          p('M-53 0V-26Q-53 -39 -41 -39H41Q53 -39 53 -26V0', pale, 8)
      )
    const daniell = (connected = true, right = 'Cu', cation = 'Cu²⁺', fill = aqua) => {
      return (
        jar(97, 122, 114, 60, sky, 0.73) +
        jar(263, 122, 114, 60, fill, 0.73) +
        p('M74 41V21H286V42', ink, 2) +
        em(180, 21, 'A', 14) +
        electrode(74, 36, 'Zn', solid, 30) +
        electrode(286, 36, right, right === 'Cu' ? '#f8bc87' : solid, 31) +
        guide(101, 142, 'Zn²⁺') +
        guide(260, 142, cation) +
        (connected ? bridge() : guide(181, 51, '移除盐桥', rust))
      )
    }
    const droplet = (x, y, s, fill = sky) =>
      g(x, y, p('M-96 0Q-63 -45 0 -45Q63 -45 96 0Z', blue, 1.35, fill) + guide(0, -17, s, blue))
    const dc = (x, y) => g(x, y, b(-39, -13, 78, 26, pale, teal, 2) + guide(0, 5, '直流电源'))
    const triad = (names, opts = {}) =>
      names
        .map((s, i) => {
          const x = 180 + (i - (names.length - 1) / 2) * (names.length === 3 ? 114 : 167)
          return g(
            x,
            0,
            b(-50, 32, 100, 48, pale, teal, 2) +
              t(0, 61, s) +
              (opts.above ? guide(0, 22, opts.above[i]) : '') +
              (opts.below ? guide(0, 107, opts.below[i]) : '')
          )
        })
        .join('')
    const hinge = (x, y, dir = '⇌') => t(x, y, dir, teal, 20)
    const pipette = (x, y) =>
      g(
        x,
        y,
        p('M-7 -56V-25H7V-56M-3 -20V-7L0 0L3 -7V-20', ink, 1.5) +
          b(-14, -25, 28, 6, solid, ink, 1) +
          rep(5, (i) => l(-7, -53 + 5 * i, -3, -53 + 5 * i, gray, 1.2))
      )
    return { electrode, bridge, daniell, droplet, dc, triad, hinge, pipette }
  })()
)
Object.assign(
  guideKit,
  (() => {
    const { g, l, p, b, t, o, bond, ink, teal, gray, white, blue, rust, warm, rep, centerText } = guideKit
    const fen = (x, y, r = 30, rot = 0) =>
      g(
        x,
        y,
        rep(6, (i) => g(0, 0, bond(r, 0, r * 0.5, r * Math.sqrt(0.75)), i * 60)) +
          o(0, 0, r * 0.55, 'none', ink, 1.5),
        rot
      )
    const linePart = (x, y, s, c = ink, f = white) =>
      centerText(
        x,
        y,
        s,
        c,
        f,
        Math.max(
          15,
          4 + Array.from(s).reduce((w, r) => w + (/[₀-₉²³¹⁸]/.test(r) ? 6.3 : r === 'l' ? 4.8 : 9.9), 0)
        )
      )
    const chain = (x, y, parts, order = [], d = 58, c = ink) =>
      g(
        x - ((parts.length - 1) * d) / 2,
        y,
        rep(parts.length - 1, (i) => bond(i * d, 0, (i + 1) * d, 0, order[i] || 1, c)) +
          parts
            .map((part, i) =>
              Array.isArray(part) ? linePart(i * d, 0, part[0], part[1]) : linePart(i * d, 0, part)
            )
            .join('')
      )
    const branch = (x, y, s, n = 1, h = -40, c = ink) =>
      bond(x, y + Math.sign(h) * 10, x, y + h, n, c) + linePart(x, y + h, s, c)
    const wedge = (x, y, u, v, w = 7, c = ink) =>
      g(
        x,
        y,
        p(`M0 0L${Math.hypot(x - u, y - v)} ${w}v${-w * 2}Z`, c, 0.8, c),
        (Math.atan2(v - y, u - x) * 180) / Math.PI
      )
    const hiddenBond = (x, y, u, v, w = 7, c = ink) =>
      g(
        x,
        y,
        rep(7, (i) =>
          l(
            (Math.hypot(x - u, y - v) * (i + 1)) / 7,
            (-(i + 1) * w) / 7,
            (Math.hypot(x - u, y - v) * (i + 1)) / 7,
            ((i + 1) * w) / 7,
            c,
            1.4
          )
        ),
        (Math.atan2(v - y, u - x) * 180) / Math.PI
      )
    const repeatUnit = (x, y, body, width = 156, h = 54) =>
      g(
        x,
        y,
        body +
          rep(2, (i) => g((i - 0.5) * width, 0, p(`M9 ${-h / 2}H0V${h / 2}H9`, teal, 1.75), 180 * i)) +
          t(width / 2 + 11, h / 2 + 9, 'n', teal)
      )
    const ester = (x, y) =>
      chain(x, y, ['CH₃', 'C', ['O', rust], 'CH₂', 'CH₃'], [], 56) + branch(x - 56, y, 'O', 2, -36, rust)
    return { fen, linePart, chain, branch, wedge, hiddenBond, repeatUnit, ester }
  })()
)
