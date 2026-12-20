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
