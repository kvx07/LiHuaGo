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
    brick,
    rust,
    warm,
    plum,
    lilac,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    brace,
    xy,
    arc,
    ball,
  } = islandInk

  const { face } = benchInk

  const { rack } = benchChem
  const { abs, PI, cos, sin, round } = Math
  const { read, proof } = studyInk

  const { charge } = inkStation

  const { node, aqua, balance, fraction, sign } = guideChem
  const { bond, species } = inkBonds

  const cell = inkCrystal.layout
  read(
    'CS23a',
    '氮形成三条氮氢键，另有一对孤电子，辨别电子域的排布和分子形状',
    '四个电子域近似朝四面体的四个方向，氮不在三个氢所在的平面上，形状为三角锥形',
    (show) => {
      return (
        g(
          88,
          68,
          (show
            ? p('M-56 22L53 15L6 60Z', teal, 1.6, fog) +
              dash(-56, 22, 0, -46, gray, 1.2) +
              dash(53, 15, 0, -46, gray, 1.2) +
              dash(6, 60, 0, -46, gray, 1.2) +
              dash(0, 0, 0, -42, gray, 1.9)
            : '') +
            g(
              0,
              -45,
              ellipse(0, 0, 22, 14, lilac, plum, 1.25) + dot(-6, 0, 3.3, plum) + dot(6, 0, 3.3, plum)
            ) +
            rep(3, (j) => {
              const u = show
                ? [
                    [-56, 22],
                    [53, 15],
                    [6, 60],
                  ][j]
                : xy(0, 0, 51, 25 + 65 * j)
              return l(0, 0, ...u, ink, j === 2 ? 4 : 2.2) + node(...u, 'H', 15, 'slate')
            }) +
            node(0, 0, 'N', 19, 'azure')
        ) +
        t(246, 43, 'NH₃', ink, 18) +
        t(246, 81, show ? '电子域约呈四面体' : '3 个成键方向', edge, 14) +
        t(247, 116, show ? '分子呈三角锥形' : '1 对孤电子', plum, 14) +
        proof(show, '分子形状只看原子核的相对位置', '只看原子核，N 在三个 H 所定平面以外')
      )
    }
  )
  read(
    'CS23b',
    '一个硝酸根共有二十四个价电子，只观察中心氮和氧的连接情况',
    '中心氮与三个氧各有一个西格玛方向，中心氮上没有孤电子对，呈平面三角形',
    (show) => {
      return (
        rep(3, (j) => {
          const a = 120 * j - 90,
            [x, y] = xy(110, 82, 56, a)
          return (
            bond(110, 82, x, y, 1, show ? teal : edge, 5, 2.6) +
            (show ? g(110, 82, dash(19, 6, 39, 6, brick, 2.2, '4 3'), a) : '') +
            node(x, y, 'O', 16, 'clay')
          )
        }) +
        node(110, 82, 'N', 16, 'azure') +
        p('M36 16h-8v126h8M186 16h8v126h-8', edge, 1.6) +
        label(204, 18, '−', ink, 16) +
        t(270, 45, 'NO₃⁻', ink, 18) +
        t(269, 82, show ? '3 个 σ 方向' : '24 个价电子', teal, 14) +
        t(269, 117, show ? '0 对孤电子' : 'N 上孤电子对？', edge, 14) +
        proof(show, '只看原子连接。多重键也只有一个 σ 方向', '三条 N—O 键等价，离域 π 键不增加新的方向')
      )
    }
  )
  read(
    'CS23c',
    '乙腈分子中有甲基碳和氰基碳，分别清点两者的成键方向',
    '甲基碳有四个成键方向，采用 sp³ 杂化，氰基碳只有两个成键方向，采用 sp 杂化',
    (show) => {
      return (
        rep(3, (j) => {
          const pos = xy(89, 73, 54, [90, 184, 252][j])
          return l(89, 73, ...pos, edge, 2) + node(...pos, 'H', 13, 'slate')
        }) +
        bond(89, 73, 192, 73) +
        bond(192, 73, 298, 73, 3, ink, 6) +
        rep(2, (j) => node(89 + 103 * j, 73, 'C', 17, 'slate')) +
        node(298, 73, 'N', 17, 'azure') +
        (show
          ? label(125, 39, '4 个方向', teal, 13) +
            label(202, 39, '2 个方向', brick, 13) +
            t(139, 119, 'sp³', teal, 16) +
            t(207, 119, 'sp', brick, 16)
          : t(220, 123, 'CH₃—C≡N', ink, 16)) +
        proof(
          show,
          '只看连接关系，每个碳分别有几个 σ 键方向？',
          '甲基碳为 sp³，氰基碳为 sp，三键只算一个方向'
        )
      )
    }
  )
  read(
    'CS23d',
    '甲烷、氨和水的中心原子都有四个电子域，比较各自相邻两条键之间的夹角',
    '孤电子对数增多时对成键电子对挤压更明显，甲烷、氨、水的键角逐渐减小',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 62 + j * 118,
            a = show ? [109.47, 107, 104.5][j] : 106
          return (
            chip(x - 55, 9, 110, 135, ivory) +
            t(x, 28, ['CH₄', 'NH₃', 'H₂O'][j], ink, 14) +
            (show
              ? rep(
                  j,
                  (k) =>
                    dot(x - 12 * (j - 1) + k * 24 - 4, 41, 3, plum) +
                    dot(x - 12 * (j - 1) + k * 24 + 4, 41, 3, plum)
                )
              : '') +
            rep(2, (k) => {
              const h = xy(x, 63, 47, 90 + (k - 0.5) * a)
              return l(x, 63, ...h, edge, 2.5) + node(...h, 'H', 12, 'slate')
            }) +
            node(x, 63, 'CNO'[j], 13) +
            arc(x, 63, 25, 90 - a / 2, 90 + a / 2, teal, 2) +
            t(x, 132, show ? ['109°28′', '约 107°', '约 104.5°'][j] : '∠ ?', edge, 14)
          )
        }) + proof(show, '每个分子只取两条键，题图角度不作比较', '孤电子对逐渐增多，键角 CH₄ ＞ NH₃ ＞ H₂O')
      )
    }
  )
  read(
    'CS23e',
    '检查乳酸中每个碳所连的四个基团是否互不相同',
    '乳酸中间的碳连接氢、羟基、甲基、羧基，是分子中唯一的手性碳',
    (show) => {
      return (
        bond(111, 77, 249, 77) +
        bond(173, 29, 173, 130) +
        node(173, 77, 'C', 17, show ? 'ochre' : 'slate') +
        rep(4, (j) => {
          const [x, y] = [
            [91, 77],
            [173, 22],
            [173, 133],
            [270, 77],
          ][j]
          return (
            (show ? chip(x - 33, y - 16, 66, 32, [ice, warm, lilac, fog][j]) : '') +
            species(x, y, ['H₃C', 'OH', 'H', 'COOH'][j], show ? [blue, brick, plum, teal][j] : ink, 17)
          )
        }) +
        (show ? label(203, 70, '*', brick, 20) : '') +
        proof(show, '图中只表示连接关系，不指定空间构型', '只有中间的碳连着四个不同基团，是手性碳')
      )
    }
  )
  read(
    'CS23f',
    '乙醇和正己醇各含一个羟基，比较碳链长度对与水互溶的影响',
    '乙醇的非极性碳链短，羟基与水形成的氢键对整体互溶性的作用更明显',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 41 + 68 * j,
            n = j ? 6 : 2
          return (
            t(45, y + 5, j ? '正己醇' : '乙醇', ink, 14) +
            (show ? chip(86, y - 22, 28 * n, 44, warm) : '') +
            rep(n, (i) => {
              const x = 100 + 28 * i,
                v = y + (i % 2 ? 7 : -7)
              return l(x, v, x + 28, 2 * y - v, edge, 2.3) + ball(x, v, 11, 'slate')
            }) +
            species(104 + 28 * n, y - 7, 'OH', teal, 15) +
            aqua(327, y - 7, 1.24, 60)
          )
        }) + proof(show, '碳链只画出碳原子，注意两者的羟基数相同', '乙醇的非极性碳链较短，通常与水互溶性更好')
      )
    }
  )
  read(
    'CS24a',
    '同一晶体熔化而不分解，固态不导电，熔融后能导电',
    '构成离子晶体的离子在固体中不能自由移动，熔融后能在电场下定向移动',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 90 + 180 * j
          return (
            face(x - 77, 10, 154, 107, 'slate', j ? warm : ice) +
            rep(12, (k) => {
              const a = x - 48 + 32 * (k % 4) + (j ? 8 * sin(k * 11) : 0),
                b = 32 + 31 * Math.floor(k / 4) + (j ? 6 * cos(k) : 0)
              return !show ? ball(a, b, 9, 'slate') : charge(a, b, (Math.floor(k / 4) + k) % 2 === 0)
            }) +
            t(x, 141, j ? '熔融，能导电' : '固态，不导电', ink, 14)
          )
        }) + proof(show, '粒子位置示意。假定熔化时不分解', '固态离子位置固定，熔融后可移动，支持离子晶体')
      )
    }
  )

  read(
    'CS24d',
    '立方晶胞的边长是零点五零纳米，一个晶胞有四个化学式单元',
    '先把边长换算成厘米。四个化学式单元的质量除以一个晶胞的体积，得到密度',
    (show) => {
      const view = cell(34, 111, 78)
      return (
        view.rack +
        brace(34, 121, 112, show ? '5 × 10⁻⁸ cm' : '0.50 nm', teal, 20) +
        tag(74, 76, '4 个单元', ink, 13, 71) +
        face(174, 13, 171, 129, 'slate', ivory) +
        t(260, 35, '每胞质量 ÷ 每胞体积', edge, 14) +
        (show
          ? fraction(260, 91, '4 × 10⁻²² g', '1.25 × 10⁻²² cm³', 146, teal)
          : t(260, 73, 'M = 60 g/mol', ink, 15) + t(260, 110, '1 nm = ? cm', teal, 16)) +
        proof(show, '只标单元总数，换算边长后再求立方', 'ρ = 3.2 g/cm³，分子和分母必须取同一个晶胞')
      )
    }
  )
  read(
    'CS24e',
    '沿 x 轴并排截取两个周期，A 在 0.9 处，B 在 0.1 处',
    '把 B 沿 x 轴平移一个周期到 1.1，最近距离跨过晶胞边界，只有零点二倍边长',
    (show) => {
      return (
        rep(
          2,
          (j) =>
            face(22 + 158 * j, 52, 158, 51, 'slate', j ? fog : ice) +
            rep(9, (k) => r(21 + 158 * j + (k + 1) * 15.8, 91, 2, 10, edge))
        ) +
        rep(3, (j) => t(22 + 158 * j, 126, j + '', edge, 13)) +
        rep(show ? 3 : 2, (j) => {
          const x = 22 + 158 * [0.1, 0.9, 1.1][j]
          return (
            ball(x, 77, 11, j === 1 ? 'clay' : 'azure') +
            label(x, 44, ['B', 'A', 'B′'][j], j === 1 ? brick : blue, 15)
          )
        }) +
        dim(show ? 164.2 : 37.8, 17, show ? 195.8 : 164.2, 17, teal) +
        label(show ? 241 : 101, 22, show ? '0.2a' : '0.8a', teal) +
        (show
          ? arrow(37.8, 99, 195.8, 99, blue, 1.7, 7, '4 4') + t(99, 83, '平移 a', blue, 13)
          : label(263, 81, '相邻晶胞', teal)) +
        proof(show, '横坐标以晶胞边长为单位，检查相邻周期', '1.1 − 0.9 = 0.2，最近的 B 在右侧晶胞')
      )
    }
  )
  read(
    'CS24f',
    '面心立方晶胞内以小球表示原子中心，只取正面放大观察',
    '最近邻在面对角线方向相切，球心距是面对角线长度的一半',
    (show) => {
      const view = cell(19, 126, 82)
      return (
        view.rack +
        (show ? view.diag(false, brick) : '') +
        view.atoms(['azure', null, 'azure'], { radius: 6.2 }) +
        arrow(148, 73, 192, 73, edge, 2) +
        chip(218, 12, 108, 108, ice) +
        p('M218 12h108v108H218Z', edge, 1.8) +
        (show ? l(218, 120, 326, 12, brick, 2.2) + l(218, 120, 272, 66, teal, 5) : '') +
        rep(5, (j) =>
          ball(
            j === 4 ? 272 : 218 + (j % 2) * 108,
            j === 4 ? 66 : 12 + (j > 1 ? 108 : 0),
            9,
            show && (j === 2 || j === 4) ? 'jade' : 'azure'
          )
        ) +
        brace(218, 133, 326, 'a', edge, 5) +
        proof(show, '只画球心位置，找离左下角最近的球心', '顶点到面心是面对角线的一半，2r = √2 a / 2')
      )
    }
  )
  read(
    'CS24g',
    '八个顶点各有一个球，同一条棱两端的球刚好相切',
    '每个顶点球由八个晶胞均分。八份八分之一正好是一个球，棱长等于直径',
    (show) => {
      const view = cell(23, 134, 93)
      return (
        view.rack +
        view.atoms(['jade'], { radius: 11 }) +
        (show ? label(70, 97, '8 × ⅛', teal, 14) : '') +
        rep(2, (j) => ball(218 + 74 * j, 74, 37, 'jade') + dot(218 + 74 * j, 74, 3.4, ink)) +
        l(218, 74, 292, 74, ink, 1.7) +
        dot(255, 74, 3, brick) +
        (show ? rep(2, (j) => label(236 + 37 * j, 66, 'r', ink, 14)) : '') +
        brace(218, 120, 292, show ? 'a = 2r' : 'a', edge, 18) +
        t(255, 24, show ? '每胞折合 1 个球' : '沿一条棱相切', teal, 14) +
        proof(show, '左图只标球心，右图放大棱两端的球', '球体积除以 (2r)³，空间利用率为 π / 6')
      )
    }
  )
  read(
    'CS24h',
    '把缺位氧化铁的组成按十个氧离子放大，铁离子只占九个位置',
    '如果九个铁离子都是二价，就还差两个单位正电荷。用两个三价铁补足',
    (show) => {
      return (
        rep(
          2,
          (j) =>
            t(33, 49 + 63 * j, j ? 'Fe' : 'O²⁻', ink, 15) +
            rep(10, (k) => {
              const x = 70 + 29.5 * k,
                y = 44 + j * 63
              if (j && k === 9) return o(x, y, 13, ivory, gray, 1.5) + t(x, y + 5, '空', gray, 13)
              const tri = show && k >= 7
              return (
                ball(x, y, 13, j ? (tri ? 'clay' : 'ochre') : 'azure') +
                label(x, y + 5, j ? (show ? (tri ? '3+' : '2+') : '?') : '2−', ink, 13)
              )
            })
        ) +
        t(181, 20, '按 10 个 O²⁻ 计，共带 20 个单位负电荷', edge, 13) +
        t(181, 143, show ? '7 × 2 + 2 × 3 = 20' : '9 个铁离子中有多少个 Fe³⁺？', teal, 14) +
        proof(
          show,
          '这里只清点个数，不代表晶格中的实际位置',
          '每 10 个氧对应 2 个 Fe³⁺，每摩尔氧对应 0.20 mol'
        )
      )
    }
  )
  read(
    'CS24i',
    '晶胞中有四个等效位置，平均占位率为百分之七十五',
    '按四个晶胞举例，十六个等效位置平均占了十二个，每胞平均三个',
    (show) => {
      return (
        rep(4, (j) => {
          const x = 15 + 84 * j
          return (
            t(x + 38, 25, '晶胞 ' + (j + 1), edge, 13) +
            face(x, 34, 76, 76, 'slate', ice) +
            rep(4, (k) => {
              const u = x + 23 + 30 * (k % 2),
                v = 56 + 31 * (k >> 1)
              const filled = show && [3, 2, 4, 3][j] > k
              return filled
                ? ball(u, v, 12, 'iris')
                : o(u, v, 12, ivory, gray, 1.35) + (show ? '' : t(u, v + 5, '?', gray, 13))
            }) +
            (show ? t(x + 38, 138, '' + [3, 2, 4, 3][j], plum, 15) : '')
          )
        }) +
        (show ? '' : t(179, 139, '等效位置的平均占位率为 75%', plum, 14)) +
        proof(show, '示意图只用来计数，每个圆圈代表一个位置', '一种可能的分布。平均每胞占 4 × 75% = 3 个位置')
      )
    }
  )

  read(
    'CS24j',
    '单层石墨中只看一个碳原子周围的碳碳西格玛键，忽略片层边缘',
    '从碳原子数得出三倍的键端数，两个键端才构成一条碳碳西格玛键',
    (show) => {
      const center = [94, 77],
        a = 26,
        points = new Map(),
        lines = new Map()
      for (let j = 0; j < 3; j++) {
        const [x, y] = xy(...center, a, 30 + j * 120)
        for (let k = 0; k < 6; k++) {
          const key = (k) => xy(x, y, a, 30 + k * 60).map(round)
          const u = key(k),
            v = key(k + 1)
          points.set(u.join(), u)
          points.set(v.join(), v)
          lines.set([u.join(), v.join()].sort().join(), [u, v])
        }
      }
      return (
        [...lines.values()].map(([u, v]) => l(...u, ...v, edge, 2.1)).join('') +
        (show ? rep(3, (k) => l(...center, ...xy(...center, a, 90 + k * 120), teal, 6)) : '') +
        [...points.values()].map((u) => ball(...u, 7, 'slate')).join('') +
        ball(...center, 9, 'ochre') +
        t(259, 28, '一个 σ 键', edge, 14) +
        l(218, 64, 300, 64, ink, 2.7) +
        rep(2, (k) => ball(218 + 82 * k, 64, 12, 'slate') + (show ? dot(233 + 52 * k, 64, 4, brick) : '')) +
        (show
          ? brace(233, 85, 285, '2 个键端', brick) + t(260, 134, '3N ÷ 2', teal, 16)
          : t(260, 115, '共 N 个碳原子', teal, 14)) +
        proof(show, '从金色原子出发，数一数它连着几个相邻碳', '每个碳连出 3 个键端，两两合成 1 个 σ 键')
      )
    }
  )
  read(
    'CS25a',
    '四个氨分子作为配体与一个铜离子配位，整个配离子带两个单位正电荷',
    '氨分子电中性，中心铜的氧化数等于配离子的电荷数',
    (show) => {
      return (
        p('M35 8h-8v137h8M216 8h8v137h-8', edge, 2) +
        rep(4, (j) => {
          const a = j * 90,
            x = 126 + 68 * cos((a * PI) / 180),
            y = 76 + 54 * sin((a * PI) / 180)
          return (
            arrow(...xy(126, 76, j % 2 ? 41 : 47, a), ...xy(126, 76, 20, a), teal, 2) +
            species(x, y, j === 2 ? 'H₃N' : 'NH₃', blue, 16)
          )
        }) +
        ball(126, 76, 19, 'ochre') +
        label(126, 81, 'Cu', ink, 15) +
        label(242, 20, '2+', ink, 15) +
        t(291, 60, 'NH₃ 电中性', blue, 14) +
        t(291, 92, show ? 'x + 4 × 0' : 'Cu 为 x', edge, 15) +
        t(291, 120, show ? '= +2' : '总电荷 2+', teal, 15) +
        proof(
          show,
          '只示意配位关系，箭头从给出孤电子对的 N 指向 Cu',
          '4 个中性配体的净电荷为 0，所以 Cu 为 +2 价'
        )
      )
    }
  )
  read(
    'CS31a',
    '同一种具有空腔的主体分子和三种大小不同的客体离子，设计一组对照实验',
    '固定温度、主体和离子的起始浓度，比较结合量，还需排除电荷和溶剂化差异',
    (show) => {
      return (
        rep(3, (k) => {
          const x = 62 + k * 118
          return (
            chip(x - 55, 9, 110, 136, ice) +
            ball(x, 35, [8, 14, 21][k], 'ochre') +
            dash(x, 57, x, 84, teal, 1.5) +
            rep(8, (j) => {
              const pos = xy(x, 91, 25, j * 45)
              return l(...pos, ...xy(x, 91, 25, (j + 1) * 45), edge, 2) + ball(...pos, 7.5, 'azure')
            }) +
            t(x, 140, show ? '测结合量' : '离子 ' + '甲乙丙'[k], teal, 14)
          )
        }) + proof(show, '主体分子的空腔相同，改变客体离子尺寸', '同温、同起始浓度，还需考虑电荷和溶剂化差异')
      )
    }
  )
  read(
    'CS32a',
    '要从实验数据确定一个晶胞内原子的三维排布',
    '以单晶的 X 射线衍射数据为依据，分析衍射点位置和强度，建立结构模型',
    (show) => {
      const view = cell(214, 126, 85)
      if (!show)
        return (
          face(14, 13, 151, 126, 'slate', ice) +
          rep(3, (j) =>
            g(
              55 + 35 * j,
              57 + (j % 2) * 29,
              chip(-14, -14, 28, 28, '#568fa7') +
                f('M-14 -14l15 -10h28L14 -14Z', '#96cfd2') +
                f('M14 -14l15 -10v28L14 14Z', edge) +
                r(-9, -9, 13, 4, white)
            )
          ) +
          t(93, 128, '待测晶体', ink, 14) +
          arrow(172, 79, 201, 79, teal) +
          view.rack +
          label(262, 88, '?', teal, 28) +
          proof(false, '怎样从实验数据确定原子的三维排布？', '')
        )
      return (
        face(19, 10, 132, 116, 'slate', '#123a47') +
        rep(35, (k) => {
          const i = (k % 7) - 3,
            j = Math.floor(k / 7) - 2
          return dot(
            85 + 16 * i + 3 * j,
            68 + 19 * j - 2 * i,
            i || j ? 1.3 + 2 * abs(cos(i * i + 1.2 * j * j)) : 5,
            mint
          )
        }) +
        sign(162, 79, 202, '解析') +
        t(85, 145, '衍射斑点示意', edge, 13) +
        view.rack +
        view.atoms(['jade', null, 'ochre']) +
        proof(true, '', '单晶 X 射线衍射可用于解析结构，右图为模型示例')
      )
    }
  )
  read(
    'CS32b',
    '晶面间距为 d。入射束和衍射束的方向夹角为六十度，波长零点一五四纳米',
    '公式中的角是入射方向和晶面的夹角，它等于六十度的一半',
    (show) => {
      const x = 140,
        y = 74
      return (
        rep(
          2,
          (j) =>
            l(21, y + 47 * j, 227, y + 47 * j, edge, 1.5) +
            rep(11, (k) => ball(30 + 20 * k, y + 47 * j, 6, 'slate'))
        ) +
        dim(13, y, 13, y + 47, teal) +
        label(31, 104, 'd', teal, 15) +
        arrow(...xy(x, y, 116, 210), x, y, blue, 2.3) +
        arrow(x, y, ...xy(x, y, 116, -30), brick, 2.4) +
        dash(x, y, ...xy(x, y, 114, 30), blue, 1.5) +
        arc(x, y, 66, -30, 30, brick, 1.8) +
        label(246, 79, '60°', brick, 14) +
        (show
          ? arc(x, y, 52, 180, 210, teal, 2) + label(63, 62, '30°', teal, 13)
          : label(72, 60, 'θ', blue, 16)) +
        t(286, 29, '一级衍射', ink, 14) +
        t(290, 113, show ? '2 sin 30° = 1' : '2d sin θ = λ', teal, 14) +
        t(288, 140, 'λ = 0.154 nm', edge, 14) +
        proof(show, '虚线延长入射方向，读出散射角 2θ', 'θ = 60° ÷ 2 = 30°，所以 d = λ = 0.154 nm')
      )
    }
  )
  read(
    'CS33a',
    '甲乙两种材料的质量和吸附总量不同，比较单位质量的吸附量',
    '吸附总量除以材料质量，甲每克吸附六毫克，乙每克吸附四毫克',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 90 + 180 * k
          return (
            chip(x - 83, 8, 166, 137, ivory) +
            t(x, 30, k ? '乙 · 吸附 20 mg' : '甲 · 吸附 12 mg', edge, 14) +
            (show
              ? g(
                  x,
                  59,
                  rep(k ? 4 : 6, (j) => ball(-50 + j * 20, 0, 8, 'jade')) +
                    r(-61, 10, 122, 7, edge) +
                    t(0, 45, '每克吸附量', gray, 13) +
                    t(0, 76, k ? '4 mg/g' : '6 mg/g', k ? edge : teal, 17)
                )
              : balance(x, 125, k ? '5 g' : '2 g', '#528a8a', k ? 24 : 10))
          )
        }) + proof(show, '电子天平示数为吸附前的材料质量', '一个圆点表示 1 mg，先把两份材料都折算成 1 g')
      )
    }
  )
})()
;(() => {
  const { ink, ice: pale, l, rust } = islandInk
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
})()
