// The two disciplines share a shoreline. Draw on an integer grid, then scale with nearest-neighbour pixels.
function drawCoast(canvas, chemistry = false) {
  const target = canvas.getContext('2d', { alpha: false }),
    w = 560,
    h = 154
  canvas.width = w
  canvas.height = h
  function layer() {
    const el = document.createElement('canvas')
    el.width = w
    el.height = h
    return el
  }
  const season = shoreSeason(),
    palette = shoreSeasons[season],
    night = season === 'night',
    snow = season === 'christmas',
    spring = season === 'spring'
  const flags = portFlags()
  const light = flags[2]
  const sky = layer(),
    floating = layer(),
    horizon = layer(),
    headland = layer(),
    foreground = layer()
  let ctx = sky.getContext('2d')
  let n = 5908
  const r = (m) => Math.floor(((n = (1664525 * n + 1013904223) >>> 0) / 4294967296) * m)
  const rect = (x, y, a, b, c) => {
    ctx.fillStyle = c
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b))
  }
  const line = (x, y, x1, y1, c, k = 1) => {
    let d = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x), Math.abs(y1 - y))))
    for (let i = 0; i <= d; i++) rect(x + ((x1 - x) * i) / d, y + ((y1 - y) * i) / d, k, k, c)
  }
  const disc = (x, y, z, c) => {
    for (let j = -z; j <= z; j++) {
      let a = Math.round(Math.sqrt(z * z - j * j))
      rect(x - a, y + j, a * 2 + 1, 1, c)
    }
  }
  const poly = (pts, c) => {
    let ys = pts.map((p) => p[1])
    for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
      let a = []
      pts.forEach(([x1, y1], i) => {
        let [x2, y2] = pts[(i + 1) % pts.length]
        if ((y1 <= y && y < y2) || (y2 <= y && y < y1))
          a.push(Math.round(x1 + ((y - y1) * (x2 - x1)) / (y2 - y1)))
      })
      a.sort((x, y) => x - y)
      for (let k = 0; k + 1 < a.length; k += 2) rect(a[k], y, a[k + 1] - a[k], 1, c)
    }
  }
  const navy = '#203e49',
    pine = '#215557',
    green = '#37775f',
    lime = '#c1cd75',
    deep = '#2c605d',
    sun = '#fff5cd',
    paper = '#fff7df',
    red = '#cf5637',
    orange = '#fa9151'
  const fill = ctx.createLinearGradient(0, 0, 0, 106)
  const skyStops = season === 'island' && chemistry ? ['#94b9d5', '#ffd4a7', '#fff2d3'] : palette.sky
  for (const [i, pos] of [0, 0.65, 1].entries()) fill.addColorStop(pos, skyStops[i])
  rect(0, 0, w, h, fill)
  function cloud(x, y, width) {
    let count = width / 4
    for (let i = 0; i < count; i++) {
      let p = i / count,
        z =
          Math.round(
            (Math.max(
              0,
              Math.sin(p * Math.PI) + 0.33 * Math.sin(4 * p * Math.PI) + 0.12 * Math.sin(11 * p * Math.PI)
            ) *
              width) /
              9
          ) + r(2)
      rect(x + i * 4, y - z, 4, z + 1, '#faf6e2')
      if (i % 3 !== 0) rect(x + i * 4, y, 5, r(2) + 1, '#f6eede')
    }
    rect(x - 11, y + 3, 24, 1, paper)
    rect(x + width - 16, y + 3, 32, 1, paper)
  }
  ctx = floating.getContext('2d')
  cloud(253, 51, 73)
  cloud(335, 70, 47)
  cloud(458, 57, 103)
  cloud(522, 24, 51)
  cloud(216, 84, 66)
  ctx = sky.getContext('2d')
  const halo = ctx.createRadialGradient(358, 43, 15, 358, 43, 65)
  halo.addColorStop(0, '#ffea9866')
  halo.addColorStop(1, '#ffe1b100')
  rect(282, 0, 160, 109, halo)
  if (!night) {
    disc(359, 43, 15, '#fff1bb')
    disc(359, 43, 13, '#fff4ce')
  }
  if (night) {
    for (let dy = -14; dy <= 14; dy++)
      for (let dx = -14; dx <= 14; dx++) {
        if (dx * dx + dy * dy > 196 || (dx - 6) ** 2 + (dy + 5) ** 2 < 183) continue
        rect(359 + dx, 43 + dy, 1, 1, '#fff4ce')
      }
    for (let i = 0; i < 72; i++) {
      const x = 244 + ((i * i * 13 + 17 * i) % 314),
        y = 3 + ((i * 31) % 65)
      if (Math.abs(x - 359) < 19 && Math.abs(y - 43) < 19) continue
      rect(x, y, 1, 1, i % 2 ? '#eddfb4' : '#b5dcf1')
      if (!(i % 11)) {
        rect(x - 1, y, 3, 1, '#fff4da')
        rect(x, y - 1, 1, 3, '#fff4da')
      }
    }
  } else rect(337, 51, 34, 1, paper)
  ctx = horizon.getContext('2d')
  for (let j = 0; j < 3; j++) {
    for (let x = 146; x < 560; x++) {
      let d = Math.sin(x * 0.061 + j * 2.1) * 7 + Math.sin(x * 0.122 + j) * 2.6 + Math.sin(x * 0.37 + j) * 1.1
      let t =
        99 +
        j * 6 -
        Math.max(0, 1 - Math.abs(x - [309, 271, 423][j]) / 59) * 20 -
        Math.max(0, 1 - Math.abs(x - [488, 523, 545][j]) / 62) * 32 +
        d
      let y = Math.min(108, Math.round(t / 2) * 2)
      if (y < 106)
        rect(
          x,
          y,
          1,
          107 - y,
          (chemistry ? ['#debba8', '#bd9f98', '#849598'] : ['#abcdd0', '#83b4bb', '#6e9fa6'])[j]
        )
      if (j == 1 && r(3) == 0) rect(x, y - r(3), 1, 4, chemistry ? '#bd9f98' : '#83b4bb')
    }
  }
  for (let x = 0; x < 560; x++)
    for (let y = 106; y < 154; y += 3) {
      rect(
        x,
        y,
        1,
        3,
        ['#81c5c0', '#7fc5be', '#6ebcb9', '#66b9b5', '#62b6b3', '#57adac', '#4aa5a3', '#479fa0'][
          Math.floor((y - 106) / 6)
        ]
      )
    }
  rect(0, 106, 560, 1, paper)
  for (let i = 0; i < 600; i++) {
    let x = r(560),
      y = 107 + r(48)
    rect(
      x,
      y,
      1 + r(10),
      1,
      Math.abs(x - 360) < 4 + r(17) ? sun : ['#d6ead0', '#83c9be', '#88c8c6', '#529fa4'][r(4)]
    )
  }
  function boat(x, y, s) {
    line(x, y, x, y - 12 * s, navy)
    poly(
      [
        [x - 1, y - 12 * s],
        [x - 1, y - 2],
        [x - 6 * s, y - 2],
      ],
      paper
    )
    poly(
      [
        [x + 2, y - 8 * s],
        [x + 2, y - 2],
        [x + 5 * s, y - 2],
      ],
      sun
    )
    rect(x - 6 * s, y, 13 * s, 1, navy)
    rect(x - 4 * s, y + 1, 8 * s, 1, deep)
    rect(x - 2, y + 3, 10, 1, paper)
  }
  ctx = headland.getContext('2d')
  function tree(x, y, s, c1, c2) {
    rect(x - 1, y - s, 2, s, navy)
    for (let k = 0; k < 5; k++) {
      let b = Math.round(s * (0.38 + k * 0.13))
      for (let j = 0; j < Math.round(s * 0.32); j += 2) {
        let z = 1 + Math.floor(j * 0.47) + r(2)
        rect(x - z, y - s + b + j - Math.floor(s * 0.32), z * 2 + 1, 2, c1)
        rect(x - z, y - s + b + j - Math.floor(s * 0.32), Math.floor(z * 0.76), 1, c2)
      }
    }
  }
  poly(
    [
      [173, 155],
      [239, 138],
      [263, 144],
      [276, 148],
      [296, 150],
      [308, 155],
    ],
    '#5c928c'
  )
  for (let x = 197; x < 268; x += 3) tree(x, 144 + r(12), 8 + r(13), '#588780', '#92b5a3')
  const cliff = [
    [366, 153],
    [377, 144],
    [387, 143],
    [387, 134],
    [398, 131],
    [402, 115],
    [410, 113],
    [412, 102],
    [424, 102],
    [432, 95],
    [462, 95],
    [519, 81],
    [560, 87],
    [560, 155],
    [366, 155],
  ]
  poly(cliff, '#456166')
  for (let i = 0; i < 150; i++) {
    let x = 384 + r(178),
      y = Math.max(93, 146 - (x - 382) * 0.84) + r(46)
    let a = 2 + r(10),
      b = 5 + r(22)
    rect(x, y, a, b, ['#35585c', '#718078', '#586962', '#294f58', '#948a75'][r(5)])
    rect(x, y, a, 2, '#b1a17b')
  }
  for (let i = 0; i < 75; i++) {
    let x = 387 + r(173),
      y = Math.max(94, 141 - (x - 386) * 0.96) - r(5)
    rect(x, y, 7 + r(10), 6 + r(5), ['#719355', '#719251', '#82a35c', deep][r(4)])
    rect(x, y, 9, 2, lime)
  }
  for (let i = 0; i < 13; i++) tree(493 + r(70), 92 + r(9), 21 + r(34), pine, '#558760')
  for (let i = 0; i < 6; i++) tree(410 + r(25), 108 - r(6), 12 + r(18), green, '#82a157')
  function house(x, y, z) {
    rect(x, y - 11, z, 12, paper)
    rect(x + z - 7, y - 11, 7, 12, '#94afa6')
    rect(x + 4, y - 6, 4, 7, navy)
    rect(x + 12, y - 8, 4, 4, pine)
    rect(x + z - 6, y - 6, 3, 4, navy)
    rect(x + z - 9, y - 21, 3, 8, navy)
    poly(
      [
        [x - 3, y - 11],
        [x + 3, y - 17],
        [x + z - 4, y - 17],
        [x + z + 3, y - 11],
      ],
      red
    )
    rect(x + 3, y - 17, z - 6, 1, orange)
    rect(x - 3, y - 11, z + 6, 2, '#774c3c')
  }
  house(474, 95, 29)
  house(497, 100, 23)
  if (!chemistry) {
    const x = 456
    rect(x - 16, 95, 35, 5, navy)
    for (let i = 0; i < 60; i++) {
      let a = 8 + Math.floor(i * 0.1),
        stripe = (i >= 13 && i < 23) || (i >= 39 && i < 49)
      rect(x - a, 36 + i, a * 2, 1, stripe ? red : paper)
      rect(x + 4, 36 + i, a - 4, 1, stripe ? '#a33f32' : '#a1b6ac')
      rect(x - a, 36 + i, 3, 1, stripe ? orange : sun)
    }
    for (let y of [41, 65, 87]) {
      rect(x - 3, y, 4, 6, navy)
      rect(x - 4, y + 6, 6, 1, '#86948c')
    }
    rect(x - 9, 21, 18, 15, navy)
    rect(x - 7, 23, 14, 10, '#ffb959')
    rect(x - 5, 24, 6, 9, sun)
    for (let a of [-4, 3]) rect(x + a, 22, 1, 11, navy)
    rect(x - 14, 34, 28, 3, navy)
    rect(x - 13, 29, 26, 1, navy)
    for (let i = -13; i <= 13; i += 4) rect(x + i, 29, 1, 6, navy)
    poly(
      [
        [x - 11, 21],
        [x, 11],
        [x + 11, 21],
      ],
      red
    )
    line(x - 9, 20, x, 12, orange)
    rect(x - 11, 20, 22, 2, navy)
    rect(x, 5, 1, 9, navy)
  } else {
    rect(429, 54, 49, 44, navy)
    rect(431, 55, 44, 42, paper)
    rect(460, 55, 16, 42, '#a3bcb3')
    disc(453, 58, 25, navy)
    disc(453, 58, 23, '#5a8788')
    disc(449, 57, 20, '#98b8b1')
    disc(447, 56, 17, paper)
    for (let x of [447, 451]) line(x, 34, x - 7, 57, navy, 3)
    rect(427, 56, 52, 4, navy)
    rect(431, 61, 42, 2, red)
    for (let x = 435; x < 471; x += 8) rect(x, 69, 4, 14, navy)
    rect(435, 90, 40, 8, pine)
    rect(444, 87, 10, 11, navy)
    line(449, 50, 418, 23, navy, 7)
    line(449, 50, 418, 23, '#557073', 4)
    line(414, 26, 423, 17, navy, 4)
  }
  for (let x = 414; x < 520; x += 7) {
    let y = x < 444 ? 103 : 100
    rect(x, y - 5, 1, 6, navy)
    rect(x, y - 4, 7, 1, deep)
  }
  for (let i = 0; i < 60; i++) {
    let x = 397 + r(170),
      y = Math.max(98, 139 - (x - 390) * 0.69) + r(9)
    rect(x, y, 3 + r(9), 4 + r(5), [green, pine, '#578948', '#739944'][r(4)])
  }
  // Light on the ridge and a wooden stair to the landing stage.
  for (let i = 0; i < 31; i++) {
    let x = 418 + r(80),
      y = 102 + r(7)
    rect(x, y, 1, 2, deep)
    rect(x - 1, y - 1, 2, 1, [sun, orange, paper, lime][r(4)])
  }
  for (let i = 0; i < 11; i++) {
    const x = 432 - i * 4,
      y = 110 + i * 3
    if (i % 2 === 0) {
      rect(x, y - 4, 1, 7, navy)
      line(x, y - 3, x + 8, y - 9, deep)
    }
    rect(x, y, 10, 3, navy)
    rect(x + 1, y + 1, 9, 2, '#905a3e')
    rect(x, y, 10, 1, '#e8bb71')
  }
  rect(376, 142, 20, 3, navy)
  rect(376, 142, 20, 1, '#f5be73')
  for (const x of [378, 386]) rect(x, 140, 2, 10, navy)
  ctx = foreground.getContext('2d')
  for (let i = 0; i < 17; i++)
    tree(478 + r(90), 163 + r(12), 32 + r(46), [navy, '#1f4648', pine][r(3)], '#447761')
  for (let i = 0; i < 20; i++) {
    let x = 349 + r(128),
      y = 160 - r(10)
    disc(x, y, 3 + r(8), pine)
    rect(x, y - 6, 5, 2, green)
  }
  // Apply tints to the cached layers, once per scene. Keep the silhouette
  // of each tree, the original pixel grid and readable foreground text.
  function tint(cv, color) {
    const c = cv.getContext('2d')
    c.save()
    c.globalCompositeOperation = 'source-atop'
    c.fillStyle = color
    c.fillRect(0, 0, w, h)
    c.restore()
  }
  if (night) {
    tint(floating, '#385b81d9')
    tint(horizon, '#0c2548ae')
    tint(headland, '#11224172')
    tint(foreground, '#091d3c9e')
  } else if (snow) {
    tint(headland, '#96bbe039')
    tint(horizon, '#6c94b045')
  } else if (spring) {
    tint(horizon, '#ca725337')
    tint(headland, '#ff8d4922')
  }
  ctx = headland.getContext('2d')
  if (snow) {
    for (let i = 0; i < 32; i++) rect(415 + i * 4, 101 - ((i * 13) % 3), 4, 2, i % 2 ? '#eef6f8' : '#d2e7f4')
    const x = 521
    rect(x - 1, 77, 3, 24, navy)
    for (let i = 0; i < 5; i++) {
      const y = 54 + i * 8,
        width = 4 + i * 2
      for (let j = 0; j < 7; j++) {
        const a = Math.floor((width * (j + 2)) / 8)
        rect(x - a, y + 2 * j, a * 2 + 1, 2, j < 3 ? '#e6f6ff' : j < 6 ? pine : navy)
      }
      for (let j = 0; j < 3; j++)
        rect(
          x - width + 3 + ((i * 9 + j * 5) % (width * 2 - 3)),
          y + 7 + ((j * 2) % 5),
          2,
          2,
          [red, sun, orange][(j + i) % 3]
        )
    }
    rect(x - 1, 49, 3, 8, '#f6be60')
    rect(x - 3, 51, 7, 3, '#ffda74')
    rect(x, 50, 1, 5, '#fffde1')
  } else if (spring) {
    for (const x of [405, 525]) {
      rect(x, 57, 2, 46, navy)
      rect(x - 6, 56, 14, 2, pine)
      rect(x - 4, 58, 1, 6, navy)
      rect(x - 7, 63, 8, 2, navy)
      rect(x - 9, 65, 12, 11, '#992e2a')
      rect(x - 8, 66, 10, 9, '#e24832')
      rect(x - 6, 66, 2, 9, '#ffa24e')
      rect(x - 3, 66, 2, 9, '#ff6742')
      rect(x - 7, 75, 8, 2, '#f8bc62')
      rect(x - 4, 77, 2, 6, red)
      rect(x - 4, 79, 2, 2, sun)
    }
  }
  if (light >= 1) {
    for (const x of [378, 386]) {
      rect(x, 137, 2, 4, navy)
      rect(x - 1, 135, 4, 2, orange)
      rect(x, 135, 2, 2, sun)
    }
    if (chemistry) {
      for (let i = 0; i < 5; i++) rect(436 + i * 8, 71, 3, 10, sun)
    } else {
      for (const y of [41, 65, 87]) rect(454, y + 1, 2, 4, sun)
    }
  }
  ctx = foreground.getContext('2d')
  const mist = ctx.createLinearGradient(147, 0, 323, 15)
  mist.addColorStop(0, palette.mist)
  mist.addColorStop(0.37, palette.mist + 'e8')
  mist.addColorStop(0.77, palette.mist + '33')
  mist.addColorStop(1, palette.mist + '00')
  rect(0, 0, w, h, mist)

  // A few frames of the same explorer used on the map.
  const walker = dockArt.player(tripLook()),
    blink = dockArt.player(tripLook(), 0, true)
  const ripples = Array.from({ length: 82 }, () => [248 + r(190), 108 + r(47), 2 + r(8), r(60)])
  const flock = [
    [319, 36],
    [309, 31],
    [329, 29],
    [392, 60],
    [398, 57],
    [276, 67],
  ]
  ctx = target
  ctx.imageSmoothingEnabled = false
  const lampGlass = ctx.createRadialGradient(456, 27, 1, 456, 27, 21)
  lampGlass.addColorStop(0, '#fffdd5da')
  lampGlass.addColorStop(0.34, '#ffe88082')
  lampGlass.addColorStop(1, '#fff0b700')
  function frame(t) {
    const wave = (a, period, phase = 0) => Math.round(a * Math.sin(phase + (t * Math.PI * 2) / period))
    ctx.drawImage(sky, 0, 0)
    ctx.globalAlpha = night ? 0.4 : 1
    ctx.drawImage(floating, wave(17, 1050), 0)
    ctx.globalAlpha = 1
    ctx.drawImage(horizon, 0, 0)
    ctx.globalAlpha = night ? 0.44 : 1
    for (const [x, y, len, phase] of ripples) {
      const d = (phase + t) % 60
      if (d > 44) continue
      const u = x - Math.floor(d / 7)
      rect(
        u,
        y,
        Math.round(len * Math.sin(d / 14)),
        1,
        Math.abs(u - 360) < 13 ? '#fff9c5' : d > 30 ? '#86d3bd' : '#caebd6'
      )
      if (len > 7 && d > 16 && d < 20) rect(u + 3, y - 1, 1, 3, sun)
    }
    ctx.globalAlpha = 1
    boat(330 + wave(31, 812), 123 + wave(1, 44), 1.2)
    boat(376 - wave(15, 658), 111 + wave(1, 43, 3), 0.7)
    flock.forEach(([x, y], i) => {
      const speed = i < 3 ? 440 : i < 5 ? 310 : 510
      x += wave(i < 3 ? 27 : 18, speed)
      y += wave(3, 144, i * 0.8)
      const flap = wave(1, 14, i)
      rect(x - 2, y, 2, 1, navy)
      rect(x, y + 1, 1, 1, navy)
      rect(x + 1, y, 2, 1, navy)
      if (flap !== 0) {
        rect(x - 3, y + flap, 1, 1, navy)
        rect(x + 3, y + flap, 1, 1, navy)
      }
    })
    // Project a turning lantern into the picture plane. The far pass is
    // dimmer, the near pass lights the lens, and neither moves the tower.
    const angle = (t * Math.PI * 2) / 196 - 1.55
    const facing = Math.cos(angle)
    const size = Math.round([60, 84, 126, 165][light] * Math.sin(angle))
    if (!chemistry) {
      ctx.globalAlpha = (0.64 + 0.36 * facing) * [0.29, 0.64, 0.92, 1][light]
      const glow = ctx.createLinearGradient(456, 28, 456 + (size || 1), 28)
      glow.addColorStop(0, '#fff9b9e0')
      glow.addColorStop(0.45, '#fff7bb96')
      glow.addColorStop(1, '#fff8c500')
      poly(
        [
          [456, 25],
          [456 + size, 13 - Math.round(4 * facing)],
          [456 + size, 42 + Math.round(4 * facing)],
          [456, 31],
        ],
        glow
      )
      ctx.globalAlpha = 1
    }
    for (let i = 0; i < 5; i++) {
      const d = (t + i * 12) % 60
      ctx.globalAlpha = 0.55 * (1 - d / 60)
      const x = 495 + Math.round(d * d * 0.004) + wave(1, 65, i),
        y = 74 - Math.floor(d * 0.36)
      rect(x - 1, y, 3 + Math.floor(d / 12), 2, paper)
      rect(x, y - 1, 2 + Math.floor(d / 14), 1, paper)
    }
    ctx.globalAlpha = 1
    ctx.drawImage(headland, 0, 0)
    if (!chemistry) {
      for (let j = 0; j < 10; j++) {
        const y = 5 + wave(1, 15, -j * 0.52)
        rect(457 + j, y, 1, 4, j < 4 ? red : '#c24432')
        rect(457 + j, y, 1, 1, orange)
      }
      ctx.globalAlpha = (0.23 + 0.77 * Math.max(0, facing) ** 12) * (light ? 1 : 0.45)
      rect(435, 6, 42, 42, lampGlass)
      ctx.globalAlpha = 1
      const lit = 455 + Math.round(5 * Math.sin(angle))
      rect(lit, 24, 2, 5, facing > 0.94 ? '#fffef5' : sun)
    } else {
      for (let i = 0; i < 5; i++) {
        if (light) continue
        const d = (t + 14 * i) % 90
        if (d < 51) rect(436 + i * 8, 71, 3, 10, d < 43 ? '#ffca72' : '#f6a859')
      }
    }
    ctx.save()
    if (flags[2]) {
      rect(368, 135, 2, 8, navy)
      rect(367, 134, 4, 4, orange)
      rect(368, 134, 2, 3, paper)
    }
    ctx.translate(444, 77)
    ctx.scale(-1, 1)
    ctx.drawImage(t % 99 < 2 ? blink : walker, 0, 0, 28, 40, 0, 0, 20, 29)
    ctx.restore()
    if (snow)
      for (let j = 0; j < 35; j++) {
        const x = 279 + ((j * 43) % 275) + wave(4, 115, j),
          y = (j * 29 + Math.floor(t / (2 + (j % 2)))) % 150
        rect(x, y, 1 + (j % 2), 1 + (j % 2), paper)
      }
    if (spring)
      for (let j = 0; j < 10; j++) {
        const x = 299 + ((j * 57) % 241) + wave(6, 138, j),
          y = 22 + ((j * 23) % 76) + wave(3, 130, j)
        if ((x - 359) ** 2 + (y - 43) ** 2 < 360) continue
        rect(x, y, 3, 3, '#d75435')
        rect(x + 1, y + 1, 1, 3, '#ffc76e')
      }
    ctx.drawImage(foreground, 0, 0)
  }
  islandMotion.register(canvas, frame)
}
