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
    brick,
    orange,
    rust,
    peach,
    warm,
    sun,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
    group,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    dim,
    curve,
    xy,
    ball,
    panel,
  } = islandInk

  const { face, meter, pad } = benchInk

  const { PI, cos, sin, max, sqrt } = Math
  const { read, proof, velocity } = studyInk

  const { charge } = inkStation

  read(
    'PX311a',
    '电子在相同制备条件下进入探测区的长期频率约为百分之三十',
    '一百次的期望计数约为三十，每次实际计数会有波动',
    (show) => {
      return (
        face(12, 9, 145, 138, 'slate', '#1c4149') +
        rep(100, (j) =>
          dot(
            27 + 12.5 * (j % 10),
            24 + 11.8 * Math.floor(j / 10),
            3.6,
            show && ((j * 37 + 13) % 101) ** 3 % 101 < 30 ? sun : '#729596'
          )
        ) +
        (show
          ? t(251, 34, '平均个数', edge, 14) +
            t(251, 69, '100 × 0.30 ≈ 30', teal, 14) +
            t(251, 105, '单次会有波动', brick, 13) +
            t(251, 131, '左图仅示意', edge, 13)
          : meter(177, 28, 161, '长期命中比例', '约 30%') + t(254, 116, '再发 100 个电子', ink, 14)) +
        proof(show, '制备条件保持不变，预测下一批的计数', '重复多批时平均约 30 个，单批未必恰好 30 个')
      )
    }
  )
  read(
    'PX312a',
    '两个低速物体的质量不同，动量大小相同',
    '两物体的德布罗意波长都等于普朗克常量除以动量大小',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 42 + 71 * j
          return (
            ball(40, y, j ? 24 : 10, j ? 'ochre' : 'slate') +
            velocity(77, y, 87, '动量 p') +
            (show
              ? curve((z) => [185 + 151 * z, y + 13 * sin(6 * PI * z)], 0, 1, j ? brick : blue, 2, 108) +
                dim(185, y - 20, 235.3, y - 20, gray) +
                label(210, y - 16, 'λ', edge, 13)
              : t(250, y + 5, '物质波波长？', edge))
          )
        }) + proof(show, '两物体的速度不必相同，只比较动量大小', 'λ = h/p，动量大小相等，波长就相同')
      )
    }
  )
  read(
    'PX313a',
    '位置的标准差缩小到原来的三分之一，考查动量标准差的理论下界',
    '动量标准差的理论下界与位置标准差成反比，因此增为三倍',
    (show) => {
      const bell = (x, w, scale, c) =>
        curve((a) => [x + w * a, 118 - scale * Math.exp(-0.5 * a * a)], -3, 3, c, 2.3)
      return (
        pad(7, 8, 346, 135) +
        rep(2, (i) => {
          const x = 95 + 170 * i
          return (
            arrow(x - 76, 118, x + 76, 118, edge, 1.5) +
            (i && !show
              ? t(x, 74, '动量下界？', edge)
              : bell(x, i ? 8 : 24, i ? 78 : 26, gray) +
                bell(x, i ? 24 : 8, i ? 26 : 78, teal) +
                label(x, 28, i ? '下界 ×3' : 'Δx ÷3', pine, 13)) +
            label(x, 139, i ? '动量分布' : '位置分布', edge, 13)
          )
        }) +
        proof(show, '灰线为原分布，绿色为改变后，示意取等号的情形', 'Δp ≥ ℏ/(2Δx)，理论下界增为 3 倍')
      )
    }
  )
  read(
    'PX314a',
    '按价夸克模型，用一个上夸克和两个下夸克组成核子',
    '一个正三分之二元电荷与两个负三分之一元电荷相加为零，得到中子的电荷',
    (show) => {
      return (
        o(94, 76, 64, ice, edge, 2) +
        rep(3, (j) => {
          const [x, y] = xy(94, 76, 33, j * 120 - 90)
          return ball(x, y, 19, j ? 'azure' : 'clay') + label(x, y + 5, j ? 'd' : 'u', ink, 15)
        }) +
        rep(
          3,
          (j) =>
            panel(188, 19 + j * 40, 148, 33, j ? 'azure' : 'clay') +
            label(
              261,
              41 + j * 40,
              show ? (j ? 'd  −e/3' : 'u  +2e/3') : j ? '下夸克 d' : '上夸克 u',
              ink,
              14
            )
        ) +
        proof(show, '颜色只用于区分夸克种类，图示价夸克组合', '总电荷为 2e/3 − e/3 − e/3 = 0')
      )
    }
  )
  read(
    'PX315a',
    '初态总动量为零，所有可见产物的总动量向东，只有一个粒子未检出',
    '漏检粒子动量与可见总动量等大反向，因而向西',
    (show) => {
      return (
        pad(8, 7, 344, 139) +
        o(180, 78, 57, 'none', light, 5) +
        l(20, 78, 340, 78, gray, 1.3) +
        dot(180, 78, 6, ink) +
        arrow(182, 78, 294, 78, teal, 3.1) +
        t(272, 55, '可见总动量', teal, 13) +
        t(331, 66, '东', edge, 13) +
        t(29, 66, '西', edge, 13) +
        (show
          ? arrow(178, 78, 66, 78, rust, 3.1) +
            t(86, 55, '漏检粒子', brick, 13) +
            label(180, 114, '矢量和为零', edge, 13)
          : label(179, 113, '漏掉 1 个粒子', edge, 13)) +
        proof(show, '忽略外力冲量，初态总动量为零', '末态总动量仍为零，漏检粒子的动量向西')
      )
    }
  )
  function ship(x, y, k = 1) {
    return g(
      x,
      y,
      p('M0 -12H69L88 -7L100 0L88 7L69 12H0L6 0Z', edge, 1.6, ice) +
        f('M66 4H97L77 11H45V8H66Z', '#6fa5b3') +
        rep(3, (j) => panel(24 + 16 * j, -8, 12, 12, 'azure')) +
        f('M9 -8L-6 -20H17L31 -9ZM9 8L-6 20H17L31 9Z', orange) +
        r(1, -10, 9, 20, gray) +
        r(0, -5, 12, 10, peach),
      0,
      k
    )
  }
  read(
    'PX321a',
    '飞船相对地面向右运动，以 0.6 倍光速向前发射激光',
    '光速不变原理要求在两个惯性系中测得的真空光速都为 c',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        inkSky.globe(41, 110, 31) +
        ship(62, 53, 0.94) +
        arrow(69, 19, 144, 19, mint) +
        t(177, 24, '0.6c', mint) +
        arrow(160, 53, 329, 53, sun, 2.7) +
        t(251, 41, '激光', sun, 13) +
        t(139, 99, show ? '飞船测得 c' : '飞船测量', ice, 14) +
        t(260, 129, show ? '地面测得 c' : '地面测量', mint, 14) +
        proof(show, '两名观察者分别在各自的惯性系中测量', '真空光速恒为 c，不能把飞船速度直接加上去')
      )
    }
  )
  read(
    'PX322a',
    '飞船的固有长度为 100 米，以 0.6c 沿船身方向飞行',
    '地面同时测量首尾位置，沿运动方向缩短到固有长度的 0.8 倍，即 80 米',
    (show) => {
      const hull = ship(0, 0)
      return (
        inkSky.sky(360, 149) +
        g(62, 42, group(hull, 'transform="scale(2 1)"')) +
        dim(50, 14, 262, 14, light) +
        t(305, 20, '100 m', ice, 14) +
        (show
          ? g(62, 101, group(hull, 'transform="scale(1.6 1)"')) +
            dash(52.4, 94, 52.4, 140, light) +
            dash(222, 103, 222, 140, light) +
            dim(52.4, 136, 222, 136, mint) +
            t(265, 140, '80 m', mint, 14) +
            t(288, 91, '同时测量', ice, 13)
          : t(119, 107, '地面所测长度？', ice) + arrow(224, 101, 309, 101, mint) + t(265, 91, '0.6c', mint)) +
        proof(show, '飞船静止时，沿船身方向测得 100 m', '地面测长 L = 100√(1 − 0.6²) m = 80 m')
      )
    }
  )
  read(
    'PX322b',
    '粒子相对实验室的速率为 0.8c，固有平均寿命为两微秒',
    '实验室计时比固有寿命长，时间延缓因子为三分之五，得三点三三微秒',
    (show) => {
      return (
        pad(8, 7, 344, 141) +
        rep(2, (j) => {
          const y = 43 + 69 * j
          return (
            t(57, y + 4, j ? '实验室' : '随粒子', edge, 14) +
            (show || !j
              ? panel(111, y - 14, j ? 200 : 120, 28, j ? 'azure' : 'jade') +
                label(j ? 211 : 171, y + 5, j ? '3.33 μs' : '2.0 μs', ink, 14)
              : ball(125, y, 8, 'ochre') + velocity(141, y, 131, '0.8c'))
          )
        }) +
        proof(show, '比较同一类粒子在两个参考系中的平均寿命', 'γ = 1/√(1 − 0.8²) = 5/3，实验室测得 3.33 μs')
      )
    }
  )

  read(
    'PX323a',
    '静止系统吸收并保留能量 9.0 × 10¹² 焦，最终相对地面仍静止',
    '系统增加的静能除以光速平方，得质量增加 10 的负四次方千克',
    (show) => {
      return (
        pad(8, 6, 344, 140) +
        rep(2, (j) => {
          const x = 77 + 201 * j
          return (
            face(x - 53, 36, 106, 74, 'slate', j ? warm : ice) +
            rep(9, (k) =>
              ball(x - 32 + 32 * (k % 3), 52 + 20 * Math.floor(k / 3), 6, j ? 'ochre' : 'azure')
            ) +
            t(x, 133, show ? (j ? 'm + Δm' : 'm') : j ? '末态静止' : '初态静止', edge, 13)
          )
        }) +
        arrow(140, 75, 214, 75, rust, 3) +
        label(177, 62, '吸收', brick, 13) +
        label(177, 23, show ? 'ΔE = Δmc²' : '9.0 × 10¹² J', brick) +
        proof(show, '比较静止系统吸收并保留能量前后的质量', 'Δm = ΔE/c² = 1.0 × 10⁻⁴ kg')
      )
    }
  )
  read(
    'PX324a',
    '同一类星体在前景星系团周围形成多个像，光谱相符，亮度变化有时差',
    '前景质量使光的传播路径弯曲，地球收到沿不同路径而来的光，形成多个像',
    (show) => {
      const cluster = (x, y) =>
        rep(5, (j) =>
          g(
            x + 20 * cos(j * 5),
            y + 13 * sin(j * 4),
            ellipse(0, 0, 11, 4, '#537086', 'none') + ball(0, 0, 3, 'ochre'),
            j * 47
          )
        )
      return (
        inkSky.sky(360, 149) +
        cluster(179, 76) +
        (show
          ? ball(36, 62, 6, 'ochre') +
            inkSky.globe(323, 82, 12) +
            p('M36 62Q150 16 179 26Q215 37 310 82M36 62Q155 134 179 122Q224 112 310 82', sun, 2.1) +
            t(47, 101, '同一光源', ice, 13) +
            t(319, 114, '地球', ice, 13)
          : rep(2, (i) => ball(173, 23 + 106 * i, 6, 'ochre')) +
            t(90, 26, '像 A', ice) +
            t(87, 135, '像 B', ice) +
            t(284, 66, '光谱相符', mint, 13) +
            t(284, 96, '亮度变化有时差', mint, 13)) +
        proof(show, '图中为前景星系团，两个像的亮度变化不同步', '引力透镜可产生多条光路，传播时间也可能不同')
      )
    }
  )
  read(
    'PX325a',
    '同一粒子以 0.8 倍光速运动，比较相对论动量与经典动量',
    '两式相除即为洛伦兹因子，速率为 0.8 倍光速时因子为三分之五',
    (show) => {
      return (
        pad(8, 7, 344, 137) +
        ball(54, 39, 12, 'ochre') +
        velocity(72, 39, 136, '0.8c') +
        rep(2, (j) => {
          const y = 77 + j * 41
          return (
            t(56, y + 5, j ? '相对论' : '经典', edge) +
            (show
              ? panel(108, y - 13, j ? 200 : 120, 26, j ? 'clay' : 'jade') +
                label(169, y + 5, j ? '(5/3)mv' : 'mv', ink)
              : t(205, y + 4, j ? 'γmv' : 'mv', j ? brick : teal))
          )
        }) +
        proof(show, '用同一质量和速度比较两种表达式', 'p相对论/p经典 = 1/√(1 − 0.8²) = 5/3')
      )
    }
  )
  read(
    'PX331a',
    '同一条谱线发射时的波长为五百纳米，观测时为七百五十纳米',
    '红移用波长增量除以发射波长，等于 0.50',
    (show) => {
      return (
        inkSky.sky(360, 148) +
        rep(2, (j) => {
          const y = 22 + 60 * j
          return (
            t(47, y + 25, j ? '观测' : '发射', ice, 14) +
            r(82, y, 233, 40, '#061d2e') +
            r(j ? 279 : 129, y + 2, 5, 36, j ? '#ff745a' : '#64f7c2') +
            t(j ? 232 : 181, y + 25, j ? '750 nm' : '500 nm', j ? peach : mint, 13)
          )
        }) +
        (show
          ? dim(131, 72, 281, 72, sun) + t(340, 76, 'λ', ice) + t(208, 140, 'Δλ = 250 nm', sun, 13)
          : t(223, 142, '波长向右增大', ice, 13)) +
        proof(show, '同一条谱线在两次记录中的颜色仅作示意', 'z = (750 − 500) ÷ 500 = 0.50')
      )
    }
  )
  read(
    'PX332a',
    '中心天体的质量远大于近圆轨道上的恒星，恒星的速率与轨道半径已知',
    '弱引力场内用万有引力提供向心力，消去恒星质量，可估算中心质量',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        o(103, 78, 57, 'none', light, 1.6) +
        o(103, 78, 14, '#051b22', peach, 2.5) +
        t(103, 83, 'M', ivory) +
        dash(103, 62, 103, 22, ice) +
        t(89, 48, 'r', ice, 13) +
        ball(103, 21, 8, 'ochre') +
        arrow(114, 21, 175, 21, sun) +
        t(189, 26, 'v', sun, 14) +
        (show
          ? arrow(103, 30, 103, 62, mint, 2.5) +
            t(123, 51, 'F', mint) +
            t(256, 67, 'GMm/r² = mv²/r', ice, 14) +
            t(248, 111, '消去 m', mint)
          : t(260, 59, '近圆轨道', ice) + t(261, 99, '弱场近似', mint)) +
        proof(show, '示意图不按实际尺度绘制，中心质量占主导', 'M ≈ v²r/G，代入半径和速率即可估算')
      )
    }
  )
  read(
    'PX333a',
    '某星系外围一段的圆轨道速率近似恒定，比较 r 和 2r 内部的质量',
    '球对称近似下，轨道速率相同，半径加倍意味着内部总质量约加倍',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        rep(64, (j) =>
          dot(
            87 + sqrt(j + 1) * 7 * cos(6 * j),
            74 + sqrt(j + 1) * 7 * sin(6 * j),
            j % 3 ? 0.9 : 1.8,
            j % 5 ? light : sun
          )
        ) +
        rep(2, (j) => {
          const R = 31 * (1 + j),
            y = 74 - R
          return (
            o(87, 74, R, 'none', j ? sun : mint, 1.5) +
            arrow(87, y, 132, y, j ? sun : mint, 2.5) +
            t(143, y + 5, 'v', j ? sun : mint, 13) +
            t(87, 74 + R - 5, j ? '2r' : 'r', j ? sun : mint, 13)
          )
        }) +
        t(256, 50, 'M(r) ≈ v²r/G', ice) +
        (show ? t(257, 91, 'M(2r) ≈ 2M(r)', sun) : t(253, 91, '两处速率相同', mint, 14)) +
        proof(show, '比较各圆轨道半径以内包含的总质量', '在这段轨道上 M(r) 与 r 近似成正比')
      )
    }
  )

  read(
    'PX334a',
    '电子和正电子初始近似静止，湮灭后输出两个光子',
    '两光子反向且能量相等，总能量为 1.022 兆电子伏，每个光子为 0.511 兆电子伏',
    (show) => {
      return (
        pad(8, 6, 344, 141) +
        charge(152, 43, true) +
        charge(208, 43, false) +
        label(80, 48, '0.511 MeV', blue, 14) +
        label(282, 48, '0.511 MeV', brick, 14) +
        arrow(180, 54, 180, 84, gray, 2.1) +
        (show
          ? rep(2, (i) => {
              const s = i ? 1 : -1
              return (
                curve((q) => [180 + s * q * 117, 104 + 10 * sin(PI * 6 * q)], 0, 1, teal, 2.4) +
                arrow(180 + 117 * s, 104, 180 + 147 * s, 104, teal) +
                label(180 + 95 * s, 137, '0.511 MeV', teal, 13)
              )
            }) + ball(180, 104, 7, 'ochre')
          : label(180, 115, '只产生两个光子', teal)) +
        proof(show, '初始总动量约为零，每个粒子静能已给出', '两光子动量等大反向，各分得 0.511 MeV')
      )
    }
  )
  read(
    'PX335a',
    '同一事件的两种信号到达地球时刻相差两秒，比较传播速度还需要什么',
    '只有扣除两种信号不同的发射时刻，才能比较它们的传播时间',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        inkSky.globe(325, 70, 24) +
        ball(35, 70, 12, 'ochre') +
        rep(
          2,
          (j) =>
            arrow(65, 47 + 48 * j, 281 + j * 18, 47 + 48 * j, j ? mint : sun, 2.5) +
            t(44, 52 + 48 * j, j ? '乙' : '甲', ice, 13)
        ) +
        t(258, 25, '到达相差 2 s', ice, 13) +
        (show
          ? t(82, 25, '发射差未知', sun, 13) + t(179, 133, '传播时间 = 到达时刻 − 发射时刻', mint, 14)
          : t(177, 133, '同一事件的两种信号', ice, 14)) +
        proof(show, '空间传播示意，图中距离不代表时间间隔', '还需发射时刻差，并注意传播路径是否相同')
      )
    }
  )
  read(
    'PX341a',
    '行星在恒星周围的轨道上运动，比较四种基本相互作用',
    '天体近电中性，宏观电力大幅抵消。引力可远程累加，主导轨道运动',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        ball(87, 77, 39, 'ochre') +
        inkSky.globe(270, 78, 23) +
        (show
          ? rep(2, (j) => label(j ? 270 : 87, 84, '+ −', ink, 15)) +
            arrow(134, 78, 172, 78, mint, 3) +
            arrow(237, 78, 199, 78, mint, 3) +
            t(188, 39, '两天体相互吸引', mint, 14) +
            t(179, 136, '天体通常近电中性', ice)
          : t(89, 139, '恒星', sun, 14) + t(267, 126, '行星', ice, 14)) +
        proof(show, '在天体尺度上，哪种相互作用能累积？', '电作用大幅抵消，引力可累积并主导轨道运动')
      )
    }
  )
  read(
    'PX342a',
    '两个理论对已有观测都能解释，但对新条件的预言不同',
    '预测相差大且实验误差小，两个理论更容易被区分',
    (show) => {
      return (
        pad(7, 5, 346, 142) +
        arrow(34, 119, 335, 119, edge, 1.7) +
        arrow(34, 120, 34, 17, edge, 1.7) +
        rep(2, (j) =>
          curve(
            (q) => [39 + q * 278, 110 - 51 * q + (j ? 1 : -1) * 49 * Math.max(0, (q - 0.4) / 0.6) ** 2],
            0,
            1,
            j ? blue : rust,
            2.4
          )
        ) +
        rep(4, (j) => {
          const x = 55 + j * 26,
            y = 110 - (51 * (x - 39)) / 278
          return dot(x, y, 3.6, ink) + dim(x, y - 8, x, y + 8, edge)
        }) +
        label(87, 53, '已有测量', edge, 13) +
        t(336, 23, '甲', brick) +
        t(336, 102, '乙', blue) +
        (show ? dim(286, 34, 286, 97, teal) + label(224, 72, '预言差距', teal, 13) : '') +
        proof(show, '两条曲线代表两套理论，横轴表示实验条件', '选两者预言差距明显大于测量误差的条件')
      )
    }
  )
})()
