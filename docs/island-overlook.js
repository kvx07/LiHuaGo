'use strict'
// Far shore and quays are separate cached cels. Only a few pixels of
// machinery, rail traffic, foam and the traveller move on each frame.
const islandOverlook = (() => {
  const {
    sheet,
    paint,
    random,
    coast,
    pineTree,
    night,
    dark,
    edge,
    slate,
    ivory,
    copper,
    cider,
    red,
    beam,
    silver,
    steel,
    mint,
    leaf,
    shadow,
  } = shoreInk
  const { dock, bush, rocks, wire, crate, lamp, cottage, gulls, trawler } = harborProps
  const { min, max, abs, round, ceil, floor, sin, cos, PI } = Math
  const teal = '#47b2a3',
    reflection = '#edc181',
    dusk = '#273750'
  function hinterland(b, water, code, terrain, rand, restored, seed) {
    const { horizon: y, pal } = water,
      { w, h, r, pt, glow, line, poly, oval, alpha } = b
    const [deep, ink, mid, light] = pal.trees,
      [, far, stone, wall, tower] = pal.ridge
    const moving = []
    const span = (v) => floor(rand() * v)
    const cliff = (x, floor, w, h, d) => {
      rocks(b, x, floor, w, h, pal, seed + abs(x) + floor, d)
      const n = ceil(w / 12)
      for (let j = 0; j < n; j++) {
        const u = x + (j / n - 0.5) * w * 0.76
        pineTree(b, u, floor + 3, 11 + rand() * 17, deep, mid, 3 * d)
      }
    }
    function waterway(x, top, to) {
      const gap = 7 + span(6)
      r(x, top, gap, to - top, wall)
      r(x, top, gap - 2, to - top, pal.waves[3])
      r(x + 2, top, 3, to - top, pal.waves[2])
      r(x + 1, top, gap - 2, 2, pal.waves[0])
      oval(x + gap * 0.5, to, gap + 5, 3, pal.waves[3])
      oval(x + gap * 0.5, to - 1, gap, 2, pal.waves[1])
      moving.push(({ r, pt }, t) => {
        for (let i = 0; i < 6; i++) {
          const u = x + 1 + ((i * 9) % (gap - 3))
          r(u, top + ((t * 2 + i * 19) % (to - top - 2)), 1, 3, i % 2 ? pal.waves[1] : pal.waves[0])
          r(x - 10 + ((t + i * 17) % 31), to + ((i + t) % 3) - 1, 3, 1, pal.waves[0])
        }
      })
    }
    function prisms(x, y, k, side) {
      for (let i = 0; i < k; i++) {
        const u = x + i * 11 * side,
          f = y + sin(i * 2.1) * 5
        const tall = 14 + span(24),
          dx = side * (span(20) - 14)
        const sky = i % 2 ? '#80d5c1' : '#aad6ec'
        poly([u - 7, f, u - 6 + dx, f - tall + 8, u + dx, f - tall, u + 7 + dx, f - tall + 8, u + 8, f], wall)
        poly(
          [u - 5, f, u - 5 + dx, f - tall + 9, u + dx, f - tall + 2, u + dx + 1, f - tall + 11, u + 3, f],
          i % 2 ? teal : '#688fc3'
        )
        poly(
          [u + 4, f, u + 2 + dx, f - tall + 11, u + 6 + dx, f - tall + 9, u + 6, f],
          i % 2 ? mid : '#485582'
        )
        line(u + dx, f - tall + 1, u + dx - 5, f - tall + 9, ivory)
        line(u - 4 + dx, f - tall + 10, u - 1, f, sky)
        line(u + dx - 4, f - tall + 9, u + dx + 5, f - tall + 9, sky)
        pt(u + dx - 3, f - tall + 4, ivory)
        if (restored) glow(u + dx, f - tall + 7, 12, sky, 0.4)
      }
    }
    function signal(x, level, n, colour) {
      r(x - 2, level - n, 4, n, colour)
      for (const d of [-1, 1]) {
        line(x, level - n, x + d * 8, level, colour, 2)
        line(x, level - n + 6, x + d * 5, level - 3, colour)
        r(x - 8, level - n, 17, 2, colour)
        pt(x + d * 7, level - n - 1, ivory)
      }
      r(x, level - n - 9, 1, 10, colour)
      pt(x, level - n - 10, restored ? beam : red)
    }
    switch (terrain) {
      case 'track': {
        const sky = y - 40 - span(15),
          arch = 41,
          ofs = -span(arch)
        for (let x = ofs; x < w; x += arch) {
          r(x - 3, sky, 6, y - sky + 2, wall)
          r(x - 2, sky, 2, y - sky, stone)
          r(x - 5, sky + 6, 10, 3, tower)
          r(x - 6, y - 2, 12, 4, wall)
          for (const d of [-1, 1]) {
            line(x, sky + 19, x + d * 16, sky + 3, wall, 3)
            line(x, sky + 16, x + d * 14, sky + 3, stone)
            line(x, sky + 8, x + d * 6, sky + 4, wall, 4)
          }
          r(x - 6, y + 3, 15, 1, pal.waves[2])
          if ((x - ofs) % (arch * 2) === 0) {
            r(x, sky - 21, 2, 22, wall)
            r(x - 4, sky - 20, 9, 1, wall)
            wire(b, x, sky - 20, x + arch * 2, sky - 20, 4, wall)
          }
        }
        r(0, sky, w, 6, wall)
        r(0, sky + 1, w, 2, stone)
        r(0, sky - 1, w, 1, far)
        moving.push(({ r, line, pt, glow }, t) => {
          const head = (floor(t * (restored ? 1.9 : 1.25)) + floor(w * 0.63)) % (w + 124)
          for (let i = 0; i < 4; i++) {
            const x = head - i * 25
            r(x - 24, sky - 11, 23, 10, tower)
            r(x - 24, sky - 11, 22, 1, pal.flash)
            r(x - 24, sky - 5, 21, 2, i % 2 ? stone : copper)
            for (let j = 0; j < 4; j++) r(x - 22 + 5 * j, sky - 9, 3, 3, restored ? beam : pal.cloud[1])
            r(x - 22, sky - 2, 3, 2, dark)
            r(x - 7, sky - 2, 3, 2, dark)
            if (!i) {
              r(x - 1, sky - 7, 3, 5, tower)
              r(x + 1, sky - 6, 2, 2, ivory)
              r(x - 23, sky - 14, 6, 3, tower)
              line(x - 17, sky - 12, x - 11, sky - 16, tower)
              glow(x + 2, sky - 5, 6, beam, 0.36)
            }
          }
        })
        for (const x of [4, w - 5]) cliff(x, sky + 5, 66, y - sky, x < 10 ? 1 : -1)
        break
      }
      case 'summit': {
        const x = round((water.sun > w / 2 ? 0.22 : 0.78) * w),
          level = y - 44 - span(12)
        cliff(x, level, 109, y - level + 3, 1)
        const top = level - 15
        oval(x, top, 21, 21, tower)
        oval(x - 1, top, 19, 20, stone)
        oval(x - 6, top, 12, 19, far)
        r(x - 22, top, 45, 16, tower)
        r(x - 16, top + 1, 26, 14, wall)
        r(x - 24, top, 48, 2, pal.waves[2])
        r(x - 22, top + 8, 44, 1, stone)
        for (let i = 0; i < 6; i++) r(x - 17 + i * 6, top + 4, 3, 2, restored ? beam : pal.cloud[1])
        const d = x > w / 2 ? -1 : 1
        line(x, top - 1, x + d * 12, top - 16, tower, 4)
        line(x, top - 8, x + d * 23, top - 27, tower, 6)
        line(x + 1, top - 8, x + d * 23, top - 27, pal.waves[2], 2)
        line(x + 20 * d, top - 29, x + 26 * d, top - 23, tower, 3)
        signal(x - 32 * d, level, 31, wall)
        const angle = rand() * 0.55 + 0.3
        for (let i = 0; i < 10; i++) {
          const u = round(w * 0.28 + i * w * 0.05),
            v = round(y * 0.24 - 7 * sin(i * angle))
          if (abs(u - water.sun) < 31 || abs(u - x) < 27) continue
          pt(u, v, ivory)
          if (i % 4 === 0) {
            r(u - 2, v, 5, 1, silver)
            r(u, v - 2, 1, 5, silver)
            pt(u, v, ivory)
          }
        }
        if (restored)
          moving.push(({ r, pt }, t) => {
            const a = (t + seed) % 233
            if (a > 41) return
            const u = round(w * 0.65) - a * 3,
              v = 18 + a
            for (let i = 0; i < 11; i++) r(u + 3 * i, v - i, 3, 1, i > 4 ? stone : ivory)
            pt(u, v + 1, ivory)
          })
        break
      }
      case 'crag':
      case 'wood': {
        const cols = terrain === 'wood' ? 7 : 3
        for (let j = 0; j < cols; j++) {
          const x = round((j / (cols - 1)) * w),
            k = abs(x / w - 0.5)
          const level = y - 12 - round(98 * k) - span(13)
          cliff(x, level, ceil(w / cols) + 21, y - level + 3, j % 2 ? 1 : -1)
          if (terrain === 'wood') {
            for (let i = 0; i < 9; i++)
              pineTree(b, x - 40 + span(80), level + 5 + span(20), 13 + span(31), ink, mid, 1)
            if (j === 2 || j === 5) cottage(b, x - 20, level + 2, 32, 19, restored, 1)
          }
          if (terrain === 'crag' || j === 3)
            waterway(x + round((j === 0 ? 1 : -1) * w * 0.077), level + 1, y + 6)
        }
        break
      }
      case 'crystal': {
        for (const d of [-1, 1]) {
          const x = round(w * (d === 1 ? 0.15 : 0.85)),
            level = y - 21 - span(21)
          prisms(x, level + 6, 5, d)
          rocks(b, x + d * 20, level, 104, y - level + 4, pal, seed * x, d)
          for (let i = 0; i < w * 0.21; i += 5) {
            const n = round((1 - i / (w * 0.21)) ** 2 * (58 + span(50))) + 2,
              x = d > 0 ? i : w - i - 5
            r(x, 0, 5, n, tower)
            r(x, 2, 2, n, wall)
            if (n > 8) r(x, n - 3, 4, 3, mid)
          }
        }
        break
      }
      case 'wind':
      case 'salt': {
        const salt = terrain === 'salt'
        if (salt) {
          for (let j = 0; j < 6; j++) {
            const v = y + 6 + j * 5
            for (let k = -1; k < 7; k++) {
              const x = (w / 6) * k - j * 4
              r(x, v, w / 6 - 4, 4, [pal.waves[2], pal.sea[2], pal.waves[1]][span(3)])
              r(x + 2, v, w / 6 - 6, 1, pal.waves[0])
            }
          }
          for (let i = 0; i < w; i += 30) {
            const x = i + span(16),
              level = y + 4 + span(10),
              dy = 6 + span(9)
            poly([x - 17, level, x - 2, level - dy, x + 19, level], pal.cloud[1])
            poly([x - 16, level, x - 2, level - dy, x + 4, level], ivory)
            r(x - 18, level, 39, 1, stone)
          }
        }
        const total = salt ? 3 : 6,
          off = rand() * 0.5
        for (let i = 0; i < total; i++) {
          const x = round(((i + 0.22 + off) * w) / total),
            ht = 25 + span(36),
            sy = y - ht
          if (abs(x - water.sun) < 23) continue
          const size = round(ht * 0.36)
          if (salt) {
            poly([x - 8, y, x - 4, sy, x + 5, sy, x + 10, y], tower)
            poly([x - 7, y - 1, x - 3, sy, x, sy, x + 4, y - 1], far)
            poly([x - 6, sy, x, sy - 8, x + 6, sy], copper)
            r(x - 3, y - 9, 5, 9, ink)
            pt(x - 2, y - 17, beam)
          } else {
            r(x - 2, sy, 4, ht, wall)
            r(x - 1, sy, 1, ht, pal.cloud[1])
            r(x - 6, y - 3, 12, 5, wall)
            r(x - 7, y + 2, 17, 1, pal.waves[1])
          }
          moving.push(({ line, pt, oval }, t) => {
            for (let j = 0; j < (salt ? 4 : 3); j++) {
              const a = t * (restored ? 0.051 : 0.025) + i * 5 + (j * PI * 2) / (salt ? 4 : 3),
                dx = cos(a) * size,
                dy = sin(a) * size
              line(x, y - ht, x + dx, sy + dy, wall, 2)
              line(x + dx * 0.33, sy + dy * 0.33, x + dx, sy + dy, salt ? far : pal.cloud[1], salt ? 3 : 1)
            }
            oval(x, sy, 2, 2, tower)
            pt(x, sy, ivory)
          })
        }
        break
      }
      case 'town': {
        for (let k = 0; k < w + 40; k += 32) {
          const sy = y - 16 - span(20)
          r(k - 2, sy, 27, y - sy + 1, wall)
          r(k, sy + 1, 15, y - sy, stone)
          poly([k - 5, sy + 1, k + 10, sy - 13, k + 27, sy + 1], tower)
          r(k + 17, sy - 16, 4, 15, tower)
          r(k + 16, sy - 16, 6, 1, stone)
          if (k % 128 === 0) signal(k + 4, sy - 2, 33, wall)
          for (let i = 0; i < 4; i++)
            for (let j = 0; j < 3; j++)
              if (sy + 6 + j * 8 < y)
                r(k + 1 + i * 6, sy + 4 + j * 8, 3, 4, rand() < (restored ? 0.77 : 0.21) ? pal.flash : tower)
        }
        for (const x of [0, w - 35]) cottage(b, x, y + 3, 39, 28, restored, 2)
        r(0, y, w, 3, tower)
        r(0, y + 1, w, 1, stone)
        break
      }
      default: {
        const u = water.sun > w / 2 ? 0.16 : 0.84
        for (let i = 0; i < 3; i++) {
          const x = round(w * u + 38 * (i - 1)),
            n = 25 + span(30),
            level = y - n
          signal(x, y, n, tower)
          line(x - 9, level + 2, x + 28, level - 12, wall, 3)
          line(x, level - 8, x + 27, level - 12, wall)
          r(x + 25, level - 11, 1, 23, wall)
          r(x + 23, level + 11, 5, 3, tower)
        }
        r(w * u - 67, y - 2, 142, 6, wall)
        r(w * u - 64, y - 1, 142, 1, far)
        moving.push((b, t) =>
          trawler(
            b,
            round(w * (1 - u) + sin(t * 0.015) * w * 0.09),
            y + round(sin(t * 0.12)) + 12,
            1,
            restored
          )
        )
      }
    }
    return (screen, t) => {
      for (const f of moving) f(screen, t)
    }
  }
  function layout(w, h, n, seed) {
    const small = w < 500
    // Narrowest display fits five 44px targets. Alternate elevations leave
    // room to read each label and see the next part of the cliff.
    const step = min(w / n, small ? 118 : 192)
    const d = small ? 11 : 9
    const row = round(h * (small ? 0.621 : 0.645))
    return Array.from({ length: n }, (_, i) => {
      const x = round(w * 0.5 + (i - (n - 1) / 2) * step)
      const y = row + (n === 1 ? 0 : ((seed + i) % 2 === 0 ? -d : d) + (i % 3 === 2 ? 3 : 0))
      return [x, y]
    })
  }
  function build(w, h, { region, flags, getTarget, look }) {
    const { terrain, theme, keys } = islandChart.regions[region]
    const seed = (region.charCodeAt(0) * 131 + Number(region.slice(1)) * 53) * 7 + 11
    const rand = random(seed + 255)
    const small = w < 500,
      n = keys.length,
      piers = layout(w, h, n, seed)
    const ground = paint(sheet(w, h)),
      hill = paint(sheet(w, h)),
      quay = paint(sheet(w, h)),
      hedge = paint(sheet(w, h))
    const score = flags.filter(Boolean).length,
      restored = score === n,
      iron = ['track', 'crystal', 'wind', 'summit'].includes(terrain)
    const sky = coast(ground, {
      theme,
      seed,
      horizon: round(h * (small ? 0.456 : 0.47)),
      sunX: 0.32 + rand() * 0.39,
      sunY: 0.25 + 0.19 * rand(),
      sunR: small ? 15 : 17,
      city: false,
      peaks: 2 + (seed % 3),
    })
    const { pal } = sky
    const weather = hinterland(hill, sky, region, terrain, rand, restored, seed)
    const berths = piers.map(([x, y], i) => {
      const narrow = small && n === 5
      const span = narrow ? 29 : small && n === 4 ? 33 : small ? 39 : n === 5 ? 42 : 46
      const to = i < n - 1 || x < w * 0.5 ? 1 : -1
      return {
        x,
        y,
        i,
        span,
        stop: x + to * (span - 7),
        device: islandChart.stops[keys[i]].device,
        on: flags[i],
      }
    })
    // The avatar's ground contact follows the same piecewise ramp as the
    // pixel tread. It can change direction in the middle of a crossing.
    const path = [[-6, berths[0].y + 11]]
    for (const { x, y, span } of berths) path.push([x - span + 7, y + 4], [x + span - 7, y + 4])
    path.push([w + 6, berths[n - 1].y + 11])
    function height(u) {
      const i = max(
        1,
        path.findIndex(([x]) => x >= u)
      )
      const [x, y] = path[i - 1],
        [p, q] = path[i]
      return round(y + ((u - x) * (q - y)) / (p - x))
    }
    const { r, pt, oval, line } = quay
    const bottom = h - 16
    for (const d of [-1, 1]) {
      const x = d === -1 ? w : 0
      const m = (small ? 17 : 35) + rand() * 12
      const floor = round(h * 0.56 + rand() * 15)
      if (small && n === 5) continue
      rocks(quay, x, floor, m * 2, h - floor + 2, pal, round(m * 80), d)
      for (let i = 0; i < 6; i++)
        pineTree(
          quay,
          x + rand() * m * 0.7 * d,
          floor + 4,
          20 + rand() * 38,
          pal.trees[0],
          pal.trees[2],
          d * 2
        )
      if (n <= 2) {
        const offset = round((w / 2 - berths[0].span - (n - 1) * (small ? 59 : 96)) * 0.38)
        const centre = x + offset * d
        const floor = height(centre)
        const extension = offset + (small ? 16 : 24)
        rocks(
          quay,
          x + extension * d * 0.5,
          floor - 2,
          extension + 8,
          h - floor + 2,
          pal,
          seed + extension,
          d
        )
        for (let j = 0; j < 5; j++) bush(quay, centre - d * (11 + j * 4), floor - 2, 4 + (j % 3), rand, pal)
        dock(quay, centre - 21, floor - 2, 42, 12, iron)
        cottage(quay, centre - 18, floor - 2, 35, 24, !!score, d === 1 ? 1 : 2)
      }
    }
    for (let i = 1; i < path.length; i += 2) {
      const [x, y] = path[i - 1],
        [u, v] = path[i]
      const cross = u - x
      if (cross <= 0) continue
      const length = max(4, min(22, cross / 7))
      wire(quay, x, y - 13, u, v - 13, length, dark)
      for (let a = x; a < u; a += 12) {
        const py = height(a)
        const sy = py - 13 + round((4 * length * (a - x) * (u - a)) / (cross * cross))
        if (sy < py) r(a, sy, 1, py - sy, shadow)
        else r(a, py, 1, sy - py, shadow)
        if (a % 2 === 1) pt(a, sy, score ? beam : silver)
      }
      for (let a = x; a < u; a += 3) {
        const py = height(a)
        r(a, py, 3, 5, edge)
        r(a, py, 3, 2, iron ? steel : copper)
        r(a, py - 1, 3, 1, iron ? silver : reflection)
        pt(a, py - 1, night)
        if ((a - x) % 21 === 0 && cross > 50) {
          const down = ceil((bottom - py) * 0.64)
          r(a, py + 4, 3, down, dark)
          r(a, py + 5, 1, down, iron ? steel : copper)
          r(a - 5, py + down + 4, 13, 1, pal.waves[3])
        }
      }
    }
    for (const { x, y, i, span, device, on } of berths) {
      const block = terrain !== 'track' && terrain !== 'harbour'
      if (block)
        rocks(quay, x, y + 7, span * 1.9, round(h * 0.19 + rand() * 11), pal, seed + 11 * i, i % 2 ? 1 : -1)
      dock(quay, x - span, y, span * 2, block ? 14 : round(h * 0.21), iron)
      if (!small || n <= 3) {
        const d = i === n - 1 ? -1 : 1
        const p = x - d * (span - 5)
        r(p - 1, y - 28, 3, 28, night)
        r(p, y - 27, 1, 26, steel)
        r(p - 2, y - 29, 5, 3, shadow)
        r(p - 2, y - 29, 4, 1, ivory)
        r(p - 2, y - 20, 5, 3, edge)
        lamp(quay, p, y - 31, !!on, 10)
        if (on > 1) {
          const dx = on === 3 ? beam : mint
          r(p - 1, y - 43, 2, 14, night)
          r(p, y - 43, 1, 9, silver)
          for (let j = 0; j < 10; j++) r(p - d * (j + 1), y - 42 + floor(j / 5), 1, 6 - floor(j / 4), dx)
        }
        if (span > 38 && i % 2 === 1) crate(quay, p - 3, y, 10, i % 3 ? 'wood' : 'teal')
      }
      if (on) quay.glow(x, y - 17, 42, on > 1 ? '#f9cd76' : '#b0f1b8', 0.13)
      else portMachines.machine(quay, x, y, device, 0, 0, seed + i)
    }
    for (const side of [-1, 1]) {
      const corner = side === 1 ? 0 : w
      const breadth = small ? 33 : 68
      for (let i = 0; i < (small ? 8 : 16); i++) {
        const u = rand() * breadth
        const level = h + 5 - round((1 - u / breadth) * (small ? 13 : 27))
        if (i < 3 && !small)
          pineTree(
            hedge,
            corner + side * u * 0.28,
            h + 5,
            40 + rand() * 30,
            pal.trees[0],
            pal.trees[1],
            2 * side
          )
        bush(hedge, corner + side * u, level, 3 + floor(rand() * 9), rand, pal)
      }
    }
    const sprites = [0, 1, 2, 3].map((i) => dockArt.player(look, i))
    const blink = dockArt.player(look, 0, true)
    const target = () => berths[max(0, keys.indexOf(getTarget()))]
    let position = target().stop,
      from = position,
      goal = position,
      begin = -20,
      duration = 1
    function scene(b, t) {
      const current = target()
      b.layer(ground.cv)
      sky.shimmer(b, t)
      gulls(b, t, sky.sun - (small ? 35 : 61), sky.cy - 12, 0.73, theme === 'moon' ? pal.cloud[3] : shadow)
      b.layer(hill.cv)
      weather(b, t)
      b.layer(quay.cv)
      for (const { x, y, i, on, device } of berths)
        if (on) portMachines.machine(b, x, y, device, on, t, seed + i)
      if (goal !== current.stop) {
        from = position
        goal = current.stop
        begin = t
        duration = max(4, min(11, ceil(abs(goal - position) / 15)))
      }
      const dt = t - begin
      const f = islandMotion.enabled() ? min(1, max(0, dt / duration)) : 1
      position = round(from + (goal - from) * f)
      const v = height(position)
      const facing = position === goal ? Math.sign(current.x - position) : Math.sign(goal - position)
      const avatar = f === 1 ? (t % 66 === 43 ? blink : sprites[0]) : sprites[(dt + 1) % 4]
      b.oval(position, v - 1, 10, 2, dark)
      b.layer(avatar, position - facing * 14, v - 40, facing)
      b.layer(hedge.cv)
    }
    return { scene, piers }
  }
  return { layout, build }
})()
