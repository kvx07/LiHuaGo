'use strict'
;(() => {
  const {
    t,
    l,
    b,
    p,
    g,
    rep,
    ellipse,
    drop,
    arrow,
    ink,
    teal,
    rust,
    sky,
    pale,
    gray,
    blue,
    white,
    warm,
    lab,
    split,
    draw,
    table,
    dash,
    guide,
    ticks,
    vector,
    band,
    flask,
    solid,
    jar,
    bottle,
    vol,
    gas,
    pile,
    hinge,
    pipette,
  } = guideKit
  draw(
    'CA31a',
    '碳酸钠水溶液电荷守恒式的两侧，系数未给',
    () =>
      band(24, 25, 127, 95, pale) +
      band(184, 14, 155, 117, sky) +
      t(87, 53, 'Na⁺') +
      t(87, 77, '＋', gray, 12) +
      t(87, 101, 'H⁺') +
      t(167, 78, '＝') +
      t(258, 56, '＋', gray, 12) +
      t(258, 100, '＋', gray, 12) +
      t(258, 34, 'HCO₃⁻') +
      t(258, 78, '？ × CO₃²⁻', rust) +
      t(258, 122, 'OH⁻') +
      guide(180, 149, '按各离子浓度计'),
    158
  )
  draw(
    'CA31b',
    '醋酸钠溶液中两种含碳物种共同构成初始的总浓度',
    () =>
      lab(79, 74, 'CH₃COONa', 127) +
      guide(80, 111, '0.10 mol/L') +
      rep(2, (i) => {
        const y = 37 + i * 66
        return (
          arrow(147, 73, 209, y, gray) +
          lab(277, y, i ? 'CH₃COO⁻' : 'CH₃COOH', 116, !!i) +
          guide(277, y + 36, i ? '？ mol/L' : 'x mol/L')
        )
      })
  )
  draw(
    'CA31c',
    '弱酸盐水解体系中标出两种水离子的浓度，追踪 HA',
    () =>
      jar(179, 126, 220, 107, pale, 0.7) +
      guide(180, 42, 'NaA 溶液') +
      t(124, 78, 'c(H⁺)＝a') +
      t(229, 78, 'c(OH⁻)＝b') +
      t(180, 110, 'c(HA) ＝ ？', teal)
  )
  draw(
    'CA32a',
    '一元弱酸电离平衡的初始浓度与常数，待求氢离子浓度',
    () =>
      t(180, 45, 'HA  ⇌  H⁺ ＋ A⁻', teal, 17) +
      dash(30, 67, 330, 67) +
      guide(98, 94, '初始 0.10 mol/L') +
      guide(259, 94, 'Kₐ＝1.0×10⁻⁵') +
      guide(180, 128, '小电离近似')
  )
  draw(
    'CA32b',
    '用水稀释同种一元弱酸，比较两种溶液的氢离子浓度',
    () =>
      rep(2, (i) => {
        const x = 83 + i * 194
        return jar(x, 101, 81, 71, pale) + t(x, 80, 'HA') + guide(x, 128, i ? '0.0010 mol/L' : '0.10 mol/L')
      }) +
      vector(136, 64, 225, 64, '稀释', blue) +
      guide(181, 89, 'c(H⁺) ？') +
      guide(181, 148, '浓度对比，液体体积未按比例', gray),
    159
  )
  draw(
    'CA32c',
    '同一溶液里给出的 pH 和弱酸常数，待求两种形态的平衡浓度比',
    () =>
      lab(83, 57, 'HA', 95) +
      hinge(180, 64) +
      lab(277, 57, 'A⁻ ＋ H⁺', 116, true) +
      guide(81, 101, 'pKₐ＝5') +
      guide(278, 101, 'pH＝6'),
    130
  )
  draw(
    'CA32d',
    '用给定温度下水的离子积判断中性点位置',
    () =>
      guide(174, 25, 'Kw＝1.0×10⁻¹²') +
      ticks(42, 82, 252, 12, ink, 10) +
      rep(7, (i) => guide(42 + i * 42, 109, 2 * i)) +
      arrow(178.5, 61, 178.5, 81, rust) +
      t(179, 54, 'pH＝6.5', rust) +
      guide(324, 102, 'pH') +
      guide(174, 138, '中性点 ？', teal)
  )
  draw(
    'CA32e',
    '同一杯盐酸中的氢离子来自溶质和水，pH 给出合计信息',
    () =>
      rep(2, (i) => {
        const y = 36 + i * 70
        return lab(75, y, i ? '水电离' : '盐酸', 104, !!i) + arrow(134, y, 211, 71, i ? rust : teal)
      }) +
      jar(275, 111, 100, 79, sky) +
      t(275, 90, 'H⁺') +
      guide(271, 135, 'pH＝2')
  )
  draw(
    'CA32f',
    '同浓度的酸和碱，分别取十毫升酸和二十毫升碱比较反应物的量',
    () =>
      rep(2, (i) => {
        const x = 87 + i * 184
        return (
          jar(x, 114, 84, 86, i ? sky : warm, i ? 0.8 : 0.4) +
          t(x, 102, i ? 'NaOH' : 'HCl') +
          guide(x, 139, i ? '20 mL' : '10 mL')
        )
      }) +
      t(177, 96, '＋') +
      guide(178, 19, '均为 0.30 mol/L')
  )
  draw(
    'CA32g',
    '在两次 pH 读数之间有细小变化，选择合适的测量工具',
    () =>
      ticks(45, 72, 270, 30, ink, 12) +
      rep(7, (i) => guide(45 + 45 * i, 107, (5.4 + i * 0.05).toFixed(2))) +
      guide(180, 28, '关注的 pH 区间') +
      arrow(45, 50, 270, 50, teal) +
      l(45, 45, 45, 60, teal, 1.2),
    131
  )
  draw(
    'CA33a',
    '一对共轭酸碱的电离常数和水解常数',
    () =>
      t(137, 41, 'HA ⇌ H⁺ ＋ A⁻') +
      guide(275, 41, 'Kₐ＝10⁻⁵', teal) +
      t(134, 85, 'A⁻ ＋ H₂O ⇌ HA ＋ OH⁻') +
      guide(275, 85, 'Kₕ ＝ ？', rust) +
      dash(28, 104, 327, 104) +
      guide(180, 132, '25 ℃　水的离子积为 10⁻¹⁴')
  )
  draw(
    'CA33b',
    '两性微粒既可以继续电离，也可以水解，比较对应常数',
    () =>
      lab(177, 73, 'HA⁻', 72) +
      hinge(118, 79) +
      hinge(238, 79) +
      gas(60, 73, 'H₂A', pale, teal, 65, 37) +
      gas(294, 73, 'A²⁻', warm, rust, 65, 37) +
      guide(60, 27, 'Kₐ₁＝10⁻⁵') +
      guide(296, 27, 'Kₐ₂＝10⁻¹¹') +
      guide(178, 127, 'NaHA 溶液'),
    140
  )
  draw(
    'CA33c',
    '醋酸钠水解后，比较溶液中的钠离子和醋酸根浓度',
    () =>
      jar(180, 124, 237, 105, sky) +
      t(180, 39, 'CH₃COONa 溶液') +
      t(124, 83, 'Na⁺', blue) +
      t(231, 83, 'CH₃COO⁻', blue) +
      guide(177, 112, '少量 CH₃COOH')
  )
  draw(
    'CA33d',
    '加水稀释后，比较盐的水解程度和溶液酸碱性',
    () =>
      jar(83, 119, 103, 74, sky) +
      drop(83, 29) +
      guide(120, 28, 'H₂O', blue) +
      t(83, 98, 'Na₂CO₃') +
      arrow(151, 86, 207, 49, gray) +
      arrow(151, 86, 207, 112, gray) +
      lab(273, 49, '水解程度 ？', 113) +
      lab(273, 112, 'pH ？', 113, true)
  )
  draw(
    'CA34a',
    '氟化钙在水中建立沉淀溶解平衡，求摩尔溶解度',
    () =>
      jar(104, 119, 139, 88, sky) +
      rep(6, (i) => b(52 + i * 17, 107 - 3 * (i % 2), 12, 10, white, gray, 1)) +
      t(104, 78, 'Ca²⁺、F⁻') +
      guide(106, 141, 'CaF₂ (s)') +
      guide(266, 60, 'Kₛₚ＝4.0×10⁻¹²') +
      lab(264, 101, 's ＝ ？', 93, true)
  )
  draw(
    'CA34b',
    '等体积溶液混合，比较混合后的离子积与溶度积',
    () =>
      rep(2, (i) => {
        const x = 72 + 216 * i
        return jar(x, 105, 84, 70, sky) + t(x, 88, i ? 'NaCl' : 'AgNO₃') + guide(x, 128, '等体积 V')
      }) +
      arrow(125, 77, 161, 77) +
      arrow(235, 77, 199, 77) +
      t(180, 83, '？', rust) +
      guide(178, 22, '原浓度均为 2×10⁻⁵ mol/L')
  )
  table(
    'CA34c',
    '比较两种盐开始沉淀的临界条件',
    ['加 X⁻', 'A⁺', 'B⁺'],
    [
      ['c₀ / (mol/L)', '0.0010', '0.10'],
      ['对应固体', 'AX', 'BX'],
      ['Kₛₚ', '10⁻¹⁰', '10⁻⁹'],
    ]
  )
  draw(
    'CA34d',
    '比较两种一比一型难溶盐的溶解和沉淀转化',
    () =>
      lab(85, 52, 'AX(s) ＋ Y⁻', 130) +
      hinge(180, 59) +
      lab(273, 52, 'AY(s) ＋ X⁻', 130, true) +
      guide(86, 103, 'Kₛₚ(AX)＝10⁻⁸') +
      guide(273, 103, 'Kₛₚ(AY)＝10⁻¹²'),
    131
  )
  draw(
    'CA35a',
    '逐步沉淀金属离子，按残留浓度上限判断最低 pH',
    () =>
      jar(103, 123, 112, 81, pale) +
      pile(103, 121, solid) +
      guide(102, 91, 'M²⁺') +
      guide(103, 143, 'M(OH)₂') +
      drop(103, 35) +
      guide(143, 28, 'OH⁻') +
      guide(253, 62, '残留 M²⁺ 上限') +
      lab(254, 96, '10⁻⁶ mol/L', 123, true),
    155
  )
  draw(
    'CA35b',
    '滴定管向弱酸中加入等浓度的碱，标出两份体积',
    () =>
      pipette(124, 68) +
      drop(124, 81) +
      flask(124, 147) +
      guide(235, 41, 'NaOH　10.00 mL') +
      guide(233, 122, 'HA　20.00 mL') +
      guide(234, 147, 'pKₐ＝4.8'),
    158
  )
  draw(
    'CA35c',
    '从原试液准确分取一份，再用标准溶液滴定',
    () =>
      vol(64, 121, pale) +
      guide(64, 145, '250.0 mL') +
      vector(105, 71, 200, 71, '取 25.00 mL') +
      t(150, 107, 'Fe²⁺') +
      flask(252, 140, pale) +
      pipette(252, 62) +
      drop(252, 83, '#8652a1') +
      guide(302, 22, 'KMnO₄') +
      guide(310, 49, '20.00 mL'),
    156
  )
  draw(
    'CA36a',
    '滴定管局部放大，读数从上到下增大，比较初始和终点位置',
    () =>
      rep(2, (i) => {
        const x = 91 + 176 * i,
          y = 64 + 18 * i
        return g(
          x,
          0,
          b(-30, 16, 60, 97, white, ink, 1) +
            p(`M-29 ${y - 8}Q0 ${y + 8} 29 ${y - 8}V112H-29Z`, blue, 1.15, sky) +
            rep(11, (j) => l(-30, 19 + j * 9, -30 + (j % 5 ? 9 : 16), 19 + j * 9, gray, 1.2)) +
            dash(0, y, 39, y, rust) +
            guide(65, y + 5, i ? '20.70' : '0.50', rust) +
            guide(-48, 24, i ? '20' : '0') +
            guide(-48, 114, i ? '21' : '1') +
            guide(0, 137, i ? '终点 / mL' : '初始 / mL')
        )
      }) + split()
  )
  draw(
    'CA36b',
    '滴定管尖嘴放大，初读时有气泡，终点气泡消失',
    () =>
      rep(2, (i) =>
        g(
          88 + 183 * i,
          0,
          p('M-17 13V49L-7 70V110H7V70L17 49V13', ink, 1.5, sky) +
            b(-24, 43, 48, 11, solid, ink, 1) +
            (i ? '' : ellipse(0, 86, 6, 12, white, blue)) +
            guide(0, 136, i ? '终点' : '初始')
        )
      ) + split()
  )
  draw(
    'CA36c',
    '要保持氯化铁溶液澄清，加入少量酸且不引入新阴离子',
    () =>
      bottle(100, 122, 'FeCl₃', '#f9dc95') +
      vector(243, 46, 157, 46, '少量酸 ？', rust) +
      guide(246, 87, '保持澄清') +
      guide(241, 116, '不引入新阴离子')
  )
})()
