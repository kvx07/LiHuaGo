'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    pine,
    teal,
    fog,
    ice,
    blue,
    sea,
    brick,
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
    tag,
    chip,
    dash,
    arrow,
    dim,
    grid,
    curve,
    xy,
    arc,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const { coast, pier, rail, crate, walker, spring } = inkMachines
  const { face, pad } = benchInk
  const { strip } = inkLab

  const { PI, cos, sin, min } = Math
  const { read, proof, plot, velocity, railcar, ghost } = studyInk

  const { rotor } = inkStation

  read(
    'PS111a',
    '质量 0.2 kg 的小球正向撞墙，反向弹回',
    '取向右为正，动量从 1.2 变到 −0.8，冲量大小是 2 牛秒，方向向左',
    (show) => {
      return (
        pad(9, 7, 342, 139) +
        rep(
          2,
          (j) =>
            strip(298, 13 + j * 65, 26, 62, 'sand') +
            shelf(62, 63 + 65 * j, 298, 8, 'slate') +
            ball(167, 50 + j * 65, 13, 'ochre') +
            t(40, 51 + j * 65, j ? '反弹' : '撞前', ink, 14)
        ) +
        velocity(183, 49, 102, show ? '+1.2 kg·m/s' : '6 m/s') +
        velocity(151, 113, -68, show ? '−0.8 kg·m/s' : '4 m/s', rust) +
        (show
          ? arrow(284, 106, 204, 106, brick, 3) + label(244, 127, '合冲量', brick, 13)
          : t(244, 117, '0.2 kg')) +
        proof(show, '取向右为正，比较碰前、碰后的动量', 'I = −0.8 − 1.2 = −2 N·s，方向向左')
      )
    }
  )
  read(
    'PS111b',
    '落地时速度竖直向下，用 0.30 秒降至零',
    '冲量求出的是平均合力，地面支持力还应加上重力',
    (show) => {
      return (
        coast(121) +
        rail(0, 116, 360) +
        walker(94, 115, 1.6) +
        t(94, 26, '50 kg', ink, 14) +
        arrow(43, 40, 43, 103, rust) +
        label(46, 135, '3 m/s', brick, 13) +
        (show
          ? dot(177, 80, 5, ink) +
            arrow(177, 77, 177, 18, teal, 3) +
            arrow(177, 83, 177, 113, rust, 3) +
            label(197, 28, 'N̄', teal) +
            label(198, 108, 'mg', brick) +
            tag(281, 41, '合力向上', pine, 14, 93, ivory) +
            label(280, 76, '50 × 3 ÷ 0.30') +
            label(280, 105, '= 500 N', teal)
          : face(161, 30, 164, 65) +
            t(243, 58, '缓冲 0.30 s', blue, 15) +
            t(243, 81, '末速度为零', ink, 14)) +
        proof(show, '人接触地面后，速度如何变化？', '平均支持力 = 500 + 500 = 1 000 N')
      )
    }
  )
  read(
    'PS111c',
    '光滑地面上的斜面体可以滑动，小球从斜面上滑下',
    '对球和斜面体整体，只受竖直外力，水平方向总动量守恒',
    (show) => {
      return (
        coast(122) +
        rail(0, 119, 360) +
        f('M88 53L267 118H88Z', '#b07449') +
        f('M95 63L225 111H95Z', '#ffd39d') +
        p('M88 53L267 118H88Z', ink, 2) +
        l(87, 51, 267, 116, gray, 3) +
        ball(119, 49, 12, 'jade') +
        (show
          ? arrow(119, 49, 119, 87, rust) +
            arrow(148, 96, 148, 131, rust) +
            arrow(188, 119, 188, 46, teal) +
            label(215, 48, '支持力', pine, 13) +
            label(124, 105, '重力', brick, 13) +
            p('M69 27H143L298 88V141H69Z', blue, 1.65, 'none', '4 4') +
            label(302, 27, '系统边界', blue, 13) +
            dash(272, 32, 235, 63, blue)
          : arrow(141, 48, 216, 75, teal) +
            label(199, 47, '下滑', pine) +
            label(263, 139, '水平地面光滑', edge, 13)) +
        proof(show, '把球和斜面体一起圈进系统', '外力水平分量为零，水平总动量守恒')
      )
    }
  )
  read(
    'PS112a',
    '两颗等质量钢球弹性正碰，向右为正',
    '动量守恒且分离速率等于接近速率，两个等质量球交换速度',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 49 + j * 69
          return (
            shelf(56, y + 13, 344, 9, 'slate') +
            t(30, y + 4, j ? '碰后' : '碰前', edge) +
            ball(125, y, 13, 'jade') +
            ball(258, y, 13, 'clay') +
            (j === 0
              ? velocity(142, y, 65, '5 m/s') +
                arrow(242, y, 216, y, rust) +
                label(227, y - 19, '−2 m/s', rust, 13)
              : show
                ? arrow(109, y, 83, y, teal) +
                  label(90, y - 13, '−2 m/s', teal, 13) +
                  velocity(274, y, 65, '5 m/s', rust)
                : t(91, y + 2, 'v₁′', teal) + t(292, y + 2, 'v₂′', rust))
          )
        }) + proof(show, '质量相同，碰撞前后总动能不变', 'v₁′ + v₂′ = 3，v₂′ − v₁′ = 7，v₁′ = −2 m/s')
      )
    }
  )
  read(
    'PS112b',
    '两辆小车追碰后黏合为一体',
    '总动量 6 千克米每秒，黏合后共同速度 2 米每秒，动能少了 3 焦',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 58 + 75 * j
          return (
            rail(44, y, 339, 8) +
            t(24, y - 9, j ? '后' : '前', edge) +
            railcar(j ? 134 : 74, y) +
            railcar(j ? 186 : 227, y, 'ochre') +
            (j === 0
              ? velocity(131, y - 15, 87, '3 m/s') +
                label(99, y - 33, '2 kg', teal, 13) +
                label(253, y - 33, '1 kg', brick, 13) +
                t(310, y - 11, '静止', ink, 13)
              : show
                ? velocity(245, y - 14, 58, '2 m/s') +
                  tag(76, y - 14, '6 J', teal, 14, 47, fog) +
                  label(186, y - 34, '共 3 kg', ink, 13)
                : t(186, y - 39, '黏住后同速', pine, 13))
          )
        }) + proof(show, '水平外冲量可忽略，碰撞前先求总动量', 'v = 6 ÷ 3 = 2 m/s，动能减少 9 − 6 = 3 J')
      )
    }
  )
  read(
    'PS112c',
    '等质量球一前一后，左球向右撞上原本静止的右球',
    '核对动量、动能和能否分离。左球速度 1、右球速度 3 米每秒可行',
    (show) => {
      return (
        shelf(34, 54, 326, 9, 'slate') +
        ball(83, 41, 13, 'jade') +
        ball(252, 41, 13, 'ochre') +
        velocity(102, 40, 112, '4 m/s') +
        t(297, 44, '静止') +
        (show
          ? rep(3, (j) => {
              const X = 63 + j * 117
              return (
                chip(X - 54, 75, 108, 67, j ? warm : fog) +
                t(X, 96, ['1 和 3', '3 和 1', '−1 和 5'][j], j ? brick : pine, 14) +
                t(X, 122, ['分开且不增能', '仍在接近', '动能增加'][j], ink, 13)
              )
            })
          : ghost(ball(135, 114, 13, 'jade') + ball(226, 114, 13, 'ochre')) +
            t(84, 119, 'v 左', teal) +
            t(276, 119, 'v 右', brick) +
            shelf(34, 127, 326, 9, 'slate')) +
        proof(show, '质量相同，无外冲量，也没有额外释能', '速度和为 4，平方和不超过 16，左球不能更快')
      )
    }
  )
  read(
    'PS113a',
    '人沿船向右行走 5 米，初始人和船都静止',
    '相对位移 5 米分成人对岸向右 3 米和船对岸向左 2 米',
    (show) => {
      const boat = (x, y) =>
        g(
          x,
          y,
          p('M-19 0H217L205 16H-9Z', ink, 2, '#b47546') +
            r(-15, 2, 225, 4, '#f5ce8a') +
            rep(5, (j) => r(j * 44 + 8, 8, 8, 4, edge))
        )
      return (
        coast(143) +
        (show
          ? ghost(boat(119, 115) + walker(119, 115, 1.2)) +
            boat(39, 115) +
            walker(239, 115, 1.2) +
            dash(119, 31, 119, 139, gray) +
            dash(39, 62, 39, 117, gray) +
            dash(239, 32, 239, 69, gray) +
            velocity(119, 35, 120, '人对岸 3 m') +
            velocity(119, 67, -80, '船对岸 2 m', rust) +
            label(294, 138, '终态', ink, 13)
          : boat(119, 115) +
            walker(119, 115, 1.2) +
            velocity(119, 40, 200, '相对船走 5 m') +
            label(74, 83, '60 kg', ink, 14) +
            label(220, 109, '90 kg', brick, 14)) +
        proof(show, '以岸为参照物，设船向左移动 x 米', '60(5 − x) = 90x，船向左移动 2 m')
      )
    }
  )
  read(
    'PS113b',
    '小球射入沙袋不再出来，随后一起升高 0.20 米',
    '先由上摆高度反推共同速度，再用碰撞瞬间的水平动量守恒求小球速度',
    (show) => {
      const sack = (x, y) =>
        g(
          x,
          y,
          p('M-5 -19H5L3 -13L15 -6L17 6L13 15H-13L-17 6L-15 -6L-3 -13Z', ink, 1.8, '#c79453') +
            r(-9, -6, 6, 17, '#f9d792') +
            r(-3, -9, 6, 17, '#edbf76') +
            r(-6, -14, 12, 4, edge) +
            r(7, -1, 5, 11, '#a36237')
        )
      return (
        shelf(76, 8, 285, 9, 'slate') +
        l(152, 17, 152, 117, edge, 2) +
        l(152, 17, 232, 77, edge, 2) +
        arc(152, 17, 100, 37, 90, teal, 1.5, '4 4') +
        sack(152, 117) +
        sack(232, 77) +
        ball(33, 117, 7) +
        ball(226, 77, 7) +
        t(33, 96, 'm', brick) +
        t(118, 143, '3m', ink, 13) +
        velocity(45, 117, 77, show ? '8 m/s' : 'u', rust) +
        dash(252, 77, 311, 77) +
        dash(171, 117, 311, 117) +
        dim(285, 77, 285, 117, gray) +
        label(312, 102, '0.20 m', edge, 13) +
        (show
          ? velocity(174, 135, 62, '2 m/s') + label(250, 44, 'v² = 2gh', teal, 14)
          : label(73, 55, '射入后留在袋内', edge, 13)) +
        proof(show, '碰撞和上摆分成两段，分别找守恒量', '上摆初速为 2 m/s，碰撞满足 mu = 4m × 2')
      )
    }
  )

  read(
    'PS121a',
    '同一弹簧振子在平衡点两侧，加速度与位移满足 a = −16x',
    '直线斜率为负，其大小为角频率的平方',
    (show) => {
      return (
        strip(17, 31, 12, 68) +
        rail(26, 92, 133) +
        spring(29, 73, 92) +
        crate(109, 92, 34, 37, 'jade') +
        dash(71, 40, 71, 120, gray) +
        label(70, 137, '平衡点', edge, 13) +
        arrow(71, 43, 109, 43, blue) +
        label(92, 34, 'x', blue) +
        (show ? arrow(109, 72, 61, 72, rust) + label(46, 66, 'a', brick) : '') +
        grid(166, 25, 168, 104, 21, 13) +
        arrow(163, 77, 344, 77, edge) +
        arrow(250, 132, 250, 13, edge) +
        l(166, 25, 334, 129, teal, 2.7) +
        t(264, 20, 'a') +
        t(336, 69, 'x') +
        t(235, 95, 'O', gray, 13) +
        (show
          ? dash(250, 116, 313, 116, teal) +
            dash(313, 77, 313, 116, rust) +
            label(295, 44, '−ω² = −16', brick, 13)
          : label(295, 44, 'a = −16x', teal)) +
        proof(show, 'a 和 x 使用国际单位，读出图线的斜率', 'a = −ω²x，ω = √16 = 4 rad/s')
      )
    }
  )
  read(
    'PS121b',
    '简谐振动图中标记的点在横轴上方，图线向下倾斜',
    '曲线切线斜率为负，加速度也为负。振子加速，离原点越来越近',
    (show) => {
      const point = (x) => [x, 78 - 47 * sin((PI * (x - 37)) / 134)]
      const [u, v] = point(137.5)
      return (
        plot(37, 137, 270, 104, 't', 'x', 78) +
        curve(point, 37, 305) +
        dash(u, 78, u, v, blue) +
        dot(u, v, 4, brick) +
        label(u + 15, v - 8, 'P', brick) +
        (show
          ? l(u - 35, v - 27.3, u + 35, v + 27.3, rust, 2) +
            arrow(u + 7, v + 5.5, u + 35, v + 27.3, rust) +
            label(239, 36, '斜率为负，v ＜ 0', brick, 13) +
            label(243, 60, 'x ＞ 0，a ＜ 0', blue, 13) +
            label(101, 116, '靠近平衡位置', pine, 13)
          : label(237, 45, 'x ＞ 0', blue)) +
        proof(show, 'P 点对应的时刻，振子是远离还是靠近原点？', 'v 与 a 同向，速率增大。|x| 变小，|a| 也变小')
      )
    }
  )
  read(
    'PS121c',
    '振幅 6 厘米，周期 0.8 秒，考查连续 1.2 秒走过的路程',
    '三个半周期内每段路程均为 2A，与开始时的位置无关',
    (show) => {
      const wave = (j) =>
        curve((x) => [33 + 98 * x, 74 - 42 * sin((x + 0.25) * PI)], j, j + 1, j === 1 ? blue : teal, 2.7)
      return (
        pad(8, 6, 344, 139) +
        arrow(33, 74, 337, 74, edge, 1.4) +
        t(344, 83, 't', ink, 13) +
        dash(33, 32, 327, 32) +
        dash(33, 116, 327, 116) +
        t(32, 23, '+A', edge, 13) +
        t(32, 136, '−A', edge, 13) +
        rep(
          3,
          (j) =>
            wave(j) +
            (show
              ? dash(33 + 98 * j, 35, 33 + 98 * j, 127, gray) +
                label(82 + j * 98, 136, '12 cm', j === 1 ? blue : teal, 13)
              : '')
        ) +
        (show
          ? dash(327, 35, 327, 127, gray) + label(180, 23, '0.4 s × 3', teal)
          : dim(66, 17, 262, 17, gray) + label(164, 22, 'T = 0.8 s', blue)) +
        proof(show, '任取起点，图示为其中一段振动记录', '每半周期走 2A，路程为 3 × 12 = 36 cm')
      )
    }
  )
  read(
    'PS122a',
    '同地两次实验，摆长从 0.25 米变到 1 米且球质量加倍',
    '小摆角时周期与质量无关，摆长增为四倍，周期增为两倍',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 59 + i * 178,
            L = i ? 100 : 25,
            [u, v] = xy(x, 26, L, 84)
          return (
            shelf(x - 33, 16, x + 34, 10, 'slate') +
            dash(x, 26, x, 137) +
            l(x, 26, u, v, ink, 2) +
            ball(u, v, i ? 10 : 8, i ? 'ochre' : 'jade') +
            dim(x + 45, 26, x + 45, 26 + L, gray) +
            label(x + 78, i ? 83 : 46, i ? '1.00 m' : '0.25 m', blue, 13) +
            label(x - 24, v + 4, i ? '2m' : 'm', edge) +
            (show ? label(x - 17, 93, i ? '2T' : 'T', teal, 15) : '')
          )
        }) +
        split(180, 13, 126) +
        proof(show, '从悬点量到球心，两次摆角都很小', 'T = 2π√(L/g)，周期之比为 √4 = 2')
      )
    }
  )
  read(
    'PS122b',
    '单摆周期平方对摆长的图线斜率为每米 4.0 平方秒',
    '斜率等于四倍 π 平方除以 g，读横纵轴后代入',
    (show) => {
      return (
        plot(42, 122, 246, 89, '', 'T² / s²') +
        t(328, 141, 'L / m', ink, 13) +
        l(42, 122, 288, 31, teal, 2.7) +
        dot(288, 31, 4, teal) +
        (show
          ? dash(288, 31, 288, 122, blue) +
            dash(42, 31, 288, 31, gray) +
            t(24, 36, '4.0', blue, 13) +
            t(288, 139, '1.0', blue, 13) +
            label(236, 98, 'k = 4π²/g', teal)
          : label(133, 58, 'k = 4.0 s²/m', blue)) +
        t(29, 137, 'O', edge, 13) +
        proof(show, '横轴是摆长，纵轴是周期的平方', 'g = 4π²/k ≈ 9.87 m/s²')
      )
    }
  )
  read(
    'PS123a',
    '地面以 12 赫兹振动，机器的固有频率为 20 赫兹',
    '稳定受迫振动跟随驱动，振幅在接近固有频率时可能显著增大',
    (show) => {
      return (
        face(27, 39, 107, 57, 'slate', ice) +
        rotor(57, 68, 23, 'azure', 5, 25) +
        rep(3, (i) => r(95, 53 + 11 * i, 27, 5, edge)) +
        rep(2, (i) => panel(38 + 66 * i, 96, 14, 15, 'slate')) +
        rail(15, 111, 131, 8) +
        t(80, 24, '固有 20 Hz', ink) +
        t(84, 138, '驱动 12 Hz', blue) +
        arrow(147, 101, 147, 127, blue, 2, 7, '', true) +
        rep(2, (i) => {
          const y = 49 + 68 * i
          return (
            t(253, y - 23, i ? '地面' : '稳态的机器', ink, 13) +
            l(168, y, 338, y, light, 1.3) +
            (i || show
              ? curve(
                  (q) => [168 + 170 * q, y - (i ? 14 : 19) * sin(6 * PI * q)],
                  0,
                  1,
                  i ? blue : teal,
                  2.3,
                  96
                )
              : label(253, y + 6, '？'))
          )
        }) +
        proof(show, '比较相同时间内，地面和机器的振动次数', '稳定后机器跟着驱动振动，频率为 12 Hz')
      )
    }
  )

  read(
    'PS124a',
    '绳上传播的波与一个带标记的质点，频率 5 赫兹，波长 0.8 米',
    '经过一个周期，波形向右走一个波长，标记回到原位且速度也相同',
    (show) => {
      const rope = (y, second) =>
        l(19, y, 341, y, light, 1.4) +
        curve((x) => [x, y - 20 * sin(((x - 36) * PI) / 72)], 24, 336, teal, 2.2, 96) +
        ball(108, y, 6, 'clay') +
        (show
          ? arrow(108, y - 7, 108, y - 23, rust, 2) +
            t(92, y + 4, 'P', brick, 13) +
            o(second ? 216 : 72, y - 20, 6, 'none', blue, 2)
          : '')
      return show
        ? dash(108, 40, 108, 130) +
            rope(50, false) +
            rope(119, true) +
            arrow(72, 23, 216, 23, blue, 1.8) +
            label(144, 17, '波峰前进 0.8 m', blue, 13) +
            label(270, 84, '间隔 0.2 s', edge, 13) +
            proof(true, '', 'T = 1/f = 0.2 s，标记 P 的位置和速度复原')
        : pad(8, 7, 344, 135) +
            rope(86, false) +
            label(108, 68, 'P', brick) +
            label(180, 131, '绳上的标记', edge, 13) +
            dim(72, 42, 216, 42, gray) +
            label(144, 34, '0.8 m', blue) +
            velocity(253, 42, 61, '5 Hz') +
            proof(false, '波形向右传播，0.2 s 后 P 的振动状态怎样？', '')
    }
  )
  read(
    'PS124b',
    '一列右行波经过平衡位置上的 P，波形从左往右上升',
    '把波形稍向右平移。P 的位移即将为负，此刻向下运动且速率最大',
    (show) => {
      const wave = (q) => [q, 83 - 36 * sin(((q - 173) * PI) / 107)]
      return (
        pad(7, 5, 346, 141) +
        arrow(19, 83, 339, 83, gray, 1.5) +
        curve(wave, 23, 326) +
        ball(173, 83, 6, 'clay') +
        label(163, 63, 'P', brick) +
        velocity(81, 35, 64, '传播') +
        (show
          ? curve((q) => [q, wave(q - 21)[1]], 44, 333, blue, 2, 74, '5 4') +
            arrow(173, 90, 173, 136, rust, 2.6) +
            label(238, 132, 'P 向下运动', brick, 13) +
            label(258, 28, '虚线为稍后波形', blue, 13)
          : label(245, 135, '平衡位置处', edge, 13)) +
        proof(show, '标记 P 在波形上升的一段，波形向右平移', 'P 的位移将变负，经过平衡位置时速率最大')
      )
    }
  )
  read(
    'PS124c',
    '波长 4 米的两帧波形，后一帧比前一帧向右错开 1 米',
    '相同的两帧间波峰可多走整数个波长，走 5 米才符合速度范围',
    (show) => {
      return (
        pad(7, 5, 346, 141) +
        l(24, 85, 337, 85, gray, 1.2) +
        rep(2, (j) =>
          curve(
            (x) => [x, 85 - 29 * cos(((x - 64 - 32 * j) * PI) / 64)],
            19,
            341,
            j ? blue : teal,
            2.4,
            128,
            j ? '5 4' : 'none'
          )
        ) +
        dot(64, 56, 4, teal) +
        dot(show ? 224 : 96, 56, 4, blue) +
        dim(64, 43, show ? 224 : 96, 43, edge) +
        label(show ? 144 : 80, 31, show ? '1 + 4 = 5 m' : '1 m', pine) +
        label(275, 27, '间隔 0.50 s', edge, 13) +
        (show
          ? label(179, 137, '2、10、18、…  m/s', blue, 14)
          : dim(192, 130, 320, 130, gray) + label(256, 134, '4 m', teal, 13)) +
        proof(show, '虚线是后一帧，波速在 6 到 15 m/s 之间', 'v = (1 + 4n) ÷ 0.50，只有 10 m/s 符合')
      )
    }
  )
  function rippleWindow(x, period, tight) {
    return g(
      x,
      0,
      r(0, 8, 164, 106, ice) +
        rep(Math.floor(64 / period) + 1, (j) => l(66 - period * j, 10, 66 - period * j, 112, sea, 1.9)) +
        strip(76, 8, 10, 40, 'slate') +
        strip(76, 74, 10, 40, 'slate') +
        rep(Math.floor(65 / period) + 1, (j) => {
          const radius = 8 + period * j,
            limit = tight
              ? Math.min(42, (Math.atan(16 / radius) * 180) / PI + 4)
              : Math.min(72, (Math.asin(Math.min(1, 51 / radius)) * 180) / PI)
          return arc(86, 61, radius, -limit, limit, blue, 1.8)
        }) +
        arrow(10, 61, 64, 61, edge, 1.8)
    )
  }
  read(
    'PS125a',
    '同一水深下，平面水波射向等宽狭缝',
    '降低频率，波速近似不变，波长变大，缝宽与波长的比值减小，衍射更明显',
    (show) => {
      return (
        rippleWindow(10, 9, true) +
        t(92, 137, show ? '波长小于缝宽' : '原来的波纹', edge, 13) +
        (show
          ? rippleWindow(186, 28, false) + t(268, 137, '波长接近缝宽', teal, 13)
          : face(196, 24, 144, 88, 'slate', ivory) +
            t(268, 52, '水深不变') +
            t(268, 78, '缝宽固定') +
            t(268, 135, '怎样调频率？', blue, 13)) +
        proof(show, '看一看狭缝后面，波纹能扩展多远', 'λ = v/f，降低频率可使衍射更明显')
      )
    }
  )
  read(
    'PS125b',
    '两同相波源到 P 的距离分别为 1.0 和 1.8 米',
    '路程差为两个波长，相位相同。合振幅最大，振动中仍会过零',
    (show) => {
      return (
        (show
          ? pad(8, 7, 344, 139) +
            arrow(30, 79, 329, 79, edge, 1.5) +
            t(337, 95, 't', edge, 13) +
            rep(2, (j) =>
              curve(
                (x) => [x, 79 - (1 + j) * 23 * sin(((x - 42) * PI) / 123)],
                42,
                320,
                j ? teal : blue,
                j ? 2.8 : 2,
                84
              )
            ) +
            dot(165, 79, 5, rust) +
            dash(165, 82, 165, 130, rust) +
            label(162, 143, '过零', brick) +
            label(219, 28, '合振动', teal, 13) +
            arrow(103, 98, 103, 57, blue, 1.3, 6) +
            label(101, 113, '单个分振动', blue, 13)
          : r(8, 6, 344, 141, ice) +
            rep(2, (j) => {
              const x = 128 + j * 64
              return (
                rep(2, (i) => o(x, 51, 10 + i * 32, 'none', j ? blue : teal, 1.3)) +
                dot(x, 51, 4, j ? blue : teal) +
                t(x, 104, j ? 'S₂' : 'S₁', ink, 14)
              )
            }) +
            l(48, 51, 128, 51, edge, 2) +
            l(48, 51, 192, 51, blue, 1.55, '3 4') +
            ball(48, 51, 6) +
            t(30, 56, 'P', brick) +
            label(86, 34, '1.0 m') +
            dim(48, 122, 192, 122, gray) +
            label(120, 127, '1.8 m', edge, 13) +
            t(286, 46, '同相发波', teal) +
            t(286, 80, 'λ = 0.4 m', blue)) +
        proof(show, '两列波都已到达 P 点，P 还会过零吗？', '路程差为 2λ，振幅最大，位移仍会过零')
      )
    }
  )
  read(
    'PS126a',
    '列车向右远离站台上的听者，喇叭持续发声',
    '后一个波峰要多走一段距离，到达间隔增大，听者感到音调降低',
    (show) => {
      return (
        coast(127) +
        pier(0, 114, 88, 27) +
        rail(85, 117, 360, 10) +
        walker(45, 114, 1.35) +
        railcar(263, 117, 'azure') +
        railcar(209, 117, 'jade') +
        velocity(249, 49, 73, '远离') +
        ball(216, 90, 5, 'ochre') +
        rep(4, (j) => arc(216 - j * 10, 90, 13 + 25 * j, 161, 209, blue, 2.15)) +
        (show
          ? dash(98, 50, 98, 84) +
            dash(133, 50, 133, 84) +
            dim(98, 49, 133, 49, teal) +
            label(113, 31, '波峰间距变大', teal, 13) +
            label(54, 141, '听者静止', edge, 13)
          : label(78, 31, '列车持续鸣笛', blue)) +
        proof(show, '看远离列车一侧的声波如何到达站台', '相邻波峰到达间隔变长，音调降低')
      )
    }
  )
})()
