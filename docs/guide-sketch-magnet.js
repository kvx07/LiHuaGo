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
    g,
    f,
    crisp,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    curve,
    arc,
    arcArrow,
    ball,
    panel,
    split,
  } = islandInk
  const { coast, auto } = inkMachines
  const { face, pad } = benchInk
  const { beaker, bubbles, strip } = inkLab

  const { PI, cos, sin } = Math
  const { read, proof, route, velocity, road, ghost } = studyInk

  const { link, source } = inkCircuit

  const { tower, signalWave, rotor, turbine, pv, compass, flux } = inkStation

  read(
    'PB331a',
    '水平指南针受地磁场和附近通电直导线影响',
    '把两磁场的水平分量相加，指南针北极指向它们的合矢量',
    (show) => {
      return (
        pad(7, 8, 346, 138) +
        strip(73, 10, 10, 134, 'sand') +
        compass(78, 79, 54, show ? 36.87 : 0) +
        t(148, 24, show ? '通电后' : '通电前', edge, 13) +
        t(155, 77, '针下', gray, 13) +
        t(155, 96, '导线', gray, 13) +
        (show ? arrow(78, 24, 78, 7, rust, 2.5) + t(92, 19, 'I', brick, 13) : '') +
        (show
          ? arrow(221, 122, 221, 42, blue, 2.5) +
            arrow(221, 122, 281, 122, rust, 2.5) +
            dash(221, 42, 281, 42, gray) +
            dash(281, 42, 281, 122, gray) +
            arrow(221, 122, 281, 42, teal, 2.8) +
            t(214, 31, '地磁', blue, 13) +
            t(250, 141, '电流磁场', brick, 13) +
            label(308, 58, '合场', pine, 13)
          : t(258, 59, '水平面内转动', ink, 14) + t(258, 95, '红端是 N 极', brick, 13)) +
        proof(show, '原来直导线不通电，通电后针偏转并稳定', '俯视示例，N 极沿合磁场的水平分量')
      )
    }
  )
  read(
    'PB332a',
    '长直导线电流垂直纸面向外，标记正右侧的 P 点',
    '右手拇指朝外，四指沿逆时针方向，P 点场强向上',
    (show) => {
      return (
        pad(8, 6, 344, 141) +
        flux(87, 78, false, 11, teal) +
        l(102, 78, 144, 78, light, 1.4) +
        dot(146, 78, 4, ink) +
        label(163, 82, 'P', ink, 13) +
        (show
          ? o(87, 78, 59, 'none', blue, 1.6) +
            arcArrow(87, 78, 59, -86, -167, blue, 2.3) +
            arrow(146, 78, 146, 25, rust, 2.6) +
            label(163, 33, 'B', brick, 14) +
            t(264, 62, '右手拇指向外', edge, 13) +
            t(264, 94, '四指逆时针', blue, 13)
          : t(260, 62, '⊙ 表示电流', teal, 14) + t(260, 90, '垂直纸面向外', edge, 13)) +
        proof(show, 'P 在导线正右方，求电流产生的磁场方向', '磁场沿圆周切线，P 点的方向是纸面内向上')
      )
    }
  )
  read('PB332b', '长二十厘米的导线与匀强磁场垂直', '长度换成米，由力、电流和长度求磁感应强度', (show) => {
    return (
      pad(7, 6, 346, 139) +
      rep(2, (j) => rep(8, (i) => flux(29 + i * 43, 25 + j * 97, true, 5))) +
      strip(54, 73, 252, 13, 'sand') +
      velocity(80, 62, 78, '电流 2 A') +
      dim(54, 101, 306, 101, edge) +
      label(180, 106, show ? '0.20 m' : '20 cm', edge, 13) +
      arrow(187, 78, 187, 34, brick, 2.6) +
      label(250, 57, '0.12 N', brick, 14) +
      proof(show, '× 表示磁场垂直纸面向里，导线在纸面内', 'B = F/(IL) = 0.12 ÷ (2 × 0.20) = 0.30 T')
    )
  })
  read(
    'PB333a',
    '磁场与线圈平面夹角三十度，示意图为侧视',
    '磁场与法线夹角六十度，投影面积等于原来的一半',
    (show) => {
      return (
        pad(9, 6, 342, 139) +
        strip(36, 104, 281, 8, 'sand') +
        t(176, 136, '线圈平面 · 侧视', ink, 13) +
        arrow(124, 104, 266, 22, teal, 2.6) +
        label(279, 22, 'B', teal, 14) +
        arc(124, 104, 50, -30, 0, blue) +
        label(200, 88, '30°', blue, 13) +
        (show
          ? dash(124, 104, 124, 15, brick, 1.9) +
            arc(124, 104, 35, -90, -30, rust, 2.3) +
            label(150, 54, '60°', brick, 13) +
            label(95, 28, '法线', brick, 13)
          : '') +
        proof(show, '磁感应强度 0.4 T，面积 0.10 m²', 'Φ = BS cos 60° = 0.020 Wb')
      )
    }
  )
  read(
    'PB333b',
    '闭合矩形线圈在大范围匀强磁场内平移',
    '两位置的面积、方向和磁感应强度相同，磁通量没有变化',
    (show) => {
      const loop = (x, c) => p(`M${x} 42h81v78h-81Z`, ink, 6) + p(`M${x} 42h81v78h-81Z`, c, 3.8)
      return (
        pad(9, 6, 342, 139) +
        rep(4, (j) => rep(8, (i) => flux(30 + 43 * i, 23 + j * 39, true, 5.6, '#5796a5'))) +
        loop(50, peach) +
        ghost(loop(222, mint)) +
        velocity(144, 85, 64, '平移', teal) +
        (show ? label(91, 85, 'Φ', edge, 16) + label(262, 85, 'Φ', edge, 16) : '') +
        proof(show, '整个线圈始终在匀强磁场内，姿态不变', 'ΔΦ = 0，闭合回路中没有感应电流')
      )
    }
  )
  const person = (x, y, face) =>
    g(
      x,
      y,
      strip(-13, -40, 26, 30, 'slate') +
        rep(2, (j) => strip(-12 + j * 14, -14, 10, 15, 'slate')) +
        chip(-12, -37, 24, 20, ice) +
        ball(0, -49, 16, 'slate') +
        chip(-11 + 3 * face, -54, 22, 15, ink) +
        r(-9 + 3 * face, -52, 18, 8, peach) +
        r(-8 + 3 * face, -52, 5, 3, white) +
        strip(-8, -32, 17, 11, 'jade')
    )
  read(
    'PB334a',
    '两名宇航员站在月面，没有相连的固体介质',
    '话筒信号借助无线电波穿过真空，耳机还原声音',
    (show) => {
      return (
        inkSky.sky(360, 148) +
        crisp(
          r(0, 122, 360, 26, '#889395') + rep(23, (j) => r(2 + j * 15, 123 + ((j * 5) % 15), 8, 4, '#b9c6c2'))
        ) +
        person(57, 122, 1) +
        person(300, 122, -1) +
        t(180, 28, '月面近似真空', ice, 14) +
        (show
          ? curve((q) => [85 + 186 * q, 74 + 9 * sin(12 * PI * q)], 0, 1, sun, 2.2, 150) +
            t(181, 107, '无线电波', sun, 14)
          : t(180, 83, '相隔数米', ivory, 13)) +
        proof(show, '两人之间没有固体传声通道', '话筒把声音转成信号，接收端耳机再发声')
      )
    }
  )
  read('PB335a', '发射塔发出频率一百兆赫的广播电波', '频率换成赫兹后用波速除以频率，得到波长三米', (show) => {
    return (
      coast(133) +
      tower(59, 130, 0.89) +
      signalWave(59, 38) +
      signalWave(59, 38, true) +
      dash(93, 86, 346, 86, gray) +
      curve((q) => [94 + 248 * q, 86 - 27 * sin(4 * PI * q)], 0, 1, teal, 2.3, 120) +
      dim(125, 42, 249, 42, blue) +
      label(187, 34, show ? 'λ = 3 m' : 'λ', blue, 14) +
      t(177, 141, show ? '100 MHz = 10⁸ Hz' : '调频广播 100 MHz', edge, 14) +
      proof(show, '真空中的传播速度取 3.0 × 10⁸ m/s', 'λ = c/f = 3 m，两相邻波峰相距一个波长')
    )
  })
  read(
    'PB336a',
    '甲的波长是乙的两倍，两束单色光总能量相等',
    '甲每个光子的能量为乙的一半，所以光子数为乙的两倍',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 47 + j * 62
          return (
            t(30, y + 5, j ? '乙' : '甲', ink, 14) +
            curve((q) => [54 + 180 * q, y - 16 * sin((j ? 8 : 4) * PI * q)], 0, 1, j ? blue : rust, 2, 100) +
            (show
              ? rep(j ? 1 : 2, (i) => panel(254 + i * 42, y - 12, j ? 80 : 38, 24, j ? 'azure' : 'ochre')) +
                label(294, y + 5, j ? '2ε' : 'ε   +   ε', ink, 13)
              : label(295, y + 5, j ? 'λ' : '2λ', j ? blue : brick, 14))
          )
        }) + proof(show, '在真空中传播，比较光子数', '单个光子能量 E = hc/λ，甲的光子数为乙的 2 倍')
      )
    }
  )

  const generator = (x, y, c) =>
    g(
      x,
      y,
      strip(-18, -22, 52, 43, 'slate') +
        panel(-9, -19, 34, 34, c) +
        ball(9, -2, 8, 'ochre') +
        strip(-50, -7, 41, 10, 'slate') +
        rotor(-37, -4, 24, 'azure', 6)
    )
  read(
    'PB341a',
    '比较光伏、水轮和汽轮发电装置',
    '光伏板无需转动机械，水轮机和汽轮机靠轴转动带动发电机',
    (show) => {
      return (
        split(113, 12, 129) +
        split(236, 12, 129) +
        ball(34, 24, 11, 'ochre') +
        pv(56, 91, 0.86) +
        label(58, 112, '屋顶光伏', edge, 13) +
        rep(2, (i) =>
          g(
            182 + 121 * i,
            63,
            generator(8, 4, i ? 'ochre' : 'jade') +
              (i
                ? rep(3, (j) => p(`M${-15 + j * 14} -25q-6 -6 0 -16`, gray, 2))
                : rep(2, (j) => p(`M-49 ${-40 + j * 5}h21l14 14`, blue, 2))) +
              t(0, 49, i ? '汽轮机组' : '水轮机组', edge, 13)
          )
        ) +
        (show ? rep(3, (j) => t(56 + 120 * j, 138, j ? '转动机械' : '直接转换', j ? brick : pine, 13)) : '') +
        proof(show, '比较装置中发生的能量转换', '光伏发电把光能直接转化为电能')
      )
    }
  )
  read(
    'PB342a',
    '电动车制动时动能减少 80 千焦，电池储能增加 52 千焦',
    '每八十千焦中有五十二千焦得以回收',
    (show) => {
      return (
        coast(73) +
        auto(63, 73, 'jade') +
        road(73) +
        arrow(95, 52, 178, 52, teal, 2.6) +
        face(194, 17, 136, 50, 'slate', ivory) +
        strip(329, 31, 10, 22, 'slate') +
        t(261, 48, '储能增加 52 kJ', pine, 13) +
        (show
          ? panel(20, 103, 208, 34, 'jade') +
            panel(228, 103, 112, 34, 'ochre') +
            label(121, 126, '回收 52 kJ', ink, 14) +
            label(283, 126, '其余 28 kJ', ink, 13)
          : dim(20, 112, 340, 112, edge) + label(180, 116, '动能减少 80 kJ', edge, 14)) +
        proof(show, '忽略其他能量输入', '回收率 = 52 ÷ 80 = 65%，没有回收的能量仍然守恒')
      )
    }
  )
  read(
    'PB343a',
    '电解槽只使用风力发出的电制氢',
    '风能是可再生的一次能源，电能和制取的氢气属于二次能源',
    (show) => {
      return (
        coast(112) +
        turbine(53, 112, 0.82) +
        velocity(97, 75, 91, '电能', blue) +
        beaker(217, 39, 110, 71, 0.69, 'water', bubbles(18, 61, 7) + bubbles(82, 60, 4)) +
        strip(243, 38, 10, 61, 'slate') +
        strip(281, 38, 10, 61, 'slate') +
        link('M248 39V25H261 M277 25H286V39') +
        source(269, 25, false, 0, false) +
        label(267, 88, '电解', ink, 13) +
        t(64, 137, show ? '一次能源' : '风力', teal, 14) +
        t(268, 137, show ? '氢 · 二次能源' : '制氢', blue, 14) +
        proof(show, '从最初的自然来源追到制得的燃料', '风能可以再生，制得的氢已经过人工转换')
      )
    }
  )
  read(
    'PB344a',
    '设备全寿命期的发电量与制造、回收、运行排放',
    '先把制造回收排放平均到每度电，再加上每度电的运行排放',
    (show) => {
      return (
        route(
          [
            ['制造和回收', show ? '300 000 g' : '300 kg', blue],
            ['终生供电', '6 000 kW·h'],
            ['运行时每度电', '10 g', brick],
          ],
          18,
          14,
          220,
          41
        ) +
        panel(251, 39, 91, 70, 'jade') +
        chip(257, 44, 79, 60, ivory) +
        t(296, 65, '每度电', edge, 13) +
        t(296, 91, show ? '60 g' : '？', pine, 16) +
        proof(show, '三项排放的单位和统计范围需要统一', '300 000 ÷ 6 000 + 10 = 60 g')
      )
    }
  )
})()
