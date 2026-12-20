'use strict'
// Diagrams for named chemistry papers. Each source is drawn from its
// own conditions. A preview (step zero) has no solution layer.
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    ivory,
    white,
    pine,
    teal,
    mint,
    fog,
    ice,
    blue,
    sea,
    brick,
    orange,
    rust,
    peach,
    warm,
    honey,
    sun,
    plum,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    xy,
    arc,
    tile,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const {} = inkMachines
  const { vessel, tube, conical, volumetric, bubbles, sediment, burette, droplet, glass, rim, clear, shade } =
    inkLab
  const { polygon, skeleton, ring, bond, species } = inkBonds
  const paper = '#f5faf7',
    night = '#143741'
  const badge = (x, y, msg, w = 0, c = pine, b = fog, n = 14) => tag(x, y, msg, c, n, w, b)
  const head = (msg, w = 0) => badge(180, 24, msg, w)
  const foot = (y, msg, c = pine, n = 14) => t(180, y, msg, c, n)
  const left = (x, y, msg, c = ink, n = 14) => t(x, y, msg, c, n, 'start')
  const right = (x, y, msg, c = ink, n = 14) => t(x, y, msg, c, n, 'end')
  const pin = (x, y) =>
    crisp(r(x - 2, y - 2, 5, 5, ink) + r(x - 1, y - 1, 3, 3, light) + r(x - 1, y - 1, 1, 1, white))
  function screen(x, y, w, h, hue = 'slate', bg = night) {
    return (
      panel(x, y, w, h, hue) +
      crisp(
        chip(x + 4, y + 4, w - 8, h - 8, ink) +
          r(x + 6, y + 6, w - 12, h - 12, bg) +
          r(x + 7, y + 6, w - 14, 1.5, bg === night ? '#355e62' : light)
      )
    )
  }
  function dots(x, y, n, hue = 'jade', radius = 7, step = 16) {
    return rep(n, (j) => ball(x + step * (j - (n - 1) / 2), y, radius, hue))
  }
  function frac(x, y, top, base, width, c = ink, n = 15) {
    return t(x, y - 9, top, c, n) + l(x - width / 2, y, x + width / 2, y, c, 1.55) + t(x, y + 21, base, c, n)
  }
  const benz = (x, y, s, start = -90, c = ink) => ring(x, y, s, [0, 2, 4], c, c, start)
  const chain = (pts, double = [], c = ink, accent = c) =>
    rep(pts.length - 1, (j) =>
      bond(...pts[j], ...pts[j + 1], double.includes(j) ? 2 : 1, double.includes(j) ? accent : c)
    )

  // Trim a bond to the ends of its two printed atom labels.
  function link(x, y, u, v, n = 1, c = ink, a = 8, b = 8, gap = 4) {
    const len = Math.hypot(u - x, v - y),
      dx = (u - x) / len,
      dy = (v - y) / len
    return bond(x + a * dx, y + a * dy, u - b * dx, v - b * dy, n, c, gap)
  }

  // The empirical formula fixes a ratio. No molecular multiplier or
  // sample amount is supplied by the question.
  {
    function packet(x, y, name, hue) {
      return g(
        x,
        y,
        panel(-40, -22, 80, 54, hue) +
          panel(-16, -30, 32, 11, hue) +
          r(-9, -27, 18, 5, night) +
          pin(-33, -15) +
          pin(32, -15) +
          chip(-23, -9, 46, 29, ivory) +
          t(0, 12, name, ink, 17)
      )
    }
    examFigure(
      'C2023-上海-8',
      '甲、乙两种有机物有相同的最简式',
      (i) => {
        if (!i)
          return (
            head('已知两种有机物的最简式相同') +
            packet(80, 90, '甲', 'jade') +
            packet(280, 90, '乙', 'ochre') +
            arrow(126, 94, 234, 94, teal, 2, 8, '', true) +
            t(180, 77, '比较', edge, 14) +
            foot(158, '分子组成　　元素含量　　燃烧耗氧') +
            foot(197, '什么量一定相同？', edge)
          )
        if (i === 1)
          return (
            head('从最简式到分子式，倍数可以不同') +
            t(180, 65, '最简式中碳的相对质量为 a，式量为 b', ink, 14) +
            rep(2, (j) => {
              const y = 110 + j * 48
              return (
                t(30, y, j ? '乙' : '甲', ink, 15) +
                t(87, y, j ? 'm 倍' : 'n 倍', edge, 15) +
                arrow(123, y - 5, 163, y - 5, teal, 2) +
                t(208, y, j ? '碳 ma' : '碳 na', blue, 15) +
                t(295, y, j ? '总 mb' : '总 nb', ink, 15)
              )
            }) +
            foot(199, '两项都随同一个倍数变化')
          )
        return (
          head('比较碳的质量分数') +
          rep(2, (j) => {
            const x = 95 + 170 * j
            return (
              t(x, 65, j ? '乙' : '甲', ink, 15) +
              frac(x, 106, j ? 'ma' : 'na', j ? 'mb' : 'nb', 59, ink, 16) +
              arrow(j ? 239 : 121, 128, j ? 207 : 153, 154, teal, 1.9)
            )
          }) +
          badge(180, 170, 'a / b', 79) +
          foot(206, '分子式可不同，碳的质量分数一定相同')
        )
      },
      [
        [
          '写出两种倍数',
          '最简式表示原子个数的最简整数比。由最简式变到分子式，其中碳的相对质量和整个式量都乘同一个正整数。',
        ],
        [
          '约去共同因子',
          String.raw`甲、乙的碳质量分数分别为 $\dfrac{na}{nb}$ 和 $\dfrac{ma}{mb}$，都等于 $a/b$。题目没有限定取样量，不能直接比较燃烧耗氧总量。`,
        ],
      ],
      225
    )
  }

  {
    function isomerList() {
      const structures = [
        'OHC—C*H(CH₃)—CH＝CH—CH₃',
        'OHC—C*H(CH₃)—CH₂—CH＝CH₂',
        'OHC—C*H(CH₃)—C(CH₃)＝CH₂',
        'OHC—C*H(CH₂CH₃)—CH＝CH₂',
        'OHC—CH₂—C*H(CH₃)—CH＝CH₂',
      ]
      return (
        head('按手性碳与醛基的相对位置分类') +
        rep(5, (j) => {
          const y = 61 + 32 * j
          return (
            panel(19, y - 16, 25, 22, j === 4 ? 'ochre' : 'jade') +
            label(31, y, j + 1, ink, 14) +
            left(57, y, structures[j], j === 4 ? brick : ink, 15)
          )
        }) +
        foot(228, '前四种相邻，最后一种隔一个亚甲基')
      )
    }
    examFigure(
      'C2023-山东-12',
      '重排产物 Y 的碳骨架及异构体筛选条件',
      (i) => {
        if (!i)
          return (
            head('重排产物 Y') +
            chain(
              [
                [57, 121],
                [107, 92],
                [157, 121],
                [207, 92],
                [257, 121],
                [307, 92],
              ],
              [4]
            ) +
            bond(107, 92, 107, 52, 2) +
            species(107, 52, 'O', brick, 17) +
            t(180, 158, '筛选 Y 的同分异构体', ink, 15) +
            foot(193, '同时含醛基、碳碳双键和手性碳') +
            foot(229, '不计立体异构', edge)
          )
        if (i === 1)
          return (
            head('Y 为 C₆H₁₀O，不饱和度为 2') +
            t(180, 65, '一个给醛基，一个给碳碳双键', ink, 14) +
            bond(131, 139, 231, 139) +
            bond(180, 96, 180, 181) +
            species(180, 139, 'C*', teal, 17) +
            species(114, 139, 'OHC', brick, 15) +
            species(240, 139, 'R₁', ink, 15) +
            species(180, 93, 'H', ink, 15) +
            species(180, 184, 'R₂', ink, 15) +
            foot(227, '先看相邻的情形，R₁ 和 R₂ 必须不同')
          )
        return isomerList()
      },
      [
        [
          '给手性碳分配支链',
          String.raw`若手性碳紧挨醛基，其余四个碳分给两个不同的烃基，可按 $1+3$ 或 $2+2$ 分配。其中一个烃基含碳碳双键。图中星号标记手性碳，只表示连接关系。`,
        ],
        [
          '再检查不相邻的情形',
          String.raw`$1+3$ 有三种，$2+2$ 有乙基和乙烯基相配的一种。手性碳与醛基之间插入一个亚甲基时，还有图中第 5 种。合计五种，不能漏掉支链位置的变化。`,
        ],
      ],
      248
    )
  }

  // The optical switch. Both views use the same fused indole drawing.
  // The spiro C—O edge opens while the nitrogen gains a π bond to carbon.
  {
    function spiro(open, i) {
      const c = i ? brick : ink,
        z = i ? teal : ink
      const frame =
        benz(0, 0, 24) +
        chain([
          [20.78, -12],
          [45, -20],
          [60, 0],
        ]) +
        chain([
          [33, -42],
          [45, -20],
          [63, -37],
        ]) +
        chain([
          [20.78, 12],
          [45, 20],
          [45, 43],
        ]) +
        bond(45, 20, 60, 0, open ? 2 : 1, open ? z : ink, 4.2) +
        species(45, 20, 'N', plum, 15) +
        (open ? species(58, 21, '+', plum, 14) : '')
      return (
        frame +
        (open
          ? chain(
              [
                [60, 0],
                [86, 0],
                [108, -13],
                [130.22, 0],
              ],
              [1]
            ) +
            benz(151, 12, 24) +
            bond(130.22, 24, 108, 36) +
            species(107, 36, 'O⁻', brick, 15)
          : chain(
              [
                [60, 0],
                [73, -22.52],
                [99, -22.52],
                [112, -0.52],
              ],
              [1]
            ) +
            benz(125, 22, 26, -120) +
            bond(99, 22, 73, 22) +
            bond(73, 22, 60, 0, 1, c) +
            species(73, 22, 'O', brick, 15)) +
        (i ? o(60, 0, 5, 'none', open ? z : c, 1.5) : '')
      )
    }
    examFigure(
      'C2023-辽宁-6',
      '光照下螺吡喃的闭环和开环结构',
      (i) => {
        if (i === 2)
          return (
            head('两式逐项核对原子数') +
            rep(2, (j) => {
              const y = 79 + 73 * j
              return (
                t(44, y, j ? '开环' : '闭环', ink, 14) +
                rep(4, (k) => {
                  const x = 121 + 57 * k
                  return (
                    panel(x - 22, y - 25, 44, 39, ['slate', 'azure', 'iris', 'clay'][k]) +
                    label(x, y, ['C₁₉', 'H₁₉', 'N', 'O'][k], ink, 15)
                  )
                })
              )
            }) +
            foot(205, '分子式均为 C₁₉H₁₉NO') +
            foot(238, '成键方式不同，互为同分异构体')
          )
        return (
          g(95, 53, spiro(false, i)) +
          g(95, 157, spiro(true, i)) +
          t(36, 58, '闭环', ink, 15) +
          t(36, 162, '开环', ink, 15) +
          (i
            ? t(298, 59, 'C—O', brick, 15) + t(298, 162, 'C＝N⁺', teal, 15)
            : arrow(293, 72, 293, 134, teal, 2) +
              arrow(311, 134, 311, 72, teal, 2) +
              t(273, 107, 'hν₁', edge, 14) +
              t(332, 107, 'hν₂', edge, 14)) +
          foot(239, i ? '圈出同一个碳，追踪它与 O、N 的连接' : '改变光照，两种结构可以互相转化')
        )
      },
      [
        [
          '追踪开环位置',
          String.raw`闭环时，圈出的碳分别与氧、氮形成单键。开环后它与氧之间的键断开，与氮之间变为双键，氧、氮分别带负电荷和正电荷。`,
        ],
        [
          '比较组成与结构',
          String.raw`开闭环没有引入或脱去原子，分子式都是 $\ce{C19H19NO}$。两者的原子连接关系不同，符合构造异构的判据。`,
        ],
      ],
      259
    )
  }

  // Symmetry in dibenzo-18-crown-6. Hydrogen sites are marked only after
  // the solution opens. The structure is the free ligand in the paper.
  {
    function crownBridge(s, i) {
      const y = (a) => 110 + s * a
      const row = [
        [85.98, y(15)],
        [120, y(31)],
        [120, y(62)],
        [150, y(79)],
        [180, y(62)],
        [210, y(79)],
        [240, y(62)],
        [240, y(31)],
        [274.02, y(15)],
      ]
      return (
        chain(row) +
        [1, 4, 7].map((j) => species(...row[j], 'O', brick, 15)).join('') +
        (i === 2
          ? [2, 3, 5, 6]
              .map((j, k) => {
                const [x, b] = row[j],
                  outer = k === 0 || k === 3,
                  c = outer ? plum : teal
                return (
                  dot(x, b, 3.8, c) +
                  t(
                    x + (k < 2 ? -1 : 1) * (outer ? 20 : 3),
                    b + s * (outer ? 3 : 16) + 5,
                    outer ? 'u' : 'v',
                    c,
                    14
                  )
                )
              })
              .join('')
          : '')
      )
    }
    function arylPair(i) {
      return rep(2, (j) => {
        const x = 60 + j * 240
        return (
          benz(x, 110, 30) +
          (i
            ? [0, 3, ...(j ? [1, 2] : [4, 5])]
                .map((n) => {
                  const theta = -90 + 60 * n
                  const c = n % 3 ? blue : brick
                  const [a, b] = xy(x, 110, 48, theta)
                  return dot(...xy(x, 110, 30, theta), 3.8, c) + t(a, b + 5, n % 3 ? 'b' : 'a', c, 14)
                })
                .join('')
            : '')
        )
      })
    }
    examFigure(
      'C2023-辽宁-8',
      '冠醚 c 的两个芳环和两段醚链',
      (i) =>
        (i ? dash(180, 16, 180, 202, light, 1.4) + dash(15, 110, 345, 110, light, 1.4) : '') +
        arylPair(i) +
        crownBridge(-1, i) +
        crownBridge(1, i) +
        chip(131, 97, 98, 24, paper) +
        (i === 0
          ? t(180, 115, '冠醚 c', pine, 15)
          : i === 1
            ? t(180, 115, '芳环上的氢', ink, 14)
            : t(180, 115, '再看亚甲基', ink, 14)) +
        foot(
          234,
          ['观察未与 K⁺ 结合时的分子结构', 'a、b 两类位置各有 4 个芳香氢', 'u、v 两类位置各有 8 个亚甲基氢'][
            i
          ]
        ) +
        foot(262, ['比较不同位置的氢所处的化学环境', '虚线用于比较结构的对称性', '共有 4 组等效氢'][i], edge),
      [
        [
          '先在芳环上配对',
          '把图左右、上下分别对照。每个苯环上靠近醚氧取代位置的一对氢记为 a，较远的一对记为 b，两个苯环彼此等效。',
        ],
        [
          '从两端向醚链中部数',
          String.raw`每段醚链有两类 $\ce{CH2}$。一类紧邻接在苯环上的氧，另一类紧邻中间的氧。按题中的结构对称性，氢谱应有 $2+2=4$ 组峰。`,
        ],
      ],
      282
    )
  }

  {
    function sweetWormwood(x, y) {
      const twig = g(
        0,
        0,
        crisp(
          f('M0 0h3v-9h-2v-9h-3v-6h-3v-7h-3v-8h-3v-5h-3v11h3v8h3v7h4v8h2Z', pine) +
            f('M-4 -22h-7v-4h-6v-4h-5v-3h-5v6h5v5h7v-2h3v5h8Z', teal) +
            f('M-10 -34v-5h-4v-4h-3v-4h-3v4h1v5h3v4Z', '#4c9f5e') +
            f('M-5 -25h5v-5h5v-5h2v-4H2v4h-5v5h-4Z', '#428b53') +
            r(-12, -42, 3, 6, honey) +
            r(-17, -40, 2, 4, sun) +
            r(-24, -30, 4, 2, mint)
        )
      )
      return g(
        x,
        y,
        crisp(r(-2, -79, 4, 79, pine) + r(0, -76, 1, 74, '#83bf67')) +
          rep(5, (j) => g(0, -j * 12, twig, j % 2 ? 51 : -18, 1 - j * 0.06)) +
          rep(5, (j) => ball(j % 2 ? 3 : -4, -75 - j * 5, 3.2, 'ochre'))
      )
    }
    examFigure(
      'C2024-山东-7',
      '青蒿素研究中的分离与结构分析',
      (i) => {
        if (!i)
          return (
            head('从植物到样品，再到结构信息') +
            sweetWormwood(65, 144) +
            conical(182, 145, '#c3d98c', 1.16) +
            arrow(108, 109, 137, 109, teal, 2) +
            arrow(226, 109, 253, 109, teal, 2) +
            screen(260, 73, 72, 66, 'slate') +
            t(296, 116, '？', ivory, 23) +
            shelf(21, 145, 340, 8, 'sand') +
            t(65, 181, '青蒿', ink, 14) +
            t(182, 181, '提取液', ink, 14) +
            t(296, 181, '样品分析', ink, 14) +
            foot(222, '各项研究需要哪些证据？')
          )
        if (i === 1)
          return (
            head('核磁共振氢谱能说明什么') +
            screen(21, 52, 152, 109, 'slate') +
            l(38, 140, 156, 140, '#6ea9ad', 1.4) +
            p('M40 140H55L56 119L57 140H61L62 98L63 140H68L69 119L70 140H115L116 86L117 140H150', mint, 1.8) +
            t(61, 84, 'a', ivory, 14) +
            t(116, 75, 'b', ivory, 14) +
            left(192, 84, '信号组数', pine, 15) +
            left(192, 110, '氢的环境种类', edge, 14) +
            left(192, 144, '积分面积比', pine, 15) +
            left(192, 170, '对应氢的个数比', edge, 14) +
            foot(215, '原理示意，未绘制青蒿素实测谱', edge)
          )
        return (
          head('把检测对象与方法配对') +
          rep(3, (j) => {
            const y = 68 + j * 49
            return (
              t(77, y, ['晶体结构', '官能团', '相对分子质量'][j], ink, 14) +
              arrow(145, y - 5, 201, y - 5, j === 2 ? brick : teal, 2.1) +
              t(271, y, ['X 射线衍射', '红外光谱', '质谱信息'][j], j === 2 ? brick : teal, 15)
            )
          }) +
          foot(217, '仅凭氢谱不能直接测出相对分子质量')
        )
      },
      [
        [
          '区分峰组与积分',
          '同一组氢的信号可以裂分为多条细线。判断氢的化学环境要数信号组，确定不同环境下氢的个数比要比较积分面积。',
        ],
        [
          '选择合适的证据',
          '提取液可经萃取得到。晶体结构和官能团各有相应的分析方法。相对分子质量通常借助质谱中的分子离子信息确定，不能从氢谱直接读出。',
        ],
      ],
      240
    )
  }

  // The exam excludes an ether linkage. Heights are omitted: this
  // schematic marks only the peak positions needed for the argument.
  {
    function bandAxis(x, y, name, places, labels, values) {
      const at = (q) => x + q * 126
      return (
        t(x + 63, y - 82, name, ink, 14) +
        l(x, y, x + 126, y, edge, 1.55) +
        labels
          .map((n, j) => {
            const u = at(j / (labels.length - 1))
            return l(u, y, u, y + 5, edge, 1.2) + t(u, y + 23, n, edge, 13)
          })
          .join('') +
        places
          .map((q, j) => {
            const u = at(q)
            return (
              l(u, y - 1, u, y - 44, j === values ? brick : teal, 2.2) +
              (j === values ? dot(u, y - 48, 3.1, brick) : '')
            )
          })
          .join('')
      )
    }
    examFigure(
      'C2024-浙江（6月）-9',
      '含碳氢氧且无醚键的有机物 A 的谱图位置示意',
      (i) => {
        if (!i)
          return (
            head('A 只含 C、H、O，红外显示无醚键') +
            bandAxis(29, 144, '质谱　m/z', [60 / 80], ['0', '20', '40', '60', '80'], -1) +
            bandAxis(204, 144, '氢谱　δ', [0.1, 0.445, 0.585, 0.752], ['4', '3', '2', '1', '0'], -1) +
            foot(204, '标出一个质谱峰位和氢谱各组位置，不示强度', edge)
          )
        if (i === 1)
          return (
            head('质荷比 60 的分子离子峰与四组氢信号') +
            t(180, 67, '先考虑分子式 C₃H₈O', ink, 15) +
            ['CH₃', 'CH₂', 'CH₂', 'OH']
              .map((s, j) => {
                const x = 63 + 78 * j
                return (
                  species(x, 110, s, [blue, pine, plum, brick][j], 17) +
                  (j < 3 ? bond(x + 19, 110, x + 59, 110) : '') +
                  dots(x, 152, [3, 2, 2, 1][j], ['azure', 'jade', 'iris', 'clay'][j], 6, 14)
                )
              })
              .join('') +
            foot(204, '1-丙醇有四类氢，每个圆点代表一个氢')
          )
        return (
          head('检查羟基所连碳的位置') +
          t(86, 76, 'CH₃CH₂CH₂OH', ink, 15) +
          t(273, 76, 'CH₃CH₂CHO', ink, 15) +
          arrow(152, 71, 210, 71, teal, 1.9) +
          t(180, 57, '氧化', teal, 13) +
          t(180, 116, '伯醇可氧化为丙醛', edge, 14) +
          badge(99, 159, '醇羟基与钠', 125) +
          arrow(173, 154, 230, 154, teal, 2) +
          t(275, 159, 'H₂↑', blue, 17) +
          foot(205, '羟基上的氢可被钠置换')
        )
      },
      [
        [
          '用峰组复核结构',
          String.raw`题中说明没有醚键。结合质荷比 $60$ 及氢谱四组信号的位置，可判断为 $\ce{CH3CH2CH2OH}$。若为 2-丙醇，两个甲基等效，只有三种氢。`,
        ],
        [
          '由结构判断性质',
          String.raw`羟基在链端，这种伯醇催化氧化可生成丙醛，无法直接得到丙酮。它的醇羟基能与钠反应放出 $\ce{H2}$。`,
        ],
      ],
      226
    )
  }

  // The local task is to connect the two hydrolysis products of isomer I.
  {
    function amino(x, y) {
      return g(
        x,
        y,
        bond(-18, 0, 21, 0) +
          bond(46, 0, 83, 0) +
          bond(34, 10, 34, 41) +
          species(-37, 0, 'H₃C', ink, 16) +
          species(34, 0, 'CH', ink, 16) +
          species(104, 0, 'COOH', brick, 15) +
          species(34, 47, 'NH₂', teal, 15)
      )
    }
    examFigure(
      'C2025-上海-25',
      'F 的同分异构体 I 水解得到 J 和 K 的条件',
      (i) => {
        if (!i)
          return (
            head('第（7）小题　从水解产物寻找 I') +
            t(28, 81, 'F', ink, 16) +
            p('M60 103L97 91L119 121L97 151L60 139Z', ink, 2) +
            bond(96, 99, 112, 121, 1, ink, 4, 1.7) +
            species(55, 139, 'HN', plum, 15) +
            bond(97, 151, 111, 170) +
            left(113, 178, 'COOH', brick, 14) +
            bond(97, 91, 119, 69.5) +
            benz(138.92, 58, 23) +
            t(276, 75, 'I 与 F 同分异构', edge, 14) +
            arrow(276, 90, 276, 135, teal, 2) +
            left(292, 118, '水解', edge, 14) +
            t(276, 160, 'J ＋ K', ink, 16) +
            foot(205, 'J 为含三个碳的 α-氨基酸') +
            foot(229, 'K 遇 FeCl₃ 显色，环氢个数比为 2∶2')
          )
        if (i === 1)
          return (
            head('先确定两个片段的组成') +
            t(92, 65, 'J　丙氨酸', ink, 14) +
            g(36, 107, amino(20, 0)) +
            t(265, 65, 'K　取代酚', ink, 14) +
            benz(263, 120, 29, 0) +
            bond(234, 120, 209, 120) +
            species(201, 120, 'HO', brick, 14) +
            bond(292, 120, 315, 120) +
            species(329, 120, 'R', ink, 15) +
            t(268, 163, '对位取代', edge, 14) +
            foot(200, 'I 为 C₁₁H₁₁NO₂，水解多出一分子水') +
            foot(231, '扣去 J，得 K 为 C₈H₆O', edge)
          )
        return (
          head('选用乙炔基，接回酯键') +
          chain([
            [22, 131],
            [61, 107],
            [104, 131],
          ]) +
          bond(61, 107, 61, 72) +
          species(61, 68, 'NH₂', teal, 15) +
          bond(104, 131, 104, 168, 2, brick) +
          species(104, 178, 'O', brick, 16) +
          bond(104, 131, 141, 109, 1, brick) +
          species(150, 104, 'O', brick, 16) +
          bond(159, 104, 181, 104) +
          benz(215, 104, 34, 0) +
          bond(249, 104, 276, 104) +
          bond(286, 104, 306, 104, 3, teal) +
          species(279, 104, 'C', teal, 15) +
          species(319, 104, 'CH', teal, 15) +
          foot(205, '单键氧与对乙炔基苯基相连') +
          foot(235, '酰基来自丙氨酸的羧基', edge)
        )
      },
      [
        [
          '由水解倒推分子式',
          String.raw`三个碳的 α-氨基酸 J 是丙氨酸。用 I 的分子式加一分子水再减去 $\ce{C3H7NO2}$，得到 K 的分子式 $\ce{C8H6O}$。两组各两个环氢提示可试对位二取代。`,
        ],
        [
          '核对酯键两端',
          String.raw`K 需保留酚羟基。除苯环和羟基外还剩两个碳和一个氢，可接 $\ce{\bond{-}C#CH}$。将丙氨酸的羧基与 K 的酚羟基连成酯，即得一种符合条件的 I。`,
        ],
      ],
      254
    )
  }

  {
    function conjugate(y, product, i) {
      const units = product ? ['CH', 'CH', 'CH', 'CH'] : ['C', 'C', 'CH₂', 'CH₂']
      const centers = [113, 166, 219, 272]
      const depth = product ? [2, 1, 2] : [3, 1, 1]
      return (
        species(22, y, 'R₁', edge, 15) +
        bond(36, y, 58, y) +
        species(66, y, 'C', ink, 16) +
        bond(66, y + 9, 66, y + 28, 2) +
        species(66, y + 37, 'O', brick, 15) +
        bond(74, y, 99, y) +
        rep(4, (j) => {
          const x = centers[j],
            c = i && depth[j] > 1 ? (product ? teal : brick) : ink
          const size = (s) => (s === 'C' ? 8 : s === 'CH' ? 14 : 17)
          return (
            species(x, y, units[j], ink, 15) +
            bond(
              x + size(units[j]),
              y,
              j === 3 ? 322 : centers[j + 1] - size(units[j + 1]),
              y,
              depth[j] || 1,
              c
            ) +
            (i === 1 ? dots(x, y + 30, product ? 1 : j < 2 ? 0 : 2, 'ochre', 5.5, 13) : '')
          )
        }) +
        species(336, y, 'R₂', edge, 15)
      )
    }
    examFigure(
      'C2025-天津-10',
      '同一羰基两侧的取代基及反应前后的碳链',
      (i) => {
        if (i === 2)
          return (
            head('原子种类和个数不变，化学键改变') +
            rep(2, (j) => {
              const y = 86 + j * 73,
                c = j ? teal : brick
              return (
                t(44, y + 5, j ? '产物' : '原料', edge, 14) +
                rep(j ? 2 : 1, (k) => {
                  const x = 124 + 87 * k + (j ? 0 : 44)
                  return (
                    species(x - 23, y, 'C', ink, 15) +
                    species(x + 23, y, 'C', ink, 15) +
                    bond(x - 15, y, x + 15, y, j ? 2 : 3, c)
                  )
                }) +
                t(294, y + 5, j ? '两处双键' : '一处三键', c, 14)
              )
            }) +
            foot(216, '摩尔质量相同，红外特征吸收不同')
          )
        return (
          head(i ? '圆点表示中间四个碳所带的氢' : '比较钌催化反应前后的结构') +
          conjugate(59, false, i) +
          arrow(176, 101, 176, 129, teal, 1.9) +
          conjugate(150, true, i) +
          foot(223, i ? '氢的分布改变，中间四个碳仍共带四个氢' : '两式横排表示连接次序，不表示键角')
        )
      },
      [
        [
          '核对原子数',
          String.raw`两式中的取代基分别相同。只看羰基与 $\mathrm{R}_2$ 之间的四个碳。原来所连氢的个数依次为 $0,0,2,2$，反应后变为 $1,1,1,1$。两端基团没变，摩尔质量相同。`,
        ],
        [
          '再看化学键',
          '中间一根碳碳三键变成两根碳碳双键，键的振动特征改变。即使摩尔质量相同，也不能说两份红外光谱相同。',
        ],
      ],
      244
    )
  }

  {
    function relic(x, y, j) {
      if (!j)
        return g(
          x,
          y,
          crisp(
            rep(
              5,
              (n) =>
                panel(-26 + n * 11, -27 + (n % 2) * 2, 10, 53, 'sand') +
                rep(3, (k) => r(-23 + n * 11, -13 + k * 11, 4, 2, '#624935'))
            ) +
              r(-29, -20, 60, 3, edge) +
              r(-29, 14, 60, 3, edge)
          )
        )
      if (j === 1)
        return g(
          x,
          y,
          o(0, 0, 28, '#88cead', edge, 2) +
            o(0, 0, 24, '#a6d8bc', teal, 1) +
            rep(12, (k) => dot(...xy(0, 0, 18, 30 * k), 1.9, teal)) +
            o(0, 0, 10, paper, pine, 2) +
            arc(0, 0, 26, -155, -55, white, 1.7)
        )
      if (j === 2)
        return g(
          x,
          y,
          crisp(
            f('M-31 -14H31V-5H27V8H22V14H12V21H-12V14H-22V8H-27V-5H-31Z', '#4d2927') +
              r(-29, -12, 58, 6, '#d35231') +
              r(-25, -6, 50, 10, '#8b3f35') +
              rep(5, (k) => r(-22 + 10 * k, -2, 4, 3, honey)) +
              r(-20, 5, 40, 4, '#bf4d35') +
              r(-9, 15, 18, 3, honey)
          )
        )
      return g(
        x,
        y,
        tile(
          -27,
          -31,
          [
            '....00000....',
            '...0122210...',
            '....01210....',
            '....01210....',
            '...0112110...',
            '..014222210..',
            '.01432222210.',
            '0143222222110',
            '0142222222110',
            '0130000000310',
            '0132111112310',
            '0112222222110',
            '.01122221110.',
            '..011111110..',
            '...0000000...',
          ],
          ['#4e342a', '#8f5335', '#bd7d44', '#eeb957', '#fff0c2'],
          4
        )
      )
    }
    examFigure(
      'C2025-安徽-2',
      '竹简、玉器、漆器和古酒的检测目标',
      (i) => {
        if (i < 2)
          return (
            head(i ? '对照研究对象和可测的信息' : '四种文物研究，需要四类信息') +
            rep(4, (j) => {
              const x = 51 + 86 * j
              return (
                relic(x, 89, j) +
                t(x, 149, ['竹简', '玉器', '漆器', '古酒'][j], ink, 14) +
                t(x, 180, ['年代', '晶体结构', '表层元素', '分子质量'][j], edge, 14) +
                (i
                  ? t(x, 214, ['¹⁴C 断代', 'X 射线衍射', '原子光谱', '？'][j], j === 3 ? brick : teal, 14)
                  : '')
              )
            }) +
            shelf(13, 123, 347, 7, 'sand') +
            (!i ? foot(218, '哪一个检测方法与目标不符？') : '')
          )
        return (
          head('古酒中有机分子的质量怎样测') +
          split(180, 47, 126) +
          ball(46, 90, 11, 'slate') +
          ball(129, 90, 11, 'clay') +
          p('M58 90h7l4-8 8 16 8-16 8 16 8-16 8 16 4-8h6', teal, 1.9) +
          screen(209, 52, 116, 76, 'slate') +
          t(267, 98, 'm / z', ivory, 20) +
          t(87, 155, '键的振动', ink, 15) +
          t(267, 155, '离子的质荷比', ink, 15) +
          t(87, 190, '红外光谱', edge, 14) +
          t(267, 190, '质谱', teal, 14) +
          foot(226, '推断相对分子质量应寻找分子离子信息')
        )
      },
      [
        [
          '区分材料和检测目的',
          String.raw`竹简断代可用 $\ce{^{14}C}$，晶体结构可用 X 射线衍射分析。不同元素的原子光谱有特征谱线，可用于元素鉴别。`,
        ],
        [
          '分清振动与质量',
          '红外光谱主要用于分析化学键和官能团。它不能直接给出古酒中有机物的相对分子质量，后者可借助质谱中的分子离子信息判断。',
        ],
      ],
      246
    )
  }

  {
    function phosphorusRing(x, y, extra, focus) {
      const strong = extra && focus ? brick : ink
      const side = focus ? teal : ink
      return g(
        x,
        y,
        link(0, -23, extra ? -35 : 0, -54, 1, ink, 9, 12) +
          species(extra ? -35 : 0, -54, 'Ph', edge, 14) +
          (extra ? link(0, -23, 35, -54, 2, strong, 8, 12) + species(35, -54, 'Se', strong, 14) : '') +
          species(0, -23, 'P', strong, 15) +
          rep(2, (j) => {
            const k = j ? 1 : -1
            return (
              link(0, -23, 38 * k, 1, 1, side, 8, 11) +
              species(38 * k, 1, 'Se', side, 14) +
              link(38 * k, 1, 24 * k, 37, 1, side, 9, 8) +
              species(24 * k, 37, 'P', ink, 15) +
              link(24 * k, 37, 50 * k, 61, 1, ink, 8, 11) +
              species(50 * k, 61, 'Ph', edge, 14)
            )
          }) +
          bond(-16, 37, 16, 37)
      )
    }
    examFigure(
      'C2025-海南-11',
      '含硒产物 Ⅱ 和 Ⅳ 的成键位置，Ph 表示苯基',
      (i) => {
        if (i === 2)
          return (
            head('检查归属于 P＝Se 的吸收') +
            phosphorusRing(82, 111, false, true) +
            t(82, 213, '纯 Ⅳ', ink, 15) +
            t(256, 79, '待检样品', ink, 14) +
            t(256, 112, '出现 P＝Se 吸收峰', brick, 14) +
            arrow(256, 130, 256, 157, brick, 2) +
            t(256, 187, '另含有这种键的物质', ink, 14) +
            t(256, 217, '样品不纯', pine, 15)
          )
        return (
          head(i ? '分别检查桥连硒和端位硒' : '比较含硒产物　Ph 表示苯基') +
          phosphorusRing(87, 111, true, i) +
          phosphorusRing(273, 111, false, i) +
          t(87, 211, i ? 'Ⅱ 有 P＝Se' : 'Ⅱ', i ? brick : ink, 15) +
          t(273, 211, i ? 'Ⅳ 无 P＝Se' : 'Ⅳ', i ? teal : ink, 15)
        )
      },
      [
        ['逐键核对', 'Ⅱ 顶部的磷与末端的硒形成双键。Ⅳ 中两个硒原子都位于环内，各用两根单键连接相邻的磷。'],
        [
          '由特征吸收判断纯度',
          String.raw`若标为 Ⅳ 的样品出现能明确归属于 $\ce{P=Se}$ 的吸收峰，就有其他含该键的物质混入。仅凭这一条峰不能确定混入的具体物质。`,
        ],
      ],
      237
    )
  }

  // Shared starting compound for the Shanghai spectroscopy questions.
  // Methoxy and carboxymethyl groups occupy meta positions.
  function methoxyAcid(x, y, s, focus = 0) {
    const h = 0.8660254 * s,
      k = focus === 1 ? teal : ink,
      j = focus === 1 ? brick : ink
    return (
      benz(x, y, s) +
      bond(x - h, y + s / 2, x - h - 27, y + s / 2 + 16, 1, k) +
      right(x - h - 29, y + s / 2 + 21, 'H₃CO', k, 15) +
      bond(x + h, y + s / 2, x + h + 23, y + s / 2 + 14) +
      bond(x + h + 23, y + s / 2 + 14, x + h + 46, y + s / 2) +
      left(x + h + 48, y + s / 2 + 5, 'COOH', j, 15)
    )
  }
  {
    function aromatic(i) {
      const complete = i === 2
      return (
        benz(176, 112, 46, 0) +
        bond(130, 112, 96, 112, 1, brick) +
        species(79, 112, 'HO', brick, 16) +
        bond(222, 112, 252, 112, 1, brick) +
        species(280, 112, 'COOH', brick, 16) +
        dash(135, 112, 217, 112, light, 1.2) +
        rep(2, (j) => {
          const d = j ? 1 : -1
          return (
            bond(153, 112 + d * 39.84, 141, 112 + d * 60, 1, complete ? teal : gray) +
            species(134, 112 + d * 69, complete ? 'H₃C' : '？', complete ? teal : gray, 15) +
            (complete
              ? bond(199, 112 + d * 39.84, 211, 112 + d * 60, 1, blue) +
                species(218, 112 + d * 69, 'H', blue, 15)
              : '')
          )
        })
      )
    }
    examFigure(
      'C2026-上海-14',
      '化合物 A 的结构及其芳香族异构体的三条线索',
      (i) => {
        if (!i)
          return (
            head('A 的同分异构体满足哪些条件') +
            methoxyAcid(147, 77, 32) +
            t(147, 139, 'A', ink, 15) +
            badge(90, 176, '遇 FeCl₃ 显色', 147, blue, ice) +
            badge(270, 176, '遇 NaHCO₃ 放出 CO₂', 167, brick, warm, 13.5) +
            foot(215, '氢谱有四组峰，氢原子数之比 1∶1∶2∶6')
          )
        return (
          (i === 1 ? foot(20, '酚羟基与羧基先按对位尝试') : foot(20, '一种可行的对称结构')) +
          aromatic(i) +
          foot(218, i === 1 ? '苯环和羧基共用去 7 个碳，还剩 2 个' : '两个甲基共 6 个氢，两处环氢彼此等效')
        )
      },
      [
        [
          '由反应找官能团',
          String.raw`由 A 数出分子式 $\ce{C9H10O3}$。显色提示酚羟基，遇碳酸氢钠放气提示羧基。把两者放在苯环对位，再为两侧留出对称的取代位置。`,
        ],
        [
          '对照四组氢',
          '在羟基邻位各接一个甲基，得到 4-羟基-3,5-二甲基苯甲酸。酚羟基氢、羧基氢各一个，环氢两个，两个等效甲基共六个氢。',
        ],
      ],
      237
    )
  }

  {
    examFigure(
      'C2026-上海-9',
      '检测有机物 A 所含官能团的仪器分析方法',
      (i) => {
        if (!i)
          return (
            head('从 A 的结构出发选择分析方法') +
            methoxyAcid(152, 92, 45) +
            t(152, 165, 'A', ink, 15) +
            foot(205, '检测目标是分子中含有哪些官能团')
          )
        if (i === 1)
          return (
            head('分清同一分子中的两类含氧结构') +
            methoxyAcid(150, 87, 40, 1) +
            arrow(69, 140, 69, 164, teal, 2) +
            arrow(254, 123, 254, 164, brick, 2) +
            t(69, 189, '醚键', teal, 15) +
            t(254, 189, '羧基', brick, 15) +
            t(69, 218, 'C—O—C', edge, 14) +
            t(254, 218, '含 C＝O 和 O—H', edge, 14)
          )
        return (
          head('利用不同化学键的特征振动') +
          ball(83, 91, 19, 'slate') +
          ball(185, 91, 19, 'clay') +
          p('M102 85h8l6-9 11 18 11-18 11 18 11-18 6 9', teal, 2) +
          p('M102 98h8l6-9 11 18 11-18 11 18 11-18 6 9', teal, 2) +
          label(83, 96, 'C', ink, 15) +
          label(185, 96, 'O', ink, 15) +
          arrow(57, 91, 26, 91, brick, 2) +
          arrow(210, 91, 241, 91, brick, 2) +
          t(296, 97, '伸缩振动', edge, 14) +
          foot(153, '以羰基的伸缩振动为例', edge) +
          foot(197, '红外光谱可提供官能团的特征吸收信息')
        )
      },
      [
        [
          '明确要辨别的结构',
          'A 中的甲氧基含醚键，羧基中有羰基和羟基。仅知道元素种类，无法判断这些氧原子以什么方式与其他原子相连。',
        ],
        [
          '从所需信息选方法',
          '不同化学键的特征振动对应不同的红外吸收范围，适合用红外光谱初步识别官能团。图中弹簧仅用于说明伸缩振动。',
        ],
      ],
      239
    )
  }

  // A rigid aryl–ethynyl–pyridyl axis. The sulfur drawn on this same
  // line must not be counted among the seven carbon sites.
  {
    function tazarotene(i) {
      const axis = [66, 124, 149, 175, 200, 258, 282],
        s = i === 2 ? brick : ink
      return (
        benz(95, 114, 29, 0) +
        chain([
          [66, 114],
          [37, 114],
          [22.5, 88.89],
          [37, 63.77],
          [66, 63.77],
          [80.5, 88.89],
        ]) +
        species(37, 114, 'S', plum, 15) +
        bond(66, 63.77, 51, 39) +
        right(54, 37, 'H₃C', ink, 14) +
        bond(66, 63.77, 91, 50) +
        left(93, 53, 'CH₃', ink, 14) +
        bond(124, 114, 149, 114) +
        bond(149, 114, 175, 114, 3, s) +
        bond(175, 114, 200, 114) +
        benz(229, 114, 29, 0) +
        species(214.5, 139.11, 'N', plum, 15) +
        bond(258, 114, 274, 114) +
        species(282, 114, 'C', s, 15) +
        bond(282, 104, 282, 81, 2, s) +
        species(282, 73, 'O', s, 15) +
        bond(290, 114, 307, 114, 1, s) +
        left(309, 119, 'OC₂H₅', s, 14) +
        (i === 1
          ? axis
              .map(
                (x, k) =>
                  dash(x, 123, x, 174, teal, 1.2, '3 3') +
                  o(x, 114, 6, 'none', teal, 1.6) +
                  t(x, 191, k + 1, teal, 14)
              )
              .join('') + t(37, 191, 'S', plum, 14)
          : i === 2
            ? arrow(162, 75, 162, 99, brick, 1.8) +
              t(162, 61, '碳碳三键', brick, 14) +
              arrow(302, 160, 302, 130, brick, 1.8) +
              t(302, 184, '酯基', brick, 14)
            : '')
      )
    }
    examFigure(
      'C2026-山东-8',
      '他扎罗汀中连接两个芳环的碳链和含氧片段',
      (i) =>
        tazarotene(i) +
        (i
          ? foot(227, i === 1 ? '沿三键方向有 7 个 C，左端的 S 不计入' : '可辨认 C≡C、C＝O 和 C—O 的吸收')
          : foot(178, '他扎罗汀 T', ink, 15) + foot(218, '比较键的类型、碳的位置和红外特征')),
      [
        [
          '沿三键延长线数碳',
          '碳碳三键两侧的原子呈直线排列。顺着这条线追到两个芳环的对位，再看右侧羰基碳，共有七个碳。图中硫虽然也画在这条线上，却不是碳。',
        ],
        [
          '核对三类化学键',
          String.raw`三键连接的两端不同，能出现 $\ce{C#C}$ 的特征吸收。右端酯基又有 $\ce{C=O}$ 和 $\ce{C-O}$。三键本身没有顺反异构。`,
        ],
      ],
      247
    )
  }

  // Liquid-level positions are schematic. Warm and cool tints distinguish
  // colourless phases. Use explicit colours for iodine, copper etc.
  const oil = '#ffdf9f',
    aqua = '#bde8f1'
  function pear(x, y, k = 1, upper = '', lower = '', plug = true, open = false) {
    const bulb = 'M-9 10V20L-17 23Q-39 35 -31 58L-11 89L-4 96V105H4V96L11 89L31 58Q39 35 17 23L9 20V10Z'
    return g(
      x,
      y,
      crisp(
        p(bulb, glass, 2.2, clear) +
          (upper
            ? f('M-31 40H31Q34 47 30 58H-30Q-34 47 -31 40Z', upper) +
              r(-29, 40, 58, 1.5, gray) +
              r(-16, 41, 36, 1.4, white)
            : '') +
          (lower ? f('M-30 58H30L10 88L3 96V104H-3V96L-10 88Z', lower) + r(-30, 57, 60, 1.5, edge) : '') +
          p(bulb, glass, 2) +
          p('M6 15V22L18 27Q34 37 29 54L10 85', shade, 2.45) +
          p('M-7 21L-18 28L-25 36M-27 43V50M-21 65L-14 76', white, 3.4) +
          chip(-13, 9, 26, 5, glass, 1) +
          r(-10, 10, 20, 1.7, rim) +
          (plug ? panel(-8, 0, 16, 10, 'slate') + r(-5, 2, 4, 2, white) : '') +
          p('M-3 105V138L3 133V105', glass, 2, clear) +
          r(0, 108, 1, 23, shade) +
          panel(-13, 101, 26, 10, 'slate') +
          r(-17, 100, 7, 12, ink) +
          r(-15, 102, 3, 7, peach) +
          r(-5, 103, 10, 6, ivory) +
          (open ? r(-1, 102, 2, 8, teal) : r(-4, 105, 8, 2, brick))
      ),
      0,
      k
    )
  }
  function ledge(x, y, w = 100, hue = 'sand') {
    return shelf(x - w / 2, y, x + w / 2, 9, hue) + pin(x - w / 2 + 7, y + 4) + pin(x + w / 2 - 7, y + 4)
  }
  function grains(x, y, n = 5, c = '#d5edee', d = shade) {
    return g(
      x,
      y,
      crisp(
        rep(n, (k) => {
          const v = (k - (n - 1) / 2) * 10,
            h = 8 + ((k * 7) % 8)
          return (
            chip(v - 5, -h, 10, h, glass, 2) +
            chip(v - 4, 1 - h, 8, h - 2, d, 1) +
            r(v - 4, 2 - h, 6, h - 5, c) +
            r(v - 3, 2 - h, 2, h - 5, white) +
            r(v - 2, 1 - h, 4, 1, white)
          )
        })
      )
    )
  }
  {
    const tert = (x, y, end) =>
      g(
        x,
        y,
        link(0, 0, 0, -34, 1, ink, 9, 10) +
          link(0, 0, 0, 34, 1, ink, 9, 10) +
          link(0, 0, -48, 0, 1, ink, 8, 18) +
          link(0, 0, 39, 0, 1, brick, 8, 14) +
          species(0, 0, 'C', ink, 15) +
          species(-48, 0, 'H₃C', ink, 15) +
          species(0, -34, 'CH₃', ink, 15) +
          species(0, 34, 'CH₃', ink, 15) +
          species(39, 0, end, brick, 15)
      )
    examFigure(
      'C2022-上海-17',
      '叔丁醇和叔丁基氯的物性与提纯条件',
      (i) => {
        if (!i)
          return (
            head('比较原料和目标产物') +
            rep(2, (j) => {
              const x = j ? 264 : 96
              return (
                t(x, 57, j ? '叔丁基氯' : '叔丁醇', ink, 15) +
                conical(x, 123, 'water', 0.8) +
                ledge(x, 123, 122) +
                t(x, 157, j ? '微溶于水' : '易溶于水', edge, 14) +
                t(x, 184, (j ? '0.851' : '0.775') + ' g·cm⁻³', blue, 15) +
                t(x, 210, j ? '沸点 51～52 ℃' : '沸点 83 ℃', edge, 14)
              )
            }) +
            split(180, 46, 169)
          )
        if (i === 1)
          return (
            head('能否分层先看溶解性，再比较密度') +
            pear(84, 46, 1, oil, aqua) +
            p('M99 95H127L143 76H158', brick, 1.45) +
            left(166, 81, '上层　叔丁基氯', brick, 15) +
            p('M91 114H131L147 134H158', blue, 1.45) +
            left(166, 139, '下层　水溶液', blue, 15) +
            t(240, 172, '0.851 g·cm⁻³ 小于水的密度', edge, 13) +
            foot(211, '色块仅用于区分两个液层')
          )
        return (
          head('洗去残酸时，产物也可能反应') +
          tert(82, 105, 'Cl') +
          arrow(145, 105, 194, 105, teal, 2) +
          t(169, 87, '碱液', teal, 14) +
          tert(269, 105, 'OH') +
          t(82, 171, '目标产物', ink, 14) +
          t(269, 171, '水解生成醇', brick, 14) +
          foot(211, '强碱虽能中和酸，却会造成产物损失')
        )
      },
      [
        [
          '判断液层',
          '叔丁基氯微溶于水，密度比水小，静置后主要在上层。两种有机物的沸点相差较大，可利用蒸馏进一步分离。',
        ],
        [
          '排除会损失产物的洗液',
          String.raw`$\ce{NaOH}$ 溶液能中和酸，也能使卤代烃水解。题目问错误说法，应选 B。无水 $\ce{CaCl2}$ 则可除去有机相中的少量水。`,
        ],
      ],
      230
    )
  }

  function cylinder(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        p('M-17 -99H11V-8H-11V-93Z', glass, 2, clear) +
          r(-9, -92, 2, 81, rim) +
          r(-6, -89, 2, 70, white) +
          r(8, -96, 2, 87, shade) +
          rep(26, (j) => r(j % 5 ? 4 : -3, -86 + 3 * j, j % 5 ? 6 : 13, 1.1, ink)) +
          panel(-19, -8, 38, 8, 'slate') +
          r(-13, -6, 19, 2, white)
      ),
      0,
      k
    )
  }
  function porcelain(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        p('M-28 -49L-17 -5L-13 -1H13L17 -5L28 -49Z', edge, 2.5, ivory) +
          p('M22 -47L13 -7H-9', light, 4) +
          p('M-21 -44L-16 -24', white, 4) +
          p('M-31 -48L-29 -55L-18 -59H18L29 -55L31 -48Z', edge, 2.1, ivory) +
          r(-29, -52, 58, 3, rim) +
          p('M-7 -59L-4 -66H4L7 -59', edge, 3)
      ),
      0,
      k
    )
  }
  function thermometer(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        chip(-5, -104, 10, 102, glass) +
          r(-3, -102, 6, 98, clear) +
          rep(16, (j) => r(-2, -96 + 4 * j, j % 5 ? 2 : 5, 1.25, edge)) +
          chip(-6, -14, 12, 14, ink) +
          chip(-4, -12, 8, 10, rust) +
          r(0, -65, 2, 56, rust) +
          r(-3, -11, 2, 4, peach)
      ),
      0,
      k
    )
  }
  examFigure(
    'C2022-天津-9',
    '量筒、瓷坩埚、分液漏斗和温度计的使用情境',
    (i) => {
      if (!i)
        return (
          head('核对四组仪器与用途') +
          cylinder(54, 156) +
          porcelain(138, 156) +
          pear(222, 49, 0.77) +
          thermometer(306, 156) +
          ledge(180, 156, 334) +
          rep(4, (j) => {
            const x = 54 + 84 * j
            return (
              t(x, 188, 'ABCD'[j], pine, 15) +
              t(x, 214, ['量盐酸', '熔融碱', '酯和水', '测温搅拌'][j], ink, 14)
            )
          })
        )
      if (i === 1)
        return (
          head('先看精度、材质和使用范围') +
          cylinder(64, 153, 0.92) +
          porcelain(180, 153, 0.91) +
          thermometer(294, 153, 0.92) +
          ledge(180, 153, 331) +
          rep(3, (j) => {
            const x = 64 + 115 * j
            return (
              t(x, 187, ['10.00 mL', '熔融 NaOH', '温度计'][j], ink, 14) +
              t(x, 214, ['精度不够', '会腐蚀瓷质', '不能搅拌'][j], brick, 14)
            )
          })
        )
      return (
        head('观察两种液体的界面') +
        pear(95, 43, 1.05, oil, aqua) +
        p('M112 94H144L164 77H182', brick, 1.6) +
        p('M111 104H175', edge, 2) +
        p('M101 118H146L164 153H182', blue, 1.6) +
        left(190, 82, '乙酸异戊酯', brick, 15) +
        left(190, 110, '分界面', edge, 14) +
        left(190, 158, '水层', blue, 15) +
        foot(214, '两液体分层，选用分液漏斗')
      )
    },
    [
      [
        '逐项核对',
        String.raw`量取 $10.00\,\mathrm{mL}$ 要读到百分位，常用量筒达不到这个精度。熔融的氢氧化钠会腐蚀瓷坩埚。温度计不能当玻璃棒使用。`,
      ],
      [
        '由分层决定仪器',
        '乙酸异戊酯难溶于水，两层液体之间有清晰的界面，可以用分液漏斗分开，选 C。图中用两种色块区分液层。',
      ],
    ],
    232
  )

  {
    function aryl(x, y, end, c = ink) {
      return benz(x, y, 22, 0) + bond(x + 22, y, x + 37, y, 1, c) + left(x + 39, y + 5, end, c, 15)
    }
    examFigure(
      'C2022-山东-9',
      '苯胺、甲苯、苯甲酸的混合溶液和两次分离',
      (i) => {
        if (!i)
          return (
            head('混合液中的三种物质') +
            aryl(48, 82, 'NH₂') +
            aryl(161, 82, 'CH₃') +
            aryl(270, 82, 'COOH') +
            rep(3, (j) => t(68 + j * 112, 128, ['苯胺', '甲苯', '苯甲酸'][j], ink, 14)) +
            foot(166, '第一次加盐酸　→　分出水相 Ⅰ') +
            foot(201, '有机相洗涤后加 Na₂CO₃ 溶液　→　水相 Ⅱ')
          )
        if (i === 1)
          return (
            head('成盐后，哪一部分进入水相？') +
            aryl(44, 77, 'NH₂', brick) +
            t(148, 59, '盐酸', edge, 14) +
            arrow(124, 77, 179, 77, teal, 2) +
            aryl(209, 77, 'NH₃⁺', brick) +
            badge(320, 99, '水相 Ⅰ', 62, blue, ice) +
            dash(24, 111, 336, 111, light) +
            aryl(44, 160, 'COOH', teal) +
            t(148, 141, 'Na₂CO₃', edge, 14) +
            arrow(135, 160, 179, 160, teal, 2) +
            aryl(209, 160, 'COO⁻', teal) +
            badge(320, 191, '水相 Ⅱ', 63, blue, ice) +
            foot(219, '甲苯没有参与这两步成盐反应')
          )
        return (
          head('按出口编号追踪粗产品') +
          rep(3, (j) => {
            const x = 68 + 112 * j
            return (
              t(x, 57, ['水相 Ⅰ', '有机相 Ⅱ', '水相 Ⅱ'][j], j === 1 ? brick : blue, 14) +
              arrow(x, 71, x, 108, teal, 2) +
              (j ? (j === 2 ? left(x + 8, 95, '酸化') : left(x + 8, 95, '保留')) : left(x + 8, 95, '加碱')) +
              (!j
                ? vessel(x - 21, 171, 30, 49, 0.58, oil, '', false) +
                  vessel(x + 21, 171, 30, 49, 0.73, 'water', '', false)
                : vessel(
                    x,
                    171,
                    69,
                    51,
                    0.78,
                    j === 1 ? oil : 'water',
                    j === 1 ? '' : grains(35, 47, 5),
                    false
                  )) +
              ledge(x, 171, 86) +
              t(x, 203, ['① 苯胺', '② 甲苯', '③ 苯甲酸'][j], pine, 15) +
              t(x, 227, ['两液相分开', '有机液体', '析出固体'][j], edge, 13)
            )
          })
        )
      },
      [
        [
          '分别写出水相中的离子',
          String.raw`苯胺接受质子成为 $\ce{C6H5NH3+}$，进入水相 Ⅰ。苯甲酸与碳酸钠反应生成 $\ce{C6H5COO-}$，进入水相 Ⅱ。甲苯留在有机相。`,
        ],
        [
          '对应三个出口',
          '水相 Ⅰ 加碱后释放苯胺，按液体分层处理。水相 Ⅱ 酸化后析出固体苯甲酸，需过滤。两次回收方式不同，依次得到苯胺、甲苯、苯甲酸，选 C。',
        ],
      ],
      245
    )
  }

  {
    const mnAc = '(CH₃COO)₂Mn'
    const acetate = (x, y, wet) =>
      g(
        x,
        y,
        grains(0, 0, 6, '#f9d6d8', '#c48ca3') +
          (wet ? rep(4, (j) => droplet(-24 + 16 * j, -29, 'water', 0.94)) : '')
      )
    examFigure(
      'C2022-浙江（1月）-30',
      '四水合醋酸锰转化为无水氯化锰的两个反应阶段',
      (i) => {
        if (!i)
          return (
            head('两个反应阶段都用到乙酰氯') +
            acetate(74, 104, true) +
            ledge(74, 104, 103) +
            t(82, 138, mnAc + '·4H₂O', ink, 15) +
            arrow(133, 89, 222, 89, teal, 2) +
            t(177, 72, 'Ⅰ　室温', edge, 14) +
            grains(278, 104, 5) +
            ledge(278, 104, 91) +
            t(278, 138, '固体 ？', ink, 15) +
            t(82, 188, '无水 MnCl₂', pine, 15) +
            p('M278 149V183H200', teal, 2) +
            arrow(200, 183, 143, 183, teal, 2) +
            t(213, 213, 'Ⅱ　加热回流，再分离提纯', edge, 14)
          )
        if (i === 1)
          return (
            head('区分结晶水和锰盐本身') +
            acetate(71, 107, true) +
            ledge(71, 107, 100) +
            arrow(127, 92, 221, 92, teal, 2) +
            t(174, 71, '失去结晶水', teal, 14) +
            acetate(285, 107, false) +
            ledge(285, 107, 100) +
            t(79, 148, mnAc + '·4H₂O', ink, 15) +
            t(279, 148, mnAc, ink, 15) +
            foot(185, 'Ⅰ　乙酰氯先消耗结晶水') +
            foot(214, 'Ⅱ　醋酸锰再转化为氯化锰', brick)
          )
        return (
          head('由无水氯化锰的性质判断') +
          grains(180, 107, 7, '#fff0e7', '#d2b9af') +
          ledge(180, 107, 99) +
          droplet(53, 88, 'water', 1.85) +
          arrow(74, 88, 116, 88, blue, 2) +
          l(121, 70, 121, 106, brick, 3) +
          p('M284 66q-18 10 0 20t0 19M304 66q-18 10 0 20t0 19', sea, 2) +
          arrow(268, 88, 244, 88, blue, 2) +
          l(239, 70, 239, 106, brick, 3) +
          t(60, 143, '水洗会溶失', blue, 14) +
          t(180, 143, 'MnCl₂', ink, 16) +
          t(296, 143, '水汽会侵入', blue, 14) +
          foot(181, '过滤后应避免水洗，转移要快') +
          foot(212, '干燥管还要防止外界水汽进入')
        )
      },
      [
        [
          '辨认第一次过滤的固体',
          String.raw`乙酰氯能与水反应。室温下先除去四个结晶水，第一次过滤所得固体主要是 $\ce{(CH3COO)2Mn}$。加热回流才主要促进醋酸锰转化为 $\ce{MnCl2}$。`,
        ],
        [
          '从性质推断分离要求',
          String.raw`$\ce{MnCl2}$ 易溶于水，又极易吸水潮解。用水润湿滤纸会造成损失，固体要迅速转移。装有固体 $\ce{NaOH}$ 的 U 形管还能阻挡水汽并吸收酸性气体。`,
        ],
      ],
      232
    )
  }

  function sideFlask(x, y, round = false, k = 1, mark = false) {
    const side = round ? 'M9 -81L54 -73' : 'M10 -61H43'
    const base = round
      ? 'M-11 -98H11V-56A29 29 0 1 1 -11 -56Z'
      : 'M-11 -89H11V-63L33 -8L30 -1H-30L-33 -8L-11 -63Z'
    return g(
      x,
      y,
      crisp(
        p(base, mark ? teal : glass, 2.4, clear) +
          p(round ? 'M6 -92V-53A25 25 0 0 1 4 -5' : 'M6 -84V-62L27 -7H-20', shade, 3.1) +
          p(round ? 'M-6 -93V-54M-18 -43L-23 -33V-27' : 'M-6 -83V-65M-12 -49L-22 -21', white, 4) +
          chip(-15, round ? -99 : -91, 30, 6, glass, 1) +
          r(-13, round ? -97 : -89, 26, 1.65, rim) +
          p(side, mark ? brick : glass, 9) +
          p(side, clear, 4.6) +
          (round
            ? p('M53 -78L51 -69', glass, 2)
            : rep(2, (j) => r(34 + 5 * j, -67, 2, 12, mark ? brick : glass)))
      ),
      0,
      k
    )
  }
  examFigure(
    'C2022-浙江（6月）-3',
    '四件玻璃仪器的瓶身与接口轮廓',
    (i) => {
      if (!i)
        return (
          head('从外形辨认吸滤瓶') +
          sideFlask(48, 159, true, 0.88) +
          pear(139, 52, 0.78) +
          volumetric(219, 159, 'water', 0.93) +
          sideFlask(298, 159, false, 0.9) +
          ledge(180, 159, 336) +
          rep(4, (j) => t([48, 139, 219, 298][j], 198, 'ABCD'[j], ink, 16))
        )
      return (
        head(i === 1 ? '先找能连接管路的颈侧接口' : '再比较瓶身下部') +
        rep(2, (j) => {
          const x = 77 + j * 172
          return (
            sideFlask(x, 149, !j, 1.04, i === 1 || !!j) +
            ledge(x, 149, 123) +
            (i === 1
              ? arrow(x + 68, j ? 54 : 43, x + 29, j ? 79 : 64, brick, 1.9)
              : p(j ? 'M229 104L212 144H286L270 104' : 'M47 118A30 30 0 0 0 107 118', j ? teal : edge, 2.4)) +
            t(
              x,
              183,
              i === 1 ? (j ? 'D　颈侧短管' : 'A　颈侧支管') : j ? '锥形　吸滤瓶' : '球形　蒸馏烧瓶',
              ink,
              14
            )
          )
        }) +
        foot(215, i === 1 ? 'A、D 均有侧管，还需继续比较' : 'D 的短管用于连接抽气装置')
      )
    },
    [
      [
        '看颈侧有没有管口',
        '吸滤时要从瓶内抽气，瓶颈侧面应有接口。A 和 D 都有侧管，仅凭这一点还不能确定答案。',
      ],
      [
        '看瓶底轮廓',
        'A 的下部呈圆球形，支管用于引出蒸气。D 的下部呈锥形、底平，颈侧有抽气短管，符合吸滤瓶的特征。',
      ],
    ],
    234
  )

  // An enlarged interval around the central marked point in Fig. 3.
  // Read the axes in the declared units. Do not extrapolate to zero.
  examFigure(
    'C2022-重庆-16',
    '图 3 中气体压强和平均半径倒数的局部关系',
    (i) => {
      const X = (v) => 53 + (v - 6) * 44,
        Y = (v) => 183 - (v - 6) * 16.5
      const x = X(8),
        y = Y(10)
      return (
        left(21, 25, 'p / (10³ kPa)', ink, 14) +
        right(338, 25, '图 3　局部示意', edge, 13) +
        rep(5, (j) => {
          const v = 6 + j * 2,
            u = 6 + j
          return (
            l(53, Y(v), 229, Y(v), light, 1) +
            l(X(u), 51, X(u), 183, line, 1.25) +
            right(42, Y(v) + 5, v, i === 2 && v === 10 ? brick : edge, 14) +
            t(X(u), 204, u, i && u === 8 ? brick : edge, 14)
          )
        }) +
        p('M53 51H229V183H53Z', gray, 1.6) +
        l(X(6), Y(7.8), X(10), Y(12.2), blue, 2.3) +
        [6, 8, 10].map((v) => dot(X(v), Y(10 + 1.1 * (v - 8)), 3.4, ink)).join('') +
        (i ? arrow(x, 182, x, y + 7, brick, 2, 7, '4 3') + o(x, y, 5, white, brick, 2.6) : '') +
        (i === 2 ? arrow(x - 7, y, 54, y, brick, 2, 7, '4 3') : '') +
        t(145, 231, '(1/R) / (10⁻³ nm⁻¹)', ink, 15) +
        (i === 2
          ? t(292, 78, '纵坐标 10', brick, 14) +
            t(292, 113, '× 10³ kPa', edge, 14) +
            arrow(292, 125, 292, 151, teal, 2) +
            t(292, 176, '10⁴ kPa', pine, 16)
          : t(293, 77, 'R = 125 nm', ink, 14) +
            frac(293, 119, '1', '125', 48, blue, 15) +
            t(293, 177, i ? '= 8 × 10⁻³' : '= ？', i ? brick : edge, 15) +
            t(293, 209, '单位 nm⁻¹', edge, 13))
      )
    },
    [
      [
        '先换算横坐标',
        String.raw`横轴表示半径的倒数。$R=125\,\mathrm{nm}$ 时，$1/R=0.008\,\mathrm{nm^{-1}}$，所以应从横轴的 $8$ 向上找交点。`,
      ],
      [
        '再读压强的标度',
        String.raw`从交点向左读到 $10$，纵轴以 $10^3\,\mathrm{kPa}$ 为单位，故 $p=1.0\times10^4\,\mathrm{kPa}$。题中的 $p=an$ 描述气态产物的物质的量。`,
      ],
    ],
    251
  )

  function dish(x, y, k = 1, inside = '') {
    return g(
      x,
      y,
      crisp(
        p('M-41 -23L-34 -12L-24 -5L-10 -1H10L24 -5L34 -12L39 -23H-41Z', edge, 2.3, ivory) +
          p('M-32 -13L-23 -9H22L32 -13', rim, 2) +
          inside +
          p('M-43 -23H-39Q-22 -32 0 -30Q31 -30 39 -23', edge, 2) +
          p('M-36 -22Q0 -14 38 -22', shade, 1.7)
      ),
      0,
      k
    )
  }
  function gravity(x, y, k = 1, paper = false, cake = '') {
    return g(
      x,
      y,
      crisp(
        p('M-37 -89H37L3 -40V-6L-3 -1V-40Z', glass, 2, clear) +
          p('M32 -86L0 -41V-9', rim, 2.2) +
          (paper ? p('M-28 -83L0 -43L28 -83Z', shade, 1.6, ivory) : '') +
          cake +
          p('M-29 -83L-16 -65', white, 2.3) +
          r(-39, -91, 78, 3, glass) +
          r(-34, -89, 68, 1.25, rim)
      ),
      0,
      k
    )
  }
  examFigure(
    'C2023-上海-12',
    '从海带取碘所用四件仪器与题设操作',
    (i) => {
      if (!i)
        return (
          head('对应各选项的器皿与操作') +
          porcelain(53, 137, 0.87) +
          dish(138, 137, 0.85) +
          gravity(221, 143, 0.84) +
          pear(303, 44, 0.72) +
          ledge(180, 153, 334) +
          rep(4, (j) => {
            const x = 54 + 83 * j
            return t(x, 188, 'ABCD'[j], edge, 14) + t(x, 213, ['灼烧', '浸泡', '过滤', '萃取'][j], ink, 14)
          })
        )
      if (i === 1)
        return (
          head('观察 B 的形状') +
          dish(88, 123, 1.42) +
          ledge(88, 123, 137) +
          vessel(270, 123, 84, 74, 0.56, 'water', sediment(5, 70, 73, 11, '#8d9890'), false) +
          ledge(270, 123, 134) +
          arrow(88, 52, 88, 76, brick, 2) +
          t(88, 164, '蒸发皿　浅而宽', brick, 14) +
          t(270, 164, '烧杯　杯壁较高', teal, 14) +
          foot(204, '加水浸泡、搅拌时，烧杯更合适')
        )
      return (
        head('区分浸取、过滤与萃取') +
        vessel(62, 142, 65, 65, 0.77, 'water', sediment(4, 61, 57, 9, '#8d9890'), false) +
        gravity(183, 145, 1, true, f('M-15 -67H15L0 -46Z', '#858e86')) +
        pear(297, 45, 0.78) +
        arrow(103, 116, 143, 116, teal, 2) +
        arrow(219, 116, 258, 116, teal, 2) +
        t(238, 101, '氧化', teal, 13) +
        rep(3, (j) => {
          const x = [62, 183, 297][j]
          return (
            t(x, 174, ['水浸取', '过滤', '萃取'][j], ink, 15) +
            t(x, 201, ['溶出碘离子', '除去不溶物', '转移碘单质'][j], pine, 14)
          )
        }) +
        foot(230, '滤液中的碘离子需先氧化为碘单质', edge, 13)
      )
    },
    [
      [
        '辨认浅口器皿',
        'B 中的是蒸发皿，开口大、较浅，便于蒸发。海带灰加水浸泡时还要搅拌，宜用烧杯，所以 B 的搭配不合理。',
      ],
      [
        '区分三步操作',
        String.raw`水浸取使可溶的碘化物进入溶液，普通过滤可去掉不溶物。将滤液中的 $\ce{I-}$ 氧化为 $\ce{I2}$ 后，可再用分液漏斗萃取碘单质。`,
      ],
    ],
    247
  )

  {
    const wok = (x, y, cool) =>
      g(
        x,
        y,
        crisp(
          p('M-56 -45L-41 -19L-19 -1H19L41 -19L56 -45Z', ink, 3, edge) +
            f('M-47 -38H47L38 -21L18 -5H-18L-38 -21Z', cool ? '#deb35a' : '#e7a439') +
            (cool
              ? f('M-34 -18H34L17 -5H-17Z', sun) +
                rep(7, (j) => r(-23 + j * 7, -19 + (j % 3), 5, 3, '#fdee94'))
              : '') +
            r(-42, -37, 50, 2, '#ffe0a2') +
            r(15, -37, 13, 2, ivory) +
            rep(2, (j) => panel(j ? 45 : -69, -50, 24, 9, 'slate')) +
            r(-51, -44, 102, 2, light) +
            r(-19, -2, 38, 2, ink)
        )
      )
    examFigure(
      'C2023-天津-12',
      '《武备志》所载麻油提硫过程中锅内物质的去向',
      (i) => {
        if (!i)
          return (
            head('读古籍，追踪硫的去向') +
            wok(91, 130, false) +
            wok(270, 130, true) +
            arrow(156, 105, 203, 105, teal, 2) +
            t(180, 81, '冷却', teal, 14) +
            rep(2, (j) => {
              const x = 91 + j * 179
              return ledge(x, 130, 136) + t(x, 174, j ? '倒去上层黄油' : '碎硫与麻油', ink, 14)
            }) +
            foot(209, '冷却后，硫留在锅底', edge)
          )
        if (i === 1)
          return (
            head('辨认分离时的两相') +
            g(132, 157, wok(0, 0, true), 0, 1.36) +
            ledge(132, 157, 201) +
            p('M150 117L217 68H237', brick, 1.75) +
            left(242, 73, '油　液体', brick, 15) +
            p('M138 142H237', teal, 1.75) +
            left(242, 148, '硫　固体', teal, 15) +
            foot(208, '倒出上层油，留下底部固体')
          )
        return (
          head('蒸馏还需要哪一步？') +
          vessel(66, 137, 66, 52, 0.55, 'water', bubbles(35, 46, 4), false) +
          rep(3, (j) => p(`M${47 + 19 * j} 93q-8 -8 0 -16t0 -16`, sea, 1.85)) +
          arrow(100, 67, 224, 67, teal, 2) +
          t(162, 96, '引出蒸气', teal, 14) +
          rep(3, (j) => droplet(241 + j * 19, 70 + (j % 2) * 19, 'water', 1.16)) +
          vessel(260, 137, 60, 33, 0.44, 'water', '', false) +
          t(66, 169, '液体汽化', ink, 14) +
          t(261, 169, '冷凝并收集', ink, 14) +
          foot(207, '原文只写了倾去油层，没有收集馏出液', brick)
        )
      },
      [
        [
          '看清留下的物质',
          '硫在冷却后凝结于锅底，上层仍是液态麻油。小心倒去上层液体，把固体留在容器中，这种分离方法称为倾析。',
        ],
        [
          '与蒸馏原理比较',
          '图中仅示意蒸馏的物态变化。蒸馏要将蒸气引出，冷凝后另行收集。古籍所述过程没有这一步，故 D 的说法错误。',
        ],
      ],
      228
    )
  }

  const mud = '#a88866'
  const sandCake =
    f('M-14 -65H14L0 -46Z', mud) + crisp(r(-8, -64, 4, 3, '#745642') + r(1, -61, 6, 2, '#825835'))
  function saline(x, y, h = 74, w = 96, crystals = false) {
    return vessel(
      x,
      y,
      w,
      h,
      0.82,
      'water',
      t(w * 0.31, h * 0.51, 'Na⁺', blue, 14) +
        t(w * 0.71, h * 0.51, 'Cl⁻', teal, 14) +
        (crystals ? grains(w * 0.5, h - 4, Math.floor(w / 14)) : ''),
      false
    )
  }
  examFigure(
    'C2023-浙江（6月）-12',
    '含少量氯化钠和泥沙的粗苯甲酸提纯流程',
    (i) => {
      if (!i)
        return (
          head('粗苯甲酸中混有 NaCl 和泥沙') +
          dish(78, 120, 1.32, grains(0, -19, 4) + r(-22, -20, 6, 5, mud) + r(16, -19, 10, 4, mud)) +
          ledge(78, 120, 123) +
          arrow(142, 97, 173, 97, teal, 2) +
          rep(4, (j) => {
            const y = 62 + 36 * j
            return left(184, y, ['Ⅰ　加水热溶', 'Ⅱ　趁热过滤', 'Ⅲ　冷却结晶', 'Ⅳ　过滤、洗涤'][j], ink, 15)
          }) +
          foot(214, '分别在哪个阶段除去两种杂质？')
        )
      if (i === 1)
        return (
          head('步骤 Ⅱ　趁热过滤') +
          gravity(89, 141, 1, true, sandCake) +
          droplet(89, 145, 'water', 0.77) +
          vessel(89, 192, 71, 37, 0.53, 'water', '', false) +
          ledge(89, 192, 100) +
          p('M91 82H140L156 67H167', brick, 1.6) +
          left(176, 72, '滤渣　泥沙', brick, 15) +
          p('M106 182H145L162 165H174', blue, 1.6) +
          left(182, 170, '滤液中仍有 NaCl', blue, 14) +
          left(181, 195, '苯甲酸也溶在其中', edge, 14) +
          foot(226, '过滤只能拦截不溶的固体')
        )
      return (
        head('步骤 Ⅲ、Ⅳ　冷却后再分离') +
        saline(79, 142, 87, 106, true) +
        ledge(79, 142, 124) +
        arrow(142, 97, 207, 97, teal, 2) +
        t(174, 80, '过滤', teal, 14) +
        gravity(270, 151, 1.03, true, f('M-16 -68H16L0 -46Z', rim) + grains(0, -62, 2)) +
        rep(3, (j) => droplet(254 + 16 * j, 41, 'water', 0.8)) +
        t(79, 178, '苯甲酸析出', ink, 14) +
        t(270, 178, '冷水洗去母液', ink, 14) +
        foot(218, '少量 NaCl 主要留在母液中', pine)
      )
    },
    [
      [
        '找出热过滤的滤渣',
        String.raw`泥沙不溶于水，被滤纸截留。$\ce{NaCl}$ 溶于水，连同苯甲酸一起进入热滤液。因此 B 把去除两种杂质都归给热过滤，判断错误。`,
      ],
      [
        '追踪氯化钠的去向',
        '冷却时苯甲酸的溶解度明显减小，逐渐析出晶体。少量氯化钠仍在母液中。再次过滤后用少量冷水洗涤，可洗掉附着的母液并减少苯甲酸损失。',
      ],
    ],
    245
  )

  // The bar starts at zero. The tick positions and numeric labels share
  // a single scale; unfinished reactions are not assumed quantitative.
  function meter(x, y, w, h, v, total, c = teal, lighten = mint) {
    const s = (w * v) / total
    return crisp(
      chip(x, y, w, h, edge) +
        r(x + 1.5, y + 1.5, w - 3, h - 3, line) +
        r(x + 1.5, y + 1.5, s - 3, h - 3, c) +
        r(x + 2, y + 2, s - 5, 2, lighten) +
        rep(9, (j) => r(x + (w * (j + 1)) / 10 - 0.5, y + h - 4, 1, 3, edge))
    )
  }
  examFigure(
    'C2023-湖北-8',
    '酯化反应中水与环己烷的共沸体系',
    (i) => {
      if (!i)
        return (
          head('三组沸点　单位 ℃') +
          rep(3, (j) => {
            const h = [69, 81, 142][j],
              y = 67 + 49 * j
            return (
              right(132, y + 4, ['水与环己烷共沸物', '环己烷', '乙酸异戊酯'][j], ink, 13) +
              meter(143, y - 10, 149, 19, h, 150, blue, aqua) +
              left(301, y + 5, h, blue, 15)
            )
          }) +
          foot(221, '乙酸 ＋ 异戊醇 ⇌ 乙酸异戊酯 ＋ 水')
        )
      if (i === 1)
        return (
          head('分清共沸物沸点和水浴温度') +
          vessel(102, 179, 146, 99, 0.83, 'water', '', false) +
          p('M92 49V87A36 36 0 1 0 112 87V49', glass, 2.6, clear) +
          f('M69 122A33 33 0 0 0 135 122Z', oil) +
          l(69, 122, 135, 122, edge, 1.4) +
          bubbles(100, 143, 4, brick) +
          arrow(44, 136, 63, 136, orange, 2.6) +
          arrow(160, 136, 141, 136, orange, 2.6) +
          p('M111 147L178 167H198', brick, 1.6) +
          left(205, 172, '内　反应液', brick, 15) +
          p('M153 111L183 74H198', blue, 1.6) +
          left(205, 79, '外　水浴', blue, 15) +
          left(205, 105, '需要持续传热', edge, 14) +
          left(205, 195, '共沸点 69 ℃', edge, 14) +
          foot(225, '水浴与体系间需要有温差')
        )
      return (
        head('共沸物冷凝后分层') +
        conical(86, 155, 'water', 1.6, f('M-17 -27H17L22 -17H-22Z', oil) + l(-22, -17, 22, -17, edge, 1.1)) +
        p('M105 120H149L169 75H181', brick, 1.7) +
        left(189, 80, '环己烷层', brick, 15) +
        p('M94 138H152L169 136H181', blue, 1.7) +
        left(189, 141, '水层', blue, 15) +
        left(189, 171, '水量反映反应进度', edge, 14) +
        foot(222, '移出生成的水，平衡向生成酯的方向移动')
      )
    },
    [
      [
        '传热需要温差',
        String.raw`$69\,^\circ\mathrm C$ 是题给共沸物的沸点。维持沸腾还要持续吸热，因此不能把水浴温度严格限定在这个数值。错误的是 B。`,
      ],
      [
        '由水量估计进度',
        '水与环己烷冷凝后分层，图中用颜色区分。酯化反应每生成一分子酯，就生成一分子水。忽略原料带入的水和收集损失时，可由带出的水量估算反应进度。',
      ],
    ],
    246
  )

  // Separate water jacket and vapour passage. On the upright version,
  // the connector at bottom left is the lower of the two jacket ports.
  function condenser(x, y, k = 1, highlight = false) {
    const tube =
      'M-5 -128V-110' + 'q-13 9 0 18'.repeat(5) + 'V0L5 -6V-20' + 'q13 -9 0 -18'.repeat(5) + 'V-128'
    return g(
      x,
      y,
      crisp(
        p('M-19 -14V-115H19V-14Z', glass, 2, highlight ? aqua : ice) +
          p('M-17 -24H-34M17 -104H34', glass, 10) +
          p('M-14 -24H-33M14 -104H33', highlight ? aqua : ice, 6) +
          p(tube, highlight ? brick : glass, 1.85, clear) +
          r(-17, -110, 2, 75, white) +
          r(14, -94, 2, 73, shade) +
          (highlight ? '' : r(-5, -128, 10, 1, glass)) +
          rep(5, (j) => p(`M-5 ${-107 + 18 * j}l-3 5`, white, 2))
      ),
      0,
      k
    )
  }
  examFigure(
    'C2023-湖南-3',
    '六种玻璃仪器与重结晶等实验的搭配',
    (i) => {
      if (!i)
        return (
          head('按原图编号比较外形') +
          gravity(39, 162, 0.65) +
          condenser(93, 162, 0.88) +
          thermometer(146, 162, 1.08) +
          burette(198, 50, 112) +
          sideFlask(247, 162, true, 0.64) +
          conical(318, 162, 'water', 0.8) +
          ledge(180, 162, 332) +
          rep(6, (j) => t([39, 93, 146, 198, 247, 318][j], 194, '①②③④⑤⑥'[j], ink, 16)) +
          foot(227, '哪一组与题给实验不相符？')
        )
      if (i === 1)
        return (
          head('重结晶看的是固体怎么溶、怎么析出') +
          vessel(62, 144, 78, 70, 0.65, 'water', '', false) +
          gravity(180, 145, 0.98, true) +
          vessel(297, 144, 78, 70, 0.65, 'water', grains(39, 66, 5), false) +
          arrow(108, 118, 146, 118, teal, 2) +
          arrow(214, 118, 251, 118, teal, 2) +
          rep(3, (j) => {
            const x = [62, 180, 297][j]
            return ledge(x, 149, 93) + t(x, 187, ['加热溶解', '① 趁热过滤', '冷却析晶'][j], ink, 14)
          }) +
          foot(224, '过滤可将不溶物留在滤纸上')
        )
      return (
        head('②　球形冷凝管') +
        condenser(91, 189, 1.1, true) +
        p('M97 98H155L175 72H191', brick, 1.7) +
        left(196, 77, '内管连续球泡', brick, 15) +
        p('M108 140H168L184 157H196', blue, 1.7) +
        left(204, 162, '外层是水套', blue, 15) +
        left(196, 105, '增大冷凝面积', edge, 14) +
        foot(224, '重结晶的上述基本操作用不到它')
      )
    },
    [
      ['按操作列器具', '热溶解可用烧杯，趁热过滤用漏斗和滤纸。滤液冷却时苯甲酸析出，随后再过滤。'],
      [
        '排除不需要的仪器',
        '② 的内管有连续球泡，外层有水套，常用于冷凝回流。苯甲酸重结晶的基本操作不需要它，故 A 的搭配不合理。',
      ],
    ],
    245
  )

  function weigh(x, y, value, load = '') {
    return g(
      x,
      y,
      panel(-69, -43, 138, 43, 'slate') +
        panel(-52, -51, 104, 8, 'slate') +
        shelf(-59, -57, 59, 6, 'slate') +
        load +
        chip(-59, -38, 118, 31, night) +
        pin(-64, -23) +
        pin(63, -23) +
        t(0, -16, value, '#efffe9', 17)
    )
  }
  examFigure(
    'C2023-福建-12',
    '含钛固体在反应前后的称量记录',
    (i) => {
      if (!i)
        return (
          head('由 TiO₂ 制 TiN　瓷舟质量已扣除') +
          rep(2, (j) => {
            const x = 93 + 174 * j
            return (
              weigh(x, 156, j ? '0.656 g' : '0.800 g', dish(0, -57, 1)) +
              ledge(x, 156, 152) +
              t(x, 60, j ? '反应后固体' : '反应前 TiO₂', ink, 15)
            )
          }) +
          foot(205, '反应后固体的质量就是产品质量吗？')
        )
      if (i === 1)
        return (
          head('判断沉淀是否洗净') +
          tube(77, 198, 'water', 120, 55, 0.74, sediment(-17, -8, 34, 9, '#eff3ea')) +
          p('M87 129L115 96H142', blue, 1.6) +
          t(142, 84, '上清液', blue, 14) +
          arrow(120, 175, 171, 175, teal, 2) +
          tube(202, 198, 'water', 79, 33, 0.6) +
          droplet(202, 92, 'water', 1.23) +
          left(222, 90, '硝酸银溶液', edge, 14) +
          left(227, 155, '若仍有 Cl⁻', blue, 14) +
          left(227, 184, '会生成 AgCl', blue, 14) +
          t(77, 222, '最后一次洗液', ink, 14) +
          t(264, 222, '观察有无白色沉淀', ink, 14)
        )
      if (i === 2)
        return (
          head('假设 TiO₂ 全部转化') +
          rep(2, (j) => {
            const x = 88 + 184 * j
            return (
              t(x, 60, j ? 'TiN' : 'TiO₂', ink, 16) +
              ball(x - 15, 90, 12, 'slate') +
              (j ? ball(x + 15, 90, 10, 'azure') : dots(x + 18, 90, 2, 'clay', 9, 21)) +
              t(x, 127, '0.0100 mol', edge, 15) +
              t(x, 158, j ? '× 62 g·mol⁻¹' : '× 80 g·mol⁻¹', edge, 14) +
              t(x, 188, j ? '0.620 g' : '0.800 g', j ? teal : ink, 16)
            )
          }) +
          arrow(142, 90, 219, 90, teal, 2) +
          t(180, 78, 'Ti 守恒', teal, 14) +
          foot(225, '完全转化时固体减轻 0.180 g')
        )
      return (
        head('比较实际减重与理论减重') +
        rep(2, (j) => {
          const y = j ? 126 : 62
          return (
            left(30, y, j ? '实际　0.800 − 0.656' : '理论　0.800 − 0.620', ink, 14) +
            right(330, y, j ? '0.144 g' : '0.180 g', j ? teal : blue, 15) +
            meter(30, y + 10, 300, 18, j ? 0.144 : 0.18, 0.18, j ? teal : blue, j ? mint : aqua)
          )
        }) +
        frac(141, 199, '0.144', '0.180', 58, ink, 15) +
        right(101, 204, '产率 =', pine, 15) +
        left(183, 204, '× 100% = 80.0%', pine, 15)
      )
    },
    [
      [
        '检验洗液',
        String.raw`取最后一次离心分离的洗液检验 $\ce{Cl-}$。若加硝酸银溶液后仍出现白色 $\ce{AgCl}$ 沉淀，说明沉淀尚未洗净。`,
      ],
      [
        '先算完全转化时的减重',
        String.raw`由钛原子守恒，$0.800\,\mathrm g$ 二氧化钛最多对应 $0.0100\,\mathrm{mol}$ 氮化钛，即 $0.620\,\mathrm g$。理论减重为 $0.180\,\mathrm g$。`,
      ],
      [
        '用质量差求产率',
        String.raw`反应后剩余固体可能含有未转化的 $\ce{TiO2}$。每转化等量 $\ce{TiO2}$，固体的减重相同。用实际减重除以理论减重，得 $\dfrac{0.800-0.656}{0.800-0.620}\times100\%=80.0\%$。`,
      ],
    ],
    244
  )

  examFigure(
    'C2023-福建-8',
    '水层和有机层中苯甲醇及苯甲酸的分离',
    (i) => {
      if (!i)
        return (
          head('混合物与甲基叔丁基醚萃取剂') +
          vessel(
            77,
            164,
            99,
            95,
            0.88,
            'water',
            t(50, 35, '苯甲醇', ink, 14) + t(50, 58, '苯甲酸钾', ink, 14) + t(50, 80, 'KOH', ink, 14),
            false
          ) +
          ledge(77, 164, 132) +
          pear(263, 40, 0.96) +
          arrow(138, 111, 213, 111, teal, 2) +
          t(176, 94, '萃取', teal, 14) +
          foot(209, '甲基叔丁基醚的密度为 0.74 g·cm⁻³')
        )
      if (i === 1)
        return (
          head('由密度判断上下层，按溶解性找产物') +
          pear(82, 45, 1.05, oil, aqua) +
          p('M103 96H141L153 69H168', brick, 1.6) +
          p('M89 119H136L155 160H168', blue, 1.6) +
          left(174, 74, '上层　有机相', brick, 15) +
          left(174, 102, '主要含醚和苯甲醇', ink, 14) +
          left(174, 165, '下层　水相', blue, 15) +
          left(174, 192, '含 C₆H₅COO⁻', ink, 14) +
          foot(225, '有机相从漏斗上口倒出')
        )
      return (
        head('从水相析出苯甲酸后怎样洗涤？') +
        t(89, 65, 'C₆H₅COO⁻', blue, 16) +
        arrow(149, 60, 212, 60, teal, 2) +
        t(180, 49, 'H⁺', teal, 14) +
        t(272, 65, 'C₆H₅COOH', ink, 16) +
        rep(2, (j) => {
          const x = 86 + 187 * j
          return (
            droplet(x, 102, 'water', 1.2) +
            t(x + 40, 107, j ? '乙醇' : '冷水', edge, 14) +
            dish(x, 165, 1.23, grains(0, -19, j ? 2 : 5)) +
            ledge(x, 165, 103) +
            t(x, 202, j ? '产品损失较大' : '产品损失较小', j ? brick : teal, 14)
          )
        }) +
        foot(231, '晶体只示意损失趋势', edge, 13)
      )
    },
    [
      [
        '先区分两层',
        '甲基叔丁基醚的密度小于水，萃取后的有机层在上，主要带走苯甲醇。苯甲酸钾留在水层。图中颜色仅用于区分两相。',
      ],
      [
        '比较洗涤剂',
        String.raw`水层酸化后，$\ce{C6H5COO-}$ 转化为苯甲酸并析出。苯甲酸在乙醇中的溶解度较大，用乙醇洗涤会损失更多产品，因此 D 错。`,
      ],
    ],
    249
  )

  function thienyl(x, y, R = 26, end = '') {
    const pts = polygon(x, y, R, 5, 90)
    const [u, v] = pts[4]
    return (
      skeleton(pts, [1, 3], ink, 3.6) +
      species(x, y + R, 'S', ink, 15) +
      (end ? bond(u, v, u + 22, v + 13) + left(u + 24, v + 19, end, teal, 15) : '')
    )
  }
  examFigure(
    'C2023-辽宁-17',
    '2-噻吩乙醇的结构、实得质量及收率基准',
    (i) => {
      if (!i)
        return (
          head('目标产物　2-噻吩乙醇') +
          thienyl(94, 76, 31, 'CH₂CH₂OH') +
          t(279, 80, 'Mᵣ = 128', ink, 16) +
          weigh(95, 194, '4.60 g') +
          weigh(266, 194, '17.92 g') +
          t(95, 222, '投入的钠', ink, 14) +
          t(266, 222, '实得产品', ink, 14)
        )
      if (i === 1)
        return (
          head('看分离步骤中水分的去向') +
          vessel(
            74,
            154,
            87,
            78,
            0.73,
            oil,
            rep(3, (j) => droplet(19 + 23 * j, 39 + 14 * (j % 2), 'water', 0.87)),
            false
          ) +
          arrow(126, 126, 213, 126, teal, 2) +
          t(170, 102, '无水 MgSO₄', teal, 14) +
          vessel(267, 154, 97, 78, 0.73, oil, grains(49, 74, 6), false) +
          ledge(74, 154, 114) +
          ledge(267, 154, 119) +
          t(74, 190, '有机层夹带水', ink, 14) +
          t(267, 190, '干燥剂吸水', ink, 14) +
          foot(222, '过滤除去固体，保留含产品的有机相')
        )
      return (
        head('以投入的钠为基准') +
        t(87, 59, '4.60 g Na', ink, 15) +
        arrow(151, 54, 210, 54, teal, 2) +
        t(270, 59, '0.200 mol', teal, 15) +
        t(180, 87, '1 mol Na 对应 1 mol 产品', edge, 14) +
        rep(2, (j) => {
          const y = j ? 160 : 119
          return (
            left(20, y + 4, j ? '实得' : '理论', ink, 14) +
            meter(62, y - 10, 193, 18, j ? 17.92 : 25.6, 25.6, j ? teal : blue, j ? mint : aqua) +
            left(266, y + 4, j ? '17.92 g' : '25.6 g', ink, 15)
          )
        }) +
        foot(213, '17.92 ÷ 25.6 × 100% = 70.0%', pine, 16)
      )
    },
    [
      [
        '辨认干燥剂的作用',
        String.raw`有机相与水层分开后仍会夹带少量水。无水 $\ce{MgSO4}$ 吸收水分，过滤除去固体后再分离有机组分。色块和水滴只示意组成。`,
      ],
      [
        '核对计量关系',
        String.raw`由题给转化关系，钠与产品按 $1:1$ 计。产品的理论质量为 $(4.60/23)\times128\,\mathrm g=25.6\,\mathrm g$。实得 $17.92\,\mathrm g$，故产率为 $70.0\%$。`,
      ],
    ],
    246
  )

  {
    function shellChip(x, y, k = 1, tilt = 0) {
      return g(
        x,
        y,
        crisp(
          p(
            'M-31 -19L-17 -13L-13 -2L-6 -7L6 1L16 -12L25 -9L32 -22V-6L26 8L13 16H-9L-21 11L-30 -3Z',
            edge,
            2,
            '#f0ba87'
          ) +
            p('M-23 -6L-18 4L-8 11H8', ivory, 3.6) +
            r(13, 5, 6, 4, '#b5845b') +
            r(-12, 0, 3, 3, '#c49770')
        ),
        tilt,
        k
      )
    }
    examFigure(
      'C2024-天津-15',
      '以洁净蛋壳为原料浸取得到醋酸钙溶液',
      (i) => {
        if (!i)
          return (
            head('制备柠檬酸钙的浸取阶段') +
            shellChip(58, 111, 1.13) +
            arrow(106, 108, 166, 108, teal, 2) +
            t(136, 92, '研磨', teal, 14) +
            dish(219, 131, 1.05, sediment(-21, -22, 42, 10, '#ebbc88')) +
            droplet(221, 73, 'water', 1.16) +
            left(244, 80, '醋酸', edge, 14) +
            t(58, 166, '蛋壳', ink, 15) +
            t(219, 166, '浸取、过滤', ink, 15) +
            foot(210, '滤液中含有醋酸钙')
          )
        if (i === 1)
          return (
            head('质量相同，比较与液体接触的表面') +
            rep(2, (j) => {
              const x = 86 + 187 * j
              return (
                vessel(
                  x,
                  158,
                  122,
                  95,
                  0.79,
                  aqua,
                  j
                    ? rep(8, (k) => shellChip(18 + 28 * (k % 4), 61 + 21 * Math.floor(k / 4), 0.36, k * 97))
                    : shellChip(61, 64, 1.03),
                  false
                ) +
                ledge(x, 158, 145) +
                t(x, 197, j ? '碎片暴露更多表面' : '大块蛋壳', j ? teal : ink, 14)
              )
            }) +
            foot(226, '研磨后总接触面积增大，浸取加快')
          )
        return (
          head('弱酸保留分子式，碳酸钙保留化学式') +
          vessel(
            70,
            165,
            89,
            87,
            0.74,
            'water',
            grains(45, 83, 5, '#ecc8aa', '#c19474') + bubbles(28, 64, 6) + bubbles(52, 62, 8),
            false
          ) +
          ledge(70, 165, 111) +
          t(70, 62, 'CO₂ ↑', teal, 15) +
          left(131, 84, 'CaCO₃ ＋ 2CH₃COOH', ink, 15) +
          arrow(222, 98, 222, 125, teal, 2) +
          t(227, 150, 'Ca²⁺ ＋ 2CH₃COO⁻', blue, 15) +
          t(227, 177, '＋ CO₂ ↑ ＋ H₂O', blue, 15) +
          foot(221, '观察到气泡，固体逐渐减少')
        )
      },
      [
        [
          '比较接触面积',
          '把同样质量的蛋壳磨碎，原先包在内部的部分也能接触醋酸，固体与溶液的接触面积增大，反应加快。',
        ],
        [
          '写离子方程式',
          String.raw`醋酸是弱酸，碳酸钙难溶，二者都不拆写。反应为 $\ce{CaCO3 + 2CH3COOH -> Ca^2+ + 2CH3COO- + CO2 ^ + H2O}$。气泡来自二氧化碳。`,
        ],
      ],
      246
    )
  }

  examFigure(
    'C2024-广东-6',
    '苯甲酸热滤液的后续操作 X 及其前后条件',
    (i) => {
      if (!i)
        return (
          head('找出操作 X 的作用') +
          gravity(64, 131, 0.8, true, sandCake) +
          vessel(64, 182, 65, 41, 0.66, 'water', '', false) +
          arrow(105, 121, 143, 121, teal, 2) +
          screen(151, 90, 57, 62, 'jade') +
          t(180, 129, 'X', white, 22) +
          arrow(217, 121, 254, 121, teal, 2) +
          gravity(296, 159, 1, true) +
          t(64, 207, '热滤液', ink, 14) +
          t(180, 207, '待判断', ink, 14) +
          t(296, 207, '过滤、洗涤', ink, 14) +
          foot(237, '粗品中有少量 NaCl 和泥沙', edge)
        )
      if (i === 1)
        return (
          head('倒看下一步，过滤时要留下什么？') +
          gravity(92, 153, 1.18, true, f('M-15 -67H15L0 -46Z', rim) + grains(0, -62, 2)) +
          p('M101 76H152L168 59H195', teal, 1.8) +
          left(202, 64, '苯甲酸晶体', teal, 15) +
          droplet(92, 159, 'water', 0.87) +
          vessel(92, 212, 76, 41, 0.76, 'water', '', false) +
          p('M104 196H155L171 179H194', blue, 1.8) +
          left(200, 184, '含盐母液', blue, 15) +
          t(242, 113, 'X 后必须出现固体', edge, 14) +
          foot(239, '泥沙在前一次趁热过滤时已经除去')
        )
      return (
        head('在水量基本不变时降温') +
        rep(2, (j) => {
          const x = 82 + 195 * j
          return (
            saline(x, 165, 90, 116, !!j) +
            ledge(x, 165, 133) +
            t(x, 57, j ? '冷却后' : '热滤液', ink, 15) +
            t(x, 200, j ? '苯甲酸析出' : '苯甲酸溶在水中', j ? teal : edge, 14)
          )
        }) +
        arrow(147, 121, 212, 121, teal, 2) +
        t(180, 104, '降温', teal, 14) +
        foot(234, '氯化钠含量少，仍能溶在母液里')
      )
    },
    [
      [
        '由后一步反推',
        'X 后紧接过滤、洗涤，说明这一步要得到能够留在滤纸上的苯甲酸晶体。泥沙已被滤去，食盐仍溶在热滤液中。',
      ],
      ['选择结晶方式', '水温降低时，苯甲酸的溶解度明显减小，适合冷却结晶。少量氯化钠仍溶于水，故选 C。'],
    ],
    256
  )

  examFigure(
    'C2024-广西-16',
    '高岭土中氧化铁的含量和脱色后清液的检测数据',
    (i) => {
      if (!i)
        return (
          head('由清液中的铁计算 Fe₂O₃ 去除率') +
          weigh(91, 144, 'm g', dish(0, -57, 1, sediment(-21, -21, 42, 10, '#dac4ab'))) +
          ledge(91, 144, 152) +
          vessel(267, 144, 94, 81, 0.69, 'ferrous', '', false) +
          ledge(267, 144, 128) +
          t(91, 182, '高岭土原矿', ink, 15) +
          t(267, 182, '清液 V mL', ink, 15) +
          t(91, 214, 'Fe₂O₃ 占 0.68%', edge, 14) +
          t(267, 214, 'Fe²⁺　b mg·L⁻¹', edge, 14)
        )
      if (i === 1)
        return (
          head('清液中的 Fe²⁺ 有多重？') +
          t(77, 64, '质量浓度', ink, 14) +
          t(268, 64, '体积换成升', ink, 14) +
          badge(77, 103, 'b mg·L⁻¹', 114, blue, ice, 16) +
          badge(268, 103, 'V × 10⁻³ L', 133, blue, ice, 16) +
          t(171, 104, '×', ink, 18) +
          arrow(171, 117, 171, 146, teal, 2) +
          t(171, 171, 'bV × 10⁻³ mg', ink, 16) +
          foot(214, '再将毫克换成克　bV × 10⁻⁶ g')
        )
      if (i === 2)
        return (
          head('铁原子数相同，质量不同') +
          t(80, 60, '清液中的铁', ink, 14) +
          t(267, 60, '被除去的氧化铁', ink, 14) +
          dots(80, 96, 2, 'clay', 13, 31) +
          dots(267, 96, 2, 'clay', 13, 31) +
          dots(267, 124, 3, 'azure', 10, 25) +
          arrow(131, 97, 214, 97, teal, 2) +
          t(173, 85, '折算', teal, 14) +
          t(80, 162, '2Fe²⁺', ink, 16) +
          t(267, 162, 'Fe₂O₃', ink, 16) +
          t(80, 188, '2 × 56 = 112', blue, 14) +
          t(267, 188, '112 + 48 = 160', blue, 14) +
          foot(225, '氧化铁质量是铁质量的 160 / 112 倍')
        )
      return (
        head('去除率的分母是原有氧化铁的质量') +
        left(35, 65, '原矿', edge, 14) +
        right(321, 65, 'm g', ink, 16) +
        arrow(180, 51, 180, 88, teal, 2) +
        left(195, 76, '× 0.68%', teal, 14) +
        t(180, 111, '原有 Fe₂O₃　0.0068m g', ink, 15) +
        t(144, 151, '除去的 Fe₂O₃', edge, 14) +
        frac(144, 191, 'bV × 10⁻⁶ × (160 / 112)', '0.0068m', 225, ink, 15) +
        left(264, 197, '× 100%', pine, 15)
      )
    },
    [
      [
        '先把体积和质量的单位配好',
        String.raw`$V\,\mathrm{mL}=V\times10^{-3}\,\mathrm L$。乘以 $b\,\mathrm{mg\,L^{-1}}$，再将毫克换成克，得到铁的质量 $bV\times10^{-6}\,\mathrm g$。`,
      ],
      [
        '从铁折算回氧化铁',
        String.raw`每 $1\,\mathrm{mol}$ 氧化铁含 $2\,\mathrm{mol}$ 铁原子。按铁元素守恒，除去的 $\ce{Fe2O3}$ 质量等于铁的质量乘 $\dfrac{160}{2\times56}$。`,
      ],
      [
        '用原有量作分母',
        String.raw`原矿含 $\ce{Fe2O3}$ 的质量为 $0.0068m\,\mathrm g$。因此去除率为 $\dfrac{bV\times10^{-6}\times(160/112)}{0.0068m}\times100\%$。`,
      ],
    ],
    244
  )

  {
    function chelate(x, y, k = 1) {
      return g(
        x,
        y,
        ball(0, 0, 7, 'iris') +
          p('M-8 -10L-12 -5V5L-7 10H8L12 6V-6L8 -10', teal, 2.6) +
          r(-10, -12, 5, 5, honey) +
          r(6, -12, 5, 5, honey),
        0,
        k
      )
    }
    examFigure(
      'C2024-江西-3',
      '稀土离子从水相转入有机相的示意',
      (i) => {
        if (!i)
          return (
            head('有机络合剂使稀土从水相转入有机相') +
            rep(2, (j) => {
              const x = 82 + 196 * j
              return (
                vessel(
                  x,
                  157,
                  103,
                  96,
                  0.77,
                  j ? oil : aqua,
                  j ? chelate(35, 43) + chelate(70, 68) : ball(35, 43, 7, 'iris') + ball(70, 68, 7, 'iris'),
                  false
                ) +
                ledge(x, 157, 128) +
                t(x, 194, j ? '有机相' : '水相', j ? brick : blue, 15)
              )
            }) +
            arrow(143, 111, 217, 111, teal, 2) +
            t(180, 95, '转移', teal, 14) +
            foot(229, '小球表示稀土粒子，图形只表示转移方向', edge, 13)
          )
        if (i === 1)
          return (
            head('静置后有两个液层') +
            pear(88, 45, 1.1, oil, aqua) +
            p('M113 109H151L170 84H183', teal, 1.8) +
            left(189, 89, '界面清晰', teal, 15) +
            p('M100 162H179', brick, 1.7) +
            left(188, 167, '活塞可控制放液', brick, 14) +
            foot(225, '两相的上下位置要由密度判断')
          )
        return (
          head('分液时两层液体走不同出口') +
          pear(83, 44, 0.9, oil, aqua, false, true) +
          droplet(82, 175, aqua, 0.9) +
          vessel(83, 215, 59, 33, 0.48, aqua, '', false) +
          p('M103 88H161L183 62H207', brick, 1.6) +
          left(214, 67, '上层', brick, 15) +
          left(212, 94, '从上口倒出', ink, 14) +
          p('M95 113H163L184 162H206', blue, 1.6) +
          left(214, 167, '下层', blue, 15) +
          left(212, 194, '先从下口放出', ink, 14)
        )
      },
      [
        [
          '锁定有活塞的仪器',
          '萃取改变稀土在两相中的分配。静置后需要把两个液层分开，分液漏斗能用活塞控制放液，符合 C。',
        ],
        [
          '按界面分开两层',
          '连通大气后先从下口放出下层液体，界面到达活塞附近时关闭活塞，再从上口倒出上层液体。颜色只用来区别上下层，题目没有给出两相的密度关系。',
        ],
      ],
      246
    )
  }

  examFigure(
    'C2024-浙江（1月）-6',
    '含碘四氯化碳废液的两步回收方案',
    (i) => {
      if (!i)
        return (
          head('追踪碘元素和溶剂') +
          conical(58, 140, '#b774c9', 0.98) +
          ledge(58, 140, 88) +
          t(58, 180, '含 I₂ 的', ink, 14) +
          t(58, 204, 'CCl₄ 废液', ink, 14) +
          arrow(101, 105, 178, 105, teal, 2) +
          t(139, 87, 'Na₂CO₃', teal, 14) +
          p('M180 63V156', teal, 1.7) +
          arrow(180, 63, 197, 63, teal, 1.7) +
          arrow(180, 156, 197, 156, teal, 1.7) +
          left(205, 68, '溶液 A', ink, 15) +
          left(205, 161, 'CCl₄', ink, 15) +
          arrow(261, 64, 303, 64, teal, 1.8) +
          t(282, 49, 'X', teal, 14) +
          arrow(303, 64, 303, 98, teal, 1.8) +
          t(303, 121, '溶液 B', ink, 14) +
          p('M303 63H340V158', teal, 1.65) +
          arrow(340, 158, 297, 158, teal, 1.7) +
          t(275, 163, '粗 I₂', ink, 14)
        )
      if (i === 1)
        return (
          head('步骤 Ⅰ　充分反应后两层均无色') +
          pear(85, 44, 1.08, clear, clear) +
          p('M104 96H144L167 66H182', blue, 1.7) +
          p('M94 121H146L167 160H182', edge, 1.7) +
          left(190, 71, '上层　溶液 A', blue, 15) +
          left(190, 100, '含 I⁻、IO₃⁻', blue, 15) +
          left(190, 165, '下层　CCl₄', ink, 15) +
          left(190, 194, '密度比水大', edge, 14) +
          foot(226, '用密度辨认液层，不能只看颜色')
        )
      return (
        head('分开溶液 A 与四氯化碳') +
        pear(81, 42, 0.88, clear, clear, false, true) +
        droplet(80, 169, clear, 0.93) +
        vessel(81, 214, 71, 37, 0.48, clear, '', false) +
        p('M104 84H134L160 65H178', blue, 1.65) +
        left(187, 70, '② 从上口倒出 A', blue, 15) +
        p('M96 197H139L160 176H178', edge, 1.65) +
        left(187, 181, '① 下口放出 CCl₄', ink, 15) +
        t(249, 117, 'A 中仍有碘元素', teal, 14)
      )
    },
    [
      [
        '无色后仍须找清液层',
        String.raw`充分反应后碘主要以 $\ce{I-}$ 和 $\ce{IO3-}$ 存在于水相 A 中。$\ce{CCl4}$ 比水密度大，处于下层。两层均无色不能说明二者互溶。`,
      ],
      [
        '按上下层判断出口',
        '先从下口放出四氯化碳，再从漏斗上口倒出水相 A。选项 B 把上层溶液 A 的出口说反了。',
      ],
    ],
    245
  )

  examFigure(
    'C2024-湖北-3',
    '四组物质与候选分离方法的对应关系',
    (i) => {
      if (!i)
        return (
          head('核对题给的分离方法') +
          rep(4, (j) => {
            const y = 63 + 45 * j
            return (
              badge(34, y, 'ABCD'[j], 33) +
              left(
                62,
                y,
                ['CH₂Cl₂、CCl₄', '苯酚与 NaHCO₃ 溶液', '青蒿中的青蒿素', '含盐和泥沙的苯甲酸'][j],
                ink,
                14
              ) +
              right(340, y, ['蒸馏', '过滤', '萃取和柱色谱', '重结晶'][j], blue, 14) +
              (j === 3 ? '' : dash(25, y + 17, 335, y + 17, light))
            )
          })
        )
      if (i === 1)
        return (
          head('普通过滤能拦住哪些物质？') +
          gravity(66, 159, 1.05, true, sandCake) +
          droplet(66, 166, 'water', 0.84) +
          vessel(66, 210, 65, 35, 0.6, 'water', '', false) +
          dash(85, 91, 148, 59, gray) +
          dash(89, 108, 148, 179, gray) +
          screen(147, 42, 188, 151, 'slate', ice) +
          rep(5, (j) => panel(161 + 34 * j, 112, 24, 10, 'slate')) +
          grains(189, 111, 4, '#debc94', '#c59268') +
          rep(3, (j) => ball(190 + j * 34, [151, 87, 156][j], 4, 'iris')) +
          arrow(224, 94, 224, 145, plum, 1.8) +
          t(240, 73, '未溶固体被截留', ink, 14) +
          t(240, 177, '已溶粒子通过', plum, 14) +
          foot(233, '滤纸局部示意，粒子大小不按比例', edge, 13)
        )
      return (
        head('苯酚在水中有一定的溶解度') +
        benz(72, 98, 30, 0) +
        bond(102, 98, 123, 98) +
        left(127, 103, 'OH', brick, 16) +
        arrow(164, 98, 218, 98, teal, 2) +
        t(191, 82, '已溶', teal, 14) +
        vessel(
          275,
          154,
          98,
          99,
          0.79,
          'water',
          rep(4, (j) => ball(29 + (j % 2) * 42, 41 + 30 * Math.floor(j / 2), 5, 'iris')),
          false
        ) +
        ledge(275, 154, 124) +
        t(88, 157, '苯酚', ink, 15) +
        t(275, 192, '滤液中仍有苯酚', plum, 14) +
        foot(229, '过滤不能除去溶液中的苯酚')
      )
    },
    [
      [
        '按存在形态判断能否过滤',
        '滤纸可以截留未溶解的固体颗粒。溶解在液体里的分子或离子通常能随液体通过滤纸，图中紫色小球示意已溶粒子。',
      ],
      [
        '将条件用于苯酚',
        '苯酚能部分溶于水。即使滤去未溶的部分，滤液中也仍有苯酚，所以不能靠普通过滤实现 B 所说的分离。',
      ],
    ],
    252
  )
})()
