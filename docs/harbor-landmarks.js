'use strict'
const islandPanorama = (() => {
  const {
    sheet,
    paint,
    random,
    round,
    mix,
    range,
    pineTree,
    coast,
    night,
    outline,
    slate,
    silver,
    beam,
    surf,
    mint,
    foam,
    orange,
    red,
    dark,
    edge,
    ivory,
    copper,
    cider,
    shadow,
    steel,
    pine,
    jade,
    leaf,
  } = shoreInk
  const { lamp, wire, platform, dock, crate, rocks, bush, cottage, lighthouse, beacon, trawler, gulls } =
    harborProps
  const { sin, cos, PI, abs, floor, max, min } = Math
  const copperLight = '#f8aa60',
    deep = '#111c30',
    salt = '#a8cab7',
    ink = '#102036',
    teal = '#31656e'
  const keys = Object.keys(islandSites)
  function crane(b, x, y, z, work) {
    const { r, line, poly, pt } = b
    function bar(x1, y1, x2, y2, n = 3) {
      line(x1, y1, x2, y2, dark, n)
      line(x1 + 0.5, y1, x2 + 0.5, y2, copper, n - 1)
      line(x1, y1, x2, y2, copperLight)
    }
    for (const j of [-12, 11]) bar(x + j, y - 4, x + j * 0.34, y - z + 9, 4)
    bar(x - 10, y - 29, x + 8, y - 29, 4)
    line(x - 8, y - 4, x + 7, y - 28, edge, 2)
    line(x + 8, y - 4, x - 7, y - 28, edge, 2)
    for (let j = 0; j < 7; j++) {
      r(x - 4, y - 9 - 4 * j, 7, 1, shadow)
      pt(x - 4, y - 9 - 4 * j, cider)
    }
    bar(x - 5, y - 30, x - 4, y - z, 4)
    bar(x + 3, y - 29, x + 3, y - z, 3)
    r(x - 19, y - z + 3, 34, 9, night)
    r(x - 19, y - z + 3, 34, 2, orange)
    r(x - 18, y - z + 6, 18, 4, red)
    r(x - 16, y - z + 6, 11, 1, cider)
    r(x + 5, y - z - 3, 10, 13, night)
    r(x + 5, y - z - 2, 9, 10, cider)
    r(x + 6, y - z - 1, 7, 5, teal)
    r(x + 7, y - z - 1, 4, 3, work ? ivory : silver)
    r(x + 9, y - z - 1, 1, 5, edge)
    r(x - 7, y - z - 15, 5, 19, dark)
    r(x - 6, y - z - 15, 2, 17, cider)
    line(x - 4, y - z - 13, x - 22, y - z + 4, shadow)
    const reach = z - 1
    wire(b, x - 5, y - z - 14, x + reach, y - z - 27, 2)
    wire(b, x - 4, y - z - 15, x + 20, y - z - 12, 1)
    const slope = (u) => y - z - round((u * 24) / reach)
    for (let j = 0; j < reach; j += 5) {
      const high = slope(j) - 4,
        low = slope(j) + 1
      const end = min(j + 5, reach)
      line(x + j, j % 10 === 0 ? low : high, x + end, slope(end) + (j % 10 ? -0 : -4), copper, 2)
    }
    bar(x, y - z + 1, x + reach, slope(reach), 3)
    bar(x - 1, y - z - 6, x + reach, slope(reach) - 6, 3)
    r(x + reach - 2, slope(reach) - 7, 6, 10, dark)
    r(x + reach - 1, slope(reach) - 6, 4, 6, orange)
    pt(x + reach, slope(reach) - 4, ivory)
    r(x - 10, y - z + 14, 21, 3, shadow)
    r(x - 9, y - z + 14, 19, 1, cider)
    for (let i = 0; i < 8; i++) r(x - 24 + i * 3, y - 3, 3, 3, i % 2 ? dark : beam)
    lamp(b, x - 4, y - z - 20, work, 10)
  }
  function freight(b, x, y, z, work, t) {
    const { r, line } = b
    const sy = y - z - 21
    const drop = work ? round(sin(t * 0.038) * 6) : 6
    r(x - 2, sy, 1, z - 19 + drop, night)
    r(x + 1, sy + 2, 1, z - 20 + drop, night)
    r(x - 3, y - 45 + drop, 6, 5, dark)
    r(x - 2, y - 45 + drop, 4, 3, work ? beam : cider)
    line(x, y - 40 + drop, x - 6, y - 34 + drop, edge)
    line(x, y - 40 + drop, x + 5, y - 34 + drop, edge)
    crate(b, x - 7, y - 20 + drop, 14, work ? 'teal' : 'wood')
  }
  function flightBridge(b, x, y, s, work) {
    const { line, r, poly } = b
    const start = x - s,
      end = x + s,
      gap = round(s * 0.32)
    for (const side of [-1, 1]) {
      const a = x + s * side
      r(a - 4, y, 9, 20, night)
      r(a - 2, y, 3, 20, teal)
      r(a - 5, y + 19, 11, 3, steel)
      r(a - 3, y - 43, 6, 45, shadow)
      r(a - 2, y - 43, 2, 41, copper)
      r(a, y - 43, 1, 42, cider)
      r(a - 4, y - 41, 8, 3, edge)
      r(a - 4, y - 22, 8, 3, edge)
      wire(b, a, y - 42, a + s * side, y - 2, 5, edge)
      if (work) {
        wire(b, a, y - 43, x, y - 12, 7, outline)
        wire(b, a, y - 42, x, y - 11, 7, copperLight)
        for (let j = 8; j < s; j += 7) {
          const k = j / s
          const sy = y - 41 + 31 * k + 28 * k * (1 - k)
          r(a - side * j, sy, 1, y - sy, edge)
        }
      } else {
        const reach = s * 0.48
        wire(b, a, y - 43, a - reach * side, y + 4, 6, outline)
        wire(b, a + 1, y - 44, a - reach * side + 1, y + 4, 6, copper)
        r(a - 10 * side, y - 16, 1, 16, shadow)
      }
      lamp(b, a, y - 48, work, 9)
    }
    const span = (x, w) => {
      platform(b, x, y, w, true)
      for (let i = 2; i < w; i += 9) r(x + i, y - 5, 1, 6, edge)
      r(x, y - 5, w, 1, edge)
      r(x, y - 5, w - 1, 1, steel)
      for (let i = 3; i < w; i += 4) r(x + i, y + 1, 2, 1, salt)
    }
    span(start - 15, s + 15 - gap)
    span(x + gap, s + 15 - gap)
    if (work) span(x - gap, 2 * gap)
    else
      for (const d of [-1, 1]) {
        line(x + gap * d, y + 4, x + (gap - 6) * d, y + 9, shadow, 2)
        line(x + gap * d, y + 5, x + (gap - 2) * d, y + 15, copper, 2)
        r(x + (gap + 1) * d - 1, y - 7, 3, 7, red)
        r(x + (gap + 1) * d - 1, y - 5, 3, 2, ivory)
      }
    r(x + s - 18, y - 9, 17, 9, outline)
    r(x + s - 17, y - 8, 15, 4, teal)
    r(x + s - 17, y - 7, 14, 2, surf)
    for (const v of [x + s - 15, x + s - 6]) r(v, y - 2, 4, 4, night)
    if (work) crate(b, x + s - 15, y - 8, 10)
  }
  function drone(b, x, y, t, work) {
    const { r, line, pt } = b
    if (work) x += round(sin(t * 0.024) * 14)
    y += round(sin(t * 0.17))
    r(x - 14, y, 29, 2, dark)
    r(x - 5, y - 3, 11, 8, dark)
    r(x - 4, y - 2, 9, 4, silver)
    r(x - 3, y - 2, 7, 1, ivory)
    r(x - 3, y, 7, 3, teal)
    r(x - 1, y, 3, 2, work ? surf : beam)
    for (const side of [-1, 1]) {
      const u = x + 13 * side
      r(u - 2, y - 3, 5, 5, outline)
      r(u - 1, y - 2, 3, 2, side === 1 ? orange : surf)
      r(u, y - 6, 1, 3, night)
      const k = t % 3 === 0 ? 3 : 7
      r(u - k, y - 6, k * 2, 1, shadow)
      r(u + k - 2, y - 6, 2, 1, mint)
      r(x + 4 * side, y + 2, 1, 4, shadow)
    }
    if (!work) {
      r(x, y + 5, 1, 2, outline)
      crate(b, x - 5, y + 17, 10, 'red')
    }
  }
  function dome(b, x, y, z, work) {
    const { r, line, oval, poly, pt, glow, clip } = b
    const t = y - z
    function pipe(x, y, n, h, c) {
      r(x - 1, y - 1, n + 3, 6, outline)
      r(x - 1, y - 1, 6, h + 1, outline)
      r(x, y, n, 3, c)
      r(x, y, 4, h, c)
      r(x + 1, y + 1, 1, h - 1, copperLight)
      r(x + 1, y + 1, n, 1, beam)
      for (let j = 5; j < h; j += 11) {
        r(x - 2, y + j, 7, 3, night)
        r(x - 1, y + j, 6, 1, salt)
      }
    }
    for (const dx of [-17, -9, 15]) {
      const k = dx % 3 ? 10 : 4
      r(x + dx, t - k, 6, z + k, dark)
      r(x + dx + 1, t - k, 4, z + k, steel)
      r(x + dx + 2, t - k, 2, z + k, silver)
      r(x + dx - 1, t - k - 3, 8, 4, shadow)
      r(x + dx - 1, t - k - 3, 8, 1, reed)
      for (let j = 0; j < 3; j++) r(x + dx + 1, t - k + 3 + j * 8, 4, 3, red)
    }
    r(x - 4, t - 21, 2, 25, night)
    r(x - 7, t - 17, 8, 2, shadow)
    r(x - 10, t - 13, 14, 2, shadow)
    r(x - 6, t - 9, 6, 6, dark)
    lamp(b, x - 3, t - 26, work, 12)
    pipe(x - 28, t + 27, 35, z - 24, copper)
    r(x - 21, t + 10, 42, z - 10, dark)
    r(x - 20, t + 11, 39, z - 12, steel)
    r(x - 16, t + 12, 25, z - 13, teal)
    r(x - 13, t + 13, 19, z - 15, outline)
    for (let i = 0; i < 4; i++) {
      r(x - 12 + i * 4, t + 15, 3, z - 23, work ? jade : '#506f80')
      r(x - 12 + i * 4, t + 18, 2, z - 31, work ? mint : silver)
    }
    for (const c of [-18, 8, 15]) {
      r(x + c, t + 10, 3, z - 12, shadow)
      r(x + c, t + 10, 1, z - 12, reed)
    }
    const dome = t + 15
    clip(x - 23, t - 8, 46, 24, () => {
      oval(x, dome, 21, 21, dark)
      oval(x, dome, 20, 20, '#2f5d6d')
      oval(x - 4, dome, 15, 19, work ? '#3c978b' : '#487c80')
      oval(x - 9, dome - 10, 7, 5, work ? surf : salt)
      r(x - 11, t + 1, 6, 2, ivory)
      r(x - 14, t + 4, 4, 1, mint)
      for (let j = -20; j < 20; j += 10) line(x - 2, t - 4, x + j, dome, '#1e4957')
      r(x - 19, t + 9, 38, 1, teal)
      r(x - 17, t + 5, 33, 1, salt)
      r(x - 8, t - 4, 15, 3, copper)
      r(x - 6, t - 4, 12, 1, copperLight)
    })
    r(x - 23, dome, 46, 5, night)
    r(x - 22, dome + 1, 44, 1, reed)
    for (let i = 0; i < 11; i++) r(x - 21 + i * 4, dome + 3, 2, 1, i % 2 ? shadow : steel)
    r(x - 23, y - 9, 46, 3, edge)
    r(x - 22, y - 9, 44, 1, reed)
    for (let i = 0; i < 4; i++) {
      r(x - 8 + i * 5, y - 5, 3, 3, work ? beam : silver)
      if (work) glow(x - 8 + i * 5, y - 4, 5, '#fa9e53', 0.26)
    }
    r(x - 22, y - 1, 44, 2, dark)
    if (work) glow(x - 4, t + 28, 21, '#67e0b1', 0.22)
  }
  const reed = '#ce8a64'
  function rush(b, x, y, height, t) {
    const { r, pt, alpha } = b
    alpha(0.8, () => {
      for (let j = 0; j < 4; j++) {
        const u = (t + j * 15) % 60
        const offset = round(u * 0.106 + 1.5 * sin(u * 0.09))
        const n = round(u * 0.049) + 1
        alpha(0.8 * (1 - u / 60), () => {
          r(x + offset, y - round(u * 0.41), n * 2, n + 1, '#f6e6ce')
          r(x + offset - 1, y - round(u * 0.41) + 1, n + 1, n, ivory)
        })
      }
    })
  }
  function headland(b, pal, x, y, w, h, seed = 789) {
    const rand = random(seed)
    rocks(b, x, y, w, h, pal, seed, x > b.w / 2 ? -1 : 1)
    for (let j = 0; j < w * 0.18; j++) {
      const offset = round((rand() - 0.5) * w)
      const top = y + round(h * 0.59 * ((abs(offset) / w) * 2) ** 4)
      const len = round(9 + rand() * max(6, h * 0.47))
      if (j < w * 0.09) pineTree(b, x + offset, top, len, pal.trees[1], pal.trees[2], rand() * 2)
      if (j % 2 === 0) bush(b, x + offset, top + 1, round(2 + rand() * 6), rand, pal)
    }
    for (let a = 0; a < w / 3; a++) {
      const u = x - w * 0.46 + rand() * w * 0.91,
        v = y + h + round(rand() ** 2 * h * 0.46)
      b.r(u, v, 2 + rand() * 6, 1, pal.trees[0])
    }
  }
  function frameQuay(b, pal, y, wide) {
    const { r, line, poly, pt } = b
    const w = wide ? b.w : b.w * 0.58,
      rand = random(338)
    for (let j = 0; j < w; j += 12) {
      r(j, y, 12, b.h - y, shadow)
      poly([j, y, j + 11, y, j + 9, b.h, j - 2, b.h], j % 36 === 0 ? '#704855' : '#5a3f4a')
      r(j, y + 1, 11, 1, '#ba7555')
      r(j + 2, y + 4, 1, 5, '#483245')
      r(j + 7, y + 2, 2, 1, '#bf8262')
    }
    for (let i = -8; i < w; i += 44) {
      if (i > 94 && i < w * 0.64) continue
      const a = i + 44
      if (a < w && !(a > 94 && a < w * 0.64)) wire(b, i, y - 13, a, y - 13, 6, copperLight)
      r(i - 3, y - 18, 7, 19, dark)
      r(i - 2, y - 17, 3, 17, shadow)
      r(i - 2, y - 16, 1, 13, copper)
      r(i - 4, y - 18, 9, 3, night)
      r(i - 3, y - 19, 7, 1, reed)
      for (const j of [-13, -11]) r(i - 4, y + j, 9, 1, reed)
    }
    platform(b, -3, y + 6, w + 5, true)
    r(0, y + 12, w, 20, night)
    for (const end of [0, 1]) {
      if (!wide && end) break
      const u = end ? b.w - 26 : 5
      for (let j = 0; j < 5; j++) {
        const n = 5 + round(rand() * 6)
        bush(b, u + rand() * 25, y + round(rand() * 14), n, rand, pal)
      }
      if (!end) lamp(b, 36, y - 22, true, 14)
    }
  }
  function layout(w, h) {
    return [
      [round(w * 0.128), round(h * 0.727)],
      [round(w * 0.351), round(h * 0.605)],
      [round(w * 0.628), round(h * 0.476)],
      [round(w * 0.865), round(h * 0.683)],
    ]
  }
  function build(w, h, state = {}) {
    const conditions = state.flags || [0, 0, 0, 0]
    const [crateOk, planeOk, lightOk, towerOk] = conditions
    const total = conditions.reduce((a, b) => a + b, 0)
    const tone = state.theme || (total >= 9 ? 'day' : total >= 2 ? 'amber' : 'storm')
    const small = w < 470,
      piers = layout(w, h)
    const [[cargo, base], [bay, level], [lens, rock], [tank, pad]] = piers
    const film = paint(sheet(w, h))
    const p = coast(film, {
      theme: tone,
      seed: 17542,
      horizon: round(h * 0.512),
      sunX: 0.461,
      sunY: small ? 0.49 : 0.56,
      sunR: small ? 16 : round(h / 10),
      city: false,
    })
    const { pal, sun } = p
    const cliffs = paint(sheet(w, h)),
      deck = paint(sheet(w, h))
    const { r, line, poly, pt } = cliffs

    const rand = random(490)
    for (let i = 0; i < 17; i++) {
      const x = rand() * w
      if (abs(x - sun) < 26) continue
      const t = 4 + rand() * 14
      r(x, p.horizon - t, 2 + floor(rand() * 5), t, pal.ridge[4])
      r(x + 1, p.horizon - 3, 1, 1, pal.flash)
      if (i % 4 === 1) r(x + 1, p.horizon - t - 4, 1, t, pal.ridge[4])
    }
    const bridgeSize = round(w * 0.118)
    headland(cliffs, pal, bay - bridgeSize - 8, level - 2, round(w * 0.092), 34, 221)
    headland(cliffs, pal, bay + bridgeSize + 8, level + 1, round(w * 0.072), 21, 544)
    flightBridge(cliffs, bay, level, bridgeSize, planeOk)
    headland(cliffs, pal, lens, rock + 2, w * 0.172, round(h * 0.25), 120)
    headland(cliffs, pal, lens + round(w * 0.076), rock + 16, round(w * 0.085), round(h * 0.22), 281)
    const hut = lens - (small ? 16 : 32)
    if (!small) cottage(cliffs, hut, rock, 23, 18, lightOk)
    for (let i = 0; i < 4; i++) {
      const top = rock + 6 + i * 6
      line(lens + 1 + i * 6, top, lens + 9 + i * 6, top + 5, dark, 2)
      r(lens + 8 + i * 6, top + 5, 5, 1, silver)
      if (i === 2) lamp(cliffs, lens + 22, top, lightOk)
    }
    lighthouse(cliffs, lens + 4, rock, !!lightOk)
    const end = round(w * 0.988)
    headland(cliffs, pal, end, pad - 15, round(w * 0.24), round(h * 0.277), 707)
    headland(cliffs, pal, tank, pad, round(w * 0.164), round(h * 0.2), 758)
    const z = small ? 40 : 48
    r(lens + 19, rock + 6, 3, 20, outline)
    r(lens + 20, rock + 7, 1, 18, steel)
    r(lens + 16, rock + 9, 9, 2, shadow)
    r(lens + 19, rock + 9, 3, 1, ivory)
    wire(cliffs, lens + 20, rock + 12, tank - 19, pad - z * 0.5, lightOk ? 8 : 15)
    wire(cliffs, lens + 20, rock + 10, tank - 19, pad - z * 0.5 - 4, lightOk ? 6 : 12, steel)
    for (let j = 0; j < 6; j++) {
      const x = tank + round(w * 0.083) + round(rand() * w * 0.08)
      pineTree(cliffs, x, pad - 6, 23 + round(rand() * 58), pal.trees[j % 2], pal.trees[2], -2)
    }
    if (!small) {
      cottage(cliffs, tank + 23, pad - 4, 34, 24, !!towerOk, 1)
      cottage(cliffs, tank - 46, pad + 6, 30, 20, !!towerOk, 2)
    }
    dome(cliffs, tank, pad, z, !!towerOk)
    dock(cliffs, tank - round(w * 0.112), pad, round(w * 0.247), round(h * 0.21), true)
    let m = 0
    while (m < w * 0.2) {
      const u = tank - round(w * 0.1) + m
      r(u, pad - 6, 1, 6, night)
      r(u, pad - 6, 8, 1, steel)
      if (m % 24 === 0) lamp(cliffs, u, pad - 11, towerOk, 6)
      m += 8
    }
    headland(cliffs, pal, round(w * 0.039), base - 16, round(w * 0.214), round(h * 0.254), 723)
    const zc = small ? 42 : 55,
      gear = cargo - (small ? 21 : 25)
    for (let i = 0; i < 6; i++)
      pineTree(cliffs, round(w * 0.04 * rand()), base - 12, 31 + rand() * 56, pal.trees[0], pal.trees[2], 2)
    dock(cliffs, -3, base, round(w * 0.24), round(h * 0.15))
    crane(cliffs, gear, base, zc, crateOk)
    if (!small) {
      cottage(cliffs, cargo - 63, base - 4, 42, 24, !!crateOk, 2)
      cottage(cliffs, cargo - 83, base - 2, 38, 18, !!crateOk)
    }
    for (let j = 0; j < (small ? 2 : 4); j++)
      crate(cliffs, gear - 24 + j * 14, base, 14, ['red', 'wood', 'teal', 'wood'][j])
    crate(cliffs, gear - 24, base - 14, 12, 'teal')
    for (let j = 0; j < 6; j++) {
      const x = cargo - 11 + j * 6
      r(x, base - 6, 8, 5, night)
      r(x, base - 6, 7, 1, silver)
      r(x + 2, base - 4, 2, 2, steel)
    }
    lamp(cliffs, cargo + round(w * 0.098), base - 6, crateOk, 10)
    lamp(cliffs, cargo - 25, base - 15, crateOk, 12)
    const prow = h - (state.arrival ? 16 : 8)
    const ax = round(w * 0.39),
      bx = round(w * 0.585)
    if (state.arrival) frameQuay(deck, pal, prow, true)
    for (const side of [0, 1]) {
      const x = side ? w - 4 : 0
      if (!small)
        for (let j = 0; j < 4; j++) {
          const sx = x + (side ? -1 : 1) * round(rand() * 21)
          pineTree(deck, sx, h + 5, 41 + rand() * 47, deep, pal.trees[(j % 2) + 1])
        }
      for (let i = 0; i < (small ? 6 : 13); i++) {
        const u = x + (side ? -1 : 1) * rand() * w * 0.083
        const y = h + 2 - round((1 - (abs(x - u) / w) * 11) * 25)
        bush(deck, u, y, 3 + floor(rand() * 7), rand, pal)
      }
    }
    const faces = state.arrival
      ? [
          dockArt.player(state.look),
          dockArt.player(state.look, 0, true),
          dockArt.player('pilot'),
          dockArt.player('pilot', 0, true),
          dockArt.player('pilot', 0, false, 1),
        ]
      : null
    const flies = Array.from({ length: 14 }, () => [
      round(rand() * w),
      h - round(rand() * h * 0.23),
      round(rand() * 70),
    ])
    function scene(b, t) {
      b.layer(film.cv)
      p.shimmer(b, t)
      gulls(b, t, sun - (small ? 29 : 51), p.cy - 14, 0.86, shadow)
      b.layer(cliffs.cv)
      beacon(b, lens + 4, rock - 60, t, lightOk)
      freight(b, gear + zc, base, zc, crateOk, t)
      drone(b, bay, level - 46, t, planeOk)
      if (towerOk) rush(b, tank - 16, pad - z - 15, 16, t)
      if (crateOk)
        for (let j = 0; j < 6; j++) b.r(cargo - 11 + j * 6 + (floor(t / 2) % 6), base - 6, 2, 1, beam)
      trawler(
        b,
        round(w * 0.442 + sin(t * 0.009) * w * 0.066),
        round(h * (state.arrival ? 0.748 : 0.835) + sin(t * 0.16)),
        1,
        lightOk
      )
      if (!state.arrival && total >= 5) {
        b.alpha(0.65, () => gulls(b, t + 40, w * 0.76, p.cy * 0.75, 0.65, pal.ridge[2]))
      }
      b.layer(deck.cv)
      if (state.arrival) {
        b.layer(faces[dockArt.blinks(t, 34) ? 1 : 0], ax - 14, prow - 40)
        b.layer(faces[dockArt.blinks(t, 52) ? 3 : state.call ? 4 : 2], bx + 14, prow - 40, -1)
      }
      for (const [x, y, phase] of flies) {
        const progress = (phase + t) % 95
        if (progress > 45) continue
        const u = round(x + sin(progress * 0.1) * 6),
          v = y - floor(progress * 0.45)
        if (x < w * 0.23 || x > w * 0.77) {
          b.pt(u, v, progress > 8 && progress < 33 ? beam : copperLight)
          if (progress > 14 && progress < 21) b.glow(u, v, 4, '#ffbe68', 0.34)
        }
      }
    }
    return { scene, piers, tone }
  }
  return { keys, build, layout }
})()
