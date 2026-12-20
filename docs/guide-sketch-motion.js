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
    ice,
    blue,
    brick,
    orange,
    rust,
    rep,
    l,
    g,
    f,
    group,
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
    arc,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const { coast, pier, rail, cart, auto, crate, walker, spring, belt } = inkMachines
  const { screw, face, bracket, track, pad } = benchInk
  const { strip } = inkLab

  const { PI, cos, sqrt } = Math
  const { read, proof, route, plot, velocity, road, range, railcar, ghost, signal } = studyInk

  read(
    'PB111a',
    '等时间隔记录斜面上滚动的小球',
    '时间的平方按 1、4、9 增长，位移也按这个比例增长',
    (show) => {
      const row = (X, index) =>
        g(
          X,
          0,
          ball(0, 0, 7, index ? 'ochre' : 'slate') +
            g(0, -22, t(0, 3, ['0', 't', '2t', '3t'][index], ink, 13), -13) +
            g(0, 37, t(0, 2, ['0', '5', '20', '45'][index], index ? pine : gray, 13), -13)
        )
      return (
        coast(125) +
        g(
          39,
          42,
          rail(-22, 7, 307) +
            [0, 30, 120, 270].map(row).join('') +
            rep(4, (i) => l(30 * i * i, 18, 30 * i * i, 26, ink, 1.4)),
          13
        ) +
        t(323, 146, 'cm', edge, 13) +
        (show
          ? tag(246, 31, '5 ÷ 1 = 20 ÷ 4 = 45 ÷ 9', pine, 13, 183, ivory)
          : tag(230, 30, '沿斜面从释放点量起', edge, 13, 150, ivory)) +
        proof(show, '时刻依次为 t、2t、3t，比较各次读数', '距离比为 1 ∶ 4 ∶ 9，与时间平方比相同')
      )
    }
  )
  read('PB112a', '标出列车刚进洞和刚出洞的两个位置', '车头先走完隧道，再前进一个车长', (show) => {
    const tunnel = (y) => {
      return (
        f(`M80 ${y}v-31h9v-12h18v-7h148v7h24v12h9v31Z`, '#82aaa2') +
        r(80, y - 29, 208, 29, '#365660') +
        r(89, y - 36, 190, 7, '#719a97') +
        rep(11, (j) => r(102 + 15 * j, y - 43, 9, 3, '#bdd4c4')) +
        rep(2, (j) => strip(79 + j * 204, y - 33, 7, 33, 'slate')) +
        rail(10, y, 348, 7)
      )
    }
    return (
      tunnel(68) +
      tunnel(129) +
      railcar(28, 68) +
      railcar(288, 129) +
      label(185, 58, '车头到达入口', ivory, 13, 'middle', edge) +
      label(185, 119, '车尾刚离开出口', ivory, 13, 'middle', edge) +
      dim(80, 12, 288, 12, edge) +
      label(184, 17, '800 m', edge, 13) +
      t(48, 38, '200 m', brick, 13) +
      dash(80, 64, 80, 148, brick) +
      dash(340, 127, 340, 148, brick) +
      (show ? arrow(80, 145, 340, 145, brick, 2.5) + dot(80, 68, 4, orange) + dot(340, 129, 4, orange) : '') +
      proof(show, '列车前后两端分别在哪一侧？', '跟住车头，前进 800 + 200 = 1 000 m')
    )
  })
  read('PB112b', '甲向东行驶，乙向西行驶', '把乙看成静止，甲向东的相对速度为每秒 10 米', (show) => {
    if (show)
      return (
        coast(86) +
        auto(62, 86) +
        g(280, 86, group(auto(0, 0, 'ochre'), 'transform="scale(-1 1)"')) +
        road(86) +
        velocity(64, 44, 152, '甲相对乙向东 10 m/s') +
        signal(280, 39, '乙静止', true) +
        t(180, 132, '两车都叠加向东 4 m/s 的速度', edge, 14) +
        proof(show, '', '甲对乙的速度 = 6 − (−4) = 10 m/s')
      )
    return (
      coast(126) +
      road(62) +
      road(126) +
      auto(61, 62) +
      g(290, 126, group(auto(0, 0, 'ochre'), 'transform="scale(-1 1)"')) +
      velocity(102, 45, 123, '甲  6 m/s') +
      velocity(251, 110, -82, '乙  4 m/s', rust) +
      arrow(269, 23, 334, 23, ink, 1.7, 6) +
      label(302, 16, '东', ink, 13) +
      proof(false, '速度均以地面为参考系', '')
    )
  })
  read('PB113a', '小车先向前再退回一段', '求平均速率时，退回的路程也计入总路程', (show) => {
    return (
      coast(102) +
      track(12, 100, 336) +
      cart(192, 100, 'jade') +
      ghost(cart(52, 100, 'slate') + cart(304, 100, 'ochre')) +
      velocity(52, 32, 252, show ? '向前 9 m' : '3 s 内向前 9 m') +
      velocity(304, 62, -112, show ? '退回 4 m' : '2 s 退回 4 m', rust) +
      t(52, 132, '起点', edge, 13) +
      t(192, 132, '终点', pine, 13) +
      t(304, 132, '折返点', brick, 13) +
      proof(show, '全程共用时 5 s', '平均速率 = (9 + 4) ÷ 5 = 2.6 m/s')
    )
  })
  read('PB113c', '匀加速小车的初末速度和位移已知', '对比速度平方差与两倍位移，消去未知的时间', (show) => {
    return (
      ghost(cart(54, 72, 'slate')) +
      cart(250, 72, 'jade') +
      rail(17, 73, 343) +
      velocity(54, 30, 22, '2 m/s', blue) +
      velocity(250, 30, 88, '8 m/s') +
      range(54, 95, 250, '15 m') +
      (show ? t(180, 139, 'v² − v₀² = 2ax', pine, 16) : t(180, 139, '时间 t 未给出', gray, 13)) +
      proof(show, '选一个只含已知量和 a 的关系式', 'a = (8² − 2²) ÷ (2 × 15) = 2 m/s²')
    )
  })
  read('PB113d', '纸带每隔四点取一个计数点', '每段有五个打点周期，加速度取位移差除以间隔的平方', (show) => {
    const x = (i) => 38 + 35 * (0.4 * i + 0.04 * i * i)
    return (
      t(20, 25, '50 Hz', ink, 14, 'start') +
      t(335, 25, '相邻计数点间有 4 个小点', edge, 13, 'end') +
      face(15, 51, 329, 45, 'ochre', ivory) +
      rep(
        11,
        (i) =>
          dot(x(i), 79, i % 5 ? 2.1 : 4, i % 5 ? ink : rust) +
          (show && i < 5
            ? dim(x(i), 86, x(i + 1), 86, pine, 3) + t((x(i) + x(i + 1)) / 2, 69, i + 1, teal, 12)
            : '')
      ) +
      [0, 5, 10].map((i, j) => t(x(i), 45, 'ABC'[j], ink, 13)).join('') +
      range(x(0), 105, x(5), '3 cm') +
      range(x(5), 105, x(10), '5 cm') +
      (show ? t(180, 145, 'T = 5 × 0.02 s = 0.10 s', teal, 13) : '') +
      proof(show, '先分清打了几个点、经过几个间隔', 'a = (0.05 − 0.03) ÷ 0.10² = 2 m/s²')
    )
  })
  read('PB113e', '两车沿同一直线前进，后车匀减速', '后车比前车多走的距离等于速度差三角形的面积', (show) => {
    if (show)
      return (
        plot(60, 127, 246, 80, 't / s', '相对速度 / (m·s⁻¹)') +
        f('M60 47L260 127H60Z', '#c2eddb') +
        l(60, 47, 260, 127, teal, 2.5) +
        t(44, 52, '4', ink, 13) +
        t(44, 143, '0', ink, 13) +
        t(260, 143, '2', ink, 13) +
        label(123, 106, '缩短的距离', pine, 13) +
        label(275, 75, '共速', brick, 13) +
        arrow(275, 84, 260, 121, brick, 1.7) +
        proof(true, '', '最大缩短量 = 4 × 2 ÷ 2 = 4 m')
      )
    return (
      coast(94) +
      road(94) +
      auto(55, 94, 'clay') +
      auto(256, 94) +
      velocity(56, 41, 104, '后车 10 m/s', rust) +
      velocity(254, 41, 63, '前车 6 m/s') +
      range(55, 122, 256, '初始车距 d') +
      label(130, 66, '减速', brick, 13) +
      proof(false, '前车匀速，后车每秒减速 2 m/s', '')
    )
  })
  read('PB114a', '地面以上十五米处将小球竖直上抛', '上升一秒后到最高点，再自由下落两秒到地面', (show) => {
    return (
      coast(145) +
      pier(0, 145, 360, 7) +
      dim(41, 55, 41, 145, edge) +
      label(66, 110, '15 m', edge, 13) +
      ball(113, 55, 7, 'ochre') +
      arrow(98, 55, 98, 21, teal, 2.6) +
      t(65, 31, '10 m/s', pine, 13) +
      (show
        ? dash(121, 25, 245, 25, gray) +
          ghost(ball(113, 25, 7, 'ochre')) +
          dim(143, 25, 143, 55, rust) +
          label(170, 45, '5 m', brick, 13) +
          arrow(240, 27, 240, 144, blue, 2.4) +
          label(287, 77, '下降 20 m', blue, 13) +
          label(287, 99, '用时 2 s', blue, 13)
        : arrow(277, 42, 277, 103, brick, 2.4) + label(246, 126, 'g = 10 m/s²', brick, 13)) +
      proof(show, '忽略空气阻力，地面位置固定', '先上升 1 s，再下落 2 s，共 3 s')
    )
  })
  read(
    'PB114b',
    '由静止自由下落，观察逐秒的位置',
    '第 3 秒内的距离等于前 3 秒和前 2 秒累计距离之差',
    (show) => {
      const start = show ? 22 : 36
      return (
        grid(17, 12, 320, 135, 20, 15) +
        ball(66, start, 7, 'ochre') +
        t(51, start + 5, '0 s', ink, 13, 'end') +
        (show
          ? [1, 2, 3]
              .map((i) => {
                const y = 22 + 13 * i * i
                return (
                  ball(66, y, i === 1 ? 5 : 7, 'jade') +
                  t(85, y + 5, i + ' s', edge, 12.5, 'start') +
                  dash(112, y, 172, y, light) +
                  t(182, y + 5, 5 * i * i + ' m', pine, 13, 'start')
                )
              })
              .join('') +
            dim(250, 74, 250, 139, rust) +
            label(294, 108, '第 3 秒', brick, 13)
          : arrow(66, 52, 66, 137, teal, 2.3) +
            label(200, 72, '静止释放', ink) +
            label(200, 103, 'g = 10 m/s²', pine)) +
        proof(show, '“第 3 秒内”对应哪两个时刻之间？', '45 m − 20 m = 25 m')
      )
    }
  )
  read('PB121a', '竖直绳拉住恰好接触地面的小球', '拉力已经与重力平衡，地面的支持力为零', (show) => {
    return (
      bracket(24, 12, 102) +
      l(75, 20, 75, 96, edge, 2.3) +
      ball(75, 111, 21, 'ochre') +
      shelf(15, 132, 121, 10, 'slate') +
      label(103, 55, 'T', ink, 15) +
      split(144, 14, 126) +
      (show
        ? dot(241, 83, 4, ink) +
          arrow(241, 83, 241, 32, teal, 2.5) +
          arrow(241, 83, 241, 134, rust, 2.5) +
          label(267, 41, 'T', pine) +
          label(267, 134, 'mg', brick) +
          tag(305, 89, 'N = 0', pine, 14)
        : signal(246, 54, '小球静止') + t(246, 98, 'T = mg', ink, 16)) +
      proof(show, '球与地面接触，支持力一定存在吗？', 'T + N = mg，代入 T = mg 得 N = 0')
    )
  })

  read(
    'PB121b',
    '同一弹簧的两次受力和总长',
    '多用 3 牛，弹簧伸长 6 厘米。逆推 2 牛对应伸长 4 厘米',
    (show) => {
      return (
        strip(25, 18, 14, 116, 'slate') +
        rep(2, (i) => {
          const x = i ? 237 : 171,
            y = 38 + i * 62
          return (
            spring(37, y, x, 10, 9) +
            dot(x, y, 4, ink) +
            arrow(x, y, x + (i ? 90 : 36), y, teal, 2.6) +
            label(x + (i ? 45 : 26), y - 11, i ? '5 N' : '2 N', teal, 13) +
            range(39, y + 17, x, i ? '18 cm' : '12 cm')
          )
        }) +
        (show
          ? dash(127, 14, 127, 57, rust, 2) +
            tag(81, 20, '原长 8 cm', brick, 13, 80, ivory) +
            dash(171, 49, 171, 86, blue) +
            dim(171, 74, 237, 74, blue) +
            label(205, 65, '6 cm', blue, 13)
          : '') +
        proof(show, '弹簧均在弹性限度内，标出的是总长', '每增加 1 N 伸长 2 cm，原长为 12 − 4 = 8 cm')
      )
    }
  )
  read('PB121c', '静止的箱子受水平推力，最大静摩擦力已知', '推力小于上限，静摩擦力与推力等大反向', (show) => {
    return (
      pad(9, 9, 342, 132) +
      rail(12, 102, 348) +
      crate(169, 102, 76, 59, 'sand') +
      velocity(57, 73, 73, '推力 6 N') +
      (show
        ? velocity(169, 100, -73, '', rust) +
          label(142, 131, '静摩擦力 6 N', brick, 13) +
          tag(279, 70, '水平合力为零', pine, 13)
        : tag(266, 30, '箱子静止', pine, 13) + t(276, 74, '上限 10 N', ink, 14)) +
      proof(show, '观察木箱有没有发生相对滑动', '实际需要 6 N，小于 10 N 的上限')
    )
  })
  read(
    'PB122a',
    '两轻绳对称悬挂，分别与竖直方向夹 60°',
    '每根绳的竖直分力都是拉力的一半，合计平衡重力',
    (show) => {
      const d = 60 * Math.sqrt(3),
        x = 180,
        y = 85
      return (
        bracket(44, 16, 272) +
        dash(x, 25, x, 89, edge) +
        rep(2, (j) => {
          const k = j ? 1 : -1,
            u = x + k * d
          return (
            l(u, 25, x, y, ink, 2.5) +
            ball(u, 25, 4, 'ochre') +
            (show ? arrow(x, y, u, 25, teal, 2.8) + dash(u, 25, x, 25, teal) + label(u, 56, 'T', pine) : '')
          )
        }) +
        arc(x, y, 32, 210, 270, blue) +
        label(150, 44, '60°', blue, 13) +
        (show ? arrow(180, 85, 180, 25, rust, 2.2) + label(218, 40, '30 N', brick, 13) : '') +
        l(180, 85, 180, 101, edge, 2.8) +
        ball(180, 85, 4, 'ochre') +
        panel(145, 101, 70, 32, 'jade') +
        chip(151, 107, 58, 20, ivory) +
        t(180, 122, '60 N', ink, 14) +
        proof(show, '两绳等长，左右对称', '2T cos 60° = 60 N，所以 T = 60 N')
      )
    }
  )
  read(
    'PB122b',
    '小球贴着光滑墙，绳与竖直方向夹角逐渐增加',
    '竖直分力不变，拉力方向越接近水平，拉力越大',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 67 + i * 166,
            y = 110,
            a = i ? 60 : 30,
            h = (a * PI) / 180,
            q = show ? 46 : 0
          const topX = show ? x - q * Math.tan(h) : x - 26,
            topY = show ? y - q : y - 26 / Math.tan(h)
          if (show) {
            const px = x + 22
            return (
              arrow(px, y, px, y - 46, brick, 2.4) +
              arrow(px, y, px - 46 * Math.tan(h), y - 46, teal, 2.6) +
              dash(px, y - 46, px - 46 * Math.tan(h), y - 46, teal) +
              arc(px, y, 28, 270 - a, 270, blue) +
              t(px + 30, y - 30, '10 N', brick, 13) +
              t(px, y + 23, a + '°', ink, 13) +
              label(px - 46 * Math.tan(h), y - 58, i ? '20 N' : '≈11.5 N', teal, 13)
            )
          }
          return (
            strip(x - 38, 13, 12, 132, 'slate') +
            dash(x, 27, x, 110, gray) +
            ball(x, y, 26, 'ochre') +
            l(topX, topY, x, y, ink, 2.5) +
            screw(topX, topY, 2) +
            dot(x, y, 3, ink) +
            label(x + 41, y - 40, a + '°', ink) +
            arc(x, y, 20, 270 - a, 270, teal, 2)
          )
        }) +
        split(161, 12, 125) +
        proof(show, '两位置球重均为 10 N，墙面光滑', 'T cos θ = 10 N，θ 增大时 T 增大')
      )
    }
  )
  read(
    'PB123a',
    '滑块右移，速度减到零时向左的合力仍在',
    '合力决定当时的加速度，速度瞬时为零不影响这个关系',
    (show) => {
      return (
        coast(114) +
        rail(11, 114, 349) +
        crate(169, 114, 68, 49, 'azure') +
        velocity(135, 90, -90, '合力 6 N', rust) +
        label(169, 95, '2 kg', ink, 13) +
        (show
          ? tag(253, 90, 'v = 0', blue, 14) + velocity(168, 43, -91, 'a = 3 m/s²', teal)
          : velocity(170, 43, 93, '向右运动', blue)) +
        proof(show, '速度为零的瞬间，合力仍向左', 'a 的大小是 6 ÷ 2 = 3 m/s²，方向向左')
      )
    }
  )
  const elevator = () =>
    face(19, 14, 111, 128, 'slate', ice) +
    rep(2, (i) => r(31 + i * 84, 20, 3, 111, light)) +
    walker(72, 116, 2) +
    strip(46, 114, 52, 12, 'ochre')
  read('PB123b', '人站在向上加速的电梯中', '两力施力和受力的对象互换，作用在不同物体上', (show) => {
    return (
      elevator() +
      arrow(144, 101, 144, 48, teal, 2.6) +
      t(144, 37, 'a', teal, 14) +
      (show
        ? strip(203, 80, 126, 10, 'slate') +
          arrow(229, 78, 229, 37, teal, 2.5) +
          arrow(298, 91, 298, 132, rust, 2.5) +
          label(228, 25, '地板对人', pine, 13) +
          label(228, 124, '人对地板', brick, 13)
        : t(248, 64, '地板对人的支持力', pine, 14) + t(248, 98, '人对地板的压力', brick, 14)) +
      proof(show, '两力都发生在同一个接触面', '力分别作用在人和地板上，等大反向')
    )
  })
  read('PB123c', '电梯向下减速，人站在体重秤上', '人的加速度向上，支持力比重力大 100 牛', (show) => {
    return (
      elevator() +
      arrow(149, 39, 149, 103, blue, 2.5) +
      t(149, 29, 'v', blue, 14) +
      (show
        ? arrow(247, 83, 247, 23, teal, 2.7) +
          arrow(247, 83, 247, 133, rust, 2.7) +
          dot(247, 83, 4, ink) +
          label(295, 30, '600 N', pine) +
          label(295, 130, '500 N', brick) +
          arrow(197, 101, 197, 61, ink, 2.1) +
          t(197, 50, 'a', ink, 14)
        : route(
            [
              ['质量', '50 kg'],
              ['减速', '2 m/s²'],
              ['g', '10 m/s²'],
            ],
            176,
            22,
            166,
            38
          )) +
      proof(show, '向下运动，速度越来越小', 'N − mg = ma，N = 50 × (10 + 2) = 600 N')
    )
  })
  read('PB123d', '光滑水平面，甲推乙一起加速', '先由整体求共同加速度，再单独看乙受到的推力', (show) => {
    return (
      rail(15, 98, 330) +
      (show ? ghost(crate(140, 98, 60, 47, 'sand')) : crate(140, 98, 60, 47, 'sand', '甲')) +
      crate(211, 98, 82, 47, 'jade', '乙') +
      t(140, 128, '1 kg', edge, 14) +
      t(211, 128, '2 kg', edge, 14) +
      (show
        ? velocity(117, 73, 53, '8 N', rust) + velocity(211, 29, 86, '4 m/s²', teal)
        : velocity(30, 73, 80, '12 N', rust)) +
      proof(show, '两箱接触，地面不提供摩擦力', '共同加速度为 4 m/s²，乙受推力 2 × 4 = 8 N')
    )
  })
  read(
    'PB124a',
    '力随速度变化的图线，读出两条坐标轴的单位',
    '斜率等于纵坐标增量除以横坐标增量，单位可化成千克每秒',
    (show) => {
      return (
        plot(51, 127, 268, 84, 'v / (m·s⁻¹)', 'F / N') +
        l(68, 115, 307, 42, teal, 2.5) +
        (show
          ? l(68, 115, 307, 115, blue, 2.3) +
            l(307, 115, 307, 42, rust, 2.3) +
            label(308, 84, 'ΔF', brick, 14) +
            label(175, 109, 'Δv', blue, 14) +
            tag(179, 43, '斜率 = ΔF / Δv', pine, 13)
          : '') +
        proof(show, '斜率的量纲由哪两个坐标决定？', 'N ÷ (m/s) = (kg·m/s²) × (s/m) = kg/s')
      )
    }
  )
  read(
    'PB123e',
    '水平传送带和物体都向右运动，物体更快',
    '物体对地位移取变速图线下的梯形面积，减去带面位移才是相对滑动距离',
    (show) => {
      if (show)
        return (
          plot(55, 123, 250, 84, 't / s', 'v / (m·s⁻¹)') +
          r(55, 67, 206, 56, '#c9e7eb') +
          f('M55 39L261 67H55Z', '#ffe5b3') +
          l(55, 67, 310, 67, blue, 2.4) +
          l(55, 39, 261, 67, rust, 2.7) +
          dash(261, 67, 261, 123, gray) +
          t(37, 44, '6', ink, 13) +
          t(37, 72, '4', blue, 13) +
          t(261, 139, '1', ink, 13) +
          t(39, 139, '0', ink, 13) +
          t(140, 99, '带面移动 4 m', blue, 13) +
          label(101, 62, '多走 1 m', brick, 12.5) +
          label(275, 52, '共速', brick, 13) +
          proof(true, '', '物体对地走了 (6 + 4) × 1 ÷ 2 = 5 m')
        )
      return (
        belt(35, 94, 325, 31) +
        crate(80, 94, 57, 43, 'ochre') +
        velocity(80, 36, 120, '物体 6 m/s', rust) +
        velocity(224, 78, 80, '带面 4 m/s', blue) +
        proof(false, '带面足够长，滑动时加速度大小为 2 m/s²', '')
      )
    }
  )
})()
