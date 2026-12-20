'use strict'
// C10-2 · The light beam crosses the cylinder horizontally. Its path stays
// fixed when the piston moves. Every trace and swatch uses the same gas model.
;(() => {
  const reaction = String.raw`$\ce{2NO2(g) <=> N2O4(g)}$`
  const initial = 0.16,
    chamber = 4,
    K = 150
  const scale = 0.1 // Reverse rate coefficient per unit of model time.
  const endTime = 6
  const crossing = Math.log(4.5) / (7 * scale)

  // Let a = [NO₂], b = [N₂O₄], c = a + 2b. A single gas-phase reaction,
  // no side reactions or condensation. The rate laws are model assumptions.
  // a' = scale · (c − a − 2Ka²); the ratio of distances to its two roots
  // decays exponentially. Use the positive root directly for "充分久".
  function sample(volume, time, fromBalance = false) {
    const c = initial / volume
    const s = Math.sqrt(1 + 8 * K * c)
    const hi = (2 * c) / (1 + s),
      lo = -(1 + s) / (4 * K)
    const start = (fromBalance ? 0.04 : initial) / volume
    const f = ((start - hi) / (start - lo)) * Math.exp(-s * scale * time)
    const a = time === 0 ? start : hi + ((hi - lo) * f) / (1 - f)
    const b = (c - a) / 2
    return {
      volume,
      a,
      b,
      alpha: 100 * (1 - a / c),
      ratio: b / (K * a * a),
      // Both rates refer to N₂O₄, in mmol/(L · τ).
      forward: 1000 * scale * K * a * a,
      reverse: 1000 * scale * b,
    }
  }
  const balanced = sample(chamber, Infinity)
  const gas = (a) => {
    // Monotone illustrative tint, not a quantitative absorbance calibration.
    const opacity = 1 - Math.exp(-79 * a)
    return 'rgb(' + [255 - 136 * opacity, 245 - 219 * opacity, 211 - 204 * opacity].map(Math.round) + ')'
  }
  const figure = (label, body, height, width = 320) =>
    `<svg viewBox="0 0 ${width} ${height}" data-ink="scene" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg"><title>${esc(label)}</title>${body}</svg>`

  // Original 320 × 156 observatory cutaway. Paint the site and metalwork
  // only once; the operating rig updates a handful of SVG attributes.
  let towerBackdrop
  function observatory() {
    if (towerBackdrop) return towerBackdrop
    const w = 320,
      h = 156
    const dots = Array.from({ length: h }, () => new Array(w))
    let seed = 791
    const rand = (n) => (seed = (seed * 16807) % 2147483647) % n
    const rect = (x, y, dx, dy, c) => {
      x = Math.round(x)
      y = Math.round(y)
      const u = Math.min(w, x + Math.round(dx))
      if (u < 1 || u <= x) return
      for (let i = Math.max(0, y); i < Math.min(h, y + Math.round(dy)); i++)
        dots[i].fill(c, Math.max(0, x), u)
    }
    const line = (x, y, u, v, c, size = 1) => {
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(u - x), Math.abs(v - y))))
      for (let i = 0; i <= n; i++) rect(x + ((u - x) * i) / n, y + ((v - y) * i) / n, size, size, c)
    }
    const oval = (x, y, rx, ry, c) => {
      for (let i = -ry; i <= ry; i++) {
        const d = Math.round(rx * Math.sqrt(1 - (i * i) / (ry * ry)))
        rect(x - d, y + i, 2 * d + 1, 1, c)
      }
    }
    const rim = '#162d40',
      navy = '#254a59'
    const steel = [rim, '#365d68', '#638e93', '#95b7b3', '#d2dfc9', '#fff8d9']
    const enamel = [rim, '#0e5053', '#187275', '#279693', '#71c8ac', '#dbebb8']
    const brass = ['#502f2b', '#965238', '#bd7042', '#e49a50', '#ffc664', '#ffedaa']
    const ceramic = [rim, '#56777a', '#8b9d96', '#c5c6aa', '#f8e5b0', '#fff3cf']
    const cor = '#d55739',
      butter = '#ffe995',
      cream = '#fff2c9'
    const plate = (x, y, dx, dy, p = steel) => {
      rect(x + 2, y, dx - 4, dy, p[0])
      rect(x, y + 2, dx, dy - 4, p[0])
      rect(x + 1, y + 1, dx - 2, dy - 2, p[1])
      rect(x + 1, y + 1, dx - 3, dy - 3, p[2])
      rect(x + 2, y + 1, dx - 5, dy - 4, p[3])
      rect(x + 2, y + 1, dx - 4, 1, p[4])
      rect(x + 3, y + 1, Math.ceil(dx * 0.26), 1, p[5])
      rect(x + 1, y + 2, 1, dy - 5, p[4])
    }
    const column = (x, y, dx, dy, p = steel) => {
      rect(x, y, dx, dy, p[0])
      rect(x + 1, y, dx - 2, dy, p[1])
      rect(x + 1, y, dx - 3, dy, p[2])
      rect(x + 2, y, Math.round(dx * 0.45), dy, p[3])
      rect(x + 2, y, Math.max(1, Math.floor(dx * 0.2)), dy, p[4])
    }
    const pipe = (x, y, u, v, p = brass) => {
      column(x, y + 2, 6, v - y - 2, p)
      column(u, y + 2, 6, v - y - 2, p)
      rect(x + 2, y, u - x + 2, 6, p[0])
      rect(x + 1, y + 1, u - x + 4, 4, p[2])
      rect(x + 2, y + 1, u - x + 2, 1, p[4])
      rect(x + 5, y + 2, u - x - 3, 1, p[3])
      for (const left of [x, u]) plate(left - 1, y + 8, 8, 6, p)
    }
    const bolt = (x, y, c = steel) => {
      rect(x - 1, y - 1, 3, 3, c[0])
      rect(x - 1, y - 1, 2, 2, c[2])
      rect(x - 1, y - 1, 2, 1, c[5])
    }

    // Violet morning sky, sunlit cloud banks and the two headlands.
    ;[
      '#4c729c',
      '#59749e',
      '#6a88ac',
      '#76a0bb',
      '#88abc0',
      '#99abc1',
      '#adb8bd',
      '#c5c1bc',
      '#d6c3ae',
      '#e6c2ac',
      '#ffc6a5',
      '#ffca97',
      '#ffd694',
      '#ffdf9d',
      '#ffe6aa',
      '#ffe6aa',
      '#ffe6aa',
      '#ffe6aa',
    ].forEach((c, i) => rect(0, i * 4, w, 6, c))
    oval(79, 42, 22, 22, '#ffcb89')
    oval(79, 42, 17, 17, '#ffdf89')
    oval(79, 42, 14, 14, '#fff2b4')
    oval(79, 42, 12, 12, '#fff9d4')
    function cloud(x, y, len, shade, lit) {
      for (let i = 0; i < len; i += 2) {
        const k = i / len
        const depth =
          Math.round(
            Math.sin(Math.PI * k) * (len / 9) * (1 + 0.28 * Math.sin(29 * k) + 0.31 * Math.cos(13 * k))
          ) + rand(2)
        rect(x + i, y - depth, 2, depth + 1, lit)
        if (depth > 2) rect(x + i, y - Math.round(depth * 0.64), 2, Math.round(depth * 0.64) + 1, shade)
      }
      for (let i = 0; i < 7; i++) rect(x + rand(len + 10) - 8, y + rand(4), rand(20) + 4, 1, lit)
    }
    cloud(-8, 24, 74, '#c4cad0', '#ffd6ab')
    cloud(95, 17, 54, '#c4cad0', '#ffe1b4')
    cloud(223, 27, 70, '#d8c9bb', '#ffe2b1')
    cloud(281, 37, 64, '#ffd2ab', cream)
    cloud(14, 46, 58, '#ffd0a0', cream)
    cloud(88, 53, 75, '#fed39c', cream)
    for (const [x, y] of [
      [61, 31],
      [53, 34],
      [72, 21],
      [272, 39],
      [266, 36],
    ]) {
      line(x - 3, y - 1, x, y, navy)
      line(x, y, x + 2, y - 2, navy)
    }
    for (let k = 0; k < 2; k++)
      for (let x = 0; x < w; x += 2) {
        const bump = Math.max(0, 1 - Math.abs(x - 78) / 48)
        const y =
          Math.round(58 + k * 6 + 5 * Math.sin(x * 0.095 + k) + 3 * Math.cos(x * 0.26 + k) + bump * 7) +
          rand(2)
        rect(x, y, 2, 74 - y, k ? '#808e9a' : '#bd9993')
      }
    ;['#9cd4cd', '#7fc6c2', '#53aeaf', '#37999e', '#25838f', '#22677c'].forEach((c, i) =>
      rect(0, 74 + i * 9, w, 10, c)
    )
    rect(0, 74, w, 1, '#ffe6b9')
    for (let i = 0; i < 700; i++) {
      const x = rand(w),
        y = 75 + rand(52)
      rect(
        x,
        y,
        rand(10) + 1,
        1,
        Math.abs(x - 78) < 7 + rand(13)
          ? [butter, '#ffcd79', cream][rand(3)]
          : ['#86cac2', '#bbe3cd', '#5eb4b1', '#4f9ca8'][rand(4)]
      )
    }
    for (const left of [true, false]) {
      for (let i = 0; i < 60; i++) {
        const x = left ? i : w - 1 - i
        const top = Math.round((left ? 64 : 71) + 1.35 * Math.max(0, i - 31) + 1.4 * Math.sin(0.37 * i))
        rect(x, top, 1, 95 - top, '#315869')
        if (rand(3) === 0) rect(x, top + 4, 3, rand(12) + 2, '#466e79')
        if ((i > 47 && left) || (i > 43 && !left)) continue
        rect(x, top, 1, 4, '#2e7066')
        if (rand(2)) rect(x, top - rand(5), 2, 4, '#408369')
        rect(x, top, 1, 1, '#a8b86d')
        if (!(i % 3)) rect(x, 94 + rand(4), rand(7) + 2, 1, '#c4e1c0')
      }
    }
    for (let i = 0; i < 40; i++) {
      const x = 15 + rand(26),
        y = 69 + rand(20)
      rect(x, y, rand(4) + 1, rand(6) + 1, ['#346378', '#315869', '#295065'][rand(3)])
      if (i % 3 === 0) rect(x, y, rand(4) + 1, 1, '#58727b')
    }
    // Brass telescope under a segmented dome, across the bay from the lamp.
    rect(10, 51, 30, 15, navy)
    rect(13, 53, 25, 11, '#94a099')
    rect(27, 53, 12, 11, '#ffd897')
    oval(25, 51, 14, 14, navy)
    oval(25, 51, 13, 12, '#39707d')
    oval(30, 49, 8, 10, '#639193')
    line(26, 38, 30, 52, navy, 3)
    line(27, 38, 35, 53, '#f8c576')
    line(26, 47, 42, 33, navy, 4)
    line(26, 47, 41, 34, '#98a392', 2)
    line(40, 32, 46, 39, navy, 2)
    line(42, 32, 47, 38, '#e79858')
    rect(9, 51, 32, 3, navy)
    rect(10, 54, 29, 1, '#f6d495')
    for (let x = 15; x < 39; x += 6) {
      rect(x, 57, 3, 5, navy)
      rect(x + 1, 57, 2, 3, '#ffc566')
    }
    line(26, 40, 21, 50, navy)
    rect(16, 49, 7, 2, navy)
    rect(11, 55, 3, 8, '#78949a')
    for (let x = 0; x < 54; x += 5) rect(x, 63, 1, 4, navy)
    rect(0, 63, 54, 1, navy)
    rect(0, 66, 54, 2, navy)
    for (let i = 0; i < 29; i++) {
      const half = 4 + Math.floor(i / 12),
        red = (i > 4 && i < 12) || i > 19
      rect(291 - half, 45 + i, half * 2, 1, red ? '#b54b42' : '#99a4a6')
      rect(291 - half, 45 + i, half + 1, 1, red ? '#ec6e44' : '#ffebc7')
    }
    rect(283, 43, 16, 3, navy)
    rect(285, 34, 12, 9, navy)
    rect(287, 36, 8, 6, '#ff9946')
    rect(288, 37, 4, 5, cream)
    rect(283, 34, 16, 1, navy)
    for (let i = 0; i < 6; i++) rect(290 - i, 28 + i, 2 * i + 2, 1, '#a14f43')
    rect(289, 50, 2, 4, navy)
    rect(289, 60, 2, 4, navy)
    rect(290, 23, 1, 7, navy)
    rect(290, 24, 6, 2, cor)
    for (let x = 266; x < 320; x += 5) rect(x, 71, 1, 4, navy)
    rect(266, 71, 54, 1, navy)
    rect(266, 75, 54, 2, navy)
    rect(71, 79, 1, 10, navy)
    for (let i = 0; i < 8; i++) rect(70 - Math.floor(0.63 * i), 80 + i, Math.floor(0.63 * i) + 1, 1, cream)
    rect(65, 89, 13, 1, rim)
    rect(67, 90, 9, 1, navy)
    rect(72, 92, 14, 1, cream)

    // Window frame and clockwork on the workbench.
    for (let x = 0; x < 320; x++) {
      const t = x / 320
      const y = 1 + Math.round(7 * Math.sin(Math.PI * t) + 12 * Math.abs(Math.sin(2 * Math.PI * t)))
      rect(x, y, 1, 1, navy)
    }
    for (const x of [0, 310]) {
      column(x, 0, 10, 131)
      for (const y of [33, 83, 116]) plate(x - 1, y, 12, 7)
      plate(x - 3, 3, 16, 18, enamel)
    }
    rect(0, 0, w, 4, rim)
    rect(0, 4, w, 2, '#446875')
    for (const x of [18, 301]) {
      rect(x, 7, 2, 8, navy)
      plate(x - 4, 14, 10, 9, brass)
      rect(x - 2, 16, 6, 5, cream)
      rect(x, 16, 1, 5, '#ffb766')
      rect(x - 5, 13, 12, 2, rim)
    }
    for (const [x, y, dir] of [
      [8, 31, 1],
      [312, 52, -1],
      [6, 81, 1],
      [308, 67, -1],
    ]) {
      line(x, y, x + dir * 3, y + 14, '#214044')
      for (let i = 0; i < 8; i++) {
        const a = x + dir * (i % 2 === 0 ? 1 : 5) + rand(4),
          b = y + 2 * i
        const len = rand(4) + 3
        rect(a, b, len, 3, '#164149')
        rect(a + 1, b + 2, 2, 3, '#164149')
        rect(a + 1, b, len - 2, 3, ['#287568', '#43915d'][rand(2)])
        rect(a + 1, b + 1, 2, 1, '#9abf69')
        if (i === 3) rect(a + 2, b + 1, 2, 2, cor)
      }
    }
    rect(0, 126, w, 30, '#855244')
    rect(0, 126, w, 2, rim)
    for (let i = 0; i < 4; i++) {
      const y = 128 + 7 * i
      rect(0, y, w, 6, '#b77850')
      rect(0, y, w, 1, '#dea264')
      for (let j = 0; j < 18; j++)
        rect(rand(w), y + rand(4) + 1, rand(12) + 3, 1, ['#975d43', '#d88d50'][rand(2)])
    }
    for (const x of [0, 303]) {
      column(x, 96, 18, 37, enamel)
      for (const y of [95, 128]) plate(x - 2, y, 22, 7, brass)
    }
    rect(0, 153, w, 3, rim)
    rect(0, 151, w, 2, '#e2a663')
    rect(8, 139, 301, 8, '#643e38')
    // Paired water jackets, compressor drive and vertical pressure rails.
    pipe(82, 55, 116, 133)
    pipe(92, 47, 113, 134, steel)
    pipe(202, 49, 229, 131)
    pipe(226, 72, 259, 130, steel)
    pipe(41, 102, 98, 139)
    pipe(213, 95, 287, 134)
    for (const x of [97, 209]) {
      column(x, 21, 14, 111, enamel)
      column(x + 4, 32, 6, 90, brass)
      for (const y of [28, 60, 87, 113]) {
        plate(x - 1, y, 16, 7, steel)
        bolt(x + 6, y + 3)
      }
      plate(x, 16, 14, 11, brass)
      plate(x + 3, 11, 8, 7, steel)
    }
    plate(109, 22, 102, 109, steel)
    plate(119, 25, 82, 101, ceramic)
    rect(117, 27, 86, 97, rim)
    rect(119, 28, 82, 94, '#719296')
    rect(120, 30, 80, 91, '#c5dbd2')
    rect(130, 30, 59, 91, '#f5efce')
    plate(137, 6, 46, 15, steel)
    plate(130, 10, 60, 13, brass)
    plate(103, 16, 114, 14, enamel)
    for (const x of [104, 175]) {
      rect(x + 4, 25, 36, 1, navy)
      rect(x + 1, 19, 37, 1, '#277976')
      rect(x + 3, 26, 36, 1, '#61b8a2')
    }
    plate(148, 12, 24, 21, steel)
    plate(152, 14, 16, 14, brass)
    for (const x of [110, 123, 137, 183, 197, 210]) bolt(x, 22)
    for (const x of [111, 204]) {
      column(x, 32, 5, 86)
      for (let i = 0; i < 7; i++) rect(x, 36 + 14 * i, 5, 2, rim)
    }
    for (const x of [96, 206]) {
      plate(x, 94, 18, 28, enamel)
      plate(x + 4, 100, 10, 15, brass)
      bolt(x + 9, 97)
      bolt(x + 9, 118)
    }
    plate(96, 121, 128, 18, enamel)
    plate(91, 135, 138, 11, steel)
    for (const x of [96, 216]) plate(x, 141, 8, 7, brass)
    for (const x of [102, 116, 205, 218]) bolt(x, 129)
    for (let i = 0; i < 5; i++) {
      rect(122 + 3 * i, 127, 2, 5, rim)
      rect(181 + 3 * i, 127, 2, 5, rim)
    }
    for (let x = 103; x <= 216; x += 6) {
      rect(x, 139, 4, 2, steel[1])
      rect(x, 138, 3, 1, steel[4])
    }
    plate(137, 122, 44, 19, brass)
    rect(140, 125, 38, 12, rim)

    // Round optical receiver on the left. The terminal on the right
    // has two indicators for the forward and reverse reaction rates.
    plate(13, 105, 68, 39, enamel)
    plate(17, 109, 59, 29, ceramic)
    plate(50, 111, 24, 13, steel)
    rect(53, 114, 18, 6, rim)
    for (let x = 54; x < 72; x += 4) rect(x, 115, 2, 4, '#83dda5')
    for (const x of [55, 67]) {
      oval(x, 130, 4, 4, rim)
      oval(x - 1, 129, 3, 3, brass[3])
      rect(x - 1, 127, 2, 2, cream)
    }
    for (const [i, c] of [rim, steel[1], brass[4], brass[2], rim, steel[4]].entries())
      oval(33, 120, 18 - i, 18 - i, c)
    for (const x of [19, 75]) bolt(x, 140)
    plate(242, 100, 65, 46, steel)
    plate(246, 94, 58, 48, enamel)
    plate(250, 98, 50, 34, ceramic)
    rect(253, 101, 44, 27, rim)
    for (let y = 105; y < 126; y += 5) rect(254, y, 42, 1, '#244557')
    for (let x = 259; x < 297; x += 5) rect(x, 102, 1, 25, '#244557')
    for (const x of [255, 262, 269]) plate(x, 134, 5, 5, steel)
    rect(281, 135, 14, 3, rim)
    // Pipe clamps, isolation wheel and cable run.
    oval(86, 86, 11, 11, rim)
    oval(86, 86, 10, 10, cor)
    oval(86, 86, 8, 8, '#773638')
    oval(86, 86, 7, 7, navy)
    line(85, 78, 85, 93, cor, 2)
    line(78, 85, 93, 85, cor, 2)
    bolt(86, 86, brass)
    for (let i = 0; i < 79; i++) {
      const y = Math.round(136 + 11 * Math.sin((i * Math.PI) / 79))
      rect(199 + i, y, 1, 3, rim)
      rect(199 + i, y, 1, 1, navy)
    }
    for (const [i, c] of [rim, steel[1], brass[4], brass[2], rim, cream].entries())
      oval(235, 66, 15 - i, 15 - i, c)
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * (0.8 + i * 0.175)
      rect(235 + 8 * Math.cos(a), 66 + 8 * Math.sin(a), 1, 2, i > 6 ? cor : navy)
    }
    // Group the visible pixel runs by color. No external images or IDs.
    const colors = new Map()
    dots.forEach((row, y) => {
      for (let x = 0; x < w; ) {
        const c = row[x]
        if (!c) {
          x++
          continue
        }
        let stop = x + 1
        while (stop < w && row[stop] === c) stop++
        let end = y + 1
        for (; end < h; end++) {
          let i = x
          while (i < stop && dots[end][i] === c) i++
          if (i !== stop) break
          dots[end].fill(null, x, stop)
        }
        colors.set(c, (colors.get(c) || '') + `M${x} ${y}H${stop}V${end}H${x}Z`)
        x = stop
      }
    })
    towerBackdrop = islandInk.crisp([...colors].map(([c, path]) => islandInk.f(path, c)).join(''))
    return towerBackdrop
  }

  function rig(state, phase = 0, draggable = false) {
    const { r, t, o, l, crisp, chip, f, rep } = islandInk
    const { a, b, volume, forward, reverse } = state
    const ink = '#142f3d',
      light = '#fff8dd',
      mint = '#8cf4b6',
      orange = '#ffb965'
    const active = forward > 0 && Math.abs(forward - reverse) < 1e-8
    const color = gas(a),
      y = 120 - 14 * volume,
      needle = Math.PI * (0.8 + (1.4 * (a + b)) / 0.06)
    // A two-way handle appears when the piston is unlocked.
    const grip = draggable
      ? chip(152, y - 13, 16, 18, ink, 2) +
        r(154, y - 5, 12, 2, orange) +
        rep(
          4,
          (i) =>
            r(159 - i, y - 11 + i, 2 + 2 * i, 1, volume < 6 ? mint : '#547673') +
            r(159 - i, y + 2 - i, 2 + 2 * i, 1, volume > 2 ? mint : '#547673')
        )
      : ''
    const width = 36 / Math.max(2, forward, reverse)
    const indicator = (v, start, y, dir, c) => {
      const len = width * v
      if (len < 1) return ''
      const right = start + dir * len
      const back = right - 6 * dir
      return len < 7
        ? r(Math.min(start, right), y - 2, len, 4, c)
        : r(Math.min(start, back), y - 2, len - 6, 4, c) +
            f(`M${back} ${y - 5}L${right} ${y}L${back} ${y + 5}Z`, c)
    }
    return (
      crisp(
        r(120, y, 80, 120 - y, color) +
          r(120, y, 80, 2, '#40193a55') +
          r(120, y, 6, 120 - y, '#572b2645') +
          r(135, y, 11, 120 - y, '#ffd7711c') +
          r(134, y, 5, 120 - y, '#fff58818') +
          r(176, y, 12, 120 - y, '#42072618') +
          r(120, 116, 80, 4, '#42072130') +
          r(188, y, 12, 120 - y, '#56262435') +
          r(197, y, 3, 120 - y, '#572b2675') +
          r(120, y - 8, 80, 8, ink) +
          r(121, y - 7, 78, 4, '#718986') +
          r(124, y - 7, 73, 1, '#fff6c0') +
          r(133, y - 3, 54, 2, '#cc8247') +
          r(153, 29, 14, y - 37, ink) +
          r(154, 29, 12, y - 37, '#aa5636') +
          r(154, 29, 9, y - 37, '#db8c40') +
          r(156, 29, 3, y - 37, '#ffe596') +
          r(122, 30, 1, 87, '#e5ffeab8') +
          r(126, 36, 2, 60, '#fffcdb87') +
          r(126, 99, 2, 9, '#fffcdb87') +
          r(130, 37, 4, 34, '#fffcdb55') +
          r(130, 76, 4, 24, '#fffde636') +
          r(130, 110, 4, 5, '#fffde656') +
          r(149, 31, 23, 1, '#ffffef99') +
          r(189, 32, 1, 85, '#ffffdc77') +
          r(194, 34, 2, 81, '#fffcdb88') +
          rep(13, (i) => r(199 - (i % 2 ? 4 : 8), 36 + 7 * i, i % 2 ? 4 : 8, 1, ink)) +
          r(113, 104, 7, 6, ink) +
          r(200, 104, 7, 6, ink) +
          r(114, 106, 5, 2, light) +
          r(201, 106, 5, 2, orange) +
          r(120, 104, 80, 6, '#ffb65144') +
          r(120, 106, 80, 2, '#fff07944') +
          r(120, 107, 80, 1, '#fff4b68c') +
          r(121 + Math.floor(phase * 73), 106, 5, 2, '#fffabd96') +
          grip +
          chip(282, 135, 12, 3, active ? mint : orange, 1) +
          indicator(forward, 257, 109, 1, orange) +
          indicator(reverse, 293, 120, -1, mint)
      ) +
      t(159, 135, volume.toFixed(1) + ' L', light, 11.2, 'middle', 700) +
      crisp(
        o(33, 120, 12, color, ink, 1) +
          r(26, 113, 4, 2, '#fff4bd99') +
          r(24, 115, 2, 5, '#fff4bd99') +
          r(38, 125, 3, 1, '#fff4bd99') +
          l(235, 66, 235 + 8 * Math.cos(needle), 66 + 8 * Math.sin(needle), '#963833', 1.6) +
          r(234, 65, 3, 3, ink)
      )
    )
  }
  const tower = (state) =>
    figure(
      '海湾观测站的恒温反应塔。活塞下是密闭气室，横向光束穿过红棕色混合气体。',
      observatory() + `<g data-eq-part="rig">${rig(state)}</g>`,
      156
    )

  const fullTick = 61,
    crossTick = 21
  const timeOf = (tick) => (tick === fullTick ? Infinity : tick === crossTick ? crossing : tick / 10)
  const timeLabel = (t) => (t === Infinity ? '充分久' : t === crossing ? '浓度交点' : t.toFixed(1) + ' τ')
  const xPlot = (time) => (time === Infinity ? 290 : 28 + (207 * time) / endTime)
  const yPlot = (value, rates) => 119 - (84 * value) / (rates ? 24 : 40)
  const values = (s, rates) => (rates ? [s.forward, s.reverse] : [s.a * 1000, s.b * 1000])

  function cursor(time, rates) {
    const { l, o, r, ink, teal, rust } = islandInk
    const x = xPlot(time)
    const [a, b] = values(sample(chamber, time), rates).map((z) => yPlot(z, rates))
    return (
      l(x, 30, x, 119, ink, 1.3, '2 3') +
      r(x - 5, b - 5, 10, 10, teal) +
      r(x - 3.2, b - 3.2, 6.4, 6.4, '#fffdf3') +
      o(x, a, 3.4, rust, '#fffdf3', 0.9)
    )
  }
  // The last reading is a limit. It sits on a separate piece of the axis,
  // never at a finite time chosen by rounding two almost-equal rates.
  function traces(time, rates = false) {
    const { r, t, arrow, curve, l, teal, rust, line, ink, gray, rep } = islandInk
    const title = rates
      ? '四升气室中正、逆反应速率随模拟时间的变化，均用四氧化二氮表示。'
      : '四升气室内二氧化氮浓度下降，四氧化二氮浓度上升，两条浓度曲线相交后分开，末段逐渐趋于水平。'
    const max = rates ? 24 : 40
    const left = rates ? '正向' : 'NO₂',
      right = rates ? '逆向' : 'N₂O₄'
    const axis =
      t(7, 17, rates ? '速率 / [mmol/(L·τ)]' : '浓度 / (mmol/L)', ink, 13, 'start') +
      l(171, 12, 190, 12, rust, 2.5) +
      t(195, 17, left, rust, 13, 'start') +
      l(245, 12, 264, 12, teal, 2.5, '5 4') +
      t(270, 17, right, teal, 13, 'start') +
      r(268, 28, 43, 92, '#e4f1e9') +
      rep(5, (i) => {
        const v = (max * i) / 4,
          y = yPlot(v, rates)
        return (
          (i ? l(28, y, 243, y, line, 1) + l(267, y, 311, y, '#d3e6db', 1) : '') +
          t(21, y + 4, String(v), gray, 13, 'end')
        )
      }) +
      rep(4, (i) => {
        const x = xPlot(i * 2)
        return l(x, 119, x, 123, ink, 1.2) + t(x, 139, String(i * 2), gray, 13)
      }) +
      t(137, 155, '时间 / τ', gray, 13) +
      t(290, 139, '充分久', gray, 13) +
      arrow(28, 119, 28, 24, ink, 1.3, 6) +
      l(28, 119, 247, 119, ink, 1.3) +
      rep(2, (i) => l(246 + i * 5, 123, 250 + i * 5, 115, ink, 1.2)) +
      arrow(254, 119, 315, 119, ink, 1.3, 6)
    const curves = [rust, teal]
      .map((color, i) => {
        const y = (v) => yPlot(values(v, rates)[i], rates)
        const limit = y(balanced)
        const dash = i ? '5 4' : 'none'
        return (
          curve((time) => [xPlot(time), y(sample(chamber, time))], 0, endTime, color, 2.2, 128, dash) +
          l(270, limit, 310, limit, color, 2.2, dash)
        )
      })
      .join('')
    return figure(title, axis + curves + `<g data-eq-part="cursor">${cursor(time, rates)}</g>`, 162)
  }

  function report(volume, finished) {
    const rows = [balanced, sample(volume, 0, true), finished ? sample(volume, Infinity, true) : null]
    return String.raw`<table class="eq-log"><caption>三次读数 · 光程相同</caption>
      <thead><tr><th scope="col">$\ce{NO2}$</th>
        ${['原平衡', '调节瞬间', '新平衡'].map((name, i) => `<th scope="col"><span class="eq-chip" aria-hidden="true" style="background:${rows[i] ? gas(rows[i].a) : 'transparent'}"></span>${name}</th>`).join('')}
      </tr></thead><tbody>
      ${[
        ['体积 / L', (s) => s.volume.toFixed(1)],
        ['量 / mmol', (s) => (1000 * s.a * s.volume).toFixed(2)],
        ['浓度 / (mmol/L)', (s) => (1000 * s.a).toFixed(2)],
        ['转化率 / %', (s) => s.alpha.toFixed(2)],
      ]
        .map(
          ([label, fmt]) =>
            `<tr><th scope="row">${label}</th>${rows.map((s) => `<td>${s ? fmt(s) : '—'}</td>`).join('')}</tr>`
        )
        .join('')}
      </tbody></table>`
  }

  // Same 2:3 ratio as the original sample. This is a pair of illustrative
  // events, not a claim that two individual molecular collisions synchronize.
  function exchange() {
    const { ball, t, l, arrow, rep, r, ink, brick, teal } = islandInk
    const pair = (x, y, joined) => {
      const dx = joined ? 7 : 17
      return (
        (joined ? l(x - dx, y, x + dx, y, ink, 3) : '') +
        [-1, 1]
          .map((dir) => {
            const n = x + dir * dx
            return (
              [-1, 1]
                .map(
                  (sign) =>
                    l(n, y, n + 4 * dir, y + 9 * sign, ink, 2) + ball(n + 4 * dir, y + 9 * sign, 4, 'clay')
                )
                .join('') + ball(n, y, 5, 'azure')
            )
          })
          .join('')
      )
    }
    const row = (y, after) =>
      t(17, y + 5, after ? '后' : '前', ink, 14) + rep(4, (i) => pair(66 + 65 * i, y, i !== (after ? 1 : 0)))
    return figure(
      '原平衡分子交换示意。左边两个二氧化氮分子结合，右邻一个四氧化二氮分子分解。前后均为两个二氧化氮、三个四氧化二氮，数量相同，分子不同。',
      r(36, 24, 60, 103, '#f9e7ce') +
        r(101, 24, 60, 103, '#d5efe4') +
        t(160, 16, '4.0 L 平衡时 · 正逆各取一次', ink, 14) +
        row(44, false) +
        row(107, true) +
        arrow(47, 64, 47, 87, brick, 2) +
        t(72, 80, '结合', brick, 13) +
        arrow(112, 64, 112, 87, teal, 2) +
        t(137, 80, '分解', teal, 13) +
        t(230, 80, '其余未变', ink, 13) +
        t(160, 150, '两种分子各自的总数不变，事件不必同步', ink, 13),
      162
    )
  }

  const clues = [
    [
      '气室恒温、恒容。先找两条浓度曲线都变平的区域。',
      '在交点处，两种气体浓度相等。再看看此时生成和分解的速率相等吗？',
      String.raw`取样标准是 $v_{\text{正}}=v_{\text{逆}}>0$。拖到“充分久”，用同一种物质比较两个方向的速率。`,
    ],
    [
      '缩小体积，两个浓度都会升高。分母中的浓度要平方，试着让浓度商小于平衡常数。',
      String.raw`调节瞬间两种气体的量来不及变。设原体积 $V_0=4.0\ \mathrm{L}$，此时 $Q_c/K_c=V/V_0$，比值小于 1 时净反应向右。目标是让原有 $160\ \mathrm{mmol}$ 的 $\ce{NO2}$ 只剩五分之一。`,
      String.raw`目标平衡时 $\ce{NO2}$ 剩 $32\ \mathrm{mmol}$，$\ce{N2O4}$ 有 $64\ \mathrm{mmol}$。同温下 $K_c=V n(\ce{N2O4})/n^2(\ce{NO2})$ 不变，故 $V=4.0\times(32/40)^2\times60/64$，单位为升。`,
    ],
  ]

  function mount(root, ctx) {
    const saved = ctx.saved || {}
    const valid = (n, low, high, fallback) => (Number.isInteger(n) && n >= low && n <= high ? n : fallback)
    let stage = valid(saved.stage, 1, 2, ctx.done ? 2 : 1)
    let tick = valid(saved.tick, 0, fullTick, 0)
    let volume = valid(saved.knob, 0, 20, ctx.done ? 2 : 10) / 5 + 2
    const hints = [valid(saved.h1, 0, 3, 0), valid(saved.h2, 0, 3, 0)]
    let assisted = saved.assisted === true || hints.some(Boolean)
    let rates = saved.rates === true,
      completed = ctx.done && saved.finished === true
    let prediction = valid(saved.pick, -1, 2, ctx.done && saved.stage == null ? 0 : -1)
    let finished =
      stage === 2 && prediction >= 0 && (saved.finished === true || (ctx.done && saved.stage == null))
    if (stage === 1) prediction = -1
    else if (finished) tick = fullTick
    else if (prediction < 0 || tick === fullTick) tick = 0
    let microscopic = stage === 1 && saved.microscopic === true && tick === fullTick
    let running = false,
      frame = 0,
      disposed = false,
      dragId = null
    const controller = new AbortController()
    const listen = (el, event, fn) => el.addEventListener(event, fn, { signal: controller.signal })
    const still = () =>
      ctx.reduced ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.body.classList.contains('still')
    const live = () => !disposed && ctx.active() && root.isConnected
    const part = (id) => root.querySelector(`[data-eq-part="${id}"]`)
    const action = (id) => root.querySelector(`[data-eq-act="${id}"]`)
    const btn = (id, txt, cl = '', attr = '') =>
      `<button type="button" class="${cl}" data-eq-act="${id}" ${attr}>${txt}</button>`
    const save = () =>
      ctx.save({
        stage,
        tick,
        knob: Math.round((volume - 2) * 5),
        h1: hints[0],
        h2: hints[1],
        rates,
        pick: prediction,
        finished,
        assisted,
        microscopic,
      })
    const mode = () => (stage === 1 ? 'sample' : 'adjust')
    const current = () =>
      stage === 1 ? sample(chamber, timeOf(tick)) : sample(volume, finished ? Infinity : timeOf(tick), true)
    const direction = () => (volume < chamber ? 0 : volume > chamber ? 2 : 1)
    const correct = () => prediction === direction()
    const onTarget = () => Math.abs(current().alpha - 80) < 1e-8
    const names = ['正向', '不移动', '逆向']

    const helpLabel = (count) =>
      ['要点提示', '再给一步', stage === 1 ? '看判据' : '看列式', '收起提示'][count]
    function help() {
      const count = hints[stage - 1]
      const next = helpLabel(count)
      return `<div class="eq-clues">
        ${btn('clue', next, 'eq-plain', `aria-expanded="${count > 0}"`)}
        ${stage === 1 ? '' : btn('restart', '重新取样', 'eq-plain')}
        <div data-eq-part="clue" role="status">${count ? clues[stage - 1][count - 1] : ''}</div></div>`
    }
    const views = { concentration: '浓度曲线', rate: '速率曲线', micro: '平衡微观' }
    function tracesBox() {
      return `<div class="eq-plot" data-eq-part="plot"></div>
        <div class="eq-views" role="group" aria-label="观测方式">
          ${Object.entries(views)
            .map(([name, label]) => btn(name, label))
            .join('')}
        </div>`
    }
    function showPlot(view) {
      microscopic = view === 'micro'
      rates = view === 'rate'
      if (microscopic) {
        stop()
        tick = fullTick
        status()
      }
      const plot = part('plot')
      plot.dataset.tracing = !microscopic
      plot.innerHTML = microscopic ? exchange() : traces(timeOf(tick), rates)
      Object.keys(views).forEach((id) => action(id).setAttribute('aria-pressed', view === id))
    }
    function meters() {
      return String.raw`<div class="eq-meters">
        <div><span>$c(\ce{NO2})$</span><b data-eq-part="a"></b></div>
        <div><span>$c(\ce{N2O4})$</span><b data-eq-part="b"></b></div>
        <div><span>正向速率</span><b data-eq-part="fwd"></b></div>
        <div><span>逆向速率</span><b data-eq-part="rev"></b></div>
      </div>
      <p class="eq-detail">浓度用 $\mathrm{mmol/L}$。速率都按 $\ce{N2O4}$ 计，单位为 $\mathrm{mmol/(L\cdot \tau)}$，$\tau$ 是模拟时间单位。</p>`
    }
    function sampling() {
      return String.raw`<div class="eq-heading eq-step"><strong>读取平衡样本</strong><span>1 / 2</span></div>
        <p class="eq-brief">生成 $\ce{N2O4}$ 是正向，分解是逆向。气室固定在 $4.0\ \mathrm{L}$，拖动时间轴比较速率。</p>
        ${meters()}
        <label class="eq-heading"><span>取样时刻</span><b data-eq-part="time"></b>
          <input type="range" data-eq-part="time-slider" aria-label="取样时刻" min="0" max="${fullTick}" step="1" value="${tick}">
        </label>
        <div class="eq-row">${btn('play', '播放')}${btn('cross', '浓度交点')}${btn('end', '跳至末段')}</div>
        ${btn('capture', '记录平衡样本', 'eq-main')}`
    }
    function adjust() {
      return String.raw`<div class="eq-heading eq-step"><strong>校准转化率</strong><span>2 / 2</span></div>
        <p class="eq-brief">转化率表示起始的 $\ce{NO2}$ 有多大比例已转化。拖动活塞或滑杆，每次从 $4.0\ \mathrm L$ 的原平衡出发，试着达到 $80\%$。</p>
        <div class="eq-knob">
          <div class="eq-heading"><span>气室体积</span><b data-eq-part="volume"></b></div>
          <div class="eq-row">
            ${btn('less', '−', '', 'aria-label="缩小体积 0.2 升"')}
            <input data-eq-part="volume-slider" aria-label="气室体积" type="range" min="2" max="6" step="0.2" value="${volume}">
            ${btn('more', '＋', '', 'aria-label="增大体积 0.2 升"')}
          </div>
        </div>
        <div class="eq-heading eq-ratio"><span>调节瞬间 $Q_c/K_c$</span><b data-eq-part="ratio"></b></div>
        <p class="eq-detail">将此刻的浓度代入 $\dfrac{c(\ce{N2O4})}{c^2(\ce{NO2})}$，得到浓度商 $Q_c$。代入同温平衡浓度就得到 $K_c$。</p>
        <div class="eq-heading"><strong>选平衡移动方向，启动复测</strong></div>
        <div class="eq-row" role="group" aria-label="预测调节后平衡移动的方向">
          ${names.map((name, i) => btn('pick' + i, name, '', `aria-pressed="${prediction === i}"`)).join('')}
        </div>
        <div class="eq-run" data-eq-part="running" hidden>
          <span>转化率 <b data-eq-part="alpha"></b></span>
          ${btn('pause', '暂停', 'eq-plain')}${btn('skip', '跳过动画', 'eq-plain')}
        </div>`
    }
    function build() {
      root.innerHTML = String.raw`<div class="q-equilibrium">
        <div class="eq-grid" data-eq-stage="${mode()}">
          <div class="eq-station">
            <div class="eq-visual" data-eq-part="visual">${tower(current())}</div>
            <div class="eq-chem">${reaction}</div>
            <div data-eq-part="record">${stage === 1 ? tracesBox() : report(volume, finished)}</div>
          </div>
          <section class="eq-controls" aria-label="反应塔控制台">
            ${stage === 1 ? sampling() : adjust()}
            <div role="status" data-eq-part="status" class="eq-status"></div>
            ${help()}
          </section>
        </div>
        <details class="eq-notes"><summary>仪表怎么读 · 模拟条件</summary>
          <p>只考虑这一种可逆反应，体系密闭，温度恒定。气体按理想气体处理，忽略凝结。读数按显示位数四舍五入，计算用未舍入值。“充分久”表示模型的平衡极限。</p>
          <p>红棕色来自 $\ce{NO2}$，$\ce{N2O4}$ 无色。光束横穿气室，活塞升降不改变光程。颜色只表示深浅趋势。圆表指针随总压偏转，右屏两箭头按同一时刻的正、逆速率之比绘制。</p>
          <p>本模拟给定 $v_{\text{正}}=k_+c^2(\ce{NO2})$、$v_{\text{逆}}=k_-c(\ce{N2O4})$。一般反应的速率式需实验确定，不能直接照抄方程式的计量数。含氮氧化物的气体有毒，仅做虚拟操作。</p>
        </details>
      </div>`
      if (stage === 1) showPlot(microscopic ? 'micro' : rates ? 'rate' : 'concentration')
      else {
        playback(prediction >= 0 && !finished)
        part('visual')
          .querySelector('svg')
          .insertAdjacentHTML(
            'beforeend',
            '<rect data-eq-part="piston" aria-hidden="true" x="112" y="23" width="96" height="99" fill="transparent"/>'
          )
      }
      update()
      if (finished) verdict()
    }
    function status(text = '', tone = '') {
      const el = part('status')
      el.dataset.tone = tone
      el.innerHTML = text
    }
    function readout(id, value) {
      const el = part(id)
      if (el.textContent !== value) el.textContent = value
    }
    function update() {
      const s = current(),
        time = timeOf(tick)
      part('rig').innerHTML = rig(s, running ? (tick % 20) / 20 : 0, stage === 2)
      if (stage === 1) {
        const stamp = timeLabel(time)
        const slider = part('time-slider')
        slider.value = tick
        slider.setAttribute(
          'aria-valuetext',
          `${stamp}，正向速率 ${s.forward.toFixed(2)}，逆向速率 ${s.reverse.toFixed(2)}`
        )
        readout('time', stamp)
        readout('a', (1000 * s.a).toFixed(2))
        readout('b', (1000 * s.b).toFixed(2))
        readout('fwd', s.forward.toFixed(2))
        readout('rev', s.reverse.toFixed(2))
        if (microscopic && tick !== fullTick) showPlot('concentration')
        if (!microscopic) part('cursor').innerHTML = cursor(time, rates)
        action('play').textContent = running
          ? '暂停'
          : still()
            ? '看起点'
            : tick === fullTick
              ? '重播'
              : '播放'
        action('end').textContent = running ? '跳过动画' : '跳至末段'
      } else {
        const value = volume.toFixed(1) + ' L'
        readout('volume', value)
        readout('ratio', sample(volume, 0, true).ratio.toFixed(2))
        readout('alpha', s.alpha.toFixed(2) + '%')
        const slider = part('volume-slider')
        slider.value = volume
        slider.setAttribute(
          'aria-valuetext',
          value + '，调节瞬间浓度商与平衡常数之比为 ' + part('ratio').textContent
        )
        action('less').disabled = volume <= 2
        action('more').disabled = volume >= 6
      }
    }

    function verdict() {
      const instant = sample(volume, 0, true)
      const ratio = instant.ratio.toFixed(2)
      const why = [
        String.raw`调节瞬间 $Q_c/K_c=${ratio}\lt 1$。正向净生成 $\ce{N2O4}$，$Q_c$ 随之增大，直至等于 $K_c$。`,
        String.raw`体积没变，$Q_c=K_c$，平衡不移动。`,
        String.raw`调节瞬间 $Q_c/K_c=${ratio}\gt 1$。逆向净消耗 $\ce{N2O4}$，$Q_c$ 随之减小，直至等于 $K_c$。`,
      ][direction()]
      const result = `新平衡转化率为 <b>${current().alpha.toFixed(2)}%</b>。`
      if (!correct()) status(`<b>再判一次方向。</b>${why}${result}可在这一档重新选择。`, 'retry')
      else if (!onTarget())
        status(
          `<b>方向正确。</b>${why}${result}${current().alpha > 80 ? '转化过多，稍微增大体积。' : '还差一些，试着缩小体积。'}`
        )
      else
        status(
          String.raw`<b>监测仪校准完成。</b>${why}${result}$\ce{NO2}$ 从 $160$ 减至 $32\ \mathrm{mmol}$，余量正好是起始量的五分之一。`,
          'ok'
        )
    }
    function stop() {
      cancelAnimationFrame(frame)
      running = false
    }
    function playback(paused = false) {
      if (stage === 1) return
      const inTest = running || paused
      part('running').hidden = !inTest
      action('pause').textContent = paused ? '继续' : '暂停'
      names.forEach((_, i) => {
        action('pick' + i).disabled = inTest
        action('pick' + i).setAttribute('aria-pressed', prediction === i)
      })
    }
    function finish() {
      stop()
      tick = fullTick
      if (stage === 2) {
        finished = true
        playback()
        part('record').innerHTML = report(volume, true)
        verdict()
      }
      update()
      save()
      if (stage === 1) return
      if (correct() && onTarget()) {
        ctx.sound('finish')
        if (!completed) {
          completed = true
          ctx.complete(
            '记录了正逆速率相等的样本，把体积调到 2.4 L，正确预判反应正向进行，使二氧化氮平衡转化率达到 80%。',
            assisted
          )
        }
      } else ctx.sound(correct() ? 'good' : 'bad')
    }
    function pause() {
      if (!running) return
      stop()
      playback(true)
      update()
      save()
    }
    function play() {
      if (still() || (stage === 2 && volume === chamber)) {
        finish()
        return
      }
      running = true
      playback()
      update()
      let startTime
      const startTick = tick
      const run = (now) => {
        if (!live() || !running) {
          stop()
          return
        }
        if (document.hidden) {
          pause()
          return
        }
        if (still()) {
          finish()
          return
        }
        startTime ??= now
        const next = startTick + Math.floor((now - startTime) / (stage === 1 ? 75 : 30))
        if (next >= fullTick) {
          finish()
          return
        }
        if (tick !== next) {
          tick = next
          update()
        }
        frame = requestAnimationFrame(run)
      }
      ctx.sound('start')
      frame = requestAnimationFrame(run)
    }

    function focusControl(id) {
      const input = part(id)
      input.focus({ preventScroll: true })
      const rect = input.getBoundingClientRect()
      if (rect.top < 40 || rect.bottom > window.innerHeight - 10)
        input.scrollIntoView({ block: 'center', behavior: 'instant' })
    }
    function capture() {
      pause()
      const s = current()
      if (s.reverse <= 0 || Math.abs(s.forward - s.reverse) > 1e-8) {
        const reason =
          tick === crossTick
            ? '两种浓度相等，正向速率仍大于逆向。'
            : tick === 0
              ? '起始时没有四氧化二氮，逆向速率为零。'
              : '正向生成得更快，两种浓度仍在变化。'
        status(`<b>这帧还未平衡。</b>${reason}移动时间轴，再比一比两种速率。`, 'retry')
        ctx.sound('bad')
        return
      }
      stage = 2
      microscopic = false
      tick = 0
      volume = chamber
      prediction = -1
      finished = false
      ctx.sound('good')
      save()
      build()
      status(String.raw`样本已记录。正逆速率均为 $1.50\ \mathrm{mmol/(L\cdot\tau)}$，两方向都在反应。`, 'ok')
      focusControl('volume-slider')
    }
    function move(t) {
      stop()
      tick = t
      status()
      update()
    }
    function setVolume(v) {
      stop()
      tick = 0
      volume = Math.min(6, Math.max(2, Math.round(v * 5) / 5))
      finished = false
      prediction = -1
      playback()
      status()
      update()
      part('record').innerHTML = report(volume, false)
    }
    function choose(i) {
      prediction = i
      finished = false
      tick = 0
      status()
      part('record').innerHTML = report(volume, false)
      play()
      if (running) save()
    }
    function click(event) {
      const el = event.target.closest('button[data-eq-act]')
      if (!el || !root.contains(el) || !live() || el.disabled) return
      const name = el.dataset.eqAct
      if (name === 'capture') {
        capture()
        return
      }
      if (name.startsWith('pick')) {
        choose(Number(name.slice(-1)))
        return
      }
      ctx.sound('tap')
      switch (name) {
        case 'play':
          if (running) pause()
          else if (still()) move(0)
          else {
            if (tick === fullTick) tick = 0
            status()
            play()
          }
          break
        case 'pause':
          if (running) pause()
          else play()
          break
        case 'skip':
          finish()
          break
        case 'cross':
          move(crossTick)
          break
        case 'end':
          move(fullTick)
          break
        case 'rate':
        case 'micro':
        case 'concentration':
          showPlot(name)
          update()
          break
        case 'more':
          setVolume(volume + 0.2)
          break
        case 'less':
          setVolume(volume - 0.2)
          break
        case 'clue': {
          assisted = true
          const n = (hints[stage - 1] = (hints[stage - 1] + 1) % 4)
          part('clue').innerHTML = n ? clues[stage - 1][n - 1] : ''
          el.textContent = helpLabel(n)
          el.setAttribute('aria-expanded', n > 0)
          break
        }
        case 'restart':
          stop()
          if (ctx.done) {
            hints.fill(0)
            assisted = false
            completed = false
          }
          stage = 1
          tick = 0
          finished = false
          prediction = -1
          build()
          focusControl('time-slider')
          break
      }
      save()
    }

    // Direct manipulation and range controls share exactly the same states.
    function drag(event) {
      if (event.pointerId !== dragId || !live()) return
      const svg = part(stage === 1 ? 'plot' : 'visual').querySelector('svg')
      const rect = svg.getBoundingClientRect()
      if (stage === 1) {
        const x = (320 * (event.clientX - rect.left)) / rect.width
        const next = x > 257 ? fullTick : Math.min(60, Math.max(0, Math.round(((x - 28) * 60) / 207)))
        if (tick !== next || running) move(next)
      } else {
        const y = (156 * (event.clientY - rect.top)) / rect.height
        const v = Math.min(6, Math.max(2, Math.round(((116 - y) * 5) / 14) / 5))
        if (v !== volume) setVolume(v)
      }
    }
    listen(root, 'pointerdown', (event) => {
      if (!live() || event.button !== 0 || dragId !== null || microscopic) return
      const target = event.target.closest('[data-eq-part="plot"],[data-eq-part="piston"]')
      if (!target || !root.contains(target)) return
      dragId = event.pointerId
      target.setPointerCapture(dragId)
      drag(event)
    })
    listen(root, 'pointermove', drag)
    listen(root, 'lostpointercapture', (event) => {
      if (event.pointerId !== dragId) return
      dragId = null
      if (live()) save()
    })
    listen(root, 'input', (event) => {
      if (!live()) return
      if (event.target === part('time-slider')) move(event.target.valueAsNumber)
      if (event.target === part('volume-slider')) setVolume(event.target.valueAsNumber)
    })
    listen(root, 'change', (event) => {
      if (live() && event.target.matches('input[type="range"]')) save()
    })
    listen(root, 'click', click)
    listen(document, 'visibilitychange', () => {
      if (document.hidden && live()) pause()
    })
    build()
    return () => {
      disposed = true
      stop()
      controller.abort()
    }
  }

  // The tutor requests the same plate again with the answer layer exposed.
  // Only the current step and already established quantities are shown.
  const plate = (body) => `<div class="q-equilibrium"><div class="eq-plate">${body}</div></div>`
  const equation = (text) => `<div class="eq-chem">${text}</div>`
  const note = (text) => `<p class="eq-callout">${text}</p>`
  const table = (
    head,
    rows
  ) => `<table class="eq-ice"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([label, ...cells]) => `<tr><th scope="row">${label}</th>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`

  function observation(done) {
    const data = [0, 1, Infinity, Infinity].map((time) => sample(chamber, time))
    const state = done ? balanced : { ...balanced, forward: 0, reverse: 0 }
    return plate(
      tower(state) +
        `<div class="eq-samples">${data.map((s, i) => `<div>${['投料', '甲', '乙', '丙'][i]}<span class="eq-chip" aria-hidden="true" style="background:${gas(s.a)}"></span><b>${(1000 * s.a).toFixed(1)}</b></div>`).join('')}</div>` +
        note(String.raw`依次记录 $\ce{NO2}$ 浓度，单位为 $\mathrm{mmol/L}$。`)
    )
  }

  function molecules() {
    const { r, t, l, arrow, ball, ink, teal, brick } = islandInk
    const molecule = (x, y, side, joined = false) => {
      const oxygen = joined ? 11 : 9
      return (
        [-1, 1]
          .map(
            (k) =>
              l(x, y, x + side * oxygen, y + k * 22, ink, 5) + ball(x + side * oxygen, y + k * 22, 11, 'clay')
          )
          .join('') + ball(x, y, 12, 'azure')
      )
    }
    return figure(
      '两个弯折形二氧化氮分子与一个四氧化二氮分子。蓝球代表氮原子，橙球代表氧原子。',
      r(0, 0, 320, 116, '#f5f7ed') +
        molecule(52, 47, -1) +
        molecule(94, 47, 1) +
        arrow(136, 41, 184, 41, teal, 2.2) +
        arrow(184, 52, 136, 52, brick, 2.2) +
        l(228, 47, 264, 47, ink, 5) +
        molecule(228, 47, -1, true) +
        molecule(264, 47, 1, true) +
        t(74, 102, '2NO₂', ink, 16) +
        t(247, 102, 'N₂O₄', ink, 16),
      116
    )
  }

  function discovery(i, done) {
    if (!i)
      return plate(
        molecules() +
          table(
            ['传感器', '记录对象', '消耗速率'],
            [
              ['正向', String.raw`$\ce{NO2}$`, String.raw`$a$`],
              ['逆向', String.raw`$\ce{N2O4}$`, String.raw`$b$`],
            ]
          ) +
          note(
            done
              ? String.raw`都换算到 $\ce{N2O4}$，正向生成速率为 $a/2$，逆向消耗速率为 $b$。`
              : '速率单位相同。蓝为氮，橙为氧。'
          )
      )
    const old = sample(2.4, Infinity, true)
    const states = [old, { a: (old.a * old.volume) / chamber, volume: chamber }, balanced]
    const { r, t, ink, crisp, chip, rep } = islandInk
    const svg = figure(
      '将气室由 2.4 升拉到 4.0 升，横向看，三个时刻的光程相同。' +
        (done ? '红棕色先变浅，后逐渐加深，仍比原来浅。' : '气体颜色暂时遮住。'),
      rep(3, (k) => {
        const x = 24 + 106 * k,
          s = states[k],
          y = 98 - s.volume * 14
        return (
          crisp(
            chip(x - 4, 20, 68, 86, ink, 4) +
              r(x, 24, 60, 74, '#dceae4') +
              r(x + 26, 24, 8, y - 24, '#a97b49') +
              r(x + 27, 24, 2, y - 24, '#ffe299') +
              r(x, y, 60, 98 - y, done ? gas(s.a) : '#9cbdbe') +
              r(x, y - 5, 60, 5, ink) +
              r(x + 1, y - 4, 58, 2, '#d09055') +
              r(x + 5, 24, 2, 72, '#fff9ddaa') +
              r(x + 53, 27, 3, 67, '#fff9dd66') +
              r(x - 8, 83, 76, 2, '#ffe780')
          ) +
          t(x + 30, 15, ['原平衡', '扩容瞬间', '新平衡'][k], ink, 13) +
          t(x + 30, 124, s.volume.toFixed(1) + ' L', ink, 14)
        )
      }),
      132
    )
    return plate(
      svg +
        table(
          ['二氧化氮', '原平衡', '扩容瞬间', '新平衡'],
          [
            ['量 / mmol', ...states.map((s) => (1000 * s.volume * s.a).toFixed(0))],
            ['浓度', ...states.map((s) => (done ? (1000 * s.a).toFixed(2) : '？'))],
          ]
        ) +
        note(String.raw`浓度用 $\mathrm{mmol/L}$。${done ? '光程固定。' : '颜色已遮住。'}`)
    )
  }

  const aGas = String.raw`$\ce{NO2}$`,
    bGas = String.raw`$\ce{N2O4}$`
  const nHead = ['量 / mol', aGas, bGas]
  const nStart = ['起始', '0.160', '0']
  function derivation(i, done) {
    if (i === 0)
      return plate(
        molecules() +
          table(nHead, [nStart, ['变化', done ? '$-2x$' : '？', '$+x$']]) +
          note('蓝球代表氮，橙球代表氧。')
      )
    const reactionTable = table(nHead, [
      nStart,
      ['变化', i === 1 && !done ? '$-2x$' : '−0.120', i === 1 && !done ? '$+x$' : '+0.060'],
      ['平衡', i === 1 && !done ? '$0.160-2x$' : '0.040', i === 1 && !done ? '$x$' : '0.060'],
    ])
    if (i === 1)
      return plate(
        equation(reaction) +
          reactionTable +
          note(String.raw`平衡时实测 $c(\ce{NO2})=0.010\ \mathrm{mol/L}$，气室体积 $V=4.0\ \mathrm{L}$。`)
      )
    if (i === 2)
      return plate(
        equation(reaction) +
          `<div class="eq-law">${String.raw`<p>正向生成 $\ce{N2O4}$</p>$$v_{\text{正}}=k_+c^2(\ce{NO2})$$
        <p>逆向分解 $\ce{N2O4}$</p>$$v_{\text{逆}}=k_-c(\ce{N2O4})$$`}</div>` +
          note(
            done
              ? String.raw`平衡时速率相等，整理得 $K_c=\dfrac{k_+}{k_-}=\dfrac{c(\ce{N2O4})}{c^2(\ce{NO2})}$。`
              : String.raw`这是本模拟给定的速率式。同一温度下，$k_+$、$k_-$ 各自不变。`
          )
      )
    return plate(
      equation(reaction) +
        reactionTable +
        table(
          [String.raw`浓度 / (mol/L)`, aGas, bGas],
          [['平衡', done ? '0.010' : '？', done ? '0.015' : '？']]
        ) +
        note(String.raw`$V=4.0\ \mathrm L$，$K_c=\dfrac{c(\ce{N2O4})}{c^2(\ce{NO2})}$。`)
    )
  }

  const synthesis = String.raw`$\ce{CO(g) + 2H2(g) <=> CH3OH(g)}$`
  function manometers() {
    const { r, t, o, l, panel, ink, teal, gray, rep, crisp, chip, arrow } = islandInk
    return figure(
      '等温恒容的甲醇合成气室。两表量程、零点相同。平衡总压为起始总压的四分之三。',
      rep(2, (i) => {
        const x = 78 + 164 * i
        const theta = (q) => Math.PI * (0.75 + 1.5 * q)
        const point = (q, radius) => [x + radius * Math.cos(theta(q)), 50 + radius * Math.sin(theta(q))]
        return (
          crisp(
            panel(x - 46, 89, 92, 19, 'jade') +
              panel(x - 32, 91, 64, 11, 'slate') +
              rep(7, (j) => r(x - 24 + 8 * j, 94, 3, 5, ink)) +
              r(x - 38, 95, 4, 5, ink) +
              r(x + 34, 95, 4, 5, ink) +
              r(x - 38, 95, 3, 3, '#ffd676') +
              r(x + 34, 95, 3, 3, '#ffd676') +
              panel(x - 11, 78, 22, 15, 'ochre') +
              o(x, 50, 40, '#4e7076', ink, 2) +
              o(x - 1, 49, 38, '#9fc4bc', ink, 1) +
              o(x, 50, 36, '#ad6537', ink, 1) +
              o(x, 50, 34, '#fff9de', '#f4bd6e', 2)
          ) +
          rep(11, (j) => l(...point(j / 10, j % 2 ? 26 : 22), ...point(j / 10, 29), gray, 1.5)) +
          arrow(x, 50, ...point(i ? 0.6 : 0.8, 27), i ? teal : '#a84226', 3, 7) +
          o(x, 50, 3, '#ffe5ac', ink, 1.6) +
          t(x, 69, 'p', ink, 13) +
          t(x, 126, i ? '平衡  0.75p₀' : '投料  p₀', ink, 15)
        )
      }),
      136
    )
  }
  function guidance(i, done) {
    if (i === 0)
      return plate(
        manometers() +
          note(
            done
              ? String.raw`总量由 $4.00\ \mathrm{mol}$ 降到 $3.00\ \mathrm{mol}$。`
              : String.raw`相同量程，均测总压。气室容积为 $2.00\ \mathrm{L}$，保持恒温。`
          )
      )
    const header = ['量 / mol', String.raw`$\ce{CO}$`, String.raw`$\ce{H2}$`, String.raw`$\ce{CH3OH}$`]
    const end = ['原平衡', '0.50', '1.00', '1.50']
    if (i === 3)
      return plate(
        equation(synthesis) +
          table(header, [
            end,
            ['补入', '+0.50', '0', '+2.00'],
            ['补入瞬间', ...(done ? ['1.00', '1.00', '3.50'] : ['？', '？', '？'])],
          ]) +
          note(String.raw`恒温，体积仍为 $2.00\ \mathrm L$。按 $\mathrm{mol/L}$ 代入，$K_c$ 的数值为 $12$。`)
      )
    return plate(
      equation(synthesis) +
        table(header, [
          ['起始', '1.00', '2.00', '1.00'],
          ['变化', ...(i === 1 && !done ? ['$-x$', '$-2x$', '$+x$'] : ['−0.50', '−1.00', '+0.50'])],
          ['平衡', ...(i === 1 && !done ? ['？', '？', '？'] : end.slice(1))],
        ]) +
        note(
          i === 1
            ? String.raw`气体总量减少了 $1.00\ \mathrm{mol}$。$x$ 是净生成的甲醇的物质的量，单位为 $\mathrm{mol}$。`
            : done
              ? String.raw`平衡浓度依次为 $0.25$、$0.50$、$0.75$，单位均为 $\mathrm{mol/L}$。`
              : String.raw`气室容积 $2.00\ \mathrm L$。三种物质都是气体。`
        )
    )
  }

  const observe = {
    title: '颜色不再变，反应停了吗',
    lead: String.raw`恒温密闭气室中发生 ${reaction}。$\ce{NO2}$ 呈红棕色，$\ce{N2O4}$ 无色，活塞和光程都固定。`,
    figure: (_, done) => observation(done),
    steps: [
      {
        prompt: '记录乙、丙的读数一样。现在能断定塔内反应已经停止吗？',
        options: [
          '不能，正逆反应可能仍在等速进行',
          '能，读数相同只能是两方向都停止了',
          '能，因为两种气体的浓度已经相等',
        ],
        feedback: [
          '光度计看到的是浓度的净变化。正逆反应的效果可能刚好抵消。',
          '读数不变也可能是两边都在反应，生成多少就消耗多少。',
          String.raw`乙、丙都是 $\ce{NO2}$ 的读数，没有给出 $\ce{N2O4}$ 的浓度。`,
        ],
        hints: [
          '乙、丙是两个时刻的读数，先看仪器测的是哪一种气体。',
          String.raw`正反应消耗 $\ce{NO2}$，逆反应补回 $\ce{NO2}$。`,
          '假设同一小段时间里，刚好消耗和生成相同数目的分子。仪器能看出差别吗？',
        ],
        why: '两次读数相同还可能受仪器精度限制。到控制台，换用同一种物质表示两个方向的速率，看看它们是否相等、是否为零。',
      },
    ],
  }
  const operate = {
    title: '采集平衡样本，校准监测仪',
    lead: String.raw`气室起始只装有 $0.160\ \mathrm{mol}$ 的 $\ce{NO2}$。保持恒温密闭，配出 $\ce{NO2}$ 平衡转化率为 $80\%$ 的校准气样。`,
    mount,
  }
  const discover = {
    title: '换个探头，怎样判平衡',
    lead: String.raw`对 ${reaction}，用不同物质比较速率时，先认清反应方向，再核对计量数。`,
    figure: discovery,
    steps: [
      {
        prompt: String.raw`恒温恒容下，$a$ 是正向消耗 $\ce{NO2}$ 的速率，$b$ 是逆向消耗 $\ce{N2O4}$ 的速率。什么关系表示动态平衡？`,
        options: [String.raw`$a=2b>0$`, String.raw`$a=b>0$`, String.raw`$2a=b>0$`],
        feedback: [
          '逆向每分解一份四氧化二氮，就补回两份二氧化氮。',
          '两个探头记录的是不同物质的消耗速率。换算到同一种物质，才能直接判等。',
          '一份四氧化二氮分解会生成两份二氧化氮。把倍数乘在逆向分解速率上。',
        ],
        hints: [
          '先选一种物质，分别看它在正、逆反应中是生成还是消耗。',
          String.raw`若只看 $\ce{NO2}$，正向消耗速率为 $a$。逆向分解一份 $\ce{N2O4}$ 能补回几份 $\ce{NO2}$？`,
          String.raw`若只看 $\ce{N2O4}$，正向生成速率为 $a/2$。它的逆向消耗速率是多少？`,
        ],
        why: String.raw`平衡要求同一种物质在正、逆两个方向的生成和消耗速率相等且大于零。只比同一方向各物质的速率，它们始终成计量数之比，不能用来判断平衡。`,
      },
      {
        prompt: String.raw`把已平衡的气室从 $2.4\ \mathrm L$ 扩到 $4.0\ \mathrm L$，保持恒温。新平衡与扩容前相比，$\ce{NO2}$ 的物质的量和气体颜色怎样变？`,
        options: ['物质的量增大，颜色变浅', '物质的量增大，颜色变深', '物质的量减小，颜色变浅'],
        feedback: [
          '体积增加的比例更大，虽然二氧化氮变多了，每升里反而更少。',
          '扩容后确实又慢慢变深。题目要求与扩容前比，别把扩容瞬间当起点。',
          String.raw`物质的量从 $32$ 增至 $40\ \mathrm{mmol}$。用体积作分母才能比较浓度。`,
        ],
        hints: [
          '把手指放在第一列和最后一列，题目问的是这两列。',
          String.raw`横向光程相同，颜色深浅取决于 $c(\ce{NO2})=n(\ce{NO2})/V$。`,
          String.raw`比较 $32/2.4$ 与 $40/4.0$。再看物质的量本身怎样变。`,
        ],
        why: String.raw`三次浓度依次约为 $13.33$、$8.00$、$10.00\ \mathrm{mmol/L}$。扩容瞬间，浓度商超过同温平衡常数，随后净反应逆向进行。颜色比瞬间深，仍比原平衡浅。`,
      },
    ],
  }
  const derive = {
    title: '用一项读数还原整张平衡表',
    lead: String.raw`气室体积为 $4.0\ \mathrm L$。起始只有 $0.160\ \mathrm{mol}$ 的 $\ce{NO2}$，恒温下只发生 ${reaction}。`,
    figure: derivation,
    steps: [
      {
        prompt: String.raw`到平衡时净生成了 $x\ \mathrm{mol}$ 的 $\ce{N2O4}$。把变化量记为末量减起始量，$\ce{NO2}$ 的变化量是多少？`,
        options: [
          String.raw`$-2x\ \mathrm{mol}$`,
          String.raw`$-\dfrac{x}{2}\ \mathrm{mol}$`,
          String.raw`$+2x\ \mathrm{mol}$`,
        ],
        feedback: [
          '系数给出变化量的倍数，负号表示这一种气体比原来少了。',
          String.raw`一份产物需要两份原料。题目把产物的增加量记作 $x$。`,
          '倍数正确。二氧化氮被消耗，末量减起始量应为负。',
        ],
        hints: [
          '图中一个四氧化二氮分子有几个氮原子？',
          '每个二氧化氮分子只能提供一个氮原子。',
          String.raw`净生成 $1\ \mathrm{mol}$ 四氧化二氮需要消耗多少原料？把消耗写成负变化。`,
        ],
        why: String.raw`由氮原子守恒，$n(\ce{NO2})+2n(\ce{N2O4})$ 保持不变。因此平衡量可以用同一个 $x$ 表示，依次为 $(0.160-2x)\ \mathrm{mol}$ 和 $x\ \mathrm{mol}$。`,
      },
      {
        prompt: String.raw`平衡时 $c(\ce{NO2})=0.010\ \mathrm{mol/L}$。此时有多少摩尔 $\ce{N2O4}$？`,
        answer: 0.06,
        unit: 'mol',
        decimals: 3,
        feedback: '先用平衡浓度乘体积。所得是二氧化氮剩下的量，还要算出消耗量，最后换成产物的量。',
        hints: [
          '仪器给的是每升的物质的量，表中记的是整个气室的量。',
          String.raw`用 $n=cV$ 求出剩余的 $\ce{NO2}$，再从 $0.160\ \mathrm{mol}$ 中减去它。`,
          String.raw`代入对应的平衡行，$0.160-2x=0.010\times4.0$。`,
        ],
        why: String.raw`$\ce{NO2}$ 剩 $0.040\ \mathrm{mol}$，消耗了 $0.120\ \mathrm{mol}$，所以生成 $\ce{N2O4}$ 共 $0.060\ \mathrm{mol}$。用原料的消耗量除以初始量，转化率为 $0.120/0.160=75\%$。`,
      },
      {
        prompt: String.raw`用模拟器给出的两条速率式，令正逆速率相等。哪一项平衡浓度之比等于 $k_+/k_-$？`,
        options: [
          String.raw`$\dfrac{c(\ce{N2O4})}{c^2(\ce{NO2})}$`,
          String.raw`$\dfrac{c^2(\ce{NO2})}{c(\ce{N2O4})}$`,
          String.raw`$\dfrac{c(\ce{N2O4})}{2c(\ce{NO2})}$`,
        ],
        feedback: [
          '两边除以同一项，就能把两个速率系数移到等号同侧。',
          '这个比值对应逆写的反应式。题目要求把正向速率系数放在分子。',
          '给定速率式里，二氧化氮的浓度要平方。乘以 2 和平方的含义不同。',
        ],
        hints: [
          '两式都用四氧化二氮表示，可以直接令它们相等。',
          String.raw`写成 $k_+c^2(\ce{NO2})=k_-c(\ce{N2O4})$。`,
          String.raw`等号两边先除以 $k_-$，再除以 $c^2(\ce{NO2})$。`,
        ],
        why: String.raw`在这个模型中，比值等于同温下的常数 $K_c$。一般写浓度平衡常数时，生成物在上、反应物在下，浓度的指数取计量数，纯固体、纯液体不列入。速率式要根据实验等证据确定。`,
      },
      {
        prompt: String.raw`取表中的平衡量，把浓度按 $\mathrm{mol/L}$ 代入。这个温度下 $K_c$ 的数值是多少？`,
        answer: 150,
        unit: '',
        decimals: 0,
        feedback: '把两种气体的平衡量各除以体积，再平方分母中的浓度。分子只有一次方，体积不能全部约掉。',
        hints: [
          String.raw`只看平衡行。体积是 $4.0\ \mathrm L$。`,
          String.raw`$c(\ce{N2O4})=0.060/4.0$，$c(\ce{NO2})=0.040/4.0$，单位均为 $\mathrm{mol/L}$。`,
          String.raw`先算分母，再做除法。$K_c$ 的数值为 $\dfrac{0.015}{0.010^2}$。`,
        ],
        why: String.raw`平衡时 $K_c$ 的数值为 $0.015/0.010^2=150$。同一表达式代入任意时刻的浓度得到 $Q_c$。若 $Q_c<K_c$，此时产物相对偏少，净反应正向进行。若 $Q_c>K_c$，则逆向进行。`,
      },
    ],
  }
  const guide = {
    title: '用总压推算甲醇塔的组成',
    lead: String.raw`在 $2.00\ \mathrm L$ 恒温恒容密闭容器中，起始有 $1.00\ \mathrm{mol}$ 的 $\ce{CO}$、$2.00\ \mathrm{mol}$ 的 $\ce{H2}$ 和 $1.00\ \mathrm{mol}$ 的 $\ce{CH3OH}$。只发生 ${synthesis}，按理想气体处理。`,
    figure: guidance,
    steps: [
      {
        prompt: String.raw`平衡总压为起始总压的 $0.75$ 倍。气体的总物质的量减少了多少摩尔？`,
        answer: 1,
        unit: 'mol',
        decimals: 2,
        feedback: '总压反映三种气体的总量，起始投入的甲醇也要算在内。题目问减少的量。',
        hints: [
          '把三种气体的起始量都加起来。',
          String.raw`由 $pV=nRT$，温度和体积都不变，总压与气体总物质的量成正比。`,
          String.raw`压强剩 $75\%$，总量的减少值为 $4.00\times(1-0.75)$，单位为摩尔。`,
        ],
        why: String.raw`初始总量是 $4.00\ \mathrm{mol}$，平衡总量是 $3.00\ \mathrm{mol}$。压强只给出了总量的变化。单个组分的变化要从反应式中找。`,
      },
      {
        prompt: String.raw`已知气体总量减少 $1.00\ \mathrm{mol}$，求 $\ce{CO}$ 的平衡转化率，填百分数的数值。`,
        answer: 50,
        unit: '%',
        decimals: 0,
        feedback: '总量的减少值来自所有气体。把变化行带符号相加，再算转化率。',
        hints: [
          String.raw`生成一份甲醇，气体从几份变成几份？`,
          String.raw`净生成 $x\ \mathrm{mol}$ 甲醇时，总量的变化为 $(-x-2x+x)\ \mathrm{mol}$。`,
          String.raw`由 $2x=1.00$ 求出一氧化碳的消耗量，再除以起始投入的 $1.00\ \mathrm{mol}$。`,
        ],
        why: String.raw`$x=0.50$，因此 $\ce{CO}$ 的转化率为 $50\%$。平衡时甲醇的量是原有的 $1.00\ \mathrm{mol}$ 加上新生成的 $0.50\ \mathrm{mol}$。`,
      },
      {
        prompt: String.raw`按 $\mathrm{mol/L}$ 代入平衡浓度，求这条反应的 $K_c$ 数值。`,
        answer: 12,
        unit: '',
        decimals: 0,
        feedback: '甲醇的起始量不为零。用每种气体的平衡量除以体积，氢气的浓度需要平方。',
        hints: [
          '先写出产物在分子、两种反应物在分母的浓度式。',
          String.raw`$K_c=\dfrac{c(\ce{CH3OH})}{c(\ce{CO})c^2(\ce{H2})}$。`,
          String.raw`将 $0.75$ 除以 $0.25\times0.50^2$。`,
        ],
        why: String.raw`$K_c$ 数值为 $0.75/(0.25\times 0.50^2)=12$。若直接使用平衡物质的量，结果会少掉体积数值的平方。`,
      },
      {
        prompt: String.raw`同温恒容，在原平衡的基础上同时补入 $0.50\ \mathrm{mol}$ 的 $\ce{CO}$ 和 $2.00\ \mathrm{mol}$ 的 $\ce{CH3OH}$。混匀后，净反应朝哪个方向进行？`,
        options: ['逆向，甲醇净分解', '正向，甲醇净生成', '不移动，补入的两种气体影响抵消'],
        feedback: [
          '补入的反应物和生成物都会影响浓度商。合并计算后，浓度商大于同温平衡常数。',
          '只看一氧化碳增多，会漏掉同时补入的甲醇。两边的浓度都变了。',
          '同时补入反应物和产物，影响未必抵消。要看浓度商是否保持不变。',
        ],
        hints: [
          '把补入量加到各自的原平衡量上，氢气的量在补入瞬间不变。',
          String.raw`温度没变，$K_c$ 不变。用补入瞬间的浓度重新计算 $Q_c$。`,
          String.raw`补入瞬间 $Q_c$ 的数值为 $1.75/(0.50\times0.50^2)$。与 12 比较。`,
        ],
        why: String.raw`补入瞬间 $Q_c$ 数值为 $14$，大于 $K_c$ 的数值 $12$。甲醇相对偏多，随后逆向分解的速率较大，直至 $Q_c$ 回落到 $K_c$。`,
      },
    ],
  }
  islandMissions['C10-2'] = {
    title: '恒温反应塔',
    brief: '调节密闭气室，配出转化率为 80% 的校准气样',
    intro: '风暴过后，塔里的红棕色气体看起来一动不动。查清反应是否还在进行，再为海湾监测仪配一份校准气样。',
    observe,
    operate,
    discover,
    derive,
    guide,
  }
})()
