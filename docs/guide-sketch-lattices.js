'use strict'
;(() => {
  const {
    t,
    l,
    b,
    p,
    g,
    rep,
    o,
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
    dim,
    draw,
    table,
    dash,
    guide,
    arc,
    band,
    atom,
    solid,
    filter,
    bond,
    triad,
    linePart,
    chain,
    branch,
  } = guideKit
  draw(
    'CS23a',
    '氨分子中心氮的三对成键电子与一对孤电子，尚未安排空间方向',
    () =>
      atom(75, 67, 'N', 20, teal, pale) +
      rep(3, (i) => {
        const x = 158 + 48 * i
        return b(x - 19, 45, 38, 38, sky, blue, 3) + t(x, 70, 'σ', blue, 18)
      }) +
      rep(2, (i) => o(296 + 11 * i, 64, 3.3, teal, teal)) +
      guide(75, 115, '中心') +
      guide(207, 115, '3 个 σ 键') +
      guide(303, 115, '孤电子对'),
    135
  )
  draw(
    'CS23b',
    '硝酸根的原子组成与离子总电荷，电子分布待确定',
    () =>
      p('M45 20H33V117H45M204 20H216V117H204', ink, 2) +
      t(233, 27, '−', rust, 20) +
      atom(67, 68, 'N', 18) +
      rep(3, (i) => atom(113 + i * 37, 68, 'O', 16, rust, warm)) +
      guide(109, 141, '按组成列出原子', gray) +
      guide(286, 65, '价电子') +
      guide(286, 90, '共 24 个')
  )
  draw(
    'CS23c',
    '从左往右标出乙腈的两个碳原子，比较杂化方式',
    () =>
      chain(180, 66, ['H₃C', 'C', 'N'], [1, 3], 70) +
      guide(110, 113, '第 1 个碳') +
      guide(197, 113, '第 2 个碳') +
      arrow(117, 94, 117, 80, teal) +
      arrow(189, 94, 181, 80, teal),
    134
  )
  draw(
    'CS23d',
    '三种氢化物的组成及要比较的键角',
    () => triad(['CH₄', 'NH₃', 'H₂O'], { below: ['∠HCH', '∠HNH', '∠HOH'] }),
    132
  )
  draw(
    'CS23e',
    '乳酸的结构示意，标出侧链羟基和羧基中的氧',
    () =>
      chain(182, 80, ['CH₃', 'CH', 'C', 'OH'], [], 62) +
      branch(151, 80, 'OH', 1, -44, teal) +
      branch(213, 80, 'O', 2, -44, rust) +
      guide(180, 124, 'CH₃—CH(OH)—COOH'),
    141
  )
  draw(
    'CS23f',
    '两种醇都带一个羟基，比较碳链长度',
    () =>
      chain(128, 41, ['CH₃', 'CH₂', ['OH', rust]], [], 50) +
      guide(279, 46, '乙醇') +
      p('M39 110l27 -23 27 23 27 -23 27 23 27 -23 27 23', ink, 2) +
      linePart(210, 110, 'OH', rust) +
      guide(287, 110, '正己醇'),
    138
  )
  table(
    'CS24a',
    '同种晶体在熔化前后的导电性，熔化中未分解',
    ['比较项', '固态', '熔融态'],
    [
      ['能否导电', '不能', '能'],
      ['成分变化', '同一物质', '未分解'],
    ]
  )
  // x and y span the near face. z projects the rear face right and up.
  const proj = ([x, y, z]) => [58 + 85 * x + 31 * z, 128 - 85 * y - 25 * z]
  const vertices = Array.from({ length: 8 }, (_, i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1])
  const edges = vertices.flatMap((a, i) => [1, 2, 4].filter((n) => !(i & n)).map((n) => [a, vertices[i + n]]))
  const mid = (a, b) => a.map((v, j) => (v + b[j]) / 2)
  const site = (v, hot = false, r = 6.3) => o(...proj(v), r, hot ? warm : pale, hot ? rust : teal, 1.65)
  const corner = () => vertices.map((v) => site(v)).join('')
  const frame3 = () =>
    edges
      .map(([a, b]) => {
        const key = a.join('') === '001' || b.join('') === '001'
        return l(...proj(a), ...proj(b), key ? gray : ink, 1.45, key ? '4 4' : 'none')
      })
      .join('')
  guideSteps(
    'CS24b',
    'A 在顶点和体心，B 在全部棱的中点',
    '每个晶胞中 A 共有两份，B 共有三份。',
    (done) => {
      const { rack, atoms } = inkCrystal.layout(27, 149, 104)
      return (
        `<g data-crystal="cell">${rack}${atoms(['jade', 'clay', null, 'jade'])}</g>` +
        inkCrystal.key(215, 57, done ? 'A　8 × 1/8 = 1' : 'A · 八个顶点') +
        inkCrystal.key(215, 88, done ? 'A　1 × 1 = 1' : 'A · 一个体心') +
        inkCrystal.key(215, 119, done ? 'B　12 × 1/4 = 3' : 'B · 十二个棱心', 'clay') +
        (done ? islandInk.tag(270, 149, 'A ∶ B = 2 ∶ 3', ink, 14, 130, pale) : '')
      )
    },
    170
  )
  guideSteps(
    'CS24c',
    '氯化铯型晶胞的顶点和体心由不同离子占据，标记球心位置',
    '每个顶点到体心的距离相等，共八个异种近邻。',
    (done) => {
      const { rack, atoms, at } = inkCrystal.layout(23, 149, 103)
      const bonds = done
        ? inkCrystal.corners
            .map((c) => l(...at(c), ...at([0.5, 0.5, 0.5]), rust, 1.5, c[2] ? '4 3' : 'none'))
            .join('')
        : ''
      return (
        `<g data-crystal="cell">${rack}${bonds}${atoms(['jade', null, null, 'clay'])}</g>` +
        inkCrystal.key(210, 60, '顶点离子') +
        inkCrystal.key(210, 94, '体心离子', 'clay') +
        islandInk.sub(263, 129, done ? '8 段连线等长' : '图示为球心位置')
      )
    },
    170
  )
  draw(
    'CS24d',
    '一个立方晶胞的棱长和所含化学式单元数',
    () =>
      frame3() +
      dim(58, 136, 143, '0.50 nm') +
      guide(262, 57, '4 个化学式单元') +
      guide(263, 85, 'M＝60 g/mol') +
      guide(258, 119, 'ρ ＝ ？', teal),
    163
  )
  draw(
    'CS24e',
    '两种坐标在同一条周期链上重复，寻找离 A 最近的 B',
    () =>
      l(23, 66, 337, 66) +
      rep(
        3,
        (i) => l(40 + 140 * i, 53, 40 + 140 * i, 78, gray) + guide(40 + 140 * i, 100, ['0', '1', '2'][i])
      ) +
      rep(2, (i) =>
        rep(2, (j) => {
          const x = 54 + 140 * i + 112 * j
          return o(x, 66, 6, j ? warm : pale, j ? rust : teal) + t(x, 44, j ? 'A' : 'B', j ? rust : teal)
        })
      ) +
      dim(40, 111, 180, 'a') +
      dim(180, 111, 320, 'a'),
    144
  )
  draw(
    'CS24f',
    '面心立方的一个正方形面，角点与面心均有球心',
    () =>
      p('M58 17H164V123H58Z', ink, 1.5) +
      rep(4, (i) => o(58 + (i % 2) * 106, 17 + Math.floor(i / 2) * 106, 6.4, pale, teal)) +
      o(111, 70, 6.4, pale, teal) +
      t(44, 74, 'a') +
      guide(264, 60, '正方形面') +
      guide(264, 90, '最近邻距 ？', teal)
  )
  draw(
    'CS24g',
    '简单立方晶胞的一个面，位于顶点的球沿棱相切',
    () =>
      rep(4, (i) =>
        g(
          66 + (i % 2) * 104,
          20 + Math.floor(i / 2) * 104,
          p('M0 0H52A52 52 0 0 1 0 52Z', teal, 1.4, pale),
          [0, 90, -90, 180][i]
        )
      ) +
      p('M66 20H170V124H66Z', ink, 1.6) +
      t(48, 75, 'a') +
      guide(265, 61, '沿晶胞面剖开') +
      guide(265, 92, '球沿棱相切', teal)
  )
  draw(
    'CS24h',
    '氧化物中两种价态的铁共计 0.90 mol，氧离子为一摩尔',
    () =>
      lab(73, 53, 'Fe²⁺', 91) +
      t(131, 58, '＋') +
      lab(187, 53, 'Fe³⁺', 82, true) +
      lab(298, 53, 'O²⁻', 75) +
      dim(30, 87, 224, '合计 0.90 mol') +
      guide(297, 105, '1.00 mol') +
      guide(178, 137, '整体电中性', gray)
  )
  draw(
    'CS24i',
    '四个晶体学位置的平均占位率，不表示某个晶胞的瞬时分布',
    () =>
      rep(4, (i) => {
        const x = 72 + 72 * i
        return o(x, 64, 25, white, teal) + p(`M${x} 64V39a25 25 0 1 1 -25 25Z`, teal, 1.4, pale)
      }) + guide(181, 120, '每个位置的平均占位率 75%'),
    139
  )
  draw('CS24j', '石墨单层蜂窝结构的局部，忽略图中边界', () => {
    const r = 22,
      h = (r * Math.sqrt(3)) / 2
    const pts = new Map(),
      lines = new Set()
    let path = ''
    const mark = (x, y) => {
      const key = x.toFixed(3) + '|' + y.toFixed(3)
      pts.set(key, [x, y])
      return key
    }
    const hex = (x, y) => {
      const keys = Array.from({ length: 6 }, (_, i) =>
        mark(x + r * Math.cos((i * Math.PI) / 3), y + r * Math.sin((i * Math.PI) / 3))
      )
      keys.forEach((k, i) => {
        const k2 = keys[(i + 1) % 6],
          edge = [k, k2].sort().join('/')
        if (!lines.has(edge)) path += l(...pts.get(k), ...pts.get(k2), teal, 2)
        lines.add(edge)
      })
    }
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 2; j++) hex(54 + 1.5 * r * i, 47 + 2 * j * h + (i % 2) * h)
    return (
      path +
      Array.from(pts.values())
        .map(([x, y]) => o(x, y, 4.1, pale, teal))
        .join('') +
      guide(276, 54, '忽略边界') +
      guide(276, 79, '共 N 个碳') +
      guide(276, 104, 'σ 键 ？', teal)
    )
  })
  draw(
    'CS25a',
    '配离子中四个氨分子为中性配体，标明整体电荷数',
    () =>
      rep(4, (i) => {
        const x = 149 + 60 * Math.cos((i * Math.PI) / 2),
          y = 74 + 46 * Math.sin((i * Math.PI) / 2)
        return bond(149, 74, x, y) + linePart(x, y, i === 2 ? 'H₃N' : 'NH₃', teal)
      }) +
      atom(149, 74, 'Cu', 17, ink, solid) +
      p('M68 14H57V136H68M230 14H241V136H230', ink, 1.8) +
      t(264, 29, '2＋', rust) +
      guide(297, 88, '氧化数 ？')
  )
  draw(
    'CS31a',
    '比较不同大小的客体与同一空腔的匹配',
    () =>
      rep(3, (i) => {
        const x = 69 + i * 111
        return arc(x, 97, 26, -53, 233, teal, 9) + o(x, 33, 11 + 7 * i, warm, rust)
      }) + guide(180, 145, '同一空腔，不同尺寸的离子'),
    156
  )
  draw(
    'CS32a',
    '所要测定的是晶胞内原子的空间排列',
    () =>
      frame3() +
      rep(5, (i) =>
        site(
          [
            [0.1, 0.2, 0.3],
            [0.5, 0.8, 0.1],
            [0.85, 0.4, 0.7],
            [0.1, 0.75, 0.8],
            [0.9, 0.15, 0.4],
          ][i],
          i % 2 === 0
        )
      ) +
      guide(270, 61, '三维位置') +
      t(270, 91, '(x, y, z)', teal)
  )
  draw(
    'CS32b',
    '平行晶面和衍射角，入射方向的延长线与衍射线夹角为二倍掠射角',
    () =>
      rep(2, (i) => l(49, 68 + i * 47, 326, 68 + i * 47, gray, 2)) +
      arrow(69, 12, 166, 68, rust, 2.1) +
      arrow(166, 68, 263, 12, teal, 2.1) +
      dash(166, 68, 271, 128) +
      arc(166, 68, 42, -30, 30) +
      arc(166, 68, 32, 180, 210, blue) +
      band(215, 52, 78, 27, white) +
      guide(254, 71, '2θ＝60°', rust) +
      t(117, 59, 'θ', blue) +
      p('M61 68H52V115H61', ink, 1.35) +
      t(37, 97, 'd') +
      guide(124, 139, 'λ＝0.154 nm')
  )
  table(
    'CS33a',
    '两种材料的试样质量与总吸附质量',
    ['样品', '样品质量', '吸附量'],
    [
      ['甲', '2 g', '12 mg'],
      ['乙', '5 g', '20 mg'],
    ]
  )
})()
