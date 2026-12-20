'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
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
    rep,
    p,
    l,
    o,
    g,
    f,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    grid,
    path,
    xy,
    arc,
    ball,
  } = islandInk

  const { face, pad, port, wire } = benchInk
  const { shade, rim, clear, wash, beaker, volumetric, bubbles, sediment, droplet, strip } = inkLab
  const { ppt, pair, stage, stripNote, stand, tongs } = benchChem
  const { max } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  // At zero offset, the minimum of both quadratic menisci is on the line.
  labPlate(21, 242, ({ mass, level, wash: washed, cool }) => {
    const y = 102 - level * 17
    return (
      pad(7, 8, 347, 191) +
      dash(117, 60, 182, 37, edge) +
      dash(117, 60, 182, 170, edge) +
      volumetric(88, 183, 'water', 1.5, -level * 3, false) +
      label(88, 156, '100 mL', ink, 13) +
      stage(184, 140, 17) +
      face(177, 13, 162, 177, 'slate', ivory) +
      t(258, 35, '平视凹液面', pine, 14) +
      chip(200, 46, 106, 112, clear) +
      p(`M200 ${y - 10}Q253 ${y + 10} 306 ${y - 10}V158H200Z`, teal, 1.8, '#b3dfeb') +
      r(202, 46, 5, 112, rim) +
      r(211, 46, 5, 112, white) +
      r(300, 46, 4, 112, rim) +
      l(200, 46, 200, 158, edge, 2.4) +
      l(306, 46, 306, 158, edge, 2.4) +
      l(193, 102, 316, 102, rust, 2.3) +
      rep(5, (i) => r(311, 67 + i * 17, 10, 1.8, i === 2 ? rust : gray)) +
      dot(253, y, 3.1, pine) +
      t(
        258,
        179,
        level === 0 ? '最低点与刻线相切' : level > 0 ? '最低点高于刻线' : '最低点低于刻线',
        level ? brick : pine,
        12.5
      ) +
      t(79, 219, mass.toFixed(3) + ' g NaCl', edge, 13.5) +
      stripNote(191, 219, washed ? '洗液已转入' : '未洗涤', washed ? pine : brick, 100, washed ? fog : warm) +
      stripNote(297, 219, cool ? '已冷却' : '趁热定容', cool ? pine : brick, 92, cool ? fog : warm)
    )
  })
  const vial = (x, c, used) =>
    g(
      x,
      112,
      strip(-11, -41, 22, 15, 'slate') +
        strip(-18, -27, 36, 42, 'sand') +
        chip(-14, -16, 28, 25, ivory) +
        droplet(0, -4, c, 0.88) +
        label(0, 34, used ? '已加' : '待加', used ? pine : gray, 12)
    )
  labPlate(22, 249, ({ k, m, a, b, ferric, ferrous, sample }) => {
    // The same sample goes into both tubes. Colour is schematic for dilute solution.
    const stock = ferric ? '#f9efcb' : '#e2f3db'
    return pair(
      {
        title: '甲  ·  显色',
        name: 'KSCN',
        status: a,
        color: k && ferric ? '#c5372c' : stock,
        more: vial(55, 'water', k),
      },
      {
        title: '乙  ·  氧化还原',
        name: '酸性 KMnO₄',
        status: b,
        color: m ? (ferrous ? '#faedc7' : '#a360bb') : stock,
        more: vial(307, 'perm', m),
      },
      '样品 ' + 'ABC'[sample] + '   ·   取两份原液，分开检验'
    )
  })
  labPlate(23, 249, ({ prepared, aged, barium, acid, blank, b }) => {
    const showGas = acid && !barium
    const c = 'water'
    return pair(
      {
        title: '甲  ·  实验组',
        name: prepared ? '加 H₂O₂' : '原液',
        status: barium ? '白色沉淀' : '无沉淀',
        color: c,
        inner: barium ? ppt() : '',
      },
      {
        title: '乙  ·  对照组',
        name: prepared ? '加等量水' : '原液',
        status: b,
        color: c,
        inner: (blank ? ppt(blank / 28) : '') + (showGas ? bubbles(1, -17, 7) : ''),
      },
      (aged ? '部分氧化' : '新配制') +
        '   ·   ' +
        (acid ? '已酸化' : '未酸化') +
        '   ·   ' +
        (barium ? '已加 BaCl₂' : '未加 BaCl₂')
    )
  })
  const funnel = (x, y, used) =>
    g(
      x,
      y,
      f('M-54 0H54L5 49V78L-4 85V49Z', clear) +
        p('M-54 0H54L5 49V78L-4 85V49Z', edge, 2) +
        p('M-47 2L-1 47V78', rim, 2.6) +
        f('M-43 6H43L0 47Z', '#f5efd2') +
        p('M-43 6H43L0 47Z', shade, 1.6) +
        (used ? p('M-26 17H26L0 42Z', gray, 1.1, white) + sediment(-20, 22, 40, 6, white) : '')
    )
  labPlate(24, 250, ({ ions, solids, f: filtered, a: acid }) => {
    const h = solids.length * 5
    return (
      pad(7, 6, 346, 183) +
      beaker(
        26,
        66,
        98,
        112,
        filtered ? 0 : 0.68,
        'water',
        !filtered && h ? sediment(4, 109, 90, h, white) : ''
      ) +
      t(75, 36, filtered ? '已转移' : '反应杯', edge, 14) +
      (filtered ? arrow(133, 90, 180, 90, teal, 2.8) : dash(133, 90, 180, 90, gray, 2.2)) +
      stand(317, 16, 166, 48) +
      tongs(244, 46, 75) +
      beaker(208, 92, 95, 86, filtered ? 0.56 : 0, 'water', acid ? bubbles(50, 73, 6) : '') +
      funnel(214, 15, filtered) +
      strip(178, 44, 72, 6, 'slate') +
      label(255, 174, filtered ? '滤液' : '接收杯', edge, 13) +
      stage(180) +
      t(17, 213, filtered ? '滤渣' : '沉淀', edge, 13, 'start') +
      t(67, 213, solids.join('、') || '暂无', ink, 13, 'start') +
      t(17, 238, '杂质', edge, 13, 'start') +
      t(67, 238, ions.join('、') || '已除去', ions.length ? brick : pine, 13, 'start')
    )
  })
  labPlate(25, 249, ({ mode, run, oxide, film, a, b, c1, c2 }) => {
    if (mode)
      return pair(
        {
          title: '甲  ·  实验组',
          name: mode === 1 ? 'NaBr 溶液' : 'KI 溶液',
          status: a,
          color: c1,
          frac: run ? 0.66 : 0.42,
        },
        { title: '乙  ·  对照组', name: '等体积水', status: b, color: c2, frac: run ? 0.66 : 0.42 },
        run
          ? '两份都已加入等量' + (mode === 1 ? '氯水' : '溴水')
          : '记录初始颜色，再加入等量' + (mode === 1 ? '氯水' : '溴水')
      )
    return (
      pad(8, 8, 344, 181) +
      rep(2, (j) => {
        const x = j ? 260 : 100,
          y = run ? 152 : 51
        return (
          beaker(
            x - 56,
            77,
            112,
            104,
            0.72,
            'acid',
            run
              ? j
                ? oxide
                  ? ''
                  : bubbles(52, 65, 4)
                : bubbles(35, 67, 8) + bubbles(62, 68, 8) + bubbles(78, 68, 7)
              : ''
          ) +
          strip(x - 34, y, 68, 12, j ? 'azure' : 'slate') +
          (j && oxide ? p(`M${x - 34} ${y}h68v12h-68Z`, rust, 2.4) : '') +
          (run ? '' : arrow(x, 67, x, 99, teal, 2.1)) +
          stripNote(
            x,
            29,
            j ? (oxide ? '铝片 · 带氧化膜' : '铝片 · 已去膜') : '镁片 · 已去膜',
            j && oxide ? brick : pine,
            137,
            j && oxide ? warm : fog
          ) +
          t(x, 215, run ? (j ? film : '冒泡较快') : '待反应', edge, 14)
        )
      }) +
      stage(181, 339, 10) +
      t(180, 240, '稀盐酸相同   ·   比较相同时间内的反应现象', edge, 13)
    )
  })
  labPlate(26, 267, ({ cur, ref, tmax, s }) => {
    const vmax = max(...[cur, ref].filter(Boolean).map((a) => a.cap * (1 - Math.exp(-a.k * tmax))))
    const cap = Math.ceil(vmax / 10) * 10
    const xx = (v) => 44 + (274 * v) / tmax,
      yy = (v) => 218 - (130 * v) / cap
    const run = (a, color, baseline) => {
      const xy = xx(a.t),
        y = yy(10)
      return (
        p(
          path((t) => [xx(t), yy(a.cap * (1 - Math.exp(-a.k * t)))], 0, tmax, 101),
          color,
          2.4,
          'none',
          baseline ? '5 4' : 'none'
        ) +
        dash(xy, y, xy, 218, color, 1.4, '3 3') +
        (baseline ? o(xy, y, 6, ivory, color, 2.1) : o(xy, y, 4, color, ivory, 1.5))
      )
    }
    return (
      pad(7, 6, 346, 46) +
      stripNote(60, 34, `${(0.1 * (s.conc + 1)).toFixed(2)} mol/L`, pine, 90, ivory) +
      stripNote(147, 34, 20 + s.temp * 10 + ' ℃', s.temp > 0 ? brick : blue, 64, ivory) +
      stripNote(266, 34, s.cat ? '加催化剂' : '未加催化剂', edge, 133, ivory) +
      t(12, 77, 'O₂ 体积 / mL', ink, 13, 'start') +
      l(148, 72, 174, 72, teal, 2.6) +
      t(198, 77, '当前', teal, 13) +
      (ref ? dash(233, 72, 259, 72, brick, 2.6) + t(287, 77, '对照', brick, 13) : '') +
      chip(43, 88, 278, 131, '#eef5ee') +
      grid(44, 88, 274, 130, 27.4, 130 / 10, '#dae7e0') +
      arrow(41, 218, 341, 218, edge, 1.8) +
      arrow(44, 222, 44, 80, edge, 1.8) +
      dash(44, yy(10), 324, yy(10), edge, 1.4) +
      rep(3, (i) => t(xx((tmax * i) / 2), 238, ((i * tmax) / 2).toFixed(1), edge, 12.5)) +
      [0, 10, cap]
        .map((v) => t(33, yy(v) + (v === 0 ? 7 : 4), v, v === 10 ? brick : edge, 13, 'end'))
        .join('') +
      (ref ? run(ref, brick, true) : '') +
      run(cur, teal, false) +
      t(180, 257, '反应时间 / s', edge, 13)
    )
  })
  const indicator = (x, y, sign, reverse) =>
    g(
      x,
      y,
      face(-47, -41, 94, 75, 'slate', ivory) +
        arc(0, 12, 39, -145, -35, edge, 2.2) +
        rep(11, (n) =>
          l(...xy(0, 12, n % 5 ? 34 : 30, -145 + n * 11), ...xy(0, 12, 39, -145 + n * 11), gray, 1.35)
        ) +
        arrow(0, 12, ...xy(0, 12, 38, -90 + 38 * sign), rust, 2.3, 7) +
        ball(0, 12, 4, 'ochre') +
        port(-46, 0, reverse ? 'clay' : 'slate') +
        port(46, 0, reverse ? 'slate' : 'clay') +
        t(-31, 19, reverse ? '+' : '−', ink, 16) +
        t(31, 19, reverse ? '−' : '+', ink, 16)
    )
  labPlate(27, 249, ({ reverse, seen, sign, conventional }) => {
    return (
      pad(7, 7, 346, 199) +
      wire('M68 114V52H92 M121 52H293V114') +
      indicator(180, 52, sign, reverse) +
      l(92, 52, 121, seen ? 52 : 29, orange, 3.6) +
      port(92, 52) +
      port(121, 52) +
      beaker(32, 112, 296, 94, 0.68, 'acid', '', false) +
      strip(57, 107, 22, 83, 'slate') +
      strip(282, 107, 22, 83, 'clay') +
      label(68, 98, 'Zn', edge, 14) +
      label(293, 98, 'Cu', brick, 14) +
      label(180, 184, '稀硫酸', blue, 14) +
      (seen
        ? bubbles(268, 181, 7, blue) +
          bubbles(310, 185, 6, blue) +
          arrow(
            conventional ? 258 : 102,
            103,
            conventional ? 102 : 258,
            103,
            conventional ? rust : teal,
            2.9
          ) +
          t(180, 128, conventional ? '约定电流 I' : '电子 e⁻', conventional ? brick : pine, 14)
        : t(180, 115, '开关断开', edge, 14)) +
      stage(206) +
      t(65, 238, seen ? '锌片逐渐溶解' : '锌片', edge, 13) +
      t(287, 238, seen ? '铜片上有气泡' : '铜片', edge, 13)
    )
  })
})()
