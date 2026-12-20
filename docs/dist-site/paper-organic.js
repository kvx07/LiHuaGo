'use strict'
;
// paper-organic.js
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
    lilac,
    rep,
    p,
    l,
    o,
    ellipse,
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

  examFigure(
    'C2024-湖南-15',
    '亚铜配合物的计量关系和两次结晶的合并质量',
    (i) => {
      if (!i)
        return (
          head('题给反应　两种铜源各提供一个铜原子') +
          rep(2, (j) => {
            const x = 88 + 184 * j
            return weigh(x, 123, j ? '0.76 g' : '3.71 g') + t(x, 57, j ? '铜粉' : 'Cu(ClO₄)₂·6H₂O', ink, 15)
          }) +
          foot(160, '铜盐的相对分子质量为 371', edge) +
          foot(191, '[Cu(CH₃CN)₄]ClO₄　相对分子质量 327.5', edge) +
          foot(222, '两次结晶共得 5.32 g')
        )
      if (i === 1)
        return (
          head('归中反应　两种价态都变为 +1') +
          vessel(62, 142, 79, 74, 0.75, 'cu', '', false) +
          ledge(62, 142, 101) +
          t(62, 56, '+2', blue, 16) +
          t(62, 183, '蓝色铜盐', blue, 14) +
          t(129, 116, '＋', ink, 18) +
          grains(177, 142, 5, '#e79056', '#a24f37') +
          ledge(177, 142, 71) +
          t(177, 56, '0', ink, 16) +
          t(177, 183, '铜粉', ink, 14) +
          arrow(218, 115, 248, 115, teal, 2) +
          vessel(296, 142, 68, 74, 0.75, 'water', '', false) +
          ledge(296, 142, 87) +
          t(296, 56, '2 × (+1)', teal, 15) +
          t(296, 183, '无色配合物', teal, 14) +
          foot(223, '溶液蓝色消失，铜粉可能仍有剩余')
        )
      if (i === 2)
        return (
          head('比较两种反应物的物质的量') +
          rep(2, (j) => {
            const y = 74 + j * 72
            return (
              left(22, y + 4, j ? '铜粉' : '铜盐', ink, 14) +
              frac(107, y, j ? '0.76' : '3.71', j ? '64' : '371', 56, ink, 14) +
              t(175, y + 5, j ? '≈' : '=', edge, 16) +
              left(207, y + 5, j ? '0.0119 mol' : '0.0100 mol', j ? edge : teal, 15)
            )
          }) +
          foot(199, '两者按 1∶1 反应，铜盐先耗尽') +
          foot(226, '理论上生成 0.0200 mol 配合物')
        )
      return (
        head('两次结晶的质量合并计算') +
        rep(2, (j) => {
          const y = 70 + j * 69
          return (
            left(30, y, j ? 'd、e 两次结晶' : '理论　0.0200 × 327.5', ink, 14) +
            right(330, y, j ? '5.32 g' : '6.55 g', ink, 15) +
            meter(30, y + 10, 300, 19, j ? 5.32 : 6.55, 6.55, j ? teal : blue, j ? mint : aqua)
          )
        }) +
        foot(212, '总收率　5.32 ÷ 6.55 × 100% ≈ 81.2%', pine, 15)
      )
    },
    [
      [
        '由价态判断颜色',
        String.raw`二价铜与铜单质反应，生成一价铜配合物。按题给颜色表，溶液由蓝色变为无色。氮气可隔绝空气，降低一价铜被氧化的可能。`,
      ],
      [
        '先找限量反应物',
        String.raw`铜粉的物质的量稍大，按铜盐计算。题给方程式中，每 $1\,\mathrm{mol}$ 铜盐与 $1\,\mathrm{mol}$ 铜反应，可生成 $2\,\mathrm{mol}$ 产品。`,
      ],
      [
        '合并收率',
        String.raw`由题中相对分子质量，理论产品质量为 $0.0200\times327.5\,\mathrm g=6.55\,\mathrm g$。两次分离共得到 $5.32\,\mathrm g$ 产品，总收率约为 $81.2\%$。`,
      ],
    ],
    245
  )

  {
    function dione(x, y, salt = false, accent = false) {
      const c = accent ? brick : ink
      return g(
        x,
        y,
        ring(0, 0, 31, salt ? [1] : [], ink, c) +
          bond(0, -31, 0, -52, 2) +
          species(0, -62, 'O', ink, 15) +
          bond(26.85, 15.5, 48, 28, salt ? 1 : 2, c) +
          left(50, 37, salt ? 'ONa' : 'O', c, 15)
      )
    }
    examFigure(
      'C2024-福建-8',
      '减压蒸馏前的钠盐与最终的 1,3-环己二酮',
      (i) => {
        if (!i)
          return (
            head('由钠盐制 1,3-环己二酮') +
            dione(59, 111, true) +
            dione(267, 111) +
            arrow(139, 107, 224, 107, teal, 2) +
            t(180, 88, '蒸馏、酸化', edge, 14) +
            foot(187, '盐酸调至 pH = 1，冷却后分离产品') +
            foot(218, '哪些操作需要考虑温度？', edge)
          )
        if (i === 1)
          return (
            head('减压蒸馏后，体系仍可能较热') +
            vessel(87, 157, 100, 80, 0.56, 'water', '', false) +
            rep(3, (j) => p(`M${66 + 20 * j} 103q-8 -8 0 -16t0 -16t0 -16`, orange, 2)) +
            ledge(87, 157, 124) +
            arrow(149, 109, 201, 109, teal, 2) +
            t(175, 93, '冷却', teal, 14) +
            vessel(272, 157, 100, 80, 0.56, 'water', '', false) +
            ledge(272, 157, 124) +
            t(87, 193, '温度较高', brick, 14) +
            t(272, 193, '冷却后再酸化', teal, 14) +
            foot(226, '温度高时，HCl 更容易逸出')
          )
        return (
          head('酸化后的产品怎样少损失？') +
          dione(71, 119, false, true) +
          t(71, 194, '1,3-环己二酮', ink, 14) +
          arrow(146, 115, 199, 115, teal, 2) +
          gravity(261, 165, 1.05, true, f('M-15 -67H15L0 -46Z', rim) + grains(0, -62, 2)) +
          rep(3, (j) => droplet(245 + 16 * j, 54, 'water', 0.88)) +
          t(262, 194, '少量冰水洗涤', teal, 14) +
          foot(228, '降低温度、控制水量，都能减少溶解损失')
        )
      },
      [
        [
          '先看蒸馏后的温度',
          '减压能降低液体的沸点，但蒸馏结束时剩余物仍可能较热。趁热加盐酸会增加氯化氢的挥发，C 的做法错误。',
        ],
        [
          '再看洗涤时的损失',
          '酸化、冷却后析出的产品需过滤和洗涤。使用少量冰水，既能带走晶体表面附着的母液，又能减少产品溶解。',
        ],
      ],
      247
    )
  }

  // In local coordinates the vapour passes from x = −30 to 190.
  // Water jacket connectors have x = 18 (high) and x = 142 (low).
  function straight(x, y, angle = 15, k = 1, flow = false) {
    return g(
      x,
      y,
      crisp(
        p('M0 -15H160V15H0Z', glass, 2.2, ice) +
          p('M18 -12V-30M142 12V30', glass, 10) +
          p('M18 -10V-30M142 10V30', ice, 6) +
          r(4, -13, 144, 1.8, white) +
          r(4, 11, 130, 1.3, shade) +
          p('M-30 0H190', glass, 11) +
          p('M-30 0H190', clear, 7) +
          r(-24, -3, 207, 1.2, white) +
          r(2, -13, 2.3, 26, rim) +
          r(156, -13, 2.3, 26, rim) +
          rep(2, (j) => panel(j ? 168 : -16, -8, 8, 16, 'ochre'))
      ) +
        (flow
          ? arrow(142, 44, 142, 8, blue, 2, 7) +
            arrow(124, 10, 37, 10, blue, 2, 7) +
            arrow(126, -9, 38, -9, blue, 2, 7) +
            arrow(18, -8, 18, -42, blue, 2, 7)
          : ''),
      angle,
      k
    )
  }
  function still(x, y, k = 1, correct = false, steam = false) {
    return g(
      x,
      y,
      crisp(
        p('M-11 -119H11V-70A36 36 0 1 1 -11 -70Z', glass, 2.3, clear) +
          f('M-34 -36A34 34 0 0 0 34 -36Z', aqua) +
          r(-34, -37, 68, 1.5, edge) +
          p('M7 -113V-70Q34 -61 32 -34', shade, 2.3) +
          p('M-20 -59L-29 -45V-37', white, 4) +
          p('M8 -92L49 -81', glass, 11) +
          p('M8 -92L49 -81', clear, 7.2) +
          panel(-15, -119, 30, 11, 'sand') +
          bubbles(15, -11, 4)
      ) +
        thermometer(0, correct ? -85 : -24, correct ? 0.87 : 1.28) +
        (steam ? arrow(-16, -44, -16, -66, rust, 1.7) + arrow(14, -91, 39, -84, rust, 1.8, 6) : ''),
      0,
      k
    )
  }
  examFigure(
    'C2024-贵州-5',
    '图③分离二氯甲烷与四氯化碳的蒸馏装置局部',
    (i) => {
      if (!i)
        return (
          head('图③　分离 CH₂Cl₂ 和 CCl₄') +
          still(63, 166, 0.94) +
          straight(131, 96, 15, 0.79) +
          p('M276 135Q298 140 299 152', glass, 7) +
          p('M276 135Q298 140 299 152', clear, 3.7) +
          conical(299, 209, 'water', 0.65) +
          droplet(299, 158, 'water', 0.6) +
          foot(230, '观察温度计液泡与支管口的相对位置', edge)
        )
      if (i === 1)
        return (
          head('原图中液泡伸到了哪里？') +
          still(94, 197, 1.01) +
          p('M96 167H148L169 185H186', brick, 1.6) +
          left(194, 190, '伸入液体内部', brick, 14) +
          p('M124 112H157L172 70H186', edge, 1.6) +
          left(194, 75, '支管通向冷凝管', edge, 14) +
          foot(228, '这里测到的是烧瓶中液体的温度')
        )
      return (
        head('要读即将进入冷凝管的蒸气温度') +
        still(103, 200, 0.96, true, true) +
        dash(65, 112, 181, 112, brick, 1.5) +
        left(188, 117, '液泡靠近支管口', brick, 15) +
        left(188, 153, '蒸气由支管逸出', edge, 14) +
        foot(230, '原图中温度计位置偏低，C 不合适')
      )
    },
    [
      [
        '先沿温度计找到液泡',
        '图③的液泡伸入了烧瓶中的液体，反映烧瓶内液体的温度。蒸馏时需要据以判断馏分的却是导出的蒸气温度。',
      ],
      [
        '把液泡移至支管口',
        '温度计液泡应处于蒸馏烧瓶支管口附近，让即将进入冷凝管的蒸气经过液泡。图③中液泡位置偏低，因此选 C。',
      ],
    ],
    249
  )

  examFigure(
    'C2025-上海-33',
    '锗含量测定图中接收瓶上方的仪器 a',
    (i) => {
      if (!i)
        return (
          head('沿导管找到接收瓶上方的 a') +
          conical(70, 194, 'water', 1.2) +
          conical(256, 204, 'water', 0.85) +
          panel(57, 102, 26, 12, 'sand') +
          panel(245, 136, 22, 12, 'sand') +
          p('M70 113V52Q70 35 88 39L246 62Q256 64 256 73', glass, 7) +
          p('M70 113V52Q70 35 88 39L246 62Q256 64 256 73', clear, 3.4) +
          condenser(256, 152, 0.625) +
          left(285, 107, 'a', ink, 17) +
          panel(25, 194, 90, 17, 'slate') +
          pin(38, 202) +
          r(84, 199, 21, 6, sun) +
          t(256, 229, '接收瓶', edge, 14)
        )
      if (i === 1)
        return (
          head('先把外层和内管分开看') +
          condenser(95, 196, 1.18) +
          p('M135 73H173L183 63H197', blue, 1.7) +
          p('M56 167H37V208H183', blue, 1.55) +
          left(194, 214, '下方接口', blue, 14) +
          left(204, 69, '上方接口', blue, 14) +
          p('M114 122H180', teal, 1.7) +
          left(188, 127, '两口均连外层水套', teal, 14)
        )
      return (
        head('再看内管形状与连接方式') +
        condenser(91, 195, 1.13, true) +
        p('M95 122H145L163 85H178', brick, 1.75) +
        left(185, 90, '连续球泡', brick, 15) +
        left(180, 120, '增大接触面积', edge, 14) +
        left(180, 166, '下端没有加液活塞', ink, 14) +
        foot(228, 'a 是球形冷凝管，接收瓶才是锥形瓶')
      )
    },
    [
      [
        '外层有水套',
        'a 的上下两个侧口通向外层，用来通冷却水。沿主通道看，a 的下方还接着一只锥形瓶，要分清标注指向。',
      ],
      [
        '内管有连续球泡',
        '内管连续膨大形成球泡，能增大冷凝面积。它没有控制滴液的活塞，可排除滴定管和恒压滴液漏斗，应选 C。',
      ],
    ],
    247
  )

  {
    function cf3(x, y, product) {
      return g(
        x,
        y,
        species(-39, 0, 'F₃C', ink, 15) +
          bond(-20, 0, -7, 0) +
          species(0, 0, 'S', ink, 15) +
          bond(0, -9, 0, -28, 2) +
          species(0, -37, 'O', ink, 15) +
          bond(7, 0, 26, product ? 10 : 0) +
          left(28, product ? 17 : 5, product ? 'OLi' : 'Cl', ink, 15) +
          (product ? '' : bond(0, 9, 0, 28, 2) + species(0, 37, 'O', ink, 15))
      )
    }
    examFigure(
      'C2025-云南-16',
      '含氟原料和锂盐产品的结构及称量数据',
      (i) => {
        if (!i)
          return (
            head('从三氟甲基磺酰氯到目标锂盐') +
            cf3(87, 97, false) +
            cf3(270, 97, true) +
            arrow(144, 97, 205, 97, teal, 2) +
            rep(2, (j) => {
              const x = 86 + 184 * j
              return (
                t(x, 175, j ? 'Mᵣ = 140' : 'Mᵣ = 168.5', ink, 15) +
                t(x, 208, j ? '实得 1.1 g' : '投入 3.3 g', teal, 15)
              )
            })
          )
        if (i === 1)
          return (
            head('先沿步骤 Ⅱ 追踪滤液') +
            gravity(83, 147, 0.92, true, sandCake) +
            rep(3, (j) => droplet(67 + j * 16, 48, 'water', 0.76)) +
            droplet(83, 155, 'water', 0.8) +
            vessel(83, 207, 76, 46, 0.68, 'water', '', false) +
            ledge(83, 207, 101) +
            p('M95 90H146L164 58H177', brick, 1.6) +
            left(185, 63, '滤饼吸附少量物质', brick, 14) +
            left(185, 99, '洗下有用的溶质', edge, 14) +
            p('M102 185H154L170 164H183', teal, 1.6) +
            left(191, 169, '合并洗液与滤液', teal, 14) +
            foot(239, '后续从滤液回收中间产物')
          )
        if (i === 2)
          return (
            head('追踪每个含硫有机片段') +
            cf3(87, 103, false) +
            cf3(270, 103, true) +
            o(87, 103, 12, 'none', brick, 1.8) +
            o(270, 103, 12, 'none', brick, 1.8) +
            arrow(148, 103, 208, 103, teal, 2) +
            t(178, 85, '1∶1', teal, 15) +
            frac(87, 190, '3.3', '168.5', 68, ink, 15) +
            left(131, 195, 'mol', ink, 14) +
            t(260, 195, '理论质量 ≈ 2.74 g', teal, 15) +
            foot(235, '原料的物质的量乘 140 g·mol⁻¹')
          )
        return (
          head('用最终分离到的锂盐质量计算') +
          rep(2, (j) => {
            const y = 65 + 66 * j
            return (
              left(31, y, j ? '实得质量' : '理论质量', ink, 14) +
              right(328, y, j ? '1.1 g' : '约 2.74 g', j ? teal : blue, 15) +
              meter(
                31,
                y + 11,
                297,
                18,
                j ? 1.1 : (3.3 / 168.5) * 140,
                (3.3 / 168.5) * 140,
                j ? teal : blue,
                j ? mint : aqua
              )
            )
          }) +
          foot(201, '1.1 ÷ (3.3 ÷ 168.5 × 140)', ink, 15) +
          foot(229, '产率约为 40%')
        )
      },
      [
        [
          '看下一步保留什么',
          '步骤 Ⅱ 后续要从滤液中除去溶剂。洗涤滤饼能把附着在上面的有用物质洗下，与原滤液合并，减少损失。图中仅示意固液分离方向。',
        ],
        [
          '用含硫片段定比例',
          String.raw`每个原料分子中的 $\ce{CF3-S}$ 片段对应一个产品化学式单位，按 $1:1$ 换算。锂盐的理论质量为 $(3.3/168.5)\times140\,\mathrm g$。`,
        ],
        [
          '代入实得质量',
          String.raw`最后一次重结晶得到 $1.1\,\mathrm g$ 产品。按原料计，产率为 $\dfrac{1.1}{(3.3/168.5)\times140}\times100\%\approx40\%$。`,
        ],
      ],
      258
    )
  }

  examFigure(
    'C2025-北京-7',
    '蒸馏装置中倾斜冷凝管的两个侧口',
    (i) => {
      if (!i)
        return (
          head('D　辨认冷凝管侧口 ① 和 ②') +
          straight(80, 80, 16, 1.15) +
          t(134, 53, '①', ink, 17) +
          t(220, 184, '②', ink, 17) +
          left(20, 111, '烧瓶端', edge, 13) +
          right(341, 177, '接收端', edge, 13) +
          foot(219, '冷却水应由哪个口进入？')
        )
      if (i === 1)
        return (
          head('先看水套两端的高度差') +
          straight(80, 80, 16, 1.15) +
          dash(77, 61, 320, 61, gray) +
          dash(230, 158, 320, 158, gray) +
          arrow(313, 64, 313, 155, edge, 1.6, 6, '', true) +
          t(163, 50, '① 靠近高端', edge, 14) +
          t(225, 188, '② 靠近低端', edge, 14) +
          foot(219, '内管走蒸气，侧口连接外层水套')
        )
      return (
        head('低处进水，高处出水') +
        straight(80, 80, 16, 1.15, true) +
        t(180, 54, '① 出水', blue, 15) +
        p('M126 43H140', blue, 1.6) +
        t(167, 192, '② 进水', blue, 15) +
        p('M209 187H219L228 176', blue, 1.6) +
        foot(227, '自下而上排出空气，使水套充满水')
      )
    },
    [
      ['沿外套看相对高低', '冷却水走外层夹套。从烧瓶到接收端，冷凝管逐渐向下倾斜。① 靠近高端，② 靠近低端。'],
      [
        '确定冷却水方向',
        '冷却水由低处的 ② 进入，向上逐渐充满夹套，并从高处的 ① 流出。D 把进、出水口说反了。',
      ],
    ],
    247
  )

  {
    function benzoic(x, y, acid) {
      return (
        benz(x, y, 29, 0) + bond(x + 29, y, x + 53, y) + left(x + 55, y + 5, acid ? 'COOH' : 'CH₃', brick, 15)
      )
    }
    examFigure(
      'C2025-广东-17',
      '甲苯氧化、粗苯甲酸提纯及饱和溶液测定',
      (i) => {
        if (!i)
          return (
            head('由甲苯氧化得到苯甲酸') +
            benzoic(55, 83, false) +
            benzoic(244, 83, true) +
            arrow(150, 83, 199, 83, teal, 2) +
            t(173, 66, '氧化', edge, 14) +
            foot(145, '粗品含少量泥沙和氯化钠', edge) +
            dash(31, 161, 329, 161, light) +
            foot(192, '另取 50.00 mL 饱和苯甲酸溶液') +
            foot(221, '用 0.1000 mol·L⁻¹ NaOH 溶液滴定', edge)
          )
        if (i === 1)
          return (
            head('侧链被氧化时，观察水层颜色') +
            rep(2, (j) => {
              const x = 67 + 178 * j
              return (
                benzoic(x, 83, !!j) +
                tube(x + 12, 207, j ? 'water' : 'perm', 87, 42, 0.64) +
                left(x + 42, 190, j ? '无色' : '紫色', j ? teal : plum, 14)
              )
            }) +
            arrow(164, 157, 214, 157, teal, 2) +
            foot(235, '酸性高锰酸钾溶液褪色（只画水层）')
          )
        if (i === 2)
          return (
            head('加热溶解后，先处理不溶物') +
            gravity(74, 129, 0.84, true, sandCake) +
            vessel(74, 184, 63, 45, 0.72, 'water', '', false) +
            t(74, 208, 'd　趁热过滤', ink, 14) +
            t(74, 234, '泥沙留在滤纸上', edge, 14) +
            arrow(121, 154, 191, 154, teal, 2) +
            t(156, 140, '热滤液', teal, 14) +
            saline(266, 184, 99, 112, true) +
            t(266, 208, 'a　冷却结晶', ink, 14) +
            t(266, 234, 'NaCl 留在母液里', edge, 14)
          )
        return (
          head('滴定　利用等量点求初始浓度') +
          t(180, 60, '题图中滴定突跃在 14.00 mL 附近', edge, 14) +
          rep(2, (j) => {
            const x = 87 + 185 * j,
              v = j ? 14 : 50
            return (
              vessel(x, 147, 97, 70, v / 60, j ? aqua : 'water', '', false) +
              t(x, 175, j ? '14.00 mL 碱' : '50.00 mL 酸', ink, 14)
            )
          }) +
          arrow(141, 110, 216, 110, teal, 2, 7, '', true) +
          t(178, 94, '1∶1', teal, 14) +
          foot(205, 'c₀ = 0.1000 × 14.00 / 50.00', blue, 15) +
          foot(232, '= 0.02800 mol·L⁻¹', pine, 16)
        )
      },
      [
        [
          '识别颜色变化',
          String.raw`甲苯的甲基可被氧化为羧基。酸性溶液中紫色的 $\ce{MnO4-}$ 被还原，水层的紫色逐渐褪去。`,
        ],
        [
          '排出重结晶顺序',
          '加热溶解后，要防止苯甲酸提前析出，故先趁热过滤除泥沙，再冷却滤液析出苯甲酸。对应原图 d、a。',
        ],
        [
          '读出滴定体积',
          String.raw`苯甲酸为一元酸，等量点消耗的碱与原有酸等物质的量。由 $c_0\times50.00=0.1000\times14.00$，得 $c_0=0.02800\,\mathrm{mol\,L^{-1}}$。`,
        ],
      ],
      254
    )
  }

  examFigure(
    'C2025-江苏-7',
    '四种分离方法及其可能的物性依据',
    (i) => {
      if (!i)
        return (
          head('题中的物性是否能解释分离？') +
          rep(4, (j) => {
            const y = 61 + 43 * j
            return (
              badge(31, y, 'ABCD'[j], 31) +
              left(56, y, ['蛋白质提纯', '青蒿素提取', '碘水萃取', '石油分馏'][j], ink, 14) +
              arrow(148, y - 4, 187, y - 4, edge, 1.6, 6, '4 4') +
              left(198, y, ['能水解', '所含元素相同', '溶解性有差异', '密度有差异'][j], edge, 14)
            )
          })
        )
      if (i === 1)
        return (
          head('观察碘在两种溶剂中的分配') +
          vessel(71, 158, 82, 88, 0.74, '#efcf85', '', false) +
          ledge(71, 158, 109) +
          arrow(125, 120, 188, 120, teal, 2) +
          t(156, 103, '萃取', teal, 14) +
          pear(236, 47, 1, '#fff8dc', '#a262b5') +
          p('M251 94H277L290 70H299', edge, 1.6) +
          left(303, 75, '水层', edge, 13) +
          p('M249 115H276L284 145H291', plum, 1.7) +
          left(294, 150, 'CCl₄ 层', plum, 13) +
          t(71, 195, '原碘水', ink, 14) +
          foot(224, '水层颜色变浅，下层呈紫色')
        )
      return (
        head('分离原理要与物质的性质相符') +
        t(90, 60, '萃取碘', ink, 15) +
        t(273, 60, '分馏石油', ink, 15) +
        pear(87, 76, 0.74, '#fff8dc', '#a262b5') +
        straight(221, 110, 17, 0.62) +
        droplet(337, 154, 'water', 1) +
        split(180, 49, 160) +
        t(88, 203, '溶解能力不同', teal, 14) +
        t(273, 203, '挥发性不同', teal, 14) +
        foot(230, '密度可判断液层位置，不能解释分馏')
      )
    },
    [
      [
        '看分层和颜色',
        String.raw`$\ce{CCl4}$ 难溶于水，能与水分层。碘在其中更易溶解，萃取后水层颜色变浅，四氯化碳层呈紫色，符合 C。`,
      ],
      [
        '区分萃取与分馏',
        '分馏主要利用各组分挥发性不同。蛋白质盐析利用溶解度改变，不能从易水解推出盐析。选萃取剂也不能只比较组成元素。',
      ],
    ],
    249
  )

  // Distinguish dissolved moisture from an aqueous layer and distinguish
  // substitution counts from product counts. No synthetic procedure.
  examFigure(
    'C2025-江西-6',
    '水相中的卤离子与有机相中残留的水',
    (i) => {
      if (!i)
        return (
          head('水相和有机相　分别判断') +
          rep(2, (j) => {
            const x = 89 + 182 * j
            return (
              conical(x, 146, j ? oil : 'water', 1.01) +
              ledge(x, 146, 128) +
              t(x, 59, j ? '有机相' : '水相', j ? brick : blue, 15) +
              t(x, 175, j ? '相中有哪些杂质？' : '能否用 Cl⁻ 计产率？', ink, 14) +
              t(x, 204, j ? '试剂 Ⅰ 的作用？' : '溶质只有一种吗？', edge, 14)
            )
          })
        )
      if (i === 1)
        return (
          head('分层后，有机相仍可能含少量水') +
          vessel(
            76,
            152,
            96,
            86,
            0.77,
            oil,
            rep(3, (j) => droplet(22 + 27 * j, 48 + 12 * (j % 2), 'water', 0.89)),
            false
          ) +
          ledge(76, 152, 121) +
          t(76, 190, '微量水示意', edge, 14) +
          grains(261, 152, 7) +
          ledge(261, 152, 124) +
          t(261, 190, '无水 Na₂SO₄', ink, 15) +
          rep(
            3,
            (j) =>
              droplet(236 + j * 25, 78, 'water', 1.05) + arrow(236 + j * 25, 95, 236 + j * 25, 124, blue, 1.6)
          ) +
          foot(226, '干燥剂可以结合水，C 的说法正确')
        )
      return (
        head('再看 B　数 Cl⁻ 能否数出产物？') +
        rep(2, (j) => {
          const y = 76 + 81 * j
          return (
            left(21, y + 5, j ? '两处被替换' : '一处被替换', ink, 14) +
            rep(2, (k) =>
              badge(
                134 + 42 * k,
                y + 5,
                j || !k ? 'Br' : 'Cl',
                38,
                j || !k ? plum : teal,
                j || !k ? lilac : fog,
                15
              )
            ) +
            arrow(202, y, 246, y, edge, 1.6) +
            t(293, y + 5, j ? '2Cl⁻' : 'Cl⁻', blue, 15)
          )
        }) +
        dash(20, 116, 340, 116, light) +
        foot(211, '只替换一处时也会产生 Cl⁻') +
        foot(236, '它的总量不能单独确定目标产物的量', edge, 13)
      )
    },
    [
      [
        '区分分液和干燥',
        String.raw`分液分开两个液层，有机相中仍可能残留少量水。无水 $\ce{Na2SO4}$ 可以结合水，属于常用干燥剂，故 C 正确。`,
      ],
      [
        '辨认计量干扰',
        String.raw`图中只标出原有的两个卤素位置。只发生一次取代的中间产物也会贡献 $\ce{Cl-}$，因此不能把水相中全部氯离子都归到最终产物上。`,
      ],
    ],
    255
  )

  examFigure(
    'C2025-河北-15',
    '按碘元素守恒和溶液组成处理产率数据',
    (i) => {
      if (!i)
        return (
          head('从测量记录中选择质量数据') +
          weigh(88, 143, '127 g', dish(0, -57, 1, sediment(-20, -21, 40, 9, '#847296'))) +
          cylinder(243, 143, 0.86) +
          left(266, 104, '117 mL', ink, 14) +
          t(88, 174, '碘单质', ink, 15) +
          t(250, 174, '所得溶液', ink, 15) +
          foot(208, '密度 1.7 g·mL⁻¹　HI 质量分数 57%')
        )
      if (i === 1)
        return (
          head('按碘元素计，区分 I₂ 和 HI') +
          dots(66, 75, 2, 'iris', 12, 28) +
          rep(2, (j) => ball(234 + j * 62, 75, 12, 'iris') + ball(253 + j * 62, 75, 7, 'slate')) +
          arrow(115, 75, 198, 75, teal, 2) +
          t(155, 59, 'I 守恒', teal, 14) +
          t(66, 120, 'I₂', ink, 16) +
          t(274, 120, '2HI', ink, 16) +
          t(66, 152, '0.50 mol', blue, 15) +
          t(274, 152, '1.0 mol', blue, 15) +
          foot(190, '127 g 碘最多对应 128 g HI') +
          foot(222, '小球仅表示原子个数关系', edge, 13)
        )
      return (
        head('实得质量只计溶质 HI') +
        left(29, 63, '溶液总质量', ink, 14) +
        right(331, 63, '117 × 1.7 = 198.9 g', ink, 14) +
        meter(29, 80, 302, 20, 57, 100, teal, mint) +
        t(114, 126, 'HI　57%', teal, 15) +
        t(267, 126, '其他成分', edge, 14) +
        frac(148, 182, '117 × 1.7 × 57%', '128', 170, ink, 15) +
        left(245, 188, '× 100%', pine, 14) +
        foot(229, '产率约为 88.6%', pine, 16)
      )
    },
    [
      [
        '从碘原子数换算',
        String.raw`$127\,\mathrm g$ 碘单质中有 $127/254=0.50\,\mathrm{mol}$ 的 $\ce{I2}$，对应 $1.0\,\mathrm{mol}$ 碘原子。按碘全部转化计，$\ce{HI}$ 的理论质量为 $128\,\mathrm g$。`,
      ],
      [
        '从溶液质量换算溶质质量',
        String.raw`密度乘体积得到整份溶液的质量，还要乘质量分数才是溶质的质量。故产率为 $\dfrac{117\times1.7\times57\%}{128}\times100\%\approx88.6\%$。`,
      ],
    ],
    248
  )

  {
    const iceCube = (x, y) =>
      g(
        x,
        y,
        crisp(
          chip(-8, -8, 16, 16, sea) +
            chip(-7, -7, 14, 14, ice) +
            r(-5, -5, 3, 9, white) +
            r(-5, -5, 9, 2, white) +
            r(2, -2, 3, 6, shade)
        ),
        16
      )
    examFigure(
      'C2025-浙江（1月）-19',
      '两处冰水的区别与氯化亚砜的遇水性质',
      (i) => {
        if (!i)
          return (
            head('题中的两次冰水　位置在哪里？') +
            rep(2, (j) => {
              const x = 88 + 184 * j
              return (
                t(x, 66, j ? '步骤 Ⅱ' : '步骤 Ⅰ', edge, 14) +
                rep(3, (k) => iceCube(x + 21 * (k - 1), 103 + (k % 2) * 17)) +
                t(x, 170, j ? '冰水接触混合物' : '冰水浴', ink, 15)
              )
            }) +
            split(180, 45, 130) +
            foot(211, '已知 SOCl₂ 遇水会放出气体')
          )
        if (i === 1)
          return (
            head('步骤 Ⅰ　冰水位于反应容器外部') +
            vessel(91, 172, 126, 83, 0.76, aqua, iceCube(15, 38) + iceCube(108, 46), false) +
            p('M81 57V91A34 34 0 1 0 101 91V57', glass, 2.6, clear) +
            f('M60 126A31 31 0 0 0 122 126Z', oil) +
            arrow(76, 140, 48, 152, brick, 1.8) +
            arrow(106, 140, 135, 152, brick, 1.8) +
            t(91, 203, '热量向外传递', brick, 14) +
            left(183, 87, '外部冰水吸热', blue, 14) +
            left(183, 122, '玻璃隔开两侧物质', edge, 14) +
            left(183, 157, '内部仍要防潮', teal, 14) +
            foot(237, '图示只比较传热和直接接触')
          )
        return (
          head('步骤 Ⅱ　水与残余物直接接触') +
          t(76, 67, 'SOCl₂', ink, 16) +
          t(160, 67, '＋', edge, 16) +
          t(244, 67, 'H₂O', blue, 16) +
          arrow(160, 83, 160, 124, teal, 2) +
          left(181, 108, '水解、放热', brick, 14) +
          t(76, 158, 'SO₂ ↑', brick, 16) +
          t(160, 158, '＋', edge, 16) +
          t(244, 158, '2HCl ↑', brick, 16) +
          foot(200, '产生刺激性气体，需要尾气处理', brick) +
          foot(232, '通风橱不能代替尾气吸收装置', edge, 14)
        )
      },
      [
        [
          '看冰水是否直接接触',
          '步骤 Ⅰ 的冰水浴在反应容器外，作用是吸收热量、控制温度。水与反应物被器壁隔开，体系内部仍要避免水分进入。',
        ],
        [
          '从水解判断风险',
          String.raw`步骤 Ⅱ 中水能使剩余的氯化亚砜水解，$\ce{SOCl2 + H2O -> SO2 ^ + 2HCl ^}$。这一过程有放热和刺激性气体逸出的风险。`,
        ],
      ],
      254
    )
  }

  {
    function hydrate(x, y, needle) {
      return g(
        x,
        y,
        rep(6, (j) => {
          const w = needle ? 6 : 20,
            h = needle ? 41 : 13
          return g(
            ((j % 3) - 1) * (needle ? 15 : 21),
            Math.floor(j / 3) * 10,
            crisp(
              chip(-w / 2, -h / 2, w, h, blue, 1.5) +
                chip(-w / 2 + 1, -h / 2 + 1, w - 2, h - 2, '#75c7e8', 1) +
                r(-w / 2 + 2, -h / 2 + 2, 1.6, h - 5, white) +
                r(0, -h / 2 + 2, w / 2 - 2, 2, ice)
            ),
            (j - 2.5) * (needle ? 18 : 11)
          )
        })
      )
    }
    examFigure(
      'C2025-浙江（6月）-19',
      '两份等量滤液蒸发浓缩和冷却后所得晶体',
      (i) => {
        if (!i)
          return (
            head('滤液 N 分成两等份') +
            rep(2, (j) => {
              const x = 89 + 182 * j
              return (
                t(x, 57, j ? '蒸发至 10 mL' : '蒸发至 40 mL', ink, 15) +
                arrow(x, 72, x, 101, teal, 2) +
                t(x, 128, j ? '缓慢冷却' : '快速冷却', edge, 14) +
                hydrate(x, 171, !j) +
                t(x, 226, j ? 'Q　片状晶体' : 'P　针状晶体', blue, 14)
              )
            }) +
            split(180, 45, 182)
          )
        if (i === 1)
          return (
            head('先看步骤 Ⅱ　为什么要趁热过滤？') +
            rep(2, (j) => {
              const x = 81 + 197 * j
              return (
                vessel(x, 150, 101, 83, 0.77, 'cu', j ? grains(51, 79, 7, '#91cced', blue) : '', false) +
                ledge(x, 150, 128) +
                t(x, 188, j ? '冷却可能析晶' : '热时易溶', j ? brick : teal, 14)
              )
            }) +
            arrow(146, 104, 211, 104, teal, 2) +
            t(178, 86, '降温', teal, 14) +
            foot(228, '若提前析出，部分目标物会随滤渣损失')
          )
        return (
          head('检验对照实验　除冷却快慢外还变了什么？') +
          rep(2, (j) => {
            const x = 89 + 182 * j
            return (
              t(x, 59, j ? 'Q　慢冷' : 'P　快冷', ink, 14) +
              vessel(x, 151, 95, 79, j ? 0.2 : 0.8, 'cu', '', false) +
              ledge(x, 151, 121) +
              t(x, 184, j ? '10 mL' : '40 mL', blue, 15)
            )
          }) +
          foot(214, '原有溶质等量，浓缩后体积不同') +
          foot(240, '起始浓度也改变了，无法单独归因于冷却快慢', brick, 13)
        )
      },
      [
        [
          '理解趁热过滤的目的',
          '配合物易溶于热水，在冷水中溶解度较小。若等到冷却后才过滤除杂，提前析出的目标晶体可能留在滤纸上，造成损失。',
        ],
        [
          '核对是否只改变一个因素',
          String.raw`两份等量滤液分别浓缩到 $40\,\mathrm{mL}$ 和 $10\,\mathrm{mL}$，冷却开始时的浓度不同。要检验降温速率的影响，应保持起始浓度、起始温度和终温等条件相同。`,
        ],
      ],
      260
    )
  }

  {
    function ethylAcetate(x, y, hydroxyl = false, mark = false) {
      const c = mark ? brick : ink
      return g(
        x,
        y,
        bond(-47, 0, -20, 0) +
          species(-64, 0, 'H₃C', ink, 15) +
          species(-14, 0, 'C', ink, 15) +
          bond(-14, -10, -14, -30, 2) +
          species(-14, -39, 'O', ink, 15) +
          bond(-6, 0, 18, 0, 1, c) +
          (hydroxyl
            ? left(20, 5, 'OH', c, 15)
            : species(26, 0, 'O', c, 15) + bond(34, 0, 51, 0) + left(53, 5, 'C₂H₅', ink, 15))
      )
    }
    examFigure(
      'C2025-浙江（6月）-4',
      '除杂方案中乙酸、乙酸乙酯和氢氧化钠的关系',
      (i) => {
        if (!i)
          return (
            head('乙酸乙酯中混有少量乙酸') +
            ethylAcetate(91, 107) +
            ethylAcetate(275, 107, true) +
            t(89, 147, '乙酸乙酯', ink, 15) +
            t(274, 147, '乙酸', ink, 15) +
            foot(186, '候选试剂　浓 NaOH 溶液', edge) +
            foot(220, '能否在除杂的同时保留主产物？')
          )
        if (i === 1)
          return (
            head('先看杂质　羧基能和碱反应') +
            ethylAcetate(114, 108, true, true) +
            t(186, 111, '＋', edge, 17) +
            t(246, 112, 'OH⁻', blue, 16) +
            arrow(180, 128, 180, 165, teal, 2) +
            t(180, 193, 'CH₃COO⁻ ＋ H₂O', ink, 16) +
            foot(224, '乙酸能被中和，继续核对酯')
          )
        return (
          head('再看主产物　酯也会消耗碱') +
          ethylAcetate(164, 93, false, true) +
          dash(171, 74, 171, 110, brick, 2, '4 3') +
          arrow(180, 116, 180, 153, teal, 2) +
          left(196, 142, 'OH⁻', teal, 14) +
          t(180, 178, 'CH₃COO⁻ ＋ C₂H₅OH', ink, 16) +
          foot(217, '浓碱会使酯水解，损失目标物', brick)
        )
      },
      [
        [
          '检查试剂能否除去杂质',
          String.raw`乙酸可以与氢氧化钠发生中和反应，生成易溶于水的乙酸钠。到这里还不能判断方案可行。`,
        ],
        [
          '检查试剂会不会消耗主产物',
          String.raw`乙酸乙酯也会发生反应，$\ce{CH3COOC2H5 + OH- -> CH3COO- + C2H5OH}$。主产物被消耗，故 C 不正确。`,
        ],
      ],
      243
    )
  }

  {
    function mitt(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          p(
            'M-15 -33V-53L-11 -59H6L12 -54V-33L17 -40H23L26 -35L21 -21L14 -14V0H-16V-12L-20 -20V-31Z',
            edge,
            2,
            '#f3bd69'
          ) +
            r(-12, -54, 5, 31, '#ffe3a0') +
            r(6, -52, 4, 26, '#c68344') +
            p('M0 -20L8 -29L16 -34', brick, 2.7) +
            panel(-19, -12, 35, 14, 'ochre') +
            rep(4, (j) => r(-13 + j * 7, -10, 2, 9, '#915832'))
        ),
        -13,
        k
      )
    }
    examFigure(
      'C2025-海南-2',
      '苯甲酸重结晶的四个环节及防烫手套',
      (i) => {
        if (!i)
          return (
            head('哪个环节必须戴防烫手套？') +
            mitt(90, 170, 1.58) +
            ledge(90, 176, 114) +
            rep(4, (j) => {
              const y = 65 + 41 * j
              return (
                badge(188, y, 'ABCD'[j], 32) +
                left(221, y, ['称取药品', '加水搅拌', '趁热过滤', '冷却结晶'][j], ink, 15)
              )
            })
          )
        if (i === 1)
          return (
            head('根据苯甲酸在水中的溶解性判断') +
            rep(2, (j) => {
              const x = 86 + 187 * j
              return (
                vessel(x, 145, 100, 78, 0.78, 'water', j ? grains(50, 75, 7) : '', false) +
                ledge(x, 145, 129) +
                t(x, 184, j ? '冷却时晶体析出' : '热水中溶解较多', ink, 14)
              )
            }) +
            arrow(145, 110, 211, 110, teal, 2) +
            t(178, 94, '降温', teal, 14) +
            foot(222, '热过滤时要避免晶体过早析出')
          )
        return (
          head('C　盛热液的容器和漏斗都会烫手') +
          gravity(84, 143, 0.94, true, sandCake) +
          vessel(84, 200, 75, 45, 0.58, 'water', '', false) +
          ledge(84, 200, 108) +
          rep(3, (j) => p(`M${67 + 17 * j} 55q-5 -5 0 -10t0 -10`, rust, 1.6)) +
          p('M106 72H149L171 58H197', brick, 1.6) +
          left(204, 63, '高温玻璃器皿', brick, 14) +
          mitt(250, 181, 1.32) +
          t(250, 211, '防烫手套', pine, 15) +
          foot(239, '不能为了防烫而先冷却、后除杂', edge)
        )
      },
      [
        [
          '先判断能不能等到冷却',
          '苯甲酸在冷水中溶解度较小。若先冷却，目标晶体会提前析出，在过滤除杂时可能和杂质一起留在滤纸上。',
        ],
        ['找出高温接触点', '趁热过滤时要接触盛热溶液的容器，漏斗也会受热，需要佩戴防烫手套，选 C。'],
      ],
      258
    )
  }

  examFigure(
    'C2025-湖南-15',
    '分离苯胺时题给的溶解性、密度和称量数据',
    (i) => {
      if (!i)
        return (
          head('选读物性表　密度单位 g·cm⁻³') +
          t(85, 63, '苯胺', ink, 15) +
          t(267, 63, '乙醚', ink, 15) +
          benz(64, 107, 25, 0) +
          bond(89, 107, 105, 107) +
          left(107, 112, 'NH₂', ink, 15) +
          chain([
            [208, 113],
            [236, 98],
            [253, 108],
          ]) +
          species(262, 113, 'O', ink, 15) +
          chain([
            [270, 108],
            [287, 98],
            [315, 113],
          ]) +
          rep(2, (j) => {
            const x = 87 + 181 * j
            return (
              t(x, 162, j ? '0.71' : '1.02', blue, 15) +
              t(x, 189, j ? '微溶于水' : '微溶于水，易溶于乙醚', edge, 14)
            )
          }) +
          foot(227, '硝基苯 0.08 mol　实得苯胺 5.58 g')
        )
      if (i === 1)
        return (
          head('盐析改变苯胺在水中的溶解度') +
          rep(2, (j) => {
            const x = 85 + 190 * j
            return (
              vessel(
                x,
                149,
                100,
                78,
                0.8,
                'water',
                (j ? t(50, 38, 'NaCl', blue, 14) : '') +
                  rep(j ? 2 : 6, (k) =>
                    ball(23 + 27 * (k % 3), j ? 58 : 34 + 25 * Math.floor(k / 3), 6, 'iris')
                  ),
                false
              ) +
              ledge(x, 149, 123) +
              t(x, 188, j ? '水中溶解的苯胺减少' : '加盐前', edge, 14)
            )
          }) +
          arrow(145, 106, 214, 106, teal, 2) +
          t(179, 90, '加盐', teal, 14) +
          foot(225, '紫色小球只表示水中苯胺含量的变化趋势', edge, 13)
        )
      if (i === 2)
        return (
          head('第二次分液要看乙醚的密度') +
          pear(89, 48, 1.08, oil, aqua) +
          p('M106 99H142L164 78H180', brick, 1.6) +
          left(185, 83, '上层　醚层', brick, 15) +
          left(185, 111, '提取到苯胺', edge, 14) +
          p('M98 127H151L169 161H180', blue, 1.6) +
          left(185, 166, '下层　盐水层', blue, 15) +
          foot(222, '乙醚密度为 0.71 g·cm⁻³，小于盐水')
        )
      return (
        head('用硝基苯的物质的量作基准') +
        t(79, 64, 'C₆H₅NO₂', ink, 16) +
        arrow(134, 59, 220, 59, teal, 2) +
        t(178, 48, '1∶1', teal, 14) +
        t(274, 64, 'C₆H₅NH₂', ink, 16) +
        t(79, 97, '0.08 mol', blue, 15) +
        t(274, 97, '理论 0.08 mol', blue, 15) +
        foot(135, '理论质量　0.08 × 93 = 7.44 g', edge, 15) +
        frac(140, 190, '5.58', '7.44', 60, ink, 15) +
        left(184, 196, '× 100% = 75%', pine, 15)
      )
    },
    [
      ['从盐析解释分离', '在题给体系中，加入氯化钠使苯胺在水中的溶解度降低，能减少苯胺随水相损失。'],
      [
        '按溶剂密度判层',
        '苯胺易溶于乙醚。第二次分液时，醚层主要成分是乙醚，密度比盐水小，位于上层。不能直接拿纯苯胺的密度判断。',
      ],
      [
        '由芳环数求理论质量',
        String.raw`按题给转化每 $1\,\mathrm{mol}$ 硝基苯对应 $1\,\mathrm{mol}$ 苯胺。理论质量为 $0.08\times93\,\mathrm g=7.44\,\mathrm g$，实得 $5.58\,\mathrm g$，产率为 $75\%$。`,
      ],
    ],
    246
  )

  {
    const mass = [3.6, 5.2, 56.8, 34.4],
      tone = [sea, teal, '#d38c39', edge]
    function lossBar(y) {
      let x = 29
      return crisp(
        rep(4, (k) => {
          const w = mass[k] * 3.02
          const s = r(x, y, w, 21, tone[k]) + r(x + 1, y + 2, w - 2, 1.4, ivory)
          x += w
          return s
        })
      )
    }
    examFigure(
      'C2025-甘肃-15',
      '苯甲酸铕样品的三段热失重与结晶水数',
      (i) => {
        if (!i)
          return (
            head('样品　Eu(C₇H₅O₂)₃·xH₂O') +
            t(180, 57, '各段失重占初始质量的百分比', edge, 14) +
            lossBar(80) +
            rep(3, (j) => {
              const y = 131 + 30 * j
              return (
                chip(36, y - 13, 14, 14, tone[j]) +
                left(69, y, ['升温至 92 ℃', '92～195 ℃', '195 ℃ 后继续加热'][j], ink, 14) +
                right(321, y, mass[j] + '%', ink, 15)
              )
            }) +
            foot(228, '已知最终分解产物为 Eu₂O₃')
          )
        if (i === 1)
          return (
            head('吸附的水和结晶水分开计算') +
            lossBar(60) +
            rep(3, (j) => {
              const y = 119 + 34 * j
              return (
                chip(43, y - 13, 15, 15, tone[j]) +
                left(69, y, mass[j] + '%', [blue, teal, brick][j], 15) +
                left(132, y, ['样品吸附的水', '结晶水', '无水盐分解的失重'][j], ink, 15)
              )
            }) +
            foot(224, '杂质受热不分解，不计入这三段失重')
          )
        if (i === 2)
          return (
            head('按每摩尔无水盐计算分解失重') +
            t(98, 62, 'Eu(C₇H₅O₂)₃', ink, 15) +
            t(275, 62, '½ Eu₂O₃', ink, 15) +
            arrow(174, 57, 222, 57, teal, 1.9) +
            t(98, 99, '152 + 3 × 121', edge, 15) +
            t(275, 99, '352 ÷ 2', edge, 15) +
            t(98, 132, '515 g', blue, 16) +
            t(275, 132, '176 g', blue, 16) +
            foot(176, '515 − 176 = 339 g', pine, 16) +
            foot(219, '同一份样品中，结晶水与无水盐的量成 x∶1')
          )
        return (
          head('以初始样品 100 g 为计算基准') +
          rep(2, (j) => {
            const x = 85 + 190 * j
            return (
              t(x, 63, j ? '无水盐' : '结晶水', ink, 15) +
              frac(
                x,
                110,
                j ? '56.8 g' : '5.2 g',
                j ? '339 g·mol⁻¹' : '18 g·mol⁻¹',
                119,
                j ? brick : teal,
                15
              )
            )
          }) +
          t(180, 115, '÷', ink, 18) +
          arrow(180, 139, 180, 170, teal, 2) +
          foot(195, 'x ≈ 1.7', pine, 18) +
          foot(228, '保留两位有效数字，不能把吸附水算进去', edge, 13)
        )
      },
      [
        [
          '区分三段失重',
          '样品易吸潮，第一段失去的是吸附水。第二段才失去结晶水，第三段为无水苯甲酸铕分解时的净失重。各段百分比都以初始样品质量为基准。',
        ],
        [
          '由铕守恒换算质量',
          String.raw`每摩尔无水盐含 $1\,\mathrm{mol}$ 铕，分解后对应 $0.5\,\mathrm{mol}$ 的 $\ce{Eu2O3}$，失重 $515-176=339\,\mathrm g$。杂质质量不变。`,
        ],
        [
          '求两种物质的量之比',
          String.raw`取 $100\,\mathrm g$ 样品作计算基准，用结晶水的物质的量除以无水盐的物质的量，$x=\dfrac{5.2/18}{56.8/339}\approx1.7$。`,
        ],
      ],
      247
    )
  }

  examFigure(
    'C2025-甘肃-6',
    '丁酸乙酯实验中回流、蒸馏、分液和干燥装置的局部',
    (i) => {
      if (!i)
        return (
          head('从图中辨认四种操作的关键部位') +
          condenser(53, 154, 0.79) +
          still(127, 156, 0.68) +
          pear(219, 47, 0.76, oil, aqua) +
          conical(307, 154, oil, 0.93, grains(0, -5, 3)) +
          panel(298, 79, 18, 10, 'slate') +
          ledge(180, 158, 327) +
          rep(4, (j) => {
            const x = [53, 130, 219, 307][j]
            return t(x, 192, 'ABCD'[j], teal, 15) + t(x, 219, ['回流', '蒸馏', '分液', '干燥'][j], ink, 14)
          })
        )
      if (i === 1)
        return (
          head('B　沿蒸气移动的方向找测温处') +
          still(83, 188, 0.92, false, true) +
          straight(151, 119, 15, 0.84) +
          p('M99 102L150 62H175', brick, 1.6) +
          left(181, 67, '蒸气进入支管', brick, 15) +
          p('M86 161L172 193H188', blue, 1.6) +
          left(195, 198, '液泡却在液体里', blue, 15) +
          foot(231, '测量位置与测量对象不一致')
        )
      return (
        head('比较温度计插入深度') +
        rep(2, (j) => {
          const x = 86 + j * 180
          return (
            still(x, 191, 0.84, !!j) +
            dash(x - 32, 114, x + 55, 114, j ? teal : brick, 1.5) +
            t(x, 224, j ? '调整后　支管口' : '图 B　过低', j ? teal : brick, 14)
          )
        }) +
        split(180, 43, 183)
      )
    },
    [
      [
        '找出读数对象',
        '要根据蒸气温度判断馏分，温度计应接触将要进入冷凝管的蒸气。图 B 的液泡却浸在烧瓶内液体中。',
      ],
      [
        '比较液泡与虚线的位置',
        '虚线标出支管口附近的高度。把液泡提到这一位置才能反映蒸气温度，所以原图 B 所示装置有误。',
      ],
    ],
    250
  )

  examFigure(
    'C2025-重庆-16',
    '氯磺化阶段的气体吸收和氧化阶段的颜色变化',
    (i) => {
      if (!i)
        return (
          head('分别看步骤 Ⅰ 和步骤 Ⅲ') +
          rep(2, (j) => {
            const x = 88 + 184 * j
            return (
              t(x, 57, j ? '步骤 Ⅲ　氧化' : '步骤 Ⅰ　氯磺化', ink, 14) +
              (j
                ? tube(x, 155, 'perm', 75, 39, 0.78) + droplet(x, 70, 'water', 1)
                : vessel(x, 155, 99, 67, 0.66, 'water', '', false) +
                  p('M82 60V85L61 112H115L94 85V60', glass, 2, clear)) +
              t(x, 186, j ? '溶液中有余量 KMnO₄' : '尾气通向水面', edge, 14) +
              t(x, 221, j ? '何时恰好褪色？' : '水吸收什么气体？', ink, 14)
            )
          }) +
          split(180, 39, 192)
        )
      if (i === 1)
        return (
          head('看吸收气体的一端') +
          vessel(80, 176, 106, 92, 0.72, 'water', '', false) +
          ledge(80, 176, 132) +
          p('M75 50V78L48 110H112L85 78V50', glass, 2.1, clear) +
          p('M50 110H110', sea, 1.5) +
          p('M91 93H143L160 73H175', teal, 1.6) +
          left(183, 78, '倒扣漏斗', teal, 15) +
          left(177, 122, 'HCl 极易溶于水', blue, 15) +
          left(177, 155, '有倒吸风险', brick, 14) +
          foot(223, '氯磺酸本身易水解，水不能倒流')
        )
      return (
        head('氧化反应结束后，观察上清液') +
        rep(2, (j) => {
          const x = 83 + 190 * j
          return (
            tube(
              x,
              160,
              j ? 'water' : 'perm',
              99,
              54,
              0.78,
              j ? sediment(-17, -9, 34, 12, '#56443e', '#36201c') : ''
            ) + t(x, 191, j ? '紫色恰好消失' : '尚有 MnO₄⁻', j ? teal : plum, 14)
          )
        }) +
        arrow(129, 112, 229, 112, teal, 2) +
        t(180, 95, '继续被还原', teal, 14) +
        foot(225, '生成 MnO₂ 固体后，不能要求体系完全无色', edge, 13)
      )
    },
    [
      [
        '由水溶性分析尾气',
        String.raw`氯磺化阶段的尾气中有 $\ce{HCl}$。氯化氢极易溶于水，气体迅速溶解可能使压强减小而引发倒吸。氯磺酸又易水解，要注意隔水。`,
      ],
      [
        '辨认过量氧化剂',
        String.raw`剩余 $\ce{MnO4-}$ 显紫色，还原后生成 $\ce{MnO2}$。判断过量高锰酸根是否已除去，要看溶液的紫色是否恰好消失。`,
      ],
    ],
    245
  )

  {
    function ketone(x, y, acyl = false) {
      return g(
        x,
        y,
        benz(-45, 11, 23, 0) +
          bond(-22, 11, -6, 3) +
          species(0, 0, 'C', ink, 15) +
          bond(0, -10, 0, -30, 2) +
          species(0, -39, 'O', brick, 15) +
          (acyl
            ? bond(7, 3, 26, 11) + species(38, 15, 'Cl', ink, 15)
            : bond(6, 3, 22, 11) + benz(45, 11, 23, 0))
      )
    }
    examFigure(
      'C2025-陕晋青宁-12',
      '苯甲酰氯和二苯甲酮都能与同一种试剂反应',
      (i) => {
        if (!i)
          return (
            head('两条反应式中的共同试剂　PhMgBr') +
            ketone(91, 96, true) +
            ketone(268, 96) +
            t(85, 159, '苯甲酰氯', ink, 14) +
            t(268, 159, '二苯甲酮', ink, 14) +
            foot(197, '主反应生成二苯甲酮，另有副产物', edge) +
            foot(226, 'Ph 表示苯基', edge, 13)
          )
        if (i === 1)
          return (
            head('追踪第二次反应的起点') +
            ketone(103, 110) +
            arrow(182, 110, 238, 110, teal, 2) +
            t(210, 94, 'PhMgBr', teal, 14) +
            species(280, 110, 'C', ink, 15) +
            link(280, 110, 280, 65) +
            species(280, 61, 'OMgBr', brick, 14) +
            rep(3, (j) => {
              const x = [251, 280, 316][j],
                y = [135, 155, 130][j]
              return link(280, 110, x, y, 1, ink, 8, 11) + species(x, y, 'Ph', ink, 14)
            }) +
            t(103, 180, '目标酮', ink, 15) +
            t(280, 184, '副产物', brick, 15) +
            foot(226, '格氏试剂过量时，新生成的酮还会继续反应')
          )
        return (
          head('比较每次加入少量物质后的局部组成') +
          rep(2, (j) => {
            const x = 86 + 188 * j
            return (
              droplet(x, 58, 'water', 1.19) +
              vessel(x, 162, 108, 65, 0.78, 'water', t(54, 45, j ? '苯甲酰氯' : '格氏试剂', ink, 14), false) +
              t(x, 85, j ? '格氏试剂' : '苯甲酰氯', edge, 14) +
              t(x, 190, j ? '减少格氏试剂积累' : '格氏试剂易过量', j ? teal : brick, 14)
            )
          }) +
          foot(226, 'B 将烧瓶内的物质说反了')
        )
      },
      [
        [
          '检查副反应消耗什么',
          '主反应的产物二苯甲酮仍含羰基，还能继续和格氏试剂反应。若格氏试剂局部过量，目标酮就可能转化为副产物。',
        ],
        [
          '由竞争反应判断顺序',
          '题中要使格氏试剂优先遇到苯甲酰氯，尽量避免新生成的酮继续反应。烧瓶中原有的应为苯甲酰氯，B 的说法错误。图中只示意两种液相的加入关系。',
        ],
      ],
      246
    )
  }

  examFigure(
    'C2025-陕晋青宁-15',
    '糖精钴的化学式和 EDTA 滴定数据',
    (i) => {
      if (!i)
        return (
          head('糖精钴　[Co(Sac)₂(H₂O)₄]·xH₂O') +
          weigh(88, 152, 'm g', dish(0, -57, 0.97, grains(0, -20, 4))) +
          burette(243, 48, 108, 0.29, true) +
          conical(243, 217, 'water', 0.69) +
          left(267, 84, 'EDTA', ink, 15) +
          left(267, 111, 'V mL', blue, 14) +
          left(267, 138, 'c mol·L⁻¹', blue, 14) +
          t(88, 194, 'Sac⁻ 摩尔质量', edge, 14) +
          t(88, 221, '182 g·mol⁻¹', ink, 15) +
          foot(253, 'EDTA 和 Co²⁺ 按 1∶1 配位')
        )
      if (i === 1)
        return (
          head('先检验氯离子是否洗净') +
          rep(2, (j) => {
            const x = 86 + j * 188
            return (
              tube(x, 176, 'water', 95, 47, 0.59, j ? '' : sediment(-15, -8, 30, 8, '#ffffff', light)) +
              t(x, 61, j ? '未见白色沉淀' : '仍有白色沉淀', j ? teal : brick, 14) +
              t(x, 206, j ? '未检出 Cl⁻' : '有 AgCl 生成', j ? teal : brick, 14)
            )
          }) +
          t(180, 113, '末次洗液', ink, 14) +
          t(180, 139, '检验 Cl⁻', blue, 14) +
          foot(244, '硝酸酸化后，加硝酸银溶液')
        )
      if (i === 2)
        return (
          head('分清式中两部分水') +
          t(139, 67, '[Co(Sac)₂(H₂O)₄]', ink, 18) +
          t(267, 67, '· xH₂O', brick, 18) +
          p('M68 77V84H210V77M139 84V101', teal, 1.7) +
          p('M239 77V84H295V77M267 84V101', brick, 1.7) +
          t(139, 124, '括号内已有 4 个配位水', teal, 14) +
          t(267, 124, '另有结晶水', brick, 14) +
          foot(169, '59 + 2 × 182 + 4 × 18 = 495', edge, 15) +
          foot(213, '产品摩尔质量为 (495 + 18x) g·mol⁻¹')
        )
      return (
        head('由滴定读出糖精钴的物质的量') +
        t(86, 65, 'EDTA', ink, 15) +
        t(271, 65, 'Co²⁺', ink, 15) +
        arrow(133, 60, 226, 60, teal, 1.8, 7, '', true) +
        t(179, 49, '1∶1', teal, 14) +
        foot(99, 'n = cV × 10⁻³ mol', edge, 16) +
        t(103, 152, '495 + 18x =', ink, 16) +
        frac(238, 147, '1000m', 'cV', 89, blue, 16) +
        foot(206, 'V 测得偏小时，算出的摩尔质量偏大') +
        foot(238, '因此 x 偏高', brick, 15)
      )
    },
    [
      [
        '从最后一次洗液判断',
        '取最后一次洗液，用稀硝酸酸化，再加硝酸银溶液。若不出现白色沉淀，说明在检验范围内氯离子已洗净。',
      ],
      [
        '配位水计入固定部分',
        String.raw`方括号中的四个水分子已计入配合物的组成。由题设，固定部分的式量是 $59+2\times182+4\times18=495$，另有 $x$ 个结晶水。`,
      ],
      [
        '用样品质量除以物质的量',
        String.raw`由 $1:1$ 的配位关系，$x=\dfrac{1000m/(cV)-495}{18}$。滴定前尖嘴无气泡、滴定后有气泡，读数差小于实际流出体积，故 $x$ 偏高。`,
      ],
    ],
    273
  )

  {
    function pTol(x, y, end) {
      return g(
        x,
        y,
        benz(0, 0, 26, 0) +
          bond(-26, 0, -42, 0) +
          right(-44, 5, 'H₃C', ink, 14) +
          bond(26, 0, 43, 0) +
          left(45, 5, end, brick, 14)
      )
    }
    examFigure(
      'C2025-黑吉辽蒙-17',
      '对甲基苯甲醛氧化的氢谱积分与氧同位素信息',
      (i) => {
        if (!i)
          return (
            head('由醛到酸　比较羰基所在的侧链') +
            pTol(79, 82, 'CHO') +
            pTol(266, 82, 'COOH') +
            arrow(164, 82, 187, 82, teal, 2, 6) +
            foot(145, '醛氢峰 a、a′ 的面积比为 2∶1', edge) +
            t(87, 183, '¹⁸O₂ 标记', blue, 14) +
            t(271, 183, '丙酮中氧标记', teal, 14) +
            t(87, 215, '产物 Mᵣ = 138', ink, 15) +
            t(271, 215, '产物 Mᵣ = 136', ink, 15)
          )
        if (i === 1)
          return (
            head('看醛氢峰的积分面积') +
            rep(2, (j) => {
              const y = 73 + j * 62
              return (
                right(85, y + 4, j ? '2 h　a′' : '0 h　a', ink, 14) +
                meter(101, y - 10, 197, 20, j ? 1 : 2, 2, j ? teal : blue, j ? mint : aqua) +
                left(310, y + 5, j ? '1' : '2', ink, 16)
              )
            }) +
            foot(185, '反应物剩下 1/2，已转化 1/2') +
            foot(219, '转化率约为 50%', pine, 16)
          )
        if (i === 2)
          return (
            head('两次使用乙酸乙酯，保留的相不同') +
            rep(2, (j) => {
              const x = 87 + 186 * j
              return (
                t(x, 58, j ? '酸化后萃取' : '碱性时洗涤', ink, 14) +
                pear(x, 71, 0.79, oil, aqua) +
                arrow(x + 53, j ? 108 : 126, x + 15, j ? 108 : 126, j ? brick : blue, 2) +
                t(x, 206, j ? '保留有机层' : '保留水层', j ? brick : blue, 14) +
                t(x, 234, j ? '产物为羧酸' : '产物为羧酸盐', edge, 14)
              )
            })
          )
        return (
          head('比较产物相对分子质量的变化') +
          rep(2, (j) => {
            const y = 76 + j * 66
            return (
              left(26, y + 4, j ? '标记丙酮中的氧' : '改用 ¹⁸O₂', ink, 14) +
              t(183, y + 5, j ? '136' : '138', j ? teal : blue, 16) +
              arrow(209, y, 238, y, edge, 1.8) +
              t(289, y + 5, j ? '没有增加' : '增加 2', j ? edge : brick, 14)
            )
          }) +
          foot(193, '一个 ¹⁶O 换成 ¹⁸O，质量数增加 2') +
          foot(228, '羧基中的两个氧分别来自原醛和氧气')
        )
      },
      [
        [
          '由积分面积算剩余比例',
          '反应物的每个分子只有一个醛氢。相同条件下比较醛氢峰的积分，2 h 时面积减半，说明约有一半原料已转化。',
        ],
        [
          '由酸碱性判断保留哪层',
          '碱性时产物成为水溶性的羧酸盐，乙酸乙酯洗去未反应的醛。酸化后羧酸盐恢复为羧酸，萃取时应保留有机层。颜色只用于区分液层。',
        ],
        [
          '对照两组同位素结果',
          String.raw`标记丙酮中的氧，产物相对分子质量仍为 $136$。改用 $\ce{^{18}O2}$ 则为 $138$，差值为 $2$。因此产物羧基中有一个氧来自氧气，另一个来自原有醛基。`,
        ],
      ],
      254
    )
  }

  {
    // The two rings meet at the carbon adjacent to N in each ring.
    // Rotate the ligand as a unit to put both N donors towards Ni.
    function bisPyridine(x, y, focus = false) {
      return g(
        x,
        y,
        species(0, 0, 'Ni', ink, 16) +
          rep(2, (j) => {
            const a = j ? 1 : -1,
              u = a * 59,
              v = a * (59 - 22 * Math.sin(Math.PI / 3))
            return (
              bond(u, -10, u, 10, 1, focus ? teal : ink) +
              rep(2, (k) => {
                const b = k ? 1 : -1
                return (
                  benz(u, b * 32, 22) +
                  link(0, 0, v, b * 21, 1, focus ? brick : ink, 13, 9) +
                  species(v, b * 21, 'N', focus ? brick : ink, 14)
                )
              })
            )
          }) +
          p('M-78 -61H-88V61H-78M78 -61H88V61H78', edge, 1.85) +
          left(91, -49, '2+', ink, 13)
      )
    }
    examFigure(
      'C2026-云南-16',
      '题给配合物 Z 的配离子、洗涤溶剂和另一种投料比',
      (i) => {
        if (!i)
          return (
            head('配合物 Z 中的配离子') +
            bisPyridine(151, 106) +
            t(301, 112, '(BPh₄)₂', ink, 14) +
            foot(202, '洗涤时 CH₂Cl₂ 密度为 1.33 g·cm⁻³', edge) +
            foot(231, '另一次实验中，Ni²⁺ 与 bpy 的投料比为 1∶3')
          )
        if (i === 1)
          return (
            head('先看步骤 Ⅱ　分液时保留哪一层？') +
            pear(85, 47, 1.07, clear, clear) +
            p('M101 98H145L165 72H181', blue, 1.7) +
            left(191, 77, '上层　水相', blue, 15) +
            left(188, 107, '含水溶性杂质', edge, 14) +
            p('M93 121H148L167 163H181', teal, 1.7) +
            left(191, 168, '下层　CH₂Cl₂', teal, 15) +
            foot(223, '二氯甲烷比水密度大')
          )
        if (i === 2)
          return (
            head('看准直接连向 Ni 的原子') +
            bisPyridine(131, 108, true) +
            left(241, 100, '每个 bpy', teal, 14) +
            left(241, 130, '提供 2 个 N', brick, 14) +
            foot(199, '题给 Z 中有两个双齿配体') +
            foot(229, '直接相连的原子共 2 × 2 = 4 个')
          )
        return (
          head('推测另一种结晶产物的配位数') +
          rep(3, (j) => {
            const a = j * 120 - 90
            const pts = [xy(102, 126, 58, a - 22), xy(102, 126, 58, a + 22)]
            return (
              p(`M${pts[0].join(' ')}Q${xy(102, 126, 98, a).join(' ')} ${pts[1].join(' ')}`, teal, 3) +
              pts
                .map(([x, y]) => link(102, 126, x, y, 1, brick, 16, 10) + species(x, y, 'N', brick, 15))
                .join('')
            )
          }) +
          species(102, 126, 'Ni', ink, 17) +
          t(266, 88, '3 个 bpy', ink, 15) +
          t(266, 127, '每个配体有 2 个 N', edge, 14) +
          t(266, 170, '3 × 2 = 6', pine, 17) +
          foot(232, '只示意配位关系，不代表空间构型', edge, 13)
        )
      },
      [
        ['由密度确定液层', '二氯甲烷与水不互溶，密度比水大，位于下层。洗涤时水相带走硝酸盐等水溶性杂质。'],
        [
          '在原图中识别双齿配体',
          '一个联吡啶分子中有两个氮原子能同时与镍离子配位。配合物 Z 中有两个联吡啶配体，配位数为 4。',
        ],
        [
          '代入新的配体数',
          String.raw`若按第二次实验的 $1:3$ 投料比形成含三个联吡啶配体的配离子，且每个配体仍以两个氮配位，则推测配位数为 $3\times2=6$。`,
        ],
      ],
      251
    )
  }

  {
    function iodineTube(x, y, j) {
      return tube(
        x,
        y,
        j ? (j === 1 ? '#78399b' : '#b393c6') : '#e1a247',
        102,
        48,
        j ? 0.32 : 0.59,
        j
          ? r(-22, -72, 44, 39, j === 1 ? '#fff0ad' : '#dfa74d') +
              l(-22, -72, 22, -72, edge, 1.15) +
              l(-22, -33, 22, -33, edge, 1.15)
          : ''
      )
    }
    examFigure(
      'C2026-北京-14',
      '三支试管达到平衡后上下层颜色的题给记录',
      (i) => {
        if (!i)
          return (
            head('从饱和碘水到两次分层') +
            rep(3, (j) => {
              const x = 57 + 122 * j
              return (
                iodineTube(x, 151, j) +
                t(x, 175, 'abc'[j], ink, 15) +
                t(x, 202, ['棕黄色', '上浅黄，下紫', '上棕黄，下浅紫'][j], edge, 13)
              )
            }) +
            arrow(89, 106, 145, 106, teal, 2) +
            t(116, 89, 'CCl₄', teal, 14) +
            arrow(211, 106, 267, 106, teal, 2) +
            t(239, 89, 'KI', teal, 14) +
            foot(232, '每次均振荡、静置，达到平衡')
          )
        if (i === 1)
          return (
            head('先看下层　四氯化碳中的 I₂') +
            iodineTube(89, 158, 1) +
            iodineTube(270, 158, 2) +
            arrow(124, 138, 235, 138, plum, 2) +
            t(180, 114, '紫色变浅', plum, 14) +
            t(89, 181, 'b', ink, 15) +
            t(270, 181, 'c', ink, 15) +
            foot(211, '同温下分配比不变') +
            foot(239, '下层 I₂ 浓度减小，水层游离 I₂ 浓度也减小')
          )
        return (
          head('再看水层　棕黄色加深的原因') +
          dots(62, 85, 2, 'iris', 11, 23) +
          t(103, 91, '＋', ink, 16) +
          ball(135, 85, 10, 'slate') +
          t(132, 65, '−', edge, 15) +
          arrow(163, 78, 220, 78, teal, 1.8) +
          arrow(220, 93, 163, 93, teal, 1.8) +
          dots(280, 85, 3, 'iris', 10, 22) +
          right(327, 71, '−', plum, 16) +
          t(62, 125, 'I₂', ink, 15) +
          t(135, 125, 'I⁻', ink, 15) +
          t(280, 125, 'I₃⁻', ink, 15) +
          foot(162, 'I₃⁻ 有颜色，水层加深并不说明 I₂ 增多', edge) +
          foot(203, '水层游离 I₂ 浓度', teal, 14) +
          foot(235, 'a ＞ b ＞ c', pine, 17)
        )
      },
      [
        [
          '由下层反推水层',
          String.raw`从 b 到 c，下层紫色变浅。相同温度下，$\ce{I2}$ 在四氯化碳和水中的平衡浓度比不变。下层 $\ce{I2}$ 浓度变小，水层中游离 $\ce{I2}$ 的浓度也变小。`,
        ],
        [
          '区分游离碘和三碘离子',
          String.raw`加入碘化钾后，$\ce{I2 + I- <=> I3-}$ 向右移动。水层颜色加深与 $\ce{I3-}$ 有关。比较水层游离 $\ce{I2}$ 浓度应为 $a>b>c$，B 错。`,
        ],
      ],
      258
    )
  }

  {
    const bottle = (x, y, back = false) =>
      g(
        x,
        y,
        crisp(
          p('M-18 -94V-74L-34 -61V-4H34V-61L18 -74V-94Z', glass, 2.2, clear) +
            (back ? r(-33, -33, 66, 28, aqua) + r(-32, -33, 64, 1, sea) : '') +
            r(29, -58, 2, 50, rim) +
            r(-30, -52, 3, 40, white) +
            panel(-20, -95, 40, 13, 'sand') +
            p('M-40 -109H-9V-16M40 -109H9V-69', glass, 8) +
            p('M-40 -109H-9V-16M40 -109H9V-69', clear, 4) +
            p('M0 -84V-133', glass, 6) +
            p('M0 -84V-133', clear, 2) +
            panel(-10, -130, 20, 7, 'slate')
        )
      )
    examFigure(
      'C2026-四川-16',
      '四氢呋喃回流与减压过滤装置中的安全瓶',
      (i) => {
        if (!i)
          return (
            head('辨认两处玻璃仪器') +
            condenser(81, 140, 0.74) +
            p('M74 137V158A26 26 0 1 0 88 158V137', glass, 2, clear) +
            f('M58 186A23 23 0 0 0 104 186Z', aqua) +
            panel(71, 136, 20, 8, 'sand') +
            t(121, 185, 'M', ink, 16) +
            bottle(264, 205) +
            t(207, 101, 'a', ink, 16) +
            t(322, 101, 'b', ink, 16) +
            t(81, 241, 'THF 沸点 67 ℃', ink, 14) +
            t(264, 241, '安全瓶', ink, 14)
          )
        if (i === 1)
          return (
            head('低沸点溶剂受热容易汽化') +
            condenser(93, 164, 0.92, true) +
            p('M85 160V171A25 25 0 1 0 101 171V160', glass, 2.3, clear) +
            panel(80, 155, 26, 8, 'sand') +
            f('M71 197A22 22 0 0 0 115 197Z', aqua) +
            arrow(132, 179, 132, 72, orange, 2) +
            arrow(50, 80, 50, 183, blue, 2) +
            left(157, 83, '蒸气上升', brick, 14) +
            left(157, 122, '冷凝液回流', blue, 14) +
            left(157, 166, '先停止加热', ink, 14) +
            left(157, 195, '冷却后再关水', teal, 14) +
            foot(248, '回流可减少 THF 的挥发损失')
          )
        if (i === 2)
          return (
            head('假设水从泵端倒流') +
            bottle(180, 200, true) +
            ledge(180, 196, 99) +
            right(129, 96, 'a　接抽气泵', blue, 14) +
            left(232, 96, 'b　接抽滤瓶', teal, 14) +
            arrow(144, 91, 169, 91, blue, 1.8) +
            arrow(171, 112, 171, 175, blue, 1.8) +
            p('M190 131H230', teal, 1.7) +
            left(237, 136, '短管口高', teal, 14) +
            foot(236, '倒流水先积在瓶底，不易进入 b 口')
          )
        return (
          head('按配合物组成分别算可得产物的量') +
          rep(3, (j) => {
            const y = 65 + 43 * j
            return (
              left(18, y, ['Ni²⁺', 'H₄hpta', 'H₂biim'][j], ink, 14) +
              t(151, y, ['7.0 ÷ 2', '3.0 ÷ 1', '13.0 ÷ 4'][j], edge, 15) +
              right(330, y, ['3.5 mmol', '3.0 mmol', '3.25 mmol'][j], j === 1 ? brick : blue, 15) +
              arrow(205, y - 4, 230, y - 4, teal, 1.8)
            )
          }) +
          foot(197, '理论质量　0.003 × 904 = 2.712 g', edge, 15) +
          foot(237, '产率　2.10 ÷ 2.712 × 100% ≈ 77.4%', pine, 15)
        )
      },
      [
        [
          '从沸点判断回流作用',
          String.raw`M 是圆底烧瓶。四氢呋喃沸点仅为 $67\,^\circ\mathrm C$，加热时要让蒸气冷凝回流，结束时先停热，冷却后再停冷凝水。`,
        ],
        [
          '从倒流方向认安全瓶',
          '水若从泵端的长管 a 进入，会先落到瓶底。短管 b 的管口较高，应接抽滤瓶。洗涤时暂停抽滤能让洗液充分浸润滤饼，水洗有助于除去醋酸镍等水溶性杂质。',
        ],
        [
          '按最少的产物量算收率',
          String.raw`每个配合物化学式单位含两个镍离子、一个 hpta 配体和四个 $\mathrm{H_2biim}$ 配体。按三种原料分别折算，最少为 $3.0\,\mathrm{mmol}$，理论质量为 $2.712\,\mathrm g$。`,
        ],
      ],
      267
    )
  }

  examFigure(
    'C2026-山东-6',
    '比较洗涤分液和蒸馏提纯两幅图中仪器的位置',
    (i) => {
      if (!i)
        return (
          head('比较选项 C、D 的局部装置') +
          pear(76, 43, 0.87, clear, clear) +
          vessel(76, 193, 69, 45, 0.25, 'water', '', false) +
          still(217, 173, 0.76) +
          straight(268, 115, 15, 0.4) +
          t(76, 224, 'C　洗涤分液', ink, 14) +
          t(254, 224, 'D　蒸馏提纯', ink, 14)
        )
      if (i === 1)
        return (
          head('C　溴苯与水分层') +
          pear(80, 43, 0.92, clear, clear, false, true) +
          droplet(80, 178, 'water', 0.85) +
          vessel(80, 226, 69, 42, 0.38, 'water', '', false) +
          p('M94 86H139L158 63H179', blue, 1.6) +
          p('M88 105H143L160 137H179', teal, 1.6) +
          left(187, 68, '上层　水相', blue, 15) +
          left(187, 142, '下层　溴苯', teal, 15) +
          left(179, 192, '先从下口放出下层', ink, 14)
        )
      return (
        head('D　液泡能否测到蒸气温度？') +
        still(84, 180, 0.86) +
        still(248, 176, 0.8, true) +
        dash(40, 102, 308, 102, brick, 1.5) +
        t(84, 209, '原图　液泡浸入液体', brick, 14) +
        t(255, 209, '应靠近支管口', teal, 14) +
        foot(242, '蒸馏装置有误，正确的是 C')
      )
    },
    [
      [
        '先查分液漏斗',
        '溴苯难溶于水，密度比水大，洗涤后有机相在下。图 C 使用分液漏斗，下层由下口放出，即可与上层水相分开。',
      ],
      ['再查温度计', '图 D 中液泡位置过低。蒸馏时应测进入冷凝管的蒸气温度，因此液泡应在支管口附近。'],
    ],
    262
  )

  {
    function sprig(x, y, k = 1) {
      return g(
        x,
        y,
        crisp(
          p('M0 0Q-10 -36 1 -78', pine, 3) +
            rep(5, (j) => {
              const h = -15 - 12 * j
              return rep(2, (n) => {
                const a = n ? 1 : -1,
                  u = 34 - 3 * j
                return g(
                  -3,
                  h,
                  p(
                    `M0 0L${a * u} -11M${a * u * 0.45} -5l${a * 4} -9M${a * u * 0.6} -7l${a * 9} 6`,
                    pine,
                    5
                  ) +
                    p(
                      `M0 -1L${a * u} -13M${a * u * 0.45} -7l${a * 4} -9M${a * u * 0.6} -9l${a * 9} 6`,
                      '#77ab56',
                      2.5
                    ),
                  a * j * -3
                )
              })
            }) +
            rep(4, (j) => ball(3 + (j % 2) * 10, -74 - 10 * Math.floor(j / 2), 4, 'ochre'))
        ),
        0,
        k
      )
    }
    examFigure(
      'C2026-江苏-3',
      '黄花蒿浸取青蒿素中的研磨、过滤和浓缩',
      (i) => {
        if (!i)
          return (
            head('黄花蒿中的青蒿素去了哪里？') +
            sprig(63, 150, 1.12) +
            t(63, 181, '黄花蒿', ink, 14) +
            arrow(107, 104, 145, 104, teal, 2) +
            gravity(198, 144, 0.91, true) +
            vessel(198, 186, 65, 35, 0.52, 'water', '', false) +
            arrow(232, 104, 244, 104, teal, 2) +
            straight(261, 105, 17, 0.45) +
            t(302, 151, '浓缩', ink, 14) +
            foot(229, '研磨、石油醚浸取后，用甲装置过滤')
          )
        if (i === 1)
          return (
            head('相同的原料，颗粒大小不同') +
            sprig(76, 154, 1.06) +
            arrow(127, 119, 198, 119, teal, 2) +
            t(161, 100, '研磨', teal, 14) +
            dish(272, 153, 1.36, sediment(-26, -20, 52, 21, '#729a54', '#365c41')) +
            t(78, 190, '完整的茎叶', edge, 14) +
            t(267, 190, '细小的碎片', teal, 14) +
            foot(229, '表面积增大，同样时间内浸取更充分')
          )
        return (
          head('甲　按溶解性追踪过滤后的目标物') +
          gravity(87, 152, 1.05, true, f('M-16 -68H16L0 -46Z', '#7c9d5c')) +
          droplet(87, 161, oil, 0.94) +
          vessel(87, 218, 78, 44, 0.71, oil, '', false) +
          p('M96 88H144L164 67H181', edge, 1.65) +
          left(191, 72, '滤渣　植物残渣', edge, 14) +
          p('M101 198H143L168 166H181', teal, 1.65) +
          left(191, 171, '滤液　含青蒿素', teal, 14) +
          left(191, 204, '继续浓缩滤液', ink, 14) +
          foot(249, '密度相近不能作为易溶的依据')
        )
      },
      [
        [
          '联系研磨与浸取',
          '研磨使茎叶破碎，增加与溶剂的接触面积。相同时间内可以浸取出更多青蒿素，故 A 正确。',
        ],
        [
          '决定过滤后保留哪部分',
          '青蒿素已经进入石油醚溶液，随滤液通过滤纸。留在滤纸上的主要是未溶的植物残渣，不能把滤渣当作目标产物。',
        ],
      ],
      268
    )
  }

  examFigure(
    'C2026-河北-15',
    '方案Ⅰ溴和溴化铵的质量记录与溶液颜色',
    (i) => {
      if (!i)
        return (
          head('方案 Ⅰ　按溴元素计算产率') +
          rep(2, (j) => {
            const x = 89 + 182 * j
            return (
              weigh(x, 161, j ? '29.4 g' : '32.0 g', j ? dish(0, -57, 1, grains(0, -22, 4)) : '') +
              t(x, 62, j ? '无色 NH₄Br 产品' : 'Br₂ 用量', ink, 14)
            )
          }) +
          foot(206, '题给现象　C 中溶液一度呈橙黄色', edge)
        )
      if (i === 1)
        return (
          head('区分终点现象与提纯方法') +
          rep(2, (j) => {
            const x = 84 + 191 * j
            return (
              tube(x, 143, j ? 'water' : '#f8b34b', 81, 39, 0.72) +
              t(x, 178, j ? '橙黄色恰好消失' : '仍有溴剩余', j ? teal : brick, 14)
            )
          }) +
          arrow(132, 110, 224, 110, teal, 2) +
          foot(212, '得到粗盐后，还可用重结晶提纯')
        )
      if (i === 2)
        return (
          head('1 mol Br₂ 中有 2 mol 溴原子') +
          dots(74, 73, 2, 'clay', 13, 28) +
          arrow(121, 73, 201, 73, teal, 2) +
          rep(2, (j) => ball(232 + 62 * j, 73, 12, 'clay') + t(232 + 62 * j, 111, 'Br⁻', brick, 14)) +
          t(74, 111, 'Br₂', ink, 14) +
          t(74, 151, '32.0 ÷ 160', edge, 14) +
          t(263, 151, '2 × 0.200 mol', edge, 14) +
          foot(191, '理论上得到 0.400 mol NH₄Br') +
          foot(222, '理论质量　0.400 × 98 = 39.2 g', pine, 15)
        )
      return (
        head('比较无色产品和理论产量') +
        rep(2, (j) => {
          const y = 69 + 64 * j
          return (
            left(29, y, j ? '实得质量' : '理论质量', ink, 14) +
            right(331, y, j ? '29.4 g' : '39.2 g', ink, 15) +
            meter(29, y + 10, 302, 20, j ? 29.4 : 39.2, 39.2, j ? teal : blue, j ? mint : aqua)
          )
        }) +
        foot(211, '产率　29.4 ÷ 39.2 × 100% = 75%', pine, 15)
      )
    },
    [
      [
        '根据颜色判断剩余物',
        '溴使溶液呈橙黄色，颜色恰好消失表明剩余的溴已被消耗。粗品仍可能混有杂质，可以再用重结晶提纯。',
      ],
      [
        '由溴元素守恒计算理论质量',
        String.raw`化学计量关系为 $3\,\mathrm{mol}$ 的 $\ce{Br2}$ 对应 $6\,\mathrm{mol}$ 的 $\ce{NH4Br}$。因此 $32.0\,\mathrm g$ 溴对应 $0.400\,\mathrm{mol}$ 溴化铵。`,
      ],
      [
        '用实得质量作分子',
        String.raw`产率为 $\dfrac{29.4}{39.2}\times100\%=75\%$。方案 Ⅰ 步骤较少，但挥发和白烟逸出都可能带来损失。`,
      ],
    ],
    244
  )

  {
    function pSulfonate(x, y, end, c = ink) {
      return g(
        x,
        y,
        benz(0, 0, 25) +
          bond(0, -25, 0, -39) +
          species(0, -48, 'CH₃', ink, 15) +
          bond(0, 25, 0, 39, 1, c) +
          species(0, 50, end, c, 15)
      )
    }
    examFigure(
      'C2026-河北-9',
      '对甲苯磺酸钠的结构和提纯所需物性',
      (i) => {
        if (!i)
          return (
            head('由对甲苯磺酸转化为钠盐') +
            pSulfonate(75, 106, 'SO₃H') +
            pSulfonate(275, 106, 'SO₃Na') +
            arrow(126, 106, 227, 106, teal, 2) +
            t(177, 89, 'NaCl', teal, 15) +
            foot(207, '产物熔点高于 300 ℃，易溶于水', edge)
          )
        if (i === 1)
          return (
            head('溶液中的同离子效应') +
            pSulfonate(68, 105, 'SO₃⁻', teal) +
            vessel(
              259,
              160,
              113,
              97,
              0.86,
              'water',
              t(56, 42, 'Na⁺　Na⁺', blue, 15) + t(56, 66, 'Cl⁻　Cl⁻', edge, 14) + grains(57, 93, 7),
              false
            ) +
            arrow(124, 116, 186, 116, teal, 2) +
            t(155, 92, 'Na⁺', blue, 14) +
            foot(197, '饱和食盐水提供较多 Na⁺') +
            foot(225, '有利于难挥发的钠盐析出')
          )
        return (
          head('要提纯的是高熔点离子化合物') +
          straight(41, 102, 15, 0.63) +
          dish(262, 132, 1.36, grains(0, -24, 6)) +
          t(91, 167, '蒸馏', ink, 15) +
          t(264, 167, '重结晶', teal, 15) +
          t(91, 194, '利用挥发性差异', edge, 14) +
          t(264, 194, '利用溶解度差异', teal, 14) +
          foot(232, '优先考虑重结晶，D 的说法错误')
        )
      },
      [
        [
          '解释加盐的作用',
          String.raw`饱和食盐水提供大量 $\ce{Na+}$。根据同离子效应，溶液中的钠离子浓度增大，有利于对甲苯磺酸钠析出。`,
        ],
        [
          '由目标物性质选择提纯方式',
          '对甲苯磺酸钠熔点高、难挥发，较适合利用结晶和洗涤去除杂质。蒸馏主要根据挥发性差异分离，因此 D 的比较不成立。',
        ],
      ],
      252
    )
  }

  {
    function cyclohexene(x, y, k = 1) {
      return ring(x, y, k * 31, [0], ink, ink, -120)
    }
    function spectrum(x, y, w, h) {
      // Sketch of the four separated groups, without assigning integral
      // values. The axis decreases from left to right as in the paper.
      const u = (v) => x + (w * (9 - v)) / 9
      return (
        l(x, y - h, x, y, edge, 1.6) +
        l(x, y, x + w, y, edge, 1.6) +
        [
          [5.7, 0.88],
          [2, 0.73],
          [1.6, 0.93],
          [1.2, 0.27],
        ]
          .map(([v, z]) => {
            const x0 = u(v)
            return p(`M${x0 - 3} ${y}q2 -1 2.1 -4L${x0} ${y - h * z}L${x0 + 1} ${y - 3}l2 3`, blue, 1.65)
          })
          .join('') +
        rep(4, (j) => t(u(9 - 3 * j), y + 21, 9 - 3 * j, edge, 13)) +
        right(x + w, y + 42, 'δ', ink, 15)
      )
    }
    examFigure(
      'C2026-浙江（1月）-16',
      '环己烯结构和题给产品的核磁共振氢谱示意',
      (i) => {
        if (!i)
          return (
            head('环己醇制环己烯　产物氢谱示意') +
            cyclohexene(61, 106) +
            spectrum(124, 144, 205, 84) +
            t(61, 165, '环己烯', ink, 14) +
            foot(214, '峰高仅作示意，观察有几组峰', edge)
          )
        if (i === 1)
          return (
            head('环己醇变烯和变酮需要的条件不同') +
            ring(66, 123, 31) +
            bond(66, 92, 66, 70) +
            species(66, 59, 'OH', ink, 15) +
            arrow(112, 112, 207, 74, teal, 2) +
            arrow(112, 134, 207, 173, brick, 2) +
            t(151, 70, '脱水', teal, 14) +
            t(151, 182, '氧化', brick, 14) +
            cyclohexene(262, 69, 0.9) +
            ring(262, 180, 28) +
            bond(262, 152, 262, 135, 2, brick) +
            species(262, 126, 'O', brick, 15) +
            foot(235, '浓磷酸可催化脱水，题中缺少氧化剂')
          )
        return (
          head('按环己烯的对称性核对氢的种类') +
          dash(98, 44, 98, 196, gray) +
          rep(6, (j) => {
            const [x, y] = xy(98, 119, 65, -120 + j * 60),
              k = [0, 0, 1, 2, 2, 1][j]
            const [u, v] = xy(98, 119, 65, -60 + j * 60)
            return (
              link(
                x,
                y,
                u,
                v,
                j === 0 ? 2 : 1,
                ink,
                j === 0 || j === 3 ? 18 : 14,
                j === 0 || j === 3 ? 18 : 14
              ) + species(x, y, k ? 'CH₂' : 'CH', [brick, blue, teal][k], 14)
            )
          }) +
          rep(3, (j) =>
            left(
              195,
              74 + j * 36,
              ['双键上　2 个 H', '相邻碳上　4 个 H', '其余碳上　4 个 H'][j],
              [brick, blue, teal][j],
              14
            )
          ) +
          left(195, 189, '应有 3 组氢', ink, 15) +
          foot(235, '题图出现 4 组峰，说明样品含杂质')
        )
      },
      [
        [
          '区分脱水和氧化',
          '环己醇在浓磷酸作用下脱水生成环己烯。若要转变为环己酮则需要氧化，题给体系缺少相应氧化剂。因此 A 的说法错误。',
        ],
        [
          '核对氢谱峰组数',
          '环己烯中，双键上的两个氢为一组，紧邻双键的两个亚甲基为一组，另外两个亚甲基为一组。按题设谱图判断，多出的一组峰提示样品不纯。',
        ],
      ],
      255
    )
  }

  {
    function benzhydrol(x, y, reduced) {
      return g(
        x,
        y,
        species(0, 0, reduced ? 'CH' : 'C', ink, 15) +
          rep(2, (j) => {
            const a = j ? 1 : -1
            return link(0, 0, a * 41, 25, 1, ink, reduced ? 14 : 9, 12) + species(a * 41, 25, 'Ph', ink, 15)
          }) +
          link(0, 0, 0, -37, reduced ? 1 : 2, brick, 10, 10) +
          species(0, -37, reduced ? 'OH' : 'O', brick, 15)
      )
    }
    examFigure(
      'C2026-浙江（6月）-19',
      '从二苯甲酮到二苯甲醇及题给溶解性条件',
      (i) => {
        if (!i)
          return (
            head('Ph 表示苯基') +
            benzhydrol(82, 94, false) +
            benzhydrol(271, 94, true) +
            arrow(143, 94, 211, 94, teal, 2) +
            t(82, 156, '二苯甲酮', ink, 14) +
            t(271, 156, '二苯甲醇', ink, 14) +
            foot(191, '常温下二者都是固体') +
            foot(221, '难溶于冷水，易溶于乙醇', edge)
          )
        if (i === 1)
          return (
            head('步骤 Ⅱ　稀盐酸有两个作用') +
            badge(180, 62, '稀盐酸', 90, blue, ice) +
            arrow(137, 68, 83, 100, teal, 1.9) +
            arrow(223, 68, 277, 100, teal, 1.9) +
            t(80, 124, '含硼中间体', ink, 14) +
            t(278, 124, '过量 NaBH₄', ink, 14) +
            arrow(80, 138, 80, 169, teal, 2) +
            arrow(278, 138, 278, 169, teal, 2) +
            t(80, 195, '形成醇羟基', brick, 14) +
            t(278, 195, '产生 H₂', brick, 14) +
            foot(230, '生成目标醇，同时消耗剩余还原剂')
          )
        return (
          head('步骤 Ⅲ　比较乙醇和冷水的溶解能力') +
          rep(2, (j) => {
            const x = 82 + 196 * j
            return (
              vessel(x, 150, 102, 79, j ? 0.54 : 0.84, 'water', j ? grains(51, 74, 7) : '', false) +
              ledge(x, 150, 122) +
              t(x, 56, j ? '除乙醇后冷却' : '乙醇较多', edge, 14) +
              t(x, 190, j ? '二苯甲醇析出' : '产物易溶', j ? teal : edge, 14)
            )
          }) +
          arrow(145, 108, 211, 108, teal, 2) +
          t(178, 91, '蒸馏', teal, 14) +
          foot(228, '冷却结晶后用过滤分离固体')
        )
      },
      [
        [
          '查看反应式中的酸',
          String.raw`酸使含硼中间体转化为二苯甲醇，也能与过量的 $\ce{NaBH4}$ 反应，放出氢气。不能把步骤 Ⅰ 的中间体直接当作目标醇。`,
        ],
        [
          '从溶解性解释分离',
          '二苯甲醇易溶于乙醇。若乙醇保留过多，即使冷却也会有较多产物留在母液中。先除去乙醇再冷却析晶，可减少这部分损失，操作 X 为过滤。',
        ],
      ],
      248
    )
  }

  {
    function chalcone(x, y) {
      return g(
        x,
        y,
        benz(0, 0, 22) +
          bond(19.05, -11, 38, -22) +
          left(40, -21, 'OH', brick, 14) +
          chain(
            [
              [19.05, 11],
              [38, 22],
              [57, 11],
              [76, 22],
              [95, 11],
            ],
            [2]
          ) +
          bond(38, 22, 38, 41, 2) +
          species(38, 50, 'O', ink, 14) +
          benz(114.05, 0, 22)
      )
    }
    function flavonol(x, y) {
      return g(
        x,
        y,
        benz(0, 0, 22) +
          skeleton(polygon(38.105, 0, 22), [1], ink, 3.6, 1.9, ink, [4]) +
          species(38.105, -22, 'O', brick, 14) +
          bond(57.16, -11, 76.2, -22) +
          benz(95.25, -33, 22) +
          bond(57.16, 11, 76.2, 22) +
          left(78, 30, 'OH', brick, 14) +
          bond(38.105, 22, 38.105, 42, 2) +
          species(38.105, 51, 'O', ink, 14)
      )
    }
    examFigure(
      'C2026-湖北-12',
      '从中间体 Ⅰ 到黄酮醇 Ⅱ 的两种处理方式',
      (i) => {
        if (!i)
          return (
            head('比较 Ⅰ 转化为 Ⅱ 的条件') +
            chalcone(37, 98) +
            flavonol(228, 98) +
            arrow(176, 99, 201, 99, teal, 1.9, 7) +
            t(90, 181, '中间体 Ⅰ', ink, 14) +
            t(267, 181, '黄酮醇 Ⅱ', ink, 14) +
            foot(219, 'Ⅰ 不分离　74%　　Ⅰ 先分离　20%', edge)
          )
        if (i === 1)
          return (
            head('联系第一步使用的甲醇') +
            rep(2, (j) => {
              const y = 68 + j * 70
              return (
                left(23, y, j ? '先分离 Ⅰ' : '直接反应', ink, 14) +
                t(201, y, j ? '分离时除去甲醇' : '保留原反应液', edge, 14) +
                right(335, y, j ? '20%' : '74%', j ? brick : teal, 15) +
                meter(23, y + 12, 312, 17, j ? 20 : 74, 100, j ? rust : teal, j ? peach : mint)
              )
            }) +
            foot(221, '两条路线所得产率相差 54 个百分点')
          )
        return (
          head('若要单独考查甲醇的影响') +
          rep(2, (j) => {
            const x = 86 + 185 * j
            return (
              t(x, 59, '等量中间体 Ⅰ', edge, 14) +
              vessel(x, 151, 96, 76, 0.72, 'water', t(48, 54, j ? '无甲醇' : '含甲醇', ink, 14), false) +
              ledge(x, 151, 119) +
              t(x, 190, '相同温度、时间', edge, 14)
            )
          }) +
          foot(229, '消除分离损失的影响，再比较第二步产率')
        )
      },
      [
        [
          '比较两条路线',
          '不分离中间体时，甲醇随原反应液进入第二步。若先分离中间体，反应介质随之改变。题中产率差异提示甲醇对第二步产率有影响，符合 C。',
        ],
        [
          '注意比较的边界',
          '两条路线还可能存在不同的分离损失。若要单独验证溶剂影响，可取等量同一批中间体，控制其他试剂用量、温度、时间等条件，再比较甲醇有无带来的差别。',
        ],
      ],
      250
    )
  }

  examFigure(
    'C2026-湖北-18',
    '镁盐的化学式、两种溶剂的沸点和称量记录',
    (i) => {
      if (!i)
        return (
          head('从 MgCl₂ 到 Mg(CF₃SO₃)₂') +
          rep(2, (j) => {
            const x = 87 + 186 * j
            return (
              weigh(x, 124, j ? '5.8 g' : '1.9 g') +
              t(x, 57, j ? '所得镁盐' : '原料 MgCl₂', ink, 14) +
              t(x, 153, j ? 'Mᵣ = 322' : '0.02 mol', edge, 14)
            )
          }) +
          dash(20, 168, 340, 168, light) +
          foot(198, '题给沸点　乙醚 35 ℃，氯仿 62 ℃') +
          foot(227, '观察检验气体的装置 C', edge)
        )
      if (i === 1)
        return (
          head('先追踪氯元素') +
          t(83, 60, 'MgCl₂', ink, 16) +
          t(277, 60, '2HCl', blue, 16) +
          dots(83, 88, 2, 'jade', 10, 24) +
          dots(277, 88, 2, 'jade', 10, 24) +
          arrow(133, 89, 226, 89, teal, 2) +
          t(180, 70, 'Cl 守恒', teal, 14) +
          vessel(81, 201, 78, 54, 0.66, 'water', t(39, 43, 'Cl⁻', blue, 14), false) +
          arrow(130, 174, 204, 174, teal, 2) +
          t(167, 155, 'Ag⁺', edge, 15) +
          tube(239, 199, 'water', 69, 33, 0.69, sediment(-11, -6, 22, 8, white, light)) +
          left(266, 178, 'AgCl', ink, 15) +
          left(266, 200, '白色', edge, 14) +
          foot(233, 'HCl 被水吸收后，氯离子可检出')
        )
      if (i === 2)
        return (
          head('从沸点比较挥发性') +
          rep(2, (j) => {
            const y = j ? 133 : 64
            return (
              left(31, y, j ? '氯仿' : '乙醚', ink, 15) +
              right(329, y, j ? '62 ℃' : '35 ℃', ink, 14) +
              meter(31, y + 10, 298, 18, j ? 62 : 35, 70, j ? blue : rust, j ? aqua : peach)
            )
          }) +
          foot(202, '乙醚沸点低，受热容易大量挥发') +
          foot(230, '题给混合过程还会放热，需注意温度变化', edge, 13)
        )
      return (
        head('按镁元素守恒计算产率') +
        t(80, 64, 'MgCl₂', ink, 16) +
        t(274, 64, 'Mg(CF₃SO₃)₂', ink, 16) +
        arrow(138, 59, 203, 59, teal, 2) +
        t(170, 47, '1∶1', teal, 14) +
        t(80, 100, '0.02 mol', blue, 15) +
        t(274, 100, '理论 0.02 mol', blue, 15) +
        foot(145, '理论质量　0.02 × 322 = 6.44 g', edge, 15) +
        foot(197, '5.8 ÷ 6.44 × 100% ≈ 90.1%', pine, 16)
      )
    },
    [
      [
        '由检验结果确认氯元素',
        String.raw`每个 $\ce{MgCl2}$ 化学式单位中有两个氯。生成的氯化氢溶于水，在吸收液中可检出 $\ce{Cl-}$，与 $\ce{Ag+}$ 结合生成白色 $\ce{AgCl}$ 沉淀。`,
      ],
      [
        '把放热条件与低沸点联系起来',
        String.raw`乙醚的沸点只有 $35\,^\circ\mathrm C$。题给两种物质混合时会明显放热，局部温度升高就可能使乙醚迅速挥发。`,
      ],
      [
        '根据化学式换算质量',
        String.raw`原料和产品每个化学式单位都含一个镁原子，理论产品质量为 $0.02\times322\,\mathrm g$。用实得 $5.8\,\mathrm g$ 除以理论质量，产率约为 $90.1\%$。`,
      ],
    ],
    252
  )

  {
    // Cooling finger with two connections above the stopper. The feed
    // tube descends inside the water chamber, unlike an external jacket.
    function finger(x, y, k = 1, flow = false) {
      return g(
        x,
        y,
        crisp(
          p('M-21 20V128A21 21 0 0 0 21 128V20Z', glass, 2, flow ? aqua : ice) +
            r(-18, 35, 2, 91, white) +
            r(16, 35, 2, 92, shade) +
            p('M-40 0H-8V127M40 0H8V40', glass, 10) +
            p('M-40 0H-8V127M40 0H8V40', clear, 5.8) +
            panel(-25, 17, 50, 11, 'slate') +
            r(-11, 16, 6, 13, clear) +
            r(5, 16, 6, 13, clear) +
            r(-24, 24, 3, 93, rim)
        ) +
          (flow
            ? arrow(-34, 0, -10, 0, blue, 2, 6) +
              arrow(-8, 33, -8, 127, blue, 2, 6) +
              p('M-8 132Q4 151 8 124', blue, 2) +
              arrow(8, 122, 8, 40, blue, 2, 6) +
              arrow(8, 36, 8, 3, blue, 2, 6) +
              arrow(13, 0, 39, 0, blue, 2, 6)
            : ''),
        0,
        k
      )
    }
    function dryBulb(x, y) {
      return g(
        x,
        y,
        crisp(
          p('M-55 -5H-21A22 22 0 1 1 -21 5H-55Z', glass, 1.9, clear) +
            p('M21 0H55', glass, 11) +
            p('M20 0H55', clear, 6) +
            rep(3, (j) => dots(0, -10 + j * 10, j === 1 ? 4 : 3, 'slate', 4.6, 10))
        )
      )
    }
    examFigure(
      'C2026-湖南-10',
      '冷凝器 a、b 两口与干燥部件 c 的局部示意',
      (i) => {
        if (!i)
          return (
            head('沿顶端接口看内部管道') +
            finger(90, 62, 0.92) +
            t(40, 67, 'a', ink, 15) +
            t(141, 67, 'b', ink, 15) +
            dryBulb(257, 123) +
            t(257, 85, 'c', ink, 15) +
            t(257, 178, '与尾气通道相连', edge, 14) +
            foot(232, '已知苯甲酰氯易水解')
          )
        if (i === 1)
          return (
            head('两个接口都在上端，比较管口深度') +
            finger(102, 54, 1, true) +
            t(45, 59, 'a', blue, 16) +
            t(159, 59, 'b', blue, 16) +
            p('M111 95H164L185 76H200', teal, 1.6) +
            left(208, 81, 'b　上部出水', teal, 14) +
            p('M94 179H168L184 155H200', blue, 1.6) +
            left(208, 160, 'a　底部进水', blue, 14) +
            foot(233, '让水从下向上充满冷凝器，A 判断相反')
          )
        return (
          head('区分水汽和反应产生的 HCl') +
          dryBulb(180, 110) +
          t(180, 71, 'c　无水 CaCl₂', ink, 14) +
          arrow(85, 111, 123, 111, teal, 2) +
          arrow(237, 111, 273, 111, teal, 2) +
          t(55, 116, 'HCl', teal, 16) +
          t(310, 116, '水吸收', teal, 14) +
          arrow(289, 160, 208, 160, blue, 2) +
          left(299, 165, '水汽', blue, 14) +
          l(202, 147, 202, 174, brick, 3) +
          right(193, 165, '阻止水汽进入', brick, 14) +
          foot(219, '保护易水解的苯甲酰氯')
        )
      },
      [
        [
          '比较内部管口',
          'a 连着伸向冷凝器底部的长管，b 连着短管。由 a 进水、b 出水，水自下而上充满冷凝器。A 的判断错误。',
        ],
        [
          '分辨干燥管与吸收装置',
          String.raw`c 中的无水 $\ce{CaCl2}$ 可阻挡外界水汽，减少苯甲酰氯的水解。反应产生的 $\ce{HCl}$ 则由末端的水吸收。`,
        ],
      ],
      252
    )
  }

  {
    // Keep the free surface horizontal even when the funnel is tipped.
    // Clip a polygon approximating the inside wall to y >= 0 locally.
    function tilted(x, y, angle, plug = false) {
      const a = (angle * Math.PI) / 180
      const pts = [
        [-7, 13],
        [-7, 21],
        [-17, 26],
        [-28, 34],
        [-31, 46],
        [-29, 56],
        [-9, 88],
        [-2, 96],
        [-2, 100],
      ]
      const contour = [
        ...pts,
        ...pts
          .slice()
          .reverse()
          .map(([u, v]) => [-u, v]),
      ].map(([u, v]) => [u * Math.cos(a) - (v - 50) * Math.sin(a), u * Math.sin(a) + (v - 50) * Math.cos(a)])
      const liquid = []
      contour.forEach(([u, v], j) => {
        const [s, h] = contour[(j + 1) % contour.length]
        if (v >= 0) liquid.push([u, v])
        if (v * h < 0) liquid.push([u - (v * (s - u)) / (h - v), 0])
      })
      return g(
        x,
        y,
        g(0, 0, pear(0, -50, 1, '', '', plug, plug), angle) +
          p('M' + liquid.map((q) => q.join(' ')).join('L') + 'Z', shade, 1, oil)
      )
    }
    examFigure(
      'C2026-甘肃-10',
      '萃取时分液漏斗的活塞、玻璃塞和液体位置',
      (i) => {
        if (!i)
          return (
            head('B　振荡后的分液漏斗') +
            g(175, 118, tilted(0, 0, 72), 0, 1.6) +
            g(278, 85, panel(-8, -12, 16, 24, 'slate'), -18) +
            p('M92 151L77 181H53', edge, 1.7) +
            t(51, 206, '活塞', ink, 14) +
            p('M282 70L298 51H320', edge, 1.7) +
            t(303, 44, '玻璃塞', ink, 14) +
            foot(231, '参照原图局部，比较两个开口的位置', edge, 13)
          )
        if (i === 1)
          return (
            head('原图有什么问题？') +
            g(161, 117, tilted(0, 0, 72), 0, 1.48) +
            g(267, 82, panel(-8, -12, 16, 24, 'slate'), -18) +
            o(219, 98, 19, 'none', brick, 2) +
            p('M235 108L273 137H314', brick, 1.6) +
            t(285, 161, '拔开玻璃塞', brick, 14) +
            t(104, 192, '活塞端在低处', ink, 14) +
            foot(232, '不应靠拔开玻璃塞来排气')
          )
        return (
          head('倒转后，活塞端在液面上方') +
          g(167, 135, tilted(0, 0, 130, true), 0, 1.32) +
          arrow(76, 59, 46, 37, teal, 2) +
          p('M114 86L159 58H207', teal, 1.6) +
          left(216, 64, '开活塞放气', teal, 14) +
          p('M210 170H238', edge, 1.6) +
          left(244, 175, '按住玻璃塞', edge, 14) +
          foot(229, '管口斜向上，避开自己和他人')
        )
      },
      [
        [
          '对照原图辨认开口',
          '活塞在细管一端，玻璃塞封住宽口。B 图把细管斜向下，还拔开玻璃塞排气，可能导致液体喷出。',
        ],
        [
          '把气相对准出口',
          '按住玻璃塞，倒转分液漏斗，使活塞端高于液面，管口斜向上且避开人员，再通过活塞放气。B 的操作错误。',
        ],
      ],
      252
    )
  }

  {
    function arylSide(x, y, end, c = ink) {
      return benz(x, y, 22, 0) + bond(x + 22, y, x + 38, y) + left(x + 40, y + 5, end, c, 15)
    }
    examFigure(
      'C2026-甘肃-11',
      '苯甲醛与氢氧化钾溶液反应后的两相分离',
      (i) => {
        if (!i)
          return (
            head('共用题干　萃取后分成两路') +
            arylSide(77, 70, 'CHO') +
            left(186, 75, '＋ KOH 溶液', ink, 15) +
            rep(2, (j) => {
              const x = 87 + 186 * j
              return (
                arrow(180, 105, x, 142, teal, 2) +
                t(x, 174, j ? '水相酸化、抽滤' : '有机相干燥、蒸馏', ink, 14) +
                t(x, 209, j ? '得到苯甲酸' : '得到苯甲醇', teal, 14)
              )
            })
          )
        if (i === 1)
          return (
            head('先看碱性溶液中两种产物的形态') +
            arylSide(51, 79, 'CH₂OH', brick) +
            arylSide(234, 79, 'COO⁻', blue) +
            rep(2, (j) => {
              const x = 87 + j * 186
              return (
                arrow(x, 113, x, 145, teal, 2) +
                vessel(
                  x,
                  203,
                  100,
                  52,
                  0.76,
                  j ? 'water' : oil,
                  t(50, 39, j ? '水相' : '有机相', ink, 14),
                  false
                ) +
                t(x, 236, j ? '含苯甲酸钾' : '含苯甲醇与萃取剂', j ? blue : brick, 14)
              )
            })
          )
        return (
          head('两相的处理目的不同') +
          straight(41, 98, 16, 0.59) +
          t(88, 60, '有机相', brick, 14) +
          t(264, 60, '水相', blue, 14) +
          vessel(264, 146, 92, 61, 0.73, 'water', grains(46, 57, 6), false) +
          split(180, 46, 153) +
          t(85, 178, '蒸馏除去萃取剂', ink, 14) +
          t(264, 178, '酸化后析出苯甲酸', ink, 14) +
          foot(223, '苯甲酸主要从水相获得，C 的目的说错了')
        )
      },
      [
        [
          '根据形态找去向',
          '反应液呈碱性，苯甲酸以苯甲酸钾的形式主要留在水相。苯甲醇则可被萃取到有机相中。图中颜色只用来区分两相。',
        ],
        [
          '核对蒸馏的用途',
          '有机相干燥后蒸馏，主要为了将苯甲醇和萃取剂分开。苯甲酸是水相中的苯甲酸根经酸化而析出的，故 C 错误。',
        ],
      ],
      253
    )
  }

  {
    function maltol(x, y) {
      return g(
        x,
        y,
        ring(0, 0, 29, [2, 5]) +
          species(-25.11, 14.5, 'O', ink, 15) +
          bond(25.11, -14.5, 47, -27, 2) +
          species(54, -31, 'O', brick, 15) +
          bond(25.11, 14.5, 47, 27) +
          left(50, 35, 'OH', brick, 15) +
          bond(0, 29, 0, 46) +
          species(0, 57, 'CH₃', ink, 14)
      )
    }
    examFigure(
      'C2026-福建-7',
      '由麦芽酚制备铁配合物的分离与提纯环节',
      (i) => {
        if (!i)
          return (
            head('由麦芽酚制备麦芽酚铁') +
            maltol(70, 91) +
            t(85, 190, '麦芽酚', ink, 15) +
            rep(3, (j) => {
              const y = 60 + 52 * j
              return (
                t(260, y, ['减压蒸馏', 'NaOH 浸洗', '氯仿重结晶'][j], ink, 14) +
                (j === 2 ? '' : arrow(260, y + 10, 260, y + 32, teal, 1.9))
              )
            }) +
            foot(231, '沿流程追踪剩余的铁盐和有机杂质', edge)
          )
        if (i === 1)
          return (
            head('先看剩余的 Fe³⁺') +
            vessel(79, 146, 94, 80, 0.79, 'ferric', t(47, 52, 'Fe³⁺', ink, 15), false) +
            arrow(142, 109, 218, 109, teal, 2) +
            t(180, 91, 'OH⁻', teal, 14) +
            vessel(278, 146, 94, 80, 0.79, 'water', sediment(5, 76, 84, 26, '#b5653d', '#85432d'), false) +
            ledge(79, 146, 118) +
            ledge(278, 146, 118) +
            t(79, 185, '过量铁盐', ink, 14) +
            t(278, 185, 'Fe(OH)₃ 沉淀', brick, 14) +
            foot(229, '碱处理把过量 Fe³⁺ 转化为难溶物')
          )
        return (
          head('把滤去不溶物与析出晶体分开') +
          gravity(80, 154, 1.13, true, f('M-15 -66H15L0 -45Z', '#ab5835')) +
          arrow(136, 115, 212, 115, teal, 2) +
          t(172, 96, '滤液', teal, 14) +
          vessel(276, 154, 91, 87, 0.73, '#f8ddc1', grains(45, 82, 6, '#c47447', '#8d472c'), false) +
          t(80, 189, '先滤去不溶杂质', ink, 14) +
          t(276, 189, '再让目标物结晶', teal, 14) +
          foot(229, 'D 把重结晶的作用归为除去无机杂质')
        )
      },
      [
        [
          '判断过量铁盐的形态',
          String.raw`未反应的氯化铁遇碱可生成难溶物，$\ce{Fe^3+ + 3OH- -> Fe(OH)3 v}$。要继续判断这些杂质能否溶于重结晶所用的溶剂。`,
        ],
        [
          '区分两个分离依据',
          '不溶于氯仿的氢氧化铁等杂质可先过滤除去。重结晶利用目标物与可溶杂质的溶解度差异来提纯，不能把这一步专门解释为去除无机杂质。D 错。',
        ],
      ],
      250
    )
  }

  {
    function bisSulfonyl(x, y) {
      return g(
        x,
        y,
        species(0, 0, 'NH', ink, 15) +
          rep(2, (j) => {
            const a = j ? 1 : -1,
              u = 54 * a
            return (
              link(0, 0, u, 0, 1, ink, 15, 9) +
              species(u, 0, 'S', ink, 15) +
              link(u, 0, a * 98, 0, 1, ink, 9, 12) +
              species(a * 98, 0, 'Cl', teal, 15) +
              rep(2, (k) => {
                const v = k ? 32 : -32
                return link(u, 0, u, v, 2, ink, 9, 10) + species(u, v, 'O', ink, 15)
              })
            )
          })
      )
    }
    examFigure(
      'C2026-贵州-15',
      '含氯量测定中一个分子的结构和硝酸银滴定数据',
      (i) => {
        if (!i)
          return (
            head('由含氯量估算粗品纯度') +
            bisSulfonyl(180, 94) +
            foot(165, '称取 m g 粗品　M = 214 g·mol⁻¹', ink, 15) +
            foot(200, '硝酸银标准液浓度 c mol·L⁻¹') +
            foot(229, '平均消耗 V mL', edge)
          )
        if (i === 1)
          return (
            head('一个化学式单位中有两个 Cl') +
            bisSulfonyl(180, 84) +
            rep(2, (j) => {
              const x = 82 + j * 196
              return (
                arrow(x, 104, x, 148, teal, 2) + t(x, 175, 'Cl⁻', teal, 16) + t(x, 208, '1 mol', edge, 14)
              )
            }) +
            foot(239, '每 1 mol 纯品对应 2 mol Cl⁻')
          )
        return (
          head('逐层换算硝酸银、氯离子和纯品') +
          rep(3, (j) => {
            const y = 60 + j * 46
            return (
              left(24, y, ['Ag⁺', 'Cl⁻', '纯品'][j], ink, 15) +
              t(203, y, j === 2 ? 'cV × 10⁻³ / 2 mol' : 'cV × 10⁻³ mol', j === 2 ? teal : blue, 15) +
              (j === 2 ? '' : arrow(43, y + 7, 43, y + 28, teal, 1.6))
            )
          }) +
          frac(139, 200, '214 × cV × 10⁻³', '2m', 160, ink, 15) +
          left(236, 206, '× 100%', teal, 15) +
          foot(244, '若杂质也提供 Cl⁻，测得纯度会偏高', brick, 14)
        )
      },
      [
        [
          '按分子结构数氯原子',
          String.raw`目标物含两个 $\ce{SO2Cl}$ 基团。按题设定量水解，$1\,\mathrm{mol}$ 纯品对应 $2\,\mathrm{mol}$ 氯离子。`,
        ],
        [
          '检查换算和干扰',
          String.raw`$\ce{Ag+}$ 和 $\ce{Cl-}$ 按 $1:1$ 反应。若忽略杂质影响，纯度为 $\dfrac{214cV\times10^{-3}}{2m}\times100\%$。若含氯杂质也参与测定，归给纯品的氯量就会过大，估算值偏高。`,
        ],
      ],
      265
    )
  }

  {
    function leaves(x, y, n = 6) {
      return g(
        x,
        y,
        rep(n, (j) =>
          g(
            -28 + (j % 3) * 24,
            -13 * Math.floor(j / 3),
            crisp(p('M-2 0L4 -7L17 -8L12 -2L5 2Z', pine, 1.65, '#80ae4a') + p('M-3 2L11 -5', pine, 1.5)),
            ((j * 53) % 77) - 30
          )
        )
      )
    }
    function cup(x, y) {
      return g(
        x,
        y,
        crisp(
          p('M30 -39H48Q56 -23 34 -17', edge, 4) +
            p('M-40 -44H40L29 -7H22V-1H-22V-7H-29Z', edge, 2.6, ivory) +
            p('M-36 -36H36L33 -27H-34Z', blue, 1.5, aqua) +
            p('M-26 -13H24', light, 2) +
            ellipse(0, -41, 37, 5, '#e3ad50', edge, 1.8)
        )
      )
    }
    examFigure(
      'C2026-贵州-2',
      '茶青烘干、清泉泡茶、茶水分离和吸味',
      (i) => {
        if (!i)
          return (
            head('茶文化实践和分离方法') +
            leaves(78, 107, 9) +
            dish(86, 135, 1.42) +
            cup(261, 145) +
            ledge(86, 137, 127) +
            ledge(261, 145, 128) +
            t(86, 191, '茶青烘干、吸味', ink, 14) +
            t(261, 191, '泡茶、茶水分离', ink, 14) +
            foot(228, '哪个过程与题给方法不匹配？')
          )
        if (i === 1)
          return (
            head('看烘干后要留下什么') +
            leaves(81, 144, 6) +
            dish(92, 164, 1.18) +
            rep(3, (j) => p(`M${64 + j * 23} 110q-9 -11 0 -22t0 -22`, sea, 2)) +
            t(88, 200, '留下干茶', teal, 15) +
            straight(213, 91, 18, 0.57) +
            droplet(324, 137, 'water', 0.85) +
            vessel(318, 176, 49, 33, 0.5, 'water', '', false) +
            t(261, 201, '蒸馏要收集冷凝液', edge, 14) +
            foot(233, '茶青烘干只需除水，A 不匹配')
          )
        return (
          head('比较其余三个过程') +
          cup(65, 137) +
          gravity(183, 139, 0.77, true, f('M-15 -66H15L0 -47Z', '#779951')) +
          leaves(289, 123, 6) +
          rep(4, (j) => ball(273 + j * 14, 79 + 8 * (j % 2), 4, 'iris')) +
          rep(3, (j) => {
            const x = [65, 183, 293][j]
            return (
              t(x, 175, ['泡茶', '茶水分离', '茶吸异味'][j], ink, 14) +
              t(x, 205, ['萃取', '过滤', '吸附'][j], pine, 15)
            )
          }) +
          foot(239, '紫色小球表示产生异味的分子', edge, 13)
        )
      },
      [
        [
          '用收集对象辨别操作',
          '茶青烘干是为了蒸发水分，留下干燥的茶叶。蒸馏要将蒸气引出并冷凝收集。因此把烘干说成蒸馏的 A 不匹配。',
        ],
        [
          '辨认溶解、拦截和吸附',
          '热水使茶叶中的可溶成分进入水中，属于固液萃取。滤网拦住茶叶，是过滤。茶叶表面留住异味分子，则是吸附。',
        ],
      ],
      259
    )
  }

  examFigure(
    'C2026-重庆-16',
    '从氧化铽到铽配合物的价态和溶剂变化',
    (i) => {
      if (!i)
        return (
          head('含铽物质的变化') +
          rep(3, (j) => {
            const x = 55 + 122 * j
            return (
              t(x, 72, ['TbO₂', 'TbCl₃', 'TbZ₃L₂'][j], ink, 17) +
              (j < 2 ? arrow(x + 38, 67, x + 82, 67, teal, 2) : '')
            )
          }) +
          dash(24, 103, 336, 103, light) +
          foot(136, 'HZ 和 L 均为难溶于水的固体', edge) +
          t(85, 177, 'Mᵣ(HZ) = 244', blue, 15) +
          t(266, 177, 'Mᵣ(L) = 278', blue, 15) +
          foot(217, '实验分别观察到气体和沉淀')
        )
      if (i === 1)
        return (
          head('按化合价变化核对电子数') +
          rep(2, (j) => {
            const y = 77 + 71 * j
            return (
              t(72, y, j ? '2Cl⁻' : '2Tb (＋4)', ink, 15) +
              arrow(126, y - 5, 232, y - 5, j ? rust : teal, 2) +
              t(179, y - 19, j ? '失 2e⁻' : '得 2e⁻', j ? rust : teal, 14) +
              t(286, y, j ? 'Cl₂' : '2Tb (＋3)', ink, 15)
            )
          }) +
          foot(197, '得失电子数相同，对应 2 个 Tb 和 1 个 Cl₂') +
          foot(230, '氯气有毒，需妥善吸收', brick)
        )
      if (i === 2)
        return (
          head('反应后改变溶剂组成') +
          vessel(82, 152, 102, 89, 0.52, 'water', '', false) +
          ledge(82, 152, 122) +
          vessel(274, 152, 102, 89, 0.84, 'water', grains(51, 85, 7), false) +
          ledge(274, 152, 122) +
          arrow(144, 111, 211, 111, teal, 2) +
          t(178, 92, '加水', teal, 14) +
          t(83, 194, '原反应液', ink, 14) +
          t(274, 194, '配合物析出', ink, 14) +
          foot(227, '水的比例增大，配合物溶解度下降')
        )
      return (
        head('以 TbCl₃ 的物质的量 n₁ 为基准') +
        t(180, 65, 'TbZ₃L₂ 中　Z⁻ 来自 HZ 失去 H⁺', edge, 14) +
        t(180, 104, '159 + 3 × (244 − 1) + 2 × 278', ink, 15) +
        foot(136, '= 1444', teal, 16) +
        frac(145, 189, 'w', '1444n₁', 103, ink, 16) +
        left(213, 195, '× 100%', teal, 16) +
        foot(238, '一份配合物对应一个铽离子', edge)
      )
    },
    [
      [
        '从价态读出电子转移',
        '两个正四价铽各得到一个电子变为正三价，两个氯离子各失去一个电子形成一分子氯气。黄绿色尾气需要用碱液吸收。',
      ],
      [
        '由溶剂变化解释沉淀',
        '配合物难溶于水。向含乙醇的反应液中加水，改变了混合溶剂的组成，配合物溶解度降低并析出。',
      ],
      [
        '按产品化学式算产率',
        String.raw`每个 $\ce{TbZ3L2}$ 化学式单位有三个 $\ce{Z-}$ 和两个 L。每个 $\ce{Z-}$ 比 HZ 少一个氢。以 $n_1\,\mathrm{mol}$ 氯化铽计，产率为 $\dfrac{w}{1444n_1}\times100\%$。`,
      ],
    ],
    256
  )

  {
    function daidzein(x, y) {
      const R = 24,
        u = R * Math.cos(Math.PI / 6)
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(-u, -12, -2 * u, -24) +
          right(-2 * u - 2, -21, 'HO', ink, 15) +
          skeleton(polygon(2 * u, 0, R), [1], ink, 3.7, 1.9, ink, [4]) +
          species(2 * u, -24, 'O', ink, 14) +
          bond(2 * u, 24, 2 * u, 45, 2) +
          species(2 * u, 55, 'O', ink, 15) +
          bond(3 * u, 12, 4 * u, 24) +
          benz(5 * u, 36, R) +
          bond(6 * u, 48, 7 * u, 60) +
          left(7 * u + 2, 68, 'OH', ink, 15) +
          bond(6 * u, 24, 7 * u, 12) +
          left(7 * u + 2, 13, 'SO₃Na', brick, 15)
      )
    }
    examFigure(
      'C2026-陕晋青宁-15',
      '大豆苷元磺酸钠的结构和产率测定数据',
      (i) => {
        if (!i)
          return (
            head('目标产物　大豆苷元磺酸钠') +
            daidzein(108, 80) +
            foot(189, '原料 D　10.0 g　Mᵣ = 254', edge) +
            foot(217, '产品　11.0 g　Mᵣ = 356　纯度 99.5%', edge)
          )
        if (i === 1)
          return (
            head('利用原料和磺化产物在水中的溶解性') +
            rep(2, (j) => {
              const x = 84 + 190 * j
              return (
                tube(
                  x,
                  163,
                  j ? 'water' : '#ebf0e6',
                  105,
                  52,
                  0.71,
                  j
                    ? ''
                    : rep(13, (k) => r(-15 + ((k * 11) % 33), -18 - ((k * 13) % 50), 3, 4, white)) +
                        sediment(-17, -8, 34, 10, white, light)
                ) + t(x, 193, j ? '磺化产物易溶' : '难溶的 D 析出', j ? teal : edge, 14)
              )
            }) +
            foot(229, '少量反应液在水中变浑浊，提示原料有剩余')
          )
        if (i === 2)
          return (
            head('产率分母　先算理论质量') +
            t(78, 72, '1 mol D', ink, 15) +
            arrow(132, 67, 206, 67, teal, 2) +
            t(273, 72, '1 mol 钠盐', ink, 15) +
            t(78, 115, '254 g', blue, 16) +
            t(273, 115, '356 g', blue, 16) +
            t(78, 153, '10.0 g', teal, 16) +
            t(273, 153, '约 14.0 g', teal, 16) +
            foot(212, '10.0 ÷ 254 × 356 ≈ 14.0 g', pine, 16)
          )
        return (
          head('产率分子　扣除产品中的杂质') +
          weigh(89, 123, '11.0 g') +
          arrow(168, 99, 224, 99, teal, 2) +
          t(199, 80, '× 99.5%', teal, 14) +
          t(282, 104, '纯钠盐', ink, 15) +
          frac(136, 176, '11.0 × 99.5%', '10.0 × 356 / 254', 175, ink, 15) +
          left(240, 181, '× 100%', teal, 15) +
          foot(230, '产率约为 78.1%', pine, 16)
        )
      },
      [
        [
          '看是否残留难溶原料',
          'D 是难溶于水的白色粉末，磺化产物则易溶于水。少量反应液在水中出现白色沉淀或使液体浑浊，提示反应尚未完成。',
        ],
        [
          '由分子骨架换算理论量',
          String.raw`一分子 D 对应一个钠盐化学式单位。理论产品质量为 $\dfrac{10.0}{254}\times356\,\mathrm g$。质量增加来自引入新的基团。`,
        ],
        [
          '以纯产品质量计算',
          String.raw`称量值中包括杂质，分子要乘纯度。产率为 $\dfrac{11.0\times99.5\%}{10.0\times356/254}\times100\%\approx78.1\%$。`,
        ],
      ],
      250
    )
  }

  {
    function terephthalic(x, y) {
      return g(
        x,
        y,
        benz(0, 0, 23, 0) +
          bond(-23, 0, -37, 0) +
          right(-39, 5, 'HOOC', ink, 13) +
          bond(23, 0, 37, 0) +
          left(39, 5, 'COOH', ink, 13)
      )
    }
    function trimethoxy(x, y) {
      return g(
        x,
        y,
        benz(0, 0, 24) +
          bond(0, -24, 0, -37) +
          species(0, -47, 'OCH₃', ink, 14) +
          bond(-20.78, 12, -35, 21) +
          right(-37, 30, 'H₃CO', ink, 14) +
          bond(20.78, 12, 35, 21) +
          left(37, 30, 'OCH₃', ink, 14)
      )
    }
    examFigure(
      'C2026-黑吉辽蒙-17',
      '回收对苯二甲酸的氢谱内标法及两次洗涤',
      (i) => {
        if (!i)
          return (
            head('核磁共振氢谱　两种物质的混合样') +
            terephthalic(95, 105) +
            trimethoxy(266, 105) +
            rep(2, (j) => {
              const x = 92 + 177 * j
              return (
                t(x, 173, j ? '内标　0.0168 g' : '样品　0.0175 g', ink, 14) +
                t(x, 199, j ? 'Mᵣ = 168' : 'Mᵣ = 166', edge, 14)
              )
            }) +
            foot(234, '峰面积之比为 2∶4∶3∶9')
          )
        if (i === 1)
          return (
            head('两次洗涤分别保留什么？') +
            rep(2, (j) => {
              const x = 87 + j * 186
              return (
                t(x, 57, j ? '酸化后' : '碱解后', ink, 14) +
                gravity(x, 144, 0.82, true, j ? grains(0, -65, 2) : sandCake) +
                vessel(x, 187, 71, 35, 0.68, 'water', '', false) +
                t(x, 212, j ? '晶体是目标酸' : '洗液含二钠盐', teal, 14) +
                t(x, 239, j ? '洗去 NaCl 和盐酸' : '洗液与滤液合并', edge, 14)
              )
            })
          )
        if (i === 2)
          return (
            head('把峰面积与每个分子的氢数对照') +
            terephthalic(95, 100) +
            trimethoxy(268, 100) +
            rep(2, (j) => {
              const x = 90 + j * 180
              return (
                t(x, 167, j ? '环氢 3　甲氧基氢 9' : '羧基氢 2　环氢 4', ink, 14) +
                t(x, 198, j ? '3 / 3 = 9 / 9' : '2 / 2 = 4 / 4', blue, 15)
              )
            }) +
            foot(238, '两种物质的物质的量之比为 1∶1')
          )
        return (
          head('由内标质量换算样品中纯酸的质量') +
          t(89, 60, '内标', ink, 14) +
          t(271, 60, '对苯二甲酸', ink, 14) +
          frac(89, 102, '0.0168 g', '168 g·mol⁻¹', 119, ink, 15) +
          arrow(159, 102, 207, 102, teal, 2) +
          t(182, 86, '× 166', teal, 13) +
          t(273, 107, '0.0166 g', blue, 16) +
          frac(143, 180, '0.0166', '0.0175', 93, ink, 16) +
          left(205, 186, '× 100%', teal, 15) +
          foot(239, '按题意精确至 1%，含量约为 95%', pine, 15)
        )
      },
      [
        [
          '先分清滤液和固体',
          '碱解后目标物是易溶于水的对苯二甲酸钠，要将滤渣上的钠盐洗下并回收。酸化后目标物成为难溶的对苯二甲酸，水洗可除去附着的氯化钠和盐酸。',
        ],
        [
          '由积分与氢数求比例',
          '对苯二甲酸有两个羧基氢和四个芳环氢。内标均三甲氧基苯有三个芳环氢和九个甲氧基氢。各组峰面积分别除以相应氢数，得两种物质等物质的量。',
        ],
        [
          '用内标还原纯酸质量',
          String.raw`纯酸和内标的物质的量相等。把内标的物质的量乘以酸的摩尔质量 $166\,\mathrm{g\,mol^{-1}}$，再除以样品质量，得 $\dfrac{(0.0168/168)\times166}{0.0175}\times100\%\approx95\%$。`,
        ],
      ],
      261
    )
  }
})()
