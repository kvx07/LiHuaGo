'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    pal,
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
    path,
    xy,
    ball,
    panel,
  } = islandInk

  const { face } = benchInk
  const { vessel, tube, bubbles, strip } = inkLab

  const { round } = Math
  const { read, proof } = studyInk

  const { node, vial, balance, arrowNote, fraction, sign } = guideChem
  const { bond, species } = inkBonds

  // Orthographic projection of four length-60 radii with pairwise
  // dot product -1200 (pitch 19°, roll -14°), rounded to 0.1 unit.
  function methane(x, y, k = 1, show = false) {
    const h = [
      [-13.7, -55, 19.5],
      [55.4, -0.2, -23],
      [-2.5, 38.7, 45.8],
      [-39.2, 16.6, -42.3],
    ]
    return g(
      x,
      y,
      (show
        ? p('M55.4 -.2L-2.5 38.7L-39.2 16.6Z', teal, 1.8, '#c7e8d7') +
          rep(3, (j) => dash(-13.7, -55, h[j + 1][0], h[j + 1][1], gray, 1.4))
        : '') +
        rep(4, (j) => {
          const [u, v, z] = h[j]
          return z < 0 ? dash(0, 0, u, v, gray, 3.4, '5 3') : p(`M0 0 L${u - 5} ${v} h10Z`, ink, 1.5, ink)
        }) +
        ball(0, 0, 14, 'slate') +
        rep(4, (j) => {
          const [u, v, z] = h[j]
          return ball(u, v, 10 + z / 16, 'jade')
        }),
      0,
      k
    )
  }
  function ethylene(x, y, k = 1) {
    return g(
      x,
      y,
      bond(-22, 0, 22, 0, 2, ink, 6, 3) +
        rep(2, (j) => {
          const s = j ? 1 : -1
          return (
            rep(
              2,
              (b) => l(22 * s, 0, 39 * s, b ? 29 : -29, edge, 3) + ball(39 * s, b ? 29 : -29, 9, 'jade')
            ) + ball(22 * s, 0, 12, 'slate')
          )
        }),
      0,
      k
    )
  }
  read(
    'CB41a',
    '乙炔、乙烯和甲烷的球棍模型，深色是碳原子，绿色是氢原子',
    '乙炔的两个碳原子和两个氢原子在同一条直线上，乙烯共面而不共线，甲烷为正四面体形',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 61 + j * 119
          return (
            chip(x - 55, 7, 110, 138, show && !j ? fog : ivory) +
            (j === 0
              ? bond(21, 65, 101, 65, 1) +
                bond(43, 65, 79, 65, 3) +
                rep(2, (k) => ball(45 + 32 * k, 65, 10, 'slate') + ball(20 + 82 * k, 65, 7, 'jade')) +
                (show ? dash(9, 65, 112, 65, brick, 2) : '')
              : j === 1
                ? ethylene(x, 64, 1.03)
                : methane(x - 5, 70, 0.81)) +
            t(x, 137, show ? ['共线', '共面', '四面体'][j] : ['HC≡CH', 'H₂C=CH₂', 'CH₄'][j], ink, 14)
          )
        }) +
        proof(show, '深色球是 C，绿色球是 H，判断所有原子能否共线', 'HC≡CH 中每个碳原子的两个成键方向相反')
      )
    }
  )
  const ethylEster = (x, y, show, marked = false) => {
    const c = show ? brick : ink
    return g(
      x,
      y,
      (show ? chip(-48, -71, 119, 99, warm) : '') +
        species(-109, 0, 'CH₃', ink, 18) +
        bond(-83, 0, -46, 0) +
        species(-35, 0, 'C', c, 18) +
        bond(-35, -13, -35, -37, 2, c, 6, 2.1) +
        species(-35, -51, 'O', c, 18) +
        bond(-23, 0, 15, 0, 1, c) +
        species(40, 0, marked ? '¹⁸O' : 'O', c, 18) +
        bond(57, 0, 82, 0) +
        species(112, 0, 'C₂H₅', ink, 18)
    )
  }
  read(
    'CB41b',
    '展开乙酸乙酯的结构简式，观察羰基碳所连的氧还连接了什么',
    '羰基碳连着一个氧，氧的另一端是乙基，组成酯基',
    (show) => {
      return (
        ethylEster(175, 97, show) +
        (show ? label(181, 143, '酯基', brick, 14) : t(276, 43, '观察氧的两侧', edge, 13)) +
        proof(show, '关注 C=O 旁边的另一个氧与谁相连', '单键氧的另一端连乙基，官能团是酯基')
      )
    }
  )
  read(
    'CB41c',
    '分别展开乙醇与二甲醚，比较两者的原子总数和氧的连接位置',
    '分子式同为两个碳六个氢一个氧，连接顺序不同，属于同分异构体',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + j * 65
          return (
            chip(9, y - 28, 343, 58, j ? ivory : ice) +
            rep(3, (i) => {
              const x = 55 + i * 74,
                oxygen = i === (j ? 1 : 2)
              return (
                (i ? bond(x - 50, y, x - 25, y) : '') +
                (oxygen ? ball(x, y, 20, 'clay') : '') +
                species(x, y, (j ? ['CH₃', 'O', 'CH₃'] : ['CH₃', 'CH₂', 'OH'])[i], ink, 15)
              )
            }) +
            (show ? t(287, y + 5, 'C₂H₆O', teal, 16) : t(287, y + 5, j ? '二甲醚' : '乙醇', edge, 14))
          )
        }) + proof(show, '先数原子，再看氧连着哪些原子', '分子式相同，连接方式不同，互为同分异构体')
      )
    }
  )
  read(
    'CB42a',
    '乙烯与水生成乙醇，追踪碳碳键和水中各原子的去向',
    '双键变单键，两端各连入一个新基团，分别是氢和羟基，属于加成反应',
    (show) => {
      return (
        species(79, 41, 'H₂C', ink, 18) +
        bond(101, 41, 153, 41, 2, teal, 6, 2.6) +
        species(177, 41, 'CH₂', ink, 18) +
        t(221, 47, '+', edge, 16) +
        species(278, 41, 'H—OH', brick, 17) +
        arrow(128, 55, 128, 93, edge) +
        label(184, 77, '适当条件', edge, 13) +
        (show
          ? species(76, 103, 'H₂C', ink, 18) +
            bond(101, 103, 153, 103, 1, teal, 5, 3) +
            species(179, 103, 'CH₂', ink, 18) +
            bond(87, 114, 87, 129, 1, brick) +
            species(87, 140, 'H', brick, 16) +
            bond(168, 114, 168, 129, 1, brick) +
            species(175, 140, 'OH', brick, 16)
          : species(132, 117, 'CH₃CH₂OH', ink, 17)) +
        proof(show, '看双键变化前后，每个碳原子新连了什么', '乙烯的双键变为单键，两端分别加上 H 和 OH')
      )
    }
  )
  read(
    'CB42b',
    '两分子乙醇与钠发生反应，只追踪两个羟基上的氢原子',
    '每个乙醇分子只提供一个羟基氢，两份乙醇生成一份氢气',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 41 + 70 * j
          return (
            species(49, y, 'C₂H₅', ink, 17) +
            bond(78, y, 103, y) +
            species(115, y, 'O', ink, 17) +
            bond(129, y, 154, y) +
            node(172, y, 'H', 16, 'jade') +
            (show ? arrow(194, y, 255, 72 + 9 * j, teal) : '')
          )
        }) +
        (show
          ? ball(284, 77, 16, 'jade') + ball(312, 77, 16, 'jade') + t(301, 123, '0.10 mol H₂', teal, 13)
          : t(281, 81, '0.20 mol 乙醇', ink, 14)) +
        proof(show, '每个乙醇分子里有几个能与钠反应的氢？', '两个羟基氢生成一个 H₂，0.20 ÷ 2 = 0.10 mol')
      )
    }
  )
  read(
    'CB42c',
    '乙酸与羟基氧被标记的乙醇酯化，忽略氧交换，追踪氧十八',
    '醇的碳氧键保留，标记氧仍连着乙基，成为酯中单键氧',
    (show) => {
      return (
        t(179, 28, 'CH₃COOH + H—¹⁸O—C₂H₅', ink, 16) +
        l(190, 34, 281, 34, brick, 2.5) +
        (show
          ? ethylEster(176, 124, true, true) + label(289, 77, '另生成水', edge, 13)
          : arrowNote(92, 84, 259, '酯化', teal) + t(178, 131, '乙酸乙酯 + 水', edge, 15)) +
        proof(show, '忽略氧交换，沿乙醇中的 C—O 键追踪标记', '乙醇失去羟基氢，¹⁸O 仍连着乙基')
      )
    }
  )
  const sugar = (x, y, k = 1, c = 'ochre', n = 6) =>
    g(
      x,
      y,
      p(path((i) => xy(0, 0, 18, (360 * i) / n - 90), 0, n, n) + 'Z', edge, 2, pal(c)[3]) + ball(0, 0, 6, c),
      0,
      k
    )
  read(
    'CB43a',
    '每个图形代表一个单糖单元，比较葡萄糖、蔗糖和淀粉的水解能力',
    '葡萄糖是单糖，不能再水解为更简单的糖，蔗糖和淀粉可以水解',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 58 + j * 122
          return (
            chip(x - 51, 10, 102, 130, show && !j ? fog : ivory) +
            t(x, 35, ['葡萄糖', '蔗糖', '淀粉'][j], edge, 14) +
            (j === 0
              ? sugar(x, 77)
              : j === 1
                ? l(x - 19, 77, x + 20, 77, ink, 3) +
                  sugar(x - 20, 77, 0.87) +
                  sugar(x + 20, 77, 0.87, 'jade', 5)
                : l(x - 45, 77, x + 45, 77, edge, 2.7) + rep(4, (k) => sugar(x - 34 + 22 * k, 77, 0.54))) +
            (show ? t(x, 122, ['单糖', '二糖', '多糖'][j], teal, 13) : '')
          )
        }) +
        proof(
          show,
          '一个图形代表一个单糖单元，只示意连接关系',
          '葡萄糖只有一个单糖单元，不能水解成更简单的糖'
        )
      )
    }
  )
  read(
    'CB43b',
    '每个乙烯分子形成聚乙烯链上的一个重复单元，估算重复次数',
    '忽略端基，平均相对分子质量除以链节的相对质量，就是平均聚合度',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 20 + 108 * j
          return (
            chip(x, 40, 104, 58, j === 1 ? fog : ivory) +
            bond(x - 4, 69, x + 12, 69) +
            species(x + 28, 69, 'CH₂', ink, 14) +
            bond(x + 45, 69, x + 59, 69) +
            species(x + 76, 69, 'CH₂', ink, 14) +
            bond(x + 92, 69, x + 108, 69)
          )
        }) +
        p('M128 38v-8h104v8', teal, 2) +
        label(180, 21, '一个链节 · 28', teal, 13) +
        t(179, 130, show ? '28 000 ÷ 28 = 1 000' : '平均相对分子质量 28 000', ink, 15) +
        proof(
          show,
          '忽略端基，链的一部分如图，平均有多少个链节？',
          '加聚时没有小分子脱出，平均聚合度约为 1 000'
        )
      )
    }
  )
  read(
    'CB44a',
    '从侧面看甲烷正四面体模型，比较中心碳与三个氢所确定平面的位置',
    '三个氢构成四面体的一个面，碳位于内部，转动模型也不会使碳落在该面上',
    (show) => {
      return (
        methane(101, 86, 1.15, show) +
        (show
          ? arrow(245, 39, 122, 85, edge) +
            label(264, 38, '中心 C', ink, 14) +
            arrow(226, 112, 123, 103, teal) +
            t(264, 139, '三点确定的面', teal, 13)
          : t(254, 69, '任取三个 H', ink, 15) + t(254, 109, '它们与 C 共面吗？', edge, 14)) +
        proof(show, '四个绿色球是 H，深色球是 C', 'C 在四面体内部，与任意三个 H 都不共面')
      )
    }
  )
  read(
    'CB44b',
    '乙醇、乙酸或二者的混合物与碳酸氢钠作用，确认有二氧化碳产生',
    '乙酸能与碳酸氢钠反应放出二氧化碳，乙醇即使同时存在也不会妨碍这个现象',
    (show) => {
      return (
        vial(52, 123, '样品', 'water', 71, 86) +
        sign(100, 75, 201, 'NaHCO₃', '', blue) +
        tube(239, 128, 'water', 95, 42, 0.68, bubbles(0, -15, 8)) +
        label(239, 22, 'CO₂', teal, 15) +
        (show ? label(303, 64, '有乙酸', teal) + label(310, 103, '乙醇？', edge, 14) : '') +
        proof(show, '阳性现象能确定什么，能排除什么？', '有乙酸，还无法判断样品中是否也有乙醇')
      )
    }
  )

  const tally = (x, y, n, c) => rep(n, (j) => ball(x + j * 16, y, 7, c))
  read(
    'CB51a',
    '乙烯水合得到乙醇，按反应式追踪碳、氢、氧原子的去向，实际分离产率为百分之七十五',
    '反应式中两种反应物的全部原子都进入目标产物，原子利用率百分之百，与实际分离产率不同',
    (show) => {
      return (
        face(13, 10, 121, 136, 'slate', ivory) +
        face(207, 10, 139, 136, 'slate', show ? fog : ivory) +
        t(72, 36, 'C₂H₄ + H₂O', ink, 15) +
        t(274, 36, 'C₂H₅OH', ink, 15) +
        arrow(142, 79, 199, 79, edge) +
        rep(2, (j) => {
          const x = 34 + j * 201
          return !j || show
            ? tally(x, 64, 2, 'slate') + tally(x, 92, 6, 'jade') + tally(x, 120, 1, 'clay')
            : t(277, 86, '各有几个原子？', edge, 13)
        }) +
        proof(show, '实际分离产率为 75%，原子利用率呢？', '2 个碳、6 个氢、1 个氧都进了乙醇，原子利用率 100%')
      )
    }
  )
  const tank = (x, y, name, c = 'jade') =>
    g(
      x,
      y,
      strip(-19, -44, 10, 88) +
        strip(9, -44, 10, 88) +
        panel(-35, -33, 70, 66, c) +
        strip(-40, -37, 80, 8, 'slate') +
        strip(-40, 29, 80, 8, 'slate') +
        label(0, 5, name, ink, 14)
    )
  read(
    'CB51b',
    '每小时反应器入口物料中该元素共一百二十千克，其中三十五千克来自回流',
    '新料和回流在入口汇合，新料每小时只需提供八十五千克该元素',
    (show) => {
      return (
        arrow(17, 66, 157, 66, teal) +
        label(65, 52, '新料', teal, 14) +
        t(55, 90, show ? '85 kg/h' : '？', ink, 14) +
        tank(202, 66, '反应器') +
        arrow(240, 66, 342, 66, edge) +
        p('M280 66V130H107V82', blue, 2.45) +
        arrow(107, 91, 107, 66, blue, 2.45) +
        dot(107, 66, 4, teal) +
        dot(280, 66, 4, blue) +
        label(126, 26, '入口 120 kg/h', edge, 13) +
        l(131, 35, 131, 61, edge, 1.4) +
        label(203, 132, '回流 35 kg/h', blue, 13) +
        proof(show, '追踪同一种元素，入口流量来自哪两股物料？', '入口量 = 新料量 + 回流量，新料为 85 kg/h')
      )
    }
  )
  read(
    'CB52a',
    '玻璃纤维分布在树脂基体中，根据两种材料的组合作出判断',
    '玻璃纤维增强树脂基体，两种材料各自发挥作用，玻璃钢属于复合材料',
    (show) => {
      return (
        p('M30 53l53 -29h148l-53 29z', edge, 1.8, '#b2e3dc') +
        p('M30 53h148v76h-148Z', ink, 2, '#72bbaf') +
        p('M178 53l53 -29v76l-53 29Z', edge, 1.6, '#389284') +
        rep(3, (j) =>
          rep(5, (k) => {
            const x = 48 + 28 * k,
              y = 68 + j * 22
            return l(x, y, x + 53, y - 29, '#c5e7e6', 3.9) + o(x, y, 6, ice, edge, 1.25) + dot(x, y, 2, white)
          })
        ) +
        arrow(255, 49, 172, 66, edge, 1.8) +
        t(291, 46, '玻璃纤维', ink, 14) +
        arrow(257, 110, 203, 98, teal, 1.8) +
        t(297, 116, '有机树脂', ink, 14) +
        (show ? label(296, 69, '增强体', brick, 13) + label(299, 139, '基体', teal, 13) : '') +
        proof(show, '玻璃钢的局部剖面示意，按整体构成分类', '纤维增强树脂，玻璃钢属于复合材料')
      )
    }
  )
  read(
    'CB52b',
    '检测样本称量为零点五克，其中目标物质量为一百毫克',
    '总质量换成五百毫克，目标物质量占五分之一，即百分之二十',
    (show) => {
      return (
        balance(79, 123, show ? '500 mg' : '0.50 g', '#ffe598', 24) +
        label(78, 35, '样品总质量', edge, 14) +
        arrow(147, 84, 192, 84, edge) +
        t(271, 38, '目标物 100 mg', ink, 15) +
        (show
          ? rep(5, (j) => panel(199 + j * 30, 59, 28, 50, j ? 'slate' : 'ochre')) +
            t(273, 135, '每格 100 mg', teal, 13)
          : fraction(274, 92, '100 mg', '0.50 g', 86, teal)) +
        proof(show, '分子分母要用相同的质量单位', '样本为 500 mg，100 ÷ 500 × 100% = 20%')
      )
    }
  )
  const bars = (y, ratio, name, show) => {
    return (
      t(52, y + 5, name, ink, 14) +
      face(100, y - 14, 240, 28, 'slate', ivory) +
      (show || ratio === 1
        ? r(104, y - 10, 232 * ratio, 20, '#78d3b9') +
          label(180, y + 5, Math.round(ratio * 100) + '%', ink, 13)
        : t(211, y + 6, '?', edge, 16))
    )
  }
  read(
    'CB53a',
    '氮气每轮消耗本轮入口氮气的百分之二十，计算两轮后尚未反应的比例',
    '第一轮余百分之八十，第二轮余百分之六十四，累计消耗百分之三十六',
    (show) => {
      return (
        t(213, 19, '未反应的 N₂ 占初始量的比例', edge, 13) +
        bars(43, 1, '起始', show) +
        bars(87, 0.8, '一轮后', show) +
        bars(131, 0.64, '两轮后', show) +
        proof(show, '每一轮都只转化该轮入口氮气的 20%', '还剩 80% × 80% = 64%，累计转化 36%')
      )
    }
  )
  read(
    'CB53b',
    '原料含可利用的硫原子二摩尔，制酸过程总利用率百分之九十',
    '硫原子和硫酸分子的个数为一比一，利用一点八摩尔硫原子就生成一点八摩尔硫酸',
    (show) => {
      return (
        node(55, 70, 'S', 27, 'ochre') +
        t(56, 127, '2.0 mol', ink, 15) +
        sign(99, 70, 222, '总利用率 90%', show ? '保留 1.8 mol S' : '追踪硫原子') +
        vial(288, 116, 'H₂SO₄', 'acid', 93, 102, 'ochre') +
        t(289, 140, show ? '1.8 mol' : '? mol', teal, 14) +
        proof(show, '一个硫酸分子中有几个硫原子？', '每个 H₂SO₄ 含 1 个 S，2.0 × 90% = 1.8 mol')
      )
    }
  )
  const alk = (x, y, n, db = false) => {
    const carbon = (j) => [x + 28 * j, y + (j % 2 ? 8 : -8)]
    return (
      rep(n - 1, (j) =>
        bond(...carbon(j), ...carbon(j + 1), j === 0 && db ? 2 : 1, j === 0 && db ? brick : ink, 7, 2.5)
      ) + rep(n, (j) => ball(...carbon(j), 8, 'slate'))
    )
  }
  read(
    'CB53c',
    '一条长碳链变为较短的烷烃和烯烃，观察碳碳键有何变化',
    '原有碳碳键断开，产物之一含有碳碳双键，属于裂化',
    (show) => {
      return (
        alk(81, 28, 8) +
        arrow(179, 51, 179, 73, edge) +
        alk(49, 98, 4) +
        t(179, 104, '+', edge, 17) +
        alk(218, 98, 4, true) +
        t(88, 142, '烷烃', teal, 14) +
        t(260, 142, '烯烃', brick, 14) +
        (show ? dash(179, 9, 179, 46, brick, 2.6) + label(235, 64, '断开', brick, 13) : '') +
        proof(show, '只画碳骨架，省略氢原子。以一条八碳链为例', '有碳碳键断裂并生成烯烃，属于裂化')
      )
    }
  )
  read(
    'CB53d',
    '海水提镁时，第二步只能从上一步得到的沉淀中回收镁',
    '两步分别保留百分之九十和百分之八十，最终得到初始镁量的百分之七十二',
    (show) => {
      return (
        bars(30, 1, '海水', show) +
        bars(80, 0.9, '沉淀', show) +
        bars(131, 0.72, '回收', show) +
        label(59, 60, '× 90%', blue, 13) +
        label(58, 111, '× 80%', blue, 13) +
        proof(show, '条形表示保留下来的镁占最初总量的比例', '总回收率为 90% × 80% = 72%')
      )
    }
  )
  read(
    'CB54a',
    '二氧化硫转为二水硫酸钙，每个硫原子对应一个石膏化学式单位',
    '六十四千克二氧化硫是一千摩尔，生成等物质的量的石膏，质量为一百七十二千克',
    (show) => {
      return (
        g(66, 51, ball(0, -7, 16, 'ochre') + ball(-21, 9, 13, 'clay') + ball(21, 9, 13, 'clay')) +
        t(67, 97, '64 kg SO₂', ink, 15) +
        t(68, 126, '64 g/mol', edge, 13) +
        arrowNote(117, 67, 211, 'n 比 1∶1', teal) +
        (show ? label(162, 94, '1 kmol', teal) : '') +
        rep(3, (i) =>
          g(
            249 + i * 26,
            72,
            p('M0 0l-7 -32l8 -14l10 12l-1 34Z', gray, 1.5, ivory) + l(3, -31, 5, -2, light, 4),
            i * 14 - 6
          )
        ) +
        t(279, 97, 'CaSO₄·2H₂O', ink, 14) +
        t(279, 126, '172 g/mol', edge, 13) +
        proof(show, '硫原子守恒，比较气体与石膏的物质的量', '石膏为 1 kmol，理论质量是 172 kg')
      )
    }
  )
  read(
    'CB54b',
    '同一批废水加水至四倍体积，追踪污染物的浓度和总质量',
    '每升水中污染物质量变为原来的四分之一，但总质量没有改变，去除率为零',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 71 + 215 * j
          return (
            vessel(
              x,
              127,
              114,
              112,
              j ? 0.856 : 0.214,
              'water',
              !j || show
                ? rep(8, (i) =>
                    ball(
                      18 + 23 * (i % 4) + (j ? Math.floor(i / 4) * 8 : 0),
                      j ? 33 + ((i * 39) % 71) : 104 - 10 * Math.floor(i / 4),
                      4.7,
                      'ochre'
                    )
                  )
                : '',
              false
            ) +
            (j && !show ? label(x, 82, '污染物 ? g', ink, 14) : '') +
            t(x, 146, !j || show ? '污染物 200 g' : '总体积 4V', ink, 13)
          )
        }) +
        sign(138, 78, 218, '加水', '不反应', blue) +
        proof(show, '污染物的去除率要用总质量来算', '体积变为 4 倍，浓度降到 1/4，去除率是 0')
      )
    }
  )
  read(
    'CB55a',
    '零点二五千克的样品含目标物四毫克，与每千克二十毫克的限值比较',
    '四毫克除以零点二五千克是每千克十六毫克，低于给定限值',
    (show) => {
      return (
        rep(show ? 4 : 1, (i) => {
          const x = 53 + i * 83
          return (
            panel(x - 33, 18, 67, 48, i ? 'slate' : 'ochre') +
            label(x, 46, '4 mg', ink, 14) +
            t(x, 88, '0.25 kg', edge, 13)
          )
        }) +
        (show
          ? brace(19, 105, 335, '相同含量的 1 kg 样品共 16 mg', teal)
          : fraction(167, 47, '4 mg', '0.25 kg', 84) +
            label(280, 52, '20 mg/kg', ink, 14) +
            t(263, 127, '题给限值', edge, 13)) +
        proof(show, '换算成每千克样品中含有多少毫克目标物', '16 mg/kg 小于 20 mg/kg，仅此项目低于限值')
      )
    }
  )
})()
