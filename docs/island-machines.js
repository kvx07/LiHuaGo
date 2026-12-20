'use strict'
// Each destination lives on a 56 px pier. Machinery is painted from its
// foot, so the terrain, the moving figure and the focus target coincide.
const portMachines = (() => {
  const {
    night,
    edge,
    dark,
    steel,
    shadow,
    orange,
    silver,
    beam,
    ivory,
    mint,
    red,
    surf,
    copper,
    cider,
    jade,
  } = shoreInk
  const { crate, lamp, wire } = harborProps
  const { PI, sin, cos, floor, round, abs, max, min } = Math
  const tau = 2 * PI
  const navy = '#0c1e31',
    ink = '#173245',
    tail = '#26506a',
    blue = '#347d92',
    aqua = '#4fc3bd',
    green = '#2c957a',
    pale = '#e5efda',
    ice = '#b7dce3',
    iron = '#41657a',
    sky = '#75afc6',
    amber = '#ffbd65',
    rust = '#9d4f40',
    brick = '#c74639',
    tile = '#69414d',
    gold = '#d49449'
  const devices = Object.create(null)
  function group(names, paint) {
    for (const k of names.split(' ')) devices[k] = paint
  }
  function machine(b, x, y, device, flag, time, seed = 0) {
    const { r, line, oval, pt, c, poly, glow, alpha } = b
    const on = flag > 0,
      t = on ? time + seed : 0,
      vary = seed % 4,
      signal = on ? beam : sky
    const casing = vary === 0 ? blue : vary === 1 ? copper : vary === 2 ? green : iron
    const trim = [aqua, amber, mint, ice][vary]
    function box(x, y, w, h, color = iron, rim = silver) {
      r(x, y, w, h, navy)
      r(x + 1, y + 1, w - 2, h - 2, color)
      r(x + 1, y + 1, w - 2, 1, rim)
      r(x + 1, y + 2, 1, h - 4, rim)
      if (w > 6 && h > 6) {
        r(x + w - 4, y + 2, 3, h - 3, tail)
        r(x + 1, y + h - 3, w - 2, 2, ink)
        pt(x + 2, y + 2, pale)
        pt(x + w - 3, y + 3, steel)
      }
    }
    function pipe(x, y, u, v, color = iron, light = steel) {
      line(x - 2, y - 2, u - 2, v - 2, navy, 5)
      line(x - 1, y - 1, u - 1, v - 1, color, 3)
      line(x - 1, y - 1, u - 1, v - 1, light)
    }
    function axle(x, y, R = 6, phase = 0, spokes = 5, color = casing) {
      oval(x, y, R + 1, R + 1, navy)
      oval(x, y, R, R, steel)
      oval(x, y + 1, R - 1, R - 1, color)
      oval(x, y, R - 2, R - 2, ink)
      for (let j = 0; j < spokes; j++) {
        const a = (tau * j) / spokes + phase
        line(x, y, x + cos(a) * (R - 1), y + sin(a) * (R - 1), j === 0 ? amber : silver)
      }
      oval(x, y, 2, 2, navy)
      pt(x, y, ivory)
    }
    function hood(x, y, w, h, cap = trim) {
      poly([x, y, x + 5, y - h, x + w - 5, y - h, x + w, y], navy)
      poly([x + 2, y - 1, x + 6, y - h + 1, x + w - 6, y - h + 1, x + w - 2, y - 1], casing)
      line(x + 4, y - 3, x + w - 5, y - 3, cap)
      for (let j = 8; j < w - 4; j += 5) line(x + j, y - 1, x + j + 1, y - h + 2, iron)
      r(x - 1, y, w + 2, 2, navy)
      r(x + 2, y, w - 4, 1, cap)
    }
    function plinth(width = 32) {
      const u = -floor(width / 2)
      box(u + 2, -10, width - 4, 10, casing, trim)
      box(u, -13, width, 5)
      for (let i = 5; i < width - 7; i += 5) r(u + i, -7, 3, 4, i === 5 ? signal : navy)
      box(u + width - 10, -7, 7, 4, flag > 1 ? beam : green, flag > 1 ? ivory : mint)
    }
    function rack(x, y, w, h) {
      for (const i of [x, x + w - 4]) box(i, y, 4, h)
      for (let i = 0; i < h - 6; i += 10) {
        line(x + 4, y + i, x + w - 4, y + i + 9, ink, 2)
        line(x + 4, y + i + 9, x + w - 4, y + i, steel)
      }
    }
    function lens(x, y, R = 6, clr = on ? aqua : steel) {
      oval(x, y, R + 1, R + 1, navy)
      oval(x, y, R, R, tail)
      oval(x - 1, y - 1, R - 1, R - 1, clr)
      r(x - 2, y - 3, 3, 2, pale)
      pt(x - 3, y - 1, ice)
      if (on) glow(x, y, 2 * R + 3, clr, 0.3)
    }
    function display(x, y, w, h, color = surf) {
      box(x, y, w, h, tail, ice)
      r(x + 3, y + 3, w - 6, h - 6, navy)
      for (let j = 4; j < w - 5; j += 3) {
        const n = 2 + floor((h - 9) * (0.5 + 0.43 * sin(j * 0.43 + t * 0.17)))
        r(x + j, y + h - 4 - n, 2, n, on ? color : iron)
      }
    }
    function pole(x, y, h) {
      box(x - 2, y, 5, h, casing, trim)
      lamp(b, x, y - 2, on, 11)
    }
    function bubbles(x, y, w, h, color = ice) {
      if (!on) return
      for (let j = 0; j < 6; j++) {
        const a = (t * j * 0.05 + t * 0.5 + j * 4) % h
        const u = x + ((j * 13) % w) + sin(a * 0.3)
        if (a < h * 0.85) r(u, y - a, j % 3 === 0 ? 2 : 1, 1, color)
      }
    }
    function smoke(x, y) {
      if (!on) return
      for (let j = 0; j < 6; j++) {
        const a = (time * 0.42 + j * 5) % 30
        const w = 1 + a * 0.15
        alpha(0.59 - 0.019 * a, () => oval(x + a * 0.52 + sin(a * 0.7) * 2, y - a, w, w * 0.75, pale))
      }
    }
    c.save()
    c.translate(round(x), round(y))
    devices[device]({
      b,
      r,
      pt,
      line,
      oval,
      poly,
      glow,
      alpha,
      t,
      on,
      flag,
      time,
      seed,
      device,
      signal,
      vary,
      casing,
      trim,
      box,
      pipe,
      axle,
      hood,
      plinth,
      rack,
      lens,
      display,
      pole,
      bubbles,
      smoke,
    })
    c.restore()
  }

  group('tram rail belt bridge', ({ b, device, pipe, r, line, box, axle, t, on, casing, trim, pole }) => {
    const belt = device === 'belt',
      train = device === 'tram',
      bridge = device === 'bridge'
    const y = belt ? -19 : bridge ? -17 : -14
    if (bridge) {
      for (const d of [-1, 1]) {
        pole(d * 18, -45, 44)
        wire(b, d * 18, -42, 0, -31, 4)
        for (let j = 0; j < 3; j++) line(d * (6 * j), -31 - j * 3, d * (6 * j), -16, navy)
      }
      box(-24, -22, 49, 5, copper, amber)
      box(-7, -24, 15, 7, on ? casing : iron, on ? trim : steel)
      if (on) for (let j = 0; j < 3; j++) line(-6 + j * 5, -21, -4 + j * 5, -19, amber)
    } else {
      pole(-21, -39, 38)
      box(-27, -36, 13, 8, navy, trim)
      r(-25, -34, 3, 3, on ? mint : orange)
      r(-19, -34, 3, 3, on ? amber : steel)
      box(-22, y + 4, 44, -y - 4, casing, trim)
      for (let j = 0; j < 4; j++) axle(-15 + 10 * j, y + 9, 4, t * 0.14, 4)
      box(-26, y, 52, 5, belt ? tail : iron, ice)
      if (belt) {
        for (let j = 0; j < 5; j++) r(-25 + ((j * 10 + floor(t * 0.7)) % 48), y + 1, 2, 2, gold)
        for (let j = 0; j < 2; j++)
          crate(b, -24 + ((j * 22 + floor(t * 0.7)) % 38), y, 13, j ? 'red' : 'teal')
      } else {
        const dx = round(7 * sin(t * 0.09))
        box(dx - 13, y - 11, 27, 9, casing, trim)
        if (train) {
          box(dx - 12, y - 23, 16, 14, brick, amber)
          r(dx - 10, y - 20, 11, 6, ink)
          r(dx - 9, y - 19, 4, 4, ice)
          r(dx - 4, y - 19, 4, 4, sky)
          r(dx - 14, y - 25, 20, 4, navy)
          r(dx - 12, y - 24, 17, 1, amber)
          box(dx + 7, y - 17, 5, 7, copper, amber)
        } else box(dx - 9, y - 15, 19, 6, orange, beam)
        for (const j of [-8, 8]) axle(dx + j, y - 3, 3, t * 0.08, 3)
      }
    }
  })
  group(
    'lift spring piston',
    ({ b, r, line, box, pipe, axle, device, t, on, casing, trim, plinth, pole }) => {
      const lift = device === 'lift',
        spr = device === 'spring'
      const tall = lift ? 57 : 49
      const base = round((lift ? 10 : 6) * sin(t * 0.105) - 21)
      for (const x of [-16, 12]) box(x, -tall, 5, tall)
      if (lift) for (let j = 0; j < 11; j++) r(-13, -50 + j * 4, 4, 1, amber)
      box(-19, -tall, 39, 6, casing, trim)
      if (spr) {
        let u = 0,
          v = -tall + 5
        for (let j = 0; j <= 9; j++) {
          const a = j % 2 ? 7 : -7,
            z = -tall + 6 + ((base + tall - 8) * j) / 9
          line(u - 1, v - 1, a - 1, z - 1, navy, 3)
          line(u, v, a, z, j % 2 ? amber : silver)
          u = a
          v = z
        }
      } else {
        box(-3, -tall + 4, 7, tall + base - 3, copper, silver)
        if (lift) axle(0, -tall + 1, 7, t * 0.07)
        else box(-10, -tall + 5, 20, 11, blue, ice)
      }
      box(-11, base, 23, 6, iron, silver)
      if (lift) {
        box(-9, base - 14, 19, 14, casing, trim)
        r(-7, base - 11, 13, 7, navy)
        r(-6, base - 10, 5, 5, on ? beam : steel)
        r(1, base - 10, 4, 5, sky)
      } else box(-7, base + 4, 14, 10, copper, amber)
      plinth(40)
    }
  )
  group('cables crane net', ({ b, r, pt, line, poly, pipe, box, axle, pole, t, on, device, vary }) => {
    const crane = device === 'crane',
      net = device === 'net'
    if (crane) {
      pipe(-10, -9, 9, -55, copper, amber)
      pipe(-10, -33, 23, -47, copper, amber)
      pipe(-10, -40, -10, -4)
      wire(b, 8, -54, 23, -47, 1)
      wire(b, -18, -34, 8, -54, 0)
      box(-20, -28, 21, 16, copper, amber)
      box(-18, -24, 14, 8, ink, sky)
      axle(-8, -9, 8, t * 0.06)
      const h = -28 + round(8 * sin(t * 0.08))
      line(18, -46, 18, h, navy)
      crate(b, 11, h + 14, 14, 'teal')
    } else {
      for (const j of [-1, 1]) {
        pole(20 * j, -48, 47)
        axle(j * 20, -43, 5, t * 0.1)
        if (net && j === 1)
          for (let k = 0; k < 4; k++) {
            wire(b, -18, -40 + k * 7, 18, -40 + k * 7, 5, iron)
            wire(b, -14 + k * 9, -40, 6 + k * 4, -14, 9, j < 0 ? navy : steel)
          }
      }
      const x = round(5 * sin(0.09 * t)),
        y = round(-24 + 3 * cos(0.08 * t))
      for (const j of [-1, 1]) wire(b, j * 20, -43, x, y, 0)
      if (net) {
        box(-23, -13, 46, 8, iron, silver)
        axle(x, -23, 6, t * 0.13)
      } else {
        box(x - 7, y, 15, 13, iron, steel)
        for (let j = 0; j < 3; j++) r(x - 5 + j * 4, y + 3, 3, 6, on ? beam : sky)
        r(x - 8, y - 2, 17, 3, navy)
        if (on) b.glow(x, y + 7, 22, beam, 0.44)
      }
    }
  })
  group(
    'wheel rotor loop dynamo coil',
    ({ b, r, pt, line, oval, poly, axle, box, pipe, on, t, plinth, device, trim, casing }) => {
      const wind = device === 'rotor',
        hoop = device === 'loop',
        coil = device === 'coil' || device === 'dynamo'
      const h = wind ? -43 : hoop ? -26 : -24
      if (wind) {
        poly([-6, 0, -2, h, 2, h, 7, 0], navy)
        poly([-4, 0, -1, h, 1, h, 4, 0], ice)
        for (let j = 0; j < 3; j++) {
          const angle = t * 0.08 + (j * tau) / 3 + 0.15
          const reach = (rad, v = 0) => [
            rad * cos(angle) + v * sin(angle),
            h + rad * sin(angle) - v * cos(angle),
          ]
          poly([...reach(1), ...reach(8, -3), ...reach(26), ...reach(11, 1)], navy)
          poly([...reach(3), ...reach(9, -2), ...reach(25), ...reach(13, 1)], pale)
          line(...reach(19), ...reach(22), orange, 2)
        }
        axle(0, h, 5, t * 0.08, 3)
      } else if (hoop) {
        for (let j = 0; j < 2; j++) pipe(j ? 18 : -18, -3, j ? 13 : -13, -13)
        for (const [R, clr] of [
          [21, navy],
          [20, amber],
          [18, tail],
          [17, navy],
        ]) {
          for (let k = 0; k < 116; k++) {
            const a = (k * tau) / 116
            r(cos(a) * R, sin(a) * R + h, 1.7, 1.7, clr)
          }
        }
        const a = t * 0.13 + 0.9
        axle(cos(a) * 13, h + sin(a) * 13, 4, a, 3)
        box(-21, -6, 42, 6, casing, trim)
      } else if (coil) {
        for (const d of [-17, 17]) {
          box(d - 5, -41, 10, 34, copper, amber)
          for (let j = 0; j < 5; j++) box(d - 7, -37 + j * 5, 14, 4, rust, orange)
        }
        if (device === 'dynamo') axle(0, h, 10, t * 0.14, 5, casing)
        else {
          pipe(-15, -38, 15, -38)
          for (let j = 0; j < 4; j++) box(-8, -34 + 5 * j, 17, 4, blue, trim)
        }
        plinth(44)
      } else {
        for (const d of [-1, 1]) pipe(18 * d, 0, 0, h)
        axle(0, h, 19, t * 0.055, 10)
        for (let j = 0; j < 10; j++) {
          const a = (j * tau) / 10 + t * 0.055
          box(cos(a) * 19 - 2, sin(a) * 19 - 2 + h, 5, 5, iron, amber)
        }
        axle(0, h, 5, t * 0.09, 4, copper)
      }
    }
  )
  // The optical bench, radio telescope and orbital relay share a pedestal.
  group(
    'scope sat dish',
    ({ r, line, oval, pt, box, pipe, plinth, device, t, on, trim, casing, glow, lens }) => {
      const a = -0.7 + 0.16 * sin(t * 0.036),
        cosA = cos(a),
        sinA = sin(a)
      const point = (d, h = 0) => [cosA * d - sinA * h, sinA * d + cosA * h - 35]
      pipe(-11, -5, 0, -33)
      pipe(11, -5, 0, -33)
      plinth(35)
      if (device === 'scope') {
        line(...point(-14, -3), ...point(16, -3), navy, 9)
        line(...point(-13, -2), ...point(16, -2), iron, 7)
        line(...point(-10, -1), ...point(14, -1), ice, 2)
        for (const k of [-10, 4, 15]) line(...point(k, -5), ...point(k, 6), navy, 3)
        line(...point(17, -4), ...point(17, 6), trim, 2)
        lens(...point(-13, 2), 4)
      } else if (device === 'sat') {
        for (const d of [-1, 1]) {
          pipe(0, -34, 18 * d, -37)
          box(14 * d - 8, -45, 16, 17, blue, ice)
          for (let j = 0; j < 3; j++) r(14 * d - 6 + 4 * j, -42, 3, 11, tail)
          r(14 * d - 6, -37, 12, 1, sky)
        }
        box(-6, -45, 12, 21, casing, trim)
        r(-1, -52, 2, 10, navy)
        lens(0, -53, 4)
      } else {
        for (let j = -22; j <= 22; j++) {
          const u = (j * j) / 38
          line(...point(u - 4, j), ...point(u - 1, j), navy, 3)
          line(...point(u - 2, j), ...point(u, j), silver, 2)
        }
        for (const j of [-17, 17]) line(...point((j * j) / 38, j), ...point(16, 0), navy)
        lens(...point(17, 0), 3)
        if (on) for (let k = 0; k < 3; k++) pt(...point(22 + ((t / 3 + 4 * k) % 13)), ivory)
      }
      lens(0, -31, 6, on ? amber : sky)
    }
  )

  group(
    'boat buoy beacon',
    ({ b, r, pt, line, oval, box, pole, plinth, lens, device, on, t, time, casing, trim }) => {
      if (device === 'beacon') {
        harborProps.lighthouse(b, 0, 0, on)
        harborProps.beacon(b, 0, -60, time, on)
        return
      }
      const h = -8 + round(1.5 * sin(time * 0.16))
      if (device === 'boat') {
        // A launch on a pair of travel-lift rails.
        for (const d of [-20, 20]) box(d - 2, -41, 4, 41)
        box(-24, -46, 48, 6, casing, trim)
        for (const d of [-13, 13]) line(d, -40, d, h - 6, navy, 2)
        lamp(b, 19, -48, on)
        harborProps.trawler(b, 0, h, 1, on)
        box(-23, -4, 46, 4, iron, ice)
      } else {
        const y = h - 7
        box(-18, y, 36, 9, rust, amber)
        box(-13, y - 9, 26, 9, blue, ice)
        pole(0, y - 31, 24)
        line(-13, y - 6, 0, y - 27, ink, 2)
        line(13, y - 6, 0, y - 27, ink, 2)
        lens(0, y - 18, 5, on ? beam : steel)
        for (let i = 0; i < 6; i++) r(-17 + i * 6, y + 1, 4, 4, i % 2 ? orange : ivory)
        plinth(23)
      }
    }
  )
  group(
    'clock meter scale counter',
    ({
      b,
      r,
      line,
      pt,
      pipe,
      oval,
      display,
      plinth,
      rack,
      box,
      hood,
      axle,
      pole,
      lens,
      on,
      device,
      t,
      trim,
      casing,
    }) => {
      const meter = device === 'meter'
      if (device === 'scale') {
        const rise = round(4 * sin(t * 0.1))
        pipe(0, -9, 0, -46)
        pipe(-20, -38 - rise, 20, -38 + rise, copper, amber)
        for (const d of [-1, 1]) {
          line(20 * d, -37 + rise * d, 20 * d - 7, -19 + rise * d, navy)
          line(20 * d, -37 + rise * d, 20 * d + 7, -19 + rise * d, navy)
          box(20 * d - 8, -20 + rise * d, 16, 5, iron, amber)
          oval(d * 20, -23 + rise * d, 4, 3, d > 0 ? iron : silver)
        }
        axle(0, -38, 5, t * 0.1, 4)
        plinth(35)
        return
      }
      if (device === 'counter') {
        box(-21, -32, 42, 31, casing, trim)
        display(-18, -30, 36, 21)
        for (let k = 0; k < 3; k++) {
          box(-18 + k * 13, -46, 10, 14, iron, ice)
          r(-16 + 13 * k, -44, 5, 9, navy)
          r(-16 + 13 * k, -42 + round(2 * sin(t * 0.2 + k)), 5, 3, on ? mint : orange)
        }
        plinth(42)
        return
      }
      const y = meter ? -26 : -43,
        w = meter ? 16 : 14
      if (!meter) {
        box(-13, -45, 26, 45, casing, trim)
        hood(-19, -56, 38, 13, amber)
        r(-9, -28, 17, 25, navy)
        const dx = round(4 * sin(t * 0.22))
        line(0, -34, dx, -10, gold, 2)
        lens(dx, -10, 4, on ? amber : sky)
      } else plinth(39)
      oval(0, y, w + 3, w + 3, navy)
      oval(0, y - 1, w + 2, w + 1, casing)
      oval(0, y, w, w, on ? ivory : ice)
      oval(0, y, w - 2, w - 2, on ? '#efcd92' : '#97b3bb')
      for (let j = 0; j < 12; j++) {
        const a = (j * PI) / 6
        r(cos(a) * (w - 2) - 1, y + sin(a) * (w - 2) - 1, j % 3 ? 1 : 2, 2, ink)
      }
      const a = meter ? -1.9 + sin(t * 0.067) * 0.54 : -1.56 + t * 0.005
      line(0, y, cos(a) * (w - 4), y + sin(a) * (w - 4), rust, 2)
      if (!meter) line(0, y, cos(0.33 + t * 0.00045) * 7, y + sin(0.33 + t * 0.00045) * 7, ink, 2)
      oval(0, y, 2, 2, navy)
      pt(0, y, beam)
    }
  )
  group(
    'molecule spheres lattice cap',
    ({ r, line, oval, lens, pipe, box, plinth, on, t, device, casing, trim }) => {
      const y = -32
      if (device === 'cap') {
        const width = 10 + round(3 * sin(0.08 * t))
        for (const d of [-1, 1]) {
          pipe(d * 17, -12, d * 17, -28)
          pipe(d * 17, -28, d * width, -28)
          box(d * width - 3, -47, 6, 33, d > 0 ? blue : copper, d > 0 ? ice : amber)
          for (let j = 0; j < 4; j++) r(d * width - 2, -44 + j * 8, 4, 3, on ? ivory : steel)
        }
      } else if (device === 'spheres') {
        for (const d of [-1, 1]) {
          pipe(d * 12, -10, d * 12, -30)
          lens(d * 12, y, 10, d > 0 ? blue : copper)
        }
        if (on && t % 42 < 7) for (let k = -3; k < 4; k++) r(k, y + 3 * sin(k + t), 2, 1, beam)
      } else if (device === 'molecule') {
        const bonds = [
          [-15, -16],
          [16, -12],
          [12, 14],
          [-13, 12],
        ]
        pipe(0, -7, 0, y)
        for (const [i, [x, h]] of bonds.entries()) {
          const u = x + (on ? round(2 * sin(0.1 * t + i)) : 0)
          pipe(0, y, u, y + h)
          lens(u, y + h, 5, [orange, sky, green, gold][i])
        }
        lens(0, y, 9, on ? mint : aqua)
      } else {
        for (let j = 0; j < 2; j++) {
          const x = j * 11 - 17,
            h = j * -10 - 18
          for (let k = 0; k < 2; k++) {
            line(x + k * 23, h, x + k * 23, h - 23, ink, 2)
            line(x, h - k * 23, x + 23, h - k * 23, ink, 2)
            for (let m = 0; m < 2; m++)
              if (j === 0) line(x + 23 * m, h - k * 23, x + 23 * m + 11, h - k * 23 - 10, navy, 2)
          }
        }
        for (let j = 7; j >= 0; j--) {
          const x = -17 + (j & 1) * 23 + (j > 3 ? 11 : 0),
            h = -18 - ((j >> 1) & 1) * 23 - (j > 3 ? 10 : 0)
          lens(x, h, 4, j % 3 === 1 ? orange : on ? mint : aqua)
        }
      }
      plinth(41)
    }
  )
  group(
    'lamp prism diffraction wave',
    ({
      b,
      r,
      pt,
      line,
      oval,
      poly,
      pipe,
      box,
      hood,
      plinth,
      pole,
      lens,
      t,
      on,
      trim,
      casing,
      device,
      alpha,
      glow,
    }) => {
      if (device === 'lamp') {
        pipe(0, -32, 0, -8)
        for (const j of [-1, 1]) pipe(j * 13, -13, j * 7, -31)
        box(-13, -44, 26, 18, tail, amber)
        r(-10, -41, 20, 12, on ? beam : blue)
        for (let j = 0; j < 4; j++) r(-9 + 5 * j, -41, 3, 11, j === 1 && on ? ivory : iron)
        hood(-15, -47, 30, 10, amber)
        if (on) harborProps.beacon(b, 0, -36, t + 18, true)
      } else if (device === 'wave') {
        for (const d of [-17, 17]) {
          pole(d, -40, 37)
          lens(d, -31, 6, on ? mint : blue)
        }
        for (let j = -11; j <= 11; j++) {
          r(j, -32 + round(6 * sin(j * 0.55 + t * 0.3)), 1, 3, on ? beam : steel)
          r(j, -23 + round(4 * cos(j * 0.7 - t * 0.22)), 1, 2, on ? aqua : tail)
        }
      } else {
        for (const d of [-21, 21]) box(d - 3, -39, 6, 28, iron, ice)
        lens(-21, -31, 4, on ? ivory : ice)
        pipe(0, -9, 0, -21)
        if (device === 'prism') {
          poly([-14, -17, 0, -46, 15, -17], navy)
          poly([-11, -19, 0, -42, 11, -19], blue)
          poly([-9, -20, 0, -40, 0, -20], sky)
          line(-8, -25, 0, -40, ice)
          pointLight()
        } else {
          for (const d of [-1, 1]) box(d * 6 - 2, -44, 5, 31, iron, ice)
          if (on) for (let j = 0; j < 3; j++) r(-21, -36 + 5 * j, 38, 1, j === 1 ? beam : orange)
        }
        function pointLight() {
          if (!on) return
          r(-21, -31, 20, 2, ivory)
          for (let i = 0; i < 3; i++) line(0, -31, 22, -37 + i * 6, [orange, beam, surf][i])
          glow(1, -30, 15, beam, 0.38)
        }
      }
      plinth(44)
    }
  )
  group(
    'reader bench spool cell archive',
    ({ b, r, pt, line, oval, display, pipe, box, hood, pole, axle, plinth, trim, casing, on, t, device }) => {
      if (device === 'archive') {
        box(-19, -44, 38, 42, casing, trim)
        hood(-22, -44, 44, 11, trim)
        for (let j = 0; j < 3; j++)
          for (let k = 0; k < 4; k++) {
            box(-17 + 9 * k, -38 + 11 * j, 8, 10, (j + k) % 2 ? blue : iron, silver)
            r(-15 + 9 * k, -35 + 11 * j, 4, 3, on && k === j ? beam : tail)
          }
      } else if (device === 'cell') {
        for (let j = 0; j < 3; j++) {
          const x = -21 + j * 15,
            h = j === 1 ? 47 : 39
          box(x + 3, -h - 4, 7, 6, copper, beam)
          box(x, -h, 13, h - 9, iron, ice)
          r(x + 3, -h + 4, 6, h - 18, navy)
          for (let k = 0; k < 5; k++)
            r(
              x + 4,
              -19 - k * 4,
              4,
              3,
              on && k + 1 <= 4 + 0.96 * sin(t * 0.11 + j) ? mint : k === 0 ? orange : tail
            )
        }
      } else if (device === 'spool') {
        box(-18, -34, 36, 22, blue, trim)
        for (let j = -12; j <= 12; j += 4) line(j, -32, j + 3, -16, on ? amber : copper, 2)
        for (const x of [-17, 17]) {
          box(x - 5, -39, 10, 27, casing, trim)
          axle(x, -26, 6, t * 0.11)
        }
        pipe(-16, -44, 18, -44)
      } else {
        box(-20, -40, 40, 30, casing, trim)
        display(-18, -38, device === 'reader' ? 36 : 25, 24, on ? mint : sky)
        if (device === 'bench') {
          axle(12, -30, 4, t * 0.055)
          r(10, -22, 5, 4, on ? ivory : orange)
          wire(b, -19, -41, 3, -48, 3, navy)
          box(1, -55, 5, 15, copper, amber)
        } else {
          box(-12, -49, 24, 10, iron, trim)
          for (let j = 0; j < 4; j++) r(-8 + j * 4, -47, 2, 5, j === floor(t * 0.15) % 4 ? amber : navy)
        }
      }
      plinth(44)
    }
  )

  group('pylon', ({ line, box, pipe, pole, plinth, b, t, on }) => {
    for (const side of [-1, 1]) {
      pipe(side * 16, -4, side * 2, -55)
      for (let j = 0; j < 3; j++) {
        const y = -18 - j * 11,
          k = side * (13 - j * 3)
        line(k, y, -k * 0.76, y - 11, ink, 2)
        const x = side * (22 - j * 3)
        box(min(x, 0), y - 13, abs(x) + 1, 4, iron, silver)
        for (let i = 1; i < 4; i++) box(x - 2, y - 12 + 3 * i, 5, 3, i === 2 ? steel : blue, ice)
        wire(b, x, y - 4, side * 29, y + 1, 4)
      }
    }
    plinth(40)
    lamp(b, 0, -58, on)
  })
  group(
    'tower boiler foundry oven tank',
    ({
      b,
      r,
      line,
      pt,
      oval,
      glow,
      pipe,
      box,
      hood,
      axle,
      plinth,
      smoke,
      bubbles,
      pole,
      lens,
      t,
      on,
      device,
      casing,
      trim,
    }) => {
      const closed = device === 'oven' || device === 'foundry',
        tower = device === 'tower'
      const h = tower ? 55 : device === 'tank' ? 39 : 34
      pipe(13, -9, 21, -9)
      pipe(21, -9, 21, -36)
      pipe(21, -36, 8, -36)
      if (device !== 'tank') {
        box(-19, -51, 8, 38, iron, steel)
        for (const y of [-49, -42, -29]) box(-21, y, 12, 4, copper, amber)
        if (device !== 'tower') smoke(-16, -53)
      }
      if (!closed) {
        oval(0, -h, 15, 8, navy)
        oval(0, -h, 14, 7, iron)
        oval(-3, -h, 9, 7, casing)
        r(-5, -h - 6, 4, 7, trim)
        box(-16, -h, 32, h - 5, blue, trim)
        r(-13, -h + 4, 21, h - 10, tail)
        for (let i = -h + 6; i < -10; i += 9) {
          r(-12, i, 18, 5, on ? green : iron)
          r(-12, i, 17, 1, on ? mint : sky)
          r(-6, i, 1, 6, navy)
          r(9, i - 2, 4, 8, silver)
        }
        if (tower) {
          box(-5, -h - 11, 10, 6, copper, amber)
          lamp(b, 0, -h - 14, on, 13)
          bubbles(-9, -9, 12, h - 14)
        } else {
          lens(-2, -23, 7, on ? amber : ice)
          r(8, -h + 3, 3, h - 9, silver)
        }
      } else {
        box(-17, -34, 35, 30, rust, orange)
        hood(-19, -33, 39, 9, amber)
        oval(1, -21, 11, 8, navy)
        r(-10, -22, 23, 13, navy)
        for (let j = -7; j < 9; j += 2) {
          const h = round(4 + abs(6 * sin(t * 0.15 + j * 0.4) + sin(j + t * 0.4)))
          r(j, -11 - h, 2, h, on ? orange : iron)
          r(j, -9 - h * 0.6, 2, h * 0.65, on ? beam : tail)
        }
        if (on) glow(0, -15, 20, orange, 0.52)
      }
      plinth(45)
    }
  )
  group(
    'filter burette flask retort',
    ({
      r,
      line,
      oval,
      pt,
      poly,
      glow,
      alpha,
      pipe,
      plinth,
      box,
      hood,
      axle,
      on,
      t,
      trim,
      casing,
      device,
      bubbles,
    }) => {
      const flask = device === 'flask',
        burette = device === 'burette',
        filter = device === 'filter'
      const liquid = on ? green : blue
      box(-22, -51, 5, 44, casing, trim)
      pipe(-19, -46, 6, -46)
      if (burette || filter) {
        if (filter) {
          poly([-14, -42, 22, -42, 5, -23, 5, -18, 1, -18, 1, -23], navy)
          poly([-10, -40, 17, -40, 3, -25], silver)
          poly([-7, -38, 14, -38, 4, -30], liquid)
          r(-15, -43, 38, 3, iron)
        } else {
          box(-1, -61, 9, 32, tail, ice)
          r(1, -60, 2, 29, ice)
          r(3, -52, 3, 21, liquid)
          for (let j = -59; j < -33; j += 4) r(4, j, 3, 1, silver)
          box(1, -31, 5, 8, iron, ice)
          box(-4, -31, 16, 5, gold, amber)
          box(10, -34, 4, 11, copper, amber)
        }
        if (on) oval(3, -23 + (t % 10), 1, 2, mint)
        box(-9, -17, 25, 10, blue, ice)
        r(-7, -14, 19, 3, on ? mint : sky)
        plinth(46)
      } else {
        const x = flask ? 1 : -3
        box(x - 6, -52, 12, 26, tail, ice)
        r(x - 4, -49, 7, 20, sky)
        if (!flask) {
          pipe(x, -48, 19, -40)
          pipe(19, -40, 19, -15)
          for (let j = 0; j < 4; j++) box(15, -37 + 5 * j, 10, 4, copper, amber)
        }
        if (flask) {
          poly([x - 17, -12, x - 5, -38, x + 5, -38, x + 17, -12, x + 16, -8, x - 16, -8], navy)
          poly([x - 15, -11, x - 4, -37, x + 4, -37, x + 15, -11], ice)
          poly([x - 14, -11, x - 9, -24, x + 9, -24, x + 14, -11], liquid)
          line(x - 9, -16, x - 4, -30, pale, 2)
        } else {
          oval(x, -20, 15, 14, navy)
          oval(x, -21, 14, 13, ice)
          oval(x, -19, 13, 10, liquid)
          r(x - 12, -24, 24, 3, on ? mint : sky)
          r(x - 6, -30, 3, 5, pale)
        }
        box(x - 8, -54, 16, 5, copper, amber)
        bubbles(x - 5, -12, 10, 13, pale)
        plinth(44)
      }
    }
  )
  group(
    'pool springhead fountain garden',
    ({ b, r, pt, line, oval, poly, box, pipe, axle, plinth, pole, bubbles, smoke, t, on, device, vary }) => {
      const garden = device === 'garden'
      if (garden) {
        box(-22, -38, 44, 31, blue, ice)
        poly([-24, -37, -10, -51, 12, -51, 24, -37], edge)
        poly([-20, -39, -9, -50, 11, -50, 20, -39], sky)
        for (let j = 0; j < 4; j++) line(-18 + j * 12, -38, -10 + j * 7, -49, navy)
        for (let k = 0; k < 3; k++) {
          const x = -20 + k * 14
          r(x, -36, 11, 25, tail)
          r(x + 1, -35, 9, 19, sky)
          const y = -26 + (k % 2) * 3
          line(x + 5, -12, x + 5, y, navy, 2)
          for (let j = 0; j < 4; j++)
            oval(x + (j % 2 ? 8 : 3), y + j * 3, 3, 2, j % 2 ? jade : on ? mint : aqua)
        }
      } else {
        if (device === 'pool') {
          pipe(-21, -17, -21, -40)
          pipe(-21, -40, -5, -40)
          box(-11, -40, 9, 9, iron, silver)
          if (on) r(-8, -31, 4, 17, ice)
        } else if (device === 'fountain') {
          box(-4, -37, 8, 25, iron, silver)
          if (on)
            for (const d of [-1, 1])
              for (let i = 0; i < 21; i++) {
                const y = -38 + (0.155 * i * i - 2.3 * i)
                r(d * i, y, 2, 2, (t + i) % 5 ? surf : ivory)
              }
        } else {
          for (let i = 0; i < 3; i++) oval((i - 1) * 14, -17, 9, 13 + (i % 2) * 5, i % 2 ? tail : steel)
          smoke(2, -31)
        }
        oval(0, -16, 24, 8, navy)
        oval(0, -17, 22, 6, silver)
        oval(0, -17, 19, 4, on ? aqua : iron)
        r(-17 + ((t * 0.7) % 21), -17, 12, 1, ice)
        bubbles(-11, -16, 23, 10)
      }
      plinth(48)
    }
  )

  return { machine, devices, group }
})()
