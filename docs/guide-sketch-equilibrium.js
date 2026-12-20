'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    sun,
    rep,
    p,
    l,
    g,
    tint,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    brace,
    curve,
    panel,
  } = islandInk

  const { face } = benchInk
  const { vessel, bubbles, strip } = inkLab

  const { cos, sin, min } = Math
  const { read, proof, plot, measure } = studyInk

  const { node, twin, arrowNote, fraction, sign } = guideChem

  read(
    'CA21a',
    '焓变和熵变都为正，用吉布斯自由能随温度变化的关系判定正向自发的温度范围',
    '统一为千焦后自由能等于四十减去零点一乘热力学温度，超过四百开尔文时自由能变化为负',
    (show) => {
      return (
        plot(52, 127, 263, 90, 'T / K', 'ΔG / (kJ/mol)', 97) +
        t(35, 54, '40', ink, 13) +
        t(35, 102, '0', ink, 13) +
        (show
          ? tint(0.45, r(212, 98, 103, 29, '#b2e2d0')) +
            l(52, 49, 312, 127, teal, 3) +
            dot(212, 97, 4, brick) +
            label(211, 117, '400', brick, 13) +
            label(224, 53, 'ΔG = 40 − 0.100 T', ink, 14) +
            label(280, 93, 'ΔG ＜ 0', teal, 13)
          : t(191, 59, 'ΔH = +40 kJ/mol', ink, 14) + t(191, 84, 'ΔS = +100 J/(mol·K)', ink, 14)) +
        proof(show, '恒温恒压只做体积功，把 ΔH、TΔS 的单位统一', '令 ΔG ＜ 0，得 T ＞ 400 K。临界点不取等号')
      )
    }
  )
  read(
    'CA21b',
    '对比碳酸钙分解、水蒸气凝结和合成氨，先看气体是否增加',
    '碳酸钙变为氧化钙并产生二氧化碳气体，体系可实现的微观状态增多，熵明显增大',
    (show) => {
      const entries = [
        ['CaCO₃(s)', 'CaO(s) + CO₂(g)', '多 1 份'],
        ['H₂O(g)', 'H₂O(l)', '少 1 份'],
        ['N₂ + 3H₂', '2NH₃', '少 2 份'],
      ]
      return (
        rep(3, (j) => {
          const y = 32 + j * 46
          return (
            chip(8, y - 22, 344, 43, show && !j ? fog : ivory) +
            t(60, y + 5, entries[j][0], ink, 14) +
            arrow(113, y, 148, y, edge) +
            t(212, y + 5, entries[j][1], ink, 13) +
            (show ? t(313, y + 5, entries[j][2], j ? brick : teal, 13) : '')
          )
        }) + proof(show, '第三行均为气体。比较每一行气体的计量数', 'CaCO₃ 分解放出气体，体系熵显著增大')
      )
    }
  )
  read(
    'CA21c',
    '从一份甲变为两份乙的可逆反应出发，换成四份乙变为两份甲',
    '反应逆向平衡常数取倒数，系数扩大到原来的两倍再平方，结果为十六分之一',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 63 + j * 118
          return (
            panel(x - 50, 19, 100, 41, j === 2 ? 'azure' : 'slate') +
            label(x, 45, ['A ⇌ 2B', '2B ⇌ A', '4B ⇌ 2A'][j], ink, 15) +
            t(
              x,
              129,
              j === 0 ? 'K = 4' : show ? (j === 1 ? 'K = 1/4' : 'K = 1/16') : 'K = ?',
              j === 2 ? teal : ink,
              14
            )
          )
        }) +
        arrowNote(72, 93, 168, show ? '反向' : '？', brick) +
        arrowNote(194, 93, 286, show ? '系数加倍' : '？', teal) +
        proof(show, '同一温度、同一约定，对照三条反应式', '先取倒数，再平方，K = (1/4)² = 1/16')
      )
    }
  )
  read(
    'CA21d',
    '浓度已知，比较反应商与给定平衡常数五的大小',
    '反应商等于零点三除以零点二与零点五的乘积，结果为三，小于五，反应正向进行',
    (show) => {
      return (
        t(103, 24, 'A + B ⇌ C', ink, 16) +
        rep(3, (j) => {
          const x = 43 + 66 * j,
            c = [0.2, 0.5, 0.3][j]
          return (
            panel(x - 19, 120 - 126 * c, 38, 126 * c, j === 2 ? 'azure' : 'jade') +
            t(x, 114 - 126 * c, c.toFixed(2), edge, 13) +
            t(x, 141, 'ABC'[j], ink, 14)
          )
        }) +
        (show
          ? fraction(271, 65, '0.30', '0.20 × 0.50', 112, ink) + t(272, 120, 'Q = 3 ＜ 5', teal, 15)
          : t(271, 70, 'Kc = 5', teal, 16) + t(269, 106, 'Q = ?', ink, 15)) +
        proof(show, '柱高表示当前浓度，单位 mol/L，同一约定下比较', 'Q ＜ K，产物相对不足，反应净向右进行')
      )
    }
  )
  function amountStrip(y, title, a, b, c = ink) {
    return (
      chip(12, y - 16, 336, 29, y % 2 ? ivory : ice) +
      t(67, y + 4, title, edge, 13) +
      t(177, y + 4, a, c, 14) +
      t(285, y + 4, b, c, 14)
    )
  }
  read(
    'CA21e',
    '恒容二升，反应为一份甲生成两份乙，利用平衡时乙的量补齐三段式',
    '生成零点八摩尔乙，消耗零点四摩尔甲，平衡时甲乙的浓度分别是零点三和零点四摩尔每升',
    (show) => {
      return (
        t(68, 22, '量 / mol', ink, 13) +
        t(177, 22, 'A', ink, 16) +
        t(231, 22, '⇌', edge, 17) +
        t(285, 22, '2B', ink, 16) +
        amountStrip(47, '起始', '1.0', '0') +
        amountStrip(78, '变化', show ? '−0.40' : '−x', show ? '+0.80' : '+2x', brick) +
        amountStrip(109, '平衡', show ? '0.60' : '?', '0.80', teal) +
        t(180, 145, show ? '平衡浓度分别为 0.30、0.40 mol/L' : '容器体积为 2.0 L', ink, 14) +
        proof(show, '先按变化量之比填表，再换算成浓度', '按题设单位，Kc = 0.40² ÷ 0.30 ≈ 0.533')
      )
    }
  )
  read(
    'CA21f',
    '一百摩尔原料中剩余二十摩尔，用于目标反应的有六十摩尔',
    '消耗的原料为八十摩尔，选择性以消耗量为分母，等于百分之七十五',
    (show) => {
      return (
        t(179, 23, '初始 100 mol A', ink, 15) +
        panel(28, 37, 180, 46, 'jade') +
        panel(208, 37, 60, 46, 'ochre') +
        panel(268, 37, 60, 46, 'slate') +
        label(119, 65, '目标 60', ink, 15) +
        label(238, 65, show ? '副 20' : '副反应', ink, 13) +
        label(298, 65, '剩 20', ink, 13) +
        (show
          ? brace(28, 102, 268, '已消耗 80 mol', teal) + label(300, 137, '未消耗', edge, 13)
          : t(180, 125, '哪些原料要计入分母？', edge, 14)) +
        proof(show, '各块宽度表示对应的 A 的物质的量，单位 mol', '按消耗量算，选择性为 60 ÷ 80 = 75%')
      )
    }
  )
  read(
    'CA21g',
    '密闭容器中有两摩尔A、一摩尔 B和三摩尔惰性气体，按理想气体模型求分压',
    '包括惰性组分在内总量为六摩尔，A 占三分之一，分压为一百千帕',
    (show) => {
      return (
        face(14, 10, 184, 134, 'slate', ice) +
        rep(6, (i) => {
          const x = 48 + (i % 3) * 57 + 8 * sin(i),
            y = 44 + 62 * Math.floor(i / 3) + 7 * cos(i)
          return node(
            x,
            y,
            !i || i === 4 ? 'A' : i === 2 ? 'B' : '惰',
            19,
            !i || i === 4 ? 'ochre' : i === 2 ? 'jade' : 'slate'
          )
        }) +
        t(273, 35, '总压 300 kPa', ink, 15) +
        (show
          ? fraction(273, 83, '2', '2 + 1 + 3', 93, ink) + t(274, 135, 'A 占 1/3', teal, 14)
          : t(276, 89, 'A 的分压？', ink, 15)) +
        proof(show, '每球代表 1 mol 气体，注意把惰性气体计入总量', 'A 的分压 = 300 × 2/6 = 100 kPa')
      )
    }
  )
  read(
    'CA21h',
    '合成氨平衡体系恒温恒压充入氩气，比较体积和原有气体的分压',
    '恒压加入惰性气体体积增大，原有气体各自分压降低，平衡向气体计量数较大的一侧移动',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 77 + 201 * j,
            top = show && j ? 27 : 62
          return (
            vessel(x, 140, 126, 120, 0, 'water', '', false) +
            (j && !show
              ? label(x, 81, '体积？', ink, 16)
              : strip(x - 61, top, 122, 12) +
                strip(x - 8, 8, 16, top - 8) +
                twin(x - 33, 110, 'N', 10) +
                twin(x + 22, 91, 'H', 7, -32) +
                label(x + 25, 126, 'NH₃', ink, 13) +
                (j
                  ? node(x - 27, 58, 'Ar', 13, 'iris') +
                    node(x + 29, 61, 'Ar', 13, 'iris') +
                    dash(x - 57, 69, x + 57, 69, gray, 1.4)
                  : ''))
          )
        }) +
        sign(145, 80, 210, '充 Ar', '恒压') +
        proof(show, 'N₂ + 3H₂ ⇌ 2NH₃，气体只示种类，不表示配比', '体积增大，原有气体分压降低，平衡向左移动')
      )
    }
  )
  read(
    'CA21i',
    '温度由四百开尔文升至五百开尔文时，同一反应式的平衡常数由八变为二',
    '升温后平衡常数减小，说明升温有利于逆反应，所以正反应放热',
    (show) => {
      return (
        plot(49, 121, 257, 79, 'T / K', 'K') +
        r(64, 115, 14, 12, white) +
        p('M63 121l4 -5l5 10l6 -5', edge, 1.5) +
        rep(2, (j) => {
          const x = 97 + j * 160,
            y = 49 + j * 54
          return (
            measure(x, y, x, 121) +
            measure(49, y, x, y) +
            t(32, y + 5, j ? '2' : '8', edge, 13) +
            dot(x, y, 5, j ? brick : teal) +
            t(x, 142, j ? '500' : '400', ink, 14)
          )
        }) +
        (show ? arrow(111, 51, 241, 96, brick, 2.8) + label(236, 56, '升温，K 减小', brick, 13) : '') +
        proof(show, '两个点表示测得的 K，不假设线性关系', '升温有利于吸热方向，故逆反应吸热、正反应放热')
      )
    }
  )

  read(
    'CA22a',
    '同温保持 B 的浓度不变，A 的浓度变成原来的三倍，初速变成原来的九倍',
    '速率方程中其他量不变，三的指数次方等于九，所以反应级数为二',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 19 + j * 68
          return (
            t(57, y + 8, j ? '初速率' : 'A 的浓度', ink, 14) +
            panel(114, y - 7, 22, 20, 'slate') +
            arrow(143, y + 4, 165, y + 4, edge) +
            rep(j ? 9 : 3, (i) => panel(171 + 18 * i, y - 7, 17, 20, j ? 'jade' : 'azure')) +
            t(184, y + 38, j ? '增至 9 倍' : '增至 3 倍', j ? teal : blue, 14)
          )
        }) + proof(show, '同一温度，B 的浓度不变，比较两行的倍数', '初速率之比为 3ᵐ = 9，故 m = 2')
      )
    }
  )
  read(
    'CA22b',
    '相同质量的碳酸钙大块和粉末分别与过量盐酸反应，比较起始产气速度',
    '粉碎后的质量和成分相同，增加的是暴露在盐酸中的有效接触面积',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 92 + 175 * j
          return (
            vessel(x, 120, 138, 96, 0.78, 'acid', '', false) +
            bubbles(x - 19, 81, j ? 7 : 2) +
            bubbles(x + 20, 85, j ? 6 : 2) +
            (j
              ? rep(9, (i) =>
                  panel(x - 53 + (i % 5) * 22, 101 - 18 * Math.floor(i / 5) + (i % 2) * 3, 13, 13, 'slate')
                )
              : panel(x - 21, 77, 39, 39, 'slate')) +
            (show
              ? j
                ? rep(5, (i) =>
                    l(x - 53 + i * 22, 101 + (i % 2) * 3, x - 42 + i * 22, 101 + (i % 2) * 3, sun, 2.4)
                  )
                : l(x - 20, 77, x + 17, 77, brick, 2.5)
              : '') +
            t(x, 142, j ? '粉末，放气较快' : '大块，放气较慢', ink, 13)
          )
        }) + proof(show, '等质量、同温、盐酸相同且过量，比较反应界面', '粉碎使有效接触面积增大，初始反应更快')
      )
    }
  )
  read(
    'CA22c',
    '两步反应能量图，第二步从中间体出发，比较相邻谷底与峰顶',
    '第二步能垒是六十与负四十之差，即一百千焦每摩尔',
    (show) => {
      return (
        plot(39, 130, 274, 93, '反应进程', '能量') +
        t(254, 20, '单位 kJ/mol', edge, 13) +
        p('M41 98H67C79 98 85 38 108 38 S135 128 168 128 S214 53 241 53 S276 113 296 113H309', teal, 3) +
        label(58, 90, '0', ink, 13) +
        label(108, 30, '80', ink, 13) +
        label(162, 147, '−40', ink, 13) +
        label(242, 43, '60', ink, 13) +
        label(303, 104, '−20', ink, 13) +
        (show
          ? measure(168, 128, 266, 128) +
            measure(169, 53, 239, 53) +
            arrow(169, 124, 169, 54, brick, 2.5) +
            label(189, 83, '100', brick, 14)
          : '') +
        proof(
          show,
          '各点的能量相对同一个起点，第二步从哪里开始？',
          '从中间体到第二个峰，60 − (−40) = 100 kJ/mol'
        )
      )
    }
  )
  read(
    'CA22d',
    '反应开始五秒以后才开始收集气体，计时却从反应一开始就计入',
    '气体漏收一段，总用时没有相应扣减，所以按收集量算出的平均产气速率偏小',
    (show) => {
      return (
        arrow(23, 63, 339, 63, edge) +
        panel(36, 44, 82, 20, 'clay') +
        panel(118, 44, 195, 20, 'jade') +
        t(36, 34, '开始', ink, 13) +
        t(124, 34, '5 s 密闭', ink, 13) +
        t(302, 34, '读数', edge, 13) +
        brace(36, 108, 313, '计入的时间', blue) +
        (show
          ? label(73, 86, '漏收', brick, 14) + label(219, 86, '收集的气体', teal, 14)
          : label(74, 85, '气体逸出', brick, 13) + label(219, 85, '收集气体', teal, 13)) +
        proof(show, '时间轴示意，仅按收集的气体体积计算平均速率', '少算了气体体积，时间仍用全程，结果偏小')
      )
    }
  )
  read(
    'CA23a',
    '相同反应均未达平衡，一分钟时四百开尔文的产率较高，区分定时值和最终值',
    '定时产率同时受速率、平衡限制影响，放热反应可在高温下起步更快而平衡产率较低',
    (show) => {
      const cold = (u) => [45 + u, 122 - 87 * (1 - Math.exp(-u / 91))],
        hot = (u) => [45 + u, 122 - 56 * (1 - Math.exp(-u / 29))]
      return (
        plot(45, 122, 276, 91, '时间', '产率') +
        curve(hot, 0, show ? 274 : 67, brick, 2.8) +
        curve(cold, 0, show ? 274 : 67, teal, 2.8) +
        dash(112, 36, 112, 122, edge, 1.4) +
        t(112, 143, '1 min', ink, 13) +
        dot(...hot(67), 4, brick) +
        dot(...cold(67), 4, teal) +
        (show
          ? label(265, 33, '350 K', teal, 13) + label(263, 87, '400 K', brick, 13)
          : label(162, 70, '400 K', brick, 14) + label(162, 94, '350 K', teal, 14)) +
        proof(show, '曲线为示意，一分钟时两组都未达到平衡', '图示一种可能，初期产率较高不代表平衡产率更高')
      )
    }
  )
  read(
    'CA23b',
    '两种催化剂下转化率、目标选择性不同，比较相同投料时的目标收率',
    '甲的目标收率百分之五十四，乙为百分之六十四，乙的目标产物更多',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 37 + j * 69,
            k = j ? 0.8 : 0.9,
            s = j ? 0.8 : 0.6
          return (
            t(31, y + 5, j ? '乙' : '甲', ink, 15) +
            face(55, y - 19, 283, 32, 'slate', ivory) +
            r(59, y - 15, 275 * k, 24, '#9dc5d6') +
            (show ? r(59, y - 15, 275 * k * s, 24, '#7bceb3') : '') +
            label(136, y + 2, show ? (j ? '目标 64%' : '目标 54%') : j ? '转化 80%' : '转化 90%', ink, 14) +
            t(177, y + 32, j ? '目标选择性 80%' : '目标选择性 60%', edge, 13)
          )
        }) + proof(show, '每个外框为相同投入量，按转化量算目标份额', '收率 = 转化率 × 选择性，乙的收率较高')
      )
    }
  )
  read(
    'CA24a',
    '固定光程，恒温压缩二氧化氮和四氧化二氮平衡混合物，对比压缩前、压缩瞬间和随后',
    '与刚压缩完相比，平衡向气体计量数较小的方向调整，二氧化氮减少，颜色逐渐变浅',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 63 + 118 * j,
            top = !j ? 36 : 67
          return (
            vessel(x, 119, 88, 96, 0, 'water', '', false) +
            strip(x - 43, top, 86, 12) +
            strip(x - 7, 8, 14, top - 8) +
            (j !== 2 || show
              ? r(x - 41, top + 12, 82, 104 - top, ['#dbab8a', '#9c4d2c', '#b87348'][j])
              : label(x, 105, '?', edge, 18)) +
            t(x, 141, ['压缩前', '刚压缩完', '重新平衡'][j], ink, 13)
          )
        }) +
        proof(show, '看后两个时刻。光程不变，颜色仅表示浓度趋势', '压缩后 2NO₂ ⇌ N₂O₄ 正移，较刚压缩完时变浅')
      )
    }
  )
  read(
    'CA24b',
    '按一比一计量的可逆反应中，两次初始投料量不同，比较甲乙两组 A 的转化率',
    '产物增多而原料投入更多，生成量与投料量之比从百分之六十降为百分之四十',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 24 + j * 69,
            w = 134 * (j + 1),
            z = j ? 107.2 : 80.4
          return (
            t(27, y + 15, j ? '乙' : '甲', ink, 14) +
            panel(54, y, w, 24, 'slate') +
            (show
              ? panel(54, y, z, 24, 'jade') + label(54 + z / 2, y + 17, j ? '40%' : '60%', ink, 14)
              : label(54 + w / 2, y + 16, j ? '2 mol A' : '1 mol A', ink, 13)) +
            t(135, y + 47, j ? '生成 C 0.80 mol' : '生成 C 0.60 mol', edge, 13)
          )
        }) +
        proof(
          show,
          'A + B ⇌ C，开始没有 C，按各自的 A 投料量比较',
          '甲为 0.60 ÷ 1 = 60%，乙为 0.80 ÷ 2 = 40%'
        )
      )
    }
  )
})()
