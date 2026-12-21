'use strict'
;(() => {
  const {
    edge,
    gray,
    ivory,
    teal,
    mint,
    ice,
    blue,
    sea,
    brick,
    peach,
    sun,
    num,
    rep,
    p,
    l,
    ellipse,
    f,
    r,
    t,
    label,
    dash,
    curve,
    arc,
    panel,
    shelf,
    cart,
    crate,
    belt,
    sky,
    globe,
    orbiter,
    bead,
    mark,
    span,
    rise,
    start,
    ray,
    ringAt,
    point,
    platform,
    axes,
    bay,
    road,
    graphDot,
    focusBox,
  } = duetChem

  // 用带面和物块两条速度线围出的面积追踪相对滑动，越过带端后不再延长实线。
  caseSeries('P01', ({ v, u, L }, b) => {
    const a = b ? -2 : 2,
      tc = (u - v) / a,
      xc = ((u + v) * tc) / 2
    const out = b ? Math.sqrt(v * v + 2 * a * L) : u,
      dt = b ? (out - v) / a : tc + (L - xc) / u
    const slide = Math.abs((b ? L : xc) - u * Math.min(tc, dt))
    function conveyor(j) {
      return (
        bay(137, true) +
        belt(38, 101, 322, 29) +
        crate(49, 101, 43, 32, 'sand') +
        (v ? ray(50, 56, 50 + v * 17, 56, brick) : point(49, 55, brick)) +
        label(b ? 104 : 63, 38, b ? 'v₀ = 7 m/s' : 'v₀ = 0', brick, 15) +
        ray(227, 67, 227 + u * 17, 67) +
        label(264, 49, 'u = ' + u + ' m/s', teal, 15) +
        (j === 0
          ? mark(51, 101, 16) +
            label(156, 88, '初接触', edge) +
            label(186, 157, 'μ = 0.20　m = 2 kg', edge, 15)
          : j === 2
            ? span(38, 322, 141, '临界长度？', brick, 21) + focusBox(297, 91, 48, 48)
            : span(38, 322, 141, '实际带长 ' + L + ' m', edge, 21) +
              (j === 3 ? mark(322, 101, 17) + label(326, 69, '出口', brick) : ''))
      )
    }
    function speedPlot(j, s) {
      const X = (t) => 42 + 83 * t,
        Y = (w) => 137 - 13 * w
      const last = j === 3 ? dt : tc,
        kink = Math.min(last, tc)
      const right = X(last),
        mid = X(kink),
        top = Y(u),
        bottom = Y(v)
      const block = 'M42 ' + bottom + 'L' + mid + ' ' + Y(j === 3 ? out : u) + (last > tc ? 'H' + right : '')
      const area = () =>
        rep(9, (i) => {
          const frac = (i + 0.5) / 9,
            x = X(kink * frac)
          return l(x, top, x, Y(v + (out - v) * frac), '#c46937', 1.4)
        })
      return (
        axes(42, 137, 341, 14, 't / s', 'v / (m·s⁻¹)', 41.5, 13) +
        (j === 2 ? f(block + 'V137H42Z', '#d0eee3') : '') +
        (j === 3 ? f('M42 ' + bottom + 'L' + mid + ' ' + Y(out) + 'V' + top + 'H42Z', '#fbe0c5') : '') +
        (s === 3 && j === 3 ? area() : '') +
        (s === 3 && j === 2
          ? dash(42, Y((v + u) / 2), mid, Y((v + u) / 2), blue, 1.9) +
            start(215, Y((v + u) / 2) + 2, '平均 ' + (v + u) / 2 + ' m/s', blue, 14)
          : '') +
        l(42, top, 311, top, teal, 2.2, '6 4') +
        p(block, brick, 2.8) +
        (s === 3 && j === 1 ? mark(mid, top, 10, teal) : '') +
        label(27, top + 5, String(u), teal) +
        label(303, j === 2 && s === 3 && b ? top + 18 : top - 9, '带面', teal) +
        (v ? label(27, bottom + 5, String(v), brick) : '') +
        point(42, bottom, brick) +
        dash(mid, j === 3 ? Y(out) : top, mid, 137, gray) +
        graphDot(mid, j === 3 ? Y(out) : top, brick) +
        label(mid, 157, j === 1 && s === 2 ? 't' : String(kink), edge) +
        (j === 3 && !b
          ? dash(right, top, right, 137, gray) + label(right, 157, '3', edge) + point(right, top, teal)
          : '') +
        (j === 3 && b ? dash(42, Y(out), mid, Y(out), brick) + label(27, Y(out) + 5, '5', brick) : '') +
        label(
          228,
          31,
          j === 1
            ? s === 3
              ? 't = ' + tc + ' s'
              : b
                ? '7 − 2t = 3'
                : '2t = 4'
            : j === 2
              ? s === 3
                ? '临界 ' + xc + ' m'
                : '斜线下的面积'
              : s === 3
                ? 'Q = 4 × ' + slide + ' = ' + 4 * slide + ' J'
                : '两线间的面积',
          j === 3 ? brick : teal,
          16
        )
      )
    }
    return {
      name: '传送带向右匀速运行。' + (b ? '滑块向右滑入，初速比带速大。' : '从左端把静止的物块放上传送带。'),
      parts: [
        [
          '从地面看，物块初速度为 ' + v + ' m/s，带速为 ' + u + ' m/s。先比较这两个量。',
          b
            ? '物块相对带向右滑动，滑动摩擦力阻碍相对滑动，指向左。'
            : '物块相对带向左滑动，滑动摩擦力阻碍相对滑动，指向右。',
          '竖直方向平衡，支持力为 20 N。摩擦力为 0.20 × 20 = 4 N，向' + (b ? '左。' : '右。'),
        ],
        [
          '先把带看作足够长。起始速度与目标速度用同一标尺画出。',
          '承接第一问，a = ' + a + ' m/s²。物块速度线与带速线的交点对应首次同速。',
          '令物块速度等于 ' + u + ' m/s，解得 ' + tc + ' s。这一步还未检查是否到达带端。',
        ],
        [
          '要比较的是从左端到首次共速位置的距离，先把实际带长放在一旁。',
          '用第二问的共速时刻作右边界，读物块速度线下方的面积。',
          '临界距离为 (' + v + ' + ' + u + ') × ' + tc + ' ÷ 2 = ' + xc + ' m，实际带长为 ' + L + ' m。',
        ],
        [
          '回到实际带长 ' + L + ' m。用第三问的临界距离决定速度图应截到哪里。',
          b
            ? '实际长度不足 10 m。由 v² = 7² − 4 × 6 得出口速率 5 m/s，运动 1 s。'
            : '前 4 m 加速用 2 s，余下 4 m 匀速用 1 s，出口速率 4 m/s。',
          '实际用时 ' + dt + ' s。两线间面积为相对滑动距离 ' + slide + ' m，摩擦生热 ' + 4 * slide + ' J。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || (s === 1 && j !== 1)) return conveyor(j)
        if (j === 0 && s === 3)
          return (
            point(87, 84, edge, 3.2) +
            ray(87, 84, 87, 29, teal) +
            ray(87, 84, 87, 139, blue) +
            ray(87, 84, 87 + (b ? -1 : 1) * 11, 84, brick) +
            label(86, 20, 'N', teal, 16) +
            label(87, 160, 'mg', blue, 16) +
            label(b ? 57 : 117, 89, 'f', brick, 16) +
            label(246, 40, 'N = mg = 20 N', teal, 16) +
            label(245, 78, 'f = 0.20 × 20', edge, 16) +
            label(246, 114, '4 N，向' + (b ? '左' : '右'), brick, 18) +
            label(246, 149, '物块受力', edge, 14)
          )
        if (j === 0)
          return (
            platform(62, 124, 306) +
            crate(182, 124, 69, 49, 'sand') +
            ray(182, 67, 182 + (b ? 93 : -93), 67, blue) +
            label(180, 43, '相对带面 ' + (b ? '+4' : '−4') + ' m/s', blue, 15) +
            ray(182, 100, 182 + (b ? -104 : 104), 100, brick) +
            label(b ? 62 : 306, 105, 'f', brick, 19) +
            label(180, 160, '摩擦力与相对滑动方向相反', teal, 15)
          )
        if (s === 1)
          return (
            rep(2, (i) => {
              const y = 48 + i * 73,
                w = i ? u : v,
                c = i ? teal : brick
              return (
                label(42, y + 5, i ? '带面' : '物块', edge, 16) +
                (w ? ray(92, y, 92 + w * 27, y, c) : point(92, y, c)) +
                start(106 + w * 27, y + 5, w + ' m/s', c, 15)
              )
            }) + dash(92, 24, 92, 148)
          )
        return speedPlot(j, s)
      },
    }
  })
  caseSeries('P02', ({ m, M, d, u }, b) => {
    const a = b ? 4 : 3,
      mu = b ? 0.2 : 0.16,
      before = Math.sqrt(100 - 2 * a * d),
      w = (m * before + M * u) / (m + M)
    const impulse = num(M * (w - u)),
      initial = (m * before ** 2 + M * u ** 2) / 2,
      after = ((m + M) * w ** 2) / 2
    const lost = +(initial - after).toFixed(1),
      distance = +((w * w) / (20 * mu)).toFixed(1)
    const car = (x, y, k = 'A') => cart(x, y, k === 'A' ? 'jade' : 'clay', k, 1.11)
    function brake(j) {
      const contact = 65 + d * 16,
        startB = contact + 66 + (b ? 32 : 0)
      return (
        road(117) +
        car(65, 117) +
        car(startB, 117, 'B') +
        ray(35, 48, 145, 48, teal) +
        label(71, 34, '10 m/s', teal, 16) +
        label(64, 152, m + ' kg', edge, 15) +
        label(startB, 152, M + ' kg', edge, 15) +
        (u ? ray(startB + 11, 53, startB - 11, 53, brick) : point(startB, 53, brick)) +
        label(startB, 35, u ? '2 m/s' : '静止', brick, 16) +
        (j === 0
          ? focusBox(contact - 34, 68, b ? 167 : 134, 54) + label(contact, 22, '碰撞极短', brick)
          : j === 1
            ? label(152, 76, 'a = −' + a + ' m/s²', edge, 14) + span(65, contact, 127, d + ' m', teal, 36)
            : j === 2
              ? mark(startB, 96, 30) + label(151, 72, '只看 B', brick)
              : span(65, contact, 65, '刹车 ' + d + ' m', edge, 16)) +
        dash(contact, 79, contact, 118, gray)
      )
    }
    function weightTags(x, y) {
      return (
        rep(m, (i) => panel(x - m * 7 + i * 14, y, 12, 11, 'jade')) +
        rep(M, (i) => panel(x + 66 - M * 7 + i * 14, y, 12, 11, 'clay'))
      )
    }
    function joined() {
      return (
        road(104) +
        car(90, 104) +
        car(156, 104, 'B') +
        weightTags(90, 43) +
        ray(121, 36, 212, 36) +
        label(165, 21, '共同速度 w', teal, 16) +
        label(260, 84, 'μ = ' + mu, edge, 16) +
        span(123, 320, 134, '滑到停止', brick, 22)
      )
    }
    return {
      name:
        '小车 A 向右刹车，' +
        (b ? '与向左运动的 B 迎面相撞。' : '与静止的 B 相撞。') +
        '图中虚线示意 A 的碰前位置。',
      parts: [
        [
          '把刹车、短暂的碰撞和黏合后的滑行分开。题中“忽略外力冲量”对应哪一段？',
          '沿碰撞前后的同一条水平轴记录两车动量。把两车一起圈入研究系统。',
          '短暂碰撞中系统水平动量近似守恒。刹车和滑行另有外力，黏合也不保证机械能守恒。',
        ],
        [
          '只看 A 在碰撞前向右走的 ' + d + ' m，速度沿正向，加速度与它反向。',
          '第一问已把刹车与碰撞分开。用 v² = v₀² + 2ax，先检查结果是否大于零。',
          'v² = 100 − 2 × ' +
            a +
            ' × ' +
            d +
            ' = ' +
            before ** 2 +
            '，因此 A 以 ' +
            before +
            ' m/s 向右撞上 B。',
        ],
        [
          '研究 B 从碰前到碰后的动量变化。向右为正，B 的初速度是 ' + u + ' m/s。',
          '接第二问，用两车总动量除以总质量，求出共同速度 ' + w + ' m/s。',
          '对 B 用冲量等于动量变化。J = ' +
            M +
            ' × (' +
            w +
            (b ? ' + 2' : ' − 0') +
            ') = ' +
            impulse +
            ' N·s，向右。',
        ],
        [
          '上方每格为 1 kg。将碰撞和碰后滑行分开。滑行段的初速度来自第三问，摩擦因数为 ' + mu + '。',
          '碰前总动能 ' +
            initial +
            ' J，黏合后剩 ' +
            Number(after.toFixed(1)) +
            ' J，差值 ' +
            lost +
            ' J 用于形变、发热等。',
          '剩余动能全由滑动摩擦消耗，令 μ(m + M)gx 等于碰后动能，得 x = ' + distance + ' m。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || (s === 1 && j < 3)) return brake(j)
        if (s === 1) return joined()
        if (j === 0)
          return (
            platform(20, 111, 336) +
            car(143, 111) +
            car(209, 111, 'B') +
            focusBox(99, 56, 154, 59, teal) +
            (s === 3
              ? weightTags(143, 37) +
                ray(258, 79, 318, 79, teal) +
                label(287, 67, 'w', teal, 16) +
                label(175, 23, '碰后总质量 ' + (m + M) + ' kg　每格 1 kg', edge, 15)
              : ray(101, 43, 101 + before * 10, 43) +
                (b ? ray(231, 43, 211, 43, brick) : point(210, 43, brick)) +
                label(175, 23, '碰前将 A、B 圈入同一系统', edge, 15)) +
            label(182, 151, s === 3 ? '碰撞前后　总动量不变' : '外力冲量可忽略', s === 3 ? brick : teal, 16)
          )
        if (j === 1)
          return (
            axes(44, 135, 334, 16, 'x / m', 'v² / (m²·s⁻²)', 27, 21) +
            l(44, 30, 44 + d * 27, 135 - before ** 2 * 1.05, teal, 2.8) +
            label(24, 36, '100', edge) +
            dash(44 + d * 27, 135 - before ** 2 * 1.05, 44 + d * 27, 135) +
            label(44 + d * 27, 156, String(d), edge, 15) +
            graphDot(44 + d * 27, 135 - before ** 2 * 1.05, brick) +
            label(238, 35, '斜率 −' + a * 2, edge, 15) +
            (s === 3
              ? dash(44, 135 - before ** 2 * 1.05, 44 + d * 27, 135 - before ** 2 * 1.05, brick) +
                label(27, 140 - before ** 2 * 1.05, String(before ** 2), brick, 15) +
                label(137, 121, 'v = ' + before + ' m/s', brick, 16)
              : '')
          )
        if (j === 2)
          return (
            dash(109, 18, 109, 135) +
            label(35, 45, '碰前 B', edge, 15) +
            label(35, 112, '碰后 B', edge, 15) +
            (u
              ? ray(109, 39, 109 + u * 21, 39, brick) + label(88, 20, '−2 m/s', brick, 14)
              : point(109, 39, brick) + label(111, 29, '0', brick, 16)) +
            ray(109, 104, 109 + w * 21, 104) +
            start(122 + w * 21, 109, w + ' m/s', teal) +
            span(109 + u * 21, 109 + w * 21, 71, 'Δv', edge, -9) +
            label(243, 31, m + ' × ' + before + (b ? ' − 2' : ' + 0') + ' = ' + (m + M) + 'w', edge, 15) +
            (s === 3
              ? dash(109 + u * 21, 45, 109 + u * 21, 67, brick) +
                dash(109 + w * 21, 76, 109 + w * 21, 101, teal) +
                ray(109 + u * 21, 126, 109 + w * 21, 126, brick) +
                label(180, 155, 'J = ' + impulse + ' N·s，向右', brick, 17)
              : '')
          )
        const h = Number(after.toFixed(1)),
          ratio = 286 / initial
        return (
          label(175, 24, '碰前动能 ' + initial + ' J', edge, 16) +
          panel(37, 38, 286, 26, 'slate') +
          panel(37, 38, h * ratio, 26, 'jade') +
          span(37, 37 + h * ratio, 77, '剩 ' + h + ' J', teal, 18) +
          span(37 + h * ratio, 323, 77, '损失 ' + lost + ' J', brick, 18) +
          (s === 3
            ? ray(66, 114, 66 + distance * 47, 114, teal) +
              label(181, 151, 'μ(m + M)gx = ' + h + ' J　→　' + distance + ' m', brick, 15)
            : '')
        )
      },
    }
  })

  caseSeries('P03', ({ r: R, h, x: H }, b) => {
    const fall = num(h - 2 * R),
      speed = Math.sqrt(20 * fall),
      N = num(0.2 * (speed ** 2 / R - 10))
    const changed = b ? 4 : 2.4,
      crit = 2.5 * R,
      flight = Math.sqrt(H / 5),
      range = num(speed * flight)
    // 半圆只在 BC 的右侧。顶点切线向左，离轨后的抛物线另画，以免与入口坡道混作一条路。
    function trackView(j) {
      const k = 124 / Math.max(h, h + H - 2 * R),
        Y = 146 - (H - 2 * R) * k,
        T = Y - 2 * R * k,
        A = Y - h * k
      const path = 'M56 ' + A + 'C98 ' + (A + (Y - A) * 0.34) + ' 98 ' + Y + ' 205 ' + Y
      // 在同一段单调坡道上反求新释放点，使其到 B 的高度与变式相符。
      function secondStart() {
        const y = Y - changed * k
        let lo = 0,
          hi = 1
        for (let i = 0; i < 18; i++) {
          const t = (lo + hi) / 2,
            u = 1 - t
          const v = A + (Y - A) * (3 * u * u * t * 0.34 + 3 * u * t * t + t * t * t)
          if (v < y) lo = t
          else hi = t
        }
        const t = (lo + hi) / 2,
          u = 1 - t
        const x = 56 * u ** 3 + 3 * 98 * u * t + 205 * t ** 3
        return (
          p('M' + x + ' ' + y + 'H43V' + (b ? 74 : 65), brick, 1.55, 'none', '4 3') +
          point(x, y, brick, 4.3) +
          label(54, b ? 91 : 82, '改放 ' + changed + ' m', brick, 15)
        )
      }
      return (
        bay(146, true) +
        shelf(0, 146, 360, 8, 'slate') +
        p(path, edge, 6) +
        p(path, mint, 2.5) +
        arc(205, Y - R * k, R * k, 90, -90, edge, 6) +
        arc(205, Y - R * k, R * k, 90, -90, sea, 2.5) +
        bead(56, A - 7, 7, 'ochre') +
        label(34, A + 4, 'A', edge, 15) +
        point(205, Y, teal) +
        label(187, Y + 21, 'B', teal, 15) +
        point(205, T, brick) +
        label(184, T - 10, 'C', brick, 15) +
        (j === 0
          ? mark(205, T, 13) +
            dash(205, T, 205, Y - R * k, gray) +
            point(205, Y - R * k, edge) +
            label(190, Y - R * k + 5, 'O', edge, 15) +
            label(294, 76, 'R = ' + R + ' m', edge, 15)
          : j === 1
            ? dash(56, A, 160, A, teal) +
              dash(48, Y, 182, Y) +
              rise(45, A, Y, '', teal) +
              label(75, (A + Y) / 2 + 17, h + ' m', teal, 14) +
              rise(265, T, Y, '2R', blue, 9)
            : j === 2
              ? mark(205, T, 12) +
                label(296, 61, 'm = 0.20 kg', edge, 14) +
                label(296, 87, 'R = ' + R + ' m', teal)
              : rise(287, T, 146, H + ' m', edge, 10) +
                label(120, 26, 'h = ' + h + ' m', teal) +
                label(b ? 48 : 90, b ? 132 : 109, 'R = ' + R + ' m', edge)) +
        (j === 3 ? ray(205, T, 151, T, brick) + secondStart() : '')
      )
    }
    function radial(j, s) {
      const size = j === 0 ? 43 : 28 * N,
        cy = 37 + R * 61
      return (
        arc(90, cy, cy - 25, -90, -42, edge, 5) +
        bead(90, 37, 11, 'ochre') +
        dash(90, 51, 90, cy, gray) +
        point(90, cy, edge) +
        label(67, cy + 7, 'O', edge, 15) +
        ray(79, 43, 79, 43 + (j === 0 ? 48 : 56), teal) +
        ray(101, 43, 101, 43 + size, brick) +
        label(58, 78, 'mg', teal, 15) +
        label(119, 73, 'N', brick, 16) +
        label(89, 19, 'C', edge, 14) +
        label(259, j === 0 ? 38 : 46, 'R = ' + R + ' m', edge, 16) +
        (j === 0 ? label(258, 61, '箭头仅示方向', gray, 13) : '') +
        label(257, 86, j === 0 ? '径向向下' : 'v = ' + speed + ' m/s', teal, 16) +
        (j === 2 ? label(249, 117, 'N = m(v²/R − g)', edge, 15) : '') +
        (s === 3
          ? (j === 0
              ? ringAt(90, cy, 6, teal) +
                l(180, 120, 318, 120, teal, 2) +
                label(248, 114, '指向圆心为正', teal, 14)
              : r(17, 146, 40, 8, teal) + r(57, 146, 20 * N, 8, brick)) +
            label(223, 154, j === 0 ? 'mg + N = mv²/R' : 'N = ' + N + ' N > 0', brick, 17)
          : '')
      )
    }
    return {
      name: '从 A 静止下滑，过最低点 B，沿半圆内侧升到轨道末端 C。h 从 B 量，C 的高度从地面量。',
      parts: [
        [
          '取刚到 C、尚与轨道接触的瞬间。先把 C 与圆心 O 连起来。',
          '从 C 指向 O 为正。重力和支持力均沿这个方向，箭头只标方向。',
          '把已画出的两个力相加，mg + N = mv²/R。向心力是它们的合力。',
        ],
        [
          'A 比 B 高 ' + h + ' m，C 比 B 高两个半径。能量计算要用 A 和 C 的高度差。',
          '沿第一问所取的轨道，支持力始终垂直于速度。重力做功等于动能增量。',
          '净下降 ' + fall + ' m，由 v² = 2g × ' + fall + ' 得到 v = ' + speed + ' m/s。',
        ],
        [
          '小球刚到 C 点时，取质量 0.20 kg，轨道半径为 ' + R + ' m。',
          '把第二问的速度代回第一问的径向方程。扣掉重力贡献，得到轨道支持力。',
          '蓝绿色段为重力 2 N，红段为支持力 ' + N + ' N。顶点处支持力最小且仍为正，能保持接触。',
        ],
        [
          '先求原高度下的落点，再看高出 B 点 ' + changed + ' m 的红色释放点。两次不能共用同一个顶点速率。',
          '第三问保证原来能到 C。水平向左飞出，落差 ' +
            H +
            ' m 对应 ' +
            flight +
            ' s，水平距离 ' +
            range +
            ' m。',
          '令顶点 N = 0，再联立能量关系，得临界高度 2.5R = ' +
            crit +
            ' m。' +
            (b ? '新高度恰好达到临界值，仍能平抛。' : '新高度偏低，小球会提前离轨。'),
        ],
      ],
      draw(j, s) {
        if (s < 2) return trackView(j)
        if (j === 0 || j === 2) return radial(j, s)
        if (j === 1) {
          const y = 128 - (100 * 2 * R) / h
          return (
            l(35, 28, 135, 28, teal, 2.5) +
            bead(85, 20, 8, 'ochre') +
            label(20, 31, 'A', edge, 15) +
            l(35, 128, 313, 128, edge, 2.5) +
            label(20, 131, 'B', edge, 15) +
            l(214, y, 307, y, blue, 2.5) +
            label(326, y + 5, 'C', blue, 15) +
            dash(135, 28, 261, 28) +
            dash(100, y, 214, y) +
            rise(51, 28, 128, h + ' m', edge, 11) +
            rise(151, 28, y, fall + ' m', brick, 11) +
            rise(269, y, 128, '2R', blue, 10) +
            (s === 3 ? bead(261, y - 7, 7, 'ochre') + ray(250, y - 7, 207, y - 7, brick) : '') +
            label(
              181,
              159,
              s === 3 ? 'v² = ' + speed ** 2 + '　→　v = ' + speed + ' m/s' : 'mg(h − 2R) = mv²/2',
              teal,
              16
            )
          )
        }
        const k = 96 / H,
          x = 215 - range * k
        return (
          bay(132) +
          platform(10, 132, 350) +
          curve((t) => [215 - k * speed * t, 36 + k * 5 * t * t], 0, flight, teal, 2.8) +
          bead(215, 36, 8, 'ochre') +
          ray(204, 36, 131, 36, brick) +
          label(172, 23, speed + ' m/s', brick, 15) +
          label(232, 29, 'C', edge) +
          dash(215, 42, 215, 132, gray) +
          point(x, 132, teal) +
          rise(227, 36, 132, H + ' m', edge) +
          span(x, 215, 147, range + ' m', teal, 18) +
          (s === 3
            ? label(308, 30, '临界高度', brick, 14) +
              label(308, 58, crit + ' m', edge, 17) +
              r(281, 71, 61, 7, teal) +
              r(281, 88, (61 * changed) / crit, 7, brick) +
              dash(342, 67, 342, 100, gray) +
              label(307, 117, '改为 ' + changed + ' m', edge, 14) +
              label(306, 162, b ? '恰好贴轨' : '提前离轨', brick, 14) +
              label(63, 24, '原高度', teal, 14)
            : '')
        )
      },
    }
  })
  // 以中心天体为焦点，近远点半径决定椭圆半长轴和半短轴，环形轨道保持同一比例。
  caseSeries('P04', ({ r: R, v, k }, b) => {
    const mass = b ? 100 : 200,
      high = v / Math.sqrt(k),
      ratio = k * Math.sqrt(k)
    const GM = num((v * v * R) / 100),
      work = num((mass * (v * v - high * high)) / 2000)
    function orbits(j, s) {
      const x = 100,
        y = 87,
        outer = 74,
        inner = outer / k,
        major = (inner + outer) / 2,
        minor = Math.sqrt(inner * outer)
      return (
        sky(360, 174) +
        ringAt(x, y, outer, '#84bcd4') +
        ringAt(x, y, inner, mint) +
        (j === 2 ? '' : ellipse(x + major - inner, y, major, minor, 'none', peach)) +
        globe(x, y, Math.min(inner * 0.58, 10)) +
        point(x - inner, y, mint, 3.6) +
        point(x + outer, y, peach, 3.6) +
        (j === 3 ? orbiter(174, 87, 0.55, 90) : j === 2 ? '' : orbiter(x - inner, 87, b ? 0.32 : 0.44, -90)) +
        (j === 0
          ? mark(x - inner, y, 10, sun) + ray(x - inner, 76, x - inner, 38, mint)
          : j === 2
            ? l(x, y, x, 13, ivory, 1.7) +
              t(125, 35, k + 'r', ice, 15) +
              l(x, y, x + inner, y, mint, 2.2) +
              point(x + inner, y, mint, 3.6) +
              (s > 1 ? arc(x, y, outer, -10, 46, sun, 3.8) + arc(x, y, inner, -10, 46, ivory, 2.6) : '')
            : '') +
        t(266, 34, j === 2 ? '两个圆轨道' : '近点 r，远点 ' + k + 'r', ice, 16) +
        t(
          264,
          67,
          j === 3
            ? '质量 ' + mass + ' kg'
            : j === 2
              ? s > 1
                ? 'T² ∝ r³'
                : '半径比 ' + k + '∶1'
              : 'r = ' + R + ' × 10⁶ m',
          sun,
          15
        ) +
        t(
          264,
          j === 2 && s === 3 ? 92 : 106,
          j === 0
            ? '第一次切向加速'
            : j === 3
              ? '远点再点火'
              : j === 2
                ? s === 3
                  ? '每格为低轨一周'
                  : s === 2
                    ? '比较半径的三次方'
                    : '比较周期'
                : '低轨 6 km/s',
          mint,
          15
        ) +
        (s === 1 && j === 3 ? mark(174, 87, 16, sun) : '') +
        (s === 2
          ? t(264, 146, 'T高/T低 = ' + k + '√' + k, sun, 16)
          : s === 3
            ? rep(ratio, (i) => panel(200 + (i % 9) * 15, 102 + Math.floor(i / 9) * 10, 13, 8, 'jade')) +
              t(264, 158, '周期比 ' + ratio + '∶1', sun, 17)
            : '')
      )
    }
    return {
      name: '从绿色低圆轨道两次点火进入蓝色高圆轨道。橙色椭圆的一个焦点与两个圆的圆心重合。',
      parts: [
        [
          '第一次在近点沿原速度方向加速。比较点火前后一瞬间的位置、速率和引力。',
          '点火不改变位置和引力。若仍沿原圆运动，需要更大的向心力。',
          '引力小于新速率所需的圆周向心力，轨迹从切点向原圆外侧偏离。',
        ],
        [
          '取点火前的低圆轨道，半径 ' + R + ' × 10⁶ m，速率 6 km/s。',
          '沿第一问区分出的原圆轨道，令万有引力提供向心力，约去探测器质量。',
          '把速度换成 6 000 m/s，用 GM = v²r，得到 ' + GM + ' × 10¹⁴ m³/s²。',
        ],
        [
          '只比较初、末两个圆。两轨道半径之比是 ' + k + '∶1，中心天体相同。',
          '由第二问的圆周运动关系和 T = 2πr/v，可得 T² 与半径的三次方成正比。',
          '高低周期比为 ' + k + '√' + k + ' = ' + ratio + '，不含探测器质量。',
        ],
        [
          '用低轨与高轨两个圆周状态核算总功。在远点另比较椭圆与高圆轨道的切向速度。',
          '用第二问的 GM 得高轨速率 ' + high + ' km/s。远点原速低于当地圆轨道速率，第二次应顺行加速。',
          '横条长度表示速率的平方。两次点火的总功等于机械能之差，W = m(v低² − v高²)/2 = ' +
            work +
            ' × 10⁹ J。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || j === 2 || (j === 3 && s === 1) || (j === 0 && s === 1)) return orbits(j, s)
        if (j === 3)
          return (
            sky(360, 174) +
            arc(78, 85, 66, -90, 90, ice, 2) +
            ellipse(144 - 33 * (1 + 1 / k), 85, 33 * (1 + 1 / k), 66 / Math.sqrt(k), 'none', peach) +
            orbiter(144, 85, 0.45, 90) +
            ray(144, 98, 144, 98 + 56 * Math.sqrt(2 / (1 + k)), peach) +
            ray(144, 98 + 56 * Math.sqrt(2 / (1 + k)), 144, 154, sun) +
            t(63, 38, '高圆轨道', ice, 14) +
            t(59, 132, '远点加速', sun, 15) +
            t(249, 41, '低轨 6 km/s', mint, 16) +
            t(249, 77, '高轨 ' + high + ' km/s', ice, 16) +
            t(251, 111, 'W = E高 − E低', ice, 16) +
            (s === 3
              ? r(204, 48, 90, 5, mint) + r(204, 84, 90 / k, 5, ice) + t(250, 149, work + ' × 10⁹ J', sun, 18)
              : '')
          )
        const radius = j === 1 ? 6.7 * R : 67,
          near = 96 - radius
        return (
          sky(360, 174) +
          ringAt(96, 89, radius, mint) +
          globe(96, 89, 17) +
          orbiter(near, 89, 0.5, -90) +
          ray(near + 10, 89, 82, 89, sun) +
          t(65, 112, '引力', sun, 14) +
          ray(near, 76, near, 32, mint) +
          (j === 1
            ? l(96, 89, 96, 89 + radius, ivory, 1.6) +
              point(96, 89, ivory, 2.6) +
              t(111, 134, 'r', ice, 16) +
              (s > 1 ? arc(96, 89, radius, 183, 238, sun, 3.2) + mark(near, 89, 12, sun) : '') +
              t(246, 39, 'r = ' + R + ' × 10⁶ m', ice, 15) +
              t(250, 72, 'v = 6 km/s', mint, 15) +
              (s > 1 ? t(252, 109, 'GM / r² = v² / r', ivory, 15) : '') +
              (s === 3 ? l(188, 154, 308, 154, sun, 1.6) + t(244, 146, GM + ' × 10¹⁴ m³/s²', sun, 16) : '')
            : ray(29, 32, 29, 32 - 44 * (Math.sqrt((2 * k) / (k + 1)) - 1), sun) +
              t(15, 22, 'Δv', sun, 15) +
              t(251, 37, 'r = ' + R + ' × 10⁶ m', ice, 15) +
              t(251, 72, '引力不变', sun, 16) +
              t(255, 109, 'mv²/r 增大', mint, 16) +
              (s === 3
                ? t(258, 145, '向原圆外偏离', sun, 16) +
                  curve(
                    (a) => [29 + 33.5 * (1 + k) * (1 - Math.cos(a)), 89 - 67 * Math.sqrt(k) * Math.sin(a)],
                    0,
                    Math.asin(79 / (67 * Math.sqrt(k))),
                    peach,
                    2.1,
                    36,
                    '4 4'
                  )
                : ''))
        )
      },
    }
  })
})()
