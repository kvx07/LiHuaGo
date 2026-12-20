'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    pine,
    teal,
    mint,
    ice,
    blue,
    brick,
    rust,
    peach,
    sun,
    rep,
    p,
    l,
    o,
    ellipse,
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
    curve,
    arc,
    ball,
    panel,
    split,
  } = islandInk
  const { coast, rail, cart, auto, crate, spring, pulley } = inkMachines
  const { face, bracket, pad } = benchInk
  const { strip } = inkLab

  const { PI, cos, sin, sqrt } = Math
  const { read, proof, route, plot, velocity, road, ghost, signal } = studyInk

  read('PB211a', '水平移箱，拉力与水平位移成六十度角', '水平拉力分量为 10 N，竖直分量不做功', (show) => {
    return (
      rail(12, 116, 346) +
      crate(65, 116, 61, 46, 'jade') +
      ghost(crate(295, 116, 61, 46, 'jade')) +
      arrow(95, 95, 140, 17.06, teal, 2.6) +
      dash(95, 95, 177, 95, gray) +
      arc(95, 95, 28, -60, 0, gray) +
      label(139, 78, '60°', edge, 13) +
      label(174, 22, '20 N', teal, 14) +
      (show
        ? dash(140, 17, 140, 95, rust) + arrow(95, 95, 140, 95, rust, 2.4) + label(194, 100, '10 N', brick)
        : '') +
      dim(65, 137, 295, 137, edge) +
      label(180, 142, '3 m', edge, 13) +
      proof(show, '箱子沿地面前进，拉力斜向上', '沿位移方向取分量，W = 20 × 0.5 × 3 = 30 J')
    )
  })
  read('PB211b', '起重机把货物匀速向上提升', '输出功率 1 kW 占输入的 80%，所以输入为 1.25 kW', (show) => {
    const steel =
      strip(29, 12, 11, 133, 'slate') +
      bracket(20, 13, 112) +
      p('M34 76L108 21', edge, 4) +
      pulley(94, 32, 12) +
      l(106, 32, 106, 84, edge, 2.8) +
      crate(106, 122, 72, 40, 'ochre') +
      label(106, 107, '200 kg', ink, 13) +
      arrow(150, 113, 150, 63, teal, 2.7) +
      label(151, 50, '0.50 m/s', teal, 12.5) +
      rail(12, 145, 160, 7)
    return (
      steel +
      route(
        [
          ['输入', show ? '1 250 W' : '？'],
          ['效率', '80%', brick],
          ['输出', show ? '1 000 W' : '匀速提升', pine],
        ],
        192,
        20,
        151,
        40
      ) +
      proof(show, 'g 取 10 m/s²，先分清哪一端是输入', 'P出 = mgv = 1 000 W，再除以 0.80')
    )
  })
  read('PB211c', '汽车在水平道路上向右运动，功率恒定', '由功率求牵引力，再减去反向的阻力', (show) => {
    return (
      coast(115) +
      road(115) +
      auto(163, 115, 'jade', 1.25) +
      velocity(122, 98, -66, '阻力 2 kN', rust) +
      (show ? velocity(204, 98, 99, '牵引力 3 kN', teal) : label(269, 94, '牵引力待求', pine)) +
      velocity(163, 45, 92, '车速 20 m/s', blue) +
      (show ? label(69, 39, 'F = P/v', pine, 15) : tag(67, 39, '60 kW', edge, 14)) +
      proof(show, '当前车速下，牵引力与阻力平衡吗？', '60 ÷ 20 = 3 kN，合力向前，大小 1 kN')
    )
  })
  read('PB212a', '质量不变，比较初末速率', '末动能是初动能的九倍，增加的八份来自合力做功', (show) => {
    return (
      cart(52, 115, 'slate') +
      cart(136, 115, 'slate') +
      rail(14, 115, 175) +
      velocity(52, 67, 22, '2 m/s', blue) +
      velocity(136, 67, 66, '6 m/s') +
      (show
        ? split(213, 15, 128) +
          rep(9, (i) =>
            panel(239 + (i % 3) * 30, 20 + Math.floor(i / 3) * 30, 27, 27, i ? 'jade' : 'ochre')
          ) +
          t(282, 131, '1 份 + 8 份', pine, 13)
        : t(273, 88, '质量相同', edge, 14)) +
      proof(show, '比较的是增加量和初始值', '动能之比为 6²/2² = 9，合力做功为初动能的 8 倍')
    )
  })
  read('PB212b', '力随位置线性变化，末态力为负值', '正功 9 J 减去负功的大小 1 J，净功为 8 J', (show) => {
    return (
      plot(52, 130, 264, 96, 'x / m', 'F / N', 106) +
      (show ? f('M52 34L232 106H52Z', '#bfeadb') + f('M232 106H292V130Z', '#ffbe9e') : '') +
      l(52, 34, 292, 130, teal, 2.5) +
      dash(292, 106, 292, 130, brick) +
      dash(52, 130, 292, 130, gray) +
      t(36, 39, '6', ink, 13) +
      t(33, 134, '−2', ink, 13) +
      t(36, 113, '0', ink, 13) +
      t(292, 98, '4', ink, 13) +
      (show
        ? label(232, 125, '3', edge, 13) + label(106, 88, '+9 J', pine) + label(288, 146, '−1 J', brick)
        : '') +
      proof(show, '物体从 x = 0 单向移到 x = 4 m', '横轴上方做正功，下方做负功，9 − 1 = 8 J')
    )
  })
  read('PB213a', '物体从零势能面上方到达其下方', '向下跨过零势能面，下降四米，重力做正功', (show) => {
    return (
      pad(8, 8, 344, 139) +
      dash(23, 100, 332, 100, blue) +
      label(286, 92, '零势能面', blue, 13) +
      ball(115, 25, 10, 'ochre') +
      ball(115, 125, 10, 'ochre') +
      arrow(115, 41, 115, 109, teal, 2.5) +
      dim(45, 25, 45, 100) +
      label(70, 65, '3 m', edge, 13) +
      dim(45, 100, 45, 125) +
      label(70, 120, '1 m', edge, 13) +
      (show
        ? label(194, 31, '60 J', pine) +
          label(194, 130, '−20 J', brick) +
          dim(147, 25, 147, 125, teal) +
          label(168, 68, '4 m', pine)
        : label(186, 31, '2 kg', ink) + label(249, 55, 'g = 10 m/s²', ink, 13)) +
      proof(show, '注意初末位置在参考面的两侧', '重力做功 W = 60 − (−20) = 80 J')
    )
  })
  read('PB213b', '从压缩两厘米到伸长两厘米', '两端点形变量大小相同，初末弹性势能相等', (show) => {
    return (
      strip(24, 15, 12, 124, 'slate') +
      dash(185, 10, 185, 145, gray) +
      rep(3, (i) => {
        const y = 33 + i * 44,
          x = 149 + i * 36
        return (
          spring(35, y, x, 7, 9) +
          ball(x, y, 5, i === 1 ? 'slate' : 'jade') +
          t(250, y + 5, ['压缩 2 cm', '原长', '伸长 2 cm'][i], i === 1 ? edge : pine, 13, 'start')
        )
      }) +
      (show
        ? arrow(150, 55, 185, 55, rust) +
          label(113, 60, '正功', brick, 13) +
          arrow(185, 99, 221, 99, teal) +
          label(147, 103, '负功', pine, 13)
        : '') +
      proof(show, '整个过程都在弹性限度内', '初末弹性势能相同，弹力的总功为零')
    )
  })
  read(
    'PB214a',
    '由静止释放，重物下降四十厘米，轻物上升相同距离',
    '重物损失 12 焦，轻物增加 4 焦，系统增加 8 焦动能',
    (show) => {
      return (
        bracket(25, 11, 122) +
        strip(80, 19, 11, 23, 'slate') +
        pulley(85, 47, 30) +
        p('M55 108V47A30 30 0 0 1 115 47V87', edge, 2.6) +
        crate(55, 142, 53, 35, 'jade') +
        label(55, 129, '3 kg', ink, 13) +
        crate(115, 118, 47, 31, 'ochre') +
        label(115, 107, '1 kg', ink, 13) +
        arrow(18, 81, 18, 121, teal, 2.6) +
        arrow(150, 100, 150, 60, rust, 2.6) +
        (show
          ? route(
              [
                ['重物', '−12 J'],
                ['轻物', '+4 J'],
                ['总动能', '+8 J', pine],
              ],
              176,
              20,
              167,
              40
            )
          : route(
              [
                ['下降', '0.4 m'],
                ['g', '10 m/s²'],
                ['轻绳', '不可伸长'],
              ],
              176,
              20,
              167,
              40
            )) +
        proof(show, '轻绳跨过光滑轻滑轮', '两物体速率相等，½ × (3 + 1)v² = 8，v = 2 m/s')
      )
    }
  )
  read(
    'PB214b',
    '纸带上选两个位置，记录重锤下落过程',
    '等式两端都有质量，检验单位质量的能量变化即可',
    (show) => {
      return (
        face(37, 12, 44, 132, 'ochre', ivory) +
        [21, 26, 33, 42, 53, 66, 81, 98, 117, 138]
          .map((z, i) => dot(59, z, i === 2 || i === 8 ? 3.6 : 2, i === 2 || i === 8 ? rust : ink))
          .join('') +
        label(23, 38, 'A', ink) +
        label(23, 122, 'B', ink) +
        dim(98, 33, 98, 117, edge) +
        label(117, 80, 'h', edge) +
        (show
          ? route(
              [
                ['势能减少', 'mgh', pine],
                ['动能增加', '½m(vB²−vA²)', blue],
                ['两侧同除', 'm', brick],
              ],
              139,
              20,
              206,
              40
            )
          : route(
              [
                ['A 点速度', 'vA'],
                ['B 点速度', 'vB'],
                ['重锤质量', 'm'],
              ],
              151,
              20,
              190,
              40
            )) +
        proof(show, '从纸带独立测出速度和高度差', '比较 gh 和 ½(vB² − vA²)，不必称重')
      )
    }
  )
  read(
    'PB214c',
    '木块和木板向右的对地位移分别为六米和两米',
    '摩擦生热取决于相对滑动距离，四米乘五牛',
    (show) => {
      return (
        rail(12, 119, 345) +
        strip(83, 99, 244, 20, 'sand') +
        ghost(strip(23, 99, 60, 20, 'sand') + crate(71, 99, 48, 38, 'slate')) +
        crate(251, 99, 48, 38, 'jade') +
        velocity(71, 43, 180, '块移动 6 m') +
        arrow(23, 142, 83, 142, brick, 2.4) +
        t(132, 146, '板移动 2 m', brick, 13) +
        (show
          ? dash(131, 50, 131, 98, brick) + dim(131, 54, 251, 54, edge) + label(180, 77, '相对滑动', ink, 13)
          : '') +
        proof(show, '滑动摩擦力大小为 5 N', '相对滑动 6 − 2 = 4 m，Q = 5 × 4 = 20 J')
      )
    }
  )

  read(
    'PB214d',
    '物块相对木板的速度均匀减小，之后保持相对静止',
    '相对速度和时间围成的面积，就是物块相对木板向右滑行的距离',
    (show) => {
      return (
        plot(48, 128, 269, 87, 't / s', '相对速度 / (m·s⁻¹)') +
        (show ? f('M49 41L247 128H49Z', '#b8ead5') : '') +
        l(48, 41, 247, 128, teal, 2.5) +
        l(247, 128, 316, 128, teal, 2.6) +
        t(35, 46, '6', ink, 13) +
        t(35, 143, '0', ink, 13) +
        t(247, 144, '2', ink, 13) +
        (show ? label(119, 107, '6 m', pine) : tag(257, 52, '从左端滑入', edge, 13)) +
        proof(show, '忽略物块大小，2 s 后不再相对运动', '最短板长等于相对位移，½ × 6 × 2 = 6 m')
      )
    }
  )
  read('PB221a', '此刻速度向东，合外力向东北', '沿速度方向的分力使速率增大，向北的分力使轨迹偏转', (show) => {
    return (
      pad(12, 13, 336, 130) +
      ball(78, 117, 7, 'ochre') +
      arrow(78, 117, 252, 117, blue, 2.8) +
      label(261, 135, 'v 向东', blue, 13) +
      arrow(78, 117, 162, 33, rust, 2.8) +
      label(171, 25, 'F', brick, 15) +
      (show
        ? dash(78, 33, 162, 33, gray) +
          dash(162, 33, 162, 117, gray) +
          arrow(78, 117, 78, 33, teal, 2.7) +
          arrow(78, 117, 162, 117, teal, 2.7) +
          p('M78 117Q186 117 261 50', pine, 2, 'none', '4 4') +
          label(243, 77, '向北偏', pine, 13) +
          label(121, 138, '加速', pine, 13)
        : arrow(308, 85, 308, 47, ink, 1.8) + label(308, 35, '北', ink, 13)) +
      proof(show, '图中有此刻的速度和合外力', '一个分力改变速率，另一个改变方向')
    )
  })
  read(
    'PB221b',
    '河水沿岸向右流动，船要直达正对岸',
    '船对水的沿岸分量抵消水流，剩下的横渡分量才使船到达对岸',
    (show) => {
      const boat = (x, y) =>
        g(
          x,
          y,
          f('M-12 11V-7L0 -17L12 -7V11Z', ink) +
            f('M-9 8V-6L0 -13L9 -6V8Z', peach) +
            chip(-5, -5, 10, 10, white),
          show ? -36.87 : 0
        )
      if (show)
        return (
          pad(8, 8, 344, 139) +
          arrow(160, 126, 88, 30, teal, 2.6) +
          arrow(88, 30, 160, 30, blue, 2.6) +
          arrow(160, 126, 160, 30, brick, 2.6) +
          t(123, 22, '水速 3', blue, 13) +
          t(78, 81, '船速 5', teal, 13) +
          label(243, 86, '横渡分量 4 m/s', brick) +
          boat(160, 126) +
          proof(true, '', '先抵消水流，横渡用时 60 ÷ 4 = 15 s')
        )
      return (
        r(8, 24, 344, 100, '#bbe8eb') +
        strip(8, 14, 344, 10, 'jade') +
        strip(8, 124, 344, 10, 'jade') +
        rep(18, (j) => r(18 + ((j * 59) % 306), 34 + ((j * 13) % 85), 14, 2, white)) +
        dim(44, 24, 44, 124, gray) +
        label(71, 85, '60 m', ink, 13) +
        dash(135, 23, 135, 124, teal, 2) +
        dot(135, 23, 4, teal) +
        dot(135, 124, 4, teal) +
        velocity(214, 60, 78, '水速 3 m/s', blue) +
        label(236, 105, '船对水 5 m/s', ink, 13) +
        proof(false, '虚线是要求的对地航线，船头方向待定', '')
      )
    }
  )
  const launch = (show, arcTrack) => {
    const x = 78,
      y = 64,
      speed = arcTrack ? 4 : 6,
      d = speed * 32,
      h = 80
    return (
      coast(y + h) +
      (arcTrack
        ? arc(x, y - 48, 55, 90, 180, edge, 4) + arc(x, y - 48, 59, 90, 180, light, 3)
        : strip(10, 71, 74, 73, 'slate') + bracket(8, 71, 77)) +
      rail(8, y + h, 351, 7) +
      dim(104, y, 104, y + h, edge) +
      label(143, 110, '1.25 m', edge, 13) +
      velocity(x, 64, speed * 14, speed + ' m/s', blue) +
      ball(x, y, 7, 'ochre') +
      (show
        ? curve((u) => [x + d * u, y + h * u * u], 0, 1, teal, 2.4) +
          rep(5, (j) => dot(x + (d * (j + 1)) / 5, y + h * ((j + 1) / 5) ** 2, 3, teal)) +
          dash(x, y + h, x + d, y + h, teal) +
          label(258, 44, 't = 0.50 s', pine, 14)
        : tag(255, 43, 'g = 10 m/s²', edge, 13)) +
      proof(
        show,
        arcTrack ? '球离开轨道后，速度沿水平切线' : '球从平台水平飞出，忽略空气阻力',
        '先求下落时间，再求射程 ' + speed + ' × 0.50 = ' + speed / 2 + ' m'
      )
    )
  }
  read('PB222a', '平台离地 1.25 米，小球水平飞出', '水平方向匀速，竖直方向自由落体', (show) =>
    launch(show, false)
  )
  read(
    'PB222b',
    '平抛小球再次落在斜面上，斜面倾角的正切为 0.40',
    '速度沿曲线切线，位移沿斜面。速度偏角正切为斜面倾角正切的两倍',
    (show) => {
      const x = 36,
        y = 32,
        d = 205
      return (
        f('M26 28L321 146H26Z', '#dee9dc') +
        l(26, 28, 321, 146, edge, 2.7) +
        curve((k) => [x + d * k, y + d * 0.4 * k * k], 0, 1, teal, 2.3) +
        ball(x, y, 6, 'ochre') +
        velocity(x, y, 63, 'v₀', blue) +
        dot(241, 114, 4, ink) +
        label(108, 117, 'tan α = 0.40', edge, 14) +
        (show
          ? l(241, 114, 333, 114, gray, 1.8) +
            arrow(211, 90, 281, 146, rust, 2.7) +
            arc(241, 114, 26, 0, 38.66, brick) +
            label(312, 137, 'θ', brick, 15) +
            tag(246, 40, 'vᵧ / vₓ = 2y / x', pine, 13)
          : dash(36, 32, 222, 32, gray) +
            arc(36, 32, 56, 0, 21.8, blue, 1.6) +
            label(128, 54, 'α', blue, 14)) +
        proof(show, '区分斜面方向与落地前一刻的速度方向', 'tan θ = 2 tan α = 0.80')
      )
    }
  )
  read(
    'PB222c',
    '初速度水平分量为 8 m/s，竖直分量为 6 m/s',
    '最高点的竖直速度为零，水平速度保持八米每秒',
    (show) => {
      return (
        coast(142) +
        ball(57, 123, 6, 'ochre') +
        arrow(57, 123, 121, 123, blue, 2.1) +
        arrow(57, 123, 57, 75, brick, 2.1) +
        t(92, 140, '8 m/s', ink, 13) +
        label(32, 89, '6 m/s', brick, 13) +
        (show
          ? curve((q) => [57 + 192 * q, 123 - 72 * (2 * q - q * q)], 0, 1.4, teal, 2.3) +
            ball(249, 51, 5, 'ochre') +
            dash(249, 51, 249, 123, teal) +
            velocity(249, 51, 64, '8 m/s', blue) +
            label(177, 23, '竖直速度为 0', pine, 13)
          : arrow(57, 123, 121, 75, teal, 2.5) +
            label(140, 66, '初速度', pine, 13) +
            tag(251, 57, 'g = 10 m/s²', edge, 13)) +
        proof(show, '斜向上抛出，忽略空气阻力', '上升 0.60 s，水平前进 8 × 0.60 = 4.8 m')
      )
    }
  )

  read(
    'PB223a',
    '两个轮子用不打滑的皮带传动，半径比一比三',
    '轮缘线速度相同，大轮转一周所需时间是小轮的三倍',
    (show) => {
      const a = Math.asin(36 / 187),
        u = sin(a),
        v = cos(a)
      return (
        pad(8, 10, 344, 134) +
        pulley(65, 76, 18) +
        pulley(252, 76, 54) +
        arc(65, 76, 18, 90 + (a * 180) / PI, 270 - (a * 180) / PI, ink, 2.8) +
        arc(252, 76, 54, -90 - (a * 180) / PI, 90 + (a * 180) / PI, ink, 2.8) +
        rep(2, (j) =>
          l(65 - 18 * u, 76 + (j ? 1 : -1) * 18 * v, 252 - 54 * u, 76 + (j ? 1 : -1) * 54 * v, ink, 3)
        ) +
        label(63, 119, '半径 r', ink, 13) +
        label(251, 81, '半径 3r', ink, 13) +
        (show ? arrow(78, 45, 149, 31, teal, 2.5) + label(142, 84, '轮缘等速', pine, 13) : '') +
        proof(show, '同一条皮带，两轮之间没有打滑', '一周走过 2πr，周期比等于半径比 1 ∶ 3')
      )
    }
  )
  read(
    'PB223b',
    '水平弯道仅由静摩擦提供向心力',
    '速率翻倍，临界向心力相同，最小转弯半径必须变为四倍',
    (show) => {
      return (
        pad(5, 7, 350, 139) +
        arc(140, 131, 95, 185, 350, edge, 26) +
        arc(140, 131, 95, 185, 350, ivory, 1.7, '7 5') +
        g(140, 36, strip(-17, -9, 34, 18, 'clay') + chip(-6, -8, 16, 16, ice)) +
        arrow(140, 36, 140, 122, teal, 2.6) +
        dot(140, 131, 4, ink) +
        label(167, 93, 'f', pine, 15) +
        velocity(165, 36, 62, 'v', blue) +
        (show
          ? route(
              [
                ['速率', '2v'],
                ['平方', '4v²'],
                ['半径', '4r'],
              ],
              249,
              17,
              103,
              39
            )
          : t(291, 76, '同一车', edge, 13) + t(291, 101, '同一路面', edge, 13)) +
        proof(show, '考虑刚好不发生侧滑的情形', 'f最大 = mv²/r，速率翻倍就要四倍半径')
      )
    }
  )
  read('PB223c', '刚性轻杆带动小球过竖直圆周最高点', '顶点只需一半重力作向心合力，轻杆向上推球', (show) => {
    return (
      o(85, 85, 56, 'none', gray, 1.8) +
      strip(81, 29, 8, 56, 'slate') +
      ball(85, 29, 8, 'ochre') +
      ball(85, 85, 4, 'slate') +
      label(101, 64, 'R', edge, 13) +
      velocity(95, 29, 54, 'v', blue) +
      (show
        ? arrow(230, 63, 230, 23, teal, 2.6) +
          arrow(230, 63, 230, 143, rust, 2.6) +
          dot(230, 63, 5, ink) +
          label(281, 35, '杆力 ½mg', pine, 13) +
          label(270, 128, 'mg', brick)
        : signal(249, 58, 'v² = gR / 2') + t(249, 98, '杆力方向待判', ink, 14)) +
      proof(show, '最高点向心方向指向圆心', '向下合力 mv²/R = ½mg，杆向上推 ½mg')
    )
  })

  const { sky, globe, orbiter } = inkSky
  read(
    'PB224a',
    '绕同一恒星运行的两颗行星，半长轴之比为九比四',
    '周期的平方与半长轴的立方成正比，周期比为二十七比八',
    (show) => {
      const orbit = (a, c) =>
        ellipse(98 + a * 0.4, 75, a, a * sqrt(0.84), 'none', c) + dot(98 + a * 1.4, 75, 4.6, c)
      return (
        sky(360, 148) +
        orbit(72, peach) +
        orbit(32, mint) +
        ball(98, 75, 9, 'ochre') +
        t(269, 39, '绕同一恒星', ivory, 14) +
        t(269, 79, 'a₁ ∶ a₂ = 9 ∶ 4', ice, 14) +
        (show ? t(269, 119, 'T² / a³ 相等', sun, 14) : '') +
        proof(show, '忽略两颗行星的质量', 'T₁ / T₂ = √(9³ / 4³) = 27 / 8')
      )
    }
  )
  read(
    'PB224b',
    '两颗球形天体密度相同，甲的半径为乙的两倍',
    '质量比是八比一，表面重力加速度比为二比一',
    (show) => {
      return (
        sky(360, 148) +
        globe(89, 76, 50) +
        globe(232, 76, 25, true) +
        l(89, 76, 139, 76, ivory, 2) +
        l(232, 76, 257, 76, ivory, 2) +
        label(113, 69, '2R', ink, 13) +
        label(244, 69, 'R', ink, 13) +
        t(31, 29, '甲', ice, 14) +
        t(199, 29, '乙', ice, 14) +
        (show
          ? arrow(39, 76, 71, 76, sun, 2.7) +
            arrow(207, 76, 223, 76, sun, 2.7) +
            t(27, 68, '2g', sun, 13) +
            t(191, 68, 'g', sun, 13)
          : t(277, 125, '密度相同', ice, 13)) +
        proof(show, '忽略两颗天体的自转', 'g = GM/R²，质量增至 8 倍，g 变为 8 ÷ 4 = 2 倍')
      )
    }
  )
  read('PB225a', '卫星圆轨道到地心的距离是地球半径四倍', '圆轨道速度与轨道半径的平方根成反比', (show) => {
    return (
      sky(360, 149) +
      o(99, 75, 64, 'none', mint, 1.7) +
      globe(99, 75, 16) +
      l(99, 75, 163, 75, ivory, 1.7) +
      dot(99, 75, 2, white) +
      t(135, 67, '4R', sun, 14) +
      orbiter(163, 75, 0.6, 90) +
      t(252, 38, '近地圆轨道', ivory, 14) +
      t(252, 62, '7.9 km/s', mint, 15) +
      (show ? t(258, 111, 'v²r = GM', ivory, 15) : t(259, 111, '半径 4R 时呢？', ivory, 13)) +
      proof(show, 'R 是地球半径，轨道半径从地心起算', 'v = 7.9 ÷ √4 = 3.95 km/s')
    )
  })
  read(
    'PB225b',
    '转移椭圆远点与高圆轨道交于同一点，尚未点火',
    '同一点所受的引力加速度相同，与瞬时速度无关',
    (show) => {
      const R = 64,
        r0 = 26,
        a = (R + r0) / 2
      return (
        sky(360, 150) +
        o(88, 75, R, 'none', mint, 1.6) +
        o(88, 75, r0, 'none', light, 1.3) +
        ellipse(88 + R - a, 75, a, sqrt(r0 * R), 'none', peach) +
        globe(88, 75, 11) +
        dot(88 + R, 75, 4.3, sun) +
        (show
          ? arrow(152, 75, 104, 75, sun, 2.6) +
            t(264, 41, '加速度指向地心', ice, 14) +
            t(264, 85, 'a = GM / r²', sun, 15) +
            t(264, 120, '同处半径相同', ice, 14)
          : l(152, 75, 209, 75, white, 1.4) +
            t(263, 80, '远点', white, 14) +
            t(263, 49, '高圆轨道', mint, 14) +
            t(263, 110, '转移椭圆', peach, 14)) +
        proof(show, '比较同一位置、尚未再次点火时的卫星', '两卫星速度可以不同，加速度相同')
      )
    }
  )
  read(
    'PB231a',
    '篮球的运动、电子能级与接近光速粒子的寿命',
    '宏观低速的篮球可用牛顿力学估算飞行时间',
    (show) => {
      return (
        split(121, 11, 131) +
        split(237, 11, 131) +
        ball(54, 57, 20, 'ochre') +
        p('M36 57H72 M54 39Q35 57 54 75 M54 39Q73 57 54 75', edge, 1.6) +
        rep(3, (i) => l(148, 79 - 17 * i * i * 0.72, 208, 79 - 17 * i * i * 0.72, blue, 2.5)) +
        ball(293, 56, 6, 'jade') +
        arrow(293, 56, 339, 56, rust, 2.4) +
        rep(3, (i) => l(257 + i * 7, 46 + i * 9, 280, 46 + i * 9, gray, 1.5)) +
        rep(
          3,
          (i) =>
            t(62 + 117 * i, 110, ['篮球飞行', '电子能级', '高速粒子'][i], ink, 13) +
            (show ? t(62 + 117 * i, 135, ['牛顿力学', '量子理论', '相对论'][i], i ? brick : pine, 13) : '')
        ) +
        proof(show, '要判断模型能否满足所需的精度', '日常篮球运动的尺度大，速度远小于光速')
      )
    }
  )
  read(
    'PB232a',
    '运动飞船上同一时钟先后发出两次脉冲',
    '飞船上两次发射同地，地面收到的时刻还受传播时间影响',
    (show) => {
      const ship = (x, y) =>
        g(
          x,
          y,
          strip(-34, -9, 63, 19, 'slate') +
            f('M27 -8L44 0L27 8Z', brick) +
            r(-46, -4, 13, 8, peach) +
            o(0, 0, 13, ivory, edge, 1.5)
        )
      if (show)
        return (
          pad(8, 8, 344, 137) +
          rep(2, (i) => {
            const x = 88 + i * 184
            return (
              ship(x, 66) +
              l(x, 66, x, 56, brick, 1.8) +
              l(x, 66, x + (i ? 8 : -7), 66, ink, 1.8) +
              t(x, 31, i ? '第二次发射' : '第一次发射', edge, 13) +
              t(x, 103, i ? 't₂' : 't₁', pine, 14)
            )
          }) +
          t(180, 135, '飞船参考系中，用同一只表读数', teal, 13) +
          proof(true, '', '固有时间是两次发射的时刻差 t₂ − t₁')
        )
      return (
        sky(360, 144) +
        ship(72, 55) +
        ship(263, 55) +
        l(72, 55, 72, 45, rust, 2) +
        l(263, 55, 271, 55, rust, 2) +
        arrow(123, 55, 207, 55, mint, 2.7) +
        t(167, 34, '匀速飞行', ice, 14) +
        dash(72, 68, 180, 127, sun) +
        dash(263, 68, 180, 127, sun) +
        ball(180, 128, 7, 'ochre') +
        t(265, 132, '地面接收', ice, 13) +
        proof(false, '比较发射与接收两个过程，图为位置示意', '')
      )
    }
  )
  read('PB233a', '同一条谱线的实验室波长和观测波长', '红移量用波长变化除以实验室波长，不含单位', (show) => {
    return (
      rep(2, (i) => {
        const y = 32 + i * 54
        return (
          t(52, y + 4, i ? '观测' : '实验室', edge, 13) +
          chip(90, y - 16, 241, 33, '#183342') +
          rep(8, (j) => r(103 + 29 * j, y - 11, 1.5, 22, '#35535c')) +
          r(149 + i * 100, y - 15, 4, 30, i ? '#bef476' : '#4af0c1') +
          t(i ? 183 : 250, y + 5, i ? '550 nm' : '500 nm', ivory, 13)
        )
      }) +
      l(91, 131, 331, 131, edge, 1.7) +
      arrow(323, 131, 344, 131, edge, 1.8) +
      t(44, 136, '波长', gray, 13) +
      (show
        ? dash(151, 50, 151, 135, teal) +
          dash(251, 104, 251, 135, teal) +
          dim(151, 128, 251, 128, teal) +
          label(201, 135, '50 nm', pine, 13)
        : '') +
      proof(show, '两行使用同一波长刻度', 'z = (550 − 500) ÷ 500 = 0.10')
    )
  })
  read(
    'PB223d',
    '竖直圆弧末端切线水平，距地面 1.25 m',
    '离开圆弧后水平方向匀速，下落半秒，射程 2 m',
    (show) => launch(show, true)
  )
})()
