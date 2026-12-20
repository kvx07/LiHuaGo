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
    peach,
    honey,
    rep,
    p,
    l,
    o,
    g,
    tint,
    r,
    dot,
    t,
    label,
    tag,
    dash,
    arrow,
    dim,
    curve,
    xy,
    arcArrow,
    ball,
    panel,
    split,
  } = islandInk

  const { face, pad } = benchInk
  const { vessel, strip } = inkLab
  const { dropper, thermo } = benchChem
  const { cos, sin } = Math
  const { read, proof, route, plot, velocity } = studyInk

  const { rotor } = inkStation

  read(
    'PS311a',
    '稀油酸溶液在水面形成单分子油膜，测得面积 0.025 平方米',
    '从溶液体积求纯油酸体积并换成国际单位，体积除以面积即膜厚',
    (show) => {
      return (
        vessel(102, 119, 174, 70, 0.55, 'water', '', false) +
        rep(19, (j) => r(24 + j * 8.5, 74, 8.5, 6, j % 2 ? honey : peach)) +
        dropper(84, 55, 'ferric', 15, false) +
        dot(85, 65, 3, honey) +
        label(93, 140, '0.025 m²', blue) +
        (show
          ? dash(161, 75, 216, 44, gray) +
            dash(161, 80, 215, 99, gray) +
            face(210, 20, 136, 99, 'slate', ivory) +
            r(216, 93, 124, 21, ice) +
            rep(6, (i) => {
              const x = 230 + i * 16
              return p(`M${x} 85l-4 -8l6 -8l-5 -8l6 -8l-5 -8`, brick, 2) + ball(x, 87, 6, 'ochre')
            }) +
            dim(328, 45, 328, 93, edge) +
            t(328, 37, 'd', teal, 13) +
            t(266, 139, '5 × 10⁻¹¹ m³', brick)
          : route(
              [
                ['一滴', '0.050 mL', brick],
                ['油酸体积分数', '1/1000', teal],
              ],
              198,
              29,
              157,
              42
            )) +
        proof(show, '只有纯油酸的体积计入这层薄膜', 'd = V纯/S = 5 × 10⁻¹¹ ÷ 0.025 = 2 × 10⁻⁹ m')
      )
    }
  )
  read(
    'PS311b',
    '一摩尔气体充满容器，求每个气体分子平均占据的空间',
    '把总体积按分子数平均分配，包括分子间的空隙',
    (show) => {
      return (
        face(16, 15, 167, 120, 'slate', ice) +
        (show
          ? r(74, 57, 51, 36, '#ffe6b2') +
            rep(
              2,
              (j) =>
                dash(74 + 51 * j, 21, 74 + 51 * j, 130, teal) + dash(22, 57 + 36 * j, 177, 57 + 36 * j, teal)
            )
          : '') +
        rep(9, (k) =>
          ball(
            47 + 51 * (k % 3) + 8 * sin(k * 45),
            39 + 36 * Math.floor(k / 3) + 8 * cos(k * 17),
            6,
            k === 4 ? 'ochre' : 'azure'
          )
        ) +
        (show
          ? t(268, 48, '总体积 ÷ 总个数', teal, 13) +
            t(268, 83, '包含分子间', ink) +
            t(268, 107, '的空隙', ink)
          : t(265, 44, '1 mol 气体', teal) +
            t(265, 81, '2.4 × 10⁻² m³', ink) +
            t(265, 116, '约 6 × 10²³ 个', blue, 13)) +
        proof(show, '示意图只画出一部分分子', '每个分子平均占据的空间为 4 × 10⁻²⁶ m³')
      )
    }
  )
  read(
    'PS311c',
    '两个分子从平衡间距缓慢分开，到达更大的有限距离',
    '超过平衡距离后分子间作用力为引力，分子力做负功，势能上升',
    (show) => {
      if (!show)
        return (
          rep(2, (j) => {
            const y = 42 + j * 64
            return (
              ball(60, y, 15, 'azure') +
              ball(j ? 294 : 166, y, 15, 'ochre') +
              dim(76, y, j ? 278 : 150, y, edge) +
              label(j ? 173 : 112, y - 8, j ? 'r ＞ r₀' : 'r₀', teal) +
              (j ? '' : t(260, y + 5, '平衡间距', edge))
            )
          }) + proof(false, '把两个分子从平衡位置缓慢拉开', '')
        )
      const U = (q) => [31 + 82 * q, 70 - 53 * (q ** -12 - 2 * q ** -6)]
      return (
        plot(31, 135, 279, 98, 'r', 'Eₚ', 70) +
        curve(U, 0.875, 3.4, teal, 2.7, 184) +
        curve(U, 1, 1.65, brick, 3.2, 48) +
        dash(113, 70, 113, 123, gray) +
        dot(113, 123, 4, brick) +
        label(123, 57, 'r₀', edge, 13) +
        dot(...U(1.65), 4, brick) +
        arrow(123, 134, 164, 134, edge) +
        label(224, 55, '分子力做负功', brick, 13) +
        proof(true, '', '从势能最低点向右移，分子势能升高')
      )
    }
  )
  read(
    'PS312a',
    '显微镜下先每隔 30 秒记录同一微粒的位置，再把间隔缩短到 1 秒',
    '短时间间隔记录到更多方向改变，连线只是相邻观测位置间的位移',
    (show) => {
      const dots = [
        [27, 105],
        [39, 111],
        [45, 99],
        [34, 78],
        [48, 58],
        [67, 67],
        [52, 90],
        [68, 86],
        [85, 105],
        [107, 97],
        [127, 123],
        [142, 114],
        [133, 103],
        [149, 78],
        [165, 93],
        [178, 71],
        [170, 52],
        [157, 42],
        [165, 25],
        [190, 36],
        [205, 53],
        [229, 49],
        [214, 68],
        [207, 90],
        [215, 102],
        [236, 86],
        [254, 91],
        [272, 69],
        [286, 80],
        [296, 53],
        [321, 41],
      ]
      return (
        face(9, 7, 342, 140, 'slate', ice) +
        rep(33, (k) => o(26 + ((41 * k) % 310), 22 + ((79 * k) % 105), 1.8, '#79b1bf', 'none')) +
        dash(27, 105, 321, 41, gray, 1.8) +
        (show
          ? rep(30, (k) => l(...dots[k], ...dots[k + 1], teal, 1.65) + dot(...dots[k], 2.75, pine))
          : '') +
        ball(27, 105, 6) +
        ball(321, 41, 6) +
        label(44, 131, '0 s', brick, 13) +
        label(308, 28, '30 s', brick, 13) +
        (show ? label(268, 129, '每秒记录一次', pine, 13) : label(104, 40, '同一悬浮微粒', blue, 14)) +
        proof(show, '虚线只连接了两次记录的位置', '缩短时间间隔能观察到更多不规则移动')
      )
    }
  )
  read(
    'PS312b',
    '同种理想气体在密闭容器内升温，分子数不变',
    '升温后速率分布变宽，面积仍为一，平均平动动能随热力学温度升高',
    (show) => {
      const distribution = (j, z) => {
        const m = j ? 1.56 : 1
        return [33 + z * 59, 124 - (92 / m) * (z / m) ** 2 * Math.exp(1 - (z / m) ** 2)]
      }
      return (
        plot(33, 124, 282, 88, 'v', '概率密度') +
        curve((z) => distribution(0, z), 0, 4.78, blue, 2.5, 128) +
        label(156, 46, '升温前', blue, 13) +
        (show
          ? curve((z) => distribution(1, z), 0, 4.78, rust, 2.7, 128) +
            label(196, 81, '升温后', brick, 13) +
            label(263, 38, '面积相等', edge, 13)
          : thermo(262, 101, 80, 0.66) + arrow(292, 96, 292, 28, rust) + label(232, 73, '升温', brick, 13)) +
        proof(show, '横轴表示速率，曲线下的面积表示概率', '平均平动动能为 3kT/2，随温度升高而增大')
      )
    }
  )
  read(
    'PS313a',
    '纯固体有确定熔点，宏观导热性能在不同方向相同',
    '多晶体由取向各异的小晶粒组成，从整体看可以近似各向同性',
    (show) => {
      const grain = (x, y, angle, j) =>
        g(
          x,
          y,
          g(
            0,
            0,
            rep(9, (k) =>
              ball(((k % 3) - 1) * 15, (Math.floor(k / 3) - 1) * 15, 5, j % 2 ? 'jade' : 'azure')
            ),
            angle
          )
        )
      return (
        face(16, 10, 176, 131, 'slate', ice) +
        (show
          ? rep(6, (j) =>
              grain(46 + 57 * (j % 3), 44 + 61 * Math.floor(j / 3), [0, 28, 14, -37, -14, 39][j], j)
            ) +
            t(271, 58, '晶粒内部有序', teal, 13) +
            t(271, 92, '晶粒取向不同', blue, 13)
          : rep(4, (j) => arrow(104, 76, ...xy(104, 76, 50, j * 90), brick, 3)) +
            ball(104, 76, 10, 'ochre') +
            t(272, 51, '有固定熔点', edge) +
            t(272, 89, '各方向的', teal) +
            t(272, 113, '导热性相同', teal)) +
        proof(show, '哪种内部结构能同时解释这两种性质？', '多晶体的宏观性质可能接近各向同性')
      )
    }
  )

  read(
    'PS313b',
    '一块液晶屏前放置偏振片并旋转，透过的光明暗交替',
    '显示器出射光有明显偏振，透光轴与其偏振方向的夹角影响透光强度',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 93 + j * 174
          return (
            face(x - 68, 28, 136, 81, 'slate', j ? '#cee4e8' : '#fff8cd') +
            o(x, 68, 33, j ? '#2f4762' : '#ffdf98', ink, 3) +
            g(x, 68, arrow(0, 24, 0, -24, j ? ivory : teal, 2.5, 8, '', true), j * 90) +
            (show
              ? arrow(x - 51, 91, x - 51, 45, brick, 2.6, 8, '', true) +
                label(x, 21, j ? '方向垂直' : '方向平行', pine, 13)
              : arcArrow(x, 68, 44, -131, -41, blue)) +
            t(x, 133, j ? '变暗' : '变亮', j ? blue : brick, 13)
          )
        }) +
        split(180, 19, 120) +
        proof(show, '在液晶屏前旋转偏振片，明暗周期性变化', '红箭头表示液晶屏出射光的偏振方向')
      )
    }
  )
  read(
    'PS314a',
    '同材料等长圆丝受轴向拉力，粗丝的直径是细丝的两倍',
    '破断应力相同，最大拉力之比等于截面积之比，直径翻倍则面积变为四倍',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 38 + j * 71,
            R = 13 * (1 + j)
          return (
            strip(56, y - R, 136, 2 * R, 'slate') +
            arrow(55, y, 14, y, brick) +
            arrow(192, y, 233, y, brick) +
            o(291, y, R, j ? mint : ice, edge, 2.2) +
            (show
              ? label(291, y + 5, j ? '4S' : 'S', ink) + label(125, y + 5, j ? '4F' : 'F', teal)
              : dim(291 - R, y, 291 + R, y, edge) + label(337, y + 4, j ? '2d' : 'd', blue, 13))
          )
        }) + proof(show, '两根丝的破断应力相同，右侧是横截面', 'F最大 = σS，截面积 S = πd²/4，故为 4 倍')
      )
    }
  )
  read(
    'PS315a',
    '长 0.10 米的细杆支撑两侧均接触空气的肥皂膜',
    '肥皂膜两个表面沿杆长同向拉杆，合力为两倍表面张力系数乘以杆长',
    (show) => {
      return (
        r(26, 30, 143, 100, '#bdeae3') +
        rep(4, (j) => l(34 + 16 * j, 119, 90 + 16 * j, 38, j % 2 ? ivory : '#c4f7ce', 5)) +
        strip(17, 18, 179, 10) +
        strip(17, 125, 179, 10) +
        strip(17, 23, 10, 107) +
        strip(163, 17, 11, 121, 'sand') +
        dim(198, 24, 198, 130, gray) +
        label(98, 84, '肥皂膜', pine) +
        (show
          ? r(232, 63, 78, 24, ice) +
            r(232, 63, 78, 2, teal) +
            r(232, 85, 78, 2, teal) +
            ball(314, 75, 13, 'ochre') +
            arrow(311, 61, 237, 61, brick) +
            arrow(311, 89, 237, 89, brick) +
            t(271, 48, '上表面', brick, 13) +
            t(271, 112, '下表面', brick, 13) +
            t(281, 138, '沿杆方向看', edge, 13)
          : t(269, 47, '滑动细杆', edge, 13) +
            t(268, 81, 'L = 0.10 m', ink) +
            t(274, 119, 'γ = 0.030 N/m', blue, 13)) +
        proof(show, '肥皂膜与空气有几个接触面？', 'F = 2γL = 2 × 0.030 × 0.10 = 0.0060 N')
      )
    }
  )
  function gas(x, y, w, h, n = 9, hot = false) {
    return (
      r(x, y, w, h, hot ? '#fae9d9' : ice) +
      rep(n, (i) => {
        const a = x + 11 + (w - 22) * ((i % 3) * 0.36 + 0.13 + 0.13 * cos(i * 14)),
          b = y + 11 + (h - 22) * (Math.floor(i / 3) * 0.37 + 0.15 + 0.095 * sin(i * 25))
        return ball(a, b, 4.5, hot ? 'clay' : 'azure')
      })
    )
  }
  function piston(x, y, stops = false) {
    return (
      gas(x - 55, y + 14, 110, 124 - y) +
      strip(x - 64, 27, 10, 117) +
      strip(x + 54, 27, 10, 117) +
      strip(x - 64, 134, 128, 10) +
      (stops ? strip(x - 55, y + 14, 18, 7, 'ochre') + strip(x + 37, y + 14, 18, 7, 'ochre') : '') +
      strip(x - 54, y, 108, 14) +
      strip(x - 7, 15, 14, y - 13) +
      r(x - 53, y + 10, 106, 3, ink)
    )
  }
  read(
    'PS316a',
    '同一刚性密闭容器内，气体从 27 摄氏度升到 127 摄氏度',
    '物质的量和体积都不变，压强之比等于热力学温度之比',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 78 + i * 196
          return (
            face(x - 57, 15, 115, 92) +
            gas(x - 51, 21, 103, 80, 9, i) +
            thermo(x + 47, 90, 60, i ? 0.84 : 0.3) +
            t(x, 135, show ? (i ? '400 K' : '300 K') : i ? '127 °C' : '27 °C', i ? brick : blue)
          )
        }) +
        arrow(146, 72, 208, 72, rust, 2.4) +
        label(177, 58, '加热', brick, 13) +
        proof(show, '同一个容器，气体体积和分子数都不变', 'p₂/p₁ = T₂/T₁ = 400/300 = 4/3')
      )
    }
  )
  read('PS316b', '定量气体，压强变为两倍，体积变为四分之三', '两状态的温度比等于 pV 之比，即 1.5', (show) => {
    return (
      plot(58, 122, 239, 84, 'V', 'p') +
      (show ? tint(0.55, r(58, 42, 150, 80, '#facb91')) + tint(0.52, r(58, 82, 200, 40, mint)) : '') +
      rep(2, (j) => {
        const x = 258 - j * 50,
          y = 82 - 40 * j
        return (
          dash(58, y, x, y, j ? brick : teal) +
          dash(x, y, x, 122, j ? brick : teal) +
          dot(x, y, 4, j ? brick : teal) +
          t(36, y + 5, j ? '2p₀' : 'p₀', j ? brick : teal, 13) +
          t(x, 141, j ? '0.75V₀' : 'V₀', j ? brick : teal, 13) +
          t(x + 14, y + 4, j ? '乙' : '甲', j ? brick : teal, 13)
        )
      }) +
      t(48, 138, 'O', edge, 13) +
      (show ? label(135, 68, '比较矩形面积', ink, 13) : '') +
      proof(show, '甲是初态，乙是末态，图中没有给出变化路径', 'T乙/T甲 = p乙V乙/(p甲V甲) = 2 × 0.75 = 1.5')
    )
  })
  read(
    'PS316c',
    '竖直气缸中活塞上方为大气，下方封有气体，活塞质量 2 千克，处于平衡',
    '向上推力等于大气压力与重力之和，缸内压强等于大气压强加 mg/S',
    (show) => {
      return (
        piston(93, 63) +
        (show
          ? arrow(62, 24, 62, 61, blue) +
            arrow(114, 36, 114, 62, rust) +
            arrow(83, 126, 83, 79, teal, 2.6) +
            label(49, 19, 'p₀S', blue, 13) +
            label(125, 25, 'mg', brick, 13) +
            label(111, 111, 'pS', teal, 13) +
            route(
              [
                ['S', '0.002 m²', blue],
                ['mg', '20 N', brick],
                ['mg/S', '10⁴ Pa', teal],
              ],
              170,
              18,
              179,
              41
            )
          : route(
              [
                ['大气压', '10⁵ Pa', blue],
                ['质量', '2 kg'],
                ['面积', '20 cm²', teal],
              ],
              170,
              18,
              179,
              41
            )) +
        proof(show, '选活塞为研究对象，列竖直方向的平衡条件', 'p = p₀ + mg/S = 1.1 × 10⁵ Pa')
      )
    }
  )
  read(
    'PS316d',
    '活塞受到下限位约束，气体从 300 开尔文加热，压强从 80 千帕升到 100 千帕时刚好顶起',
    '在刚好顶起之前体积不变，由等容过程求温度 375 开尔文',
    (show) => {
      return (
        piston(91, 57, true) +
        arrow(22, 107, 46, 79, brick) +
        label(23, 130, '挡块', brick, 13) +
        (show
          ? arrow(87, 111, 87, 74, rust, 2.5) +
            t(253, 39, '活塞刚好要离开挡块', ink, 13) +
            t(253, 76, 'V 不变，p/T 不变', blue) +
            t(253, 117, '100/T = 80/300', teal)
          : route(
              [
                ['初温', '300 K'],
                ['初压', '80 kPa', blue],
                ['顶起压强', '100 kPa', brick],
              ],
              164,
              20,
              186,
              39
            )) +
        proof(show, '加热到刚要顶起时，气体体积有无改变？', 'T = 300 × 100 ÷ 80 = 375 K')
      )
    }
  )

  read(
    'PS321a',
    '气体被压缩，外界对气体做功 150 焦，气体同步向外放热 90 焦',
    '按进入气体为正，外界做正功，放热取负值，内能增加 60 焦',
    (show) => {
      return (
        g(180, 0, piston(0, 66)) +
        arrow(219, 16, 219, 61, brick, 3.6) +
        label(285, 38, show ? 'W外 = +150 J' : '压缩 150 J', brick, 13) +
        arrow(130, 103, 39, 103, blue, 3.6) +
        label(67, 86, show ? 'Q = −90 J' : '放热 90 J', blue, 13) +
        (show ? tag(182, 112, '+60 J', teal, 14, 72, ivory) : '') +
        proof(show, '只看气体，哪些能量进入，哪些能量流出？', 'ΔU = W外 + Q = 150 − 90 = +60 J')
      )
    }
  )
  read(
    'PS321b',
    '气体在 200 千帕下等压膨胀 2 升，内能增加 500 焦',
    '等压线下的矩形面积为气体对外做的 400 焦功，吸热 900 焦',
    (show) => {
      return (
        plot(54, 119, 252, 82, 'V / L', 'p / kPa') +
        (show ? r(99, 53, 160, 66, '#b7e8d3') + label(179, 91, 'W对外 = 400 J', teal, 14) : '') +
        dash(54, 53, 99, 53) +
        t(31, 58, '200', edge, 13) +
        rep(2, (j) => dash(99 + 160 * j, 53, 99 + 160 * j, 119) + dot(99 + 160 * j, 53, 4, brick)) +
        arrow(99, 53, 259, 53, brick, 2.5) +
        dim(99, 134, 259, 134, edge) +
        label(179, 139, '2 L', edge, 13) +
        t(213, 25, 'ΔU = +500 J', blue) +
        proof(show, '横轴以升为单位，1 kPa·L = 1 J', '吸热量 Q = ΔU + pΔV = 500 + 400 = 900 J')
      )
    }
  )
  read(
    'PS322a',
    '每个循环从高温热源吸收 800 焦，向低温热源放出 500 焦',
    '差额 300 焦为热机净输出功，占吸热量的百分之三十七点五',
    (show) => {
      return (
        panel(11, 35, 66, 79, 'clay') +
        label(44, 67, '高温', ink, 14) +
        label(44, 93, '热源', ink, 14) +
        panel(279, 35, 70, 79, 'azure') +
        label(314, 67, '低温', ink, 14) +
        label(314, 93, '热源', ink, 14) +
        face(146, 38, 68, 66) +
        rotor(180, 71, 27, 'jade', 6, 19) +
        velocity(79, 70, 65, '800 J', brick) +
        velocity(216, 70, 61, '500 J', blue) +
        arrow(180, 105, 180, 144, teal, 3) +
        label(222, 136, show ? '300 J' : '输出功', teal, 13) +
        proof(show, '完成一个循环，热机回到初态', 'η = (800 − 500) ÷ 800 = 37.5%')
      )
    }
  )
  read(
    'PS323a',
    '冰箱敞门在封闭绝热房间中工作，房外输入 100 焦电能',
    '房内吸热与放热相抵后，净增量来自输入的电功，为 100 焦',
    (show) => {
      return (
        pad(96, 9, 252, 137) +
        p('M99 11H345V142H99Z', gray, 2, 'none', '6 5') +
        panel(173, 26, 68, 105, 'slate') +
        r(179, 32, 56, 92, ice) +
        rep(3, (j) => r(179, 49 + 28 * j, 56, 4, gray)) +
        p('M173 26L136 35V137L173 131Z', ink, 2, '#87c4c5') +
        strip(143, 65, 5, 39) +
        arrow(18, 99, 172, 99, brick, 2.6) +
        label(53, 83, '100 J', brick) +
        label(52, 121, '房外供电', edge, 13) +
        arrow(302, 48, 245, 48, blue, 2.7) +
        label(285, 35, show ? '吸热 Q' : '吸热', blue, 13) +
        arrow(244, 91, 315, 91, teal, 2.7) +
        label(289, 116, show ? 'Q + 100 J' : '放热', teal, 13) +
        proof(show, '虚线内是密闭绝热房间，冰箱门一直开着', '空气净得热 = 放热量 − 吸热量 = 100 J')
      )
    }
  )
})()
