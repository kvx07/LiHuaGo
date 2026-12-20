'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    teal,
    mint,
    blue,
    brick,
    rust,
    rep,
    p,
    l,
    o,
    g,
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
    arc,
    ball,
    panel,
  } = islandInk

  const { face, pad } = benchInk
  const { strip } = inkLab

  const { PI, cos, sin, max } = Math
  const { read, proof, plot, velocity } = studyInk

  const { flux, charge } = inkStation

  function helium(x, y) {
    return rep(4, (j) =>
      ball(
        x + ((j % 2) - 0.5) * 9,
        y + (Math.floor(j / 2) - 0.5) * 9,
        5,
        j === 0 || j === 3 ? 'clay' : 'azure'
      )
    )
  }
  read(
    'PS331a',
    'α 粒子束射向很薄的金箔，考查哪类观察有力地支持新模型',
    '极少数粒子被大角度偏转甚至反向，说明正电荷高度集中',
    (show) => {
      return (
        pad(7, 6, 346, 141) +
        face(18, 49, 55, 52, 'slate', ivory) +
        t(45, 81, 'α 源', ink, 14) +
        strip(78, 48, 8, 20) +
        strip(78, 82, 8, 20) +
        strip(184, 34, 7, 85, 'ochre') +
        t(187, 24, '薄金箔', edge, 13) +
        arrow(86, 75, 182, 75, blue) +
        helium(118, 75) +
        arc(187, 75, 130, -27, 27, gray, 6) +
        (show
          ? rep(3, (j) => arrow(190, 75, 315, 74 + (j - 1) * 8, teal, 1.6, 7)) +
            arrow(188, 75, 91, 116, rust, 2.5) +
            label(127, 137, '极少数近乎反向', brick, 13) +
            label(266, 53, '多数直穿', teal, 13) +
            ball(188, 75, 5, 'clay')
          : label(254, 78, '偏转角？', teal)) +
        proof(show, '正电荷若均匀分布，怎样的现象最难解释？', '近乎反向需要很强的斥力，支持原子核模型')
      )
    }
  )
  read(
    'PS331b',
    '氢原子从第二能级跃迁到第一能级，已知两能级的能量',
    '向下跃迁放出能量等于初、末能级差，为 10.2 电子伏',
    (show) => {
      return (
        arrow(53, 132, 53, 19, edge) +
        t(57, 15, 'E / eV', edge, 13) +
        rep(3, (j) => {
          const y = [27, 52, 127][j]
          return (
            l(53, y, 203, y, j ? blue : gray, j ? 2.4 : 1.2, j ? 'none' : '4 3') +
            t(28, y + 4, ['0', '−3.4', '−13.6'][j], edge, 13) +
            (j ? t(89, y - 6, 'n = ' + (3 - j), blue, 13) : '')
          )
        }) +
        arrow(148, 53, 148, 125, rust, 2.7, 10) +
        curve((q) => [178 + 125 * q, 90 + 10 * sin(8 * PI * q)], 0, 1, teal, 2.3) +
        arrow(303, 90, 328, 90, teal) +
        label(276, 63, show ? '10.2 eV' : '放出光子', teal) +
        proof(show, '上方能量较高，注意两个能级都是负值', 'E光子 = −3.4 − (−13.6) = 10.2 eV')
      )
    }
  )
  read(
    'PS331c',
    '大量氢原子起初都处于第四能级，可向低能级直接或分步跃迁',
    '从第四、三、二能级出发依次有三、二、一条跃迁路径，最多六种谱线',
    (show) => {
      const heights = [132, 92, 54, 17]
      return (
        pad(8, 6, 344, 140) +
        rep(
          4,
          (i) =>
            t(41, heights[i] + 5, 'n = ' + (i + 1), edge, 13) +
            l(71, heights[i], 308, heights[i], i === 3 ? brick : blue, 2.15)
        ) +
        (show
          ? [
              [3, 2],
              [3, 1],
              [3, 0],
              [2, 1],
              [2, 0],
              [1, 0],
            ]
              .map(([i, j], k) => {
                const x = 92 + k * 39
                return arrow(x, heights[i] + 2, x, heights[j] - 2, [null, blue, teal, rust][i], 2.5)
              })
              .join('')
          : rep(5, (j) => ball(110 + 38 * j, 17, 5, 'ochre')) + tag(191, 76, '能级间距示意', edge, 13)) +
        proof(show, '只标能级序号，间距未按能量比例绘制', '各能级向下的跃迁数相加，3 + 2 + 1 = 6 种')
      )
    }
  )
  read(
    'PS332a',
    '铀核发生一次 α 衰变，给出母核与 α 粒子的质量数和电荷数',
    '两行分别守恒，子核质量数为 234，电荷数为 90',
    (show) => {
      const atom = (x, key, a, z, c) =>
        face(x - 40, 37, 80, 68) +
        t(x - 10, 62, a, c, 15) +
        t(x - 10, 88, z, c, 15) +
        t(x + 17, 82, key, c, 19)
      return (
        atom(62, 'U', 238, 92, ink) +
        arrow(108, 71, 139, 71, teal) +
        atom(186, show ? 'Th' : 'X', show ? '234' : 'A', show ? '90' : 'Z', teal) +
        t(246, 79, '+', edge, 18) +
        atom(301, 'He', 4, 2, brick) +
        helium(300, 20) +
        t(63, 24, '母核', ink, 13) +
        t(186, 24, '子核', teal, 13) +
        (show
          ? t(102, 133, '238 − 4 = 234', teal) + t(251, 133, '92 − 2 = 90', blue)
          : t(181, 133, '上排是质量数，下排是电荷数', edge, 13)) +
        proof(show, '每一排分别比较反应前后的总数', '铀核发出一个氦核，质量数减 4，电荷数减 2')
      )
    }
  )
  read(
    'PS332b',
    '自由中子发生 β 负衰变，生成质子、电子和反中微子',
    '中子变成质子，伴随电子和反中微子的产生，β 衰变由弱相互作用主导',
    (show) => {
      return (
        pad(10, 6, 340, 140) +
        ball(54, 76, 20, 'azure') +
        t(54, 81, 'n', ivory, 18) +
        t(54, 124, show ? '中子 udd' : '中子', blue, 13) +
        arrow(86, 76, 147, 76, edge, 2.4) +
        label(119, 59, 'β⁻ 衰变', teal, 13) +
        rep(3, (j) => {
          const y = 31 + j * 45,
            c = [brick, blue, teal][j]
          return (
            arrow(157, 76, 201, y, c, 2) +
            (j === 0
              ? ball(216, 31, 15, 'clay') + label(216, 36, 'p', ink)
              : j === 1
                ? charge(216, 76, true)
                : o(216, 121, 6, mint, teal)) +
            t(286, y + 4, [show ? '质子 uud' : '质子', '电子', '反中微子'][j], c, 13)
          )
        }) +
        proof(show, '图中只表示粒子种类的变化', 'd 夸克转化成 u 夸克，属于弱相互作用')
      )
    }
  )
  read(
    'PS333a',
    '母核质量起初为 80 毫克，每隔 3 天记录一次，9 天后求已衰变质量',
    '经过三个半衰期，剩下八分之一即 10 毫克，已衰变 70 毫克',
    (show) => {
      return (
        rep(4, (i) => {
          const x = 94 + i * 69,
            N = 8 / 2 ** i
          return (
            rep(
              8,
              (k) =>
                o(x + 17 * (k % 2), 30 + 20 * Math.floor(k / 2), 7, 'none', light, 1.4) +
                ((show && k < N) || i === 0
                  ? ball(x + 17 * (k % 2), 30 + 20 * Math.floor(k / 2), 7, 'azure')
                  : '')
            ) +
            t(x + 8, 121, i === 0 || show ? 10 * N + ' mg' : '？', blue, 13) +
            t(x + 8, 142, i * 3 + ' 天', edge, 13)
          )
        }) +
        t(46, 68, '母核', edge, 13) +
        proof(show, '每过 3 天，未衰变母核质量减半', '所求为已衰变部分，80 − 10 = 70 mg')
      )
    }
  )

  read(
    'PS333b',
    '三种射线以相同方向射入垂直纸面向里的匀强磁场',
    '在此磁场中，带正电的 α 粒子向上偏转，β 负粒子向下偏转，γ 光子不偏转',
    (show) => {
      const point = (r, theta) => [100 + r * sin(theta), 76 - r * (1 - cos(theta))]
      return (
        pad(96, 8, 251, 137) +
        rep(2, (k) => rep(6, (j) => flux(113 + j * 43 + 9 * k, 20 + 114 * k, true, 5))) +
        face(9, 48, 59, 56) +
        t(39, 81, '射线', edge, 14) +
        arrow(68, 76, 100, 76, ink) +
        (show
          ? curve((q) => point(295, q), 0, 0.48, rust, 2.5) +
            arrow(...point(295, 0.48), ...point(295, 0.55), rust) +
            arc(100, 189, 113, -90, -40, blue, 2.4) +
            arrow(...xy(100, 189, 113, -40), ...xy(100, 189, 113, -30), blue) +
            arrow(100, 76, 294, 76, teal) +
            label(274, 39, 'α', brick, 16) +
            label(310, 81, 'γ', teal, 16) +
            label(214, 120, 'β⁻', blue, 16)
          : t(215, 63, 'α、β⁻、γ', ink, 17) + t(215, 96, '磁场向里', blue, 14)) +
        proof(show, '偏转方向看电性，轨道半径还与动量有关', 'γ 光子不带电，仍沿原方向传播')
      )
    }
  )
  read(
    'PS334a',
    '一个原子核含有 20 个核子，总结合能为 160 兆电子伏',
    '将总结合能除以核子数，得到比结合能为 8 兆电子伏',
    (show) => {
      return (
        pad(10, 8, 185, 137) +
        rep(20, (k) =>
          ball(43 + 30 * (k % 5), 31 + 30 * Math.floor(k / 5), 11, show && !k ? 'ochre' : 'azure')
        ) +
        label(270, 34, '20 个核子', blue, 14) +
        label(270, 72, '共 160 MeV', ink) +
        (show
          ? t(270, 110, '每个 8 MeV', teal) + o(43, 31, 14, 'none', brick, 2)
          : t(270, 110, '平均每个？', edge)) +
        proof(show, '图中只计核子个数，不区分质子和中子', '比结合能 = 160 MeV ÷ 20 = 8 MeV')
      )
    }
  )
  read(
    'PS334b',
    '核反应前后的总静质量相差 0.0100 个原子质量单位',
    '质量亏损乘光速平方得到释放的能量，0.0100 u 对应 9.315 兆电子伏',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 44 + 70 * j
          return (
            t(58, y, '反应' + (j ? '后' : '前'), edge) +
            panel(99, y - 19, j ? 157 : 214, 28, 'azure') +
            (j
              ? panel(256, y - 19, 57, 28, 'ochre') +
                label(178, y, '产物总静质量', ink, 13) +
                label(285, y, 'Δm', brick)
              : label(197, y, '反应物总静质量', ink, 13))
          )
        }) +
        dim(256, 75, 313, 75, edge) +
        label(285, 68, show ? '9.315 MeV' : '0.0100 u', brick, 13) +
        proof(show, '橙色为反应前后静质量差，示意图不按比例', 'E = Δmc² = 0.0100 × 931.5 MeV ≈ 9.32 MeV')
      )
    }
  )
  read(
    'PS335a',
    '通过改变入射粒子的动量来分辨更细小的结构',
    '要提高分辨能力，需缩短波长。动量越大，物质波波长越短',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + j * 67
          return (
            arrow(25, y, 190, y, edge, 1.3) +
            curve((z) => [25 + 150 * z, y - 15 * sin((j + 1) * 4 * PI * z)], 0, 1, j ? teal : blue, 2.2, 96) +
            rep(2, (i) => ball(221 + i * (j ? 14 : 27), y, j ? 6 : 11, 'ochre')) +
            label(
              300,
              y + 5,
              show ? (j ? '大动量' : '小动量') : j ? '结构更细' : '原结构',
              j ? teal : blue,
              13
            )
          )
        }) + proof(show, '波长越短，越有利于分辨小尺度结构', 'λ = h/p，要缩短物质波波长，应提高动量')
      )
    }
  )
  read(
    'PS341a',
    '入射光子能量为 3.1 电子伏，金属逸出功为 2.3 电子伏',
    '最少要用 2.3 电子伏克服逸出功，光电子最大初动能为 0.8 电子伏',
    (show) => {
      return (
        panel(25, 105, 312, 38, 'slate') +
        rep(9, (j) => ball(44 + 34 * j, 125, 7, 'azure')) +
        g(
          49,
          39,
          curve((q) => [q, 7 * sin(q * 0.27)], 0, 110, brick, 2.3) + arrow(110, 0, 134, 0, brick),
          29
        ) +
        label(111, 28, '光子 3.1 eV', brick) +
        label(229, 130, '逸出功 2.3 eV', ink) +
        charge(193, 84, true) +
        arrow(206, 80, 275, 37, blue) +
        (show ? label(280, 83, '最多 0.8 eV', blue, 13) : label(270, 84, '光电子', blue)) +
        proof(show, '若电子在金属内没有额外能量损失', '最大初动能 = hν − W₀ = 3.1 − 2.3 = 0.8 eV')
      )
    }
  )
  read(
    'PS341b',
    '光电效应遏止电压与频率关系图的两点，给定横纵坐标差',
    '图线斜率等于 h/e，乘元电荷后得到普朗克常量',
    (show) => {
      return (
        plot(40, 121, 267, 89, 'ν', 'Uₛ / V') +
        l(81, 121, 296, 21, teal, 2.7) +
        dot(124, 101, 4, teal) +
        dot(253, 41, 4, teal) +
        dash(124, 101, 253, 101, blue, 1.8) +
        dash(253, 101, 253, 41, rust, 1.8) +
        label(188, 118, '2.0 × 10¹⁴ Hz', blue, 13) +
        label(295, 75, '0.82 V', brick, 13) +
        (show ? label(118, 54, '斜率 = h/e', teal) : '') +
        proof(show, '同一种金属，取两点的电压差和频率差', 'h = eΔUₛ/Δν ≈ 6.6 × 10⁻³⁴ J·s')
      )
    }
  )
  read(
    'PS342a',
    '低速电子从静止经过 U 或 9U 加速，比较物质波波长',
    '电压九倍，动能也是九倍，动量变为三倍，物质波波长缩短到三分之一',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + 70 * j
          return (
            strip(19, y - 23, 9, 46) +
            strip(122, y - 23, 9, 15) +
            strip(122, y + 8, 9, 15) +
            t(39, y - 16, '−', blue, 14) +
            t(110, y - 16, '+', brick, 14) +
            charge(47, y, true) +
            velocity(61, y, 52, j ? '9U' : 'U') +
            (show || !j
              ? curve(
                  (q) => [151 + 176 * q, y - 14 * sin(4 * PI * (1 + 2 * j) * q)],
                  0,
                  1,
                  j ? teal : blue,
                  2.1,
                  130
                ) + label(241, y - 20, j ? 'λ/3' : 'λ', j ? teal : blue, 14)
              : t(240, y + 3, '波长？', teal))
          )
        }) + proof(show, '同一电子，从静止出发，仍满足低速近似', 'p = √(2meU)，电压变为 9 倍，波长变为 λ/3')
      )
    }
  )
})()
