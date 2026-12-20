'use strict'
;(() => {
  const {
    ink,
    edge,
    ivory,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    sun,
    plum,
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
    brace,
    ball,
    panel,
  } = islandInk

  const { face, meter } = benchInk
  const { vessel, tube, conical, volumetric, sediment, burette, strip, glass, clear } = inkLab
  const { ppt } = benchChem

  const { read, proof, scaleLine } = studyInk

  const { charge } = inkStation

  const { node, aqua, vial, arrowNote, fraction, sign } = guideChem

  read(
    'CA31a',
    '列出碳酸钠水溶液的主要离子，按每个粒子携带的电荷量计数',
    '每一个碳酸根带两个单位负电荷，电荷守恒式中碳酸根浓度的系数是二',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 95 + j * 172
          return (
            face(x - 79, 11, 157, 132, 'slate', j ? ice : ivory) +
            t(x, 34, j ? '负电荷' : '正电荷', j ? blue : brick, 14) +
            (j ? ['OH⁻', 'HCO₃⁻', 'CO₃²⁻'] : ['Na⁺', 'H⁺'])
              .map((ion, i) => {
                const y = 59 + i * 33
                return (
                  t(x - 16, y + 4, ion, ink, 15) +
                  (show ? rep(i === 2 ? 2 : 1, (k) => charge(x + 32 + 20 * k, y, !!j)) : '')
                )
              })
              .join('')
          )
        }) +
        proof(show, '按每个离子的电荷数比较，不按离子种类求和', '每个 CO₃²⁻ 带 2 个单位负电荷，浓度要乘 2')
      )
    }
  )
  read(
    'CA31b',
    '醋酸钠溶液中含碳物种只有醋酸和醋酸根，按物料守恒合并两种浓度',
    '两种含碳粒子都含两个碳原子，两者浓度之和等于初始浓度，故醋酸根浓度是零点一减去 x',
    (show) => {
      return (
        brace(41, 17, 319, '总浓度 0.10 mol/L', edge) +
        panel(41, 54, 100, 43, 'ochre') +
        panel(141, 54, 178, 43, 'jade') +
        label(91, 81, 'CH₃COOH', ink, 14) +
        label(230, 81, 'CH₃COO⁻', ink, 14) +
        t(91, 128, 'x', brick, 17) +
        t(230, 128, show ? '0.10 − x' : '?', teal, 17) +
        proof(
          show,
          '只画含碳物种，分界位置示意，浓度用 mol/L',
          '醋酸和醋酸根各含 2 个碳，总浓度为 0.10 mol/L'
        )
      )
    }
  )
  read(
    'CA31c',
    '电荷守恒式与钠、酸根的物料守恒式有共同的项，消去它们',
    '消去钠离子和酸根，得到酸的浓度等于氢氧根浓度减去氢离子浓度',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 69
          return (
            chip(11, y - 25, 338, 52, j ? ivory : ice) +
            t(49, y + 5, j ? '物料' : '电荷', edge, 14) +
            t(120, y + 5, 'c(Na⁺)', ink, 14) +
            t(168, y + 5, '=', ink, 14) +
            t(207, y + 5, 'c(A⁻)', ink, 14) +
            t(289, y + 5, j ? '+ c(HA)' : '+ b − a', j ? teal : brick, 14) +
            (show ? [120, 207].map((x) => l(x - 19, y + 8, x + 18, y - 8, brick, 2)).join('') : '')
          )
        }) + proof(show, '把 c(H⁺) 记为 a，c(OH⁻) 记为 b', '两式相减，公共项消去，c(HA) = b − a')
      )
    }
  )
  read(
    'CA32a',
    '初始浓度为零点一摩尔每升的一元弱酸电离，忽略水的电离，近似计算酸度',
    '令氢离子浓度为 x，用小电离近似得 x 平方约等于十的负六次方，故 pH 约为三',
    (show) => {
      return (
        rep(
          3,
          (j) =>
            t(80 + 100 * j, 27, ['HA', 'H⁺', 'A⁻'][j], ink, 16) +
            t(80 + 100 * j, 53, j ? 'x' : '0.10 − x', teal, 15)
        ) +
        t(130, 28, '⇌', edge, 16) +
        t(230, 28, '+', edge, 16) +
        fraction(94, 102, 'x²', show ? '0.10' : '0.10 − x', 104, ink) +
        t(180, 106, show ? '≈' : '=', edge, 16) +
        t(260, 107, '1.0 × 10⁻⁵', ink, 15) +
        proof(show, '浓度用 mol/L，x 为电离的 HA 的浓度', 'x ≈ 10⁻³，电离约 1%，pH ≈ 3.0')
      )
    }
  )
  read(
    'CA32b',
    '弱酸的初浓度变为原来的百分之一，小电离近似始终成立，比较氢离子浓度',
    '氢离子浓度近似正比于弱酸初浓度的平方根，稀释一百倍后约为原来的十分之一',
    (show) => {
      return (
        vessel(66, 119, 83, 73, 0.74, 'acid') +
        vessel(281, 119, 118, 109, 0.83, 'acid') +
        t(65, 142, '0.10 mol/L', ink, 14) +
        t(281, 142, '0.0010 mol/L', ink, 14) +
        sign(119, 67, 210, '加水', '稀释 100 倍') +
        label(66, 94, 'c(H⁺)', ink, 14) +
        label(283, 91, show ? '原来的 1/10' : 'c′(H⁺) ?', teal, 14) +
        proof(show, '容器大小示意，始终用小电离近似比较浓度', 'c(H⁺) ≈ √(Kₐc₀)，变为原来的 √(1/100) = 1/10')
      )
    }
  )
  read(
    'CA32c',
    '弱酸及其酸根共存，溶液的酸碱度和酸的电离常数已知，比较两种形态的量',
    '酸根与弱酸的浓度比等于酸电离常数除以氢离子浓度，即十比一',
    (show) => {
      return (
        t(180, 27, 'HA ⇌ H⁺ + A⁻', ink, 16) +
        fraction(78, 79, 'c(A⁻)', 'c(HA)', 85, teal) +
        t(141, 85, '=', edge, 17) +
        fraction(205, 79, show ? '10⁻⁵' : 'Kₐ', show ? '10⁻⁶' : 'c(H⁺)', 83, ink) +
        (show
          ? t(297, 84, '= 10', brick, 17) +
            rep(11, (j) => ball(53 + 25 * j, 131, 9, j === 10 ? 'ochre' : 'jade'))
          : t(192, 137, 'pKₐ = 5，pH = 6', edge, 15)) +
        proof(show, '先把 Kₐ 表达式中的浓度比单独写出来', '绿色为 A⁻，黄色为 HA，二者的浓度比为 10∶1')
      )
    }
  )
  read(
    'CA32d',
    '某温度水的离子积为十的负十二次方，用该温度的中性点判断溶液酸碱性',
    '中性时氢离子与氢氧根浓度相等，中性点为六，样品六点五在碱性一侧',
    (show) => {
      return (
        face(15, 10, 330, 132, 'slate', ivory) +
        t(84, 37, 'Kw = 10⁻¹²', ink, 15) +
        (show
          ? r(37, 71, 144, 17, '#f6b399') +
            r(181, 71, 144, 17, '#a1def2') +
            l(181, 54, 181, 84, teal, 2.4) +
            t(181, 129, '中性', teal, 13)
          : '') +
        scaleLine(37, 86, 288, 12, 2) +
        rep(7, (j) => t(37 + 48 * j, 105, 3 + j, edge, 13)) +
        arrow(205, 45, 205, 68, brick, 2.6) +
        label(254, 40, 'pH 6.5', brick, 14) +
        proof(show, '横轴为 pH，先确定该温度的中性点', '中性 pH = 12 ÷ 2 = 6，样品 pH ＞ 6，显碱性')
      )
    }
  )
  read(
    'CA32e',
    '稀盐酸中，氢离子有两种来源，氢氧根只来自水，追踪水电离出的氢离子',
    '水电离产生的氢离子与氢氧根等量，按离子积求出氢氧根为十的负十二次方摩尔每升',
    (show) => {
      return (
        vial(49, 128, '盐酸', 'acid', 64, 83) +
        t(51, 26, 'pH = 2', ink, 14) +
        t(163, 34, 'HCl', brick, 15) +
        aqua(162, 105, 1.35) +
        arrow(185, 34, 267, 34, brick) +
        arrow(183, 92, 266, 42, teal) +
        arrow(188, 113, 267, 113, teal) +
        node(294, 34, 'H⁺', 20, 'clay') +
        node(294, 113, 'OH⁻', 21, 'jade') +
        (show ? label(233, 104, '10⁻¹²', teal, 13) + label(245, 84, '等量', edge, 13) : '') +
        proof(show, '只看 H⁺ 和 OH⁻ 的来源，浓度单位 mol/L', '水贡献的 c(H⁺) = c(OH⁻) = 10⁻¹⁴ ÷ 10⁻² = 10⁻¹²')
      )
    }
  )
  read(
    'CA32f',
    '二十五摄氏度时混合相同浓度的十毫升盐酸和二十毫升氢氧化钠，判断混合液酸碱度',
    '碱过量三毫摩尔，除以三十毫升得到零点一摩尔每升，pH 为十三',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + j * 69
          return (
            t(57, y + 5, j ? '20 mL 碱' : '10 mL 酸', ink, 14) +
            rep(
              j ? 6 : 3,
              (i) =>
                panel(111 + 38 * i, y - 17, 35, 32, j ? 'azure' : 'clay') +
                label(128 + 38 * i, y + 5, j ? 'OH⁻' : 'H⁺', ink, 13) +
                (show && !j ? arrow(129 + 38 * i, y + 18, 129 + 38 * i, 93, edge) : '')
            )
          )
        }) +
        (show ? label(279, 70, '剩余 3 mmol', teal, 13) : '') +
        proof(show, '每格为 1 mmol，先中和，再看溶液总体积', 'c(OH⁻) = 3 mmol ÷ 30 mL = 0.10 mol/L，pH = 13')
      )
    }
  )
  read(
    'CA32g',
    '需要区分五点四零和五点六五两个读数，对比广泛试纸与校准后的仪器',
    '差别仅零点二五，广泛试纸的比色精度不够，宜用校准且精度合适的酸度计',
    (show) => {
      return (
        face(13, 15, 145, 99, 'slate', ivory) +
        rep(
          4,
          (j) =>
            r(27 + 30 * j, 29, 26, 47, ['#ea9372', '#f3bb78', '#ede491', '#acd779'][j]) +
            t(41 + 30 * j, 96, String(j + 4), ink, 13)
        ) +
        t(84, 139, '广泛 pH 试纸', edge, 13) +
        meter(192, 14, 99, 'pH', show ? '5.65' : '5.40', 'azure') +
        p('M292 37H321V64', edge, 3) +
        vessel(298, 129, 78, 65, 0.57, 'water', '', false) +
        strip(315, 55, 12, 58) +
        label(229, 140, 'pH 计', ink, 14) +
        proof(show, '从 pH 5.40 变化到 5.65，怎样跟踪细节？', '相差 0.25，选用经过校准、精度合适的 pH 计')
      )
    }
  )
  read(
    'CA33a',
    '列出弱酸的电离平衡和酸根的水解平衡，考察两反应相加后的结果',
    '电离常数和水解常数相乘等于水的离子积，水解常数为十的负九次方',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 32 + 46 * j
          return (
            chip(11, y - 20, 338, 39, j ? ice : ivory) +
            t(127, y + 5, j ? 'A⁻ + H₂O ⇌ HA + OH⁻' : 'HA ⇌ H⁺ + A⁻', ink, 15) +
            t(277, y + 5, j ? (show ? 'Kh = 10⁻⁹' : 'Kh = ?') : 'Kₐ = 10⁻⁵', j ? teal : brick, 14)
          )
        }) +
        l(29, 111, 332, 111, edge, 1.45) +
        t(180, 138, show ? 'H₂O ⇌ H⁺ + OH⁻' : '两步相加，哪些粒子被消去？', ink, 15) +
        proof(show, '25 ℃，Kw = 1.0 × 10⁻¹⁴', 'Kₐ × Kh = Kw，故 Kh = 10⁻¹⁴ ÷ 10⁻⁵ = 10⁻⁹')
      )
    }
  )
  read(
    'CA33b',
    '二元弱酸的酸式盐中酸式根既可给出质子又可接受质子，比较两个过程',
    '水解常数十的负九次方大于二级电离常数十的负十一次方，水解占优，溶液显碱性',
    (show) => {
      return (
        node(178, 74, 'HA⁻', 26, 'ochre') +
        rep(2, (j) => {
          const x = 44 + j * 271
          return (
            node(x, 74, j ? 'A²⁻' : 'H₂A', 21, j ? 'iris' : 'jade') +
            arrowNote(j ? 213 : 144, 74, j ? 287 : 71, j ? '电离' : '水解', j ? brick : teal) +
            t(j ? 261 : 97, 127, j ? 'Kₐ₂ = 10⁻¹¹' : show ? 'Kh = 10⁻⁹' : 'Kh = Kw/Kₐ₁', j ? brick : teal, 14)
          )
        }) +
        proof(show, '同一 HA⁻ 的两种去向，分别比较对应常数', 'Kh ＞ Kₐ₂，水解占优，通常浓度下溶液显碱性')
      )
    }
  )

  read(
    'CA33c',
    '醋酸钠在水中电离，追踪少量醋酸根水解之后钠离子与醋酸根的数量关系',
    '钠离子仍全部留在溶液，少数醋酸根转化成醋酸，所以钠离子浓度略大于醋酸根',
    (show) => {
      return (
        t(180, 21, show ? '平衡后，水解部分已放大' : '先按完全电离计，暂不考虑水解', ink, 15) +
        rep(2, (j) => {
          const y = 55 + 52 * j
          return (
            t(61, y + 6, j ? 'CH₃COO⁻' : 'Na⁺', ink, 14) +
            panel(109, y - 12, j && show ? 185 : 212, 24, j ? 'jade' : 'azure') +
            (show && j
              ? panel(294, y - 12, 27, 24, 'ochre') + label(291, 141, '少量变为醋酸', brick, 13)
              : '')
          )
        }) +
        proof(show, '考虑水解后，哪一种离子的浓度会减小？', 'c(Na⁺) = c(CH₃COO⁻) + c(CH₃COOH)')
      )
    }
  )
  read(
    'CA33d',
    '把碳酸钠溶液加水稀释，分别比较水解程度和 pH 的变化',
    '加水使水解程度增大，但单位体积中的氢氧根浓度下降，pH 从碱性一侧接近七',
    (show) => {
      return (
        vessel(61, 119, 76, 100, 0.51, 'water') +
        vessel(305, 119, 76, 100, 0.89, 'water') +
        arrowNote(113, 46, 252, '加水稀释', blue) +
        label(180, 82, show ? '水解程度 ↑' : '水解程度？', teal, 15) +
        label(180, 117, show ? 'pH ↓' : 'pH ？', brick, 15) +
        t(60, 141, 'Na₂CO₃', ink, 14) +
        t(307, 141, '25 ℃', ink, 14) +
        proof(show, '一个看水解的比例，一个看溶液的碱性', '盐的水解比例增大，OH⁻ 浓度反而下降，pH 接近 7')
      )
    }
  )
  read(
    'CA34a',
    '氟化钙在纯水中达到沉淀溶解平衡，按化学式确定两种离子的浓度关系',
    '钙离子浓度是摩尔溶解度，氟离子浓度是它的两倍，溶度积为溶解度立方的四倍',
    (show) => {
      return (
        vessel(70, 129, 102, 98, 0.84, 'water', sediment(10, 95, 81, 16, white)) +
        label(72, 87, 'CaF₂', ink, 15) +
        t(234, 28, 'CaF₂(s) ⇌ Ca²⁺ + 2F⁻', ink, 16) +
        node(188, 75, 'Ca²⁺', 22, 'iris') +
        rep(2, (i) => node(259 + i * 47, 75, 'F⁻', 17, 'jade')) +
        t(188, 129, 's', ink, 16) +
        t(281, 129, show ? '2s' : '?', teal, 16) +
        proof(show, 'Ksp = 4.0 × 10⁻¹²，用 s 表示两种离子的浓度', 'Ksp = s(2s)² = 4s³，s = 1.0 × 10⁻⁴ mol/L')
      )
    }
  )
  read(
    'CA34b',
    '等体积混合相同浓度的硝酸银和氯化钠溶液，判断是否会产生氯化银沉淀',
    '两种离子浓度均减半，离子积为一乘十的负十次方，小于溶度积，没有沉淀',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 53 + 94 * j
          return (
            vessel(x, 125, 80, 91, 0.4, 'water', '', false) +
            label(x, 109, j ? 'Cl⁻' : 'Ag⁺', ink, 14) +
            t(x, 144, 'V', ink, 14)
          )
        }) +
        arrow(196, 83, 244, 83, teal) +
        vessel(294, 125, 80, 91, 0.8, 'water', '', false) +
        t(295, 144, '2V', ink, 14) +
        t(103, 23, '各 2 × 10⁻⁵ mol/L', ink, 14) +
        (show
          ? label(295, 69, '混合后均为', blue, 13) + label(295, 98, '10⁻⁵ mol/L', blue, 13)
          : label(295, 91, '沉淀？', edge, 14)) +
        proof(show, '先算混合后、反应前的浓度，再比较 Q 和 Ksp', 'Q = 10⁻¹⁰ ＜ 1.8 × 10⁻¹⁰，不产生沉淀')
      )
    }
  )
  read(
    'CA34c',
    '逐步加大阴离子浓度，比较两种一比一沉淀开始析出的临界浓度',
    '按溶度积除以阳离子浓度求出临界值，乙盐需要的阴离子浓度更低，因此先析出',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 67
          return (
            chip(12, y - 27, 336, 58, j && show ? fog : ivory) +
            node(45, y, j ? 'B⁺' : 'A⁺', 20, j ? 'jade' : 'iris') +
            fraction(125, y, j ? '10⁻⁹' : '10⁻¹⁰', j ? '0.10' : '0.0010', 92) +
            t(194, y + 6, '=', edge, 15) +
            t(243, y + 5, show ? (j ? '10⁻⁸' : '10⁻⁷') : '?', ink, 15) +
            t(305, y + 5, show ? (j ? '先析出' : '后析出') : j ? 'BX' : 'AX', j ? teal : edge, 13)
          )
        }) +
        proof(show, '临界 c(X⁻) = Ksp ÷ 阳离子浓度，单位 mol/L', 'BX 所需 c(X⁻) 更低，先达到饱和并开始沉淀')
      )
    }
  )
  read(
    'CA34d',
    '一比一盐 AX 变为 AY，先让 AX 溶解，再让 AY 沉淀',
    '第一步的常数为 AX 的溶度积，第二步为 AY 溶度积的倒数，相乘为一万',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 51 + 256 * j
          return (
            tube(x, 119, 'water', 99, 42, 0.58, ppt(0.74, j ? '#ffdf84' : white)) +
            t(x, 142, j ? 'AY(s)' : 'AX(s)', ink, 14)
          )
        }) +
        node(179, 76, 'A⁺', 18, 'slate') +
        sign(85, 76, 152, '溶解', show ? '10⁻⁸' : '', teal) +
        sign(205, 76, 273, '沉淀', show ? '10¹²' : '', brick) +
        t(180, 27, '加入 Y⁻，放出 X⁻', ink, 14) +
        proof(show, '两种沉淀颜色只作区分，注意第二步的方向', 'AX 溶解，AY 析出，K = 10⁻⁸ × 10¹² = 10⁴')
      )
    }
  )
  read(
    'CA35a',
    '调节碱性以沉淀二价金属离子，让溶液中残留金属离子浓度不超过给定限值',
    '临界时氢氧根浓度为十的负六次方摩尔每升，pOH 六，最低 pH 为八',
    (show) => {
      return (
        vessel(77, 137, 110, 105, 0.8, 'water', sediment(7, 102, 95, 17, '#dde3da')) +
        node(82, 82, 'M²⁺', 17, 'azure') +
        label(78, 121, 'M(OH)₂', ink, 13) +
        t(244, 32, 'Ksp = 10⁻¹⁸', ink, 14) +
        t(247, 67, 'c(M²⁺) ≤ 10⁻⁶ mol/L', ink, 14) +
        (show
          ? label(243, 101, 'c²(OH⁻) ≥ 10⁻¹²', teal, 14) + label(244, 133, 'pOH ≤ 6', brick, 14)
          : t(244, 114, '最低 pH ？', edge, 14)) +
        proof(show, '25 ℃，按沉淀溶解平衡计算，不计其他反应', 'c(OH⁻) 至少为 10⁻⁶ mol/L，所以 pH 至少为 8')
      )
    }
  )
  read(
    'CA35b',
    '用等浓度氢氧化钠滴定二十毫升一元弱酸，读出加入十毫升时的中和程度',
    '加入量为恰好中和所需的一半，未反应的弱酸与生成的酸根几乎等量，所以 pH 约等于四点八',
    (show) => {
      return (
        burette(49, 9, 70, 0.38, true, 'water', true) +
        conical(49, 147, 'water', 0.78) +
        t(226, 24, '滴入 NaOH 的体积 / mL', ink, 14) +
        scaleLine(121, 69, 202, 20, 10) +
        rep(3, (j) => t(121 + j * 101, 89, ['0', '10.00', '20.00'][j], edge, 13)) +
        arrow(222, 33, 222, 60, brick) +
        (show
          ? rep(
              2,
              (j) =>
                panel(118 + 103 * j, 105, 102, 29, j ? 'jade' : 'ochre') +
                label(169 + 103 * j, 125, j ? 'A⁻' : 'HA', ink, 14)
            )
          : t(224, 124, 'HA 与 NaOH 等浓度', edge, 14)) +
        proof(show, '弱酸原液 20.00 mL，判断箭头所指的滴定位置', '半中和时 c(A⁻) ≈ c(HA)，pH ≈ pKₐ = 4.8')
      )
    }
  )
  read(
    'CA35c',
    '原试液二百五十毫升，取二十五毫升用酸性高锰酸钾滴定，再推回原液',
    '取出的样品含二价铁零点零零二摩尔，占整份的十分之一，所以原液有二价铁零点零二摩尔',
    (show) => {
      return (
        volumetric(55, 121, 'ferrous', 0.93) +
        t(53, 142, '250.0 mL', ink, 13) +
        sign(92, 78, 174, '分取', '25.00 mL') +
        burette(211, 8, 70, 0.25, true, 'perm') +
        conical(211, 144, 'ferrous', 0.79) +
        t(284, 30, 'MnO₄⁻', plum, 14) +
        t(285, 61, '20.00 mL', ink, 14) +
        t(285, 86, '0.0200 mol/L', ink, 13) +
        (show ? label(126, 123, '占 1/10', teal, 13) + label(295, 123, '1 Mn 得 5e⁻', teal, 13) : '') +
        proof(
          show,
          '先求分取试液中的 Fe²⁺，再按体积比例还原',
          '原液 n(Fe²⁺) = 0.000400 × 5 × 10 = 0.0200 mol'
        )
      )
    }
  )
  const scale = (x, n, part) => {
    const y = 25 + 9 * part
    return g(
      x,
      0,
      r(-33, 9, 66, 120, clear) +
        r(-30, y, 60, 128 - y, '#bde3ed') +
        p(`M-30 ${y - 9}Q0 ${y + 9} 30 ${y - 9}V${y}H-30Z`, 'none', 0, '#bde3ed') +
        rep(2, (i) => l(i ? 31 : -31, 10, i ? 31 : -31, 129, glass, 2)) +
        rep(12, (j) => l(31, 25 + 9 * j, 31 - (j % 5 ? 9 : 17), 25 + 9 * j, edge, 1.45)) +
        rep(2, (j) => t(56, 30 + 90 * j, String(n + j), ink, 13)) +
        p(`M-30 ${y - 9}Q0 ${y + 9} 30 ${y - 9}`, edge, 1.55) +
        dash(-51, y, 36, y, brick, 1.4) +
        dot(0, y, 3, brick)
    )
  }
  read(
    'CA36a',
    '滴定管刻度向下增大，比较初读数和终点读数，体积单位为毫升',
    '初读数零点五零、终读数二十点七零，用量二十点二零毫升，算得盐酸为零点一零一零摩尔每升',
    (show) => {
      return (
        scale(76, 0, 5) +
        scale(259, 20, 7) +
        t(82, 149, show ? '0.50 mL' : '初读数', ink, 13) +
        t(266, 149, show ? '20.70 mL' : '终点读数', ink, 13) +
        proof(show, '刻度向下增大，读无色液体凹液面的最低点', '用量 20.20 mL，盐酸浓度为 0.1010 mol/L', 176)
      )
    },
    195
  )
  read(
    'CA36b',
    '酸式滴定管的尖嘴起初有气泡，滴定结束时尖嘴中充满液体',
    '读数差包括填补气泡的液体，实际到达锥形瓶的酸较少，导致算出的碱浓度偏高',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 81 + j * 195
          return (
            strip(x - 16, 7, 32, 63) +
            r(x - 12, 5, 24, 57, ice) +
            strip(x - 29, 38, 58, 15, 'slate') +
            o(x, 46, 11, sun, edge, 1.6) +
            p(`M${x - 11} 58v23l6 15v13h10V96l6 -15V58`, edge, 2, ice) +
            (!j ? o(x, 81, 7.5, white, blue, 1.5) : '') +
            label(x, 138, !j ? '初读时' : '终点时', edge, 13)
          )
        }) +
        arrowNote(124, 73, 232, '滴定', teal) +
        (show ? label(178, 110, '先填满尖嘴', brick, 13) : '') +
        proof(show, '同一支酸式滴定管的尖嘴，留意气泡变化', '读数差比滴入瓶中的体积大，测得碱浓度偏高')
      )
    }
  )
  read(
    'CA36c',
    '要减少氯化铁水解，同时不增加新的阴离子，选合适的酸',
    '加盐酸引入的氢离子抑制三价铁水解，氯离子原本就在溶液中',
    (show) => {
      return (
        vial(77, 131, 'FeCl₃', '#ffdd98', 99, 110, 'sand') +
        (show ? label(241, 24, '加入盐酸', brick, 14) : label(240, 24, '加入哪种酸？', ink, 14)) +
        rep(2, (j) => {
          const y = 62 + j * 54
          return (
            arrow(184, y, 137, y, teal) +
            label(
              253,
              y + 5,
              show ? (j ? 'Cl⁻ 原本就有' : 'H⁺ 抑制水解') : j ? '不引入新阴离子' : '抑制水解',
              j ? blue : brick,
              14
            )
          )
        }) +
        proof(show, '同一种试剂要同时满足两项条件', '选择盐酸，既抑制 Fe³⁺ 水解，又不引入新阴离子')
      )
    }
  )
})()
