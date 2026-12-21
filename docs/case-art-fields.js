'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    sun,
    rep,
    p,
    l,
    g,
    r,
    label,
    dash,
    arrow,
    dim,
    grid,
    arc,
    panel,
    link,
    joint,
    galv,
    res,
    variable,
    source,
    strip,
    mark,
    span,
    rise,
    ray,
    o,
    point,
    field,
    graphDot,
    corner,
    atom,
    focusBox,
  } = duetChem
  caseSeries('P05', ({ U, B, d }, b) => {
    const v = Math.sqrt(2 * 2e7 * U),
      R = (v / (2e7 * B)) * 100,
      fall = b ? 2 * R : R - Math.sqrt(R * R - d * d)
    function accelerator(j) {
      const width = d * 10,
        x = 228
      return (
        field(x, 33, width, 108, !b, b ? 5 : 4, 4) +
        l(x, 32, x, 142, blue, 2) +
        l(x + width, 32, x + width, 142, blue, 2) +
        panel(27, 43, 9, 88, 'clay') +
        rep(2, (i) => panel(143, 43 + i * 53, 9, 35, 'azure')) +
        label(32, 32, '+', brick, 18) +
        label(149, 32, '−', blue, 18) +
        atom(60, 87, '+', 13, 'ochre') +
        ray(83, 87, 133, 87) +
        label(92, 154, U + ' V', edge, 15) +
        label(280, 22, 'B = ' + B + ' T', edge, 15) +
        label(x - 15, 113, 'O', edge, 15) +
        point(x, 87, teal) +
        ray(170, 87, 222, 87, teal) +
        span(x, x + width, 146, 'd = ' + d + ' cm', edge, 18) +
        (j === 0 ? focusBox(19, 37, 141, 102) + label(183, 48, '正电', brick) : '') +
        (j === 1
          ? dim(37, 129, 143, 129, teal, 4) +
            focusBox(162, 58, 62, 36, teal) +
            label(102, 62, '静止', edge, 14) +
            label(197, 76, 'v ？', teal, 16)
          : '') +
        (j === 2 ? mark(x, 87, 13) + label(184, 50, 'q / m', teal, 15) : '') +
        (j === 3 ? rep(2, (i) => l(x + width * i, 36, x + width * i, 140, brick, 3.5)) : '')
      )
    }
    function exit(s) {
      const scale = b ? 6.2 : 8,
        rad = R * scale,
        x = 82,
        y = b ? 22 : 135,
        cy = y + (b ? rad : -rad),
        w = d * scale
      const angle = b ? 90 : 90 - (Math.asin(d / R) * 180) / Math.PI
      const endX = b ? x : x + w,
        endY = y + (b ? 1 : -1) * fall * scale
      return (
        field(x, 10, w, 149, !b, 3, 6) +
        l(x, 9, x, 159, blue, 2) +
        l(x + w, 9, x + w, 159, blue, 2) +
        ray(21, y, x - 4, y) +
        label(66, y + (b ? 22 : -10), 'O', edge, 15) +
        point(x, y, teal) +
        dash(x, cy, x, y, edge) +
        point(x, cy, brick) +
        label(64, cy + 5, 'C', brick, 14) +
        arc(x, cy, rad, b ? -90 : 90, angle, teal, 3.4) +
        dash(x, cy, endX, endY, edge, 1.9) +
        (b ? '' : dash(x, endY, endX, endY, gray) + corner(x, endY, 8, -8)) +
        graphDot(endX, endY, brick) +
        label(260, 31, 'R = ' + R + ' cm', edge, 16) +
        label(259, 64, 'd = ' + d + ' cm', blue, 16) +
        label(265, 101, b ? 'd > R，回左边' : 'd < R，穿右边', teal, 15) +
        (s === 3
          ? dim(176, y, 176, endY, brick, 5) +
            label(267, 143, '向' + (b ? '下 ' : '上 ') + fall + ' cm', brick, 16)
          : '')
      )
    }
    return {
      name:
        '正粒子从静止经电压 ' +
        U +
        ' V 加速，水平向右进入宽 ' +
        d +
        ' cm 的条形磁场。' +
        (b ? '圆点表示磁场向外。' : '叉号表示磁场向里。'),
      parts: [
        [
          '先看开孔板左侧的加速区，再看 O 右侧的磁场。把两个区域分开判断。',
          '电场力与位移同向，电场力做正功。进入磁场后，磁场力与每一瞬间的速度垂直。',
          '电场段动能增加、电势能减少。磁场段磁场力不做功，速率不变。',
        ],
        [
          '入口 O 在加速区之后。比荷为 2.0×10⁷ C/kg，电压为 ' + U + ' V。',
          '下方每格表示 1 000 V。用第一问的能量变化，qU = mv²/2。整理成已知比荷与电压的乘积。',
          'v = √[2(q/m)U] = ' + v / 1e5 + '×10⁵ m/s。这就是射入磁场时的速率。',
        ],
        [
          '入射速度与磁场垂直，B = ' + B + ' T，题给比荷不变。',
          '取第二问的入射速率，磁场力提供向心力，qvB = mv²/R。',
          'R = v/[(q/m)B] = 0.10 m。换成与场宽相同的单位，即 10 cm。',
        ],
        [
          '只看自 O 入射后遇到的第一个边界。上、下方无限延伸。',
          '正电荷入场受力向' +
            (b ? '下' : '上') +
            '，圆心 C 在 O 正' +
            (b ? '下' : '上') +
            '方。用第三问得到的半径比较场宽。',
          b
            ? '场宽大于半径，走过半圆从左边射出，向下位移 2R = 20 cm。'
            : '场宽小于半径，先从右边射出。竖直位移向上，大小 10 − √(10² − 8²) = 4 cm。',
        ],
      ],
      draw(j, s) {
        if (s < 2) return accelerator(j)
        if (j === 3) return exit(s)
        if (j === 1)
          return (
            panel(28, 32, 9, 90, 'clay') +
            rep(2, (i) => panel(177, 32 + 54 * i, 9, 36, 'azure')) +
            atom(64, 77, '+', 13, 'ochre') +
            ray(84, 77, 165, 77) +
            label(106, 58, '电场力', teal, 15) +
            span(33, 182, 134, U + ' V', edge) +
            rep(U / 1000, (i) => r(41 + 34 * i, 117, 32, 6, teal)) +
            label(266, 58, 'qU = mv²/2', edge, 16) +
            label(270, 95, 'v² = 2(q/m)U', teal, 16) +
            (s === 3
              ? ray(181, 77, 181 + (v / 1e5) * 19, 77, brick) +
                label(265, 137, v / 1e5 + ' × 10⁵ m/s', brick, 17)
              : '')
          )
        const y = b ? 46 : 119,
          dy = b ? 1 : -1,
          cy = y + dy * 64,
          angle = b ? -90 : 90
        const tip = angle + dy * 40,
          rad = (40 * Math.PI) / 180
        const tx = 72 + 64 * Math.sin(rad),
          ty = cy - dy * 64 * Math.cos(rad)
        const gap = [
          [42, Math.min(y, cy) - 9, 79, Math.max(y, cy) + 8],
          [68, y - 20, 158, y + 10],
        ]
        if (j === 2) gap.push([80, Math.min(ty, cy), 120, Math.max(ty, cy)])
        else if (s === 3) gap.push([108, Math.min(ty, ty + dy * 41), 162, Math.max(ty, ty + dy * 41)])
        return (
          field(18, 16, 148, 136, !b, 5, 5, gap) +
          ray(87, y, 150, y, teal) +
          label(151, y - 9, 'v', teal, 15) +
          ray(72, y + dy * 14, 72, y + dy * 51, brick) +
          label(54, y + dy * 34 + 5, 'F', brick, 15) +
          corner(72, y, 17, 17 * dy) +
          (j === 2 || s === 3 ? arc(72, cy, 64, angle, tip, teal, 2.4) : '') +
          (j === 2
            ? point(72, cy, edge) +
              label(54, cy + 5, 'C', edge) +
              dash(72, cy, tx, ty, edge) +
              (s === 3 ? dim(72, cy, tx, ty, blue, 5) + label(105, cy - 14 * dy + 5, 'R', blue, 16) : '')
            : s === 3
              ? point(tx, ty, teal) + ray(tx, ty, tx + 63 * Math.cos(rad), ty + dy * 63 * Math.sin(rad), teal)
              : '') +
          atom(72, y, '+', 12, 'ochre') +
          label(260, 38, 'B = ' + B + ' T', edge, 16) +
          label(259, 78, j === 0 ? 'F 与 v 垂直' : 'qvB = mv²/R', teal, 16) +
          label(260, 110, j === 0 ? '电场做正功' : 'v = ' + v / 1e5 + ' × 10⁵ m/s', edge, 15) +
          (s === 3 ? label(260, 146, j === 0 ? '磁场不做功' : 'R = 10 cm', brick, 17) : '')
        )
      },
    }
  })
  caseSeries('P06', ({ m, u }, b) => {
    const emf = 6 - u,
      current = emf / 2,
      w = (m * u + 6) / (m + 1),
      q = m * (w - u),
      initial = (m * u * u + 36) / 2,
      final = ((m + 1) * w * w) / 2,
      Q = initial - final
    function rails(j, s) {
      const X = 98,
        Y = 251,
        dir = j === 0 && s > 1
      return (
        field(32, 32, 291, 98, true, 9, 3, [
          [31, 69, 87, 91],
          [263, 69, 316, 91],
          ...(dir && s === 3
            ? [[153, 65, 203, 117]]
            : j === 1
              ? [[151, 70, 192, 90]]
              : j === 2
                ? [
                    [80, 94, 113, 120],
                    [236, 94, 266, 120],
                  ]
                : j === 3
                  ? [
                      [108, 92, 144, 113],
                      [210, 92, 247, 113],
                    ]
                  : []),
        ]) +
        strip(20, 28, 311, 8) +
        strip(20, 127, 311, 8) +
        strip(X - 6, 21, 12, 123, 'ochre') +
        strip(Y - 6, 21, 12, 123, 'clay') +
        label(X, 18, '甲', edge, 14) +
        label(Y, 18, '乙', edge, 14) +
        (b ? ray(91, 59, 68, 59, teal) : point(X, 59, teal)) +
        label(62, 84, b ? '2 m/s' : '静止', teal, 14) +
        ray(258, 59, 327, 59, brick) +
        label(288, 84, '6 m/s', brick, 14) +
        (dir
          ? ray(228, 32, 128, 32, sun) +
            ray(98, 51, 98, 115, ink) +
            ray(124, 131, 225, 131, sun) +
            ray(251, 114, 251, 50, ink)
          : '') +
        (j === 0 && s === 1 ? focusBox(105, 39, 139, 85, teal) : '') +
        (dir && s === 3
          ? mark(251, 53, 12, teal) +
            o(179, 80, 12, white, teal, 2.2) +
            point(179, 80, teal, 4.7) +
            label(177, 110, '感应场', teal, 14)
          : '') +
        (j === 1 ? rise(154, 32, 131, '1 m', edge, 9) : '') +
        (j === 2 ? mark(X, 105, 15) + mark(Y, 105, 15) : '') +
        (j === 3
          ? p('M98 32H251V131H98Z', teal, 2.6, 'none', '6 4') +
            rep(2, (i) => label(i ? Y - 26 : X + 26, 105, '1 Ω', edge, 15))
          : '') +
        label(
          177,
          163,
          dir
            ? s === 3
              ? '俯视逆时针，乙中向上'
              : '向里的磁通量增大'
            : j === 1
              ? '每棒 1 Ω　磁场 1 T'
              : j === 2
                ? '足够久后两棒同速'
                : j === 3
                  ? '同一闭合回路'
                  : '甲 ' + m + ' kg　乙 1 kg　B = 1 T',
          edge,
          15
        )
      )
    }
    return {
      name:
        '俯视光滑导轨，两棒相距可变。初始甲' +
        (b ? '向左 2 m/s' : '静止') +
        '，乙向右 6 m/s。叉号表示磁场垂直向里。',
      parts: [
        [
          '虚线框标出两棒围成的范围。观察左右边界的速度，比较刚开始时围成的面积。',
          '两棒间距增大，向里的磁通量增大。由楞次定律，感应电流的磁场应向外。',
          '从上方看电流逆时针，右侧乙棒内由下向上。中央圆点表示感应磁场向外，叉号表示原磁场向里。',
        ],
        [
          '导轨间距 1 m，两根棒电阻各 1 Ω，导轨电阻可忽略。',
          '接第一问，用两棒速度之差求面积变化率。蓝色每格表示 1 V，动生电动势 BLΔv = ' + emf + ' V。',
          '两棒串在同一条通路中，总电阻 2 Ω。初始电流 ' + emf + ' ÷ 2 = ' + current + ' A。',
        ],
        [
          '题设两棒最终同速。向右为正，先把两棒各自的初速度写成带符号的数。',
          '每格质量为 1 kg。由第二问的同一回路电流，两棒安培力等大反向。两棒作为整体，沿轨方向动量守恒。',
          '初动量 ' +
            (m * u + 6) +
            ' kg·m/s，除以总质量 ' +
            (m + 1) +
            ' kg，共同速度为 ' +
            w +
            ' m/s，向右。两棒同速后回路面积不再改变，电流及安培力都变为零。',
        ],
        [
          '只取甲棒研究所受冲量，再把两根棒合在一起研究能量。每一刻流过两棒的电流大小相等。',
          '由第三问的末速度，甲的动量增加 ' +
            q +
            ' N·s。累加各小段的安培力冲量，BLq = ' +
            q +
            ' N·s，所以 q = ' +
            q +
            ' C。',
          '动能由 ' +
            initial +
            ' J 变到 ' +
            final +
            ' J，共转为 ' +
            Q +
            ' J 焦耳热。两棒电阻相等，各得 ' +
            Q / 2 +
            ' J。',
        ],
      ],
      draw(j, s) {
        if (s < 2 || j === 0) return rails(j, s)
        if (j === 1)
          return (
            link('M159 133H65V43H270V133H175') +
            source(167, 133, false) +
            g(65, 88, res(0, 0, '', 49, 'ochre', 90)) +
            g(270, 88, res(0, 0, '', 49, 'clay', 90)) +
            label(31, 93, '1 Ω', edge, 15) +
            label(308, 93, '1 Ω', edge, 15) +
            ray(225, 43, 119, 43) +
            rep(emf, (i) => r(167 + (i - emf / 2) * 15, 52, 13, 5, blue)) +
            label(170, 27, 'Δv = ' + emf + ' m/s', teal, 16) +
            label(168, 74, 'E = ' + emf + ' V', edge, 16) +
            (s === 3
              ? ray(82, 64, 82, 112, brick) +
                ray(253, 112, 253, 64, brick) +
                label(169, 100, 'I = ' + current + ' A', brick, 17)
              : '')
          )
        if (j === 2)
          return (
            field(22, 31, 314, 86, true, 9, 3, [
              [98, 36, 262, 115],
              [86, 64, 330, 83],
            ]) +
            rep(2, (i) => {
              const x = i ? 270 : 90
              return (
                strip(x - 6, 19, 12, 110, i ? 'clay' : 'ochre') +
                label(x, 153, (i ? '乙 1' : '甲 ' + m) + ' kg', edge, 14) +
                rep(i ? 1 : m, (k) =>
                  panel(x + (k - (i ? 0 : (m - 1) / 2)) * 16 - 7, 17, 14, 12, i ? 'clay' : 'ochre')
                ) +
                (s === 2
                  ? ray(x, 76, x + (i ? -73 : 73), 76, i ? brick : teal)
                  : ray(x + 7, 73, x + 56, 73, teal))
              )
            }) +
            label(180, 53, s === 2 ? '安培力等大反向' : '同速后 I = 0', edge, 15) +
            label(180, 104, b ? '−2 + 6 = 2v' : '0 + 6 = 3v', edge, 16) +
            (s === 3 ? label(181, 20, 'v = 2 m/s　向右', brick, 16) : '')
          )
        return (
          label(89, 29, '甲棒冲量', teal, 16) +
          strip(35, 50, 11, 61, 'ochre') +
          ray(45, 78, 149, 78) +
          label(100, 65, 'BLq', teal, 15) +
          label(89, 136, 'q = 4 C', edge, 16) +
          dash(177, 20, 177, 150) +
          label(263, 29, '两棒总动能', edge, 16) +
          panel(198, 46, 134, 19, 'slate') +
          panel(198, 46, (134 * final) / initial, 19, 'jade') +
          label(266, 91, initial + ' − ' + final + ' = ' + Q + ' J', edge, 15) +
          (s === 3
            ? panel(201, 105, 60, 16, 'ochre') +
              panel(264, 105, 60, 16, 'clay') +
              label(264, 148, '各 ' + Q / 2 + ' J', brick, 17)
            : '')
        )
      },
    }
  })

  // 原表数据在题设、条件和纸笔页始终可见。截距和斜率只在本问确认后标出。
  caseSeries('P07', ({ E, k }, b) => {
    const data = [0.2, 0.4, 0.6].map((I) => [I.toFixed(2), (E - k * I).toFixed(2)])
    const ra = 0.5,
      R = E / 0.5 - k,
      temp = b ? 30 : 25,
      bias = b ? -5 : 5
    const sensor = b ? '10.0 − 0.10T' : '8.0 + 0.10T'
    const table = (j) =>
      rep(4, (i) => {
        const y = 17 + 35 * i
        return (
          r(212, y, 137, 34, i ? (j === 1 && i !== 2 ? warm : i % 2 ? ice : white) : fog) +
          (i ? r(287, y + 27, 54, 3, '#cbdedb') + r(287, y + 27, 9 * data[i - 1][1], 3, teal) : '') +
          rep(2, (n) =>
            label(246 + 68 * n, y + 23, i ? data[i - 1][n] : n ? 'U / V' : 'I / A', i ? edge : teal, 15)
          )
        )
      })
    function circuit(j) {
      return (
        link('M64 37H21V94H38M68 94H188V37H80M81 94V144H117M147 144H178V94') +
        source(72, 37) +
        res(137, 37, 'r', 47, 'clay') +
        label(77, 19, 'E', edge, 14) +
        galv(53, 94, 'A', 15) +
        (j === 3 ? res(131, 94, '探头', 51, 'jade') : variable(131, 94, 'R', 58)) +
        galv(132, 144, 'V', 15) +
        joint(81, 94) +
        joint(178, 94) +
        table(j) +
        (j === 0 ? mark(81, 94, 9, blue) + mark(178, 94, 9, blue) : '') +
        (j === 1 ? label(45, 146, 'ΔU / ΔI', brick, 14) : '') +
        (j === 2 ? mark(53, 94, 21) + label(48, 148, '0.50 Ω', brick, 14) : '') +
        (j === 3 ? label(44, 147, '0.50 A', brick, 14) : '')
      )
    }
    function plot(s) {
      // 两题使用相同的格距和单位。只平移纵轴的显示区间，不能把两条不同斜率的线拉成一样陡。
      const x = (i) => 62 + i * 375,
        y = (v) => 89 - Math.round((v - data[1][1]) * 100),
        left = x(data[0][0]),
        right = x(data[2][0]),
        top = y(data[0][1]),
        bottom = y(data[2][1]),
        proof = s === 3
      return (
        grid(62, 39, 225, 90, 37.5, 10, '#d3e6e3') +
        arrow(62, 146, 337, 146, edge, 1.8, 7) +
        arrow(62, 146, 62, 16, edge, 1.8, 7) +
        p('M57 138l10 -5M57 143l10 -5', edge, 1.5) +
        data
          .map(
            ([I, U]) =>
              l(57, y(U), 62, y(U), edge, 1.4) +
              l(x(I), 146, x(I), 150, edge, 1.4) +
              dash(63, y(U), x(I), y(U), '#80a9a3', 1.1, '3 3') +
              dash(x(I), y(U), x(I), 145, '#80a9a3', 1.1, '3 3')
          )
          .join('') +
        (proof
          ? arrow(left, top, right, top, blue, 2.2, 8) +
            arrow(right, top, right, bottom - 5, brick, 2.2, 8) +
            corner(right, top, -9, 9)
          : dash(left, top, right, top, blue, 1.9) + dash(right, top, right, bottom, brick, 1.9)) +
        l(left, top, right, bottom, teal, 2.8) +
        data
          .map(
            ([I, U]) =>
              graphDot(x(I), y(U), teal) + label(32, y(U) + 5, U, edge, 14) + label(x(I), 165, I, edge, 14)
          )
          .join('') +
        label(91, 23, 'U / V', edge, 14) +
        label(332, 165, 'I / A', edge, 14) +
        label(212, top - 8, proof ? '+0.40 A' : 'ΔI > 0', blue, 14) +
        label(322, (top + bottom) / 2 + 5, proof ? '−' + (0.4 * k).toFixed(2) + ' V' : 'ΔU < 0', brick, 14) +
        (proof ? label(297, 23, '|k| = ' + k + ' Ω', teal, 17) : '')
      )
    }
    return {
      name:
        '电压表只跨负载。电压下方的短条共用 6 V 满格。依次读出电流和电压，单位为 A、V。' +
        data.map((row) => row.join('，')).join('。') +
        '。',
      parts: [
        [
          '圈出电压表的两个接点。电流表串在回路里，内阻为 0.50 Ω。',
          '六格标尺只表示第一次的负载电压，每格 1 V。沿回路追踪电压，电源内阻和电流表内阻另有压降。',
          '三项压降相加，E = U + Ir + Irₐ。把 U 单独写出，就能读下一问的斜率。',
        ],
        [
          '选电流相距较远的两次读数，用右侧表格横向配对电流和电压。',
          '由第一问，U 与 I 的关系是一条直线。纵轴下端省略。每小格横向 0.10 A、纵向 0.10 V，沿电流增大的方向读出两端的差。',
          '电压降低 ' + (0.4 * k).toFixed(2) + ' V，电流增加 0.40 A。斜率为负，绝对值是 ' + k + ' Ω。',
        ],
        [
          '回到电路图，区分电源内阻 r 与电流表内阻 0.50 Ω。',
          '第二问得到的是两项电阻的和。把表头的一段单独标出，再取剩余部分。',
          '电源真实内阻 r = ' + k + ' − 0.50 = ' + (k - ra) + ' Ω。纵截距仍是 E。',
        ],
        [
          '把可变电阻换成探头，电流为 0.50 A。标定关系为 R/Ω = ' + sensor + '。',
          '由第二问用 E = U + |k|I 得 ' +
            E +
            ' V。扣掉第三问的 r 和电流表内阻，探头为 ' +
            R +
            ' Ω，对应 ' +
            temp +
            ' ℃。',
          '若漏扣表头电阻，计入探头的阻值多 0.50 Ω。沿标定线读到 ' +
            (temp + bias) +
            ' ℃，偏' +
            (b ? '低' : '高') +
            ' 5 ℃。',
        ],
      ],
      draw(j, s) {
        if (s < 2) return circuit(j)
        if (j === 1) return plot(s)
        if (j === 0)
          return g(
            20,
            5,
            link('M12 102H71M101 102H311') +
              res(42, 102, 'r', 40, 'clay') +
              galv(86, 102, 'A', 15) +
              res(213, 102, 'R', 120, 'jade') +
              span(12, 63, 57, 'Ir', brick, -9) +
              span(70, 102, 57, 'Irₐ', teal, -9) +
              span(122, 299, 57, 'U', blue, -9) +
              label(151, 19, '三段压降　rₐ = 0.50 Ω', edge, 15) +
              r(153, 64, 120, 6, '#cbdedb') +
              r(153, 64, 20 * data[0][1], 6, teal) +
              rep(7, (i) => l(153 + 20 * i, 64, 153 + 20 * i, 72, edge, 1.2)) +
              (s === 3
                ? p('M13 120v5h93v-5M60 125v10', brick, 1.7) + label(150, 154, 'E = U + I(r + rₐ)', brick, 17)
                : '') +
              label(257, 126, 'U₁ = ' + data[0][1] + ' V', edge, 13)
          )
        if (j === 2) {
          const w = (286 * ra) / k
          return (
            span(37, 323, 42, '|k| = ' + k + ' Ω', edge, -12) +
            panel(37, 61, 286 - w, 31, 'jade') +
            panel(323 - w, 61, w, 31, 'clay') +
            label(37 + (286 - w) / 2, 82, 'r', edge, 16) +
            label(323 - w / 2, 82, 'rₐ', edge, 16) +
            label(323 - w / 2, 119, '0.50 Ω', brick, 15) +
            (s === 3
              ? dim(37, 110, 323 - w, 110, teal, 4) +
                dash(323 - w, 93, 323 - w, 113, teal) +
                label(149, 150, 'r = ' + (k - ra) + ' Ω', teal, 18)
              : '')
          )
        }
        const X = (t) => 42 + 5 * t,
          Y = (ohm) => 136 - (ohm - (b ? 5 : 8)) * 20
        return (
          grid(42, 36, 250, 100, 25, 20) +
          arrow(38, 136, 334, 136, edge, 1.7, 7) +
          arrow(42, 141, 42, 14, edge, 1.7, 7) +
          label(72, 21, 'R / Ω', edge, 14) +
          label(331, 158, 'T / ℃', edge, 14) +
          label(40, 156, '0', edge) +
          label(25, 141, b ? '5' : '8', edge) +
          label(26, 41, b ? '10' : '13', edge, 13) +
          label(291, 156, '50', edge, 13) +
          l(X(0), Y(b ? 10 : 8), X(50), Y(b ? 5 : 13), teal, 2.8) +
          rep(s === 3 ? 2 : 1, (i) => {
            const x = X(temp + bias * i),
              y = Y(R + i * ra),
              c = i ? brick : teal
            return (
              dash(42, y, x, y, c) +
              dash(x, y, x, 136, c) +
              graphDot(x, y, c) +
              label(
                x + (i ? (b ? -35 : 35) : b ? 22 : -38),
                y + (i ? -29 : b ? 31 : 38),
                R + i * ra + ' Ω',
                c,
                14
              ) +
              label(
                x + (i ? -Math.sign(-bias) * 10 : -Math.sign(bias) * 10),
                156,
                temp + i * bias + '°',
                c,
                14
              )
            )
          }) +
          (s === 3 ? label(257, 22, b ? '偏低 5 ℃' : '偏高 5 ℃', brick, 15) : '')
        )
      },
    }
  })
})()
