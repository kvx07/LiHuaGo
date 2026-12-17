'use strict'

// The order follows data/experiments.js. Each bench owns its instruments and readings.
;(() => {
  const ink = '#1b3536',
    teal = '#106a60',
    rust = '#c45933',
    gold = '#ffd16f',
    sea = '#7dd0bf',
    paper = '#fffdf4',
    grid = '#c8dad6',
    blue = '#39749c',
    gray = '#516f70',
    light = '#def0e9'
  const { PI, abs, cos, sin, sqrt, min, max, atan2, hypot, round, exp } = Math
  const fmt = (v, n = 2) => String(+v.toFixed(n)),
    rad = (x) => (x * PI) / 180
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
  const rect = (x, y, w, h, fill = paper, border = ink, r = 3) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    fill +
    '" stroke="' +
    border +
    '" stroke-width="1.5"/>'
  const line = (x, y, X, Y, c = ink, w = 2, d = '') =>
    '<line x1="' +
    x +
    '" y1="' +
    y +
    '" x2="' +
    X +
    '" y2="' +
    Y +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-dasharray="' +
    d +
    '"/>'
  const path = (d, c = ink, w = 2, fill = 'none') =>
    '<path d="' +
    d +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" fill="' +
    fill +
    '" stroke-linejoin="round"/>'
  const dot = (x, y, r = 4, c = teal, border = ink) =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    c +
    '" stroke="' +
    border +
    '" stroke-width="1.4"/>'
  const text = (x, y, s, c = ink, size = 13, anchor = 'middle') =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" fill="' +
    c +
    '" font-size="' +
    size +
    '" text-anchor="' +
    anchor +
    '" font-weight="550">' +
    s +
    '</text>'
  const arrow = (x, y, X, Y, c = rust, w = 2.5) => {
    const a = atan2(Y - y, X - x),
      f = (sign) => [X - 8 * cos(a + sign * 0.48), Y - 8 * sin(a + sign * 0.48)].join(' ')
    return line(x, y, X, Y, c, w) + path('M' + f(-1) + 'L' + X + ' ' + Y + 'L' + f(1), c, w)
  }
  const svg = (body, title, h = 190) =>
    '<svg viewBox="0 0 360 ' + h + '" role="img" aria-label="' + title + '">' + body + '</svg>'
  const lcd = (x, y, w, label) =>
    rect(x, y, w, 28, ink, ink, 4) + text(x + w / 2, y + 19, label, '#d4fff3', 14)
  const cart = (x, y, c, label) =>
    rect(x - 22, y - 21, 44, 20, c) +
    dot(x - 13, y, 5, ink) +
    dot(x + 13, y, 5, ink) +
    text(x, y - 6, label, ink, 12)
  const dash = (x, y, X, Y, c = gray) => line(x, y, X, Y, c, 1.4, '4 4')
  const rail = (y = 123) => rect(12, y, 336, 8, '#b3c8c3') + line(21, y + 13, 339, y + 13, gray, 1)
  const weight = (x, y, v) => rect(x - 19, y, 38, 19, gold) + text(x, y + 14, v, ink, 11)
  const railTop = (x, y, w) => rect(x, y, w, 7, ink)
  const zigzag = (x, y, h) =>
    path(
      'M' +
        x +
        ' ' +
        y +
        'v6' +
        times(18, (i) => 'l' + (i ? (i % 2 ? -16 : 16) : 8) + ' ' + (h - 14) / 18) +
        'l8 2v6',
      teal,
      2.4
    )
  function tickBar(x, y, w, n, step = 5) {
    return (
      rect(x, y, w, 21, '#fff5cd', gray, 1) +
      times(n + 1, (i) => line(x + (i * w) / n, y, x + (i * w) / n, y + (i % step === 0 ? 13 : 6), gray, 1))
    )
  }
  function dial(x, y, r, p, labels, unit = '') {
    const pos = (t, l) => [x - l * cos(PI * (0.16 + 0.68 * t)), y - l * sin(PI * (0.16 + 0.68 * t))]
    let g = rect(x - r - 6, y - r - 6, 2 * r + 12, r + 17, paper, ink, 8)
    for (let i = 0; i <= 30; i++)
      g += line(...pos(i / 30, r - 4), ...pos(i / 30, r - (i % 5 ? 9 : 13)), gray, 1.4)
    for (const [t, s] of labels) g += text(...pos(t, r - 25), s, gray, 12)
    g += text(x, y - 12, unit, teal, 14) + line(x, y, ...pos(p, r - 7), rust, 2.6) + dot(x, y, 4, ink)
    return g
  }
  const chart = (xname, yname, pts, xmax, ymax, neg = false, curve = []) => ({
    xname,
    yname,
    pts,
    xmax,
    ymax,
    neg,
    curve,
  })
  function plot({ xname, yname, pts, xmax, ymax, neg, curve }) {
    const base = neg ? 83 : 134,
      hi = neg ? 55 : 103,
      x = (t) => 48 + (293 * t) / xmax,
      y = (v) => base - (v / ymax) * hi
    const tick = (v) => (abs(v) < 0.01 && v !== 0 ? v.toExponential(1) : fmt(v, 3))
    let g = text(10, 15, yname, teal, 13, 'start') + text(347, 170, xname, teal, 13, 'end')
    for (let i = 0; i <= 4; i++) {
      let xx = x((xmax * i) / 4),
        val = ymax * (neg ? i / 2 - 1 : i / 4),
        yy = y(val)
      g += line(xx, 28, xx, y(neg ? -ymax : 0), grid, 1) + line(48, yy, 341, yy, grid, 1)
      if (i % 2 === 0)
        g += text(40, yy + 4, tick(val), gray, 12, 'end') + text(xx, 153, tick((xmax * i) / 4), gray, 12)
    }
    g += line(48, base, 344, base, gray, 1.5) + line(48, 27, 48, y(neg ? -ymax : 0), gray, 1.5)
    if (curve.length > 1)
      g += path(curve.map(([a, b], i) => (i ? 'L' : 'M') + x(a) + ' ' + y(b)).join(' '), teal, 2)
    for (const [a, b] of pts) g += dot(x(a), y(b), 3.8, rust, paper)
    return svg(g, '实验图像，横轴 ' + xname + '，纵轴 ' + yname, 178)
  }
  const range = (key, title, v, lo, hi, step, unit = '') => ({ key, title, v, lo, hi, step, unit })
  const choice = (key, title, opts, v = 0) => ({ key, title, opts, v })
  const task = (ask, ans, hint, reason, tol = 0.005) => ({ ask, ans, hint, reason, tol })
  const sample = (n, f) => Array.from({ length: n }, (_, i) => f(i))
  const meter = (x, y, name, color = teal) => dot(x, y, 15, paper, color) + text(x, y + 5, name, color, 15)
  const resistor = (x, y, label, c = gold) => rect(x - 23, y - 7, 46, 14, c) + text(x, y - 14, label, ink, 12)
  function circuit(tag, u, i, res, external = false) {
    const j = external ? 67 : 117
    return (
      path('M32 92V49H319V152H32V109') +
      line(18, 92, 46, 92, ink, 3) +
      line(24, 109, 40, 109, ink, 3) +
      text(17, 83, '+', rust) +
      path('M' + j + ' 49V99H272V49', blue, 1.8) +
      dot(j, 49, 3, blue) +
      dot(272, 49, 3, blue) +
      meter(197, 99, 'V', blue) +
      meter(91, 49, 'A') +
      resistor(197, 49, tag) +
      resistor(197, 152, res, sea) +
      arrow(175, 177, 207, 149, gray, 2) +
      lcd(46, 4, 92, i) +
      lcd(225, 84, 81, u)
    )
  }
  // Each drawing has its own geometric scale. Timelines are normalized to [0, 1].
  const labs = [
    {
      instrument: '打点计时器 · 50 Hz',
      goal: '通电后释放小车。移动取样点 B，观察前后两段纸带间距的变化。每个小点间隔 0.020 s。',
      controls: [
        range('n', '中心点序号', 9, 6, 13, 1),
        range('gap', '单侧打点间隔数', 4, 2, 5, 1),
        range('a', '小车加速度', 1.5, 0.5, 2.5, 0.5, 'm/s²'),
      ],
      play: '释放小车',
      read({ n, gap, a }, p) {
        const X = (i) => 1000 * (0.25 * i * 0.02 + 0.5 * a * (i * 0.02) ** 2),
          L = n - gap,
          H = n + gap,
          scale = 314 / X(18),
          cx = (i) => 23 + X(i) * scale
        let g =
          rail(78) +
          cart(cx(18 * p) * 0.9 + 10, 73, sea, '小车') +
          rect(15, 26, 48, 45, ink) +
          text(39, 53, '50 Hz', paper, 11) +
          rect(11, 105, 338, 35, paper, gray, 1) +
          tickBar(23, 148, scale * 5 * Math.floor(X(18) / 5), Math.floor(X(18) / 5), 2)
        for (let i = 0; i <= 18 * p; i++) g += dot(cx(i), 123, i === n ? 4 : 1.8, i === n ? rust : teal)
        for (const [i, t] of [
          [L, 'A'],
          [n, 'B'],
          [H, 'C'],
        ])
          g += text(cx(i), 102, t, i === n ? rust : teal, 13)
        g += text(180, 184, '纸带放大示意 · 每小格 5 mm', gray, 12)
        const v = (X(H) - X(L)) / (2 * gap * 0.02) / 1000
        return {
          g,
          values: [
            ['A 的位置', fmt(X(L)) + ' mm'],
            ['B 的位置', fmt(X(n)) + ' mm'],
            ['C 的位置', fmt(X(H)) + ' mm'],
          ],
          note:
            'A 到 C 跨 ' +
            2 * gap +
            ' 个间隔，历时 ' +
            fmt(2 * gap * 0.02) +
            ' s。注意计数点的个数比间隔数多 1。',
          q: task(
            '估计 B 点速度（m/s，保留三位小数）',
            v,
            '用 C、A 的位置差除以两点间的时间，先把 mm 化为 m。',
            'v = (' +
              fmt(X(H)) +
              ' − ' +
              fmt(X(L)) +
              ') ÷ 1000 ÷ ' +
              fmt(0.04 * gap) +
              ' = ' +
              fmt(v, 3) +
              ' m/s。匀变速时这正是中间时刻的速度，若加速度在变，需缩短取样时间。',
            0.0006
          ),
        }
      },
    },
    {
      instrument: '弹簧测力架 · g 取 10 m/s²',
      goal: '先移去全部砝码读取原长，再逐次加砝码。比较相同弹簧的至少两组数据，切换横轴观察截距。',
      controls: [
        range('m', '砝码总质量', 150, 0, 300, 25, 'g'),
        choice('spring', '弹簧', ['甲', '乙']),
        choice('axis', '横轴', ['伸长量', '总长度']),
      ],
      read({ m, spring, axis }) {
        const k = spring ? 75 : 50,
          F = m / 100,
          x = (100 * F) / k,
          L = 12 + x,
          y = 22 + 7 * L
        let g =
          railTop(34, 15, 166) +
          rect(45, 22, 8, 154, gray) +
          railTop(24, 175, 200) +
          zigzag(136, 22, y - 22) +
          rect(235, 22, 31, 140, '#fff4cf', gray) +
          times(
            21,
            (i) =>
              line(235, 22 + i * 7, i % 5 ? 243 : 251, 22 + i * 7, gray, 1) +
              (i % 5 ? '' : text(279, 26 + i * 7, i, gray, 12))
          ) +
          dash(157, 106, 231, 106) +
          text(314, 110, '原长', gray, 12) +
          arrow(136, y, 232, y) +
          text(251, 14, 'cm', gray, 12)
        if (m) g += weight(136, y + 2, m + ' g')
        const X = (t) => (axis ? t + 12 : t)
        return {
          g,
          values: [
            ['砝码重力', fmt(F) + ' N'],
            ['自然长度', '12.0 cm'],
            ['当前长度', fmt(L) + ' cm'],
          ],
          chart: chart(axis ? 'L / cm' : 'x / cm', 'F / N', [[X(x), F]], axis ? 20 : 6, 3, false, [
            [X(0), 0],
            [X(300 / k), 3],
          ]),
          note: axis
            ? '用总长度作横轴，零拉力点落在 12 cm 处，直线斜率没有改变。'
            : '在弹性限度内，力与伸长量成正比。读数时视线与刻度尺垂直。',
          q: m
            ? task(
                '求所选弹簧的劲度系数（N/m）',
                k,
                '用重力除以伸长量，伸长量换成 m。',
                '伸长量是 ' +
                  fmt(x) +
                  ' cm。k = ' +
                  fmt(F) +
                  ' ÷ ' +
                  fmt(x / 100, 5) +
                  ' ≈ ' +
                  k +
                  ' N/m。直接用总长会低估劲度系数。',
                0.5
              )
            : null,
          hold: '原长已读出。加上砝码，再测劲度系数。',
        }
      },
    },
    {
      instrument: '双测力计 · 等效替代',
      goal: '虚线构成平行四边形。两把测力计共同把结点拉到橙点，单独拉动第三把表，让青色圆环与橙点重合。',
      controls: [
        range('a', '拉力 F₁', 3, 1, 5, 0.5, 'N'),
        range('b', '拉力 F₂', 4, 1, 5, 0.5, 'N'),
        range('angle', '两拉力夹角', 90, 30, 150, 15, '°'),
        range('pull', '单力表读数', 3, 0, 10, 0.1, 'N'),
      ],
      read({ a, b, angle, pull }) {
        const h = rad(angle),
          α = atan2(b * sin(h), a + b * cos(h)),
          A = [16 * a * cos(α), -16 * a * sin(α)],
          B = [16 * b * cos(h - α), 16 * b * sin(h - α)],
          X = A[0] + B[0],
          Y = A[1] + B[1],
          F = hypot(X, Y) / 16,
          x = 105,
          y = 94
        let g =
          rect(22, 78, 10, 32, ink) + path('M32 94Q60 89 105 94', gray, 5) + text(54, 71, '橡皮条', gray, 12)
        for (const [[u, v], [m, n], t] of [
          [A, B, 'F₁'],
          [B, A, 'F₂'],
        ]) {
          g +=
            arrow(x, y, x + u, y + v, blue) +
            dash(x + u, y + v, x + u + m, y + v + n) +
            text(x + u + 15, y + v + 3, t, blue, 13)
        }
        g +=
          arrow(x, y, x + X, y + Y, rust) +
          dot(x + X, y + Y, 4, rust) +
          dot(x + (X * pull) / F, y + (Y * pull) / F, 8, 'none', teal) +
          dot(x, y, 3, ink) +
          text(105, 116, 'O', gray) +
          lcd(261, 12, 85, pull.toFixed(1) + ' N') +
          text(303, 54, '单力表', gray, 12)
        return {
          g,
          values: [
            ['力 F₁', a + ' N'],
            ['力 F₂', b + ' N'],
            ['两次拉动', abs(pull - F) <= 0.06 ? '结点重合' : pull > F ? '单力过大' : '单力不足'],
          ],
          note: '两次都沿合力方向比较，在同一比例尺下看端点是否重合。只有两力方向相同，合力大小才等于两个示数之和。',
          q: task(
            '两拉力的合力大小是多少（N，保留一位小数）？',
            F,
            '调节单力表直到结点重合，或按平行四边形求对角线长。',
            'F = √(F₁²+F₂²+2F₁F₂cosθ) ≈ ' + F.toFixed(1) + ' N。保持结点位置相同，橡皮条的形变和受力才相同。',
            0.051
          ),
        }
      },
    },
    {
      instrument: '小车 · 力传感器与位移计',
      goal: '从静止拉车 0.60 s。切换研究量，固定另外的量再调节滑块。试试补偿不完全时，图线还过原点吗？',
      controls: [
        range('F', '传感器拉力', 1, 0.4, 1.6, 0.2, 'N'),
        range('M', '小车总质量', 0.5, 0.25, 1, 0.05, 'kg'),
        choice('drag', '阻力补偿', ['已补偿', '仍有 0.2 N 阻力']),
        choice('axis', '研究量', ['拉力 F', '质量倒数 1/m']),
      ],
      play: '牵引小车',
      read({ F, M, drag, axis }, p) {
        const f = 0.2 * drag,
          a = (F - f) / M,
          x = 0.18 * a,
          cx = 45 + 190 * x * p * p
        let g =
          rail(126) +
          cart(cx, 121, sea, fmt(M) + ' kg') +
          arrow(cx + 23, 108, cx + 42 + 22 * F, 108) +
          tickBar(45, 150, 228, 24) +
          lcd(22, 14, 111, fmt(F) + ' N') +
          lcd(217, 14, 117, (0.6 * p).toFixed(2) + ' s') +
          text(45, 187, '0', gray, 12) +
          text(235, 187, '1 m', gray, 12)
        if (drag) g += arrow(cx - 20, 108, cx - 40, 108, blue)
        return {
          g,
          values: [
            ['位移', fmt(x * 100, 3) + ' cm'],
            ['末速', fmt(0.6 * a, 3) + ' m/s'],
            ['剩余阻力', fmt(f) + ' N'],
          ],
          chart: chart(
            axis ? '1/m · kg⁻¹' : '拉力 / N',
            'a / (m/s²)',
            [[axis ? 1 / M : F, a]],
            axis ? 4 : 1.6,
            6.4,
            false,
            axis
              ? [
                  [0, 0],
                  [4, 4 * (F - f)],
                ]
              : [
                  [f, 0],
                  [1.6, (1.6 - f) / M],
                ]
          ),
          note: axis
            ? '固定合力后，加速度对质量倒数的斜率等于合力。'
            : '固定总质量。若有阻力，图线与横轴相交的拉力等于未补偿的阻力。',
          q: task(
            '由位移估算加速度（m/s²，保留两位小数）',
            a,
            '初速度为零，用 2x/t² 独立求加速度。',
            'a = 2x/0.60² ≈ ' +
              a.toFixed(2) +
              ' m/s²。用传感器复核，合力为 ' +
              fmt(F - f) +
              ' N，除以总质量得到相同数值。',
            0.006
          ),
        }
      },
    },
    {
      instrument: '重物下落 · 50 Hz 纸带',
      goal: '比较 A、B 两点的单位质量机械能。用两侧打点读数独立求速度，改变阻力再看差值。g 取 9.8 m/s²。',
      controls: [
        range('a', 'A 点序号', 5, 3, 8, 1),
        range('b', 'B 点序号', 13, 10, 17, 1),
        choice('f', '纸带阻力', ['可忽略', '约为重力的 5%', '约为重力的 10%']),
      ],
      play: '释放重物',
      read({ a, b, f }, p) {
        const g0 = 9.8,
          acc = g0 * (1 - f * 0.05),
          X = (i) => 0.5 * acc * (0.02 * i) ** 2,
          V = (i) => (X(i + 1) - X(i - 1)) / 0.04,
          Y = (i) => 15 + 215 * X(i)
        let g =
          rect(37, 8, 45, 157, paper, gray) +
          times(19, (i) =>
            i <= 18 * p ? dot(59, Y(i), i === a || i === b ? 3.5 : 1.5, i === a || i === b ? rust : ink) : ''
          ) +
          weight(59, Y(18 * p) + 4, '重物') +
          text(219, 26, '前一点　 中心点　 后一点', gray, 13) +
          text(223, 165, '纵向读数 / mm', gray)
        for (const [i, y, c] of [
          [a, 63, 'A'],
          [b, 119, 'B'],
        ]) {
          g +=
            dash(66, Y(i), 108, y) +
            text(115, y + 5, c, rust, 15) +
            times(3, (j) => text(155 + j * 68, y + 5, fmt(1000 * X(i - 1 + j), 3), teal, 13))
        }
        const dh = X(b) - X(a),
          dK = (V(b) ** 2 - V(a) ** 2) / 2,
          dU = g0 * dh
        return {
          g,
          values: [
            ['落差', fmt(dh, 5) + ' m'],
            ['A 点速度', fmt(V(a), 4) + ' m/s'],
            ['B 点速度', fmt(V(b), 4) + ' m/s'],
          ],
          note:
            '前、后两点间隔 0.040 s。单位质量重力势能减少 ' +
            fmt(dU, 4) +
            ' J/kg。若用落差反推速度，就无法独立检验守恒。',
          q: task(
            '单位质量动能增加多少（J/kg，保留三位小数）？',
            dK,
            '用两次速度平方的差除以 2。',
            'ΔEₖ/m = (vB²−vA²)/2 ≈ ' +
              dK.toFixed(3) +
              ' J/kg。' +
              (f ? '这比重力势能的减少量小，差额来自纸带阻力做功。' : '这与 gΔh 相同，机械能守恒。'),
            0.0007
          ),
        }
      },
    },
    {
      instrument: '频闪相机 · 平抛轨迹',
      goal: '水平发射，记录四个等时区间的落点。把槽口改为向下倾斜，检查相邻竖直位移差是否仍相同。',
      controls: [
        range('vx', '水平速度', 3, 1, 5, 0.5, 'm/s'),
        range('ms', '曝光间隔', 80, 50, 100, 10, 'ms'),
        choice('tilt', '出口状态', ['水平', '竖直初速向下 0.5 m/s']),
      ],
      play: '频闪拍摄',
      read({ vx, ms, tilt }, p) {
        const T = ms / 1000,
          X = (t) => vx * t,
          Y = (t) => tilt * 0.5 * t + 4.9 * t * t,
          pt = (t) => [38 + 150 * X(t), 23 + 150 * Y(t)]
        let g =
          path('M4 8Q18 23 38 23', gray, 5) +
          line(38, 23, 346, 23, gray, 1) +
          line(38, 23, 38, 179, gray, 1) +
          text(338, 15, 'x', gray) +
          text(23, 175, 'y', gray)
        g += path(
          sample(41, (i) => pt((i * T * p) / 10))
            .map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + y)
            .join(' '),
          teal,
          2
        )
        for (let i = 0; i <= 4 * p; i++) {
          const [x, y] = pt(i * T)
          g += dash(x, 23, x, y) + dash(38, y, x, y) + dot(x, y, 3, paper)
        }
        g += dot(...pt(4 * T * p), 5, gold) + text(50, 177, '每格时间 ' + ms + ' ms', gray, 12, 'start')
        const D = (i) => 100 * (Y(i * T) - Y((i - 1) * T))
        return {
          g,
          values: [
            ['每段水平位移', fmt(100 * vx * T) + ' cm'],
            ['第 1 段下落', fmt(D(1), 3) + ' cm'],
            ['第 2 段下落', fmt(D(2), 3) + ' cm'],
            ['第 3 段下落', fmt(D(3), 3) + ' cm'],
            ['第 4 段下落', fmt(D(4), 3) + ' cm'],
          ],
          note: tilt
            ? '槽口倾斜使第一段下落增大，位移比不再是 1∶3∶5。仍可用相邻位移之差检验加速度。'
            : '小球从同一位置释放，分段水平位移相等，前三段竖直位移约为 1∶3∶5。',
          q: task(
            '从数据反推竖直加速度大小（m/s²，保留一位小数）',
            9.8,
            '向下为正，取相邻两段竖直位移之差除以曝光间隔的平方。',
            '相邻位移差为 ' +
              fmt((D(2) - D(1)) / 100, 6) +
              ' m。用 Δy/T² 得 9.8 m/s²，水平速度不影响这个结果。',
            0.05
          ),
        }
      },
    },
    {
      instrument: '水平转台 · 向心力演示器',
      goal: '蓝点是转轴。改变球到轴的距离，对比定角速度和定线速度两组测量。力箭头指向圆心。',
      controls: [
        range('m', '小球质量', 100, 50, 200, 25, 'g'),
        range('r', '转动半径', 20, 10, 30, 5, 'cm'),
        range('w', '角速度设定值', 5, 2, 8, 1, 'rad/s'),
        choice('mode', '电机模式', ['按设定角速度', '固定线速度 1 m/s']),
      ],
      play: '转动一周',
      read({ m, r, w, mode }, p) {
        const R = r / 100,
          ω = mode ? 1 / R : w,
          F = (m / 1000) * R * ω ** 2,
          t = 2 * PI * p + 0.58,
          x = 108 + 2.35 * r * cos(t),
          y = 94 + 2.35 * r * sin(t)
        const g =
          dot(108, 94, 83, paper, gray) +
          times(24, (i) =>
            line(
              108 + 76 * cos((i * PI) / 12),
              94 + 76 * sin((i * PI) / 12),
              108 + 82 * cos((i * PI) / 12),
              94 + 82 * sin((i * PI) / 12),
              gray,
              1.3
            )
          ) +
          line(108, 94, x, y, gray, 4) +
          dot(108, 94, 5, blue) +
          dot(x, y, 6 + m / 35, gold) +
          arrow(x, y, 108 + 5 * cos(t), 94 + 5 * sin(t)) +
          text(276, 41, '拉力传感器', gray) +
          lcd(220, 52, 112, fmt(F, 3) + ' N') +
          text(276, 115, '角速度', gray) +
          text(276, 138, fmt(ω, 3) + ' rad/s', teal, 15)
        return {
          g,
          values: [
            ['半径', r + ' cm'],
            ['线速度', fmt(ω * R) + ' m/s'],
            ['转一周用时', fmt((2 * PI) / ω, 3) + ' s'],
          ],
          disabled: mode ? ['w'] : [],
          chart: chart(
            '半径 / cm',
            '向心力 / N',
            [[r, F]],
            30,
            mode ? 0.01 * m : (m / 1000) * 0.3 * w * w,
            false,
            sample(21, (i) => [i + 10, mode ? m / 10 / (i + 10) : (((m / 1000) * (i + 10)) / 100) * w * w])
          ),
          note: mode
            ? '线速度保持 1 m/s。半径增加，角速度减小，此时向心力和半径成反比。'
            : '保持质量和角速度不变，半径增大时拉力增大。研究角速度时应比较 F 和 ω²。',
          q: task(
            '半径和电机模式不变，若换成质量为原来两倍的球，向心力是多少 N？保留三位小数。',
            2 * F,
            '检查质量是否改变了半径、角速度或线速度。',
            'F = mrω² = mv²/r。只把质量加倍，力也加倍，变为 ' + fmt(2 * F, 3) + ' N。',
            0.0011
          ),
        }
      },
    },
    {
      instrument: '充放电回路 · 数字电流计',
      goal: '切换到充电或放电支路，拖动计时器观察电流曲线。两次实验各从空电容或充满至 6 V 开始。',
      controls: [
        choice('mode', '开关位置', ['接电源充电', '断电源放电']),
        range('R', '串联电阻', 2, 1, 5, 0.5, 'kΩ'),
        range('C', '电容量', 500, 200, 1000, 100, 'μF'),
        range('t', '计时器', 1, 0, 10, 0.1, 's'),
      ],
      read({ mode, R, C, t }) {
        const τ = (R * C) / 1000,
          i = (x) => (((mode ? -1 : 1) * 6) / R) * exp(-x / τ),
          U = 6 * (mode ? exp(-t / τ) : 1 - exp(-t / τ)),
          delta = (C * 6 * (1 - exp(-t / τ))) / 1000
        let g =
          path('M35 95V39H107M35 111V154H309V108M309 92V39H161M107 78H77V154') +
          line(19, 95, 51, 95, ink, 3) +
          line(26, 111, 44, 111, ink, 3) +
          text(18, 81, '+', rust) +
          text(18, 132, '6 V', teal, 12) +
          line(161, 39, 107, mode ? 78 : 39, rust, 3) +
          dot(107, 39, 3) +
          dot(107, 78, 3) +
          dot(161, 39, 3) +
          resistor(230, 39, R + ' kΩ') +
          line(288, 92, 330, 92, ink, 4) +
          line(288, 108, 330, 108, ink, 4) +
          meter(180, 154, 'A') +
          text(180, 181, '充电取正', gray, 12) +
          lcd(123, 86, 108, fmt(i(t), 3) + ' mA') +
          text(276, 70, C + ' μF', teal, 13)
        if (abs(i(t)) > 0.001) g += arrow(mode ? 215 : 275, 154, mode ? 275 : 215, 154, teal)
        return {
          g,
          values: [
            ['电容电压', fmt(U, 3) + ' V'],
            ['时间常数', fmt(τ, 3) + ' s'],
            ['已转移电量', fmt(delta, 3) + ' mC'],
          ],
          chart: chart(
            't / s',
            'I / mA',
            [[t, i(t)]],
            10,
            6 / R,
            true,
            sample(161, (j) => [j / 16, i(j / 16)])
          ),
          note: '橙点对应计时器读数。电流曲线与时间轴之间的面积大小给出转移电荷量。放电电流的参考方向与充电相同。',
          q: task(
            '本次' + (mode ? '放电' : '充电') + '充分完成后，总转移电量的大小是多少 mC？',
            C * 0.006,
            '电容两端总电压变化 6 V。1 μF × 1 V = 1 μC。',
            'Q = C|ΔU| = ' + C + ' × 6 μC = ' + fmt(C * 0.006) + ' mC。增大电阻会延长充放电时间，总电量不变。'
          ),
        }
      },
    },
    {
      instrument: '长度计量台 · 放大读数',
      goal: '选择工具与测量位置。先看量程和分度，测微器要扣除带符号的零误差。图中长度按对应工具局部放大。',
      controls: [
        choice('tool', '测量工具', ['螺旋测微器', '游标卡尺', '毫米刻度尺']),
        choice('point', '取样位置', ['甲', '乙', '丙']),
        choice('zero', '测微器零误差', ['+0.020 mm', '已校零', '−0.010 mm']),
      ],
      read({ tool, point, zero }) {
        let g, values, note, q
        if (!tool) {
          const z = [0.02, 0, -0.01][zero],
            real = [0.73, 0.72, 0.74][point],
            d = real + z,
            tick = round((d - 0.5) * 100)
          g =
            rect(25, 52, 196, 86, '#e4efed', ink, 2) +
            line(25, 95, 224, 95) +
            line(74, 65, 74, 95) +
            text(74, 48, '0') +
            line(152, 95, 152, 124) +
            text(152, 153, '0.5', gray, 13) +
            path('M205 54L240 28H335V162H240L205 138Z', ink, 2, '#bcd6d1') +
            times(13, (j) => {
              const y = 95 + 9 * (j - 6),
                t = tick + 6 - j
              return (
                line(211, y, t % 5 ? 238 : 262, y, ink, 1.5) + (t % 5 ? '' : text(285, y + 4, t, ink, 13))
              )
            }) +
            line(166, 95, 258, 95, rust, 2) +
            text(122, 25, '固定套筒 / mm', gray, 13) +
            text(276, 182, '每格 0.01 mm', gray, 12)
          values = [
            ['固定刻度', '0.50 mm'],
            ['对齐格数', tick + ' 格'],
            ['零误差', (z > 0 ? '+' : '') + z.toFixed(3) + ' mm'],
          ]
          note = '用棘轮轻轻夹住金属丝，换位置测量。固定套筒下方的半毫米线已经露出。'
          q = task(
            '校正后的金属丝直径是多少 mm？保留三位小数。',
            real,
            '总示数 = 0.50 mm + 对齐格数 × 0.01 mm，减去零误差。',
            '示数 ' +
              d.toFixed(3) +
              ' mm，减去零误差 ' +
              z.toFixed(3) +
              ' mm，得 ' +
              real.toFixed(3) +
              ' mm。负零误差也要连同符号代入。',
            0.00051
          )
        } else if (tool === 1) {
          const n = [6, 3, 8][point],
            start = 62 + 2.4 * n
          g =
            rect(14, 32, 332, 58, paper) +
            times(
              14,
              (j) =>
                line(14 + j * 24, 90, 14 + j * 24, 65, gray, 1.4) + text(14 + j * 24, 56, j + 10, ink, 12)
            ) +
            rect(start - 10, 90, 238, 50, light) +
            times(
              11,
              (j) =>
                line(start + j * 21.6, 90, start + j * 21.6, 114, j === n ? rust : gray, 1.5) +
                text(start + j * 21.6, 131, j, ink, 12)
            ) +
            line(start + n * 21.6, 69, start + n * 21.6, 114, rust, 2.2) +
            text(75, 20, '主尺 / mm', gray) +
            text(183, 169, '10 分度游标 · 10 格长 9 mm', teal)
          values = [
            ['整毫米数', '12 mm'],
            ['游标对齐', '第 ' + n + ' 格'],
            ['分度值', '0.1 mm'],
          ]
          note = '测圆柱外径。先读游标零线左侧最近的主尺整毫米数，再找两尺对齐的刻线。'
          q = task(
            '当前圆柱直径是多少 mm？',
            12 + n / 10,
            '主尺读数加上游标对齐格数乘分度值。',
            '读数为 12 + ' + n + ' × 0.1 = ' + fmt(12 + n / 10) + ' mm。游标读数不需要再估一位。'
          )
        } else {
          const a = [3, 6, 8][point],
            b = a + 39.5
          g =
            rect(17, 78, 325, 56, '#fff1c6', gray) +
            times(
              51,
              (j) =>
                line(28 + j * 6, 78, 28 + j * 6, j % 5 ? 89 : 102, gray, 1.1) +
                (j % 5 ? '' : text(28 + j * 6, 123, j, ink, 12))
            ) +
            rect(28 + 6 * a, 49, 6 * 39.5, 11, sea, ink, 2) +
            dash(28 + 6 * a, 60, 28 + 6 * a, 88, rust) +
            dash(28 + 6 * b, 60, 28 + 6 * b, 88, rust) +
            text(180, 169, '最小分度 1 mm', teal)
          values = [
            ['左端', a.toFixed(1) + ' mm'],
            ['右端', b.toFixed(1) + ' mm'],
          ]
          note = '零刻度磨损时，移动起始位置并取两端读数之差。图中模拟同一导线平移后的读数。'
          q = task(
            '导线长度是多少 mm？估读到 0.1 mm。',
            39.5,
            '左端未对准零线，不能直接报右端读数。',
            b.toFixed(1) + ' − ' + a.toFixed(1) + ' = 39.5 mm。测量位置改变后长度应保持一致。'
          )
        }
        return { g, values, note, q, disabled: tool ? ['zero'] : [] }
      },
    },
    {
      instrument: '金属丝 · 伏安法',
      goal: '保持导线温度稳定，改变端电压。切换电流表接法，对照同一根丝的 U-I 图像，再测不同长度。',
      controls: [
        range('L', '有效长度', 80, 40, 100, 10, 'cm'),
        range('V', '丝两端电压', 0.6, 0.2, 1, 0.1, 'V'),
        choice('wire', '导线直径', ['0.40 mm', '0.50 mm']),
        choice('mode', '电流表接法', ['外接', '内接']),
      ],
      read({ L, V, wire, mode }) {
        const d = wire ? 0.5 : 0.4,
          S = PI * (d / 2) ** 2,
          R = (1.2 * (L / 100)) / S,
          Rs = mode ? R + 0.4 : 1 / (1 / R + 1 / 150),
          I = V / R + (mode ? 0 : V / 150),
          U = V + (mode ? I * 0.4 : 0),
          ρ = ((+U.toFixed(3) / +I.toFixed(4)) * S) / (L / 100)
        return {
          g: circuit('金属丝', U.toFixed(3) + ' V', I.toFixed(4) + ' A', '变阻器', !!mode),
          values: [
            ['电压表示数', U.toFixed(3) + ' V'],
            ['电流表示数', I.toFixed(4) + ' A'],
            ['有效长度', fmt(L / 100) + ' m'],
          ],
          chart: chart('I / A', 'U / V', [[I, U]], 1.2 / Rs, 1.2, false, [
            [0, 0],
            [1.2 / Rs, 1.2],
          ]),
          note: mode
            ? '电流表内阻为 0.40 Ω，电压表同时量到电流表上的压降。比较斜率，看内接如何影响结果。'
            : '电压表内阻为 150 Ω。电压表也分走一部分电流，所以图线斜率略小于金属丝的真实电阻。',
          q: task(
            '不校正电表，求电阻率测量值（单位 10⁻⁶ Ω·m，保留两位小数）',
            ρ,
            '电阻取电表示数之比，用 ρ = (U/I)πd²/(4L)。直径用 mm，长度用 m 时，结果正好以 10⁻⁶ Ω·m 计。',
            'U/I ≈ ' +
              fmt(Rs, 3) +
              ' Ω，对应 ρ ≈ ' +
              ρ.toFixed(2) +
              ' × 10⁻⁶ Ω·m。与模型真值 1.20 × 10⁻⁶ Ω·m 相比，结果偏' +
              (mode ? '大。' : '小。'),
            0.011
          ),
        }
      },
    },
    {
      instrument: '指针式多用电表 · 安全接线训练',
      goal: '欧姆挡先断电并隔离元件，再短接表笔调零，最后改接待测电阻。也可以换挡测一条 3 V、150 Ω 的直流支路。',
      controls: [
        choice('gear', '量程与倍率', ['Ω ×1', 'Ω ×10', 'Ω ×100', '直流 10 V', '直流 50 mA'], 1),
        choice('link', '表笔连接', ['短接表笔', '接独立电阻', '并联测电压', '串联测电流']),
        choice('obj', '待测电阻', ['元件甲', '元件乙', '元件丙']),
      ],
      actions: [
        [
          'zero',
          '调欧姆零点',
          (s) => {
            if (s.gear < 3 && s.link === 0) s.zeroed = 1
          },
        ],
      ],
      changed(s, key) {
        if (key === 'gear') s.zeroed = 0
      },
      read({ gear, link, obj, zeroed }) {
        const Ω = gear < 3,
          m = 10 ** gear,
          R = [120, 300, 1500][obj],
          t = R / m,
          valid = Ω ? link < 2 : link === (gear === 3 ? 2 : 3)
        const p = !valid ? 0 : Ω ? (zeroed ? 1 : 0.9) * (link ? 15 / (15 + t) : 1) : gear === 3 ? 0.3 : 0.4
        const labels = Ω
          ? [
              [0, '∞'],
              [0.2, 60],
              [0.5, 15],
              [0.75, 5],
              [1, 0],
            ]
          : sample(6, (i) => [i / 5, i * (gear === 3 ? 2 : 10)])
        let g =
          dial(112, 152, 99, p, labels, Ω ? 'Ω' : gear === 3 ? 'V' : 'mA') +
          path('M79 163V180H245V113', rust, 2.5) +
          path('M152 163V172H319V113', ink, 2.5)
        g += text(282, 42, '表笔端', gray) + dot(245, 108, 4, rust) + dot(319, 108, 4, ink)
        if (link === 0) g += line(245, 108, 319, 108, gray, 4) + text(282, 90, '短接', gray)
        else if (link === 1) g += line(245, 108, 319, 108) + resistor(282, 108, '元件' + '甲乙丙'[obj])
        else
          g +=
            text(282, 89, link === 2 ? '并联' : '串联', gray) +
            rect(252, 100, 59, 17, light) +
            text(281, 113, '直流', teal, 11)
        let note,
          hold,
          q = null
        if (!valid) hold = '模拟保护已断开。电流挡只能串联，电压挡应并联。测电阻必须先断电、隔离元件。'
        else if (Ω && !zeroed)
          hold = link ? '先切回短接表笔，按“调欧姆零点”。' : '请按“调欧姆零点”，让指针指向右侧零刻线。'
        else if (Ω && !link) hold = '欧姆零点已校好，将表笔改接独立电阻。'
        else if (Ω)
          q = task(
            '元件的电阻是多少 Ω？',
            R,
            '欧姆刻度从右向左增大。按刻度读数乘当前倍率。',
            fmt(t) +
              ' × ' +
              m +
              ' = ' +
              R +
              ' Ω。' +
              (p > 0.2 && p < 0.8
                ? '指针位于中间区域，便于读数。'
                : '换倍率让指针靠近表盘中部。换挡后应重新短接调零。')
          )
        else if (gear === 3)
          q = task(
            '根据电压表示数和支路电阻，求支路电流（mA）',
            20,
            '忽略电表影响，将电压除以支路电阻。',
            'I = 3/150 A = 20 mA。测电流时应将电流表串联进支路。'
          )
        else
          q = task(
            '根据电流表示数和支路电阻，求支路电压（V）',
            3,
            '忽略电表影响，将电流换算成安培。',
            'U = 0.020 × 150 = 3.0 V。电压表应并联在待测支路两端。'
          )
        note =
          hold ||
          (Ω
            ? '右端是零，刻度不均匀。接近两端时换一个倍率再测。'
            : '直流挡从左向右读线性刻度，本模拟忽略电压挡与电流挡对支路的影响。')
        return {
          g,
          values: [
            [
              '指针读数',
              !valid
                ? '保护断开'
                : Ω
                  ? !zeroed
                    ? '未校零'
                    : link
                      ? fmt(t)
                      : '0'
                  : gear === 3
                    ? '3.0 V'
                    : '20 mA',
            ],
            ['当前挡位', Ω ? 'Ω ×' + m : gear === 3 ? '10 V' : '50 mA'],
          ],
          note,
          q,
          hold,
          disabled: Ω ? [] : ['obj'],
          block: Ω && link === 0 ? [] : ['zero'],
        }
      },
    },
    {
      instrument: '电池测试台 · 端电压与电流',
      goal: '从大阻值调向小阻值，记录两组不同负载下的读数。切换电压表内阻，观察拟合直线的变化。',
      controls: [
        range('R', '负载电阻', 10, 4, 20, 1, 'Ω'),
        choice('leak', '电压表', ['理想表', '内阻 60 Ω']),
        choice('cell', '电池', ['甲', '乙']),
      ],
      read({ R, leak, cell }) {
        const E = cell ? 2.4 : 3,
          r = cell ? 1.2 : 2,
          b = 1 + (r * leak) / 60,
          A = E / b,
          k = r / b,
          I = A / (R + k),
          U = I * R
        const g =
          path('M36 88V38H324V153H36V108') +
          line(18, 88, 54, 88, ink, 3) +
          line(25, 108, 47, 108, ink, 3) +
          text(20, 73, '+', rust) +
          path('M93 38V153', blue) +
          meter(93, 95, 'V', blue) +
          meter(199, 38, 'A') +
          resistor(202, 153, R + ' Ω') +
          arrow(181, 181, 213, 149, teal) +
          lcd(138, 68, 102, U.toFixed(4) + ' V') +
          lcd(138, 101, 102, I.toFixed(4) + ' A') +
          dot(93, 38, 3, blue) +
          dot(93, 153, 3, blue)
        return {
          g,
          values: [
            ['负载电流', I.toFixed(4) + ' A'],
            ['端电压', U.toFixed(4) + ' V'],
            ['外推截距', A.toFixed(3) + ' V'],
          ],
          chart: chart('I / A', 'U / V', [[I, U]], 0.6, 3, false, [
            [0, A],
            [0.6, A - k * 0.6],
          ]),
          note:
            '电压表直接跨接电源。' +
            (leak
              ? '电流表没有计入电压表分流，比较另一组测量的截距和斜率。'
              : '理想电压表无分流，拟合直线的纵截距就是电动势。') +
            '截距用外推确定，不能短接电源。',
          q: task(
            '从图线斜率求表观内阻（Ω，保留两位小数）',
            k,
            '取两个工作点，用电压差的绝对值除以电流差的绝对值。也可以把外推截距作为一个点。',
            '|ΔU/ΔI| ≈ ' +
              k.toFixed(2) +
              ' Ω。' +
              (leak
                ? '真实内阻为 ' + r + ' Ω。有限表内阻使截距和斜率绝对值都缩小到原来的 1/(1+r/Rᵥ)。'
                : '理想电压表下，斜率绝对值等于电池内阻。'),
            0.011
          ),
        }
      },
    },
    {
      instrument: '气垫导轨 · 两车碰撞',
      goal: '调平导轨，取向右为正。甲车向静止的乙车运动。观察挡光条通过光电门的时间，再比较碰前和碰后的动量。',
      controls: [
        range('m', '甲车质量', 200, 100, 400, 50, 'g'),
        range('M', '乙车质量', 300, 100, 400, 50, 'g'),
        range('v', '甲车入射速度', 1, 0.5, 2, 0.25, 'm/s'),
        choice('kind', '碰撞方式', ['弹性碰撞', '碰后粘连']),
      ],
      play: '回放碰撞',
      read({ m, M, v, kind }, p) {
        const e = kind ? 0 : 1,
          u = ((m - e * M) * v) / (m + M),
          w = ((1 + e) * m * v) / (m + M),
          t = 2 * p - 1
        const x = 155 + min(t, 0) * 110 + ((max(t, 0) * u) / v) * 81,
          y = 201 + ((max(t, 0) * w) / v) * 81
        const gate = (a) =>
          rect(a - 4, 37, 8, 90, '#acceca') +
          rect(a - 13, 35, 26, 11, ink) +
          line(a - 11, 54, a + 11, 54, rust, 2)
        let g =
          rail(127) +
          gate(106) +
          gate(250) +
          text(106, 26, '光电门 1', gray, 12) +
          text(250, 26, '光电门 2', gray, 12)
        for (const [cx, c, V, label] of [
          [x, gold, t < 0 ? v : u, '甲'],
          [y, sea, t < 0 ? 0 : w, '乙'],
        ]) {
          g += cart(cx, 122, c, label) + rect(cx - 3, 53, 6, 48, gray)
          if (abs(V) > 0.00001)
            g += arrow(cx, 87, cx + Math.sign(V) * min(22, 10 + abs(V) * 9), 87, label === '甲' ? rust : teal)
        }
        const gateTime = (V) => (abs(V) < 1e-6 ? '静止' : fmt(20 / abs(V), 2) + ' ms')
        const before = (m * v) / 1000,
          delta = (m * v * v - m * u * u - M * w * w) / 2000
        return {
          g: g + text(180, 168, '挡光条 20 mm · 向右为正', gray),
          values: [
            ['甲碰后挡光', gateTime(u)],
            ['乙碰后挡光', gateTime(w)],
            ['甲碰后速度', fmt(u, 4) + ' m/s'],
            ['乙碰后速度', fmt(w, 4) + ' m/s'],
          ],
          note:
            '速度大小 = 挡光条宽度 ÷ 挡光时间。' +
            (u < 0
              ? '甲车反弹，计算动量时一定要保留负号。'
              : kind
                ? '两车粘连，挡光条先后通过右侧门，速度相同。'
                : '图示为同一段运动的慢放，表中为完整经过光电门的读数。'),
          q: task(
            '碰后总动量是多少 kg·m/s？保留三位小数。',
            before,
            '质量化为 kg。把两车质量分别乘各自带正负号的速度后相加。',
            '碰后总动量约为 ' +
              before.toFixed(3) +
              ' kg·m/s，与碰前相等。动能减少 ' +
              fmt(max(0, delta), 4) +
              ' J。动量守恒取决于外力冲量，动能是否守恒还取决于碰撞方式。',
            0.0006
          ),
        }
      },
    },
    {
      instrument: '单摆 · 秒表与摆长尺',
      goal: '从同向通过最低点开始计时。试着增加计时周期数，再改变摆长和初始摆角。摆球半径 2 cm。',
      controls: [
        range('l', '悬点到球顶', 78, 38, 98, 5, 'cm'),
        range('n', '完整周期数', 20, 5, 30, 5),
        choice('angle', '初始摆角', ['4°', '12°', '30°']),
        choice('delay', '计时误差', ['理想计时', '停表晚 0.20 s']),
      ],
      play: '观察一个周期',
      read({ l, n, angle, delay }, p) {
        const L = (l + 2) / 100,
          A = rad([4, 12, 30][angle]),
          T = 2 * PI * sqrt(L / 9.8) * (1 + (A * A) / 16 + (11 * A ** 4) / 3072),
          t = +(T * n + 0.2 * delay).toFixed(2),
          a = A * sin(2 * PI * p),
          r = 145 * L
        const x = 128 + r * sin(a),
          y = 20 + r * cos(a),
          g =
            railTop(52, 12, 152) +
            dash(128, 18, 128, 177) +
            path(
              sample(41, (i) => [128 + r * sin(A * (i / 20 - 1)), 20 + r * cos(A * (i / 20 - 1))])
                .map(([u, v], i) => (i ? 'L' : 'M') + u + ' ' + v)
                .join(' '),
              gray,
              1.5
            ) +
            line(128, 20, x, y) +
            dot(x, y, 9, gold) +
            dot(128, 20, 4, ink) +
            lcd(221, 59, 119, t.toFixed(2) + ' s') +
            text(280, 43, '累计秒表', gray) +
            text(280, 113, n + ' 个周期', teal)
        const calculated = (4 * PI ** 2 * L) / (t / n) ** 2
        return {
          g,
          values: [
            ['线长', l + ' cm'],
            ['同向过中点', n + 1 + ' 次'],
            ['累计时间', t.toFixed(2) + ' s'],
          ],
          chart: chart('L / m', 'T² / s²', [[L, (t / n) ** 2]], 1, 4.5, false, [
            [0, 0],
            [1, (4 * PI ** 2) / 9.8],
          ]),
          note:
            '绿线是小角度参考，橙点来自测量。' +
            (angle ? '较大摆角使周期变长，用小角度公式反推的 g 会偏小。' : '以球心到悬点的距离为摆长。') +
            (delay ? '延迟停表的误差可通过测多个周期减小。' : '秒表保留至 0.01 s。'),
          q: task(
            '由本次读数估算 g（m/s²，保留两位小数）',
            calculated,
            'L = (线长 + 半径) ÷ 100，T = 总时间 ÷ 周期数，再用 4π²L/T²。',
            'L = ' +
              fmt(L) +
              ' m，T = ' +
              fmt(t / n, 5) +
              ' s，计算得 g ≈ ' +
              calculated.toFixed(2) +
              ' m/s²。模型当地 g 为 9.80 m/s²，计时误差和大摆角都会影响测量。',
            0.011
          ),
        }
      },
    },
    {
      instrument: '平行玻璃砖 · 插针法',
      goal: '使出射侧两枚针与入射针像对齐。移动下方针列，让橙色偏移标记归零。比较不同入射角时的两角正弦比。',
      controls: [
        range('i', '入射角（相对法线）', 40, 20, 55, 5, '°'),
        choice('glass', '玻璃砖', ['甲', '乙']),
        range('shift', '出射针列横移', 0, 0, 45, 0.5, '格'),
      ],
      actions: [
        [
          'align',
          '移动至重合',
          (s) => {
            s.shift = round(2 * 65 * Math.tan(Math.asin(sin(rad(s.i)) / (s.glass ? 1.6 : 1.5)))) / 2
          },
        ],
      ],
      read({ i, glass, shift }) {
        const n = glass ? 1.6 : 1.5,
          r = Math.asin(sin(rad(i)) / n),
          d = 65 * Math.tan(r),
          u = Math.tan(rad(i)),
          x = 142,
          z = x + shift,
          trueZ = x + d,
          ok = abs(d - shift) <= 0.27
        const pin = (a, b, c) => dot(a, b, 4, paper, c) + dot(a, b, 1.5, c, c)
        let g =
          rect(14, 60, 332, 65, '#cbe9ed', blue, 1) +
          text(314, 97, '玻璃', blue, 13) +
          dash(x, 7, x, 125) +
          dash(trueZ, 60, trueZ, 183) +
          line(x - u * 52, 8, x, 60, teal, 2.3) +
          line(x, 60, trueZ, 125, teal, 2.3) +
          dash(trueZ, 125, trueZ + u * 55, 180, teal) +
          line(z, 125, z + u * 55, 180, ok ? teal : rust, 2) +
          dash(x, 60, z, 125, ok ? teal : rust)
        for (const b of [17, 46])
          g += pin(x - u * b, 60 - b, teal) + pin(z + u * b, 125 + b, ok ? teal : rust)
        g +=
          text(36, 96, ok ? '已对齐' : '针像', ok ? teal : rust, 13) +
          text(297, 27, '入射 ' + i + '°', teal) +
          text(59, 164, '出射侧', gray)
        const angle = (Math.atan(shift / 65) * 180) / PI
        return {
          g,
          values: [
            ['入射角', i + '°'],
            ['拟测折射角', fmt(angle, 2) + '°'],
            ['偏移', ok ? '已对齐' : fmt(abs(shift - d), 1) + ' 格'],
          ],
          note: ok
            ? '出射光与入射光平行，内部光路连接两个界面上的交点。角度都从法线量起。'
            : (shift < d ? '针列向右移动。' : '针列向左移动。') +
              '虚线为针像方向，针间距尽量拉开以减小作图误差。',
          q: ok
            ? task(
                '由已对齐的光路计算折射率，保留两位小数。',
                sin(rad(i)) / sin(rad(angle)),
                '空气折射率近似为 1，按 sin i / sin r 计算，角度用度数。',
                'n = sin' +
                  i +
                  '° / sin' +
                  fmt(angle, 2) +
                  '° ≈ ' +
                  (sin(rad(i)) / sin(rad(angle))).toFixed(2) +
                  '。模型真值 ' +
                  n.toFixed(2) +
                  '，差异来自 0.5 格的位置分辨率。',
                0.011
              )
            : null,
          hold: '先移动出射针列使针像重合，再读折射角。',
        }
      },
    },
    {
      instrument: '双缝干涉仪 · 测量头',
      goal: '以左侧橙线为第 1 条亮纹，调节右测量线到第 N 条中心。改变缝距和屏距，比较测量头的读数。',
      controls: [
        choice('light', '单色光', ['红光', '绿光', '蓝光']),
        range('d', '双缝间距', 0.3, 0.2, 0.5, 0.05, 'mm'),
        range('L', '双缝到屏距离', 1, 0.6, 1.2, 0.1, 'm'),
        range('n', '第 N 条亮纹', 5, 2, 7, 1),
      ],
      read({ light, d, L, n }) {
        const λ = [650, 530, 460][light],
          dx = (λ * L) / (1000 * d),
          D = round(dx * (n - 1) * 100) / 100,
          ans = (1000 * d * D) / ((n - 1) * L),
          unit = 12.5,
          c = ['#ff7776', '#8effa4', '#77b9ff'][light]
        let g = rect(13, 35, 334, 75, '#12272b', ink) + rect(13, 121, 334, 26, '#fff4cf', gray)
        for (let i = 0; i < 331; i++) {
          const s = cos((PI * (i - 16)) / (dx * unit)) ** 2
          g +=
            '<rect x="' +
            (15 + i) +
            '" y="39" width="1.1" height="67" fill="' +
            c +
            '" opacity="' +
            s.toFixed(3) +
            '"/>'
        }
        g += times(
          25,
          (i) =>
            line(31 + i * unit, 121, 31 + i * unit, i % 2 ? 129 : 135, gray, 1) +
            (i % 4 ? '' : text(31 + i * unit, 145, i, gray, 11))
        )
        for (const [i, z] of [
          [1, 31],
          [n, 31 + D * unit],
        ])
          g += line(z, 29, z, 128, gold, 1.8) + text(z, 22, i, rust, 13)
        g += text(321, 172, 'mm', gray) + text(131, 173, '测量头分辨率 0.01 mm', gray)
        return {
          g,
          values: [
            ['左测量线', '0.00 mm'],
            ['右测量线', D.toFixed(2) + ' mm'],
            ['亮纹序号', '1 至 ' + n],
          ],
          note:
            '两测量线对准亮纹中心。测量线跨越 ' +
            (n - 1) +
            ' 个间距，测多条再平均能减少定位误差。图中忽略单缝衍射包络。',
          q: task(
            '由本次读数计算波长（nm，取整数）',
            ans,
            'Δx = 两线距离 ÷ (N−1)。若缝距和条纹间距用 mm、屏距用 m，λ 的 nm 数值为 1000dΔx/L。',
            '平均间距为 ' +
              fmt(D / (n - 1), 4) +
              ' mm，λ = dΔx/L ≈ ' +
              round(ans) +
              ' nm。光源设定为 ' +
              λ +
              ' nm，测量差别来自读数取整。',
            0.51
          ),
        }
      },
    },
    {
      instrument: '条形磁铁 · 灵敏电流计',
      goal: '先固定接线，比较不同磁极靠近、静止、离开时的指针。再对调表笔，分清电流反向和仪表反接。',
      controls: [
        choice('pole', '朝向线圈的磁极', ['N 极', 'S 极']),
        choice('move', '磁铁运动', ['插入', '静止', '拔出']),
        choice('speed', '磁通量变化率', ['每匝 2 mWb/s', '每匝 4 mWb/s']),
        choice('leads', '接线', ['正接', '反接']),
      ],
      play: '移动磁铁',
      read({ pole, move, speed, leads }, p) {
        const sign = (pole ? -1 : 1) * (move - 1),
          I = sign * (leads ? -1 : 1) * (speed + 1) * 2,
          x = move === 1 ? 39 : move === 0 ? 10 + 60 * p : 70 - 60 * p
        let g =
          rect(x, 65, 45, 33, pole ? rust : blue) +
          rect(x + 45, 65, 45, 33, pole ? blue : rust) +
          text(x + 22, 87, pole ? 'N' : 'S', paper, 15) +
          text(x + 67, 87, pole ? 'S' : 'N', paper, 15)
        g +=
          path('M143 114V172H308V131M202 114V154H279V131', gray, 2) +
          times(
            7,
            (j) =>
              '<ellipse cx="' +
              (144 + 10 * j) +
              '" cy="82" rx="10" ry="37" stroke="#a45533" stroke-width="3" fill="none"/>'
          ) +
          dial(
            284,
            120,
            60,
            0.5 + I / 10,
            [
              [0, '−5'],
              [0.5, 0],
              [1, 5],
            ],
            'mA'
          ) +
          text(170, 28, '20 匝', gray) +
          text(280, 40, leads ? '已反接' : '已正接', gray)
        if (move !== 1) g += arrow(move ? 94 : 23, 38, move ? 23 : 94, 38)
        return {
          g,
          values: [
            ['电表读数', I + ' mA'],
            ['回路总电阻', '20 Ω'],
            ['线圈近端', sign ? (sign < 0 ? 'N 极' : 'S 极') : '无感应磁极'],
          ],
          note:
            '正接时，从磁铁端看，顺时针电流使表针向右偏。' +
            (move === 1 ? '磁场仍存在，但磁通量不变。' : '保持匀速变化的测量片段，指针显示运动期间的读数。') +
            (leads ? '反接只改变读数的符号。' : ''),
          q: task(
            '若仅把当前接线对调一次，电流计读数是多少 mA？请带正负号。',
            -I,
            '换接线时磁铁运动与线圈内电流不变，改变的是读数方向。',
            '磁通量变化率决定感应电动势，回路电流大小为 ' +
              abs(I) +
              ' mA。仅对调表笔，读数变成 ' +
              -I +
              ' mA。' +
              (sign ? '同时换磁极和运动方向，电流方向会保持不变。' : '磁铁静止时换接线仍无电流。')
          ),
        }
      },
    },
    {
      instrument: '低压交流变压器 · 空载测量',
      goal: '固定原线圈匝数和输入电压，改变副线圈抽头。比较实测电压比和匝数比，全部电压均为交流有效值。',
      controls: [
        range('a', '原线圈匝数', 200, 150, 300, 50, '匝'),
        range('b', '副线圈抽头', 100, 50, 300, 50, '匝'),
        range('U', '输入电压', 4, 2, 6, 1, 'V'),
        choice('loss', '铁芯耦合', ['理想', '模拟漏磁 4%']),
      ],
      read({ a, b, U, loss }) {
        const K = loss ? 0.96 : 1,
          V = ((U * b) / a) * K
        let g =
          rect(98, 23, 164, 144, '#99adaa', ink, 10) +
          rect(124, 49, 112, 92, '#f4faf6', ink, 6) +
          path('M99 45H42V144H99M261 45H318V144H261', gray) +
          meter(42, 95, '∿') +
          meter(318, 95, 'V') +
          text(47, 25, U + ' V', teal, 15) +
          text(313, 25, fmt(V, 3) + ' V', rust, 14)
        for (const [x, N, c] of [
          [94, a, teal],
          [232, b, rust],
        ])
          g +=
            times(N / 25, (j) => rect(x, 44 + j * 8, 34, 6, c, ink, 2)) +
            text(x + 17, 185, N + ' 匝', gray, 12)
        g += text(180, 89, '交流', teal) + text(180, 109, '50 Hz', gray)
        return {
          g,
          values: [
            ['原线圈', U + ' V'],
            ['副线圈', fmt(V, 3) + ' V'],
            ['匝数比 n₂/n₁', fmt(b / a, 3)],
          ],
          chart: chart('n₂ / n₁', 'U₂ / U₁', [[b / a, V / U]], 2, 2, false, [
            [0, 0],
            [2, 2],
          ]),
          note:
            '绿线表示理想电压比。' +
            (loss ? '橙点落在线下，因为副线圈没有链接全部交变磁通。' : '两侧每匝感应电动势相同。') +
            '实际操作须先断开低压交流电源再改接抽头。',
          q: task(
            '若仅把副线圈改接到 150 匝，输出电压为多少 V？保留两位小数。',
            ((150 * U) / a) * K,
            '固定原线圈与耦合条件，把实测副线圈电压按抽头匝数成比例缩放。',
            'U₂′ = U₂ × 150/' +
              b +
              ' ≈ ' +
              (((150 * U) / a) * K).toFixed(2) +
              ' V。稳恒直流不能使磁通量持续变化，不能替代交流电源。',
            0.011
          ),
        }
      },
    },
    {
      instrument: '光敏电阻 · 灯塔控制板',
      goal: '调节照度，让灯在变暗时自动亮起。把光敏电阻换到上端，检查控制逻辑是否也要反转。比较器输入电流忽略不计。',
      controls: [
        range('lux', '环境照度', 100, 10, 200, 10, 'lx'),
        range('R', '定值电阻', 5, 2, 10, 1, 'kΩ'),
        range('threshold', '启动阈值', 3, 1, 5, 0.5, 'V'),
        choice('flip', '光敏电阻', ['接地端', '接正极端']),
        choice('logic', '开灯条件', ['电压不低于阈值', '电压不高于阈值']),
      ],
      read({ lux, R, threshold, flip, logic }) {
        const P = 500 / lux,
          U = (6 * (flip ? R : P)) / (R + P),
          on = logic ? U <= threshold : U >= threshold,
          good = flip === logic
        let g =
          path('M98 17V170M98 94H195M169 131H195') +
          text(98, 14, '+6 V', rust) +
          line(84, 170, 112, 170) +
          line(89, 176, 107, 176) +
          line(94, 182, 102, 182) +
          path('M195 66L263 112L195 158Z', ink, 2, light) +
          text(207, 99, logic ? '−' : '+') +
          text(207, 136, logic ? '+' : '−') +
          line(263, 112, 303, 112) +
          dot(314, 111, 21, on ? gold : '#b5c5c6') +
          text(314, 116, on ? '亮' : '灭', ink) +
          text(315, 151, '灯塔', gray) +
          text(163, 148, fmt(threshold) + ' V', gray) +
          dot(98, 94, 3, teal) +
          text(144, 84, fmt(U) + ' V', teal)
        for (const [y, isLight] of [
          [51, flip],
          [137, !flip],
        ]) {
          g +=
            rect(89, y - 18, 18, 36, isLight ? gold : sea) +
            text(119, y + 3, isLight ? '光敏' : '定值', gray, 12, 'start')
          if (isLight) g += arrow(42, y - 21, 80, y - 6, rust) + arrow(42, y - 4, 80, y + 11, rust)
        }
        return {
          g,
          values: [
            ['光敏阻值', fmt(P, 3) + ' kΩ'],
            ['检测电压', fmt(U, 3) + ' V'],
            ['灯塔状态', on ? '亮灯' : '熄灭'],
          ],
          note:
            '示例标定 R光（kΩ）= 500 ÷ 照度（lx）。' +
            (good
              ? '当前方向适合天暗开灯，调节阈值并扫过照度范围测试切换点。'
              : '当前方向会倾向亮时开灯，尝试反转比较器或交换电阻位置。'),
          q: task(
            '保持电路不变，照度为 50 lx 时的检测电压是多少 V？保留两位小数。',
            (6 * (flip ? R : 10)) / (R + 10),
            '先求 50 lx 下的光敏阻值，再找哪个电阻在分压器的下端。',
            '50 lx 对应 10 kΩ。下端电阻是 ' +
              (flip ? R : 10) +
              ' kΩ，故检测电压为 6 × ' +
              (flip ? R : 10) +
              ' / ' +
              (R + 10) +
              ' ≈ ' +
              ((6 * (flip ? R : 10)) / (R + 10)).toFixed(2) +
              ' V。',
            0.006
          ),
        }
      },
    },
    {
      instrument: '油膜描边 · 1 cm 方格纸',
      goal: '按每毫升的滴数与浓度换算一滴中的纯油酸体积。移动描边，比较覆盖方格数和分子大小的估算结果。',
      controls: [
        range('N', '每毫升溶液滴数', 50, 40, 60, 5, '滴'),
        choice('mix', '油酸体积分数', ['1/2000', '1/2500', '1/3000']),
        choice('offset', '描边位置', ['沿轮廓', '偏大 0.5 cm', '偏小 0.5 cm']),
        choice('mark', '计数辅助', ['显示半格取舍', '只看轮廓']),
      ],
      read({ N, mix, offset, mark }) {
        const dilution = [2000, 2500, 3000][mix],
          V = 1 / (N * dilution),
          r = sqrt((V * 1e7) / (PI * 1.00625)),
          dr = [0, 0.5, -0.5][offset],
          cell = 12
        const R = (t) => r * (1 + 0.1 * cos(3 * t) + 0.05 * sin(5 * t))
        function edge(d) {
          return (
            sample(181, (i) => {
              const t = (i * PI) / 90,
                u = cell * (R(t) + d)
              return (i ? 'L' : 'M') + (180 + u * cos(t)) + ' ' + (94 + u * sin(t))
            }).join(' ') + 'Z'
          )
        }
        let g = rect(30, 4, 300, 180, '#e7f6f9', gray) + path(edge(0), teal, 1.8, '#a6ddd0'),
          count = 0
        for (let i = -9; i <= 9; i++)
          for (let j = -7; j <= 7; j++) {
            let inside = 0
            for (let a = 0; a < 6; a++)
              for (let b = 0; b < 6; b++) {
                const x = i + (a - 2.5) / 6,
                  y = j + (b - 2.5) / 6
                if (hypot(x, y) <= R(atan2(y, x)) + dr) inside++
              }
            if (inside >= 18) {
              count++
              if (!mark) g += dot(180 + i * cell, 94 + j * cell, 1.4, teal, teal)
            }
          }
        g +=
          times(26, (i) => line(30 + i * cell, 4, 30 + i * cell, 184, '#6faaa5', 0.6)) +
          times(16, (i) => line(30, 4 + i * cell, 330, 4 + i * cell, '#6faaa5', 0.6)) +
          path(edge(dr), rust, 1.7)
        const ans = (1e7 * V) / count
        return {
          g,
          values: [
            ['溶液体积', '1/' + N + ' mL'],
            ['方格面积', '1 cm²'],
            ['估算格数', count + ' 格'],
          ],
          note:
            '绿色为实际油膜，橙线为描边。每格覆盖一半及以上记 1 格，其余舍去。' +
            (offset === 1
              ? '描边扩大，估计的分子直径会偏小。'
              : offset === 2
                ? '描边缩小，估计的分子直径会偏大。'
                : '单分子层近似下，膜厚可估计分子直径。'),
          q: task(
            '估算油酸分子直径（nm，保留两位小数）',
            ans,
            '1 mL = 1 cm³。先将一滴溶液体积除以稀释倍数，再除以面积，最后用 1 cm = 10⁷ nm。',
            '纯油酸体积为 1/(' +
              N +
              ' × ' +
              dilution +
              ') cm³。厚度约为 10⁷/(' +
              N +
              ' × ' +
              dilution +
              ' × ' +
              count +
              ') nm ≈ ' +
              ans.toFixed(2) +
              ' nm。',
            0.006
          ),
        }
      },
    },
    {
      instrument: '封闭注射器 · 压力传感器',
      goal: '从 40 mL 刻度开始压缩，切换慢压和快压，比较等待之后的绝对压强。不要遗漏气管内的 2 mL 气体。',
      controls: [
        range('v', '注射器读数', 28, 16, 40, 2, 'mL'),
        choice('speed', '压缩过程', ['缓慢等温', '迅速压缩']),
        range('t', '压后等待', 0, 0, 60, 5, 's'),
        choice('axis', '作图横轴', ['体积倒数', '体积']),
      ],
      actions: [
        [
          'wait',
          '等待热平衡',
          (s) => {
            s.t = 60
          },
        ],
      ],
      read({ v, speed, t, axis }) {
        const V = v + 2,
          T = 300 * (1 + speed * ((42 / V) ** 0.4 - 1) * exp(-t / 8)),
          P = (4200 * T) / (300 * V),
          x = 279 - v * 5
        let g =
          rect(65, 58, 215, 75, paper, ink) +
          rect(x, 62, 277 - x, 67, T > 305 ? '#ffd8c6' : '#cbeaed', 'none') +
          rect(13, 88, x - 10, 12, '#a1b9b6') +
          rect(x - 8, 58, 10, 75, ink) +
          rect(8, 69, 10, 53, gray) +
          path('M280 95H320V42', teal, 6) +
          lcd(208, 15, 132, fmt(P, 2) + ' kPa') +
          text(312, 121, '2 mL', teal) +
          times(
            21,
            (i) =>
              line(279 - 10 * i, 133, 279 - 10 * i, i % 5 ? 143 : 151, gray, 1.2) +
              (i % 5 ? '' : text(279 - 10 * i, 165, i * 2, gray, 12))
          ) +
          times(25, (i) =>
            dot(
              x + 8 + ((5 * v - 18) * ((i * 29) % 67)) / 67,
              69 + (52 * ((i * 37) % 61)) / 61,
              1.8,
              teal,
              'none'
            )
          ) +
          text(178, 185, '注射器刻度 / mL', gray, 12)
        return {
          g,
          values: [
            ['气体总体积', V + ' mL'],
            ['绝对压强', fmt(P, 2) + ' kPa'],
            ['气体温度', fmt(T, 1) + ' K'],
          ],
          disabled: speed ? [] : ['t'],
          block: speed ? [] : ['wait'],
          chart: chart(
            axis ? 'V / mL' : '1/V · mL⁻¹',
            'p / kPa',
            [[axis ? V : 1 / V, P]],
            axis ? 45 : 0.06,
            350,
            false,
            axis
              ? sample(61, (i) => [14 + i / 2, 4200 / (14 + i / 2)])
              : [
                  [0, 0],
                  [0.06, 252],
                ]
          ),
          note:
            '绿线为 300 K 的理论关系。' +
            (T > 301
              ? '快压使气体升温，当前测点在等温线上方。继续等待，观察它是否回落。'
              : '气体接近室温。改变体积后比较各组 pV 乘积，注意应使用绝对压强。'),
          q: task(
            '若维持当前体积直到恢复 300 K，最终压强是多少 kPa？保留一位小数。',
            4200 / V,
            '初始气体 300 K、100 kPa，占据 40 + 2 mL。初末两态温度相同。',
            '初始与末态满足 p₁V₁ = p₂V₂，故 p₂ = 100 × 42 ÷ ' +
              V +
              ' ≈ ' +
              (4200 / V).toFixed(1) +
              ' kPa。快压后的瞬时值不能直接用作等温数据。',
            0.051
          ),
        }
      },
    },
  ]
  const style = `
  .phy-pract{container-type:inline-size;min-width:0;color:#1b3536;line-height:1.65;font-size:15px;padding:15px 0 8px;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
  .phy-pract .ph-cap{display:flex;align-items:center;gap:9px;font-size:14px;font-weight:650;color:#106a60}
  .phy-pract .ph-cap:before{content:'';width:9px;height:9px;background:#106a60;box-shadow:3px 3px 0 #efbd81}
  .phy-pract .ph-goal{margin:8px 0 15px;font-weight:550}
  .phy-pract .ph-body{display:grid;gap:18px 28px;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);align-items:start}
  .phy-pract .ph-body>div{min-width:0}
  .phy-pract .ph-figure{background:#f4f8f6;border:1px solid #dce9e2;padding:6px;border-radius:11px;min-width:0}
  .phy-pract svg{display:block;width:100%;max-width:455px;height:auto;margin:auto;font:inherit}
  .phy-pract .ph-plot:not(:empty){border-top:1px solid #d9e7e2;margin:7px 3px 0;padding:7px 0 0}
  .phy-pract .ph-plot svg{max-width:386px}
  .phy-pract .ph-keys{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(105px,100%),1fr));gap:6px;margin-top:10px}
  .phy-pract .ph-keys>div{border-radius:7px;padding:8px 11px;background:#eaf4ef}
  .phy-pract .ph-keys span{display:block;font-size:12px;color:#49655f}
  .phy-pract .ph-keys strong{display:block;font-size:15px;color:#106a60}
  .phy-pract .ph-ops{display:grid;gap:10px}
  .phy-pract label{display:grid;gap:4px;margin:0;font-size:14px;min-width:0}
  .phy-pract label>span{display:flex;justify-content:space-between;align-items:baseline;gap:6px;flex-wrap:wrap}
  .phy-pract output{color:#106a60;font-weight:650}
  .phy-pract select,.phy-pract input{min-width:0;width:100%;font-size:15px;padding:7px 10px;min-height:38px}
  .phy-pract input[type=range]{margin:0;padding:0;min-height:25px;accent-color:#106a60}
  .phy-pract .ph-dim{opacity:.55}
  .phy-pract .ph-actions{display:flex;flex-wrap:wrap;gap:7px;margin:13px 0 0;align-items:center}
  .phy-pract .btn{padding:8px 13px;font-size:14px;min-height:40px;white-space:normal}
  .phy-pract .ph-note{font-size:14px;color:#496561;margin-top:11px}
  .phy-pract .ph-ask{border-top:1px solid #dce8e2;margin-top:15px;padding-top:13px}
  .phy-pract .ph-ask[hidden]{display:none}
  .phy-pract .ph-ask label{font-weight:600;font-size:15px}
  .phy-pract .ph-ask input{margin-top:4px;background:#fff;font-size:16px;font-weight:400}
  .phy-pract .ph-reply:not(:empty){margin-top:12px;padding:9px 11px;border-left:3px solid #c45933;color:#854229;background:#fff6ee;font-size:14px}
  .phy-pract .ph-reply.good{color:#10574d;background:#e9f7f1;border-color:#106a60}
  .phy-pract .ph-records:not(:empty){margin-top:14px;border-top:1px solid #dce8e2;padding-top:9px}
  .phy-pract .ph-item{border-bottom:1px solid #e1ebe6;margin-top:7px;font-size:13px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;padding:8px 0}
  .phy-pract .ph-item strong{color:#106a60;display:block;margin-top:2px}
  .phy-pract .ph-item .btn{align-self:center}
  @container (max-width:650px){.phy-pract .ph-body{grid-template-columns:minmax(0,1fr);gap:13px}.phy-pract .ph-figure{padding:4px 1px}.phy-pract .ph-note{margin-top:8px}}
  `
  function button(id, t, primary = false) {
    return (
      '<button type="button" class="btn' +
      (primary ? ' primary' : '') +
      '" data-ph-op="' +
      id +
      '">' +
      t +
      '</button>'
    )
  }
  function control(c) {
    const key = 'data-ph-key="' + c.key + '" aria-label="' + c.title + '"'
    return (
      '<label><span>' +
      c.title +
      '<output></output></span>' +
      (c.opts
        ? '<select ' +
          key +
          '>' +
          c.opts.map((s, i) => '<option value="' + i + '">' + s + '</option>').join('') +
          '</select>'
        : '<input type="range" ' + key + ' min="' + c.lo + '" max="' + c.hi + '" step="' + c.step + '">') +
      '</label>'
    )
  }
  window.setupPhysicsPractical = function setupPhysicsPractical(el, index) {
    const lab = labs[index]
    if (!lab) return
    const defaults = () => Object.fromEntries(lab.controls.map((c) => [c.key, c.v]))
    const rows = []
    let s = defaults(),
      view,
      anim,
      passed = false
    el.classList.add('phy-pract')
    el.innerHTML =
      '<style>' +
      style +
      '</style><div class="ph-cap">' +
      lab.instrument +
      '</div><div class="ph-goal">' +
      lab.goal +
      '</div>' +
      '<div class="ph-body"><div><div class="ph-figure"><div class="ph-apparatus"></div><div class="ph-plot"></div></div>' +
      '<div class="ph-keys"></div><div class="ph-note"></div></div>' +
      '<div><div class="ph-ops">' +
      lab.controls.map(control).join('') +
      '</div><div class="ph-actions">' +
      (lab.play ? button('play', lab.play, true) : '') +
      (lab.actions || []).map(([id, label]) => button(id, label, true)).join('') +
      button('save', '记录读数') +
      button('reset', '复位') +
      '</div>' +
      '<div class="ph-ask"><label><span></span><input type="text" inputmode="decimal" placeholder="仅填数值" autocomplete="off"></label>' +
      '<div class="ph-actions">' +
      button('check', '核对结果', true) +
      button('hint', '看提示') +
      '</div><div class="ph-reply" role="status"></div></div></div></div>' +
      '<div class="ph-records"></div>'
    const $ = (sel) => el.querySelector(sel),
      field = (k) => $('[data-ph-key="' + k + '"]'),
      op = (k) => $('[data-ph-op="' + k + '"]')
    const figure = $('.ph-apparatus'),
      reply = $('.ph-reply'),
      answer = $('.ph-ask input')
    function draw(p) {
      view = lab.read(s, p)
      figure.innerHTML = svg(view.g, lab.instrument + ' 仪器示意')
    }
    function stop() {
      cancelAnimationFrame(anim)
      if (lab.play) op('play').disabled = false
    }
    function refresh() {
      stop()
      draw(1)
      for (const c of lab.controls) {
        const input = field(c.key)
        input.value = s[c.key]
        input.disabled = !!view.disabled?.includes(c.key)
        input.closest('label').classList.toggle('ph-dim', input.disabled)
        input.closest('label').querySelector('output').textContent = c.opts
          ? ''
          : fmt(s[c.key], 4) + (c.unit ? ' ' + c.unit : '')
      }
      for (const [id] of lab.actions || []) op(id).disabled = !!view.block?.includes(id)
      $('.ph-plot').innerHTML = view.chart ? plot(view.chart) : ''
      $('.ph-keys').innerHTML = view.values
        .map(([k, v]) => '<div><span>' + k + '</span><strong>' + v + '</strong></div>')
        .join('')
      $('.ph-note').textContent = view.q ? view.note : view.hold || view.note
      $('.ph-ask').hidden = !view.q
      $('.ph-ask span').textContent = view.q?.ask || ''
      answer.value = ''
      reply.className = 'ph-reply'
      reply.textContent = ''
    }
    function record() {
      const config = lab.controls
        .filter((c) => !view.disabled?.includes(c.key))
        .map((c) => c.title + ' ' + (c.opts ? c.opts[s[c.key]] : fmt(s[c.key], 4) + c.unit))
        .join(' · ')
      const vals = view.values.map(([k, v]) => k + ' ' + v).join('　')
      const existing = rows.findIndex((r) => r.config === config && r.vals === vals)
      if (existing >= 0) rows.splice(existing, 1)
      rows.unshift({ config, vals, state: { ...s } })
      rows.length = min(rows.length, 6)
      $('.ph-records').innerHTML =
        '<b>实验记录</b>　<small>本次打开保留最近六组，可恢复条件对照。</small>' +
        rows
          .map(
            (r, i) =>
              '<div class="ph-item"><div>' +
              r.config +
              '<strong>' +
              r.vals +
              '</strong></div>' +
              button('return' + i, '恢复') +
              '</div>'
          )
          .join('')
      rows.forEach((r, i) => {
        op('return' + i).onclick = () => {
          s = { ...r.state }
          refresh()
        }
      })
    }
    for (const c of lab.controls) {
      const change = () => {
        s[c.key] = +field(c.key).value
        lab.changed?.(s, c.key)
        refresh()
      }
      field(c.key)[c.opts ? 'onchange' : 'oninput'] = change
    }
    for (const [id, , action] of lab.actions || [])
      op(id).onclick = () => {
        action(s)
        refresh()
      }
    if (lab.play)
      op('play').onclick = () => {
        stop()
        const start = performance.now(),
          duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1650
        op('play').disabled = true
        function frame(now) {
          if (!figure.isConnected) return
          const p = min(1, max(0, (now - start) / duration))
          draw(p)
          if (p < 1) anim = requestAnimationFrame(frame)
          else stop()
        }
        anim = requestAnimationFrame(frame)
      }
    op('reset').onclick = () => {
      s = defaults()
      refresh()
    }
    op('save').onclick = record
    op('hint').onclick = () => {
      reply.className = 'ph-reply'
      reply.textContent = view.q.hint
    }
    op('check').onclick = () => {
      const val = answer.value.normalize('NFKC').trim().replaceAll('−', '-').replaceAll('。', '.')
      const q = view.q
      reply.className = 'ph-reply'
      if (!val || !Number.isFinite(Number(val))) {
        reply.textContent = '请填写一个数值，单位已写在题目中。'
        return
      }
      if (abs(Number(val) - q.ans) > q.tol + 1e-9) {
        reply.textContent = '再核对一次。' + q.hint
        return
      }
      record()
      reply.classList.add('good')
      reply.textContent = '核对正确，读数已记录。' + q.reason
      if (!passed) {
        passed = true
        el.dispatchEvent(new CustomEvent('practical-complete', { bubbles: true, detail: { index } }))
      }
    }
    answer.onkeydown = (e) => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault()
        op('check').click()
      }
    }
    refresh()
  }
})()
