'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    ivory,
    white,
    pine,
    teal,
    fog,
    blue,
    brick,
    orange,
    rust,
    warm,
    sun,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    xy,
    arc,
    ball,
    panel,
  } = islandInk

  const { face, meter, bracket, pad, port, wire } = benchInk
  const { strip } = inkLab
  const { abs, round } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  const battery = (x, y, emf) =>
    g(
      x,
      y,
      l(-19, -7, 19, -7, ink, 3.2) +
        l(-10, 8, 10, 8, ink, 3.2) +
        t(-14, -14, '+', brick, 16) +
        label(0, 33, emf, pine, 13)
    )
  const readout = (x, y, key, value, c = teal) =>
    g(
      x,
      y,
      o(0, 0, 16, white, c, 2.5) +
        t(0, 5, key, c, 16, 'middle', 640) +
        (value
          ? face(-49, 23, 98, 31, 'slate', '#163946') +
            t(0, 43, value, c === blue ? '#bcecfb' : '#c4efc6', 13.5)
          : '')
    )
  const load = (x, y, name, tone = 'ochre', change = false) =>
    g(
      x,
      y,
      (tone === 'ochre' ? panel(-27, -10, 54, 20, tone) : strip(-27, -10, 54, 20, tone)) +
        chip(-22, -6, 44, 12, ivory) +
        t(0, -17, name, ink, 13) +
        (change ? arrow(-21, 23, 18, -12, teal, 2.4) : '')
    )
  const charge = (x, y, u) =>
    rep(7, (j) => {
      const v = x + 8 * j
      if (j >= round((7 * u) / 6)) return ''
      return (
        l(v - 2, y - 4, v + 2, y - 4, brick, 1.3) +
        l(v, y - 6, v, y - 2, brick, 1.3) +
        l(v - 2, y + 22, v + 2, y + 22, blue, 1.3)
      )
    })
  labPlate(7, 234, ({ mode, R, C, time, current, U }) => {
    return (
      pad(7, 7, 346, 220) +
      wire('M37 98V55H103', mode ? light : teal) +
      wire('M37 113V171H313V115') +
      wire('M103 90H78V171', mode ? teal : light) +
      wire('M165 55H313V97') +
      battery(37, 105, '6 V') +
      port(78, 171, 'jade') +
      load(230, 55, R + ' kΩ') +
      readout(170, 171, 'A') +
      meter(107, 87, 124, '数字电流计', fmt(current, 3) + ' mA') +
      tag(100, 32, '充电', mode ? gray : pine, 13, 51, mode ? ivory : fog) +
      tag(97, 75, '放电', mode ? pine : gray, 13, 51, mode ? fog : ivory) +
      l(165, 55, 103, mode ? 90 : 55, rust, 3.4) +
      port(103, 55, mode ? 'slate' : 'ochre') +
      port(103, 90, mode ? 'ochre' : 'slate') +
      port(165, 55) +
      l(284, 97, 342, 97, ink, 3.4) +
      l(284, 115, 342, 115, ink, 3.4) +
      charge(289, 97, U) +
      label(276, 140, C + ' μF', blue, 13) +
      (abs(current) > 0.0005 ? arrow(mode ? 218 : 289, 171, mode ? 289 : 218, 171, rust, 2.9, 9) : '') +
      t(22, 211, '充电电流取正', edge, 13, 'start') +
      t(340, 211, 't = ' + time.toFixed(1) + ' s', edge, 13, 'end')
    )
  })
  const sleeve = (tick, d) => {
    const x0 = 48,
      faceX = x0 + 200 * d,
      y = 105
    return (
      t(95, 24, '固定套筒 / mm', edge, 13) +
      t(260, 24, '可动刻度', edge, 13) +
      strip(10, 51, 250, 108, 'slate') +
      r(17, 60, 220, 89, '#edf3e6') +
      r(17, 61, 220, 5, white) +
      r(17, 136, 220, 10, line) +
      l(17, y, faceX, y, ink, 1.8) +
      l(x0, 70, x0, y, ink, 2) +
      l(x0 + 100, y, x0 + 100, 136, ink, 2) +
      t(x0 - 4, 87, '0', edge, 14, 'end') +
      t(x0 + 100, 178, '0.5', ink, 13) +
      g(
        faceX,
        y,
        f('M0 -53L24 -69H130V69H24L0 53Z', ink) +
          f('M2 -51L25 -66H128V66H25L2 51Z', '#acc9c6') +
          crisp(
            rep(5, (j) => r(103 + 5 * j, -63, 3, 126, j % 2 ? gray : edge)) +
              r(19, -36, 81, 17, '#d4e8dc') +
              r(19, -36, 81, 3, white)
          ) +
          rep(13, (j) => {
            const y = 8 * (j - 6),
              n = tick + 6 - j
            return l(3, y, n % 5 ? 34 : 51, y, ink, n % 5 ? 1.4 : 2) + (n % 5 ? '' : t(68, y + 4, n, ink, 13))
          }) +
          l(-26, 0, 42, 0, rust, 2.2) +
          arrow(-27, 0, -2, 0, rust, 2, 6)
      ) +
      t(176, 208, '看半毫米刻度是否露出，再读对齐的格数', pine, 13)
    )
  }
  const vernier = (v, start) => {
    return (
      t(16, 27, '主尺 / mm', edge, 14, 'start') +
      t(335, 27, '游标 10 等分', edge, 13, 'end') +
      face(6, 38, 347, 68, 'slate', ivory) +
      rep(14, (j) => {
        const x = 14 + j * 24
        return l(x, 106, x, j % 5 ? 77 : 69, ink, j % 5 ? 1.35 : 1.8) + t(x, 62, 10 + j, ink, 12.5)
      }) +
      face(start - 11, 106, 238, 61, 'jade', fog) +
      rep(11, (j) => {
        const x = start + j * 21.6
        return (
          l(x, 106, x, 132, j === v ? rust : edge, j === v ? 2.4 : 1.35) +
          t(x, 150, j, j === v ? brick : ink, 13)
        )
      }) +
      l(start + v * 21.6, 80, start + v * 21.6, 106, rust, 2.4) +
      arrow(start, 197, start, 167, teal, 2.2) +
      t(206, 192, '看零线左侧的整数刻度', pine, 13)
    )
  }
  const ruler = (left, right) => {
    const x = 28 + 6 * left,
      u = 28 + 6 * right
    return (
      pad(7, 12, 346, 184) +
      t(180, 32, '移动导线，避开磨损的零刻线', edge, 13) +
      panel(16, 98, 327, 62, 'ochre') +
      r(21, 103, 315, 52, '#ffe5af') +
      rep(51, (n) => {
        const x = 28 + n * 6
        return l(x, 99, x, n % 5 ? 113 : 127, ink, 1.3) + (n % 5 ? '' : t(x, 146, n, ink, 12.5))
      }) +
      strip(x, 64, u - x, 12, 'clay') +
      rep(2, (j) => {
        const a = j ? u : x
        return dash(a, 54, a, 114, rust, 1.7) + arrow(a, 48, a, 62, rust, 2, 6)
      }) +
      t(180, 184, '最小分度 1 mm', edge)
    )
  }
  labPlate(8, 222, (data) =>
    data.tool === 0
      ? sleeve(data.tick, data.d)
      : data.tool === 1
        ? vernier(data.n, data.start)
        : ruler(data.a, data.b)
  )
  labPlate(9, 246, ({ mode, U, I, L, d }) => {
    const joint = mode ? 48 : 164
    return (
      pad(7, 7, 346, 229) +
      wire('M34 95V44H325V198H34V110') +
      battery(34, 102, '直流') +
      wire(`M${joint} 44V111H288V44`, '#5596b7') +
      port(joint, 44, 'azure') +
      port(288, 44, 'azure') +
      readout(106, 44, 'A', I.toFixed(4) + ' A') +
      readout(207, 111, 'V', U.toFixed(3) + ' V', blue) +
      load(213, 44, '金属丝', 'clay') +
      load(150, 198, '变阻器', 'slate', true) +
      label(60, 174, mode ? '内接' : '外接', pine) +
      label(263, 220, `${L} cm · Φ${d.toFixed(2)} mm`, edge, 12.5)
    )
  })
  const rangeDial = (ratio, ohm, labels, unit) => {
    const dial = (v, h) => xy(114, 135, h, -157 + 134 * v)
    const rim = ohm ? teal : brick
    const values = ohm
      ? [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          18,
          20,
          25,
          30,
          40,
          50,
          60,
          80,
          100,
          150,
          300,
          Infinity,
        ].map((v) => 15 / (15 + v))
      : Array.from({ length: 51 }, (_, i) => i / 50)
    return (
      arc(114, 135, 83, -157, -23, rim, 2.3) +
      values
        .map((v) => {
          const major = labels.some(([t]) => abs(v - t) < 1e-5)
          return l(...dial(v, major ? 68 : 74), ...dial(v, 83), edge, major ? 2 : 1.15)
        })
        .join('') +
      labels
        .map(([v, name]) => {
          const [x, y] = dial(v, 97)
          return t(x, y + 4, name, rim, 13)
        })
        .join('') +
      arrow(114, 135, ...dial(ratio, 81), rust, 2.4, 6) +
      o(114, 135, 10, ink, edge, 2) +
      ball(114, 135, 5, 'ochre') +
      label(145, 142, unit, ink, 14)
    )
  }
  const plugs = (link, obj, valid) => {
    const u = 244,
      v = 330,
      y = 133
    const test = link === 0 ? '短接' : link === 1 ? '独立元件' : link === 2 ? '并联' : '串联'
    let external = ''
    if (link === 0) external = strip(u, y - 4, v - u, 8, 'slate')
    if (link === 1) external = l(u, y, v, y, edge, 3) + load(287, y, '元件' + '甲乙丙'[obj])
    if (link > 1)
      external =
        wire(`M${u} ${y}V62H277 M296 62H${v}V${y}`, '#57757a', 3) +
        l(277, 49, 277, 75, ink, 3) +
        l(296, 55, 296, 69, ink, 3) +
        t(263, 52, '+', brick, 15) +
        (link === 3
          ? g(v, 96, strip(-17, -7, 34, 14, 'ochre'), 90) + label(291, 99, '150 Ω', edge, 12.5)
          : l(u, 99, v, 99, ink, 2) +
            strip(265, 92, 43, 14, 'ochre') +
            t(287, 88, '150 Ω', edge, 12.5) +
            dot(u, 99, 3, ink) +
            dot(v, 99, 3, ink))
    return (
      external +
      wire(`M63 173V212H${u}V${y}`, rust, 4) +
      wire(`M164 173V200H${u - 7} Q${u} 185 ${u + 7} 200H${v}V${y}`, gray, 4) +
      port(63, 173, 'clay') +
      port(164, 173, 'slate') +
      port(u, y, 'clay') +
      port(v, y, 'slate') +
      tag(286, 27, test, edge, 14, 90) +
      tag(287, 171, valid ? '已连接' : '保护断开', valid ? pine : brick, 13, 76, valid ? fog : warm)
    )
  }
  labPlate(10, 231, ({ Ω, m, gear, link, obj, valid, ratio, labels }) => {
    const unit = Ω ? 'Ω' : gear === 3 ? 'V' : 'mA'
    return (
      face(6, 9, 217, 180, 'slate', ivory) +
      rangeDial(ratio, Ω, labels, unit) +
      panel(18, 156, 193, 28, 'slate') +
      chip(78, 160, 75, 19, ivory) +
      t(115, 175, Ω ? '× ' + m : gear === 3 ? '10 V' : '50 mA', ink, 13.5) +
      plugs(link, obj, valid) +
      label(41, 178, '+', ivory, 15, 'middle', edge) +
      label(185, 178, '−', ivory, 15, 'middle', edge)
    )
  })
  labPlate(11, 225, ({ R, leak, cell, U, I }) => {
    return (
      pad(7, 8, 346, 210) +
      wire('M39 98V41H325V172H39V113') +
      battery(39, 105, '甲乙'[cell]) +
      wire('M100 41V172', '#5194ac', 3.8) +
      port(100, 41, 'azure') +
      port(100, 172, 'azure') +
      readout(100, 103, 'V', '', blue) +
      readout(204, 41, 'A', '') +
      meter(142, 75, 117, '端电压', U.toFixed(4) + ' V', 'azure') +
      face(227, 25, 86, 29, 'slate', '#163946') +
      t(270, 44, I.toFixed(4) + ' A', '#c4efc6', 12.6) +
      load(206, 172, R + ' Ω', 'slate', true) +
      t(95, 207, leak ? '电压表内阻 60 Ω' : '电压表视为理想表', blue, 13) +
      (leak ? arrow(100, 55, 100, 79, blue, 2.5, 7) : '') +
      label(289, 150, '负载', edge, 13)
    )
  })
  const milli = (x, y, I, leads) => {
    const pos = (v, d) => xy(0, 0, d, -90 + 12 * v)
    return g(
      x,
      y,
      face(-67, -93, 134, 132, 'slate', ivory) +
        arc(0, 0, 49, -150, -30, edge, 2.2) +
        rep(21, (i) => {
          const v = i / 2 - 5
          return l(...pos(v, i % 2 ? 44 : 39), ...pos(v, 49), edge, i % 2 ? 1 : 1.7)
        }) +
        [-5, 0, 5]
          .map((v) => t(...pos(v, 60), v === -5 ? '−5' : v === 0 ? '0' : '+5', v === 0 ? ink : blue, 13))
          .join('') +
        arrow(0, 0, ...pos(I, 49), rust, 2.6, 6) +
        ball(0, 0, 6, 'ochre') +
        t(33, 4, 'mA', ink, 13) +
        panel(-60, 14, 120, 19, 'slate') +
        port(-37, 24, leads ? 'slate' : 'clay') +
        port(37, 24, leads ? 'clay' : 'slate') +
        t(-19, 29, leads ? '−' : '+', white, 15) +
        t(19, 29, leads ? '+' : '−', white, 15)
    )
  }
  labPlate(16, 231, ({ pole, move, leads, I, x }) => {
    const coils = (part) =>
      rep(10, (j) => {
        const xx = 135 + j * 7
        const d = part
          ? `M${xx} 64C${xx + 10} 64 ${xx + 10} 139 ${xx} 139`
          : `M${xx} 139C${xx - 10} 139 ${xx - 10} 64 ${xx} 64`
        return p(d, part ? '#693423' : edge, 5) + p(d, part ? '#e7924f' : '#a36f51', 2.6)
      })
    return (
      pad(7, 8, 347, 193) +
      wire('M135 137V190H318V155', leads ? rust : gray, 4) +
      wire('M198 136V176H244V155', leads ? gray : rust, 4) +
      strip(123, 60, 88, 11, 'slate') +
      strip(123, 132, 88, 11, 'slate') +
      coils(0) +
      g(
        x,
        101,
        strip(0, -16, 47, 32, pole ? 'clay' : 'azure') +
          strip(45, -16, 45, 32, pole ? 'azure' : 'clay') +
          rep(
            2,
            (j) =>
              chip(10 + 44 * j, -11, 23, 22, ivory) +
              t(21 + 44 * j, 6, 'SN'[pole ^ j], pole ^ j ? brick : blue, 16)
          )
      ) +
      coils(1) +
      tag(56, 34, ['插入', '静止', '拔出'][move], move === 1 ? gray : brick, 14, 66, ivory) +
      (move === 1 ? '' : arrow(move ? 93 : 22, 57, move ? 22 : 93, 57, brick, 2.5)) +
      t(165, 36, '20 匝', edge, 14) +
      t(281, 29, leads ? '反接' : '正接', edge, 14) +
      milli(281, 130, I, leads) +
      t(180, 222, '正接时，负读数对应从磁铁一侧看电流逆时针', edge, 13)
    )
  })
  labPlate(17, 238, ({ a, b, U, V, loss }) => {
    const coil = (x, N, side) => {
      const h = N / 25,
        u = 110 - 4.5 * h,
        v = u + h * 9
      return (
        wire(
          `M${x} ${u + 4}H${side ? 289 : 71}V61H${side ? 316 : 44}V159H${side ? 289 : 71}V${v - 5}H${x}`,
          side ? rust : teal
        ) +
        rep(h, (i) => strip(x - 25, u + 9 * i, 50, 9, side ? 'clay' : 'jade')) +
        t(x, 199, N + ' 匝', side ? brick : pine, 14)
      )
    }
    return (
      pad(6, 7, 349, 202) +
      crisp(
        rep(5, (i) => {
          const d = i * 3 + 1
          return p(
            `M${92 + d} ${36 + d}H${268 - d}V${182 - d}H${92 + d}Z`,
            [ink, edge, '#8fb1b2', gray, light][i],
            6
          )
        })
      ) +
      p('M122 64H238V154H122Z', ink, 5) +
      p('M114 58H246V161H114Z', '#779ca2', 14) +
      (loss ? dash(107, 52, 156, 19, blue, 1.6) + dash(156, 19, 200, 53, blue, 1.6) : '') +
      coil(105, a, 0) +
      coil(255, b, 1) +
      readout(316, 110, 'V', '', rust) +
      readout(44, 110, '∿', '', teal) +
      t(46, 30, U + ' V', pine, 14) +
      t(314, 30, fmt(V, 3) + ' V', brick, 14) +
      label(180, 101, '交流', ink, 14) +
      label(180, 124, '50 Hz', ink, 13) +
      t(180, 229, loss ? '副线圈少链接 4% 的磁通量' : '理想耦合，原副线圈每匝磁通量相同', edge, 13)
    )
  })
  const beacon = (x, y, on) =>
    g(
      x,
      y,
      crisp(
        (on ? f('M-10 -16L-38 -28V-4Z', '#ffcb52') + f('M10 -16L38 -28V-4Z', '#ffe597') : '') +
          r(-3, -44, 6, 13, edge) +
          r(-15, -31, 30, 25, ink) +
          r(-10, -27, 20, 18, on ? sun : gray) +
          r(-7, -26, 7, 16, on ? '#fffedf' : '#a4bab2') +
          r(-1, -28, 3, 20, edge) +
          rep(3, (j) => r(-8 - j * 5, -39 + 4 * j, 16 + 10 * j, 4, [brick, rust, orange][j])) +
          r(-20, -8, 40, 6, ink) +
          rep(
            5,
            (j) =>
              r(-13 - j, -1 + 8 * j, 26 + 2 * j, 8, ink) +
              r(-9 - j, -1 + 8 * j, 18 + 2 * j, 8, j % 2 ? rust : ivory) +
              r(3 + j, -1 + 8 * j, 6, 8, j % 2 ? brick : light)
          ) +
          r(-4, 24, 8, 16, edge) +
          r(-24, 39, 48, 8, ink) +
          r(-17, 40, 32, 4, gray)
      ) + bracket(-29, 44, 58)
    )
  labPlate(18, 230, ({ flip, logic, on, lux, P, U, R, threshold }) => {
    const leg = (y, photo) =>
      strip(63, y - 22, 23, 44, photo ? 'ochre' : 'jade') +
      label(94, y - 3, photo ? '光敏' : '定值', photo ? brick : pine, 13, 'start') +
      t(94, y + 14, fmt(photo ? P : R, 2) + ' kΩ', ink, 12, 'start') +
      (photo ? rep(2, (j) => arrow(20, y - 22 + 17 * j, 56, y - 6 + 17 * j, rust, 2.4, 7)) : '')
    return (
      pad(6, 6, 349, 218) +
      wire('M74 32V194M74 111H181M154 151H181', teal, 3.5) +
      port(74, 31, 'clay') +
      t(74, 21, '+6 V', brick, 13) +
      leg(70, flip) +
      leg(157, !flip) +
      rep(3, (j) => l(59 + 5 * j, 194 + 6 * j, 89 - 5 * j, 194 + 6 * j, ink, 2.5)) +
      port(74, 111, 'jade') +
      p('M181 85L246 131L181 177Z', edge, 2.6, '#d1e7e5') +
      t(194, 117, logic ? '−' : '+', ink, 15) +
      t(194, 157, logic ? '+' : '−', ink, 15) +
      label(156, 103, fmt(U, 3) + ' V', pine, 12) +
      port(154, 151, 'slate') +
      t(177, 195, '阈值 ' + fmt(threshold) + ' V', edge, 13) +
      wire('M246 131H292', on ? rust : gray, 3.5) +
      chip(259, 53, 89, 141, on ? '#1b4049' : '#d1e5e6') +
      beacon(304, 116, on) +
      t(304, 188, on ? '灯亮' : '灯灭', on ? '#ffe190' : edge, 13) +
      t(303, 28, lux + ' lx', ink, 14)
    )
  })
})()
