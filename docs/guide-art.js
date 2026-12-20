'use strict'
// Reading and closed-book practice share the original problem figure. Keep the
// labels to observable quantities, apparatus and variables in the prompt.
const guidePlates = Object.create(null)
function guideDrawing(id, title, draw, h = 150) {
  if (!handbook[id] || guidePlates[id]) throw Error('手册题图索引 ' + id)
  guidePlates[id] = () => plateKit.pic(title, draw(), h)
}
function guideScene(id, title, draw, h = 170) {
  if (!handbook[id] || guidePlates[id]) throw Error('手册题图索引 ' + id)
  guidePlates[id] = () => fieldPlate(title, draw(), h)
}
const guideSolutions = Object.create(null)
// Answer figures have their own accessible descriptions. They do not enter
// the document, the zoom pane or the worksheet until the response is locked.
function guideSteps(id, title, solved, draw, h = 172) {
  guideScene(id, title, () => draw(false), h)
  guideSolutions[id] = () => fieldPlate(solved, draw(true), h)
}
function guideIllustration(l) {
  const raw = guidePlates[l.id]?.() || ''
  return raw && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
}
function guideFrame(l) {
  const raw = guideIllustration(l)
  return raw ? `<div class="guide-sketch">${figureFrame(raw, '放大题图并标注')}</div>` : ''
}
;(() => {
  guideSteps(
    'PB113b',
    '速度随时间从 −2 m/s 均匀增至 2 m/s',
    '2 秒时转向。前后位移分别为 −2 米和 +2 米，路程为两块面积绝对值之和。',
    (done) => {
      const {
        grid,
        ink,
        teal,
        rust,
        edge,
        gray,
        dash,
        o,
        axis,
        bulb,
        l,
        f,
        t,
        tag,
        light,
        white,
        fog,
        warm,
      } = islandInk
      return (
        grid(55, 34, 248, 104, 62, 26) +
        (done ? f('M55 86V138L179 86Z', '#fbdab6') + f('M179 86L303 34V86Z', '#a1dfc9') : '') +
        axis(55, 86, 328, 11, '', '', 149, 32) +
        l(55, 138, 303, 34, teal, 2.5) +
        dash(303, 34, 303, 86, edge) +
        dash(55, 34, 303, 34, edge) +
        bulb(55, 138, 3.5, rust) +
        bulb(303, 34, 3.5, teal) +
        t(70, 20, 'v / (m·s⁻¹)', ink, 13, 'start') +
        t(343, 90, 't / s', ink, 13) +
        t(37, 39, '2') +
        t(31, 143, '−2') +
        t(40, 104, '0') +
        t(303, 106, '4') +
        (done
          ? bulb(179, 86, 3, rust) +
            t(179, 106, '2') +
            tag(207, 47, '转向', ink, 13, 52) +
            tag(89, 106, '−2 m', rust, 13, 45, warm) +
            tag(270, 74, '+2 m', teal, 13, 45, fog) +
            t(181, 157, '路程 = 2 + 2 = 4 m', teal, 14)
          : '')
      )
    },
    170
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
  const cart = (x, y, hot = false, w = 46) => inkMachines.cart(x, y, hot ? 'clay' : 'jade', '', w / 60)
  const person = (x, y, k = 1, c = teal) => inkMachines.walker(x, y, 2.15 * k, c === rust ? -1 : 1)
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
  const flask = (x, y, f = sky) => inkLab.conical(x, y, f, 0.94)
  const tube = (x, y, f = sky, h = 65, w = 24, volume = 0.5) => inkLab.tube(x, y, f, h, w, volume)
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
    const vol = (x, y, f = sky) => inkLab.volumetric(x, y, f)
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
    const daniell = (connected = true, right = 'Cu', cation = 'Cu²⁺') =>
      inkLab.daniell(connected, right, cation)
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
// These small scenes are read twice, first to collect the data, then to
// inspect a physical argument. The learner can always return to the first view.
const studyInk = (() => {
  const {
    ink,
    white,
    edge,
    light,
    line,
    ivory,
    teal,
    pine,
    blue,
    gray,
    brick,
    rust,
    fog,
    warm,
    ice,
    sun,
    honey,
    peach,
    rep,
    crisp,
    r,
    t,
    l,
    p,
    f,
    chip,
    tag,
    tint,
    label,
    shelf,
    dash,
    dim,
    arrow,
    grid,
    ball,
    panel,
  } = islandInk
  const { cloud, rail, wheel } = inkMachines
  function read(id, title, answer, draw, height = 190) {
    guideSteps(id, title, answer, draw, height)
  }
  const proof = (shown, pre, post, y = 172) => {
    const value = shown ? post : pre
    return chip(9, y - 18, 342, 28, shown ? fog : '#e9efed') + t(180, y + 1, value, shown ? pine : edge, 13.5)
  }
  const plain = (x, y, message, c = ink) => label(x, y, message, c, 13)
  const scaleLine = (x, y, width, n, major = 1, c = edge) => {
    return (
      l(x, y, x + width, y, c, 1.5) +
      rep(n + 1, (i) => {
        const a = x + (i * width) / n
        return l(a, y, a, y - (i % major ? 4 : 8), c, i % major ? 1.1 : 1.6)
      })
    )
  }
  const route = (rows, x = 22, y = 16, w = 316, h = 35) =>
    rows
      .map(
        ([key, val, c = ink], j) =>
          chip(x, y + j * h, w, h - 4, j % 2 ? ivory : '#e3f0ed') +
          t(x + 11, y + j * h + h * 0.6, key, edge, 13, 'start') +
          t(x + w - 12, y + j * h + h * 0.6, val, c, 13.5, 'end')
      )
      .join('')
  const plot = (x, y, w, h, abscissa, ordinate, zero = y) => {
    return (
      grid(x, y - h, w, h, w / 10, h / 6, '#d9e9df') +
      arrow(x - 5, zero, x + w + 14, zero, edge, 1.7, 7) +
      arrow(x, y + 6, x, y - h - 12, edge, 1.7, 7) +
      t(x - 4, y - h - 17, ordinate, ink, 13, 'start') +
      t(x + w + 18, zero + 17, abscissa, ink, 13, 'end')
    )
  }
  const velocity = (x, y, w, msg, c = teal) =>
    arrow(x, y, x + w, y, c, 2.5, 9) + label(x + w / 2, y - 8, msg, c, 13)
  const range = (x, y, u, msg, c = edge) => dim(x, y, u, y, c, 4.5) + label((x + u) / 2, y + 17, msg, c, 13)
  const road = (y, x = 0, u = 360) =>
    crisp(
      r(x, y, u - x, 13, '#456572') +
        r(x, y, u - x, 2, ink) +
        rep(Math.floor((u - x) / 21), (j) => r(x + 6 + 21 * j, y + 7, 11, 2, ivory))
    )
  const railcar = (x, y, c = 'jade') =>
    panel(x, y - 25, 52, 20, c) +
    rep(3, (j) => chip(x + 6 + j * 13, y - 21, 10, 7, ice, 1)) +
    rep(2, (j) => wheel(x + 11 + 29 * j, y - 4, 4.4)) +
    r(x + 43, y - 16, 7, 5, sun)
  const ghost = (body) => tint(0.4, body)
  const measure = (x, y, u, v, color = gray) => dash(x, y, u, v, color, 1.3, '4 3')
  const signal = (x, y, value, on = false) => tag(x, y, value, on ? brick : pine, 13, 0, on ? warm : fog)
  return {
    read,
    proof,
    scaleLine,
    plain,
    route,
    plot,
    velocity,
    road,
    range,
    railcar,
    ghost,
    measure,
    signal,
  }
})()
// Formula models preserve stoichiometry; scale and colors are schematic.
const guideChem = (() => {
  const {
    ink,
    edge,
    ivory,
    white,
    blue,
    teal,
    brick,
    gray,
    light,
    sea,
    pine,
    ice,
    fog,
    rep,
    g,
    p,
    l,
    r,
    t,
    o,
    arrow,
    xy,
    chip,
    label,
    f,
    ball,
    panel,
    tint,
    crisp,
  } = islandInk
  const { clear, glass, shade, strip, wash, material, sediment } = inkLab
  const { face, screw } = benchInk
  const atomColors = {
    H: 'slate',
    D: 'azure',
    C: 'slate',
    N: 'azure',
    O: 'clay',
    S: 'ochre',
    Cl: 'jade',
    Br: 'sand',
    F: 'jade',
    I: 'iris',
    P: 'ochre',
    Na: 'iris',
    Cu: 'sand',
    Fe: 'slate',
  }
  const node = (x, y, id, R = 13, c = atomColors[id] || 'jade') =>
    ball(x, y, R, c) + label(x, y + 4, id, ink, 13)
  const twin = (x, y, id, R = 7, a = 0) =>
    g(
      x,
      y,
      rep(2, (j) => ball((j - 0.5) * R * 1.8, 0, R, atomColors[id])),
      a
    )
  const aqua = (x, y, k = 1, a = 0, isotope = false) =>
    g(
      x,
      y,
      ball(0, 0, 9, 'clay') +
        rep(2, (j) => ball(...xy(0, 0, 12, 37.75 + j * 104.5), 5.7, isotope ? 'azure' : 'slate')),
      a,
      k
    )
  const vial = (x, y, name = '', c = 'water', w = 64, h = 86, cap = 'slate', fill = 0.56) => {
    const a = w / 2,
      s = 13 - h,
      b = h - 23,
      d = -b * fill
    return material(
      g(
        x,
        y,
        p(
          `M-12 ${s - 5}h24v6l${a - 12} 10V-5l-5 5h-${w - 10}l-5 -5V${s + 11}l${a - 12} -10Z`,
          glass,
          2,
          clear
        ) +
          strip(-17, -h, 34, 12, cap) +
          r(3, -h + 2, 5, 7, light) +
          r(2 - a, d, w - 4, -d - 4, wash(c)) +
          r(3 - a, d, w - 6, 1.3, shade) +
          r(5 - a, 27 - h, 3, h - 34, white) +
          r(a - 6, 30 - h, 2, h - 41, shade) +
          (name ? chip(7 - a, 9 - h / 2, w - 14, 24, ivory) + t(0, 26 - h / 2, name, ink, 13) : '')
      )
    )
  }
  const balance = (x, y, value, c = '#fbf9f2', amount = 16) => {
    return g(
      x,
      y,
      strip(-48, -43, 96, 7) +
        strip(-9, -37, 18, 9) +
        face(-60, -29, 120, 30, 'slate', '#143943') +
        t(0, -9, value, '#c4f7c9', 14) +
        p('M-40 -55L-32 -44H32L40 -55', gray, 1.4, ice) +
        sediment(-31, -45, 62, amount, c)
    )
  }
  const out = (x, y, s, c = teal) => chip(x - 29, y - 14, 58, 24, ivory) + t(x, y + 3, s, c, 13)
  const funnel = (x, y, c = '#e4ece8', k = 1) => {
    return g(
      x,
      y,
      p('M-40 0L-4 40V71L4 66V40L40 0', glass, 2, clear) +
        p('M-32 4L0 37L32 4Z', edge, 1.35, ivory) +
        (c ? f('M-13 21h26L0 35Z', c) + rep(4, (j) => r(-9 + j * 5, 19 + (j % 2), 4, 4, c)) : '') +
        l(1, 38, 1, 65, shade, 1.5),
      0,
      k
    )
  }
  const arrowNote = (x, y, u, msg, c = teal) =>
    arrow(x, y, u, y, c, 2.3) + (msg ? label((x + u) / 2, y - 9, msg, c, 13) : '')
  const fraction = (x, y, top, bottom, w = 95, c = ink) => {
    return t(x, y - 7, top, c, 13.5) + l(x - w / 2, y, x + w / 2, y, c, 1.5) + t(x, y + 18, bottom, c, 13.5)
  }
  const sign = (x, y, x2, word, after = '', c = teal) =>
    arrowNote(x, y, x2, word, c) + (after ? t((x + x2) / 2, y + 19, after, edge, 13) : '')
  return { node, twin, aqua, vial, balance, out, funnel, arrowNote, fraction, sign }
})()
// Carbon skeletons stay in the same coordinate system before and after
// submission. Colours can change without moving the atoms being compared.
const guideOrganic = (() => {
  const { ink, edge, brick, teal, ice, fog, rep, l, chip, t, ball } = islandInk
  const { species, bond, ring } = inkBonds
  const benzene = (x, y, R = 30, start = -90, c = ink, emphasis = c) =>
    ring(x, y, R, [0, 2, 4], c, emphasis, start)
  // A bond stops short of a group label. The gap is measured separately
  // at both ends so longer condensed formulas never sit on a bond.
  const links = (x, y, parts, step = 62, colors = [], powers = [], size = 16) => {
    const span = (s) =>
      [...s].reduce((sum, k) => sum + size * (/[A-Z]/.test(k) ? 0.73 : /[a-z]/.test(k) ? 0.52 : 0.38), 0) /
        2 +
      2
    let s = ''
    const inc = (i) => (Array.isArray(step) ? step[i] : step)
    for (const [i, z] of parts.entries()) {
      const c = colors[i] || ink
      s += species(x, y, z, c, size)
      if (i + 1 < parts.length) {
        s += bond(x + span(z), y, x + inc(i) - span(parts[i + 1]), y, powers[i] || 1, edge)
        x += inc(i)
      }
    }
    return s
  }
  const carbonyl = (
    x,
    y,
    halves = ['H₃C', 'OH'],
    show = false,
    step = 50,
    size = 16,
    h = 38,
    emphasis = brick
  ) => {
    const c = show ? emphasis : ink
    return (
      (show ? chip(x - 16, y - h - 14, 32, h + 29, ice) : '') +
      links(
        x - (Array.isArray(step) ? step[0] : step),
        y,
        [halves[0], 'C', halves[1]],
        step,
        [ink, c, ink],
        [],
        size
      ) +
      bond(x, y - size * 0.68, x, y - h + size * 0.68, 2, c, 5, 1.8) +
      species(x, y - h, 'O', c, size)
    )
  }
  const part = (x, y, str, c = teal, bg = fog, w = 55, size = 15) =>
    chip(x - w / 2, y - 14, w, 28, bg) + t(x, y + 5, str, c, size)
  const strand = (x, y, count, a = 34, c = 'slate', size = 11) => {
    return rep(count, (j) => {
      const u = x + j * a,
        v = y + (j % 2 ? 1 : -1) * a * 0.23
      return (
        (j < count - 1 ? l(u, v, u + a, 2 * y - v, edge, 2.4) : '') +
        ball(u, v, size, Array.isArray(c) ? c[j] : c)
      )
    })
  }
  return { benzene, links, carbonyl, part, strand }
})()
