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
    brick,
    orange,
    rust,
    warm,
    rep,
    p,
    l,
    o,
    g,
    r,
    dot,
    bulb,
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
    split,
  } = islandInk

  const { bracket, pad, wire } = benchInk
  const { strip } = inkLab

  const { cos } = Math
  const { read, proof, velocity, signal } = studyInk

  const bead = (x, y, sign, c = sign === '+' ? 'clay' : 'azure', v = 15) => {
    return ball(x, y, v, c) + label(x, y + 5, sign, ink, 15)
  }
  read(
    'PB311a',
    '两相同小金属球初始带电量不同，接触后分开',
    '电荷均分，电子从原带负电的一侧向另一侧转移',
    (show) => {
      return (
        pad(12, 12, 336, 130) +
        rep(2, (i) => {
          const x = 82 + 196 * i
          return (
            strip(x - 4, 82, 8, 37, 'slate') +
            bracket(x - 26, 116, 52) +
            ball(x, 63, 27, 'slate') +
            label(x, 68, show ? '+2' : i ? '−2' : '+6', ink, 15) +
            t(x, 28, i ? '乙' : '甲', ink, 14)
          )
        }) +
        (show
          ? velocity(244, 63, -128, '接触时电子转移', blue) + t(180, 106, '净电荷共 +4 nC', pine, 13)
          : signal(180, 55, '相同小球') + t(180, 93, '单位 nC', gray, 13)) +
        proof(show, '接触时与外界绝缘', '乙球电荷量增加 4 nC，失去部分电子')
      )
    }
  )
  read('PB311b', '先移走带正电的棒，再断开地线', '移走棒时球仍接地，多余电子可以回到大地', (show) => {
    return (
      rep(2, (j) => {
        const x = 95 + j * 176
        return g(
          x,
          0,
          ball(0, 71, 30, 'slate') +
            strip(-4, 101, 8, 25, 'ochre') +
            bracket(-23, 123, 46) +
            t(0, 23, j ? '② 再断开地线' : '① 移走正电棒', ink, 13) +
            wire('M28 71H48V89 M48 114V130', edge, 3.5) +
            l(48, 89, j ? 26 : 48, j ? 110 : 114, edge, 2.6) +
            rep(3, (k) => l(34 + k * 4, 130 + 5 * k, 62 - k * 4, 130 + 5 * k, edge, 2)) +
            (j
              ? show
                ? label(0, 76, '中性', ink, 13)
                : label(0, 76, '?', edge, 15)
              : strip(-53, 43, 14, 56, 'clay') +
                rep(3, (k) => label(-46, 59 + 16 * k, '+', brick, 12)) +
                arrow(-56, 71, -79, 71, rust, 2.4) +
                (show
                  ? arrow(23, 52, 56, 52, blue, 2.2) +
                    arrow(60, 60, 60, 115, blue, 2.1) +
                    label(41, 44, 'e⁻', blue, 12)
                  : ''))
        )
      }) +
      split(180, 16, 126) +
      proof(show, '正电棒靠近接地的导体球，两者不接触', '移走棒时仍接地，电子回流，球最终中性')
    )
  })
  read('PB312a', '两个点电荷的电量大小与距离都发生变化', '电量乘积变四倍，距离平方变九倍', (show) => {
    return (
      rep(2, (i) => {
        const y = i ? 114 : 45,
          w = i ? 240 : 80
        return (
          ball(46, y, 6, 'slate') +
          ball(46 + w, y, 6, 'slate') +
          t(46, y - 15, i ? '2Q₁' : 'Q₁', ink, 13) +
          t(46 + w, y - 15, i ? '2Q₂' : 'Q₂', ink, 13) +
          dim(46, y + 11, 46 + w, y + 11, edge) +
          label(46 + w / 2, y + 16, i ? '3r' : 'r', edge, 13)
        )
      }) +
      (show ? tag(237, 37, 'F ∝ |Q₁ Q₂| / r²', pine, 14) : t(234, 42, '真空中两点电荷', edge, 13)) +
      proof(show, 'Q₁、Q₂ 表示电荷量的大小', 'F′ / F = 2 × 2 ÷ 3² = 4/9')
    )
  })
  read('PB313a', '负电荷受向东的电场力，求电场方向和大小', '负电荷受力与电场方向相反，场强向西', (show) => {
    return (
      pad(9, 10, 342, 135) +
      bead(170, 81, '−') +
      velocity(190, 81, 128, '电场力 6 mN', rust) +
      t(170, 124, '−2 μC', ink, 14) +
      arrow(276, 27, 331, 27, gray, 1.7) +
      t(253, 32, '东', gray, 13) +
      (show ? velocity(151, 81, -121, '场强向西', teal) : '') +
      proof(show, '图中标出负电荷受到的力', 'E = F/|q| = 3.0 × 10³ N/C，方向向西')
    )
  })
  read('PB313b', '等量异号点电荷连线的中点', '中点处的两个电场均由正指向负，合场强为各自的两倍', (show) => {
    return (
      bead(55, 79, '+') +
      bead(305, 79, '−') +
      dash(71, 79, 289, 79, gray) +
      dot(180, 79, 4, ink) +
      t(55, 117, '+Q', brick, 14) +
      t(305, 117, '−Q', blue, 14) +
      (show
        ? velocity(180, 42, 52, '正电荷产生', brick) +
          velocity(180, 136, 52, '负电荷产生', blue) +
          arrow(180, 79, 284, 79, teal, 2.8) +
          label(239, 72, '合场强', pine, 13) +
          t(161, 84, 'O', ink, 13)
        : label(180, 59, '中点 O', edge, 14) + dim(55, 135, 180, 135, gray) + dim(180, 135, 305, 135, gray)) +
      proof(show, '在同一点，分别判断每个电荷产生的场强', '两个场强同向叠加，方向由正电荷指向负电荷')
    )
  })
  read(
    'PB314a',
    '封闭金属壳内没有电荷，外有静止点电荷',
    '静电平衡时壳内表面等势，空腔中场强处处为零',
    (show) => {
      return (
        o(210, 76, 65, gray, ink, 2.5) +
        o(210, 76, 61, light, teal, 1.2) +
        o(210, 76, 51, ivory, edge, 1.8) +
        bead(66, 76, '+') +
        t(67, 115, '外部电荷', edge, 13) +
        (show
          ? t(210, 67, '等势', blue, 13) +
            t(210, 94, 'E = 0', pine, 16) +
            o(210, 76, 37, 'none', '#a5ccc3', 1.1)
          : t(210, 79, '空腔', edge, 14)) +
        l(253, 36, 294, 21, edge, 1.6) +
        t(318, 26, '金属壳', ink, 13) +
        proof(show, '已达静电平衡，壳外的电荷保持静止', '腔内电势处处相同，电势值取决于零点')
      )
    }
  )

  read('PB315a', '电子从 2 V 的 A 点移向 7 V 的 B 点', '负电荷从低电势到高电势，电场力做正功', (show) => {
    return (
      pad(13, 12, 334, 130) +
      rep(2, (j) => {
        const x = 72 + j * 216
        return (
          bead(x, 72, '−') +
          t(x, 33, j ? 'B  7 V' : 'A  2 V', ink, 14) +
          (show ? t(x, 123, j ? '−7 eV' : '−2 eV', blue, 14) : '')
        )
      }) +
      velocity(102, 72, 156, '电子移动方向', teal) +
      (show ? tag(180, 121, '电势能', blue, 13) : '') +
      proof(show, '电荷量是 −e，求电场力做功', 'W = (−e) × (2 − 7) V = +5 eV')
    )
  })
  read(
    'PB315b',
    '匀强电场向右，位移与电场成 60°',
    '从 B 向过 A 的电场线作垂线，有效距离是 0.05 米',
    (show) => {
      return (
        rep(4, (i) => arrow(20, 21 + i * 39, 342, 21 + i * 39, light, 1.7, 6)) +
        dot(108, 132, 4, ink) +
        dot(168, 28.077, 4, ink) +
        l(108, 132, 168, 28.077, ink, 2.3) +
        label(92, 146, 'A', ink) +
        label(182, 25, 'B', ink) +
        label(90, 76, '0.10 m', edge, 13) +
        label(272, 41, 'E = 200 V/m', teal, 13) +
        l(108, 132, 210, 132, gray, 1.7) +
        arc(108, 132, 31, -60, 0, brick) +
        label(147, 109, '60°', brick, 13) +
        (show
          ? dash(168, 28, 168, 132, brick) +
            p('M159 132V123H168', brick, 1.7) +
            l(108, 132, 168, 132, teal, 2.8) +
            label(228, 125, '0.05 m', teal, 14)
          : '') +
        proof(show, '位移从 A 指向 B，电场沿水平方向', 'UAB = E × AB cos 60° = 200 × 0.05 = 10 V')
      )
    }
  )
  read(
    'PB315c',
    '质子和 α 粒子通过相同电压加速，再进入同一偏转场',
    '加速电压相同，出板偏移量与比荷无关',
    (show) => {
      return (
        strip(50, 41, 8, 77, 'clay') +
        strip(112, 41, 8, 27, 'slate') +
        strip(112, 92, 8, 26, 'slate') +
        t(85, 25, '加速 U', ink, 13) +
        label(40, 54, '+', brick, 15) +
        label(130, 54, '−', blue, 15) +
        arrow(66, 80, 166, 80, teal, 2.5) +
        ball(72, 80, 6, 'ochre') +
        strip(169, 33, 135, 9, 'clay') +
        strip(169, 121, 135, 9, 'azure') +
        rep(4, (i) => arrow(187 + 32 * i, 47, 187 + 32 * i, 114, light, 1.7, 6)) +
        t(235, 24, '偏转场 E', ink, 13) +
        (show
          ? curve((u) => [169 + 135 * u, 80 + 25 * u * u], 0, 1, rust, 2.6) +
            dash(164, 80, 329, 80, gray) +
            dim(317, 80, 317, 105, teal) +
            label(335, 96, 'y', teal, 14) +
            t(234, 147, '两条轨迹重合', brick, 13)
          : dash(168, 80, 320, 80, gray)) +
        t(83, 144, '质子或 α 粒子', edge, 13) +
        proof(show, '两粒子均从静止开始，入场时垂直于电场', '由 qU = ½mv² 得 y = EL²/(4U)，L 为板长')
      )
    }
  )
  read('PB316a', '断开电源后，两板间距变为原来两倍', '电容减半、电压加倍，板间匀强电场的场强不变', (show) => {
    return (
      rep(2, (i) => {
        const x = 97 + 167 * i,
          d = 18 * (i + 1)
        return (
          rep(
            2,
            (j) =>
              strip(x - 57, 73 + (j ? d : -d), 114, 9, j ? 'azure' : 'clay') +
              (show
                ? rep(4, (k) =>
                    label(x - 38 + 26 * k, 82 + (j ? d : -d), j ? '−' : '+', j ? blue : brick, 12)
                  )
                : '')
          ) +
          dim(x - 66, 77 - d, x - 66, 77 + d, edge) +
          t(x, 77 + (show ? 7 : 5), show ? (i ? '2U' : 'U') : i ? '2d' : 'd', ink, 14) +
          (show ? t(x, 144, i ? 'C/2' : 'C', pine, 13) : '')
        )
      }) +
      split(173, 13, 124) +
      proof(show, '改变板距时，电源已经断开', 'Q 保持不变，U 变成两倍，E = U/d 不变')
    )
  })
  read(
    'PB316b',
    '电容器经电阻放电，电压由六伏减到两伏',
    '初始和剩余的电荷量相减，流过电阻的电荷量为四十微库',
    (show) => {
      return (
        wire('M44 75V31H161V124H44V91') +
        strip(77, 22, 52, 18, 'ochre') +
        t(102, 72, '10 μF', ink, 14) +
        l(20, 75, 68, 75, ink, 3) +
        l(20, 91, 68, 91, ink, 3) +
        label(27, 63, '+', brick) +
        label(26, 110, '−', blue) +
        arrow(161, 58, 161, 100, orange, 2.5) +
        rep(2, (i) => {
          const x = 226 + i * 78
          return (
            t(x, 25, i ? '2 V' : '6 V', ink, 14) +
            (show
              ? rep(i ? 2 : 6, (j) => strip(x - 18, 102 - 12 * j, 36, 11, !i && j >= 2 ? 'clay' : 'jade')) +
                t(x, 137, i ? '20 μC' : '60 μC', pine, 13)
              : t(x, 84, i ? '放电后' : '放电前', edge, 13))
          )
        }) +
        (show ? '' : arrow(250, 79, 277, 79, teal, 2)) +
        proof(show, '求这一段时间流过电阻的电荷量', 'ΔQ 的大小 = 10 × (6 − 2) μC = 40 μC')
      )
    }
  )
  read(
    'PB315d',
    '一价正离子依次在电场中加速、在磁场中转向、在电场中减速',
    '磁场不做功，动能的两次变化相加',
    (show) => {
      // Field out of the paper bends this positive charge clockwise.
      return (
        chip(14, 20, 116, 91, fog) +
        chip(130, 20, 80, 91, ice) +
        chip(210, 20, 135, 91, warm) +
        rep(3, (i) => arrow(25, 47 + i * 22, 111, 47 + i * 22, teal, 1.6, 6)) +
        rep(
          6,
          (i) =>
            bulb(146 + (i % 3) * 24, 46 + 48 * Math.floor(i / 3), 4, blue) +
            dot(146 + (i % 3) * 24, 46 + 48 * Math.floor(i / 3), 1.75, blue)
        ) +
        t(70, 38, '降 20 V', pine, 13) +
        t(170, 35, '磁场', blue, 13) +
        t(274, 38, '升 8 V', brick, 13) +
        p('M39 64H130A162.881 162.881 0 0 1 210 85L254 109.8', ink, 2.3) +
        arrow(210, 85, 254, 110, ink, 2.5, 7) +
        bead(39, 64, '+', 'clay', 10) +
        (show
          ? ['+20 eV', '0', '−8 eV']
              .map((v, i) => t([72, 170, 273][i], 137, v, [teal, blue, brick][i], 14))
              .join('')
          : '') +
        proof(show, '电荷量为 +e，只有电磁力做功', '磁场只改变速度方向，净增 20 − 8 = 12 eV')
      )
    }
  )
})()
