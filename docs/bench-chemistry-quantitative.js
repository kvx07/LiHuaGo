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
    rust,
    warm,
    rep,
    p,
    l,
    o,
    g,
    f,
    tint,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    grid,
    curve,
    panel,
  } = islandInk

  const { face, pad } = benchInk
  const { glass, shade, clear, tube, conical, burette, droplet, salt } = inkLab
  const { ppt, rack, pair, stage, stripNote, stand, tongs } = benchChem
  const { max } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  labPlate(31, 263, ({ time, u0, u, supplying, resistance }) => {
    const X = (x) => 49 + 4.5 * x,
      Y = (y) => 214 - 118 * y
    return (
      pad(7, 6, 346, 49) +
      stripNote(
        79,
        36,
        supplying ? '持续供给' : '已停供 ' + time + ' s',
        supplying ? pine : brick,
        114,
        supplying ? fog : warm
      ) +
      stripNote(246, 36, resistance ? '接入 ' + resistance + ' Ω 电阻' : '开路 · 无负载', edge, 157, white) +
      t(13, 78, '端电压 / V', ink, 13, 'start') +
      dash(149, 73, 185, 73, teal, 2.1) +
      t(257, 78, '供给时的稳定电压', pine, 13) +
      grid(49, 96, 270, 118, 27, 11.8, '#d9e6df') +
      arrow(46, 214, 341, 214, edge, 1.8) +
      arrow(49, 218, 49, 86, edge, 1.8) +
      rep(3, (i) => t(35, Y(i * 0.5) + 5, i * 0.5, ink, 13, 'end')) +
      rep(5, (i) => l(X(15 * i), 214, X(15 * i), 218, ink, 1.6) + t(X(15 * i), 234, 15 * i, ink, 13)) +
      dash(49, Y(u0), 323, Y(u0), teal, 2.2, '5 4') +
      (time > 0
        ? dash(X(time), Y(u), X(time), 214, rust, 1.6) +
          curve((s) => [X(s), Y(u0 * Math.exp(-s / 15))], 0, time, rust, 2.5, 60)
        : '') +
      o(X(time), Y(u), 5, rust, white, 1.6) +
      t(180, 256, '停供后经过的时间 / s', edge, 13)
    )
  })
  labPlate(32, 241, ({ volume, control, A, B, ca, cb }) => {
    const totalB = control ? volume : 0
    const glass = (x, vol, color) => tube(x, 165, color, 117, 46, (59 + 5.9 * vol) / 117)
    return (
      pad(7, 8, 346, 173) +
      rack(25, 165, 310) +
      glass(95, volume, ca) +
      glass(265, totalB, cb) +
      stripNote(95, 30, '甲 · 加 KSCN', pine, 131, fog) +
      stripNote(
        265,
        30,
        control ? '乙 · 加等体积水' : '乙 · 未加水',
        control ? pine : brick,
        139,
        control ? fog : warm
      ) +
      dash(38, 126, 322, 126, ink, 1.5, '5 4') +
      label(180, 94, '等高观察', edge, 13) +
      rep(2, (i) => {
        const x = i ? 265 : 95
        return (
          t(x, 202, (10 + (i ? totalB : volume)).toFixed(1) + ' mL', edge, 14) +
          t(x, 226, (i ? B : A).toFixed(3) + ' mmol/L', brick, 13)
        )
      })
    )
  })
  const tipBubble = (x, y, air) => {
    if (air <= 0) return ''
    return o(x, y, 3 + air, ivory, rust, 1.6) + dot(x - 1, y - 1, 1, white)
  }
  labPlate(33, 276, ({ reading, level, stable, color, bubble, shadeName }) => {
    const x = 87,
      base = 90,
      rel = Math.floor((reading + 30) / 10)
    // Ticks on a burette increase downwards. The enlarged meniscus has its
    // minimum on y = base, the i-th minor graduation is 23 px below i - 1.
    const ticks = rep(5, (i) => {
      const tick = rel + i - 2,
        value = tick / 10,
        y = base + 23 * (tick - (reading + 30) / 10)
      if (y < 51 || y > 138 || tick < 0 || tick > 250) return ''
      return l(216, y, tick % 5 ? 238 : 246, y, ink, 1.4) + t(208, y + 4, value.toFixed(1), ink, 13, 'end')
    })
    const y = 26 + level * 3.6
    return (
      pad(8, 5, 344, 256) +
      stand(29, 11, 240, 89) +
      tongs(29, 63, 58) +
      burette(x, 18, 131, (1 + level * 3.6) / 101, false, '#bde0e9', true) +
      l(x - 8, y, x + 8, y, rust, 1.7) +
      rep(
        6,
        (j) =>
          l(x + 7, 26 + 18 * j, x + 16, 26 + 18 * j, gray, 1.6) +
          t(x + 23, 30 + 18 * j, 5 * j, edge, 12.5, 'start')
      ) +
      tipBubble(87, 147, max(0, (bubble - reading) / 10)) +
      conical(87, 248, color, 1.18) +
      stage(248, 139, 13) +
      face(157, 10, 188, 163, 'slate', ivory) +
      t(251, 34, '碱式滴定管 / mL', edge, 13) +
      r(223, 45, 99, 95, clear) +
      p(`M223 ${base - 12}Q272.5 ${base + 12} 322 ${base - 12}V140H223Z`, teal, 1.6, '#c7e6ed') +
      r(224, 44, 4, 97, light) +
      r(318, 44, 4, 97, light) +
      r(234, 46, 4, 92, white) +
      l(223, 44, 223, 141, edge, 2.1) +
      l(322, 44, 322, 141, edge, 2.1) +
      ticks +
      dash(219, base, 328, base, rust, 1.7, '4 2') +
      dot(272.5, base, 2.6, teal) +
      t(251, 160, level.toFixed(2) + ' mL', pine, 15) +
      stripNote(
        251,
        195,
        shadeName,
        shadeName === '粉红色过深' ? brick : pine,
        157,
        shadeName === '粉红色过深' ? warm : color
      ) +
      t(251, 224, stable ? '已振荡并观察 30 s' : '待振荡观察', edge, 13) +
      t(
        251,
        247,
        bubble ? (reading >= bubble ? '原有气泡已排出' : '尖嘴有气泡') : '尖嘴充满溶液',
        bubble ? brick : pine,
        13
      )
    )
  })
  labPlate(34, 239, ({ salt, run, wet, ph, c1, c2 }) => {
    const shade = (x, name, v, c, wet) =>
      g(
        x,
        6,
        t(0, 23, name, ink, 14) +
          panel(-58, 38, 116, 94, 'slate') +
          chip(-54, 42, 108, 86, ivory) +
          f('M-43 45H-3L-30 124H-52Z', line) +
          f('M10 45H45L19 124H-18Z', '#eef9f7') +
          chip(-18, 34, 36, 102, ink) +
          r(-17, 35, 34, 100, wet ? '#d5eff1' : '#fff4d7') +
          (run ? o(0, 90, 14, c, edge, 1) + o(3, 86, 5, c, c, 1) : dash(-11, 88, 11, 88, gray, 1.4)) +
          l(48, 35, 16, 72, edge, 6) +
          l(48, 35, 16, 72, white, 2) +
          (wet ? droplet(-36, 84, '#65ace3', 1.3) : '') +
          t(0, 159, wet ? '试纸已沾水' : '干燥试纸', wet ? blue : edge, 13) +
          stripNote(0, 185, run ? 'pH ≈ ' + v.toFixed(2) : '未点样', pine, 119, fog)
      )
    return (
      pad(8, 6, 344, 201) +
      shade(93, ['NaCl', 'Na₂CO₃', 'NaHCO₃'][salt], ph, c1, wet) +
      shade(266, 'NaCl 对照', 7, c2, false) +
      t(180, 229, '数值由平衡模型计算   ·   试纸只能粗略比色', edge, 13)
    )
  })
  labPlate(35, 249, ({ drop, d, tint }) => {
    const frac = (53 + 5 * drop) / 109
    const control = `rgb(${165 + drop * 6},${215 + drop * 2},238)`
    return pair(
      { title: '甲  ·  加水对照', name: '浅蓝色', status: '无沉淀', color: control, frac },
      {
        title: '乙  ·  加氨水',
        name: drop > 4 ? '蓝色加深' : '浅蓝色',
        status: d ? '浅蓝色沉淀' : '无沉淀',
        color: tint,
        inner: d ? ppt(d / 31, '#69baea', '#2979a6') : '',
        frac,
      },
      drop ? '等量加样   ·   氨水相对用量 ' + drop + ' / 8' : '同一硫酸铜溶液，分取两份'
    )
  })
})()
