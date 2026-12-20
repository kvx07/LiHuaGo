'use strict'
;(() => {
  // Position is measured from the release point, rightwards and downwards.
  // Both the scene and the worked figures use the same metre and second.
  const g = 10,
    h = 12.8,
    end = Math.sqrt((2 * h) / g),
    period = end / 4
  const throwX = 74,
    throwY = 50,
    scale = 9
  const X = (x) => throwX + scale * x,
    Y = (y) => throwY + scale * y
  const freeFall = (t) => (g * t * t) / 2
  const number = (n, d = 2) => String(+n.toFixed(d))
  const tex = String.raw
  const missions = [
    {
      title: '试投校准',
      task: tex`接收车停在释放点水平前方 $19.2\ \mathrm{m}$ 处。调好飞行器的速度，让箱心对准车心。`,
      initial: 10,
      x: 19.2,
      speed: 0,
      delay: 0,
      hints: [
        '先看蓝球。球和箱都没有向下的初速度，可以用球的下落时间给箱子计时。',
        tex`从落差求时间，$12.8=\dfrac12\times10\times t^2$，取正根。`,
        tex`两者都用 $1.6\ \mathrm{s}$。要水平前进 $19.2\ \mathrm{m}$，每秒得前进多少米？`,
      ],
    },
    {
      title: '接应补给',
      task: tex`松钩时，车在释放点水平前方 $28.8\ \mathrm{m}$ 处。它先停 $0.4\ \mathrm{s}$，随即以 $4\ \mathrm{m/s}$ 向左匀速行驶。让箱心对准车心。`,
      initial: 12,
      x: 28.8,
      speed: -4,
      delay: 0.4,
      hints: [
        '落差没变，先确定箱子何时到达接收面。想一想，车是在这段时间里一直行驶吗？',
        tex`飞行时间为 $1.6\ \mathrm{s}$，车只行驶 $1.6-0.4=1.2\ \mathrm{s}$。车朝释放点靠近，箱子要飞的距离会变短。`,
        tex`向右为正。接收时车和箱的水平位置相同，故 $1.6v_0=28.8-4\times1.2$。`,
      ],
    },
    {
      title: '加练 · 反调发车时间',
      task: tex`锁定飞行器速度为 $14\ \mathrm{m/s}$。车在水平前方 $18.4\ \mathrm{m}$ 处等候，启动后以 $4\ \mathrm{m/s}$ 向右匀速行驶。设定松钩后等多久才发车。`,
      initial: 0.4,
      x: 18.4,
      speed: 4,
      v: 14,
      hints: [
        '车开得越早，接收时它离释放点越远。这次先算箱子能飞多远。',
        tex`箱子在 $1.6\ \mathrm{s}$ 内水平前进 $14\times1.6\ \mathrm{m}$。减去车的起始位置，就知道车需要跑多远。`,
        tex`设等候时间为 $d$，车只开 $1.6-d$ 秒。列式 $14\times1.6=18.4+4(1.6-d)$。`,
      ],
    },
  ]
  const flight = (index, setting, t) => {
    const run = missions[index]
    const v = run.v ?? setting,
      delay = run.delay ?? setting
    const x = v * t,
      y = freeFall(t),
      car = run.x + run.speed * Math.max(t - delay, 0)
    const error = x - car
    return { t, x, y, car, v, delay, error, hit: t === end && Math.abs(error) < 1e-8 }
  }
  const strokePath = (d, color, width = 1.4, dash = '', extra = '') =>
    `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" ${dash ? `stroke-dasharray="${dash}"` : ''} ${extra}/>`
  const line = (x, y, u, v, ...style) => strokePath(`M${x},${y}L${u},${v}`, ...style)
  function arrow(x, y, u, v, color, width = 1.7, length = 6) {
    const a = Math.atan2(v - y, u - x)
    const ex = u - length * Math.cos(a),
      ey = v - length * Math.sin(a)
    const half = length * 0.55,
      dx = half * Math.sin(a),
      dy = half * Math.cos(a)
    return (
      line(x, y, ex, ey, color, width) +
      `<path d="M${u},${v} L${ex - dx},${ey + dy} L${ex + dx},${ey - dy} Z" fill="${color}"/>`
    )
  }
  const circle = (x, y, r, fill, color = 'none', width = 1.5) =>
    `<circle cx="${x}" cy="${y}" r="${r}" stroke="${color}" stroke-width="${width}" fill="${fill}"/>`
  const hudInk = '#142e43',
    hudLight = '#fffacb'
  const label = (x, y, s, ink = hudLight) =>
    `<text x="${x}" y="${y + 5}" fill="${ink}" text-anchor="middle" class="q-flight-tag" stroke="${hudInk}" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${s}</text>`
  const outlined = (d, color, dash = '', width = 1.7) =>
    strokePath(d, hudInk, width + 2, dash) + strokePath(d, color, width, dash)
  const svgAttrs = 'data-ink="scene" data-pxf="1"'
  // These are schematic point markers. The Bézier control point gives the exact
  // curve x = vt, y = gt²/2 at every fraction of an interval, including pause.
  function lineOfFlight(s) {
    // Stop just short of the package icon to leave its cross or target visible.
    const u = Math.max(0, 1 - 10 / Math.hypot(scale * s.x, 2 * scale * s.y))
    return `M${throwX},${throwY}Q${X((u * s.x) / 2)},${throwY} ${X(u * s.x)},${Y(u * u * s.y)}`
  }
  function sceneMarks(index, s, observe = false) {
    const { t, x, y, v, car, delay } = s
    const sx = X(x),
      sy = Y(y),
      cx = X(car),
      cy = Y(h)
    const { speed } = missions[index]
    let marks = ''
    if (t === 0) {
      if (observe) {
        marks += label(41, 77, '静止释放', '#b6fbff') + label(139, 36, '水平飞行')
        marks += arrow(87, 50, 146, 50, hudInk, 4, 9)
      } else {
        marks += outlined(`M${throwX},62V${cy}m-5,0h10`, hudLight, '4 3', 1.3)
        marks += label(111, 106, '12.8 m')
        const dx = 3 * v
        marks += arrow(86, 50, 86 + dx, 50, hudInk, 4, 9) + label(129, 33, `${number(v)} m/s`)
      }
      if (speed === 0) marks += label(cx, 137, '接收车', '#9ffbdd')
      else {
        const sign = Math.sign(speed)
        marks += label(cx, 110, delay === 0 ? '立即发车' : `先停 ${number(delay)} s`, '#ffffff')
        marks += label(cx, 131, `向${sign < 0 ? '左' : '右'} ${Math.abs(speed)} m/s`, '#9ffbdd')
        marks +=
          arrow(cx - sign * 20, 146, cx + sign * 20, 146, hudInk, 5, 9) +
          arrow(cx - sign * 20, 146, cx + sign * 20, 146, '#9ffbdd', 2, 5)
      }
      marks += `<path d="M${cx - 6},151h12l-6,8Z" stroke="${hudInk}" stroke-width="2" fill="#9ffbdd"/>`
    } else {
      if (sy - throwY > 7) marks += outlined(`M48,${throwY}V${sy - 7}`, '#acf5ff', '3 3', 1.4)
      marks += outlined(lineOfFlight(s), hudLight, '', 2)
      marks += outlined(`M55,${sy}H${sx - 9}`, '#f5fdf9', '4 3', 1.1)
      for (let i = 0; i * period < t; ++i) {
        const a = i * period,
          py = Y(freeFall(a))
        if (Math.hypot(X(v * a) - sx, py - sy) > 12) marks += circle(X(v * a), py, 3.25, '#ffcc5f', hudInk)
        if (sy - py > 9) marks += circle(48, py, 2.9, '#acf5ff', hudInk)
      }
      if (observe) {
        marks += outlined(`M${sx},45V${sy - 8}`, hudLight, '3 3', 1.3)
        marks += label((sx + 48) / 2, sy + 16, '同一高度', '#b6fbff')
      } else if (t === end) {
        const delta = X(x * Math.sqrt(1 - 31 / scale / h)) - cx
        const shift = s.hit ? 8 : Math.abs(delta) < 32 ? (delta > 0 ? -33 : 33) : 0
        marks += outlined(
          `M${cx},${cy - (s.hit ? 11 : 5)}l${shift * 0.65},${s.hit ? -9 : -15}`,
          '#aeffe5',
          '',
          2
        )
        marks += label(
          cx + shift,
          cy - 31,
          s.hit ? (index ? '已接收' : '已对准') : '车心',
          s.hit ? '#abffcd' : '#aeffe5'
        )
      }
    }
    const d = `M${throwX},192v13 M${throwX},199H${cx} M${cx},192v13`
    if (!observe) marks += outlined(d, hudLight, '', 1.4) + label((throwX + cx) / 2, 199, `${number(car)} m`)
    return marks
  }
  function observation(_, done) {
    const canvas = document.createElement('canvas'),
      scene = flightScene(canvas)
    const s = flight(0, 12, done ? 0.8 : 0)
    scene({ x: X(s.x), y: Y(s.y), goal: X(s.car), deck: Y(h) })
    const alt = done
      ? '松钩后，箱子仍在飞行器正下方，箱心与蓝球球心等高。'
      : '蓝球静止挂在左侧支架上，飞行器带着箱子从同一高度向右平飞，接收车在右下方。'
    // The shared annotation tool clones the SVG, so keep the bay inside it.
    return `<div class="q-flight q-flight-view"><div class="q-flight-screen">
      <svg ${svgAttrs} viewBox="0 0 384 216" role="img" aria-label="${alt}">
        <title>${alt}</title>
        <image class="q-flight-poster" href="${canvas.toDataURL()}" width="384" height="216"/>
        ${sceneMarks(0, s, true)}</svg></div></div>`
  }

  // Static scenery is painted once. Only the instruments, craft and water need a frame clock.
  let bay
  function flightScene(canvas) {
    const W = 384,
      H = 216
    canvas.width = W
    canvas.height = H
    let c,
      seed = 531
    const pick = (n) => Math.floor(((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296) * n)
    const box = (x, y, w, h, color) => {
      c.fillStyle = color
      c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
    }
    const stroke = (x, y, u, v, color, w = 1) => {
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(x - u), Math.abs(y - v))))
      for (let i = 0; i <= n; ++i) box(x + ((u - x) * i) / n, y + ((v - y) * i) / n, w, w, color)
    }
    const oval = (x, y, rx, ry, color) => {
      for (let j = -ry; j <= ry; ++j) {
        const a = Math.round(rx * Math.sqrt(1 - (j * j) / (ry + 0.3) ** 2))
        box(x - a, y + j, 2 * a + 1, 1, color)
      }
    }
    // Integer scanlines keep the silhouette crisp when scaled.
    const poly = (color, ...p) => {
      const ys = p.filter((_, i) => i % 2)
      for (let y = Math.min(...ys); y <= Math.max(...ys); ++y) {
        const ends = []
        for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
          const a = p[i + 1],
            b = p[j + 1]
          if (a > y !== b > y) ends.push(Math.round(p[i] + ((p[j] - p[i]) * (y - a)) / (b - a)))
        }
        ends.sort((a, b) => a - b)
        for (let k = 0; k + 1 < ends.length; k += 2) box(ends[k], y, ends[k + 1] - ends[k] + 1, 1, color)
      }
    }
    const sky = '#fff6cf',
      cream = '#fffbe2',
      pale = '#ffdf9d',
      pink = '#ffad76',
      russet = '#ba4d3e'
    const dark = '#17283e',
      jet = '#233853',
      blue = '#395371',
      steel = '#5a8596',
      ice = '#adddce',
      white = '#ecf7e8'
    const fern = '#105165',
      pine = '#126864',
      leaf = '#188b6d',
      mint = '#4abb76',
      lime = '#a5db70'
    const sea = 126,
      sun = 222
    const halo = (x, y, r, start, end) => {
      const g = c.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, start)
      g.addColorStop(1, end)
      box(x - r, y - r, r * 2, r * 2, g)
    }
    if (!bay) {
      bay = document.createElement('canvas')
      bay.width = W
      bay.height = H
      c = bay.getContext('2d', { alpha: false })
      const bands = (y, ...colors) => {
        let from = y
        for (let i = 0; i < colors.length; i += 2) {
          box(0, from, W, colors[i] - from, colors[i + 1])
          from = colors[i]
        }
      }
      bands(
        0,
        9,
        '#4284be',
        18,
        '#4d9cc9',
        28,
        '#63b4d8',
        38,
        '#77c9e3',
        49,
        '#91dbe4',
        60,
        '#b2e4dd',
        73,
        '#d5ebd3',
        91,
        '#ffe4b6',
        109,
        '#ffd4a3',
        sea,
        '#ffc5a1'
      )
      halo(sun, 62, 116, '#fff9cdce', '#fff5aa00')
      oval(sun, 63, 25, 25, '#fff7b958')
      oval(sun, 63, 21, 21, '#fff7b9a0')
      oval(sun, 63, 19, 19, '#fffce0')
      for (const [x, y, w] of [
        [164, 46, 38],
        [177, 44, 11],
        [129, 54, 44],
        [153, 57, 13],
        [240, 57, 34],
        [215, 70, 60],
        [184, 67, 28],
        [166, 78, 63],
      ])
        box(x, y, w, 1, '#fffde1ae')
      function cloud(x, y, puffs, back = false) {
        const shadow = back ? '#ffdaad' : '#b6d7e2',
          light = back ? '#fff4d3' : '#fff8df',
          middle = back ? '#ffe9bd' : '#e6ecdf'
        let left = 0,
          right = 0
        // Build the cloud top once, then break up its underside with shelves.
        for (const [a, b, r] of puffs) {
          oval(x + a, y - b - r * 0.45, r + 2, r, light)
          left = Math.min(left, a - r)
          right = Math.max(right, a + r)
        }
        for (const [a, b, r] of puffs) {
          const above = Math.ceil(r * 0.74),
            side = a < 0 ? 2 : -2
          oval(x + a + side, y - b - r * 0.18, r, above, middle)
          box(x + a - r, y - b, 2 * r, b + 1, middle)
          oval(x + a + side * 2, y - b * 0.54 + r * 0.1, r, Math.ceil(above * 0.66), shadow)
        }
        box(x + left - 2, y, right - left + 6, 2, middle)
        box(x + left, y + 2, right - left, 3, shadow)
        for (let i = 0; i < Math.ceil((right - left) / 7); i++) {
          const w = 4 + pick(22),
            d = pick(7) - 2
          box(x + left + pick(right - left) - 6, y + d, w, 1, d >= 4 ? light : middle)
        }
        box(x + left - 12, y + 1, 23, 1, light)
        box(x + right - 5, y, 18, 1, light)
      }
      cloud(-8, 49, [
        [0, 8, 20],
        [19, 3, 12],
        [15, 12, 11],
        [31, 4, 7],
        [42, 0, 4],
      ])
      cloud(355, 33, [
        [-73, 0, 3],
        [-53, 2, 7],
        [-38, 6, 10],
        [-23, 6, 15],
        [-7, 10, 19],
        [7, 23, 17],
        [30, 16, 24],
      ])
      cloud(
        126,
        74,
        [
          [-24, 1, 4],
          [-12, 4, 7],
          [0, 10, 13],
          [11, 2, 9],
          [24, 2, 6],
          [31, 0, 4],
        ],
        true
      )
      cloud(
        280,
        78,
        [
          [-34, 0, 4],
          [-21, 4, 9],
          [-9, 7, 12],
          [9, 15, 14],
          [31, 12, 20],
          [56, 8, 11],
        ],
        true
      )
      cloud(143, 22, [
        [-14, 0, 3],
        [-5, 2, 5],
        [4, 1, 4],
        [11, 0, 3],
      ])
      box(185, 30, 13, 1, '#d0eaef')
      box(181, 32, 5, 1, '#d0eaef')
      box(215, 30, 40, 1, '#afdfee')
      box(225, 28, 12, 1, '#aeddec')
      box(247, 37, 40, 1, '#d1f4ed')
      box(271, 39, 25, 1, '#d1f4ed')
      box(191, 83, 65, 1, cream)
      box(218, 85, 29, 1, cream)
      box(201, 87, 10, 1, sky)

      const ridge = (base, color, p, rough = 2) => {
        for (let i = 2; i < p.length; i += 2) {
          const [x, y, u, v] = p.slice(i - 2, i + 2)
          let bump = 0
          for (let a = x; a < u; a++) {
            const f = (a - x) / (u - x)
            bump = Math.max(-rough, Math.min(rough, bump + pick(3) - 1))
            const top = Math.round(y + (v - y) * f + bump * Math.sin(Math.PI * f))
            box(a, top, 1, base - top, color)
          }
        }
      }
      ridge(
        sea,
        '#e3b5aa',
        [
          0, 110, 89, 99, 138, 85, 151, 90, 173, 81, 182, 83, 192, 94, 201, 89, 208, 95, 213, 93, 222, 101,
          232, 97, 246, 98, 254, 94, 259, 94, 268, 87, 293, 91, 384, 87,
        ]
      )
      ridge(
        sea,
        '#cfaaab',
        [
          0, 90, 118, 87, 145, 92, 154, 85, 173, 99, 193, 96, 204, 105, 214, 101, 219, 101, 223, 105, 231,
          107, 240, 102, 248, 105, 262, 102, 292, 74, 384, 87,
        ]
      )
      ridge(
        sea,
        '#919ec0',
        [
          0, 60, 88, 76, 119, 90, 127, 100, 134, 91, 144, 90, 162, 105, 174, 99, 185, 109, 195, 109, 201, 112,
          212, 110, 231, 118, 252, 109, 274, 103, 292, 102, 339, 60, 384, 74,
        ]
      )
      // Daylight catches the right face of the west ridge and left face of the east ridge.
      ridge(
        sea,
        '#768dcc',
        [
          0, 79, 49, 49, 65, 64, 71, 61, 79, 76, 95, 65, 102, 73, 111, 80, 114, 85, 128, 95, 133, 100, 152,
          104, 157, 100, 166, 111, 177, 112, 197, 119, 206, 120, 213, 125,
        ]
      )
      poly(
        '#a3b2cd',
        94,
        65,
        101,
        71,
        115,
        83,
        132,
        97,
        149,
        104,
        118,
        99,
        110,
        94,
        105,
        93,
        99,
        84,
        98,
        78,
        93,
        75
      )
      poly(
        '#bdbed5',
        78,
        77,
        96,
        63,
        102,
        71,
        114,
        83,
        123,
        90,
        109,
        84,
        102,
        80,
        99,
        74,
        92,
        79,
        94,
        74,
        84,
        83,
        90,
        73
      )
      poly(
        '#efe2ce',
        80,
        76,
        91,
        66,
        96,
        63,
        103,
        71,
        109,
        75,
        102,
        73,
        100,
        71,
        99,
        72,
        96,
        68,
        90,
        73,
        93,
        68
      )
      poly(
        '#637eb4',
        0,
        67,
        50,
        70,
        63,
        85,
        79,
        86,
        79,
        80,
        89,
        76,
        82,
        90,
        91,
        86,
        93,
        82,
        103,
        100,
        132,
        113,
        145,
        117,
        137,
        104,
        168,
        117,
        167,
        126,
        0,
        126
      )
      ridge(
        sea,
        '#7488ba',
        [
          227, 126, 247, 121, 259, 113, 273, 106, 279, 95, 288, 100, 301, 76, 309, 79, 321, 62, 326, 65, 330,
          57, 339, 52, 355, 68, 363, 65, 384, 79,
        ]
      )
      poly(
        '#9daac9',
        234,
        124,
        259,
        112,
        274,
        105,
        279,
        95,
        288,
        99,
        302,
        75,
        309,
        80,
        321,
        62,
        326,
        64,
        331,
        56,
        339,
        52,
        325,
        77,
        333,
        73,
        326,
        86,
        310,
        96,
        303,
        95,
        308,
        88,
        299,
        91,
        289,
        107,
        274,
        112
      )
      poly(
        '#d0cbcf',
        287,
        102,
        301,
        74,
        309,
        79,
        320,
        62,
        326,
        64,
        332,
        54,
        341,
        52,
        332,
        64,
        329,
        63,
        318,
        82,
        320,
        72,
        307,
        85,
        302,
        81
      )
      poly(
        '#ffe3bb',
        308,
        79,
        321,
        60,
        325,
        63,
        331,
        54,
        339,
        51,
        352,
        62,
        338,
        55,
        326,
        68,
        323,
        66,
        316,
        75,
        320,
        65
      )
      ridge(
        sea,
        '#577aa9',
        [
          200, 126, 219, 125, 246, 122, 256, 115, 285, 108, 296, 101, 312, 94, 324, 91, 341, 69, 366, 78, 384,
          63,
        ]
      )
      for (const [x, y, w] of [
        [129, 105, 34],
        [157, 103, 47],
        [146, 108, 32],
        [189, 111, 36],
        [207, 112, 9],
        [244, 99, 39],
        [255, 102, 42],
        [253, 104, 12],
        [292, 80, 23],
        [70, 85, 32],
      ])
        box(x, y, w, 1, '#ffe4c680')
      bands(
        sea,
        127,
        '#e6d6c0',
        130,
        '#abd4cc',
        136,
        '#75c7ce',
        142,
        '#5cbacf',
        149,
        '#49b4c7',
        155,
        '#39a7c2',
        165,
        '#2d9bb8',
        174,
        '#298eb3',
        183,
        '#2281a5',
        198,
        '#1c7198',
        H,
        '#215a83'
      )
      for (let i = 0; i < 710; i++) {
        const x = pick(W),
          y = sea + pick(H - sea),
          w = 1 + pick(3 + Math.floor((y - sea) / 9))
        box(x, y, w, 1, ['#71e5d73d', '#bffff344', '#09508c31'][pick(3)])
      }
      for (let i = 0; i < 205; i++) {
        const y = sea + pick(H - sea),
          r = Math.floor(14 + (y - sea) * 0.36)
        box(sun + pick(r) - pick(r), y, 1 + pick(12), 1, y < 142 ? '#fff6ce' : '#fff0bbac')
      }
      function sail(x, y, n) {
        box(x - 7 * n, y, 14 * n, n, fern)
        box(x - 5 * n, y + n, 9 * n, n, steel)
        box(x, y - 13 * n, 1, 13 * n, jet)
        poly(cream, x - n, y - 12 * n, x - n, y - 1, x - 6 * n, y - 1)
        poly(pale, x + n, y - 10 * n, x + n, y - 1, x + 6 * n, y - 1)
        box(x - 7 * n, y + 2 * n, 14 * n, 1, white)
        box(x - 3 * n, y + 3 * n, 4 * n, 1, ice)
      }
      sail(199, 146, 1)
      function pineTree(x, y, h, col, lit) {
        box(x, y - h, 1, h, col)
        for (let j = 0; j < 4; j++) {
          const top = y - h + Math.round(h * j * 0.16)
          const span = Math.round(h * (0.32 + 0.025 * j))
          for (let k = 0; k < span; ++k) {
            const a = Math.round((0.24 + j * 0.07) * k) + (k > 1 ? pick(2) : 0)
            box(x - a, top + k, 2 * a + 1, 1, col)
            if (lit && k > 1) box(x + (x < sun ? a - 1 : -a), top + k, 1 + pick(2), 1, lit)
          }
        }
      }
      // Layered cliffs reach into the water at successively lower shorelines.
      ridge(
        137,
        '#4668a0',
        [0, 70, 57, 81, 91, 95, 119, 92, 128, 101, 135, 102, 149, 119, 169, 122, 179, 129, 183, 135]
      )
      ridge(134, '#40769e', [253, 134, 262, 126, 272, 124, 281, 116, 303, 114, 333, 94, 366, 89, 384, 91])
      poly(
        '#5c94b1',
        119,
        92,
        130,
        102,
        144,
        106,
        148,
        115,
        170,
        121,
        182,
        133,
        171,
        129,
        162,
        126,
        162,
        131,
        153,
        126,
        142,
        121,
        134,
        109,
        128,
        106
      )
      poly(
        '#5788ad',
        255,
        132,
        282,
        118,
        303,
        115,
        323,
        104,
        302,
        121,
        290,
        121,
        276,
        132,
        274,
        126,
        265,
        132
      )
      for (let i = 0; i < 40; ++i) {
        const x = 132 + pick(44)
        pineTree(x, Math.round(108 + (x - 132) * 0.56), 4 + pick(5), '#5079a0')
        pineTree(x + 132, Math.round(126 - (x - 132) * 0.34), 3 + pick(6), '#477396')
      }
      for (const [x, y] of [
        [153, 137],
        [249, 134],
        [270, 136],
        [124, 139],
      ]) {
        box(x, y, 31, 1, ice)
        box(x + 7, y + 2, 10, 1, '#94d9cf')
        box(x + 20, y + 1, 6, 1, '#ace9da')
      }

      function bushes(x, y, w, h, dark, light, specks) {
        for (let i = 0; i < w; ++i) {
          const a = x + pick(w),
            b = y - pick(h)
          box(a, b, pick(5) + 1, 3 + pick(3), dark)
          box(a, b, 2 + pick(4), 1, light)
        }
        for (let i = 0; i < w * 0.7; ++i)
          box(x + pick(w), y - h + pick(h), 1 + pick(2), 1, pick(5) ? light : specks)
      }
      seed = 386
      const cobalt = '#315181',
        moss = '#237687',
        seaGrass = '#47aaa0',
        mist = '#70cac0'
      poly(
        '#31558c',
        0,
        91,
        64,
        91,
        78,
        103,
        117,
        108,
        127,
        119,
        127,
        127,
        134,
        135,
        139,
        154,
        150,
        158,
        150,
        164,
        0,
        164
      )
      poly('#3b77a1', 129, 129, 133, 132, 139, 155, 151, 160, 150, 163, 136, 162, 128, 150)
      poly(cobalt, 84, 110, 108, 114, 108, 130, 114, 124, 117, 140, 127, 146, 134, 162, 87, 164)
      poly('#437ba0', 118, 113, 126, 115, 130, 129, 127, 128, 128, 135, 119, 131)
      for (let i = 0; i < 22; ++i) {
        const x = 89 + pick(30),
          y = 112 + pick(45)
        box(x, y, pick(3) + 1, pick(9) + 1, pick(3) ? '#357097' : '#2e5b92')
      }
      for (let i = 0; i < 46; ++i) {
        const x = 60 + pick(67)
        pineTree(
          x,
          Math.round(96 + (x - 60) * 0.32),
          5 + pick(17),
          pick(2) ? '#2b648a' : '#275b80',
          '#438e98'
        )
      }
      pineTree(71, 104, 35, cobalt, moss)
      pineTree(83, 107, 26, cobalt, moss)
      bushes(63, 105, 35, 6, moss, seaGrass, mist)
      bushes(105, 112, 17, 5, moss, seaGrass, mist)
      bushes(124, 133, 8, 2, moss, seaGrass, mist)
      bushes(107, 153, 15, 5, moss, seaGrass, mist)
      // Stream tumbles off the western escarpment.
      poly('#55b8c2', 91, 108, 102, 107, 106, 116, 105, 146, 109, 160, 89, 160, 95, 146, 96, 113)
      box(95, 110, 5, 47, '#7cddd3')
      box(99, 111, 2, 40, '#abead9')
      box(103, 117, 1, 24, '#b9eee4')
      box(95, 114, 1, 8, '#d1f6da')
      box(91, 108, 11, 2, ice)
      box(97, 113, 1, 35, white)
      for (let i = 0; i < 15; ++i)
        box(94 + pick(12), 112 + pick(35), 1, pick(8) + 1, pick(2) ? '#b7ffec' : '#48a8bd')
      for (let i = 0; i < 36; i++) {
        const x = 98 + pick(20) - pick(20),
          y = 158 + pick(4)
        oval(x, y, 2 + pick(6), 2 + pick(4), i % 2 ? '#88d7d3' : '#bbe7d9')
      }
      box(85, 163, 69, 1, ice)
      box(115, 165, 27, 1, mist)
      // A distant outpost on the lee side of the bay.
      poly(
        '#395e88',
        261,
        149,
        274,
        145,
        277,
        138,
        284,
        138,
        291,
        129,
        299,
        128,
        309,
        112,
        316,
        109,
        322,
        102,
        346,
        100,
        384,
        84,
        384,
        150
      )
      for (let i = 0; i < 46; i++) {
        const x = 293 + pick(90)
        pineTree(x, Math.round(136 - (x - 293) * 0.57), 6 + pick(14), '#345e88', '#488ca1')
      }
      for (const [x, y, w, h] of [
        [266, 146, 8, 3],
        [278, 140, 9, 9],
        [289, 134, 13, 10],
        [302, 131, 13, 9],
        [316, 121, 11, 13],
        [332, 118, 11, 7],
      ]) {
        box(x, y, w, h, '#86b8b5')
        box(x + Math.round(w * 0.62), y, Math.ceil(w * 0.4), h, steel)
        poly('#b97e69', x - 1, y, x + 2, y - 3, x + w - 3, y - 3, x + w + 1, y + 1, x - 1, y + 1)
        box(x + 1, y + 2, 2, 3, cobalt)
        if (w > 9) box(x + 5, y + 2, 2, 3, sky)
      }
      box(304, 118, 5, 15, ice)
      box(308, 118, 2, 15, '#87acae')
      box(303, 116, 8, 3, cobalt)
      box(304, 111, 6, 5, pale)
      poly(russet, 302, 111, 307, 106, 311, 111, 311, 112, 302, 112)
      box(306, 104, 1, 3, cobalt)
      bushes(285, 147, 38, 6, moss, seaGrass, mist)
      box(255, 150, 60, 1, ice)
      box(264, 152, 16, 1, '#90e2d1')
      for (let i = 0; i < 22; ++i)
        box(275 + pick(42), 151 + pick(8), 1 + pick(7), 1, pick(4) ? '#5287a4' : '#a2d5c7')
      poly(
        '#294d79',
        312,
        151,
        323,
        129,
        335,
        125,
        337,
        115,
        353,
        113,
        359,
        96,
        384,
        95,
        384,
        176,
        302,
        176,
        306,
        169
      )
      poly(
        '#32749a',
        299,
        170,
        304,
        157,
        310,
        156,
        320,
        130,
        325,
        125,
        324,
        138,
        318,
        139,
        317,
        154,
        322,
        151,
        318,
        165,
        307,
        171
      )
      for (let i = 0; i < 18; ++i) {
        const x = 317 + pick(66)
        pineTree(x, 140 - pick(17), 8 + pick(28), pick(2) ? '#19577b' : '#216683', '#428f92')
      }
      bushes(312, 143, 20, 6, moss, seaGrass, mist)
      bushes(305, 164, 17, 5, moss, seaGrass, mist)

      for (const [x, y, w] of [
        [37, 96, 32],
        [41, 131, 35],
        [51, 146, 27],
      ]) {
        poly('#264a79', x, y, x + w, y + 8, x + w + 5, y + 28, x - 8, y + 30)
        for (let k = 0; k < 11; k++) {
          const a = x + pick(w),
            b = y + pick(18)
          box(a, b, 1 + pick(4), 3 + pick(15), pick(3) ? '#315483' : '#213f70')
        }
        bushes(x - 2, y + 3, w, 4, fern, pine, leaf)
        for (let a = 0; a < 8; a++) box(x + pick(w), y + 5, 1, pick(12), moss)
      }
      // A broken span below the remaining service rail.
      function bridge(end) {
        const timber = '#9d5849',
          amber = '#db894f',
          sand = '#ffc478'
        for (let x = 36; x < end - 18; x += 20) {
          stroke(x, 186, x + 18, 200, dark, 3)
          stroke(x, 200, x + 18, 185, dark, 3)
          stroke(x, 200, x + 18, 185, timber)
          box(x - 2, 183, 5, 17, dark)
          box(x - 1, 184, 2, 13, amber)
          box(x + 1, 184, 1, 13, timber)
        }
        box(12, 198, end - 27, 5, dark)
        box(12, 198, end - 27, 1, timber)
        box(25, 179, end - 21, 10, dark)
        box(31, 181, end - 30, 4, timber)
        box(31, 181, end - 30, 1, sand)
        for (let x = 25; x < end; x += 7) {
          box(x, 178, 6, 3, dark)
          box(x, 178, 5, 2, pick(3) ? sand : amber)
          box(x + 2, 184, 2, 1, dark)
        }
        for (let y = 0; y < 2; ++y) {
          box(27, 164 + y * 6, end - 32, 2, dark)
          box(27, 164 + y * 6, end - 32, 1, amber)
        }
        for (let x = 28; x < end; x += 16) {
          box(x, 161, 4, 19, dark)
          box(x + 1, 161, 2, 16, timber)
          box(x + 2, 161, 1, 16, sand)
          box(x, 161, 4, 2, ice)
        }
        stroke(end - 6, 165, end + 2, 171, dark, 2)
        stroke(end + 3, 172, end, 186, dark)
        stroke(end - 11, 184, end - 3, 207, dark, 5)
        stroke(end - 9, 186, end, 207, timber, 3)
        stroke(end - 7, 186, end + 1, 203, sand)
        for (let i = 0; i < 30; ++i) {
          const x = end + 3 + Math.floor(6 * Math.sin(i / 8))
          box(x, 187 + i, 1, 2, dark)
          if (i % 5 === 2) box(x - 1, 187 + i, 3, 2, jet)
        }
      }
      bridge(102)
      c.save()
      c.translate(W, 0)
      c.scale(-1, 1)
      bridge(74)
      c.restore()
      function bank(tall) {
        const gray = '#365370',
          moss = '#327169'
        const top = tall ? 86 : 142
        poly(jet, 0, top, 27, top, 31, top + 18, 27, top + 49, 36, 148, 36, 186, 49, 184, 54, 216, 0, 216)
        box(10, top, 9, 93, gray)
        for (let i = 0; i < 65; ++i) {
          const x = pick(26),
            y = top + pick(190 - top)
          box(x, y, 2 + pick(4), 2 + pick(18), pick(3) ? jet : dark)
        }
        for (let i = 0; i < 6; i++) {
          const y = top + Math.round(((155 - top) * i) / 6)
          const x = 24 + pick(6)
          box(x, y, 6 + pick(6), 13 + pick(14), dark)
          box(x + 4, y, 3, 8 + pick(6), moss)
          box(x, y, 7, 2, steel)
          bushes(x - 6, y, 11, 4, fern, leaf, lime)
        }
        for (const [x, y, w] of [
          [2, 149, 21],
          [20, 165, 19],
          [4, 178, 19],
          [13, 201, 40],
        ]) {
          box(x, y, w, 24, dark)
          box(x, y, w, 3, gray)
          box(x + 5, y + 1, w - 7, 2, moss)
          bushes(x, y - 2, w, 4, fern, leaf, lime)
          for (let j = 0; j < 7; j++) {
            box(x + pick(w), y, 1, 1 + pick(9), pine)
            box(x + pick(w), y + 5, 1, 1 + pick(6), jet)
          }
        }
      }
      bank(true)
      c.save()
      c.translate(W, 0)
      c.scale(-1, 1)
      bank(false)
      c.restore()
      for (const [x, y, h] of [
        [12, 86, 68],
        [22, 89, 44],
        [15, 96, 33],
        [363, 142, 53],
        [373, 141, 82],
        [352, 144, 54],
      ])
        pineTree(x, y, h, fern, leaf)
      bushes(0, 85, 32, 10, pine, mint, lime)
      bushes(342, 142, 40, 8, pine, mint, lime)
      // The catch rail is distinct from the broken road behind it.
      box(15, 175, 357, 3, dark)
      box(15, 175, 357, 1, steel)
      box(16, 173, 357, 1, white)
      for (let x = 18; x < 369; x += 14) {
        box(x, 173, 4, 6, dark)
        box(x, 173, 3, 1, ice)
        box(x + 2, 175, 1, 3, steel)
      }
      for (const x of [31, 347]) {
        box(x - 6, 157, 12, 29, dark)
        box(x - 4, 159, 8, 25, blue)
        box(x - 2, 157, 3, 23, steel)
        box(x - 7, 156, 14, 5, dark)
        box(x - 5, 157, 10, 2, pale)
        box(x - 3, 161, 6, 4, jet)
        box(x - 2, 162, 4, 2, pink)
        box(x - 2, 178, 4, 4, ice)
        box(x - 1, 179, 2, 2, dark)
      }
      function beacon(x, y) {
        // Tapered signal tower, shelter and a split gallery.
        box(x - 18, y - 6, 40, 10, dark)
        box(x - 16, y - 5, 38, 4, steel)
        poly(dark, x - 6, y - 54, x + 6, y - 54, x + 13, y - 5, x - 13, y - 5)
        poly('#9fbec4', x - 5, y - 49, x + 5, y - 49, x + 11, y - 6, x - 11, y - 6)
        poly('#f6ebcf', x - 5, y - 48, x + 1, y - 48, x + 1, y - 6, x - 10, y - 6)
        poly('#f37843', x - 6, y - 39, x + 6, y - 39, x + 8, y - 29, x - 8, y - 29)
        poly('#b8463e', x + 2, y - 39, x + 6, y - 39, x + 8, y - 29, x + 2, y - 29)
        box(x - 8, y - 51, 17, 5, dark)
        box(x - 9, y - 51, 19, 2, blue)
        box(x - 10, y - 52, 21, 2, dark)
        box(x - 9, y - 52, 19, 1, ice)
        box(x - 6, y - 64, 13, 12, dark)
        box(x - 5, y - 62, 11, 9, blue)
        box(x - 4, y - 62, 8, 7, steel)
        box(x - 4, y - 62, 2, 7, ice)
        box(x - 8, y - 65, 17, 2, dark)
        poly(
          dark,
          x - 8,
          y - 65,
          x - 6,
          y - 69,
          x - 2,
          y - 72,
          x + 2,
          y - 72,
          x + 6,
          y - 69,
          x + 8,
          y - 65,
          x + 8,
          y - 63,
          x - 8,
          y - 63
        )
        poly(russet, x - 6, y - 65, x - 4, y - 69, x, y - 71, x + 5, y - 68, x + 7, y - 64, x - 6, y - 64)
        poly(pink, x - 6, y - 65, x - 4, y - 69, x, y - 70, x - 2, y - 64, x - 6, y - 64)
        box(x, y - 80, 1, 10, dark)
        box(x - 1, y - 78, 3, 2, cream)
        box(x - 9, y - 57, 1, 5, dark)
        box(x + 9, y - 57, 1, 5, dark)
        box(x - 9, y - 58, 19, 1, dark)
        box(x - 4, y - 35, 3, 5, jet)
        box(x - 4, y - 34, 2, 3, pale)
        box(x - 6, y - 22, 4, 7, jet)
        box(x - 5, y - 21, 2, 4, ice)
        box(x + 1, y - 19, 7, 13, dark)
        box(x + 2, y - 18, 5, 12, russet)
        box(x + 2, y - 18, 2, 12, pink)
        box(x + 2, y - 17, 4, 3, sky)
        box(x + 5, y - 12, 1, 1, sky)
        box(x + 8, y - 27, 15, 21, jet)
        box(x + 9, y - 25, 14, 18, '#7398a5')
        box(x + 8, y - 29, 16, 5, dark)
        box(x + 9, y - 28, 16, 2, russet)
        box(x + 9, y - 28, 16, 1, pink)
        for (let a = 0; a < 2; a++) {
          box(x + 11 + 6 * a, y - 20, 5, 6, jet)
          box(x + 12 + 6 * a, y - 19, 3, 4, sky)
        }
      }
      beacon(362, 153)
      // The reference ball drops from a separate arm at the release height.
      stroke(1, 85, 20, 37, dark, 2)
      stroke(18, 77, 32, 53, jet, 2)
      stroke(18, 78, 32, 54, ice)
      box(15, 74, 13, 8, dark)
      box(16, 75, 11, 6, blue)
      for (let i = 0; i < 3; i++) box(18 + 3 * i, 77, 2, 2, sky)
      box(17, 32, 8, 42, dark)
      box(18, 31, 6, 51, steel)
      box(19, 32, 2, 50, blue)
      box(22, 36, 2, 46, ice)
      stroke(22, 60, 43, 36, dark, 3)
      stroke(22, 59, 43, 35, pale, 2)
      box(14, 32, 38, 6, dark)
      box(15, 32, 36, 1, white)
      box(15, 33, 35, 2, steel)
      box(16, 28, 10, 13, jet)
      box(17, 29, 8, 10, dark)
      box(18, 30, 6, 7, pink)
      box(19, 31, 5, 5, sky)
      box(46, 38, 5, 6, dark)
      box(47, 38, 2, 5, white)
      for (const [x, y, h] of [
        [6, 158, 63],
        [1, 157, 78],
        [11, 187, 40],
        [377, 178, 36],
        [382, 185, 58],
        [13, 205, 28],
        [362, 214, 36],
      ])
        pineTree(x, y, h, dark, pine)
      for (const [x, y, w] of [
        [-5, 157, 25],
        [0, 187, 31],
        [367, 168, 22],
        [346, 160, 13],
        [347, 200, 38],
        [4, 211, 49],
        [330, 213, 58],
      ]) {
        bushes(x, y, w, 11, fern, leaf, mint)
        bushes(x, y - 4, w, 6, pine, mint, lime)
        for (let i = 0; i < w / 4; ++i) {
          const a = x + pick(w),
            b = y - 10 + pick(10)
          box(a, b, 2, 2, pink)
          box(a + 1, b - 1, 2, 1, sky)
        }
      }
      for (const x of [5, 30, 41, 335, 361, 377, 6, 37, 360, 379]) {
        const y = 216 - pick(10)
        oval(x, y, 12, 6, dark)
        stroke(x, y, x - 5, y - 9, jet, 2)
      }
    }
    function drone(x, y, frame) {
      x = Math.round(x)
      for (const side of [-1, 1]) {
        const axle = x + side * 17
        stroke(x + side * 4, y - 2, axle - 1, y - 4, dark, 3)
        stroke(x + side * 4, y - 2, axle, y - 4, steel)
        const r = [10, 7, 2, 8][frame % 4]
        box(axle - r, y - 9, 2 * r + 1, 2, dark)
        box(axle - r + 1, y - 9, r - 1, 1, white)
        box(axle - 1, y - 10, 3, 6, jet)
        box(axle - 3, y - 7, 7, 6, dark)
        box(axle - 2, y - 6, 5, 4, steel)
        box(axle - 2, y - 6, 5, 2, white)
        box(axle - 2, y - 3, 5, 1, side === -1 ? pink : '#65fedb')
        stroke(x + side * 6, y + 3, x + side * 10, y + 8, dark, 2)
        box(x + side * 10 - 2, y + 8, 6, 2, jet)
        box(x + side * 10 - 2, y + 8, 5, 1, white)
      }
      oval(x, y, 11, 6, dark)
      box(x - 8, y - 4, 16, 9, blue)
      box(x - 8, y - 4, 16, 7, russet)
      box(x - 7, y - 5, 13, 5, pink)
      box(x - 6, y - 5, 12, 2, pale)
      box(x - 3, y - 6, 8, 1, cream)
      box(x - 9, y - 2, 19, 3, white)
      box(x - 9, y + 1, 18, 1, ice)
      box(x - 8, y - 2, 4, 3, russet)
      box(x - 7, y - 2, 2, 2, pink)
      box(x - 4, y + 3, 10, 2, jet)
      box(x + 1, y - 4, 7, 6, dark)
      box(x + 3, y - 2, 7, 5, dark)
      box(x + 2, y - 3, 4, 4, steel)
      box(x + 3, y - 3, 3, 3, '#6ae4ed')
      box(x + 3, y - 3, 2, 1, white)
      box(x + 7, y - 1, 2, 2, ice)
      box(x - 2, y + 5, 5, 5, dark)
      box(x - 1, y + 6, 3, 3, steel)
      box(x - 4, y + 9, 9, 2, dark)
      box(x - 3, y + 9, 7, 1, pale)
    }
    function cargo(x, y, live) {
      x = Math.round(x)
      y = Math.round(y)
      box(x - 7, y - 7, 15, 15, dark)
      box(x - 8, y - 6, 17, 13, dark)
      box(x - 6, y - 6, 13, 13, russet)
      box(x - 6, y - 6, 12, 11, '#f48335')
      box(x - 6, y - 6, 13, 2, pale)
      box(x - 6, y - 3, 1, 6, pale)
      box(x - 2, y - 6, 5, 13, '#ffc24c')
      box(x - 2, y - 6, 4, 3, cream)
      box(x - 4, y - 4, 9, 9, live ? '#bb4937' : '#e77028')
      if (live) {
        box(x - 1, y - 3, 3, 7, cream)
        box(x - 3, y - 1, 7, 3, cream)
      } else {
        box(x - 2, y - 3, 5, 7, jet)
        box(x - 3, y - 2, 7, 5, jet)
        box(x - 1, y - 1, 3, 3, cream)
      }
      for (const i of [-1, 1]) {
        box(x + i * 6 - 1, y - 6, 3, 2, blue)
        box(x + i * 6 - 1, y + 5, 3, 2, jet)
        box(x + i * 6 - 1, y - 6, 2, 1, ice)
        box(x + i * 6 - 1, y + 5, 2, 1, white)
      }
    }
    function trolley(x, y, lit) {
      x = Math.round(x)
      y = Math.round(y)
      for (const i of [-1, 1]) {
        const z = x + i * 9
        oval(z, y + 10, 5, 5, dark)
        oval(z, y + 10, 3, 3, steel)
        box(z - 1, y + 9, 3, 3, jet)
        box(z - 1, y + 9, 2, 1, white)
        box(x + i * 16 - 2, y - 1, 5, 12, dark)
        box(x + i * 16 - 1, y, 3, 7, leaf)
        box(x + i * 16 - 2, y - 2, 5, 4, dark)
        box(x + i * 16 - 1, y - 1, 3, 2, lit ? '#69ffb5' : pale)
      }
      box(x - 15, y + 6, 31, 5, dark)
      box(x - 13, y + 7, 27, 2, white)
      box(x - 13, y + 9, 27, 1, leaf)
      box(x - 17, y + 12, 35, 9, dark)
      box(x - 16, y + 13, 33, 7, '#0f8c85')
      box(x - 16, y + 13, 33, 1, '#6ce6b3')
      box(x - 14, y + 19, 30, 1, fern)
      box(x - 18, y + 14, 3, 5, blue)
      box(x + 16, y + 14, 3, 5, blue)
      for (const i of [-1, 1]) for (let j = 0; j < 2; ++j) box(x + i * (8 + 4 * j) - 1, y + 15, 2, 3, jet)
      box(x - 5, y + 13, 11, 7, jet)
      box(x - 4, y + 14, 9, 5, dark)
      box(x - 2, y + 15, 5, 3, lit ? '#40ffc5' : pink)
      box(x - 1, y + 15, 3, 1, white)
    }
    const paint = ({
      x = 74,
      y = 50,
      goal = 246.8,
      deck = 165.2,
      live = false,
      lit = false,
      frame = 0,
    } = {}) => {
      c.drawImage(bay, 0, 0)
      for (const [a, b, j] of [
        [171, 37, 0],
        [182, 43, 2],
        [197, 39, 5],
      ]) {
        const cx = a + (Math.floor(frame / 8) % 39),
          cy = b + Math.round(1.5 * Math.sin((frame + j) / 7))
        const dy = [-2, -1, -1, 1, 2, 1, -1, -2][(frame + j) % 8]
        stroke(cx - 3, cy + dy, cx, cy, blue)
        stroke(cx, cy, cx + 3, cy + dy, blue)
        box(cx - 1, cy, 3, 1, blue)
      }
      for (let i = 0; i < 32; i++) {
        const a = 131 + ((83 * i) % 156),
          b = 148 + ((17 * i) % 66)
        const phase = (frame + 7 * i) % 36
        if (phase < 8) box(a + Math.floor(phase / 2), b, 6 - Math.abs(phase - 4), 1, ice)
      }
      for (let i = 0; i < 3; ++i) box(96 + i * 3, 113 + ((i * 9 + frame * 2) % 33), 1, 4, white)
      if (lit) {
        for (let a = 46; a < 345; a += 14) box(a + 1, 174, 3, 2, '#86fdc0')
        halo(362, 95, 32, '#ffd671b7', '#ffc85a00')
        box(357, 91, 11, 8, pale)
        box(358, 92, 9, 5, cream)
      }
      box(363, 74, 1, 1, cream)
      for (let j = 0; j < 13; j++) {
        const offset = Math.round(Math.sin(j / 4 + frame * 0.3))
        box(363 + j, 74 + offset, 1, j < 8 ? 5 : 4, lit ? mint : russet)
        box(363 + j, 74 + offset, 1, 1, lit ? lime : pink)
      }
      trolley(goal, deck, lit)
      drone(x, 32, frame)
      box(40, 170, 17, 4, dark)
      box(41, 170, 15, 2, ice)
      box(42, 172, 12, 1, steel)
      oval(48, Math.round(y), 6, 6, dark)
      oval(48, Math.round(y), 5, 5, '#0d76ae')
      oval(48, Math.round(y) - 1, 4, 3, '#34dbfe')
      box(45, y - 3, 3, 2, white)
      box(45, y + 3, 6, 1, '#1170c5')
      cargo(x, y, live)
    }
    c = canvas.getContext('2d', { alpha: false })
    return paint
  }

  function report(index, s) {
    if (s.hit) {
      return [
        [
          '校准完成',
          tex`球和箱都用 $1.6\ \mathrm{s}$。这段时间里，箱子以 $12\ \mathrm{m/s}$ 向右前进了 $19.2\ \mathrm{m}$。`,
        ],
        [
          '东岸已收到补给',
          tex`车只行驶 $1.2\ \mathrm{s}$，向左走了 $4.8\ \mathrm{m}$。箱子和车都到了释放点前方 $24\ \mathrm{m}$ 处。`,
        ],
        [
          '反向接应成功',
          tex`车先等 $0.6\ \mathrm{s}$，再往右开 $1.0\ \mathrm{s}$。接收时两者的水平位置都是 $22.4\ \mathrm{m}$。`,
        ],
      ][index]
    }
    const short = s.error < 0
    const miss = `箱心偏${short ? '左' : '右'} ${number(Math.abs(s.error))} m`
    if (index === 2)
      return [
        miss,
        short
          ? '车开得太早，已经跑到了箱子前面。延长等候时间试试。'
          : '箱子已经越过车心。早一点发车，车就能向右多走一段。',
      ]
    if (index === 1) {
      if (s.v === 18)
        return [miss, tex`箱子正好落在车的出发处。松钩后车又向左走了 $4.8\ \mathrm{m}$，要把车的位移算进去。`]
      if (s.v === 14)
        return [
          miss,
          tex`车没有开满 $1.6\ \mathrm{s}$。开头 $0.4\ \mathrm{s}$ 在等候，实际向左走的距离更短。`,
        ]
      if (s.v === 12)
        return [miss, '这是试投时的落点。接收车从更远处出发，虽然向左开，接收时仍在试投点右侧。']
    }
    return [
      miss,
      tex`下落都用 $1.6\ \mathrm{s}$。${short ? '加快' : '减慢'}平飞速度，让箱子在同样时间里${short ? '多' : '少'}走 $${number(Math.abs(s.error))}\ \mathrm{m}$。`,
    ]
  }
  const opIcon = {
    start: 'M4 5h14v4H4zm5 5h4v5h4l-6 6-6-6h4zm10-7h2v8h-2z',
    pause: 'M6 4h4v16H6zm8 0h4v16h-4z',
    play: 'M6 3v18l14-9z',
    next: 'M3 10h12l-5-5 2-2 9 9-9 9-2-2 5-5H3z',
  }
  const icon = (name) =>
    `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="${opIcon[name]}"/></svg>`
  function mount(root, ctx) {
    const previous = ctx.saved || {}
    let calibrated = ctx.done || previous.calibrated === true
    let assisted = previous.assisted === true,
      complete = !!ctx.done
    let index =
      previous.index === 2 && complete ? 2 : calibrated && (previous.index !== 0 || complete) ? 1 : 0
    const bounds = () => (index === 2 ? [0, 1.6, 0.2] : [6, 18, 1])
    function valid(n) {
      const [min, max, step] = bounds()
      return Number.isFinite(n) && min <= n && n <= max && Math.abs(n / step - Math.round(n / step)) < 1e-6
    }
    const restoring = previous.index === index && valid(previous.setting)
    let setting = restoring ? previous.setting : complete && index === 1 ? 15 : missions[index].initial
    let attempted = restoring ? previous.attempted === true : complete && index === 1
    const landedHit = () => attempted && flight(index, setting, end).hit
    if (index === 1 && !complete && landedHit()) attempted = false
    if (index === 0 && landedHit()) calibrated = true
    let current = flight(index, setting, attempted ? end : 0),
      hints = 0
    let running = false,
      playing = false,
      frame = 0,
      raf = null,
      last = 0,
      sceneTime = 0,
      onscreen = true
    const prefer = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduced = () => ctx.reduced || prefer.matches
    let motion = !reduced() && ctx.mode === 'explore'
    const signal = new AbortController()
    const watch = { signal: signal.signal }
    root.innerHTML = `<div class="q-flight q-flight-operation">
      <div class="q-flight-layout">
        <div class="q-flight-view">
          <div class="q-flight-screen">
            <canvas aria-label="断桥侧视图，蓝球从支架上自由落下，飞行器向右平飞并同步释放箱子。下方显示同一时刻的测量值。" role="img"></canvas>
            <svg ${svgAttrs} viewBox="0 0 384 216" aria-hidden="true"></svg>
            <button class="q-flight-weather" type="button" data-flight="motion"></button>
          </div>
          <div class="q-flight-meter">
            ${['经过时间', '箱子前进', '共同下落', '车的位置'].map((title, i) => `<div>${title}<b data-flight="m${i}"></b></div>`).join('')}
          </div>
          <div class="q-flight-reel" data-flight="reel" hidden>
            <button type="button" data-flight="back" aria-label="退回上一个描点时刻">−</button>
            <label>逐帧回看<input type="range" min="0" max="80" step="1" value="0" data-flight="timeline" aria-label="松钩后经过时间"></label>
            <button type="button" data-flight="forward" aria-label="前进到下一个描点时刻">+</button>
          </div>
          <p class="q-flight-foot">以释放点为原点，向右为正。图标仅标位置，每隔 0.4 s 描点，读数保留两位小数。</p>
        </div>
        <div class="q-flight-controls">
          <div class="q-flight-mast">
            <h3 data-flight="title"></h3>
            <span data-flight="phase"></span>
          </div>
          <p data-flight="task"></p>
          <div class="q-flight-knob">
            <div><label for="flightSetting" data-flight="name"></label><output for="flightSetting" data-flight="value"></output></div>
            <div><button type="button" data-flight="less">−</button>
              <input id="flightSetting" type="range" data-flight="setting">
              <button type="button" data-flight="more">+</button>
            </div>
          </div>
          <div class="q-flight-buttons">
            <button class="q-flight-launch" type="button" data-flight="launch"></button>
            <button type="button" data-flight="skip" hidden>直达落点</button>
            <button type="button" data-flight="hint" aria-controls="flightHint"></button>
          </div>
          <div id="flightHint" class="q-flight-feedback" data-flight="tip" role="status" hidden></div>
          <div class="q-flight-feedback" data-flight="message" role="status" hidden></div>
          <div class="q-flight-secondary">
            <button type="button" data-flight="again" hidden>重看投放</button>
            <button type="button" data-flight="load" hidden>已校准，装载补给箱</button>
            <button type="button" data-flight="swap" hidden></button>
          </div>
        </div>
      </div>
    </div>`
    const body = root.firstElementChild
    const ui = Object.fromEntries(
      Array.from(body.querySelectorAll('[data-flight]'), (n) => [n.dataset.flight, n])
    )
    const scene = flightScene(body.querySelector('canvas'))
    const marks = body.querySelector('.q-flight-screen>svg')
    function save() {
      ctx.save({ index, setting, attempted, calibrated, assisted })
    }
    function art() {
      const { x, y, car, hit } = current
      scene({
        x: X(x),
        y: Y(y),
        goal: X(car),
        deck: Y(h),
        live: index === 1,
        lit: (index === 1 && hit) || index === 2,
        frame,
      })
    }
    function show(t) {
      current = flight(index, setting, t)
      art()
      marks.innerHTML = sceneMarks(index, current)
      const { x, y, car } = current
      for (const [i, n] of [t, x, y, car].entries()) {
        const value = `${n.toFixed(2)} ${i ? 'm' : 's'}`
        if (ui['m' + i].textContent !== value) ui['m' + i].textContent = value
      }
      ui.timeline.value = Math.round(t * 50)
      ui.timeline.setAttribute('aria-valuetext', `${t.toFixed(2)} 秒`)
      ui.back.disabled = t <= 0
      ui.forward.disabled = t >= end
    }
    function toggle(button) {
      const text = motion ? '暂停风景动画' : '开启风景动画'
      button.hidden = reduced() || ctx.mode !== 'explore' || running
      button.innerHTML = icon(motion ? 'pause' : 'play')
      button.setAttribute('aria-label', text)
      button.title = text
    }
    function reflect() {
      const [min, max] = bounds()
      const bonus = index === 2
      const hit = landedHit()
      const launch = running
        ? playing
          ? ['pause', '暂停投放']
          : ['play', '继续投放']
        : hit && index === 0
          ? ['next', '装载补给箱']
          : ['start', attempted ? '重新投放' : index === 0 ? '同步试投' : bonus ? '模拟投放' : '投放补给箱']
      body.dataset.phase = String(index)
      body.dataset.state = running ? (playing ? 'playing' : 'paused') : attempted ? 'landed' : 'ready'
      ui.setting.disabled = running
      ui.less.disabled = running || setting === min
      ui.more.disabled = running || setting === max
      ui.setting.value = setting
      ui.value.textContent = `${number(setting)} ${bonus ? 's' : 'm/s'}`
      ui.setting.setAttribute('aria-valuetext', `${number(setting)} ${bonus ? '秒' : '米每秒'}`)
      ui.launch.innerHTML = icon(launch[0]) + launch[1]
      ui.skip.hidden = !running
      ui.hint.hidden = running || hit
      ui.hint.textContent = hints === 3 ? '收起提示' : hints ? '下一条提示' : '给点提示'
      ui.hint.setAttribute('aria-expanded', String(hints > 0))
      ui.reel.hidden = running || !attempted
      ui.again.hidden = running || reduced() || index !== 0 || !hit
      ui.load.hidden = running || index !== 0 || hit || !calibrated
      ui.swap.hidden = running || !complete
      ui.swap.textContent = bonus ? '返回接应' : '加练发车时刻'
      toggle(ui.motion)
      ui.message.hidden = !attempted || running
      ui.tip.hidden = !hints || running || hit
    }
    function review(s) {
      const [title, explanation] = report(index, s)
      ui.message.dataset.hit = String(s.hit)
      ui.message.innerHTML = `<strong>${title}</strong><p>${explanation}</p>`
    }
    function prepare() {
      const run = missions[index]
      const [min, max, step] = bounds()
      const title = index === 2 ? '发车前等候' : '水平初速度'
      ui.title.textContent = run.title
      ui.phase.textContent = ['1 / 2', '2 / 2', '选做'][index]
      ui.task.textContent = run.task
      ui.name.textContent = title
      ui.less.setAttribute('aria-label', '减少' + title)
      ui.more.setAttribute('aria-label', '增加' + title)
      Object.assign(ui.setting, { min, max, step })
      show(attempted ? end : 0)
      if (attempted) review(current)
      reflect()
    }
    function adjust(n) {
      n = +n.toFixed(2)
      if (running || !valid(n) || n === setting) return
      setting = n
      attempted = false
      show(0)
      reflect()
    }
    function switchTask(next) {
      index = next
      setting = missions[index].initial
      attempted = false
      hints = 0
      prepare()
      save()
      ctx.sound('tap')
      ui.setting.focus({ preventScroll: true })
    }
    function finish() {
      running = false
      playing = false
      show(end)
      const first = !attempted
      attempted = true
      if (current.hit && index === 0) calibrated = true
      review(current)
      save()
      if (first) ctx.sound(current.hit ? (index === 1 ? 'finish' : 'good') : 'bad')
      const won = index === 1 && current.hit && !complete
      if (won) complete = true
      reflect()
      if (won) ctx.complete('完成定点试投，给延迟发车的接收车送达补给。', assisted)
    }
    function pause() {
      playing = false
      reflect()
      refresh()
    }
    function advance(now) {
      raf = null
      if (!ctx.active() || !body.isConnected) return
      if (playing) {
        // Sample absolute elapsed time on the same grid as the replay slider.
        const next = Math.floor((now - last) / 20) / 50
        if (next >= end) finish()
        else if (next > current.t) {
          if (motion) frame++
          show(next)
        }
      } else if (motion && now - sceneTime >= 95) {
        sceneTime = now
        frame++
        art()
      }
      refresh()
    }
    function refresh() {
      if (signal.signal.aborted || document.hidden || !onscreen || (!playing && (!motion || running))) {
        if (raf !== null) cancelAnimationFrame(raf)
        raf = null
      } else if (raf === null) raf = requestAnimationFrame(advance)
    }
    function launch() {
      if (playing) {
        pause()
        return
      }
      if (!running) {
        running = true
        show(0)
        save()
        ctx.sound('start')
      }
      if (reduced()) {
        finish()
        return
      }
      playing = true
      last = performance.now() - 1000 * current.t
      reflect()
      refresh()
    }
    function seek(t) {
      if (running || !attempted) return
      show(Math.max(0, Math.min(end, t)))
    }
    function pressed(which) {
      const [, , step] = bounds()
      if (which === 'motion') {
        motion = !motion
        reflect()
        refresh()
      } else if (which === 'skip' && running) finish()
      else if (which === 'launch' || which === 'load' || which === 'again') {
        if (
          !running &&
          index === 0 &&
          calibrated &&
          (which === 'load' || (which === 'launch' && landedHit()))
        )
          switchTask(1)
        else launch()
      } else if (which === 'swap' && !running && complete) switchTask(index === 2 ? 1 : 2)
      else if (which === 'back') seek((Math.ceil(current.t / period - 1e-7) - 1) * period)
      else if (which === 'forward') seek((Math.floor(current.t / period + 1e-7) + 1) * period)
      else if (which === 'less' || which === 'more') {
        adjust(setting + (which === 'less' ? -step : step))
        save()
      } else if (which === 'hint') {
        ctx.sound('tap')
        hints = (hints + 1) % 4
        assisted = true
        ui.tip.innerHTML = hints
          ? `<strong>提示 ${hints} / 3</strong><p>${missions[index].hints[hints - 1]}</p>`
          : ''
        reflect()
        save()
      }
    }
    body.addEventListener(
      'click',
      (event) => {
        const button = event.target.closest('button[data-flight]')
        if (button && !button.disabled) pressed(button.dataset.flight)
      },
      watch
    )
    ui.setting.addEventListener('input', () => adjust(+ui.setting.value), watch)
    ui.setting.addEventListener('change', save, watch)
    ui.timeline.addEventListener('input', () => seek(+ui.timeline.value / 50), watch)
    document.addEventListener(
      'visibilitychange',
      () => {
        if (document.hidden && playing) pause()
        refresh()
      },
      watch
    )
    prefer.addEventListener?.(
      'change',
      () => {
        if (reduced()) {
          motion = false
          if (running) finish()
        }
        reflect()
        refresh()
      },
      watch
    )
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver((entries) => {
            if (signal.signal.aborted) return
            onscreen = entries[0].isIntersecting
            if (!onscreen && playing) pause()
            refresh()
          })
    observer?.observe(body)
    prepare()
    refresh()
    return () => {
      signal.abort()
      observer?.disconnect()
      refresh()
    }
  }

  // The measuring notebook uses the same colours for quantities throughout.
  // A dot or a package marks its centre. All curves and projections are to scale.
  const ink = '#183c49',
    blue = '#066b98',
    red = '#a6451f',
    green = '#056955',
    rule = '#829ea4'
  const ice = '#a2e8fb',
    cream = '#fff2c7',
    mint = '#91fad9',
    chalk = '#e3f0f5',
    steel = '#7095aa'
  const note = (x, y, s, c = ink, anchor = 'middle') =>
    `<text x="${x}" y="${y + 4.5}" fill="${c}" text-anchor="${anchor}">${s}</text>`
  function plate(alt, art, caption, film = false) {
    const bg = film ? '#153248' : '#f0f7f5'
    const marks = film ? strokePath('M11 26V11H26M334 11H349V26M349 188V203H334M26 203H11V188', steel, 2) : ''
    return `<figure class="q-flight q-flight-board">
      <svg ${svgAttrs} class="q-flight-chart" viewBox="0 0 360 214" role="img" aria-label="${alt}">
        <title>${alt}</title>
        <rect width="360" height="214" rx="5" fill="${bg}"/>${marks}${art}</svg>
      <figcaption>${caption}</figcaption></figure>`
  }
  function parcel(x, y, k = 1) {
    return `<g transform="translate(${x},${y}) scale(${k})" shape-rendering="crispEdges">
      <path fill="#172e44" d="M-7 -7h14v1h1v12h-1v1h-14v-1h-1v-12h1z"/>
      <path fill="#b44e31" d="M-6 -6h12v12h-12z"/>
      <path fill="#ff8a33" d="M-6 -6h11v10h-11z"/>
      <path fill="#ffe0a4" d="M-6 -6h12v2h-12zM-6 -3h1v5h-1z"/>
      <path fill="#ffbf4c" d="M-2 -6h4v12h-4z"/>
      <path fill="#9f402e" d="M-4 -4h8v8h-8z"/>
      <path fill="#fff2c7" d="M-1 -3h2v2h2v2h-2v2h-2v-2h-2v-2h2z"/>
      <path fill="#a0d9e8" d="M-7 -6h3v2h-3zM4 -6h3v2h-3zM-7 4h3v2h-3zM4 4h3v2h-3z"/>
    </g>`
  }
  const spanX = (x, u, y, c = rule) => strokePath(`M${x},${y - 4}v8m0,-4H${u}m0,-4v8`, c, 1.25)
  const spanY = (x, y, v, c = rule) => strokePath(`M${x - 4},${y}h8m-4,0V${v}m-4,0h8`, c, 1.25)
  const trace = (x, y, u, v, c, width = 2.1, dash = '', controlY = y) =>
    strokePath(`M${x},${y}Q${(x + u) / 2},${controlY} ${u},${v}`, c, width, dash)
  const arc = (x, y, a, b, r, c) =>
    strokePath(
      `M${x + r * Math.cos(a)},${y + r * Math.sin(a)}A${r},${r} 0 0 1 ${x + r * Math.cos(b)},${y + r * Math.sin(b)}`,
      c,
      1.6
    )
  function calibration(done) {
    const x = 67,
      y = 33,
      k = 10.8,
      v = 12
    const endX = x + v * end * k
    let art = line(45, y, 45, y + k * h, blue, 1.1, '3 2') + spanX(x, endX, 184)
    art += note(36, 15, '蓝球', blue) + note(89, 15, '箱子', red) + note(211, 15, '每隔 0.4 s')
    let dots = ''
    for (let i = 0; i <= 4; i++) {
      const t = period * i,
        px = x + v * t * k,
        py = y + k * freeFall(t)
      art += line(45, py, done ? 292 : px, py, rule, 0.95, '3 2') + line(px, py, px, 184, rule, 1, '3 3')
      dots += circle(45, py, 3.45, '#b9eaff', blue, 1.2) + parcel(px, py, 0.84)
      art += note(px, 199, number(v * t), red)
      if (i === 0) continue
      art += note(23, py, number(freeFall(t)), blue)
      if (done) {
        const prev = freeFall((i - 1) * period),
          y0 = y + k * prev
        art +=
          spanY(292, y0, py, green) +
          note(320, (y0 + py) / 2 - (i === 1 ? 5 : 0), (freeFall(t) - prev).toFixed(1), green)
      }
    }
    if (done) art += trace(x, y, endX, y + k * h, red, 1.75)
    return plate(
      '从松钩开始每隔 0.4 秒拍摄。箱子累计前进 4.8、9.6、14.4、19.2 米。球和箱依次下落 0.8、3.2、7.2、12.8 米。',
      art + dots,
      done
        ? '右侧括号标出每一段的下落距离。图中距离单位为米。'
        : '下方读累计水平距离，左侧读累计下落距离。单位为米。'
    )
  }
  function descent(done) {
    const y = 64,
      k = 9,
      level = y + h * k,
      t = 1.2
    let art =
      line(179, 14, 179, level, rule, 1, '3 3') +
      line(10, level, 350, level, ink, 1.8) +
      note(180, 198, '接收面')
    for (const i of [0, 1]) {
      const x = 26 + 175 * i,
        z = x + 12 * k,
        r = y + i * 2 * k,
        px = x + 12 * t * k,
        dy = freeFall(t) + i * 2 * t
      const c = i ? red : blue
      art += note(91 + 175 * i, 16, i ? '乙 · 下降时松钩' : '甲 · 平飞时松钩', c)
      art += note(x + 58, 46, '12 m/s', ink) + arrow(x, y, z, y, ink)
      if (i) art += arrow(z, y, z, r, red) + note(z, 99, '2 m/s', red)
      if (done) {
        art += trace(x, y, px, y + k * dy, c, 2, '', y + i * t * k)
        art += line(x, y + k * dy, px, y + k * dy, c, 1, '4 3') + parcel(px, y + k * dy)
        art += note(x + 57, y + k * dy + 15, `${number(dy)} m`, c)
      }
      art += parcel(x, y)
    }
    return plate(
      '两次从同一高度松钩，都有向右每秒 12 米的速度。乙还有向下每秒 2 米的速度。' +
        (done ? '经过 1.2 秒，甲下落 7.2 米，乙下落 9.6 米。' : ''),
      art,
      done
        ? '松钩后 1.2 秒的画面。两箱前进的距离相等，乙箱落得更低。'
        : '箭头表示松钩瞬间的速度分量。两次落差均为 12.8 米。'
    )
  }
  function forces(done) {
    const x = 35,
      y = 47,
      u = 246.2,
      v = 187.8,
      px = (x + u) / 2,
      py = y + (v - y) / 4
    let art = trace(x, y, u, v, rule, 1.7, '5 4')
    art += line(15, v, 344, v, ink, 2) + note(299, 171, '接收面')
    art += note(81, 24, '初速度 v₀', blue) + arrow(x, y, 123, y, blue, 2.3) + parcel(x, y, 1.25)
    art +=
      arrow(272, 31, 320, 31, ink) + arrow(272, 31, 272, 79, ink) + note(332, 31, 'x') + note(272, 91, 'y')
    art += note(px + 33, py - 25, '松钩后') + parcel(px, py, 1.85)
    if (done) art += arrow(px, py, px, py + 78, red, 2.4, 8) + note(px - 38, py + 52, 'G = mg', red)
    return plate(
      '箱子向右做平抛运动。坐标正方向向右、向下。' + (done ? '松钩后，仅有重力作用在箱子上。' : ''),
      art,
      done
        ? '空中受力图只画重力。向右的初速度描写松钩时的运动。'
        : '虚线标出箱心的轨迹。只考虑箱子离开挂钩后、接触车之前的运动。'
    )
  }
  function area(done) {
    const x = 54,
      y = 177,
      u = 274,
      v = 45
    let art = done ? `<path d="M${x},${y}H${u}V${v}Z" fill="#c1e8d7"/>` : ''
    art += arrow(x, y, 321, y, ink) + arrow(x, y, x, 15, ink)
    art += line(x, v, u, v, rule, 1.25, '4 3') + line(u, v, u, y, rule, 1.25, '4 3')
    art += line(x, y, u, v, blue, 2.7) + circle(u, v, 4.1, blue)
    art += note(x - 15, y + 10, 'O') + note(x - 18, 22, 'vᵧ') + note(x - 18, v, 'gt', blue)
    art += note(u, y + 18, 't') + note(320, y + 18, '时间') + note(139, 91, '斜率 g', blue)
    if (done) {
      art += line(x, (y + v) / 2, u, (y + v) / 2, green, 1.35, '5 3')
      art +=
        note(97, (y + v) / 2 + 14, '平均值', green) +
        note(28, (y + v) / 2, 'gt/2', green) +
        note(211, 144, '下落距离', green)
    }
    return plate(
      '竖直速度从零开始随时间均匀增加，时刻 t 达到 gt。' + (done ? '速度图线与时间轴围成三角形。' : ''),
      art,
      done
        ? '匀加速运动中，首末速度的平均值等于这段时间的平均速度。'
        : '从松钩开始计时，竖直向下为正。蓝线表示竖直分速度随时间的变化。'
    )
  }
  function inverse(done) {
    const x = 61,
      y = 39,
      k = 9.75,
      u = x + k * 19.2,
      v = y + k * h
    let art = trace(x, y, u, v, blue) + line(x, y, x, 184, rule, 1, '3 3') + line(35, v, 329, v, ink, 1.5)
    art += spanY(35, y, v) + note(20, (y + v) / 2, 'h') + spanX(x, u, 184) + note((x + u) / 2, 199, 'x')
    art += line(u, v, u, 184, rule, 1, '3 3') + note(291, v - 21, '车心')
    art += arrow(x, y, x + 72, y, ink, 2) + note(x + 39, 21, done ? '12 m/s' : 'v₀', blue)
    if (done) {
      for (let i = 1; i <= 4; i++) {
        const t = i * period,
          px = x + k * 12 * t,
          py = y + k * freeFall(t)
        art += line(x, py, px, py, rule, 1, '3 3') + line(px, py, px, 181, rule, 1, '3 3')
        art += circle(x, py, 3.3, '#a2ecff', blue) + circle(px, py, 3.3, '#ffc24c', red)
      }
      art += note(264, 63, '同用 1.6 s', green)
    }
    art += parcel(x, y) + parcel(u, v)
    return plate(
      '从释放点平抛至车心。箱心下落 h，同时水平前进 x。',
      art,
      done
        ? '代回试投数据。下落 12.8 米的时间，正是水平前进 19.2 米的时间。'
        : '接收面水平，车静止。已知落差和水平距离，反推水平初速度。'
    )
  }
  function angles(done) {
    const x = 31,
      y = 32,
      u = 205,
      v = 148,
      m = (u + x) / 2
    const a = Math.atan((v - y) / (u - x)),
      b = Math.atan((2 * (v - y)) / (u - x))
    let art = trace(x, y, u, v, rule, 1.8, '4 3') + line(x, v, 319, v, rule, 1.25)
    art += line(x, y, u, y, rule, 1, '4 3') + line(u, y, u, v, rule, 1, '4 3')
    art += arrow(x, y, u, v, blue, 2.1, 7) + note(87, 89, '位移', blue)
    art += arrow(u, v, u + 36, v + 48, red, 2.3, 7) + note(295, 189, '瞬时速度', red)
    art += arc(u, v, Math.PI, Math.PI + a, 41, blue) + note(146, 130, 'α', blue)
    art += arc(u, v, 0, b, 32, red) + note(249, 169, 'β', red)
    if (done) {
      art += line(m, y, u, v, red, 1.65, '4 2') + circle(m, y, 3.5, red)
      art +=
        line((x + m) / 2, y - 5, (x + m) / 2, y + 5, ink) + line((u + m) / 2, y - 5, (u + m) / 2, y + 5, ink)
      art += note(m, 15, '中点', red)
    }
    art += circle(x, y, 3.6, ink) + note(x - 13, y, 'O') + circle(u, v, 3.4, ink) + note(u + 15, v - 12, 'P')
    return plate(
      'O 为抛出点。位移沿 OP，和水平线夹角为 α。P 点的瞬时速度沿轨迹切线，和水平线夹角为 β。' +
        (done ? '切线反向延长，与过 O 的水平线交于水平距离的中点。' : ''),
      art,
      done
        ? '把速度反向延长到抛出点的水平线。两个直角三角形同高，水平边相差一倍。'
        : '从 O 到 P 看位移，在 P 点沿切线看速度。两个角都相对水平线测量。'
    )
  }

  // A second launch, recorded by a camera whose first few frames are missing.
  // In the cropped view there is deliberately no origin or absolute time.
  const frameTime = 0.2,
    firstTime = 0.4,
    cameraSpeed = 8
  function strobe(i, done) {
    if (i === 2) return velocityTriangle(done)
    if (i === 3 && done) return restoreOrigin()
    const x = 60,
      y = 51,
      k = 48,
      dx = frameTime * cameraSpeed * k
    const points = Array.from({ length: 3 }, (_, j) => [
      x + j * dx,
      y + k * (freeFall(firstTime + j * frameTime) - freeFall(firstTime)),
    ])
    const [[ax, ay], [bx, by], [cx, cy]] = points
    let art = ''
    for (const [j, [px, py]] of points.entries()) {
      art += line(px, py, px, 31, steel, 1, '3 3') + line(px, py, 271, py, steel, 1, '3 3')
      if (!j) continue
      const [prevX, prevY] = points[j - 1]
      art += spanX(prevX, px, 31, ice) + note((prevX + px) / 2, 17, '1.60 m', ice)
      art += spanY(271, prevY, py, cream) + note(307, (prevY + py) / 2, j === 1 ? '1.00 m' : '1.40 m', cream)
    }
    if (i === 1 && done) {
      // The chord AC and the tangent through B have the same slope.
      art += trace(ax, ay, cx, cy, steel, 1.3, '', ay + k * g * firstTime * frameTime)
      art +=
        line(ax, ay, cx, cy, ice, 1.8, '5 3') + line(ax, by - (cy - ay) / 2, cx, by + (cy - ay) / 2, mint, 2)
      art += note(78, 143, 'AC 与 B 点', mint) + note(78, 163, '切线平行', mint)
    }
    if (i === 3) {
      art += note(67, 129, '抛出点', chalk) + note(67, 150, '未拍到', chalk)
    }
    for (const [j, [px, py]] of points.entries()) {
      art += parcel(px, py, 0.9) + note(px + (j === 2 ? 15 : -15), py + (j === 2 ? -12 : 12), 'ABC'[j], cream)
    }
    if (i > 0 || done) art += note(180, 196, '相邻两帧间隔 0.20 s', chalk)
    return plate(
      '相邻三帧 A、B、C。两段水平距离都是 1.60 米，竖直下落距离先为 1.00 米，后为 1.40 米。' +
        (i === 1 && done ? '弦 AC 与 B 点的切线平行。' : ''),
      art,
      i === 1 && done
        ? '连接 A、C。匀变速运动中，这段的平均速度等于中间时刻 B 的瞬时速度。'
        : '相机固定。图中只标出箱心的位置，三次曝光的时间间隔相等。',
      true
    )
  }
  function velocityTriangle(done) {
    const x = 77,
      y = 57,
      k = 18,
      u = x + k * cameraSpeed,
      v = y + k * g * (firstTime + frameTime)
    let art = arrow(x, y, u, y, ice, 2) + arrow(u, y, u, v, cream, 2)
    art += arrow(x, y, u, v, mint, 2.35, 8) + circle(x, y, 4, cream) + note(x - 18, y, 'B', cream)
    art += note((x + u) / 2, 36, done ? '8 m/s' : '水平分速度', ice)
    art += note(u + 43, (y + v) / 2, '6 m/s', cream)
    art += note(101, 124, 'B 点速度', mint)
    art += arc(x, y, 0, Math.atan((v - y) / (u - x)), 43, chalk) + note(x + 57, y + 18, 'β', chalk)
    art += strokePath(`M${u - 9},${y}v9h9`, chalk, 1.2)
    art += note(180, 193, done ? 'tan β = 6 ÷ 8 = 0.75' : '每 0.20 s 水平前进 1.60 m', chalk)
    return plate(
      'B 点的速度按水平和竖直方向分解。向下的分速度为每秒 6 米。' +
        (done ? '向右的分速度为每秒 8 米，速度偏角的正切为 0.75。' : ''),
      art,
      '图中三个箭头都表示速度。速度与水平线的夹角为 β。',
      true
    )
  }
  function restoreOrigin() {
    const x = 38,
      y = 44,
      k = 37
    let art = trace(x, y, x + 4 * frameTime * cameraSpeed * k, y + k * freeFall(4 * frameTime), ice, 1.85)
    art +=
      spanX(x, x + firstTime * cameraSpeed * k, 24, cream) +
      note(x + (firstTime * cameraSpeed * k) / 2, 11, '3.20 m', cream)
    for (let j = 0; j <= 4; j++) {
      const t = j * frameTime,
        px = x + k * cameraSpeed * t,
        py = y + k * freeFall(t)
      if (j === 2) art += line(px, 25, px, py, cream, 1.3, '3 3')
      if (j === 1) {
        art += circle(px, py, 3.5, steel)
        continue
      }
      art += line(px, py, px, 179, steel, 1, '3 3') + parcel(px, py)
      art += note(px + (j ? 15 : -12), py - 15, 'O ABC'[j], cream)
      art += note(px, 192, `${number(t)} s`, ice)
    }
    return plate(
      '补回抛出点 O。A、B、C 对应松钩后 0.4、0.6、0.8 秒。从 O 到 A 水平前进 3.20 米。',
      art,
      '从 O 开始计时，A 已是两个时间间隔之后的画面。',
      true
    )
  }

  const observe = {
    title: '松钩后，箱子往哪儿走',
    lead: '飞行器向右匀速平飞，松钩时不给箱子额外的推力。同一高度的蓝球同时从静止释放，忽略空气阻力。',
    figure: observation,
    steps: [
      {
        prompt: '站在岸上看，接触接收面之前，箱子会怎样运动？',
        options: [
          '向右下方沿曲线运动，始终和蓝球等高',
          '失去牵引就竖直落下，始终和蓝球等高',
          '先水平飞一段再下落，起初比蓝球高',
        ],
        hints: [
          '看松钩前一瞬，箱子相对岸边有没有向右的速度？',
          '松钩只撤去挂钩的拉力。箱子保留原来的速度，同时受到重力。',
          '比较球和箱的竖直初速度与竖直加速度。水平方向又有什么力能把箱子刹停？',
        ],
        feedback: [
          '箱子保留向右的速度，同时和蓝球一起加速下落。',
          '撤掉牵引不能把原有的水平速度突然变成零。设想坐在飞行器上看和站在岸上看的区别。',
          '松钩时竖直速度为零，但重力一直存在。即使时间很短，箱子也已经下落了一小段。',
        ],
        why: '箱子和蓝球在竖直方向的起点、初速度、加速度都相同，每一刻的高度就相同。若飞行器继续原速平飞，箱子还会一直在它的正下方。',
      },
    ],
  }
  const operate = {
    title: '调好速度，接住补给',
    lead: tex`飞行器向右匀速平飞，松钩时同步释放静止的蓝球。从同一高度下落 $12.8\ \mathrm{m}$ 到接收面，忽略空气阻力，取 $g=10\ \mathrm{m/s^2}$。`,
    mount,
  }
  const discover = {
    title: '按相同的时间间隔读图',
    lead: tex`先看一次水平试投。相机在松钩时拍第一帧，以后每隔 $0.4\ \mathrm{s}$ 拍一帧，忽略空气阻力，取 $g=10\ \mathrm{m/s^2}$。`,
    figure: (i, done) => (i ? descent(done) : calibration(done)),
    steps: [
      {
        prompt: '把四段时间逐段比较，箱子在两个方向上分别走了多远？',
        options: [
          tex`水平各走 $4.8\ \mathrm{m}$，下落距离之比为 $1:3:5:7$`,
          tex`水平各走 $4.8\ \mathrm{m}$，下落距离之比为 $1:4:9:16$`,
          tex`水平距离和下落距离都一段比一段长`,
        ],
        feedback: [
          '每段水平距离相等，每段下落距离按相同的差值增加。',
          '这个比例来自每一帧离起点的落差。要看第二段单独落了多少，先减去第一段的落差。',
          '图上相邻箱心间的斜距离在增大。只看它们在水平方向的投影，相邻间距怎样变？',
        ],
        hints: [
          '读图时分两次看。先只看下方的横坐标，再只看左边的下落距离。',
          '相邻两帧的位置读数相减，就得到这一段走的距离。',
          tex`头两段分别下落 $0.8\ \mathrm{m}$ 和 $(3.2-0.8)\ \mathrm{m}$。把每段的结果都除以 $0.8\ \mathrm{m}$。`,
        ],
        why: tex`四段分别下落 $0.8\ \mathrm{m}$、$2.4\ \mathrm{m}$、$4.0\ \mathrm{m}$ 和 $5.6\ \mathrm{m}$，每段比前一段多 $1.6\ \mathrm{m}$。从竖直初速度为零的时刻开始等时取段，才得到这组奇数比。`,
      },
      {
        prompt: tex`甲、乙两箱同时松钩，水平速度相同。乙箱松钩时还以 $2\ \mathrm{m/s}$ 向下运动。谁先到同一接收面？`,
        options: ['乙先到', '同时到', '甲先到'],
        feedback: [
          '乙在竖直方向已有向下的初速度，经过同样的时间会多落一段。',
          '相同的重力加速度保证竖直速度的增加量相同。两箱松钩时的竖直速度相同吗？',
          '比较同一时刻的竖直速度。乙一开始就在向下运动，两者受到的重力加速度又相同。',
        ],
        hints: [
          '只看松钩瞬间箭头的竖直分量。',
          '竖直方向上，甲从静止开始，乙带着向下的速度开始。',
          tex`同样经过 $t$ 秒，两箱因重力多走的距离相同，乙还要加上初速度带来的 $2t$ 米。`,
        ],
        why: tex`向下为正。甲的落差是 $\tfrac12gt^2$，乙的是 $2t+\tfrac12gt^2$。乙做斜抛运动，不能直接套用平抛的下落时间。`,
      },
    ],
  }

  const derive = {
    title: '用同一段时间连接两个方向',
    lead: tex`从水平抛出的一刻计时，水平向右和竖直向下为正。初速度大小为 $v_0$，重力加速度为 $g$，忽略空气阻力。`,
    figure: (i, done) => [forces, area, inverse, angles][i](done),
    steps: [
      {
        prompt: tex`箱子离开挂钩后只受重力。经过 $t$ 时间，两个方向的分速度怎样变？`,
        options: [tex`$v_x=v_0$，$v_y=gt$`, tex`$v_x=0$，$v_y=gt$`, tex`$v_x=v_0$，$v_y=v_0+gt$`],
        feedback: [
          '水平合力为零，水平速度不变。竖直加速度为重力加速度。',
          '水平合力为零，只能说明水平加速度为零。松钩时箱子已经在向右运动。',
          '把初速度投影到两条坐标轴上。水平抛出的箱子，竖直初速度是多少？',
        ],
        hints: [
          '先把向右的速度箭头与重力箭头分开。',
          tex`由 $F=ma$，两个方向的加速度分别是 $0$ 和 $g$。`,
          tex`各自用 $v=v_{\text{初}}+at$。两个方向的初速度分别为 $v_0$ 和 $0$。`,
        ],
        why: tex`水平没有力让箱子变速，所以 $x=v_0t$。竖直方向由 $mg=ma_y$ 得 $a_y=g$，下落的快慢与质量无关。`,
      },
      {
        prompt: tex`到时刻 $t$，竖直分速度从零增至 $gt$。怎样用图线下面的面积求下落距离？`,
        options: [
          tex`按三角形算，$y=\tfrac12gt^2$`,
          tex`用末速度乘时间，$y=gt^2$`,
          tex`用初速度乘时间，$y=0$`,
        ],
        feedback: [
          '把每一小段的竖直速度乘上这段时间，累加起来就是图线下方的面积。',
          '这样相当于从松钩时就一直以末速度下落。图线下方只占这个长方形的一部分。',
          '竖直分速度只有在松钩瞬间为零，随后每一小段时间都有下落。',
        ],
        hints: [
          '看整段图线，从原点到末点，竖直速度一直在增加。',
          '在速度随时间变化的图上，底边是所用时间，高是末速度。',
          tex`也可先取平均速度 $\bar v_y=\dfrac{0+gt}{2}$，再乘以时间。`,
        ],
        why: tex`水平距离用水平匀速运动算。竖直下落距离用平均速度算。合起来就是 $x=v_0t$，$y=\tfrac12gt^2$，两式共用同一个 $t$。`,
      },
      {
        prompt: tex`箱子恰好落到静止的车心。已知落差 $h$ 和水平距离 $x$，怎样反求初速度大小？`,
        options: [
          tex`$v_0=x\sqrt{\dfrac{g}{2h}}$`,
          tex`$v_0=x\sqrt{\dfrac{2g}{h}}$`,
          tex`$v_0=\sqrt{x^2+h^2}\sqrt{\dfrac{g}{2h}}$`,
        ],
        feedback: [
          '落差确定飞行时间，水平距离除以这段时间就得到初速度。',
          tex`查一下从 $h=\tfrac12gt^2$ 解出的 $t^2$。两边同乘 $2$ 时，哪一边出现 $2h$？`,
          '起点到终点的直线距离除以总时间，给出平均速度的大小。这里只要水平方向的速度。',
        ],
        hints: [
          '先把图中竖直那一段距离单独拿出来，能不能只用它求时间？',
          tex`由 $h=\tfrac12gt^2$，取正根 $t=\sqrt{2h/g}$。`,
          tex`把这段时间代入 $v_0=x/t$，注意根号中分子、分母的位置。`,
        ],
        why: tex`反过来，已知初速度时，可以把 $t=x/v_0$ 代入竖直位移公式，得到轨迹 $y=\dfrac{g}{2v_0^2}x^2$。要判断能否越过障碍，就算飞到障碍正上方时已下降多少。`,
      },
      {
        prompt: tex`图中位移与水平线夹角为 $\alpha$，瞬时速度与水平线夹角为 $\beta$。任意空中点 $P$ 都满足哪条关系？`,
        options: [tex`$\tan\beta=2\tan\alpha$`, tex`$\beta=2\alpha$`, tex`$\tan\beta=\tan\alpha$`],
        feedback: [
          '水平方向速度始终相同，竖直方向的末速度是平均速度的两倍。',
          tex`斜率加倍不等于角度加倍。若 $\alpha=45^\circ$，角度加倍会让速度竖直向下，这与水平分速度不变矛盾。`,
          '从抛出点连到 P 是位移方向，P 点的切线才是此刻的速度方向。',
        ],
        hints: [
          '位移看从起点到 P 的直线。瞬时速度看轨迹在 P 的切线。',
          tex`两个角的正切分别是 $y/x$ 和 $v_y/v_x$。`,
          tex`将 $\dfrac{gt^2/2}{v_0t}$ 和 $\dfrac{gt}{v_0}$ 分别约分，再比较两个比值。`,
        ],
        why: tex`$\tan\alpha=\dfrac{gt}{2v_0}$，$\tan\beta=\dfrac{gt}{v_0}$。图上把速度反向延长，交点恰在水平距离的中点。遇到“垂直撞击”，应拿切线去对准接触面的法线。`,
      },
    ],
  }
  const guide = {
    title: '从三帧残片找回抛出点',
    lead: tex`固定相机只留下另一次平抛的连续三帧 $A$、$B$、$C$，其中 $A$ 已在抛出之后。相邻两帧时间间隔相同，忽略空气阻力，取 $g=10\ \mathrm{m/s^2}$。`,
    figure: strobe,
    steps: [
      {
        prompt: tex`设相邻两帧间隔为 $T$。两段下落距离依次为 $1.00\ \mathrm{m}$ 和 $1.40\ \mathrm{m}$，怎样求 $T$？`,
        options: [
          tex`$gT^2=(1.40-1.00)\ \mathrm{m}$`,
          tex`$\tfrac12gT^2=1.00\ \mathrm{m}$`,
          tex`$gT^2=(1.40+1.00)\ \mathrm{m}$`,
        ],
        hints: [
          'A 是相机留下的第一个位置。箱子经过 A 时，竖直速度已经不为零。',
          tex`两段下落距离分别为 $v_{yA}T+\tfrac12gT^2$ 和 $v_{yB}T+\tfrac12gT^2$。`,
          tex`相减可消掉相同的二次项，再用 $v_{yB}-v_{yA}=gT$。`,
        ],
        feedback: [
          '两段的起始竖直速度相差一个时间间隔内的速度增加量。',
          '这个式子要求 A 点的竖直速度为零。真正的抛出点已经在相机画面之外。',
          '两段相加得到从 A 到 C 的总落差，其中仍含 A 点未知的竖直速度。',
        ],
        why: tex`两段落差之差为 $(v_{yB}-v_{yA})T=gT^2$。于是 $T=\sqrt{0.40/10}\ \mathrm{s}=0.20\ \mathrm{s}$。这个方法不需要知道抛出点。`,
      },
      {
        prompt: tex`已知 $T=0.20\ \mathrm{s}$。求经过 $B$ 时竖直分速度的大小。`,
        answer: 6,
        unit: 'm/s',
        hints: [
          '从 A 到 C 一共经历两个时间间隔。B 恰在这段时间的中间。',
          '竖直方向是匀变速运动，中间时刻的速度等于整段的平均速度。',
          tex`用 A 到 C 的总落差 $(1.00+1.40)\ \mathrm{m}$ 除以 $2T$。`,
        ],
        feedback:
          '只取 AB 或 BC 的落差除以一个时间间隔，算到的是那一段的平均速度。请选一段以 B 为中间时刻的过程。',
        why: tex`两端的竖直速度分别比 $v_{yB}$ 小和大 $gT$，平均后正好是 $v_{yB}$。于是 $v_{yB}=\dfrac{2.40}{0.40}\ \mathrm{m/s}=6.0\ \mathrm{m/s}$。`,
      },
      {
        prompt: tex`在 $B$ 点，竖直分速度大小为 $6.0\ \mathrm{m/s}$。求此时速度与水平线夹角的正切值。`,
        answer: 0.75,
        unit: '',
        decimals: 2,
        hints: [
          '只看 B 点的速度。先用相邻两帧的水平距离求水平分速度。',
          tex`$v_x=\dfrac{1.60}{0.20}\ \mathrm{m/s}$，水平方向没有加速度。`,
          tex`求比值 $v_{yB}/v_x$。夹角从水平线量起。`,
        ],
        feedback: 'BC 的斜率代表这段的平均速度方向。请取 B 点的竖直分速度，除以同一时刻的水平分速度。',
        why: tex`$v_x=8.0\ \mathrm{m/s}$，所以 $\tan\beta=6/8=0.75$。还可用弦 $AC$ 的斜率 $2.40/3.20$ 核对。`,
      },
      {
        prompt: tex`水平速度为 $8.0\ \mathrm{m/s}$，$B$ 点向下的速度为 $6.0\ \mathrm{m/s}$。抛出点到 $A$ 的水平距离是多少？`,
        answer: 3.2,
        unit: 'm',
        hints: [
          '在真正的抛出点，哪个方向的速度为零？',
          tex`由 $v_{yB}=gt_B$ 得到从抛出到 B 的时间，A 比 B 早 $0.20\ \mathrm{s}$。`,
          tex`所求距离为 $v_x(t_B-T)$，用初速度找回缺失的水平距离。`,
        ],
        feedback: '先用竖直速度把时钟拨回抛出时刻。注意所得时间到 B 为止，还要退回一帧才到 A。',
        why: tex`从抛出到 $B$ 用时 $6/10=0.60$ 秒，到 $A$ 用时 $0.40$ 秒，所以 $x_A=8.0\times0.40\ \mathrm{m}=3.20\ \mathrm{m}$。检验时把 $A$、$B$ 的落差相减，恰好是 $1.00\ \mathrm{m}$。`,
      },
    ],
  }
  islandMissions['P05-2'] = {
    title: '断桥投送',
    brief: '调好平飞速度，把补给送到断桥下的接收车上。',
    intro: '风暴冲断了东岸的桥面，药箱还停在海湾这侧。先用空箱试投，再让沿桥下轨道驶来的接收车接住药箱。',
    observe,
    operate,
    discover,
    derive,
    guide,
  }
})()
