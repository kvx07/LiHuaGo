'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    pine,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    rep,
    p,
    l,
    g,
    group,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    brace,
    curve,
    xy,
    ball,
    panel,
  } = islandInk

  const { face } = benchInk

  const { PI, cos, sin } = Math
  const { read, proof } = studyInk

  const { charge } = inkStation

  const { node } = guideChem
  const { bond, species, shells } = inkBonds

  // Uniform area samples weighted by the hydrogen 1s density in a central
  // slice. The radial distribution in this slice is proportional to r exp(-kr).
  function cloudSection(x, y) {
    let counter = 823
    const roll = () => ((counter = Math.imul(48271, counter) >>> 0) + 0.5) / 4294967296
    return g(
      x,
      y,
      face(-84, -68, 168, 136, 'slate', ice) +
        rep(510, () => {
          const r = -14 * Math.log(roll() * roll()),
            a = 2 * PI * roll()
          return r > 65 ? '' : dot(r * cos(a), r * sin(a), 1.08, teal)
        }) +
        ball(0, 0, 3.8, 'ochre')
    )
  }
  read(
    'CS11a',
    '基态氢原子电子云的中心截面示意，观察近核和远核区域的点密度',
    '氢原子只有一个电子，相同小体积内点越密，表示在这里找到它的概率越大',
    (show) => {
      return (
        cloudSection(100, 78) +
        (show
          ? rep(2, (j) => {
              const x = 108 + j * 29
              return (
                p(`M${x} 64h18v18h-18Z`, brick, 1.8) +
                l(x + 18, j ? 80 : 64, 209, j ? 102 : 41, brick, 1.5) +
                t(270, j ? 111 : 45, j ? '远核，较稀' : '近核，较密', edge, 14)
              )
            }) + t(273, 141, '同样大小的区域', teal, 13)
          : t(266, 58, '基态氢原子', ink, 15) + t(268, 92, '点密处意味着什么？', edge, 13)) +
        proof(show, '这是统计分布示意。一个氢原子只有一个电子', '同样小的体积内，点越密，找到电子的概率越大')
      )
    }
  )
  function orbit(x, y, name, n, e = -1, w = 29, options = {}) {
    const { display = true, flag = false, inked = false } = options
    return group(
      rep(n, (k) => {
        const u = x + (k - (n - 1) / 2) * w,
          hits = e < 0 ? -1 : Number(k < e) + Number(n + k < e)
        const c = flag && hits === 1 ? 'ochre' : inked ? 'jade' : 'slate'
        return (
          panel(u - w * 0.48, y - 17, w * 0.96, 34, c) +
          r(u - w * 0.48 + 3, y - 14, w * 0.96 - 6, 28, c === 'ochre' ? warm : c === 'jade' ? fog : ivory) +
          (hits < 0
            ? t(u, y + 5, '?', gray, 13)
            : rep(hits, (j) => {
                const a = u + (hits === 1 ? 0 : j ? 4.65 : -4.65),
                  b = j ? -1 : 1
                return arrow(a, y + 10 * b, a, y - 10 * b, j ? brick : pine, 1.95, 6.4)
              }))
        )
      }) + (display ? t(x, y - 26, name, ink, 14) : ''),
      `data-orbit="${name}" data-occupancy="${e}"`
    )
  }
  read(
    'CS11b',
    '第三能层包括三种能级，用方框表示能级中的轨道',
    '每个轨道容纳两个自旋相反的电子，九个轨道共容纳十八个电子',
    (show) => {
      return (
        rep(3, (j) => {
          const n = 1 + 2 * j,
            x = [43, 126, 263][j]
          return (
            orbit(x, 74, ['3s', '3p', '3d'][j], n, show ? 2 * n : -1, 29) +
            t(x, 127, show ? 2 * n + ' 个电子' : n + ' 个轨道', edge, 14)
          )
        }) +
        proof(
          show,
          '一个方框表示一个原子轨道，第三能层共几个轨道？',
          '共 1 + 3 + 5 = 9 个轨道，最多容纳 18 个电子'
        )
      )
    }
  )
  read(
    'CS11c',
    '把同一原子的两条发射谱线对应的波形画在相同的真空距离上',
    '甲的波长为乙的一半，光子能量与波长成反比，所以甲对应能量差是乙的两倍',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 46 + j * 67,
            c = j ? teal : brick
          return (
            t(30, y + 5, j ? '乙' : '甲', ink, 15) +
            l(58, y, 325, y, light, 1.6) +
            curve((u) => [58 + u, y - 17 * sin((2 * PI * u) / (j ? 132 : 66))], 0, 264, c, 2.6, 126) +
            dim(58, y - 25, j ? 190 : 124, y - 25, c, 4.5) +
            t(265, y - 20, show ? (j ? 'ΔE' : '2ΔE') : j ? 'λ乙' : 'λ甲', c, 14)
          )
        }) +
        proof(show, '横向距离相同，只比较波长，颜色用于区分', '光子能量 E = hc/λ。甲的波长减半，能量加倍')
      )
    }
  )
  read(
    'CS12a',
    '基态氧原子的二 p 能级有四个电子，在三个等能轨道中排布',
    '先让三个轨道各有一个自旋相同的电子，第四个才配对，留下两个未成对电子',
    (show) => {
      return (
        shells(84, 71, 8, [2, 6], 55, 'clay') +
        t(83, 144, '氧原子', edge, 13) +
        orbit(255, 73, '2p⁴', 3, show ? 4 : -1, 47, { flag: true }) +
        (show ? brace(232, 105, 325, '各有 1 个电子', teal) : t(255, 124, '4 个电子如何排？', edge, 14)) +
        proof(show, '同一能级的三个轨道能量相等', '四个电子按 2、1、1 排布，未成对电子有 2 个')
      )
    }
  )
  function outerOrbitals(show, selenium = false) {
    return (
      orbit(86, 74, '3d', 5, show ? 10 : -1, 27) +
      orbit(188, 74, '4s', 1, show ? 2 : -1, 31) +
      orbit(276, 74, '4p', 3, show ? (selenium ? 4 : 3) : -1, 33, { inked: selenium })
    )
  }
  read(
    'CS12b',
    '第 33 号元素扣去氩原子的十八个电子，补全其余轨道的占据情况',
    '余下十五个电子中十个在三 d 能级、两个在四 s 能级、三个在四 p 能级，元素为砷',
    (show) => {
      return (
        outerOrbitals(show) +
        t(179, 126, show ? 'As    [Ar] 3d¹⁰ 4s² 4p³' : '33 − 18 = 15 个电子', ink, 16) +
        proof(show, '每一组方框表示一个能级，按题目补齐电子', '先排 4s，再排 3d，余下 3 个分占 3 个 4p 轨道')
      )
    }
  )
  read(
    'CS12c',
    '铬的基态电子排布存在特殊性，同时考虑三 d 和四 s 能级',
    '铬的三 d 能级半充满，四 s 能级有一个电子，六个轨道都只有一个电子',
    (show) => {
      return (
        orbit(125, 70, '3d', 5, show ? 5 : -1, 35, { flag: true }) +
        orbit(281, 70, '4s', 1, show ? 1 : -1, 35, { flag: true }) +
        t(176, 125, show ? 'Cr    [Ar] 3d⁵ 4s¹' : 'Cr，原子序数 24', ink, 16) +
        proof(show, '两个能级都要检查，哪些电子还没有配对？', '3d 有 5 个单占轨道，4s 还有 1 个，共 6 个')
      )
    }
  )
  read(
    'CS12d',
    '由基态铜原子的轨道排布，判断铜原子失去两个电子后各轨道怎样变化',
    '先移去四 s 电子，再移去一个三 d 电子，铜离子三 d 能级保留九个电子',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 51 + j * 72
          return (
            t(41, y + 4, j ? 'Cu²⁺' : 'Cu', ink, 15) +
            orbit(159, y, '3d', 5, j ? (show ? 9 : -1) : 10, 30, { display: !j, flag: !!j }) +
            orbit(291, y, '4s', 1, j ? (show ? 0 : -1) : 1, 35, { display: !j })
          )
        }) +
        (show ? label(159, 92, '再失 1e⁻', brick, 13) + label(290, 92, '先失 1e⁻', teal, 13) : '') +
        proof(show, '上行为中性原子，问号表示占据情况待判断', '先失最外层的 4s 电子，Cu²⁺ 为 [Ar] 3d⁹')
      )
    }
  )
  read(
    'CS13a',
    '比较镁、铝和硅的三 s、三 p 电子排布，判断第一电离能的相对大小',
    '铝失去第一个三 p 电子比镁失去三 s 电子容易，三者中硅的第一电离能最大',
    (show) => {
      return (
        t(103, 20, '3s', ink, 14) +
        t(204, 20, '3p', ink, 14) +
        rep(3, (j) => {
          const y = 43 + j * 42
          return (
            t(43, y + 5, ['Mg', 'Al', 'Si'][j], ink, 15) +
            orbit(103, y, '3s', 1, 2, 30, { display: false }) +
            orbit(204, y, '3p', 3, j, 31, { display: false, flag: show && j === 1 }) +
            (show ? t(301, y + 5, ['居中', '最小', '最大'][j], j === 1 ? brick : teal, 13) : '')
          )
        }) +
        proof(
          show,
          '同周期相邻三种元素，先找最容易失去的那个电子',
          'Al 的 3p 电子较易失去，第一电离能 Al ＜ Mg ＜ Si'
        )
      )
    }
  )
  read(
    'CS13b',
    '从四个逐级电离能数值判断失去第几个电子时能量显著增大',
    '由二级到三级电离能跃升，外层较易失去两个电子，故最可能形成二价阳离子',
    (show) => {
      return (
        t(102, 21, '电离能 / (kJ/mol)', ink, 13) +
        rep(4, (j) => {
          const v = [740, 1450, 7730, 10500][j],
            x = 52 + j * 83,
            h = v * 0.0081
          return (
            panel(x - 23, 123 - h, 46, h, j >= 2 && show ? 'clay' : 'azure') +
            t(x, 117 - h, String(v), edge, 13) +
            t(x, 143, ['I₁', 'I₂', 'I₃', 'I₄'][j], ink, 14)
          )
        }) +
        (show ? arrow(150, 86, 187, 55, brick) + label(121, 70, '突跃', brick, 13) : '') +
        proof(show, '柱高按数据绘制，比较相邻两级的增幅', '失去第 3 个电子明显更难，最可能形成 X²⁺')
      )
    }
  )
  read(
    'CS13c',
    '比较羰基碳与氧的电负性，判断两者之间的共用电子偏向',
    '氧吸引共用电子的能力更强，氧端带部分负电，碳端带部分正电',
    (show) => {
      return (
        bond(85, 77, 272, 77, 2, edge, 22, 3.1) +
        node(86, 77, 'C', 30, 'slate') +
        node(274, 77, 'O', 30, 'clay') +
        t(179, 28, '电负性 O ＞ C', ink, 15) +
        (show
          ? rep(2, (j) => rep(2, (k) => charge(203 + 21 * k, 66 + 22 * j, true))) +
            t(88, 132, 'δ+', brick, 16) +
            t(271, 132, 'δ−', teal, 16) +
            arrow(138, 113, 222, 113, teal)
          : t(178, 128, '共用电子偏向哪一端？', edge, 14)) +
        proof(show, '只考虑 C=O 双键两端的部分电荷', '共用电子偏向氧，碳端带部分正电')
      )
    }
  )
  read(
    'CS13d',
    '由基态原子排布三 d 十、四 s 二、四 p 四，确定周期数、族序数和所在分区',
    '最高主量子数是四，价层为四 s 二和四 p 四，共六个价电子，位于第四周期第十六族 p 区',
    (show) => {
      return (
        outerOrbitals(true, true) +
        (show ? brace(168, 104, 325, '4s² + 4p⁴ 共 6 个', teal) : t(178, 127, '3d¹⁰ 4s² 4p⁴', ink, 17)) +
        proof(
          show,
          '看最高能层，再看最后填入的电子在哪个能级',
          '最高为第 4 层，属于第 4 周期、第 16 族、p 区'
        )
      )
    }
  )

  read(
    'CS21a',
    '金属导线内部的金属正离子与离域电子，观察外加电场下的运动',
    '金属正离子在原位附近振动，电子在电场作用下有与电场相反的定向移动，是导电载流子',
    (show) => {
      return (
        face(15, 24, 330, 113, 'slate', ice) +
        rep(12, (j) => {
          const x = 50 + (j % 6) * 52,
            y = 52 + 54 * Math.floor(j / 6)
          return ball(x, y, 13, 'ochre') + label(x, y + 5, '+', ink, 14)
        }) +
        rep(12, (i) => {
          const x = 75 + (i % 6) * 51,
            y = 65 + 28 * Math.floor(i / 6)
          return charge(x, y, true) + (show ? arrow(x - 10, y, x - 20, y, blue, 1.7, 5) : '')
        }) +
        arrow(100, 14, 271, 14, brick, 2.3) +
        label(179, 18, '电场方向', brick, 13) +
        proof(
          show,
          '图中标有正负电荷，谁能穿过一段金属导线？',
          '正离子在原位附近振动，离域电子逆电场方向漂移'
        )
      )
    }
  )
  read(
    'CS21b',
    '氨分子与氢离子结合生成铵根，追踪新键所需的一对电子',
    '氮把原来的一对孤电子提供给氢离子形成共价键，铵根中的四条氮氢键等价',
    (show) => {
      return (
        rep(3, (j) => {
          const [x, y] = xy(90, 75, 47, j * 120 + 60)
          return l(90, 75, x, y, ink, 2) + node(x, y, 'H', 13, 'slate')
        }) +
        node(90, 75, 'N', 18, 'azure') +
        (show
          ? rep(2, (i) => dot(119, 71 + i * 8, 3, brick)) +
            arrow(127, 75, 170, 75, brick, 2.2) +
            label(148, 54, '孤电子对', brick, 13)
          : '') +
        node(189, 75, 'H⁺', 16, 'slate') +
        arrow(215, 75, 253, 75, edge) +
        node(301, 75, 'NH₄⁺', 30, 'azure') +
        proof(show, '氨只画连接关系，观察 H⁺ 自身有没有电子', 'NH₃ 中的 N 提供一对电子，形成 N—H 键')
      )
    }
  )
  read(
    'CS21c',
    '配离子含两个双齿乙二胺和两个氯配体，区分配体的数目与配位原子的数目',
    '两个中性双齿配体共用四个氮原子配位，两个氯各配位一次，钴为正三价，配位数六',
    (show) => {
      const neighbors = [
        [45, 42],
        [45, 117],
        [182, 42],
        [182, 117],
        [114, 20],
        [114, 139],
      ]
      return (
        rep(
          2,
          (j) =>
            p(`M${j ? 182 : 45} 42 q${j ? 60 : -60} 37 0 75`, teal, 3.3) +
            label(j ? 213 : 15, 84, 'en', teal, 13)
        ) +
        rep(
          6,
          (j) =>
            l(114, 79, ...neighbors[j], edge, 2.4) +
            node(...neighbors[j], j < 4 ? 'N' : 'Cl', j < 4 ? 12 : 14, j < 4 ? 'azure' : 'jade')
        ) +
        node(114, 79, show ? 'Co³⁺' : 'Co', 21, 'ochre') +
        t(283, 39, '[Co(en)₂Cl₂]⁺', ink, 14) +
        t(281, 81, show ? '4 N + 2 Cl' : 'en 为双齿', edge, 14) +
        (show ? t(282, 120, 'x − 2 = +1', teal, 14) : '') +
        proof(show, '只画配位关系，en 整体电中性，氯配体各带 −1', 'Co 为 +3 价，有 6 个配位原子，配位数为 6')
      )
    }
  )
  function pentane(x, y, branched) {
    const centers = branched
      ? [
          [0, 0],
          [26, 0],
          [0, -20],
          [-26, 0],
          [0, 20],
        ]
      : [
          [-60, 7],
          [-30, -7],
          [0, 7],
          [30, -7],
          [60, 7],
        ]
    return g(
      x,
      y,
      rep(4, (i) => l(...centers[branched ? 0 : i], ...centers[i + 1], edge, 4)) +
        rep(5, (j) => ball(...centers[j], 10.6, 'slate'))
    )
  }
  read(
    'CS21d',
    '比较正戊烷和新戊烷碳骨架的形状，思考分子之间的接触情况',
    '正戊烷碳链较伸展，分子间可以有更充分的接触，色散作用较强，沸点较高',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 88 + j * 180
          return (
            pentane(x, show ? (j ? 37 : 42) : 68, !!j) +
            (show
              ? pentane(x, j ? 103 : 90, !!j) +
                dash(x - (j ? 12 : 63), j ? 70 : 66, x + (j ? 12 : 63), j ? 70 : 66, brick, 2.5)
              : '') +
            t(x, 147, j ? '新戊烷' : '正戊烷', ink, 14)
          )
        }) + proof(show, '只示碳骨架及相对形状，新戊烷不是平面分子', '正戊烷分子间接触更充分，通常沸点更高')
      )
    }
  )
  read(
    'CS21e',
    '比较乙醇与二甲醚的结构，检查两者是否都有直接与氧相连的氢',
    '只有乙醇能在自己的分子之间形成氧氢相连的氢键，克服这一作用需要更多能量',
    (show) => {
      return (
        chip(11, 13, 338, 58, ivory) +
        chip(11, 80, 338, 61, ice) +
        species(65, 42, 'C₂H₅—O', ink, 15) +
        bond(102, 42, 118, 42) +
        species(129, 42, 'H', brick, 16) +
        (show ? dash(142, 42, 218, 42, brick, 2, '4 4') + label(180, 31, '氢键', brick, 13) : '') +
        species(267, 42, 'O—C₂H₅', ink, 15) +
        bond(232, 34, 219, 20) +
        species(209, 18, 'H', brick, 14) +
        rep(2, (j) => species(87 + 179 * j, 110, 'CH₃—O—CH₃', ink, 15)) +
        proof(show, '上下分别是两分子乙醇、两分子二甲醚', '乙醇分子之间可形成 O—H···O 氢键，沸点较高')
      )
    }
  )
  read(
    'CS22a',
    '展开丙烯腈碳氮三键和碳碳双键，并逐一画出三个碳氢键',
    '六处原子连接各含一条西格玛键，双键中一条派键，三键中两条派键',
    (show) => {
      const pts = [
        [72, 88],
        [133, 53],
        [195, 89],
        [257, 125],
        [30, 64],
        [72, 135],
        [133, 17],
      ]
      const links = [
        [0, 1, 2],
        [1, 2, 1],
        [2, 3, 3],
        [0, 4, 1],
        [0, 5, 1],
        [1, 6, 1],
      ]
      return (
        links.map(([i, j, k]) => bond(...pts[i], ...pts[j], k, show ? teal : edge, 6, 2.35)).join('') +
        rep(7, (i) => node(...pts[i], i < 3 ? 'C' : i === 3 ? 'N' : 'H', i < 4 ? 14 : 11)) +
        (show
          ? label(84, 50, '1π', brick, 14) +
            label(243, 93, '2π', brick, 14) +
            label(264, 35, '每处 1σ', teal, 14)
          : label(265, 30, 'CH₂=CH—C≡N', ink, 14)) +
        proof(
          show,
          '先数原子间的连接，再看哪些连接是双键和三键',
          '6 处连接共 6σ，双键和三键另外有 1π + 2π = 3π'
        )
      )
    }
  )
  read(
    'CS22b',
    '比较三种二碳烃中碳碳键的核间距，省略碳氢键',
    '两碳原子间共用电子对数增多，核间距依次减小，乙烷碳碳键最长，乙炔最短',
    (show) => {
      return (
        rep(3, (j) => {
          const y = 29 + j * 46,
            d = show ? [154, 134, 120][j] : 139
          return (
            t(48, y + 6, ['乙烷', '乙烯', '乙炔'][j], ink, 15) +
            bond(104, y, 104 + d, y, j + 1, edge, 5, 2.5) +
            node(104, y, 'C', 15, 'slate') +
            node(104 + d, y, 'C', 15, 'slate') +
            (show ? t(311, y + 5, ['最长', '居中', '最短'][j], teal, 13) : '')
          )
        }) +
        proof(
          show,
          '左端对齐，题图只标键的类型，不表示真实键长',
          '同一对元素成键，通常 C—C 长于 C=C，C≡C 最短'
        )
      )
    }
  )
  read(
    'CS22c',
    '四氯化碳是正四面体分子，考察四个键的极性是否能彼此抵消',
    '正四面体的四个等强键偶极矢量和为零，分子整体没有永久偶极矩',
    (show) => {
      const v = [
        [-13.7, -55, 19.5],
        [55.4, -0.2, -23],
        [-2.5, 38.7, 45.8],
        [-39.2, 16.6, -42.3],
      ]
      return (
        g(
          103,
          88,
          rep(4, (i) => {
            const [x, y, z] = v[i],
              u = x * 1.16,
              w = y * 1.16
            return (
              (z < 0 ? dash(0, 0, u, w, gray, 3) : l(0, 0, u, w, edge, 5.5)) +
              (show ? arrow(u * 0.24, w * 0.24, u * 0.76, w * 0.76, brick, 2.7, 8) : '') +
              node(u, w, 'Cl', 14 + z / 24, 'jade')
            )
          }) + node(0, 0, 'C', 14, 'slate')
        ) +
        t(261, 47, 'CCl₄', ink, 17) +
        t(260, 81, '四个等价的键', ink, 14) +
        t(262, 119, show ? '矢量和为零' : '合偶极矩？', teal, 14) +
        proof(show, '立体投影，比较 C—Cl 的四个键偶极方向', '正四面体的四个键偶极彼此抵消，分子为非极性')
      )
    }
  )
})()
