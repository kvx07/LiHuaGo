'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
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
    ellipse,
    cup,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P23-2',
    '油膜测量',
    '左边是同一块油膜的面积估计，右边示意由它反推的厚度。两个方向的比例尺不同。',
    (area, d) => {
      const radius = 52 * sqrt(area / 600)
      return (
        title('俯视 · 估算面积', '侧视 · 推算厚度') +
        b(16, 32, 148, 120, sky, 'none', 3) +
        o(90, 92, radius, warm, rust) +
        rep(11, (i) => l(20 + 14 * i, 32, 20 + 14 * i, 152, '#50757d3a', 1)) +
        rep(9, (i) => l(16, 36 + 14 * i, 164, 36 + 14 * i, '#50757d3a', 1)) +
        b(193, 118, 150, 34, sky, 'none', 2) +
        b(193, 118 - d * 35, 150, d * 35, warm, rust, 1) +
        t(267, 141, '水面', blue, 12) +
        values('面积 ' + fmt(area, 'cm²'), '厚度 ' + fmt(d, 'nm'))
      )
    }
  )
  scene(
    'P24-1',
    '定容气体',
    '同一容器、相同粒子数。箭头长度按方均根速率的相对大小示意，并非所有分子等速。',
    (temp, pressure) => {
      const ratio = sqrt(pressure / 100)
      return (
        title('体积不变', '温度 ' + fmt(temp + 273, 'K')) +
        b(27, 42, 174, 103, sky, blue, 5) +
        rep(12, (i) => {
          const angle = i * 1.934
          const x = 50 + (i % 4) * 42,
            y = 61 + Math.floor(i / 4) * 32
          return (
            segment(x, y, x + 13 * ratio * cos(angle), y + 13 * ratio * sin(angle), teal, 1.4) +
            o(x, y, 4, teal, white)
          )
        }) +
        o(276, 88, 42, bg, ink) +
        rep(9, (i) => {
          const q = rad(150 + 30 * i)
          return l(276 + 32 * cos(q), 88 + 32 * sin(q), 276 + 37 * cos(q), 88 + 37 * sin(q), gray, 1.5)
        }) +
        segment(
          276,
          88,
          276 + 30 * cos(rad(150 + 1.2 * pressure)),
          88 + 30 * sin(rad(150 + 1.2 * pressure)),
          rust,
          2.7
        ) +
        o(276, 88, 3, rust) +
        t(276, 113, 'p', dim) +
        values('温度 ' + fmt(temp + 273, 'K'), '压强 ' + fmt(pressure, 'kPa'))
      )
    }
  )
  scene(
    'P24-2',
    '限位活塞',
    '活塞先上升，碰到挡板后体积固定。此时继续升温，压强才会上升。',
    (T, pressure) => {
      const v = min(1.5, T / 300)
      const y = 148 - 60 * v
      return (
        title('挡板在 1.5 L 处', T < 450 ? '等压膨胀' : T === 450 ? '刚好触挡板' : '等容升压') +
        b(49, y, 132, 148 - y, pale, 'none', 0) +
        p('M48 33V149H182V33', ink, 2.5) +
        b(49, y - 9, 132, 9, warm, rust, 1) +
        l(115, y - 9, 115, 32, rust, 5) +
        b(48, 42, 17, 7, ink, 'none', 0) +
        b(165, 42, 17, 7, ink, 'none', 0) +
        dash(48, 88, 182, 88) +
        rep(12, (i) =>
          o(64 + (i % 4) * 34, y + (146 - y) * (0.22 + 0.29 * Math.floor(i / 4)), 3.7, teal, 'none')
        ) +
        t(267, 69, '临界温度', dim, 13) +
        t(267, 94, '450 K', ink, 17) +
        t(267, 129, T <= 450 ? 'p 不变' : 'p/T 不变', teal, 14) +
        values('体积 ' + fmt(v, 'L'), '压强 ' + fmt(pressure, 'kPa'))
      )
    }
  )
  scene('P24-3', '双面薄膜', '肥皂膜有前、后两个表面，每个表面都沿整条活动边施加拉力。', (cm, F) => {
    const width = cm * 8,
      left = 180 - width / 2
    return (
      title('固定边框', '两面拉力同向') +
      b(left, 45, width, 83, sky, 'none', 0) +
      p(`M${left} 148V43h${width}V148`, ink, 3) +
      b(left - 9, 124, width + 18, 8, warm, rust, 1) +
      (cm > 0
        ? north(180 - width * 0.2, 119, cm * 2, teal) + north(180 + width * 0.2, 119, cm * 2, blue)
        : '') +
      t(180, 153, '活动边 ' + fmt(cm, 'cm'), rust, 13) +
      values('单面 ' + fmt(F / 2, 'mN'), '总拉力 ' + fmt(F, 'mN'))
    )
  })
  scene('P25-1', '能量收支', '箭头指向气体就增加内能，指向外界就减少内能。', (w, dU) => {
    return (
      title('取气体为系统', w > 0 ? '膨胀做功' : w < 0 ? '外界压缩气体' : '无功交换') +
      b(121, 48, 118, 94, pale, teal, 10) +
      t(180, 87, '气体') +
      t(180, 112, 'ΔU = ' + fmt(dU, 'J'), teal, 14) +
      east(29, 95, 81, rust) +
      t(66, 75, '吸热 60 J', rust, 13) +
      (w ? east(w > 0 ? 248 : 332, 95, w > 0 ? 84 : -84, blue) : '') +
      t(292, 75, '功 ' + fmt(abs(w), 'J'), blue, 13) +
      values('Q = 60 J', 'W外 = ' + fmt(-w, 'J'))
    )
  })
  scene('P25-2', '热机一周', '热机回到初态，吸热的一部分转化为净输出功，其余排给冷源。', (heat, eff) => {
    return (
      title('热源供热 1000 J', '内能改变量为 0') +
      b(20, 64, 114, 34, warm, 'none', 0) +
      o(155, 81, 34, pale, teal, 1.8) +
      t(155, 86, '热机', teal) +
      p('M189 81H214V53H326', teal, (34 * eff) / 100) +
      p('M189 81H214V121H326', rust, 34 * (1 - eff / 100)) +
      t(270, 87, '输出功', teal, 13) +
      t(270, 153, '向冷源放热', rust, 13) +
      values('输出 ' + fmt(1000 - heat, 'J'), '放热 ' + fmt(heat, 'J'))
    )
  })
  scene(
    'P26-1',
    '能级跃迁',
    '纵轴表示能量，能级越高，相邻两层的间隔越小。只画 n = 2 到 10。',
    (n, E, u) => {
      const y = (k) => 31 + (13.6 / k ** 2) * 34
      const start = y(n),
        end = y(2)
      return (
        title('氢原子能级', 'n = ' + n + ' → 2') +
        rep(9, (i) =>
          l(
            36,
            y(i + 2),
            171,
            y(i + 2),
            [2, n].includes(i + 2) ? teal : '#b4c6c1',
            [2, n].includes(i + 2) ? 2 : 1
          )
        ) +
        t(28, y(2) + 5, '2', dim, 12, 'end') +
        t(28, y(3) + 5, '3', dim, 12, 'end') +
        t(28, y(4) + 5, '4', dim, 12, 'end') +
        north(117, start, start - end, rust) +
        o(117, u < 0.5 ? start : end, 5.5, blue, white) +
        graph((q) => [192 + 142 * q, 93 + 10 * sin(2 * PI * (q * E - 2 * u))], 100, rust, 1.9) +
        t(265, 67, '发射光子', rust, 13) +
        t(265, 132, fmt(1240 / E, 'nm'), dim, 13) +
        values('初态 ' + fmt(-13.6 / n ** 2, 'eV'), '末态 −3.4 eV')
      )
    },
    1500
  )
  scene(
    'P26-2',
    '能量去向',
    '单个光子能量先用于克服逸出功。剩下部分是光电子可能获得的最大初动能。',
    (E, U) => {
      return (
        title('入射光子', '逸出功固定 2 eV') +
        row(52, '光子能量', E / 6, fmt(E, 'eV'), blue) +
        b(21, 84, 318, 29, bg, 'none', 3) +
        b(21, 84, 106, 29, rust, 'none', 3) +
        b(127, 84, 53 * U, 29, teal, 'none', 3) +
        t(75, 142, '逸出功', rust, 13) +
        t(227, 142, '最大初动能', teal, 13) +
        values('最大动能 ' + fmt(U, 'eV'), '遏止电压 ' + fmt(U, 'V'))
      )
    }
  )
  scene(
    'P26-3',
    '物质波',
    '用相同的水平标尺比较波长。波形表示相位变化，并非电子飞行的路径。',
    (volt, ratio) => {
      return (
        title('参考 100 V', '当前 ' + fmt(volt, 'V')) +
        dash(22, 60, 338, 60) +
        dash(22, 124, 338, 124) +
        graph((x) => [22 + x * 316, 60 - 19 * sin(8 * PI * x)], 160, teal) +
        graph((x) => [22 + x * 316, 124 - 19 * sin((8 * PI * x) / ratio)], 250, rust) +
        values('动量比 ' + fmt(1 / ratio), '波长比 ' + fmt(ratio))
      )
    }
  )
  scene(
    'P27-1',
    '母核剩余',
    '每条竖线代表一次减半后留下的份额。色带显示剩余比例，适用于大量原子核。',
    (h, remain) => {
      return (
        title('初始母核总数为 100%', '半衰期 6 h') +
        b(22, 71, 316, 33, warm, 'none', 1) +
        b(22, 71, 3.16 * remain, 33, teal, 'none', 1) +
        rep(5, (i) => {
          const x = 22 + 316 / 2 ** i
          return l(x, 66, x, 109, ink, 1.1) + t(x, 56 - 18 * (i % 2), i * 6 + ' h', dim, 12)
        }) +
        t(180, 137, '每隔 6 h，绿色区域减半', dim, 13) +
        values('剩余 ' + fmt(remain, '%'), '已衰变 ' + fmt(100 - remain, '%'))
      )
    }
  )
  scene('P27-2', '结合能', '核子总数没有改变。总结合能越大，相应的总静质量就越小。', (e, q) => {
    return (
      title('总核子数 20', '结合能比较') +
      row(56, '反应前', 140 / 180, '140 MeV') +
      row(95, '反应后', (q + 140) / 180, fmt(q + 140, 'MeV'), rust) +
      t(180, 141, q > 0 ? '反应放能，静质量减少' : q < 0 ? '反应吸能，静质量增加' : '静质量总和不变', dim) +
      values('反应后 ' + fmt(q + 140, 'MeV'), 'Q = ' + fmt(q, 'MeV'))
    )
  })
  scene('P28-1', '电能去向', '每一步只把上一步实际获得的能量传给下一环节。', (eff, e) => {
    return (
      title('能量逐级传递', '储能往返效率 80%') +
      row(53, '日照输入', 1, '40 kW·h', blue, 88) +
      row(93, '光伏发电', eff / 100, fmt(e / 0.8, 'kW·h'), teal, 88) +
      row(133, '储能输出', e / 40, fmt(e, 'kW·h'), rust, 88) +
      values('光电效率 ' + fmt(eff, '%'), '总效率 ' + fmt(e * 2.5, '%'))
    )
  })
  scene(
    'P29-1',
    '断点定位',
    '去程、回程分开画，实际在同一条光纤里。图示为传播路程，不画内部光路细节。',
    (us, d, u) => {
      const len = 27 * d
      return (
        title('同一端收发', '光速约为真空中 2/3') +
        b(22, 56, 316, 62, sky, 'none', 3) +
        b(27, 63, len, 48, pale, 'none', 0) +
        p('M' + (27 + len) + ' 48l-5 20l8 20l-8 20l5 19', rust, 2.3) +
        east(27, 76, len, teal) +
        east(27 + len, 98, -len, teal) +
        ball(27 + len * 2 * min(u, 1 - u), u < 0.5 ? 76 : 98, gold, 6) +
        t(180, 146, '回波传播总路程 ' + fmt(2 * d, 'km'), dim, 13) +
        values('单程 ' + fmt(us / 2, 'μs'), '断点距离 ' + fmt(d, 'km'))
      )
    },
    2600
  )
  scene(
    'P30-1',
    '两只钟',
    '两只钟都计量同一对事件的时间间隔。按各自参考系的时钟画出平均读数。',
    (v, T, u) => {
      const clock = (x, time, c) =>
        o(x, 85, 43, bg, dim, 1.3) +
        rep(12, (i) => {
          const a = (PI * i) / 6
          return l(x + 34 * cos(a), 85 + 34 * sin(a), x + 40 * cos(a), 85 + 40 * sin(a), gray, 1.35)
        }) +
        segment(x, 85, x + 29 * sin((PI * time * u) / 6), 85 - 29 * cos((PI * time * u) / 6), c, 2.7) +
        o(x, 85, 3, c)
      return (
        title('粒子静止系', '实验室参考系') +
        clock(89, 3, teal) +
        clock(269, T, rust) +
        t(180, 150, '一圈代表 12 μs', dim, 12) +
        values('固有 ' + fmt(3 * u, 'μs'), '实验室 ' + fmt(T * u, 'μs'))
      )
    },
    3600
  )
  scene(
    'P31-1',
    '两段过程',
    '小车先粘连再上坡，图中比较的是三个状态的能量。把坡底作为重力势能零点。',
    (m, h) => {
      const E = 10 * (1 + m) * h
      return (
        title('碰撞 → 上坡', '最高点速度为零') +
        row(52, '碰前动能', 1, '32 J', blue) +
        row(94, '碰后动能', E / 32, fmt(E, 'J'), teal) +
        row(136, '末态势能', E / 32, fmt(E, 'J'), teal) +
        values('粘连速度 ' + fmt(8 / (1 + m), 'm/s'), '损失 ' + fmt(32 - E, 'J'))
      )
    }
  )
  scene('P31-2', '相对速度', '末端同速时相对速度变为零，三角形的面积正好对应最短板长。', (speed, len) => {
    const xx = 48 + (130 * speed) / 4,
      yy = 139 - 13 * speed
    return (
      title('相对速度 / (m·s⁻¹)', '时间 / s') +
      p(`M48 139V${yy}L${xx} 139Z`, teal, 2, pale) +
      arrow(48, 139, 333, 139, dim, 1.2) +
      arrow(48, 139, 48, 29, dim, 1.2) +
      t(32, 39, '8', dim, 12) +
      t(32, 91, '4', dim, 12) +
      t(48, 156, '0', dim, 12) +
      t(178, 156, '1', dim, 12) +
      t(308, 156, '2', dim, 12) +
      o(xx, 139, 4, rust, white) +
      values('共速用时 ' + fmt(speed / 4, 's'), '面积 ' + fmt(len, 'm'))
    )
  })
  scene(
    'P31-3',
    '离轨平抛',
    '只画到最高点的最后一段圆弧和飞出后的轨迹，接收平面在轨道之外。',
    (r, d, u) => {
      const R = 48 * r,
        end = 129 + 48 * d
      const curve = (q) => [129 + 48 * d * q, 45 + 96 * q * q]
      return (
        title('末段圆弧', '水平飞出，落差 2 m') +
        p(`M${129 - R} ${45 + R} A${R} ${R} 0 0 1 129 45`, gray, 3) +
        dash(129, 45, 129, 45 + R) +
        o(129, 45 + R, 2, gray) +
        east(129, 45, sqrt(10 * r) * 15, teal) +
        graph(curve, 80, rust, 1.8, '3 3') +
        ball(...curve(u), gold, 6) +
        floor(155, 147, 161) +
        dash(129, 141, end, 141) +
        values('临界速度 ' + fmt(sqrt(10 * r), 'm/s'), '射程 ' + fmt(d, 'm'))
      )
    },
    2800
  )
  scene('P32-1', '出射切线', '橙色半径与绿色速度垂直。淡色虚线延伸到完整的四分之一圆。', (d, theta) => {
    const a = rad(theta),
      x = 106 + 103 * sin(a),
      y = 43 + 103 * cos(a)
    return (
      title('相同入射速率', '磁场带宽 ' + fmt(d, 'cm')) +
      b(106, 34, x - 106, 122, pale, 'none', 1) +
      l(106, 32, 106, 156, gray, 1.4) +
      l(x, 32, x, 156, gray, 1.4) +
      graph((q) => [106 + 103 * sin((PI * q) / 2), 43 + 103 * cos((PI * q) / 2)], 70, gray, 1.2, '3 3') +
      graph((q) => [106 + 103 * sin(a * q), 43 + 103 * cos(a * q)], 60, teal, 2.6) +
      east(47, 146, 55, teal) +
      l(106, 43, x, y, rust, 2) +
      o(106, 43, 3, rust) +
      ball(x, y, gold, 5) +
      segment(x, y, x + 36 * cos(a), y - 36 * sin(a), teal, 2.3) +
      values('偏转 ' + fmt(theta, '°'), '原方向比例 ' + fmt(100 * cos(a), '%'))
    )
  })
  scene(
    'P32-2',
    '双棒趋同',
    '示意两棒的速度随时间接近。以初速度平均值 5 m/s 作比较，横轴为归一化时间。',
    (dv, heat) => {
      const y = (q) => 92 - dv * 6.4 * Math.exp(-5 * q)
      return (
        title('速度 / (m·s⁻¹)', '无限长光滑导轨') +
        arrow(48, 148, 333, 148, dim, 1.2) +
        arrow(48, 148, 48, 29, dim, 1.2) +
        dash(48, 92, 323, 92) +
        t(35, 96, '5', dim, 12) +
        graph((q) => [48 + 270 * q, y(q)], 80, teal) +
        graph((q) => [48 + 270 * q, 184 - y(q)], 80, rust) +
        values('前棒初速 ' + fmt(5 + dv / 2, 'm/s'), '后棒初速 ' + fmt(5 - dv / 2, 'm/s'))
      )
    }
  )
  scene('P33-1', '交换坐标', '两图画同一份数据。对调坐标后，还要把斜率的单位一并取倒数。', (h, x2) => {
    return (
      title('纵轴 x² / m²', '纵轴 h / m') +
      [30, 209]
        .map(
          (x, i) =>
            arrow(x, 128, x + 123, 128, dim, 1.2) +
            arrow(x, 128, x, 36, dim, 1.2) +
            l(x, 128, x + 108, 50, teal, 2.1) +
            o(x + 27 * h, 128 - 19.5 * h, 5, rust, white) +
            t(x + 105, 41, i ? '4' : '20', dim, 11) +
            t(x + 60, 150, i ? '横轴 x² / m²' : '横轴 h / m', dim, 12) +
            t(x + 111, 142, i ? '20' : '4', dim, 11)
        )
        .join('') +
      values('斜率 5 m', '斜率 0.2 m⁻¹')
    )
  })
  scene('P33-2', '读图扣除', '把纵截距对应的总电阻分解。橙色是外部已知固定电阻，蓝色是电源内阻。', (R, Y) => {
    return (
      title('E/I = R + 2 + r', '固定部分共 3 Ω') +
      b(30, 64, 300, 28, bg, 'none', 2) +
      b(30, 64, 20, 28, blue, 'none', 1) +
      b(50, 64, 40, 28, rust, 'none', 1) +
      b(90, 64, 20 * R, 28, teal, 'none', 1) +
      rep(6, (i) => l(30 + 60 * i, 99, 30 + 60 * i, 106, dim, 1.5) + t(30 + 60 * i, 124, i * 3, dim, 12)) +
      t(181, 148, '回路总电阻 / Ω', ink, 13) +
      values('可变电阻 ' + fmt(R, 'Ω'), '外部固定电阻 2 Ω')
    )
  })
})()
