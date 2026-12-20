'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    pine,
    teal,
    mint,
    ice,
    blue,
    brick,
    rust,
    sun,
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
    tag,
    dash,
    arrow,
    dim,
    xy,
    arc,
    arcArrow,
    ball,
    panel,
    split,
  } = islandInk
  const { coast, rail, wheel } = inkMachines
  const { screw, face, pad } = benchInk
  const { strip } = inkLab

  const { cos } = Math
  const { read, proof, route, plot, velocity } = studyInk

  const { link, joint, galv, res, source, knife, lamp } = inkCircuit

  const { tower, rotor, turbine, flux, charge } = inkStation

  function field(x, y, n, m, dx, dy, into = true) {
    return rep(m, (i) => rep(n, (j) => flux(x + dx * j, y + dy * i, into, 5)))
  }
  read(
    'PS211a',
    '导线中电流向右，磁场垂直纸面向里',
    '左手定则中四指沿电流方向，拇指向上，表示安培力方向',
    (show) => {
      return (
        pad(7, 6, 346, 140) +
        field(31, 29, 8, 2, 42, 92) +
        strip(31, 76, 297, 12, 'sand') +
        velocity(75, 67, 82, '电流 I') +
        (show
          ? arrow(185, 81, 185, 17, rust, 3, 10) +
            label(202, 45, 'F', rust) +
            label(263, 58, '垂直于 I 和 B', pine, 13)
          : label(263, 58, '磁场向里', blue, 14)) +
        proof(show, '× 表示磁场垂直纸面向里', '左手四指沿电流向右，拇指指向纸面内的上方')
      )
    }
  )
  read(
    'PS211b',
    '导轨向右上方倾斜 37°，棒受到水平向右 10 牛的安培力',
    '沿坡分量为 8 牛，垂直斜面分量为 6 牛且压向导轨',
    (show) => {
      const x = 127,
        y = 84
      return (
        f('M65 140L214 28V140Z', '#d4e8dc') +
        l(15, 140, 333, 140, edge, 2) +
        g(65, 140, rail(0, 0, 186, 9), -36.87) +
        arrow(x, y, x + 110, y, brick, 3) +
        arc(x, y, 49, -36.87, 0, brick) +
        label(x + 62, y - 13, '37°', brick, 13) +
        label(268, 86, '10 N', brick) +
        (show
          ? arrow(x, y, x + 70.4, y - 52.8, teal, 2.7) +
            arrow(x, y, x + 39.6, y + 52.8, blue, 2.5) +
            dash(x + 70.4, y - 52.8, x + 110, y, teal) +
            dash(x + 39.6, y + 52.8, x + 110, y, blue) +
            label(151, 39, '8 N', teal) +
            label(131, 123, '6 N', blue)
          : t(72, 39, '导轨侧视', edge, 13)) +
        ball(x, y, 9, 'ochre') +
        proof(show, '安培力是水平的，求沿斜面向上的分量', '沿斜面分力为 10 cos 37° = 8 N')
      )
    }
  )
  read(
    'PS212a',
    '电子水平向右进入垂直纸面向里的匀强磁场',
    '负电荷受力向下，洛伦兹力与速度垂直，不做功',
    (show) => {
      return (
        pad(7, 6, 346, 140) +
        field(35, 27, 8, 2, 41, 97) +
        (show
          ? arc(124, 139, 73, -90, -19, blue, 2, '4 4') +
            arrow(124, 77, 124, 115, rust, 2.7) +
            label(106, 108, 'F', brick) +
            label(264, 78, '力垂直于 v', brick, 13) +
            label(264, 101, '不做功', pine, 13)
          : label(72, 72, '电子', blue) + label(278, 69, 'B 向里', blue)) +
        charge(124, 66, true) +
        velocity(140, 66, 68, 'v') +
        proof(show, '左手定则先判正电荷，再注意电子的电性', '电子受力向下，只改变运动方向，速率不变')
      )
    }
  )
  read(
    'PS212b',
    '同一速度选择器里，正离子直线通过，换成同向同速的负离子',
    '电荷变号，两力同时反向，合力仍为零，速度和方向都不变',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 94 + j * 173
          return (
            strip(x - 72, 16, 144, 8, 'clay') +
            strip(x - 72, 131, 144, 8, 'azure') +
            field(x - 54, 40, 2, 2, 108, 74) +
            arrow(x + 29, 34, x + 29, 117, edge, 1.3, 7, '3 3') +
            label(x + 45, 59, 'E', gray, 13) +
            (j && !show
              ? t(x - 10, 52, '？', blue, 17)
              : arrow(x, 66, x, 30, j ? rust : teal, 2.4) +
                arrow(x, 88, x, 124, j ? teal : rust, 2.4) +
                label(x - 16, 48, j ? '电' : '磁', j ? brick : teal, 13) +
                label(x - 16, 115, j ? '磁' : '电', j ? teal : brick, 13)) +
            charge(x, 77, !!j) +
            velocity(x + 12, 77, 51, '') +
            t(x - 62, 15, '+', brick, 14) +
            t(x - 60, 151, '−', blue, 14)
          )
        }) +
        split(180, 15, 124) +
        proof(show, '正离子恰好匀速直行，右图换成同速负离子', '两力同时反向，大小仍相等，负离子也匀速直行')
      )
    }
  )
  read(
    'PS213a',
    '同一粒子两次以 v 和 2v 垂直射入同一磁场',
    '半径与速率成正比，周长与速率同倍增大，周期不变',
    (show) => {
      return (
        rep(2, (j) => {
          const X = 83 + 168 * j,
            R = 28 * (j + 1)
          return (
            pad(9 + j * 172, 5, 166, 143) +
            field(X - 64, 31, 2, 2, 128, 93, false) +
            (show || !j
              ? o(X, 77, R, 'none', j ? blue : teal, 2) +
                dot(X, 77, 3, edge) +
                l(X, 77, X - R, 77, edge, 1.5) +
                label(X - 0.43 * R, 71, j ? '2r' : 'r', edge, 13) +
                charge(X, 77 - R, false) +
                velocity(X + 11, 77 - R, 25 * (j + 1), '', rust)
              : charge(X - 31, 77, false) +
                velocity(X - 18, 77, 50, '', rust) +
                t(X + 4, 114, '轨道？', edge, 13)) +
            label(X + (show && j ? 32 : 6), show && j ? 42 : 36, j ? '2v' : 'v', brick, 13)
          )
        }) + proof(show, '速率翻倍，比较半径和绕行一周的时间', 'r = mv/(|q|B) 加倍，T = 2πr/v 不变')
      )
    }
  )
  read(
    'PS213b',
    '粒子在磁场内经过短弧 AB，弦长等于轨道半径',
    '把 A、B 连到圆心，得到等边三角形，圆心角为 60°，运动时间为周期的六分之一',
    (show) => {
      const x = 131,
        y = 135,
        R = 109,
        [a, b] = xy(x, y, R, -120),
        [c] = xy(x, y, R, -60)
      return (
        r(8, 8, 222, b - 8, ice) +
        field(25, 19, 6, 1, 37, 1) +
        arc(x, y, R, -120, -60, rust, 3) +
        l(a, b, c, b, teal, 2.2) +
        dot(a, b, 4, brick) +
        dot(c, b, 4, brick) +
        t(a - 15, b + 5, 'A', ink) +
        t(c + 15, b + 5, 'B', ink) +
        label(x, b + 17, 'r', teal) +
        (show
          ? l(x, y, a, b, blue, 2) +
            l(x, y, c, b, blue, 2) +
            arc(x, y, 36, -120, -60, blue, 2) +
            dot(x, y, 3, blue) +
            label(x, 88, '60°', blue) +
            label(88, 99, 'r') +
            label(173, 99, 'r') +
            label(x + 17, y + 7, 'O', blue) +
            t(281, 74, '三边相等', teal) +
            t(281, 107, '短弧为 60°', blue)
          : t(271, 59, 'AB = r', teal) +
            t(271, 94, '轨道半径 r', ink) +
            t(132, 113, '弧长小于半圆', edge, 13)) +
        proof(show, '入、出射点间的直线距离是弦长', '短弧的圆心角为 60°，t = 60°/360° × T = T/6')
      )
    }
  )
  read(
    'PS213c',
    '两离子从静止出发，经同一电压加速，甲轨道半径是乙的两倍',
    '先将加速电压与动能相联系，再消去速度，质量与半径平方成正比',
    (show) => {
      return (
        r(9, 9, 219, 113, ice) +
        field(24, 20, 4, 3, 58, 44, false) +
        l(9, 122, 228, 122, edge, 1.7) +
        rep(
          2,
          (j) =>
            arc(40 + (2 - j) * 42, 122, (2 - j) * 42, -180, 0, j ? teal : brick, 2.6) +
            dot(40 + (2 - j) * 84, 122, 4, j ? teal : brick)
        ) +
        arrow(40, 146, 40, 111, edge) +
        label(127, 31, '甲', brick) +
        label(95, 75, '乙', teal) +
        dim(40, 136, 208, 136, gray) +
        label(124, 141, '甲的直径', edge, 13) +
        (show
          ? t(290, 46, '|q|U = mv²/2', teal, 13) +
            t(290, 80, 'r = mv/(|q|B)', blue, 13) +
            t(290, 117, 'm ∝ r²', brick, 15)
          : t(285, 46, '等电荷量', edge) +
            t(288, 78, '同电压加速', edge, 13) +
            t(286, 114, 'r甲 = 2r乙', brick)) +
        proof(show, '设两离子均带正电，磁场垂直纸面向外', 'm = |q|B²r²/(2U)，甲的质量是乙的 4 倍')
      )
    }
  )

  read(
    'PS221a',
    '静止闭合铜环的磁场指向纸内并逐渐减弱',
    '感应磁场指向纸内以阻碍原磁通量减小，右手定则判断电流为顺时针',
    (show) => {
      const circle = (X, k) => {
        return (
          rep(2, (j) => o(X, 75, 49, 'none', j ? '#e79947' : '#6a3e2b', j ? 4 : 7)) +
          rep(3, (j) => rep(3, (i) => flux(X + 24 * (i - 1), 51 + 24 * j, true, k, blue)))
        )
      }
      return (
        pad(7, 6, 346, 141) +
        circle(78, 6) +
        circle(277, 3.2) +
        arrow(139, 72, 214, 72, edge) +
        label(176, 62, '逐渐减弱', blue, 13) +
        (show
          ? arcArrow(277, 75, 58, -139, -33, brick, 3) +
            arcArrow(277, 75, 58, 38, 148, brick, 3) +
            flux(277, 75, true, 9, brick) +
            t(176, 108, '感应场向里', brick, 13)
          : t(78, 143, '原磁场', blue, 13) + t(277, 143, '稍后', blue, 13)) +
        proof(show, '箭头表示先后顺序，× 表示磁场向里', '阻碍向里磁通量的减少，感应电流沿顺时针')
      )
    }
  )
  function rails(two = false) {
    return (
      pad(8, 7, 344, 138) +
      field(97, 46, 6, 2, 44, 62) +
      rep(2, (i) => strip(39, 28 + 87 * i, 281, 9, 'slate')) +
      (two ? '' : link('M46 33V120') + res(46, 76, '', 43, 'ochre', 90)) +
      rep(
        two ? 2 : 1,
        (i) => strip(i ? 77 : 200, 20, 15, 112, 'sand') + rep(2, (k) => screw(i ? 84 : 207, 32 + 87 * k))
      )
    )
  }
  read(
    'PS221b',
    '竖直磁场中一根棒在导轨上恒速向右滑动，外力功率 12 瓦',
    '棒的动能不变，外力做功克服电磁阻力，转化为回路的焦耳热',
    (show) => {
      return (
        rails() +
        velocity(218, 77, 89, '外力 12 W', brick) +
        (show
          ? velocity(197, 77, -89, '安培力') +
            label(124, 96, '动能不变', teal, 13) +
            rep(3, (j) => p('M' + (26 - 4 * (j % 2)) + ' ' + (55 + 19 * j) + 'l-5 5l5 6', rust, 2.2))
          : label(76, 78, 'R', edge) + label(142, 92, '匀速', teal)) +
        proof(show, '俯视导轨，忽略摩擦和其他能量损失', '1 秒内外力做功 12 × 1 = 12 J，全部转为热')
      )
    }
  )
  read(
    'PS222a',
    '50 匝线圈中，每匝磁通量从 0.030 韦伯单调减到 0.010 韦伯',
    '先算每匝通量改变量的绝对值，乘匝数，除以总电阻，得到 0.10 库仑',
    (show) => {
      return (
        pad(9, 8, 127, 135) +
        rep(5, (j) => o(65 + 5 * j, 68, 39, 'none', j % 2 ? rust : '#e7a04a', 2.5)) +
        field(64, 57, 2, 2, 23, 23) +
        t(72, 131, '50 匝', edge, 13) +
        route(
          [
            ['初始', '0.030 Wb', blue],
            ['0.20 s 后', '0.010 Wb', blue],
            show ? ['变化量大小', '0.020 Wb', teal] : ['总电阻', '10 Ω', brick],
          ],
          147,
          15,
          205,
          42
        ) +
        proof(show, '线圈忽略自感，求这一段时间流过的电荷量', 'q = N|ΔΦ|/R = 50 × 0.020 ÷ 10 = 0.10 C')
      )
    }
  )
  read(
    'PS222b',
    '外力 1 牛维持棒匀速切割，磁场 1 特斯拉，有效长度 0.5 米，总电阻 2 欧',
    '安培力与外力平衡，把动生电动势和欧姆定律依次代入解出速度',
    (show) => {
      return (
        rails() +
        velocity(218, 76, 91, '外力 1 N', brick) +
        label(24, 79, '2 Ω', edge, 13) +
        (show
          ? velocity(195, 76, -91, '安培力 1 N') +
            label(132, 96, 'I = F/(BL) = 2 A', teal, 13) +
            label(265, 96, 'E = 4 V', brick, 13)
          : dim(162, 33, 162, 120, gray) +
            label(162, 81, '0.5 m', ink, 13) +
            label(97, 81, 'B = 1 T', blue, 13)) +
        proof(show, '棒垂直导轨，外力和安培力平衡', '由 E = BLv，得 v = 4 ÷ (1 × 0.5) = 8 m/s')
      )
    }
  )
  read(
    'PS222c',
    '水平导轨上两根等质量导体棒，前棒初速 4 米每秒，后棒静止',
    '两棒最后趋于共速 2 米每秒，动能从 8 焦减至 4 焦，减少量为回路总热量',
    (show) => {
      return (
        rails(true) +
        (show
          ? velocity(96, 78, 55, '2 m/s') +
            velocity(219, 78, 55, '2 m/s') +
            label(149, 98, '相对速度趋零', teal, 13)
          : label(122, 82, '静止', ink, 13) + velocity(219, 78, 110, '4 m/s')) +
        proof(show, '两棒质量均为 1 kg，间距起初增大', 'Q = 初动能 − 末动能 = 8 − 4 = 4 J')
      )
    }
  )

  function coil(x, y, n, side = 0) {
    return g(
      x,
      y,
      rep(n, (j) => arc((j * 2 + 1) * 8, 0, 8, -180, 0, brick, 2.7)),
      side
    )
  }
  read(
    'PS223a',
    '线圈和灯泡并联，稳定通电后断开电源开关',
    '线圈支路的电流先保持原方向并逐渐减小，经过灯泡返回',
    (show) => {
      return (
        pad(8, 6, 344, 140) +
        link('M139 31H53V131H308V31H237M155 31H202M53 81H140M220 81H308') +
        source(147, 31, true, 0, false) +
        label(125, 24, '+', brick) +
        knife(202, 31, !show) +
        joint(53, 81) +
        joint(308, 81) +
        coil(140, 81, 5) +
        lamp(180, 131, true, 14) +
        arrow(73, 81, 119, 81, teal) +
        label(96, 69, '线圈', teal, 13) +
        arrow(show ? 277 : 230, 131, show ? 230 : 277, 131, show ? rust : teal) +
        label(253, 119, '灯泡', edge, 13) +
        (show ? label(180, 57, '保持原方向', teal, 13) : label(180, 57, '稳定通电时', edge, 13)) +
        proof(show, '切断电源后，线圈和灯泡仍然组成闭合回路', '线圈支路电流先续流，灯泡中的电流反向')
      )
    }
  )
  read(
    'PS223b',
    '交流磁场中，实心铁芯与多层绝缘硅钢片的截面对比',
    '薄片使大涡流无法跨片闭合，铁芯中的涡流损耗减少',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 18 + 172 * j
          return (
            (j ? rep(7, (k) => strip(x, 12 + 15 * k, 151, 12)) : panel(x, 12, 151, 102, 'slate')) +
            (show
              ? j
                ? rep(6, (k) => {
                    const y = 18 + k * 15
                    return (
                      p(`M${x + 32} ${y - 3}h83q10 3 0 6h-83q-10 -3 0 -6Z`, sun, 1.7) +
                      arrow(x + 47, y - 3, x + 69, y - 3, sun, 2, 5)
                    )
                  })
                : rep(
                    2,
                    (k) =>
                      o(x + 76, 63, 27 + k * 16, 'none', sun, 2.3) +
                      arcArrow(x + 76, 63, 27 + k * 16, -134, -39, sun, 2.4)
                  )
              : '') +
            label(x + 75, 138, j ? '绝缘薄片叠成' : '实心铁芯', ink, 13)
          )
        }) + proof(show, '从铁芯截面看导电路径，交变磁场穿过截面', '大环流被分隔，涡流减弱，铁芯发热减少')
      )
    }
  )
  read(
    'PS224a',
    '发电机线圈从中性面转过直角，沿转轴观察',
    '线圈平面转到与磁场平行时，磁通量为零，变化率的绝对值最大',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 94 + j * 172
          return (
            pad(x - 80, 7, 158, 107) +
            rep(3, (k) => arrow(x - 62, 28 + k * 33, x + 62, 28 + k * 33, blue, 1.75)) +
            g(x, 60, strip(-6, -44, 12, 88, 'sand'), j ? 90 : 0) +
            wheel(x, 60, 7) +
            label(x - 57, 49, 'B', blue, 13) +
            (show
              ? label(x, 137, j ? 'Φ = 0，|e| 最大' : '|Φ| 最大，e = 0', j ? brick : pine, 13)
              : t(x, 137, j ? '转过 90°' : '中性面', edge))
          )
        }) +
        arcArrow(180, 61, 24, -154, -38, teal, 2.2) +
        proof(show, '沿转轴看线圈，棕色线段表示线圈平面', '电动势取决于磁通量变化的快慢')
      )
    }
  )
  read(
    'PS224b',
    '矩形脉冲电流在前四分之一周期为 4 安，其余时间为零',
    '同电阻上，二次方的平均值为 4 平方安，开方得有效值 2 安',
    (show) => {
      return (
        plot(45, 119, 264, 82, 't', show ? 'i² / A²' : 'i / A') +
        (show
          ? r(45, 37, 66, 82, '#ffd6a8') +
            tint(0.57, r(45, 98.5, 264, 20.5, mint)) +
            dash(45, 98.5, 309, 98.5, teal, 2.2) +
            label(224, 88, '等面积', teal) +
            t(28, 104, '4', teal, 13)
          : '') +
        p('M45 119V37H111V119H309', rust, 2.7) +
        t(26, 42, show ? '16' : '4', brick) +
        t(31, 138, 'O', edge, 13) +
        t(111, 139, 'T/4', edge, 13) +
        t(309, 139, 'T', edge, 13) +
        proof(show, '比较相同电阻在一个周期内产生的热量', 'I² = 4² × 1/4 = 4 A²，I = 2 A')
      )
    }
  )
  read(
    'PS225a',
    '理想变压器接恒压交流电源，副线圈负载电阻减半',
    '副电压不变，负载电流加倍，输出功率和原线圈电流也加倍',
    (show) => {
      return (
        pad(8, 6, 344, 140) +
        link('M139 36H50V120H139V116M224 52H309V104H224V100') +
        coil(139, 36, 5, 90) +
        coil(224, 100, 3, -90) +
        strip(172, 18, 8, 118) +
        strip(186, 18, 8, 118) +
        galv(50, 78, '∼', 17) +
        res(309, 78, '', 43, 'ochre', 90) +
        label(103, 71, show ? 'I₁ × 2' : 'I₁？', teal, 13) +
        label(100, 96, '恒压', edge, 13) +
        label(266, 80, 'R/2', brick) +
        (show ? label(265, 38, 'I₂ × 2', brick, 14) + label(265, 128, 'U₂ 不变', blue, 13) : '') +
        proof(show, '原、副线圈的匝数均保持不变', '负载功率加倍，原电压恒定，原电流也加倍')
      )
    }
  )

  read(
    'PS225b',
    '同样的输送功率和线路电阻，输电电压由 10 千伏提高到 50 千伏',
    '输电电流减为五分之一，按电流平方求出输电线的发热功率减为二十五分之一',
    (show) => {
      return (
        coast(141) +
        tower(46, 119, 0.94) +
        tower(313, 119, 0.94) +
        rep(2, (i) => p(`M46 ${52 + 16 * i}Q180 ${85 + 16 * i} 313 ${52 + 16 * i}`, gray, 1.8)) +
        label(181, 26, '10 kV  →  50 kV', blue, 15) +
        (show
          ? velocity(95, 50, 168, '', teal) +
            label(181, 57, '电流变为 1/5', teal, 13) +
            tag(181, 111, 'P损 = I²R线', brick, 14, 133, ivory)
          : label(180, 105, '输送功率不变', pine, 14)) +
        proof(show, '先求输电电流，再算导线上损耗的功率', '输电电压变为 5 倍，线损变为 (1/5)² = 1/25')
      )
    }
  )
  read(
    'PS226a',
    '风力机机械输入功率为 5.0 千瓦，发电机向负载输出 4.5 千瓦',
    '输出对应输入功率中有用的 90%，剩余 0.5 千瓦为发电机损耗',
    (show) => {
      return (
        coast(128) +
        turbine(48, 119, 0.89) +
        face(156, 29, 63, 58, 'slate', ivory) +
        rotor(187, 58, 23, 'ochre', 6, 12) +
        lamp(318, 58, true, 19) +
        velocity(82, 58, 65, '5.0 kW') +
        velocity(227, 58, 67, '4.5 kW', blue) +
        (show
          ? arrow(188, 91, 188, 124, brick, 2.4) + label(241, 118, '损耗 0.5 kW', brick, 13)
          : label(108, 89, '转轴输入', edge, 13) + label(267, 89, '电能输出', blue, 13)) +
        proof(show, '看清功率传递方向，再选分子和分母', '发电机效率 η = 4.5 ÷ 5.0 = 90%')
      )
    }
  )
})()
