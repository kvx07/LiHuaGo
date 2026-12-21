'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    pine,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    plum,
    num,
    rep,
    p,
    l,
    o,
    g,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    panel,
    vessel,
    conical,
    volumetric,
    sediment,
    burette,
    droplet,
    bench,
    strip,
    bead,
    mark,
    span,
    start,
    end,
    ray,
    ringAt,
    point,
    graphDot,
    pipette,
    powder,
    heat,
    weigh,
    react,
    focusBox,
    whiteSalt,
  } = duetChem
  const pow10 = (q) =>
    '10' +
    String(q)
      .split('')
      .map((ch) => (ch === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(ch)]))
      .join('')
  caseSeries('C01', ({ ion: metal, c }, b) => {
    const salt = b ? 'Ni(OH)₂' : 'Cu(OH)₂',
      kf = b ? -35 : -38,
      km = b ? -14 : -19
    const lo = 14 + (kf + 5) / 3,
      hi = 14 + (km + (b ? 2 : 1)) / 2,
      test = hi - 1,
      unsafe = hi + 1
    const iron = pow10(kf - 3 * (test - 14)),
      liquid = b ? '#adddb5' : 'cu',
      mc = b ? pine : blue
    function process(j) {
      const focus = j === 1 ? '除铁标准' : j === 2 ? '刚好饱和' : j === 0 ? '铁的去向' : '充分搅拌'
      return (
        vessel(
          68,
          139,
          98,
          87,
          0.78,
          liquid,
          label(47, 42, 'Fe³⁺', brick, 16) + label(47, 68, metal, mc, 16)
        ) +
        pipette(148, 61, 'water', 0.86, 25) +
        label(208, 31, 'NaOH', edge, 15) +
        ray(130, 97, 206, 97, teal) +
        vessel(
          278,
          139,
          104,
          88,
          0.75,
          'water',
          sediment(4, 84, 96, 12, '#bc6a44', '#83482a') + label(50, 52, '？', edge, 19)
        ) +
        bench(139, 336, 12) +
        label(68, 164, '酸性硫酸盐', edge, 14) +
        label(275, 164, focus, teal, 14) +
        (j === 0 ? focusBox(42, 76, 46, 24) + dash(88, 86, 125, 75, brick) : '')
      )
    }
    function threshold(ironLimit, s) {
      const neutral = ironLimit ? 'Fe³⁺' : metal,
        hydroxide = ironLimit ? 'Fe(OH)₃' : salt
      const exponent = ironLimit ? kf : km,
        amount = ironLimit ? pow10(-5) : c,
        degree = ironLimit ? '³' : '²',
        ph = ironLimit ? lo : hi
      const color = ironLimit ? brick : mc
      // 十进位标尺只比较题给溶度积的指数，不能直接用它读沉淀起始 pH。
      const rank =
        rep(40, (i) => r(40 + 7 * i, 31, 6, i % 5 === 4 ? 6 : 3, i < -exponent ? color : '#cedddd')) +
        point(40 + 7 * (-exponent - 0.5), 33, color, 3.4)
      if (s === 1)
        return (
          rank +
          label(180, 22, hydroxide + ' 的 Kₛₚ = ' + pow10(exponent), color, 16) +
          r(24, 40, 312, 42, ironLimit ? warm : ice) +
          label(180, 67, 'c(' + neutral + ') = ' + amount + ' mol/L', edge, 16) +
          label(180, 116, ironLimit ? '残余浓度达到除净界限' : '溶液首次饱和', teal, 16) +
          label(180, 149, '25 ℃　水的离子积为 10⁻¹⁴', gray, 14)
        )
      const n = ironLimit ? 3 : 2
      return (
        rank +
        label(180, 22, hydroxide + ' 的 Kₛₚ = ' + pow10(exponent), color, 16) +
        bead(47, 64, 23, ironLimit ? 'clay' : b ? 'jade' : 'azure') +
        label(47, 69, neutral, edge, 15) +
        rep(n, (i) => {
          const x = 133 + i * 82
          return label(x - 42, 69, '×', edge, 17) + bead(x, 64, 21, whiteSalt) + label(x, 69, 'OH⁻', edge, 16)
        }) +
        (n === 2 ? label(299, 69, '二次方', color, 15) : '') +
        label(180, 110, 'c' + degree + '(OH⁻) = ' + pow10(exponent) + ' / ' + amount, edge, 16) +
        (s === 3
          ? l(48, 119, 312, 119, color, 1.8) +
            label(180, 148, 'c(OH⁻) = ' + pow10(ph - 14) + ' mol/L　pH = ' + ph, teal, 16)
          : label(180, 148, ironLimit ? '用浓度的三次方，开立方' : '用浓度的二次方，开平方', teal, 15))
      )
    }
    const X = (ph) => 23 + 28 * ph
    function range(s) {
      return (
        arrow(17, 77, 342, 77, edge, 1.8, 7) +
        label(337, 101, 'pH', edge, 14) +
        rep(11, (i) => l(X(i), 73, X(i), 82, edge, 1.2) + label(X(i), 100, String(i), edge, 14)) +
        rep(2, (i) => {
          const v = i ? unsafe : test
          return (
            ray(X(v), 45, X(v), 71, s === 3 ? (i ? brick : teal) : blue) +
            label(X(v), 34, String(v), i && s === 3 ? brick : blue, 16)
          )
        }) +
        (s > 1
          ? l(X(lo), 77, X(hi), 77, teal, 5) +
            point(X(lo), 77, teal, 5) +
            dot(X(hi), 77, 5, ivory) +
            ringAt(X(hi), 77, 5, teal) +
            label(178, 129, lo + ' ≤ pH < ' + hi, teal, 16)
          : label(180, 132, '方案一与方案二　保留 ' + metal, mc, 16)) +
        (s === 3 ? label(180, 158, 'pH = ' + test + '　c(Fe³⁺) = ' + iron + ' mol/L', brick, 15) : '')
      )
    }
    return {
      name:
        '在酸性溶液中缓慢加 NaOH，初始有 0.020 mol/L 的 Fe³⁺ 和 ' +
        c +
        ' mol/L 的 ' +
        metal +
        '。要除去铁，并尽量保留 ' +
        metal +
        '。',
      parts: [
        [
          '只追踪铁离子从溶液到沉淀的变化。原溶液中另有 ' + metal + ' 和硫酸根。',
          '一个 Fe³⁺ 带三个单位正电荷。三个 OH⁻ 分别带一个单位负电荷，结合后总电荷为零。',
          'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓。铁的化合价不变，' + metal + ' 不写进这一步反应。',
        ],
        [
          '上排每格代表溶度积指数绝对值的一个单位。“除净”允许剩下 10⁻⁵ mol/L 的 Fe³⁺。最低 pH 对应这一界限。',
          '图中各球代表一个浓度因子。由第一问的计量数，铁离子浓度要乘以氢氧根浓度的三次方。',
          'c(OH⁻) = ' +
            pow10(lo - 14) +
            ' mol/L，pOH = ' +
            (14 - lo) +
            '。在 25 ℃ 下，最低 pH = ' +
            lo +
            '。',
        ],
        [
          '上排每格为溶度积指数绝对值的一个单位。' +
            metal +
            ' 达到饱和时，浓度仍按初始值 ' +
            c +
            ' mol/L 计。',
          '图中各球代表一个浓度因子。沿用第二问的思路，' + salt + ' 对应两个 OH⁻，这次需要开平方。',
          'c(OH⁻) = ' +
            pow10(hi - 14) +
            ' mol/L，临界 pH = ' +
            hi +
            '。为保留 ' +
            metal +
            '，选择低于此值的 pH。',
        ],
        [
          '把 pH = ' + test + ' 和 ' + unsafe + ' 标在同一条数轴上。两项要求要同时满足。',
          '第二问给出可取的左端点，第三问给出应留余量的右端点。将两种方案与这段区间比较。',
          '选 pH = ' +
            test +
            '。将 c(OH⁻) = ' +
            pow10(test - 14) +
            ' mol/L 代回，得 c(Fe³⁺) = ' +
            iron +
            ' mol/L。过滤，洗涤滤渣，将洗液并入滤液以回收 ' +
            metal +
            '。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || (j === 0 && s === 1)) return process(j)
        if (j === 1 || j === 2) return threshold(j === 1, s)
        if (j === 3) return range(s)
        return (
          bead(55, 75, 22, 'clay') +
          label(55, 80, 'Fe³⁺', ink, 16) +
          label(98, 81, '+', edge, 20) +
          rep(3, (i) => bead(143, 34 + 41 * i, 17, whiteSalt) + label(143, 39 + 41 * i, 'OH⁻', edge, 14)) +
          react(178, 76, 227) +
          vessel(
            279,
            125,
            87,
            94,
            0.8,
            liquid,
            sediment(4, 90, 79, 20, '#b6633d') + label(43, 49, metal, mc, 15)
          ) +
          (s === 3
            ? dash(279, 116, 220, 116, brick, 1.6) +
              point(279, 116, brick, 3.6) +
              end(216, 121, '沉淀', brick, 14) +
              focusBox(249, 62, 59, 29, mc)
            : '') +
          label(180, 155, s === 3 ? 'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓' : '(+3) + 3 × (−1) = 0', brick, 16)
        )
      },
    }
  })
  caseSeries('C02', ({ ion: oxidant, V }, b) => {
    const col = b ? '#f79c35' : 'perm',
      hue = b ? brick : plum,
      reduced = b ? 'Cr³⁺' : 'Mn²⁺',
      gain = b ? 6 : 5
    const mmol = (Number(V) * 0.01).toFixed(4),
      iron = (gain * mmol).toFixed(3),
      mass = (iron * 10 * 0.056).toFixed(3)
    const left = b ? '管内残留水' : 'Fe²⁺ 被氧化',
      right = b ? '尖嘴气泡消失' : '终点后多半滴'
    function measureIron(j) {
      return (
        volumetric(56, 133, 'ferrous', 0.89) +
        label(55, 23, '2.800 g', edge, 15) +
        label(56, 159, '250.0 mL', teal, 14) +
        react(96, 83, 188, '分取') +
        label(141, 110, '25.00 mL', teal, 14) +
        burette(227, 10, 65, 0.24, true, col) +
        conical(227, 140, 'ferrous', 0.72) +
        label(227, 160, 'Fe²⁺', teal, 15) +
        label(296, 26, oxidant, hue, 16) +
        label(295, 53, V + ' mL', edge, 14) +
        label(296, 83, '稀硫酸', edge, 14) +
        (j === 1
          ? focusBox(201, 4, 142, 60, hue) + label(144, 31, '0.01000 mol/L', hue, 14)
          : j === 2
            ? focusBox(10, 139, 85, 28) + focusBox(104, 94, 77, 22) + label(137, 28, '56.0 g/mol', edge, 14)
            : '')
      )
    }
    function electron(s) {
      const a = b ? 2 : 1
      return (
        label(64, 33, oxidant, hue, 18) +
        label(294, 33, (b ? '2' : '') + reduced, teal, 18) +
        react(114, 27, 244, '酸性', edge) +
        rep(a, (i) => {
          const y = (b ? 65 : 86) + 42 * i
          return (
            bead(50, y, 17, b ? 'ochre' : 'iris') +
            label(50, y + 5, b ? 'Cr' : 'Mn', ink, 14) +
            bead(304, y, 17, b ? 'jade' : whiteSalt) +
            label(304, y + 5, b ? 'Cr' : 'Mn', ink, 14) +
            (s > 1
              ? label(91, y + 5, b ? '+6' : '+7', hue, 15) +
                label(265, y + 5, b ? '+3' : '+2', teal, 15) +
                rep(
                  b ? 3 : 5,
                  (k) =>
                    bead(178 + (k - (b ? 1 : 2)) * 23, y, 9, 'azure') +
                    label(178 + (k - (b ? 1 : 2)) * 23, y + 4, '−', ink, 14)
                )
              : dash(79, y, 277, y, gray))
          )
        }) +
        (s === 3
          ? focusBox(b ? 137 : 115, b ? 46 : 68, b ? 82 : 126, b ? 79 : 37, blue) +
            p('M168 ' + (b ? 125 : 105) + 'h20l-10 9z', blue, 1.3, blue)
          : '') +
        label(
          180,
          151,
          s === 1
            ? '比较中心元素反应前后的化合价'
            : s === 2
              ? b
                ? '每个 Cr 得 3e⁻'
                : '每个 Mn 得 5e⁻'
              : '1 mol ' + oxidant + ' 得 ' + gain + ' mol 电子',
          s === 1 ? edge : brick,
          15
        )
      )
    }
    function errors(s) {
      return (
        label(89, 24, left, edge, 15) +
        label(267, 24, right, edge, 15) +
        dash(178, 29, 178, 142) +
        (b
          ? g(
              95,
              107,
              p('M-3 -82V-56Q-15 -48 -4 -34V-7L-1 0H1L4 -7V-34Q15 -48 3 -56V-82', edge, 1.9, '#effafa') +
                l(-6, -67, 6, -67, brick, 1.5) +
                droplet(0, -41, 'water', 0.9),
              -29
            ) +
            vessel(101, 130, 69, 26, 0.45, 'ferrous') +
            rep(2, (i) => burette(221 + 90 * i, 36, 83, 0.15 + i * 0.25, false, col)) +
            o(221, 107, 3, white, blue, 1.5) +
            mark(221, 107, 11) +
            ray(249, 87, 282, 87, teal)
          : conical(92, 124, 'ferrous', 1.01) +
            label(49, 50, 'O₂', blue, 14) +
            ray(64, 43, 90, 51, blue) +
            burette(269, 35, 49, 0.44, true, col) +
            conical(269, 131, 'pink', 0.51) +
            mark(269, 92, 10)) +
        (s > 1
          ? ray(30, 52, 30, 103, teal) +
            ray(340, 103, 340, 52, brick) +
            label(84, 148, 'V 偏小', teal, 15) +
            label(273, 148, 'V 偏大', brick, 15)
          : '') +
        (s === 3
          ? p('M120 142H134L147 154M236 142H222L209 154', gray, 1.6) + label(178, 165, '净偏差未知', edge, 14)
          : '')
      )
    }
    return {
      name:
        '2.800 g 样品溶解并定容到 250.0 mL，分取 25.00 mL。用 ' +
        oxidant +
        ' 滴定这份酸化的样液，消耗 ' +
        V +
        ' mL。',
      parts: [
        [
          '反应介质为足量稀硫酸。只看 ' + oxidant + ' 中的中心元素变为 ' + reduced + ' 的过程。',
          b
            ? '两个铬原子都从 +6 价降至 +3 价。先算单个原子得到的电子数，再乘原子个数。'
            : '锰从 +7 价降至 +2 价。化合价每降低一价，对应一个电子。',
          '每摩尔 ' + oxidant + ' 得 ' + gain + ' mol 电子。这一系数要带到下一问。',
        ],
        [
          '滴定管中标准液的浓度是 0.01000 mol/L，消耗 ' + V + ' mL。题目只问分取的那一份。',
          '标准液中氧化剂的量为 ' +
            mmol +
            ' mmol。第一问中每摩尔氧化剂得到 ' +
            gain +
            ' mol 电子，而每个 Fe²⁺ 只失一个电子。',
          '分取液中 n(Fe²⁺) = ' + gain + ' × ' + mmol + ' = ' + iron + ' mmol。',
        ],
        [
          '250.0 mL 对应整个样品，25.00 mL 对应一次滴定。铁的摩尔质量为 56.0 g/mol。',
          '每条白线表示 0.500 mmol 铁。从第二问的一份推算全部十份。总铁为 ' +
            iron +
            ' × 10 = ' +
            iron * 10 +
            ' mmol，对应质量 ' +
            mass +
            ' g。',
          '下排把样品质量分成十等份，深色表示铁。w(Fe) = ' +
            mass +
            ' g ÷ 2.800 g × 100% = ' +
            (b ? '30' : '20') +
            '%。',
        ],
        [
          '另一次测定同时出现两种情况。分别追踪进入锥形瓶的 Fe²⁺ 和计入读数差的标准液。',
          b
            ? '移液管内的水稀释样液，使实际转移的 Fe²⁺ 减少。尖嘴气泡消失时，有一部分标准液只填入了尖嘴。'
            : '已被氧化的 Fe²⁺ 不再消耗标准液，使读数偏小。终点后多计的半滴使读数偏大。',
          '第三问的质量分数与滴定体积成正比。两项误差方向相反，缺少各自大小，无法判定总偏差。',
        ],
      ],
      draw(j, s) {
        if (j === 0) return electron(s)
        if (j === 3) return errors(s)
        if (s < 2) return measureIron(j)
        if (j === 1)
          return (
            label(180, 24, oxidant + '　' + mmol + ' mmol', hue, 16) +
            rep(gain, (i) => {
              const x = 180 + (i - (gain - 1) / 2) * 55
              return (
                bead(x, 56, 15, 'jade') +
                label(x, 61, 'Fe²⁺', ink, 13) +
                ray(x, 74, x, 103, blue) +
                label(x + 16, 93, '−e⁻', blue, 13) +
                label(x, 124, 'Fe³⁺', brick, 14)
              )
            }) +
            (s === 3
              ? p(
                  'M' +
                    (180 - ((gain - 1) / 2) * 55 - 19) +
                    ' 129v5h' +
                    ((gain - 1) * 55 + 38) +
                    'v-5M180 134v5',
                  teal,
                  1.9
                )
              : '') +
            label(180, 155, s === 3 ? 'n(Fe²⁺) = ' + iron + ' mmol' : '每个 Fe²⁺ 失去一个电子', teal, 16)
          )
        return (
          label(181, 25, '25.00 mL × 10 = 250.0 mL', edge, 16) +
          rep(
            10,
            (i) =>
              panel(24 + i * 31, 42, 28, 24, i ? 'slate' : 'jade') +
              rep(Math.round(2 * iron), (k) =>
                r(25 + i * 31 + ((k + 0.5) * 26) / (2 * iron) - 2, 50, 4, 8, ivory)
              )
          ) +
          label(53, 88, iron + ' mmol', teal, 13) +
          label(200, 90, '总铁 ' + 10 * iron + ' mmol', edge, 16) +
          weigh(83, 146, mass + ' g', powder(0, -29, 38, 'slate')) +
          (s === 3 ? rep(10, (i) => r(168 + i * 15, 134, 13, 12, i < (b ? 3 : 2) ? brick : '#dee8e7')) : '') +
          label(242, 123, s === 3 ? 'w(Fe) = ' + (b ? '30' : '20') + '%' : '样品 2.800 g', brick, 17)
        )
      },
    }
  })
  // 表中为题给的标准摩尔生成焓。用计量数建立焓变和物质的量两条独立的计算链。
  caseSeries('C03', ({ eq, h }, b) => {
    const species = b ? ['SO₂', 'O₂', 'SO₃'] : ['N₂', 'H₂', 'NH₃']
    const initial = b ? [2, 1, 0] : [1, 3, 0],
      formation = b ? [-297, 0, -396] : [0, 0, -46]
    const net = initial.map((v, i) => (i === 2 ? 1 : -v / 2)),
      balance = initial.map((v, i) => v + net[i])
    const product = species[2],
      leftH = formation[0] * initial[0],
      rightH = 2 * formation[2]
    const answer = b ? '2' : '0.593',
      total = initial[0] + initial[1],
      factor = 2 ** (total - 2)
    const signed = (v) => String(v).replace('-', '−')
    function table(j) {
      return (
        label(180, 24, eq, edge, 16) +
        rep(4, (i) => {
          const y = 33 + i * 30
          return (
            r(12, y, 336, 29, i ? (i % 2 ? ice : white) : fog) +
            (i ? rep(initial[i - 1], (m) => r(97 + 10 * m, y + 24, 8, 3, teal)) : '') +
            [12, 90, 202]
              .map((x, k) => {
                const w = [78, 112, 146][k]
                const word = i
                  ? [species[i - 1], initial[i - 1].toFixed(2), signed(formation[i - 1])][k]
                  : ['物质', '初始 / mol', '生成焓 / (kJ·mol⁻¹)'][k]
                return t(
                  x + w / 2,
                  y + 20,
                  word,
                  i === 3 ? blue : ink,
                  k === 2 && !i ? 14 : 15,
                  'middle',
                  i ? 580 : 700
                )
              })
              .join('')
          )
        }) +
        (j === 0 ? focusBox(202, 33, 146, 120) : j === 2 ? focusBox(90, 33, 112, 120, teal) : '')
      )
    }
    function enthalpy(s) {
      const low = 58 + h * 0.35
      return (
        label(178, 22, '按方程式计量数加权　kJ/mol', edge, 15) +
        l(24, 58, 147, 58, teal, 3) +
        l(210, low, 336, low, brick, 3) +
        label(85, 48, '反应物　' + signed(leftH), teal, 15) +
        label(273, low + 24, '生成物　' + signed(rightH), brick, 15) +
        dash(147, 58, 190, 58) +
        dash(174, low, 210, low) +
        ray(180, 58, 180, low, brick) +
        (s === 3
          ? point(180, 58, teal) +
            p('M149 58h-5v' + (low - 58) + 'h5', brick, 1.9) +
            label(268, low - 13, 'ΔH = −' + h, brick, 16)
          : label(268, low - 13, '终态减初态', gray, 14)) +
        label(88, 99, b ? '2 × (−297)' : '0 + 3 × 0', teal, 15)
      )
    }
    function extent(s) {
      return (
        label(181, 21, product + ' 净生成量 / mol', edge, 15) +
        rep(2, (i) => {
          const x = 109 + i * 141
          return (
            panel(x - 70, 59, 141, 30, i ? 'slate' : 'jade') +
            bead(x - 30, 74, 10, b ? 'ochre' : 'azure') +
            l(x - 12, 65, x - 12, 83, edge, 1.2) +
            rep(3, (k) => bead(x + 3 + 17 * k, 74, 7, b ? 'clay' : whiteSalt))
          )
        }) +
        rep(3, (i) => label(39 + i * 141, 49, String(i), edge, 15)) +
        (s === 1
          ? ray(180, 121, 180, 92, brick) + label(180, 148, '平衡时生成 1.00 mol', teal, 15)
          : span(39, 321, 138, '方程式对应 ' + h + ' kJ', edge, 21) +
            (s === 3
              ? rep(4, (i) => l([47, 56, 155, 164][i], 82, [55, 64, 163, 172][i], 65, '#d2f1e7', 1.7)) +
                dash(180, 55, 180, 135, brick, 1.7)
              : '') +
            span(39, 180, 103, s === 3 ? h / 2 + ' kJ' : '本次为一半', teal, 21))
      )
    }
    function changes(s) {
      return (
        label(180, 21, '恒容 1.00 L　物质的量 / mol', edge, 15) +
        rep(4, (i) => {
          const y = 31 + i * 26,
            row = [
              ['阶段', ...species],
              ['起始', ...initial.map((v) => v.toFixed(2))],
              ['变化', ...net.map((v) => (v > 0 ? '+' : '−') + Math.abs(v).toFixed(2))],
              ['平衡', ...balance.map((v) => v.toFixed(2))],
            ][i]
          return (
            r(16, y, 328, 25, [fog, white, warm, ice][i]) +
            (i === 3
              ? rep(3, (j) => r(109 + 82 * j, 130, 34 * balance[j], 2.5, j === 2 ? teal : brick))
              : '') +
            row
              .map((word, k) => t(56 + k * 82, y + 18, word, i === 2 ? brick : edge, 15, 'middle', 650))
              .join('')
          )
        }) +
        (s === 3 ? focusBox(100, 110, 161, 24, brick) + focusBox(264, 110, 79, 24, teal) : '') +
        label(
          180,
          160,
          s === 3
            ? b
              ? 'Kc = 1² / (1² × 0.5) = 2'
              : 'Kc = 1² / (0.5 × 1.5³) ≈ 0.593'
            : b
              ? 'Kc = c²(SO₃) / [c²(SO₂)c(O₂)]'
              : 'Kc = c²(NH₃) / [c(N₂)c³(H₂)]',
          teal,
          15
        )
      )
    }
    function perturb(s) {
      return (
        label(182, 21, '分别研究三种操作对 ' + product + ' 的影响', edge, 15) +
        rep(3, (i) => {
          const x = 62 + i * 118
          return (
            r(x - 34, i ? 50 : 75, 68, i ? 50 : 25, ice) +
            p('M' + (x - 35) + ' 38v63h70V38', edge, 2.5) +
            panel(x - 34, i === 0 ? 66 : 41, 68, 9, 'slate') +
            rep(6, (k) =>
              bead(
                x - 21 + (k % 3) * 20,
                (i ? 63 : 82) + Math.floor(k / 3) * (i ? 17 : 10),
                4,
                b ? 'ochre' : 'azure'
              )
            ) +
            (i === 0
              ? ray(x, 35, x, 65, brick)
              : i === 1
                ? heat(x, 116, 0.46)
                : rep(3, (k) => bead(x - 15 + k * 15, 94, 5, 'slate'))) +
            (s === 2 && !i
              ? dash(x - 34, 48, x + 34, 48, brick, 1.8) + focusBox(x - 41, 32, 82, 78, teal)
              : '') +
            (s === 3
              ? i === 2
                ? l(x - 30, 108, x + 30, 108, blue, 2.4)
                : ray(x + 46, i ? 41 : 99, x + 46, i ? 99 : 41, i ? brick : teal)
              : '') +
            label(x, 134, ['体积减半', '恒容升温', '加催化剂'][i], edge, 14) +
            (s === 3 ? label(x, 160, ['增加', '减少', '不变'][i], i === 1 ? brick : teal, 15) : '')
          )
        }) +
        (s === 2
          ? label(180, 160, '压缩瞬间　Qc / Kc = 2² / 2' + (b ? '³' : '⁴') + ' = 1/' + factor, teal, 15)
          : '')
      )
    }
    return {
      name:
        eq +
        '。容器为 1.00 L，初始量栏的短格每格代表 1 mol。初始各物质的量依次为 ' +
        initial.join('、') +
        ' mol，标准摩尔生成焓依次为 ' +
        formation.map(signed).join('、') +
        ' kJ/mol。',
      parts: [
        [
          '表中每个生成焓对应 1 mol 该物质。先对照方程式中各物质前的计量数。',
          '按计量数求和。生成物一侧是 2 × (' +
            signed(formation[2]) +
            ')，反应物一侧是 ' +
            signed(leftH) +
            '，单位均为 kJ/mol。',
          'ΔH = ' + signed(rightH) + ' − (' + signed(leftH) + ') = −' + h + ' kJ/mol。负号表示该正反应放热。',
        ],
        [
          '每格为 1 mol ' +
            product +
            '。格内按元素分列，左侧 1 个' +
            (b ? '硫' : '氮') +
            '、右侧 3 个' +
            (b ? '氧' : '氢') +
            '，只示组成。比较计量数与实际净生成量。',
          '第一问的反应焓对应生成 2 mol ' + product + '。本次只有 1 mol，反应进度为 0.50 mol。',
          '焓变为 −' + h + ' kJ/mol × 0.50 mol = −' + h / 2 + ' kJ。题问绝对值，取 ' + h / 2 + ' kJ。',
        ],
        [
          '体积固定为 1.00 L。找出三个初始量和题给的生成物平衡量。',
          '第二问给出反应进度。按计量比扣除反应物，再将各平衡物质的量除以 1.00 L。末行短条长度与平衡量成正比。',
          '以 mol/L 为单位代入平衡浓度，计量数写作指数，得到 Kc ' + (b ? '= ' : '≈ ') + answer + '。',
        ],
        [
          '每次都从原平衡出发。压缩保持温度不变，升温保持体积不变，加催化剂时其余量不变。',
          '沿用第三问的商式。体积减半的瞬间，各浓度都加倍，分子放大 2² 倍，分母放大 2 的 ' +
            total +
            ' 次方倍。',
          '压缩时 Qc/Kc = 1/' +
            factor +
            '，' +
            product +
            ' 的量增加。第一问表明正反应放热，升温使其减少。催化剂不改变平衡量。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || (s === 1 && j % 2 === 0)) return table(j)
        return [enthalpy, extent, changes, perturb][j](s)
      },
    }
  })
  caseSeries('C04', ({ V, c, pH }, b) => {
    const analyte = b ? 'B' : 'HA',
      other = b ? 'BH⁺' : 'A⁻',
      titrant = b ? 'HCl' : 'NaOH',
      spectator = b ? 'Cl⁻' : 'Na⁺'
    const amount = V * c,
      equivalent = amount / 0.1,
      total = Number(V) + 10,
      concentration = (1 / total).toFixed(4)
    const color = b ? brick : teal,
      weak = b ? '弱碱' : '弱酸',
      sol = b ? '酸' : '碱',
      added = b ? 'H⁺' : 'OH⁻'
    // 在每个体积上解物料、电荷与水的离子积。碱滴定先求 pOH 再换算，突跃区额外采样。
    function phAt(v) {
      let lo = 0,
        hi = 14
      for (let i = 0; i < 48; i++) {
        const mid = (lo + hi) / 2,
          z = 10 ** -mid
        const residual = (z - 1e-14 / z) * (+V + v) + 0.1 * v - (amount * 1e-5) / (z + 1e-5)
        if (residual > 0) lo = mid
        else hi = mid
      }
      return b ? 14 - lo : lo
    }
    const X = (v) => 34 + 9 * v,
      Y = (ph) => 137 - 8.1 * ph
    let trace = ''
    function plot(j, s) {
      if (!trace) {
        const samples = []
        for (let k = 0; k <= 128; k++) samples.push(k / 4)
        for (const d of [0.2, 0.1, 0.05, 0.02, 0.01, 0.005, 0.002, 0.001, 0.0005, 0.0002, 0.0001])
          samples.push(equivalent - d, equivalent + d)
        trace = p(
          'M' +
            samples
              .sort((a, b) => a - b)
              .map((v) => num(X(v)) + ' ' + num(Y(phAt(v))))
              .join(' '),
          color,
          2.5
        )
      }
      const selected = s > 1
      return (
        arrow(34, 137, 345, 137, edge, 1.8, 7) +
        arrow(34, 137, 34, 11, edge, 1.8, 7) +
        label(17, 19, 'pH', edge, 14) +
        end(348, 160, 'V / mL', edge, 14) +
        trace +
        rep(2, (i) => {
          const v = ((i + 1) * equivalent) / 2,
            x = X(v),
            y = Y(phAt(v)),
            col = i ? brick : blue
          return (
            (b && !i ? dash(x, y, x, 96, col) + dash(x, 129, x, 137, col) : dash(x, y, x, 137, col)) +
            graphDot(x, y, col) +
            label(x, 160, selected ? v.toFixed(2) : i ? '等当点' : '半滴定点', col, 14) +
            (selected
              ? dash(34, y, x, y, col) + end(28, y + 5, i ? phAt(v).toFixed(1) : String(pH), col, 13)
              : '')
          )
        }) +
        (selected
          ? dash(34, Y(7), 330, Y(7), gray, 1.2, '6 5') +
            label(341, Y(7) + 5, '7', edge, 13) +
            label(111, b ? 123 : 43, s === 3 ? other + ' 水解，呈' + sol + '性' : '比较两点的 pH', color, 14)
          : label(115, b ? 114 : 30, titrant + ' 滴定 ' + analyte, color, 16)) +
        (s === 3
          ? dash(X(20), Y(phAt(20)), 261, Y(phAt(20)), brick) +
            arrow(257, Y(7), 257, Y(phAt(20)), brick, 2, 6) +
            label(286, Y(phAt(20)) + 5, b ? '< 7' : '> 7', brick, 14)
          : '') +
        (j === 3 && s === 1 ? mark(X(10), Y(phAt(10)), 11, blue) + mark(X(20), Y(phAt(20)), 11, brick) : '')
      )
    }
    function rig(j) {
      return (
        panel(20, 20, 7, 118, 'slate') +
        bench(138, 135, 12) +
        strip(19, 36, 81, 9) +
        burette(92, 6, 67, 0.18, true, 'water', !b) +
        conical(92, 137, 'water', 0.68) +
        start(144, 24, titrant + '　0.1000 mol/L', color, 15) +
        start(144, 58, j === 0 ? '已滴入部分' : j === 1 ? '滴至恰好反应' : '已滴入 10.00 mL', edge, 15) +
        start(144, 99, weak + ' ' + analyte + '　' + V + ' mL', teal, 15) +
        start(144, 132, c + ' mol/L', teal, 15) +
        (j === 2
          ? focusBox(135, 39, 165, 28, blue) + label(183, 160, '追踪 ' + spectator, blue, 14)
          : j === 1
            ? focusBox(134, 78, 186, 64)
            : '')
      )
    }
    function balance(s) {
      const pos = b ? 'BH⁺' : 'Na⁺',
        neg = b ? 'Cl⁻' : 'A⁻'
      return (
        label(180, 24, analyte + ' 为中性分子', gray, 15) +
        rep(2, (i) => {
          const x = i ? 270 : 90
          return (
            r(x - 70, 40, 140, 67, i ? warm : ice) +
            label(x, 63, i ? '负电荷' : '正电荷', i ? brick : blue, 15) +
            label(x - 38, 93, i ? neg : pos, edge, 16) +
            label(x, 93, '和', gray, 14) +
            label(x + 36, 93, i ? 'OH⁻' : 'H⁺', edge, 16)
          )
        }) +
        label(180, 82, '=', edge, 17) +
        focusBox(b ? 210 : 29, 72, 45, 27, b ? brick : blue) +
        (s === 3
          ? p('M27 110v5h126v-5M90 115v10', blue, 1.7) +
            p('M207 110v5h126v-5M270 115v10', brick, 1.7) +
            label(180, 144, 'c(' + pos + ') + c(H⁺) = c(' + neg + ') + c(OH⁻)', teal, 15)
          : '')
      )
    }
    return {
      name:
        '用 0.1000 mol/L 的 ' +
        titrant +
        ' 滴定 ' +
        V +
        ' mL ' +
        weak +
        ' ' +
        analyte +
        '。横轴为滴定剂体积，纵轴为 pH，曲线随加液量' +
        (b ? '下降' : '上升') +
        '。',
      parts: [
        [
          '已加入一部分 ' + titrant + '，还没有到等当点。先列出溶液中可能存在的粒子。',
          '将带电粒子按正负分开，框出滴定剂带入的 ' +
            spectator +
            '。别漏掉 H⁺ 和 OH⁻。中性 ' +
            analyte +
            ' 不计入电荷。',
          '这些离子所带的电荷数绝对值都是 1。两侧的浓度之和相等。',
        ],
        [
          '读出被滴定液的体积和浓度。滴定剂浓度为 0.1000 mol/L，V 指加入的体积。',
          '按一元' +
            weak +
            '与强' +
            sol +
            '的计量比 1∶1 计算。原有 ' +
            V +
            ' × ' +
            c +
            ' = 2.000 mmol 的 ' +
            analyte +
            '。',
          'V = 2.000 mmol ÷ 0.1000 mol/L = 20.00 mL。这是化学计量点。',
        ],
        [
          '只加 10.00 mL 滴定剂。' + spectator + ' 随滴定剂进入，求浓度时要看混合后的总体积。',
          '第一问中的 ' +
            spectator +
            ' 没有被消耗。加入量为 1.000 mmol，总体积为 ' +
            V +
            ' + 10.00 = ' +
            total +
            '.00 mL。',
          'c(' +
            spectator +
            ') = 1/' +
            total +
            ' mol/L ≈ ' +
            concentration +
            ' mol/L。分母应取混合后的体积。',
        ],
        [
          '比较半滴定点和等当点。前者可近似认为 ' + analyte + ' 与 ' + other + ' 浓度相等。',
          '由第二问定位等当点。半滴定时在电离常数式中约去两项相等的浓度，得到 c(' +
            (b ? 'OH⁻' : 'H⁺') +
            ') ≈ 10⁻⁵ mol/L。',
          '半滴定点 pH ≈ ' +
            pH +
            '。等当点时 ' +
            other +
            ' 水解生成 ' +
            (b ? 'H⁺' : 'OH⁻') +
            '，故显' +
            sol +
            '性，pH ' +
            (b ? '低于' : '高于') +
            ' 7。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || j === 3) return plot(j, s)
        if (s === 1) return rig(j)
        if (j === 0) return balance(s)
        if (j === 1)
          return (
            label(181, 24, analyte + ' 与 ' + added + ' 按 1∶1 反应', edge, 16) +
            rep(2, (i) => {
              const y = 45 + i * 41
              return (
                end(83, y + 15, i ? added : analyte, i ? color : blue, 16) +
                panel(94, y, 218, 22, i ? (b ? 'clay' : 'jade') : 'azure') +
                label(203, y + 16, '2.000 mmol', edge, 15)
              )
            }) +
            (s === 3
              ? rep(5, (k) => l(94 + 54.5 * k, 109, 94 + 54.5 * k, 119, color, 1.7)) +
                l(94, 114, 312, 114, color, 1.7) +
                label(94, 134, '0', color, 13) +
                label(312, 134, '20 mL', color, 13)
              : '') +
            label(180, 149, s === 3 ? 'V = 20.00 mL' : '0.1000 mol/L × V = 2.000 mmol', color, 16)
          )
        const u = 28 + (304 * V) / total
        return (
          label(181, 25, spectator + '　1.000 mmol', color, 16) +
          span(28, u, 57, V + ' mL', blue, 19) +
          span(u, 332, 57, '10.00 mL', color, 19) +
          panel(28, 86, u - 28, 20, 'azure') +
          panel(u, 86, 332 - u, 20, b ? 'clay' : 'jade') +
          (s === 3 ? p('M28 109v6h304v-6M180 115v9', teal, 1.7) : '') +
          label(
            180,
            142,
            s === 3 ? 'c(' + spectator + ') ≈ ' + concentration + ' mol/L' : '混合后 ' + total + '.00 mL',
            edge,
            16
          )
        )
      },
    }
  })
})()
