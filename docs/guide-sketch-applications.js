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
    mint,
    ice,
    blue,
    sea,
    brick,
    rust,
    peach,
    honey,
    sun,
    rep,
    p,
    l,
    o,
    g,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    curve,
    xy,
    arc,
    arcArrow,
    ball,
    panel,
    split,
  } = islandInk
  const { coast, spring } = inkMachines
  const { face, meter, pad } = benchInk
  const { strip } = inkLab
  const { PI, cos, sin, sqrt } = Math
  const { read, proof, route } = studyInk

  const { turbine } = inkStation

  function probe(x, y, k = 1, angle = 0) {
    return g(
      x,
      y,
      p('M-10 -28H10L12 -14L22 -10V0H-22V-10L-12 -14Z', ink, 2, '#6e9fa4') +
        r(-17, -9, 34, 7, ivory) +
        r(-4, -26, 8, 9, light),
      angle,
      k
    )
  }
  read(
    'PX211a',
    '超声探头向组织内发射脉冲，60 微秒后收到界面反射的回波',
    '声程等于深度的两倍，单程 30 微秒，对应界面深度 4.62 厘米',
    (show) => {
      return (
        r(12, 37, 173, 105, '#fce3cf') +
        r(12, 123, 173, 19, '#d59975') +
        rep(7, (j) => r(14 + 23 * j, 125 + (j % 3) * 3, 16, 3, '#f4c4a0')) +
        probe(91, 37) +
        arrow(80, 41, 80, 121, brick, 2.6) +
        arrow(101, 121, 101, 41, teal, 2.6) +
        label(47, 82, '发出', brick, 13) +
        label(132, 82, '回波', teal, 13) +
        dim(167, 37, 167, 123, gray) +
        label(97, 140, '反射界面', ink, 13) +
        (show
          ? route(
              [
                ['单程', '30 μs', teal],
                ['深度', '0.0462 m', blue],
              ],
              191,
              34,
              160,
              44
            )
          : meter(197, 23, 149, '往返时间', '60 μs') + t(269, 111, '声速 1540 m/s', edge, 13)) +
        proof(show, '探头发出的超声要传到界面，再返回探头', 'd = vt/2 = 1540 × 30 × 10⁻⁶ m = 4.62 cm')
      )
    }
  )
  read(
    'PX212a',
    '血流速率不变，血流方向与超声束夹角由零度变为 60 度',
    '血流在声束方向上的分量降为原来的一半，低速近似下频移大小减半',
    (show) => {
      return (
        pad(9, 7, 342, 138) +
        rep(2, (i) => {
          const x = 55 + i * 161,
            y = 108,
            u = x + (i ? 46 : 92),
            v = y - (i ? 46 * sqrt(3) : 0)
          return (
            probe(x - 10, y, 0.75, -90) +
            arrow(x, y, x + 115, y, blue, 1.6, 6, '4 3') +
            arrow(x, y, u, v, rust, 2.6) +
            label(u + 8, v - 9, 'v', brick) +
            (i
              ? arc(x, y, 29, -60, 0, blue) + label(x + 61, y - 19, '60°', blue, 13)
              : t(x + 41, 69, '0°', blue, 13)) +
            (show
              ? dash(u, v, u, 126, teal) +
                dim(x, 126, u, 126, teal) +
                label((x + u) / 2, 135, i ? 'v/2' : 'v', pine, 13)
              : t(x + 49, 133, '声束方向', blue, 13))
          )
        }) +
        proof(show, '红色箭头表示血流速度，两次速率相同', '沿声束的速度分量为 v cos 60°，频移大小减半')
      )
    }
  )
  read(
    'PX213a',
    '等强度 X 射线入射两块等厚样品，衰减率分别为百分之七十和百分之四十',
    '先减去被样品吸收和散射的部分，甲乙透过强度之比为 30 比 60',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 40 + 70 * j
          return (
            panel(15, y - 17, 40, 34, 'slate') +
            label(35, y + 5, 'X', ink, 17) +
            r(55, y - 15, 94, 30, '#f4c55f') +
            arrow(58, y, 147, y, brick) +
            strip(149, y - 27, 23, 54, j ? 'slate' : 'sand') +
            label(100, y - 19, j ? '乙衰减 40%' : '甲衰减 70%', edge, 13) +
            (show
              ? r(172, y - 4.5 * (j + 1), 87, 9 * (j + 1), '#f4c55f') +
                arrow(173, y, 259, y, brick) +
                label(301, y + 5, j ? '60%' : '30%', teal)
              : dash(172, y, 258, y) + face(267, y - 19, 66, 38) + t(300, y + 6, '？'))
          )
        }) + proof(show, '箭头向右，色带宽度表示射线强度', 'I甲/I乙 = (1 − 70%) ÷ (1 − 40%) = 0.5')
      )
    }
  )
  read(
    'PX214a',
    '两块薄片正视时完全重叠，如何判断深度是否不同',
    '换到侧面后，沿正视方向的深度差会反映为投影间距',
    (show) => {
      return (
        face(21, 15, 126, 99) +
        panel(47, 33, 74, 62, 'azure') +
        label(83, 138, '正面投影', ink, 13) +
        (show
          ? face(208, 15, 126, 99) +
            rep(2, (j) => strip(238 + j * 54, 34, 10, 59, j ? 'azure' : 'clay')) +
            dim(248, 64, 292, 64, edge) +
            t(270, 138, '侧面可能分离', teal, 13) +
            arcArrow(177, 94, 31, -134, -47, teal, 2.2)
          : face(208, 15, 126, 99) + t(271, 71, '？', edge, 18) + t(270, 138, '补充哪种投影', blue, 13)) +
        proof(show, '相同薄片在正面投影中完全重叠', '从侧面采集投影，把深度差变为可见的间距')
      )
    }
  )
  function scanner(x, color) {
    return (
      face(x - 40, 31, 80, 58, color, ice) +
      o(x, 59, 22, edge, light, 3) +
      panel(x - 16, 67, 52, 9, 'slate') +
      o(x, 60, 7, peach, ink, 1.5)
    )
  }
  read(
    'PX215a',
    '区分超声、X 射线 CT、磁共振成像中传递信息的方式',
    '超声探头发出机械波，接收不同界面反射回来的机械波',
    (show) => {
      return (
        split(120, 14, 125) +
        split(240, 14, 125) +
        probe(60, 54, 1.25) +
        rep(3, (j) => arc(60, 43, 22 + 9 * j, 49, 131, blue, 1.8)) +
        scanner(180, 'slate') +
        scanner(299, 'azure') +
        rep(
          3,
          (j) =>
            t(60 + 119 * j, 111, ['B 超', 'X 射线 CT', '磁共振成像'][j], ink, 13) +
            (show ? t(60 + 119 * j, 138, ['超声波', 'X 射线', '磁场与射频'][j], j ? edge : teal, 13) : '')
        ) +
        proof(show, '比较三种成像方式的物理原理', '超声是机械波，B 超利用超声回波成像')
      )
    }
  )
  read(
    'PX221a',
    '额定功率 100 兆瓦的风电场，全天实际发电量为 720 兆瓦时',
    '全天满功率对应 2400 兆瓦时。实际发电量与这个数的比值为 30%',
    (show) => {
      return (
        coast(126) +
        turbine(64, 122, 0.97) +
        turbine(118, 105, 0.61) +
        meter(160, 12, 185, show ? '满功率运行 24 h' : '额定功率', show ? '2 400 MW·h' : '100 MW') +
        meter(160, 71, 185, '当天实际发电量', '720 MW·h', 'ochre') +
        (show ? panel(160, 128, 185, 14, 'slate') + panel(160, 128, 55.5, 14, 'jade') : '') +
        proof(show, '先算按额定功率运行 24 h 会发多少电', '容量因子 = 720 ÷ (100 × 24) = 30%')
      )
    }
  )
  read(
    'PX222a',
    '直射光与太阳能板法线成 60 度，面板面积 2 平方米，效率百分之二十',
    '向垂直光线的平面投影，有效面积为原来的一半，再乘辐照度和效率',
    (show) => {
      const x = 110,
        y = 79
      return (
        rep(3, (j) => arrow(87 + 23 * j, 8, 87 + 23 * j, y - 9 + (j - 1) * 23 * sqrt(3), honey, 2.7, 7)) +
        g(
          x,
          y,
          strip(-66, -7, 132, 14, 'azure') + rep(8, (j) => l(-54 + 15 * j, -5, -54 + 15 * j, 5, ice, 1.4)),
          60
        ) +
        dash(x, y, ...xy(x, y, 90, -30), edge, 1.7) +
        arc(x, y, 36, -90, -30, rust, 2) +
        label(157, 37, '60°', brick, 13) +
        label(203, 32, '法线', edge, 13) +
        (show
          ? dash(77, 22, 77, 142) +
            dash(143, 136, 143, 142) +
            dim(77, 143, 143, 143, edge) +
            t(262, 77, '2 cos 60° = 1 m²', teal, 13) +
            t(269, 112, '入射 800 W', blue)
          : t(274, 70, '800 W/m²', blue) + t(268, 101, '面板 2 m²', ink) + t(264, 132, '效率 20%', teal)) +
        proof(show, '侧面看，角度标在入射光与板面法线之间', 'P = 800 × 2 × cos 60° × 20% = 160 W')
      )
    }
  )
  read(
    'PX223a',
    '只考虑一种核素，每次衰变平均放热相同，经过两个半衰期',
    '每过一个半衰期，剩余母核数与热功率都减半，连续两次后为四分之一',
    (show) => {
      return (
        rep(3, (i) => {
          const x = 60 + 120 * i
          return (
            face(x - 44, 23, 88, 83, 'slate', ivory) +
            (show || !i
              ? rep(16, (k) =>
                  ball(
                    x + ((k % 4) - 1.5) * 17,
                    64 + (Math.floor(k / 4) - 1.5) * 16,
                    6,
                    k < 16 / 2 ** i ? 'ochre' : 'slate'
                  )
                )
              : t(x, 70, '？')) +
            t(x, 131, show ? ['P₀', 'P₀/2', 'P₀/4'][i] : ['起点', '1 个半衰期', '2 个半衰期'][i], edge, 13)
          )
        }) +
        proof(show, '黄色代表剩余母核，一次衰变的平均放热不变', '发热功率正比于活度，两个半衰期后约为 1/4')
      )
    }
  )
  read(
    'PX224a',
    '空气密度和扫风面积不变，风速变为原来的两倍',
    '每秒通过的空气质量增为两倍，单位质量动能增为四倍，动能通量增为八倍',
    (show) => {
      return (
        coast(139) +
        rep(2, (j) => {
          const x = 130 + j * 174
          return (
            turbine(x, 126, 0.86) +
            rep(3, (k) => arrow(x - 42 - 31 * (j + 1), 42 + 21 * k, x - 42, 42 + 21 * k, blue, 2)) +
            label(x - 67, 26, j ? '2v' : 'v', blue) +
            (show ? label(x - 61, 116, j ? '2 倍质量流率' : '原质量流率', teal, 13) : '')
          )
        }) +
        proof(show, '比较每秒通过同一截面空气的动能', '质量流率 ×2，单位质量动能 ×4，功率 ×8')
      )
    }
  )

  read(
    'PX231a',
    '两种材料的强度与密度不同，比较强度和密度的比值',
    '甲为二百，乙为一百六十，按比强度应选甲',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + 70 * j
          return (
            panel(12, y - 21, 50, 43, j ? 'slate' : 'azure') +
            label(37, y + 5, j ? '乙' : '甲', ink) +
            (show
              ? panel(86, y - 12, j ? 156 : 195, 24, j ? 'slate' : 'jade') +
                label(174, y + 5, j ? '800 ÷ 5' : '600 ÷ 3', ink) +
                t(311, y + 5, j ? '160' : '200', j ? edge : teal)
              : t(133, y + 5, j ? '800 MPa' : '600 MPa', blue) +
                t(269, y + 5, j ? '5 g/cm³' : '3 g/cm³', teal))
          )
        }) + proof(show, '使用相同单位，比较强度除以密度的大小', '甲的比强度较大，符合题设的选择标准')
      )
    }
  )
  read(
    'PX232a',
    '立方体沿三个方向各分成十等份，再把小立方体全部分开',
    '每个小立方体的表面积是原来的百分之一，乘上一千得十倍',
    (show) => {
      const { at, rack } = inkCrystal.layout(30, 125, 85)
      return (
        rack +
        rep(9, (j) => {
          const k = (j + 1) / 10
          return (
            l(...at([k, 0, 0]), ...at([k, 1, 0]), teal, 0.85) +
            l(...at([k, 1, 0]), ...at([k, 1, 1]), teal, 0.85) +
            l(...at([0, k, 0]), ...at([1, k, 0]), teal, 0.85) +
            l(...at([1, k, 0]), ...at([1, k, 1]), teal, 0.85) +
            l(...at([1, 0, k]), ...at([1, 1, k]), teal, 0.85) +
            l(...at([0, 1, k]), ...at([1, 1, k]), teal, 0.85)
          )
        }) +
        label(73, 143, 'a', edge) +
        arrow(166, 75, 208, 75, gray) +
        (show
          ? inkCrystal.layout(231, 91, 44).rack +
            t(262, 115, '边长 a/10', teal, 13) +
            t(264, 139, '单块面积 S/100', blue, 13)
          : rep(8, (i) => inkCrystal.layout(218 + (i % 4) * 32, 63 + 40 * Math.floor(i / 4), 18).rack) +
            t(274, 137, '共 1000 块', blue, 13)) +
        proof(show, '每边分成 10 份，右图为分开后的小块放大图', '原面积为 S，总面积 = 1000 × S/100 = 10S')
      )
    }
  )
  read(
    'PX233a',
    '闭合线圈已处于超导状态，其中有稳定直流电流',
    '线圈材料本身的直流电阻为零，因此电阻损耗为零，不包含制冷系统消耗',
    (show) => {
      return (
        pad(9, 9, 183, 132) +
        rep(5, (j) => o(93 + 4 * j, 74, 46, 'none', j % 2 ? light : sea, 3)) +
        arcArrow(101, 74, 60, -130, -36, teal, 3) +
        t(100, 81, '直流 I', teal) +
        (show
          ? meter(206, 22, 138, '电阻 R', '0 Ω') + t(277, 110, 'I²R = 0', teal, 16)
          : t(268, 54, '稳定通直流', blue) + t(269, 93, '保持超导状态', ink, 14)) +
        proof(show, '只考虑线圈材料的直流电阻损耗', '线圈本身没有电阻损耗，制冷仍可能耗能')
      )
    }
  )
  read(
    'PX234a',
    '接收回波时，探头把声压变化转成微弱电信号',
    '声压使压电材料形变，在表面出现电荷，产生电信号',
    (show) => {
      return (
        pad(9, 8, 342, 138) +
        rep(4, (j) => arc(13, 79, 29 + j * 21, -31, 31, blue, 2.6)) +
        t(70, 29, '声压变化', blue, 13) +
        arrow(90, 77, 138, 77, teal) +
        strip(139, 38, 13, 79) +
        panel(152, 40, 43, 75, 'ochre') +
        strip(195, 38, 13, 79) +
        (show
          ? rep(3, (j) => label(162, 58 + j * 23, '+', brick, 14) + label(185, 58 + j * 23, '−', blue, 14)) +
            arrow(243, 77, 209, 77, teal) +
            t(174, 137, '材料形变', brick, 13)
          : t(174, 137, '接收探头', edge, 13)) +
        face(248, 46, 88, 61, 'slate', ink) +
        curve((j) => [258 + 68 * j, 77 - 16 * sin(4 * PI * j)], 0, 1, mint, 2.2) +
        t(292, 30, '电信号', teal, 13) +
        proof(show, '区分探头接收回波和主动发射这两个过程', '机械形变产生电信号，属于压电效应')
      )
    }
  )
  read(
    'PX241a',
    '一秒内单声道声音信号采样八千次，每个样本编码十六位',
    '样本个数乘以每个样本所需的位数，即每秒十二万八千比特',
    (show) => {
      const sig = (a) => [22 + 172 * a, 74 - 38 * sin(4 * PI * a) - 16 * cos(7 * PI * a)]
      return (
        pad(9, 8, 201, 136) +
        l(18, 74, 200, 74, gray) +
        curve(sig, 0, 1, teal) +
        rep(12, (j) => {
          const [x, y] = sig(j / 12)
          return l(x, 74, x, y, brick, 1.4) + dot(x, y, 3.1, brick)
        }) +
        label(111, 139, '采样点局部示意', edge, 13) +
        meter(222, 15, 128, '1 秒采样', '8000 次') +
        (show
          ? rep(16, (j) =>
              panel(227 + 15 * (j % 8), 83 + 19 * Math.floor(j / 8), 12, 15, j % 3 ? 'jade' : 'ochre')
            ) + t(284, 138, '每次 16 bit', ink, 13)
          : t(285, 112, '每次 16 bit', blue)) +
        proof(show, '未压缩，忽略开销，只有一个声道', '8000 × 16 = 128000 bit，合 128 kbit/s')
      )
    }
  )
  read(
    'PX242a',
    '手机在忽略空气阻力时自由下落，忽略转动，读原始加速度计',
    '外壳和内部质量块一起以重力加速度下落，质量块不再受支撑，示数为零',
    (show) => {
      return (
        coast(133) +
        face(37, 14, 86, 118, 'slate', '#1c4453') +
        chip(50, 30, 60, 80, ice) +
        panel(65, 54, 30, 26, 'jade') +
        g(80, 29, spring(0, 0, 25, 4, 5), 90) +
        g(80, 80, spring(0, 0, 30, 4, 6), 90) +
        arrow(141, 27, 141, 102, blue, 2.6) +
        label(151, 63, 'g', blue) +
        (show
          ? arrow(80, 66, 80, 141, rust, 2.5) +
            label(94, 103, 'g', brick) +
            meter(186, 25, 152, '加速度计示数', '0 m/s²') +
            label(263, 109, '质量块和外壳同落', teal, 13)
          : label(248, 51, '外壳自由下落', edge, 14) + label(248, 87, '内部质量块呢？', teal)) +
        proof(show, '手机的运动加速度与传感器读数有区别', '理想失重时，支撑力和原始读数都为零')
      )
    }
  )
  read(
    'PX243a',
    '编辑器里有尚未保存的修改，计算机突然断电',
    '尚未写入非易失存储的修改可能丢失，写入过的旧版仍在',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 95 + 172 * j
          return (
            face(x - 68, 25, 136, 89, 'slate', show && !j ? '#1c3949' : ivory) +
            (show && !j
              ? t(x, 74, '断电', light, 16)
              : rep(3, (i) => r(x - 48, 40 + i * 14, 96 - 9 * i, 6, gray)) +
                (j ? '' : r(x - 48, 82, 63, 6, teal) + r(x - 48, 95, 39, 6, teal))) +
            t(x, 137, j ? '已写入磁盘' : '易失性内存', edge, 13)
          )
        }) +
        split(180, 11, 128) +
        proof(show, '绿色代表刚输入且没有保存的内容', '新修改只在内存中，断电后最容易丢失')
      )
    }
  )
  read(
    'PX244a',
    '一颗卫星向接收机单向播发信号，接收机时钟有一微秒的偏差',
    '伪距误差的大小等于光速乘钟差的绝对值，单程没有二分之一因子',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        inkSky.orbiter(56, 36, 1.55, -16) +
        arrow(82, 60, 206, 98, sun, 2.6) +
        inkSky.globe(248, 101, 42) +
        ball(209, 98, 5, 'ochre') +
        t(211, 36, '接收机钟差 1 μs', ice, 14) +
        (show
          ? t(76, 106, '3 × 10⁸ m/s', mint, 13) + t(96, 132, '× 10⁻⁶ s', sun, 14)
          : t(77, 123, '单程测距', ice)) +
        proof(show, '卫星发出时间戳，接收机记录到达时刻', '伪距偏差约为 c|Δt| = 300 m')
      )
    }
  )
})()
