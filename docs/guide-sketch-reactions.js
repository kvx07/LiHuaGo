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
    rust,
    warm,
    honey,
    sun,
    rep,
    p,
    l,
    o,
    g,
    tint,
    layer,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    chip,
    dash,
    arrow,
    ball,
    panel,
  } = islandInk

  const { face, pad } = benchInk
  const { vessel, tube, bubbles, sediment, bench, strip } = inkLab
  const { ppt, well, dropper, flame } = benchChem
  const { cos, sin } = Math
  const { read, proof, plot, measure } = studyInk

  const { charge } = inkStation

  const { node, twin, vial, balance, sign } = guideChem
  const { shells } = inkBonds

  read(
    'CB21a',
    '容器内有氧气分子和臭氧分子，只用一种颜色表示氧原子',
    '元素只有氧，物质有氧气和臭氧两种，所以是混合物',
    (show) => {
      const ozone = (x, y, a) => g(x, y, ball(0, -6, 8) + ball(-12, 2, 8) + ball(12, 2, 8), a)
      return (
        face(12, 10, 182, 131, 'slate', ice) +
        twin(55, 42, 'O', 9, 41) +
        ozone(132, 38, -15) +
        twin(120, 104, 'O', 9, -35) +
        ozone(50, 101, -37) +
        twin(168, 80, 'O', 9, 75) +
        ozone(89, 70, 22) +
        (show
          ? twin(234, 42, 'O', 9) +
            ozone(234, 87, 0) +
            t(291, 47, '氧气', edge) +
            t(291, 92, '臭氧', edge) +
            t(269, 128, '同素异形体', teal, 13)
          : t(273, 59, 'O₂ 和 O₃', ink, 17) + t(272, 95, '只含氧元素', blue, 13)) +
        proof(show, '数元素的种类，再数物质的种类', '一种元素、两种单质，合在一起是混合物')
      )
    }
  )
  read(
    'CB21b',
    '一种氧化物与强酸生成铝盐，与强碱溶液反应也能成盐',
    '氧化铝既能和酸反应成盐，也能和碱反应成盐，是两性氧化物',
    (show) => {
      return (
        vessel(181, 124, 74, 64, 0, 'water', sediment(8, 61, 57, 16, '#f0f0ed')) +
        t(181, 143, show ? 'Al₂O₃' : '氧化物', edge, 14) +
        rep(2, (i) => {
          const x = 53 + i * 252
          return (
            tube(x, 117, 'water', 74, 37, 0.55) +
            t(x, 137, i ? '铝酸盐' : '铝盐', teal, 13) +
            arrow(177 + i * 7, 48, x, 48, edge) +
            label(i ? 235 : 119, 36, i ? '强碱' : '强酸', i ? teal : brick, 14) +
            (show ? label(x, 95, i ? '铝酸根' : 'Al³⁺', ink, 13) : '')
          )
        }) +
        proof(show, '同一种氧化物分别与强酸、强碱反应', '两边都能发生对应的成盐反应，属于两性氧化物')
      )
    }
  )
  read(
    'CB21c',
    '胶体中混有可溶性小离子，设法除去小离子并保留胶粒',
    '选择合适的半透膜，小离子可扩散到膜外，胶粒留在膜内',
    (show) => {
      return (
        vessel(167, 136, 252, 111, 0.85, 'water', '', false) +
        (show
          ? rep(2, (j) => rep(12, (i) => r(111 + 113 * j, 17 + i * 8, 4, 5, gray))) +
            r(111, 112, 117, 3, gray) +
            label(170, 18, '半透膜袋', teal, 13) +
            arrow(141, 68, 77, 68, teal) +
            arrow(197, 92, 263, 92, teal)
          : t(169, 18, '胶粒和小离子', edge, 13)) +
        rep(5, (i) => ball(142 + 25 * (i % 3), 56 + 28 * Math.floor(i / 3), 10, 'ochre')) +
        rep(18, (i) =>
          dot(
            show ? 73 + 184 * (i % 2) + 19 * sin(i * 6.8) : 64 + (i % 2) * 177 + 14 * sin(i * 13),
            51 + ((i * 41) % 75),
            3,
            i % 2 ? teal : blue
          )
        ) +
        ball(315, 51, 9, 'ochre') +
        t(320, 78, '胶粒', edge, 13) +
        dot(316, 96, 3, teal) +
        t(323, 118, '小离子', edge, 13) +
        proof(show, '比较要保留的粒子与杂质的大小', '渗析时小离子可透过半透膜，胶粒留在袋内')
      )
    }
  )
  read(
    'CB21d',
    '三种含铁物质的转化，判断哪一种只需酸溶而不改变铁的价态',
    '氧化铁中的铁与三价铁离子的化合价相同，酸溶即可实现',
    (show) => {
      return (
        rep(3, (j) => {
          const y = 37 + 42 * j
          return (
            chip(13, y - 25, 334, 39, show && j === 0 ? fog : ivory) +
            (j === 0 ? panel(27, y - 17, 27, 26, 'sand') : ball(41, y - 5, 11, j === 1 ? 'jade' : 'ochre')) +
            t(93, y, ['Fe₂O₃', 'Fe²⁺', 'Fe³⁺'][j], ink) +
            arrow(129, y - 4, 184, y - 4, teal) +
            t(216, y, ['Fe³⁺', 'Fe³⁺', 'Fe'][j], blue) +
            (show ? t(289, y, ['+3 → +3', '+2 → +3', '+3 → 0'][j], j ? brick : teal, 13) : '')
          )
        }) + proof(show, '对照每条路径中铁元素的化合价', 'Fe₂O₃ 中的 Fe 已为 +3 价，酸溶不需转移电子')
      )
    }
  )
  function transfer(y, a, b, c, d, show, left, right) {
    return rep(2, (j) => {
      const Y = y + j * 80
      return (
        panel(29, Y - 23, 84, 40, j ? 'azure' : 'ochre') +
        label(71, Y + 3, j ? b : a, ink, 16) +
        arrow(125, Y - 3, 230, Y - 3, j ? blue : teal) +
        panel(241, Y - 23, 89, 40, j ? 'sand' : 'jade') +
        label(285, Y + 3, j ? d : c, ink, 16) +
        (show ? label(177, Y - 11, j ? right : left, j ? blue : teal, 13) : '')
      )
    })
  }
  read(
    'CB22a',
    '铁与铜离子反应生成亚铁离子和铜，分别跟踪两种元素',
    '铁失去两个电子，铜离子得到两个电子，铜离子是氧化剂',
    (show) => {
      return (
        transfer(40, 'Fe', 'Cu²⁺', 'Fe²⁺', 'Cu', show, '失 2e⁻', '得 2e⁻') +
        (show
          ? arrow(74, 61, 74, 92, brick) + label(111, 81, '2e⁻', brick)
          : label(171, 80, '谁是氧化剂？', edge, 13)) +
        proof(show, '确定反应物和对应产物，再看电荷变化', 'Cu²⁺ 得到电子被还原，因此是氧化剂')
      )
    }
  )
  read(
    'CB22b',
    '0.20 摩尔铝完全转化为铝离子，求氧化剂得到的电子总量',
    '每个铝原子失去三个电子，氧化剂得到相同数量的电子，即 0.60 摩尔',
    (show) => {
      return (
        shells(75, 69, 13, [2, 8, 3], 54, 'slate') +
        shells(281, 69, 13, [2, 8], 37, 'slate') +
        t(76, 143, 'Al', ink, 14) +
        t(282, 143, 'Al³⁺', teal, 14) +
        arrow(142, 76, 226, 76, edge) +
        (show
          ? rep(3, (j) => charge(151 + 30 * j, 49, true)) + t(181, 110, '失去 3e⁻', brick, 13)
          : t(180, 55, '0.20 mol', edge)) +
        proof(show, '比较转化前后每个粒子的电子数', '得失电子总量相等，0.20 × 3 = 0.60 mol')
      )
    }
  )
  read(
    'CB22c',
    '酸性溶液中高锰酸根与亚铁离子反应，求消耗量之比',
    '锰从正七价降到正二价，一个高锰酸根要接受五个亚铁离子提供的电子',
    (show) => {
      return (
        transfer(38, 'Fe²⁺', 'MnO₄⁻', 'Fe³⁺', 'Mn²⁺', show, '每个失 1e⁻', '每个得 5e⁻') +
        (show
          ? rep(5, (j) => ball(116 + j * 30, 71, 7, 'azure') + label(116 + j * 30, 75, '−', ink, 13)) +
            arrow(85, 59, 85, 88, brick, 2.4)
          : label(175, 75, '酸性溶液', ink, 13)) +
        proof(show, '图中只追踪 Fe、Mn 的转化，先不写配平系数', '1 mol MnO₄⁻ 需 5 mol 电子，消耗 5 mol Fe²⁺')
      )
    }
  )
  read(
    'CB22d',
    '一摩尔氯气转变为氯离子和次氯酸根，追踪两个氯原子',
    '同一份电子从升价的氯转到降价的氯，属于歧化反应，不能把两边相加',
    (show) => {
      return (
        pad(11, 8, 338, 133) +
        twin(77, 77, 'Cl', 17, 90) +
        t(76, 130, 'Cl₂', ink) +
        rep(2, (j) => {
          const y = 42 + j * 69
          return (
            arrow(98, 60 + 33 * j, 229, y, edge) +
            panel(239, y - 20, 82, 39, j ? 'clay' : 'jade') +
            label(280, y + 4, j ? 'ClO⁻' : 'Cl⁻', ink, 15) +
            (show ? label(165, y - 10, j ? '0 → +1' : '0 → −1', j ? brick : teal, 13) : '')
          )
        }) +
        (show ? arrow(224, 95, 224, 55, brick, 2.5) + label(196, 80, '1e⁻', brick, 13) : '') +
        proof(show, '只看氯元素，一份 Cl₂ 中的两个 Cl 去向不同', '只数一边，1 mol Cl₂ 转移 1 mol 电子')
      )
    }
  )
  read(
    'CB22e',
    '相同条件下三价铁离子氧化碘离子，反应明显向右进行',
    '三价铁离子作为氧化剂接受电子，氧化性强于生成的碘单质',
    (show) => {
      return (
        transfer(40, '2Fe³⁺', '2I⁻', '2Fe²⁺', 'I₂', show, '得 2e⁻', '失 2e⁻') +
        (show
          ? arrow(69, 94, 69, 60, brick, 2.7) +
            label(99, 82, '氧化剂', teal, 13) +
            label(282, 87, '氧化产物', blue, 13)
          : t(180, 81, '显著向右反应', edge, 13)) +
        proof(show, '区分氧化剂、还原剂和氧化产物', '在题给条件下，氧化性 Fe³⁺ ＞ I₂')
      )
    }
  )

  read(
    'CB23a',
    '比较固态与熔融态氯化钠的微观结构，判断离子能否自由移动',
    '晶体中的离子只能在平衡位置附近振动，熔融后离子可定向移动导电',
    (show) => {
      const pair = (x, y, plus) =>
        ball(x, y, plus ? 10 : 13, plus ? 'iris' : 'jade') + label(x, y + 5, plus ? '＋' : '−', ink, 13)
      return (
        face(17, 19, 144, 96, 'slate', ivory) +
        face(200, 19, 144, 96, 'slate', ice) +
        rep(12, (k) => {
          const i = k % 4,
            j = Math.floor(k / 4),
            plus = (i + j) % 2
          return (
            pair(44 + i * 30, 37 + j * 30, plus) +
            pair(225 + i * 31 + 5 * cos(7 * k), 40 + j * 28 + 5 * sin(k), [1, 3, 4, 6, 9, 10].includes(k))
          )
        }) +
        (show
          ? arrow(166, 81, 196, 81, brick) +
            label(181, 58, 'Δ', brick, 14) +
            arrow(267, 12, 317, 12, teal) +
            arrow(268, 122, 218, 122, blue)
          : '') +
        t(89, 143, show ? '晶体 · 位置固定' : 'NaCl 晶体', ink, 14) +
        t(273, 143, show ? '熔融 · 离子自由移动' : '熔融 NaCl', blue, 14) +
        proof(show, '能否导电，取决于有没有自由移动的带电粒子', 'NaCl 是电解质，晶体通常不导电，熔融后能导电')
      )
    }
  )
  read(
    'CB23b',
    '两种水溶液混合，检查哪些反应物应写成离子形式',
    '醋酸主要以分子形式存在，钠离子在反应前后不变，写净离子方程式时约去',
    (show) => {
      return (
        vessel(79, 118, 114, 96, 0.74, 'acid', '', false) +
        vessel(272, 118, 112, 96, 0.74, 'water', '', false) +
        t(176, 81, '＋', edge, 21) +
        t(79, 140, '醋酸溶液', brick, 14) +
        t(272, 140, '氢氧化钠溶液', teal, 14) +
        (show
          ? rep(
              2,
              (j) =>
                label(80, 78 + 27 * j, 'CH₃COOH', brick, 14) +
                label(249, 77 + 26 * j, 'Na⁺', edge, 14) +
                l(233, 69 + 26 * j, 265, 75 + 26 * j, brick, 2.5) +
                label(296, 77 + 26 * j, 'OH⁻', blue, 14)
            )
          : t(79, 87, 'CH₃COOH', ink, 16) + t(272, 87, 'NaOH', ink, 16)) +
        proof(show, '写成离子形式后，先约去没有发生变化的粒子', 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O')
      )
    }
  )
  read(
    'CB23c',
    '缓慢加入盐酸并充分搅拌，将碳酸根和氢离子按物质的量配对',
    '每一份氢离子只够把等量碳酸根转为碳酸氢根，还有一半碳酸根没有反应',
    (show) => {
      return (
        dropper(79, 57, 'acid', -20) +
        vessel(80, 144, 93, 66, 0.7, 'water', '', false) +
        label(80, 120, 'CO₃²⁻', teal) +
        label(104, 32, 'H⁺', brick) +
        t(165, 34, show ? '结合 H⁺' : 'H⁺', brick, 14) +
        t(165, 110, show ? '反应后' : 'CO₃²⁻', teal, 14) +
        rep(2, (j) => {
          const x = 197 + j * 78
          return (
            panel(x, 89, 70, 31, show && !j ? 'azure' : 'jade') +
            label(x + 35, 110, show && !j ? 'HCO₃⁻' : '0.50', ink, 14) +
            (!j
              ? panel(x, 13, 70, 31, 'clay') +
                label(x + 35, 34, '0.50', ink, 14) +
                arrow(x + 35, 47, x + 35, 85, brick)
              : '')
          )
        }) +
        t(262, 141, show ? '右侧剩余 0.50 mol' : '单位为 mol', edge, 13) +
        proof(show, '酸慢慢加到碳酸钠中，先看第一步是否完成', '生成 0.50 mol HCO₃⁻，还剩 0.50 mol CO₃²⁻')
      )
    }
  )
  read(
    'CB23d',
    '无色、澄清、酸性分别给出了什么限制，逐一核对各组离子',
    '钡离子与硫酸根会沉淀，碳酸根会与酸反应，第三组离子可大量共存',
    (show) => {
      const groups = ['Ba²⁺ + SO₄²⁻', 'CO₃²⁻ + H⁺', 'Na⁺、K⁺、NO₃⁻']
      return (
        well(49, 123, 'acid') +
        label(49, 88, 'H⁺', brick) +
        t(49, 144, '澄清无色', edge, 13) +
        rep(3, (j) => {
          const y = 15 + 45 * j
          return (
            chip(99, y, 246, 40, !show ? ivory : j === 2 ? fog : warm) +
            t(111, y + 25, groups[j], ink, 14, 'start') +
            (show ? t(330, y + 24, ['沉淀', '与酸反应', '可共存'][j], j === 2 ? teal : brick, 13, 'end') : '')
          )
        }) +
        proof(show, '把题干里的 H⁺ 加入每组选项一起检查', '无明显反应的一组，才可能大量共存')
      )
    }
  )
  function testTrace(first, second, step1, step2, show) {
    return rep(3, (j) => {
      const x = 43 + j * 135
      return (
        tube(x, 120, 'water', 97, 42, 0.36 + 0.13 * j, j === 2 ? ppt(0.72) : '') +
        t(x, 142, j === 0 ? '样品' : j === 1 ? '无沉淀' : '白色沉淀', ink, 13) +
        (j
          ? sign(
              x - 104,
              61,
              x - 31,
              j === 1 ? first : second,
              show ? (j === 1 ? step1 : step2) : '',
              j === 1 ? brick : teal
            )
          : '')
      )
    })
  }
  read(
    'CB23e',
    '先加稀盐酸无沉淀，再加氯化钡溶液后产生白色沉淀',
    '先排除银离子的干扰，第二步的白色沉淀是硫酸钡，可推知原液含硫酸根',
    (show) => {
      return (
        testTrace('稀盐酸', 'BaCl₂', '排除 Ag⁺', 'BaSO₄', show) +
        proof(show, '先加的盐酸排除了哪一种干扰？', '已排除 Ag⁺ 干扰，BaSO₄ 白色沉淀说明有 SO₄²⁻')
      )
    }
  )
  read(
    'CB23f',
    '检验氯离子时，比较两种酸分别会带入什么粒子',
    '稀盐酸本身带入氯离子，即便原样不含氯离子，加入硝酸银也能产生沉淀',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 48 + j * 68
          return (
            vial(51, y + 23, j ? '稀硝酸' : '盐酸', 'acid', 69, 60, j ? 'azure' : 'clay') +
            sign(99, y, 185, '酸化', show ? (j ? '带入 NO₃⁻' : '带入 Cl⁻') : '', j ? teal : brick) +
            tube(209, y + 23, 'water', 56, 26, 0.58) +
            sign(234, y, 301, 'AgNO₃', '', blue) +
            tube(325, y + 23, 'water', 56, 30, 0.62, show && !j ? g(0, 0, ppt(1), 0, 0.67) : '') +
            (show && j ? label(325, y + 9, '?', edge) : '')
          )
        }) + proof(show, '哪一种试剂会让检验结果不再可靠？', '盐酸引入 Cl⁻，可能让不含 Cl⁻ 的样品也出现沉淀')
      )
    }
  )

  const co2 = (x, y, a = 0) =>
    g(x, y, ball(-15, 0, 9, 'clay') + ball(0, 0, 9, 'slate') + ball(15, 0, 9, 'clay'), a)
  read(
    'CB24b',
    '过氧化钠吸收二氧化碳，求反应释放的氧气量',
    '方程式中过氧化钠与氧气的计量数为二比一，零点四摩尔过氧化钠可放出零点二摩尔氧气',
    (show) => {
      return (
        pad(10, 8, 340, 135) +
        co2(47, 42, -13) +
        co2(47, 86, 23) +
        t(49, 129, 'CO₂ 足量', ink, 13) +
        arrow(81, 65, 121, 65, edge) +
        vial(177, 108, 'Na₂O₂', '#fff1a2', 82, 91, 'ochre') +
        t(178, 129, '0.40 mol', ink, 14) +
        arrow(230, 65, 274, 65, edge) +
        (show
          ? twin(309, 62, 'O', 14, 17) + t(308, 129, '0.20 mol', teal, 14) + label(247, 41, '2∶1', edge, 15)
          : t(307, 71, 'O₂', edge, 19) + t(306, 129, '? mol', ink, 14)) +
        proof(show, '每消耗两份 Na₂O₂，能放出几份 O₂？', '2Na₂O₂ + 2CO₂ → 2Na₂CO₃ + O₂')
      )
    }
  )
  read(
    'CB24c',
    '碳酸钠和碳酸氢钠各零点一摩尔，分别加入足量盐酸',
    '每个化学式含一个碳原子，碳全部变为二氧化碳，两者产气量相同',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + j * 69
          return (
            vial(54, y + 29, j ? 'NaHCO₃' : 'Na₂CO₃', '#e9ece5', 86, 62, 'slate') +
            t(138, y + 7, '0.10 mol', ink, 14) +
            sign(177, y + 3, 261, show ? (j ? '1 份 H⁺' : '2 份 H⁺') : '足量盐酸', '', blue) +
            (show ? co2(305, y - 8) + t(305, y + 24, '0.10 mol', teal, 13) : t(301, y + 7, 'CO₂ ?', edge, 15))
          )
        }) + proof(show, '分别追踪两种盐中碳元素的去向', 'CO₂ 之比为 1∶1，消耗的 H⁺ 之比为 2∶1')
      )
    }
  )
  read(
    'CB24d',
    '一份未知盐进行焰色试验，观察到明亮黄色，判断所能得到的信息',
    '黄色只能提示钠元素可能存在，不能确定阴离子种类，也不能排除钾元素',
    (show) => {
      return (
        face(9, 8, 148, 136, 'slate', '#1b3d4e') +
        rep(5, (i) => r(36 + i * 21, 31 + ((i * 13) % 20), 2.5, 3, sun)) +
        strip(65, 108, 36, 21) +
        strip(41, 128, 85, 9) +
        tint(0.15, o(83, 76, 47, sun)) +
        flame(83, 107, 2.7).replaceAll(islandInk.orange, '#ffc027').replaceAll(sun, '#fff085') +
        l(83, 71, 134, 49, white, 2) +
        o(82, 71, 5, 'none', white, 2) +
        strip(129, 41, 23, 10, 'sand') +
        t(253, 44, '焰色显黄色', ink, 16) +
        (show
          ? face(176, 56, 159, 27, 'slate', '#192e40') +
            r(280, 58, 3, 23, sun) +
            r(285, 58, 2, 23, honey) +
            t(254, 109, '钠的特征黄光示意', brick, 14) +
            t(255, 135, '还应排除污染', edge, 13)
          : t(254, 89, '未知盐样品', edge, 14)) +
        proof(show, '仅靠这次观察，能确定盐的组成吗？', '可能有钠，不能确定阴离子的种类，也不能排除钾')
      )
    }
  )
  read(
    'CB24e',
    '一个四氧化三铁化学式单位中有三个铁原子、四个氧原子',
    '四个氧合计为负八价，对应一个二价铁和两个三价铁，每摩尔含两摩尔三价铁',
    (show) => {
      return (
        face(14, 10, 331, 129, 'slate', ivory) +
        rep(3, (j) =>
          node(105 + 72 * j, 44, show ? (j ? 'Fe³⁺' : 'Fe²⁺') : 'Fe', 24, j && show ? 'ochre' : 'slate')
        ) +
        rep(4, (j) => node(68 + 73 * j, 105, show ? '−2' : 'O', 21, 'clay')) +
        (show ? label(303, 50, '合计 +8', teal, 13) : t(298, 48, 'Fe₃O₄', ink, 14)) +
        proof(show, '只表示原子个数，不表示晶体结构', '每 1 mol Fe₃O₄ 酸溶给出 2 mol Fe³⁺')
      )
    }
  )
  read(
    'CB24f',
    '零点一摩尔铜与过量氯化铁反应，铜失去的电子由三价铁离子接收',
    '每个铜原子失去两个电子，恰好被两个三价铁离子接收，消耗零点二摩尔铁离子',
    (show) => {
      return (
        transfer(
          40,
          'Cu',
          show ? '2Fe³⁺' : 'Fe³⁺',
          'Cu²⁺',
          show ? '2Fe²⁺' : 'Fe²⁺',
          show,
          '失 2e⁻',
          '共得 2e⁻'
        ) +
        (show
          ? rep(2, (j) => charge(133 + 46 * j, 75, true) + arrow(152 + 46 * j, 62, 152 + 46 * j, 89, brick)) +
            t(284, 81, '每个得 1e⁻', teal, 13)
          : label(177, 78, 'Cu 共 0.10 mol', ink, 14)) +
        proof(show, '分开看铜和铁的去向，按电子守恒补齐系数', '1 份 Cu 对应 2 份 Fe³⁺，消耗 0.20 mol Fe³⁺')
      )
    }
  )
  read(
    'CB24g',
    '十克铁铜混合样品与过量稀盐酸反应，收集到零点一摩尔氢气',
    '只有铁放出氢气，每一摩尔铁放出一摩尔氢气，铁的质量为五点六克，占百分之五十六',
    (show) => {
      return (
        balance(76, 124, '10.0 g', '#819592', 22) +
        rep(6, (i) => r(52 + i * 9, 68 + ((i * 3) % 12), 7, 5, '#b56942')) +
        label(77, 44, 'Fe、Cu', ink, 15) +
        sign(143, 93, 211, '稀盐酸', '足量', brick) +
        vessel(
          269,
          131,
          92,
          91,
          0.67,
          show ? 'ferrous' : 'water',
          bubbles(51, 72, 7) + (show ? sediment(13, 88, 60, 12, '#ba643b') : '')
        ) +
        t(267, 24, '0.10 mol H₂', ink, 14) +
        (show ? label(267, 105, '剩余 Cu', rust, 13) : '') +
        proof(show, '从气体的量反推参与反应的金属质量', 'Fe 为 0.10 mol，质量分数为 5.6 ÷ 10.0 = 56%')
      )
    }
  )
  read(
    'CB24h',
    '向一摩尔铝离子的溶液中加入三点五摩尔氢氧根，求剩余沉淀的量',
    '加入三摩尔氢氧根时沉淀最多，之后每加一摩尔氢氧根溶解一摩尔沉淀',
    (show) => {
      const x = (n) => 54 + n * 64,
        y = (n) => 122 - n * 77
      return (
        plot(54, 122, 272, 84, '', 'n [Al(OH)₃] / mol') +
        t(42, 139, '0', edge, 13) +
        t(141, 142, 'n (OH⁻) / mol', edge, 13) +
        t(41, 50, '1', edge, 13) +
        (show
          ? l(x(0), y(0), x(3), y(1), teal, 3.4) +
            l(x(3), y(1), x(4), y(0), brick, 3.4) +
            measure(x(3), y(1), x(3), 122) +
            measure(54, y(0.5), x(3.5), y(0.5)) +
            dot(x(3.5), y(0.5), 4, brick) +
            label(32, y(0.5) + 5, '0.5', brick, 13) +
            t(x(3), 142, '3', edge, 13) +
            t(x(4) + 5, 141, '4', edge, 13) +
            label(x(3.5) + 16, 68, '3.5', brick, 13)
          : t(159, 73, 'Al³⁺ 起始为 1 mol', ink, 14) + label(x(3.5), 38, '3.5 mol', brick, 14)) +
        dash(x(3.5), show ? y(0.5) : 45, x(3.5), 122, brick, 1.6) +
        proof(show, '横轴表示累计加入的 OH⁻，纵轴表示沉淀', '先生成 1 mol，再溶解 0.5 mol，剩 0.5 mol')
      )
    }
  )
})()
;(() => {
  guideSteps(
    'CB24a',
    '模拟，少量钠在足量稀硫酸铜溶液表面反应，判断产生的固体',
    '钠与水反应，生成的氢氧根和铜离子结合为蓝色氢氧化铜沉淀。',
    (done) => {
      const { bench, vessel, bubbles, sediment } = inkLab
      const {
        ball,
        tag,
        layer,
        dash,
        sub,
        t,
        edge,
        ink,
        blue,
        teal,
        label,
        gray,
        arrow,
        l,
        p,
        o,
        white,
        warm,
      } = islandInk
      return (
        bench(142, 224, 68) +
        vessel(
          180,
          142,
          159,
          106,
          0.66,
          'cu',
          layer(
            'surface',
            (done ? '' : ball(51, 35, 7, 'slate')) +
              bubbles(33, 45, 4, blue) +
              bubbles(58, 33, 4, blue) +
              bubbles(75, 42, 5, blue)
          ) + (done ? sediment(3, 103, 153, 14, '#346ba8', '#174791') : '')
        ) +
        (done
          ? t(180, 112, 'Cu²⁺ + 2OH⁻', ink, 14, 'middle', 650) + arrow(180, 115, 180, 129, teal, 2, 6)
          : t(180, 112, '稀 CuSO₄ 溶液', ink, 14, 'middle', 650)) +
        t(92, 21, done ? 'Na 先与水反应' : '少量 Na', ink, 13) +
        p('M143 18H158L154 60', edge, 1.5) +
        tag(279, 20, '模拟现象', teal, 13, 79, '#d9f3e9') +
        p('M184 58L210 42H266', blue, 1.4) +
        sub(291, 46, done ? 'H₂' : '气泡', blue) +
        (done
          ? t(305, 104, 'Cu(OH)₂', blue, 13) + p('M236 135L282 113H329', ink, 1.3)
          : t(309, 106, '固体？', ink, 14) +
            dash(240, 121, 319, 121, edge, 1.4) +
            o(235, 121, 3.5, white, edge, 1.5))
      )
    },
    162
  )
})()
