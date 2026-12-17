'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    particle,
    lab,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  const metal = (x, y, charge) =>
    o(
      x,
      y,
      27,
      charge < 0 ? sky : charge === 0 ? '#f1f4f1' : warm,
      charge < 0 ? blue : charge === 0 ? gray : rust
    ) + t(x, y + 5, (charge > 0 ? '+' : '') + fmt(charge), ink, 15)
  scene('P09-1', '接触分电', '先相加再平分。符号随电荷量变化，灰球为电中性。', (q, z) => {
    return (
      title('接触前 / nC', '分开后 / nC') +
      metal(50, 87, 6) +
      metal(121, 87, q) +
      arrow(166, 87, 194, 87, dim) +
      metal(235, 87, z) +
      metal(306, 87, z) +
      [50, 121, 235, 306].map((x, i) => t(x, 138, i % 2 ? '乙' : '甲', dim, 13)).join('') +
      values('电荷总量 ' + fmt(q + 6, 'nC'), '每球 ' + fmt(z, 'nC'))
    )
  })
  scene('P09-2', '距离与力', '以同号电荷为例，箭头只表示方向。下方标出距离和力与初值的比。', (r, F) => {
    const a = 180 - 2 * r,
      z = 180 + 2 * r
    return (
      title('排斥 · 等大反向', '两点电荷相距 ' + fmt(r, 'cm')) +
      particle(a, 80, '+', 12) +
      particle(z, 80, '+', 12) +
      east(a - 17, 80, -32, rust) +
      east(z + 17, 80, 32, rust) +
      l(a, 122, z, 122, teal) +
      l(a, 117, a, 127, teal) +
      l(z, 117, z, 127, teal) +
      t(180, 145, fmt(r, 'cm'), ink, 13) +
      values('r/r₀ = ' + fmt(r / 20), 'F/F₀ = ' + fmt(F / 9))
    )
  })
  scene(
    'P09-3',
    '场强合成',
    '观察点上方是左电荷的场，下方是右电荷的场。两分量各按数值标出，箭头只示方向。',
    (x, E) => {
      const xx = 48 + 44 * x
      return (
        title('两个正电荷', E === 0 ? '合场为零' : E > 0 ? '合场向右' : '合场向左') +
        dash(48, 89, 312, 89) +
        particle(48, 89, '+') +
        particle(312, 89, '+') +
        t(48, 120, '1 nC', rust, 13) +
        t(312, 120, '4 nC', rust, 13) +
        o(xx, 89, 5, ink) +
        dash(xx, 49, xx, 129) +
        east(xx, 57, 35, teal) +
        east(xx, 123, -35, blue) +
        t(xx, 146, 'P', ink, 13) +
        values('向右 ' + fmt(9 / x ** 2, 'N/C'), '向左 ' + fmt(36 / (6 - x) ** 2, 'N/C'))
      )
    }
  )
  scene('P10-1', '电势能', '取电势为零处的电势能为零。一个电子的电势能以 eV 计，数值与电势相反。', (v, w) => {
    const y = 92 - 5.3 * v,
      h = 92 + 5.3 * v
    return (
      title('电势 / V', '电势能 / eV') +
      dash(15, 92, 170, 92) +
      dash(190, 92, 345, 92) +
      l(34, 76.1, 81, 76.1, teal, 3) +
      l(108, y, 155, y, teal, 3) +
      l(206, 107.9, 253, 107.9, rust, 3) +
      l(280, h, 327, h, rust, 3) +
      t(57, 67, 'A', teal, 13) +
      t(132, y > 85 ? y + 19 : y - 9, 'B', teal, 13) +
      t(230, 127, 'A', rust, 13) +
      t(303, h > 80 ? h + 19 : h - 9, 'B', rust, 13) +
      values('UAB = ' + fmt(3 - v, 'V'), 'ΔEₚ = ' + fmt(-w, 'eV'))
    )
  })
  scene('P10-2', '平行板', '相同面积内的箭头疏密示意电场强弱。电源保持接通，板间电压不变。', (d, E) => {
    const top = 89 - 8 * d,
      bottom = 89 + 8 * d,
      count = Math.round(E * 2)
    return (
      title('连接理想电源', '12 V') +
      p('M63 ' + top + 'H36V79M36 98V' + bottom + 'H63', gray, 1.8) +
      l(23, 79, 49, 79, ink, 2.6) +
      l(29, 98, 43, 98, ink, 2.6) +
      t(16, 77, '+', rust, 13) +
      t(16, 103, '−', blue, 13) +
      b(63, top - 5, 221, 5, warm, rust, 1) +
      b(63, bottom, 221, 5, sky, blue, 1) +
      rep(count, (i) => north(68 + (211 * (i + 0.5)) / count, top + 2, top - bottom + 5, teal)) +
      l(306, top, 306, bottom, ink, 1.4) +
      l(300, top, 312, top, ink) +
      l(300, bottom, 312, bottom, ink) +
      t(328, 94, 'd', dim, 14) +
      values('板距 ' + fmt(d, 'mm'), '场强 ' + fmt(E, 'kV/m'))
    )
  })
  scene(
    'P10-3',
    '偏转轨迹',
    '以正电荷为例，沿电场方向弯曲。灰色虚线是加速电压为 50 V 时的参考轨迹。',
    (voltage, y, u) => {
      const curve = (shift) => (q) => [94 + 149 * q, 78 + shift * 3.725 * q * q]
      const [x, yy] = curve(y)(u)
      return (
        title('正电荷向右入射', '偏转区长 4 cm') +
        b(94, 33, 149, 5, warm, rust, 2) +
        b(94, 147, 149, 5, sky, blue, 2) +
        t(81, 39, '+', rust, 15) +
        t(81, 153, '−', blue, 15) +
        rep(4, (i) => north(112 + 37 * i, 44, -96, ground)) +
        dash(94, 78, 243, 78) +
        east(36, 78, 52, teal) +
        graph(curve(8), 45, gray, 1.4, '4 4') +
        graph(curve(y), 45, teal, 2.1) +
        ball(x, yy, gold, 6) +
        p('M255 78h9m-4 0v' + 3.725 * y + 'm-5 0h9', rust, 1.5) +
        t(297, 85 + y * 1.8625, 'y', rust) +
        values('电压 ' + fmt(voltage, 'V'), '偏移 ' + fmt(y, 'mm'))
      )
    },
    2400
  )
  scene('P11-1', '拉伸导线', '线长变成原来的 n 倍，直径变成原来的 1/√n，横截面积变成原来的 1/n。', (n, R) => {
    const wire = (y, len, r, c, f) =>
      b(36, y - r, len, 2 * r, f, c, 0) + ellipse(36, y, 6, r, f, c) + ellipse(36 + len, y, 6, r, f, c)
    return (
      title('金属丝体积不变', '电阻率不变') +
      wire(59, 92, 17, teal, pale) +
      wire(119, 92 * n, 17 / sqrt(n), rust, warm) +
      t(152, 64, '原长 L₀', teal, 13, 'start') +
      values('长度比 ' + fmt(n), '横截面积比 ' + fmt(1 / n))
    )
  })
  const meter = (x, y, k) => o(x, y, 15, white, ink, 1.7) + t(x, y + 5, k, ink)
  const resistor = (x, y, text, c = teal) =>
    b(x - 28, y - 11, 56, 22, c === teal ? pale : warm, c, 1) + t(x, y + 5, text, c, 13)
  scene('P11-2', '分流', '上支路是表头。满偏时两支路电压都为 0.1 V。', (i, r) => {
    return (
      title('表头满偏 1 mA', '总电流 ' + fmt(i, 'mA')) +
      p('M14 90H83V53H277V128H83V90M277 90H345') +
      o(83, 90, 3) +
      o(277, 90, 3) +
      meter(180, 53, 'G') +
      resistor(180, 128, 'R', rust) +
      east(26, 90, 32, ink) +
      east(95, 53, 44) +
      east(95, 128, 44, rust) +
      t(180, 90, '两端电压相等', dim, 13) +
      values('分流 ' + fmt(i - 1, 'mA'), 'R = ' + fmt(r, 'Ω'))
    )
  })
  scene('P11-3', '电表外接', '安培表在分支节点以外，读数包含电压表分流。量程和电源没有画出。', (r, R) => {
    return (
      title('外接法', 'Rx = 100 Ω') +
      p('M15 72H345M107 72V132H279V72') +
      meter(58, 72, 'A') +
      resistor(190, 72, 'Rx') +
      meter(190, 132, 'V') +
      o(107, 72, 3) +
      o(279, 72, 3) +
      east(118, 72, 31) +
      east(118, 132, 31, rust) +
      t(188, 47, '待测支路', teal, 13) +
      values('U/I = ' + fmt(R, 'Ω'), '低估 ' + fmt(100 - R, '%'))
    )
  })
  scene('P12-1', '能量分配', '输入功率等于机械功率与铜损之和。线圈电流越大，发热增长越快。', (i, P) => {
    return (
      title('输入与输出', '各条使用同一标尺') +
      row(54, '输入', i / 6, fmt(12 * i, 'W'), blue) +
      row(94, '机械输出', P / 72, fmt(P, 'W')) +
      row(134, '铜损', (i * i) / 36, fmt(2 * i * i, 'W'), rust) +
      values('工作电流 ' + fmt(i, 'A'), '效率 ' + fmt((100 * P) / (12 * i), '%'))
    )
  })
  scene(
    'P12-2',
    '内外电阻',
    '电流相同时，两个串联电阻分得的电压与电阻成正比。外电阻为零只作理论比较。',
    (r, P) => {
      const current = 6 / (2 + r)
      return (
        title('电动势 6 V', '内阻 2 Ω') +
        row(55, '内电压', current / 3, fmt(2 * current, 'V'), rust) +
        row(92, '外电压', (r * current) / 6, fmt(r * current, 'V')) +
        row(131, '输出功率', P / 4.5, fmt(P, 'W'), blue) +
        values('电流 ' + fmt(current, 'A'), '输出效率 ' + fmt((100 * r) / (r + 2), '%'))
      )
    }
  )
  scene('P12-3', '电压分配', '端电压与内阻两端电压的和始终等于电动势。', (i, v) => {
    return (
      title('电动势 = 端电压 + 内电压', 'E = 3 V') +
      b(30, 61, 100 * v, 39, teal, 'none', 3) +
      b(30 + 100 * v, 61, 100 * i, 39, rust, 'none', 3) +
      rep(
        7,
        (j) => l(30 + 50 * j, 105, 30 + 50 * j, 113, ink, 1.4) + t(30 + 50 * j, 134, fmt(j / 2), dim, 13)
      ) +
      values('端电压 ' + fmt(v, 'V'), '内电压 ' + fmt(i, 'V'))
    )
  })
  scene(
    'P13-1',
    '线圈转动',
    '绿线是线圈的侧视投影，橙箭头是选定的正法线方向，蓝箭头是磁场。',
    (angle, phi) => {
      const a = rad(angle)
      return (
        title('侧视图', '法线转角 ' + fmt(angle, '°')) +
        rep(3, (i) => east(53, 49 + 42 * i, 253, sky)) +
        east(50, 91, 265, blue) +
        t(325, 96, 'B', blue) +
        l(180 - 55 * sin(a), 91 + 55 * cos(a), 180 + 55 * sin(a), 91 - 55 * cos(a), teal, 4.4) +
        segment(180, 91, 180 + 59 * cos(a), 91 + 59 * sin(a), rust, 2.6) +
        ball(180, 91, gold, 4) +
        values(
          '磁通量 ' + fmt(phi, 'mWb'),
          abs(phi) < 1e-6 ? '磁场平行线圈面' : phi > 0 ? '正向穿过' : '反向穿过'
        )
      )
    }
  )
  scene('P13-2', '波长', '同一水平距离内，波长越短，波峰越密。竖直高度不代表单个光子能量。', (lambda, E) => {
    const waves = (y, w, c) => graph((x) => [24 + 312 * x, y - 18 * sin((2 * PI * x * 1600) / w)], 250, c, 2)
    return (
      title('参考光 620 nm', '观察光 ' + fmt(lambda, 'nm')) +
      dash(24, 62, 336, 62) +
      waves(62, 620, teal) +
      dash(24, 122, 336, 122) +
      waves(122, lambda, rust) +
      values('单个光子 ' + fmt(E, 'eV'), '光子数率比 ' + fmt(lambda / 620))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    particle,
    lab,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  function crosses(x, y, n, m, dx, dy) {
    return rep(n * m, (i) =>
      p(
        'M' + (x + dx * (i % n) - 3) + ' ' + (y + dy * Math.floor(i / n) - 3) + 'l6 6m0 -6l-6 6',
        '#abc6c2',
        1.35
      )
    )
  }
  scene('P18-1', '有效长度', '绿色为电流方向。橙色标出导线垂直于磁场的长度分量。', (angle, f) => {
    const q = rad(angle),
      x = 180 - 57 * cos(q),
      y = 94 + 57 * sin(q)
    return (
      title('B 水平向右', '电流夹角 ' + fmt(angle, '°')) +
      rep(3, (i) => east(45, 52 + 42 * i, 262, sky)) +
      segment(x, y, 360 - x, 188 - y, teal, 3.3) +
      dash(x, y, 68, y) +
      dash(360 - x, 188 - y, 68, 188 - y) +
      l(68, y, 68, 188 - y, rust, 2.5) +
      t(29, 98, 'L⊥', rust) +
      values('L⊥ = ' + fmt(f * 0.5, 'm'), '安培力 ' + fmt(f, 'N'))
    )
  })
  scene(
    'P18-2',
    '轨迹',
    '以正粒子、磁场垂直纸面向里为例。每次演示用同样的时间转过半圈。',
    (v, d, u) => {
      const r = 28.5 * d,
        x0 = 130,
        y = 93
      const curve = (s) => [x0 + r * sin(PI * s), y + r * cos(PI * s)]
      const [x, yy] = curve(u)
      return (
        title('沿右方进入', '× 磁场向里') +
        b(x0, 30, 208, 126, '#f1f8f5', 'none', 1) +
        crosses(153, 46, 6, 4, 34, 31) +
        l(x0, 30, x0, 156, blue, 1.8) +
        east(x0 - 49, y + r, 47, teal) +
        east(x0 - 2, y - r, -47, rust) +
        graph(curve, 90, teal, 2) +
        l(x0, y, x, yy, rust, 1.35) +
        ball(x, yy, gold, 5) +
        values('半径 ' + fmt(d / 2, 'm'), '过界间距 ' + fmt(d, 'm'))
      )
    },
    2500
  )
  scene(
    'P18-3',
    '两段磁场',
    '以正离子为例。选速区的电场力与磁场力平衡，分析区只受磁场力。',
    (B, r, u) => {
      const radius = r * 2.1,
        theta = PI * u
      return (
        title('Ⅰ　匀速直线', 'Ⅱ　匀速圆周') +
        b(15, 34, 155, 5, warm, rust, 2) +
        b(15, 149, 155, 5, sky, blue, 2) +
        crosses(26, 59, 5, 3, 31, 32) +
        east(25, 121, 146) +
        north(80, 120, 24, teal) +
        north(80, 120, -24, rust) +
        o(80, 120, 4, gold) +
        b(187, 30, 156, 123, '#f2f8f6', 'none', 1) +
        crosses(206, 44, 4, 4, 38, 32) +
        l(187, 30, 187, 153, gray, 1.6) +
        graph((q) => [187 + radius * sin(q * PI), 121 - radius + radius * cos(q * PI)], 90, teal, 2.3) +
        ball(187 + radius * sin(theta), 121 - radius + radius * cos(theta), gold, 5) +
        values('选出 ' + fmt(4 / B, 'km/s'), '半径 ' + fmt(r, 'cm'))
      )
    },
    2300
  )
  scene('P19-1', '电量与面积', '矩形面积为通过的电荷量。同一张图中虚线一直表示原来的条件。', (sec, I) => {
    const width = 278 * sec,
      h = 51 * I
    return (
      title('感应电流 / A', '时间 / s') +
      p('M41 142h' + width + 'v-' + h + 'H41Z', teal, 1.8, pale) +
      p('M41 91H96.6V142', rust, 1.7, 'none', '4 4') +
      arrow(41, 142, 338, 142, gray, 1.1) +
      arrow(41, 142, 41, 31, gray, 1.1) +
      t(30, 43, '2', dim, 12) +
      t(30, 95, '1', dim, 12) +
      t(95, 157, '0.2', dim, 12) +
      t(319, 157, '1', dim, 12) +
      values('电流 ' + fmt(I, 'A'), '通过电量 0.2 C')
    )
  })
  scene(
    'P19-2',
    '导轨与棒',
    '磁场向里，棒向右运动。棒中电流向上，安培力向左，两水平力用同一标尺。',
    (v, F) => {
      return (
        title('垂直纸面向里', '速度 ' + fmt(v, 'm/s')) +
        crosses(62, 59, 9, 4, 32, 22) +
        p('M335 42H25V142H335', ink, 2.5) +
        b(16, 66, 18, 50, white, ink, 0) +
        t(25, 97, 'R', ink, 12) +
        b(172, 35, 12, 113, pale, teal, 1) +
        east(184, 91, 78, teal) +
        east(172, 91, -39 * (2 - F), rust) +
        (v > 0 ? north(178, 121, 49, blue) : '') +
        t(290, 96, '牵引力', teal, 13) +
        values('安培力 ' + fmt(2 - F, 'N'), F === 0 ? '合力为零' : F > 0 ? '合力向右' : '合力向左')
      )
    }
  )
  scene('P19-3', '电流斜率', '橙线是原条件。相同的电流降幅在更短时间内完成，图线更陡。', (ms, V) => {
    return (
      title('线圈电流 / A', '时间 / ms') +
      arrow(40, 137, 335, 137, gray, 1.3) +
      arrow(40, 137, 40, 30, gray, 1.3) +
      t(25, 49, '4', dim, 12) +
      rep(5, (i) => t(40 + i * 70, 155, i * 10, dim, 12)) +
      l(40, 45, 180, 137, rust, 1.7, '4 3') +
      l(40, 45, 40 + 7 * ms, 137, teal, 2.5) +
      o(40 + 7 * ms, 137, 4, teal, white) +
      values('|ΔI/Δt| ' + fmt(4000 / ms, 'A/s'), '电动势 ' + fmt(V, 'V'))
    )
  })
  scene('P20-1', '等效发热', '画的是电流的平方。绿色区域面积与橙色虚线下的矩形面积相等。', (pct, I) => {
    const x = 44 + 2.72 * pct,
      y = 139 - 0.95 * pct
    return (
      title('电流平方 / A²', '一个周期') +
      b(44, 44, x - 44, 95, pale, teal, 0) +
      arrow(44, 139, 332, 139, gray, 1.4) +
      arrow(44, 139, 44, 30, gray, 1.4) +
      l(44, y, 316, y, rust, 2, '4 3') +
      t(32, 48, '16', dim, 12, 'end') +
      t(44, 155, '0', dim, 12) +
      t(316, 155, 'T', dim, 12) +
      values('通电 ' + fmt(pct, '%'), '均方值 ' + fmt(I ** 2, 'A²'))
    )
  })
  scene(
    'P20-2',
    '输电损耗',
    '在送端功率固定时观察电流和导线压降。横条按各自标出的量程绘制。',
    (voltage, power) => {
      const i = 100 / voltage
      return (
        title('输电线总电阻 4 Ω', '送端 100 kW') +
        row(54, '电流 / 50 A', i / 50, fmt(i, 'A'), blue, 113) +
        row(92, '压降 / 200 V', i / 50, fmt(4 * i, 'V'), teal, 113) +
        row(130, '线损 / 10 kW', power / 10, fmt(power, 'kW'), rust, 113) +
        values('线损占比 ' + fmt(power, '%'), '收到 ' + fmt(100 - power, 'kW'))
      )
    }
  )
  scene('P21-1', '电荷与场能', '极板符号随电压反向。磁场能与电场能相互转化，总和不变。', (sec, elec) => {
    const c = cos((PI * sec) / 4),
      sgn = c > 0 ? ['+', '−'] : ['−', '+']
    return (
      title('LC 回路', 't = ' + fmt(sec, 'μs')) +
      p('M68 80V44H156V60M68 106V148H156V134', gray, 1.9) +
      l(40, 80, 96, 80, ink, 3) +
      l(40, 106, 96, 106, ink, 3) +
      p('M156 60' + rep(5, () => 'a7.4 7.4 0 0 1 0 14.8'), teal, 2.2) +
      (abs(c) > 1e-9
        ? rep(
            3,
            (i) =>
              t(48 + 20 * i, 72, sgn[0], c > 0 ? rust : blue, 14) +
              t(48 + 20 * i, 127, sgn[1], c > 0 ? blue : rust, 14)
          )
        : '') +
      t(269, 65, abs(c) < 1e-9 ? '极板不带电' : c > 0 ? '上正下负' : '上负下正', dim, 13) +
      b(205, 83, 128, 17, pale, 'none', 4) +
      b(205, 83, 1.28 * elec, 17, teal, 'none', 3) +
      b(205 + 1.28 * elec, 83, 1.28 * (100 - elec), 17, rust, 'none', 3) +
      t(269, 126, '能量总量不变', dim, 13) +
      values('电场能 ' + fmt(elec, '%'), '磁场能 ' + fmt(100 - elec, '%'))
    )
  })
  scene(
    'P21-2',
    '雷达回波',
    '这里只演示波的往返，计时器需另计 2 μs 的固定延迟。',
    (sec, d, u) => {
      const target = 39 + d * 0.091
      const x = 39 + 2 * min(u, 1 - u) * (target - 39),
        y = u < 0.5 ? 72 : 116
      return (
        title('回波往返', '扣除延迟 ' + fmt(sec - 2, 'μs')) +
        b(22, 52, 17, 85, sky, blue) +
        b(target, 52, 16, 85, warm, rust) +
        east(39, 72, target - 39, teal) +
        east(target, 116, 39 - target, rust) +
        ball(x, y, gold, 6) +
        values('传播路程 ' + fmt(d * 2, 'm'), '目标距离 ' + fmt(d, 'm'))
      )
    },
    3000
  )
  scene('P22-1', '零点校正', '深绿色是与压力成正比的净输出，橙色是零点偏置。', (x, U) => {
    return (
      title('空载仍有输出', '灵敏度 0.05 V/N') +
      b(34, 58, 288, 33, ground, 'none', 3) +
      b(34, 58, 48, 33, rust, 'none', 3) +
      b(82, 58, x * 6, 33, teal, 'none', 3) +
      rep(
        7,
        (i) => l(34 + 48 * i, 97, 34 + 48 * i, 105, ink, 1.3) + t(34 + 48 * i, 126, fmt(0.4 * i), dim, 12)
      ) +
      t(180, 148, '输出电压 / V', dim, 12) +
      values('净信号 ' + fmt(U - 0.4, 'V'), '零点 0.4 V')
    )
  })
  scene('P22-2', '光敏开关', '电压表接在 3 kΩ 电阻两端。超过或达到阈值时开关闭合。', (r, v) => {
    return (
      title('光敏电阻串联分压', '触发电压 4 V') +
      p('M36 39V60M36 92V104M36 136V148M36 98H164V148H36', ink, 1.8) +
      b(27, 60, 18, 32, warm, rust, 0) +
      b(27, 104, 18, 32, pale, teal, 0) +
      arrow(73, 43, 52, 57, rust, 1.5) +
      arrow(81, 50, 60, 64, rust, 1.5) +
      t(71, 81, fmt(r, 'kΩ'), rust, 13, 'start') +
      t(78, 126, '3 kΩ', teal, 13) +
      o(164, 122, 15, white, ink) +
      t(164, 127, 'V') +
      o(265, 78, 23, v >= 4 ? '#ffdfa1' : '#edf1f0', v >= 4 ? rust : gray, 2) +
      p('M253 66l24 24m-24 0l24 -24', v >= 4 ? rust : gray, 1.8) +
      t(265, 134, v >= 4 ? '开关闭合' : '开关断开', v >= 4 ? rust : dim, 14) +
      values('读数 ' + fmt(v, 'V'), '阈值 4 V')
    )
  })
})()
