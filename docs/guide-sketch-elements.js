'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    teal,
    mint,
    fog,
    ice,
    blue,
    sea,
    brick,
    peach,
    sun,
    plum,
    rep,
    p,
    l,
    g,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    path,
    ball,
    panel,
  } = islandInk

  const { face, pad } = benchInk
  const { vessel, bubbles, sediment, strip, glass, clear } = inkLab
  const { well, rack } = benchChem

  const { read, proof } = studyInk

  const { node, twin, aqua, vial, funnel, arrowNote, sign } = guideChem

  read(
    'CB25a',
    '新制氯水使紫色石蕊溶液先变红、后褪色，按时间顺序解释两次变化',
    '先变红是酸性的表现，后褪色与次氯酸等氧化性成分破坏色素有关',
    (show) => {
      return (
        rack(13, 127, 334) +
        rep(3, (j) => {
          const x = 61 + j * 119
          return (
            well(x, 128, ['litmus', 'red', 'water'][j]) +
            label(x, 44, ['紫色', '红色', '褪色'][j], ink, 13) +
            (j
              ? arrow(x - 89, 96, x - 32, 96, j === 1 ? brick : teal) +
                label(x - 59, 87, j === 1 ? '先' : '后', ink, 13) +
                (show ? label(x - 59, 116, j === 1 ? '酸性' : '氧化性', j === 1 ? brick : teal, 13) : '')
              : '')
          )
        }) +
        proof(show, '同一份溶液出现两次变化，分别寻找证据', '先由 H⁺ 使指示剂变红，再由 HClO 等氧化色素')
      )
    }
  )
  const oxochloride = (x, y) =>
    g(
      x,
      y,
      ball(-15, 0, 14, 'jade') +
        ball(10, 0, 12, 'clay') +
        p('M-30 -20h-5v40h5M24 -20h5v40h-5', edge, 1.7) +
        label(36, -13, '−', ink, 15)
    )
  read(
    'CB25b',
    '从次氯酸钙化学式读出钙离子与次氯酸根的个数关系',
    '括号外的二作用于整个次氯酸根，零点一摩尔次氯酸钙含零点二摩尔次氯酸根',
    (show) => {
      return (
        face(13, 14, 133, 126, 'slate', ivory) +
        t(76, 67, 'Ca(ClO)₂', ink, 23) +
        l(61, 79, 123, 79, brick, 2.8) +
        t(82, 114, '0.10 mol', edge, 14) +
        arrow(150, 77, 182, 77, edge) +
        node(209, 77, 'Ca²⁺', 22, 'iris') +
        (show
          ? rep(2, (i) => oxochloride(294, 42 + 70 * i)) + label(295, 80, '2 个 ClO⁻', teal, 13)
          : oxochloride(292, 59) + t(294, 116, '几个 ClO⁻ ?', ink, 14)) +
        proof(show, '比较阳离子和阴离子所带的电荷', '0.10 mol × 2 = 0.20 mol ClO⁻')
      )
    }
  )
  const nh3 = (x, y, k = 1) =>
    g(
      x,
      y,
      ball(0, -6, 11, 'azure') + ball(-12, 4, 6, 'slate') + ball(12, 5, 6, 'slate') + ball(-1, 9, 6, 'slate'),
      0,
      k
    )
  read(
    'CB25c',
    '硫酸铵与大量熟石灰混合储用时，判断哪种养分可能流失',
    '铵根中的氮可转入氨分子，氨挥发会造成铵态氮损失',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 62 + j * 110
          return (
            p(`M${x - 29} 42l8 -15h42l9 15l7 79h-74Z`, ink, 2, j ? ivory : '#e7ede4') +
            strip(x - 27, 23, 54, 11, j ? 'slate' : 'sand') +
            t(x, 74, j ? '熟石灰' : '硫酸铵', ink, 14) +
            label(x, 99, show ? (j ? 'OH⁻' : 'NH₄⁺') : j ? 'Ca(OH)₂' : '(NH₄)₂SO₄', j ? blue : teal, 13)
          )
        }) +
        t(117, 80, '＋', edge, 17) +
        arrow(220, 106, 285, 106, teal) +
        arrow(285, 97, 285, 67, teal) +
        (show ? nh3(284, 39, 1.4) + t(318, 81, 'NH₃', teal, 13) : t(284, 44, '气体？', ink, 14)) +
        proof(show, '结合熟石灰的碱性，追踪氮元素', 'NH₄⁺ + OH⁻ → NH₃↑ + H₂O，铵态氮流失')
      )
    }
  )
  function fountain(x, leak, show) {
    const height = leak ? 12 : 29
    return g(
      x,
      0,
      vessel(0, 145, 106, 38, 0.72, 'water', '', false) +
        p('M-13 83V73A33 33 0 1 1 13 73V83Z', glass, 2, clear) +
        p('M-25 37Q-21 22 -9 19', white, 3) +
        strip(-17, 79, 34, 10) +
        p('M0 132V45', glass, 8) +
        p('M0 132V45', '#77cce3', 4.5) +
        p(`M0 46V${46 - height}`, sea, 3) +
        rep(2, (j) => {
          const d = 2 * j - 1
          return (
            p(`M0 46 Q${d * 6} ${45 - height} ${d * 18} ${49 - height * 0.3}`, sea, 2) +
            dot(d * 19, 53 - height * 0.3, 2, sea) +
            (show ? arrow(d * 37, 95, d * 37, 117, blue, 2) : '')
          )
        }) +
        (leak && show
          ? arrow(60, 68, 13, 82, brick, 2.2) + label(57, 58, '空气', brick, 13) + r(9, 79, 4, 11, ivory)
          : show
            ? arrow(0, 115, 0, 65, teal)
            : '') +
        label(-56, 31, leak ? '漏气' : '密封', ink, 13)
    )
  }
  read(
    'CB25d',
    '同一组氨气喷泉模拟，密封和漏气时的水柱高度不同',
    '空气进入后瓶内压强增大，瓶内外压强差减小，大气压能推动的水柱变低',
    (show) => {
      return (
        fountain(89, false, show) +
        dash(173, 12, 173, 143, gray, 1.3) +
        fountain(263, true, show) +
        proof(show, '同样多的氨溶于水，为什么漏气时喷泉较低？', '空气进入瓶内，内外压强差减小，水柱变低')
      )
    }
  )
  const noMol = (x, y, extra = false) =>
    ball(x, y, 10, 'azure') + ball(x + 14, y + 8, 8, 'clay') + (extra ? ball(x - 14, y + 8, 8, 'clay') : '')
  read(
    'CB25e',
    '比较三种氮元素转化的起点和终点，辨认固氮过程',
    '只有从氮气转化为氨是把游离态氮转变为化合态氮',
    (show) => {
      return (
        rep(3, (j) => {
          const y = 31 + j * 47
          return (
            chip(10, y - 21, 340, 44, j || !show ? ivory : fog) +
            (j === 0 ? twin(48, y, 'N', 11) : j === 1 ? nh3(48, y) : noMol(48, y, true)) +
            t(101, y + 6, ['N₂', 'NH₃', 'NO₂'][j], ink, 14) +
            arrow(132, y, 185, y, teal) +
            t(223, y + 6, ['NH₃', 'NO', 'HNO₃'][j], ink, 14) +
            (show ? t(295, y + 6, !j ? '固氮' : '已化合', j ? edge : teal, 13) : '')
          )
        }) + proof(show, '图中只追踪氮元素，比较反应物的类别', '只有 N₂ → NH₃ 是游离态氮变为化合态氮')
      )
    }
  )
  read(
    'CB25f',
    '二氧化氮最终全部转为硝酸，借助氮、氧的化合价判断需氧量',
    '每个氮失一个电子，氧气每个分子得四个电子，需氧气零点一五摩尔',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 69
          return (
            (j ? twin(44, y, 'O', 11) : noMol(44, y, true)) +
            t(100, y + 4, j ? 'O₂' : 'NO₂', ink, 16) +
            sign(
              136,
              y,
              228,
              show ? (j ? '每个分子' : '每个 N') : '',
              show ? (j ? '得 4e⁻' : '失 1e⁻') : '',
              j ? blue : brick
            ) +
            t(285, y + 6, show ? (j ? '0 → −2' : '+4 → +5') : j ? '需氧量？' : 'HNO₃', ink)
          )
        }) +
        proof(
          show,
          '0.60 mol NO₂ 完全转化，N、O 价态如何改变？',
          '0.60 mol N 失 0.60 mol 电子，需 0.15 mol O₂'
        )
      )
    }
  )
  read(
    'CB25g',
    '铜全部转为铜离子，硝酸中的氮分别进入一氧化氮和硝酸铜',
    '只有进入一氧化氮的氮被还原，接受零点六摩尔电子，恰好是零点二摩尔硝酸',
    (show) => {
      return (
        vial(53, 115, 'HNO₃', 'acid', 67, 83) +
        t(53, 139, '稀硝酸', edge, 13) +
        t(157, 23, '0.30 mol Cu', ink, 14) +
        rep(2, (j) => {
          const y = 49 + 58 * j
          return (
            arrow(89, 74, 206, y, j ? teal : brick) +
            t(260, y + 6, j ? 'Cu(NO₃)₂' : 'NO', ink, 15) +
            (show
              ? label(156, y + (j ? 19 : -4), j ? 'N 仍为 +5' : 'N 从 +5 到 +2', j ? teal : brick, 13) +
                t(312, y + 5, j ? '成盐' : '还原', j ? teal : brick, 13)
              : '')
          )
        }) +
        proof(show, '两部分硝酸中，哪部分的氮接受了电子？', 'Cu 失 0.60 mol 电子，被还原的硝酸为 0.20 mol')
      )
    }
  )
  read(
    'CB25h',
    '二氧化硫使酸性高锰酸钾溶液褪色，硫的化合价最终为正六',
    '硫从正四价升到正六价，二氧化硫失去电子，表现还原性',
    (show) => {
      return (
        well(51, 127, 'perm') +
        well(301, 127, 'water') +
        t(52, 146, '紫色', plum, 13) +
        t(303, 146, '褪色', edge, 13) +
        arrowNote(86, 74, 266, 'SO₂', edge) +
        (show
          ? label(179, 36, 'S 失 2e⁻', brick) + t(180, 116, 'S 从 +4 升到 +6', brick, 14)
          : t(185, 115, '硫最终为 +6 价', ink, 14)) +
        proof(show, '颜色变化只是现象，还要看硫的化合价', '硫升价，SO₂ 是还原剂，不能仅凭褪色判断漂白性')
      )
    }
  )
  read(
    'CB25i',
    '一摩尔铜消耗两摩尔浓硫酸，跟踪两份硫分别进入什么产物',
    '进入二氧化硫的硫降为正四价，只有这一摩尔硫酸起氧化剂作用',
    (show) => {
      return (
        pad(10, 9, 340, 134) +
        rep(2, (j) => {
          const y = 45 + 65 * j
          return (
            panel(23, y - 22, 77, 39, 'ochre') +
            label(61, y + 4, 'H₂SO₄', ink, 15) +
            sign(
              111,
              y,
              222,
              show ? (j ? '+6 → +6' : '+6 → +4') : '1 mol',
              show ? (j ? '价态不变' : '得 2e⁻') : '',
              j ? teal : brick
            ) +
            (j ? panel(235, y - 22, 87, 39, 'azure') : panel(235, y - 22, 87, 39, 'clay')) +
            label(279, y + 4, j ? 'CuSO₄' : 'SO₂', ink, 15)
          )
        }) +
        proof(show, '只跟踪硫元素，找出化合价降低的一支', '转化为 SO₂ 的 1 mol 硫酸起氧化剂作用')
      )
    }
  )
  read(
    'CB25j',
    '集成电路的半导体基片和石英光纤有不同功能，比较两者的基材',
    '半导体基片常用硅单质，石英光纤的主要成分是高纯二氧化硅',
    (show) => {
      return (
        face(9, 9, 159, 133, 'slate', '#e0eee8') +
        rep(4, (j) =>
          g(
            88,
            57,
            rep(5, (i) => strip(-30 + i * 14, -45, 6, 15, 'ochre')),
            j * 90
          )
        ) +
        panel(50, 19, 76, 76, 'slate') +
        panel(64, 33, 48, 48, 'azure') +
        rep(4, (j) => g(88, 57, l(-17, -15, 16, -15, ice, 1) + dot(8, -12, 2.4, peach), j * 90)) +
        (show ? label(88, 62, 'Si', ink, 18) : '') +
        t(87, 132, '半导体基片', edge, 14) +
        face(181, 9, 169, 133, 'slate', '#143543') +
        rep(3, (j) => {
          const path = `M197 ${36 + j * 17}Q237 36 270 62T332 ${65 + j * 14}`
          return p(path, '#92bfce', 8) + p(path, white, 4) + p(path, j === 1 ? sun : mint, 2)
        }) +
        (show ? t(306, 37, 'SiO₂', white, 16) : '') +
        t(266, 131, '石英光纤', white, 14) +
        proof(show, '比较两种含硅材料的功能', 'Si 用作半导体，石英光纤的主要成分是 SiO₂')
      )
    }
  )

  read(
    'CB26a',
    '氧化铜和二氧化硅混合物经足量稀硫酸处理后过滤，追踪铜元素的去向',
    '氧化铜与稀硫酸反应形成可溶的铜盐，回收铜应继续处理滤液',
    (show) => {
      return (
        vessel(
          58,
          126,
          84,
          80,
          0,
          'water',
          sediment(7, 77, 37, 26, '#394541') + sediment(42, 77, 37, 22, '#b8cdca')
        ) +
        t(59, 144, 'CuO、SiO₂', ink, 14) +
        sign(96, 39, 178, '稀硫酸', '过滤') +
        funnel(227, 22, show ? '#aec6c2' : '#bbc9c6') +
        vessel(196, 144, 72, 65, 0.47, show ? '#82d1ed' : 'water', '', false) +
        l(242, 40, 268, 40, gray, 1.6) +
        l(236, 127, 268, 127, gray, 1.6) +
        t(305, 45, show ? 'SiO₂' : '滤渣', ink, 14) +
        t(305, 132, show ? 'Cu²⁺' : '滤液', blue, 14) +
        proof(show, '判断两种氧化物能否与稀硫酸反应', 'CuO 与酸反应，Cu²⁺ 进入滤液，SiO₂ 留在滤渣中')
      )
    }
  )
  read(
    'CB26b',
    '从三价铝制取金属铝，比较水溶液和熔融电解质中的还原过程',
    '水溶液中水较易在阴极放电，工业制铝采用熔融电解质体系',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 88 + j * 181
          return (
            vessel(x, 121, 136, 83, 0.82, j ? '#f4c78c' : 'water', '', false) +
            strip(x - 42, 7, 14, 101) +
            t(x - 12, 25, '−', ink, 18) +
            t(x + 19, 83, 'Al³⁺', ink, 15) +
            (j ? t(x + 19, 101, '熔盐', brick, 13) : aqua(x + 31, 102, 0.8) + aqua(x - 6, 100, 0.75, 25)) +
            t(x, 142, j ? '熔融电解质' : '水溶液', ink, 13) +
            (show
              ? (j
                  ? r(x - 65, 105, 130, 13, '#809ba8') + r(x - 65, 105, 130, 2, white)
                  : bubbles(x - 53, 104, 8) + bubbles(x - 17, 98, 5)) +
                label(x + 19, 46, j ? '析出 Al' : '产生 H₂', j ? brick : teal, 13)
              : '')
          )
        }) + proof(show, '阴极局部示意，两种体系中谁先得电子？', '水溶液中易析氢，工业用熔盐电解法制铝')
      )
    }
  )
  read(
    'CB27a',
    '向只含一种铁离子的溶液加入硫氰酸钾无红色，加入适量氧化剂后变红',
    '先排除可检出的三价铁，再根据氧化后显红判定起初含二价铁',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 41 + j * 137
          return (
            well(x, 122, j === 2 ? '#c94447' : show ? 'ferrous' : 'water') +
            t(x, 143, !j ? '原样' : j === 1 ? '不显红' : '显红', ink, 13) +
            (j
              ? sign(
                  x - 106,
                  63,
                  x - 29,
                  j === 1 ? 'KSCN' : '氧化剂',
                  show ? (j === 1 ? '排除 Fe³⁺' : '生成 Fe³⁺') : '',
                  j === 1 ? teal : brick
                )
              : '')
          )
        }) + proof(show, '先加显色剂，后加氧化剂，观察两次', '原有 Fe²⁺ 被氧化为 Fe³⁺ 后，才与 SCN⁻ 显红')
      )
    }
  )
  read(
    'CB27b',
    '检验反应是否新生成硫酸根前，用稀硫酸酸化了样品',
    '硫酸根可能来自酸化剂，无法用这个检验证明反应生成了硫酸根',
    (show) => {
      return (
        vial(66, 103, '稀硫酸', 'acid', 78, 86, 'clay') +
        arrow(110, 80, 171, 80, brick) +
        (show ? label(142, 62, 'SO₄²⁻', brick, 14) : label(143, 62, '酸化', edge, 14)) +
        vessel(237, 125, 97, 76, 0.73, 'water', '', false) +
        t(236, 145, '反应后的溶液', ink, 13) +
        t(235, 26, 'SO₄²⁻ ?', ink, 15) +
        arrow(235, 33, 235, 61, teal) +
        (show ? label(233, 99, 'SO₄²⁻', brick) : '') +
        proof(show, '检验的是“新生成”，要排除其他来源', '酸化时已引入 SO₄²⁻，检出它不能证明反应生成了它')
      )
    }
  )
  read(
    'CB27c',
    '净化粗盐水时氯化钡最后加入且过量，之后没有再加沉淀剂',
    '过量的钡离子仍留在溶液中，若先加氯化钡后加碳酸钠可除去多余的钡离子',
    (show) => {
      const salts = ['NaOH', 'Na₂CO₃', 'BaCl₂']
      return (
        rep(3, (j) => {
          const x = 60 + 119 * j
          return (
            vial(x, 83, salts[j], 'water', 77, 73, j === 2 ? 'clay' : 'slate') +
            (j ? arrow(x - 76, 55, x - 43, 55, edge) : '') +
            arrow(x, 89, x, 114, j === 2 ? brick : teal) +
            t(
              x,
              137,
              show ? ['除 Mg²⁺', '除 Ca²⁺', 'Ba²⁺ 过量'][j] : '过量',
              j === 2 && show ? brick : ink,
              14
            )
          )
        }) + proof(show, '按图中顺序加入试剂，过量的试剂也要追踪', '最后加入的 BaCl₂ 过量，滤液中会残留 Ba²⁺')
      )
    }
  )
})()
