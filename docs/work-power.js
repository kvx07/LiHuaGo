'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    pine,
    teal,
    fog,
    ice,
    blue,
    sea,
    brick,
    rust,
    warm,
    rep,
    p,
    l,
    g,
    crisp,
    tint,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    chip,
    arrow,
    ball,
    panel,
    split,
  } = islandInk

  const { beaker, vessel, bubbles, bench, strip, clamp, salt, daniell, clear } = inkLab
  const power = (a, b, show = false, y = 26) =>
    p(`M${a} 48V${y}H${b}V48`, ink, 4) +
    p(`M${a} 48V${y - 1}H${b}V48`, light, 1.3) +
    (show ? arrow(a + 25, y, b - 25, y, rust, 2.6, 10) + label((a + b) / 2, y - 7, 'e⁻', brick, 15) : '')
  const post = (x, tone, name, y = 48, h = 81) =>
    strip(x - 16, y, 32, h, tone) + clamp(x, y - 8) + label(x, y + 23, name, ink, 14)
  const sign = (x, positive = false) =>
    tag(x, 49, positive ? '+' : '−', positive ? brick : teal, 16, 23, positive ? warm : fog)
  const massRead = (x, y, val, clr = 'jade', w = 100) =>
    panel(x - w / 2, y - 1, w, 28, clr) +
    chip(x - w / 2 + 5, y + 4, w - 10, 17, ivory) +
    t(x, y + 18, val, ink, 13.5)
  const copper = (x, y, n = 1) => rep(n, (k) => ball(x + 18 * k, y, 8, 'clay'))
  workFigure(
    'C06-2_0',
    '锌片与铜片浸在同一杯稀硫酸中，用金属导线连接。铜片表面产生气泡。',
    (i) => {
      return (
        bench(149, 292, 34) +
        vessel(180, 149, 246, 89, 0.7, 'acid', '', false) +
        power(96, 264, !!i) +
        post(96, 'slate', 'Zn') +
        post(264, 'clay', 'Cu') +
        bubbles(241, 122, 6, sea, 5) +
        bubbles(288, 125, 7, sea, 5) +
        t(166, 137, '稀硫酸', edge, 14) +
        (i === 0
          ? tag(279, 174, '铜片冒泡', blue, 13)
          : sign(48) +
            sign(312, true) +
            arrow(110, 100, 140, 100, teal, 2.4) +
            label(159, 105, 'Zn²⁺', teal) +
            t(94, 182, 'Zn − 2e⁻ = Zn²⁺', pine, 14) +
            (i === 2
              ? arrow(205, 115, 245, 115, rust, 2.4) +
                label(205, 103, 'H⁺', brick) +
                label(302, 90, 'H₂', blue) +
                t(270, 182, '2H⁺ + 2e⁻ = H₂↑', brick, 14)
              : t(270, 182, '电子从导线到达', brick, 14)))
      )
    },
    [
      ['找失电子的一极', '锌原子失去电子，以 $\\ce{Zn^2+}$ 的形式进入溶液。电子沿外电路从锌片到铜片。'],
      ['解释气泡', '铜片传导电子。溶液中的 $\\ce{H+}$ 在铜片表面得到电子，产生氢气。'],
    ],
    200
  )
  workFigure(
    'C06-2_1',
    '盐桥连通硫酸锌、硫酸铜两侧，锌溶解，铜析出。',
    (i) => {
      return (
        daniell(true, 'Cu', 'Cu²⁺', ['test', 'e', 'ion'][i]) +
        (i
          ? rep(2, (j) => {
              const x = j ? 262 : 98
              return tag(x, 113, j ? '消耗' : '增加', j ? blue : teal, 12, 39)
            }) +
            t(93, 176, i === 1 ? 'Zn²⁺ 数量增加' : '阴离子补入', pine, 14) +
            t(270, 176, i === 1 ? 'Cu²⁺ 数量减少' : '阳离子补入', brick, 14)
          : t(92, 175, '锌逐渐溶解', edge, 14) + t(270, 175, '铜逐渐析出', edge, 14))
      )
    },
    [
      ['追踪金属离子', '锌侧生成 $\\ce{Zn^2+}$，铜侧消耗 $\\ce{Cu^2+}$。先分别判断哪一边会多出正电荷。'],
      [
        '补足电荷',
        '锌侧要补入负电荷，盐桥里的阴离子向该侧移动。另一侧相应补入阳离子，两杯溶液都能维持电中性。',
      ],
    ],
    193
  )
  workFigure(
    'C06-2_2',
    '外电路累计通过 0.30 mol 电子，铜沉积在铜片上。求铜片质量变化。',
    (i) => {
      if (!i)
        return (
          power(85, 265, false) +
          beaker(206, 65, 118, 82, 0.67, 'cu', '', false) +
          beaker(36, 65, 118, 82, 0.67, 'water', '', false) +
          salt(126, 114, 234, 51) +
          bench(147, 316, 22) +
          post(85, 'slate', 'Zn') +
          post(265, 'clay', 'Cu') +
          arrow(103, 26, 250, 26, rust, 2.4) +
          label(179, 17, '0.30 mol e⁻', brick) +
          label(299, 134, 'Cu²⁺', blue) +
          arrow(311, 110, 284, 110, teal) +
          t(83, 179, 'M(Cu) = 64 g/mol', ink, 14) +
          massRead(265, 163, '增重 ？', 'ochre', 110)
        )
      return (
        t(78, 31, '溶液中', ink, 14) +
        t(260, 31, '附着在电极上', ink, 14) +
        chip(26, 44, 99, 99, ice) +
        rep(3, (k) => ball(70, 64 + 30 * k, 11, 'azure') + t(99, 69 + 30 * k, '2+', blue, 13)) +
        strip(263, 49, 27, 89, 'clay') +
        rep(3, (k) => {
          const y = 64 + 30 * k
          return (
            arrow(126, y, 234, y, gray, 1.8) +
            rep(2, (n) => dot(163 + n * 20, y, 8, warm) + label(163 + n * 20, y + 4, 'e⁻', brick, 12)) +
            copper(255, y)
          )
        }) +
        tag(180, 31, '得电子', brick, 13, 65) +
        (i === 1
          ? t(71, 172, '1 mol Cu²⁺', blue) + t(178, 172, '2 mol e⁻', brick) + t(274, 172, '1 mol Cu', pine)
          : t(62, 172, '0.15 mol', blue) +
            t(163, 172, '0.30 mol', brick) +
            massRead(276, 155, '+ 9.6 g', 'ochre', 112))
      )
    },
    [
      ['按电子数配对', '一个 $\\ce{Cu^2+}$ 结合两个电子，变成一个铜原子。图中每行表示一组配对。'],
      [
        '从物质的量到质量',
        '析出铜的物质的量等于电子物质的量的一半，即 $0.15\\ \\mathrm{mol}$。乘铜的摩尔质量得 $9.6\\ \\mathrm g$。',
      ],
    ],
    201
  )
  workFigure(
    'C06-2_3',
    '一部分锌通过外电路使铜析出，另一部分锌在本侧与氢离子反应。',
    (i) => {
      return (
        strip(44, 58, 34, 68, 'slate') +
        clamp(61, 50) +
        tag(61, 99, 'Zn', ink, 14, 27) +
        tag(60, 31, i ? '0.100 mol' : '耗锌 6.50 g', ink, 14, 97) +
        p('M78 91H119V51H149 M119 91V143H149', edge, 2) +
        dot(119, 91, 3.3, ink) +
        rep(2, (k) => {
          const y = 51 + 92 * k
          return (
            arrow(144, y, 210, y, k ? teal : rust, 2.5) +
            label(175, y - 12, k ? '本侧' : '外电路', k ? pine : brick, 13)
          )
        }) +
        panel(218, 34, 34, 36, 'clay') +
        copper(224, 42, 2) +
        copper(224, 58, 2) +
        vessel(234, 163, 55, 43, 0.68, 'acid', '', false) +
        strip(224, 110, 11, 41) +
        bubbles(241, 148, 5, sea, 4.4) +
        t(295, 39, '析出铜', brick, 14) +
        t(293, 62, i ? '0.080 mol' : '5.12 g', brick, 14) +
        t(296, 129, '生成 H₂', pine) +
        t(296, 153, i === 2 ? '448 mL' : '体积 ？', pine) +
        (i
          ? label(179, 77, '0.080 mol', brick, 13) +
            (i === 2 ? label(177, 171, '0.020 mol', teal, 13) : label(61, 157, '剩余的锌', teal, 13))
          : '')
      )
    },
    [
      [
        '先扣掉析铜用锌',
        '析出 $0.080\\ \\mathrm{mol}$ 铜需 $0.160\\ \\mathrm{mol}$ 电子，恰由 $0.080\\ \\mathrm{mol}$ 锌提供。',
      ],
      [
        '再看产氢支路',
        '总耗锌减去用于析铜的量，才是直接参与产氢的锌。$0.020\\ \\mathrm{mol}$ 锌产生等物质的量的氢气，标准状况下为 $448\\ \\mathrm{mL}$。',
      ],
    ],
    193
  )
  workFigure(
    'C06-2_4',
    '锌室和石墨室由仅能通过氯离子的隔膜分开，石墨室中铁离子转变为亚铁离子。',
    (i) => {
      return (
        power(83, 277, !!i) +
        beaker(30, 61, 300, 95, 0.73, 'water', '', false) +
        crisp(
          r(182, 87, 146, 63, '#ffe699') +
            r(176, 59, 8, 96, ink) +
            rep(10, (k) => r(177, 62 + k * 9, 6, 6, light))
        ) +
        bench(156, 322, 19) +
        post(83, 'slate', 'Zn') +
        post(277, [ink, '#243e46', '#324955', '#475756', '#718787', '#9ea4a2'], '石墨') +
        label(126, 107, 'Zn²⁺', pine) +
        label(232, 108, 'Fe³⁺', brick) +
        label(232, 142, 'Fe²⁺', edge) +
        arrow(232, 111, 232, 128, blue, 1.7, 6) +
        (i === 2
          ? arrow(210, 120, 147, 120, teal, 3) +
            tag(180, 103, 'Cl⁻', teal, 14, 35) +
            tag(180, 59, '0.080 mol', teal, 14, 92) +
            t(180, 190, '每个 Zn²⁺ 需要两个 Cl⁻', pine)
          : tag(180, 61, '只许 Cl⁻ 通过', ink, 13, 100) +
            (i === 1
              ? t(85, 188, '产生 0.040 mol Zn²⁺', pine, 13.5) +
                t(270, 188, '消耗 0.080 mol Fe³⁺', brick, 13.5)
              : t(180, 188, '已有 0.080 mol Fe³⁺ 被还原', ink)))
      )
    },
    [
      [
        '先配电子',
        '一个 $\\ce{Fe^3+}$ 变为 $\\ce{Fe^2+}$ 需一个电子。共转移 $0.080\\ \\mathrm{mol}$ 电子，锌室生成 $0.040\\ \\mathrm{mol}$ 的 $\\ce{Zn^2+}$。',
      ],
      [
        '隔膜上配电荷',
        '锌室每增加一个二价阳离子，就需要两个一价阴离子补偿。因此有 $0.080\\ \\mathrm{mol}$ 的 $\\ce{Cl-}$ 从石墨室迁入锌室。',
      ],
    ],
    206
  )
  // The symbols below are counting aids, not molecular-radius measurements.
  const ampoule = (x, y, w, h, fill = clear) =>
    panel(x, y, w, h, 'slate') +
    chip(x + 6, y + 6, w - 12, h - 12, fill, 3) +
    crisp(
      rep(4, (n) => r(x + (n % 2 ? w - 6 : 2), y + (n > 1 ? h - 6 : 2), 3, 3, light)) +
        r(x + 8, y + 9, 2, h - 18, white) +
        r(x + 16, y + 8, 32, 2, white)
    ) +
    strip(x + w * 0.4, y - 5, w * 0.2, 7, 'slate')
  const diatom = (x, y, lhs, rhs = lhs, angle = 0) =>
    g(x, y, l(-6, 0, 6, 0, ink, 4) + ball(-6, 0, 6, lhs) + ball(6, 0, 6, rhs), angle)
  const iodine = (x, y, idx, a = 0) =>
    diatom(x, y, idx === 1 ? 'iris' : 'azure', idx === 0 ? 'azure' : 'iris', a)
  fieldFigure(
    'C10-2',
    '达到平衡后，分子还在反应吗？',
    '恒温恒容下考察 $\\ce{H2(g) + I2(g) <=> 2HI(g)}$。每个双球符号代表同一物质的量。起初没有 $\\ce{HI}$，逆反应速率为零。',
    (i) => {
      const consumed = [0, 2, 3, 3][i],
        qty = [5 - consumed, 5 - consumed, 2 * consumed]
      const keys = qty.flatMap((k, type) => Array(k).fill(type))
      return (
        ampoule(14, 27, 187, 148) +
        rep(10, (k) => {
          const z = (k * 7 + i * 3) % 10
          return iodine(
            42 + (z % 5) * 32,
            55 + Math.floor(z / 5) * 79 + (z % 2) * 13,
            keys[k],
            (k * 197 + i * 71) % 174
          )
        }) +
        tag(
          107,
          105,
          ['起始', '正向净反应', '达到平衡', '又过一段时间'][i],
          i > 1 ? pine : ink,
          13.5,
          112,
          i > 1 ? fog : ivory
        ) +
        rep(3, (j) => {
          const y = 48 + 34 * j
          return (
            iodine(235, y, j) +
            t(265, y + 5, ['H₂', 'I₂', 'HI'][j], ink) +
            t(319, y + 5, qty[j], j === 2 ? brick : pine, 16)
          )
        }) +
        t(319, 24, '份数', gray, 13) +
        (i < 2
          ? arrow(229, 146, 333, 146, teal, 2.6) + (i ? arrow(333, 160, 288, 160, rust, 2.6) : '')
          : arrow(229, 146, 333, 146, teal, 2.6) + arrow(333, 160, 229, 160, rust, 2.6)) +
        t(272, 187, i < 2 ? '正速率 > 逆速率' : '正速率 = 逆速率', ink, 13) +
        t(104, 198, 'H₂ + I₂  ⇌  2HI', ink, 15)
      )
    },
    [
      ['起始'],
      [
        '反应中',
        '若氢气净消耗了两份，碘蒸气也净消耗两份，碘化氢增加四份。此时逆反应已经开始。箭头长短示意同一时刻正、逆速率的大小关系。',
      ],
      [
        '平衡时',
        '正、逆反应速率相等。取平衡浓度计算 $K=\\dfrac{c^2(\\ce{HI})}{c(\\ce{H2})c(\\ce{I2})}=\\dfrac{6^2}{2\\times2}=9$。这里各物质的体积因子恰好约掉。',
      ],
      [
        '平衡后',
        '分子在运动，正、逆反应仍在进行。相同时间里生成的 $\\ce{HI}$ 与消耗的一样多，所以各组分的浓度不变。',
      ],
    ],
    213
  )
  const rocks = (x, y, tone) =>
    rep(16, (j) => {
      const row = j < 7 ? 0 : j < 12 ? 1 : j < 15 ? 2 : 3,
        start = [0, 7, 12, 15][row]
      return g(x + (j - start + row) * 15, y - row * 10, panel(0, 0, 16, 11, tone), ((j * 31) % 17) - 8)
    })
  const carbon = (x, y, a) =>
    g(x, y, ball(-12, 0, 6, 'clay') + ball(0, 0, 7, 'slate') + ball(12, 0, 6, 'clay'), a)
  workFigure(
    'C10-2_0',
    '恒温密闭容器内，两种固体共存，上方气相中有二氧化碳。两堆固体用标识色区分。',
    (i) => {
      return (
        ampoule(29, 21, 302, 140, i === 2 ? fog : clear) +
        rep(6, (n) => carbon(69 + n * 44, 49 + 13 * (n % 2), (n * 67) % 180)) +
        tag(173, 97, i === 2 ? 'c(CO₂)' : 'CO₂(g)', i === 2 ? pine : ink, 14, 82) +
        tint(i ? 0.42 : 1, rocks(53, 138, 'slate') + rocks(199, 138, 'ochre')) +
        t(106, 181, 'CaCO₃(s)', edge, 14) +
        t(254, 181, 'CaO(s)', edge, 14) +
        (i === 1
          ? rep(2, (k) => tag(105 + k * 150, 131, '纯固体', ink, 13, 70))
          : i === 2
            ? tag(175, 130, 'K = c(CO₂)', pine, 14, 117)
            : '')
      )
    },
    [
      [
        '先看状态符号',
        '只要两种纯固体仍在，改变它们的用量不改变各自的活度，表达式中不列这两项。图中颜色只区分两堆固体。',
      ],
      ['再看气相', '唯一留下的是生成物 $\\ce{CO2}$，计量数为 $1$，所以 $K=c(\\ce{CO2})$，不用取倒数。'],
    ],
    197
  )
  const rod = (x, y, n, color, w = 26, h = 16) => rep(n, (k) => panel(x + w * k, y, w - 2, h, color))
  workFigure(
    'C10-2_1',
    '起始时反应物各两摩尔，平衡时生成物一摩尔。每格表示 0.50 mol。',
    (i) => {
      return (
        t(112, 26, 'A + B  ⇌  2C', ink, 16) +
        tag(285, 26, '2 L 恒容', edge, 13, 101) +
        t(112, 55, '起始 / mol', edge, 13) +
        t(270, 55, '平衡 / mol', edge, 13) +
        split(188, 44, 120) +
        rep(3, (j) => {
          const y = 69 + j * 34,
            tone = ['azure', 'jade', 'ochre'][j]
          return (
            t(21, y + 13, 'ABC'[j]) +
            (j === 2 ? t(103, y + 13, '0', gray) : rod(52, y, 4, tone)) +
            (j === 2
              ? rod(223, y, 2, tone) + t(303, y + 13, '1', brick)
              : i
                ? rod(223, y, 3, tone) +
                  tint(0.24, rod(301, y, 1, tone)) +
                  (i === 1 ? arrow(313, y - 2, 313, y + 18, rust, 2) : t(314, y + 13, '−½', brick, 13))
                : t(264, y + 13, '？', gray))
          )
        }) +
        (i === 2 ? label(176, 189, 'A 消耗了原来的 1/4', pine) : t(180, 188, '每格表示 0.50 mol', ink, 13))
      )
    },
    [
      [
        '按计量数倒推',
        '生成两格 $\\ce C$，需要各消耗一格 $\\ce A$ 和 $\\ce B$。每格是 $0.50\\ \\mathrm{mol}$。',
      ],
      [
        '用自己的起始量作分母',
        '$\\ce A$ 起始有四格，反应掉一格，转化率为 $1/4=25\\%$。本题用物质的量求比值即可。',
      ],
    ],
    207
  )
  const no2 = (x, y, a = 0) =>
    g(x, y, ball(-8, 6, 5, 'clay') + ball(8, 6, 5, 'clay') + ball(0, 1, 6, 'azure'), a)
  const n2o4 = (x, y, a = 0) => g(x, y, l(-7, 0, 7, 0, ink, 3) + no2(-6, 0, 90) + no2(6, 0, -90), a)
  workFigure(
    'C10-2_2',
    '把两摩尔四氧化二氮充入两升容器，每份分子符号代表一摩尔，仅表示数量关系。',
    (i) => {
      return (
        t(111, 26, 'N₂O₄(g) ⇌ 2NO₂(g)', ink, 15) +
        tag(282, 26, '转化率 50%', pine, 14, 105) +
        ampoule(17, 53, 133, 110) +
        n2o4(59, 89, 18) +
        n2o4(105, 125, -23) +
        t(84, 184, '起始 2 L', edge, 14) +
        arrow(159, 108, 199, 108, ink) +
        ampoule(210, 53, 133, 110, i ? '#f8dfc9' : clear) +
        (i ? n2o4(252, 91, -36) + no2(304, 93, 25) + no2(279, 133, 146) : t(276, 114, '？', edge, 21)) +
        (i === 2
          ? t(276, 184, '各自除以 2 L', edge, 13) +
            tag(180, 213, '0.5 mol/L N₂O₄   ·   1 mol/L NO₂', pine, 14, 254, fog)
          : t(276, 184, i ? '1 mol 和 2 mol' : '平衡 2 L', edge, 14) +
            sub(180, 211, '一个分子符号代表 1 mol'))
      )
    },
    [
      [
        '先算平衡量',
        '转化的一份 $\\ce{N2O4}$ 生成两份 $\\ce{NO2}$。平衡时剩余 $1\\ \\mathrm{mol}$ 的 $\\ce{N2O4}$，有 $2\\ \\mathrm{mol}$ 的 $\\ce{NO2}$。',
      ],
      [
        '把量换成浓度',
        '两种物质的量都除以 $2\\ \\mathrm L$。分子中的浓度要平方，所以体积不能约掉。代入得 $K=1^2/0.5=2$。',
      ],
    ],
    230
  )
  workFigure(
    'C10-2_3',
    '氢气和碘蒸气发生可逆反应，起始时没有碘化氢。',
    (i) => {
      return (
        t(114, 24, 'H₂ + I₂  ⇌  2HI', ink, 16) +
        tag(289, 24, 'K = 4', pine, 15, 72, fog) +
        rep(3, (j) => {
          const x = 91 + 103 * j
          return iodine(x - 17, 51, j) + t(x + 14, 57, ['H₂', 'I₂', 'HI'][j])
        }) +
        rep(i === 1 ? 3 : 2, (k) => {
          const y = 69 + k * 36
          return (
            chip(6, y, 346, 30, k === 0 ? ice : k === 1 && i === 1 ? warm : fog) +
            t(27, y + 20, k === 0 ? '初始' : k === 1 && i === 1 ? '变化' : '平衡', edge, 13) +
            rep(3, (j) => {
              const x = 92 + 103 * j
              if (i === 2)
                return (
                  rod(x - 31, y + 6, (k ? [1, 4, 4] : [3, 6, 0])[j], ['azure', 'iris', 'ochre'][j], 11, 18) +
                  (!k && j === 2 ? t(x, y + 20, '0') : '')
                )
              return t(
                x,
                y + 20,
                (!k
                  ? ['1', '2', '0']
                  : !i
                    ? ['？', '？', '？']
                    : k === 1
                      ? ['−x', '−x', '+2x']
                      : ['1 − x', '2 − x', '2x'])[j],
                k === 1 && i === 1 ? brick : ink
              )
            })
          )
        }) +
        (i === 2
          ? t(179, 162, '每格 1/3 mol，共 9 格', edge) + t(180, 185, 'H₂ 消耗 2 格，HI 占 4 格', pine)
          : t(180, 191, '表中物质的量单位为 mol', edge, 13))
      )
    },
    [
      ['列三段式', '设消耗 $x\\ \\mathrm{mol}$ 氢气。由 $K=4$ 得 $(2x)^2=4(1-x)(2-x)$，解得 $x=2/3$。'],
      [
        '两个分母',
        '起始氢气三格，反应掉两格，转化率 $2/3$。平衡时碘化氢四格，全部气体九格，摩尔分数 $4/9$。',
      ],
    ],
    207
  )
  workFigure(
    'C10-2_4',
    '比较反应 CO 与水蒸气生成二氧化碳和氢气时的初始投料与平衡量。每格代表 0.50 mol。',
    (i) => {
      const qty = i === 2 ? [3, 3, 1, 9] : [2, 2, 2, 10]
      return (
        tag(
          178,
          23,
          i === 2 ? '平衡时   Q = K = 1' : i ? '起始时   Q = 5 > K' : '起始投料   K = 1',
          i === 1 ? brick : pine,
          14,
          171,
          i === 1 ? warm : fog
        ) +
        rep(4, (j) => {
          const y = 41 + j * 32
          return (
            t(37, y + 15, ['CO', 'H₂O', 'CO₂', 'H₂'][j], ink, 14) +
            rod(70, y, qty[j], j < 2 ? 'jade' : 'ochre', 21, 19) +
            t(310, y + 15, (qty[j] / 2).toFixed(1), j < 2 ? teal : brick) +
            (i
              ? arrow(336, y + (j < 2 ? 19 : 0), 336, y + (j < 2 ? 0 : 19), j < 2 ? teal : rust, 1.9, 7)
              : '')
          )
        }) +
        l(13, 99, 345, 99, light, 1.2) +
        (i
          ? t(180, 193, i === 1 ? '净反应向左，CO 增多' : '消耗一格 CO₂，补上一格 CO', pine, 14)
          : t(180, 193, '物质的量 / mol，每格 0.50 mol', edge, 13))
      )
    },
    [
      [
        '先判方向',
        '写出浓度商。反应前后气体计量数之和相同，体积因子约去，初始 $Q=1\\times5/(1\\times1)=5$，大于 $K$，反应逆向进行。',
      ],
      [
        '再列变化量',
        '设逆反应消耗 $x\\ \\mathrm{mol}$ 二氧化碳，得 $(1-x)(5-x)=(1+x)^2$，解得 $x=0.50$。一氧化碳增至 $1.50\\ \\mathrm{mol}$。',
      ],
    ],
    209
  )
})()
