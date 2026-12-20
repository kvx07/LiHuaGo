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
    sun,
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
    chip,
    dash,
    arrow,
    dim,
    arcArrow,
    ball,
    panel,
    split,
  } = islandInk
  const { coast } = inkMachines
  const { face, meter, pad } = benchInk
  const { strip } = inkLab

  const { sin } = Math
  const { read, proof, route, velocity, ghost } = studyInk

  const { lamp } = inkCircuit

  const { tower, rotor, turbine, charge } = inkStation

  read(
    'PX111a',
    '同一恒星的两颗行星在圆轨道上运动，外轨道半径是内轨道的四倍',
    '开普勒第三定律给出周期比的平方为六十四，周期比为八',
    (show) => {
      return (
        inkSky.sky(360, 148) +
        o(92, 74, 64, 'none', light, 1.4) +
        o(92, 74, 16, 'none', mint, 1.6) +
        ball(92, 74, 7, 'ochre') +
        inkSky.globe(108, 74, 5, true) +
        inkSky.globe(92, 10, 8) +
        l(92, 65, 92, 19, sun, 1.8) +
        t(111, 41, '4r', sun, 14) +
        t(111, 94, 'r', mint) +
        t(251, 37, '绕同一恒星', ice, 14) +
        (show
          ? t(251, 77, 'T² ∝ r³', mint, 16) + t(251, 114, 'T外²/T内² = 4³', sun, 14)
          : t(251, 79, '内轨道半径 r', mint) + t(251, 113, '外轨道半径 4r', sun)) +
        proof(show, '比较行星绕恒星一周需要的时间', 'T外/T内 = √64 = 8')
      )
    }
  )
  read(
    'PX112a',
    '小球从斜面滑到光滑且足够长的水平轨道上',
    '水平方向没有外力，竖直方向重力和支持力平衡，球的水平速度不变',
    (show) => {
      return (
        coast(121) +
        p('M19 47Q130 119 162 119H350', ink, 9) +
        p('M19 45Q130 117 162 117H350', '#84a8ac', 6) +
        ghost(ball(48, 50, 11, 'clay')) +
        ball(177, 103, 11, 'clay') +
        velocity(191, 103, 49, 'v') +
        (show
          ? ghost(ball(272, 103, 11, 'clay')) +
            velocity(286, 103, 49, 'v') +
            label(248, 47, '水平合力为零', pine)
          : label(214, 46, '进入光滑水平轨道', edge)) +
        proof(show, '忽略空气阻力和滚动阻力', '合外力为零，小球保持原来的水平速度')
      )
    }
  )
  function cathode(y, second) {
    return (
      face(17, y - 25, 202, 50, 'slate', second ? '#e0e6f7' : ice) +
      strip(37, y - 17, 9, 34, second ? 'sand' : 'slate') +
      strip(184, y - 17, 9, 12) +
      strip(184, y + 5, 9, 12) +
      r(46, y - 3, 160, 6, '#81d2b2') +
      arrow(54, y, 177, y, teal) +
      t(26, y + 4, '−', blue) +
      t(203, y - 6, '+', brick, 14)
    )
  }
  read(
    'PX113a',
    '替换阴极材料与管内气体，测得阴极射线粒子的荷质比相同',
    '不同材料都能给出相同的负电粒子，支持电子是物质的共同组成部分',
    (show) => {
      return (
        cathode(40, false) +
        cathode(108, true) +
        (show
          ? rep(2, (j) => charge(111, 40 + j * 68, true) + t(284, 46 + j * 68, '相同的 e/m', teal, 13))
          : t(284, 45, '阴极和气体甲', edge, 13) + t(284, 113, '阴极和气体乙', edge, 13)) +
        proof(show, '两组实验都测得相同的荷质比', '支持不同物质含有同一种负电粒子')
      )
    }
  )
  read(
    'PX114a',
    '每次装置中仅有一个电子，大量落点最终组成干涉条纹',
    '不同电子不必同时经过双缝，依然能看到干涉条纹',
    (show) => {
      const sample = (i) => {
        const v = sin(i * 187.2135) * 7912.531
        return v - Math.floor(v)
      }
      const hits = rep(331, (j) => {
        const d = j % 7,
          u = 21 + 107 * sample(j + 1)
        if (sample(400 + j) < 0.055 * (d - 3) ** 2) return ''
        return dot(
          223 + d * 18 + 6 * (sample(1108 + j) + sample(783 + j) - 1),
          u,
          1.1,
          d < 2 || d > 4 ? '#698f94' : '#afeacd'
        )
      })
      return (
        face(10, 55, 43, 45) +
        t(31, 83, 'e⁻', blue, 15) +
        arrow(55, 77, 121, 77, teal) +
        strip(128, 12, 10, 37) +
        strip(128, 60, 10, 33) +
        strip(128, 104, 10, 37) +
        face(204, 11, 146, 129, 'slate', ink) +
        hits +
        (show
          ? charge(89, 77, true) + t(77, 126, '仅 1 个电子', brick, 13) + label(170, 81, '累积', teal, 13)
          : label(76, 35, '逐个发射', blue, 13) + label(170, 81, '双缝', teal, 13)) +
        proof(show, '右侧为多次探测后累计的落点示意', '一个个发射仍有条纹，无需不同电子相撞')
      )
    }
  )
  read(
    'PX115a',
    '可见光范围内氢光谱呈若干分开的亮线',
    '能级分立导致可能的能级差分立，发出的光子频率也是分立的',
    (show) => {
      const wavelengths = [410, 434, 486, 656]
      return (
        face(11, 11, 338, 64, 'slate', '#182333') +
        rep(4, (j) => {
          const x = 32 + (wavelengths[j] - 410) * 1.15
          return (
            r(x, 19, j === 3 ? 5 : 3, 47, ['#ab96fa', '#8873ff', '#4ecbfc', '#ff6456'][j]) +
            t(x + 1 + (j === 0 ? -1 : j === 1 ? 2 : 0), 94, wavelengths[j] + '', edge, 12.5)
          )
        }) +
        (show
          ? rep(3, (j) => l(39, 111 + 16 * j, 125, 111 + 16 * j, blue, 2)) +
            arrow(71, 111, 71, 143, brick) +
            arrow(104, 127, 104, 143, teal) +
            t(230, 132, '能级差 ΔE = hν', teal)
          : t(211, 127, '可见谱线的波长约值 / nm', edge, 13)) +
        proof(show, '氢光谱中的亮线彼此分开', '跃迁前后的能级差只能取某些值，频率也分立')
      )
    }
  )
  read(
    'PX116a',
    '理论预言两个方向出现概率相同，校正效率后仍重复观测到显著偏向',
    '在实验覆盖的条件下，方向对称性预言受到挑战',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 92 + 176 * i
          return (
            pad(x - 80, 8, 160, 113) +
            ball(x, 65, 9, 'ochre') +
            arrow(x - 10, 65, x - (i ? 34 : 64), 65, blue, 3.3) +
            arrow(x + 10, 65, x + (i ? 72 : 64), 65, teal, 3.3) +
            label(x, 39, i ? '实测偏向右侧' : '理论两侧等概率', edge, 13) +
            t(x, 105, i ? '已校正探测效率' : '对称性预言', ink, 13)
          )
        }) +
        (show ? t(179, 141, '同一实验条件下对比', brick, 14) : '') +
        proof(show, '多次独立测量，偏向仍有统计显著性', '只说明该对称性预言在这些条件下受到挑战')
      )
    }
  )
  read(
    'PX121a',
    '蒸汽机改造前后有用功相同，改造后输入能量为原来的百分之八十',
    '有用功不变，效率与输入能量成反比，变为原来的 1.25 倍',
    (show) => {
      return (
        rep(2, (k) => {
          const y = 41 + 67 * k
          return (
            panel(18, y - 14, 150 - 30 * k, 28, 'sand') +
            label(78, y + 5, k ? '0.80 Q' : 'Q', ink) +
            arrow(171, y, 204, y, rust) +
            face(205, y - 22, 59, 44) +
            rotor(234, y, 18, 'clay', 5, 15) +
            arrow(265, y, 336, y, teal, 4) +
            label(300, y - 9, 'W', teal) +
            (show ? label(256, y + 33, k ? 'η′ = W/(0.8Q)' : 'η = W/Q', blue, 13) : '')
          )
        }) + proof(show, '两次输出相同的有用功，左侧表示输入热量', 'η′/η = Q/(0.80Q) = 1.25')
      )
    }
  )
  read(
    'PX122a',
    '发电后升压输电，在用户附近降压，再把电能送给用电器',
    '相同输送功率下，升压能使电流变小，降低导线上的发热损耗',
    (show) => {
      return (
        coast(133) +
        turbine(26, 127, 0.62) +
        tower(124, 117, 0.79) +
        tower(235, 117, 0.79) +
        p('M26 76H80L124 61Q176 87 235 61L284 84H322', edge, 2) +
        face(58, 53, 51, 54) +
        face(254, 57, 51, 54) +
        label(84, 85, '升压', pine, 13) +
        label(279, 89, '降压', blue, 13) +
        lamp(329, 84, true, 15) +
        (show
          ? label(179, 27, 'P = UI', blue) + label(179, 111, 'I²R 变小', brick)
          : label(179, 27, '远距离输电', edge, 13)) +
        proof(show, '在输送功率相同的情况下比较', '提高输电电压，电流变小，线路发热损耗降低')
      )
    }
  )

  read(
    'PX123a',
    '八个独立的二进制存储单元，每个能处于 0 或 1 两种状态',
    '每增加一个独立单元，组合数翻倍，八个单元共表示二百五十六种组合',
    (show) => {
      return (
        panel(18, 28, 324, 91, 'slate') +
        rep(8, (j) => {
          const x = 40 + j * 40
          return (
            strip(x - 5, 16, 10, 12) +
            strip(x - 5, 119, 10, 12) +
            chip(x - 15, 45, 30, 56, ivory) +
            t(x, 66, '0', blue) +
            t(x, 90, '1', teal) +
            (show ? t(x, 145, 2 ** (j + 1) + '', j === 7 ? brick : edge, 13) : '')
          )
        }) +
        proof(show, '从左到右，每格独立选择 0 或 1', '下排是累计组合数，2⁸ = 256 种')
      )
    }
  )
  function fjord(x, y, w, h, phase = 0) {
    return g(
      x,
      y,
      face(0, 0, w, h, 'slate', '#e5e5e5') +
        r(6, h * 0.68, w - 12, h * 0.31 - 4, '#707070') +
        f(`M6 ${h * 0.7}L${w * 0.38} ${h * 0.25}L${w * 0.68} ${h * 0.7}Z`, '#939393') +
        f(`M${w * 0.49} ${h * 0.7}L${w * 0.72} ${h * 0.42}L${w - 6} ${h * 0.7}Z`, '#515151') +
        r(w * 0.65 - phase, w * 0.16, w * 0.116, w * 0.113, '#ababab')
    )
  }
  read(
    'PX124a',
    '一幅未压缩灰度图含一千列、八百行像素，每个像素用八位编码',
    '图像共六百四十万比特，除以每秒八百万比特，需 0.8 秒',
    (show) => {
      return (
        fjord(58, 19, 132, 106) +
        dim(58, 136, 190, 136, gray) +
        label(124, 141, '1000', ink, 13) +
        dim(38, 19, 38, 125, gray) +
        label(36, 75, '800', ink, 13) +
        dash(164, 47, 233, 20) +
        dash(164, 58, 233, 79) +
        face(232, 15, 104, 67, 'slate', ice) +
        rep(15, (i) =>
          r(
            244 + (i % 5) * 16,
            25 + 16 * Math.floor(i / 5),
            15,
            15,
            i === 7 ? '#626a6a' : `hsl(0 0% ${42 + ((i * 5) % 9) * 5}%)`
          )
        ) +
        t(276, 107, '8 bit / 像素', ink, 13) +
        t(277, 134, show ? '总计 6.4 Mbit' : '8 Mbit/s', teal, 13) +
        proof(show, '发送时间 = 数据总量 ÷ 传输速率', '1000 × 800 × 8 ÷ (8 × 10⁶) = 0.8 s')
      )
    }
  )
  read(
    'PX125a',
    '密闭样品中含有示踪核素，探测效率不变，不计本底',
    '过一个半衰期后剩余母核数为一半，平均计数率也减半',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 93 + 174 * i
          return (
            face(x - 68, 14, 136, 77) +
            (!show && i
              ? t(x, 60, '？', teal, 21)
              : rep(12, (j) =>
                  ball(
                    x + ((j % 4) - 1.5) * 28,
                    32 + 21 * Math.floor(j / 4),
                    6,
                    show && i && j % 2 ? 'slate' : 'ochre'
                  )
                )) +
            t(x, 113, i ? '一个半衰期后' : '开始时', edge, 13) +
            (show ? t(x, 139, i ? 'N₀/2' : 'N₀', i ? teal : brick) : '')
          )
        }) +
        split(180, 16, 118) +
        proof(show, '容器密闭，橙色表示仍未衰变的母核', '探测条件相同时，平均计数率与母核数一起减半')
      )
    }
  )
  read(
    'PX131a',
    '家庭用电二百千瓦时，按供电结构分摊，水电百分之六十，其余来自煤电',
    '一度是一千瓦时，水电占六成，对应 120 千瓦时',
    (show) => {
      return (
        meter(55, 8, 250, '家庭用电', '200 kW·h') +
        rep(10, (j) => panel(20 + j * 32, 77, 30, 29, j < 6 ? 'azure' : 'sand')) +
        label(114, 134, show ? '水电 120 kW·h' : '水电 60%', blue, 14) +
        label(275, 134, show ? '煤电 80 kW·h' : '煤电', brick, 14) +
        proof(show, '每格代表当月家庭用电量的 10%', '水电是可再生能源，200 × 60% = 120 kW·h')
      )
    }
  )
  read(
    'PX132a',
    '两段视频，每帧的像素数与编码位数都相同，帧率分别为每秒二十五帧和五十帧',
    '每帧大小不变，每秒帧数加倍，所以每秒数据量也加倍',
    (show) => {
      return (
        rep(2, (k) => {
          const y = 15 + 66 * k
          return (
            t(52, y + 29, k ? '50 帧/s' : '25 帧/s', edge, 14) +
            rep(k ? 6 : 3, (j) => fjord(98 + (k ? 42 : 84) * j, y, 40, 40, j * 2)) +
            (show ? label(210, y + 55, k ? '6 帧' : '3 帧', k ? teal : blue, 13) : '')
          )
        }) + proof(show, '图中截取同样长的 0.12 s，每帧大小相同', '未经压缩时，每秒数据量变为 50 ÷ 25 = 2 倍')
      )
    }
  )
  read(
    'PX133a',
    '手机电池容量四千毫安时，输出电压 3.8 伏，平均耗电功率 1.9 瓦',
    '容量先换成四安时，电能为 15.2 瓦时，除以功率得八小时',
    (show) => {
      return (
        face(25, 9, 86, 137, 'slate', '#213F48') +
        r(59, 18, 18, 3, edge) +
        r(38, 57, 58, 29, ivory) +
        r(96, 63, 4, 16, ivory) +
        rep(4, (j) => r(42 + 13 * j, 61, 11, 21, mint)) +
        t(68, 111, show ? '8 h' : '满电', white, 14) +
        route(
          [
            [show ? '容量换算' : '容量', show ? '4 A·h' : '4000 mA·h'],
            [show ? '可用电能' : '输出电压', show ? '15.2 W·h' : '3.8 V', teal],
            ['平均功率', '1.9 W', blue],
          ],
          122,
          15,
          226,
          42
        ) +
        proof(show, '电池容量给的是电荷量，先换算成电能', '4 A·h × 3.8 V ÷ 1.9 W = 8 h')
      )
    }
  )
  read(
    'PX134a',
    '信号在一百千米光纤中单向传输，传播速度为每秒两亿米',
    '长度为十万米，单程传播耗时半毫秒',
    (show) => {
      return (
        face(12, 49, 57, 54, 'slate') +
        face(293, 49, 56, 54, 'slate') +
        t(40, 82, '发射', ink) +
        t(321, 82, '接收', ink) +
        panel(69, 63, 224, 26, 'azure') +
        r(71, 67, 220, 17, ice) +
        arrow(74, 76, 287, 76, brick, 2.4) +
        dim(69, 34, 293, 34, gray) +
        label(181, 39, show ? '10⁵ m' : '100 km', edge) +
        t(180, 121, show ? '5 × 10⁻⁴ s' : '2 × 10⁸ m/s', teal, 15) +
        proof(show, '给出的是信号沿光纤传输的速率，求单程时间', 't = L/v = 5 × 10⁻⁴ s = 0.50 ms')
      )
    }
  )
  read(
    'PX135a',
    '固定天线始终指向赤道上空的同一位置',
    '地球静止卫星沿赤道上空的圆轨道与地球同向同步转动',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        inkSky.globe(83, 78, 40) +
        dash(122, 78, 217, 78, sun) +
        panel(119, 72, 10, 12, 'ochre') +
        inkSky.orbiter(226, 78, 1.2, -90) +
        t(139, 107, '地面站', ice, 13) +
        t(293, 82, '卫星', sun, 14) +
        (show
          ? arcArrow(83, 78, 51, 125, 29, mint) +
            arcArrow(83, 78, 143, -6, -26, sun) +
            t(269, 34, '同向、同步', sun, 13) +
            t(256, 128, '赤道上空圆轨道', ice, 13)
          : t(201, 30, '从北极上方观察', ice, 13)) +
        proof(show, '天线固定，卫星相对地面的方位不变', '同向、同周期、赤道面内的圆轨道才是静止轨道')
      )
    }
  )
})()
