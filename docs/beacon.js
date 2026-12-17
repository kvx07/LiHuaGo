'use strict'
// A dusk walk, built on a 300 x 174 grid. The art is made of three cached layers.
// The lamps correspond to the checkpoints in the actual trip, including shorter trips.
function lightWalk(canvas, count, done, chem) {
  const w = 300,
    h = 174
  canvas.width = w
  canvas.height = h
  const scene = canvas.getContext('2d', { alpha: false })
  const layer = () => {
    const image = document.createElement('canvas')
    image.width = w
    image.height = h
    return image.getContext('2d')
  }
  const skyline = layer(),
    coast = layer(),
    rock = layer(),
    person = layer()
  let ctx = skyline
  let seed = chem ? 481004 : 902992
  const dice = (k) => Math.floor(((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296) * k)
  const { round, abs, sqrt, sin, cos, min, max } = Math
  const deep = '#122b40',
    navy = '#232f50',
    shadow = '#173752',
    blush = '#fc996c',
    ivory = '#ffedb1',
    lemon = '#fff9cc',
    glow = '#ffc65a'
  function dot(x, y, c, a = 1, b = 1) {
    ctx.fillStyle = c
    ctx.fillRect(round(x), round(y), round(a), round(b))
  }
  function line(x, y, u, v, c, width = 1) {
    const n = max(1, abs(u - x), abs(v - y))
    for (let k = 0; k <= n; k++) dot(x + ((u - x) * k) / n, y + ((v - y) * k) / n, c, width, width)
  }
  function disc(x, y, r, c) {
    for (let i = -r; i <= r; i++) {
      const s = round(sqrt(r * r - i * i))
      dot(x - s, y + i, c, s * 2 + 1)
    }
  }
  function halo(x, y, r, c) {
    const paint = ctx.createRadialGradient(x, y, 0, x, y, r)
    paint.addColorStop(0, c)
    paint.addColorStop(1, c.slice(0, 7) + '00')
    dot(x - r, y - r, paint, r * 2, r * 2)
  }
  function wash(y, b, stops) {
    const sky = ctx.createLinearGradient(0, y, 0, y + b)
    for (const [s, c] of stops) sky.addColorStop(s, c)
    dot(0, y, sky, w, b)
  }
  wash(
    0,
    98,
    chem
      ? [
          [0, '#253064'],
          [0.42, '#735d9a'],
          [0.74, '#de8298'],
          [1, '#ffca87'],
        ]
      : [
          [0, '#112653'],
          [0.42, '#295b92'],
          [0.74, '#6199b9'],
          [1, '#f0bf9d'],
        ]
  )
  const moon = chem ? 85 : 67
  const stars = Array.from({ length: 64 }, (_, i) => [dice(w), dice(66), dice(94), i % 12 === 1])
  halo(moon, 39, 51, chem ? '#ffb269bf' : '#ffdf99a0')
  disc(moon, 39, 16, '#fff2ac33')
  disc(moon, 39, 14, '#ffdd99')
  disc(moon, 38, 13, lemon)
  dot(moon - 6, 30, '#fffdf3', 8)
  dot(moon - 10, 32, '#fffdf3', 3)
  for (let i = 0; i < 15; i++) {
    const x = dice(271) - 6,
      y = 45 + dice(39)
    const body = chem ? '#ffc0a868' : '#b6d3e756'
    dot(x, y, body, 18 + dice(30), 2)
    dot(x + 5, y - 2, body, 11 + dice(15), 2)
    dot(x + 9, y - 4, body, 4 + dice(6), 2)
    dot(x + 12, y + 4, '#fff3c686', 20 + dice(10))
  }
  ctx = coast
  function ridges(base, ampl, f, c) {
    let m = 0
    for (let x = 0; x < w; x += 2) {
      const y = round(
        base -
          ampl * (sin(x * 0.048 + f) * 0.43 + 0.6 * abs(cos(x * 0.074 + f)) + 0.17 * sin(0.22 * x + f)) +
          m
      )
      dot(x, y, c, 2, 105 - y)
      m = m * 0.68 + dice(3) - 1
    }
  }
  ridges(85, 19, 2, chem ? '#9b6d92' : '#5a78a3')
  ridges(94, 17, 0, chem ? '#644f7e' : '#405b89')
  ridges(101, 13, 1, chem ? '#403965' : '#243e6d')
  for (let i = 0; i < 55; i++) {
    const x = dice(220) - 4,
      y = 95 + dice(6)
    dot(x, y, navy, 3 + dice(4), 102 - y)
    dot(x + 1, y + 1, dice(4) ? '#ffca7b' : '#95b0c9', 1 + dice(2))
  }
  wash(
    102,
    72,
    chem
      ? [
          [0, '#aa7699'],
          [0.2, '#5a5c91'],
          [0.6, '#304874'],
          [1, '#193855'],
        ]
      : [
          [0, '#447cb0'],
          [0.23, '#326c96'],
          [0.58, '#235476'],
          [1, '#15354e'],
        ]
  )
  for (let i = 0; i < 270; i++) {
    dot(dice(225), 102 + dice(70), dice(2) ? '#a3e5eb47' : '#14295855', 1 + dice(10))
  }
  for (let i = 0; i < 75; i++) {
    const y = 102 + dice(70),
      spread = 7 + round((y - 100) / 3)
    dot(moon + dice(spread * 2) - spread, y, chem ? '#ffcf996e' : '#aadddb42', 2 + dice(9))
  }
  ctx = rock
  const places = [
    [24, 149],
    [79, 132],
    [132, 113],
    [187, 97],
    [237, 79],
  ]
  const camps = Array.from({ length: count }, (_, i) => places[round((i * 4) / (count - 1))])
  const finish = [259, 79]
  function pine(x, y, k, near) {
    const trunk = near ? '#122f37' : '#1b3549',
      left = near ? '#315465' : '#38707a',
      right = near ? '#0b2432' : '#153852'
    dot(x - 1, y - k + 2, trunk, 3, k)
    for (let v = 2; v < k - 3; v++) {
      const span = round((v % 7) * 0.55 + 0.13 * v)
      dot(x - span, y - k + v, left, span + 1)
      dot(x, y - k + v, right, span + 2)
      if (v % 3 === 2) dot(x - span, y - k + v, near ? '#416067' : '#57a18a', 2)
      if (v % 7 === 6) dot(x - span + 2, y - k + v, trunk, span * 2)
    }
    dot(x, y - k, trunk, 1, 3)
  }
  function hill(x1, x2, y) {
    const face = ['#24354d', '#27354b', '#364563', '#2e455a', '#3a4e65', '#31445d']
    for (let x = x1 + 2; x < x2; x += 3) {
      const n = min(5, round(min(x - x1, x2 - x) / 3))
      const dy = y + 2 + max(0, 5 - n)
      dot(x, dy, shadow, 4, h)
      let top = dy + 1
      while (top < h) {
        const z = 5 + dice(21)
        dot(x + dice(2), top, face[dice(face.length)], 3 + dice(5), z)
        top += z + 1
      }
      const falling = 4 + dice(9)
      dot(x, dy, '#32635e', 4, falling)
      dot(x, dy + falling - 2, '#255653', 4, 2)
      dot(x, dy - 1, '#769663', 4, 4 + dice(4))
      dot(x, dy - 1, '#516e4e', 4, 2)
    }
    dot(x1 + 5, y - 1, '#58a26c', x2 - x1 - 6, 4)
    for (let t = 0; t < (x2 - x1) / 2; t++) {
      const x = x1 + 4 + dice(x2 - x1 - 6)
      dot(x, y - dice(3), dice(3) ? '#69965c' : '#a7b466', 2, 2)
      if (dice(9) === 0) dot(x, y - 3, blush, 1, 2)
    }
  }
  // Small rocky spurs and a set of timber steps.
  for (const [x, y, k] of [
    [65, 132, 21],
    [98, 134, 13],
    [114, 115, 24],
    [153, 119, 18],
    [171, 97, 31],
    [207, 105, 26],
    [222, 81, 18],
    [293, 82, 39],
  ]) {
    pine(x, y, k, false)
  }
  hill(54, 102, 132)
  hill(105, 156, 113)
  hill(159, 211, 97)
  hill(211, 308, 79)
  for (let x = 6; x < 59; x += 14) {
    dot(x, 147, navy, 4, h)
    dot(x + 1, 149, '#885446', 1, h)
    dot(x - 1, 147, '#745044', 6, 3)
  }
  line(9, 153, 23, 167, navy, 2)
  line(22, 166, 37, 152, navy, 2)
  dot(-1, 149, deep, 49, 5)
  dot(-1, 149, '#b07955', 49, 3)
  for (let x = 1; x < 47; x += 6) dot(x, 149, '#e2ba70', 5)
  function pathY(x) {
    const i = places.findIndex(([xx]) => xx >= x)
    if (i === -1) return 79
    if (i === 0) return places[0][1]
    const [a, b] = places[i - 1],
      [u, v] = places[i]
    const t = min(1, max(0, (x - a - 14) / (u - a - 25)))
    return b - round((b - v) * t)
  }
  for (let x = 37; x < 270; x += 3) {
    const y = pathY(x)
    if (x % 9 === 1) {
      dot(x, y, deep, 2, 11)
      line(x + 1, y + 7, x + 7, y + 2, deep)
    }
    dot(x, y, deep, 4, 5)
    dot(x, y, '#81504a', 4, 3)
    dot(x, y, x % 6 === 1 ? '#f0bb77' : '#cb895b', 4)
  }
  function beacon() {
    // Tower with alternating brick stripes, balcony railings and a lamp room.
    for (let y = 36; y <= 79; y++) {
      const s = 6 + Math.floor((y - 36) / 9)
      const scarlet = (y >= 44 && y <= 51) || (y >= 62 && y <= 70)
      dot(273 - s, y, deep, 2 * s + 1)
      dot(274 - s, y, scarlet ? '#db5e4e' : '#f1d9ab', s + 1)
      dot(275, y, scarlet ? '#a13949' : '#9c93a5', s - 2)
      dot(272 + s, y, scarlet ? '#682d49' : '#657392')
    }
    for (const y of [38, 54, 72]) {
      dot(269, y, deep, 4, y === 72 ? 7 : 5)
      dot(270, y + 1, '#fbac59', 2, y === 72 ? 6 : 3)
      dot(270, y + 1, lemon, 1, 2)
    }
    dot(265, 20, deep, 16, 12)
    dot(266, 21, '#4c6184', 14, 10)
    for (let x = 266; x < 279; x += 5) dot(x, 21, '#7da6bf', 3, 7)
    dot(261, 34, deep, 25, 3)
    dot(261, 29, deep, 25)
    for (let x = 261; x < 287; x += 4) dot(x, 29, deep, 1, 5)
    for (let y = 0; y < 7; y++) {
      dot(272 - y, 13 + y, '#ee6546', 1 + y)
      dot(273, 13 + y, '#8a3b4b', 2 + y)
    }
    dot(263, 19, deep, 20, 2)
    dot(272, 6, deep, 1, 8)
    dot(271, 12, deep, 3, 2)
  }
  beacon()
  for (const [x, y, k] of [
    [63, 167, 22],
    [99, 173, 21],
    [114, 175, 42],
    [154, 173, 51],
    [174, 169, 35],
    [196, 168, 57],
    [218, 144, 40],
    [229, 167, 64],
    [247, 173, 47],
    [282, 141, 49],
    [296, 148, 71],
  ]) {
    pine(x, y, k, true)
  }
  for (let x = 58; x < w; x += 9) pine(x, 184, 15 + dice(30), true)
  pixelArt.draw(person, 'player', 0, 0)
  ctx = scene
  const sparks = Array.from({ length: 36 }, () => [dice(300), dice(60), dice(110)])
  const endOf = (i) => (i === count ? finish : camps[i])
  let cleared = done,
    frameAt = 0,
    from = done
  function lantern(x, y, lit, active, tick) {
    const body = lit ? ivory : active ? '#fff3b0' : '#80a8c4'
    const height = y - 24
    dot(x - 1, y - 20, deep, 3, 20)
    dot(x, y - 12, lit ? glow : '#906156', 1, 11)
    dot(x - 3, height - 1, deep, 7, 11)
    dot(x - 4, height, deep, 9, 2)
    dot(x - 2, height + 2, lit ? glow : active ? '#dc784b' : '#587590', 5, 6)
    dot(x - 1, height + 2, body, 2, 5)
    dot(x - 1, height - 2, deep, 3)
    if (lit || active)
      halo(x, height + 5, (lit ? 18 : 10) + 2 * sin(tick / 6 + x), lit ? '#ffbd52a8' : '#ff915e75')
    if (lit) dot(x - 1, height + 3, lemon, 3, 4)
    if (active) {
      const head = round(height - 11 + sin(tick / 4))
      for (let j = 0; j < 5; j++) dot(x - 4 + j, head + j, j < 2 ? lemon : glow, 9 - 2 * j)
    }
  }
  function beam(t) {
    // The lamp rotates. Project both the beam width and reach onto the pixel plane.
    const phase = t * 0.029
    const r = (1 + cos(phase)) * 0.46 + 0.08
    for (let x = 0; x < 272; x++) {
      const d = 272 - x
      if (d > 288 * r) continue
      const a = 3 + round(d * 0.069),
        y = 25 + sin(phase) * 0.085 * d
      ctx.globalAlpha = 0.08 + 0.35 * (1 - d / (295 * r))
      dot(x, y - a, lemon, 1, 2 * a + 1)
      ctx.globalAlpha *= 0.7
      dot(x, y - a * 0.25, lemon, 1, a * 0.5 + 1)
    }
    ctx.globalAlpha = 1
  }
  function paint(t) {
    ctx.drawImage(skyline.canvas, 0, 0)
    for (const [x, y, a, large] of stars) {
      if (abs(x - moon) < 17 && abs(y - 39) < 17) continue
      const shine = sin(t * 0.085 + a)
      dot(x, y, shine > 0.1 ? '#fff6de' : '#b7d6f283')
      if (large && shine > 0.2) {
        dot(x - 1, y, '#faf7d980', 3, 1)
        dot(x, y - 1, '#faf7d980', 1, 3)
      }
    }
    const flash = t % 138
    if (flash < 14)
      for (let k = 0; k < 11; k++) {
        ctx.globalAlpha = (1 - k * 0.08) * (1 - flash / 14)
        dot(197 - 3 * flash + k, 11 + flash - k / 3, lemon, 2)
      }
    ctx.globalAlpha = 1
    if (cleared === count) beam(t)
    ctx.drawImage(coast.canvas, 0, 0)
    for (let k = 0; k < 47; k++) {
      const y = 103 + k * 1.43,
        x = (k * 117 + round(3 * sin(k + t / 9))) % 166
      dot(x, y, abs(x - moon) < 16 ? '#ffeca9' : '#94c6ce99', 1 + round((sin(k + t * 0.3) + 1) * 3))
    }
    const boat = round(126 - (t % 930) * 0.16)
    const by = 112 + round(sin(t * 0.25))
    dot(boat - 6, by, shadow, 12, 2)
    dot(boat - 5, by + 2, deep, 9)
    dot(boat - 2, by - 5, deep, 5, 5)
    dot(boat - 1, by - 4, glow, 3, 2)
    dot(boat - 1, by - 8, shadow, 1, 3)
    dot(boat - 1, by - 8, lemon, 1)
    halo(boat, by - 3, 7, '#ffb04e66')
    for (let x = 0; x < 5; x++) dot(boat + 7 + x * 3, by + 2 + ((x + t) % 2), '#b4dddf86', 2)
    ctx.drawImage(rock.canvas, 0, 0)
    for (let i = 0; i < 10; i++)
      dot(273 + i, 6 + round(sin(t * 0.33 - i * 0.58)), i < 3 ? '#ffb054' : '#ec5341', 1, 4)
    if (cleared === count) {
      dot(266, 21, glow, 14, 8)
      for (let x = 266; x <= 278; x += 5) dot(x, 21, lemon, 3, 7)
      halo(273, 25, 35 + sin(t / 11) * 3, '#ffcc6ecb')
      halo(273, 25, 11, '#ffffd9c0')
    }
    for (const [x, y, k] of sparks) {
      if (sin(t * 0.16 + k) > 0.42)
        dot(
          x + 3 * sin(0.04 * t + k),
          pathY(x) + y - 28 + 2 * cos(0.05 * t + k),
          sin(k + t * 0.2) > 0.4 ? glow : '#ffeca67e'
        )
    }
    camps.forEach(([x, y], i) => lantern(x + 7, y, i < cleared, i === cleared, t))
    const pct = from === cleared || !islandMotion.enabled() ? 1 : min(1, (t - frameAt) / 12)
    if (pct === 1) from = cleared
    const lerp = pct * pct * (3 - 2 * pct)
    const x = round(endOf(from)[0] * (1 - lerp) + endOf(cleared)[0] * lerp) - 4
    const y = pathY(x) + (pct < 1 ? -round(abs(sin(pct * 4 * Math.PI)) * 3) : 0)
    dot(x - 6, pathY(x) - 1, '#112b40a8', 12, 2)
    ctx.drawImage(person.canvas, 0, 0, 24, 24, x - 13, y - 23, 24, 24)
    frame = t
  }
  let frame = 0
  islandMotion.register(canvas, paint)
  return (n) => {
    if (cleared === n) return
    from = cleared
    cleared = n
    frameAt = frame
    paint(frame)
  }
}
