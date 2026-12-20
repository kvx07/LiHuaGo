'use strict'
const stationWalk = (() => {
  const { board, disk, girder, pipe, railing, W, H, Y } = cavernArt
  const {
    random,
    round,
    mix,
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
  const { lamp, wire, bush, crate, platform } = harborProps
  const { abs, min, max, sin, cos, floor, ceil } = Math
  const ink = '#0e1a2b',
    blue = '#233951',
    lead = '#36536b',
    brass = '#e49955',
    gold = '#ffd375',
    felt = '#1d6b70',
    umber = '#553340',
    wood = '#884c42',
    sea = '#113944',
    peacock = '#328681',
    jadeLight = '#71c99e'
  const u = (i) => i * 80 - 40
  function table(b, x, y, w = 34, iron = false) {
    const { r, pt } = b
    for (const k of [-1, 1]) {
      const a = x + k * floor(w * 0.43)
      r(a - 2, y, 5, 17, ink)
      r(a - 1, y, 2, 16, iron ? steel : wood)
      pt(a - 1, y + 10, iron ? silver : gold)
      r(a - 3, y + 13, 7, 3, ink)
    }
    const a = x - w / 2
    r(a, y, w, 6, ink)
    r(a + 1, y + 1, w - 2, 2, iron ? steel : copper)
    r(a + 1, y + 1, w - 2, 1, iron ? surf : gold)
    r(a + 3, y + 4, w - 6, 1, iron ? slate : wood)
  }
  function book(b, x, y, spread = false) {
    const { r, pt, line, poly } = b
    if (!spread) {
      r(x - 8, y - 5, 16, 5, ink)
      r(x - 7, y - 4, 14, 3, copper)
      r(x - 4, y - 3, 11, 2, ivory)
      r(x - 5, y - 4, 2, 3, gold)
      return
    }
    for (const sign of [-1, 1]) {
      const a = x + sign * 9
      poly([a, y - 8, x, y - 6, x, y, a, y - 1], ink)
      poly([a + sign, y - 7, x, y - 6, x, y - 1, a + sign, y - 2], cider)
      line(a, y - 7, x, y - 5, ivory, 4)
      for (let j = 0; j < 2; j++) line(a - sign * 2, y - 7 + j * 2, x + sign * 2, y - 6 + j * 2, '#bb8452')
    }
    r(x, y - 5, 1, 5, wood)
    pt(x + 1, y - 4, beam)
  }
  function observation(b, x, y) {
    const { r, line, oval } = b
    for (let j = -1; j <= 1; j++) {
      line(x - 2, y - 16, x + j * 12, y - 3, ink, 3)
      line(x - 1, y - 15, x + j * 12 + 1, y - 3, j === 0 ? brass : silver)
      r(x + j * 12 - 2, y - 2, 5, 2, ink)
    }
    for (let i = 0; i < 28; i++) {
      const z = x - 13 + i,
        v = round(y - 18 - i * 0.36),
        w = i < 7 ? 5 : i < 21 ? 9 : 11
      r(z, v - w / 2, 1, w, ink)
      r(z, v - w / 2 + 1, 1, w - 2, i < 7 ? steel : wood)
      r(z, v - w / 2 + 2, 1, 2, i < 7 ? silver : gold)
      if ([7, 8, 20, 22, 25].includes(i)) r(z, v - w / 2, 1, w, i === 8 ? cider : ink)
    }
    disk(b, x, y - 16, 4)
    r(x - 15, y - 21, 4, 7, ink)
    r(x - 14, y - 20, 1, 5, silver)
    oval(x + 14, y - 28, 3, 6, ink)
    oval(x + 14, y - 28, 2, 4, peacock)
    oval(x + 15, y - 29, 1, 2, mint)
  }
  function panel(b, x, y, lit, s) {
    const { r, line, pt, poly, glow } = b
    const paint = lit ? jadeLight : gold
    r(x - 16, y - 5, 34, 5, ink)
    r(x - 14, y - 10, 30, 8, shadow)
    r(x - 17, y - 16, 36, 12, ink)
    r(x - 15, y - 15, 31, 10, steel)
    for (let j = 0; j < 6; j++) r(x - 12 + j * 3, y - 13, 1, 6, slate)
    r(x + 7, y - 13, 7, 6, blue)
    r(x + 8, y - 11, 5, 2, paint)
    r(x - 20, y - 19, 41, 4, ink)
    r(x - 18, y - 18, 37, 1, brass)
    r(x - 14, y - 32, 23, 14, ink)
    r(x - 13, y - 31, 21, 12, steel)
    r(x - 12, y - 30, 16, 10, sea)
    for (let i = 0; i < 13; i++) pt(x - 11 + i, y - 25 - round(2 * sin(i * 0.6)), paint)
    r(x + 5, y - 28, 2, 2, paint)
    r(x + 5, y - 24, 2, 3, ink)
    r(x + 11, y - 21, 10, 3, ink)
    const u = lit ? x + 19 : x + 13
    line(x + 15, y - 20, u, y - 28, ink, 3)
    line(x + 16, y - 20, u + 1, y - 27, silver)
    r(u - 1, y - 29, 5, 5, ink)
    r(u, y - 28, 3, 3, lit ? jadeLight : red)
    pt(u + 1, y - 28, ivory)
    if (lit) glow(x - 4, y - 25, 13, '#59f2cd', 0.43)
  }
  function lightTable(b, x, y, lit) {
    const { r, line, pt, oval, poly, glow } = b
    table(b, x, y - 16, 32, true)
    r(x - 11, y - 20, 21, 4, ink)
    r(x - 9, y - 19, 17, 2, steel)
    r(x - 7, y - 23, 15, 4, ink)
    r(x - 6, y - 22, 13, 2, cider)
    oval(x, y - 31, 10, 9, ink)
    oval(x, y - 31, 9, 8, lit ? gold : steel)
    oval(x, y - 31, 7, 7, lit ? ivory : felt)
    r(x - 6, y - 38, 5, 3, lit ? ivory : surf)
    pt(x - 7, y - 35, ivory)
    line(x - 2, y - 31, x - 1, y - 23, wood)
    line(x + 3, y - 31, x + 1, y - 23, wood)
    r(x - 2, y - 31, 6, 1, lit ? cider : gold)
    if (lit) glow(x, y - 32, 22, '#ffc969', 0.47)
    else glow(x, y - 32, 15, '#64e2dc', 0.24)
  }
  function chalkboard(b, x, y, sub, seed) {
    const { r, line, pt } = b
    for (const d of [-1, 1]) {
      line(x + d * 9, y - 22, x + d * 14, y - 3, ink, 4)
      line(x + d * 9 + 1, y - 18, x + d * 14 + 1, y - 2, brass)
    }
    r(x - 20, y - 38, 41, 30, ink)
    r(x - 19, y - 37, 39, 28, copper)
    r(x - 19, y - 37, 39, 1, gold)
    r(x - 17, y - 35, 35, 23, sea)
    r(x - 16, y - 34, 33, 21, '#185354')
    r(x - 20, y - 11, 41, 3, ink)
    r(x - 19, y - 11, 39, 1, brass)
    r(x + 8, y - 13, 6, 2, ivory)
    if (sub === 'C') {
      for (let i = 0; i < 5; i++) {
        r(x - 13, y - 31 + i * 4, 27, 1, steel)
        r(x - 10, y - 29 + i * 4, 6, 1, i % 2 ? gold : ivory)
        r(x + 3, y - 29 + i * 4, 4, 1, i % 2 ? ivory : gold)
      }
      r(x, y - 31, 1, 16, steel)
    } else {
      line(x - 12, y - 16, x + 13, y - 16, ivory)
      line(x - 12, y - 31, x - 12, y - 15, ivory)
      for (let j = 0; j < 5; j++) pt(x - 12 + j * 5, y - 15, ivory)
      line(x - 10, y - 18, x - 2, y - 28, beam)
      line(x - 2, y - 28, x + 6, y - 28, beam)
      line(x + 6, y - 28, x + 12, y - 19, beam)
      r(x - 3, y - 29, 3, 3, ivory)
    }
  }
  function author(b, x, y) {
    const { r, line, pt, oval } = b
    table(b, x, y - 16, 36)
    book(b, x - 5, y - 16, true)
    r(x + 8, y - 22, 8, 6, ink)
    r(x + 9, y - 21, 6, 2, steel)
    r(x + 9, y - 18, 6, 1, silver)
    oval(x + 18, y - 33, 4, 7, ink)
    oval(x + 18, y - 33, 3, 6, surf)
    line(x + 13, y - 23, x + 20, y - 38, ivory)
    line(x + 17, y - 29, x + 21, y - 31, jade)
    pt(x + 18, y - 34, foam)
  }
  function vault(b, x, y, lit) {
    const { r, line, pt, oval, glow, poly } = b
    oval(x, y - 26, 21, 22, ink)
    oval(x, y - 26, 20, 21, wood)
    oval(x, y - 26, 16, 19, brass)
    oval(x, y - 26, 15, 17, ink)
    r(x - 22, y - 27, 44, 27, ink)
    if (lit) {
      oval(x, y - 25, 14, 16, pine)
      r(x - 14, y - 28, 29, 24, pine)
      poly([x - 14, y - 9, x + 8, y - 36, x + 11, y - 33, x - 9, y - 6], jade)
      r(x - 9, y - 7, 18, 2, surf)
      glow(x, y - 15, 21, '#6de7b5', 0.55)
    } else {
      oval(x, y - 26, 14, 16, blue)
      r(x - 14, y - 26, 29, 24, blue)
      for (let i = -12; i < 14; i += 4) {
        const h = 38 - abs(i / 2)
        r(x + i, y - h, 2, h - 3, slate)
      }
      for (const h of [28, 10]) {
        r(x - 14, y - h, 28, 3, ink)
        r(x - 12, y - h, 24, 1, lead)
      }
    }
    for (const d of [-1, 1]) {
      const u = x + d * 19
      r(u - 3, y - 29, 7, 27, wood)
      r(u - 2, y - 28, 2, 26, brass)
      for (const h of [31, 8]) {
        r(u - 4, y - h, 10, 6, ink)
        r(u - 3, y - h + 1, 8, 4, copper)
        r(u - 3, y - h + 1, 8, 1, gold)
      }
      lamp(b, u, y - 22, lit)
    }
    disk(b, x, y - 43, 6, lit ? mint : gold, lit ? jade : copper)
    r(x - 15, y - 3, 31, 2, steel)
    r(x - 10, y - 3, 19, 1, silver)
    poly([x, y - 28, x + 8, y - 20, x, y - 12, x - 8, y - 20], ink)
    poly([x, y - 26, x + 6, y - 20, x, y - 14, x - 6, y - 20], lit ? jadeLight : cider)
    line(x - 3, y - 20, x, y - 24, foam)
    if (lit) glow(x, y - 20, 12, '#82efaf', 0.7)
  }

  function landing(b, wooden, rand, cleared) {
    const { r, pt, line, glow, oval, poly } = b
    r(0, Y, W, H - Y, ink)
    for (let j = 0; j < 7; j++) {
      const start = j * 80,
        x = start + 40,
        up = cleared.includes(j + 1)
      for (let y = Y + 11; y < H; y += 7) {
        const shade = wooden ? '#392c3a' : '#1c2b3d'
        r(start, y, 79, 6, shade)
        for (let i = 0; i < 6; i++)
          r(start + rand() * 70, y + rand() * 5, 2 + rand() * 8, 1, i % 2 ? ink : wooden ? '#54373f' : blue)
      }
      for (const d of [-1, 1]) {
        const v = x + d * 36
        girder(b, v, Y + 7, v - d * 21, Y + 30, 4, wooden ? wood : slate, ink)
        r(v - 2, Y + 8, 6, H - Y, ink)
        r(v, Y + 8, 2, H - Y, wooden ? wood : slate)
        r(v - 3, Y + 15, 8, 5, ink)
        pt(v - 1, Y + 16, steel)
      }
      // Each inspection lamp is wired to the result of one actual activity.
      const y = Y + 19
      r(x - 23, y - 7, 46, 14, ink)
      r(x - 23, y - 7, 46, 1, slate)
      r(x - 26, y - 3, 52, 6, ink)
      for (const sign of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
          const v = x + sign * (12 + k * 4)
          r(v - 1, y - 3, 2, 6, up ? jade : slate)
          r(v - 1, y - 2, 1, 3, up ? surf : steel)
        }
      }
      poly([x, y - 9, x + 10, y, x, y + 10, x - 10, y], up ? jade : slate)
      poly([x, y - 7, x + 8, y, x, y + 8, x - 8, y], ink)
      if (up) {
        poly([x, y - 4, x + 5, y, x, y + 5, x - 5, y], jadeLight)
        pt(x, y - 3, ivory)
        glow(x, y, 14, '#6fffbf', 0.53)
      } else r(x - 1, y - 2, 3, 4, steel)
    }
    platform(b, 0, Y, W, !wooden)
    for (let j = 0; j < 128; j++) {
      const x = round(rand() * W),
        y = H - 4 + round(rand() * 6)
      oval(x, y, rand() * 7, rand() * 4, ink)
      if (j % 4 === 1) pt(x, y - 4, slate)
    }
  }
  function build(s, { cleared = tripCleared(s), look = tripLook(), npc = tripNPC(s) } = {}) {
    const { draw: scenery, type, seed } = cavernArt.build(s, cleared.includes(2))
    const area = board()
    const rand = random(seed + 1351)
    const wooden = type === 'grove' || type === 'span'
    landing(area, wooden, rand, cleared)
    const place = (n) => u(n) + 11
    const visitor = (n) => u(n) - (n === 7 ? 18 : 14)
    const { oval, r, alpha, pt } = area
    alpha(0.14, () => area.fade(0, 95, W, 52, '#102437', night, 4))
    for (let j = 1; j <= 7; j++) oval(place(j), Y, 20, 2, ink)
    observation(area, place(1), Y)
    panel(area, place(2), Y, cleared.includes(2), s)
    lightTable(area, place(3), Y, cleared.includes(3))
    chalkboard(area, place(4), Y, s.sub, seed)
    author(area, place(6), Y)
    vault(area, place(7), Y, cleared.includes(7))
    if (type === 'quarry') {
      crate(area, 0, Y, 12, 'wood')
      crate(area, 164, Y, 13, 'teal')
      crate(area, 157, Y, 9, 'red')
    }
    const foliage = { trees: ['#14293b', '#234656', '#307064', '#a7b773'] }
    if (type === 'span' || type === 'grove') {
      for (const x of [1, 157, 159, 238, 400, 554]) bush(area, x, Y - 4, 7 + round(rand() * 3), rand, foliage)
    }
    for (let j = 1; j < 7; j++) {
      const x = j * 80
      r(x - 3, Y - 5, 6, 5, ink)
      r(x - 2, Y - 5, 4, 1, steel)
      pt(x - 1, Y - 3, ivory)
    }
    const human = [0, 1, 2, 3].map((i) => dockArt.player(look, i))
    human.push(dockArt.player(look, 0, true))
    const guide = [dockArt.player(npc), dockArt.player(npc, 0, true), dockArt.player(npc, 0, false, 1)]
    const pointer = board(18, 14)
    pointer.sprite(
      1,
      0,
      [
        '................',
        '..NNNNNNNNNNNN..',
        '..NYYYYYYYYYYN..',
        '..NYWWWWWWWWYN..',
        '...NNYYYYYYNN...',
        '.....NYYYYN.....',
        '......NYYN......',
        '.......NN.......',
      ],
      { N: night, Y: gold, W: ivory }
    )
    function draw(b, t, x, n, pose = 0, dir = 1) {
      const pan = round(max(0, min(W - b.w, x + 13 - b.w / 2)))
      const center = (W - b.w) * 0.5
      scenery(b, t, round(center + (pan - center) * 0.29))
      b.layer(area.cv, -pan)
      const guideX = place(5) - pan
      const gx = guideX + 14
      const poseGuide = n === 5 && !pose ? 2 : t % 56 === 1 ? 1 : 0
      b.layer(guide[poseGuide], gx, Y - 40, -1)
      if (cleared.includes(7)) {
        for (let j = 0; j < 6; j++) {
          const tick = (j * 11 + t) % 53
          b.pt(place(7) - pan + round(cos(j * 12 + tick * 0.1) * 9), Y - tick, j % 2 ? mint : ivory)
        }
      }
      const cx = round(x - pan)
      b.oval(cx, Y, 12, 2, ink)
      b.layer(human[pose || (t % 77 === 2 ? 4 : 0)], cx - 14 * dir, Y - 40, dir)
      const target = u(n) - pan,
        lampY = Y + 19
      if (!cleared.includes(n)) b.r(target - 2, lampY - 2, 5, 5, gold)
      b.glow(target, lampY, 15, cleared.includes(n) ? '#a4facd' : '#ffbe5d', 0.28)
      b.r(target - 25, Y + 6, 50, 1, cleared.includes(n) ? surf : gold)
      b.layer(pointer.cv, cx - 8, Y - 53 + round(sin(0.23 * t)))
      return pan
    }
    return { draw, visitor }
  }
  return { build }
})()
