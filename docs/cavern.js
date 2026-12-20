'use strict'
// A native 560-pixel stage with a shallower background scroll for small screens.
const cavernArt = (() => {
  const {
    sheet,
    paint,
    random,
    round,
    mix,
    coast,
    palette,
    pineTree,
    night,
    edge,
    slate,
    silver,
    beam,
    surf,
    mint,
    foam,
    orange,
    red,
    dark,
    ivory,
    copper,
    cider,
    shadow,
    steel,
    pine,
    jade,
    leaf,
  } = shoreInk
  const { lamp, wire, crate, rocks, bush, platform, gulls, trawler } = harborProps
  const { sin, cos, round: rnd, abs, floor, max, min, PI } = Math
  const W = 560,
    H = 188,
    Y = 147
  const ink = '#111c30',
    taupe = '#83514a',
    nut = '#5d393c',
    gold = '#f6bf69',
    aqua = '#66cfbb',
    tin = '#48768a',
    lead = '#36536b',
    blue = '#20364c',
    reed = '#879b87',
    algae = '#1d5357'
  const board = (w = W, h = H) => paint(sheet(w, h))
  const numberOf = (id) =>
    Number(id.slice(1, 3)) * 293 + Number(id.split('-')[1]) * 53 + (id[0] === 'P' ? 1 : 229)
  const scenes = {
    quarry: 'P03 P04 P06 P08 P14 P31 C03 C05 C24',
    span: 'P01 P02 P05 P15 P16 P28 P33 C02 C22',
    lens: 'P09 P10 P11 P12 P17 P18 P19 P20 P32 C06 C12',
    glass: 'P23 P24 P25 C01 C09 C10 C11 C21 C25',
    grove: 'C07 C08 C16 C17 C18 C19 C20',
    stars: 'P07 P13 P21 P22 P26 P27 P29 P30 C04 C13 C14 C15 C23 C26',
  }
  function kind(s) {
    return Object.keys(scenes).find((k) => scenes[k].split(' ').includes(s.code)) || 'span'
  }
  function disk(b, x, y, d, light = gold, mid = copper, border = ink) {
    b.oval(x, y, d, d, border)
    b.oval(x, y, d - 1, d - 1, mid)
    b.oval(x, y - 1, d - 2, d - 2, light)
    b.oval(x, y, d - 2, d - 2, border)
    b.oval(x, y, round(d * 0.42), round(d * 0.42), mid)
    b.pt(x - 1, y - 1, light)
  }
  function girder(b, x, y, u, v, g, light = tin, base = blue, lip = ink) {
    const { line, r } = b
    const h = abs(u - x) >= abs(v - y)
    for (let i = 0; i < g; i++)
      line(
        x + (h ? 0 : i),
        y + (h ? i : 0),
        u + (h ? 0 : i),
        v + (h ? i : 0),
        !i ? light : i === g - 1 ? lip : base
      )
    for (const [a, b] of [
      [x, y],
      [u, v],
    ]) {
      r(a + (h ? 1 : 1), b + 1, 1, g > 4 ? 2 : 1, lip)
    }
  }
  function pipe(b, x, y, u, v, d = 7, warm = true) {
    const { r } = b
    const h = y === v,
      swatch = warm
        ? [ink, taupe, cider, gold, cider, copper, taupe, nut, ink]
        : [ink, lead, steel, silver, tin, steel, blue, slate, ink]
    const stripe = (p, i, len, w, color) =>
      h ? r(x + p, y + i, len, w, color) : r(x + i, y + p, w, len, color)
    const len = h ? u - x : v - y
    for (let i = 0; i < d; i++) stripe(0, i, len, 1, swatch[round((i * 8) / (d - 1))])
    for (let j = 2; j < len - 1; j += 48) {
      stripe(j, -1, 5, d + 2, ink)
      for (let i = 0; i < d; i++) stripe(j + 1, i, 3, 1, swatch[round((i * 8) / (d - 1))])
      stripe(j + 1, 1, 1, d - 3, warm ? cider : tin)
      stripe(j + 3, 1, 1, d - 4, warm ? taupe : lead)
    }
  }
  function chain(b, x, a, y, first = ink, second = tin) {
    const { r, pt } = b
    for (let j = a; j < y; j += 5) {
      r(x, j, 1, 6, first)
      r(x - 1, j, 3, 4, first)
      pt(x - 1, j + 3, second)
      pt(x - 1, j, second)
    }
  }
  function shade(b, x, y, lit, color = gold) {
    const { r, poly, pt, glow, alpha } = b
    r(x - 2, y - 7, 5, 8, ink)
    r(x - 3, y - 6, 7, 3, taupe)
    poly([x - 9, y, x - 3, y - 4, x + 4, y - 4, x + 10, y], ink)
    poly([x - 7, y, x - 3, y - 3, x + 3, y - 3, x + 7, y], copper)
    r(x - 9, y, 19, 2, edge)
    r(x - 7, y + 1, 15, 1, lit ? color : reed)
    r(x - 4, y + 2, 9, 1, lit ? gold : steel)
    if (lit) {
      r(x - 2, y + 2, 5, 2, ivory)
      glow(x, y + 2, 22, '#ffb557', 0.53)
      alpha(0.07, () => poly([x - 7, y + 2, x + 7, y + 2, x + 40, 144, x - 40, 144], color))
    }
    pt(x - 2, y - 5, gold)
  }
  function railing(b, x, y, w, gap = 16, light = tin, base = slate) {
    const { r, pt } = b
    for (let v = x; v < x + w; v += gap) {
      r(v, y - 14, 3, 17, base)
      r(v, y - 14, 1, 15, light)
      r(v - 1, y - 15, 5, 2, base)
      pt(v, y - 15, silver)
    }
    r(x, y - 14, w, 2, base)
    r(x, y - 14, w, 1, light)
    r(x, y - 6, w, 1, base)
  }
  function lattice(b, x, y, w, h, n, c1 = shadow, c2 = slate) {
    for (let k = 0; k < n; k++) {
      const i = x + round((k * w) / n),
        j = x + round(((k + 1) * w) / n)
      girder(b, i, y, j, y + h, 2, c1, c2, c2)
      girder(b, i, y + h, j, y, 2, c1, c2, c2)
    }
    b.r(x, y - 1, w + 2, 3, c2)
    b.r(x, y + h, w + 2, 2, c2)
    b.r(x, y - 1, w + 2, 1, c1)
  }
  function cog(b, cx, cy, d, a, color, edge) {
    const { r, line, oval } = b
    const teeth = round(d * 1.13)
    for (let j = 0; j < teeth; j++) {
      const rad = (j * 2 * PI) / teeth + a
      const x = cos(rad),
        y = sin(rad)
      line(cx - 1 + x * (d - 1), cy - 1 + y * (d - 1), cx - 1 + x * (d + 1), cy - 1 + y * (d + 1), color, 3)
      if (j % 3 === 0) line(cx - 1, cy - 1, cx - 1 + x * d, cy - 1 + y * d, color, 3)
    }
    oval(cx, cy, d, d, color)
    oval(cx, cy, d - 4, d - 4, edge)
    for (let j = 0; j < 6; j++) {
      const rad = (j * PI) / 3 + a
      line(cx - 1, cy - 1, cx - 1 + cos(rad) * (d - 3), cy - 1 + sin(rad) * (d - 3), color, 3)
    }
    oval(cx, cy, 4, 4, color)
    r(cx - 1, cy - 1, 3, 3, edge)
  }
  function mineMouth(b, rand, x, y, scale, dir, color, pale) {
    const { r, poly, pt } = b
    const p = [x, y]
    let u = x
    for (let k = 0; k < 9; k++) {
      const v = round((k * 0.09 + rand() * 0.24) * scale)
      u = x + round((dir * scale * (k + 0.35 * Math.sin(k * 0.52))) / 8)
      p.push(u, y + v)
      if (rand() < 0.55) {
        const h = round(rand() * 17) + 5
        r(u, y + v - 5, 3 + rand() * 6, h, color)
        r(u + 1, y + v - 3, 2, h, pale)
        r(u + 1, y + v, 1, h * 1.2, color)
      }
    }
    poly([...p, u, y - 5, x, y - 5], color)
    for (let i = 2; i < p.length; i += 2) {
      const v = p[i],
        level = p[i + 1]
      r(v - 2, level - 6, 3 + rand() * 3, 4, pale)
      pt(v + 1, level - 1, pale)
    }
  }
  function quarry(scene) {
    const { sky, bg, fg, rand, lit, seed, back } = scene
    const { r, line, pt, poly, glow, alpha, oval } = sky
    const glowWindow = lit ? '#ffbd72' : '#ed8f5d'
    sky.fade(0, 0, W, 85, '#162840', '#416276', 3)
    sky.fade(0, 84, W, 80, '#416276', '#1f2d42', 4)
    glow(280, 106, 155, glowWindow, 0.44)
    // Recessed banks of furnaces and their water-powered drive wheels.
    for (let x = -10; x < W; ) {
      const h = 21 + floor(rand() * 69),
        w = 9 + floor(rand() * 21)
      r(x, 123 - h, w, h + 50, '#344759')
      r(x + 1, 121 - h, w, 3, '#455f6a')
      if (rand() < 0.6) {
        r(x + 4, 113 - h, 4, h, '#3b5362')
        r(x + 4, 115 - h, 4, 2, '#5b6f74')
      }
      for (let k = 0; k < 3; k++)
        for (let j = 0; j < w - 4; j += 4)
          if (rand() > 0.5) r(x + 2 + j, 127 - h + k * 8, 2, 4, k % 2 ? '#577586' : '#96a29b')
      x += w + 1
    }
    alpha(0.33, () => {
      for (let i = 0; i < 8; i++) {
        const x = rand() * W
        wire(sky, x, 36, x + 89, 9, 32)
        wire(sky, x - 2, 39, x + 80, 6, 24)
      }
    })
    for (let j = 0; j < 4; j++) {
      const x = j * 150 + 58
      oval(x, 87, 41, 34, '#23364b')
      r(x - 41, 87, 83, 52, '#23364b')
      oval(x, 91, 35, 31, '#465867')
      oval(x, 95, 31, 31, '#603f42')
      oval(x, 98, 30, 32, '#a25042')
      r(x - 30, 98, 60, 29, '#a25042')
      sky.clip(x - 29, 96, 58, 32, () => sky.fade(x - 29, 96, 58, 32, '#a25042', glowWindow, 3))
      for (let i = -3; i <= 3; i++) r(x + i * 8, 63, 2, 66, '#513941')
      r(x - 30, 90, 60, 3, '#513941')
      for (let i = 0; i < 10; i++) {
        const a = (PI * (i + 0.5)) / 10
        line(x + cos(a) * 33, 91 - sin(a) * 31, x + cos(a) * 40, 91 - sin(a) * 37, '#273b4b', 3)
      }
      glow(x, 113, 53, glowWindow, 0.65)
    }
    const wheel = board(71, 71)
    cog(wheel, 35, 35, 29, 0.45, '#24384b', '#774842')
    for (const x of [145, 419]) {
      r(x - 8, 38, 16, 110, '#284052')
      r(x - 8, 39, 4, 110, tin)
      r(x - 11, 48, 22, 2, '#1c344a')
      back.push((b, t) => {
        if (!lit) b.layer(wheel.cv, x - 35, 59)
        else cog(b, x, 94, 29, t * 0.017, '#24384b', '#774842')
      })
    }
    lattice(sky, 0, 44, W, 9, 25, '#556a73', '#243e52')
    for (let x = 4; x < W; x += 32) {
      r(x, 33, 2, 12, shadow)
      pt(x + 1, 33, gold)
    }
    r(0, 36, W, 1, shadow)
    const lip = lit ? '#526f7c' : '#36526a'
    for (let j = 0; j < 3; j++) {
      const depth = 18 - j * 9,
        g = j === 0 ? 67 : j === 1 ? 64 : 61
      mineMouth(bg, rand, 67 - j * 27, depth, g, -1, j === 0 ? blue : ink, lip)
      mineMouth(bg, rand, 493 + j * 24, depth, g, 1, j === 0 ? blue : ink, lip)
    }
    bg.r(0, 0, W, 13, ink)
    pipe(bg, 0, 3, 560, 3, 7, false)
    for (const x of [-7, 108, 451, W - 13]) {
      const a = x > 280 ? -1 : 1
      girder(bg, x, 72, x + 74 * a, 4, 8, tin, blue)
      girder(bg, x - 3, 0, x - 3, 150, 15, tin, blue)
      girder(bg, x + 3, 3, x + 3, 150, 6, ink, lead, blue)
      for (let j = 15; j < 147; j += 45) {
        bg.r(x - 6, j, 20, 6, ink)
        bg.r(x - 5, j + 1, 18, 2, tin)
        bg.pt(x - 3, j + 1, silver)
        bg.r(x + 9, j + 2, 3, 2, slate)
      }
    }
    for (let i = 0; i < 3; i++) {
      const x = 192 + i * 88
      wire(bg, x, 12, x + 87, 9, 10 + i * 3, i === 1 ? copper : lead)
    }
    lattice(bg, 7, 23, W - 14, 9, 39, steel, blue)
    bg.r(0, 32, W, 3, ink)
    bg.r(0, 34, W, 1, copper)
    for (const x of [43, 162, 397, 516]) {
      const h = x < 80 || x > 480 ? 66 : 49
      chain(bg, x, 33, h)
      shade(bg, x, h, lit || x < 100 || x > 470)
    }
    // Move the hoist only when the learner has aligned both speeds.
    const hook = board(58, 35)
    for (const x of [8, 43]) disk(hook, x, 6, 5, silver, tin)
    hook.r(2, 8, 49, 8, ink)
    hook.r(3, 9, 47, 5, copper)
    hook.r(4, 9, 46, 2, cider)
    for (let j = 5; j < 49; j += 7) hook.line(j, 14, j + 3, 11, ink, 2)
    hook.r(18, 13, 19, 12, ink)
    hook.r(19, 14, 17, 9, taupe)
    hook.r(19, 14, 8, 7, cider)
    hook.r(21, 15, 3, 4, gold)
    hook.r(22, 24, 12, 3, lead)
    const box = board(36, 46)
    box.r(15, 0, 6, 7, ink)
    box.line(15, 5, 6, 15, ink, 2)
    box.line(20, 5, 28, 15, ink, 2)
    crate(box, 3, 45, 30, 'red')
    box.r(11, 20, 14, 10, ivory)
    box.r(12, 22, 4, 6, copper)
    for (let i = 0; i < 3; i++) box.r(18, 22 + i * 2, 6, 1, nut)
    const shift = seed % 7
    scene.actors.push((b, t) => {
      const x = lit ? round(279 - sin(t * 0.024) * 54) : 282 + shift
      const y = lit ? round(65 - 8 * cos(t * 0.048)) : 68
      b.r(x - 3, 38, 2, y - 38, ink)
      b.r(x + 2, 38, 2, y - 38, ink)
      b.layer(hook.cv, x - 27, 24)
      b.layer(box.cv, x - 18, y)
    })
    for (const x of [0, 430]) {
      pipe(bg, x, 101, x + 130, 101, 6)
      pipe(bg, x, 108, x + 130, 108, 4, false)
    }
    // Dust catches the light without covering the learner's station.
    const flecks = Array.from({ length: 46 }, () => [
      round(rand() * W),
      round(rand() * 96),
      round(rand() * 80),
    ])
    back.push((b, t) => {
      for (const [x, y, k] of flecks) {
        const n = (t + k) % 109
        if (n < 49) b.pt(x + sin(n * 0.16) * 3, 126 - y / 2 - floor(n * 0.6), n < 19 ? gold : cider)
      }
    })
    railing(fg, 0, 131, W, 18, taupe, ink)
    return scene
  }

  function flightRail({ bg, actors, lit }) {
    const x0 = 229,
      rail = 106,
      rest = 21
    const load = board(19, 19),
      body = board(65, 24),
      cart = board(47, 14)
    crate(load, 0, 19, 19, 'red')
    load.r(5, 4, 9, 11, '#f6dcad')
    load.r(8, 5, 3, 8, red)
    load.r(6, 8, 7, 3, red)
    const { r, pt, line, poly } = body
    r(7, 9, 52, 4, ink)
    r(9, 10, 47, 1, silver)
    for (const x of [9, 55]) {
      r(x - 4, 7, 10, 7, ink)
      r(x - 2, 5, 6, 2, edge)
      r(x - 1, 2, 3, 4, blue)
      r(x - 3, 8, 7, 2, orange)
      r(x - 2, 8, 3, 1, beam)
      r(x - 3, 11, 8, 2, tin)
      r(x - 1, 11, 3, 1, silver)
      const a = x < 30 ? 23 : 41
      line(a, 13, a + (a < 30 ? -2 : 2), 20, ink, 2)
      r(a + (a < 30 ? -5 : 0), 20, 7, 2, edge)
      pt(a, 14, ivory)
    }
    poly([19, 8, 24, 4, 41, 4, 47, 10, 44, 16, 38, 19, 23, 18, 20, 15], ink)
    poly([21, 9, 25, 5, 40, 5, 45, 10, 43, 14, 23, 14], steel)
    r(26, 5, 13, 8, silver)
    r(23, 9, 20, 3, silver)
    r(26, 5, 13, 2, ivory)
    r(35, 8, 8, 5, ink)
    r(36, 9, 6, 3, algae)
    r(36, 9, 4, 2, mint)
    r(24, 14, 15, 3, taupe)
    r(24, 14, 15, 1, orange)
    r(27, 14, 3, 1, beam)
    r(27, 17, 3, 1, steel)
    r(31, 18, 3, 3, ink)
    r(30, 21, 5, 2, steel)
    for (const x of [8, 37]) disk(cart, x, 10, 3, silver, tin)
    cart.r(1, 1, 44, 8, ink)
    cart.r(2, 2, 40, 4, jade)
    cart.r(2, 1, 41, 1, surf)
    cart.r(27, 4, 11, 1, beam)
    cart.r(4, 2, 5, 3, orange)
    cart.r(0, 0, 46, 2, edge)
    cart.r(2, 0, 41, 1, silver)
    cart.r(17, 2, 4, 4, silver)
    cart.r(18, 3, 2, 2, mint)
    for (let x = 126; x <= 434; x += 8) bg.r(x, rail + 1, 6, 3, ink)
    bg.r(126, rail, 314, 2, lead)
    bg.r(126, rail, 314, 1, silver)
    lattice(bg, 129, rail + 4, 308, 10, 18, tin, blue)
    actors.push((b, t) => {
      // Same release, 0.4 s wait and intercept as the second practice run.
      const sec = lit ? (((t + 76) % 205) - 92) / 25 : 0
      const x = x0 + 60 * sec,
        car = x0 + 4 * (28.8 - 4 * max(0, sec - 0.4))
      const finalY = rest + 23 + 4 * 12.8
      const u = sec < 1.6 ? x : car,
        y = rest + 23 + 20 * min(1.6, max(0, sec)) ** 2
      b.layer(cart.cv, car - 23, finalY)
      b.layer(body.cv, x - 32, rest - 18)
      b.layer(load.cv, u - 9, y - 19)
      for (const dx of [-23, 23]) {
        const span = round(7 + 6 * cos(t * 1.3))
        b.r(x + dx - span, rest - 16, 2 * span + 1, 1, edge)
        b.r(x + dx - span, rest - 16, 3, 1, ivory)
        b.r(x + dx + span - 3, rest - 16, 3, 1, silver)
      }
    })
  }
  function span(scene) {
    const { sky, bg, back, actors, fg, rand, lit, seed, s } = scene
    const { r, pt, line, poly } = bg
    const mission = s.id === 'P05-2'
    const theme = lit ? 'day' : mission ? 'amber' : seed % 3 ? 'storm' : 'moon'
    const { pal, shimmer, sun, cy } = coast(sky, {
      seed,
      theme,
      sunX: 0.64,
      sunR: 15,
      sunY: 0.365,
      horizon: 84,
      city: false,
    })
    back.push(shimmer, (b, t) => {
      gulls(b, t, sun - 74, cy + 4, 0.85, pal.ridge[3])
      if (!mission) trawler(b, round(260 + cos(t * 0.015) * 78), 100, 1, lit)
    })
    for (const [x, y, w, h] of [
      [61, 68, 139, 48],
      [488, 64, 172, 58],
      [115, 87, 120, 48],
      [466, 79, 123, 69],
    ]) {
      rocks(bg, x, y, w, h, pal, round(rand() * 238))
      for (let i = 0; i < 6; i++)
        pineTree(bg, x + (rand() - 0.5) * w * 0.64, y + 3, 12 + rand() * 23, pal.trees[1], pal.trees[2], -4)
    }
    for (const sign of [-1, 1]) {
      const x = 280 + sign * 158,
        x0 = sign === -1 ? -10 : 425,
        deck = 82
      girder(bg, x - 4, 16, x - 4, 141, 11, silver, blue)
      girder(bg, x, 16, x, 140, 6, cider, taupe, nut)
      girder(bg, x - 4, 105, x + sign * 45, deck, 7, tin, lead)
      r(x - 7, 14, 17, 3, edge)
      r(x - 6, 14, 15, 1, silver)
      for (const j of [21, 43, 68, 96]) {
        r(x - 6, j, 14, 4, ink)
        r(x - 5, j + 1, 12, 1, tin)
        pt(x - 2, j + 1, ivory)
      }
      line(x + 1, 13, x + 1, 4, blue)
      lamp(bg, x + 1, 9, lit)
      for (let j = 0; j < 6; j++) {
        const dx = 16 + j * 17
        const dd = dx / 150
        const sy = 19 + dd * 63 + dd * (1 - dd) * 71
        line(x + sign * dx, sy, x + sign * dx, deck, blue)
      }
      wire(bg, x, 19, x + 150 * sign, deck, 18, ink)
      wire(bg, x, 20, x + 150 * sign, deck + 1, 18, taupe)
      wire(bg, x - 3, 18, x + 153 * sign, deck + 8, 20, lead)
      const end = x - 42 * sign
      wire(bg, x + 3, 18, end, deck + 3, 12, blue)
      wire(bg, x + 4, 20, end + 1, deck + 3, 11, copper)
      wire(bg, x + 2, 21, end - 7 * sign, deck + 25, 25, blue)
      railing(bg, x0, deck, 147, 13, silver, shadow)
      platform(bg, x0, deck, 145, true)
      lattice(bg, x0, deck + 7, 144, 8, 13, steel, shadow)
      r(end - 2, deck - 12, 5, 13, ink)
      r(end - 1, deck - 11, 3, 10, red)
      r(end - 1, deck - 8, 3, 3, ivory)
      r(end - 1, deck + 2, 2, 4, orange)
      for (let j = 1; j < 6; j++) {
        const u = end + sign * round(rand() * 16)
        line(u, deck + 5, u - 3 * sign, deck + 10 + rand() * 8, shadow, 2)
      }
      const xx = 280 + sign * 239
      girder(bg, xx - 3, 7, xx - 3, 151, 8, taupe, nut)
      girder(bg, xx - 3, 20, xx - 3 + sign * 42, 0, 5, cider, copper)
      r(xx - 6, 7, 13, 2, gold)
      for (let y = 9; y < 142; y += 23) {
        r(xx - 5, y, 12, 5, ink)
        r(xx - 4, y + 1, 10, 2, steel)
        pt(xx - 1, y + 1, foam)
      }
      for (let i = 0; i < 8; i++)
        bush(fg, xx + rand() * 69 - 34, 122 + rand() * 12, 6 + rand() * 12, rand, pal)
      wire(bg, xx, 13, x, 27, 20, ink)
      wire(bg, xx, 13, x, 26, 19, cider)
      for (let i = 1; i < 6; i++) {
        const k = i / 6,
          u = round(xx + (x - xx) * k),
          v = round(13 + k * 14 + 80 * k * (1 - k))
        const cloth = i % 2 ? red : '#418b96'
        poly([u - 5, v - 1, u + 5, v, u + 3, v + 8, u - 1, v + 11, u - 4, v + 7], cloth)
        r(u - 3, v + 2, 6, 1, i % 2 ? beam : mint)
      }
    }
    if (mission) flightRail(scene)
    else {
      wire(bg, 120, 19, 438, 19, 53, shadow)
      wire(bg, 120, 20, 438, 20, 53, cider)
      for (let i = 0; i < 25; i++) {
        const k = i / 24,
          x = round(120 + 318 * k),
          y = round(19 + 212 * k * (1 - k))
        r(x, y + 2, 1, 80 - y, blue)
        pt(x, y, ivory)
      }
      platform(bg, 134, 82, 294, true)
      railing(bg, 132, 82, 301, 14, silver, slate)
      lattice(bg, 131, 89, 302, 9, 21, tin, blue)
      const tram = board(71, 30)
      for (let x of [10, 22, 52, 62]) disk(tram, x, 27, 3, silver, steel)
      tram.r(2, 6, 66, 20, ink)
      tram.r(3, 9, 64, 15, copper)
      tram.r(3, 8, 63, 9, ivory)
      tram.r(3, 19, 63, 1, cider)
      tram.r(8, 4, 50, 3, ink)
      for (let k = 0; k < 7; k++) {
        const x = k * 9 + 5
        tram.r(x, 9, 7, 7, blue)
        tram.r(x + 1, 10, 4, 5, lit ? gold : steel)
        tram.pt(x + 1, 10, ivory)
      }
      tram.r(63, 19, 4, 3, beam)
      tram.r(16, 2, 12, 3, slate)
      actors.push((b, t) => b.layer(tram.cv, 246 + (lit ? ((t % 188) - 94) * 3 : 12), 52))
    }
    for (const x of [0, W - 41]) bush(fg, x + 20, 127, 20, rand, pal)
    railing(fg, 2, 142, W, 22, silver, blue)
    return scene
  }

  function portholes({ bg, sky, fg, back, seed, lit, rand }, aquaHall = false) {
    const skyway = coast(sky, {
      theme: aquaHall ? (lit ? 'amber' : 'moon') : lit ? 'amber' : 'storm',
      seed,
      horizon: 87,
      sunR: 14,
      sunX: aquaHall ? 0.287 : 0.715,
      sunY: 0.36,
      city: false,
    })
    back.push(skyway.shimmer, (b, t) => gulls(b, t, 196, 49, 0.59, skyway.pal.ridge[4]))
    const { r, line, oval, clip, poly, pt, alpha } = bg
    const outside = aquaHall ? '#315566' : '#5b4252',
      wood = aquaHall ? '#386775' : '#805049'
    r(0, 0, W, 12, ink)
    for (let i = 0; i < 5; i++) {
      const x = 56 + 112 * i,
        y = 53
      for (let j = 0; j < 112; j++) {
        const a = abs(j - 56)
        const v = y - Math.sqrt(max(0, 50 * 50 - a * a)) + (a >= 50 ? y : 5)
        r(i * 112 + j, -2, 1, round(v), ink)
        if (a < 50) {
          r(i * 112 + j, v - 7, 1, 2, outside)
          r(i * 112 + j, v - 4, 1, 1, wood)
          r(i * 112 + j, v - 2, 1, 2, lead)
        }
      }
      for (const u of [-32, 32]) {
        r(x + u, 23, 3, 99, blue)
        r(x + u, 23, 1, 89, tin)
      }
      r(x - 50, 43, 100, 3, blue)
      r(x - 50, 43, 100, 1, steel)
      for (let j = 0; j < 5; j++) {
        const t = ((j + 0.5) * PI) / 5
        line(x + cos(t) * 30, y - sin(t) * 30, x + cos(t) * 52, y - sin(t) * 50, blue, 2)
      }
      for (let j = 0; j < 58; j++) {
        const a = (PI * j) / 57
        r(x + 30 * cos(a), y - 30 * sin(a), 2, 2, blue)
      }
      girder(bg, x - 57, 0, x - 57, 146, 10, tin, blue)
      r(x - 49, 0, 2, 118, steel)
      for (let k = 0; k < 4; k++) {
        const v = 13 + k * 28
        r(x - 59, v, 14, 6, ink)
        r(x - 58, v + 1, 12, 2, lead)
        pt(x - 56, v + 1, silver)
        r(x - 58, v + 4, 12, 1, copper)
      }
      for (let y = 63; y < 114; y += 16) {
        r(x - 51, y, 102, 2, blue)
        r(x - 51, y, 101, 1, tin)
      }
      alpha(0.085, () => {
        poly([x - 42, 51, x - 24, 33, x - 17, 33, x - 42, 59], foam)
        poly([x - 10, 93, x + 44, 37, x + 44, 45, x - 2, 93], foam)
        line(x + 5, 94, x + 42, 56, mint, 2)
      })
    }
    bg.r(0, 102, W, 36, blue)
    for (let i = 0; i < 55; i++) bg.r(i * 11, 105, 8, 25, rand() < 0.6 ? slate : lead)
    pipe(bg, 0, 99, W, 99, 6, !aquaHall)
    pipe(bg, 0, 106, W, 106, 5, aquaHall)
    for (const sign of [-1, 1]) {
      const x = 280 + sign * 209
      chain(bg, x, 0, 34)
      shade(bg, x, 40, lit || sign === -1)
      wire(bg, x, 4, x - sign * 70, -14, 22, ink)
      wire(bg, x - 4, 4, x - sign * 70, 0, 26, copper)
      pipe(bg, x + 34 * sign, -11, x + 34 * sign, 140, 12, !aquaHall)
      disk(bg, x + 34 * sign + 6, 80, 10)
      disk(bg, x + 34 * sign + 6, 80, 5, silver, steel)
      const u = x + sign * 50
      bg.r(u - 7, 63, 15, 64, ink)
      bg.r(u - 6, 63, 11, 64, tin)
      for (let i = 0; i < 6; i++) bg.r(u - 4, 69 + i * 5, 7, 3, i < 4 ? blue : gold)
    }
    railing(fg, 0, 137, W, 19, tin, blue)
    return skyway.pal
  }
  function tank(b, x, y, w, h, c1, c2, liquid = true) {
    const { r, pt, oval, line, poly, alpha } = b
    const x0 = x - w / 2,
      y0 = y - h
    r(x0, y0, w, h, ink)
    oval(x, y - 1, w / 2 - 1, 4, ink)
    r(x0 + 1, y0, w - 3, h, steel)
    r(x0 + 3, y0, w - 6, h, c1)
    r(x0 + 4, y0 + 1, w - 12, h - 2, c2)
    oval(x, y - 1, w / 2 - 3, 3, c1)
    r(x0 + 2, y0, w - 4, liquid ? 7 : 2, tin)
    if (liquid) {
      r(x0 + 3, y0 + 4, w - 6, 1, silver)
      r(x0 + 2, y0 + 6, w - 4, 1, foam)
    }
    oval(x, y0, w / 2, 3, ink)
    oval(x, y0, w / 2 - 1, 2, silver)
    oval(x, y0, w / 2 - 3, 1, lead)
    r(x0 + 1, y0 + 2, 1, h - 3, silver)
    r(x0 + w - 3, y0 + 1, 1, h - 3, reed)
    alpha(0.38, () => {
      r(x0 + 5, y0 + 3, 3, h - 6, foam)
      r(x0 + 9, y0 + 3, 1, h * 0.6, foam)
      poly([x0 + 6, y - 4, x0 + w - 9, y0 + 5, x0 + w - 5, y0 + 12, x0 + 12, y - 3], foam)
    })
    r(x0 + 4, y0 + 8, 1, 9, ivory)
    r(x0 + 6, y0 + 9, 1, 4, foam)
    line(x0 + 3, y - 2, x0 + 6, y + 1, foam)
  }
  function signal(scene) {
    const { bg, lit, actors } = scene
    const { r, pt, oval, line, glow, poly } = bg
    // Separate colourless ZnSO4 and blue CuSO4 compartments. The bridge
    // carries ions under the external circuit, never the signal current in the wire.
    for (const sign of [-1, 1]) {
      const x = 280 + sign * 44,
        anode = sign < 0,
        u = x + sign * 5,
        leadX = 280 + sign * 9
      tank(bg, x, 95, 50, 33, anode ? '#6596aa' : '#18668b', anode ? '#84b6b9' : '#329bc0')
      r(u - 5, 48, 10, 39, ink)
      r(u - 4, 49, 8, 37, anode ? steel : copper)
      r(u - 4, 49, 5, 36, anode ? silver : cider)
      r(u - 3, 50, 1, 25, anode ? foam : gold)
      r(u - 6, 56, 12, 3, ink)
      r(u - 5, 56, 9, 1, anode ? lead : red)
      bg.alpha(0.45, () => r(u - 5, 68, 10, 22, anode ? surf : '#1b87b2'))
      r(u - 2, 43, 4, 8, ink)
      r(u - 1, 44, 2, 5, anode ? tin : orange)
      const left = min(u, leadX),
        d = abs(leadX - u)
      r(left - 1, 35, d + 3, 3, ink)
      r(left, 36, d + 1, 1, anode ? tin : orange)
      r(u - 1, 35, 3, lit || !anode ? 11 : 4, ink)
      r(u, 36, 1, lit || !anode ? 9 : 2, anode ? tin : orange)
      if (anode && !lit) {
        r(u - 2, 38, 5, 2, copper)
        r(u - 1, 38, 3, 1, gold)
      }
      r(leadX - 1, 26, 3, 12, ink)
      r(leadX, 27, 1, 10, anode ? tin : orange)
      r(leadX - 2, 34, 5, 5, edge)
      r(leadX - 1, 35, 3, 3, cider)
    }
    for (let i = 0; i < 7; i++) {
      const c = [ink, tin, aqua, foam, mint, steel, ink][i]
      const left = 249 + i,
        v = 49 + i,
        right = 311 - i
      r(left, v + 4, 1, 29 - i, c)
      r(right, v + 4, 1, 29 - i, c)
      r(left + 4, v, right - left - 7, 1, c)
      line(left, v + 4, left + 4, v, c)
      line(right - 4, v, right, v + 4, c)
    }
    const lens = lit ? gold : steel
    chain(bg, 280, -3, 9)
    oval(280, 21, 15, 14, ink)
    oval(280, 20, 13, 12, taupe)
    oval(280, 21, 12, 11, gold)
    oval(280, 21, 11, 10, blue)
    oval(280, 21, 9, 8, lens)
    oval(280, 21, 7, 7, lit ? ivory : tin)
    oval(278, 18, 2, 2, lit ? foam : silver)
    r(270, 11, 18, 2, ink)
    r(272, 11, 14, 1, cider)
    r(266, 29, 29, 3, ink)
    r(268, 29, 24, 1, cider)
    for (const x of [271, 289]) r(x, 14, 1, 14, nut)
    for (const y of [17, 24]) r(271, y, 19, 1, lit ? '#dd9650' : steel)
    if (lit) {
      glow(280, 21, 32, '#ffe191', 0.53)
      actors.push((b, t) => {
        const k = 0.55 + 0.15 * sin(t * 0.07)
        b.glow(280, 21, 25, '#ffc667', k)
      })
    }
  }
  function lens(scene) {
    const { bg, actors, lit, s } = scene
    portholes(scene, true)
    const { r, line, oval, pt, glow } = bg
    // Bronze winding drums remain behind the teaching apparatus.
    for (const sign of [-1, 1]) {
      const x = 280 + sign * 127
      pipe(bg, x - 7, 2, x - 7, 118, 14, false)
      for (let j = 0; j < 10; j++) {
        const y = 52 + j * 5
        r(x - 18, y, 36, 5, ink)
        r(x - 16, y, 32, 4, nut)
        r(x - 16, y, 28, 3, copper)
        r(x - 14, y, 22, 1, cider)
        r(x - 5, y, 10, 2, gold)
        r(x - 14, y + 1, 4, 1, orange)
      }
      r(x - 20, 43, 40, 9, ink)
      r(x - 17, 45, 34, 4, steel)
      r(x - 17, 45, 34, 1, silver)
      r(x - 19, 100, 39, 8, ink)
      r(x - 18, 101, 36, 2, lead)
      oval(x, 31, 16, 16, ink)
      oval(x, 31, 14, 14, steel)
      oval(x, 31, 13, 13, slate)
      oval(x, 31, 11, 11, '#e2d7ad')
      for (let j = 0; j < 9; j++) {
        const a = (j * PI) / 8
        r(x + cos(a) * 9, 31 - sin(a) * 9, 1, 2, j < 2 ? red : nut)
      }
      line(x, 34, x + sign * (lit ? 4 : -6), 25, red, 2)
      oval(x, 34, 2, 2, lead)
      wire(bg, x - 4, 10, 280 + sign * 71, -8, 22, blue)
      wire(bg, x + 4, 10, 280 + sign * 67, -8, 26, ink)
    }
    if (s.id === 'C06-2') signal(scene)
    else {
      const x = 280,
        y = 53
      for (const v of [12, 65]) {
        r(215, v, 130, 16, ink)
        r(217, v + 2, 126, 10, tin)
        for (let j = 0; j < 17; j++) {
          r(223 + j * 7, v - 5, 3, 27, blue)
          r(224 + j * 7, v - 4, 2, 26, cider)
          r(224 + j * 7, v + 4, 1, 6, gold)
        }
      }
      oval(x, y, 45, 45, ink)
      oval(x, y, 43, 43, taupe)
      oval(x, y, 41, 41, lead)
      for (let j = 0; j < 15; j++) {
        const t = (j * PI) / 7.5
        r(x + 42 * cos(t), y + 42 * sin(t), 2, 2, ivory)
      }
      oval(x, y, 38, 38, ink)
      oval(x, y, 36, 36, algae)
      for (let j = 34; j > 6; j -= 5) {
        oval(x, y, j, j, j < 14 ? mint : steel)
        oval(x, y, j - 2, j - 2, lit ? jade : blue)
      }
      oval(x, y, 6, 6, lit ? beam : surf)
      glow(x, y, 27, lit ? '#ffba49' : '#8dded1', 0.66)
      actors.push((b, t) => {
        const a = lit ? t * 0.035 : 0.38,
          u = 34 * cos(a),
          v = 34 * sin(a)
        b.line(x - u, y - v, x + u, y + v, copper, 2)
        b.oval(x, y, 4, 4, lit ? ivory : silver)
        b.r(x - u - 2, y - v - 2, 5, 5, red)
        b.r(x + u - 2, y + v - 2, 5, 5, steel)
      })
    }
    return scene
  }

  function valve(b, x, y, d) {
    const { r, oval, line } = b
    oval(x, y, d, d, ink)
    oval(x, y, d - 1, d - 1, copper)
    oval(x, y, d - 2, d - 2, cider)
    oval(x, y, d - 3, d - 3, ink)
    for (let j = 0; j < 5; j++) {
      const a = (j * 2 * PI) / 5
      line(x - 1, y - 1, x - 1 + cos(a) * (d - 2), y - 1 + sin(a) * (d - 2), copper, 2)
    }
    oval(x, y, 3, 3, nut)
    r(x - 1, y - 1, 3, 3, gold)
  }
  function vine(b, x, y, h, rand, cast = jade) {
    const { r, pt } = b
    for (let i = 0; i < h; i++) {
      const u = x + sin(i * 0.22) * 1.4
      r(u, y + i, 1, 1, pine)
      if (i % 4 === 0) {
        const side = rand() > 0.5 ? 1 : -1
        r(u + side, y + i, 2, 2, cast)
        pt(u + 2 * side, y + i - 1, rand() < 0.5 ? leaf : steel)
        pt(u + side, y + i + 2, algae)
      }
    }
    if (rand() > 0.68) {
      r(x - 1, y + h - 3, 4, 4, copper)
      r(x - 1, y + h - 3, 3, 3, cider)
      pt(x, y + h - 3, gold)
    }
  }
  function glass(scene) {
    const { bg, fg, actors, lit, rand, s } = scene
    const { r, pt, oval, poly, line, glow } = bg
    const pal = portholes(scene, false)
    const near = s.id === 'C10-2',
      copperCase = near || s.sub === 'P'
    for (const sign of [-1, 1]) {
      const x = 280 + sign * 140
      const v = sign === -1 ? 0 : 409
      pipe(bg, v, 4, v + 151, 4, 7, true)
      pipe(bg, v, 16, v + 151, 16, 5, false)
      for (let j = 0; j < 10; j++) vine(bg, x + sign * round(rand() * 130), 0, 5 + rand() * 42, rand)
      for (let j = 0; j < 12; j++) {
        const u = x + sign * round(rand() * 127)
        bush(fg, u, 121 + rand() * 15, round(rand() * 7 + 5), rand, pal)
      }
      pipe(bg, x - 5, 0, x - 5, 114, 10)
      r(x - 15, 29, 31, 8, ink)
      r(x - 14, 30, 28, 5, copper)
      r(x - 12, 31, 17, 2, cider)
      r(x - 9, 31, 7, 1, gold)
      tank(bg, x, 94, 28, 57, '#376577', sign === 1 ? '#57ae9b' : '#6b97b7')
      valve(bg, x, 25, 10)
      const a = board(6, 6)
      a.oval(3, 3, 2, 2, tin)
      a.oval(3, 3, 1, 1, mint)
      actors.push((b, t) => {
        if (lit)
          for (let i = 0; i < 6; i++) {
            const phase = (i * 9 + t) % 69
            if (phase < 43) b.layer(a.cv, x - 9 + ((i * 7) % 14) + sin(phase * 0.22), 86 - phase)
          }
      })
      for (let j = 0; j < 3; j++) {
        const y = 62 + j * 8,
          u = 280 + sign * 74
        pipe(bg, min(u, x) - 4, y, max(u, x) + 5, y, 4, j === 0)
      }
      const u = 280 + sign * 70
      r(u - 11, 50, 23, 47, ink)
      r(u - 9, 52, 19, 43, blue)
      r(u - 9, 53, 17, 33, steel)
      r(u - 8, 54, 15, 31, lead)
      r(u - 5, 55, 10, 20, ink)
      for (let j = 0; j < 4; j++) r(u - 4, 58 + j * 4, 7, 2, (lit ? j > 0 : j > 2) ? aqua : tin)
      disk(bg, u, 82, 7, cider, steel)
      pt(u + 1, 80, ivory)
      chain(bg, u, 0, 39)
      shade(bg, u, 41, lit)
    }
    if (copperCase) {
      // At constant temperature, 4.0 to 2.4 L. The cylinder has a fixed
      // cross-section. Light travels horizontally beneath both piston positions.
      const piston = near && lit ? 53 : 29
      pipe(bg, 276, 0, 276, 88, 11, false)
      r(234, 20, 92, 81, ink)
      r(236, 20, 88, 76, steel)
      r(238, 21, 83, 75, lead)
      r(242, 23, 76, 71, blue)
      const c1 = near ? (lit ? '#793131' : '#964634') : '#3a8796'
      const c2 = near ? (lit ? '#c3633a' : '#df8951') : '#74b9b9'
      const y = piston + 6
      bg.fade(244, y, 72, 95 - y, c1, c2, 2)
      // The gas tint is uniform in the chamber. Highlights indicate the glass.
      r(250, y, 56, 95 - y, c2)
      r(265, y, 32, 95 - y, mix(c2, c1, 0.16))
      r(277, 19, 8, piston - 15, steel)
      r(277, 20, 3, piston - 15, silver)
      r(246, piston - 2, 69, 8, ink)
      r(247, piston, 66, 3, silver)
      r(251, piston + 2, 32, 1, steel)
      for (let j = 0; j < 9; j++) r(310, 29 + j * 8, 7 - (j % 2) * 3, 1, ivory)
      bg.alpha(0.3, () => {
        poly([253, 88, 298, 29, 307, 29, 260, 88], foam)
        poly([265, 88, 308, 31, 310, 31, 268, 88], foam)
        r(246, 27, 4, 61, mint)
      })
      for (const v of [15, 95]) {
        r(230, v, 100, 9, ink)
        r(232, v + 1, 96, 6, taupe)
        r(232, v + 1, 94, 3, cider)
        r(242, v + 1, 58, 1, gold)
        for (let k = 0; k < 7; k++) {
          r(236 + k * 14, v + 2, 4, 4, nut)
          r(237 + k * 14, v + 2, 2, 2, ivory)
        }
      }
      for (const x of [225, 318]) {
        r(x, 76, 19, 13, ink)
        r(x + 1, 78, 17, 9, steel)
        r(x + 1, 78, 17, 1, silver)
        r(x + 3, 82, 9, 2, lead)
        if (lit) glow(x + 8, 82, 11, '#ffdd77', 0.28)
      }
      if (lit) {
        r(242, 82, 77, 1, ivory)
        r(240, 81, 4, 3, gold)
        r(318, 81, 4, 3, gold)
      }
    } else {
      const x = 280
      chain(bg, x, 0, 24)
      tank(bg, x, 94, 67, 55, '#236673', '#58b5b2')
      r(241, 26, 78, 14, ink)
      r(242, 27, 75, 8, steel)
      r(244, 28, 69, 3, silver)
      valve(bg, x, 27, 14)
      for (let i = 0; i < 8; i++) r(300, 51 + i * 5, 7 - (i % 2) * 3, 1, foam)
      for (let i = 0; i < 5; i++) bush(fg, x - 32 + rand() * 66, 105, 6, rand, pal)
    }
    return scene
  }

  function grove(scene) {
    const { sky, bg, fg, rand, back, actors, lit, seed } = scene
    const { pal, shimmer, sun, cy } = coast(sky, {
      seed,
      theme: lit ? 'day' : 'amber',
      horizon: 94,
      sunX: 0.409,
      sunY: 0.47,
      sunR: 19,
      city: false,
    })
    back.push(shimmer, (b, t) => gulls(b, t, sun + 43, cy - 30, 0.71, pal.ridge[3]))
    const { r, pt, poly, line, alpha } = bg
    const canopy = {
      ...pal,
      trees: lit
        ? ['#113549', '#195859', '#338767', '#92cc63']
        : ['#123343', '#1a5055', '#347463', '#aca657'],
    }
    const far = { ...pal, trees: ['#1d4751', '#2a6262', '#447563', '#839767'] }
    for (let i = 0; i < 23; i++) {
      const x = rand() * W
      pineTree(bg, x, 135, 15 + rand() * 54, far.trees[1], far.trees[2], rand() < 0.5 ? 3 : -5)
      bush(bg, x, 116 + rand() * 19, 8 + rand() * 15, rand, far)
    }
    for (let j = 0; j < 2; j++) {
      const x = 93 + j * 355,
        d = j ? -1 : 1
      // Ribbed canopy trees bracket a wide gap in the roof.
      for (let k = 0; k < (j ? 4 : 6); k++) {
        const u = x - 58 + rand() * 116
        line(x, 77, u, rand() * 16 + 9, ink, 7)
        line(x - 2, 74, u - 1, rand() * 10 + 6, taupe, 3)
        line(u, 33, u + round(rand() * 30) * d, 0, blue, 4)
      }
      for (let y = 22; y < 154; y++) {
        const u = x + round(sin(y * 0.04) * 5) * d
        const radius = round(12 + (y / 150) ** 3 * 15)
        r(u - radius, y, radius * 2, 1, ink)
        r(u - radius + 4, y, radius * 0.94, 1, '#443043')
        r(u - radius + 7, y, radius * 0.43, 1, nut)
        if (y % 13 < 8) pt(u - radius + 6, y, lit ? cider : copper)
        if (y % 23 === 0) r(u - 18, y, 14, 4, algae)
      }
      line(x - 4, 61, x + 74 * d, 18, ink, 8)
      line(x - 2, 61, x + 79 * d, 16, nut, 4)
      for (let k = 0; k < 35; k++) {
        const u = x + (rand() - 0.5) * 180
        const v = 17 + rand() * 21
        bush(bg, u, v, 8 + rand() * 14, rand, canopy)
        if (rand() < 0.33) vine(bg, u, v + 3, rand() * 50 + 12, rand)
      }
      for (let i = 0; i < 9; i++)
        bush(bg, x + round(d * (i * 8 + 22)), 44 - round(i * 2), 5 + rand() * 4, rand, canopy)
      lattice(bg, x - 70, 77, 140, 8, 14, copper, nut)
      railing(bg, x - 70, 76, 140, 13, cider, nut)
      for (let i = 0; i < 11; i++) bush(bg, x + 75 - rand() * 140, 89, 5 + rand() * 10, rand, canopy)
      for (const u of [-32, 51]) {
        const v = x + u
        chain(bg, v, 41, 61)
        shade(bg, v, 62, !lit)
      }
    }
    for (let x = 0; x < W; ) {
      bush(bg, x, 1, 9 + rand() * 14, rand, canopy)
      if (rand() < 0.52) vine(bg, x, 8, rand() * 31 + 6, rand)
      x += 10 + rand() * 9
    }
    const labX = 325
    // A botanical archive on an old pneumatic lift.
    for (const sign of [-1, 1]) {
      chain(bg, labX + sign * 43, 0, 98)
      girder(bg, labX + sign * 43, 21, labX + sign * 25, 40, 5, cider, copper)
    }
    platform(bg, labX - 53, 95, 106)
    r(labX - 31, 38, 62, 57, ink)
    r(labX - 30, 38, 60, 55, copper)
    r(labX - 27, 42, 54, 51, algae)
    r(labX - 25, 43, 50, 49, lit ? '#74af72' : '#467469')
    r(labX, 21, 2, 69, blue)
    for (let i = 0; i < 5; i++) {
      const y = 88 - i * 8,
        x = labX - 1 - i * 2
      r(x, y - 6, 3, 10, algae)
      const s = i % 2 ? -1 : 1
      poly([x, y, x + 7 * s, y - 9, x + 15 * s, y - 12, x + 13 * s, y - 4], algae)
      line(x, y, x + 13 * s, y - 11, leaf)
      pt(x + 6 * s, y - 4, gold)
    }
    alpha(0.38, () => poly([labX - 23, 83, labX + 4, 42, labX + 10, 42, labX - 19, 86], foam))
    for (const x of [labX - 28, labX + 27]) r(x, 40, 3, 52, steel)
    for (let i = 0; i < 4; i++) {
      const k = i * 3
      r(labX - 34 + k, 37 - k, 68 - 2 * k, 4, i % 2 ? copper : taupe)
      r(labX - 34 + k, 37 - k, 67 - 2 * k, 1, cider)
    }
    vine(bg, labX - 24, 36, 25, rand)
    lamp(bg, labX + 20, 36, lit)
    const specks = Array.from({ length: 39 }, () => [rand() * W, 42 + rand() * 85, rand() * 100])
    actors.push((b, t) => {
      for (const [x0, y, k] of specks) {
        const u = sin((t + k) * 0.05)
        if (u > 0.2) {
          const x = x0 + sin(y + t * 0.021) * 8,
            v = y + cos(t * 0.034 + k) * 8
          b.r(x, v, 1, 2, ivory)
          if (u > 0.7) b.glow(x, v, 5, '#fff799', 0.53)
        }
      }
    })
    for (let i = 0; i < 47; i++) bush(fg, rand() * W, 141, 7 + rand() * 12, rand, canopy)
    return scene
  }

  function stars(scene) {
    const { sky, bg, fg, rand, lit, s, seed, back, actors } = scene
    const { shimmer, sun } = coast(sky, {
      seed,
      theme: 'moon',
      horizon: 108,
      sunX: 0.365 + rand() * 0.3,
      sunY: 0.62,
      sunR: 16,
      city: false,
    })
    back.push(shimmer)
    const { r, line, oval, poly, glow } = bg
    const isAstronomy = ['P07', 'P21', 'P22', 'P28', 'P29'].includes(s.code)
    for (let j = 0; j < 300; j++) {
      const x = rand() * W,
        y = rand() * 97
      if (abs(x - sun) > 17 || y < 48) sky.pt(x, y, j % 5 > 1 ? '#7c8db2' : foam)
    }
    for (let i = -3; i <= 3; i++) {
      const x = 280 + i * 85
      girder(bg, x - 47, -5, x - 47, 121, 5, steel, blue)
      girder(bg, x - 44, 37, x, 0, 4, tin, slate)
      girder(bg, x + 38, 37, x - 5, -2, 4, tin, slate)
      r(x - 42, 17, 81, 1, ink)
      bg.alpha(0.1, () => poly([x - 32, 82, x + 17, 23, x + 26, 23, x - 28, 91], silver))
    }
    r(0, 0, W, 5, ink)
    r(0, 4, W, 1, steel)
    for (const side of [-1, 1]) {
      const x = 280 + side * 198
      lattice(bg, x - 92, 72, 172, 10, 12, tin, blue)
      for (let j = 0; j < 5; j++) {
        const u = x - 69 + j * 29
        r(u, 102, 18, 22, edge)
        r(u + 2, 104, 14, 17, blue)
        for (let i = 0; i < 12; i++) {
          const v = u + 3 + (i % 4) * 3,
            w = 106 + floor(i / 4) * 5
          r(v, w, 2, 2, rand() < 0.32 ? (lit ? mint : cider) : tin)
        }
      }
      girder(bg, x - 9, 0, x - 9, 151, 19, tin, slate)
      for (let j = 0; j < 8; j++) {
        const y = 12 * j + 12
        r(x - 10, y, 21, 5, ink)
        r(x - 9, y + 1, 17, 1, steel)
        bg.pt(x, y + 3, silver)
      }
      const u = x - side * 32
      chain(bg, u, 0, 45)
      shade(bg, u, 45, lit)
      line(u, 87, u - 14, 112, ink, 3)
      line(u, 86, u + 14, 112, ink, 3)
      const tube = board(68, 33)
      for (let j = 0; j < 42; j++) {
        const x = j + 11,
          y = round(24 - j * 0.42),
          h = j < 8 ? 8 : j < 34 ? 12 : 17
        tube.r(x, y - h / 2, 1, h, ink)
        tube.r(x, y - h / 2 + 2, 1, h - 4, steel)
        tube.r(x, y - h / 2 + 2, 1, 2, silver)
        tube.r(x, y - h / 2 + 6, 1, 2, tin)
        if (j === 8 || j === 33 || j === 34 || j === 39 || j === 40)
          tube.r(x, y - h / 2, 1, h, j % 2 ? gold : taupe)
      }
      tube.r(10, 20, 5, 9, ink)
      tube.r(11, 21, 2, 7, cider)
      tube.oval(52, 7, 3, 8, ink)
      tube.oval(52, 7, 2, 6, aqua)
      disk(tube, 28, 24, 6)
      bg.layer(tube.cv, u + side * 28, 61, -side)
    }
    const x = 280,
      y = 53
    for (const span of [42, 35]) {
      line(x - span, y + 36, x - 8, y + 46, blue, 3)
      line(x + span, y + 36, x + 8, y + 46, blue, 3)
    }
    r(x - 7, y + 32, 15, 73, blue)
    r(x - 4, y + 32, 3, 72, copper)
    r(x - 29, y + 51, 56, 9, edge)
    const orbit = board(128, 104)
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 380; j++) {
        const angle = (i * PI) / 3 + 0.2,
          u = cos(j * 0.017) * 50,
          v = sin(j * 0.017) * (isAstronomy ? 24 : 14)
        const dx = cos(angle) * u + sin(angle) * v,
          dy = sin(angle) * u - cos(angle) * v
        orbit.r(64 + dx - 1, 52 + dy - 1, 3, 3, nut)
        orbit.pt(65 + dx, 51 + dy, j % 5 ? gold : ivory)
      }
    }
    bg.layer(orbit.cv, x - 64, y - 52)
    const radius = isAstronomy ? 24 : 13
    oval(x, y, radius + 2, radius + 2, blue)
    oval(x, y, radius, radius, lit ? jade : tin)
    oval(x + 2, y + 2, radius - 3, radius - 3, lit ? surf : steel)
    if (isAstronomy) {
      poly(
        [x - 21, y, x - 10, y - 8, x + 1, y - 6, x - 5, y + 4, x - 5, y + 12, x - 18, y + 5],
        lit ? leaf : algae
      )
      poly(
        [x + 10, y - 17, x + 21, y - 7, x + 12, y, x + 6, y + 12, x + 2, y + 3, x + 8, y - 5],
        lit ? leaf : algae
      )
      line(x - 16, y - 13, x - 8, y - 18, mint, 2)
    } else {
      oval(x + 3, y - 2, 5, 5, lit ? foam : gold)
      oval(x - 3, y + 5, 4, 4, lit ? cider : red)
      oval(x - 6, y - 3, 3, 3, ivory)
    }
    glow(x, y, 42, lit ? '#92f1db' : '#70abcf', 0.3)
    actors.push((b, t) => {
      for (let i = 0; i < 3; i++) {
        const a = (i * PI) / 3 + 0.2,
          p = i * 4.2 + t * (lit ? 0.041 : 0.012)
        const u = cos(p) * 50,
          v = sin(p) * (isAstronomy ? 24 : 14)
        const px = x + cos(a) * u + sin(a) * v,
          py = y + sin(a) * u - cos(a) * v
        b.oval(px, py, 4, 4, ink)
        b.oval(px, py, 3, 3, i === 0 ? orange : i === 1 ? surf : gold)
        b.pt(px - 1, py - 1, ivory)
      }
    })
    railing(fg, 0, 132, W, 16, steel, blue)
    return scene
  }

  function build(s, lit = false) {
    const type = kind(s),
      seed = numberOf(s.id)
    const sky = board(),
      bg = board(),
      fg = board(),
      back = [],
      actors = []
    const scene = { sky, bg, fg, rand: random(seed), back, actors, lit, type, seed, s }
    const methods = { quarry, span, lens, glass, grove, stars }
    methods[type](scene)
    function draw(b, t, pan = 0) {
      // The back wall always stays in sight, even from the very first landing.
      const dist = W - b.w,
        bias = round((pan - dist * 0.5) * 0.5 + dist * 0.5)
      b.layer(sky.cv, -bias)
      if (back.length) {
        b.c.save()
        b.c.translate(-bias, 0)
        for (const fn of back) fn(b, t)
        b.c.restore()
      }
      b.layer(bg.cv, -pan)
      if (actors.length) {
        b.c.save()
        b.c.translate(-pan, 0)
        for (const fn of actors) fn(b, t)
        b.c.restore()
      }
      b.layer(fg.cv, -pan)
    }
    return { draw, type, seed }
  }
  return { build, kind, W, H, Y, disk, girder, pipe, chain, shade, cog, railing, lattice, board }
})()
