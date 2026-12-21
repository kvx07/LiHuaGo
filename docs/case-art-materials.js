'use strict'
;(() => {
  const {
    arc,
    ink,
    edge,
    gray,
    light,
    ivory,
    teal,
    fog,
    ice,
    blue,
    brick,
    plum,
    num,
    rep,
    p,
    l,
    f,
    group,
    r,
    dot,
    t,
    label,
    dash,
    xy,
    panel,
    vessel,
    bubbles,
    source,
    strip,
    clamp,
    polygon,
    bead,
    mark,
    span,
    ray,
    ringAt,
    cross,
    atom,
    balls,
    focusBox,
    whiteSalt,
  } = duetChem
  caseSeries('C05', ({ eff, Q }, b) => {
    const n = Q / 96500,
      cu = num((n * eff) / 100),
      gas = num(n - cu),
      m = (cu * 32).toFixed(2),
      oxygen = (n / 4).toFixed(2)
    const vol = b ? '1.00' : '0.500',
      delta = (cu / Number(vol)).toFixed(2)
    function cell(j, s) {
      const arrows = j === 0 && s > 1
      return (
        vessel(180, 141, 306, 82, 0.77, 'water', r(2, 19, 145, 61, '#a9dff0'), false) +
        panel(174, 55, 12, 85, 'ochre') +
        rep(8, (i) => l(176, 59 + 10 * i, 184, 64 + 10 * i, ivory, 1.5)) +
        p('M55 60V23H120M240 23H305V60', ink, 3) +
        panel(119, 7, 122, 32, 'slate') +
        r(127, 12, 106, 21, '#143942') +
        t(180, 28, '−　直流　+', ivory, 15, 'middle', 700) +
        rep(2, (i) => strip(47 + 250 * i, 50, 16, 77) + clamp(55 + 250 * i, 47, 0.78)) +
        r(63, 84, 4, 43, '#c77841') +
        bubbles(76, 120, 5) +
        bubbles(286, 116, 6) +
        rep(10, (i) => r(68 + 9 * i, 71, 7.5, 5, i < eff / 10 ? brick : blue)) +
        label(180, 57, 'H⁺ 交换膜', edge, 14) +
        label(110, 101, 'Cu²⁺', blue, 15) +
        label(110, 126, 'H⁺', blue, 15) +
        label(251, 113, '稀硫酸', edge, 15) +
        label(92, 163, j === 3 ? '左室 ' + vol + ' L' : '析铜效率 ' + eff + '%', teal, 14) +
        label(269, 163, Q + ' C', edge, 14) +
        (arrows
          ? ray(109, 23, 68, 23, teal) +
            ray(293, 23, 252, 23, teal) +
            label(88, 19, 'e⁻', teal, 14) +
            label(272, 19, 'e⁻', teal, 14) +
            (s === 3 ? ray(221, 108, 137, 108, brick) + label(207, 96, 'H⁺', brick, 15) : '')
          : j === 0
            ? focusBox(113, 4, 134, 39, teal)
            : j === 1
              ? focusBox(20, 147, 142, 23) + mark(58, 116, 17)
              : j === 2
                ? focusBox(166, 67, 28, 67) + focusBox(224, 146, 91, 23, teal)
                : j === 3
                  ? mark(76, 98, 11) + mark(286, 90, 11)
                  : '')
      )
    }
    function splitCurrent(s) {
      const x = 26 + 3.08 * eff
      return (
        span(26, 334, 40, 'Q / F = ' + n + ' mol e⁻', edge, -12) +
        panel(26, 53, x - 26, 24, 'clay') +
        panel(x, 53, 334 - x, 24, 'azure') +
        label((26 + x) / 2, 70, '析铜 ' + eff + '%', ink, 15) +
        dash((x + 334) / 2, 78, 293, 95, blue) +
        label(292, 113, '析氢', blue, 14) +
        label(131, 112, cu.toFixed(3) + ' mol e⁻', brick, 15) +
        (s === 3
          ? p('M26 80v6h' + (x - 26) + 'v-6M' + (x + 26) / 2 + ' 86v8', brick, 1.9) +
            bead(31, 143, 15, 'azure') +
            label(31, 148, 'Cu²⁺', ink, 13) +
            label(57, 148, '+', edge, 14) +
            rep(2, (i) => bead(73 + i * 17, 142, 7.5, 'azure') + label(73 + i * 17, 146, '−', ink, 12)) +
            ray(104, 142, 124, 142, teal) +
            bead(139, 142, 11, 'clay')
          : '') +
        label(s === 3 ? 248 : 180, 151, s === 3 ? 'm(Cu) = ' + m + ' g' : 'Cu²⁺ + 2e⁻ → Cu', teal, 17)
      )
    }
    function transfer(s) {
      return (
        label(181, 24, '电路通过 ' + n + ' mol 电子', edge, 15) +
        r(27, 65, 143, 62, '#c8ecf5') +
        r(190, 65, 143, 62, ice) +
        panel(171, 64, 18, 65, 'ochre') +
        p('M50 65V43H172M188 43H310V65', edge, 2.2) +
        source(180, 43, false, 0, false) +
        strip(44, 61, 12, 58) +
        strip(304, 61, 12, 58) +
        label(92, 84, '阴极室', blue, 14) +
        label(267, 84, '阳极室', brick, 14) +
        ray(269, 104, 85, 104, teal) +
        rep(b ? 4 : 2, (i) => {
          const x = 180 + (i - (b ? 1.5 : 0.5)) * 36
          return bead(x, 104, 12, whiteSalt) + label(x, 109, 'H⁺', ink, 13)
        }) +
        (s === 3
          ? ray(85, 43, 56, 43, blue) +
            ray(305, 43, 276, 43, blue) +
            rep(b ? 4 : 2, (i) => {
              const x = 180 + (i - (b ? 1.5 : 0.5)) * 54
              return bead(x, 43, 9, 'azure') + label(x, 47, '−', ink, 13)
            })
          : '') +
        label(181, 155, s === 3 ? '迁入 ' + n + ' mol H⁺' : 'n(迁入 H⁺) = n(总电子)', teal, 16)
      )
    }
    function account(s) {
      return (
        rep(2, (i) => {
          const x = 92 + 176 * i
          return (
            r(x - 80, 9, 160, 91, i ? fog : ice) +
            label(x, 30, i ? '阳极析氧' : '阴极析氢', edge, 15) +
            label(x, 55, (i ? n.toFixed(3) : gas.toFixed(3)) + ' mol e⁻', teal, 15) +
            r(x - 60, 60, 120, 5, '#cadbda') +
            r(x - 60, 60, 300 * (i ? n : gas), 5, teal) +
            label(x, 85, i ? 'O₂　' + oxygen + ' mol' : 'H₂　0.020 mol', blue, 15)
          )
        }) +
        label(181, 124, '左室 H⁺　迁入 ' + n + ' − 消耗 0.040　mol', edge, 14) +
        (s === 3
          ? rep(b ? 10 : 5, (i) =>
              r(30 + i * (b ? 30 : 60), 130, (b ? 30 : 60) - 2, 6, i === (b ? 9 : 4) ? brick : teal)
            ) + label(180, 158, 'Δc(H⁺) = ' + delta + ' mol/L', brick, 16)
          : '')
      )
    }
    return {
      name:
        '电源负极接左室，正极接右室，隔膜只允许 H⁺ 通过。总电量 ' +
        Q +
        ' C，析铜电流效率 ' +
        eff +
        '%。左室上方每格代表 10% 电流，橙色为析铜部分。',
      parts: [
        [
          '分别沿金属导线和两室之间的膜观察。电源负极在左，膜只允许 H⁺ 通过。',
          '左极从负极得到电子，右极失去的电子流向电源正极。左室消耗阳离子后，需要正电荷补入。',
          '电子沿外电路移动，H⁺ 从右室穿膜进入左室。两种粒子走不同通路。',
        ],
        [
          '左极同时析铜和析氢。标出总电量 ' + Q + ' C 与析铜效率 ' + eff + '%。',
          '外电路一共转移 ' +
            n +
            ' mol 电子，其中 ' +
            cu.toFixed(3) +
            ' mol 用于析铜。每个 Cu²⁺ 得两个电子。',
          'n(Cu) = ' + cu.toFixed(3) + ' ÷ 2 = ' + num(cu / 2) + ' mol，乘 64.0 g/mol 得 ' + m + ' g。',
        ],
        [
          '这一问只统计通过膜的 H⁺。总电量仍是 ' + Q + ' C。',
          '根据第一问的迁移方向和电荷守恒，每通过 1 mol 电子，就需要 1 mol H⁺ 迁入左室。',
          '每对符号代表 0.10 mol 电子和等量的 H⁺。迁入 ' + n + ' mol H⁺。析铜和析氢都计入总电量。',
        ],
        [
          '分别记录两极的气体。左室体积恒为 ' + vol + ' L。分开记录穿膜和电极反应造成的变化。',
          '量条以 0.40 mol 电子为满格。第二问剩余的 0.040 mol 电子生成 0.020 mol H₂，消耗 0.040 mol H⁺。阳极每失 4 mol 电子生成 1 mol O₂，共 ' +
            oxygen +
            ' mol。',
          '一格为 0.040 mol。用第三问的迁入量减去橙色所示的析氢消耗量，净增加 ' +
            cu.toFixed(3) +
            ' mol H⁺。除以 ' +
            vol +
            ' L，浓度增加 ' +
            delta +
            ' mol/L。',
        ],
      ],
      draw(j, s) {
        return j < 1 || s === 1 ? cell(j, s) : [null, splitCurrent, transfer, account][j](s)
      },
    }
  })
  caseSeries('C06', ({ k, d }, b) => {
    const center = b ? 'S' : 'P',
      side = b ? 'O' : 'Cl',
      formula = b ? 'XO₂' : 'XCl₃',
      known = b ? 'SO₂' : 'PCl₃'
    const control = b ? 'CO₂' : 'BF₃',
      domain = b ? '平面三角形' : '四面体',
      shape = b ? 'V 形' : '三角锥形'
    const main = b ? '硫' : '磷',
      use = b ? 4 : 3,
      group = b ? 16 : 15,
      pp = b ? '⁴' : '³'
    function shell(j, s) {
      return (
        rep(3, (i) => {
          const count = [2, 8, k][i],
            R = 23 + i * 22
          return (
            ringAt(89, 86, R, i === 2 ? teal : light) +
            rep(count, (q) =>
              bead(...xy(89, 86, R, (360 * q) / count - 90), i === 2 ? 5.6 : 4, i === 2 ? 'jade' : 'azure')
            )
          )
        }) +
        atom(89, 86, s === 3 ? center : 'X', 14, b ? 'ochre' : 'iris') +
        (s > 1
          ? rep(3, (i) => arc(89, 86, 23 + i * 22, -162, -143, brick, 3.8)) +
            dash(146, 50, 176, 29, teal) +
            (s === 3 ? ringAt(89, 86, 17, brick) : '')
          : '') +
        label(252, 33, '占据 3 个电子层', edge, 15) +
        label(252, 69, '最外层 ' + k + ' 个电子', teal, 16) +
        (j < 0
          ? label(252, 116, formula, brick, 22) + label(252, 151, '中心原子为 X', edge, 14)
          : s === 1
            ? focusBox(176, 48, 151, 30, teal) + label(252, 126, '主族元素 X', edge, 16)
            : label(252, 105, '第三周期　第 ' + group + ' 族', blue, 15) +
              (s === 3 ? label(252, 147, main + '　' + center + '　Z = ' + (10 + k), brick, 17) : ''))
      )
    }
    function orbitals(s) {
      const pop = s === 1 ? [0, 0, 0, 0] : b ? [2, 2, 1, 1] : [2, 1, 1, 1]
      return (
        label(180, 25, '第 3 层合计 ' + k + ' 个电子', edge, 16) +
        rep(4, (i) => {
          const x = 29 + i * 68 + (i ? 30 : 0)
          return (
            r(x, 52, 61, 56, i ? ice : fog) +
            p('M' + x + ' 52h61v56h-61Z', edge, 1.9) +
            (pop[i] ? ray(x + 20, 98, x + 20, 61, teal) : '') +
            (pop[i] === 2 ? ray(x + 41, 61, x + 41, 98, brick) : '')
          )
        }) +
        label(59, 131, '3s', edge, 15) +
        label(226, 131, '3p', edge, 15) +
        (s === 3
          ? focusBox(122, 46, 210, 68, teal) + label(177, 159, center + '　3s² 3p' + pp, teal, 16)
          : s === 1
            ? rep(k, (i) => bead(178 + (i - (k - 1) / 2) * 26, 155, 7, 'jade'))
            : '')
      )
    }
    function count(s) {
      const n = s === 1 ? 0 : use
      return (
        label(181, 23, formula + ' 中心原子的 ' + k + ' 个价电子', edge, 15) +
        rep(k, (i) =>
          bead(180 + (i - (k - 1) / 2) * 43, 62, 12, i < n ? 'azure' : s === 1 ? 'slate' : 'ochre')
        ) +
        (s === 1
          ? label(179, 116, d + ' 个 ' + side + ' 与 X 相连', teal, 16)
          : span(
              180 - (k - 1) * 21.5 - 14,
              180 + (use - 1 - (k - 1) / 2) * 43 + 14,
              86,
              '成键 ' + use + ' 个',
              blue,
              19
            ) +
            span(180 + (use - (k - 1) / 2) * 43 - 14, 180 + (k - 1) * 21.5 + 14, 86, '余 2 个', brick, 19)) +
        (s === 3
          ? focusBox(180 + (use - (k - 1) / 2) * 43 - 18, 42, 79, 38, brick) +
            label(180, 148, '(' + k + ' − ' + use + ') / 2 = 1 对', teal, 17)
          : '')
      )
    }
    function shapes(s) {
      if (s === 1)
        return (
          label(89, 46, formula, teal, 21) +
          label(269, 46, control, blue, 21) +
          dash(178, 17, 178, 153) +
          rep(
            2,
            (i) =>
              rep(d, (q) => bead(90 + i * 180 + (q - (d - 1) / 2) * 24, 67, 7.5, i ? 'azure' : 'jade')) +
              label(90 + i * 180, 98, '成键电子域 ' + d + ' 个', edge, 15) +
              label(90 + i * 180, 132, '孤电子对 ？', edge, 15)
          )
        )
      const left = b
        ? balls(
            [
              [91, 64, 'S', 16],
              [43, 92, 'O', 14],
              [139, 92, 'O', 14],
            ],
            [
              [0, 1, 2],
              [0, 2, 2],
            ]
          )
        : l(89, 62, 37, 92, edge, 2.6) +
          f('M88 62L83 112H98L91 62Z', edge) +
          rep(8, (i) => {
            const x = 102 + i * 5,
              y = 69 + 2.8 * i,
              w = 1 + 0.7 * i
            return l(x - w * 0.55, y + w, x + w * 0.55, y - w, edge, 2)
          }) +
          atom(89, 62, 'P', 16) +
          atom(37, 92, 'Cl', 14) +
          atom(91, 112, 'Cl', 14) +
          atom(141, 92, 'Cl', 14)
      const right = b
        ? balls(
            [
              [266, 77, 'C', 15],
              [210, 77, 'O', 14],
              [322, 77, 'O', 14],
            ],
            [
              [0, 1, 2],
              [0, 2, 2],
            ]
          )
        : balls(
            [[267, 77, 'B', 15], ...polygon(267, 77, 43, 3, -90).map(([x, y]) => [x, y, 'F', 13])],
            [
              [0, 1],
              [0, 2],
              [0, 3],
            ]
          )
      return (
        left +
        right +
        dash(178, 17, 178, 153) +
        dot(84, 35, 3.6, plum) +
        dot(96, 35, 3.6, plum) +
        label(90, 21, '孤电子对', plum, 14) +
        label(90, 140, shape, edge, 14) +
        label(267, 140, b ? '直线形' : '平面三角形', edge, 14) +
        (s === 3
          ? ray(156, 55, 156, 115, brick) +
            label(90, 164, '有极性', brick, 14) +
            label(267, 164, '无极性', teal, 14)
          : '')
      )
    }
    return {
      name: '基态主族原子 X 占据三个电子层，最外层有 ' + k + ' 个电子。' + formula + ' 中由 X 作中心原子。',
      parts: [
        [
          '按层数，再数最外圈的电子。图中每个小球表示一个电子，半径只用于区分电子层。',
          '占据三个电子层，位于第三周期。主族原子最外层有 ' + k + ' 个电子，位于第 ' + group + ' 族。',
          '核外共有 2 + 8 + ' +
            k +
            ' = ' +
            (10 + k) +
            ' 个电子。X 是' +
            main +
            '，元素符号为 ' +
            center +
            '。',
        ],
        [
          '只看第三层。下方的方框留给 3s 轨道和三个 3p 轨道。',
          '先将两个电子排入 3s。3p 轨道能量相同，先单独占据并保持自旋平行，再考虑配对。',
          '基态 ' + center + ' 的价层排布为 3s² 3p' + pp + '，3p 亚层有 ' + (k - 2) + ' 个电子。',
        ],
        [
          '在 ' + formula + ' 中，' + d + ' 个 ' + side + ' 都与中心原子相连。先核算中心原子提供的电子。',
          b
            ? '按氧原子的成键需求，两个 O 共需中心原子提供 4 个电子。每个双键只算一个成键电子域。'
            : '三个 Cl 各与 P 形成一个单键，需 P 共提供 3 个电子。',
          '中心原子还剩两个电子，形成一对孤电子。' + known + ' 有 ' + d + ' 个成键电子域和一个孤电子域。',
        ],
        [
          '比较 ' + formula + ' 与 ' + control + '。中心原子周围的成键电子域数相同，还要分别考虑孤电子对。',
          '由第三问，' +
            known +
            ' 的电子域构型为' +
            domain +
            '。判断分子构型时只看原子的位置，得到' +
            (b ? ' ' : '') +
            shape +
            '。' +
            (b ? 'SO₂ 的双线只表示成键计数，两条 S—O 键等价。' : '实楔键朝前，虚楔键朝后。'),
          '图左箭头表示键偶极合成后偏向配体一侧。在 ' +
            known +
            ' 中，键偶极不能完全抵消。' +
            control +
            ' 是对称的' +
            (b ? '直线形' : '平面三角形') +
            '，各键偶极矢量和为零。',
        ],
      ],
      draw(j, s) {
        return j < 1 ? shell(j, s) : [null, orbitals, count, shapes][j](s)
      },
    }
  })
  caseSeries('C07', (_, b) => {
    const metal = b ? 'Ca²⁺' : 'Fe²⁺',
      mass = b ? 136 : 288
    const unit = b ? 'CaTiO₂.₉₅' : 'Fe₀.₉₅O',
      density = (mass / (6 * 6.4)).toFixed(2)
    const types = b ? ['jade', null, 'azure', 'iris'] : ['azure', 'clay', 'azure', 'clay']
    const isO = (k) => types[k] === 'azure'
    function cube(x, y, a, part = null) {
      const { rack, atoms } = inkCrystal.layout(x, y, a)
      const materials = types.map((v, i) => (part === null || isO(i) === part ? v : null))
      return group(rack + atoms(materials, { radius: a * 0.072 }), 'data-crystal="cell"')
    }
    function locations(j) {
      return (
        cube(25, 133, 92, false) +
        cube(205, 133, 92, true) +
        dash(180, 15, 180, 160) +
        (b
          ? inkCrystal.key(33, 162, 'Ca²⁺', 'jade') + inkCrystal.key(103, 162, 'Ti⁴⁺', 'iris')
          : inkCrystal.key(64, 162, 'Fe²⁺', 'clay')) +
        inkCrystal.key(241, 162, 'O²⁻', 'azure') +
        (j === 0 ? focusBox(10, 8, 158, 136, teal) : j === 1 ? focusBox(192, 8, 156, 136, blue) : '')
      )
    }
    function sharing(j, s) {
      const ion = j ? 'O²⁻' : metal
      const rows = j
        ? b
          ? ['面心　6 × ½']
          : ['顶点　8 × ⅛', '面心　6 × ½']
        : b
          ? ['顶点　8 × ⅛']
          : ['棱心　12 × ¼', '体心　1 × 1']
      const val = j ? (b ? 3 : 4) : b ? 1 : 4
      return (
        cube(18, 148, 98, !!j) +
        label(266, 32, ion + ' 的分摊', edge, 16) +
        rows.map((word, i) => label(266, 69 + 31 * i, word, teal, 16)).join('') +
        (s === 3
          ? rep(val, (i) => {
              const k = j ? (b || i > 0 ? 2 : 8) : b ? 8 : i < 3 ? 4 : 1
              const x = 267 - 18 * val + 36 * i
              return rep(k, (q) => r(x + (32 * q) / k, 116, 32 / k - 1, 11, j ? blue : b ? teal : brick))
            }) + label(267, 155, j ? '每摩尔晶胞 ' + val + ' mol' : '每个晶胞 ' + val + ' 个', brick, 15)
          : '')
      )
    }
    function densityPlate(s) {
      return (
        cube(21, 122, 85) +
        span(21, 106, 140, 'a', edge, 20) +
        (s > 1
          ? l(30, 37, 97, 37, teal, 3) + l(21, 113, 21, 46, teal, 3) + l(28, 32.41, 49, 18.63, teal, 3)
          : '') +
        (s === 3 ? focusBox(160, 125, 174, 26, teal) : '') +
        label(244, 30, 'a = 4.00 × 10⁻⁸ cm', edge, 15) +
        label(
          244,
          65,
          s === 1 ? (b ? 'Ca 40　Ti 48　O 16' : 'Fe 56　O 16') : 'V = 6.40 × 10⁻²³ cm³',
          blue,
          15
        ) +
        label(244, 102, s === 1 ? 'Nᴀ = 6.00 × 10²³ mol⁻¹' : '每摩尔晶胞 ' + mass + ' g', edge, 14) +
        label(
          246,
          142,
          s === 3 ? 'ρ = ' + density + ' g/cm³' : s === 2 ? 'ρ = M / (Nᴀ V)' : '理想晶胞，无空位',
          teal,
          15
        )
      )
    }
    // 数量图是计数示意。空位只在变式中出现，位置不暗示缺陷的空间排列。
    function vacancies(s) {
      const first = b ? '每 100 个晶胞' : '每 100 个 O²⁻',
        missing = b ? '缺 5 个 O²⁻' : '缺 5 个铁位'
      return (
        label(180, 23, first + '　' + missing, edge, 15) +
        rep(5, (i) => {
          const x = 57 + 61 * i
          return (
            ringAt(x, 60, 13, b ? blue : brick) +
            cross(x, 60, 6, b ? blue : brick) +
            dash(x, 76, x, 85, light)
          )
        }) +
        (s === 1
          ? label(180, 116, b ? 'Ti⁴⁺ 与 Ti³⁺' : 'Fe²⁺ 与 Fe³⁺', teal, 17) +
            label(180, 150, '总正、负电荷相抵', edge, 15)
          : rep(5, (i) => {
              const x = 57 + 61 * i
              return bead(x - 11, 96, 9, b ? 'iris' : 'clay') + bead(x + 11, 96, 9, b ? 'iris' : 'clay')
            }) +
            label(
              180,
              129,
              b ? '每缺一个氧，两个 Ti⁴⁺ 各降一价' : '每缺一个铁，两个 Fe²⁺ 各升一价',
              edge,
              15
            ) +
            (s === 3
              ? rep(5, (i) => p('M' + (57 + 61 * i - 16) + ' 106v4h32v-4', teal, 1.8)) +
                label(181, 159, (b ? 'Ti³⁺ 占 10%' : '85 个 Fe²⁺，10 个 Fe³⁺') + '　' + unit, teal, 15)
              : ''))
      )
    }
    return {
      name: b
        ? '理想晶胞分两层显示。Ca²⁺ 在八个顶点，Ti⁴⁺ 在体心，O²⁻ 位于六个面心。'
        : '理想晶胞分两层显示。Fe²⁺ 在十二个棱心和一个体心，O²⁻ 在八个顶点和六个面心。',
      parts: [
        [
          '先找 ' + metal + '。理想结构中的所有指定位置均被占满，暂不引入空位。',
          b
            ? '每个顶点由八个晶胞共享。紫色球在体心，代表 Ti⁴⁺，不计入钙离子。'
            : '每个棱心由四个晶胞共享。体心完全位于这个晶胞内，计作一个。',
          b
            ? '八份拼成一整条，8 × 1/8 = 1 个 Ca²⁺。体心还有一个 Ti⁴⁺。'
            : '每四个棱心拼成一条，加上体心一整条，12 × 1/4 + 1 = 4 个 Fe²⁺。',
        ],
        [
          '换到氧离子这一层。分别判断它们处于晶胞的哪些位置。',
          b ? '六个面心各由两个相邻晶胞共用。' : '顶点按八分之一计，面心各归本晶胞一半。',
          '每条合成一个氧离子。每个晶胞分摊到 ' +
            (b ? '6/2 = 3' : '8/8 + 6/2 = 4') +
            ' 个 O²⁻。因此每摩尔晶胞中含 ' +
            (b ? 3 : 4) +
            ' mol O²⁻。',
        ],
        [
          '将两层合回一个完整晶胞。棱长用厘米，质量用克。',
          '由前两问，理想晶胞含 ' +
            (b ? '1 个 CaTiO₃' : '4 个 FeO') +
            ' 化学式单元，每摩尔晶胞质量为 ' +
            mass +
            ' g。单个晶胞体积为 a³。',
          '一个晶胞的质量为 ' +
            mass +
            ' g ÷ (6.00×10²³)。再除以 6.40×10⁻²³ cm³，得到 ' +
            density +
            ' g/cm³。',
        ],
        [
          '沿用前两问得到的理想晶胞组成。' +
            (b ? '蓝圈是氧空位。' : '橙圈是铁空位。') +
            '只示缺失的数量，不表示它们在晶格中的排布。',
          b
            ? '每少一个 O²⁻ 就少两个单位负电荷，需要两个 Ti⁴⁺ 各降低一价。100 个晶胞还剩 295 个 O²⁻。'
            : '每少一个 Fe²⁺ 就少两个单位正电荷，需要两个 Fe²⁺ 各升高一价。余下 95 个铁位被占据。',
          b
            ? '10 个 Ti⁴⁺ 变为 Ti³⁺，占 10%。正电荷 200 + 360 + 30 = 590，等于负电荷绝对值。平均组成 CaTiO₂.₉₅。'
            : '余下 85 个 Fe²⁺、10 个 Fe³⁺。85 × 2 + 10 × 3 = 200，与 100 个 O²⁻ 电荷相抵，平均组成 Fe₀.₉₅O。',
        ],
      ],
      draw(j, s) {
        return j < 2 ? (s < 2 ? locations(j) : sharing(j, s)) : j === 2 ? densityPlate(s) : vacancies(s)
      },
    }
  })
})()
