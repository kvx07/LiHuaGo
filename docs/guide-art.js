'use strict'
// Reading and closed-book practice share the original problem figure. Keep the
// labels to observable quantities, apparatus and variables in the prompt.
const guidePlates = Object.create(null)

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
