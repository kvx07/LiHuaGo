'use strict'
// Original integer-grid scenery. Far ridges, buildings and foliage are
// cached separately, so a moving ship only repaints a few dozen pixels.
function shoreStudio() {
  const { sheet, paint, random, round, mix, range, colors } = dockArt
  const { sin, cos, PI, abs, floor, max, min } = Math
  const { night, outline, slate, silver, beam, surf, mint, foam, orange, red } = colors
  const dark = '#122236',
    edge = '#223449',
    ivory = '#fff4ce',
    copper = '#a75646',
    cider = '#e28451',
    shadow = '#293b54',
    steel = '#4d7179',
    pine = '#175056',
    jade = '#298072',
    leaf = '#76b376'
  const palette = {
    storm: {
      sky: ['#131e43', '#385680', '#886787', '#d88b81', '#fcbd87'],
      cloud: ['#28345b', '#4d5073', '#94698a', '#f4ad8b'],
      sun: ['#ffac67', '#ffda8e', '#fff2c6'],
      ridge: ['#b8797b', '#795c7b', '#564e71', '#3c4767', '#2f415a'],
      sea: ['#ae7b86', '#635779', '#345076', '#223d59', '#192b48'],
      trees: ['#17374b', '#243f5d', '#34606b', '#63816e'],
      flash: '#ffc385',
      waves: ['#e9a589', '#987696', '#7195a9', '#4e7289'],
    },
    amber: {
      sky: ['#3c4a7b', '#7379a1', '#de8790', '#ffbf8e', '#ffe2a7'],
      cloud: ['#705989', '#a47594', '#ee9888', '#ffdc9e'],
      sun: ['#ffbf68', '#ffe090', '#fff6c4'],
      ridge: ['#dc9281', '#ab7280', '#7b607a', '#534e70', '#424464'],
      sea: ['#efaf8c', '#9f7988', '#4e6787', '#275b71', '#1e3f5b'],
      trees: ['#142e43', '#234256', '#2b6968', '#8cae72'],
      flash: '#ffda88',
      waves: ['#ffe18c', '#e39d97', '#80afac', '#5c8b9e'],
    },
    day: {
      sky: ['#2871a0', '#459bcc', '#89d9de', '#f2e3b8', '#fff1cb'],
      cloud: ['#90bbc7', '#bbd8d5', '#fff0c2', '#fff7dc'],
      sun: ['#ffbf70', '#fff0a2', '#fffce3'],
      ridge: ['#dfb49a', '#ad9a9f', '#78849a', '#527a91', '#36657b'],
      sea: ['#f7dcc2', '#86c1bd', '#4999a4', '#276d86', '#1a4b6b'],
      trees: ['#183744', '#184c56', '#397960', '#87bd69'],
      flash: '#fff8bb',
      waves: ['#fff9c7', '#c1ede1', '#80cfbc', '#69aeb4'],
    },
    moon: {
      sky: ['#101933', '#192955', '#355182', '#5b91b6', '#9ad4ce'],
      cloud: ['#263458', '#364a74', '#536589', '#7da5b8'],
      sun: ['#92cbdd', '#e0f0d8', '#fcf7dc'],
      ridge: ['#658fa5', '#536e93', '#364e77', '#27395e', '#192c49'],
      sea: ['#6fa2ae', '#426588', '#2f4d78', '#203e60', '#172941'],
      trees: ['#162539', '#1b3047', '#224658', '#437271'],
      flash: '#d6f0d5',
      waves: ['#c4ecd8', '#79bdc5', '#558ab6', '#3f678f'],
    },
  }
  function bands(b, top, bottom, colors, grain = 2) {
    const n = colors.length - 1
    for (let j = 0; j < n; j++) {
      const y = round(range(top, bottom, j / n))
      b.fade(0, y, b.w, round(range(top, bottom, (j + 1) / n)) - y, colors[j], colors[j + 1], grain)
    }
  }
  function pineTree(b, x, y, tall, shade = pine, light = jade, wind = 0) {
    const { r, pt, line } = b
    const z = max(1, round(tall / 22))
    const top = y - tall
    line(x, y, x + wind, top, shade, z)
    for (let k = 0; k <= 5; k++) {
      const run = k + 3
      const base = top + round(tall * (0.12 + k * 0.147))
      const u = x + round(wind * (1 - k / 6))
      const width = Math.ceil(tall * (0.055 + k * 0.022))
      const height = round(tall * (0.13 + k * 0.016))
      for (let j = 0; j < height; j++) {
        const n = round(width * (j / height) ** 1.12)
        const sy = base - height + j
        r(u - n, sy, 2 * n + z, 1, shade)
        if (k < 5 && j > height * 0.36 && (k + x * 2 + j) % run > 1) r(u + n, sy, z, 1, light)
      }
      if (tall > 25) {
        r(u - round(0.7 * width), base, 2, 1, shade)
        r(u + round(0.6 * width), base - 2, 2, 3, shade)
        pt(u + width, base - 1, light)
      }
    }
  }
  function cloud(b, x, y, w, h, rand, pal, shade = 0) {
    const c = pal.cloud
    const { r, oval, clip, pt } = b
    const bubbles = []
    for (let a = 0; a < 1; ) {
      const rx = round(w * (0.055 + rand() * 0.125))
      const ry = round((0.28 + 0.76 * sin(a * PI)) * h * (0.5 + rand() * 0.54))
      bubbles.push([round(x + w * a), y - ry * 0.28, rx, ry])
      a += 0.073 + rand() * 0.13
    }
    clip(x - w * 0.22, y - h * 1.7, w * 1.44, h * 1.7 + 1, () => {
      for (let j = 3; j >= shade; j--) {
        const dx = (3 - j) * h * 0.14,
          dy = (3 - j) * h * 0.23
        for (const [u, v, a, d] of bubbles) oval(u - dx, v + dy, a, d, c[j])
      }
    })
    for (let j = 0; j < 11; j++)
      r(
        x + (rand() - 0.15) * w,
        y + 1 + floor(rand() * min(h, 6)),
        (rand() * 0.38 + 0.04) * w,
        1,
        c[shade + (j % 2)]
      )
    r(x + w * 0.71, y + 2, w * 0.5, 1, c[3])
  }
  function ridge(b, pal, y, k, x0, x1, rand) {
    const { r, line, pt, h } = b
    const base = pal.ridge[k],
      side = mix(base, pal.sky[3], 0.24),
      light = mix(base, pal.sky[4], 0.42)
    const phase = rand() * 12
    const heights = []
    let rough = 0
    for (let x = 0; x < b.w; x++) {
      const d = abs(x - x0) / b.w
      rough = Math.min(2.3, Math.max(-2.3, rough + rand() * 2 - 1))
      const shape =
        0.46 + 0.27 * sin(x * 0.077 + phase) + 0.16 * cos(x * 0.174 - phase) + 0.12 * sin(0.049 * x)
      const center = max(0, 1 - (abs(x - x1) / b.w) * 5)
      const height = max(
        0,
        round((14 - shape * 11) * (1 - 0.115 * k) + (d * 87 + 13) * shape + rough + center * 9 - k * 9)
      )
      const top = y - height
      heights.push(top)
      r(x, top, 1, y - top + 1, base)
    }
    for (let x = 1; x < heights.length; x++) {
      const a = heights[x - 1],
        t = heights[x],
        dir = x < x0 ? 1 : -1
      if ((t - a) * dir > 0 && t + 4 < y) {
        const bottom = min(y, t + floor(rand() * 10) + 4)
        line(x, t, x - dir * (bottom - t) * 0.68, bottom, side)
        r(x, t, 2, 1, light)
        if (rand() < 0.23) r(x + dir * 3, t + 4, 1 + rand() * 3, 1, side)
      }
      if (k >= 3 && t < y && rand() > 0.58) {
        const n = 1 + floor(rand() * (k === 3 ? 4 : 7))
        r(x, t - n, 1, n, base)
        if (n > 3) r(x - 1, t - 2, 3, 3, base)
      }
    }
  }
  function temple(b, x, y, body, lit) {
    const { r, line, poly } = b
    for (let j = 0; j < 7; j++) {
      const n = ((j * 17 + 3) % 11) + 3,
        u = x + j * 5
      r(u, y - n, 5, n, body)
      if (j % 3 === 1) line(u + 2, y - n - 5, u + 2, y - n, body)
      for (let k = 0; k < 3; k++) r(u + 1 + (k % 2) * 2, y - n + 1 + k * 2, 1, 1, lit)
    }
    r(x + 31, y - 18, 6, 18, body)
    r(x + 32, y - 20, 4, 3, body)
    r(x + 33, y - 23, 2, 5, body)
    r(x + 32, y - 15, 2, 1, lit)
  }
  function coast(
    b,
    {
      theme = 'amber',
      seed = 3381,
      horizon = 118,
      sunX = 0.46,
      sunY = 0.28,
      sunR = 18,
      city = true,
      peaks = 4,
      sea = true,
    } = {}
  ) {
    const pal = palette[theme]
    const rand = random(seed),
      { r, w, h, pt, oval, glow, alpha } = b
    const sun = round(w * sunX),
      cy = round(horizon * sunY)
    const nightSky = theme === 'storm' || theme === 'moon'
    bands(b, 0, horizon, pal.sky)
    const stars = []
    if (nightSky || theme === 'amber')
      for (let i = 0; i < w * 0.24; i++) {
        const x = rand() * w,
          y = rand() * 0.62 * horizon
        const color = rand() < 0.25 ? pal.sky[3] : pal.cloud[2]
        if (i % 10 === 0) stars.push([round(x), round(y), rand()])
        if (i % 15 === 0) {
          r(x - 1, y, 3, 1, color)
          r(x, y - 1, 1, 3, color)
        }
        pt(x, y, i % 10 ? color : pal.sun[2])
      }
    glow(sun, cy, sunR * 6, pal.sun[0], nightSky ? 0.47 : 0.65)
    alpha(0.42, () => oval(sun, cy, sunR + 4, sunR + 4, pal.sun[0]))
    glow(sun, cy, sunR * 2.2, pal.sun[1], 0.69)
    oval(sun, cy, sunR + 1, sunR + 1, pal.sun[1])
    oval(sun, cy - 1, sunR, sunR - 1, pal.sun[2])
    for (let j = 0; j < 6; j++) {
      const y = cy + sunR * (0.42 + 0.21 * j)
      if (j % 2 === 0) r(sun - sunR + 4 - j * 4, y, sunR * 1.55 + rand() * 22, 1, pal.sun[1])
      r(sun + sunR * 0.5 + rand() * 10, y, 7 + rand() * 31, 1, pal.sun[2])
    }
    for (let i = 0; i < 18; i++) {
      const x = rand() * w,
        y = (0.12 + rand() * 0.52) * horizon
      if (abs(x - sun) > sunR * 1.63) r(x, y, 10 + rand() * 46, 1, pal.sky[2 + (i % 2)])
    }
    alpha(0.84, () => {
      cloud(b, round(w * 0.14), horizon * 0.54, w * 0.17, horizon * 0.09, rand, pal, 2)
      cloud(b, sun + sunR * 0.94, horizon * 0.55, w * 0.19, horizon * 0.06, rand, pal, 2)
      cloud(b, -7, horizon * 0.37, w * 0.2, horizon * 0.15, rand, pal, 1)
      cloud(b, w * 0.78, horizon * 0.29, w * 0.2, horizon * 0.155, rand, pal, 1)
      cloud(b, -2, horizon * 0.8, w * 0.32, horizon * 0.135, rand, pal, 2)
      cloud(b, w * 0.71, horizon * 0.79, w * 0.31, horizon * 0.14, rand, pal, 2)
    })
    if (theme === 'storm') {
      cloud(b, -13, horizon * 0.23, w * 0.32, horizon * 0.2, rand, pal)
      cloud(b, w * 0.74, horizon * 0.14, w * 0.3, horizon * 0.13, rand, pal)
    }
    for (let i = 0; i < peaks; i++)
      ridge(b, pal, horizon - 6 + i * 2, i, sun, round(w * (i % 2 ? 0.27 : 0.76)), rand)
    if (city) {
      temple(b, round(w * 0.32), horizon - 1, pal.ridge[4], pal.flash)
      temple(b, round(w * 0.67), horizon - 2, pal.ridge[4], pal.flash)
    }
    if (sea) {
      bands(b, horizon, h, pal.sea, 1)
      for (let j = horizon; j < h; j++) {
        const dist = (j - horizon) / max(1, h - horizon)
        const reach = (sunR * 0.45 + dist * sunR * 0.88) * (rand() * 0.8 + 0.4)
        const x = sun - reach + rand() * 9 - 4
        if (rand() > 0.14) r(x, j, reach * 2, 1, pal.waves[j % 3 === 0 ? 0 : dist < 0.82 ? 1 : 2])
        if (rand() > 0.33) r(x + rand() * reach * 2, j, 3 + rand() * 6, 1, pal.sun[2])
        for (let k = 0; k < w / 43; k++) {
          const u = rand() * w
          const shade = min(3, floor(dist * 4))
          const len = round(1 + rand() ** 2 * (dist * 24 + 4))
          const c = rand() > 0.51 ? pal.sea[min(4, shade + 1)] : pal.waves[shade]
          alpha(0.32 + rand() * 0.34, () => r(u, j, len, 1, c))
        }
      }
      r(0, horizon, w, 1, pal.waves[1])
    }
    const sparks = Array.from({ length: round(w * 0.2) }, () => [
      round(rand() * w),
      round(range(horizon + 1, h - 1, rand())),
      round(1 + rand() * 10),
      round(rand() * 73),
    ])
    function shimmer(ctx, t) {
      const { r, pt } = ctx
      for (const [x, y, p] of stars) if (sin(t * 0.185 + p * PI * 2) > 0.65) pt(x, y, ivory)
      if (!sea) return
      for (const [x, y, len, p] of sparks) {
        const tick = (p + t) % 73
        if (tick > 49) continue
        const u = x + sin((p + t) * 0.08) * 4,
          important = abs(x - sun) < sunR * 1.6
        r(u, y, len * sin((tick / 49) * PI), 1, important ? pal.sun[1] : pal.waves[2 + (p % 2)])
        if (important && tick > 19 && tick < 24) r(u + 1, y - 1, 1, 3, ivory)
      }
    }
    return { pal, sun, cy, horizon, shimmer }
  }
  return {
    sheet,
    paint,
    random,
    round,
    mix,
    range,
    colors,
    coast,
    bands,
    pineTree,
    palette,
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
  }
}
const shoreInk = shoreStudio()
const harborProps = (() => {
  const {
    random,
    round,
    mix,
    colors,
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
    pineTree,
  } = shoreInk
  const { sin, cos, PI, abs, floor, max, min } = Math
  const metal = '#3d5d71',
    reed = '#dd9252',
    stone = '#4b596d',
    rope = '#d0be99',
    deep = '#111d33',
    tile = '#974243',
    teal = '#23727a',
    white = '#ffecc2'
  function lamp(b, x, y, lit = true, size = 9) {
    const { r, glow } = b
    r(x - 2, y - 1, 5, 6, night)
    r(x - 3, y - 1, 7, 1, edge)
    r(x - 1, y - 2, 3, 1, metal)
    r(x - 1, y, 3, 4, lit ? orange : steel)
    r(x - 1, y, 2, 3, lit ? ivory : silver)
    if (lit) glow(x, y + 1, size, '#ffb54d', 0.45)
  }
  function wire(b, x, y, u, v, slack = 5, c = dark) {
    const count = Math.max(1, Math.ceil(abs(u - x)))
    for (let i = 0; i <= count; i++) {
      const k = i / count
      b.pt(x + (u - x) * k, y + (v - y) * k + slack * k * (1 - k) * 4, c)
    }
  }
  function platform(b, x, y, w, iron = false) {
    const { r, line } = b
    const top = iron ? '#c8d7c9' : '#f4bb78',
      mid = iron ? '#78969b' : '#af6352',
      base = iron ? '#395264' : '#6e4546'
    r(x, y, w, 8, dark)
    r(x, y, w, 1, top)
    for (let i = 0; i < w; i += 10) {
      const n = min(9, w - i)
      r(x + i, y + 1, n, 2, mid)
      r(x + i + 1, y + 2, n - 3, 1, base)
    }
    r(x + 1, y + 5, w - 2, 2, base)
    for (let j = 2; j < w - 4; j += 20) {
      r(x + j, y, 4, 8, edge)
      r(x + j, y, 4, 1, silver)
      r(x + j, y + 2, 4, 1, metal)
      r(x + j + 1, y + 2, 1, 1, ivory)
      r(x + j + 1, y + 5, 1, 1, silver)
    }
  }
  function dock(b, x, y, w, h, iron = false) {
    const { r, line } = b
    const wood = iron ? metal : '#89504b'
    for (let a = 4; a < w - 2; a += 31) {
      const n = min(18, h - 3)
      if (a + 6 + n < w) {
        line(x + a + 1, y + n + 3, x + a + n, y + 4, night, 3)
        line(x + a + 2, y + n + 2, x + a + n, y + 4, wood)
      }
      r(x + a, y + 5, 5, h, dark)
      r(x + a + 1, y + 5, 2, h - 2, wood)
      r(x + a - 1, y + 10, 7, 4, shadow)
      r(x + a - 1, y + 10, 6, 1, steel)
      r(x + a - 4, y + h + 2, 11, 1, steel)
      r(x + a + 2, y + h + 3, 6, 1, surf)
    }
    platform(b, x, y, w, iron)
  }
  function crate(b, x, y, size = 12, shade = 'wood') {
    const { line, r, pt } = b
    const [a, m, z, d] =
      shade === 'teal'
        ? ['#89c4aa', '#428086', '#335862', '#213347']
        : shade === 'red'
          ? ['#ffb269', '#cb5939', '#8d3940', '#542d3d']
          : ['#ffe39d', '#d98c4d', '#975243', '#573442']
    r(x, y - size, size, size, night)
    r(x + 1, y - size + 1, size - 2, size - 2, d)
    r(x + 1, y - size + 1, size - 4, size - 3, m)
    for (let j = 1; j < size - 3; j += 3) r(x + j, y - size + 2, 1, size - 5, z)
    r(x + 1, y - size + 1, size - 2, 1, a)
    r(x + 1, y - size + 1, 1, size - 3, a)
    r(x + size - 3, y - size + 1, 1, size - 3, z)
    line(x + 2, y - 3, x + size - 5, y - size + 3, z, 2)
    line(x + 2, y - 3, x + size - 5, y - size + 3, a)
    if (size >= 12) {
      for (const u of [x + 2, x + size - 4]) {
        pt(u, y - size + 2, d)
        pt(u, y - 3, d)
      }
    }
  }
  function rocks(b, x, y, w, h, pal, seed = x + 33, side = 1) {
    const { r, pt, line, oval, poly } = b,
      rand = random(seed)
    const [back, face, sidewall, bright] = pal.trees
    const bottom = y + h
    let ox = x - w / 2
    for (let i = 0; i < w; i += 2) {
      const k = abs(i / w - 0.5) * 2
      const top = y + floor(h * (0.58 * k ** 4) + rand() * 6)
      r(ox + i, top, 2, bottom - top, back)
    }
    for (let i = 0; i < w * 0.83; i++) {
      const u = round((rand() - 0.5) * w * 0.92)
      const t = floor(h * 0.55 * ((abs(u) / w) * 2) ** 4)
      const left = x + u
      const sy = y + t + floor(rand() * (h - t - 1))
      const c = rand() < 0.32 ? back : face
      const len = min(3 + floor(rand() * 9), round(w / 2 - u))
      const tall = min(4 + floor(rand() * h * 0.45), bottom - sy)
      r(left, sy, len, tall, c)
      r(left + (side < 0 ? len - 2 : 0), sy, 2, tall - 1, sidewall)
      if (rand() < 0.8) r(left, sy, len - 2, 1, sidewall)
    }
    for (let j = 0; j < w; j += 3) {
      const top = y + floor(h * 0.58 * ((abs(j) / w) * 2 - 1) ** 4)
      const u = ox + j
      const len = round(3 + rand() * 6)
      oval(u, top, len, 3 + round(rand() * 2), face)
      r(u - len + 2, top - 2, 2 + rand() * len, 3, sidewall)
      r(u - len, top - 3, 2 + rand() * len, 1, bright)
      if (rand() > 0.74) {
        const m = round(rand() * h * 0.62)
        line(u, top, u + round(rand() * 4), top + m, face, 2)
        for (let j = 0; j < m; j += 2) r(u + rand() * 3, top + j, 2, 1, sidewall)
      }
    }
    r(ox, bottom - 1, w, 2, back)
    for (let j = 0; j < w / 2; j++) {
      const u = ox + rand() * w,
        sy = bottom + round(rand() * min(9, h * 0.26))
      r(u, sy, 3 + rand() * 8, 1, rand() < 0.67 ? face : pal.waves[2])
      if (j % 4 === 1) r(u, sy - 1, 5, 1, pal.waves[0])
    }
  }
  function bush(b, x, y, n, rand, pal) {
    const { r, oval, pt } = b
    const [a, c, d, e] = pal.trees
    oval(x, y, n, max(1, round(n * 0.77)), a)
    for (let i = 0; i < n * 3; i++) {
      const u = x + round((rand() - 0.5) * n * 1.6),
        v = y + round((rand() - 0.82) * n * 1.3)
      const m = rand() > 0.46 ? d : c
      r(u, v, 1 + rand() * 4, 2 + rand() * 4, m)
      if (v <= y - n * 0.36) r(u, v, rand() * 3 + 1, 1, e)
      if (i % 8 === 0) pt(u, v + 3, '#ecc869')
    }
  }
  function cottage(b, x, y, w, h, lit = true, mode = 0) {
    const { r, poly, line, pt, glow } = b
    const top = y - h,
      roof = mode === 1 ? teal : tile,
      hi = mode === 1 ? '#4ba0a0' : '#e57244'
    r(x, top, w, h, outline)
    r(x + 1, top + 4, w - 2, h - 6, mode === 2 ? metal : '#b08769')
    r(x + 1, top + 4, w * 0.68, h - 6, mode === 2 ? '#65828b' : '#e5c895')
    r(x + 2, top + 3, 1, h - 5, white)
    r(x + 2, top + 4, w - 3, 3, mode === 2 ? metal : '#a7775a')
    r(x + 1, top + 12, w - 2, 1, '#765056')
    r(x + w - 8, top - 11, 4, 12, edge)
    r(x + w - 8, top - 11, 2, 12, metal)
    r(x + w - 9, top - 11, 6, 2, outline)
    const shape = [x - 3, top + 4, x + 3, top - 6, x + w - 4, top - 6, x + w + 3, top + 4]
    poly(shape, outline)
    poly([x - 1, top + 2, x + 4, top - 5, x + w - 5, top - 5, x + w + 1, top + 2], roof)
    poly([x - 1, top + 2, x + 4, top - 5, x + w - 12, top - 5, x + w - 10, top + 2], hi)
    for (let i = 0; i < w - 11; i += 4) r(x + i + 3, top - 2, 3, 1, roof)
    r(x + 3, top - 6, w - 8, 1, '#ffc77e')
    r(x - 3, top + 2, w + 6, 2, dark)
    r(x + 2, top + 4, w - 5, 1, '#926059')
    for (let j = 4; j < w - 4; j += 8) {
      const sy = top + 7
      r(x + j - 1, sy, 6, 6, outline)
      r(x + j, sy + 1, 4, 4, lit ? reed : steel)
      r(x + j, sy + 1, 2, 3, lit ? '#ffec98' : silver)
      r(x + j + 2, sy, 1, 5, edge)
      r(x + j - 2, sy + 5, 8, 1, metal)
      if (lit) glow(x + j, sy + 2, 7, '#ffc251', 0.38)
    }
    if (h >= 20) {
      r(x + 4, y - 10, 6, 10, dark)
      r(x + 5, y - 9, 4, 7, copper)
      pt(x + 8, y - 5, white)
    }
  }
  function lighthouse(b, x, y, lit = true) {
    const { r, poly, oval, line, pt, glow } = b
    const t = y - 69
    r(x - 15, y - 3, 31, 4, night)
    r(x - 14, y - 3, 29, 1, silver)
    for (let i = 0; i < 49; i++) {
      const w = 7 + floor((i / 49) ** 1.5 * 6)
      const stripe = (i >= 9 && i < 19) || (i >= 34 && i < 42)
      r(x - w - 1, t + 18 + i, 2 * w + 2, 1, edge)
      r(x - w, t + 18 + i, 2 * w, 1, stripe ? '#9e3d40' : '#8f9899')
      r(x - w, t + 18 + i, round(w * 1.38), 1, stripe ? '#df5e38' : '#efd3a6')
      r(x - w, t + 18 + i, round(w * 0.5), 1, stripe ? '#f69852' : '#fff1c8')
    }
    r(x - 10, y - 4, 20, 1, edge)
    r(x - 7, y - 12, 7, 10, shadow)
    r(x - 6, y - 11, 5, 8, copper)
    pt(x - 3, y - 7, ivory)
    for (const y of [23, 43]) {
      r(x - 2, t + y, 4, 5, outline)
      r(x - 1, t + y + 1, 1, 3, lit ? beam : steel)
      r(x - 3, t + y + 4, 6, 1, metal)
    }
    r(x - 10, t + 18, 20, 2, '#784445')
    r(x - 8, t + 4, 16, 12, night)
    r(x - 7, t + 6, 14, 7, lit ? '#ffad4d' : metal)
    r(x - 6, t + 6, 9, 7, lit ? '#ffe29b' : '#557884')
    r(x - 4, t + 6, 4, 6, lit ? ivory : '#91aba8')
    for (const dx of [-6, -3, 3, 5]) r(x + dx, t + 5, 1, 9, edge)
    r(x - 12, t + 15, 24, 3, dark)
    r(x - 12, t + 15, 24, 1, steel)
    r(x - 12, t + 11, 24, 1, dark)
    for (let j = -12; j <= 11; j += 4) r(x + j, t + 11, 1, 5, dark)
    poly([x - 10, t + 5, x - 8, t + 1, x, t - 7, x + 8, t + 1, x + 10, t + 5], dark)
    poly([x - 8, t + 3, x - 7, t + 1, x, t - 5, x + 7, t + 1, x + 8, t + 3], tile)
    poly([x - 8, t + 3, x - 7, t + 1, x, t - 5, x + 1, t + 3], orange)
    line(x - 8, t + 2, x - 1, t - 4, beam)
    r(x - 10, t + 3, 20, 2, night)
    r(x - 1, t - 15, 2, 11, dark)
    pt(x, t - 15, ivory)
    if (lit) glow(x, t + 9, 15, '#ffbe54', 0.6)
  }
  function beacon(b, x, y, t, lit = true) {
    const { line, r, poly, glow, alpha, c } = b
    const a = ((t - 30) * PI) / 94
    if (lit) {
      const k = cos(a),
        length = round(min(122, b.w * 0.3) * sin(a))
      if (abs(length) > 3) {
        const g = c.createLinearGradient(x, y, x + length, y)
        g.addColorStop(0, '#fffacc')
        g.addColorStop(0.4, '#ffe69d92')
        g.addColorStop(1, '#ffd98400')
        alpha(0.58 + 0.36 * k, () =>
          poly([x, y - 2, x + length, y - 14 - k * 3, x + length, y + 17 + k * 3, x, y + 2], g)
        )
      }
      r(x - 1 + sin(a) * 4, y - 2, 2, 4, ivory)
      glow(x, y, 19, '#ffdb7b', 0.36 + 0.6 * max(0, k) ** 16)
    } else {
      r(x - 1, y, 2, 2, '#446673')
      if (t % 110 < 5) r(x - 1, y, 2, 1, '#bc9565')
    }
    for (let j = 0; j < 12; j++) {
      const sy = y - 23 + round(sin(t * 0.41 - j * 0.52)) + (j > 9 ? 1 : 0)
      r(x + 1 + j, sy, 1, 4, j < 4 ? red : '#a6403d')
      r(x + 1 + j, sy, 1, 1, cider)
    }
  }
  function trawler(b, x, y, d = 1, lit = true) {
    const { line, r, poly, pt } = b
    poly([x - 20, y - 7, x + 21, y - 7, x + 15, y, x - 14, y], dark)
    r(x - 18, y - 5, 34, 2, red)
    r(x - 20, y - 7, 40, 1, white)
    r(x - 7, y - 13, 15, 6, edge)
    r(x - 6, y - 12, 13, 5, rope)
    r(x - 1, y - 17, 8, 5, shadow)
    r(x - 1, y - 16, 7, 3, ivory)
    for (const a of [-5, -1, 3]) r(x + a, y - 11, 3, 3, lit ? beam : metal)
    r(x - 2, y - 18, 10, 2, night)
    r(x - 6, y - 26, 1, 14, dark)
    r(x - 8, y - 23, 6, 1, edge)
    r(x - 6, y - 27, 1, 1, lit ? beam : red)
    line(x - 15, y - 8, x - 6, y - 24, shadow)
    line(x + 16, y - 7, x - 5, y - 22, shadow)
    r(x + 12, y - 10, 4, 3, metal)
    r(x - 15, y - 1, 28, 1, shadow)
    r(x - 19, y, 13, 1, surf)
    r(x + 6, y, 15, 1, white)
  }
  function gulls(b, t, x, y, scale = 1, shade = shadow) {
    for (const [i, j, p] of [
      [0, 0, 1],
      [13, -7, 6],
      [20, 2, 11],
      [-11, -4, 8],
    ]) {
      const u = x + round(i * scale + sin((t + p) * 0.018) * 15),
        v = y + round(j * scale + sin(t * 0.072 + p) * 2)
      const d = round(sin((t + p) * 0.39))
      b.r(u - 2, v, 2, 1, shade)
      b.r(u, v + 1, 1, 1, shade)
      b.r(u + 1, v, 2, 1, shade)
      if (d) {
        b.pt(u + 3, v + d, shade)
        b.pt(u - 3, v + d, shade)
      }
    }
  }
  return { lamp, wire, platform, dock, crate, rocks, bush, cottage, lighthouse, beacon, trawler, gulls }
})()
