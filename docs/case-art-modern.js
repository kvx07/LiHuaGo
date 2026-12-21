'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    teal,
    fog,
    ice,
    blue,
    brick,
    plum,
    num,
    rep,
    p,
    l,
    r,
    t,
    label,
    dash,
    arrow,
    grid,
    curve,
    panel,
    bead,
    mark,
    span,
    start,
    end,
    ray,
    dim,
    ringAt,
    point,
    axes,
    graphDot,
    sine,
    focusBox,
  } = duetChem
  caseSeries('P08', ({ L, t: dt, dir }, b) => {
    const short = L / 4,
      unit = L / dt,
      first = short / dt,
      v = unit + first,
      period = L / v,
      lim = b ? 30 : 40
    const bound = b ? [9, 20] : [10, 28],
      motion = b ? '上' : '下',
      phase = b ? 0.25 : -0.25
    function frames(j, s) {
      const x = 52,
        y = 93,
        a = 38,
        w = 136,
        from = x + 1.25 * w,
        to = from + (b ? -34 : 34)
      return (
        grid(x, y - a, 272, 2 * a, 34, 19, '#d4e7e2') +
        arrow(x - 12, y, 346, y, edge, 1.65, 6) +
        arrow(x, 143, x, 33, edge, 1.65, 6) +
        end(41, 35, 'y/cm', edge, 13) +
        end(350, 113, 'x/m', edge, 13) +
        label(32, 60, '2', gray, 13) +
        label(28, 136, '−2', gray, 13) +
        label(34, 108, 'O', edge) +
        l(51, 16, 80, 16, teal, 2.7) +
        start(86, 21, '0 s', teal, 14) +
        l(161, 16, 195, 16, brick, 2.2, '6 4') +
        start(202, 21, dt + ' s', brick, 14) +
        rep(
          4,
          (i) =>
            label(x + 68 * (i + 1), 153, String(((i + 1) * L) / 2), edge, 14) +
            l(x + 68 * (i + 1), 131, x + 68 * (i + 1), 136, gray, 1.4)
        ) +
        sine(x, y, w * 2, a, w, 0, teal) +
        sine(x, y, w * 2, a, w, phase, brick, '6 4') +
        (j === 0 ? ray(x - 5, y, x - 5, y + (b ? -29 : 29), blue) + point(x, y, teal) : '') +
        (j === 0 && s > 1
          ? curve(
              (u) => [x + u, y - a * Math.sin(2 * Math.PI * (u / w + (b ? 0.06 : -0.06)))],
              0,
              66,
              blue,
              2.4,
              26,
              '3 3'
            ) + ray(b ? 109 : 54, 43, b ? 54 : 109, 43, blue)
          : '') +
        (j === 0 && s === 3
          ? graphDot(x, y - a * Math.sin(2 * Math.PI * (b ? 0.06 : -0.06)), blue) +
            dash(x + 34, y - a, x + 34, y - 49, teal) +
            point(x + 34 + (b ? -1 : 1) * w * 0.06, y - a, blue, 3.5) +
            label(298, 22, '向' + dir + '传', blue, 15)
          : '') +
        (j === 1
          ? mark(from, y - a, 10) +
            (s > 1 ? graphDot(to, y - a, brick) + ray(from, 37, to, 37, teal) : '') +
            (s === 3
              ? dash(from, y - a + 8, from, y + a, teal) +
                dash(to, y - a + 8, to, y + a, brick) +
                dim(from, y + a - 6, to, y + a - 6, blue, 4) +
                label(b ? 158 : 286, 50, short + ' m', teal, 14)
              : '')
          : '') +
        (j === 3 ? mark(x, y, 12) + label(149, 43, '观察 O 点', blue, 14) : '')
      )
    }
    function candidates(s) {
      const X = (t) => 33 + t * (b ? 8 : 6)
      return (
        label(
          179,
          26,
          s === 1 ? '两帧相隔 ' + dt + ' s' : 'v = (' + short + ' + ' + L + 'n) / ' + dt,
          edge,
          17
        ) +
        r(X(bound[0]), 61, X(bound[1]) - X(bound[0]), 45, fog) +
        arrow(24, 87, 338, 87, edge, 1.8, 6) +
        end(347, 111, 'v / (m·s⁻¹)', edge, 13) +
        rep(
          2,
          (i) => ringAt(X(bound[i]), 87, 4.2, teal) + label(X(bound[i]), 112, String(bound[i]), teal, 13)
        ) +
        (s === 1
          ? label(166, 53, '允许的波速', teal, 15) + label(178, 150, '不含两个端点', gray, 14)
          : rep(3, (i) => {
              const n = first + i * unit,
                x = X(n)
              return (
                point(x, 87, i === 1 ? teal : gray, 5) +
                label(x, 55, String(n), edge, 15) +
                dash(x, 61, x, 81, gray)
              )
            })) +
        (s === 3 ? mark(X(v), 87, 13) + label(175, 151, 'n = 1，v = ' + v + ' m/s', teal, 17) : '')
      )
    }
    return {
      name:
        '实线为初态，虚线为 ' +
        dt +
        ' s 后。实线从原点向右上升，两相邻波峰相距 ' +
        L +
        ' m。虚线在原点处为' +
        (b ? '波峰。' : '波谷。'),
      parts: [
        [
          '只看实线在 O 附近的斜率。题给零时刻 O 处质点正向' + motion + '运动。',
          '要让 O 点位移向' +
            motion +
            '变化，需要由' +
            (b ? '右边较高' : '左边较低') +
            '的邻近波形传来。蓝虚线表示极短时间后的位置。',
          '将初始波形向' + dir + '微移，恰好符合 O 的运动方向，故波向' + dir + '传播。',
        ],
        [
          '波峰到下一个同相波峰的距离是一个波长。按第一问判断的传播方向寻找虚线上的对应点。',
          '以实线峰为起点，沿传播方向找到最近的虚线峰。横向间隔是四分之一波长。',
          'λ = ' + L + ' m，最短平移距离 λ/4 = ' + short + ' m。仍可再加整数个波长。',
        ],
        [
          '两帧相隔 ' + dt + ' s，允许的波速严格介于 ' + bound[0] + ' 和 ' + bound[1] + ' m/s 之间。',
          '在第二问的最短距离上加 n 个完整波长，再除以时间。浅色区间不含两个端点。',
          '只留下 n = 1。实际平移 ' + (short + L) + ' m，波速为 ' + v + ' m/s。',
        ],
        [
          '把观察点固定在 O。原题的波速区间和改成“不超过 ' + lim + ' m/s”是两种不同的限制。',
          '由第三问算 T = λ/v = ' +
            period +
            ' s。横轴改成时间，指定时刻正好是 T/4，O 向' +
            motion +
            '到达端点。',
          '位移为 ' +
            (b ? '+' : '−') +
            '2 cm。若只限 v ≤ ' +
            lim +
            ' m/s，则 n = 0、1、2 都可取，对应 ' +
            [first, v, v + unit].join('、') +
            ' m/s。',
        ],
      ],
      draw(j, s) {
        if (j === 2) return candidates(s)
        if (s < 2 || j < 2) return frames(j, s)
        return (
          axes(46, 82, 332, 28, 't / s', 'y / cm', 60, 19, 120) +
          sine(46, 82, 240, b ? 38 : -38, 240) +
          graphDot(106, b ? 44 : 120, brick) +
          dash(106, b ? 44 : 120, 106, 82, brick) +
          label(106, b ? 100 : 72, String(period / 4), brick, 14) +
          label(286, b ? 110 : 103, String(period), teal, 14) +
          label(28, 49, '2', edge, 14) +
          label(23, 125, '−2', edge, 14) +
          label(217, 23, 'T = ' + period + ' s', teal, 16) +
          (s === 3
            ? dash(46, b ? 44 : 120, 106, b ? 44 : 120, brick) +
              curve(
                (u) => [46 + u, 82 + (b ? -38 : 38) * Math.sin((2 * Math.PI * u) / 240)],
                0,
                60,
                brick,
                3.1,
                32
              ) +
              label(178, 154, '放宽后　' + [first, v, v + unit].join('、') + ' m/s', brick, 15)
            : '')
        )
      },
    }
  })
  caseSeries('P09', ({ m, V, t: T }, b) => {
    const P = 100 + m * 2,
      stop = (300 * V) / 2,
      endP = num((P * T) / stop),
      work = P * (V - 2),
      du = b ? -168 : 360
    const turn = b ? '下' : '上',
      temp = b ? '冷却' : '加热'
    function cylinder(j) {
      const initial = 87,
        limit = 151 - 32 * V,
        base = j === 2 ? limit : initial
      return (
        r(29, base, 103, 151 - base, ice) +
        rep(17, (i) => {
          const u = i % 5,
            v = Math.floor(i / 5),
            dy = ((i * 7) % 11) / 26
          return bead(
            44 + u * 17 + (v % 2 ? 6 : -2) + ((i * 11) % 7),
            base + 6 + ((v + dy) * (143 - base)) / 4,
            3,
            'azure'
          )
        }) +
        p('M27 15V153H134V15', edge, 4) +
        panel(29, base - 9, 103, 10, 'slate') +
        (j === 2 || j === 3
          ? ''
          : panel(60, base - 34, 42, 25, 'sand') + label(81, base - 16, m + ' kg', ink, 13)) +
        rep(2, (i) => panel(27 + 92 * i, limit - (b ? 0 : 19), 15, 10, 'slate')) +
        dash(134, limit, 165, limit, brick) +
        dash(165, limit, 193, limit + (b ? 8 : 0), brick) +
        dash(134, initial, 165, initial, teal) +
        dash(165, initial, 193, initial - (b ? 6 : 0), teal) +
        ray(157, initial + (b ? 2 : -3), 157, limit, brick) +
        start(196, limit + (b ? 13 : 5), turn + '限位 ' + V.toFixed(1) + ' L', brick, 15) +
        start(196, initial + (b ? -1 : 5), '初态 2.0 L', teal, 15) +
        label(
          256,
          27,
          j === 0
            ? '上方大气压 p₀'
            : j === 1
              ? '初温 300 K'
              : j === 2
                ? '末温 ' + T + ' K'
                : j === 3
                  ? 'ΔU = ' + du + ' J'
                  : '缓慢' + temp,
          edge,
          16
        ) +
        (j === 0
          ? mark(81, 76, 27)
          : j === 1
            ? focusBox(20, limit - (b ? 3 : 22), 122, 24)
            : j === 2
              ? dash(41, initial, 119, initial, teal, 1.6) +
                p('M26 159H136', edge, 1.9) +
                rep(11, (i) => l(31 + i * 10, 159, 25 + i * 10, 166, gray, 1.6)) +
                label(233, 145, '缸底固定', edge, 15)
              : j === 3
                ? dash(41, limit, 119, limit, brick, 1.6) +
                  rep(8, (i) =>
                    l(
                      48 + i * 10,
                      Math.min(limit, initial) + 2,
                      43 + i * 10,
                      Math.max(limit, initial) - (b ? 2 : 10),
                      teal,
                      1.4
                    )
                  ) +
                  label(251, 145, '求气体对外做功', teal, 14)
                : '')
      )
    }
    return {
      name:
        '初态为 2.0 L、300 K。缓慢' +
        temp +
        '，活塞向' +
        turn +
        '移至 ' +
        V.toFixed(1) +
        ' L 的限位后，继续' +
        temp +
        '到 ' +
        T +
        ' K。',
      parts: [
        [
          '在碰到限位之前取活塞为研究对象。活塞质量 ' + m + ' kg，上方与大气相通。',
          '缓慢移动且无摩擦，可按平衡处理。下方气体向上推，外界大气和重力均向下。',
          'pS = p₀S + mg，所以 p 比 p₀ 大。限位接触前，向下的负载不变。',
        ],
        [
          '先看从 2.0 L 到 ' + V.toFixed(1) + ' L 的这段，初态为 300 K。',
          '由第一问，触及限位前压强不变。一定质量理想气体满足 V/T 不变。',
          '刚碰到限位时，温度为 300 × ' + V.toFixed(1) + ' ÷ 2 = ' + stop + ' K。',
        ],
        [
          '图示活塞接触限位后的位置，青色虚线标出初态。末温为 ' + T + ' K，温度单位使用开尔文。',
          '由第一问的平衡式算出压强为 ' +
            P +
            ' kPa。第二问得转折温度为 ' +
            stop +
            ' K。此后体积不变，p/T 不变。',
          '末压为 ' +
            P +
            ' × ' +
            T +
            ' ÷ ' +
            stop +
            ' = ' +
            endP +
            ' kPa，即 ' +
            num(endP / 100) +
            '×10⁵ Pa。',
        ],
        [
          '题给内能' +
            (b ? '减少 168' : '增加 360') +
            ' J。以气体对外做功为正。斜线表示活塞移动时扫过的体积。',
          '沿用第三问的两段过程。等容段不做功，等压段 W = pΔV = ' +
            P +
            ' × (' +
            num(V - 2) +
            ') = ' +
            work +
            ' J。',
          '用 Q = ΔU + W 得 ' +
            (du + work) +
            ' J。气体' +
            (b ? '放出' : '吸收') +
            Math.abs(du + work) +
            ' J 热量。',
        ],
      ],
      draw(j, s) {
        if (s < 2) return cylinder(j)
        if (j === 0)
          return (
            panel(30, 82, 140, 15, 'slate') +
            panel(85, 55, 42, 27, 'sand') +
            label(106, 73, m + ' kg', ink, 13) +
            ray(65, 30, 65, 80, brick) +
            label(37, 38, 'p₀S', brick, 15) +
            arrow(144, 80 - m, 144, 80, brick, 2.1, 5) +
            label(144, 70 - m, 'mg', brick, 15) +
            ray(98, 148 + m, 98, 98, teal) +
            label(122, 143, 'pS', teal, 16) +
            label(261, 60, 'pS = p₀S + mg', edge, 16) +
            (s === 3 ? l(194, 119, 328, 119, teal, 1.8) + label(260, 108, 'p = p₀ + mg/S', teal, 17) : '')
          )
        if (j === 1)
          return (
            axes(40, 134, 346, 17, 'T / K', 'V / L', 37.5, 18.125) +
            l(40, 134, 280, 18, teal, 2.5) +
            rep(2, (i) => {
              const x = 40 + (i ? stop : 300) * 0.5,
                y = 134 - (i ? V : 2) * 36.25
              return (
                dash(x, y, x, 134) +
                dash(40, y, x, y) +
                graphDot(x, y, i ? brick : teal) +
                t(21, y + 5, i ? V.toFixed(1) : '2.0', edge, 13, 'middle', 650) +
                label(x, 155, i && s === 2 ? '？' : String(i ? stop : 300), i ? brick : teal, 14)
              )
            }) +
            label(138, 38, 'V/T 不变', edge, 15) +
            (s === 3
              ? ray(190, 61.5, 40 + stop * 0.5, 134 - V * 36.25, brick) +
                mark(40 + stop * 0.5, 134 - V * 36.25, 8, brick)
              : '')
          )
        const x = (v) => 41 + 78 * v,
          y = (p) => 134 - p * 0.62
        return (
          axes(41, 134, 333, 16, 'V / L', 'p / kPa', 39, 31) +
          (j === 3
            ? r(x(Math.min(2, V)), y(P), Math.abs(x(2) - x(V)), 134 - y(P), b ? '#f6dfce' : '#cde9e1')
            : '') +
          ray(x(2), y(P), x(V), y(P), teal) +
          ray(x(V), y(P), x(V), y(endP), brick) +
          graphDot(x(2), y(P), teal) +
          dash(x(2), y(P), x(2), 134) +
          dash(x(V), y(P), x(V), 134) +
          label(x(2), 154, '2.0', teal, 14) +
          label(x(V), 154, V.toFixed(1), brick, 14) +
          label(20, y(P) + 5, String(P), teal, 14) +
          dash(41, y(P), x(Math.min(2, V)), y(P), teal) +
          (j === 2
            ? label(99, 111, '限位后等容', edge, 14) +
              (s === 3
                ? graphDot(x(V), y(endP), brick) +
                  label(x(V) + (b ? 82 : 38), y(endP) + 5, endP + ' kPa', brick, 14)
                : '')
            : label(100, 96, 'W = ' + work + ' J', edge, 14) +
              (s === 3
                ? rep(b ? 4 : 8, (i) => {
                    const z = x(Math.min(2, V)) + 9.75 * (i + 0.5)
                    return l(z, y(P) + 6, z, 131, b ? brick : teal, 1.35)
                  }) +
                  label(98, 122, 'ΔU = ' + du + ' J', edge, 14) +
                  label(254, 27, 'Q = ' + (du + work) + ' J', brick, 16)
                : ''))
        )
      },
    }
  })

  // 题给能级已按两位小数取近似值。先转成百分之一电子伏，所有差值都由同一组读数相减。
  caseSeries('P10', ({ n, f: work }) => {
    const E = [0, -1360, -340, -151, -85],
      W = Math.round(work * 100)
    const ev = (value) => (value / 100).toFixed(2).replace('-', '−')
    const line = n + '→2',
      photon = E[n] - E[2],
      K = photon - W,
      stop = E[n] - E[1] - W
    const lines = []
    for (let upper = 2; upper <= n; upper++)
      for (let lower = 1; lower < upper; lower++) lines.push([upper + '→' + lower, E[upper] - E[lower]])
    lines.sort((a, b) => b[1] - a[1])
    const pass = lines
      .filter(([, v]) => v >= W)
      .map(([word]) => word)
      .join('、')
    const y = (q) => [0, 147, 105, 68, 35][q] - (n === 3 ? (q - 1) * 10 : 0)
    const levels = (j) =>
      label(115, 18, '能量 / eV', ink, 14) +
      rep(n, (k) => {
        const q = k + 1,
          c = j === 1 && (q === 2 || q === n) ? teal : edge
        return (
          end(68, y(q) + 5, ev(E[q]), c, 14) +
          l(74, y(q), 152, y(q), c, 2.1) +
          start(158, y(q) + 5, 'n=' + q, c, 14)
        )
      }) +
      (j === 3 ? '' : ray(111, y(n) + 1, 111, y(2) - 2, brick)) +
      (j === 1 ? focusBox(12, y(n) - 13, 184, y(2) - y(n) + 26, teal) : '')
    const photons = (x, y, d, m, c = n === 4 ? blue : brick) =>
      rep(
        m,
        (i) =>
          sine(x, y + i * d, 38, 4, (19 * 255) / photon, 0, c) +
          arrow(x + 38, y + i * d, x + 50, y + i * d, c, 2, 6)
      )
    const cathode = (x, y) =>
      panel(x, y, 14, 82, 'slate') +
      r(x + 1, y + 3, 3, 76, '#ffc565') +
      panel(x - 10, y + 80, 35, 10, 'slate')
    function tubeView(j) {
      const all = j === 3
      return (
        label(273, 21, all ? '移去滤光片' : line + ' 滤光片', edge, 15) +
        (all
          ? rep(3, (i) => sine(211, 52 + 22 * i, 82, 4, 12 + 9 * i, 0, [plum, blue, brick][i]))
          : panel(221, 34, 13, 78, 'azure') + r(224, 39, 4, 65, ice) + photons(242, 52, 22, 3)) +
        cathode(298, 33) +
        label(272, 157, 'W₀ = ' + ev(W) + ' eV', brick, 15) +
        (j === 2 ? focusBox(285, 29, 49, 99) + dash(313, 129, 313, 135, brick) : '')
      )
    }
    function select(s) {
      const X = (v) => 69 + v * 0.153,
        d = n === 4 ? 22.5 : 35
      return (
        label(185, 19, '谱线能量 / eV', edge, 14) +
        rep(lines.length, (i) => {
          const [word, v] = lines[i],
            yy = (n === 4 ? 32 : 42) + i * d,
            c = v >= W ? teal : gray
          return (
            end(56, yy + 5, word, c, 14) +
            r(69, yy - 5, X(v) - 69, 10, v >= W ? '#61bbb0' : '#c0ced0') +
            (s === 3 && v > W ? r(X(W), yy - 5, X(v) - X(W), 10, i === 0 ? '#db8952' : '#6ab3d3') : '') +
            start(Math.max(X(v) + 8, 138), yy + 5, ev(v), edge, 14) +
            (s === 3 ? label(335, yy + 5, v >= W ? '可' : '否', v >= W ? teal : brick, 14) : '')
          )
        }) +
        dash(X(W), 20, X(W), 151, brick) +
        label(X(W) - 4, 165, 'W₀ = ' + ev(W), brick, 13) +
        (s === 3 ? label(248, 164, '反压 ' + ev(stop) + ' V', teal, 15) : '')
      )
    }
    return {
      name:
        '氢原子从 n = ' +
        n +
        ' 向低能级跃迁。各能级从低到高为 ' +
        E.slice(1, n + 1)
          .map(ev)
          .join('、') +
        ' eV，纵向间隔未按比例。先选 ' +
        line +
        ' 照射阴极。',
      parts: [
        [
          '保持频率和照射时间不变，只改变入射光的光子通量。波纹间距表示同频。',
          '在模型中，每条波纹代表一个光子。同频时，每个光子的能量都是 hν。',
          '单位时间照到阴极上的光子数从 N 变为 N/2。单个光子的能量和金属逸出功均不变，光功率也随之减半。',
        ],
        [
          '从箭头的起点和终点读取两条能级的带符号数值。纵向间隔未按比例。',
          '发射的光子带走能量。用初态的能量减去末态的能量，注意两级能量都小于零。',
          'Eγ = ' + ev(E[n]) + ' − (' + ev(E[2]) + ') = ' + ev(photon) + ' eV。',
        ],
        [
          '仍保留滤光片，只用 ' + line + ' 这一条谱线。金属阴极的逸出功为 ' + ev(W) + ' eV。',
          '把第二问所得光子能量分成克服逸出功和最大初动能两段。反向电场恰好抵消最大初动能时，eUₛ = Kₘ。',
          'Kₘ = ' + ev(photon) + ' − ' + ev(W) + ' = ' + ev(K) + ' eV，故遏止电压大小为 ' + ev(K) + ' V。',
        ],
        [
          '移去滤光片。逐一考虑所有可能的直接跃迁和途经中间能级的跃迁，阴极材料不变。',
          '逐对作能级差，按能量降序排列。竖虚线是第三问中的逸出功，最长一段决定所需的反向电压。',
          '越过虚线的长度表示最大初动能。能出射光电子的跃迁为 ' +
            pass +
            '。最大初动能为 ' +
            ev(stop + W) +
            ' − ' +
            ev(W) +
            ' = ' +
            ev(stop) +
            ' eV，最小反压为 ' +
            ev(stop) +
            ' V。',
        ],
      ],
      draw(j, s) {
        if (j === 0)
          return (
            rep(2, (i) => {
              const x = 25 + 170 * i
              return (
                label(x + 63, 23, i ? '通量减半后' : line + ' 原通量', edge, 15) +
                (s === 1
                  ? photons(x + 8, 79, 0, 1) + label(x + 50, 148, i ? '光子通量 Φ/2' : '光子通量 Φ', teal, 15)
                  : photons(x + 8, i ? 69 : 47, 22, i ? 2 : 4)) +
                cathode(x + 79, 39) +
                (s === 3
                  ? rep(i ? 2 : 4, (k) => panel(x + 108, 91 - 18 * k, 16, 16, 'ochre')) +
                    label(x + 116, 125, i ? 'P/2' : 'P', teal, 14)
                  : '') +
                (s > 1 ? label(x + 48, 139, i ? 'N/2 个' : 'N 个', blue, 15) : '')
              )
            }) +
            dash(174, 31, 174, s === 3 ? 143 : 65) +
            (s === 3 ? '' : dash(174, 100, 174, 143)) +
            (s === 3 ? label(179, 163, '每秒光子数减半', brick, 14) : label(174, 89, '同频', brick, 15))
          )
        if (j === 1 && s > 1)
          return (
            levels(j) +
            label(271, 47, '高能级 − 低能级', edge, 15) +
            label(271, 83, ev(E[n]) + ' − (' + ev(E[2]) + ')', teal, 15) +
            (s === 3
              ? point(111, y(n), brick) +
                point(111, y(2), brick) +
                photons(244, 144, 0, 1) +
                label(269, 121, ev(photon) + ' eV', brick, 18)
              : '')
          )
        if (j === 2 && s > 1) {
          const u = 31 + (291 * W) / photon
          return (
            span(31, 322, 42, 'Eγ = ' + ev(photon) + ' eV', edge, -12) +
            panel(31, 61, u - 31, 25, 'jade') +
            panel(u, 61, 322 - u, 25, 'clay') +
            label((31 + u) / 2, 110, 'W₀ = ' + ev(W) + ' eV', edge, 15) +
            label((322 + u) / 2, 110, 'Kₘ', brick, 16) +
            (s === 3
              ? dash(u, 86, u, 142, brick) +
                dim(u, 131, 322, 131, brick, 5) +
                label(178, 149, 'Uₛ = ' + ev(K) + ' V', teal, 17)
              : label(178, 149, 'Kₘ = eUₛ', teal, 17))
          )
        }
        if (j === 3 && s > 1) return select(s)
        return levels(j) + tubeView(j)
      },
    }
  })
})()
