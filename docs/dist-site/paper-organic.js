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
    tint,
    r,
    dot,
    bulb,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    brace,
    xy,
    arc,
    tile,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const { vessel, tube, conical, volumetric, bubbles, sediment, burette, droplet, glass, rim, clear, shade } =
    inkLab
  const { polygon, skeleton, ring, bond } = inkBonds
  // Mask the join underneath an O placed on a ring vertex. A glyph's
  // stroke halo alone can leave the bond visible in its counter.
  const species = (x, y, s, c = brick, n = 14) =>
    (s === 'O' ? dot(x, y, n * 0.31, '#fafff8') : '') + inkBonds.species(x, y, s, c, n)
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

  examFigure(
    'C2022-浙江（1月）-7',
    '比较两种烃的分子组成和可能的结构',
    (i) => {
      if (!i)
        return (
          head('两种烃的分子组成') +
          t(133, 62, '碳原子', ink, 14) +
          t(263, 62, '氢原子', blue, 14) +
          rep(2, (j) => {
            const y = 99 + j * 51
            return (
              t(43, y + 6, j ? 'C₄H₈' : 'C₃H₆', edge, 17) +
              dots(133, y, 3 + j, 'slate', 9, 23) +
              dots(263, y, 6 + 2 * j, 'azure', 7, 18)
            )
          }) +
          foot(200, '只知道原子个数，能否确定同系关系？', edge)
        )
      const trial = i === 1
      return (
        head(trial ? '试画两种链状单烯烃' : '保留丁烯，把另一种烃改画成环') +
        t(80, 62, 'C₃H₆', blue, 16) +
        t(264, 62, 'C₄H₈', blue, 16) +
        (trial
          ? chain(
              [
                [32, 118],
                [80, 91],
                [128, 118],
              ],
              [0],
              ink,
              teal
            )
          : skeleton(polygon(80, 108, 33, 3), [], brick)) +
        chain(
          [
            [197, 118],
            [241, 91],
            [285, 118],
            [329, 91],
          ],
          [0],
          ink,
          teal
        ) +
        t(80, 158, trial ? '丙烯' : '环丙烷', trial ? teal : brick, 14) +
        t(264, 158, '1-丁烯', teal, 14) +
        foot(202, trial ? '结构相似，分子组成相差一个 CH₂' : '组成差仍为 CH₂，但结构类型不同')
      )
    },
    [
      [
        '先举一个符合的例子',
        String.raw`丙烯和 1-丁烯都只含一个碳碳双键，碳链长度相差一个碳，互为同系物。这只说明“可能”。`,
      ],
      [
        '用反例检验“一定”',
        String.raw`同样为 $\ce{C3H6}$，还可以是环丙烷。它与 1-丁烯结构类型不同，不能互称同系物。因此 D 中的“一定”不成立。`,
      ],
    ],
    222
  )

  // Condensed alkyl formulas. The backbone can turn at a branch. Labels,
  // bonds and index marks use the same list of carbon positions.
  function carbonPath(pts, bonds, route = [], numbers = [], extra = []) {
    const main = new Set(route)
    return (
      bonds
        .map(([a, b, k]) => {
          const [x, y] = pts[a],
            [u, v] = pts[b]
          const trim = Math.abs(y - v) > Math.abs(x - u) ? 11 : 18
          return link(
            x,
            y,
            u,
            v,
            k || 1,
            route.length ? (main.has(a) && main.has(b) ? teal : brick) : ink,
            trim,
            trim
          )
        })
        .join('') +
      pts
        .map(([x, y, s], j) => species(x, y, s, route.length ? (main.has(j) ? pine : brick) : ink, 16))
        .join('') +
      numbers
        .map(([u, v], j) => {
          const [x, y] = pts[route[j]]
          return badge(x + u, y + v + 5, extra[j] || j + 1, 22, pine, fog, 14)
        })
        .join('')
    )
  }
  const pathBonds = (n) => Array.from({ length: n - 1 }, (_, j) => [j, j + 1])
  const topNumbers = (n, y = -28) => Array.from({ length: n }, () => [0, y])
  examFigure(
    'C2022-浙江（6月）-4',
    '核对题中支链烷烃和晶体的化学式',
    (i) => {
      if (!i)
        return (
          head('按名称核对化学式') +
          t(180, 68, '2-甲基丁烷', ink, 16) +
          t(180, 112, '(CH₃)₂CHCH₂CH₃', ink, 20) +
          dim(102, 128, 155, 128, blue) +
          t(127, 151, '括号', blue, 14) +
          foot(201, '括号外的下标作用于哪个原子团？', edge)
        )
      if (i === 1)
        return (
          head('把括号中的两个甲基都接到 CH 上') +
          carbonPath(
            [
              [62, 106, 'H₃C'],
              [141, 106, 'CH'],
              [220, 106, 'CH₂'],
              [299, 106, 'CH₃'],
              [141, 157, 'CH₃'],
            ],
            [...pathBonds(4), [1, 4]],
            [0, 1, 2, 3],
            topNumbers(4)
          ) +
          left(175, 162, '2 位甲基', brick, 14) +
          foot(203, '最长链上有 4 个碳，母体是丁烷')
        )
      return (
        head('再核对含结晶水的盐') +
        rep(2, (j) => {
          const y = 73 + j * 69
          return (
            left(24, y + 5, j ? '绿矾' : '胆矾', j ? pine : blue, 15) +
            t(159, y + 5, j ? 'FeSO₄' : 'CuSO₄', ink, 16) +
            t(217, y + 5, j ? '· 7H₂O' : '· 5H₂O', ink, 16) +
            dots(217, y + 24, j ? 7 : 5, 'azure', 6, 16)
          )
        }) +
        foot(213, '每颗蓝珠代表一个结晶水分子', edge)
      )
    },
    [
      [
        '先展开，再编号',
        String.raw`两个甲基都和同一个 $\ce{CH}$ 相连。从其中任一甲基出发，经过 $\ce{CH}$、$\ce{CH2}$ 到末端，得到四碳主链。名称为 2-甲基丁烷，B 正确。`,
      ],
      [
        '核对盐与水的比例',
        String.raw`胆矾是 $\ce{CuSO4.5H2O}$，$\ce{FeSO4.7H2O}$ 则是绿矾。另两项中，白磷分子为 $\ce{P4}$，硬脂酸为 $\ce{C17H35COOH}$。`,
      ],
    ],
    235
  )

  {
    function geometryPair(x, y, correct) {
      return g(
        x,
        y,
        rep(2, (j) => {
          const [u, v] = xy(0, 0, 42, correct ? 44 + 92 * j : 180 * j)
          return l(0, 0, u, v, gray, 4) + ball(u, v, 8, 'slate')
        }) + ball(0, 0, 15, 'ochre')
      )
    }
    function trivalent(x, y, planar) {
      return g(
        x,
        y,
        (planar ? [-90, 30, 150] : [-82, 24, 107, 157])
          .map((a) => {
            const [u, v] = xy(0, 0, 38, a)
            return l(0, 0, u, v, gray, 4) + ball(u, v, 7, 'jade')
          })
          .join('') + ball(0, 0, 13, 'iris')
      )
    }
    examFigure(
      'C2023-浙江（6月）-2',
      '硫化氢和氯化铝的模型与有机物的结构简式',
      (i) => {
        if (i < 2)
          return (
            head(i ? '正确模型　分子或中心原子的构型' : '待辨模型　图中小球的排布') +
            geometryPair(80, 99, i) +
            trivalent(262, 94, i) +
            t(80, 162, i ? 'H₂S　V 形' : 'H₂S', ink, 15) +
            t(262, 162, i ? 'AlCl₃　平面三角形' : 'AlCl₃', ink, 15) +
            foot(
              211,
              i ? 'S 周围有两对孤电子，Al 周围只有三对成键电子' : '另有结构简式　CH₃CH(CH₂CH₃)₂',
              edge,
              14
            )
          )
        return (
          head('两个乙基经同一个 CH 连起来') +
          carbonPath(
            [
              [44, 101, 'H₃C'],
              [112, 101, 'CH₂'],
              [180, 101, 'CH'],
              [248, 101, 'CH₂'],
              [316, 101, 'CH₃'],
              [180, 150, 'CH₃'],
            ],
            [...pathBonds(5), [2, 5]],
            [0, 1, 2, 3, 4],
            topNumbers(5)
          ) +
          brace(25, 127, 130, '乙基', blue, 22) +
          brace(230, 127, 335, '乙基', blue, 22) +
          foot(207, '五碳主链上有一个支链　3-甲基戊烷')
        )
      },
      [
        [
          '识别中心原子周围的电子对',
          String.raw`$\ce{H2S}$ 中 S 有两对成键电子和两对孤电子，分子呈 V 形。题设的 $\ce{AlCl3}$ 单体中 Al 的价层电子对数为 3，模型是平面三角形。`,
        ],
        [
          '沿两个乙基找最长链',
          String.raw`$\ce{CH3CH(CH2CH3)2}$ 中的两个乙基各提供两个碳，加上中间的碳，共五个碳。留下的甲基在 3 位，D 的名称正确。$\ce{KI}$ 的电子式还需分别标明两种离子的电荷。`,
        ],
      ],
      232
    )
  }

  examFigure(
    'C2024-浙江（1月）-3',
    '支链烷烃中的连续碳链',
    (i) => {
      const bent = [
        [48, 78, 'H₃C'],
        [114, 78, 'CH'],
        [180, 78, 'CH₂'],
        [246, 78, 'CH'],
        [312, 78, 'CH₃'],
        [114, 136, 'CH₃'],
        [246, 136, 'CH₂'],
        [312, 136, 'CH₃'],
      ]
      if (i < 2)
        return (
          head(i ? '沿横线走到第二个 CH 时转向' : '横线和支链上的碳如何连接？') +
          carbonPath(bent, [...pathBonds(5), [1, 5], [3, 6], [6, 7]], i ? [0, 1, 2, 3, 6, 7] : []) +
          (i
            ? arrow(265, 97, 265, 119, teal, 2.4, 7) +
              foot(187, '转弯经 CH₂ 到末端，共 6 个碳') +
              foot(216, '剩下的两段都只有 1 个碳', edge)
            : foot(195, '每个碳在同一条链中最多经过一次', edge))
        )
      return (
        head('把六碳主链排成一行再编号') +
        carbonPath(
          [
            [35, 98, 'H₃C'],
            [93, 98, 'CH'],
            [151, 98, 'CH₂'],
            [209, 98, 'CH'],
            [267, 98, 'CH₂'],
            [325, 98, 'CH₃'],
            [93, 149, 'CH₃'],
            [209, 149, 'CH₃'],
          ],
          [...pathBonds(6), [1, 6], [3, 7]],
          [0, 1, 2, 3, 4, 5],
          topNumbers(6)
        ) +
        foot(189, '由左数　2，4　　　由右数　3，5', edge) +
        foot(222, '取较小的位次组　2,4-二甲基己烷')
      )
    },
    [
      [
        '找最长的连续碳链',
        '从左端甲基往右，走到第二个带支链的碳后，沿下方的乙基继续。这样能经过六个碳，母体是己烷。',
      ],
      [
        '从两端分别编号',
        '从左端数，两个甲基分别在 2 和 4 位。从右端数则在 3 和 5 位。比较第一处不同的位置，2 小于 3，应命名为 2,4-二甲基己烷。D 的名称错误。',
      ],
    ],
    245
  )

  {
    // para-Dienone A and the rearranged phenol E. The phenyl group
    // moves to an adjacent carbon, while the methyl stays on C4.
    function phenylDienone(x, y, R, product, step = 0) {
      const d = R * Math.sin(Math.PI / 3)
      const a = product ? 3 * d : -2 * d,
        b = (product ? 1.5 : 2) * R
      let body =
        ring(0, 0, R, product ? [0, 2, 4] : [1, 4]) +
        link(0, -R, 0, -R - 30, product ? 1 : 2, ink, 0, 9) +
        species(0, -R - 30, product ? 'OH' : 'O', ink, 15) +
        benz(a, b, R) +
        (product
          ? bond(d, R / 2, 2 * d, R) + bond(0, R, 0, R + 23) + species(0, R + 32, 'CH₃', ink, 15)
          : bond(0, R, -d, 1.5 * R) +
            bond(0, R, d, 1.5 * R) +
            left(d + 2, 1.5 * R + 7, 'CH₃', step === 2 ? brick : ink, 15))
      if (step === 1)
        body += [0, 2, 3, 4, 5]
          .map((j) => {
            const k = [0, 0, 0, 1, 2, 1][j],
              theta = -90 + 60 * j,
              c = [teal, blue, brick][k]
            const [u, v] = xy(a, b, R + 18, theta)
            return dot(...xy(a, b, R, theta), 4, c) + t(u, v + 5, 'abc'[k], c, 15)
          })
          .join('')
      if (step === 2)
        body += [1, 2, 4, 5]
          .map((j) => {
            const k = j === 1 || j === 5,
              theta = -90 + 60 * j,
              c = k ? blue : teal
            const [u, v] = xy(0, 0, R + 19, theta)
            return dot(...xy(0, 0, R, theta), 4, c) + t(u, v + 5, k ? 'd' : 'e', c, 15)
          })
          .join('')
      return g(x, y, body)
    }
    examFigure(
      'C2025-浙江（1月）-14',
      '重排反应中原料 A 和主要产物 E 的结构',
      (i) => {
        if (!i)
          return (
            head('A 经酸催化重排得到酚 E') +
            phenylDienone(99, 107, 27, false) +
            arrow(161, 110, 204, 110, teal, 2.1) +
            phenylDienone(241, 107, 27, true) +
            t(79, 223, 'A', ink, 16) +
            t(263, 223, 'E', ink, 16)
          )
        return (
          phenylDienone(124, 95, 32, false, i) +
          (i === 1
            ? right(334, 51, '只看 A 的苯基', ink, 15) +
              rep(3, (j) =>
                left(
                  230,
                  90 + j * 36,
                  ['a　邻位 × 2', 'b　间位 × 2', 'c　对位 × 1'][j],
                  [teal, blue, brick][j],
                  14
                )
              ) +
              right(332, 214, '5 个氢分为 3 类', ink, 14)
            : right(332, 50, '酮环与甲基', ink, 15) +
              left(225, 88, 'd　靠近羰基', blue, 14) +
              left(225, 123, 'e　靠近支链', teal, 14) +
              left(225, 161, '甲基上 1 类', brick, 14) +
              right(336, 213, '共 3＋2＋1＝6 类', ink, 15))
        )
      },
      [
        [
          '从苯基开始分组',
          '单取代苯环的两个邻位等效，两个间位也等效。把溴分别放在邻、间、对位，可画出三种不同结构。',
        ],
        [
          '补上非芳香环和甲基',
          '环己二烯酮部分的左右两半对应，四个烯碳上的氢分两类。甲基的三个氢再算一类。按构造异构计，共六种一溴代物，所以 B 错。',
        ],
      ],
      244
    )
  }

  function orbitalSet(x, y, occupancy, name, c = ink) {
    const w = 33 * occupancy.length
    return g(
      x,
      y,
      rep(occupancy.length, (j) => {
        const u = 33 * j
        return (
          p(`M${u} 0h33v38h-33Z`, edge, 1.65) +
          rep(occupancy[j], (k) => {
            const a = u + (k ? 22 : 11)
            return arrow(a, k ? 7 : 31, a, k ? 31 : 7, c, 1.85, 7)
          })
        )
      }) + t(w / 2, 59, name, ink, 15)
    )
  }
  examFigure(
    'C2025-浙江（6月）-2',
    '氧原子的轨道表示式和带乙基括号的结构简式',
    (i) => {
      if (i === 0)
        return (
          head('题给表示法　逐项核对') +
          orbitalSet(62, 62, [2], '1s') +
          orbitalSet(130, 62, [2], '2s') +
          orbitalSet(198, 62, [1, 2, 1], '2p') +
          foot(160, '基态氧原子的轨道表示式', edge) +
          foot(212, '烷烃　CH₃CH(CH₂CH₃)CH₂CH₃', ink, 16)
        )
      if (i === 1)
        return (
          head('三个 2p 轨道能量相等') +
          orbitalSet(51, 76, [1, 2, 1], '2p⁴', teal) +
          orbitalSet(210, 76, [2, 1, 1], '2p⁴', teal) +
          arrow(163, 95, 196, 95, edge, 1.8, 7, '', true) +
          t(100, 165, '中间配对', ink, 14) +
          t(260, 165, '左侧配对', ink, 14) +
          foot(212, '都有两个自旋方向相同的未成对电子')
        )
      return (
        head('从括号里的甲基连到最右侧甲基') +
        carbonPath(
          [
            [56, 95, 'H₃C'],
            [141, 95, 'CH'],
            [226, 95, 'CH₂'],
            [311, 95, 'CH₃'],
            [141, 155, 'CH₂'],
            [56, 155, 'H₃C'],
          ],
          [...pathBonds(4), [1, 4], [4, 5]],
          [5, 4, 1, 2, 3],
          [[0, 29], [0, 29], ...topNumbers(3)]
        ) +
        left(181, 162, '支链只有一个碳', brick, 14) +
        foot(224, '3-甲基戊烷')
      )
    },
    [
      [
        '判断能量相等的轨道',
        String.raw`氧原子有四个 $2p$ 电子。三个等能轨道先各排一个自旋方向相同的电子，第四个再与其中一个配对。配对画在中间也正确。`,
      ],
      [
        '把括号内的乙基纳入主链',
        '沿图中的 1 至 5 连接五个碳。留在主链外的是连在 3 位的一个甲基。题中 D 误选了较短的四碳链。',
      ],
    ],
    245
  )

  {
    function pentaneModel(show) {
      const pts = [
        [79, 135],
        [138, 105],
        [197, 137],
        [256, 106],
        [147, 45],
      ]
      const extras = [
        [
          [49, 106],
          [44, 154],
          [92, 172],
        ],
        [[118, 140]],
        [
          [182, 172],
          [208, 98],
        ],
        [
          [293, 128],
          [272, 68],
          [252, 148],
        ],
        [
          [113, 27],
          [180, 25],
          [183, 59],
        ],
      ]
      const pale = ['#476672', '#7b9d9e', '#b0c7c8', '#d9e5e6', '#eff9f9', '#ffffff']
      const all = [...pathBonds(4), [1, 4]]
      return (
        all.map(([a, b]) => l(...pts[a], ...pts[b], show && b === 4 ? rust : edge, 7)).join('') +
        (show
          ? ''
          : extras
              .map((q, j) => q.map(([x, y]) => l(...pts[j], x, y, gray, 4) + ball(x, y, 9, pale)).join(''))
              .join('')) +
        pts
          .map(
            ([x, y], j) =>
              ball(x, y, 15, show ? (j === 4 ? 'clay' : 'jade') : 'slate') +
              (show ? label(x, y + 5, j === 4 ? 'C' : j + 1, ink, 14) : '')
          )
          .join('')
      )
    }
    examFigure(
      'C2026-北京-2',
      '题中烷烃的球棍模型，深色球代表碳',
      (i) => {
        if (i < 2)
          return (
            g(0, 9, pentaneModel(i)) +
            (i === 1
              ? left(177, 50, '一个甲基', brick, 14) +
                foot(211, '最长链有 4 个碳，另有 1 个支链碳') +
                foot(238, '图示为 2-甲基丁烷', edge)
              : foot(211, '深色大球代表碳，浅色小球代表氢', edge) + foot(238, '与名称“2-甲基戊烷”核对'))
          )
        return (
          head('按 2-甲基戊烷的名称画出碳骨架') +
          carbonPath(
            [
              [46, 106, 'H₃C'],
              [113, 106, 'CH'],
              [180, 106, 'CH₂'],
              [247, 106, 'CH₂'],
              [314, 106, 'CH₃'],
              [113, 160, 'CH₃'],
            ],
            [...pathBonds(5), [1, 5]],
            [0, 1, 2, 3, 4],
            topNumbers(5)
          ) +
          left(153, 166, '2 位甲基', brick, 14) +
          foot(220, '应有 5＋1＝6 个碳，题图少了一个')
        )
      },
      [
        [
          '先看深色大球',
          '把氢原子暂时隐去。题图只有五个碳，沿最长的连续碳链可以经过四个碳，另有一个碳连在 2 位。',
        ],
        [
          '按名称反画结构',
          String.raw`“戊烷”要求主链有五个碳，“2-甲基”还需增加一个支链碳，分子式为 $\ce{C6H14}$。题给模型与名称不符，B 错。`,
        ],
      ],
      258
    )
  }

  examFigure(
    'C2022-上海-7',
    '2-丁炔与氢气加成前后的成键变化',
    (i) => {
      if (!i)
        return (
          head('观察 2-丁炔的碳架') +
          carbonPath(
            [
              [63, 92, 'H₃C'],
              [137, 92, 'C'],
              [223, 92, 'C'],
              [297, 92, 'CH₃'],
            ],
            [
              [0, 1],
              [1, 2, 3],
              [2, 3],
            ]
          ) +
          t(180, 155, '1 mol 2-丁炔', ink, 16) +
          foot(200, '与氢气完全加成，最多需要多少氢气？', edge)
        )
      if (i === 1)
        return (
          head('先加一分子 H₂　计量示意') +
          carbonPath(
            [
              [84, 151, 'H₃C'],
              [137, 105, 'C'],
              [223, 105, 'C'],
              [276, 151, 'CH₃'],
            ],
            [
              [0, 1],
              [1, 2, 2],
              [2, 3],
            ]
          ) +
          rep(2, (j) => {
            const x = j ? 223 : 137,
              u = j ? 270 : 90
            return link(x, 105, u, 63, 1, teal, 10, 10) + species(u, 63, 'H', teal, 16)
          }) +
          foot(206, '两个三键碳各多连一个氢，形成双键')
        )
      return (
        head('再加一分子 H₂　碳碳键变为单键') +
        carbonPath(
          [
            [63, 99, 'H₃C'],
            [137, 99, 'C'],
            [223, 99, 'C'],
            [297, 99, 'CH₃'],
          ],
          pathBonds(4)
        ) +
        rep(2, (j) =>
          rep(2, (k) => {
            const x = j ? 223 : 137,
              y = k ? 143 : 55,
              c = k ? brick : teal
            return link(x, 99, x, y, 1, c, 9, 9) + species(x, y, 'H', c, 16)
          })
        ) +
        foot(183, '每个三键碳共增加 2 个氢') +
        foot(213, '1 mol 2-丁炔最多加成 2 mol H₂', edge)
      )
    },
    [
      [
        '三键变双键',
        String.raw`从计量看，三键中的第一根 $\pi$ 键断开，两端的碳各与一个氢成键。每摩尔 2-丁炔变为 2-丁烯需要 $1\,\mathrm{mol}$ 氢气。图示不限定产物的构型。`,
      ],
      [
        '双键变单键',
        String.raw`余下的双键还可加一份氢气，产物为丁烷。由 $\ce{C4H6}$ 到 $\ce{C4H10}$ 共增加四个氢原子，对应两个 $\ce{H2}$，D 多算了一份。`,
      ],
    ],
    235
  )

  {
    // The opened ring at the left of the acid terminates in a methyl
    // ester and an exocyclic methylene. It is not a fourth fused ring.
    function dm(step) {
      const R = 25,
        d = R * Math.sin(Math.PI / 3)
      const color = [step ? teal : ink, step ? blue : ink, step ? brick : ink, step ? plum : ink]
      const X = 140 + 2 * d,
        Y = 140 + 3 * d
      return g(
        0,
        13,
        ring(140, 141, R, [1], ink, color[0]) +
          skeleton(polygon(140 + d, 103.5, R), [4], ink, 4, 1.95, color[0], [3]) +
          chain([
            [X, 91],
            [Y, 78.5],
            [X + 2 * d, 91],
            [X + 2 * d, 116],
            [X, 116],
          ]) +
          bond(X, 91, X, 66) +
          bond(X, 116, X, 141) +
          bond(X + 2 * d, 91, X + 2 * d + 15, 91) +
          left(X + 2 * d + 18, 97, 'OH', color[1], 15) +
          chain([
            [Y, 78.5],
            [Y, 53.5],
            [Y + 12.5, 53.5 - d],
            [Y + 37.5, 53.5 - d],
            [Y + 50, 53.5],
            [Y + 75, 53.5],
          ]) +
          bond(Y + 50, 53.5, Y + 37.5, 53.5 + d, 2, color[0]) +
          bond(Y + 75, 53.5, Y + 87.5, 53.5 - d) +
          bond(Y + 75, 53.5, Y + 87.5, 53.5 + d) +
          bond(Y + 75, 53.5, Y + 90, 53.5) +
          left(Y + 92, 59, 'OH', color[1], 15) +
          bond(Y, 53.5, Y - 16, 44.26) +
          right(Y - 18, 49, 'HOOC', color[2], 15) +
          bond(140 - d, 128.5, 140 - d, 103.5) +
          chain([
            [140 - d, 128.5],
            [127.5 - d, 128.5 - d],
            [102.5 - d, 128.5 - d],
            [95 - d, 120],
          ]) +
          right(76, 135, 'H₃COOC', color[3], 15) +
          chain([
            [140 - d, 153.5],
            [140 - 2 * d, 166],
            [140 - 3 * d, 153.5],
          ]) +
          bond(140 - 2 * d, 166, 140 - 2 * d, 191, 2, color[0])
      )
    }
    examFigure(
      'C2022-河北-2',
      '茯苓新酸 DM 的环、侧链和端基',
      (i) => {
        if (i < 2)
          return (
            dm(i) +
            (i
              ? left(209, 166, '双键 4 处', teal) +
                left(209, 190, '醇羟基 2 处', blue) +
                foot(235, '左下端为酯基，右上侧链含羧基')
              : foot(237, '茯苓新酸 DM　按结构核对官能团'))
          )
        return (
          head('辨清酯基和羧基') +
          rep(2, (j) => {
            const y = 79 + 86 * j,
              c = j ? brick : plum
            return (
              t(45, y + 5, j ? '羧基' : '酯基', c, 15) +
              bond(86, y, 131, y) +
              species(143, y, 'C', c, 16) +
              bond(143, y - 10, 143, y - 24, 2, c) +
              species(143, y - 34, 'O', c, 15) +
              bond(154, y, 190, y, 1, c) +
              species(201, y, 'O', c, 16) +
              bond(211, y, 247, y, 1, c) +
              species(268, y, j ? 'H' : 'CH₃', c, 16)
            )
          }) +
          foot(224, '连同 C＝C 与醇羟基，共 4 种')
        )
      },
      [
        [
          '不要把个数当成种类',
          '环上两处、两端各一处，共四个碳碳双键，只算一种。两个醇羟基也只算一种。另看图中两个含羰基的端基。',
        ],
        [
          '把羰基和相邻的氧一起看',
          String.raw`左端从碳链往外读是 $\ce{-COOCH3}$，含酯基。另一端为 $\ce{-COOH}$，按一个羧基计，其中的 $\ce{-OH}$ 不另算。总共四种，D 少算了一种。`,
        ],
      ],
      257
    )
  }

  examFigure(
    'C2022-辽宁-4',
    '苯乙炔的环和侧链',
    (i) => {
      const c = i === 1 ? teal : ink,
        d = i === 1 ? brick : ink
      return (
        head(['苯乙炔　沿侧链观察成键方式', '两部分结构对应不同反应', '把对位碳和它所连的氢也标出'][i]) +
        (i === 2
          ? dash(12, 106, 348, 106, blue, 1.4) +
            species(31, 106, 'H', blue, 15) +
            bond(40, 106, 67, 106, 1, blue)
          : '') +
        benz(111, 106, 44, 0, c) +
        bond(155, 106, 186, 106) +
        species(195, 106, 'C', d, 15) +
        bond(205, 106, 245, 106, 3, d) +
        species(255, 106, 'C', d, 15) +
        bond(265, 106, 304, 106) +
        species(314, 106, 'H', d, 15) +
        (i === 2
          ? [31, 67, 155, 195, 255, 314]
              .map(
                (x, j) =>
                  badge(x, 106 + (j === 1 || j === 2 ? 37 : 34), j + 1, 22, blue, ice, 14) +
                  (j === 1 || j === 2 ? dot(x, 106, 4, blue) : '')
              )
              .join('') + foot(200, '至少能找到 6 个共线的原子')
          : i === 1
            ? brace(65, 161, 157, '苯环可取代', c, 23) +
              brace(185, 161, 267, '三键可加成', d, 23) +
              foot(214, '三键还可被酸性高锰酸钾氧化', edge)
            : foot(191, '苯环直接连着炔基', edge))
      )
    },
    [
      [
        '区分苯环和三键',
        '苯环上的氢可以被取代。侧链中的碳碳三键可以发生加成，也能被酸性高锰酸钾氧化。因此 C 正确。',
      ],
      [
        '沿三键继续延长',
        '两个炔碳都呈直线形成键。把直线穿过苯环中心延长，还能经过苯环的对位碳及其所连的氢。图中已有六个原子共线，B 所说的五个不是上限。',
      ],
    ],
    234
  )

  {
    function erucic(x, y) {
      const row = Array.from({ length: 14 }, (_, j) => [x - j * 19, y - (j % 2 ? 0 : 11)])
      const tail = Array.from({ length: 8 }, (_, j) => [x - 247 + j * 19, y + 22 + (j % 2 ? 11 : 0)])
      return (
        chain(row, [12]) +
        chain([row[13], ...tail]) +
        bond(x, y - 11, x, y - 32, 2) +
        species(x, y - 42, 'O', ink, 15) +
        bond(x, y - 11, x + 18, y) +
        left(x + 21, y + 7, 'OH', ink, 15)
      )
    }
    examFigure(
      'C2023-天津-8',
      '芥酸的长碳链与羧基',
      (i) => {
        if (!i)
          return head('芥酸的键线式') + erucic(292, 109) + foot(192, '核对双键两端的取向和分子组成', edge)
        if (i === 1)
          return (
            head('转动整幅图，让双键水平') +
            dash(19, 104, 341, 104, gray) +
            rep(2, (j) => {
              const x = j ? 218 : 142,
                u = j ? 267 : 93
              return (
                species(x, 104, 'C', ink, 16) +
                link(x, 104, u, 60, 1, gray, 10, 10) +
                species(u, 60, 'H', gray, 15) +
                link(x, 104, u, 151, 1, teal, 10, 11) +
                t(u, 164, j ? '(CH₂)₁₁COOH' : 'CH₃(CH₂)₇', teal, 15)
              )
            }) +
            bond(154, 104, 206, 104, 2) +
            foot(214, '两段碳链位于双键同侧，呈顺式')
          )
        return (
          head('从羧基碳开始编号') +
          erucic(292, 116) +
          rep(4, (j) =>
            badge(
              [313, 64, 29, 184][j],
              [100, 77, 95, 180][j],
              [1, 13, 14, 22][j],
              29,
              j === 1 || j === 2 ? brick : blue,
              j === 1 || j === 2 ? warm : ice
            )
          ) +
          foot(216, '含 22 个碳和一个 C＝C，分子式 C₂₂H₄₂O₂')
        )
      },
      [
        [
          '沿双键画辅助线',
          '双键两端各连一个氢和一段碳链。保持这两个碳的相对位置，把双键转到水平，两段碳链都在下方，故为顺式，C 正确。',
        ],
        [
          '再按碳数核算氢数',
          String.raw`羧基碳也要计入，碳链共有 22 个碳。开链饱和一元羧酸的通式为 $\mathrm{C}_n\mathrm H_{2n}\mathrm O_2$。芥酸另含一个碳碳双键，少两个氢，所以是 $\ce{C22H42O2}$。`,
        ],
      ],
      236
    )
  }

  {
    function adductGraph(highlight) {
      // Match the trends and horizontal scale only. No inferred yields.
      const X = (n) => 32 + 2.79 * n
      return (
        left(11, 24, '占比', edge, 13) +
        (highlight
          ? tint(0.7, r(X(7), 52, X(29) - X(7), 121, warm) + r(X(70), 52, X(96) - X(70), 121, fog))
          : '') +
        arrow(21, 173, 327, 173, ink, 1.65, 6) +
        arrow(32, 174, 32, 37, ink, 1.65, 6) +
        rep(6, (j) => {
          const n = [0, 10, 30, 50, 70, 90][j],
            u = X(n)
          return l(u, 173, u, 177, ink, 1.4) + t(u, 194, n, edge, 13)
        }) +
        p('M32 173 C38 75 48 53 85 53 S131 103 159 135 S219 162 302 163', brick, 2.35, 'none', '5 3') +
        p('M32 173 C90 172 108 173 130 140 S164 62 211 59 S271 59 302 59', teal, 2.35) +
        p('M32 53 C38 144 53 163 76 167 S217 169 302 169', gray, 1.6, 'none', '2 3') +
        left(47, 130, '原料', edge, 13) +
        t(117, 54, 'Ⅰ', brick, 14) +
        t(287, 50, 'Ⅱ', teal, 14) +
        right(336, 215, '时间 / min', ink, 13)
      )
    }
    examFigure(
      'C2023-浙江（6月）-14',
      '苯基丙炔加氯化氢时反应物和产物的占比变化',
      (i) => {
        if (i < 2)
          return (
            head(i ? '先看早期，再看曲线趋于平缓时' : '原料与两种产物的占比变化示意') +
            adductGraph(i) +
            foot(244, i ? '较早时 Ⅰ 多，接近平衡时 Ⅱ 多' : '两条途径都消耗苯基丙炔与 HCl', edge)
          )
        return (
          head('两条加成途径有共同的反应物') +
          t(80, 75, '苯基丙炔', ink, 15) +
          t(80, 103, '＋ HCl', ink, 15) +
          arrow(136, 78, 240, 52, brick, 1.7, 7) +
          arrow(240, 59, 136, 85, brick, 1.7, 7) +
          arrow(136, 93, 240, 119, teal, 1.7, 7) +
          arrow(240, 126, 136, 100, teal, 1.7, 7) +
          t(183, 54, 'K₁', brick, 14) +
          t(183, 132, 'K₂', teal, 14) +
          t(278, 61, '产物 Ⅰ', brick, 15) +
          t(278, 124, '产物 Ⅱ', teal, 15) +
          frac(96, 184, 'c(Ⅱ)', 'c(Ⅰ)', 62) +
          t(154, 189, '＝', ink, 16) +
          frac(206, 184, 'K₂', 'K₁', 46) +
          right(334, 190, '定温不变', pine, 14) +
          foot(246, '两个平衡常数相除，反应物浓度约去', edge)
        )
      },
      [
        [
          '分清反应快慢与平衡组成',
          '图中产物Ⅰ先迅速增多，随后又逐渐减少。若目标为Ⅰ，应关注它在较早时达到的峰值。后期占比最高的是Ⅱ。',
        ],
        [
          '比较两个平衡常数',
          String.raw`设两种产物的平衡浓度分别为 $c_1$ 和 $c_2$。两个平衡常数的分母都是苯基丙炔与氯化氢的平衡浓度的乘积。定温时 $c_2/c_1=K_2/K_1$，增大 $\ce{HCl}$ 浓度不能增大该比值，故 C 错。`,
        ],
      ],
      266
    )
  }

  {
    function vinylOH(y, kind) {
      const end = kind === 1
      return g(
        0,
        y,
        species(85, 0, end ? 'H₃C' : 'H₂C', ink, 16) +
          bond(105, 0, 161, 0, end ? 1 : 2, end ? ink : blue) +
          species(178, 0, 'CH', ink, 16) +
          bond(196, 0, 250, 0, end ? 2 : 1, brick) +
          species(267, 0, end ? 'O' : 'OH', brick, 16)
      )
    }
    examFigure(
      'C2023-湖北-12',
      '烯醇式与酮式的键位以及炔醇加成反应',
      (i) => {
        if (!i)
          return (
            head('题中烯醇式和酮式的局部结构') +
            rep(2, (j) => {
              const y = 98 + 84 * j
              return (
                t(50, y + 5, j ? '酮式' : '烯醇式', ink, 14) +
                bond(92, y, 123, y) +
                species(141, y, j ? 'CH₂' : 'CH', ink, 15) +
                bond(161, y, 208, y, j ? 1 : 2) +
                species(218, y, 'C', ink, 16) +
                bond(230, y, 277, y) +
                species(287, y, 'R', ink, 15) +
                bond(218, y - 11, 218, y - 34, j ? 2 : 1) +
                species(218, y - 44, j ? 'O' : 'OH', ink, 15)
              )
            }) +
            foot(227, 'R 为烃基或氢', edge)
          )
        if (i === 1)
          return (
            head('对照乙炔与水加成的情形') +
            vinylOH(67, 0) +
            arrow(180, 91, 180, 125, teal, 2) +
            left(205, 114, '互变', teal) +
            vinylOH(147, 1) +
            foot(203, '羟基直接连在双键碳上') +
            foot(228, '乙烯醇可转变为乙醛', edge)
          )
        return (
          head('沿炔丙醇的三个碳追踪羟基') +
          rep(2, (j) => {
            const y = 68 + j * 86
            return (
              species(62, y, j ? 'H₂C' : 'HC', blue, 16) +
              bond(85, y, 124, y, j ? 2 : 3, blue) +
              species(138, y, j ? 'CH' : 'C', blue, 16) +
              bond(154, y, 201, y) +
              species(221, y, 'CH₂', brick, 16) +
              bond(240, y, 279, y, 1, brick) +
              species(299, y, 'OH', brick, 16)
            )
          }) +
          arrow(111, 88, 111, 130, teal, 2) +
          left(128, 114, '加一份 H₂', teal, 14) +
          foot(210, '羟基始终连着饱和碳，未形成烯醇')
        )
      },
      [
        [
          '看羟基所连的是哪个碳',
          '以 A 为例，乙炔与水加成，先得到羟基连在双键碳上的乙烯醇。再经烯醇式与酮式的互变，生成乙醛。',
        ],
        [
          '识别不需要互变的反应',
          String.raw`B 中碳碳三键变为双键，$\ce{-CH2OH}$ 保持不变。羟基所连的碳始终只形成单键，不能把产物当成烯醇，故选 B。`,
        ],
      ],
      248
    )
  }

  {
    // The variable substituents distinguish this close-up of the
    // flavanone unit from a proposed structure for the whole glycoside.
    function aglycone(x, y, focus) {
      const R = 29,
        d = R * Math.sin(Math.PI / 3),
        c = focus ? teal : ink
      return g(
        x,
        y,
        benz(0, 0, R, -90, c) +
          bond(-d, -14.5, -2 * d, -29) +
          right(-2 * d - 2, -24, 'R¹O', ink, 15) +
          bond(0, 29, 0, 47) +
          species(0, 57, 'R²', ink, 14) +
          skeleton(polygon(2 * d, 0, R), [], ink, 4, 2, ink, [4]) +
          species(2 * d, -29, 'O', ink, 15) +
          bond(2 * d, 29, 2 * d, 52, 2, focus ? brick : ink) +
          species(2 * d, 63, 'O', focus ? brick : ink, 15) +
          bond(3 * d, -14.5, 4 * d, -29) +
          benz(5 * d, -43.5, R, -90, c) +
          bond(6 * d, -58, 7 * d, -72.5) +
          left(7 * d + 3, -70, 'OCH₃', ink, 14) +
          bond(6 * d, -29, 7 * d, -14.5) +
          left(7 * d + 3, -7, 'OH', ink, 15)
      )
    }
    examFigure(
      'C2023-重庆-7',
      '橙皮苷题图中与糖基相连的芳环和含氧环局部',
      (i) => {
        if (i !== 1)
          return (
            head(i ? '按足量氢气的题设找出 π 键' : '芳环和相邻含氧环的局部结构') +
            aglycone(98, 123, i) +
            (i
              ? right(339, 167, '苯环 2 个', teal) +
                right(339, 192, '酮羰基 1 个', brick) +
                foot(225, '苯环和酮羰基都能发生催化加氢')
              : foot(224, 'R¹ 表示糖基，R² 表示其余取代基', edge))
          )
        return (
          head('比较羟基所连的碳　其余支链省略') +
          benz(78, 113, 33) +
          bond(106.58, 96.5, 135, 80) +
          species(150, 74, 'OH', teal, 15) +
          ring(246, 111, 33) +
          species(246, 78, 'O', ink, 14) +
          bond(274.58, 127.5, 296, 140, 1, brick) +
          species(311, 148, 'OH', brick, 15) +
          t(98, 181, '芳环上的酚羟基', teal, 14) +
          t(259, 181, '糖环局部的醇羟基', brick, 14) +
          foot(225, '水溶液中的 NaOH 不能使两者都成盐', edge)
        )
      },
      [
        [
          '先辨羟基',
          '羟基直接连在苯环上时，表现出酚的性质，可与氢氧化钠反应。糖环中的羟基属于醇羟基，在题给水溶液中不能同样处理，因此 B 错。',
        ],
        [
          '再辨不饱和结构',
          String.raw`芳环能在一定条件下催化加氢。中间含氧环还带有酮羰基，其中的 $\ce{C=O}$ 也可加氢变为 $\ce{-CH(OH)-}$。故题给条件下各处 $\pi$ 键都可断裂，选 C。`,
        ],
      ],
      248
    )
  }

  {
    function limonene(x, y, show) {
      const R = 49,
        h = R * Math.sin(Math.PI / 3),
        c = show ? teal : ink
      const route = [
        [-2.5 * R, -h],
        [-2 * R, 0],
        [-R, 0],
        [-R / 2, h],
        [R / 2, h],
        [R, 0],
      ]
      const outside = [
        [-7, -21],
        [-18, 4],
        [2, -21],
        [-10, 32],
        [10, 32],
        [0, -21],
      ]
      return g(
        x,
        y,
        ring(0, 0, R, [0], ink, c, 0) +
          bond(R, 0, 2 * R, 0) +
          bond(-R, 0, -2 * R, 0) +
          bond(-2 * R, 0, -2.5 * R, -h, 2, c) +
          bond(-2 * R, 0, -2.5 * R, h) +
          (show
            ? [1, 2, 3].map((k) => bond(...route[k], ...route[k + 1], 1, brick)).join('') +
              route
                .map(([a, b], j) => badge(a + outside[j][0], b + outside[j][1], j + 1, 21, pine, fog))
                .join('')
            : '')
      )
    }
    examFigure(
      'C2024-天津-9',
      '柠檬烯中环内和侧链上的碳碳键',
      (i) => {
        if (i !== 2)
          return (
            head(i ? '沿较短路径，从侧链双键数到环内双键' : '柠檬烯的键线式') +
            limonene(200, 113, i) +
            foot(220, i ? '两处双键之间还隔着 3 根单键' : '观察两处不饱和结构的相对位置', edge)
          )
        return (
          head('与共轭二烯烃的键序比较') +
          rep(2, (j) => {
            const n = j ? 6 : 4,
              x0 = j ? 41 : 97,
              y = 77 + j * 88
            return (
              rep(
                n,
                (k) =>
                  species(x0 + 56 * k, y, 'C', ink, 15) +
                  (k === n - 1
                    ? ''
                    : bond(
                        x0 + 56 * k + 9,
                        y,
                        x0 + 56 * k + 47,
                        y,
                        !k || k === n - 2 ? 2 : 1,
                        !k || k === n - 2 ? teal : brick
                      ))
              ) + foot(y + 33, j ? '柠檬烯的局部　中间有饱和碳' : '共轭二烯烃　双、单、双', j ? brick : pine)
            )
          }) +
          foot(230, '不能按共轭二烯烃推断 1,4-加成', edge)
        )
      },
      [
        [
          '给局部碳链编号',
          '沿较短的路径追踪，1 与 2、5 与 6 之间是双键。2 到 5 之间依次为三根单键，3、4 号碳都是饱和碳。',
        ],
        [
          '检查共轭所需的连续结构',
          String.raw`共轭二烯烃中相邻双键之间只隔一根单键，形成 $\ce{C=C-C=C}$ 片段。柠檬烯没有这段结构，不能据此发生 1,4-加成，C 错。`,
        ],
      ],
      250
    )
  }

  {
    function ethene(x, y) {
      return (
        species(x - 41, y, 'H₂C', ink, 16) +
        bond(x - 24, y, x + 24, y, 2) +
        species(x + 41, y, 'CH₂', ink, 16)
      )
    }
    examFigure(
      'C2024-广西-10',
      '题设极性试剂与乙烯加成的分步模型',
      (i) => {
        if (!i)
          return (
            head('按题设模型判断两端的电性') +
            ethene(87, 95) +
            t(180, 100, '＋', ink, 18) +
            species(232, 95, 'Z', brick, 16) +
            species(307, 95, 'Y', blue, 16) +
            bond(245, 95, 294, 95) +
            t(232, 69, 'δ⁺', brick, 16) +
            t(307, 69, 'δ⁻', blue, 16) +
            arrow(180, 122, 180, 155, teal, 2) +
            foot(185, '第一步慢，第二步快', edge) +
            foot(218, '若将乙烯通入氯水，可能生成什么？')
          )
        if (i === 1)
          return (
            head('氯水中含有次氯酸') +
            species(74, 104, 'H', ink, 17) +
            bond(86, 104, 157, 104) +
            species(168, 104, 'O', blue, 17) +
            bond(180, 104, 262, 104) +
            species(278, 104, 'Cl', brick, 17) +
            t(168, 73, 'δ⁻', blue, 17) +
            t(278, 73, 'δ⁺', brick, 17) +
            brace(58, 129, 184, '对应 Y 端', blue, 26) +
            brace(255, 129, 301, '对应 Z 端', brick, 26) +
            foot(211, '在 O—Cl 键中，电子对偏向氧原子', edge)
          )
        return (
          head('把 Cl 和 OH 分别接到两个碳上') +
          ethene(180, 72) +
          arrow(139, 89, 139, 130, teal, 2) +
          arrow(221, 89, 221, 130, teal, 2) +
          species(139, 153, 'CH₂', ink, 16) +
          species(221, 153, 'CH₂', ink, 16) +
          bond(156, 153, 204, 153) +
          bond(69, 153, 120, 153, 1, brick) +
          species(55, 153, 'Cl', brick, 16) +
          bond(240, 153, 290, 153, 1, blue) +
          species(306, 153, 'OH', blue, 16) +
          foot(210, '乙烯两端等效，得到同一种氯乙醇')
        )
      },
      [
        [
          '找到氯水中的极性分子',
          String.raw`氯水中存在 $\ce{HClO}$。把次氯酸写成 $\ce{H-O-Cl}$，由氧对价电子的吸引力较强，判断氯端带部分正电。`,
        ],
        [
          '按题设推断可能产物',
          String.raw`只判断产物的连接关系。碳碳双键变单键，两个碳分别与 $\ce{Cl}$ 和 $\ce{OH}$ 相连，可得到 $\ce{ClCH2CH2OH}$。B 排除了这种可能，故错误。`,
        ],
      ],
      242
    )
  }

  {
    function piperonyl(x, y, Y, focus) {
      const R = 23,
        d = R * Math.sin((Math.PI / 6) * 2),
        c = focus === 1 ? teal : ink,
        h = focus === 2 ? brick : ink
      return g(
        x,
        y,
        benz(0, 0, R) +
          chain(
            [
              [-d, -11.5],
              [-42, -19],
              [-56, 0],
              [-42, 19],
              [-d, 11.5],
            ],
            [],
            c
          ) +
          species(-42, -19, 'O', c, 14) +
          species(-42, 19, 'O', c, 14) +
          bond(d, 11.5, d + 17, 21, 1, c) +
          left(d + 19, 30, 'NO₂', c, 14) +
          (Y
            ? bond(d, -11.5, d + 17, -21, 1, h) + left(d + 19, -19, 'COOH', h, 14)
            : chain(
                [
                  [d, -11.5],
                  [2 * d, -23],
                  [3 * d, -11.5],
                  [4 * d, -23],
                ],
                [2],
                ink,
                h
              ))
      )
    }
    examFigure(
      'C2024-广西-4',
      '从 X 到 6-硝基胡椒酸 Y 的结构变化',
      (i) => {
        return (
          head(['氧化前后对照两种结构', '标出 X 与 Y 共有的部分', '只比较上方发生变化的侧链'][i]) +
          piperonyl(73, 103, false, i) +
          piperonyl(259, 103, true, i) +
          arrow(155, 101, 190, 101, edge, 1.85) +
          t(79, 166, i === 2 ? 'X　碳碳双键' : 'X', i === 2 ? brick : ink, 15) +
          t(263, 166, i === 2 ? 'Y　羧基' : 'Y', i === 2 ? brick : ink, 15) +
          foot(
            209,
            [
              '比较官能团的个数和反应性',
              '左边各有 2 个醚键，右下各有 1 个硝基',
              '各再添 1 个官能团，二者总数均为 4',
            ][i],
            i ? pine : edge
          )
        )
      },
      [
        [
          '保留部分成对计数',
          '两个结构的左侧五元环各有两个氧，每个氧都与两个碳相连，各算一个醚键。苯环右下还各连一个硝基。',
        ],
        [
          '变化部分分别计数',
          String.raw`X 的碳碳双键与 Y 的羧基各算一个官能团，总数都是 $2+1+1=4$，A 正确。只有 X 保留了可按烯烃方式发生加聚的碳碳双键。`,
        ],
      ],
      231
    )
  }

  {
    function enonePair(x, y, alcohol, step) {
      const R = 26,
        d = R * Math.sin(Math.PI / 3)
      return g(
        x,
        y,
        ring(0, 0, R, [2], ink, step ? brick : ink) +
          skeleton(polygon(2 * d, 0, R), [], ink, 4, 1.95, ink, [4]) +
          bond(-d, 13, -d - 18, 23, 2) +
          species(-d - 26, 28, 'O', ink, 15) +
          bond(d, -13, d, -43, 1, step ? teal : ink) +
          left(d - 5, -48, alcohol ? 'CH₂OH' : 'COOC₂H₅', step ? teal : ink, 14)
      )
    }
    examFigure(
      'C2024-江苏-9',
      '药物中间体 Y 和 Z 的稠合双环',
      (i) => {
        if (i < 2)
          return (
            head(i ? '比较桥头取代基与环内双键' : '由 Y 转化为 Z') +
            enonePair(67, 114, false, i) +
            enonePair(236, 114, true, i) +
            arrow(144, 114, 172, 114, edge, 2) +
            t(89, 181, 'Y', ink, 16) +
            t(258, 181, 'Z', ink, 16) +
            foot(218, i ? '酯基变为羟甲基，碳碳双键保留' : '哪些结构变化，哪些结构保留？', edge)
          )
        return (
          head('观察两种分子共有的烯键') +
          t(41, 94, 'Y', ink, 15) +
          t(116, 94, 'Z', ink, 15) +
          arrow(44, 107, 68, 132, teal, 1.8) +
          arrow(111, 107, 87, 132, teal, 1.8) +
          t(78, 155, 'C＝C', brick, 16) +
          arrow(111, 142, 181, 87, brick, 1.9) +
          arrow(111, 148, 181, 172, brick, 1.9) +
          tube(207, 115, '#99598e', 67, 29, 0.63) +
          tube(308, 115, 'water', 67, 29, 0.63) +
          arrow(230, 89, 285, 89, gray, 1.6) +
          t(257, 73, '氧化', plum, 14) +
          t(258, 163, 'Br₂ 加成', brick, 14) +
          t(258, 192, '橙色也褪去', edge, 14) +
          foot(226, 'Y、Z 都能使酸性高锰酸钾溶液褪色')
        )
      },
      [
        [
          '先辨认共同结构',
          '环上方的酯基转化为羟甲基，但左侧环中的碳碳双键及酮羰基仍在。红色标出的是碳碳双键。',
        ],
        [
          '由共同结构推反应',
          '两者都含碳碳双键，可被酸性高锰酸钾氧化，D 正确。同一处双键也可与溴发生加成，所以 C 排除 Z 的说法错误。',
        ],
      ],
      247
    )
  }

  {
    function xPhenol(x, y, i) {
      const R = 25,
        d = R * Math.sin(Math.PI / 3),
        c = i ? teal : ink
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(d, -12.5, 2 * d, -25) +
          left(2 * d + 2, -21, 'CHO', i ? brick : ink, 15) +
          bond(d, 12.5, 2 * d, 25) +
          left(2 * d + 2, 31, 'OH', c, 15) +
          bond(-d, 12.5, -2 * d, 25) +
          right(-2 * d - 2, 31, 'HO', c, 15) +
          chain(
            [
              [-d, -12.5],
              [-2 * d, -25],
              [-3 * d, -12.5],
              [-4 * d, -25],
              [-5 * d, -12.5],
            ],
            [2]
          ) +
          bond(-4 * d, -25, -4 * d, -50) +
          bond(0, -25, 0, -70) +
          bond(0, -70, -18, -80, 2, i ? brick : ink) +
          species(-26, -85, 'O', i ? brick : ink, 15) +
          bond(0, -70, 1.4 * d, -93) +
          benz(2.4 * d, -105.5, R) +
          bond(1.4 * d, -118, 0.4 * d, -130.5) +
          species(0.4 * d, -130.5, 'O', i ? blue : ink, 15) +
          bond(0.4 * d, -140, 0.4 * d, -155, 1, i ? blue : ink) +
          bond(2.4 * d, -130.5, 2.4 * d, -147) +
          species(2.4 * d, -156, 'Cl', ink, 15) +
          bond(3.4 * d, -118, 4.4 * d, -130.5) +
          bond(3.4 * d, -93, 4.4 * d, -80.5) +
          left(4.4 * d + 2, -74, 'Cl', ink, 15) +
          bond(2.4 * d, -80.5, 2.4 * d, -63) +
          species(2.4 * d, -54, 'OH', c, 15)
      )
    }
    examFigure(
      'C2024-河北-5',
      '天然产物 X 的芳环和不饱和侧链',
      (i) => {
        if (!i) return xPhenol(178, 171, 0) + foot(246, '从 X 的结构判断反应性与空间异构', edge)
        if (i === 1)
          return (
            xPhenol(119, 173, 1) +
            left(252, 57, '酚羟基', teal, 14) +
            left(252, 97, '醚键', blue, 14) +
            left(252, 137, '醛基', brick, 14) +
            left(252, 177, '酮羰基', brick, 14) +
            foot(243, '含氧官能团有 4 种，酚羟基可使 FeCl₃ 显色')
          )
        return (
          head('展开侧链双键两端的取代基') +
          species(140, 112, 'C', ink, 16) +
          bond(150, 112, 209, 112, 2) +
          species(219, 112, 'C', ink, 16) +
          rep(2, (j) => {
            const y = j ? 166 : 59
            return link(140, 112, 65, y, 1, brick, 9, 20) + species(65, y, 'H₃C', brick, 16)
          }) +
          link(219, 112, 289, 59, 1, ink, 9, 10) +
          species(289, 59, 'H', ink, 15) +
          link(219, 112, 290, 166, 1, ink, 9, 27) +
          species(290, 166, 'CH₂Ar', ink, 15) +
          foot(212, '左侧碳连两个相同的甲基，无顺反异构') +
          foot(242, 'Ar 表示其余芳基部分', edge)
        )
      },
      [
        [
          '沿氧原子逐个排查',
          '直接连在芳环上的羟基均为酚羟基。左上还有醚键，右下有醛基，两芳环之间为酮羰基，共四种含氧官能团。',
        ],
        [
          '双键两端分别比较',
          '双键右端连接氢和一段碳链，左端却连接两个甲基。只要有一端的两个取代基相同，就不满足顺反异构的条件，所以 D 错。',
        ],
      ],
      264
    )
  }

  {
    function prolineRing(x, y, saturated, step) {
      const c = step && !saturated ? brick : ink
      const path = [
        [0, 0],
        [37, -12],
        [59, 18],
        [37, 48],
        [0, 36],
      ]
      return g(
        x,
        y,
        skeleton(path, saturated ? [] : [1], ink, 4.4, 2, c) +
          species(-5, 36, 'HN', ink, 15) +
          bond(37, 48, 49, 68) +
          left(49, 81, 'COOH', ink, 14) +
          bond(37, -12, 59, -33) +
          ring(79, -44.55, 23.1, saturated ? [] : [0, 2, 4], ink, step && !saturated ? teal : ink)
      )
    }
    examFigure(
      'C2025-上海-26',
      '反应 6 中有机物 F 和 G 的两个环',
      (i) => {
        if (i === 1)
          return (
            head('先核对六元环上的氢数') +
            benz(75, 103, 36, 0, teal) +
            bond(39, 103, 17, 103) +
            arrow(126, 103, 218, 103, teal, 2.2) +
            t(172, 84, '＋3H₂', teal, 15) +
            ring(291, 103, 36, [], ink, ink, 0) +
            bond(255, 103, 232, 103) +
            t(75, 171, '苯基　C₆H₅', ink, 14) +
            t(284, 171, '环己基　C₆H₁₁', ink, 14) +
            foot(220, '保留与五元环相连的键，六元环增加 6 个氢')
          )
        return (
          head(i ? '再看五元环，羧基保持不变' : '第（8）小题　比较 F 和 G') +
          prolineRing(43, 116, false, i) +
          prolineRing(232, 116, true, i) +
          arrow(134, 130, 196, 130, teal, 2) +
          t(35, 196, 'F', ink, 16) +
          t(224, 196, 'G', ink, 16) +
          foot(239, i ? '另有 1 个双键加氢，两处共加 4 份 H₂' : '反应 6 需要什么条件？', edge)
        )
      },
      [
        [
          '按氢数核对芳环变化',
          String.raw`F 的苯基变为 G 的环己基，碳原子数不变，增加了六个氢原子。每个这样的芳环需要三分子 $\ce{H2}$。`,
        ],
        [
          '五元环再加一份',
          String.raw`五元环内的碳碳双键也变为单键，另需一分子 $\ce{H2}$。两处都要加氢，条件可写氢气、镍催化、加热加压。`,
        ],
      ],
      260
    )
  }

  {
    function fungalEster(focus) {
      const R = 23,
        d = R * Math.sin(Math.PI / 3)
      const chainPts = Array.from({ length: 10 }, (_, j) => [55 + d * j, 86 - (j % 2) * 11.5])
      const x = 55 + d * 10,
        y = 132
      const c = focus === 1 ? teal : ink,
        h = focus === 1 ? brick : ink
      return (
        bond(55, 86, 37, 76, 1, h) +
        right(33, 81, 'HO', h, 14) +
        bond(55, 86, 55, 103, 2, h) +
        species(55, 113, 'O', h, 14) +
        chain(chainPts, [3, 5], ink, focus === 2 ? brick : ink) +
        [2, 6, 8].map((k) => bond(...chainPts[k], 55 + d * k, 109)).join('') +
        bond(55 + d * 7, 74.5, 55 + d * 7, 55, 1, c) +
        species(55 + d * 7, 46, 'OH', c, 14) +
        bond(x - d, 74.5, x - d, 55, 2) +
        species(x - d, 46, 'O', ink, 14) +
        bond(x - d, 74.5, x, 86) +
        species(x, 86, 'O', ink, 14) +
        bond(x, 95, x, 109) +
        skeleton(polygon(x, y, R), [], ink, 4, 1.95, ink, [1]) +
        bond(x - d, y + 11.5, x - 2 * d, y + 23) +
        bond(x, y + 23, x, y + 39, 1, c) +
        species(x, y + 49, 'OH', c, 14) +
        skeleton(polygon(x + 2 * d, y, R), [0, 2, 4], ink, 4, 1.95, focus === 2 ? blue : ink) +
        bond(x + 2 * d, y - 23, x + 2 * d, y - 46) +
        bond(x + 3 * d, y - 11.5, x + 4 * d, y - 23)
      )
    }
    examFigure(
      'C2025-云南-6',
      '真菌成分 Z 的长碳链与稠合环结构',
      (i) =>
        head(['有机物 Z 的键线式', '左侧的羧基与两处醇羟基', '区别链上的双键和苯环内的化学键'][i]) +
        fungalEster(i) +
        (i === 2 ? left(18, 161, '2 个烯键', brick, 15) + left(18, 191, '1 个苯环', blue, 15) : '') +
        foot(
          229,
          [
            '检查含氧官能团和不饱和结构',
            '羟基能和乙酸酯化，羧基能和乙醇酯化',
            '每摩尔 Z 在题设条件下消耗 2 mol Br₂',
          ][i],
          edge
        ),
      [
        [
          '分别找到醇和酸的反应部位',
          '中间碳链与左侧六元环上各有一个醇羟基，可以和乙酸酯化。最左端的羧基可与乙醇酯化，也能和碳酸氢钠反应。',
        ],
        [
          '按题设条件数耗溴量',
          String.raw`在溴的四氯化碳溶液中，链上的两个碳碳双键各加成一分子 $\ce{Br2}$。苯环内的键不能另按三个烯键计算。因此 $1\,\mathrm{mol}$ Z 消耗 $2\,\mathrm{mol}$ 溴，D 错。`,
        ],
      ],
      250
    )
  }

  {
    function bridge(x, y, alcohol, focus) {
      // Project two two-carbon bridges and one one-carbon bridge.
      // The white underpass separates the rear edge from the front bond.
      const pts = [
        [0, 26],
        [-47, 38],
        [-22, -3],
        [25, -14],
        [69, -3],
        [45, 38],
        [0, -62],
      ]
      const c = focus ? brick : ink
      const methyl = alcohol ? bond(45, 38, 73, 30) + species(87, 26, 'OH', ink, 15) : ''
      return g(
        x,
        y,
        chain(pts.slice(0, 6)) +
          (alcohol ? bond(45, 38, 0, 26) : bond(45, 38, 0, 26, 2, c)) +
          l(0, 21, 0, -40, paper, 8) +
          bond(0, 26, 0, -62, 1, c) +
          bond(0, -62, 25, -14) +
          methyl +
          (focus ? dot(0, 26, 4.5, brick) + dot(25, -14, 4.5, brick) : '')
      )
    }
    function orbitals(x, y, tilt) {
      return g(
        x,
        y,
        (tilt ? '' : rep(2, (j) => ellipse(0, j ? 22 : -22, 24, 9, j ? ice : fog, light, 1.5))) +
          rep(2, (j) => {
            const a = j ? 18 : -18
            return g(
              a,
              0,
              rep(2, (k) =>
                j && tilt && k
                  ? tint(0.45, ellipse(0, 14, 10, 12, '#86bcd2', edge, 1.3))
                  : ellipse(0, k ? 22 : -22, 13, 18, k ? '#86bcd2' : '#8edabb', edge, 1.3)
              ),
              j ? tilt : 0
            )
          }) +
          bond(-18, 0, 18, 0) +
          species(-18, 0, 'C', ink, 15) +
          species(18, 0, 'C', ink, 15)
      )
    }
    examFigure(
      'C2025-湖北-11',
      '桥头烯烃 Ⅰ 与相应醇 Ⅱ 的桥环骨架',
      (i) => {
        if (!i)
          return (
            head('两个桥环化合物') +
            bridge(67, 119, false, false) +
            bridge(230, 119, true, false) +
            t(76, 190, 'Ⅰ', ink, 16) +
            t(244, 190, 'Ⅱ', ink, 16) +
            foot(225, '图中交叉处的短空隙表示前后遮挡', edge)
          )
        if (i === 1)
          return (
            head('先核对 Ⅰ 的碳数和不饱和度') +
            bridge(86, 122, false, true) +
            left(201, 76, '7 个碳', ink, 15) +
            left(201, 112, '2 个独立环', ink, 15) +
            left(201, 148, '1 个碳碳双键', brick, 15) +
            foot(199, '氢原子数　16 − 2 × 3 ＝ 10') +
            foot(227, '分子式为 C₇H₁₀', edge)
          )
        return (
          head('比较形成 π 键的 p 轨道　示意') +
          orbitals(87, 99, 0) +
          orbitals(269, 99, 44) +
          t(87, 164, '平行，易重叠', teal, 14) +
          t(269, 164, '扭转，重叠减少', brick, 14) +
          foot(210, '短桥限制桥头碳的成键方向，Ⅰ 稳定性较低')
        )
      },
      [
        [
          '数碳时留意桥的遮挡',
          String.raw`Ⅰ 有两个桥头碳，三条桥上分别还有 2、2、1 个碳。比七碳链状烷烃少六个氢，所以分子式为 $\ce{C7H10}$。`,
        ],
        [
          '联系双键的空间要求',
          String.raw`普通烯烃的两个 $p$ 轨道平行，能有效侧向重叠。Ⅰ 的短桥使双键难以保持正常的平面构型，环张力大，$\pi$ 键重叠也受影响。B 正确。`,
        ],
      ],
      247
    )
  }

  {
    function ionicTail(x, y, i) {
      return g(
        x,
        y,
        chain(
          [
            [0, 0],
            [38, -23],
            [76, 0],
            [114, -23],
            [152, 0],
          ],
          [2],
          ink,
          i ? teal : ink
        ) +
          skeleton(
            [
              [152, 0],
              [184, -15],
              [211, 13],
              [191, 47],
              [157, 40],
            ],
            [1, 3]
          ) +
          species(152, 0, 'N', ink, 15) +
          species(215, 13, 'NH', ink, 15) +
          t(218, -1, '⊕', plum, 14) +
          left(238, 18, 'CF₃SO₃⁻', plum, 15)
      )
    }
    examFigure(
      'C2025-贵州-7',
      '题给离子液体中阳离子侧链和阴离子的结构',
      (i) => {
        if (!i)
          return (
            head('阳离子和阴离子') + ionicTail(23, 104, 0) + foot(198, '观察侧链上与双键碳相连的原子', edge)
          )
        if (i === 1)
          return (
            head('标出双键两侧的非氢取代基') +
            dash(56, 164, 218, 66, gray, 1.4) +
            ionicTail(23, 139, 1) +
            t(58, 85, '乙基一端', blue, 14) +
            arrow(58, 95, 61, 109, blue, 1.7, 6) +
            t(233, 88, '含氮环一端', brick, 14) +
            arrow(212, 96, 182, 128, brick, 1.7, 6) +
            foot(229, '两个取代基在虚线异侧')
          )
        return (
          head('展开隐含的氢，双键转到水平') +
          species(139, 120, 'C', ink, 16) +
          species(221, 120, 'C', ink, 16) +
          bond(150, 120, 210, 120, 2, teal) +
          link(139, 120, 63, 67, 1, blue, 11, 23) +
          species(63, 67, 'C₂H₅', blue, 15) +
          link(139, 120, 63, 173, 1, ink, 11, 10) +
          species(63, 173, 'H', ink, 15) +
          link(221, 120, 300, 67, 1, ink, 11, 10) +
          species(300, 67, 'H', ink, 15) +
          link(221, 120, 300, 173, 1, brick, 11, 29) +
          species(300, 173, '含氮环', brick, 15) +
          foot(225, '两氢也位于双键异侧，应为反式')
        )
      },
      [
        [
          '给侧链双键作延长线',
          '沿绿色双键向两端延长。乙基在虚线的上方，含氮环在下方。判断时只比较这根双键两端的取代基。',
        ],
        [
          '用两个氢复核',
          '双键的每个碳还各连一个氢。转动整幅图可见两氢在双键的异侧，故侧链是反式，B 判断为顺式有误。',
        ],
      ],
      248
    )
  }

  {
    function arylEthyne(x, y, product, focus) {
      const R = 26,
        d = R * Math.sin(Math.PI / 3),
        c = focus ? brick : ink
      return g(
        x,
        y,
        benz(0, 0, R, 0, focus === 2 ? teal : ink) +
          bond(-13, -d, -23, -d - 18) +
          right(-21, -d - 21, 'H₃CO', ink, 14) +
          bond(R, 0, 46, 0) +
          species(55, 0, 'C', c, 14) +
          bond(63, 0, 93, 0, 3, c) +
          (product
            ? species(102, 0, 'C', c, 14) +
              bond(110, 0, 137, 0) +
              ring(137 + d, 13, R) +
              skeleton(polygon(137 + 2 * d, -26, R), [], ink, 4, 1.95, ink, [3]) +
              bond(137, -0.1, 130, -21) +
              right(135, -24, 'HO', ink, 15) +
              bond(137 + 3 * d, -13, 155 + 3 * d, -3, 2) +
              species(164 + 3 * d, 2, 'O', ink, 15)
            : species(106, 0, 'CH', c, 14))
      )
    }
    examFigure(
      'C2026-江苏-11',
      'X 和甾类药物中间体 Z 的结构比较',
      (i) => {
        if (i < 2)
          return (
            head(i ? '定位 X 和 Z 都保留的三键' : '转化前后　比较 X 和 Z') +
            t(29, 88, 'X', ink, 16) +
            arylEthyne(155, 88, false, i) +
            t(29, 188, 'Z', ink, 16) +
            arylEthyne(92, 188, true, i) +
            foot(256, i ? '三键与 Br₂ 加成，溴的四氯化碳溶液褪色' : '观察含氧侧链及其附近的碳碳键', edge)
          )
        return (
          head('若 X 完全加氢，按两部分计数') +
          arylEthyne(154, 107, false, 2) +
          brace(122, 151, 182, '苯环', teal, 22) +
          brace(199, 151, 275, '三键', brick, 22) +
          t(152, 202, '3H₂', teal, 16) +
          t(237, 202, '2H₂', brick, 16) +
          foot(250, '1 mol X 最多可与 5 mol H₂ 加成')
        )
      },
      [
        [
          '先找共同的反应部位',
          String.raw`X 末端的炔氢被取代，碳碳三键保留在 Z 中。两者都能与 $\ce{Br2}$ 加成，使溴的四氯化碳溶液褪色。A 正确。`,
        ],
        [
          '三键比双键多加一份氢',
          String.raw`X 含一个苯环和一个碳碳三键。完全加氢时，苯环需三份氢气，三键需两份。因此 $1\,\mathrm{mol}$ X 最多消耗 $5\,\mathrm{mol}$ 氢气。`,
        ],
      ],
      277
    )
  }

  {
    function carbazole(x, y, R, vinyl) {
      const h = R * Math.sin(Math.PI / 3)
      return g(
        x,
        y,
        ring(-1.5 * R, 0, R, [1, 3, 5], ink, ink, 0) +
          ring(1.5 * R, 0, R, [1, 3, 5], ink, ink, 0) +
          bond(-R / 2, 0, R / 2, 0) +
          bond(-R, -h, 0, -h - 0.65 * R) +
          bond(R, -h, 0, -h - 0.65 * R) +
          species(0, -h - 0.65 * R, 'N', ink, 15) +
          (vinyl
            ? bond(0, -h - 0.65 * R - 10, 0, -h - 1.9 * R, 1, teal) +
              bond(0, -h - 1.9 * R, h, -h - 2.4 * R, 2, teal)
            : bond(0, -h - 0.65 * R - 10, 0, -h - 0.65 * R - 25) +
              species(0, -h - 0.65 * R - 33, 'H', ink, 15))
      )
    }
    examFigure(
      'C2026-河北-6',
      '由咔唑与乙炔生成 N-乙烯基咔唑',
      (i) => {
        if (!i)
          return (
            head('咔唑与乙炔反应生成 X') +
            carbazole(73, 139, 23, false) +
            t(179, 109, '＋C₂H₂', ink, 15) +
            arrow(141, 132, 213, 132, teal, 2) +
            carbazole(282, 139, 23, true) +
            t(73, 198, '咔唑', ink, 15) +
            t(282, 198, 'X', ink, 15)
          )
        if (i === 1)
          return (
            head('沿氮原子追踪乙炔的两个碳') +
            t(180, 75, '咔唑中的 N—H', ink, 15) +
            t(180, 107, '＋ HC≡CH', blue, 16) +
            arrow(180, 122, 180, 149, teal, 2) +
            t(180, 178, '环上 N—CH＝CH₂', teal, 17) +
            foot(224, '各原子都进入 X，碳碳双键可加聚', edge)
          )
        return (
          head('判断 N 上新接的乙烯基') +
          species(139, 113, 'C', ink, 16) +
          species(216, 113, 'C', ink, 16) +
          bond(150, 113, 205, 113, 2, teal) +
          link(139, 113, 69, 61, 1, ink, 10, 10) +
          species(69, 61, 'H', ink, 15) +
          link(139, 113, 69, 165, 1, ink, 10, 28) +
          species(69, 165, '环上 N', ink, 15) +
          rep(2, (j) => {
            const y = j ? 165 : 61
            return link(216, 113, 296, y, 1, brick, 10, 10) + species(296, y, 'H', brick, 15)
          }) +
          foot(221, '末端碳连接两个氢，不能构成顺反异构')
        )
      },
      [
        [
          '核对加成前后组成',
          String.raw`从成键变化看，咔唑的 $\ce{N-H}$ 加到乙炔的两个碳上，得到 $\ce{-N-CH=CH2}$ 片段。原子利用率为 $100\%$，留下的双键仍能参与加聚。`,
        ],
        [
          '给末端碳补氢',
          String.raw`$\ce{-CH=CH2}$ 的末端碳连接两个相同的氢。只有双键两端的碳各连两个不同基团，才可能出现顺反异构。C 的说法错误。`,
        ],
      ],
      245
    )
  }

  {
    function diene(x, y, numbers) {
      const u = 27,
        h = 31
      return g(
        x,
        y,
        chain(
          [
            [u, -h],
            [0, -h / 2],
            [0, h / 2],
            [u, h],
          ],
          [0, 2],
          ink,
          numbers ? teal : ink
        ) +
          bond(0, h / 2, -u, h) +
          (numbers
            ? [
                [29, -49],
                [-20, -16],
                [-20, 12],
                [29, 53],
              ]
                .map(([a, b], j) => badge(a, b, j + 1, 20, pine, fog))
                .join('')
            : '')
      )
    }
    function cycloadduct(x, y, alkyne) {
      const R = 35,
        d = R * Math.sin(Math.PI / 3)
      return g(
        x,
        y,
        ring(0, 0, R, alkyne ? [1, 4] : [4], ink, teal) +
          bond(-d, 17.5, -2 * d, 35) +
          bond(d, -17.5, d + 19, -28) +
          left(d + 20, -23, 'CHO', ink, 14) +
          (alkyne ? bond(0, -R, d, -17.5, 1, brick) + bond(0, R, d, 17.5, 1, brick) : '')
      )
    }
    examFigure(
      'C2026-浙江（1月）-9',
      '共轭二烯 X 与丙烯醛 Y 的环加成及反应物替换',
      (i) => {
        if (!i)
          return (
            head('题给的环加成　醛基简写为 CHO') +
            diene(47, 106, 0) +
            t(93, 111, '＋', ink, 16) +
            bond(115, 95, 115, 129, 2) +
            bond(115, 95, 132, 85) +
            left(134, 89, 'CHO', ink, 14) +
            arrow(149, 118, 193, 118, teal, 1.9) +
            cycloadduct(251, 106, false) +
            t(47, 174, 'X', ink, 16) +
            t(119, 174, 'Y', ink, 16) +
            t(251, 174, 'Z', ink, 16) +
            foot(219, '若用 HC≡CCHO 代替 Y，环内的键如何变化？', edge)
          )
        if (i === 1)
          return (
            head('让二烯的 1、4 号碳靠近两个炔碳') +
            diene(103, 116, 1) +
            species(222, 92, 'C', blue, 15) +
            bond(222, 101, 222, 132, 3, blue) +
            species(222, 142, 'C', blue, 15) +
            bond(222, 83, 222, 62) +
            species(231, 51, 'CHO', ink, 15) +
            bond(222, 152, 222, 172) +
            species(222, 182, 'H', ink, 14) +
            dash(133, 85, 211, 92, brick, 2, '5 3') +
            dash(133, 147, 211, 142, brick, 2, '5 3') +
            foot(220, '虚线表示两根将要形成的碳碳单键')
          )
        return (
          head('按这一种连接方向画六元环') +
          cycloadduct(157, 113, true) +
          left(18, 59, '二烯留下', teal, 14) +
          arrow(85, 64, 117, 100, teal, 1.8) +
          right(334, 167, '炔键留下', teal, 14) +
          arrow(270, 153, 198, 117, teal, 1.8) +
          foot(195, '二烯的 2、3 号碳之间形成双键') +
          foot(225, '环内现有两个双键，醛基保留', edge)
        )
      },
      [
        [
          '先连成六元环',
          '给二烯的四个碳按顺序编号。用 1、4 号碳分别与两个炔碳成键，六个碳恰好成环。醛基仍连在原来的炔碳上。',
        ],
        [
          '补齐双键并检查价键',
          String.raw`二烯中的 2、3 号碳之间留下双键。三键只消耗一个 $\pi$ 键，两个炔碳之间还剩一个双键。因此能得到 D 所画产物。题图只列出一种连接方向。`,
        ],
      ],
      248
    )
  }

  examFigure(
    'C2022-上海-5',
    '苯和溴的四氯化碳溶液的现象',
    (i) => {
      if (!i)
        return (
          head('苯与溴的四氯化碳溶液') +
          benz(95, 106, 39) +
          tube(260, 151, '#da7139', 103, 45, 0.64) +
          t(95, 179, '苯', ink, 15) +
          t(260, 179, '溴的颜色仍在', brick, 14) +
          foot(221, '从苯分子结构解释实验现象', edge)
        )
      if (i === 1)
        return (
          head('用不同方式表示同一个苯环') +
          benz(89, 107, 43) +
          ring(267, 107, 43) +
          o(267, 107, 23, 'none', teal, 2.75) +
          t(178, 113, '同一结构', edge, 14) +
          t(89, 183, '凯库勒式', ink, 14) +
          t(267, 183, '圆圈表示离域', teal, 14) +
          foot(221, '六条碳碳键完全等同')
        )
      return (
        head('与普通烯烃比较') +
        t(65, 88, 'H₂C＝CH₂', ink, 15) +
        benz(65, 168, 29) +
        rep(2, (j) => {
          const y = j ? 168 : 82
          return (
            arrow(123, y, 165, y, gray, 1.8) +
            tube(198, y + 27, j ? '#da7139' : 'water', 62, 34, 0.67) +
            left(237, y + 5, j ? '仍有溴的颜色' : '加成，褪色', j ? brick : teal, 14)
          )
        }) +
        foot(233, '苯环没有独立的烯烃双键')
      )
    },
    [
      [
        '理解交替线条的含义',
        String.raw`苯环中六个碳的 $p$ 轨道共同形成离域 $\pi$ 键。凯库勒式画出的单双线不能理解为三根孤立的单键和三根普通双键。`,
      ],
      [
        '联系溶液的颜色',
        '乙烯可以和溴发生加成，使溴的颜色消失。苯在题给条件下难以这样加成，故选 D。苯能发生取代反应，不能由此否定其取代能力。',
      ],
    ],
    253
  )

  {
    // Position 1 starts above the left ring. Walking along the outside
    // gives 1..8 without numbering either fusion carbon.
    function naphthalene(x, y, R, kind = '', marks = '') {
      const d = R * Math.sin(Math.PI / 3)
      const sites = [
        [-d, -R],
        [-2 * d, -R / 2],
        [-2 * d, R / 2],
        [-d, R],
        [d, R],
        [2 * d, R / 2],
        [2 * d, -R / 2],
        [d, -R],
      ]
      const branch = (j) => {
        const [a, b] = sites[j]
        const u = Math.sign(a),
          v = Math.sign(b)
        const h = a + u * d,
          k = b + (v * R) / 2,
          c = marks === 'plane' ? teal : marks === 'H' ? brick : ink
        return (
          bond(a, b, h, k, 1, c) +
          bond(h, k, h, k + v * R) +
          bond(h, k, h + u * d, b) +
          (marks === 'plane'
            ? dot(h, k, 4, c) + dot(h, k + v * R, 4, blue)
            : marks === 'H'
              ? dot(h, k, 4, brick) + dot(h, k + v * R, 4, plum) + dot(h + u * d, b, 4, plum)
              : '')
        )
      }
      const pos = [
        [0, -17],
        [-18, 0],
        [-18, 0],
        [0, 20],
        [0, 20],
        [18, 0],
        [18, 0],
        [0, -17],
      ]
      return g(
        x,
        y,
        ring(-d, 0, R, [1, 3, 5]) +
          skeleton(polygon(d, 0, R), [0, 2], ink, 4, 1.95, ink, [4]) +
          (kind ? branch(1) + branch(kind === 'N' ? 5 : 6) : '') +
          (marks === 'positions' || marks === 'H'
            ? sites
                .map(([a, b], j) => {
                  const group = ['a', '', 'b', 'c', 'a', '', 'b', 'c'][j]
                  if (marks === 'H' && !group) return ''
                  const c =
                    marks === 'positions'
                      ? [0, 3, 4, 7].includes(j)
                        ? teal
                        : brick
                      : group === 'a'
                        ? teal
                        : group === 'b'
                          ? blue
                          : edge
                  return (
                    dot(a, b, 3.6, c) +
                    t(a + pos[j][0], b + pos[j][1] + 5, marks === 'H' ? group : j + 1, c, 14)
                  )
                })
                .join('')
            : '')
      )
    }
    examFigure(
      'C2022-河北-11',
      '二异丙基萘 M 和 N 的取代位置',
      (i) => {
        if (!i)
          return (
            head('萘与丙烯反应得到的两种二异丙基萘') +
            naphthalene(180, 95, 29, 'M') +
            naphthalene(180, 190, 29, 'N') +
            t(39, 100, 'M', ink, 16) +
            t(39, 195, 'N', ink, 16) +
            foot(261, '对照两个异丙基与萘环的连接位置', edge)
          )
        if (i === 1)
          return (
            head('M 中与萘环共面的碳') +
            naphthalene(180, 121, 35, 'M', 'plane') +
            foot(190, '萘环上 10 个，直接相连的 2 个', teal) +
            foot(220, '每个异丙基另可有 1 个甲基碳共面', blue) +
            foot(254, '最多 10＋2＋2＝14 个')
          )
        if (i === 2)
          return (
            head('N 中按对称性标出等效位置') +
            naphthalene(180, 119, 34, 'N', 'H') +
            foot(205, '环氢有 a、b、c 三类') +
            t(91, 238, '次甲基氢 1 类', brick, 14) +
            t(270, 238, '甲基氢 1 类', plum, 14) +
            foot(267, '合计 5 类，可得 5 种一溴代物')
          )
        return (
          head('萘的二溴代物　先固定一个溴的位置') +
          naphthalene(180, 99, 32, '', 'positions') +
          t(61, 100, 'α 位', teal, 15) +
          t(295, 100, 'β 位', brick, 15) +
          left(17, 192, '含 α 位', teal, 14) +
          left(103, 192, '固定 1，另一个取 2～8', ink, 14) +
          left(17, 222, '仅 β 位', brick, 14) +
          left(103, 222, '固定 2，另一个取 3、6、7', ink, 14) +
          foot(263, '去除重复后共 7＋3＝10 种')
        )
      },
      [
        [
          '共面碳数还要看单键转动',
          'M 与 N 分子式相同、取代位置不同，互为同分异构体。M 中每个异丙基的中心碳与萘环共面，绕连接单键旋转时还可让一个甲基碳落入该平面。',
        ],
        [
          '给 N 的氢分组',
          '把纸面内的骨架转半圈，两个异丙基互换，环上六个氢两两对应。三个环氢位置类型加上两类支链氢，得到五种一溴代物，C 正确。',
        ],
        [
          '萘上两处取代不重复计数',
          String.raw`只要有一个溴在 $\alpha$ 位，就将其放在 1 位，另一个溴有七种位置。若均在 $\beta$ 位，就固定在 2 位，另一个有三种位置。共十种，D 正确。`,
        ],
      ],
      289
    )
  }

  {
    function substitutedPh(x, y, mark, c) {
      return benz(x, y, 31, 0) + bond(x + 31, y, x + 58, y, 1, c) + left(x + 60, y + 6, mark, c, 16)
    }
    examFigure(
      'C2023-山东-2',
      '三种常见酸与苯的取代反应名称',
      (i) => {
        if (!i)
          return (
            head('题中的三种酸') +
            rep(3, (j) => {
              const x = 61 + 119 * j
              return (
                conical(x, 118, 'water', 1.08) +
                ledge(x, 118, 94) +
                t(x, 159, ['HCl', 'H₂SO₄', 'HNO₃'][j], ink, 16)
              )
            }) +
            foot(209, '苯的磺化所需的元素来自哪种酸？', edge)
          )
        if (i === 1)
          return (
            head('比较苯环上引入的基团') +
            substitutedPh(53, 106, 'SO₃H', teal) +
            substitutedPh(239, 106, 'NO₂', brick) +
            t(81, 170, '苯磺酸', teal, 15) +
            t(269, 170, '硝基苯', brick, 15) +
            foot(212, '磺化引入磺酸基，硝化引入硝基')
          )
        return (
          head('按新基团中的中心原子归类') +
          rep(2, (j) => {
            const y = 75 + j * 74,
              c = j ? brick : teal
            return (
              t(55, y + 5, j ? 'HNO₃' : 'H₂SO₄', c, 16) +
              arrow(104, y, 152, y, c, 2) +
              t(198, y + 5, j ? '—NO₂' : '—SO₃H', c, 16) +
              t(291, y + 5, j ? '硝化' : '磺化', ink, 15)
            )
          }) +
          foot(214, '题中混酸的典型用途是硝化', edge)
        )
      },
      [
        [
          '从名称还原结构',
          String.raw`苯环上的氢由 $\ce{-SO3H}$ 取代，得到苯磺酸，反应称为磺化。引入 $\ce{-NO2}$ 时，反应称为硝化。`,
        ],
        [
          '区分两种酸的作用',
          '磺化所需的硫来自硫酸。浓硝酸与浓硫酸的混合物是教材中苯硝化所用的混酸，其中硝基来自硝酸。D 搭配错误。',
        ],
      ],
      236
    )
  }

  examFigure(
    'C2024-安徽-2',
    '苯和甲苯与溴水接触后的分层对照',
    (i) => {
      if (!i)
        return (
          head('两种待鉴别的液体与所用试剂') +
          benz(63, 105, 31) +
          benz(186, 105, 31) +
          bond(186, 74, 186, 50) +
          tube(299, 150, '#e59a58', 99, 45, 0.69) +
          t(63, 179, '苯', ink, 15) +
          t(186, 179, '甲苯', ink, 15) +
          t(299, 179, '溴水', brick, 15) +
          foot(222, '比较静置后液层的位置和颜色', edge)
        )
      return (
        head(i === 1 ? '先根据密度判断哪一层是有机相' : '再比较溴在两层中的分布') +
        rep(2, (j) => {
          const x = 47 + 184 * j
          const layerColor = i === 1 ? ice : '#e58042'
          return (
            tube(
              x,
              173,
              i === 1 ? aqua : '#fbf3cc',
              114,
              50,
              0.42,
              r(-23.5, -82, 47, 34, layerColor) +
                l(-23, -82, 23, -82, edge, 1.25) +
                l(-23, -48, 23, -48, edge, 1.25)
            ) +
            left(x + 35, 114, i === 1 ? (j ? '甲苯层' : '苯层') : '上层橙色', i === 1 ? edge : brick, 14) +
            left(x + 35, 151, i === 1 ? '水层' : '水层变浅', blue, 14)
          )
        }) +
        foot(214, i === 1 ? '两者都难溶于水，密度都比水小' : '现象相同，不能用溴水区分', edge)
      )
    },
    [
      [
        '辨别上、下层',
        '苯和甲苯都难溶于水，且密度均比水小。分别与溴水混合后静置，两支试管中的有机相都在上层。图中先用浅色区分两层。',
      ],
      [
        '比较是否出现不同现象',
        '溴在这两种有机溶剂中都比在水中易溶，所以上层显橙色，下层颜色变浅。两组现象相近，D 所述方法不能完成鉴别。',
      ],
    ],
    243
  )

  {
    function cresol(x, y, number) {
      const R = 42,
        d = R * Math.sin(Math.PI / 3)
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(d, -21, d + 24, -35, 1, number ? teal : ink) +
          left(d + 26, -31, 'OH', number ? teal : ink, 16) +
          bond(d, 21, d + 24, 35, 1, number ? brick : ink) +
          left(d + 26, 42, 'CH₃', number ? brick : ink, 16) +
          (number
            ? rep(6, (j) => {
                const [a, b] = xy(0, 0, 24, -30 + j * 60)
                return label(a, b + 5, j + 1, j === 0 ? teal : j === 1 ? brick : edge, 14)
              })
            : '')
      )
    }
    examFigure(
      'C2024-山东-3',
      '芳香族化合物的结构及题给氢原子轨道表示式',
      (i) => {
        if (!i)
          return (
            head('核对两种化学用语') +
            cresol(65, 108, false) +
            orbitalSet(180, 83, [0], '1s') +
            orbitalSet(231, 83, [1, 0, 0], '1p') +
            t(88, 183, '芳香族化合物', ink, 14) +
            t(257, 183, '激发态氢原子', ink, 14) +
            foot(222, '题给表示法，正确性待判断', edge)
          )
        if (i === 1)
          return (
            head('以酚羟基所连的碳为 1 号') +
            cresol(111, 119, true) +
            left(223, 91, '酚羟基', teal, 15) +
            left(223, 164, '邻位甲基', brick, 15) +
            foot(218, '甲基在 2 位，名称为 2-甲基苯酚')
          )
        return (
          head('再核对臭氧构型和电子轨道') +
          rep(2, (j) => {
            const [x, y] = xy(87, 86, 46, 31.5 + 117 * j)
            return l(87, 86, x, y, gray, 5) + ball(x, y, 14, 'rose')
          }) +
          ball(87, 86, 14, 'rose') +
          orbitalSet(177, 72, [0], '1s') +
          orbitalSet(229, 72, [1, 0, 0], '2p', teal) +
          t(87, 174, '臭氧为 V 形', ink, 14) +
          t(251, 174, '激发态的一种排布', ink, 14) +
          foot(220, '第一电子层只有 1s 轨道，没有 1p 轨道', edge)
        )
      },
      [
        [
          '选母体再编号',
          '羟基直接连接苯环，以苯酚为母体。从羟基所连的碳开始，向甲基所在的一侧编号，甲基在 2 位，A 正确。',
        ],
        [
          '区分构型与轨道名称',
          String.raw`臭氧分子呈 V 形，两个端氧之间不直接成键。氢原子受激后电子可进入 $2p$ 等轨道，但不存在 $1p$ 轨道。此外，形成 $\pi$ 键需要轨道侧向重叠。`,
        ],
      ],
      244
    )
  }

  examFigure(
    'C2025-湖北-3',
    '苯和液溴的取代反应及影响反应速率的因素',
    (i) => {
      if (!i)
        return (
          head('判断条件改变后能看到的现象') +
          benz(94, 110, 37) +
          t(188, 115, '＋', ink, 18) +
          ball(260, 110, 17, 'clay') +
          ball(291, 110, 17, 'clay') +
          t(94, 183, '苯', ink, 15) +
          t(276, 183, '液溴中的 Br₂', ink, 15) +
          foot(225, '升温能否作为大量生成溴苯的依据？', edge)
        )
      if (i === 1)
        return (
          head('核对取代时断开和形成的键') +
          rep(2, (j) => {
            const x = j ? 244 : 66
            return (
              benz(x, 113, 33, 0) +
              bond(x + 33, 113, x + 57, 113, 1, j ? brick : teal) +
              species(x + 69, 113, j ? 'Br' : 'H', j ? brick : teal, 16) +
              t(x + 13, 187, j ? '溴苯' : '苯', ink, 15)
            )
          }) +
          arrow(152, 113, 195, 113, edge, 2) +
          foot(225, '苯环保留，溴原子取代一个氢')
        )
      return (
        head('催化剂会改变反应途径　示意') +
        arrow(42, 175, 42, 48, ink, 1.5) +
        arrow(42, 175, 330, 175, ink, 1.5) +
        p('M45 130H71C120 130 108 56 160 56S224 144 271 144H308', brick, 2) +
        p('M45 130H71C120 130 108 96 160 96S224 144 271 144H308', teal, 2) +
        right(34, 63, '能量', ink, 13) +
        right(337, 195, '反应进程', ink, 13) +
        left(218, 67, '未催化', brick, 14) +
        left(138, 121, '催化', teal, 14) +
        foot(232, '只升温，不能据此断言大量生成溴苯', edge)
      )
    },
    [
      [
        '从产物识别反应类型',
        '溴苯的苯环仍然保留，原来环上的一个氢被溴取代。判断题设时要先回忆这一取代反应的催化条件。',
      ],
      [
        '别把升温当作催化',
        '教材中的苯与液溴取代需要铁或溴化铁等催化剂。催化剂提供活化能较低的途径。温度升高可以改变反应速率，但题设缺少催化条件，B 的推断不成立。',
      ],
    ],
    252
  )

  {
    function bromopropane(y, k) {
      return g(
        0,
        y,
        species(73, 0, k === 1 ? 'BrCH₂' : 'H₃C', k === 1 ? brick : ink, 16) +
          bond(k === 1 ? 104 : 91, 0, 160, 0) +
          species(180, 0, 'CH', ink, 16) +
          bond(195, 0, 269, 0, k === 2 ? 1 : 2, k === 2 ? ink : teal) +
          species(288, 0, 'CH₂', ink, 16) +
          (k === 2
            ? [180, 288].map((x) => bond(x, 12, x, 36, 1, brick) + species(x, 45, 'Br', brick, 16)).join('')
            : '')
      )
    }
    examFigure(
      'C2023-浙江（6月）-10',
      '丙烯在题设条件下转化为 X 与 Y',
      (i) => {
        if (!i)
          return (
            head('同一原料，比较两种含溴产物') +
            bromopropane(68, 0) +
            arrow(159, 88, 93, 142, teal, 2) +
            arrow(201, 88, 267, 142, blue, 2) +
            t(73, 107, '光照', edge, 14) +
            t(286, 107, 'CCl₄ 中', edge, 14) +
            t(82, 171, 'X　C₃H₅Br', teal, 16) +
            t(276, 171, 'Y　C₃H₆Br₂', blue, 16) +
            foot(215, '与原料相比，氢和溴的个数怎样改变？', edge)
          )
        if (i === 1)
          return (
            head('X 的组成　少 1 个 H，多 1 个 Br') +
            bromopropane(69, 0) +
            arrow(73, 90, 73, 132, brick, 2) +
            left(95, 116, '取代甲基上的氢', brick, 14) +
            bromopropane(155, 1) +
            foot(209, '双键保留，溴在紧邻双键的碳上')
          )
        return (
          head('Y 的组成　氢不变，多 2 个 Br') +
          bromopropane(66, 0) +
          arrow(230, 85, 230, 115, teal, 2) +
          t(176, 104, '加成', teal, 14) +
          bromopropane(138, 2) +
          foot(227, '双键变成单键，两个碳各连一个溴')
        )
      },
      [
        [
          '由分子式识别取代',
          String.raw`X 比丙烯少一个氢、多一个溴，发生了取代。在题给光照条件下取代烯丙位的氢，得到 $\ce{BrCH2CH=CH2}$。B 把溴接在了双键碳上。`,
        ],
        [
          '对照加成产物',
          String.raw`Y 的氢原子数与丙烯相同，两个溴分别加到原双键的两个碳上，得到 $\ce{CH3CHBrCH2Br}$。这与 X 的取代位置不同。`,
        ],
      ],
      247
    )
  }

  function silverHalide(x, y, halogen = 'Br', W = 49, H = 103) {
    const shade = halogen === 'Cl' ? white : halogen === 'Br' ? '#f8e798' : '#f4cb3e'
    const edge = halogen === 'Cl' ? '#9fbcbe' : '#bd9946',
      w = W * 0.34
    return tube(
      x,
      y,
      'water',
      H,
      W,
      0.69,
      sediment(-w, -8, w * 2, 11, shade, edge) +
        rep(12, (k) => chip(-w + ((k * 9.31) % (w * 1.8)), -18 - ((k * 19) % (H * 0.4)), 3.5, 3, shade, 1))
    )
  }
  examFigure(
    'C2023-海南-11',
    '检验 1-氯丁烷中氯元素的操作示意',
    (i) => {
      if (!i)
        return (
          head('题图 A　观察滴入的试剂') +
          tube(93, 184, 'water', 94, 45, 0.65) +
          p('M88 41V58L92 71H94L98 58V41Z', glass, 1.7, aqua) +
          droplet(93, 81, 'water', 0.8) +
          p('M102 49H139L152 63H171', edge, 1.45) +
          left(178, 68, '酸化的 AgNO₃ 溶液', edge, 14) +
          p('M103 148H146L158 132H171', edge, 1.45) +
          left(178, 137, '1-氯丁烷', ink, 15) +
          foot(222, '能否直接检出其中的氯？', edge)
        )
      if (i === 1)
        return (
          head('分子中的氯原子与游离的氯离子') +
          chain([
            [62, 83],
            [116, 53],
            [170, 83],
            [224, 53],
          ]) +
          bond(224, 53, 273, 80, 1, brick) +
          species(286, 87, 'Cl', brick, 16) +
          t(180, 121, '碳氯键仍在', brick, 14) +
          arrow(180, 131, 180, 166, teal, 2) +
          left(198, 155, '水解', teal, 14) +
          t(180, 192, 'CH₃CH₂CH₂CH₂OH ＋ Cl⁻', teal, 16) +
          foot(222, '硝酸银检验的是溶液中的 Cl⁻', edge)
        )
      return (
        head('先排除碱，再检验氯离子') +
        tube(63, 156, 'water', 95, 49, 0.68) +
        arrow(103, 109, 238, 109, teal, 2) +
        t(172, 85, '稀硝酸酸化', ink, 14) +
        t(172, 138, '再加 AgNO₃', ink, 14) +
        silverHalide(287, 156, 'Cl', 49, 95) +
        t(63, 188, '水解液', ink, 14) +
        t(287, 188, '白色沉淀', ink, 14) +
        foot(225, 'Ag⁺ ＋ Cl⁻ ＝ AgCl↓')
      )
    },
    [
      [
        '检验前先改变氯的存在形式',
        String.raw`1-氯丁烷中的氯以共价键和碳相连。直接滴加硝酸银不能检出氯。先在碱性水溶液中水解，才会生成游离的 $\ce{Cl-}$。`,
      ],
      [
        '避免银离子与碱反应',
        String.raw`用稀硝酸酸化水解液，排除残余 $\ce{OH-}$ 对银离子的干扰。再加入硝酸银，白色 $\ce{AgCl}$ 沉淀才是判断依据。A 缺少水解步骤。`,
      ],
    ],
    247
  )

  {
    function hydroxyethyl(y, monomer) {
      const c = monomer ? teal : ink
      return g(
        0,
        y,
        species(94, 0, monomer ? 'H₂C' : 'CH₂', ink, 16) +
          bond(113, 0, 169, 0, monomer ? 2 : 1) +
          species(180, 0, 'C', ink, 16) +
          bond(180, -10, 180, -33) +
          species(180, -44, 'CH₃', ink, 15) +
          bond(180, 10, 180, 38) +
          species(180, 48, 'C', ink, 15) +
          bond(169, 48, 141, 48, 2) +
          species(131, 48, 'O', ink, 15) +
          bond(191, 48, 212, 48, 1, c) +
          left(215, 54, 'OCH₂CH₂OH', c, 16) +
          (monomer
            ? ''
            : bond(42, 0, 75, 0) +
              bond(190, 0, 343, 0) +
              p('M68 -58H56V66H68M317 -58H329V66H317', edge, 1.75) +
              t(339, 76, 'n', ink, 15))
      )
    }
    examFigure(
      'C2024-浙江（1月）-11',
      '隐形眼镜聚合物 Q 的链节和二溴代烃起点',
      (i) => {
        if (i < 2)
          return (
            head(i ? '还原单体 M，观察酯基的单键氧' : '聚合物 Q 的结构简式') +
            hydroxyethyl(100, i) +
            (i
              ? brace(212, 171, 319, '来自二元醇', teal, 24) + foot(233, 'Y 的两端都曾有羟基　HOCH₂CH₂OH')
              : t(180, 198, 'C₂H₄Br₂ → Y → M → Q', edge, 15) + foot(231, '依据链节判断 Y 的结构', edge))
          )
        return (
          head('比较转化前后两个碳所连的基团') +
          rep(2, (j) => {
            const y = 72 + 102 * j
            return (
              species(56, y, j ? 'HO' : 'Br', j ? teal : brick, 16) +
              bond(74, y, 122, y) +
              species(142, y, 'CH₂', ink, 15) +
              bond(161, y, 199, y) +
              species(218, y, 'CH₂', ink, 15) +
              bond(239, y, 286, y) +
              species(304, y, j ? 'OH' : 'Br', j ? teal : brick, 16)
            )
          }) +
          arrow(57, 92, 57, 150, teal, 2) +
          arrow(304, 92, 304, 150, teal, 2) +
          foot(126, '两个溴分别被羟基取代', edge) +
          foot(225, '需发生水解，选择 NaOH 水溶液')
        )
      },
      [
        [
          '先倒推醇的结构',
          String.raw`把聚合物主链中的两个碳还原为双键，侧链不变。酯基单键氧一侧保留 $\ce{-CH2CH2OH}$，相应的醇 Y 为乙二醇。`,
        ],
        [
          '再判断反应条件',
          '1,2-二溴乙烷变为乙二醇需要两次水解，应选择氢氧化钠水溶液。氢氧化钠的乙醇溶液通常用于消去反应，所以 A 错。',
        ],
      ],
      253
    )
  }

  examFigure(
    'C2026-上海-12',
    'F 分子中含溴的局部结构与检验依据',
    (i) => {
      if (!i)
        return (
          head('F 的含溴片段　R 代表其余部分') +
          species(61, 100, 'R', edge, 17) +
          bond(73, 100, 120, 100) +
          species(140, 100, 'CH₂', ink, 16) +
          bond(160, 100, 200, 100) +
          species(220, 100, 'CH₂', ink, 16) +
          bond(240, 100, 285, 100, 1, brick) +
          species(300, 100, 'Br', brick, 16) +
          brace(206, 128, 317, '所检元素的位置', brick, 25) +
          foot(205, '怎样让该元素产生可观察的检验现象？', edge)
        )
      if (i === 1)
        return (
          head('酸化前后　追踪溶液中的离子') +
          rep(2, (j) => {
            const x = 77 + j * 204
            return (
              vessel(
                x,
                164,
                113,
                98,
                0.78,
                'water',
                t(37, 51, 'Br⁻', brick, 16) + t(75, 74, j ? 'H⁺' : 'OH⁻', blue, 15),
                false
              ) +
              ledge(x, 164, 128) +
              t(x, 202, j ? '硝酸酸化后' : '碱性水解液', ink, 14)
            )
          }) +
          arrow(140, 112, 217, 112, teal, 2) +
          t(178, 95, '酸化', teal, 14) +
          foot(238, '只标出与检验有关的离子', edge)
        )
      return (
        head('银离子与溴离子的特征反应') +
        t(117, 90, 'Ag⁺ ＋ Br⁻', ink, 17) +
        arrow(117, 104, 117, 149, teal, 2) +
        t(117, 177, 'AgBr↓', brick, 17) +
        silverHalide(266, 173, 'Br', 61, 122) +
        t(266, 203, '淡黄色沉淀', ink, 14) +
        foot(239, '水解、酸化与生成沉淀各有作用', edge)
      )
    },
    [
      [
        '将共价结合的溴转成离子',
        String.raw`F 中的溴要先经碱性水解转成 $\ce{Br-}$。水解液冷却后，用稀硝酸酸化至酸性，排除剩余 $\ce{OH-}$ 的干扰。`,
      ],
      [
        '把现象和结论对应起来',
        String.raw`在酸化液中加入硝酸银，出现淡黄色沉淀，说明有 $\ce{Br-}$。离子方程式为 $\ce{Ag+ + Br- -> AgBr v}$，据此判断原物质含溴。`,
      ],
    ],
    262
  )

  function flaskBulb(x, y, k = 1, solution = aqua, detail = '') {
    return g(
      x,
      y,
      crisp(
        p('M-12 -113H12V-70A36 36 0 1 1 -12 -70Z', glass, 2.3, clear) +
          f('M-34 -36A34 34 0 0 0 34 -36Z', solution) +
          r(-34, -37, 68, 1.5, edge) +
          p('M8 -108V-70Q34 -62 32 -34', shade, 2.3) +
          p('M-19 -58L-29 -45V-37', white, 4) +
          chip(-16, -114, 32, 6, glass) +
          r(-13, -112, 26, 1.6, rim)
      ) + detail,
      0,
      k
    )
  }
  examFigure(
    'C2026-广东-12',
    '溴代烃反应后烧瓶内和气路中的不同检验位置',
    (i) => {
      if (!i)
        return (
          head('反应物所在位置与气体经过的次序') +
          flaskBulb(60, 159, 0.9) +
          t(60, 144, 'NaOH', ink, 14) +
          arrow(83, 85, 127, 85, gray, 1.8) +
          tube(151, 149, 'water', 88, 34, 0.6) +
          arrow(175, 85, 193, 85, gray, 1.8, 6) +
          p('M200 76H259V94H200Z', glass, 1.7, clear) +
          rep(13, (j) =>
            chip(209 + ((j * 5) % 33), 80 + ((j * 13) % 7), 7, 5, j % 2 ? '#8b5d90' : '#6d4f84', 1)
          ) +
          arrow(266, 85, 289, 85, gray, 1.8, 6) +
          tube(314, 149, '#dd8b4b', 88, 34, 0.59) +
          rep(4, (j) => t([60, 151, 230, 314][j], 189, ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ'][j], ink, 16)) +
          foot(226, '只示意各部分的先后顺序', edge)
        )
      if (i === 1)
        return (
          head('溴乙烷在不同溶剂中的主要变化') +
          t(179, 65, 'CH₃CH₂Br ＋ NaOH', ink, 16) +
          rep(2, (j) => {
            const x = 89 + j * 182,
              c = j ? brick : teal
            return (
              arrow(150 + 60 * j, 79, x, 124, c, 2) +
              t(x, 94, j ? '乙醇' : '水', c, 14) +
              t(x, 155, j ? 'CH₂＝CH₂' : 'CH₃CH₂OH', c, 16) +
              t(x, 191, j ? '消去' : '取代', ink, 14)
            )
          }) +
          foot(231, '溴均转化为留在烧瓶中的 Br⁻', edge)
        )
      return (
        head('检验的是 Ⅰ 中的残液') +
        flaskBulb(63, 165, 1, aqua, t(0, -14, 'Br⁻', brick, 15)) +
        arrow(106, 114, 242, 114, teal, 2) +
        t(174, 89, '冷却，硝酸酸化', ink, 14) +
        t(174, 144, '再加 AgNO₃', ink, 14) +
        silverHalide(287, 166, 'Br') +
        t(63, 194, '烧瓶 Ⅰ', ink, 15) +
        t(287, 194, '淡黄色 AgBr', ink, 14) +
        foot(230, '乙烯进入后续气路，溴离子留在 Ⅰ 中', edge)
      )
    },
    [
      [
        '先看溶剂，再看物质去向',
        String.raw`溴乙烷与氢氧化钠反应，水溶液中以水解为主，乙醇溶液中加热可消去生成乙烯。乙烯可以逸出，$\ce{Br-}$ 留在烧瓶内。`,
      ],
      [
        '在原烧瓶中检验溴离子',
        String.raw`冷却后，先用过量稀硝酸消除残留碱的干扰，再加入硝酸银，可见淡黄色 $\ce{AgBr}$ 沉淀。因此 D 对反应部位和现象的判断正确。`,
      ],
    ],
    251
  )

  {
    function tri(y, h) {
      const c = h ? teal : brick
      return g(
        0,
        y,
        carbonPath(
          [
            [78, 0, 'CH₂'],
            [180, 0, 'CH'],
            [282, 0, 'CH₂'],
          ],
          pathBonds(3)
        ) +
          rep(3, (j) => {
            const x = 78 + 102 * j
            return bond(x, 11, x, 34, 1, c) + species(x, 43, h ? 'OH' : 'Cl', c, 15)
          })
      )
    }
    examFigure(
      'C2026-浙江（6月）-9',
      '从丙烯到甘油的三步碳骨架变化',
      (i) => {
        if (!i)
          return (
            head('丙烯 → M → 三氯代物 → 甘油') +
            t(90, 70, 'CH₂＝CHCH₃', ink, 16) +
            arrow(155, 65, 213, 65, edge, 2) +
            t(279, 70, 'M　C₃H₅Cl', ink, 16) +
            arrow(279, 84, 279, 112, edge, 2) +
            tri(134, false) +
            foot(225, '三氯代物中，每个碳所连的氯数各是多少？', edge)
          )
        if (i === 1)
          return (
            head('从三氯代物倒推 M 中氯的位置') +
            t(180, 67, 'CH₂＝CH—CH₂Cl', ink, 16) +
            arrow(126, 82, 126, 123, teal, 2) +
            t(209, 108, '双键处加成', teal, 14) +
            tri(143, false) +
            brace(59, 207, 199, '新接入的一对氯', brick, 23) +
            brace(261, 207, 303, '原有的氯', edge, 23)
          )
        return (
          head('反应 Ⅲ　保持碳架不变') +
          tri(58, false) +
          arrow(180, 120, 180, 145, teal, 2) +
          left(202, 138, '水解', teal, 14) +
          tri(161, true) +
          foot(243, '3 个氯分别换成羟基，得到甘油')
        )
      },
      [
        [
          '先取代再加成',
          String.raw`三氯代物每个碳各连一个氯。由丙烯的双键位置倒推，M 为 $\ce{CH2=CHCH2Cl}$。第一步取代甲基上的氢，第二步两个氯加到双键两端。`,
        ],
        [
          '由甘油的羟基判断试剂',
          '三氯代物转化为甘油，三个碳氯键分别被碳氧键替代，属于卤代烃的水解。题中反应Ⅲ可用氢氧化钠水溶液，选 D。',
        ],
      ],
      262
    )
  }

  {
    function butaneBr(x, y, mark) {
      const c = mark ? teal : ink,
        h = mark ? brick : ink
      return g(
        x,
        y,
        species(0, 0, 'H₃C', c, 16) +
          bond(19, 0, 60, 0) +
          species(76, 0, 'CH', h, 16) +
          bond(92, 0, 136, 0) +
          species(152, 0, 'CH', h, 16) +
          bond(168, 0, 209, 0) +
          species(228, 0, 'CH₃', c, 16) +
          bond(76, -12, 76, -38) +
          species(76, -48, 'Br', ink, 15) +
          bond(152, 12, 152, 38) +
          species(152, 48, 'Br', ink, 15)
      )
    }
    function fusedDiketone(x, y, opened) {
      const R = 24,
        d = R * Math.sin(Math.PI / 3)
      return g(
        x,
        y,
        ring(0, 0, R) +
          bond(-d, 12, -2 * d, 24) +
          bond(-2 * d, 24, -3 * d, 12) +
          bond(-2 * d, 24, -2 * d, 48) +
          bond(0, -24, 0, -43, 2) +
          species(0, -53, 'O', ink, 14) +
          bond(d, -12, d, -36) +
          (opened
            ? rep(2, (j) => {
                const k = j ? 1 : -1
                return (
                  chain([
                    [d, k * 12],
                    [2 * d, k * 24],
                    [3 * d, k * 12],
                  ]) + left(3 * d, k * 12 + 5, 'CHO', brick, 14)
                )
              })
            : skeleton(polygon(2 * d, 0, R), [1], ink, 4, 2, brick, [4]))
      )
    }
    examFigure(
      'C2026-湖南-17',
      '路线中 2,3-二溴丁烷 B、二烯 C 和环加成产物 E',
      (i) => {
        if (!i)
          return (
            head('B 的核磁共振氢谱有两组信号') +
            butaneBr(66, 113, false) +
            foot(208, 'B → C → E → F', edge, 16) +
            foot(239, '关注两组氢的数目及后续的成键变化')
          )
        if (i === 1)
          return (
            head('以碳链中点为界，将两端对应起来') +
            dash(180, 42, 180, 174, gray) +
            butaneBr(66, 111, true) +
            t(94, 203, '甲基氢　3＋3', teal, 14) +
            t(265, 203, '次甲基氢　1＋1', brick, 14) +
            foot(239, '两组峰的面积比为 6∶2＝3∶1')
          )
        if (i === 2)
          return (
            head('碳链的两端分别消去一份 HBr') +
            butaneBr(66, 101, false) +
            arrow(98, 128, 98, 167, teal, 2) +
            arrow(260, 128, 260, 167, teal, 2) +
            species(66, 189, 'H₂C', ink, 15) +
            bond(83, 189, 126, 189, 2, teal) +
            species(142, 189, 'CH', ink, 15) +
            bond(157, 189, 203, 189) +
            species(218, 189, 'CH', ink, 15) +
            bond(234, 189, 277, 189, 2, teal) +
            species(294, 189, 'CH₂', ink, 15) +
            foot(238, 'C 为 1,3-丁二烯，可与 D 环加成')
          )
        return (
          head('比较环加成产物 E 与断键产物 F') +
          fusedDiketone(83, 123, false) +
          fusedDiketone(244, 123, true) +
          arrow(158, 123, 184, 123, edge, 2) +
          t(82, 202, 'E', ink, 15) +
          t(245, 202, 'F', ink, 15) +
          foot(241, '双键两端各保留 1 个氢，断开后各成醛基')
        )
      },
      [
        [
          '按氢的个数读峰面积',
          'B 两端两个甲基的六个氢等效，中间两个碳上的氢等效。两组峰的面积之比等于两类氢的数目之比，化简为 3∶1。',
        ],
        [
          '比较 B 和 C 的碳架',
          String.raw`两端甲基各少一个氢，相邻碳各少一个溴，出现两根双键。B 到 C 是消去反应，C 与 D 通过加成形成六元环。`,
        ],
        [
          '沿 E 的双键断开',
          '题给断键反应使 E 右环的双键两端各变为羰基。两个烯碳都连有氢，因此均变成醛基。左侧环和原来的酮羰基保留。',
        ],
      ],
      263
    )
  }

  examFigure(
    'C2022-天津-10',
    '羟基取代的位置及氧的核素和单质',
    (i) => {
      if (i < 2)
        return (
          head(i ? '先看羟基直接连在哪个碳上' : '比较两个芳香族化合物的结构') +
          benz(62, 104, 34, 0) +
          bond(96, 104, 122, 104, 1, i ? teal : ink) +
          species(138, 104, 'OH', i ? teal : ink, 15) +
          benz(221, 104, 34, 0) +
          bond(255, 104, 269, 104) +
          species(285, 104, 'CH₂', i ? blue : ink, 15) +
          bond(300, 104, 315, 104, 1, i ? blue : ink) +
          species(329, 104, 'OH', i ? blue : ink, 15) +
          (i
            ? dot(96, 104, 3.7, teal) +
              t(91, 169, '苯酚　酚羟基', teal, 14) +
              t(265, 169, '苯甲醇　醇羟基', blue, 14) +
              foot(216, '虽然分子组成相差 CH₂，但不属于同系物')
            : foot(190, '从组成和结构两方面判断同系关系', edge))
        )
      return (
        head('再区分氧原子和氧的单质') +
        t(85, 108, 'O', ink, 30) +
        t(62, 88, '18', brick, 15) +
        t(66, 112, '8', blue, 15) +
        t(84, 162, '中子数 18 − 8', ink, 14) +
        rep(2, (j) => ball(211 + j * 24, 98, 15, 'rose')) +
        ball(285, 110, 13, 'rose') +
        ball(305, 98, 13, 'rose') +
        ball(325, 110, 13, 'rose') +
        t(222, 161, 'O₂', ink, 16) +
        t(303, 161, 'O₃', ink, 16) +
        t(83, 207, '10 个中子', pine, 14) +
        t(263, 207, '互为同素异形体', pine, 14)
      )
    },
    [
      [
        '同系物要有相似结构',
        String.raw`苯酚的羟基直接连在芳环上，苯甲醇的羟基则连在侧链的饱和碳上。两者分子组成虽只差一个 $\ce{CH2}$，但一个是酚，一个是醇，故 D 错。`,
      ],
      [
        '核对其余概念',
        String.raw`$\ce{^{18}_{8}O}$ 的质量数为 18，质子数为 8，故中子数为 10。$\ce{O2}$ 与 $\ce{O3}$ 是由同一元素组成的两种不同单质。`,
      ],
    ],
    238
  )

  {
    function thujaplicin(x, y, step) {
      const R = 43,
        pts = polygon(0, 0, R, 7, 0),
        h = step ? teal : ink
      const [a, b] = pts[3],
        c = step ? brick : ink
      return g(
        x,
        y,
        skeleton(pts, [0, 2, 4]) +
          bond(...pts[6], ...xy(0, 0, R + 25, (6 * 360) / 7), 2, h) +
          species(...xy(0, 0, R + 35, (6 * 360) / 7), 'O', h, 15) +
          bond(R, 0, R + 25, 0, 1, h) +
          species(R + 40, 0, 'OH', h, 16) +
          bond(a, b, a - 32, b + 18, 1, c) +
          bond(a - 32, b + 18, a - 64, b, 1, c) +
          bond(a - 32, b + 18, a - 32, b + 53, 1, c)
      )
    }
    examFigure(
      'C2022-山东-7',
      'γ-崖柏素的七元环和异丙基',
      (i) => {
        if (i < 2)
          return (
            head(i ? '区分相邻的羟基与羰基' : 'γ-崖柏素　题给具有酚的通性') +
            thujaplicin(173, 109, i) +
            (i
              ? p('M233 54H268L291 71', teal, 1.5) +
                t(300, 93, '羰基', teal, 14) +
                p('M274 116L293 135', teal, 1.5) +
                t(300, 159, '羟基', teal, 14) +
                foot(222, '这里两个氧分别连在两个碳上，没有羧基')
              : foot(222, '比较含氧基团和支链所连碳的成键情况', edge))
          )
        return (
          head('异丙基中心碳的四面体构型　示意') +
          bond(175, 116, 126, 75) +
          bond(175, 116, 231, 79) +
          f('M175 117L101 161L115 174Z', teal) +
          rep(7, (j) => {
            const x = 185 + 9 * j,
              y = 123 + 7 * j
            return l(x - j * 0.6, y + j * 0.7, x + j * 0.6, y - j * 0.7, blue, 1.8)
          }) +
          species(175, 116, 'C', ink, 17) +
          species(103, 63, '环碳', ink, 15) +
          species(250, 67, 'H', ink, 15) +
          species(84, 182, 'H₃C', teal, 16) +
          species(262, 182, 'CH₃', blue, 16) +
          foot(222, '中心碳与直接相连的 3 个碳不能共面')
        )
      },
      [
        [
          '羟基和羰基不组成羧基',
          String.raw`题给该物质具有酚的通性。按本题的判断依据，不能像羧酸那样与 $\ce{NaHCO3}$ 溶液反应放出 $\ce{CO2}$，故 B 错。`,
        ],
        [
          '追踪四面体中心',
          '异丙基中间的饱和碳直接连接一个环碳、两个甲基碳和一个氢。实楔和虚楔分别示意朝向读者和背向读者的键。四个碳不可能都在同一平面。',
        ],
      ],
      244
    )
  }

  {
    function genistein(step) {
      const R = 30,
        d = R * Math.sin(Math.PI / 3),
        x = 4 * d + R
      const c = step === 2 ? teal : ink,
        h = step ? brick : ink
      const sites = [
        [0, -R],
        [-d, 15],
        [x + R / 2, R - d],
        [x + R / 2, R + d],
      ]
      return g(
        84,
        101,
        benz(0, 0, R) +
          bond(-d, -15, -2 * d, -30) +
          right(-2 * d - 2, -25, 'HO', c, 15) +
          bond(0, R, 0, 57) +
          species(0, 68, 'OH', c, 15) +
          skeleton(polygon(2 * d, 0, R), [1], ink, 4, 2, h, [4]) +
          species(2 * d, -R, 'O', ink, 15) +
          bond(2 * d, R, 2 * d, 57, 2) +
          species(2 * d, 68, 'O', ink, 15) +
          bond(3 * d, 15, 4 * d, R) +
          benz(x, R, R, 0) +
          bond(x + R, R, x + R + 25, R) +
          species(x + R + 40, R, 'OH', c, 15) +
          (step === 2
            ? sites
                .map(([u, v], j) => {
                  const [a, b] = [
                    [0, -17],
                    [-19, 10],
                    [10, -14],
                    [10, 18],
                  ][j]
                  return dot(u, v, 4, teal) + t(u + a, v + b + 5, j + 1, teal, 14)
                })
                .join('')
            : '')
      )
    }
    examFigure(
      'C2022-浙江（6月）-15',
      '染料木黄酮中三个环的连结方式',
      (i) => {
        return (
          head(['染料木黄酮的分子结构', '先找不属于苯环的碳碳双键', '再数酚羟基邻、对位上可取代的氢'][i]) +
          genistein(i) +
          (i === 1
            ? left(208, 70, '碳碳双键', brick, 14) +
              arrow(201, 71, 172, 95, brick, 1.8) +
              foot(215, '这一处可以与 HBr 发生加成')
            : i === 2
              ? foot(206, '取代 4 处，双键加成 1 处') + foot(234, '1 mol 该化合物最多消耗 5 mol Br₂', edge)
              : foot(214, '分别观察两个苯环和中间的含氧环', edge))
        )
      },
      [
        [
          '把两类不饱和结构分开',
          String.raw`中间含氧环的右侧有一个碳碳双键，能和 $\ce{HBr}$ 发生加成，B 正确。分子中另有酚羟基、醚键和酮羰基。`,
        ],
        [
          '避免重数同一位置',
          String.raw`两个苯环各有两个符合条件的氢。左环 2 号位虽同时邻近两个酚羟基，也只算一次。按题设计量，四处取代加一处加成，共消耗五份 $\ce{Br2}$。`,
        ],
      ],
      255
    )
  }

  examFigure(
    'C2022-浙江（6月）-7',
    '乙醇和丙三醇的分子组成及两种含氧化合物的连接方式',
    (i) => {
      if (!i)
        return (
          head('两种醇的元素组成') +
          rep(2, (j) => {
            const y = j ? 153 : 83
            return (
              t(53, y + 6, j ? '丙三醇' : '乙醇', ink, 15) +
              dots(119, y, j ? 3 : 2, 'slate', 8, 18) +
              dots(213, y, j ? 8 : 6, 'azure', 6, 13) +
              badge(310, y + 5, '？', 28, brick, warm, 15)
            )
          }) +
          t(119, 53, 'C', ink, 15) +
          t(213, 53, 'H', blue, 15) +
          t(310, 53, 'O', brick, 15) +
          foot(210, '每个球代表一个原子，还缺几个氧原子？', edge)
        )
      if (i === 1)
        return (
          head('再看两种分子中羟基的个数') +
          species(70, 80, 'H₃C', ink, 16) +
          bond(89, 80, 122, 80) +
          species(141, 80, 'CH₂', ink, 16) +
          bond(141, 92, 141, 141, 1, teal) +
          species(141, 153, 'OH', teal, 16) +
          rep(3, (j) => {
            const x = 211 + j * 57
            return (
              species(x, 80, j === 1 ? 'CH' : 'CH₂', ink, 16) +
              (j === 2 ? '' : bond(x + 18, 80, x + 39, 80)) +
              bond(x, 92, x, 141, 1, brick) +
              species(x, 153, 'OH', brick, 16)
            )
          }) +
          split(179, 58, 129) +
          t(92, 191, '1 个羟基', teal, 14) +
          t(264, 191, '3 个羟基', brick, 14) +
          foot(225, '官能团数目不同，不能互称同系物', edge)
        )
      return (
        head('用同一分子式核对另一组关系') +
        chain([
          [35, 135],
          [88, 105],
          [141, 135],
        ]) +
        bond(88, 105, 88, 66, 2, brick) +
        species(88, 56, 'O', brick, 15) +
        chain([
          [202, 135],
          [248, 111],
          [312, 111],
          [280, 64],
          [248, 111],
        ]) +
        species(280, 64, 'O', brick, 15) +
        t(88, 173, '丙酮', ink, 15) +
        t(265, 173, '环氧丙烷', ink, 15) +
        foot(217, '都是 C₃H₆O，结构不同，互为同分异构体')
      )
    },
    [
      [
        '同系物还要比较官能团',
        String.raw`乙醇为 $\ce{C2H6O}$，丙三醇为 $\ce{C3H8O3}$。两者羟基个数不同，组成也不只是相差若干个 $\ce{CH2}$，A 的说法错误。`,
      ],
      [
        '同分异构体看连接方式',
        '丙酮中氧和碳以双键连接，环氧丙烷中的氧与两个碳共同形成三元环。分子式相同而结构不同，D 的说法正确。',
      ],
    ],
    247
  )

  examFigure(
    'C2022-海南-6',
    '氯化镁、氯化亚铁、酸性高锰酸钾的实验现象预测',
    (i) => {
      if (!i)
        return (
          head('三组实验　滴加前的溶液') +
          rep(3, (j) => {
            const x = 62 + j * 118
            return (
              t(x, 58, ['NaOH', 'KSCN', '乙醇'][j], ink, 14) +
              droplet(x, 79, 'water', 0.86) +
              tube(x, 171, ['water', '#cce7cf', '#96478d'][j], 76, 40, 0.65) +
              t(x, 205, ['MgCl₂', 'FeCl₂', '酸性 KMnO₄'][j], edge, 14)
            )
          }) +
          foot(240, '比较沉淀、显色和褪色现象', edge)
        )
      if (i === 1)
        return (
          head('沉淀能否溶解，显色需要哪种离子？') +
          tube(90, 156, 'water', 97, 46, 0.7, sediment(-16, -8, 32, 17, white, light)) +
          tube(266, 156, '#cce7cf', 97, 46, 0.7) +
          t(90, 187, '过量 NaOH', ink, 14) +
          t(266, 187, 'Fe²⁺ 遇 SCN⁻', ink, 14) +
          t(90, 216, 'Mg(OH)₂ 仍在', teal, 14) +
          t(266, 216, '不显血红色', teal, 14)
        )
      return (
        head('酸性高锰酸钾氧化乙醇') +
        tube(74, 165, '#96478d', 110, 48, 0.7) +
        tube(286, 165, 'water', 110, 48, 0.7) +
        arrow(116, 104, 243, 104, teal, 2) +
        t(180, 87, '乙醇过量', teal, 14) +
        t(74, 194, 'MnO₄⁻', plum, 16) +
        t(286, 194, 'Mn²⁺', ink, 16) +
        foot(235, '高锰酸根被还原，溶液的紫红色褪去', edge)
      )
    },
    [
      [
        '核对沉淀和显色',
        '氢氧化镁不因氢氧化钠过量而消失。硫氰化钾检验铁离子时出现血红色，亚铁离子没有这一特征。过量氯化钠也不能把碘化银全部转成氯化银。',
      ],
      [
        '由还原产物解释颜色',
        String.raw`乙醇可被酸性高锰酸钾氧化。在酸性条件下，紫红色的 $\ce{MnO4-}$ 被还原为 $\ce{Mn^2+}$。当乙醇足量时紫红色褪去，D 的预测正确。`,
      ],
    ],
    262
  )

  examFigure(
    'C2022-湖北-2',
    '莲藕多酚题图中的苯环与取代基',
    (i) => {
      const c = i ? teal : ink
      return (
        head(
          i === 0
            ? '含三个羟基的多酚结构'
            : i === 1
              ? '找酚羟基邻位上仍保留氢的位置'
              : '把这两个位置的氢换成溴'
        ) +
        benz(175, 129, 37) +
        [-150, -90, -30]
          .map((a, j) => {
            const [u, v] = xy(175, 129, 75, a)
            return (
              bond(...xy(175, 129, 37, a), ...xy(175, 129, 59, a), 1, c) +
              species(u, v, j ? 'OH' : 'HO', c, 15)
            )
          })
          .join('') +
        bond(175, 166, 175, 187) +
        species(192, 198, 'COOR', ink, 15) +
        (i
          ? [30, 150]
              .map((a) => {
                const [u, v] = xy(175, 129, 78, a)
                return (
                  bond(...xy(175, 129, 37, a), ...xy(175, 129, 62, a), 1, brick) +
                  species(u, v, i === 1 ? 'H' : 'Br', brick, 15)
                )
              })
              .join('')
          : '') +
        foot(
          239,
          ['观察酚羟基与芳环上氢的位置', '左右两侧各有一个邻位氢', '能与溴水发生取代反应'][i],
          i ? pine : edge
        )
      )
    },
    [
      [
        '补出芳环上的氢',
        '苯环有三个酚羟基，另一个位置接酯基。未画取代基的两处各有一个氢，分别在相邻酚羟基的邻位。',
      ],
      [
        '判断能否溴代',
        '酚羟基使芳环上的邻、对位易受取代。题图两处邻位有氢，均可溴代，因此 A 的说法错误。酚羟基还可与铁离子发生显色反应。',
      ],
    ],
    262
  )

  {
    function salvianolic(i) {
      const R = 22,
        d = R * Math.sin(Math.PI / 3),
        c = i === 1 ? teal : ink,
        h = i === 1 ? brick : ink
      const stereos = [
        [74, 117],
        [96, 113],
        [217, 94],
        [177, 144],
      ]
      return (
        benz(97, 72, R) +
        bond(97 - d, 61, 59, 50) +
        right(57, 54, 'HO', c, 14) +
        chain([
          [97 - d, 83],
          [60, 96],
          [74, 117],
          [96, 113],
          [97, 94],
        ]) +
        species(60, 96, 'O', ink, 14) +
        bond(74, 117, 65, 135.95) +
        benz(54, 155, R, 0) +
        chain([
          [96, 113],
          [123, 132],
          [150, 122],
          [177, 144],
          [201, 144],
          [211, 161.95],
        ]) +
        bond(123, 132, 115, 147, 2) +
        species(111, 155, 'O', ink, 14) +
        species(150, 122, 'O', ink, 14) +
        bond(177, 144, 170, 164) +
        right(173, 176, 'HOOC', ink, 14) +
        benz(222, 181, R, 0) +
        chain(
          [
            [97 + d, 83],
            [134, 94],
            [153, 83],
            [172, 94],
            [193, 83],
            [217, 94],
            [239, 83],
            [262, 94],
          ],
          [1],
          ink,
          h
        ) +
        bond(172, 94, 172, 110, 2) +
        species(172, 119, 'O', ink, 14) +
        species(193, 83, 'O', ink, 14) +
        bond(217, 94, 217, 113) +
        left(212, 127, 'COOH', ink, 14) +
        benz(284, 94, R, 0) +
        bond(306, 94, 323, 94) +
        species(335, 94, 'OH', c, 14) +
        bond(295, 94 - d, 305, 57.6) +
        left(304, 57, 'OH', c, 14) +
        [
          [54, 155],
          [222, 181],
        ]
          .map(
            ([x, y]) =>
              bond(x - 11, y + d, x - 20, y + d + 16) +
              right(x - 19, y + d + 27, 'HO', c, 14) +
              bond(x + 11, y + d, x + 20, y + d + 16) +
              left(x + 15, y + d + 27, 'OH', c, 14)
          )
          .join('') +
        (i === 2 ? stereos.map(([x, y]) => bulb(x, y, 5.3, brick)).join('') : '')
      )
    }
    examFigure(
      'C2023-湖北-4',
      '丹参水溶性成分的四个芳环及两条含氧侧链',
      (i) => {
        if (i < 3)
          return (
            head(
              [
                '丹参水溶性成分的分子骨架',
                '酚羟基用绿色标出，烯键用红色标出',
                '找与四个不同基团相连的饱和碳',
              ][i]
            ) +
            salvianolic(i) +
            foot(
              265,
              ['沿每条支链寻找官能团', '芳环可发生取代，酚羟基和烯键可被氧化', '空心圆所标位置是 4 个手性碳'][
                i
              ],
              edge
            )
          )
        return (
          head('分别数与 NaOH 反应的结构') +
          rep(3, (j) => {
            const y = 77 + 56 * j
            return (
              left(22, y + 6, ['酚羟基', '羧基', '醇形成的酯基'][j], ink, 14) +
              rep([7, 2, 2][j], (k) => ball(141 + k * 20, y, 8, ['jade', 'azure', 'clay'][j])) +
              right(332, y + 5, [7, 2, 2][j] + ' 份', ink, 14)
            )
          }) +
          foot(254, '1 mol 该物质最多消耗 11 mol NaOH')
        )
      },
      [
        [
          '找能取代和能氧化的部位',
          '酚羟基的邻位有芳环氢，可以被溴取代。酯基水解也属于取代反应。酚羟基和碳碳双键容易被氧化，因此选 B。',
        ],
        [
          '四个基团逐个比较',
          '五元含氧环中有两个手性碳。两条酯链上各有一个碳同时连接氢、羧基、含芳环的碳链和酯基氧。合计四个。',
        ],
        [
          '按反应计量复核',
          String.raw`分子中有七个酚羟基、两个羧基和两个醇形成的酯基。碱足量时分别计入 $7+2+2=11$ 份。醚氧不另外消耗 $\ce{NaOH}$。`,
        ],
      ],
      286
    )
  }

  {
    function ferutinin(i) {
      const base = [112, 117]
      const neighbors = [
        [95, 87],
        [147, 105],
        [101, 150],
      ]
      const R = 30
      return (
        skeleton([
          [112, 117],
          [95, 87],
          [114, 58],
          [147, 69],
          [147, 105],
        ]) +
        chain(
          [
            [147, 69],
            [174, 48],
            [208, 57],
            [222, 87],
            [206, 116],
            [170, 126],
            [147, 105],
          ],
          [2]
        ) +
        bond(147, 69, 139, 39) +
        bond(222, 87, 255, 87) +
        bond(112, 117, 84, 117, 1, i ? teal : ink) +
        species(69, 117, 'HO', i ? teal : ink, 15) +
        chain([
          [112, 117],
          [101, 150],
          [70, 155],
        ]) +
        bond(101, 150, 122, 173) +
        chain([
          [170, 126],
          [161, 159],
          [183, 178],
          [212, 178],
        ]) +
        species(161, 159, 'O', ink, 14) +
        bond(183, 178, 171, 201, 2) +
        species(166, 210, 'O', ink, 14) +
        benz(242, 178, R, 0) +
        bond(272, 178, 301, 178) +
        species(316, 178, 'OH', ink, 15) +
        (i
          ? dot(...base, 4, teal) +
            neighbors
              .map(([u, v], j) => {
                const [a, b] = [
                  [-20, -3],
                  [16, -13],
                  [22, -8],
                ][j]
                return (
                  bond(...base, u, v, 1, brick) +
                  dot(u, v, 4.1, brick) +
                  label(u + a, v + b + 5, j + 1, brick, 14)
                )
              })
              .join('')
          : '')
      )
    }
    examFigure(
      'C2024-山东-8',
      '阿魏喃宁的环系、醇羟基和酯侧链',
      (i) => {
        if (i < 2)
          return (
            head(i ? '确定醇羟基所在碳的三个邻碳' : '阿魏喃宁的分子结构') +
            ferutinin(i) +
            foot(250, i ? '只检查紧邻醇羟基所在碳的 C—C 键' : '比较两个羟基连接的碳', edge)
          )
        return (
          head('分别补出三个邻碳上省略的氢') +
          rep(3, (j) => {
            const y = 69 + 60 * j
            return (
              badge(34, y + 5, j + 1, 23, brick, warm) +
              species(83, y, 'C', teal, 16) +
              bond(96, y, 126, y) +
              species(149, y, j ? 'CH' : 'CH₂', brick, 15) +
              left(185, y + 5, ['五元环上的亚甲基', '两个环的共用碳', '支链的次甲基'][j], ink, 14)
            )
          }) +
          foot(243, '三个邻碳均有氢，且位置不等效')
        )
      },
      [
        [
          '从醇羟基出发',
          '只看左侧的醇羟基。与它直接相连的碳还有三根碳碳单键，分别通往五元环、两环交界以及异丙基。右侧酚羟基不按醇脱水分析。',
        ],
        [
          '逐一检查邻碳上的氢',
          '1 号位有两个氢，2、3 号位各有一个氢。三个邻碳所连的基团不同。按本题对消去位置的判断，有三种可能，故 B 所说“最多两种”错误。',
        ],
      ],
      270
    )
  }

  examFigure(
    'C2024-浙江（1月）-9',
    '三种有机物与浓溴水的现象比较',
    (i) => {
      if (i === 2)
        return (
          head('另一种检验　还原性糖的干扰') +
          rep(2, (j) => {
            const x = 85 + 188 * j
            return (
              tube(x, 160, 'water', 100, 55, 0.68, sediment(-19, -9, 38, 20, '#be4e2e', '#7d301f')) +
              t(x, 194, j ? '水解生成的葡萄糖' : '未水解的麦芽糖', ink, 14)
            )
          }) +
          foot(228, '二者都能使新制 Cu(OH)₂ 生成砖红色 Cu₂O', edge)
        )
      return (
        head(i ? '层数、颜色、沉淀分别比较' : '用同一种试剂鉴别三种有机物') +
        rep(3, (j) => {
          const x = 62 + 118 * j
          const upper =
            r(-23.5, -75, 47, 43, '#fcf5dd') +
            l(-23, -75, 23, -75, gray, 1.25) +
            l(-23, -32, 23, -32, edge, 1.2)
          const whiteSolid =
            rep(17, (k) => chip(-16 + ((k * 13) % 32), -15 - ((k * 17) % 43), 4, 4, white, 1)) +
            sediment(-16, -8, 32, 16, white, light)
          return (
            (!i ? droplet(x, 54, '#df914a', 1.25) : '') +
            tube(
              x,
              160,
              i && j === 0 ? '#d97132' : 'water',
              93,
              50,
              i && j === 0 ? 0.34 : 0.72,
              !i ? '' : j === 0 ? upper : j === 2 ? whiteSolid : ''
            ) +
            t(x, 188, ['溴乙烷', '乙醛', '苯酚'][j], ink, 15) +
            (i ? t(x, 219, ['下层有色', '褪色', '白色沉淀'][j], j ? teal : brick, 14) : '')
          )
        }) +
        (i ? '' : foot(228, '所用试剂为浓溴水', edge))
      )
    },
    [
      [
        '观察下层，再看有无沉淀',
        '溴乙烷比水密度大，萃取溴后下层有色。乙醛被溴水氧化，溴的颜色褪去。苯酚生成白色的三溴苯酚沉淀，三者可区分，A 正确。',
      ],
      [
        '用反例检验水解判断',
        '麦芽糖本身就有还原性。按题目条件加热，无论反应前还是水解后，都可能产生砖红色氧化亚铜。仅凭阳性现象不能判断是否水解。',
      ],
    ],
    250
  )

  {
    function methoxyAcid(x, y, methyl, i) {
      const R = 30,
        d = R * Math.sin(Math.PI / 3),
        c = i ? (methyl ? brick : teal) : ink
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(0, -R, 0, -49) +
          left(-6, -53, 'COOH', ink, 14) +
          bond(d, 15, d + 16, 24, 1, c) +
          left(d + 17, 30, methyl ? 'OCH₃' : 'OH', c, 14) +
          bond(-d, 15, -d - 16, 24, 1, c) +
          right(-d - 17, 30, methyl ? 'H₃CO' : 'HO', c, 14) +
          bond(0, 30, 0, 50, 1, c) +
          left(-6, 62, methyl ? 'OCH₃' : 'OH', c, 14)
      )
    }
    examFigure(
      'C2024-甘肃-8',
      '芳香酸 Ⅰ 和 Ⅱ 的三个含氧取代基',
      (i) => {
        if (i < 2)
          return (
            head(i ? '羧基保留，另外三处同时变化' : '曲美托嗪合成路线中的 Ⅰ 和 Ⅱ') +
            methoxyAcid(82, 122, false, i) +
            methoxyAcid(262, 122, true, i) +
            t(82, 226, i ? 'Ⅰ　酚羟基' : 'Ⅰ', i ? teal : ink, 15) +
            t(262, 226, i ? 'Ⅱ　醚键' : 'Ⅱ', i ? brick : ink, 15)
          )
        return (
          head('放大其中一处变化') +
          rep(2, (j) => {
            const y = 80 + j * 72,
              c = j ? brick : teal
            return (
              benz(72, y, 26, 0) +
              bond(98, y, 133, y, 1, c) +
              species(145, y, 'O', c, 16) +
              bond(156, y, 193, y, 1, c) +
              species(213, y, j ? 'CH₃' : 'H', c, 15) +
              right(333, y + 5, j ? '醚键' : '酚羟基', c, 15)
            )
          }) +
          foot(215, '每处组成虽只相差 CH₂，但官能团不同') +
          foot(243, '不能据此判为同系物', edge)
        )
      },
      [
        ['对齐两种芳香酸', 'Ⅰ 和 Ⅱ 都有羧基。沿苯环逐位对照，Ⅰ 的三个酚羟基在 Ⅱ 的对应位置都变为甲氧基。'],
        [
          '以氧原子的连接方式判断',
          String.raw`Ⅰ 的氧连接氢和芳环碳，Ⅱ 中相应的氧连接两个碳，形成醚键。分子组成虽相差三个 $\ce{CH2}$，但官能团种类不同，A 错。`,
        ],
      ],
      265
    )
  }

  {
    function neroliX(x, y, dry) {
      const R = 31,
        d = R * Math.sin(Math.PI / 3),
        c = dry ? teal : ink
      return g(
        x,
        y,
        ring(0, 0, R, [5], ink, c) +
          (dry
            ? bond(d, -15.5, d, 15.5, 1, brick) + bond(d - 5, -12.5, d - 5, 12.5, 1, brick)
            : bond(d, -15.5, d + 20, -27) + species(d + 32, -34, 'OH', ink, 15)) +
          bond(0, -R, 0, -60) +
          bond(0, R, 0, 62) +
          bond(0, 62, d, 77.5) +
          bond(0, 62, -d, 77.5, 2, c)
      )
    }
    function neroliY(x, y, hydrolyzed) {
      const c = hydrolyzed ? teal : ink
      return g(
        x,
        y,
        chain(
          [
            [0, -58],
            [0, -30],
            [-25, -15],
            [-25, 15],
            [0, 30],
            [0, 60],
            [25, 74],
          ],
          [4]
        ) +
          bond(0, 60, -25, 74) +
          bond(0, -30, 25, -15) +
          bond(25, -15, 25, 15, 2) +
          bond(0, -30, 13, -38, 1, c) +
          (hydrolyzed
            ? species(28, -43, 'OH', c, 15)
            : species(20, -42, 'O', c, 14) +
              bond(27, -38, 44, -29) +
              bond(44, -29, 44, -10, 2) +
              species(44, -1, 'O', c, 14) +
              bond(44, -29, 60, -39) +
              species(68, -44, 'H', ink, 14))
      )
    }
    examFigure(
      'C2024-重庆-7',
      '橙花和橙叶精油中有机物 X 与 Y 的结构',
      (i) => {
        if (i < 2)
          return (
            head(i ? '标出 X 脱水前后的碳碳双键' : '两种精油成分的分子骨架') +
            neroliX(74, 103, false) +
            (i
              ? arrow(143, 110, 202, 110, teal, 2) + t(172, 89, '脱水', edge, 14) + neroliX(265, 103, true)
              : neroliY(240, 103, false)) +
            t(74, 210, i ? '原有 2 个' : 'X', ink, 15) +
            t(256, 210, i ? '增加 1 个' : 'Y', ink, 15) +
            foot(246, i ? '产物有 3 个碳碳双键，官能团只有 1 种' : '分别观察羟基和酯基的位置', edge)
          )
        return (
          head('Y 在酸性条件下水解') +
          neroliY(57, 104, false) +
          arrow(142, 104, 196, 104, teal, 2) +
          neroliY(239, 104, true) +
          t(310, 142, '＋', ink, 15) +
          t(310, 171, 'HCOOH', brick, 14) +
          t(57, 206, 'Y', ink, 15) +
          t(238, 206, '醇', teal, 14) +
          t(310, 206, '甲酸', brick, 14) +
          foot(246, '甲酸酯基水解后得到羧酸和醇', edge)
        )
      },
      [
        [
          '区分种类和个数',
          'X 的环内和侧链上各有一个碳碳双键。脱水后羟基消失，环内再形成一个双键。产物的三个双键属于同一种官能团，故 B 错。',
        ],
        [
          '认清甲酸酯基',
          String.raw`Y 中酯基羰基碳与氢直接相连，是甲酸酯。酸性水解可得到甲酸和相应的醇，原来的两个 $\ce{C=C}$ 在这一水解过程中保留。`,
        ],
      ],
      267
    )
  }

  examFigure(
    'C2025-上海-19',
    '原料 A 的五元环与含氧侧基',
    (i) => {
      const c = i === 1 ? brick : ink,
        h = i === 2 ? teal : ink
      return (
        head(['原料 A　按题意找含氧官能团', '把羧基中的两个氧放在一起', '再看五元环上直接连接的羟基'][i]) +
        skeleton([
          [90, 89],
          [135, 74],
          [165, 116],
          [135, 158],
          [90, 143],
        ]) +
        species(86, 143, 'HN', ink, 16) +
        bond(135, 74, 145, 49, 1, h) +
        species(155, 43, 'OH', h, 16) +
        (i
          ? bond(135, 158, 177, 175, 1, c) +
            species(189, 180, 'C', c, 16) +
            bond(189, 168, 189, 141, 2, c) +
            species(189, 131, 'O', c, 16) +
            bond(201, 180, 238, 180, 1, c) +
            species(255, 180, 'OH', c, 16)
          : bond(135, 158, 166, 178) + left(166, 186, 'COOH', ink, 16)) +
        (i === 1
          ? brace(171, 202, 274, '一个羧基', brick, 20)
          : i === 2
            ? left(220, 66, '醇羟基', teal, 15) + arrow(212, 62, 174, 49, teal, 1.7)
            : '') +
        foot(
          250,
          ['比较两个 OH 分别连接的碳', '羧基内的 OH 不另算为醇羟基', '含氧官能团的结构简式　—COOH、—OH'][i],
          edge
        )
      )
    },
    [
      [
        '展开羧基辨认整体',
        String.raw`侧链中的 $\ce{-COOH}$ 展开后，碳氧双键和羟基连在同一个碳上，二者合起来写作一个羧基。`,
      ],
      [
        '辨认独立的醇羟基',
        String.raw`五元环上方的羟基直接连接饱和碳，是醇羟基。题目要求结构简式，应写 $\ce{-COOH}$ 和 $\ce{-OH}$，无需列出不含氧的基团。`,
      ],
    ],
    270
  )

  {
    // R stands for the N-protecting group retained through stage 4.
    function protectedProline(x, y, stage, tone = ink) {
      const ph = 'DEH'.includes(stage)
      return g(
        x,
        y,
        skeleton(
          [
            [0, 0],
            [35, -12],
            [56, 18],
            [35, 48],
            [0, 36],
          ],
          stage === 'H' ? [0] : stage === 'E' ? [1] : [],
          ink,
          4,
          1.95,
          tone
        ) +
          species(0, 36, 'N', ink, 15) +
          (stage === 'H'
            ? chain([
                [-9, 41],
                [-31, 52],
                [-62, 36],
                [-93, 52],
                [-114, 40],
              ]) +
              bond(-31, 52, -31, 74, 2) +
              species(-31, 83, 'O', ink, 14) +
              species(-62, 36, 'O', ink, 14) +
              benz(-136.52, 27, 26)
            : bond(-10, 36, -27, 36) + species(-37, 36, 'R', ink, 15)) +
          bond(35, 48, 46, 67) +
          left(42, 80, 'COOH', ink, 14) +
          (ph ? bond(35, -12, 56, -32) + benz(75, -43, 22) : '') +
          (stage === 'D'
            ? bond(35, -12, 22, -36, 1, tone) + species(15, -42, 'HO', tone, 15)
            : ph
              ? ''
              : bond(35, -12, 35, -39, stage === 'C' ? 2 : 1, tone) +
                species(35, -49, stage === 'C' ? 'O' : 'OH', tone, 15))
      )
    }
    examFigure(
      'C2025-上海-21',
      '保护基用 R 表示的反应物 B 和后续产物 D',
      (i) => {
        const start = ['B', 'C', 'B'][i],
          end = i === 2 ? 'C' : 'D'
        return (
          head(['由反应 3 的产物反推反应 2', '先找 D 中同时连苯基和羟基的碳', '对照同一碳上的成键变化'][i]) +
          protectedProline(58, 110, start, i ? teal : ink) +
          protectedProline(227, 110, end, i ? brick : ink) +
          arrow(139, 130, 181, 130, teal, 2) +
          t(160, 111, ['经 C', '反应 3', '反应 2'][i], ink, 14) +
          t(60, 200, start, ink, 16) +
          t(229, 200, end, ink, 16) +
          foot(
            238,
            ['R 代表氮上的保护基', '由题给羰基加成规律推得 C 的酮羰基', '由仲醇变成酮，反应 2 属于氧化反应'][
              i
            ],
            edge
          )
        )
      },
      [
        [
          '从加成产物定位羰基',
          '按题给格氏加成规律，D 中苯基和羟基所连的同一个碳，在 C 中应为羰基碳。该碳还与两个环碳相连，因此为酮。',
        ],
        [
          '由氢数确定反应类型',
          String.raw`比较 B 和 C，局部结构由 $\ce{-CH(OH)-}$ 变为 $\ce{-CO-}$，氧原子数不变，氢原子总数少两个。由此判断反应 2 是氧化反应。`,
        ],
      ],
      260
    )

    examFigure(
      'C2025-上海-23',
      '比较 D 的羟基与 E 环内双键的位置',
      (i) => {
        if (i === 2)
          return (
            head('从另一侧消去，保留氮上的保护基') +
            protectedProline(198, 108, 'H', brick) +
            foot(228, 'H 中的双键紧邻环上的氮原子', edge, 15) +
            foot(256, '其余位置与 E 一致')
          )
        return (
          head(i ? '检查 D 中羟基所在碳的相邻位置' : '由 D 脱水得到 E 和 E 的异构体 H') +
          protectedProline(54, 112, 'D') +
          protectedProline(226, 112, 'E', i ? teal : ink) +
          arrow(145, 134, 181, 134, teal, 1.8) +
          (i
            ? dot(54, 112, 4.3, brick) +
              dot(110, 130, 4.3, teal) +
              t(33, 107, 'a', brick, 15) +
              t(129, 139, 'b', teal, 15)
            : '') +
          t(57, 212, 'D', ink, 16) +
          t(230, 212, 'E', ink, 16) +
          foot(252, i ? 'E 的双键在 b 侧，另一种产物可从 a 侧形成' : '以 R 代替不变的氮上保护基', edge)
        )
      },
      [
        [
          '检查两侧有没有氢',
          'D 的羟基所连碳两侧各有一个亚甲基。两者都含氢，但只有 a 侧的亚甲基直接和氮相连，两个位置不等效。',
        ],
        [
          '把双键移到另一侧',
          'E 在 b 侧形成双键。若改由 a 侧失去一个氢，双键就紧邻氮原子。苯基、羧基和氮上的保护基保持原位。',
        ],
      ],
      277
    )
  }

  {
    function galloyl(x, y, focus) {
      const R = 29,
        d = R * Math.sin(Math.PI / 3),
        c = focus ? teal : ink
      return g(
        x,
        y,
        p('M-94 22q3 -7 6 0t6 0t6 0', ink, 1.6) +
          bond(-84, 22, -59, 0) +
          bond(-59, 0, -73, -25, 2) +
          species(-78, -33, 'O', ink, 15) +
          bond(-59, 0, -29, 0) +
          benz(0, 0, R, 0) +
          bond(14.5, -d, 28, -49) +
          species(33, -57, 'O', ink, 15) +
          bond(41, -57, 65, -57) +
          bond(65, -57, 79, -33, 2) +
          species(84, -24, 'O', ink, 15) +
          bond(65, -57, 83, -77) +
          benz(97.5, -77 - d, R, 0) +
          bond(29, 0, 50, 0) +
          species(64, 0, 'OH', c, 15) +
          bond(14.5, d, 24, d + 17) +
          species(33, d + 28, 'OH', c, 15) +
          bond(126.5, -77 - d, 149, -77 - d) +
          species(164, -77 - d, 'OH', c, 15) +
          rep(2, (j) => {
            const a = 97.5 + (j ? 1 : -1) * 14.5,
              u = a + (j ? 1 : -1) * 12
            return (
              bond(a, -77 - 2 * d, u, -98 - 2 * d) +
              species(u + (j ? 7 : -7), -107 - 2 * d, j ? 'OH' : 'HO', c, 15)
            )
          }) +
          (focus
            ? [
                [68.5, -77 - d],
                [112, -77],
              ]
                .map(([u, v]) => dot(u, v, 4, brick))
                .join('')
            : '')
      )
    }
    function tanninRing(x, y, focus) {
      const R = 37,
        d = R * Math.sin(Math.PI / 3)
      return g(
        x,
        y,
        ring(0, 0, R) +
          species(0, R, 'O', ink, 15) +
          bond(0, -R, 0, -R - 24) +
          left(-5, -R - 28, 'OR', ink, 15) +
          rep(2, (j) => {
            const a = j ? 1 : -1
            return (
              bond(a * d, -R / 2, 2 * a * d, -R) +
              (j ? left(2 * d + 2, -R + 4, 'OR', ink, 15) : right(-2 * d - 2, -R + 4, 'RO', ink, 15))
            )
          }) +
          bond(d, R / 2, 2 * d, R) +
          left(2 * d + 2, R + 6, 'OR', ink, 15) +
          chain([
            [-d, R / 2],
            [-2 * d, R],
            [-3 * d, R / 2],
          ]) +
          right(-3 * d - 2, R / 2 + 4, 'RO', ink, 15) +
          (focus ? [0, 1, 2, 4, 5].map((j) => bulb(...xy(0, 0, R, -90 + j * 60), 4.8, brick)).join('') : '')
      )
    }
    examFigure(
      'C2025-广西-6',
      '鞣酸分子的六元含氧环和 R 取代基',
      (i) => {
        if (i === 1)
          return (
            head('展开 R 的两个芳环') +
            galloyl(126, 202, true) +
            foot(281, '红点处仍有邻位氢，绿色为酚羟基', edge)
          )
        return (
          head(i ? '回到含氧六元环，检查每个碳' : '鞣酸　相同的取代基简记为 R') +
          tanninRing(193, 142, i) +
          (i
            ? foot(230, '每个标出的碳都连接 4 个不同的基团') +
              foot(270, '共 5 个手性碳，环外的 CH₂ 不计', edge)
            : foot(231, 'R 与环或侧链上的氧原子相连', edge) + foot(268, '怎样从 R 的结构判断能否发生溴代？'))
        )
      },
      [
        [
          '先找酚羟基和相邻的芳环氢',
          'R 中仍有酚羟基，右上苯环上标出的两个位置还保留氢，均可发生溴代，故 B 正确。结构中的羧酸衍生部位已形成酯基，没有游离羧基。',
        ],
        [
          '再数六元环上的手性碳',
          '环内一个原子为氧，另外五个碳都是饱和碳。对每个碳沿环向两侧比较，连接路径不同，连同氢和环外基团，共四个不同基团。',
        ],
      ],
      304
    )
  }

  {
    function chromone(x, y, R, focus) {
      const d = R * Math.sin(Math.PI / 3),
        h = R / 2,
        c = focus ? teal : ink,
        k = focus ? brick : ink
      return g(
        x,
        y,
        benz(0, 0, R) +
          skeleton(polygon(2 * d, 0, R), [1], ink, 4, 1.95, ink, [4]) +
          species(2 * d, R, 'O', c, 14) +
          bond(2 * d, -R, 2 * d, -R - 18, 2, k) +
          species(2 * d, -R - 27, 'O', k, 14) +
          bond(0, -R, 0, -R - 18, 1, c) +
          species(0, -R - 27, 'OH', c, 14) +
          bond(-d, h, -2 * d, R) +
          right(-2 * d - 2, R + 6, 'H₃CO', c, 14) +
          bond(3 * d, h, 4 * d, R) +
          left(4 * d + 2, R + 6, 'CH₃', ink, 14)
      )
    }
    function vanillic(x, y, R, focus) {
      const d = R * Math.sin(Math.PI / 3),
        c = focus ? teal : ink
      return g(
        x,
        y,
        benz(0, 0, R, 0) +
          bond(-R, 0, -R - 19, 0) +
          right(-R - 21, 5, 'HO', c, 14) +
          bond(-R / 2, d, -R, d * 2) +
          right(-R + 3, 2 * d + 11, 'H₃CO', c, 14) +
          bond(R, 0, R + 16, 0) +
          left(R + 18, 5, 'COOH', focus ? brick : ink, 14)
      )
    }
    examFigure(
      'C2025-河北-6',
      '丁香色原酮 K 和香草酸 M 的结构',
      (i) => {
        if (i < 2)
          return (
            head(i ? '先找两种分子中都存在的官能团' : '对照 K 和 M 的含氧结构') +
            chromone(87, 116, 23, i) +
            vanillic(267, 106, 24, i) +
            t(93, 198, 'K', ink, 16) +
            t(271, 198, 'M', ink, 16) +
            foot(239, i ? '绿色标出共同的酚羟基和醚键' : '注意氧原子两侧分别连接什么原子', edge)
          )
        return (
          head('区分 K 的酮羰基与 M 的羧基') +
          rep(2, (j) => {
            const x = 86 + 182 * j
            return (
              species(x, 115, 'C', brick, 16) +
              bond(x, 102, x, 73, 2, brick) +
              species(x, 63, 'O', brick, 15) +
              bond(x - 11, 115, x - 47, 115) +
              species(x - 59, 115, 'C', ink, 15) +
              bond(x + 11, 115, x + 44, 115) +
              species(x + 59, 115, j ? 'OH' : 'C', j ? brick : ink, 15) +
              t(x, 174, j ? 'M　羧基' : 'K　酮羰基', ink, 14)
            )
          }) +
          foot(215, '再加酚羟基与醚键，含氧官能团共 4 种') +
          foot(246, '图示仅保留相邻原子', edge)
        )
      },
      [
        [
          '共同的类别计一次',
          'K 和 M 都含有酚羟基与醚键。K 的含氧环中还有一个醚氧，仍属同一类。M 中甲氧基的甲基碳为四面体构型，B 错。',
        ],
        [
          '把羧基作为整体',
          'K 的羰基碳直接连接两个碳，归为酮羰基。M 的羰基碳还连接一个羟基，归为羧基。合并同类后共有四种，D 正确。',
        ],
      ],
      266
    )
  }

  {
    function mangrove(i) {
      const R = 29,
        d = R * Math.sin(Math.PI / 3),
        c = i === 1 ? teal : ink,
        h = i === 1 ? brick : ink
      const x = 5 * d,
        y = -R * 1.5
      return g(
        101,
        154,
        benz(0, 0, R, -90, i === 1 ? blue : ink) +
          bond(0, -R, 0, -R - 22) +
          bond(0, R, 0, R + 22) +
          bond(-d, 14.5, -2 * d, 29) +
          right(-2 * d - 2, 35, 'H₃CO', ink, 15) +
          bond(d, 14.5, 2 * d, 29) +
          left(2 * d + 2, 35, 'OH', c, 15) +
          chain([
            [d, -14.5],
            [2 * d, -29],
            [3 * d, -14.5],
            [4 * d, -29],
          ]) +
          bond(2 * d, -29, 2 * d, -52, 2, h) +
          species(2 * d, -61, 'O', h, 15) +
          species(3 * d, -14.5, 'O', h, 15) +
          benz(x, y, R, -90, i === 1 ? blue : ink) +
          bond(x, y - R, x, y - R - 19) +
          species(x, y - R - 29, 'OH', c, 15) +
          bond(x - d, y - 14.5, x - 2 * d, y - 29) +
          bond(x + d, y + 14.5, x + 2 * d, y + 29) +
          bond(x + d, y - 14.5, x + 2 * d, y - 29) +
          left(x + 2 * d + 2, y - 24, 'COOH', c, 15)
      )
    }
    examFigure(
      'C2025-河南-7',
      '红树林真菌代谢产物 M 的芳环和含氧基团',
      (i) => {
        if (i < 2)
          return (
            head(i ? '从结构中各找一处反应依据' : '天然产物 M 的键线式') +
            mangrove(i) +
            foot(236, i ? '酯基可水解，苯环可加氢' : '比较两个芳环之间和环外的含氧结构', edge)
          )
        return (
          head('酚形成的酯　水解后还要再耗一份碱') +
          t(180, 63, 'Ar—CO—O—Ar′', ink, 16) +
          arrow(180, 80, 180, 116, teal, 2) +
          left(204, 102, '碱性水解', teal, 14) +
          t(95, 145, 'Ar—COO⁻', brick, 16) +
          t(265, 145, 'Ar′—O⁻', blue, 16) +
          foot(189, '原有酚羟基 2 份　羧基 1 份　酯基 2 份') +
          foot(232, '1 mol M 最多消耗 5 mol NaOH', edge)
        )
      },
      [
        [
          '根据反应部位举例',
          '两个芳环之间的酯基可水解，属于取代反应。苯环在适当条件下可以加氢，属于加成反应。因此 C 正确。',
        ],
        [
          '酚酯按两份碱计算',
          String.raw`图中只看两个芳基间的酯键。酚酯碱性水解后形成羧酸盐与酚盐，共耗两份碱。再计入原有的两个酚羟基和一个羧基，合计五份。`,
        ],
      ],
      258
    )
  }

  {
    function salicylic(x, y, R, group, focus) {
      const d = R * Math.sin(Math.PI / 3)
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(0, -R, 0, -R - 16) +
          species(0, -R - 26, 'OH', ink, 14) +
          bond(d, -R / 2, d + 13, -R / 2 - 7.5) +
          left(d + 14, -R / 2 - 4, 'COOH', ink, 14) +
          (group ? bond(0, R, 0, R + 17, 1, focus) + species(0, R + 28, group, focus, 15) : '')
      )
    }
    examFigure(
      'C2025-浙江（6月）-9',
      '水杨酸、中间体与美沙拉嗪的三个芳环',
      (i) => {
        if (!i)
          return (
            head('对照两个反应前后的芳环取代基') +
            salicylic(39, 103, 21, '', ink) +
            salicylic(154, 103, 21, 'NO₂', ink) +
            salicylic(268, 103, 21, 'NH₂', ink) +
            arrow(74, 123, 117, 123, teal, 1.8) +
            arrow(188, 123, 231, 123, teal, 1.8) +
            t(44, 190, '水杨酸', ink, 14) +
            t(155, 190, '中间体', ink, 14) +
            t(271, 190, '美沙拉嗪', ink, 14) +
            foot(231, '哪些结构会影响在盐酸中的溶解性？', edge)
          )
        if (i === 1)
          return (
            head('反应 2　硝基被还原为氨基') +
            salicylic(74, 109, 28, 'NO₂', brick) +
            salicylic(250, 109, 28, 'NH₂', teal) +
            arrow(141, 119, 189, 119, edge, 1.9) +
            foot(206, '酚羟基与羧基均保留') +
            foot(235, '反应 1 的反应物和产物都有酚羟基', edge)
          )
        return (
          head('氨基在盐酸中接受质子') +
          salicylic(96, 116, 33, 'NH₃⁺', teal) +
          t(148, 179, 'Cl⁻', blue, 15) +
          t(258, 83, '—NH₂ ＋ H⁺', ink, 15) +
          arrow(258, 96, 258, 131, teal, 2) +
          t(258, 161, '—NH₃⁺', teal, 16) +
          foot(212, '美沙拉嗪形成铵盐，有利于溶解') +
          foot(240, '水杨酸没有这一氨基', edge)
        )
      },
      [
        [
          '追踪含氮基团',
          '中间体的硝基经还原变为氨基。三个化合物都保留酚羟基，因此借助氯化铁显色不能判断反应 1 的产物中是否还混有水杨酸。',
        ],
        [
          '比较在盐酸中的状态',
          String.raw`美沙拉嗪的氨基能接受 $\ce{H+}$ 形成铵盐，在盐酸中溶解性增强。水杨酸没有这个氨基，D 所给溶解性顺序错误。`,
        ],
      ],
      263
    )
  }

  {
    function crinipellin(i) {
      // Four pentagons and an epoxide. Each shared edge is drawn once.
      const A = [72, 122],
        B = [108, 122],
        C = [119, 156],
        D = [91, 177],
        E = [62, 156]
      const F = [136, 100],
        G = [164, 122],
        H = [154, 156]
      const J = [200, 122],
        K = [210, 156],
        L = [182, 177],
        T = [211, 88]
      const sites = [D, B, C, H, G, L, J, T]
      return (
        skeleton([A, B, C, D, E]) +
        bond(...A, 51, 94, 2) +
        bond(...E, 38, 164, 2) +
        species(29, 167, 'O', ink, 15) +
        chain([D, [125, 190], C]) +
        species(125, 190, 'O', ink, 15) +
        chain([B, F, G, H, C]) +
        bond(...H, 154, 188) +
        chain([H, L, K, J, G]) +
        bond(...K, 236, 164, 2) +
        species(245, 167, 'O', ink, 15) +
        bond(...L, 182, 201) +
        species(182, 212, 'OH', i ? teal : ink, 15) +
        bond(...J, 233, 122) +
        chain([G, [154, 88], [182, 66], T, J]) +
        chain([T, [245, 77], [270, 102]]) +
        bond(245, 77, 254, 43) +
        (i ? sites.map((u) => bulb(...u, 4.7, brick)).join('') : '')
      )
    }
    examFigure(
      'C2025-贵州-4',
      '多环化合物 Crinipellin B 的五元环和含氧侧基',
      (i) => {
        if (i < 2)
          return (
            head(i ? '沿各个环寻找四个基团不同的碳' : 'Crinipellin B 的环系') +
            g(28, 0, crinipellin(i)) +
            foot(251, i ? '空心圆标出 8 个手性碳' : '观察羟基所在五元环的两个邻碳', edge)
          )
        return (
          head('放大羟基所在碳及其两个邻碳') +
          species(174, 132, 'CH', ink, 16) +
          bond(174, 145, 174, 168, 1, teal) +
          species(174, 178, 'OH', teal, 16) +
          link(174, 132, 95, 101, 1, ink, 15, 10) +
          species(95, 101, 'C', brick, 16) +
          bond(95, 112, 95, 153) +
          bond(86, 101, 45, 101) +
          bond(99, 91, 116, 55) +
          link(174, 132, 249, 101, 1, ink, 15, 10) +
          species(249, 101, 'C', brick, 16) +
          bond(245, 91, 228, 55) +
          bond(260, 101, 296, 101, 2) +
          species(307, 101, 'O', ink, 15) +
          t(81, 191, '季碳', brick, 14) +
          t(268, 191, '羰基碳', brick, 14) +
          foot(237, '两侧的碳都没有氢，无法按通常方式脱水')
        )
      },
      [
        [
          '逐个观察饱和碳',
          '共用的环碳只数一次。检查沿每条化学键所接的原子或原子团，四个都不同才标记。异丙基中间的碳连两个相同甲基，不属于手性碳。',
        ],
        [
          '检查相邻碳上的氢',
          '醇羟基所连的碳两侧，一侧是与四个碳相连的季碳，另一侧是酮羰基碳，均没有氢。氢氧化钠的乙醇溶液也不能直接照搬作醇脱水条件，D 错。',
        ],
      ],
      273
    )
  }

  {
    function copperCoil(x, y, dark = false) {
      const edge = dark ? '#131f23' : '#712a23',
        mid = dark ? '#283236' : '#ba5342',
        shine = dark ? '#4c5558' : '#ffc48a'
      const wire =
        'M-11 -42V-13Q-29 -15 -24 -24T15 -19Q27 -13 16 -6L-16 1Q-29 6 -17 12T17 15Q31 20 18 29L-10 36'
      return g(
        x,
        y,
        crisp(
          p(wire, edge, 10) +
            p(wire, mid, 6) +
            p('M-13 -41V-16M-22 -25L-5 -27M-10 0L9 -4M-16 11L10 13M-11 34L8 29', shine, 2)
        )
      )
    }
    examFigure(
      'C2025-黑吉辽蒙-6',
      '铜丝在空气中灼烧及接触乙醇后的表面颜色',
      (i) => {
        if (!i)
          return (
            head('比较氧化前后与接触乙醇后的铜丝') +
            rep(3, (j) => {
              const x = 60 + j * 120
              return copperCoil(x, 107, j === 1) + t(x, 188, ['原铜丝', '灼烧后', '接触乙醇后'][j], ink, 14)
            }) +
            arrow(100, 108, 140, 108, edge, 1.8) +
            arrow(220, 108, 260, 108, edge, 1.8) +
            foot(232, '最后重新出现光亮的紫红色', edge)
          )
        if (i === 1)
          return (
            head('先辨认铜丝表面的物质') +
            copperCoil(76, 110, true) +
            copperCoil(276, 110) +
            arrow(128, 108, 224, 108, teal, 2) +
            t(176, 90, '乙醇', teal, 14) +
            t(76, 191, '黑色 CuO', ink, 15) +
            t(276, 191, '紫红色 Cu', brick, 15) +
            foot(234, '铜元素的化合价由＋2 降到 0')
          )
        return (
          head('再对照乙醇的氧化产物') +
          rep(2, (j) => {
            const y = 82 + j * 75
            return (
              t(88, y + 5, j ? 'CuO' : 'CH₃CH₂OH', ink, 16) +
              arrow(151, y, 222, y, j ? brick : teal, 2) +
              t(186, y - 16, j ? '还原' : '氧化', j ? brick : teal, 14) +
              t(280, y + 5, j ? 'Cu' : 'CH₃CHO', ink, 16)
            )
          }) +
          foot(220, '恢复金属光泽，铜的产物应写 Cu', edge)
        )
      },
      [
        [
          '颜色对应哪种物质',
          '铜丝在空气中灼烧后表面变黑，生成氧化铜。接触乙醇后恢复光亮的紫红色，说明又得到金属铜。',
        ],
        [
          '配对氧化和还原',
          String.raw`乙醇被氧化为乙醛，氧化铜被还原成铜。反应为 $\ce{CH3CH2OH + CuO -> CH3CHO + Cu + H2O}$。A 把铜的产物写成 $\ce{Cu2O}$，与现象不符。`,
        ],
      ],
      255
    )
  }

  {
    const plumBlossom = (x, y) =>
      tile(
        x,
        y,
        [
          '.....rrr.....',
          '....rwwpr....',
          '..rrrpwprrr..',
          '.rwwprprpwwr.',
          '.rpppwowpppr.',
          '.rppoyyyoppr.',
          '..rrwyyywrr..',
          '..rpwoyowpr..',
          '.rpwppropppr.',
          '.rwppr.rpppr.',
          '..rrr...rrr..',
        ],
        { r: '#813e51', p: '#ef8591', w: '#ffe1ce', o: '#b76821', y: '#ffdf62' },
        2
      )
    function plumZ(x, y, i) {
      const c = i === 1 ? teal : ink,
        h = i === 2 ? brick : ink
      return g(
        x,
        y,
        benz(0, 0, 44, 0) +
          bond(-44, 0, -77, 0, 1, c) +
          species(-92, 0, 'HO', c, 16) +
          bond(44, 0, 90, 0) +
          bond(90, 0, 114, 41) +
          bond(90, 0, 114, -41, 2, h) +
          (i === 1
            ? rep(2, (j) => {
                const k = j ? 1 : -1
                return bond(-22, 38.1 * k, -34, 58 * k, 1, c) + species(-40, 68 * k, 'H', c, 15)
              }) + dot(44, 0, 4.5, brick)
            : '')
      )
    }
    examFigure(
      'C2026-云南-6',
      '梅花芳香成分 Z 的苯环与侧链',
      (i) => {
        if (!i)
          return (
            head('冬 · 梅花　芳香成分 Z') +
            plumBlossom(43, 43) +
            plumZ(165, 125, 0) +
            foot(216, '观察羟基所在的苯环和对侧的支链', edge)
          )
        if (i === 1)
          return (
            head('酚羟基的邻位和对位分别连着什么？') +
            plumZ(163, 123, i) +
            left(227, 72, '对位已占用', brick, 14) +
            arrow(235, 81, 210, 113, brick, 1.6, 6) +
            foot(232, '两个邻位均有氢，可取代两次')
          )
        return (
          head('侧链还有一个碳碳双键') +
          plumZ(134, 113, i) +
          t(302, 139, '加成', brick, 14) +
          arrow(291, 121, 247, 94, brick, 1.7) +
          foot(194, '取代消耗 2 份溴，加成消耗 1 份溴') +
          foot(231, '1 mol Z 最多消耗 3 mol Br₂', edge)
        )
      },
      [
        [
          '先数芳环取代位置',
          '酚羟基的两个邻位各有一个氢，对位已经连着侧链。每个能被取代的位置消耗一分子溴，两个位置合计两份。',
        ],
        [
          '再补上侧链加成',
          String.raw`侧链上还有一个 $\ce{C=C}$，能加成一分子 $\ce{Br2}$。两类反应合计，$1\,\mathrm{mol}$ Z 最多消耗 $3\,\mathrm{mol}$ 溴，D 少算一份。`,
        ],
      ],
      253
    )
  }

  examFigure(
    'C2026-北京-3',
    '苯酚和苯甲醇分子中的羟基与芳环',
    (i) => {
      if (i === 2)
        return (
          head('比较同一试剂带来的颜色变化') +
          rep(2, (j) => {
            const x = 92 + 176 * j
            return (
              droplet(x, 54, '#f6d36d', 1.05) +
              tube(x, 169, j ? '#f4e6af' : '#8455a8', 95, 54, 0.69) +
              t(x, 197, j ? '苯甲醇' : '苯酚', ink, 14) +
              t(x, 227, j ? '没有特征紫色' : '出现紫色', j ? edge : plum, 14)
            )
          }) +
          t(180, 93, 'FeCl₃', ink, 15)
        )
      return (
        head(i ? '留意是否多隔着一个亚甲基' : '判断两种水溶液可用何种试剂鉴别') +
        rep(2, (j) => {
          const x = 92 + j * 176,
            c = i ? (j ? blue : teal) : ink
          return (
            benz(x, 139, 30) +
            bond(x, 109, x, j ? 98 : 73, 1, c) +
            (j ? species(x, 88, 'CH₂', c, 15) + bond(x, 77, x, 61, 1, c) : '') +
            species(x, j ? 49 : 62, 'OH', c, 15) +
            t(x, 201, i ? (j ? '醇羟基' : '酚羟基') : j ? '苯甲醇' : '苯酚', c, 14)
          )
        }) +
        (i ? foot(237, '直接连接芳环碳的羟基才是酚羟基', edge) : '')
      )
    },
    [
      [
        '先看结构差别',
        String.raw`苯酚的羟基直接与苯环相连。苯甲醇分子中，羟基和苯环之间多一个 $\ce{-CH2-}$。后者的羟基属于醇羟基。`,
      ],
      [
        '用酚的特征反应鉴别',
        String.raw`分别加入氯化铁溶液，苯酚显紫色，苯甲醇没有这种特征显色。两种现象可以区分，选 D。`,
      ],
    ],
    257
  )

  {
    function mountainPepper(step) {
      const R = 32,
        d = R * Math.sin(Math.PI / 3),
        a = step === 1 ? teal : ink,
        h = step === 1 ? brick : ink
      const c = step === 2 ? blue : ink,
        m = step === 2 ? plum : ink
      return g(
        231,
        146,
        ring(0, 0, R, [1], ink, a) +
          chain(
            [
              [-d, -16],
              [-2 * d, -32],
              [-3 * d, -16],
              [-4 * d, -32],
              [-5 * d, -16],
              [-6 * d, -32],
              [-7 * d, -16],
            ],
            [4],
            ink,
            a
          ) +
          bond(-6 * d, -32, -6 * d, -64) +
          bond(-2 * d, -32, -d, -48) +
          bond(-2 * d, -32, -2 * d, -54, 1, h) +
          species(-2 * d, -64, 'OH', h, 15) +
          bond(0, -R, 0, -54, 1, m) +
          species(0, -64, 'O', m, 15) +
          bond(9, -69, d, -80, 1, m) +
          bond(d, -80, d, -105, 1, m) +
          bond(d, -80, 2 * d - 6, -68, 2, m) +
          species(2 * d + 3, -63, 'O', m, 15) +
          bond(0, R, 0, 54, 2, c) +
          species(0, 65, 'O', c, 15) +
          bond(d, 16, 2 * d, 32) +
          bond(2 * d, 32, 2 * d + 18, 22, 1, h) +
          species(2 * d + 30, 16, 'OH', h, 15)
      )
    }
    examFigure(
      'C2026-河南-7',
      '山胡椒属植物活性物质 L 的环内与侧链结构',
      (i) => {
        return (
          head(['L 的键线式', '先合并重复出现的烯键和羟基', '再比较环上与环外的碳氧双键'][i]) +
          mountainPepper(i) +
          (i === 1
            ? left(22, 175, '2 个 C＝C', teal, 15) + left(22, 204, '2 个羟基', brick, 15)
            : i === 2
              ? left(34, 65, '酯基　—O—C(＝O)—', plum, 14) +
                left(40, 203, '酮羰基　C＝O', blue, 14) +
                arrow(156, 199, 215, 194, blue, 1.7)
              : '') +
          foot(
            250,
            [
              '注意环上方单键氧的另一侧连着什么',
              '这 4 处结构只对应 2 种官能团',
              '共 4 种官能团，上方的酯基不能再拆分',
            ][i],
            edge
          )
        )
      },
      [
        [
          '按种类合并',
          '左侧碳链和六元环上各有一个碳碳双键，属于同一类。两个醇羟基也只算一类。左侧羟基所连的碳旁边有带氢的碳，符合消去的结构条件。',
        ],
        [
          '羰基相邻的原子决定分类',
          String.raw`环下部的羰基碳与两个碳相连，是酮羰基。环上方的 $\ce{-O-C(=O)-}$ 整体为酯基，不单列醚键。连同双键和羟基，共四种，C 错。`,
        ],
      ],
      271
    )
  }

  {
    function labeledAldehyde(step) {
      const c = step === 2 ? teal : ink,
        h = step === 2 ? brick : ink
      return (
        benz(166, 113, 39, 0) +
        link(80, 113, 127, 113, 1, ink, 8, 0) +
        species(80, 113, 'O', ink, 17) +
        link(36, 113, 80, 113, 1, c, 10, 9) +
        species(36, 113, step === 2 ? 'D' : 'H', c, 17) +
        link(205, 113, 255, 113, 1, ink, 0, 10) +
        species(255, 113, 'C', ink, 17) +
        link(255, 113, 306, 113, 1, ink, 10, 10) +
        species(306, 113, 'H', ink, 17) +
        link(255, 113, 255, 63, 2, h, 10, 11) +
        species(step === 2 ? 247 : 255, 63, step === 2 ? '¹⁸O' : 'O', h, 17)
      )
    }
    examFigure(
      'C2022-湖北-13',
      '对羟基苯甲醛与同位素标记水的平衡',
      (i) => {
        if (!i)
          return (
            head('分别追踪 ¹⁸O 和 D 的去向') +
            labeledAldehyde(0) +
            foot(187, 'D₂¹⁸O 的物质的量为醛的 10 倍', edge) +
            foot(221, '少量酸催化，反应达到平衡')
          )
        if (i === 1)
          return (
            head('在水合物中，两个氧连在同一个碳上') +
            species(80, 111, 'R', ink, 16) +
            link(80, 111, 163, 111, 1, ink, 10, 10) +
            species(163, 111, 'C', ink, 16) +
            link(163, 111, 242, 111, 1, ink, 10, 10) +
            species(242, 111, 'H', ink, 16) +
            bond(163, 101, 163, 73) +
            left(157, 64, 'OD', ink, 16) +
            bond(163, 121, 163, 151, 1, brick) +
            left(142, 169, '¹⁸OD', brick, 16) +
            right(128, 67, '原来的氧', edge, 14) +
            right(128, 169, '水中的氧', brick, 14) +
            foot(218, '脱水时，原来的氧可能随水离去', edge)
          )
        return (
          head('重氧进入醛基，氘进入酚羟基') +
          labeledAldehyde(2) +
          arrow(49, 164, 38, 131, teal, 1.8) +
          t(59, 189, '氢可交换', teal, 14) +
          arrow(293, 164, 304, 131, edge, 1.8) +
          t(291, 189, '醛氢保留', edge, 14) +
          foot(226, '酚羟基中原来的氧仍连着芳环')
        )
      },
      [
        [
          '用同碳二羟基结构追踪氧',
          String.raw`醛基可逆加水。图中用 $\ce{R}$ 表示其余部分，画出羟基氢已换成氘的一种水合物。逆反应脱去水时，两个氧中的任一个都可能留下来形成羰基。`,
        ],
        [
          '再追踪可交换的氢',
          String.raw`酚羟基中的氢可与溶剂交换，芳环与氧之间的键保留。醛基碳上的氢也不随水合、脱水而脱去。标记水大大过量，图中产物所占比例最高，对应 C。`,
        ],
      ],
      249
    )
  }

  function silverMirror(x, y, k = 1) {
    const silver =
      p('M-20 -76V-22A20 20 0 0 0 20 -22V-76Z', '#8aa2ae', 1, '#b8c6d0') +
      crisp(
        r(-18, -74, 5, 58, '#76909d') +
          r(-13, -74, 5, 64, '#d6e6ed') +
          r(-7, -74, 6, 67, white) +
          r(0, -74, 5, 67, '#d4e6ec') +
          r(5, -74, 9, 61, '#7c94a2') +
          r(14, -74, 4, 51, '#c8d7e2') +
          r(-15, -44, 31, 3, '#f1fafc') +
          r(6, -62, 12, 2, white) +
          r(11, -67, 2, 12, white) +
          r(9, -64, 6, 6, white) +
          r(-8, -11, 14, 3, '#eff8ff')
      )
    return g(x, y, tube(0, 0, 'water', 105, 44, 0.72, silver), 0, k)
  }
  {
    function finerenone(x, y, j, focus = false) {
      const d = 24 * Math.sin(Math.PI / 3),
        c = focus ? brick : ink
      return g(
        x,
        y,
        benz(0, 0, 24) +
          bond(-d, 12, -36, 21) +
          right(-38, 27, 'Br', ink, 14) +
          bond(d, -12, 36, -21, 1, c) +
          left(38, -17, ['COOH', 'COOCH₃', 'CHO'][j], c, 14) +
          bond(d, 12, 36, 21) +
          left(38, 27, j ? 'OCH₃' : 'OH', ink, 14) +
          t(0, 53, 'XYZ'[j], edge, 15)
      )
    }
    examFigure(
      'C2023-江苏-9',
      '非奈利酮三种中间体的取代基变化',
      (i) => {
        if (!i)
          return (
            head('比较苯环右侧相邻的两个取代基') +
            finerenone(65, 81, 0) +
            finerenone(236, 81, 1) +
            finerenone(151, 184, 2) +
            foot(268, '用两种试剂能否把 X、Y、Z 分开鉴别？', edge)
          )
        if (i === 1)
          return (
            head('比较三者与碳酸氢钠溶液的反应') +
            finerenone(98, 97, 0, true) +
            tube(266, 155, 'water', 100, 48, 0.65, bubbles(-6, -17, 10) + bubbles(9, -20, 6)) +
            t(266, 181, 'CO₂↑', brick, 15) +
            foot(219, '只有 X 含羧基，能产生气泡') +
            foot(255, '酚羟基与羧基的酸性不同', edge)
          )
        return (
          head('再比较 Y、Z 是否发生银镜反应') +
          finerenone(67, 80, 1, true) +
          finerenone(238, 80, 2, true) +
          tube(67, 222, 'water', 77, 33, 0.65) +
          silverMirror(238, 222, 0.73) +
          t(67, 258, '无银镜', edge, 14) +
          t(238, 258, '生成银镜', teal, 14)
        )
      },
      [
        [
          '先找能放出二氧化碳的羧酸',
          String.raw`X 既有酚羟基又有羧基。羧基能与 $\ce{NaHCO3}$ 反应放出 $\ce{CO2}$。Y 和 Z 既没有羧基，也没有酚羟基。`,
        ],
        [
          '从剩下两种中找醛',
          'Z 的醛基能将银氨溶液中的银还原为单质银，形成银镜。Y 的含氧官能团是酯基和醚键，无此现象。因此两种试剂足以鉴别，选 D。',
        ],
      ],
      289
    )
  }

  function copperTest(x, y, after = false, w = 52, h = 114) {
    const c = after ? '#bf4829' : '#3999d5',
      d = after ? '#f88351' : '#91d2f5'
    return tube(
      x,
      y,
      'water',
      h,
      w,
      0.68,
      sediment(-0.33 * w, -8, w * 0.66, h * 0.13, c, d) +
        rep(after ? 17 : 36, (k) => {
          const dx = ((k * 13.23 + k * k * 2.34) % (w * 0.67)) - 0.34 * w,
            dy = -18 - ((k * 19.2 + k * k * 1.42) % (h * (after ? 0.35 : 0.48)))
          return chip(dx, dy, 4.7, 4, c, 1) + r(dx + 1, dy + 1, 2, 1.3, d)
        })
    )
  }
  examFigure(
    'C2024-江西-4',
    '蛇孢菌素 X 中两个羰基的位置',
    (i) => {
      if (!i)
        return (
          head('X 中的两个 C＝O 分别连着哪些原子？') +
          skeleton(
            [
              [94, 114],
              [116, 90],
              [146, 90],
              [168, 114],
              [168, 145],
              [146, 167],
              [116, 167],
              [94, 145],
            ],
            [0]
          ) +
          bond(94, 114, 72, 106) +
          right(70, 109, 'OHC', ink, 15) +
          chain([
            [94, 145],
            [65, 155],
            [68, 186],
            [99, 191],
            [116, 167],
          ]) +
          bond(65, 155, 51, 147, 2) +
          species(43, 142, 'O', ink, 15) +
          bond(99, 191, 82, 217) +
          bond(99, 191, 117, 202) +
          left(118, 210, 'OH', ink, 14) +
          bond(116, 167, 135, 186) +
          chain([
            [168, 114],
            [197, 104],
            [214, 128],
            [196, 155],
            [168, 145],
          ]) +
          bond(168, 145, 174, 174) +
          chain([
            [197, 104],
            [179, 79],
            [196, 54],
            [225, 63],
            [225, 94],
            [197, 104],
          ]) +
          species(225, 94, 'O', ink, 15) +
          bond(179, 79, 150, 79) +
          chain(
            [
              [225, 63],
              [250, 46],
              [279, 59],
              [302, 41],
            ],
            [1]
          ) +
          bond(279, 59, 282, 88) +
          foot(245, '先把左侧的缩写展开', edge)
        )
      if (i === 1)
        return (
          head('把两个羰基碳周围的键展开') +
          rep(2, (j) => {
            const x = 95 + 170 * j,
              c = j ? edge : brick
            return (
              species(x, 115, 'C', c, 17) +
              link(x, 115, x, 62, 2, c, 11, 11) +
              species(x, 62, 'O', c, 17) +
              link(x, 115, x - 48, 145, 1, c, 10, 10) +
              species(x - 48, 145, j ? 'C' : 'H', c, 17) +
              link(x, 115, x + 48, 145, 1, ink, 10, 10) +
              species(x + 48, 145, 'C', ink, 17) +
              t(x, 197, j ? '五元环内的酮羰基' : '侧链上的醛基', c, 14)
            )
          }) +
          foot(239, '醛基碳还连着一个氢', edge)
        )
      return (
        head('追踪铜元素的化合价和沉淀颜色') +
        copperTest(65, 171) +
        copperTest(293, 171, true) +
        t(180, 87, '加热', ink, 14) +
        arrow(110, 109, 247, 109, teal, 2) +
        t(180, 143, '＋2 变为 ＋1', brick, 15) +
        t(65, 198, 'Cu(OH)₂', blue, 16) +
        t(293, 198, 'Cu₂O', brick, 16) +
        foot(241, '碱性条件下，醛基能还原二价铜')
      )
    },
    [
      [
        '区分醛基和酮羰基',
        String.raw`注意左上角倒写的 $\ce{OHC-}$。这个碳同时与氧、氢和环上的碳相连，属于醛基。左下角的羰基碳与两个碳相连，属于酮羰基。`,
      ],
      [
        '用醛基的还原性判断现象',
        String.raw`碱性条件下，X 与新制氢氧化铜共热，醛基被氧化，二价铜被还原为一价铜，可见砖红色 $\ce{Cu2O}$ 沉淀。因此 D 正确。`,
      ],
    ],
    264
  )

  examFigure(
    'C2024-重庆-4',
    '石油裂解气检验和乙醛实验的证据',
    (i) => {
      if (!i)
        return (
          head('把 A、B 两项的现象与解释分别对照') +
          t(88, 67, '石油裂解气', ink, 14) +
          t(269, 67, '乙醛', ink, 14) +
          tube(88, 190, '#e59041', 93, 43, 0.65) +
          tube(269, 190, 'water', 93, 43, 0.65) +
          split(180, 48, 192) +
          arrow(88, 76, 88, 111, edge, 1.8) +
          droplet(269, 85, 'water', 1.12) +
          t(88, 221, '溴的 CCl₄ 溶液', brick, 14) +
          t(269, 221, '银氨溶液', edge, 14) +
          foot(261, '图示为反应前的试剂', edge)
        )
      if (i === 1)
        return (
          head('反例　不只有乙烯能使溴褪色') +
          rep(2, (j) => {
            const x = 91 + j * 175
            return (
              species(x, 79, j ? 'CH₂＝CH—CH₃' : 'CH₂＝CH₂', ink, 15) +
              arrow(x, 98, x, 138, brick, 1.8) +
              left(x + 14, 121, 'Br₂', brick, 14) +
              left(x + (j ? -53 : -30), 166, 'CH₂', ink, 15) +
              bond(x + (j ? -24 : -1), 161, x + (j ? -9 : 14), 161) +
              left(x + (j ? -6 : 17), 166, j ? 'CH—CH₃' : 'CH₂', ink, 15) +
              rep(2, (k) => {
                const u = x + (j ? -48 : -25) + k * 47
                return bond(u, 172, u, 193, 1, brick) + species(u, 206, 'Br', brick, 15)
              })
            )
          }) +
          foot(256, '丙烯也能与溴发生加成反应', edge)
        )
      return (
        head('乙醛与银氨溶液反应') +
        t(93, 72, 'CH₃CHO', brick, 17) +
        t(93, 107, '醛基被氧化', ink, 14) +
        arrow(93, 119, 93, 176, teal, 2) +
        left(113, 154, '水浴加热', teal, 14) +
        t(93, 201, 'CH₃COO⁻', teal, 17) +
        silverMirror(275, 189, 1.22) +
        t(275, 220, 'Ag', ink, 16) +
        foot(260, '还原出的单质银附着在管壁上')
      )
    },
    [
      [
        '反例可排除唯一性',
        '石油裂解气是混合物。乙烯和丙烯都含碳碳双键，都能使溴的四氯化碳溶液褪色。单凭褪色现象无法确定气体就是乙烯，A 错。',
      ],
      [
        '对应氧化产物和还原产物',
        '乙醛的醛基具有还原性。银镜反应中，乙醛在碱性溶液中被氧化为乙酸根，银氨配离子被还原成银。因此 B 正确。',
      ],
    ],
    282
  )

  function coilTube(x, y, oxide = false) {
    const shade = oxide ? '#1d2830' : '#9b3b1d',
      light = oxide ? '#647179' : '#f38555'
    return g(
      x,
      y,
      crisp(
        r(-58, -23, 116, 46, clear) +
          r(-58, -22, 116, 6, '#c9edeb') +
          r(-58, 16, 116, 5, '#95c5c9') +
          r(-58, -24, 116, 2, glass) +
          r(-58, 22, 116, 2, glass) +
          r(-55, -20, 93, 2, white) +
          r(-60, -25, 4, 50, glass) +
          r(56, -25, 4, 50, glass)
      ) +
        rep(10, (j) => {
          const dx = j * 7 - 33
          return l(dx - 5, 10, dx, -10, shade, 3) + l(dx, -10, dx + 3, 10, light, 2)
        })
    )
  }
  examFigure(
    'C2025-广东-11',
    '从供氧瓶到铜丝、银氨溶液的实验分析',
    (i) => {
      if (!i)
        return (
          head('沿 b、c、d 看供氧与检验的位置') +
          flaskBulb(57, 156, 0.8, aqua, sediment(-20, -9, 40, 10, ink, gray) + bubbles(1, -22, 5)) +
          arrow(93, 106, 114, 106, teal, 1.75, 6) +
          coilTube(185, 106) +
          arrow(253, 106, 276, 106, teal, 1.75, 6) +
          tube(305, 151, 'water', 91, 39, 0.55) +
          rep(3, (j) => t([56, 185, 305][j], 191, ['b　供氧', 'c　铜丝', 'd　银氨溶液'][j], ink, 14)) +
          foot(235, '图示为题图中通向 d 的部分，省略支路 a', edge)
        )
      if (i === 1)
        return (
          head('只看 c 中铜丝表面的颜色变化') +
          coilTube(90, 94, true) +
          arrow(159, 94, 202, 94, teal, 2) +
          coilTube(270, 94) +
          t(90, 143, '黑色 CuO', ink, 16) +
          t(270, 143, '红色 Cu', brick, 16) +
          t(90, 188, 'CH₃CH₂OH', ink, 16) +
          arrow(159, 182, 202, 182, teal, 2) +
          t(270, 188, 'CH₃CHO', teal, 16) +
          foot(230, '氧化铜被还原，乙醇被氧化', edge)
        )
      return (
        head('d 中的现象能检验哪一种产物？') +
        silverMirror(70, 187, 1.23) +
        arrow(222, 94, 120, 94, teal, 2) +
        t(223, 72, '能还原银氨溶液', teal, 14) +
        left(230, 100, 'CH₃CHO', ink, 16) +
        left(230, 166, 'CH₃COOH', ink, 16) +
        dash(120, 160, 221, 160, gray, 1.8) +
        p('M160 149L182 171M160 171L182 149', brick, 2.5) +
        t(70, 215, '银镜', ink, 14) +
        foot(249, '有银镜也不能证明有乙酸', edge)
      )
    },
    [
      [
        '从铜丝由黑变红判断氧化还原',
        String.raw`供氧时，受热的铜表面生成黑色 $\ce{CuO}$。通入的乙醇可将它还原为红色的铜，乙醇自身被氧化，生成乙醛。`,
      ],
      [
        '区分检出乙醛和证明有乙酸',
        '能在 d 中引起银镜反应的是乙醛。即使观察到银镜，也不能把它当作生成乙酸的证据。题目要求找错误说法，选 D。',
      ],
    ],
    269
  )

  {
    function aldohexose(x, y, focus = 0) {
      const h = focus === 1 ? brick : ink,
        c = focus === 1 ? teal : ink
      return g(
        x,
        y,
        species(0, 0, 'CHO', h, 15) +
          species(0, 158, 'CH₂OH', c, 15) +
          bond(0, 11, 0, 146) +
          rep(4, (j) => {
            const dy = 32 + j * 31,
              dir = j === 1 ? -1 : 1
            return (
              bond(-27, dy, 27, dy) +
              species(dir * 42, dy, dir > 0 ? 'OH' : 'HO', c, 14) +
              species(-dir * 42, dy, 'H', ink, 14)
            )
          })
      )
    }
    function elasticLinks(x, y) {
      return g(
        x,
        y,
        rep(3, (j) => {
          const dy = j * 44
          return rep(6, (k) => {
            const dx = 36 * k,
              c = k % 2 ? '#096471' : '#278579'
            return p(`M${dx} ${dy}l8 -8h8l10 14h5l5 -6`, c, 4) + r(dx + 9, dy - 9, 5, 1.7, white)
          })
        }) +
          [0, 1]
            .map((j) =>
              rep(3, (k) => {
                const x = 12 + k * 72 + j * 35,
                  y = j * 44 - 6
                return l(x, y, x, y + 41, brick, 2.5) + rep(2, (z) => ball(x, y + 11 + 15 * z, 5, 'sand'))
              })
            )
            .join('')
      )
    }
    examFigure(
      'C2025-浙江（1月）-7',
      '葡萄糖与交联橡胶的结构和用途',
      (i) => {
        if (i === 2)
          return (
            head('用橡胶的结构和性能作对照') +
            elasticLinks(65, 81) +
            arrow(177, 201, 185, 146, brick, 1.8) +
            left(196, 194, '链间交联', brick, 14) +
            foot(236, '长链形成网状结构，较难相互滑移') +
            foot(265, '适度交联兼顾弹性和强度', edge)
          )
        return (
          head(i ? '同一个分子中，不同结构作用不同' : '对照葡萄糖的链状结构和银镜用途') +
          aldohexose(91, 62, i) +
          (i
            ? arrow(131, 62, 194, 62, brick, 1.7) +
              left(204, 68, '醛基　还原性', brick, 15) +
              p('M156 94H166V221H156', teal, 2) +
              left(186, 136, '多个羟基', teal, 15) +
              left(186, 166, '能与新制 Cu(OH)₂', ink, 14) +
              left(186, 192, '形成深蓝色溶液', ink, 14)
            : silverMirror(257, 196, 1.14) + t(257, 224, '制银镜', ink, 15)) +
          foot(266, i ? '银镜反应与链状葡萄糖的醛基有关' : '哪部分结构能解释这种用途？', edge)
        )
      },
      [
        [
          '从反应现象找到对应结构',
          '葡萄糖在溶液中可开环，链状分子含醛基，因而能发生银镜反应。多个羟基可解释它在常温下与新制氢氧化铜形成深蓝色溶液的现象。A 把两个结构的作用混淆了。',
        ],
        [
          '检查其他结构与用途的因果关系',
          '图中短线示意橡胶分子链之间的交联。网状结构有助于保持弹性并提高强度，适合制作轮胎。B 给出的结构能够解释用途。',
        ],
      ],
      288
    )
  }

  function darkSuspension(x, y, brown = false, h = 77, w = 36) {
    const c = brown ? '#564132' : '#202631'
    return tube(
      x,
      y,
      brown ? '#bda690' : '#a2b4bb',
      h,
      w,
      0.64,
      rep(36, (j) =>
        chip(
          ((j * j * 0.71 + j * 17) % (w * 0.72)) - w * 0.38,
          -8 - ((j * j * 3.39 + j * 4) % (h * 0.47)),
          3,
          2.8,
          c,
          1
        )
      )
    )
  }
  examFigure(
    'C2025-福建-6',
    '两组银镜实验中棕黑色和黑色悬浊物的出现顺序',
    (i) => {
      if (!i)
        return (
          head('同一无色溶液平分，分别加入试剂和乙醛') +
          rep(2, (j) => {
            const y = 109 + 108 * j
            return (
              left(15, y - 31, j ? 'Na₂CO₃ 溶液' : '试剂 X', edge, 14) +
              left(15, y - 5, j ? '1.0 mL' : '体积待定', ink, 14) +
              darkSuspension(136, y + 5, false, 65, 32) +
              t(136, y + 30, '黑色 ' + (j + 1), ink, 14) +
              arrow(164, y - 21, 282, y - 21, gray, 1.8) +
              t(222, y - 35, j ? '室温静置' : '保温静置', edge, 14) +
              t(222, y + 4, j ? '2 min' : '5 min', ink, 14) +
              silverMirror(309, y + 5, 0.62)
            )
          }) +
          foot(276, '两组最后都形成银镜', edge)
        )
      if (i === 1)
        return (
          head('把平分溶液之前的现象单独画出') +
          tube(56, 168, 'water', 99, 46, 0.64) +
          darkSuspension(183, 168, true, 99, 46) +
          tube(307, 168, 'water', 99, 46, 0.64) +
          rep(2, (j) => {
            const x = 88 + j * 126
            return arrow(x, 118, x + 62, 118, teal, 2) + t(x + 31, 96, '氨水', edge, 14)
          }) +
          t(56, 201, 'AgNO₃', ink, 15) +
          t(183, 201, 'Ag₂O', brick, 15) +
          t(307, 201, '无色', ink, 14) +
          foot(243, '棕黑色固体先生成，随后溶解') +
          foot(273, '此时还没有加入乙醛', edge)
        )
      return (
        head('再比较加入乙醛后两组固体的成分') +
        rep(2, (j) => {
          const x = 89 + 181 * j
          return (
            darkSuspension(x, 139, false, 83, 38) +
            t(x, 169, j ? '碳酸钠组' : '等体积水对照组', ink, 14) +
            arrow(x, 182, 152 + 56 * j, 213, teal, 1.7)
          )
        }) +
        t(180, 232, 'Ag', ink, 17) +
        foot(275, '两组的黑色悬浊物均以单质银为主', edge)
      )
    },
    [
      [
        '先辨认加氨水时的沉淀',
        String.raw`先加少量氨水，生成棕黑色 $\ce{Ag2O}$。继续加氨水，氧化银溶解，得到含银氨配离子的无色溶液。这一步还未加乙醛。`,
      ],
      [
        '再辨认加入乙醛后的固体',
        String.raw`用 $1.0\,\mathrm{mL}$ 蒸馏水作对照。加入乙醛后，两组都发生还原反应，产生的细小银粒呈黑色，银附着在管壁上形成银镜。两组固体主要成分相同，因此 C 错。`,
      ],
    ],
    296
  )

  {
    function methylPiperidine(i) {
      const c = i === 2 ? brick : ink,
        h = i === 1 ? teal : ink
      return (
        species(36, 142, 'HC', ink, 16) +
        bond(51, 142, 75, 142, 3) +
        species(84, 142, 'C', ink, 16) +
        bond(93, 142, 108, 142) +
        benz(138, 142, 30, 0) +
        link(168, 142, 211, 142, 1, ink, 0, 15) +
        species(216, 142, 'CH', ink, 16) +
        bond(211, 131, 211, 103) +
        species(211, 93, 'C', c, 15) +
        link(211, 93, 175, 71, 2, c, 9, 10) +
        species(175, 71, 'O', c, 15) +
        link(211, 93, 247, 71, 1, c, 9, 10) +
        species(247, 71, 'O', c, 15) +
        bond(257, 71, 281, 71, 1, c) +
        left(283, 76, 'CH₃', c, 16) +
        bond(231, 142, 260, 142) +
        ring(290, 142, 30, [], ink, ink, 0) +
        species(275, 168, i === 1 ? 'N⁺' : 'N', h, 15) +
        link(275, 168, 250, 195, 1, h, 11, 9) +
        species(250, 195, 'H', h, 15) +
        (i === 1 ? link(275, 168, 290, 202, 1, h, 11, 9) + species(290, 202, 'H', h, 15) : '')
      )
    }
    examFigure(
      'C2022-浙江（1月）-15',
      '含炔基、酯基与六元含氮环的化合物',
      (i) => {
        return (
          head(['比较分子两端和上方的结构', '加入酸，胺氮结合一个质子', '加入碱，酯基在碱性条件下水解'][i]) +
          methylPiperidine(i) +
          (!i
            ? foot(240, '从苯环沿单键向右，观察各原子的成键数', edge)
            : i === 1
              ? left(43, 213, '形成铵盐', teal, 15) +
                arrow(120, 208, 248, 172, teal, 1.7) +
                foot(249, '带正电的氮形成了 4 个共价键', edge)
              : dash(225, 66, 237, 97, brick, 2.3) +
                left(16, 216, '—COO⁻ ＋ CH₃OH', brick, 16) +
                foot(252, '羧酸盐与甲醇是水解产物', edge))
        )
      },
      [
        [
          '找能与酸成盐的部位',
          '右侧六元环中的氮原子原来与两个碳和一个氢相连，有一对孤电子。它能接受酸提供的质子，成为带正电的铵离子结构。图中省略了对应的阴离子。',
        ],
        [
          '找能与碱反应成盐的部位',
          String.raw`酯基在碱性条件下水解，得到羧酸盐和甲醇。图示保留反应前的骨架，虚线标出断键处。两种情况下都能成盐，选 C。炔键还能使酸性 $\ce{KMnO4}$ 溶液褪色。`,
        ],
      ],
      274
    )
  }

  {
    function clavulanic(step) {
      const c = step ? brick : ink,
        h = step ? teal : ink
      const opened = step === 2
      return (
        chain([
          [128, 85],
          [167, 72],
          [193, 107],
          [168, 141],
          [128, 128],
          [128, 85],
        ]) +
        species(167, 72, 'O', ink, 16) +
        species(128, 128, 'N', h, 16) +
        chain(
          [
            [193, 107],
            [235, 107],
            [251, 79],
          ],
          [0]
        ) +
        left(252, 79, 'CH₂OH', ink, 16) +
        bond(168, 141, 188, 161, 1, c) +
        left(189, 173, step ? 'COO⁻' : 'COOH', c, 16) +
        (opened
          ? bond(128, 85, 80, 85) +
            bond(80, 85, 64, 108, 1, h) +
            right(68, 122, '⁻OOC', h, 16) +
            link(128, 128, 113, 164, 1, h, 9, 10) +
            species(113, 164, 'H', h, 16)
          : chain([
              [128, 85],
              [85, 85],
              [85, 128],
              [119, 128],
            ]) +
            bond(85, 128, 64, 150, 2, h) +
            species(56, 158, 'O', h, 16) +
            (step ? bond(85, 128, 119, 128, 1, h) + dash(104, 116, 104, 139, brick, 1.9) : ''))
      )
    }
    examFigure(
      'C2023-山东-7',
      '克拉维酸的四元环与五元环',
      (i) => {
        return (
          head(
            ['从两个相连的环找耗碱部位', '先中和羧基，再找可水解的键', '四元环打开后又多了一个羧酸根'][i]
          ) +
          clavulanic(i) +
          (!i
            ? foot(226, '过量 NaOH 能与哪些结构反应？', edge)
            : i === 1
              ? foot(209, '红色　中和羧基已消耗 1 份碱', brick) + foot(239, '绿色　四元环中有酰胺键', teal)
              : foot(207, '中和 1 份　＋　酰胺水解 1 份') +
                foot(239, '1 mol 克拉维酸最多消耗 2 mol NaOH', edge))
        )
      },
      [
        [
          '先中和，再检查每个羰基',
          String.raw`五元环下方的羧基先中和，消耗一份 $\ce{NaOH}$。四元环内还有与氮直接相连的羰基，属于酰胺结构，也能与强碱反应。`,
        ],
        [
          '开环时酰胺也消耗碱',
          String.raw`沿虚线把酰胺键断开，酰基一侧形成羧酸盐，氮上补氢。图中省略钠离子。两处各消耗 $1\,\mathrm{mol}$ 碱，合计 $2\,\mathrm{mol}$，因此 D 错。`,
        ],
      ],
      263
    )
  }

  {
    function glycerides(cleaved) {
      const x = cleaved ? 80 : 124,
        te = cleaved ? teal : ink
      return (
        bond(x, 79, x, 109) +
        bond(x, 135, x, 165) +
        rep(3, (j) => {
          const y = 66 + j * 56
          return (
            species(x, y, j === 1 ? 'CH' : 'CH₂', ink, 15) +
            bond(x + 16, y, x + 39, y, 1, te) +
            left(x + 41, y + 5, cleaved ? 'OH' : 'O', te, 15) +
            (cleaved
              ? left(198, y + 5, ['R₁COO⁻Na⁺', 'R₂COO⁻Na⁺', 'R₃COO⁻Na⁺'][j], brick, 15)
              : bond(x + 54, y, x + 83, y, 1, brick) +
                left(x + 86, y + 5, 'C(＝O)' + ['R₁', 'R₂', 'R₃'][j], brick, 15) +
                dash(x + 69, y - 14, x + 69, y + 14, brick, 1.8))
          )
        })
      )
    }
    examFigure(
      'C2024-安徽-1',
      '煤、石油、油脂和淀粉的加工条件',
      (i) => {
        if (!i)
          return (
            head('检查每条转化所需的工艺条件') +
            rep(4, (j) => {
              const y = 64 + j * 47
              let sample =
                j === 0
                  ? crisp(
                      rep(
                        3,
                        (k) =>
                          chip(26 + 9 * k, y - 3 - 8 * (k % 2), 14, 12, ink, 3) +
                          r(28 + 9 * k, y - 2 - 8 * (k % 2), 8, 4, edge)
                      )
                    )
                  : j === 3
                    ? grains(41, y + 8, 3, white, light)
                    : droplet(40, y, j === 2 ? '#f0c350' : '#393e44', 1.75)
              return (
                sample +
                left(68, y + 5, ['煤', '石油', '油脂', '淀粉'][j], ink, 15) +
                arrow(124, y + 5, 242, y + 5, gray, 1.8) +
                t(183, y - 4, ['干馏', '分馏', '皂化', '水解'][j], edge, 14) +
                left(267, y + 5, ['煤油', '乙烯', '甘油', '乙醇'][j], ink, 15)
              )
            }) +
            foot(254, '图中四条路线均为待判断的选项', edge)
          )
        if (i === 1)
          return (
            head('油脂是甘油与高级脂肪酸形成的酯') +
            glycerides(false) +
            left(22, 127, '甘油骨架', teal, 14) +
            foot(229, '三个酯基都能在碱性条件下水解', edge) +
            foot(259, '虚线标出酰基和氧之间的断键处', brick)
          )
        return (
          head('沿断键处分出甘油和脂肪酸盐') +
          glycerides(true) +
          t(93, 219, '甘油', teal, 15) +
          t(241, 219, '高级脂肪酸钠', brick, 15) +
          foot(257, '油脂在碱性条件下水解称为皂化', edge)
        )
      },
      [
        [
          '从酯的结构确定断键位置',
          '油脂分子中甘油的三个羟基都形成了酯。图中的三个烃基可以相同，也可以不同。沿三个酰氧键断开，保留左侧的三碳骨架。',
        ],
        [
          '沿甘油骨架找水解产物',
          String.raw`用 $\ce{NaOH}$ 皂化时，左侧三个氧分别结合氢，得到甘油。右侧形成高级脂肪酸钠，C 正确。石油分馏只分开馏分，制乙烯需裂解。淀粉完全水解生成葡萄糖。`,
        ],
      ],
      279
    )
  }

  {
    function oxygenFate(x, y, source, intermediate = false) {
      const a = source ? ink : brick,
        b = source ? brick : ink
      return g(
        x,
        y,
        species(0, 0, 'C', ink, 16) +
          bond(-42, 0, -11, 0) +
          right(-44, 5, 'H₃C', ink, 16) +
          link(0, 0, 0, -43, intermediate ? 1 : 2, a, 10, 11) +
          species(source ? 4 : -2, -43, (source ? '' : '¹⁸') + 'O' + (intermediate ? '⁻' : ''), a, 15) +
          bond(9, 0, 27, 0, 1, intermediate ? teal : ink) +
          left(29, 5, 'OC₂H₅', intermediate ? teal : ink, 15) +
          (intermediate
            ? link(0, 0, 0, 43, 1, b, 10, 11) +
              species(source ? -1 : 6, 43, (source ? '¹⁸' : '') + 'OH', b, 15)
            : species(0, 43, '＋ ' + (source ? '¹⁸' : '') + 'OH⁻', b, 15))
      )
    }
    examFigure(
      'C2024-浙江（1月）-14',
      '酯碱解中氧同位素标记的两个起点',
      (i) => {
        if (i < 2)
          return (
            head(i ? '羟基氧与羰基碳成键后的两种画法' : '对照 D 中的两组同位素标记') +
            rep(
              2,
              (j) =>
                oxygenFate(92 + 176 * j, 117, j, i > 0) +
                t(
                  92 + 176 * j,
                  205,
                  i ? (j ? '下方 ¹⁸OH' : '上方 ¹⁸O⁻') : j ? '标记氢氧根' : '标记羰基氧',
                  edge,
                  14
                )
            ) +
            foot(243, i ? '乙氧基中的氧仍与乙基相连' : '红色表示带标记的氧', i ? teal : brick) +
            (i ? foot(270, '四面体中间体仅示意连接关系', edge) : '')
          )
        return (
          head('同位素最终在哪种产物中？') +
          t(180, 64, '两组都生成下列产物', edge, 14) +
          right(68, 140, 'H₃C', ink, 16) +
          bond(71, 135, 98, 135) +
          species(109, 135, 'C', ink, 16) +
          link(109, 135, 147, 105, 1, brick, 10, 12) +
          dash(121, 137, 144, 118, brick, 1.65) +
          species(151, 102, '¹⁸O', brick, 16) +
          link(109, 135, 147, 165, 1, ink, 10, 10) +
          dash(121, 133, 144, 151, edge, 1.65) +
          species(147, 165, 'O', ink, 16) +
          p('M30 81H20V186H30M168 81H178V186H168', ink, 1.65) +
          species(189, 80, '−', ink, 17) +
          t(212, 140, '＋', ink, 17) +
          t(284, 140, 'C₂H₅OH', teal, 17) +
          t(104, 213, '含重氧的乙酸根', brick, 14) +
          t(284, 213, '未标记的乙醇', teal, 14) +
          foot(259, '乙酸根中两个碳氧键等价', edge)
        )
      },
      [
        [
          '同时追踪三处氧原子',
          String.raw`$\ce{OH-}$ 与羰基碳作用，形成四面体中间体。图中绿色的乙氧基没有标记。题给快速平衡说明，另外两个氧都可能与氢相连。`,
        ],
        [
          '沿乙氧基追到乙醇',
          String.raw`乙氧基离去后接受质子，得到未标记的乙醇。无论标记原来的羰基氧还是氢氧根的氧，产物乙酸根中都含一个 $\ce{^{18}O}$。两组产物相同，D 错。`,
        ],
      ],
      292
    )
  }

  {
    function santonin(i) {
      const R = 34,
        d = (Math.sqrt(3) * R) / 2,
        c = i === 2 ? brick : ink
      const stereos = [
        [d, -17],
        [2 * d, 34],
        [3 * d, 17],
        [3 * d + 26, 40],
      ]
      return g(
        113,
        113,
        ring(0, 0, R, [2, 5]) +
          skeleton(polygon(2 * d, 0, R), [], ink, 4, 1.9, ink, [4]) +
          bond(d, -17, d, -43) +
          species(d, -53, 'CH₃', ink, 15) +
          bond(-d, 17, -d - 21, 29, 2) +
          species(-d - 31, 35, 'O', ink, 16) +
          bond(0, 34, 0, 58) +
          species(0, 69, 'CH₃', ink, 15) +
          chain([
            [3 * d, 17],
            [3 * d + 26, 40],
            [3 * d + 12, 72],
          ]) +
          bond(3 * d + 26, 40, 3 * d + 52, 37) +
          left(3 * d + 55, 41, 'CH₃', ink, 15) +
          bond(3 * d + 12, 72, 3 * d + 23, 92, 2, c) +
          species(3 * d + 29, 101, 'O', c, 15) +
          bond(3 * d + 12, 72, 2 * d + 6, 68, 1, c) +
          bond(2 * d + 6, 68, 2 * d, 34) +
          species(2 * d + 6, 68, 'O', c, 15) +
          (i === 1 ? stereos.map((pt) => bulb(...pt, 6, teal)).join('') : '') +
          (i === 2 ? dash(2 * d + 22, 54, 2 * d + 18, 85, brick, 2.1) : '')
      )
    }
    examFigure(
      'C2025-四川-4',
      'α-山道年的双键、稠环和侧链',
      (i) => {
        return (
          head(
            ['分清两个六元环和一个五元环', '逐个检查饱和碳周围的四个基团', '比较左侧酮羰基和右下方的内酯'][i]
          ) +
          santonin(i) +
          foot(
            254,
            [
              '注意两个羰基碳分别和哪些原子相连',
              '空心圆标出 4 个手性碳',
              '红色为酯基，虚线标出开环时断开的键',
            ][i],
            edge
          )
        )
      },
      [
        [
          '先排除双键两端的碳',
          String.raw`两个碳碳双键和两个羰基共涉及六个 $\mathrm{sp^2}$ 杂化的碳。其余碳中，沿环向两侧比较，可找出四个与四种不同基团相连的碳，B、C 均正确。`,
        ],
        [
          '用环内酯判断反应性',
          String.raw`左侧羰基碳与两个碳相连，右下方羰基碳与氧单键相连，构成环内的酯基。该酯基可在 $\ce{NaOH}$ 溶液中水解开环，所以 D 错。`,
        ],
      ],
      277
    )
  }

  {
    function vitaminC(x, y, oxidized, stage) {
      const c = stage === 1 ? brick : ink,
        h = stage === 2 ? teal : ink
      return g(
        x,
        y,
        chain([
          [-22, -8],
          [-50, -17],
          [-55, -42],
          [-72, -47],
        ]) +
          right(-73, -43, 'HO', ink, 14) +
          bond(-50, -17, -64, -3) +
          right(-65, 6, 'HO', ink, 14) +
          chain([
            [-22, -8],
            [0, -24],
            [22, -8],
            [14, 19],
          ]) +
          bond(22, -8, 41, -14, 2, h) +
          species(49, -17, 'O', h, 14) +
          bond(22, -8, 0, -24, 1, h) +
          species(0, -24, 'O', h, 14) +
          bond(-22, -8, -14, 19) +
          bond(-14, 19, 14, 19, oxidized ? 1 : 2, c) +
          rep(2, (j) => {
            const dir = j ? 1 : -1
            return (
              bond(14 * dir, 19, dir * 25, 35, oxidized ? 2 : 1, c) +
              species(dir * (oxidized ? 32 : 37), 44, oxidized ? 'O' : j ? 'OH' : 'HO', c, 14)
            )
          }) +
          (stage === 2 ? dash(5, -5, 19, -28, brick, 1.85) : '')
      )
    }
    examFigure(
      'C2025-浙江（1月）-9',
      '抗坏血酸氧化前后的五元环及侧链',
      (i) => {
        return (
          head(
            ['维生素 C 氧化前后的结构对照', '比较环下方的两处羟基和碳碳双键', '再看环的右上方还有没有酯基'][i]
          ) +
          rep(2, (j) => {
            const x = 108 + 166 * j
            return vitaminC(x, 116, !!j, i) + t(x - 16, 201, j ? '脱氢抗坏血酸' : '抗坏血酸', ink, 14)
          }) +
          foot(
            244,
            [
              '两个环中哪些键发生了变化？',
              '脱去 2 个氢，原来的烯二醇变成二羰基',
              '两个分子中均保留可水解的环内酯',
            ][i],
            edge
          )
        )
      },
      [
        [
          '比较氧化前后发生变化的部位',
          '氧化时，环下方的两个羟基各失去一个氢，碳碳双键变为单键，同时形成两个羰基。产物的相对分子质量减小了 2，可用质谱法鉴别。',
        ],
        [
          '检查未参与氧化的酯基',
          String.raw`环右上方保留了 $\ce{-C(=O)-O-}$。即使失去了烯二醇结构，脱氢抗坏血酸仍可在 $\ce{NaOH}$ 溶液中水解，C 错。虚线标出酯键水解时断开的部位。`,
        ],
      ],
      266
    )
  }

  {
    function chuanxiongM(i) {
      const R = 44,
        d = R * Math.sin(Math.PI / 3),
        h = i === 1 ? teal : ink,
        c = i === 2 ? brick : ink
      return g(
        103,
        134,
        ring(0, 0, R, [1, 3], ink, h) +
          chain([
            [d, -22],
            [79, -36],
            [91, -74],
            [132, -82],
            [157, -50],
            [196, -58],
          ]) +
          bond(d, 22, 79, 36) +
          bond(79, 36, 88, 64, 2, c) +
          species(92, 74, 'O', c, 16) +
          (i === 2
            ? bond(79, 36, 108, 34, 1, c) +
              left(111, 39, 'OH', c, 16) +
              bond(79, -36, 106, -17, 1, c) +
              left(109, -12, 'OH', c, 16)
            : bond(79, -36, 105, 0) +
              bond(105, 0, 79, 36) +
              species(105, 0, 'O', ink, 16) +
              (i === 1 ? bulb(79, -36, 6, brick) : ''))
      )
    }
    examFigure(
      'C2026-四川-3',
      '川芎成分 M 的含氧环与相邻六元环',
      (i) => {
        return (
          head(
            [
              '从六元环和五元环分别读结构',
              '六元环上的双键与环外的手性中心',
              '水解时五元环打开，生成羟基和羧基',
            ][i]
          ) +
          chuanxiongM(i) +
          (i === 1
            ? left(239, 137, '连着四种', brick, 14) +
              left(239, 160, '不同基团', brick, 14) +
              arrow(233, 139, 193, 106, brick, 1.7)
            : '') +
          foot(
            249,
            ['五元环上的两个氧分别怎样成键？', '六元环含 2 个烯键，不是苯环', '图中示意酯基水解后酸的形式'][
              i
            ],
            edge
          )
        )
      },
      [
        [
          '数烯键，看饱和碳',
          '六元环含两个碳碳双键，能与溴加成。分子中没有芳香环。圆圈标出的碳连氢、丁基以及通向氧和碳的不同环路，是手性碳。',
        ],
        [
          '沿内酯的酰氧键开环',
          '五元环内有羰基碳与氧单键相连，构成酯基。水解时这根键断开，羰基碳补上羟基，另一端的氧补氢，得到羟基酸。所以 D 正确。',
        ],
      ],
      270
    )
  }

  {
    function thermogel(i) {
      const c = i ? brick : ink,
        d = i ? teal : ink
      const ends = [59, 134, 215, 313]
      return (
        chain([
          [15, 128],
          [40, 113],
          [75, 131],
          [98, 116],
          [121, 131],
          [149, 115],
          [176, 130],
          [201, 115],
          [231, 131],
          [264, 114],
          [295, 130],
          [330, 114],
        ]) +
        species(40, 113, 'O', ink, 15) +
        species(121, 131, 'O', ink, 15) +
        species(201, 115, 'O', ink, 15) +
        bond(149, 115, 149, 88, 2, c) +
        species(149, 78, 'O', c, 14) +
        bond(231, 131, 231, 158, 2, c) +
        species(231, 168, 'O', c, 14) +
        bond(264, 114, 264, 82, 1, d) +
        species(295, 130, 'O', ink, 15) +
        species(330, 114, 'H', ink, 15) +
        rep(4, (j) => {
          const x = ends[j],
            u = !j,
            v = j === 3
          return (
            (!u ? p(`M${x - 11} 60h7v122h-7`, edge, 1.25) + t(x - 4, 198, 'xyz'[j - 1], edge, 14) : '') +
            (!v ? p(`M${x + 11} 60h-7v122h7`, edge, 1.25) : '')
          )
        }) +
        (i ? bulb(264, 114, 5, teal) : '')
      )
    }
    examFigure(
      'C2026-广西-6',
      '热凝胶高分子 G 的三个链段和端基',
      (i) => {
        if (i < 2)
          return (
            head(i ? '把羰基和右侧带支链的碳分别标出' : '按 x、y、z 分段观察高分子 G') +
            thermogel(i) +
            foot(228, i ? '右侧圆圈标出手性碳，红色标出羰基' : '每对方括号内为相应的重复单元', edge) +
            (i ? foot(257, 'C＝O 不具备 C＝C 的溴加成性质') : '')
          )
        return (
          head('展开链上的酯基，检查水解时的断键') +
          t(47, 108, '…', edge, 18) +
          bond(60, 101, 121, 101) +
          species(132, 101, 'C', ink, 17) +
          link(132, 101, 132, 56, 2, ink, 11, 10) +
          species(132, 56, 'O', ink, 16) +
          link(132, 101, 223, 101, 1, brick, 11, 11) +
          species(223, 101, 'O', teal, 17) +
          bond(234, 101, 294, 101) +
          t(307, 108, '…', edge, 18) +
          dash(177, 81, 177, 122, brick, 2.3) +
          t(180, 151, 'NaOH 溶液', ink, 14) +
          rep(2, (j) => arrow(112 + j * 127, 127, 94 + j * 171, 183, teal, 2)) +
          t(92, 212, '…—COO⁻', brick, 16) +
          t(267, 212, 'HO—…', teal, 16) +
          foot(257, '主链断开，分别形成羧酸盐和醇', edge)
        )
      },
      [
        [
          '区分碳氧双键与碳碳双键',
          String.raw`链上有羰基，没有能与溴加成的烯键。右侧圆圈处的碳连着氢、甲基、氧和羰基碳，四个基团不同，是手性碳，B、C 均错。`,
        ],
        [
          '相邻重复单元之间也有酯键',
          String.raw`查看括号两侧相连的原子，能找到 $\ce{-C(=O)-O-}$。这个酯基处在主链上，在碱性条件下水解会使链断开，D 正确。图中省略钠离子。`,
        ],
      ],
      278
    )
  }

  {
    function glibenclamide(i) {
      const R = 26,
        d = R * Math.sin(Math.PI / 3),
        h = i === 1 ? teal : ink,
        c = i === 2 ? brick : ink
      return (
        link(144, 93, 144, 114, 1, c, 7, 7) +
        link(264, 195, 264, 216, 1, c, 7, 7) +
        link(185, 174, 185, 195, 1, c, 7, 7) +
        benz(71, 103, R) +
        bond(71 - d, 116, 27, 129, 1, h) +
        right(25, 136, 'Cl', h, 15) +
        bond(71 + d, 90, 117, 77, 1, h) +
        species(117, 77, 'O', h, 15) +
        bond(117, 67, 117, 47, 1, h) +
        bond(71 + d, 116, 117, 129) +
        bond(117, 129, 117, 150, 2, c) +
        species(117, 160, 'O', c, 15) +
        bond(117, 129, 144, 114, 1, c) +
        species(144, 114, 'N', c, 15) +
        species(144, 93, 'H', c, 14) +
        chain([
          [152, 118],
          [174, 130],
          [199, 115],
          [223, 129],
        ]) +
        benz(223 + d, 142, R) +
        bond(223 + 2 * d, 155, 293, 170) +
        species(293, 170, 'S', ink, 15) +
        link(293, 170, 307, 135, 2, ink, 9, 10) +
        species(307, 135, 'O', ink, 15) +
        link(293, 170, 324, 188, 2, ink, 10, 10) +
        species(324, 188, 'O', ink, 15) +
        link(293, 170, 264, 195, 1, ink, 10, 10) +
        species(264, 195, 'N', c, 15) +
        species(264, 216, 'H', c, 14) +
        bond(254, 200, 224, 217, 1, c) +
        bond(224, 217, 224, 240, 2, c) +
        species(224, 249, 'O', c, 15) +
        bond(224, 217, 193, 200, 1, c) +
        species(185, 195, 'N', c, 15) +
        species(185, 174, 'H', c, 14) +
        bond(177, 200, 150 + d, 203) +
        ring(150, 216, R) +
        (i === 2 ? left(26, 204, '两处羰基', brick, 14) + left(26, 228, '都连着氮', brick, 14) : '')
      )
    }
    examFigure(
      'C2026-江西-5',
      '格列本脲中的芳环和含杂原子侧链',
      (i) => {
        return (
          head(['格列本脲　沿两个芳环逐段看', '先检查左侧芳环的两个取代基', '再核对两个羰基旁边的原子'][i]) +
          glibenclamide(i) +
          foot(
            291,
            ['比较羰基碳的邻接原子', '绿色标出碳氯键和醚键', '酰胺结构和醚键彼此分开，分子中没有酯基'][i],
            edge
          )
        )
      },
      [
        [
          '先找碳氯键和醚键',
          String.raw`左侧芳环上连着一个氯原子，还有一个甲氧基。甲氧基中的氧连接苯环碳和甲基碳，形成醚键，所以 B、C 对应的官能团都存在。`,
        ],
        [
          '看羰基是否直接连着单键氧',
          String.raw`两个羰基碳都直接与氮相连，可以找到酰胺结构。没有一个羰基碳再以单键连接氧，所以没有酯基。题目问“不含有”的官能团，应选 A。`,
        ],
      ],
      314
    )
  }

  {
    function sorbide(x, y, ester = false, focus = false) {
      const h = focus ? teal : ink,
        c = focus ? brick : ink
      return g(
        x,
        y,
        chain([
          [-9, -13],
          [0, -39],
          [30, -35],
          [34, -5],
          [8, 13],
          [-9, -13],
          [-35, -4],
          [-31, 25],
          [-3, 37],
          [8, 13],
        ]) +
          species(0, -39, 'O', ink, 15) +
          species(-3, 37, 'O', ink, 15) +
          bond(-35, -4, -55, -12, 1, h) +
          bond(34, -5, 55, 4, 1, h) +
          (ester
            ? species(-65, -16, 'O', h, 15) +
              species(65, 8, 'O', h, 15) +
              rep(2, (j) => {
                const dir = j ? 1 : -1,
                  off = j ? 8 : -16
                return g(
                  0,
                  off,
                  bond(75 * dir, 5 * dir, 98 * dir, 18 * dir, 1, c) +
                    bond(98 * dir, 18 * dir, 98 * dir, 44 * dir, 2, c) +
                    species(98 * dir, 54 * dir, 'O', c, 15) +
                    bond(98 * dir, 18 * dir, 119 * dir, 6 * dir) +
                    bond(119 * dir, 6 * dir, 152 * dir, -13 * dir, 3) +
                    (focus ? dash(77 * dir, 24 * dir, 91 * dir, -3 * dir, brick, 2) : '')
                )
              })
            : right(-58, -12, 'HO', h, 15) + left(58, 10, 'OH', h, 15))
      )
    }
    examFigure(
      'C2026-河南-11',
      '聚酯醚原料 E、F 的双环结构和链端',
      (i) => {
        if (i < 2)
          return (
            head(i ? '沿两个酯基中羰基碳与氧的单键切开' : '对照原料 E 与 F 的双环部分') +
            sorbide(180, 91, false, !!i) +
            sorbide(180, 215, true, !!i) +
            t(44, 95, 'E', ink, 16) +
            t(39, 150, 'F', ink, 16) +
            foot(314, i ? '两个与双环相连的氧都保留下来' : 'F 两端均有碳碳三键', edge)
          )
        return (
          head('酯基水解与聚合时改变的键不同') +
          sorbide(180, 96, false, true) +
          t(180, 166, '水解时，两个氧各补一个 H，得到 E', teal, 14) +
          dash(28, 185, 332, 185, gray, 1.2) +
          t(180, 215, '聚合时，观察炔键如何改变', edge, 14) +
          right(144, 259, '—C≡CH ＋ HO—', ink, 15) +
          arrow(154, 253, 191, 253, brick, 2) +
          left(203, 259, '—CH＝CH—O—', brick, 15) +
          foot(310, '这是加成成链，没有小分子脱去', edge)
        )
      },
      [
        [
          '按酰氧键的位置拆开 F',
          'F 的两个酯基分别连在双环的两侧。沿红色虚线断键，两个酯基的单键氧都留在双环一侧。环内原有的醚键保持不变。',
        ],
        [
          '给氧补氢，再对照成链变化',
          '碱性水解形成羧酸盐和二醇，所得二醇正是 E，C 正确。合成 G 时，羟基对碳碳三键发生加成，生成含碳碳双键的链段，没有脱去小分子。',
        ],
      ],
      338
    )
  }

  {
    function iopanoic(y, iodine) {
      const R = 39,
        d = R * Math.sin(Math.PI / 3)
      return g(
        0,
        y,
        benz(125, 0, R) +
          bond(125 - d, -19.5, 64, -35) +
          right(62, -29, 'H₂N', ink, 15) +
          chain([
            [125 + d, -19.5],
            [193, -39],
            [227, -19.5],
            [260, -39],
          ]) +
          left(262, -35, 'COOH', ink, 15) +
          chain([
            [227, -19.5],
            [227, 20],
            [261, 39],
          ]) +
          (iodine
            ? [0, 2, 4]
                .map((j) => {
                  const a = -90 + 60 * j
                  return (
                    bond(...xy(125, 0, R, a), ...xy(125, 0, 59, a), 1, brick) +
                    species(...xy(125, 0, 71, a), 'I', brick, 17)
                  )
                })
                .join('')
            : '')
      )
    }
    examFigure(
      'C2022-北京-17',
      '由 J 的骨架和滴定数据分析碘番酸',
      (i) => {
        if (!i)
          return (
            head('J 转化为碘番酸，苯环上的碘互不相邻') +
            iopanoic(112, false) +
            t(180, 199, 'J 的相对分子质量为 193', ink, 15) +
            foot(233, '碘番酸的相对分子质量为 571', edge)
          )
        if (i === 1)
          return (
            head('用相对分子质量之差确定碘的数目') +
            iopanoic(130, true) +
            foot(211, '571 − 193 ＝ 378　　378 ÷ 126 ＝ 3', brick, 15) +
            foot(252, '三个碘必须两两间位', edge)
          )
        if (i === 2)
          return (
            head('每份碘番酸与多少份银离子对应？') +
            t(180, 65, '1 mol 碘番酸', ink, 15) +
            rep(3, (j) => {
              const x = 72 + j * 108
              return (
                arrow(128 + 52 * j, 78, x, 103, teal, 1.8) +
                t(x, 130, 'I⁻', brick, 17) +
                t(x, 160, '＋ Ag⁺', ink, 15) +
                arrow(x, 171, x, 192, edge, 1.7) +
                t(x, 214, 'AgI↓', ink, 15)
              )
            }) +
            foot(257, '共消耗 3 mol Ag⁺，生成 3 mol AgI', edge)
          )
        return (
          head('用毫摩尔和毫克配套计算') +
          left(32, 71, 'Ag⁺ 的物质的量', edge, 14) +
          right(324, 71, 'bc mmol', ink, 16) +
          left(32, 113, '碘番酸的物质的量', edge, 14) +
          right(324, 113, 'bc / 3 mmol', ink, 16) +
          left(32, 155, '碘番酸的质量', edge, 14) +
          right(324, 155, '571bc / 3 mg', ink, 16) +
          dash(28, 178, 332, 178, gray, 1.25) +
          t(73, 224, '质量分数', teal, 14) +
          frac(183, 217, '571bc', '3a', 91, ink, 16) +
          t(287, 224, '× 100%', ink, 16)
        )
      },
      [
        [
          '先数碘，再排位置',
          String.raw`每替换一个芳环氢，相对分子质量增加 $127-1=126$。增量为 $378$，所以有三个碘。再按“不相邻”排位置，三个碘须在环上交替分布。`,
        ],
        [
          '由元素守恒找滴定比例',
          String.raw`碘全部转化成 $\ce{I-}$ 后，一份碘离子对应一份银离子。样品中无其他含碘物质，故碘番酸与消耗的 $\ce{Ag+}$ 的物质的量比为 $1:3$。`,
        ],
        [
          '用毫摩尔和毫克配套计算',
          String.raw`$b\,\mathrm{mol/L}$ 的硝酸银溶液用去 $c\,\mathrm{mL}$，即消耗 $bc\,\mathrm{mmol}$ 银离子。碘番酸质量为 $\dfrac{571bc}{3}\,\mathrm{mg}$，除以样品质量 $a\,\mathrm{mg}$ 得质量分数。`,
        ],
      ],
      279
    )
  }

  {
    function alphaKetone(y, end, c = ink) {
      return g(
        0,
        y,
        benz(95, 0, 33, 0) +
          bond(128, 0, 170, -19) +
          bond(170, -19, 170, -44, 2) +
          species(170, -54, 'O', ink, 15) +
          bond(170, -19, 211, 0) +
          bond(211, 0, 238, -28) +
          bond(211, 0, 248, 14) +
          bond(211, 0, 211, 28, 1, c) +
          species(211, 39, end, c, 16)
      )
    }
    examFigure(
      'C2022-天津-14',
      '光引发剂路线中两种酮和另一个目标 F',
      (i) => {
        if (i < 2)
          return (
            head(i ? '固定羰基，比较相邻碳上的取代基' : '对照路线中的 C 和 E') +
            alphaKetone(101, 'H', i ? teal : ink) +
            alphaKetone(221, i ? 'Br' : 'OH', i ? brick : ink) +
            t(32, 106, 'C', ink, 16) +
            t(32, 226, i ? 'D' : 'E', ink, 16) +
            (i ? arrow(278, 103, 278, 215, brick, 2) + left(287, 159, 'Br₂', brick, 16) : '') +
            foot(302, i ? '相邻碳上的氢被溴原子取代' : 'C 中羰基相邻碳上的氢已标出', edge)
          )
        if (i === 2)
          return (
            head('水解前后，碳骨架与酮羰基保持不变') +
            alphaKetone(117, 'OH', teal) +
            t(36, 127, 'E', ink, 16) +
            t(180, 200, '—Br', brick, 16) +
            arrow(180, 214, 180, 247, teal, 2) +
            left(197, 237, '取代', teal, 14) +
            t(180, 271, '—OH', teal, 16) +
            foot(302, 'E 的含氧官能团为酮羰基和羟基', edge)
          )
        return (
          head('第 6 问　先断开苯环和羰基碳之间的键') +
          benz(92, 106, 38, 0) +
          bond(130, 106, 177, 80, 1, brick) +
          bond(177, 80, 177, 57, 2) +
          species(177, 47, 'O', ink, 15) +
          bond(177, 80, 222, 106) +
          ring(260, 106, 38, [], ink, ink, 0) +
          dash(143, 74, 163, 113, brick, 1.8) +
          foot(159, '目标酮 F', ink) +
          rep(2, (j) => arrow(103 + j * 146, 168, 92 + j * 172, 194, teal, 1.8)) +
          benz(92, 240, 31, 0) +
          ring(253, 240, 31, [], ink, ink, 0) +
          bond(222, 240, 198, 240) +
          species(188, 240, 'C', brick, 15) +
          link(188, 240, 188, 204, 2, brick, 10, 10) +
          species(188, 204, 'O', brick, 15) +
          bond(178, 240, 158, 240) +
          species(146, 240, 'Cl', brick, 15) +
          foot(301, '苯环来自苯，饱和环来自环己甲酰氯', edge)
        )
      },
      [
        [
          '由 C、D 的差别推断试剂',
          String.raw`羰基相邻的饱和碳原来连一个氢。D 的相应位置变为溴原子，碳数不变，说明发生取代。试剂 X 选 $\ce{Br2}$，即 c。`,
        ],
        [
          '从 D 到 E 是取代',
          'D 水解时，溴被羟基取代。顺着同一个羰基碳核对骨架，E 保留了酮羰基，同时多了一个醇羟基。',
        ],
        [
          '把已有的成酮规律迁移到 F',
          '类比 B 与苯生成 C，切开 F 中芳环与羰基碳之间的键。酰氯一侧应含饱和六元环，可从环己甲酸倒推到苯甲酸。',
        ],
      ],
      324
    )
  }

  {
    function phenolicPair(x, y, protectedGroup, tail, focus) {
      const c = focus ? (protectedGroup ? brick : teal) : ink,
        R = 32
      return g(
        x,
        y,
        benz(0, 0, R, 0) +
          rep(2, (j) => {
            const dir = 2 * j - 1
            return (
              bond(-16, dir * 27.71, -30, dir * 51, 1, c) +
              right(-27, dir * 61 + 5, protectedGroup ? 'PhCH₂O' : 'HO', c, 15)
            )
          }) +
          bond(R, 0, 59, 0) +
          (tail ? left(62, 5, tail, ink, 15) : '')
      )
    }
    examFigure(
      'C2022-山东-19',
      '特布他林路线中苯环上的两个含氧取代基',
      (i) => {
        if (!i)
          return (
            head('对照中间体 C 和最终产物 H 的苯环') +
            phenolicPair(153, 111, true, 'COOC₂H₅', false) +
            t(35, 117, 'C', ink, 15) +
            t(180, 208, 'H 的苯环上有两个酚羟基', edge, 14) +
            foot(245, 'Ph 表示苯基', edge)
          )
        if (i === 1)
          return (
            head('倒推 B，找到两个暂时被保护的羟基') +
            phenolicPair(153, 111, false, 'COOC₂H₅', true) +
            t(35, 117, 'B', ink, 15) +
            right(149, 215, '—OH', teal, 15) +
            arrow(157, 210, 208, 210, gray, 1.7) +
            left(217, 215, '—OCH₂Ph', brick, 15) +
            foot(251, 'B → C　两个酚羟基都转化为醚', edge)
          )
        return (
          head('最后一步，除去两个酚氧上的苄基') +
          phenolicPair(99, 111, false, '', true) +
          t(25, 117, 'H', ink, 15) +
          bond(158, 111, 158, 88) +
          species(158, 78, 'OH', ink, 15) +
          chain([
            [158, 111],
            [179, 130],
            [202, 116],
          ]) +
          species(217, 111, 'NH', ink, 15) +
          bond(233, 111, 260, 111) +
          left(263, 116, 'C(CH₃)₃', ink, 15) +
          right(155, 211, '—OCH₂Ph', brick, 15) +
          arrow(164, 206, 212, 206, gray, 1.7) +
          left(221, 211, '—OH', teal, 15) +
          foot(251, '两个酚羟基恢复，右侧还有一个醇羟基', edge)
        )
      },
      [
        [
          '沿酯基定位同一个苯环',
          String.raw`把 C 中两处 $\ce{-OCH2Ph}$ 分别改画成 $\ce{-OH}$，即可倒推出 B。B 中含有酚羟基和酯基。B 到 C 的取代使两个酚羟基都变为苄醚。`,
        ],
        [
          '比较保护前后的位置',
          '末步氢解除去苄基，原来与芳环相连的两个氧仍在原位，都恢复为酚羟基。先形成醚，再恢复酚羟基，是为了避免酚羟基干扰中间的反应。',
        ],
      ],
      273
    )
  }

  {
    function unsaturatedDiacid(x, y, leftGroup = 'HOOC', methyl = false, c = ink) {
      return g(
        x,
        y,
        bond(-24, 0, 24, 0, 2, c) +
          bond(-24, 0, -48, 33) +
          right(-49, 43, leftGroup, ink, 15) +
          bond(24, 0, 48, 33) +
          left(50, 43, 'COOH', ink, 15) +
          (methyl ? bond(-24, 0, -46, -31) + bond(24, 0, 46, -31) : '')
      )
    }
    examFigure(
      'C2022-广东-21',
      '从生物质含氧化合物到烯酸和聚合物单体',
      (i) => {
        if (!i)
          return (
            head('比较 Ⅰ、Ⅱ′ 与 Ⅳ 的结构') +
            g(
              -28,
              0,
              skeleton(polygon(85, 101, 38, 5, 90), [1, 3]) +
                species(85, 139, 'O', ink, 15) +
                bond(121, 113, 143, 121) +
                left(145, 128, 'CHO', ink, 15) +
                t(85, 174, 'Ⅰ', ink, 16)
            ) +
            unsaturatedDiacid(250, 82, 'OHC') +
            t(250, 174, 'Ⅱ′', ink, 16) +
            unsaturatedDiacid(180, 211) +
            t(180, 281, 'Ⅳ', ink, 16)
          )
        if (i === 1)
          return (
            head('先找醛基，再看开链的 Ⅱ′') +
            unsaturatedDiacid(180, 87, 'OHC', false, teal) +
            rep(2, (j) => {
              const x = j ? 275 : 84
              return (
                arrow(j ? 258 : 102, 146, x, 195, j ? teal : brick, 1.85) +
                t(x, 218, j ? '—COOR' : '—COOH', j ? teal : brick, 16) +
                t(x, 253, j ? '与醇酯化' : '醛基被氧化', ink, 14)
              )
            }) +
            foot(289, '两条箭头分别表示一种反应', edge)
          )
        if (i === 2)
          return (
            head('原子利用率 100%，逐列计算差额') +
            rep(3, (j) => t(191 + 63 * j, 67, 'CHO'[j], ink, 16)) +
            rep(3, (j) => {
              const y = 108 + j * 47
              return (
                left(26, y, ['2 份丙烯酸', '1 份 Ⅳ', '还缺的原子'][j], j === 2 ? brick : ink, 14) +
                rep(3, (k) =>
                  t(
                    191 + 63 * k,
                    y,
                    [
                      [6, 8, 4],
                      [4, 4, 4],
                      [2, 4, 0],
                    ][j][k] + '',
                    j === 2 ? brick : ink,
                    17
                  )
                )
              )
            }) +
            l(22, 173, 333, 173, edge, 1.4) +
            foot(245, '还需 1 份 C₂H₄，即乙烯', brick) +
            foot(279, 'Ⅳ ＋ CH₂＝CH₂ → 2 CH₂＝CHCOOH', edge)
          )
        if (i === 3)
          return (
            head('把 C₃H₆O 中的羰基分别放在两处') +
            t(175, 81, 'CH₃—CH₂—CHO', ink, 17) +
            foot(116, '丙醛　氢原子有 3 种化学环境', edge) +
            dash(22, 143, 338, 143, gray, 1.2) +
            species(180, 224, 'C', ink, 16) +
            link(180, 224, 180, 178, 2, ink, 10, 10) +
            species(180, 178, 'O', ink, 16) +
            bond(125, 224, 169, 224) +
            right(122, 230, 'H₃C', teal, 16) +
            bond(191, 224, 236, 224) +
            left(239, 230, 'CH₃', teal, 16) +
            foot(278, '丙酮　两个甲基等效，只有 1 组氢峰', teal)
          )
        return (
          head('先把 Ⅷ 的加聚链节还原为单体') +
          t(180, 64, 'CH₂＝C(CH₃)COOCH₂CH(CH₃)₂', ink, 16) +
          rep(2, (j) => {
            const y = 111 + 48 * j
            return (
              left(22, y, j ? '醇侧' : '酸侧', edge, 14) +
              left(91, y, j ? 'HOCH₂CH(CH₃)₂' : 'CH₂＝C(CH₃)COOH', j ? teal : brick, 16)
            )
          }) +
          dash(22, 180, 338, 180, gray, 1.3) +
          unsaturatedDiacid(131, 231, 'HOOC', true, brick) +
          left(230, 242, '＋ CH₂＝CH₂', ink, 15) +
          foot(307, '仿照 Ⅳ 的转化，得到两份甲基丙烯酸', edge)
        )
      },
      [
        [
          '从结构预测性质',
          String.raw`Ⅰ 的呋喃环上连着醛基，分子式为 $\ce{C5H4O2}$。Ⅱ′ 左端的醛基能被氧化，右端的羧基能与醇发生酯化。碳碳双键还能加成。`,
        ],
        [
          '把产物的原子数减去已知原料的原子数',
          String.raw`$2\,\mathrm{mol}$ 丙烯酸中的碳、氢、氧分别为 $6\,\mathrm{mol}$、$8\,\mathrm{mol}$、$4\,\mathrm{mol}$。减去一份丁烯二酸的相应原子数，按题给用量可确定另一种原料是乙烯。`,
        ],
        [
          '由羰基位置检查等效氢',
          '含羰基且分子式与丙烯醇相同的有丙醛和丙酮。只有丙酮的两个甲基完全等效，六个氢的化学环境都相同。',
        ],
        [
          '从目标酯拆回酸和醇',
          '单体是甲基丙烯酸异丁酯。仿照第 4 问，由乙烯和图中二甲基取代的丁烯二酸制甲基丙烯酸。把一部分甲基丙烯酸还原为异丁醇，再与另一部分酯化。',
        ],
      ],
      328
    )
  }

  {
    function ketoAcid(x, y, tail, mode = 'oxo', focus = false) {
      const c = focus ? teal : ink
      return g(
        x,
        y,
        benz(0, 0, 34) +
          chain([
            [29.45, -17],
            [64, -36],
            [100, -17],
            [100, 23],
          ]) +
          bond(64, -36, 38, -58) +
          bond(64, -36, 90, -58) +
          (mode === 'amino'
            ? bond(100, -17, 126, -32, 1, c) + left(128, -28, 'NH₂', c, 15)
            : bond(100, -17, 128, -33, 2, c) + left(131, -29, mode === 'oxime' ? 'NOH' : 'O', c, 15)) +
          bond(100, 23, 78, 37, 2) +
          species(68, 43, 'O', ink, 15) +
          bond(100, 23, 125, 37) +
          left(127, 43, tail, ink, 15)
      )
    }
    examFigure(
      'C2022-江苏-15',
      '有机物 B 到 F 的相邻两处羰基',
      (i) => {
        if (!i)
          return (
            head('从 B 的两处羰基分别出发') +
            ketoAcid(112, 126, 'OH') +
            t(55, 132, 'B', ink, 16) +
            foot(232, 'B → C → D → E → F', edge, 16) +
            foot(274, '观察羰基碳周围的原子怎样改变', edge)
          )
        if (i === 1)
          return (
            head('先看羧基上的羟基被什么替换') +
            rep(3, (j) => {
              const y = 83 + j * 80,
                c = [ink, brick, teal][j]
              return (
                t(34, y + 5, 'BCD'[j], edge, 16) +
                t(85, y + 5, 'R', ink, 16) +
                bond(97, y, 158, y) +
                species(170, y, 'C', ink, 16) +
                link(170, y, 170, y - 36, 2, ink, 10, 10) +
                species(170, y - 36, 'O', ink, 15) +
                bond(180, y, 232, y, 1, c) +
                left(235, y + 5, ['OH', 'Cl', 'OCH₃'][j], c, 15)
              )
            }) +
            foot(291, 'R 包括上方未变化的酮羰基', edge)
          )
        if (i === 2)
          return (
            head('再看 D 中不属于酯基的那个羰基') +
            ketoAcid(112, 109, 'OCH₃', 'oxo', true) +
            t(55, 113, 'D', ink, 16) +
            right(137, 213, '＞C＝O', teal, 16) +
            arrow(147, 207, 202, 207, brick, 1.85) +
            left(211, 213, '＞C＝N—OH', brick, 16) +
            foot(256, '酮羰基与羟胺缩合成肟', edge) +
            foot(286, '甲酯部分保持不变', edge)
          )
        return (
          head('把肟的 C＝N 还原，找回 F 的氨基') +
          ketoAcid(112, 116, 'OCH₃', 'amino', true) +
          t(55, 120, 'F', ink, 16) +
          t(180, 209, '＞C＝N—OH → ＞CH—NH₂', teal, 16) +
          foot(252, '检查碳数　6 ＋ 1 ＋ 2 ＋ 1 ＋ 2 ＝ 12', edge) +
          foot(285, '与 F 的分子式 C₁₂H₁₇NO₂ 相符', edge)
        )
      },
      [
        [
          '比较羧酸、酰氯和酯',
          String.raw`把暂时不变的部分记为 $\ce{R}$。B 到 C 时，羧基中的羟基被氯原子取代。酰氯再与甲醇反应，形成 D 的甲酯。`,
        ],
        [
          '区分酯基与酮羰基',
          String.raw`D 中上方的酮羰基能与羟胺缩合，形成肟。把这一处 $\ce{C=O}$ 变为 $\ce{C=N-OH}$，下方的酯基不变。`,
        ],
        [
          '按 F 的分子式复核碳骨架',
          '肟还原后，原来的羰基碳连接氨基和一个氢。按 D 的碳骨架及 F 的分子式核对，苯环旁的两个甲基须保留。题源图 E 的这两条短线疑有遗漏。',
        ],
      ],
      311
    )
  }

  {
    function diClAcid(i) {
      const R = 51,
        d = R * Math.sin(Math.PI / 3)
      return g(
        150,
        139,
        benz(0, 0, R) +
          rep(2, (j) => {
            const dir = j ? 1 : -1
            return bond(-d, dir * 25.5, -72, dir * 42) + right(-74, dir * 42 + 6, 'Cl', ink, 16)
          }) +
          bond(d, -25.5, 78, -45, 1, i ? brick : ink) +
          (i
            ? left(81, -40, 'COOH', brick, 16) +
              [
                [26, -14, '1'],
                [0, -30, '2'],
                [-26, -14, '3'],
                [-26, 15, '4'],
              ]
                .map(([x, y, s]) => t(x, y + 5, s, teal, 13))
                .join('')
            : '')
      )
    }
    function symmetricKetone() {
      return (
        species(180, 112, 'C', ink, 16) +
        link(180, 112, 180, 62, 2, ink, 10, 10) +
        species(180, 62, 'O', ink, 16) +
        rep(2, (j) => {
          const dir = j ? 1 : -1,
            x = 180 + dir * 78
          return (
            benz(x, 143, 39, 0) +
            bond(180 + 10 * dir, 119, 180 + 39 * dir, 143) +
            bond(x + 39 * dir, 143, x + 59 * dir, 143) +
            species(x + 74 * dir, 143, 'Cl', ink, 15) +
            rep(2, (k) =>
              rep(2, (q) => {
                const dx = (q ? 1 : -1) * dir,
                  dy = k ? 1 : -1,
                  c = q ? teal : brick
                return (
                  bond(x + 19.5 * dx, 143 + 33.77 * dy, x + 28 * dx, 143 + 48.5 * dy, 1, c) +
                  species(x + 34 * dx, 143 + 59 * dy, 'H', c, 14)
                )
              })
            )
          )
        })
      )
    }
    function sertraline(i) {
      const R = 36,
        d = Math.sqrt(3) * 18,
        ortho = i === 3
      return g(
        180,
        140,
        rep(2, (j) => {
          const s = j ? 1 : -1
          return (
            benz(s * 2 * d, 36, R) +
            bond(0, 0, s * d, 18) +
            (!j
              ? rep(2, (z) => {
                  const w = z ? 1 : -1
                  return (
                    bond(-3 * d, 36 + w * 18, -4 * d, 36 + w * 36) +
                    right(-4 * d - 2, 42 + w * 36, 'Cl', ink, 15)
                  )
                })
              : '') +
            (ortho ? bulb(s * 2 * d, 0, 5.5, j ? teal : brick) + bulb(s * d, 54, 5.5, j ? teal : brick) : '')
          )
        }) +
          chain([
            [0, 0],
            [0, -36],
            [d, -54],
            [2 * d, -36],
          ]) +
          (ortho
            ? left(2 * d + 2, -31, 'COCl', ink, 15) + dash(2 * d, -25, 2 * d, -8, teal, 2)
            : bond(2 * d, -36, 2 * d, 0) +
              bond(2 * d, -36, 3 * d, -54) +
              species(3 * d, -54, 'N', ink, 15) +
              link(3 * d, -54, 3 * d, -81, 1, ink, 8, 8) +
              species(3 * d, -81, 'H', ink, 15) +
              bond(3 * d + 8, -50, 4 * d, -36) +
              bulb(0, 0, 6, brick) +
              bulb(2 * d, -36, 6, teal) +
              t(-18, -7, '⑥', brick, 16) +
              t(2 * d, -56, '⑨', teal, 16))
      )
    }
    examFigure(
      'C2022-河北-18',
      '二氯芳环取代位置、关环与氢谱条件',
      (i) => {
        if (i < 2)
          return (
            head(i ? '把连接羧基的环碳编为 1 号' : 'A 的取代位置与 B 的分子式') +
            diClAcid(i) +
            foot(236, i ? 'B　3,4-二氯苯甲酸' : 'A → B　　B 为 C₇H₄Cl₂O₂', ink, 15) +
            foot(271, i ? '从 1 号向左上方编号，氯的位次较小' : '核对转化前后的碳原子总数', edge)
          )
        if (i === 2)
          return (
            head('让 D 的两个芳环变得完全对称') +
            symmetricKetone() +
            foot(245, '两种颜色各标出 4 个氢', edge) +
            foot(276, '氢谱两组峰，面积比 1∶1')
          )
        if (i === 3)
          return (
            head('比较 H 中酰氯能进攻的邻位') +
            sertraline(i) +
            t(180, 255, '右环两处等效，按虚线关环生成 I', teal, 14) +
            foot(282, '左环两处不等效，可分别形成副产物', brick)
          )
        if (i === 4)
          return (
            head('从最终骨架逆查两个手性碳的来源') +
            sertraline(i) +
            foot(251, '⑥　烯键加氢后，两个芳基不同', brick) +
            foot(280, '⑨　羰基碳转变为与氮相连的饱和碳', teal)
          )
        return (
          head('第 6 问　从 W 拆回环己酮和两份香兰素') +
          ring(180, 132, 49) +
          bond(180, 83, 180, 60, 2) +
          species(180, 50, 'O', ink, 16) +
          rep(2, (j) => {
            const dir = j ? 1 : -1
            return (
              bond(180 + 42.44 * dir, 107.5, 180 + 84 * dir, 83, 2, brick) +
              bond(180 + 84 * dir, 83, 180 + 112 * dir, 100) +
              species(180 + 127 * dir, 106, 'Ar', ink, 16) +
              dash(180 + 56 * dir, 77, 180 + 72 * dir, 113, brick, 1.85)
            )
          }) +
          foot(222, 'Ar 表示香兰素中与醛基相连的芳基', edge) +
          foot(253, '环己烯 → 环己醇 → 环己酮', ink, 15) +
          foot(282, '羰基两侧各与一分子香兰素缩合', edge)
        )
      },
      [
        [
          '侧链氧化与编号',
          '甲基侧链被氧化为羧基，苯环上的两个氯位置不变。以连羧基的环碳为 1 号，使两个氯的编号尽可能小，得到 3,4-二氯苯甲酸。',
        ],
        [
          '用等效氢核对异构体',
          '保留羰基，在其两侧各连接一个对氯苯基。每个苯环上的四个氢分成两组，左右两个苯环等效，因此全分子只有两种氢，数目相同。',
        ],
        [
          '找能闭合六元环的部位',
          'H 的酰氯基与芳环在分子内发生取代，脱去氯化氢。右环两个邻位等效，可生成 I。左环受两个氯的位置影响，两个邻位不等效，故另有两种关环产物。',
        ],
        [
          '比较反应前后的碳原子',
          '第⑥步加氢后，连着两种不同芳基的碳还连氢和含羧基的链段。第⑨步原羰基碳变为饱和碳，连接氢、含氮基团及两条不同的环路。两步各产生一个手性碳。',
        ],
        [
          '把缩合规律用在环酮两侧',
          '环己烯水合得环己醇，氧化后得到环己酮。依据题给信息ⅲ，其羰基两侧的亚甲基都能与香兰素的醛基缩合。图中红色双键就是两处新成键的位置。',
        ],
      ],
      304
    )
  }

  {
    function epoxide(x, y) {
      return g(
        x,
        y,
        chain([
          [0, 0],
          [0, -42],
          [37, -21],
          [0, 0],
        ]) +
          species(37, -21, 'O', ink, 16) +
          bond(0, 0, -25, 15) +
          species(-34, 21, 'R', ink, 15)
      )
    }
    function cyclicCarbonate(x, y, i) {
      const c = i ? brick : ink,
        h = i ? teal : ink,
        open = i === 2
      return g(
        x,
        y,
        bond(0, 0, 0, -42) +
          bond(0, 0, -25, 15) +
          species(-34, 21, 'R', ink, 15) +
          bond(0, 0, 39, 13) +
          species(39, 13, 'O', c, 16) +
          link(39, 13, 65, -21, 1, ink, 10, 0) +
          link(65, -21, 39, -55, 1, h, 0, 10) +
          bond(65, -21, 93, -21, 2, h) +
          species(103, -21, 'O', h, 16) +
          species(open ? 43 : 39, -55, open ? 'O⁻' : 'O', h, 16) +
          (open
            ? bond(0, -42, -27, -59, 1, brick) +
              species(-37, -65, 'I', brick, 15) +
              dash(7, -45, 27, -51, h, 1.9)
            : bond(0, -42, 31, -52, 1, h))
      )
    }
    examFigure(
      'C2022-浙江（1月）-24',
      '固定二氧化碳的催化循环与成环过程',
      (i) => {
        if (!i)
          return (
            head('观察反应物与循环出口的环状产物') +
            epoxide(65, 134) +
            t(66, 193, '环氧化物', ink, 14) +
            t(149, 116, 'CO₂', ink, 16) +
            cyclicCarbonate(229, 134, 0) +
            t(259, 193, '环状碳酸酯', ink, 14) +
            foot(239, '另有 X 和 I⁻ 参与循环', edge)
          )
        if (i === 1)
          return (
            head('从循环总式中消去再生的 X 和 I⁻') +
            cyclicCarbonate(149, 137, 1) +
            t(180, 206, '原环上的氧', brick, 14) +
            t(180, 235, '来自 CO₂ 的两个氧', teal, 14) +
            foot(269, '原料的原子全部进入产物', edge)
          )
        return (
          head('回到最后一步，看怎样关成五元环') +
          cyclicCarbonate(63, 150, 2) +
          arrow(187, 131, 213, 131, teal, 1.7) +
          cyclicCarbonate(236, 150, 1) +
          t(91, 200, '形成新的 C—O 键', teal, 14) +
          t(271, 200, 'I⁻ 离去', brick, 14) +
          foot(243, '这一步发生分子内取代') +
          foot(272, '图中省略与 X 的相互作用', edge)
        )
      },
      [
        [
          '先看总反应的原子去向',
          String.raw`X 和 $\ce{I-}$ 都在循环中再生。环氧化物与 $\ce{CO2}$ 合成环状碳酸酯，没有小分子作为副产物脱去，因此原子利用率为 $100\%$。`,
        ],
        [
          '再逐步判断反应类型',
          String.raw`原环先打开，形成含碘的中间体。最后一步中，带负电的氧与原来连碘的碳成键，$\ce{I-}$ 离去，属于取代反应。因此“仅涉及加成反应”的 C 错。`,
        ],
      ],
      294
    )
  }

  {
    function anisylalkyne(x, y, end = 'Br', stage = 0) {
      const c = stage === 1 ? brick : ink,
        h = stage === 2 ? teal : ink,
        d = 25
      return g(
        x,
        y,
        benz(0, 0, d, 0) +
          bond(-d, 0, -45, 0) +
          right(-48, 5, 'H₃CO', ink, 14) +
          (end === 'Br'
            ? bond(d, 0, 48, 0) + left(51, 5, 'Br', ink, 15)
            : bond(d, 0, 59, 0, 1, c) +
              bond(59, 0, 102, 0, 3) +
              (stage === 1 ? dash(42, -18, 42, 18, brick, 1.9) : '') +
              bond(102, 0, 134, 0, 1, h) +
              left(137, 5, end, h, 15))
      )
    }
    examFigure(
      'C2022-浙江（1月）-31',
      '芳环上溴的位置及引入的含炔侧链',
      (i) => {
        if (!i)
          return (
            head('比较 A 和 B，未知反应物 M 的分子式已给出') +
            anisylalkyne(147, 80) +
            t(31, 86, 'A', ink, 16) +
            arrow(185, 122, 185, 158, edge, 1.8) +
            left(201, 145, 'M　C₄H₄O₂', ink, 14) +
            anisylalkyne(115, 202, 'COOCH₃') +
            t(15, 208, 'B', ink, 16) +
            foot(270, '留意三键与苯环之间还有没有碳', edge)
          )
        if (i === 1)
          return (
            head('沿芳环与炔碳之间的新键逆推') +
            anisylalkyne(115, 91, 'COOCH₃', 1) +
            arrow(184, 129, 184, 164, teal, 1.8) +
            left(198, 150, '炔端补 H', edge, 14) +
            species(77, 201, 'HC', brick, 16) +
            bond(92, 201, 135, 201, 3) +
            species(145, 201, 'C', ink, 16) +
            bond(155, 201, 191, 201) +
            left(195, 206, 'COOCH₃', ink, 16) +
            foot(260, 'M 中共有 4 个碳、4 个氢、2 个氧', edge)
          )
        if (i === 2)
          return (
            head('再比较 B 与 C 的末端') +
            anisylalkyne(115, 86, 'COOCH₃', 2) +
            arrow(252, 109, 252, 160, teal, 1.9) +
            left(271, 141, '还原', teal, 14) +
            anisylalkyne(115, 184, 'CH₂OH', 2) +
            foot(239, '形成醇羟基，碳碳三键保留', edge) +
            foot(270, '羰基碳成为与羟基相连的碳')
          )
        return (
          head('开环时，原来环上的氧变成羟基氧') +
          right(92, 110, 'R—O', ink, 15) +
          chain([
            [94, 105],
            [128, 84],
            [164, 105],
            [202, 84],
            [202, 128],
            [164, 105],
          ]) +
          species(202, 84, 'O', teal, 15) +
          dash(186, 103, 218, 103, brick, 2) +
          arrow(177, 143, 177, 172, teal, 1.7) +
          right(92, 217, 'R—O', ink, 15) +
          chain([
            [94, 212],
            [128, 191],
            [164, 212],
            [202, 191],
            [238, 212],
          ]) +
          species(238, 212, 'Ar', brick, 15) +
          bond(164, 212, 164, 232, 1, teal) +
          species(164, 242, 'OH', teal, 15) +
          foot(281, 'R 为含炔链段，Ar 为右侧芳基', edge)
        )
      },
      [
        [
          '用分子式核对炔端',
          String.raw`A 的溴原子所在位置与 B 的炔碳直接相连。沿虚线逆拆，给炔端补氢得 $\ce{HC#C-COOCH3}$。核对分子式，正是题给的 $\ce{C4H4O2}$。`,
        ],
        [
          '保留炔键，追踪羰基碳',
          String.raw`从 B 到 C，末端的酯基被还原。羰基碳保留下来，形成 $\ce{-CH2OH}$ 中的碳，原来的甲氧基不在 C 中。`,
        ],
        [
          '用 E 反查开环的方向',
          '按题给开环规律，三元环较少取代的碳与芳基形成新键，环氧与该碳之间的键断开。氧保留在相邻的碳上，酸化后成为羟基。',
        ],
      ],
      303
    )
  }

  {
    function chloroNitro(x, y, i) {
      const c = i ? teal : ink
      return g(
        x,
        y,
        benz(0, 0, 35, 0) +
          bond(-35, 0, -61, 0) +
          right(-64, 5, 'Cl', ink, 15) +
          bond(17.5, -30.31, 32, -55) +
          left(31, -59, 'NO₂', ink, 15) +
          bond(35, 0, 61, 0, 1, c) +
          left(64, 5, 'Cl', c, 15)
      )
    }
    function anthranilic(x, y, s) {
      return g(
        x,
        y,
        benz(0, 0, 29) +
          bond(0, 29, 0, 54) +
          t(0, 73, ['COOH', 'COOH', 'COOCH₃'][s], s === 2 ? brick : ink, 15) +
          bond(25.11, 14.5, 42, 24) +
          left(44, 29, s ? 'NH₂' : 'NO₂', s === 1 ? teal : ink, 15)
      )
    }
    examFigure(
      'C2022-浙江（6月）-31',
      '氯氮平路线中两种芳环的取代相对位置',
      (i) => {
        if (!i)
          return (
            head('分别观察起点甲苯和原料 D') +
            benz(81, 125, 35, 0) +
            bond(116, 125, 147, 125) +
            chloroNitro(245, 125, 0) +
            t(81, 201, '甲苯', ink, 14) +
            t(245, 201, 'D', ink, 16) +
            foot(242, '由产物反查原来与氯相连的位置', edge)
          )
        if (i === 1)
          return (
            head('从 H 反推氨基与羧基互为邻位') +
            rep(3, (j) => {
              const x = 44 + 113 * j
              return anthranilic(x, 109, j) + t(x, 227, 'ABC'[j], ink, 16)
            }) +
            arrow(83, 76, 111, 76, teal, 1.7) +
            arrow(196, 76, 224, 76, teal, 1.7) +
            foot(274, '硝基还原为氨基，羧基转化为甲酯', edge)
          )
        if (i === 2)
          return (
            head('把 D 中保留的氯与产物逐一对照') +
            chloroNitro(178, 126, 1) +
            t(178, 192, 'D', ink, 16) +
            arrow(306, 181, 274, 137, teal, 1.7) +
            t(294, 207, '被取代', teal, 14) +
            arrow(64, 181, 92, 137, edge, 1.7) +
            t(66, 207, '保留', edge, 14) +
            foot(247, '被取代的氯与硝基相邻') +
            foot(275, '不能由此推出间位氯更活泼', edge)
          )
        return (
          head('H 中新形成的氨基与邻近酰胺羰基') +
          benz(93, 107, 31) +
          benz(235, 107, 31) +
          chain([
            [119.85, 91.5],
            [164, 67],
            [208.15, 91.5],
          ]) +
          species(164, 67, 'NH', ink, 15) +
          bond(66.15, 122.5, 43, 136) +
          right(40, 143, 'Cl', ink, 15) +
          bond(119.85, 122.5, 142, 154, 1, teal) +
          left(141, 169, 'NH₂', teal, 15) +
          bond(208.15, 122.5, 208.15, 162) +
          bond(208.15, 162, 191, 188, 2, brick) +
          species(185, 197, 'O', brick, 15) +
          bond(208.15, 162, 233, 177) +
          left(235, 183, 'N(R)₂', edge, 15) +
          dash(175, 163, 204, 163, teal, 2) +
          foot(241, '虚线处成键，随后消去水形成 C＝N', edge) +
          foot(271, '右侧含氮环仅标出相连的氮', edge)
        )
      },
      [
        [
          '从末端确定取代位置',
          '甲基氧化为羧基，硝基还原得到氨基。由 H 右侧芳环可知，两条支链必须相邻，故 B 为邻氨基苯甲酸，C 为相应的甲酯。',
        ],
        [
          '用残留的氯定位',
          '对照 H 左环，保留的氯与原来的硝基互为间位。被取代的是硝基邻位的氯，故第 1 问 D 项的推测不成立。',
        ],
        [
          '用相邻官能团解释关环',
          'G 的硝基还原为 H 中的氨基。按题意，该氨基可与酰胺羰基发生加成，再消去一分子水，形成含碳氮双键的七元环。',
        ],
      ],
      296
    )
  }

  {
    function salicylic(x, y, step = 0, highlight = false) {
      const c = highlight ? teal : ink
      return g(
        x,
        y,
        benz(0, 0, 27) +
          bond(0, 27, 0, 44) +
          t(0, 61, 'COOH', ink, 14) +
          bond(23.38, 13.5, 42, 24, 1, c) +
          left(44, 30, step === 1 ? 'OCOC₂H₅' : 'OH', c, 14) +
          (step === 2
            ? bond(23.38, -13.5, 42, -24, 1, highlight ? brick : ink) +
              left(44, -21, 'COC₂H₅', highlight ? brick : ink, 14)
            : '')
      )
    }
    examFigure(
      'C2022-海南-18',
      '黄酮哌酯路线中两种芳香酸 E 与 F',
      (i) => {
        if (!i)
          return (
            head('先定位 B、C 中原来连磺酸基的碳') +
            rep(2, (j) => {
              const x = 73 + 171 * j
              return (
                benz(x, 108, 35) +
                bond(x + 30.31, 125.5, x + 54, 139) +
                left(x + 56, 145, j ? 'OH' : 'SO₃H', ink, 15) +
                t(x, 188, j ? 'C' : 'B', ink, 16)
              )
            }) +
            foot(227, '由 C 引入一个碳，得到 D', edge) +
            foot(264, 'D 的分子式为 C₇H₆O₃', ink, 15)
          )
        if (i === 1)
          return (
            head('由 E 中保留的羧基推回 D') +
            salicylic(74, 122, 0, true) +
            salicylic(212, 122, 1, true) +
            t(74, 219, 'D', ink, 16) +
            t(212, 219, 'E', ink, 16) +
            foot(249, 'D 是邻羟基苯甲酸，也叫水杨酸') +
            foot(277, '酚羟基转化为酯，羧基未变', edge)
          )
        return (
          head('E 与 F　看酚羟基是否游离') +
          salicylic(56, 86, 1, true) +
          salicylic(223, 86, 2, true) +
          tube(56, 232, 'ferric', 63, 31, 0.64) +
          tube(223, 232, '#a06ccc', 63, 31, 0.64) +
          left(85, 206, 'E', ink, 16) +
          left(251, 206, 'F', ink, 16) +
          foot(276, '滴加 FeCl₃ 溶液，F 出现紫色', edge)
        )
      },
      [
        [
          '先追踪羧基和酚羟基',
          '苯经磺化、碱熔和酸化变为苯酚。对照 E，D 的酚羟基和羧基彼此相邻。D 到 E 时酚羟基转化为酯基，游离的羧基仍在原处。',
        ],
        [
          '用显色反应鉴别',
          String.raw`F 中酰基直接连在苯环上，又出现了游离酚羟基。加入 $\ce{FeCl3}$ 溶液，F 可显紫色，E 没有该特征现象。图中 E 管保留试剂本身的颜色。`,
        ],
      ],
      300
    )
  }

  {
    function fluoroester(x, y, step) {
      const R = 38,
        d = Math.sin(Math.PI / 3) * R,
        c = step === 2 ? brick : ink
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(-d, -19, -57, -33) +
          species(-66, -39, 'F', ink, 16) +
          bond(d, 19, 57, 33) +
          left(58, 42, 'Br', ink, 15) +
          bond(d, -19, 66, -38) +
          bond(66, -38, 93, -22) +
          left(96, -16, step === -1 ? 'COOH' : 'COOCH₃', c, 15) +
          (step === 1 ? bond(66, -38, 66, -67, 1, brick) + species(66, -77, 'CH₃', brick, 15) : '') +
          (step === 2
            ? bond(66, -38, 44, -62) +
              chain(
                [
                  [66, -38],
                  [91, -66],
                  [123, -70],
                  [141, -93],
                ],
                [2],
                ink,
                teal
              )
            : '')
      )
    }
    function fluoroLactone(x, y) {
      const d = Math.sqrt(3) * 21
      return g(
        x,
        y,
        benz(0, 0, 42) +
          bond(d, -21, 74, -43) +
          chain([
            [74, -43],
            [60, -84],
            [104, -80],
            [74, -43],
            [95, 0],
            [142, -7],
            [150, -51],
            [104, -80],
          ]) +
          species(142, -7, 'O', ink, 16) +
          bond(150, -51, 171, -66, 2) +
          species(181, -73, 'O', ink, 16) +
          polygon(0, 0, 42)
            .map(([a, b], j) => (j === 1 ? '' : bulb(a, b, 5.7, [teal, '', teal, brick, plum, brick][j])))
            .join('') +
          [
            [60, -84],
            [104, -80],
            [95, 0],
          ]
            .map(([a, b]) => bulb(a, b, 5.7, blue))
            .join('')
      )
    }
    examFigure(
      'C2022-湖北-17',
      '含氟中间体的侧链、位置异构和分步产率',
      (i) => {
        if (i < 2)
          return (
            head(i ? '比较 B 与 C 的分子式及后续的支链' : '从起点 A 追踪与苯环相连的侧链') +
            fluoroester(140, 145, i ? 1 : -1) +
            foot(218, i ? 'B → C　—CH₂— 变为 —CH(CH₃)—' : 'A → B　反应物还有甲醇', edge) +
            foot(256, i ? 'B 的芳环有 3 种氢，侧链还有 2 种氢' : 'B → C　C 的分子式为 C₁₀H₁₀O₂FBr', edge)
          )
        if (i === 2)
          return (
            head('检查 D 中还原与氧化的部位') +
            fluoroester(120, 152, 2) +
            left(40, 227, '酯基被还原', brick, 15) +
            right(318, 227, '烯键被氧化', teal, 15) +
            foot(272, '形成的羟基与羧基在分子内成酯', edge)
          )
        if (i === 3)
          return (
            head('把 F 中的氟先换回氢，再找可取代位置') +
            fluoroLactone(117, 145) +
            t(77, 222, '芳环　3 类', ink, 15) +
            t(266, 222, '其余　3 类', blue, 15) +
            foot(266, '共 6 类位置，除去原结构还有 5 种', edge)
          )
        return (
          head('把每步产率乘在前一步结果上') +
          rep(4, (j) => {
            const v = [1, 0.7, 0.574, 0.4592][j],
              y = 58 + 39 * j
            return (
              t(31, y + 6, 'ADEF'[j], ink, 15) +
              crisp(
                r(54, y - 8, 193, 17, '#d9ede8') +
                  r(54, y - 8, v * 193, 17, j === 3 ? brick : teal) +
                  r(55, y - 7, v * 193 - 2, 2, mint)
              ) +
              right(328, y + 5, ['100%', '70%', '57.4%', '45.92%'][j], ink, 15)
            )
          }) +
          foot(228, 'A 的理论量按 100% 计', edge) +
          foot(268, '甲组用过含 Pd 的催化剂，还应排除残留影响')
        )
      },
      [
        [
          '由分子式增量找取代部位',
          String.raw`A 的羧基与甲醇酯化。B 的三个芳环氢互不等效，亚甲基和甲氧基各给一组峰，共五组。C 比 B 净增 $\ce{CH2}$，结合 D 可知，是亚甲基上的一个氢被甲基取代。`,
        ],
        [
          '看成环前的含氧基团',
          '从 D 到 E，酯基还原后提供醇羟基，末端碳碳双键氧化后提供羧基，两端在分子内结合形成内酯。',
        ],
        [
          '位置异构要扣除原分子',
          '去掉氟并补氢后，单取代苯环上有邻、间、对三类位置，分别用三种颜色表示。蓝圈标出的三个碳所处环境各不相同，也都带氢。共六种，再扣除原来的一种。',
        ],
        [
          '连乘产率并排除实验干扰',
          String.raw`总产率为 $70\%\times82\%\times80\%=45.92\%$。末问中，甲组在制备 S-1 时用过钯催化剂。观察到催化活性时，应先排除少量残留钯的作用。`,
        ],
      ],
      292
    )
  }

  function dimethoxyRing(x, y, R = 34, focus = false) {
    const c = focus ? teal : ink
    return g(
      x,
      y,
      benz(0, 0, R, 0) +
        rep(2, (j) => {
          const dir = 2 * j - 1
          return (
            bond(-R / 2, dir * R * 0.866, -R * 0.88, dir * R * 1.52, 1, c) +
            right(-R * 0.87, dir * R * 1.76 + 5, 'H₃CO', c, 14)
          )
        })
    )
  }
  {
    function tetralone(x, y, ketal = false) {
      const R = 36,
        d = R * Math.sin(Math.PI / 3),
        c = ketal ? teal : brick
      return g(
        x,
        y,
        benz(0, 0, R) +
          skeleton(polygon(2 * d, 0, R), [], ink, 4, 1.9, ink, [4]) +
          bond(-d, R / 2, -2 * d, R) +
          right(-2 * d - 1, R + 5, 'H₃CO', ink, 15) +
          bond(0, -R, 0, -60) +
          right(6, -67, 'H₃CO', ink, 15) +
          (ketal
            ? chain(
                [
                  [2 * d, -R],
                  [2 * d - 24, -61],
                  [2 * d - 16, -89],
                  [2 * d + 16, -89],
                  [2 * d + 24, -61],
                  [2 * d, -R],
                ],
                [],
                c
              ) +
              species(2 * d - 24, -61, 'O', c, 15) +
              species(2 * d + 24, -61, 'O', c, 15)
            : bond(2 * d, -R, 2 * d, -62, 2, c) + species(2 * d, -72, 'O', c, 16))
      )
    }
    examFigure(
      'C2022-湖南-19',
      '二甲氧基苯甲醛的侧链延长和后续环化',
      (i) => {
        if (!i)
          return (
            head('由 A 和题给的反应规律确定 B') +
            dimethoxyRing(145, 107, 37) +
            bond(182, 107, 225, 107) +
            left(229, 113, 'CHO', ink, 16) +
            t(180, 211, 'R—CHO → R—CH＝CH—R′', ink, 16) +
            foot(259, 'B 的分子式为 C₁₂H₁₄O₄', edge)
          )
        if (i === 1)
          return (
            head('从题中试剂找出 R′ 对应的链段') +
            t(180, 64, 'R′ ＝ —CH₂COOH', brick, 15) +
            dimethoxyRing(105, 157, 31, true) +
            chain(
              [
                [136, 157],
                [164, 141],
                [192, 157],
                [220, 141],
                [247, 157],
              ],
              [1],
              ink,
              brick
            ) +
            left(249, 162, 'COOH', brick, 15) +
            foot(239, 'B 的侧链为 —CH＝CHCH₂COOH', edge) +
            foot(275, '两个甲氧基的位置不变')
          )
        if (i === 2)
          return (
            head('将 B 中的双键还原，再找邻位关环处') +
            dimethoxyRing(112, 148, 36) +
            chain([
              [148, 148],
              [181, 167],
              [214, 148],
              [214, 110],
              [181, 91],
            ]) +
            bond(181, 91, 181, 65, 2, brick) +
            species(181, 54, 'O', brick, 16) +
            bond(181, 91, 202, 80, 1, brick) +
            left(206, 84, 'OH', brick, 15) +
            dash(135, 114, 177, 93, teal, 2) +
            bond(130, 116.82, 123, 93, 1, teal) +
            species(120, 82, 'H', teal, 15) +
            foot(234, 'C 脱去一分子水，形成六元环', edge) +
            foot(269, '羧基脱去羟基，芳环邻位脱去氢', edge)
          )
        return (
          head('成环后，观察乙二醇保护的是哪一处') +
          tetralone(146, 151, true) +
          foot(230, 'D 的酮羰基与乙二醇形成环状缩酮', teal) +
          foot(264, '后续氧化可在其他位置引入新的羰基', edge)
        )
      },
      [
        [
          '用题给反应式延长侧链',
          String.raw`A 含醛基和醚键。在已知反应中，原醛基的碳成为烯键一端。题给试剂提供另一端及 $\ce{-CH2COOH}$，故 B 的侧链共有四个碳。`,
        ],
        [
          '数清闭环所需的六个碳',
          '双键还原后，侧链有三个亚甲基和一个羧基。羧基脱去羟基，芳环邻位失去氢。把羰基碳与这个邻位碳连起来，四个侧链碳和两个芳环碳正好形成六元环。',
        ],
        [
          '跟踪同一个羰基碳',
          '新六元环上方的羰基碳与乙二醇形成环状缩酮，成为两个环的共用碳。后续在另一处引入羰基时，原来这个位置已被保护。',
        ],
      ],
      298
    )
  }

  {
    function alkenylSideChain(x, y, tail, h = ink) {
      return g(
        x,
        y,
        dimethoxyRing(0, 0, 27) +
          chain(
            [
              [27, 0],
              [53, 15],
              [79, 0],
              [105, 15],
              [138, 15],
            ],
            [3],
            ink,
            h
          ) +
          bond(138, 15, 154, 41) +
          left(156, 50, 'CH₃', ink, 14) +
          bond(138, 15, 154, -11) +
          left(154, -14, tail, ink, 14)
      )
    }
    examFigure(
      'C2022-福建-15',
      '天然物合成中 A、B、C 的侧链关系',
      (i) => {
        if (!i)
          return (
            head('对照 A、C 的侧链，推断中间体 B') +
            dimethoxyRing(130, 90, 24) +
            bond(154, 90, 175, 90) +
            left(179, 95, 'CHO', ink, 15) +
            t(28, 96, 'A', ink, 16) +
            t(180, 161, 'B　C₁₁H₁₄O₃', ink, 16) +
            alkenylSideChain(102, 239, 'COOC₂H₅') +
            t(20, 245, 'C', ink, 16)
          )
        if (i === 1)
          return (
            head('把 C 的烯键倒推为醛基') +
            alkenylSideChain(102, 103, 'COOC₂H₅', brick) +
            dash(222, 98, 222, 137, brick, 1.9) +
            arrow(191, 129, 191, 166, teal, 1.7) +
            dimethoxyRing(102, 216, 27, true) +
            chain([
              [129, 216],
              [155, 201],
              [181, 216],
              [207, 201],
            ]) +
            bond(207, 201, 207, 178, 2, brick) +
            species(207, 168, 'O', brick, 15) +
            bond(207, 201, 232, 216, 1, brick) +
            species(242, 222, 'H', brick, 15) +
            foot(291, 'B　苯环和醛基之间有两个亚甲基', edge)
          )
        if (i === 2)
          return (
            head('用分子式检查侧链能否再有双键') +
            t(180, 71, 'C₁₁H₁₄O₃', ink, 18) +
            rep(5, (j) => ball(52 + j * 32, 116, 12, j === 4 ? 'clay' : 'jade')) +
            left(210, 122, '不饱和度 5', ink, 15) +
            brace(35, 142, 164, '苯环占 4', teal, 26) +
            arrow(180, 136, 215, 168, brick, 1.65) +
            left(220, 176, '醛基占 1', brick, 14) +
            foot(229, '侧链为 —CH₂CH₂CHO', ink, 16) +
            foot(271, '不饱和度已用完，没有其他碳碳双键', edge)
          )
        return (
          head('D 到 E　末端基团改变，双键要保留') +
          alkenylSideChain(102, 103, 'CH₂OH', teal) +
          t(20, 109, 'D', ink, 15) +
          alkenylSideChain(102, 219, 'CH₂Br', teal) +
          t(20, 225, 'E', ink, 15) +
          arrow(290, 105, 290, 185, brick, 1.8) +
          left(304, 152, '取代', brick, 14) +
          foot(302, 'HBr 还可能与碳碳双键发生加成', edge)
        )
      },
      [
        [
          '逆用题给的羰基转化规律',
          String.raw`A 含有醛基和醚键。按第Ⅱ步的已知反应，C 的烯键左端来自 B 的羰基碳。把烯键换回 $\ce{C=O}$，保留左边的两个亚甲基，得到图中的醛。`,
        ],
        [
          '用氢数排除多画的双键',
          String.raw`B 的不饱和度为 $\dfrac{2\times11+2-14}{2}=5$。苯环占四个，醛基占一个。若在两个亚甲基之间再画一个双键，就比题给分子式少两个氢。`,
        ],
        [
          '判断选择性',
          'D 到 E 时羟基被溴原子取代，原有的碳碳双键保持不变。若用溴化氢，还可能发生烯键加成，不能保证只得到目标产物。',
        ],
      ],
      324
    )
  }

  {
    function norbornyl(x, y, focus = false) {
      const c = focus ? brick : ink
      return g(
        x,
        y,
        chain(
          [
            [0, -47],
            [-44, -26],
            [-44, 26],
            [0, 47],
            [46, 27],
            [46, -27],
            [0, -47],
          ],
          [1],
          ink,
          c
        ) +
          chain(
            [
              [0, -47],
              [-8, 0],
              [0, 47],
            ],
            [],
            focus ? teal : ink
          ) +
          species(-8, 0, 'CH₂', focus ? teal : ink, 14) +
          bond(46, 27, 68, 39) +
          left(69, 47, 'CHO', ink, 14)
      )
    }
    examFigure(
      'C2022-辽宁-10',
      'Diels–Alder 催化循环中的 Ⅰ、Ⅲ 和 Ⅴ',
      (i) => {
        if (!i)
          return (
            head('分别核对进出循环的三个有机分子') +
            chain(
              [
                [49, 99],
                [85, 78],
                [120, 99],
              ],
              [0]
            ) +
            bond(120, 99, 143, 86, 2) +
            species(151, 81, 'O', ink, 16) +
            skeleton(polygon(255, 91, 37, 5), [1, 3]) +
            t(102, 141, 'Ⅰ', ink, 16) +
            t(255, 152, 'Ⅲ', ink, 16) +
            norbornyl(155, 215) +
            t(62, 221, 'Ⅴ', ink, 16)
          )
        if (i === 1)
          return (
            head('把循环分为分步反应，再消去重复物种') +
            rep(3, (j) => {
              const y = 80 + j * 58
              return (
                right(138, y, ['Ⅰ ＋ Ⅵ', 'Ⅱ ＋ Ⅲ', 'Ⅳ ＋ X'][j], ink, 16) +
                arrow(155, y - 5, 205, y - 5, teal, 1.8) +
                left(223, y, ['Ⅱ ＋ X', 'Ⅳ', 'Ⅴ ＋ Ⅵ'][j], ink, 16)
              )
            }) +
            dash(23, 222, 337, 222, gray, 1.2) +
            t(180, 259, 'Ⅰ ＋ Ⅲ → Ⅴ', teal, 17)
          )
        return (
          head('比较开链结构和桥环结构') +
          chain(
            [
              [41, 135],
              [75, 114],
              [108, 135],
            ],
            [0]
          ) +
          bond(108, 135, 130, 120, 2) +
          species(139, 115, 'O', ink, 15) +
          norbornyl(232, 124, true) +
          t(92, 201, 'Ⅰ　开链', ink, 15) +
          t(253, 201, 'Ⅴ　桥环', ink, 15) +
          foot(244, '两者都有醛基，但碳骨架类型不同') +
          foot(274, '不能仅凭官能团相同判断互为同系物', edge)
        )
      },
      [
        [
          '判断催化剂与总反应',
          String.raw`起初消耗、最后再生的 Ⅵ 是催化剂。Ⅱ、Ⅳ 和 X 前后抵消，得到 Ⅰ 与 Ⅲ 加成生成 Ⅴ 的总反应。根据 Ⅰ 与 Ⅵ 形成 Ⅱ 前后的原子数，X 是 $\ce{H2O}$。`,
        ],
        [
          '同时检查碳骨架',
          'Ⅰ 是开链的不饱和醛。Ⅴ 具有桥环骨架，图中绿色两条键连接桥头碳与桥上的碳。二者结构不相似，不能互称同系物，B 错。',
        ],
      ],
      295
    )
  }

  {
    function secondaryAlcohol(step) {
      const R = 31,
        d = R * Math.sin(Math.PI / 3),
        c = step ? brick : ink
      return g(
        128,
        160,
        benz(0, 0, R) +
          chain([
            [0, -31],
            [0, -60],
            [-23, -74],
            [-46, -60],
            [-69, -74],
          ]) +
          species(0, -60, 'O', ink, 15) +
          species(-46, -60, 'O', ink, 15) +
          bond(-d, -15.5, -2 * d, -31) +
          bond(d, 15.5, 2 * d, 31) +
          left(2 * d + 2, 36, 'NO₂', ink, 15) +
          bond(d, -15.5, 2 * d, -31) +
          bond(2 * d, -31, 3 * d, -15.5) +
          benz(4 * d, 0, R) +
          bond(2 * d, -31, 2 * d, -53, step ? 2 : 1, c) +
          species(2 * d, -63, step ? 'O' : 'OH', c, 15) +
          (!step ? bond(2 * d, -31, 2 * d, -6) + species(2 * d, 5, 'H', ink, 14) : '')
      )
    }
    examFigure(
      'C2022-辽宁-19',
      '抗炎药中间体 D、E 的两个芳环与相连的碳',
      (i) => {
        if (i < 2)
          return (
            head(i ? 'E　看同一个碳与氧之间的键级' : 'D　把连有羟基的碳上的氢也画出') +
            secondaryAlcohol(i) +
            foot(231, i ? '两芳环间形成酮羰基' : '观察两个芳环之间的碳', edge) +
            foot(264, i ? '该碳的杂化方式由 sp³ 变成 sp²' : '比较前后连接的氢和氧原子', edge)
          )
        return (
          head('F 到 G 的第ⅱ步，追踪硝基中的氮') +
          rep(2, (j) => {
            const x = 76 + 187 * j,
              c = j ? teal : brick
            return (
              benz(x, 124, 39) +
              bond(x, 85, x, 62) +
              species(x, 52, 'R₁', ink, 14) +
              bond(x - 33.77, 104.5, x - 52, 94) +
              species(x - 61, 89, 'R₂', ink, 14) +
              bond(x + 33.77, 104.5, x + 52, 94) +
              species(x + 61, 89, 'R₃', ink, 14) +
              bond(x + 33.77, 143.5, x + 54, 155, 1, c) +
              left(x + 56, 160, j ? 'NH₂' : 'NO₂', c, 15) +
              t(x, 205, j ? 'G　氨基' : '第ⅰ步后　硝基', c, 15)
            )
          }) +
          arrow(133, 121, 211, 121, teal, 1.8) +
          t(171, 108, '还原', teal, 14) +
          foot(258, 'R₁、R₂、R₃ 表示该步中未改变的基团', edge)
        )
      },
      [
        [
          '由单键变双键判断氧化',
          'D 到 E 时，连有醇羟基的碳失去氢，碳氧单键变成双键，形成酮羰基。这个碳从形成四个单键变为形成三个 σ 键，其杂化方式相应改变，PCC 起氧化作用。',
        ],
        [
          '对照同一位置的取代基',
          String.raw`F 到 G 还有碳链变化。题目只问第ⅱ步，应对照苯环上同一位置的含氮基团。$\ce{-NO2}$ 还原为 $\ce{-NH2}$，即硝基变为氨基。`,
        ],
      ],
      291
    )
  }

  {
    function lactoneShanghai(x, y, closed = false, hint = false) {
      const c = hint ? brick : ink,
        h = hint ? teal : ink
      return g(
        x,
        y,
        chain([
          [0, 0],
          [42, 19],
          [80, -2],
          [119, 18],
        ]) +
          chain([
            [0, 0],
            [-44, -21],
            [-80, 12],
          ]) +
          bond(-80, 12, -110, 0, 2) +
          species(-120, -4, 'O', ink, 15) +
          bond(0, 0, -7, 48) +
          bond(-7, 48, -43, 56, 1, h) +
          (closed
            ? bond(-80, 12, -53, 58, 1, h) + species(-53, 58, 'O', h, 15)
            : right(-44, 61, 'HO', h, 15) +
              bond(-80, 12, -94, 46, 1, c) +
              right(-91, 60, '(CH₃)₃CO', c, 14) +
              (hint ? dash(-77, 36, -96, 26, brick, 1.8) : ''))
      )
    }
    examFigure(
      'C2023-上海-23',
      '从 G 到 K 的酯交换与末问的戊酸碳链',
      (i) => {
        if (i < 2)
          return (
            head(i ? '酯交换时，羟基氧将连到羰基碳' : '聚焦反应⑤的起点 G') +
            lactoneShanghai(176, 109, false, !!i) +
            (i
              ? foot(212, '红色为原来的醇端，绿色为分子内的羟基', edge) +
                foot(250, '沿虚线断开酰基与原来醇端之间的键', edge)
              : foot(214, 'R₁COOR₂ ＋ R₃OH ⇌ R₁COOR₃ ＋ R₂OH', ink, 15) +
                foot(263, '对照题中给出的酯交换规律', edge))
          )
        if (i === 2)
          return (
            head('环内酯 K 与另一种产物') +
            lactoneShanghai(182, 90, true, true) +
            t(180, 194, 'K', ink, 16) +
            t(180, 231, '(CH₃)₃COH', brick, 17) +
            foot(269, '原来酯基中的叔丁氧基补氢，得到叔丁醇', edge)
          )
        return (
          head('末问　从羧基碳开始编号') +
          rep(2, (j) => {
            const y = 111 + j * 92
            return (
              chain(
                [
                  [56, y],
                  [99, y - 25],
                  [142, y],
                  [185, y - 25],
                  [228, y],
                ],
                j ? [2] : [],
                ink,
                teal
              ) +
              left(229, y + 5, j ? 'COOCH₃' : 'COOH', ink, 15) +
              (!j ? bond(185, y - 25, 185, y - 49, 1, brick) + species(185, y - 60, 'Br', brick, 15) : '') +
              t(142, y + 27, '3', edge, 14) +
              t(185, y + 2, '2', edge, 14) +
              t(234, y + 27, '1', edge, 14)
            )
          }) +
          foot(270, '在 2、3 号碳之间形成双键，再核对甲酯端', edge)
        )
      },
      [
        [
          '分清两个醇端',
          'G 同时含有一个游离醇羟基和一个酯基。按题给酯交换规律，游离羟基中的氧可替代原来酯基中与叔丁基相连的氧。',
        ],
        [
          '用成环前后的原子守恒复核',
          String.raw`绿色氧成为五元环中的氧。原来的叔丁氧基与氢结合，另一种产物是叔丁醇 $\ce{(CH3)3COH}$。从 K 到 I，开环时净增加一份 $\ce{HBr}$。`,
        ],
        [
          '由双键位置倒推卤素位置',
          String.raw`末问依据反应①，在戊酸的 2 号碳上引入溴。消去溴和 3 号碳上的氢后，酸化得到 2-戊烯酸，再与甲醇酯化。图中省略中间的盐和烯酸。`,
        ],
      ],
      293
    )
  }

  {
    function amidePair(x, y, closed = false, highlight = false) {
      const R = 35,
        d = (R * Math.sqrt(3)) / 2,
        c = highlight ? teal : ink,
        h = highlight ? brick : ink
      return g(
        x,
        y,
        bond(d, -17.5, d, 17.5) +
          bond(d, -17.5, 2 * d, -35) +
          bond(2 * d, -35, 3 * d - 6, -20, 2) +
          species(3 * d + 3, -15, 'O', ink, 15) +
          bond(2 * d, -35, 2 * d, -58) +
          species(2 * d + 6, -68, 'NH₂', c, 15) +
          bond(d, 17.5, 2 * d - 9, 30, 2) +
          species(2 * d, 35, 'O', ink, 15) +
          (closed
            ? skeleton(polygon(0, 0, R), [0, 4], ink, 4, 1.95, ink, [1]) +
              species(0, -R, 'N', c, 15) +
              species(0, R, 'NH', c, 15) +
              (highlight ? bulb(-d, -17.5, 5.6, h) + bulb(-d, 17.5, 5.6, h) : '')
            : bond(d, -17.5, 4, -33) +
              right(2, -31, 'H₂N', c, 15) +
              bond(d, 17.5, 4, 33) +
              right(2, 41, 'H₂N', c, 15))
      )
    }
    examFigure(
      'C2023-北京-11',
      'K 和 M 中氮原子的相对位置与成环关系',
      (i) => {
        if (i < 2)
          return (
            head(i ? '先核对三个氮，再找新增的碳' : '对照 K 与成环产物 M') +
            amidePair(50, 131, false, !!i) +
            amidePair(238, 131, true, !!i) +
            t(78, 213, 'K', ink, 16) +
            t(266, 213, 'M', ink, 16) +
            foot(258, i ? '圆圈标出的两个碳都应来自 L' : 'L 能发生银镜反应，反应同时生成水', edge)
          )
        return (
          head('让 L 的两个醛基分别提供一个碳') +
          rep(2, (j) => {
            const x = 135 + j * 90
            return (
              species(x, 123, 'C', brick, 16) +
              link(x, 123, x, 73, 2, brick, 10, 11) +
              species(x, 73, 'O', brick, 16) +
              link(x, 123, x + (j ? 54 : -54), 123, 1, ink, 11, 11) +
              species(x + (j ? 54 : -54), 123, 'H', ink, 16)
            )
          }) +
          bond(146, 123, 214, 123) +
          foot(167, 'L　乙二醛', brick) +
          t(180, 213, 'K ＋ OHC—CHO → M ＋ 2 H₂O', ink, 16) +
          foot(259, 'K、L 的化学计量数之比为 1∶1', edge)
        )
      },
      [
        [
          '先用氮数建立对应关系',
          'K 和 M 中都含三个氮。对照右侧未变化的酰胺基和下方的羰基，可看出 M 的六元环左侧多出相连的两个碳。',
        ],
        [
          '由醛基补齐两个碳',
          String.raw`L 能发生银镜反应，结合成环时要连接两个氮，推得 L 为乙二醛。按图写出一分子 K 和一分子乙二醛生成一分子 M 及两分子水，核对原子守恒，D 正确。`,
        ],
      ],
      282
    )
  }

  {
    function tolylAldehyde(x, y, pos, focus = false) {
      const R = 25,
        va = pos * 60,
        c = focus ? brick : ink
      return g(
        x,
        y,
        benz(0, 0, R, 0) +
          (pos
            ? bond(R, 0, R + 16, 0) +
              left(R + 18, 5, 'CHO', c, 14) +
              bond(...xy(0, 0, R, va), ...xy(0, 0, R + 19, va), 1, c) +
              (focus
                ? right(-47, 5, 'H₃C', c, 14) +
                  rep(2, (j) =>
                    rep(2, (k) => {
                      const a = (j ? 120 : 60) * (k ? -1 : 1),
                        col = j ? teal : blue
                      return (
                        bond(...xy(0, 0, R, a), ...xy(0, 0, 42, a), 1, col) +
                        species(...xy(0, 0, 53, a), 'H', col, 14)
                      )
                    })
                  )
                : '')
            : bond(R, 0, R + 23, -13) + bond(R + 23, -13, R + 43, 0) + left(R + 45, 5, 'CHO', ink, 14))
      )
    }
    examFigure(
      'C2023-天津-14',
      '苯乙酮同分异构体和苯乙烯环氧化产物',
      (i) => {
        if (!i)
          return (
            head('比较 A 和 D 中苯环右侧的两个碳') +
            benz(66, 122, 33, 0) +
            bond(99, 122, 128, 105) +
            bond(128, 105, 157, 122) +
            bond(128, 105, 128, 80, 2) +
            species(128, 70, 'O', ink, 16) +
            benz(233, 122, 33, 0) +
            bond(266, 122, 295, 105) +
            chain([
              [295, 105],
              [327, 105],
              [311, 133],
              [295, 105],
            ]) +
            species(327, 105, 'O', ink, 15) +
            t(95, 186, 'A', ink, 16) +
            t(267, 186, 'D', ink, 16) +
            foot(233, 'A 的异构体须有苯环且能发生银镜反应', edge)
          )
        if (i === 1)
          return (
            head('苯环外只剩 2 个碳，其中一个用于醛基') +
            rep(4, (j) => {
              const x = 68 + 171 * (j % 2),
                y = 80 + 117 * Math.floor(j / 2)
              return (
                tolylAldehyde(x, y, [1, 2, 3, 0][j]) +
                t(x + 11, y + 66, ['邻位', '间位', '对位', '苯乙醛'][j], edge, 14)
              )
            })
          )
        if (i === 2)
          return (
            head('对位异构体有一条穿过两个取代基的对称轴') +
            tolylAldehyde(180, 112, 3, true) +
            foot(193, '环上 2 组，甲基 1 组，醛基 1 组', edge) +
            foot(235, '共 4 组氢峰，积分面积比 2∶2∶3∶1')
          )
        return (
          head('从 E 的新羧基回看 D 的电羧化') +
          benz(99, 129, 41, 0) +
          bond(140, 129, 182, 105) +
          bond(182, 105, 224, 129) +
          bond(224, 129, 250, 114, 1, teal) +
          left(253, 118, 'OH', teal, 16) +
          bond(182, 105, 182, 75, 1, brick) +
          left(177, 65, 'COOH', brick, 16) +
          bulb(182, 105, 6, brick) +
          foot(211, '羧基碳来自 CO₂，醇羟基氧来自环氧基', edge) +
          foot(255, '得到电子的反应在阴极进行')
        )
      },
      [
        [
          '先按侧链数量分类',
          String.raw`A 的分子式为 $\ce{C8H8O}$。醛基与甲基直接连在苯环上，有邻、间、对三种排法。也可以把两个碳连成一条 $\ce{-CH2CHO}$ 侧链，共四种。`,
        ],
        [
          '用对称性数等效氢',
          '对甲基苯甲醛中，两个邻近甲基的芳环氢等效，两个邻近醛基的芳环氢也等效。再加甲基和醛基各一组，恰好四组。',
        ],
        [
          '结合产物检查得失电子',
          String.raw`D 开环并与 $\ce{CO2}$ 结合，酸化后得到 E。按 E 与 D 的分子组成比较，净增加 $\ce{CO2}$ 和两个氢，配平还需要两个电子，反应在阴极进行。圆圈处的碳连接四种不同基团。`,
        ],
      ],
      285
    )
  }

  {
    function orthoHalogens(x, y, hal = 'F', label = '', c = ink) {
      const R = 30,
        d = R * Math.sin(Math.PI / 3)
      return g(
        x,
        y,
        benz(0, 0, R, 0) +
          rep(2, (j) => {
            const dir = j ? 1 : -1
            return bond(15, dir * d, 26, dir * 45, 1, c) + species(32, dir * 55, hal, c, 15)
          }) +
          bond(30, 0, 52, 0) +
          (label ? left(54, 5, label, ink, 15) : '')
      )
    }
    examFigure(
      'C2023-山东-19',
      '氟铃脲中两个芳环和相连的含氮片段',
      (i) => {
        if (!i)
          return (
            head('沿 G 的两个羰基分别向两端读') +
            orthoHalogens(65, 113) +
            bond(117, 113, 117, 87, 2) +
            species(117, 77, 'O', ink, 15) +
            bond(117, 113, 140, 126) +
            species(154, 130, 'NH', ink, 15) +
            bond(167, 126, 190, 113) +
            bond(190, 113, 190, 87, 2) +
            species(190, 77, 'O', ink, 15) +
            bond(190, 113, 213, 126) +
            species(227, 130, 'NH', ink, 15) +
            bond(240, 137, 255, 155) +
            benz(255, 185, 30) +
            rep(2, (j) => {
              const dir = 2 * j - 1
              return (
                bond(255 + 26 * dir, 200, 255 + 44 * dir, 210) + species(255 + 56 * dir, 217, 'Cl', ink, 15)
              )
            }) +
            bond(255, 215, 255, 237) +
            left(249, 251, 'OCF₂CF₂H', ink, 15) +
            left(34, 226, 'A　C₇H₆Cl₂', edge, 15) +
            left(34, 260, 'E　C₈H₃F₂NO₂', edge, 15)
          )
        if (i === 1)
          return (
            head('只展开中间的脲结构，辨认两侧来源') +
            t(180, 76, 'R₁—NH—C(＝O)—NH—R₂', ink, 16) +
            rep(2, (j) => {
              const x = j ? 267 : 93
              return (
                arrow(j ? 237 : 122, 95, x, 132, j ? teal : brick, 1.75) +
                t(x, 164, j ? 'H₂N—R₂' : 'R₁—N＝C＝O', j ? teal : brick, 15) +
                t(x, 197, j ? '胺端' : '异氰酸酯端', edge, 14)
              )
            }) +
            foot(239, '路线一中，R₁ 包括左侧芳环和酰基碳', edge) +
            foot(273, '路线二中，两端提供的官能团互换', edge)
          )
        return (
          head('对照侧链两侧的卤素位置') +
          orthoHalogens(71, 124, 'Cl', 'CH₃', brick) +
          orthoHalogens(238, 124, 'F', 'CN', teal) +
          t(93, 220, '起点 A', ink, 15) +
          t(258, 220, '中间体 C', ink, 15) +
          foot(258, 'A 中两个氯都与甲基相邻') +
          foot(283, '按甲基所在位置编号，A 为 2,6-二氯甲苯', edge)
        )
      },
      [
        [
          '识别同一条脲链的两种来源',
          String.raw`中间的羰基与两个氮相连。路线一中，左侧含氟片段 E 提供 $\ce{-N=C=O}$，右侧 F 提供氨基。路线二中，左侧 D 的酰胺氮与右侧 J 的异氰酸酯基相接。`,
        ],
        [
          '从左环反查起始取代位置',
          '左环上的两个氟都与连有酰基的环碳相邻。往前追踪，这两个位置在 A 中连氯，侧链则是甲基。以甲基所在环碳为 1 号，得到 2,6-二氯甲苯。',
        ],
      ],
      307
    )
  }

  function cyclopentyl(x, y, tail = '', R = 31, c = ink) {
    return g(
      x,
      y,
      skeleton(polygon(0, 0, R, 5, 0)) +
        (tail ? bond(R, 0, R + 24, 0, 1, c) + left(R + 26, 5, tail, c, 15) : '')
    )
  }
  examFigure(
    'C2023-广东-20',
    '环戊醇、侧链醇及一氧化碳参与成酯的片段',
    (i) => {
      if (!i)
        return (
          head('先区分两种醇中羟基所在的位置') +
          cyclopentyl(130, 92, 'OH') +
          t(36, 98, 'ⅰ', ink, 16) +
          cyclopentyl(130, 191, 'CH₂CH₂OH') +
          t(36, 197, 'ⅴ', ink, 16) +
          foot(262, '环的大小相同，侧链长度不同', edge)
        )
      if (i === 1)
        return (
          head('寻找只有两组氢峰的 C₅H₁₀O') +
          t(180, 68, '两端都接乙基', edge, 14) +
          species(180, 156, 'C', ink, 16) +
          link(180, 156, 180, 108, 2, ink, 10, 10) +
          species(180, 108, 'O', ink, 16) +
          rep(2, (j) => {
            const dir = j ? 1 : -1
            return (
              link(180, 156, 180 + 59 * dir, 188, 1, ink, 10, 16) +
              species(180 + 59 * dir, 188, 'CH₂', teal, 15) +
              link(180 + 59 * dir, 188, 180 + 128 * dir, 156, 1, ink, 17, 16) +
              species(180 + 128 * dir, 156, j ? 'CH₃' : 'H₃C', brick, 15)
            )
          }) +
          foot(238, '3-戊酮　甲基 6 个氢，亚甲基 4 个氢', edge) +
          foot(273, '两个乙基由对称性相互对应')
        )
      if (i === 2)
        return (
          head('ⅴ 的两碳侧链能怎样变化？') +
          cyclopentyl(130, 78, 'CH₂CH₂OH') +
          rep(2, (j) => {
            const x = j ? 261 : 83,
              c = j ? teal : brick
            return (
              arrow(j ? 220 : 142, 119, x, 173, c, 1.75) +
              t(x, 145, j ? '氧化' : '消去', c, 14) +
              t(x, 208, j ? '—CH₂CHO' : '—CH＝CH₂', c, 16) +
              t(x, 242, j ? '醛基' : '碳碳双键', ink, 14)
            )
          }) +
          foot(278, '只画侧链，环戊基保持不变', edge)
        )
      if (i === 3)
        return (
          head('环戊醇中连羟基的碳是否为手性碳？') +
          cyclopentyl(145, 134, 'OH', 52) +
          arrow(182, 120, 165, 98, teal, 2) +
          arrow(182, 148, 165, 170, teal, 2) +
          t(245, 95, '两条环路', teal, 14) +
          t(245, 181, '完全等效', teal, 14) +
          foot(236, '此碳不符合手性碳的条件', edge) +
          foot(274, '相互平行的 p 轨道侧向重叠形成 π 键', edge)
        )
      return (
        head('从目标酯追踪 CO 中的碳') +
        benz(64, 125, 30, 0) +
        chain([
          [94, 125],
          [126, 106],
          [158, 125],
          [190, 106],
        ]) +
        bond(190, 106, 190, 76, 2, brick) +
        species(190, 66, 'O', brick, 15) +
        species(190, 106, 'C', brick, 15) +
        chain(
          [
            [195, 109],
            [222, 125],
            [254, 106],
            [286, 125],
          ],
          [],
          teal
        ) +
        species(222, 125, 'O', teal, 15) +
        dash(164, 93, 180, 124, brick, 1.6) +
        dash(203, 132, 217, 104, teal, 1.6) +
        t(180, 183, '左侧　C₆H₅CH₂CH₂I', ink, 15) +
        t(180, 216, '右侧　CH₃CH₂OH', teal, 15) +
        foot(262, '羰基来自 CO，两侧分别来自卤代烃和醇', edge)
      )
    },
    [
      [
        '用分子对称性构造异构体',
        String.raw`环戊醇的分子式为 $\ce{C5H10O}$。把一个环换成一个羰基，两侧各连乙基，可得 3-戊酮。甲基等效、亚甲基也等效，所以氢谱只有两组峰。乙烯变为环氧乙烷时需补入的元素是氧。`,
      ],
      [
        '看羟基所在碳和相邻碳',
        'ⅴ 末端是伯醇，可氧化到醛。与羟基相连的碳旁边也有带氢的碳，因而可以消去水形成烯键。',
      ],
      [
        '同时检查手性与成键',
        String.raw`ⅰ 中沿环的两个方向看到完全相同的碳链，连羟基的碳不具手性。$\ce{CO}$ 中的 π 键是 p 轨道侧向重叠形成的。判断错误选项时选 C、D。`,
      ],
      [
        '把目标酯拆成三个来源',
        String.raw`把来自 $\ce{CO}$ 的羰基单独标出。左侧是苯乙基，可由溴苯借环氧乙烷开环延长两个碳，再将醇转为相应碘代物。右侧乙氧基来自乙烯水合生成的乙醇。`,
      ],
    ],
    302
  )

  {
    function cyclooctyne(step) {
      const R = 35,
        d = (R * Math.sqrt(3)) / 2,
        c = step ? teal : ink,
        h = step ? brick : ink
      return g(
        0,
        101,
        ring(92, 0, R, [1, 3, 5]) +
          ring(226, 0, R, [1, 3, 5]) +
          bond(92 + d, -17.5, 145, -40) +
          bond(145, -40, 173, -40, 3, c) +
          bond(173, -40, 226 - d, -17.5) +
          chain([
            [92 + d, 17.5],
            [142, 37],
            [176, 37],
            [226 - d, 17.5],
          ]) +
          species(176, 37, 'N', h, 15) +
          bond(176, 47, 176, 72, 1, h) +
          bond(176, 72, 155, 84, 2, h) +
          species(146, 89, 'O', h, 15) +
          chain([
            [176, 72],
            [206, 90],
            [236, 72],
            [266, 90],
          ]) +
          bond(266, 90, 266, 113, 2, h) +
          species(266, 124, 'O', h, 15) +
          bond(266, 90, 289, 77, 1, h) +
          left(291, 81, 'OH', h, 15) +
          (step ? dash(160, 58, 192, 58, h, 1.9) : '')
      )
    }
    examFigure(
      'C2023-广东-8',
      '含环炔结构的点击化学分子与羧基侧链',
      (i) => {
        if (i < 2)
          return (
            head(i ? '把炔键与两处含氧官能团分开看' : '观察环中的氮和侧链上的两个羰基') +
            cyclooctyne(i) +
            foot(270, i ? '绿色炔键可加成，红色两处都能耗碱' : '沿羰基碳的单键找相邻原子', edge)
          )
        return (
          head('沿酰胺键断开，追踪含两个羰基的片段') +
          t(180, 81, '—C(＝O)—CH₂—CH₂—COOH', ink, 16) +
          rep(2, (j) => {
            const x = j ? 273 : 89,
              c = j ? teal : brick
            return arrow(x, 97, x, 151, c, 1.8) + t(x + (j ? -34 : 34), 128, j ? '中和' : '水解', c, 14)
          }) +
          t(180, 190, '⁻OOC—CH₂—CH₂—COO⁻', ink, 16) +
          foot(233, '两处各消耗 1 份 NaOH', edge) +
          foot(265, '1 mol 原料最多消耗 2 mol NaOH')
        )
      },
      [
        [
          '两处羰基分别属于什么结构',
          '顶部碳碳三键能与溴加成。氮下方的羰基碳直接连着氮，属于酰胺结构。右下角的羰基碳还连着羟基，构成羧基。',
        ],
        [
          '由最终的羧酸根数核对耗碱量',
          String.raw`羧基中和与酰胺碱性水解各形成一个羧酸根，各消耗一份碱。图中只画含双羰基的侧链，省略另一侧生成的胺及钠离子。最多消耗两倍物质的量的 $\ce{NaOH}$，故 B 错。`,
        ],
      ],
      292
    )
  }

  {
    function protectedXylenol(x, y, step) {
      const R = 33,
        d = (R * Math.sqrt(3)) / 2,
        c = step ? teal : ink,
        h = step === 2 ? brick : ink
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(-d, 16.5, -2 * d, 33) +
          bond(0, -33, 0, -61, 1, h) +
          (step === 2 ? left(-5, -65, 'CH₂Br', h, 15) : '') +
          bond(d, 16.5, 2 * d, 33, 1, c) +
          (!step
            ? left(2 * d + 2, 39, 'OH', ink, 15)
            : species(2 * d, 33, 'O', c, 15) +
              bond(2 * d + 8, 29, 3 * d, 16.5, 1, c) +
              bond(3 * d, 16.5, 3 * d, -7, 2, c) +
              species(3 * d, -17, 'O', c, 15) +
              bond(3 * d, 16.5, 4 * d, 33, 1, c))
      )
    }
    examFigure(
      'C2023-江苏-15',
      '甲基取代的苯酚在 A、C、D 中的结构变化',
      (i) => {
        if (!i)
          return (
            head('A　先比较两个甲基和羟基的位置') +
            protectedXylenol(162, 133, 0) +
            foot(224, 'A ＋ B → C　　B 为 C₂H₃OCl', ink, 15) +
            foot(266, '随后对苯环所连的侧链进行改造', edge)
          )
        if (i === 1)
          return (
            head('A 到 C　酚羟基先形成乙酸酯') +
            protectedXylenol(138, 133, 1) +
            t(180, 211, 'A ＋ CH₃COCl → C ＋ HCl', teal, 15) +
            foot(250, '酚羟基中的氢与乙酰氯中的氯形成 HCl', edge) +
            foot(280, '三乙胺结合生成的 HCl', edge)
          )
        return (
          head('C 到 D　比较两个原来等效的苄位') +
          protectedXylenol(138, 140, 2) +
          arrow(226, 65, 192, 71, brick, 1.8) +
          left(233, 69, '苄位取代', brick, 14) +
          foot(226, '上方 —CH₃ 变为 —CH₂Br', brick) +
          foot(264, '酚羟基仍受保护，后续可水解恢复', edge)
        )
      },
      [
        [
          '由乙酸酯推断 B',
          String.raw`对照 A 和 C，酚羟基的氢被乙酰基取代。结合 B 的分子式，可得 B 为乙酰氯 $\ce{CH3COCl}$。三乙胺能结合反应生成的 $\ce{HCl}$。`,
        ],
        [
          '区分苄位取代和芳环取代',
          'C 的两个甲基对称等效。NBS 使其中一个甲基上的氢被溴取代，变化发生在与芳环直接相连的饱和碳上。酯基保留，后续水解可恢复酚羟基。',
        ],
      ],
      303
    )
  }

  {
    function succinate(x, y, dimethyl) {
      return g(
        x,
        y,
        chain([
          [-60, 0],
          [-20, -23],
          [20, 0],
          [60, -23],
        ]) +
          bond(-60, 0, -60, 26, 2) +
          species(-60, 36, 'O', ink, 15) +
          bond(-60, 0, -90, -17, 1, teal) +
          right(-92, -13, 'H₃CO', teal, 15) +
          bond(60, -23, 60, -48, 2) +
          species(60, -58, 'O', ink, 15) +
          bond(60, -23, 90, -6, 1, dimethyl ? teal : brick) +
          left(92, 0, dimethyl ? 'OCH₃' : 'OH', dimethyl ? teal : brick, 15)
      )
    }
    function dhta(x, y, ion = false) {
      const R = 38,
        d = Math.sqrt(3) * 19
      return g(
        x,
        y,
        benz(0, 0, R) +
          rep(2, (j) => {
            const dir = j ? 1 : -1
            return (
              bond(d * dir, 19, dir * 2 * d, 38, 1, j ? brick : teal) +
              bond(d * dir, -19, dir * 2 * d, -38, 1, j ? teal : brick)
            )
          }) +
          right(-2 * d - 2, -34, ion ? '⁻OOC' : 'H₃COOC', brick, 15) +
          right(-2 * d - 2, 44, ion ? '⁻O' : 'HO', teal, 15) +
          left(2 * d + 2, -34, ion ? 'O⁻' : 'OH', teal, 15) +
          left(2 * d + 2, 44, ion ? 'COO⁻' : 'COOCH₃', brick, 15)
      )
    }
    examFigure(
      'C2023-河北-18',
      '从五元环酸酐到丁二酸酯和芳香二羧酸衍生物',
      (i) => {
        if (!i)
          return (
            head('分别观察 B 中两个羰基的位置') +
            skeleton(polygon(180, 126, 53, 5, -90)) +
            species(180, 73, 'O', ink, 16) +
            rep(2, (j) => {
              const dir = j ? 1 : -1
              return (
                bond(180 + dir * 50.4, 110, 180 + dir * 80, 101, 2) +
                species(180 + dir * 91, 97, 'O', ink, 16)
              )
            }) +
            foot(218, 'B → C → D　两步都与甲醇反应', ink, 15) +
            foot(258, '已知 C 的分子式为 C₅H₈O₄', edge)
          )
        if (i === 1)
          return (
            head('先开环得单酯，再把另一端酯化') +
            succinate(180, 108, false) +
            succinate(180, 234, true) +
            t(24, 94, 'C', ink, 16) +
            t(24, 220, 'D', ink, 16) +
            foot(309, 'D 的名称为丁二酸二甲酯', edge)
          )
        if (i === 2)
          return (
            head('从目标酸的两个羧基反推 G 的甲酯') +
            dhta(180, 125) +
            t(180, 217, '2 个酯基　水解', brick, 15) +
            t(180, 254, '2 个酚羟基　与碱成盐', teal, 15) +
            foot(299, '每摩尔 G 共消耗 4 mol NaOH', edge)
          )
        return (
          head('G 与足量 NaOH 反应，检查离子电荷') +
          dhta(180, 121, true) +
          t(180, 197, 'H 的有机阴离子', ink, 15) +
          foot(237, '另有 4 个 Na⁺，溶液中总电荷守恒', edge) +
          foot(278, '还生成 2 份甲醇和 2 份水', edge)
        )
      },
      [
        [
          '数两个羰基碳有几个已酯化',
          '环状酸酐 B 与一分子甲醇反应后开环，C 的一端为甲酯，另一端仍为羧基。再与甲醇酯化得到丁二酸二甲酯，两端相同。',
        ],
        [
          '注意酚羟基也消耗碱',
          'G 已芳构化，两个羟基直接连接苯环。除了两处酯基的碱性水解，两个酚羟基也各消耗一份碱。',
        ],
        [
          '核对生成物和系数',
          String.raw`足量碱作用下，两处生成羧酸盐，两处生成酚盐。每摩尔 G 消耗 $4\,\mathrm{mol}$ 的 $\ce{NaOH}$，生成 $2\,\mathrm{mol}$ 甲醇和 $2\,\mathrm{mol}$ 水。最后酸化才得到 DHTA。`,
        ],
      ],
      328
    )
  }

  {
    function nitroaniline(x, y, b = false, c = false) {
      const d = (31 * Math.sqrt(3)) / 2
      return g(
        x,
        y,
        benz(0, 0, 31) +
          bond(d, -15.5, 2 * d, -31, 1, b ? brick : ink) +
          left(2 * d + 1, -28, b ? 'NHCH₃' : 'Cl', b ? brick : ink, 14) +
          bond(d, 15.5, 2 * d, 31, 1, c ? teal : ink) +
          left(2 * d + 1, 38, c ? 'NH₂' : 'NO₂', c ? teal : ink, 14) +
          bond(-d, 15.5, -2 * d, 31) +
          right(-2 * d - 1, 38, 'O₂N', ink, 14)
      )
    }
    function glutaricRing(x, y, mark) {
      const R = 41,
        d = (Math.sqrt(3) * R) / 2,
        c = mark ? brick : ink
      return g(
        x,
        y,
        ring(0, 0, R, [], ink, ink, 0) +
          species(R, 0, 'O', ink, 15) +
          rep(2, (j) => {
            const dir = j ? 1 : -1
            return (
              bond(R / 2, dir * d, 36, dir * 61, 2, c) +
              species(42, dir * 70, 'O', c, 15) +
              (mark ? species(R / 2, dir * d, 'C', c, 14) : '')
            )
          })
      )
    }
    examFigure(
      'C2023-浙江（1月）-21',
      '芳环取代变化、环状酸酐和氢谱对称性',
      (i) => {
        if (!i)
          return (
            head('分别追踪芳环和含氧六元环') +
            nitroaniline(127, 98) +
            t(35, 102, 'A', ink, 16) +
            glutaricRing(127, 244, false) +
            t(35, 250, 'E', ink, 16) +
            left(195, 253, '由 D 转化得到', edge, 14) +
            left(195, 285, 'D 含 3 个碳', edge, 14)
          )
        if (i === 1)
          return (
            head('先看原来连氯的碳，再看相邻的硝基') +
            nitroaniline(159, 108, true) +
            t(44, 114, 'B', ink, 16) +
            nitroaniline(159, 221, true, true) +
            t(44, 227, 'C', ink, 16) +
            foot(298, 'B 到 C 是硝基还原成氨基', edge)
          )
        if (i === 2)
          return (
            head('E 的六元环由几个碳和几个氧组成？') +
            glutaricRing(144, 117, true) +
            left(226, 94, '2 个羰基碳', brick, 14) +
            left(226, 129, '3 个亚甲基', ink, 14) +
            left(226, 164, '1 个环内氧', ink, 14) +
            foot(224, '补回一分子水，打开酸酐环', edge) +
            t(180, 264, 'HOOC—CH₂—CH₂—CH₂—COOH', ink, 16) +
            foot(307, '比较 D，需在碳链两端各增加 1 个碳', edge)
          )
        return (
          head('第 6 问　举例检查氢的化学环境') +
          benz(180, 155, 51) +
          [1, 3, 5].map((j) => species(...xy(180, 155, 51, -90 + j * 60), 'N', ink, 16)).join('') +
          bond(180, 104, 180, 78) +
          left(174, 69, 'OC(＝O)CH₃', brick, 16) +
          rep(2, (j) => {
            const s = 2 * j - 1
            return (
              bond(180 + s * 44.17, 180.5, 180 + s * 77, 199.5, 1, teal) +
              species(180 + s * 97, 207, j ? 'CH₃' : 'H₃C', teal, 16)
            )
          }) +
          foot(260, '两个绿色甲基等效，红色甲基单列', edge) +
          foot(301, '共 2 组氢，不含氮氢键')
        )
      },
      [
        [
          '比较两个步骤的反应类型',
          'A 到 B 时，原来连氯的环碳转而与氮相连，属于取代。B 到 C 时，与这个位置相邻的硝基变成氨基，属于还原。',
        ],
        [
          '逆推关环前的碳数',
          'E 是六元环酸酐，环中有一个氧，因此碳链含五个碳。开环得戊二酸，两个羧基之间的三个亚甲基与 D 的三碳链对应。两端新增的羧基碳可由题给的两个氰基碳提供。',
        ],
        [
          '用对称性筛选一个异构体',
          String.raw`C 的分子式为 $\ce{C7H9N3O2}$。图中六元环含三个氮，没有氮氢键。环上的两个甲基等效，另有一个乙酰基的甲基，氢谱两组峰的积分面积比为 $6:3$。`,
        ],
      ],
      340
    )
  }

  {
    function paraHydroxybenzaldehyde(x, y, side, upper, focus = false) {
      const c = focus ? teal : ink
      return g(
        x,
        y,
        benz(0, 0, 30, 0) +
          bond(-30, 0, -58, 0) +
          right(-60, 5, upper, ink, 15) +
          bond(30, 0, 54, 0, 1, c) +
          (focus
            ? species(63, 0, 'O', c, 15) + bond(72, 0, 101, 0, 1, c) + left(103, 5, side, c, 15)
            : left(56, 5, side, c, 15))
      )
    }
    examFigure(
      'C2023-浙江（6月）-21',
      '依托比利路线中芳环两侧官能团的变化',
      (i) => {
        if (!i)
          return (
            head('对照 B、D 中同一苯环的两端') +
            paraHydroxybenzaldehyde(155, 93, 'OH', 'OHC') +
            paraHydroxybenzaldehyde(117, 190, 'OCH₂CH₂N(CH₃)₂', 'OHC') +
            t(35, 99, 'B', ink, 16) +
            t(13, 196, 'D', ink, 16) +
            foot(255, '另一种原料 C 的分子式为 C₄H₁₀ClN', edge)
          )
        if (i === 1)
          return (
            head('原来与芳环相连的氧保留在醚键中') +
            paraHydroxybenzaldehyde(106, 102, 'CH₂CH₂N(CH₃)₂', 'OHC', true) +
            dash(192, 84, 192, 120, brick, 1.9) +
            arrow(240, 133, 219, 174, brick, 1.75) +
            t(180, 199, 'ClCH₂CH₂N(CH₃)₂', brick, 17) +
            foot(245, '虚线右侧补回 Cl，即原料 C', edge)
          )
        if (i === 2)
          return (
            head('D 中的醛基如何变成肟？') +
            t(180, 74, 'Ar—CHO ＋ H₂N—OH', ink, 16) +
            arrow(180, 91, 180, 143, edge, 1.7) +
            left(199, 123, '脱水', edge, 14) +
            t(180, 174, 'Ar—CH＝N—OH ＋ H₂O', brick, 16) +
            foot(213, 'E 的分子式为 C₁₁H₁₆N₂O₂', edge) +
            foot(252, 'Ar 表示保留原来醚侧链的芳基', edge)
          )
        return (
          head('还原时，同时考虑氨基和水中的氢') +
          t(180, 65, 'E　Ar—CH＝N—OH', ink, 16) +
          arrow(180, 88, 180, 148, teal, 1.8) +
          left(201, 123, '＋ 2 H₂', teal, 16) +
          t(180, 174, 'F　Ar—CH₂—NH₂　＋　H₂O', ink, 16) +
          foot(222, '主产物比 E 多 2 个氢，水中还有 2 个氢') +
          foot(258, '故每摩尔 E 需 2 mol H₂', edge)
        )
      },
      [
        [
          '按氧的位置断开醚侧链',
          String.raw`B 含有酚羟基和醛基。对照 D，保留原来的酚氧原子，断开它与乙基链段之间的新键，在断口补回氯，得 C 为 $\ce{ClCH2CH2N(CH3)2}$。`,
        ],
        [
          '由醛基与羟胺的反应推出 E',
          String.raw`D 的醛基与羟胺缩合，脱去一分子水，形成 $\ce{-CH=N-OH}$。把含醚键的芳基记为 $\ce{Ar}$，后续还原也不改变这个部分。`,
        ],
        [
          '用氢、氧守恒配平',
          String.raw`E 还原后，主产物 F 中的侧链是 $\ce{-CH2NH2}$。E 中多出的一个氧还要生成一分子水，故共需补四个氢原子，即 $\ce{E + 2H2 -> F + H2O}$。`,
        ],
      ],
      283
    )
  }

  {
    function cinnamate(x, y, trans) {
      const c = trans ? teal : brick
      return g(
        x,
        y,
        species(-31, 0, 'C', ink, 15) +
          species(31, 0, 'C', ink, 15) +
          bond(-21, 0, 21, 0, 2) +
          rep(2, (j) => {
            const dir = 2 * j - 1,
              top = j && trans ? 1 : -1
            return (
              bond(39 * dir, 6 * top, 66 * dir, 26 * top, 1, c) +
              bond(39 * dir, -6 * top, 66 * dir, -26 * top) +
              species(75 * dir, -33 * top, 'H', ink, 15) +
              (j ? left(68, 32 * top + 6, 'COOC₂H₅', c, 14) : right(-68, 32 * top + 6, 'C₆H₅', c, 14))
            )
          })
      )
    }
    examFigure(
      'C2023-海南-18',
      '福莫卡因路线中芳环侧链的双键和酯基',
      (i) => {
        if (!i)
          return (
            head('由 B 的碳链推断 A 的含氧官能团') +
            benz(75, 108, 36, 0) +
            bond(111, 108, 139, 108) +
            left(141, 114, 'CH＝CHCOOC₂H₅', ink, 16) +
            t(180, 181, 'A　C₇H₆O', ink, 15) +
            t(180, 218, '另一种原料　CH₃COOC₂H₅', ink, 15) +
            foot(273, 'B 中双键两端分别连着哪些基团？', edge)
          )
        if (i === 1)
          return (
            head('逆推新双键两端各来自哪种原料') +
            benz(76, 105, 32, 0) +
            bond(108, 105, 137, 105) +
            left(139, 110, 'CHO', brick, 15) +
            t(196, 110, '＋', ink, 15) +
            left(214, 110, 'CH₃COOC₂H₅', teal, 15) +
            arrow(180, 137, 180, 176, gray, 1.7) +
            left(197, 161, '脱水', edge, 14) +
            t(180, 210, 'C₆H₅CH＝CHCOOC₂H₅', ink, 16) +
            foot(270, 'A 的分子式和官能团与苯甲醛相符', edge)
          )
        if (i === 2)
          return (
            head('比较苯基和酯基在双键两侧的位置') +
            cinnamate(158, 100, false) +
            left(20, 105, '顺', brick, 15) +
            cinnamate(158, 217, true) +
            left(20, 222, '反', teal, 15) +
            foot(290, '较大的基团分居两侧，反式构型较稳定', edge)
          )
        return (
          head('B 到 C　两个部位都要比较') +
          t(180, 66, 'C₆H₅CH＝CHCOOC₂H₅', ink, 16) +
          rep(2, (j) => {
            const x = 103 + j * 154
            return arrow(x, 91, x, 159, teal, 1.8) + t(x + (j ? 35 : -34), 127, j ? '还原' : '加氢', teal, 14)
          }) +
          t(180, 191, 'C₆H₅CH₂CH₂CH₂OH', ink, 16) +
          foot(237, '烯键变为单键，酯端变为醇羟基', edge) +
          foot(278, '该步属于还原反应', edge)
        )
      },
      [
        [
          '沿双键逆推醛',
          String.raw`B 含有碳碳双键和酯基。保留乙酸乙酯中的酯基，并把靠苯环的烯碳还原为原来的醛基碳。A 是苯甲醛 $\ce{C6H5CHO}$。`,
        ],
        [
          '以两个氢为参照判顺反',
          '两个烯碳上各有一个氢。两个氢在同侧是顺式，在异侧是反式。反式中，苯基和酯基也在两侧，空间排斥较小，故较稳定。',
        ],
        [
          '同时追踪烯键与羰基',
          'B 到 C 后烯键加氢，酯基中的羰基碳变成伯醇中与羟基相连的碳。综合两个变化，属于还原反应。图中省略其他产物。',
        ],
      ],
      314
    )
  }

  {
    function bicyclicDione(x, y, mode) {
      const R = 35,
        d = (R * Math.sqrt(3)) / 2
      return g(
        x,
        y,
        ring(0, 0, R, [4]) +
          bond(-d, R / 2, -2 * d, R) +
          rep(2, (j) => {
            const s = j ? 1 : -1,
              c = mode ? (j === mode - 1 ? brick : teal) : ink
            if (!mode)
              return (
                bond(d, (s * R) / 2, 2 * d, s * R) +
                bond(2 * d, s * R, 2 * d, s * 58, 2) +
                species(2 * d, s * 68, 'O', ink, 15) +
                bond(2 * d, s * R, 3 * d, (s * R) / 2)
              )
            const a = d + 33
            return (
              bond(d, (s * R) / 2, a, s * 28) +
              bond(a, s * 28, a + 22, 0, j === mode - 1 ? 2 : 1, c) +
              (j === mode - 1
                ? bond(a, s * 28, a + 11, s * 59, 1, c)
                : bond(a, s * 28, a + 9, s * 52, 2, c) + species(a + 13, s * 62, 'O', c, 15))
            )
          })
      )
    }
    examFigure(
      'C2023-湖北-17',
      '从支链醇、二烯到含两个乙酰基的 H',
      (i) => {
        if (!i)
          return (
            head('H 中两处乙酰基的相对位置') +
            bicyclicDione(162, 130, 0) +
            foot(243, '考虑分子内缩合时，哪一端能提供氢？', edge) +
            foot(278, '比较已知产物 Ⅰ 和另一种产物 J', edge)
          )
        if (i === 1)
          return (
            head('第 2 问　先找 9 个等效的氢') +
            species(142, 138, 'C', ink, 16) +
            rep(3, (j) => {
              const a = j * 90 + 90
              return (
                link(142, 138, ...xy(142, 138, 66, a), 1, teal, 10, j === 1 ? 19 : 10) +
                species(...xy(142, 138, 66, a), j === 1 ? 'H₃C' : 'CH₃', teal, 16)
              )
            }) +
            bond(152, 138, 204, 138) +
            species(221, 138, 'CH₂', brick, 16) +
            bond(240, 138, 271, 138) +
            species(289, 138, 'OH', ink, 16) +
            foot(256, '三个甲基完全等效，峰面积比 9∶2∶1', edge)
          )
        if (i === 2)
          return (
            head('E 氧化断裂与 F 脱水是两条思路') +
            t(180, 66, 'E　CH₃CH＝C(CH₃)₂', ink, 16) +
            arrow(180, 81, 180, 118, teal, 1.7) +
            left(197, 102, '氧化断裂', teal, 14) +
            t(180, 146, 'CH₃COOH ＋ CH₃COCH₃', ink, 16) +
            dash(27, 172, 333, 172, gray, 1.3) +
            t(180, 201, 'F　CH₃CH(OH)C(OH)(CH₃)₂', ink, 15) +
            arrow(180, 216, 180, 252, brick, 1.7) +
            left(197, 239, '脱去 2 H₂O', brick, 14) +
            t(180, 278, 'G　CH₂＝CH—C(CH₃)＝CH₂', ink, 16)
          )
        return (
          head('相反的缩合方向给出两个五元环产物') +
          bicyclicDione(75, 126, 1) +
          bicyclicDione(250, 126, 2) +
          t(91, 220, 'I　主要产物', ink, 14) +
          t(263, 220, 'J　另一产物', ink, 14) +
          foot(255, '红色为连着甲基的烯碳，绿色为保留的羰基', edge) +
          foot(285, '改变提供氢的一端，上下两个位置互换', edge)
        )
      },
      [
        [
          '按碳骨架分组计数',
          String.raw`戊醇的三种碳架分别可画出 $3$、$4$、$1$ 种醇。除去 D 后有 $7$ 种。峰面积比 $9:2:1$ 指向三个等效甲基，再接一个 $\ce{-CH2OH}$。`,
        ],
        [
          '抓住烯键两端和羟基邻碳',
          'E 的双键被强氧化剂断开。带一个氢的一端生成乙酸，连两个甲基的一端生成丙酮。F 的两个羟基分别与外侧邻碳上的氢消去两分子水，形成共轭二烯 G。',
        ],
        [
          '由另一端的甲基参与缩合',
          'H 的两个乙酰基都能提供 α-H。换一端提供氢，原来被保留的羰基与转变为烯碳的位置互换。两条反应相互竞争，降低目标产物对应的原料利用率，也增加了分离难度。',
        ],
      ],
      306
    )
  }

  {
    function methoxyBenzyne(x, y, mode = 0) {
      const R = 34,
        d = (Math.sqrt(3) * R) / 2
      return g(
        x,
        y,
        (mode === 2 ? ring(0, 0, R, [3, 5]) : benz(0, 0, R)) +
          bond(-d, -17, -2 * d, -34) +
          right(-2 * d - 1, -30, 'H₃CO', ink, 15) +
          (mode === 2
            ? bond(d, 17, d, -17, 1, brick) +
              bond(d - 5, 14, d - 5, -14, 1, brick) +
              bond(d + 5, 14, d + 5, -14, 1, brick)
            : bond(d, 17, 2 * d, 34) +
              left(2 * d + 2, 40, mode ? 'O—Ts' : 'OH', ink, 15) +
              bond(d, -17, 2 * d, -34) +
              left(2 * d + 2, -30, 'Br', ink, 15))
      )
    }
    function directedToluene(x, y, sulfonate, ortho) {
      return g(
        x,
        y,
        benz(0, 0, 25) +
          bond(0, -25, 0, -44) +
          species(0, -55, 'CH₃', ink, 15) +
          (sulfonate ? bond(0, 25, 0, 44, 1, teal) + species(10, 55, 'SO₃H', teal, 14) : '') +
          (ortho ? bond(21.65, -12.5, 39, -22, 1, brick) + left(40, -17, 'Br', brick, 14) : '')
      )
    }
    examFigure(
      'C2023-湖南-18',
      '含氧稠环路线中的消去、成环和甲苯的取代位置',
      (i) => {
        if (!i)
          return (
            head('对照 A 和 F 的芳环取代位置') +
            benz(91, 101, 30) +
            bond(65, 86, 48, 76) +
            right(47, 80, 'H₃CO', ink, 14) +
            bond(117, 116, 138, 128) +
            left(139, 135, 'OH', ink, 15) +
            methoxyBenzyne(238, 101, 1) +
            t(91, 183, 'A', ink, 16) +
            t(238, 183, 'F 的局部', ink, 15) +
            foot(240, 'Ts 代表对甲苯磺酰基', edge)
          )
        if (i === 1)
          return (
            head('F 消去后形成活泼中间体') +
            methoxyBenzyne(163, 127, 2) +
            arrow(275, 127, 211, 127, brick, 1.75) +
            t(286, 108, '新键', brick, 14) +
            foot(212, '相邻两个取代基离去，形成苯炔结构', edge) +
            foot(253, 'B 应保留酚羟基，在其邻位引入 Br', edge)
          )
        if (i === 2)
          return (
            head('再对照呋喃的四碳片段') +
            skeleton(polygon(60, 132, 37, 5), [1, 3]) +
            species(60, 95, 'O', ink, 15) +
            arrow(107, 132, 148, 132, teal, 1.7) +
            benz(224, 132, 33) +
            chain([
              [195.42, 115.5],
              [177, 105],
            ]) +
            right(175, 109, 'H₃CO', ink, 14) +
            chain(
              [
                [252.58, 115.5],
                [281.16, 99],
                [309.74, 115.5],
                [309.74, 148.5],
                [281.16, 165],
                [252.58, 148.5],
              ],
              [2],
              teal,
              brick
            ) +
            bond(281.16, 99, 281.16, 165, 1, teal) +
            species(281.16, 132, 'O', teal, 15) +
            foot(213, '加成后，氧把两个碳连接成桥', edge) +
            foot(251, 'G 中仍有碳碳双键，也含醚键', edge)
          )
        return (
          head('末问　先用磺酸基暂时占据甲基的对位') +
          directedToluene(47, 122, true, false) +
          directedToluene(163, 122, true, true) +
          directedToluene(281, 122, false, true) +
          arrow(82, 122, 124, 122, teal, 1.8) +
          arrow(217, 122, 244, 122, teal, 1.8) +
          t(49, 224, '先磺化', ink, 14) +
          t(169, 224, '再溴代', brick, 14) +
          t(288, 224, '脱磺酸基', ink, 14) +
          foot(267, '溴最终留在甲基邻位', edge)
        )
      },
      [
        [
          '消去发生在相邻的芳环碳上',
          'F 中溴与连氧的取代基相邻。消去后出现题给的苯炔中间体，甲氧基保留。向前对照 B，其酚羟基和溴也应相邻。',
        ],
        [
          '找加成后保留的键',
          '苯炔中间体与呋喃发生环加成。图中绿色标出呋喃参与构成的桥环，红色是保留的烯键。呋喃中的氧仍连接两个碳，属于醚键。',
        ],
        [
          '用暂时引入的取代基控制位置',
          '参照 C 到 D，先把磺酸基引到甲基对位。再取代时，甲基的两个邻位等效，可减少对位溴代产物。最后脱去磺酸基，留下邻溴甲苯。',
        ],
      ],
      289
    )
  }

  {
    function lactam(x, y, stage) {
      const R = 30,
        p = polygon(0, 0, R, 5, 90),
        pre = stage < 2
      return g(
        x,
        y,
        skeleton(p, pre ? [] : [1]) +
          species(0, 30, 'N', ink, 15) +
          bond(0, 39, 0, 52) +
          species(0, 63, pre ? 'H' : 'Boc', ink, 15) +
          (pre ? bond(...p[1], -48, 16, 2) + species(-57, 20, 'O', ink, 15) : '') +
          bond(...p[4], 48, 16, 1, stage === 3 ? teal : ink) +
          left(49, 24, ['COOH', 'COOC₂H₅', 'COOC₂H₅', 'CONH₂'][stage], stage === 3 ? teal : ink, 14)
      )
    }
    examFigure(
      'C2023-福建-14',
      '沙格列汀中间体中环内氮和环外羰基的位置',
      (i) => {
        if (!i)
          return (
            head('比较 A、B 的五元环和羰基侧链') +
            lactam(135, 69, 0) +
            t(43, 75, 'A', ink, 16) +
            lactam(135, 191, 1) +
            t(43, 197, 'B', ink, 16) +
            foot(301, '分开看环内和环外两处含氧结构', edge)
          )
        if (i === 1)
          return (
            head('比较羧酸和酯的结构差别') +
            rep(2, (j) => {
              const y = 111 + j * 100
              return (
                t(37, y + 5, j ? 'B' : 'A', ink, 15) +
                species(97, y, 'R', ink, 16) +
                link(97, y, 160, y, 1, ink, 10, 10) +
                species(160, y, 'C', ink, 16) +
                link(160, y, 160, y - 45, 2, ink, 10, 10) +
                species(160, y - 45, 'O', ink, 16) +
                bond(170, y, 212, y, 1, teal) +
                left(216, y + 5, j ? 'OC₂H₅' : 'OH', teal, 16)
              )
            }) +
            foot(263, '环上酰胺结构不变，侧链羧基酯化', edge) +
            foot(300, 'A 中的羧基有利于溶解，A 比 B 易溶于水', edge)
          )
        if (i === 2)
          return (
            head('为什么三乙胺可以结合氯化氢？') +
            species(164, 153, 'N', ink, 17) +
            rep(3, (j) => {
              const a = 90 + 120 * j
              return (
                link(164, 153, ...xy(164, 153, 85, a), 1, ink, 12, j ? 22 : 10) +
                species(...xy(164, 153, 85, a), j === 1 ? 'H₅C₂' : 'C₂H₅', ink, 15)
              )
            }) +
            dot(159, 135, 2.75, brick) +
            dot(169, 135, 2.75, brick) +
            arrow(164, 118, 164, 83, brick, 1.8) +
            species(164, 66, 'H⁺', brick, 16) +
            left(186, 91, '接受质子', brick, 14) +
            foot(288, '氮上的一对孤电子可形成配位键', edge)
          )
        return (
          head('对照 E、F 中环外酯基的变化') +
          lactam(142, 66, 2) +
          t(43, 72, 'E', ink, 16) +
          lactam(142, 192, 3) +
          t(43, 198, 'F', ink, 16) +
          foot(301, 'Boc 留在氮上，乙酯变为酰胺', edge)
        )
      },
      [
        [
          '区分两处羰基',
          String.raw`A 的环内羰基碳与氮相连，有酰胺结构。环外的 $\ce{-COOH}$ 在 B 中变为 $\ce{-COOC2H5}$，属于酯化。羧基可与水形成氢键并发生电离，有利于溶解。`,
        ],
        [
          '用孤电子对解释碱性',
          String.raw`三乙胺中，氮原子与三个乙基相连，还有一对孤电子。它可接受 $\ce{H+}$，与氯化氢反应生成三乙胺盐酸盐。图示只表示连接关系。`,
        ],
        [
          '从环外的酰基追踪末步',
          String.raw`E 与甲酰胺反应，环外的乙氧基换成氨基，生成酰胺 F。核对另一产物，乙氧基转入甲酸乙酯 $\ce{HCOOC2H5}$。氮上的 Boc 和环内的双键均保留。`,
        ],
      ],
      324
    )
  }

  {
    function gallate(x, y, stage, small = false) {
      const R = small ? 25 : 35,
        d = (R * Math.sqrt(3)) / 2,
        a = stage ? teal : ink,
        h = stage > 1 ? brick : ink
      const label = stage < 3 ? 'COOCH₃' : stage === 3 ? 'CH₂OH' : 'CHO'
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(0, -R, 0, -R - 22, 1, a) +
          left(-6, -R - 28, stage ? 'OCH₃' : 'OH', a, 15) +
          rep(2, (j) => {
            const dir = j ? 1 : -1
            return (
              bond(dir * d, -R / 2, dir * (d + 19), -R / 2 - 11, 1, h) +
              (j
                ? left(d + 21, -R / 2 - 8, stage > 1 ? 'OBn' : 'OH', h, 14)
                : right(-d - 21, -R / 2 - 8, stage > 1 ? 'BnO' : 'HO', h, 14))
            )
          }) +
          bond(0, R, 0, R + 20) +
          left(-6, R + 36, label, stage > 2 ? brick : ink, 15)
      )
    }
    examFigure(
      'C2023-辽宁-19',
      '三个酚羟基与酯基在加兰他敏中间体中的位置',
      (i) => {
        if (i < 3)
          return (
            head(
              ['A　比较三个酚羟基与酯基的位置', 'B　先找发生甲基化的羟基', 'C　再看另外两个羟基的保护方式'][i]
            ) +
            gallate(180, 128, i) +
            (i === 2 ? foot(240, 'Bn 表示苄基　—CH₂C₆H₅', brick) : '') +
            foot(
              279,
              ['从 C 反查 B 中哪个羟基先发生反应', '变为甲氧基的羟基处在酯基对位', '两个酚羟基都转化为苄醚'][
                i
              ],
              edge
            )
          )
        return (
          head('D 到 E　只改变与苯环相连的醇端') +
          gallate(91, 124, 3, true) +
          gallate(263, 124, 4, true) +
          t(91, 228, 'D　伯醇', ink, 15) +
          t(263, 228, 'E　醛', ink, 15) +
          arrow(147, 173, 235, 173, brick, 1.85) +
          foot(281, '醛基再与伯胺缩合，形成 C＝N 键', edge)
        )
      },
      [
        [
          '由 C 倒查先反应的位置',
          'A 中有三个酚羟基。把酯基画在苯环的下方，C 上方的甲氧基来自第一次反应。因此与碘代烷反应活性较高的羟基在酯基对位。',
        ],
        [
          '区分甲醚与苄醚',
          'B 中余下两个酚羟基都位于酯基间位。它们与题给苄基试剂反应，形成两个苄醚，使这两处羟基受到保护。',
        ],
        [
          '看后续发生变化的侧链',
          String.raw`C 中的酯基经还原变为 D 的 $\ce{-CH2OH}$。D 再经氧化成为醛 E。根据已知反应，E 的醛基与 F 的氨基缩合，失去水，形成碳氮双键。`,
        ],
      ],
      304
    )
  }

  {
    function triphenylamine(x, y, formyl = false) {
      return g(
        x,
        y,
        species(0, 0, 'N', ink, 17) +
          rep(3, (j) => {
            const dir = 90 + 120 * j
            return (
              link(0, 0, ...xy(0, 0, 32, dir), 1, ink, 11, 0) +
              benz(...xy(0, 0, 62, dir), 30, dir) +
              (formyl && j
                ? bond(...xy(0, 0, 92, dir), ...xy(0, 0, 117, dir), 1, brick) +
                  (j === 1 ? right(-103, -56, 'OHC', brick, 15) : left(103, -56, 'CHO', brick, 15))
                : '')
            )
          })
      )
    }
    function pyranJ(x, y, c = brick) {
      const d = 32 * Math.sin(Math.PI / 3)
      return g(
        x,
        y,
        ring(0, 0, 32, [1, 4]) +
          species(0, 32, 'O', ink, 15) +
          bond(-d, 16, -2 * d, 32) +
          bond(d, 16, 2 * d, 32) +
          bond(2 * d, 32, 2 * d + 22, 16) +
          bond(2 * d, 32, 2 * d + 23, 44) +
          bond(2 * d, 32, 2 * d, 59) +
          bond(0, -32, 0, -62, 2) +
          rep(2, (j) => {
            const dir = 2 * j - 1
            return (
              bond(0, -62, dir * 24, -76) + (j ? left(26, -74, 'CN', c, 15) : right(-26, -74, 'NC', c, 15))
            )
          })
      )
    }
    examFigure(
      'C2023-重庆-18',
      '发光材料 M 的分子式与三苯胺、J 的结构关系',
      (i) => {
        if (!i)
          return (
            head('末问所给的两种有机原料') +
            triphenylamine(91, 122) +
            pyranJ(254, 142, ink) +
            t(92, 249, 'N　三苯胺', ink, 14) +
            t(263, 249, 'J', ink, 15) +
            foot(294, 'M 的分子式为 C₄₆H₃₉N₅O₂', edge)
          )
        if (i === 1)
          return (
            head('从 5 个氮原子中找出 J 的贡献') +
            pyranJ(175, 146) +
            t(180, 243, '三苯胺含 1 个氮，每个 J 含 2 个氮', ink, 14) +
            foot(281, '(5 − 1) ÷ 2 ＝ 2　　需要 2 份 J', brick, 15)
          )
        if (i === 2)
          return (
            head('每份 J 需要一个醛基参与缩合') +
            triphenylamine(180, 132, true) +
            foot(264, '分别在两个苯环的对位引入醛基', edge) +
            foot(295, '中间体为 C₂₀H₁₅NO₂', ink, 15)
          )
        return (
          head('用碳、氢、氧三种原子再核对一次') +
          rep(3, (j) => t(183 + j * 62, 67, 'CHO'[j], ink, 16)) +
          rep(4, (j) => {
            const y = 106 + j * 42
            return (
              left(28, y, ['二醛', '2 份 J', '减去 2 份水', 'M'][j], j === 3 ? teal : ink, 14) +
              rep(3, (k) =>
                t(
                  183 + k * 62,
                  y,
                  [
                    [20, 15, 2],
                    [26, 28, 2],
                    [0, '−4', '−2'],
                    [46, 39, 2],
                  ][j][k] + '',
                  j === 3 ? teal : ink,
                  16
                )
              )
            )
          }) +
          l(25, 206, 335, 206, gray, 1.3) +
          foot(290, '两次缩合，共失去 2 个水分子', edge)
        )
      },
      [
        [
          '先用氮原子数定比例',
          'J 的两个氰基各有一个氮。按题给缩合规律，产物保留三苯胺和 J 的氮。M 中五个氮除去三苯胺的一个，另四个需由两份 J 提供。',
        ],
        [
          '沿对位甲酰化规律定位',
          String.raw`依据信息，在与中心氮相连的芳环上，甲酰基引入对位。选两个苯环各引入一个 $\ce{-CHO}$，给两份 J 各提供一个缩合位置。`,
        ],
        [
          '核对是否恰好两次脱水',
          String.raw`J 的分子式为 $\ce{C13H14N2O}$。一分子二醛与两分子 J 缩合，合计失去两分子水。所得 $\ce{C46H39N5O2}$ 与题给 M 一致。`,
        ],
      ],
      316
    )
  }

  {
    function diesterRow(x, y, cut) {
      const c = cut ? brick : ink,
        h = cut ? teal : ink
      return g(
        x,
        y,
        benz(0, 0, 23, 0) +
          benz(153, 0, 23, 0) +
          rep(2, (j) => {
            const dir = 2 * j - 1,
              u = 47 * dir,
              v = 153 + 47 * dir
            return (
              bond(23 * dir, 0, u, 0, 1, c) +
              bond(u, 0, u, -24, 2, c) +
              species(u, -34, 'O', c, 15) +
              bond(153 + 23 * dir, 0, v, 0, 1, h) +
              species(v, 0, 'CH', h, 14) +
              bond(v, 10, v, 31, 1, h) +
              species(v, 41, 'CH₃', h, 14)
            )
          }) +
          bond(-47, 0, -82, 0) +
          bond(47, 0, 74, 0) +
          species(74, 0, 'O', h, 15) +
          bond(82, 0, 93, 0, 1, h) +
          bond(213, 0, 247, 0, 1, h) +
          species(225, 0, 'O', h, 15) +
          rep(2, (j) => {
            const a = j ? 236 : -66,
              b = j ? -6 : 6
            return (
              l(a + b, -51, a, -51, edge, 1.6) + l(a, -51, a, 55, edge, 1.6) + l(a, 55, a + b, 55, edge, 1.6)
            )
          }) +
          t(242, 67, 'n', ink, 14) +
          (cut ? rep(2, (j) => dash(60 - 117 * j, -15, 60 - 117 * j, 15, brick, 1.7)) : '')
      )
    }
    function paraDialcohol(x, y, mode) {
      const c = mode === 2 ? teal : mode ? brick : ink
      return g(
        x,
        y,
        benz(0, 0, 31, 0) +
          rep(2, (j) => {
            const dir = j ? 1 : -1
            return (
              bond(31 * dir, 0, 62 * dir, 0, 1, c) +
              (mode === 2
                ? species(72 * dir, 0, 'CH', c, 15) +
                  bond(72 * dir, 11, 72 * dir, 30, 1, c) +
                  species(72 * dir, 41, 'CH₃', c, 14) +
                  bond(85 * dir, 0, 105 * dir, 0, 1, c) +
                  (j ? left(107, 5, 'OH', c, 15) : right(-107, 5, 'HO', c, 15))
                : j
                  ? left(65, 5, mode ? 'COOH' : 'CHO', c, 15)
                  : right(-65, 5, mode ? 'HOOC' : 'OHC', c, 15))
            )
          })
      )
    }
    examFigure(
      'C2024-上海-9',
      '瑞格列奈路线中的醛、醇与末问聚酯的重复单元',
      (i) => {
        if (i < 2)
          return (
            head(i ? '按水解的方向，在酯基内找断键处' : '聚酯的重复单元') +
            diesterRow(97, 110, i) +
            (i
              ? t(180, 217, '羰基碳补 —OH，单键氧补 H', ink, 15) +
                foot(267, '羰基所在片段给出二酸，另一片段给出二醇', edge)
              : t(180, 203, '两种有机原料', edge, 14) +
                paraDialcohol(136, 253, 0) +
                t(295, 258, 'CH₃MgBr', ink, 15))
          )
        if (i === 2)
          return (
            head('两个单体都可以从对苯二甲醛得到') +
            paraDialcohol(180, 84, 1) +
            t(180, 142, '两个醛基都氧化', brick, 14) +
            paraDialcohol(180, 205, 2) +
            t(180, 284, '两个醛基都与甲基加成，再水解', teal, 14)
          )
        return (
          head('回到 C → D，连羟基的碳变成羰基碳') +
          rep(2, (j) => {
            const y = 112 + j * 122,
              c = j ? brick : teal
            return (
              t(43, y + 5, j ? 'D' : 'C', ink, 16) +
              benz(115, y, 29) +
              bond(140.1, y + 14.5, 164, y + 28) +
              left(168, y + 35, 'F', ink, 15) +
              chain([
                [140.1, y - 14.5],
                [173, y - 33.5],
                [206, y - 14.5],
                [239, y - 33.5],
                [272, y - 14.5],
              ]) +
              bond(239, y - 33.5, 239, y - 62) +
              bond(173, y - 33.5, 173, y - 55, j ? 2 : 1, c) +
              species(173, y - 66, j ? 'O' : 'OH', c, 15)
            )
          }) +
          foot(294, 'D　C₁₁H₁₃OF，含酮羰基', edge)
        )
      },
      [
        [
          '从酯基找单体的分界',
          String.raw`把相邻链节接起来看，虚线处都是酯基中的酰氧键。按水解的方向，在羰基碳上补 $\ce{-OH}$，在单键氧上补氢，得到对苯二甲酸和一个二元醇。`,
        ],
        [
          '分别改变两个醛基',
          String.raw`对苯二甲醛氧化得到二酸。另一份二醛的两个羰基碳各接一个来自 $\ce{CH3MgBr}$ 的甲基，水解后得到图中二醇。二酸与二醇缩聚，链节两端的键要伸出括号。`,
        ],
        [
          '核对原路线的醛、醇、酮',
          '原路线中 A 的醛基与有机镁试剂加成，水解后得到仲醇 C。C 中与羟基相连的碳仍带一个氢，氧化后成为酮 D。邻位的氟和支链的位置不变。',
        ],
      ],
      311
    )
  }

  {
    function herbicideArene(x, y, mode) {
      const R = 35,
        d = (R * Math.sqrt(3)) / 2,
        c = mode ? teal : ink,
        h = mode ? brick : ink
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(d, -17.5, 2 * d, -35, 1, c) +
          left(2 * d + 2, -31, mode === 1 ? 'COOH' : 'COOCH₃', c, 15) +
          bond(d, 17.5, 2 * d, 35) +
          left(2 * d + 2, 42, 'Cl', ink, 15) +
          bond(-d, 17.5, -2 * d, 35) +
          species(-2 * d - 9, 40, 'F', ink, 15) +
          (mode !== 1
            ? bond(-d, -17.5, -2 * d, -35, 1, h) + right(-2 * d - 2, -31, mode === 2 ? 'H₂N' : 'O₂N', h, 15)
            : '')
      )
    }
    function ketoesterK(x, y, effect) {
      return g(
        x,
        y,
        chain([
          [-87, 0],
          [-48, -23],
          [-9, 0],
          [30, -23],
          [69, 0],
        ]) +
          right(-88, 6, 'F₃C', effect ? brick : ink, 16) +
          left(69, 6, 'OC₂H₅', ink, 16) +
          rep(
            2,
            (j) => bond(-48 + j * 78, -23, -48 + j * 78, -52, 2) + species(-48 + j * 78, -62, 'O', ink, 16)
          ) +
          (effect
            ? rep(2, (j) => {
                const u = -9 + 24 * (j ? 1 : -1)
                return bond(-9, 0, u, 32, 1, teal) + species(u + (j ? 7 : -7), 41, 'H', teal, 15)
              }) +
              dot(-9, 0, 6, paper) +
              species(-9, 0, 'C', ink, 15) +
              arrow(-68, -32, -103, -14, brick, 1.8)
            : species(-9, 0, 'CH₂', teal, 15))
      )
    }
    examFigure(
      'C2024-北京-17',
      '苯嘧磺草胺中间体路线中的芳环和含氟酯',
      (i) => {
        if (!i)
          return (
            head('由 D 向前、向后追踪取代基') +
            herbicideArene(162, 115, 0) +
            t(180, 198, 'D', ink, 16) +
            foot(241, 'A　C₇H₄ClFO₂　　　E　C₈H₇ClFNO₂', edge)
          )
        if (i === 1)
          return (
            head('用芳环上的 Cl 和 F 对准取代位置') +
            herbicideArene(158, 88, 1) +
            herbicideArene(158, 207, 2) +
            t(23, 94, 'A', ink, 16) +
            t(23, 213, 'E', ink, 16) +
            foot(290, 'A 中的羧基成酯，D 中的硝基被还原', edge)
          )
        if (i === 2)
          return (
            head('另一支路　从两种酯找 K 的结构') +
            t(180, 71, 'CF₃COOC₂H₅ ＋ CH₃COOC₂H₅', ink, 16) +
            arrow(180, 88, 180, 125, teal, 1.75) +
            left(200, 115, '脱去乙醇', teal, 14) +
            ketoesterK(180, 218, false) +
            foot(270, 'K 中的亚甲基来自乙酸乙酯的甲基', edge)
          )
        return (
          head('夹在两个羰基之间的氢是 α-H') +
          ketoesterK(180, 131, true) +
          left(41, 67, '吸电子', brick, 14) +
          foot(216, '—CF₃ 有较强的吸电子作用', brick, 15) +
          foot(258, '该处的氢更易以 H⁺ 形式脱去', edge)
        )
      },
      [
        [
          '依次对照酯基和含氮基团',
          String.raw`D 的含氧官能团是硝基和酯基。A 与甲醇酯化，再硝化得到 D。D 中的 $\ce{-NO2}$ 被还原为 $\ce{-NH2}$，氮在苯环上的位置不变。`,
        ],
        [
          '按题给的酯缩合规律拼接',
          String.raw`I 与乙醇生成乙酸乙酯 J。用 $\ce{CF3}$ 代入题给反应的 $R^1$，三氟乙酰基连接到 J 的甲基上。所得 K 的碳原子总数为 6。`,
        ],
        [
          '解释氟对 α-H 的影响',
          String.raw`两个羰基之间的亚甲基碳是 α 碳。氟的电负性大，三氟甲基的吸电子作用使该处的氢更易以 $\ce{H+}$ 形式脱去，α-H 活性增强。`,
        ],
      ],
      311
    )
  }

  {
    function triol(x, y, kind, colored = false, R = 36) {
      const mark = [
        [0, 2, 4],
        [5, 0, 1],
        [0, 1, 3],
      ][kind]
      return g(
        x,
        y,
        benz(0, 0, R) +
          rep(6, (j) => {
            const angle = -90 + 60 * j,
              oh = mark.includes(j)
            const c = !colored ? ink : [teal, brick, blue, plum, blue, brick][j]
            const [u, v] = xy(0, 0, R + 22, angle)
            if (!oh && !colored) return ''
            return (
              bond(...xy(0, 0, R, angle), u, v, 1, c) +
              (j === 0 || j === 3
                ? species(u, v + (j ? 12 : -12), oh ? 'OH' : 'H', c, 15)
                : j < 3
                  ? left(u + 1, v + 5, oh ? 'OH' : 'H', c, 15)
                  : right(u - 1, v + 5, oh ? 'HO' : 'H', c, 15))
            )
          })
      )
    }
    function trione(x, y, ketone) {
      const R = 36,
        d = (R * Math.sqrt(3)) / 2
      return g(
        x,
        y,
        ring(0, 0, R, ketone ? [] : [0], ink, teal) +
          bond(0, -36, 0, -58, ketone ? 2 : 1, teal) +
          species(0, -69, ketone ? 'O' : 'OH', teal, 14) +
          bond(-d, 18, -2 * d, 36) +
          right(-2 * d - 1, 42, 'HO', ink, 14) +
          bond(d, 18, 2 * d, 36, 2) +
          species(2 * d + 9, 42, 'O', ink, 14) +
          chain([
            [d, -18],
            [2 * d, -36],
            [3 * d, -18],
            [4 * d, -36],
            [5 * d, -18],
          ]) +
          bond(2 * d, -36, 2 * d, -58, 2) +
          species(2 * d, -69, 'O', ink, 14) +
          (ketone
            ? bond(d, -18, d - 17, -6, 1, brick) + species(d - 24, -1, 'H', brick, 14)
            : arrow(13, -64, 30, -30, brick, 1.8))
      )
    }
    examFigure(
      'C2024-天津-14',
      '苯三酚的取代位置和天然物 P 的两种结构',
      (i) => {
        if (!i)
          return (
            head('A　苯环的三个羟基间隔分布') +
            triol(180, 129, 0, false, 46) +
            t(180, 232, '1,3,5-苯三酚', ink, 15) +
            foot(270, '若只改变羟基位置，还可以怎样排列？', edge)
          )
        if (i === 1)
          return (
            head('旋转或翻转后重合的结构只算一种') +
            triol(91, 128, 1, false, 30) +
            triol(269, 128, 2, false, 30) +
            t(91, 221, '1,2,3-苯三酚', ink, 14) +
            t(269, 221, '1,2,4-苯三酚', ink, 14) +
            foot(266, '除 A 外，另有这两种位置异构体', edge)
          )
        if (i === 2)
          return (
            head('找出有四组氢峰的异构体') +
            triol(180, 132, 1, true, 46) +
            dash(180, 73, 180, 189, gray, 1.45) +
            foot(248, '1,2,3-苯三酚有左右对称的结构', edge) +
            foot(282, '酚羟基氢分两组，苯环上的氢也分两组')
          )
        return (
          head('P 与 P′　沿同一侧环路比较') +
          trione(133, 111, false) +
          trione(133, 249, true) +
          t(26, 117, 'P', ink, 16) +
          t(26, 255, 'P′', ink, 16) +
          foot(336, '烯醇羟基上的氢转移到邻碳，同时双键移位', edge)
        )
      },
      [
        [
          '按三个羟基之间的间隔分类',
          '沿苯环走一圈，A 的三个间隔分别有一个未取代碳。若两个羟基相邻，剩下的一个可以与它们连成一排，也可以隔开。利用苯环的对称性，只剩图中两种排法。',
        ],
        [
          '用对称性给氢分组',
          '同色氢彼此等效。居中的羟基氢为一组，两侧的羟基氢为一组。苯环上的三个氢也分成一组两个和一组一个，共四组。',
        ],
        [
          '同时追踪氢和双键的位置',
          String.raw`P 中的 $\ce{C=C-OH}$ 变成 P′ 中的 $\ce{CH-C(=O)}$ 片段，二者为互变异构体。P′ 中两个带氢的环上次甲基碳各自沿环的两条路径都等效，因此没有手性碳，错误项为 d。`,
        ],
      ],
      358
    )
  }

  {
    function imidazoleAlcohol(x, y, mode = 0) {
      const R = 33,
        d = (R * Math.sqrt(3)) / 2,
        k = mode ? brick : ink
      const pent = polygon(3 * d + 31, 0, 29, 5, 198)
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(0, -R, 0, -56) +
          species(0, -67, 'CH₃', ink, 14) +
          bond(-d, -R / 2, -2 * d, -R) +
          right(-2 * d - 1, -29, 'H₃C', ink, 14) +
          chain([[d, -R / 2], [2 * d, -R], pent[0]]) +
          bond(2 * d, -R, 2 * d, -57, mode === 1 ? 2 : 1, k) +
          species(2 * d, -68, mode === 1 ? 'O' : 'OH', k, 15) +
          (mode === 2 ? bond(2 * d, -R, 2 * d, -9, 1, teal) + species(2 * d, 3, 'CH₃', teal, 14) : '') +
          skeleton(pent, [1, 4]) +
          species(...pent[1], 'N', ink, 15) +
          species(...pent[3], 'N', ink, 15) +
          bond(pent[3][0], pent[3][1] + 9, pent[3][0], pent[3][1] + 27) +
          species(pent[3][0] + 8, pent[3][1] + 39, 'CPh₃', ink, 14)
      )
    }
    examFigure(
      'C2024-安徽-18',
      '含咪唑环的醇 G 与溶剂中的活泼氢',
      (i) => {
        if (!i)
          return (
            head('G　观察两个环之间的碳') +
            imidazoleAlcohol(130, 123) +
            t(180, 232, 'G → H → I', ink, 16) +
            foot(278, '由 H 得到 I 时引入一个甲基', edge)
          )
        if (i < 3)
          return (
            head(i === 1 ? '从 G 的仲醇氧化到 H' : '由 I 的新甲基验证 H 的羰基位置') +
            imidazoleAlcohol(130, 123, i) +
            (i === 1
              ? t(180, 232, 'H 的羰基两侧都连着碳', brick, 15) + foot(277, '原来的仲醇被氧化成酮', edge)
              : t(180, 232, 'I 中，甲基连在原羰基碳上', teal, 15) + foot(277, '水解后形成叔醇', edge))
          )
        return (
          head('溶剂中的氧、氮是否直接连着氢？') +
          left(30, 88, 'b', ink, 16) +
          right(193, 88, 'CH₃OCH₂CH₂', ink, 16) +
          bond(195, 83, 218, 83) +
          species(228, 83, 'O', brick, 16) +
          bond(238, 83, 268, 83, 1, brick) +
          species(278, 83, 'H', brick, 16) +
          left(30, 177, 'c', ink, 16) +
          ring(191, 172, 37, [], ink, ink, 0) +
          species(154, 172, 'O', ink, 16) +
          species(228, 172, 'N', brick, 16) +
          bond(238, 172, 268, 172, 1, brick) +
          species(278, 172, 'H', brick, 16) +
          t(180, 247, 'RMgX ＋ HY → RH ＋ MgXY', ink, 15) +
          foot(285, 'b、c 中的活泼氢会消耗有机镁试剂', edge)
        )
      },
      [
        [
          '按氧化前后连接关系推出 H',
          'A 到 B 是伯醇氧化成醛。G 的羟基所在碳连着两个环上的碳，另有一个氢。氧化时羟基失去氢，碳上也失去氢，得到的是酮 H。',
        ],
        [
          '由加成产物反向检查',
          String.raw`按题给信息，来自 $\ce{CH3MgBr}$ 的甲基与羰基碳形成新键。原羰基氧经水解变成羟基。把 I 中这处甲基移去并恢复羰基，恰好回到 H。`,
        ],
        [
          '辨别能消耗试剂的活泼氢',
          String.raw`b 中有 $\ce{O-H}$，c 中有 $\ce{N-H}$。二者都会使有机镁试剂转变为烃，故不能用作该反应的溶剂。a、d 中的氧都只与碳成键。`,
        ],
      ],
      309
    )
  }

  {
    function cyanoBiphenyl(x, y, tail, mark = false) {
      const R = 29,
        u = 2 * R + 25,
        d = (R * Math.sqrt(3)) / 2
      return g(
        x,
        y,
        benz(0, 0, R, 0) +
          benz(u, 0, R, 0) +
          bond(R, 0, u - R, 0, 1, mark ? brick : ink) +
          bond(R / 2, d, R, 2 * d) +
          left(R, 2 * d + 7, 'CN', ink, 14) +
          bond(u + R, 0, u + R + 24, 0, 1, mark ? teal : ink) +
          left(u + R + 26, 5, tail, mark ? teal : ink, 14) +
          (mark ? dash(R + 12, -17, R + 12, 17, brick, 1.8) : '')
      )
    }
    examFigure(
      'C2024-山东-17',
      '缬沙坦中间体的联苯骨架和两条反应支路',
      (i) => {
        if (!i)
          return (
            head('观察 F 中两个苯环和侧链的相对位置') +
            cyanoBiphenyl(67, 97, 'CH₂NHR') +
            t(180, 197, 'R 代表 F 中连在氮上的另一段碳链', edge, 14) +
            foot(244, 'A　C₇H₄ClN　　　C　C₁₄H₁₀BrN', ink, 15)
          )
        if (i === 1)
          return (
            head('按偶联反应的已知条件拆开联苯') +
            cyanoBiphenyl(67, 78, 'CH₂Br', true) +
            t(25, 84, 'C', ink, 15) +
            benz(130, 207, 31, 0) +
            bond(161, 207, 190, 207, 1, brick) +
            left(194, 212, 'Cl', brick, 15) +
            bond(145.5, 234, 160.5, 260) +
            left(161, 267, 'CN', ink, 15) +
            t(43, 213, 'A', ink, 15) +
            left(242, 211, '邻氯苯甲腈', edge, 14) +
            foot(302, 'B → C 是侧链甲基上的取代反应', edge)
          )
        if (i === 2)
          return (
            head('在苄基与氮之间断开，得到 D 的结构') +
            t(180, 70, 'Ar—CH₂—NH—CH(COOCH₃)—CH(CH₃)₂', ink, 14) +
            dash(111, 52, 111, 81, brick, 1.8) +
            arrow(181, 89, 181, 126, teal, 1.8) +
            species(156, 190, 'CH', teal, 16) +
            species(89, 190, 'H₂N', ink, 16) +
            bond(107, 190, 142, 190) +
            bond(171, 190, 201, 190) +
            left(204, 195, 'COOCH₃', ink, 15) +
            bond(156, 179, 156, 148) +
            bond(156, 148, 125, 130) +
            bond(156, 148, 187, 130) +
            t(139, 184, '*', brick, 17) +
            foot(243, 'D 的氨基提供氮，星号标出手性碳', edge) +
            foot(282, '制备 E 时，需使 —CH₂OH 只氧化到 —CHO', edge)
          )
        return (
          head('用 6∶6∶1 检查含硝基的异构体') +
          bond(147, 139, 213, 139) +
          species(137, 139, 'C', ink, 16) +
          species(223, 139, 'C', ink, 16) +
          rep(2, (j) => {
            const dir = j ? 1 : -1,
              x = 180 + 43 * dir,
              c = j ? teal : brick
            return (
              rep(2, (k) => {
                const y = 139 + (2 * k - 1) * 55
                return (
                  link(x, 139, x + 56 * dir, y, 1, c, 10, 18) +
                  species(x + 56 * dir, y, j ? 'CH₃' : 'H₃C', c, 16)
                )
              }) +
              bond(x, 149, x, 186) +
              species(x, 198, j ? 'H' : 'NO₂', ink, 15)
            )
          }) +
          foot(249, '每一侧的两个甲基等效，各有 6 个氢', edge) +
          foot(286, '右边的次甲基另有 1 个氢', edge)
        )
      },
      [
        [
          '先找联苯的连接位置，再找溴代位置',
          String.raw`已知反应中含氯的芳环用原来连接氯的碳与另一芳环相连。F 的氰基在这条键的邻位，所以 A 是邻氯苯甲腈。C 要在侧链与胺反应，可知溴代发生在另一环的甲基上。`,
        ],
        [
          '辨认胺和手性碳',
          String.raw`图中 $\ce{Ar}$ 表示带氰基的联苯基。D 是缬氨酸甲酯，氮与苄基相连后，F 中仍只有一个碳连着四种不同基团。另一支路经苄醇生成醛 E，高锰酸钾会继续把醛氧化成酸。`,
        ],
        [
          '给六个碳安排对称的甲基',
          String.raw`D 的分子式为 $\ce{C6H13NO2}$。图中四个甲基按位置分为两对，每对贡献六个氢。与硝基直接相连的碳没有氢，另一个中央碳带一个氢，满足题给比例。`,
        ],
      ],
      323
    )
  }

  {
    function phenylethyl(x, y, kind) {
      const c = kind === 1 ? brick : teal
      return g(
        x,
        y,
        benz(0, 0, 33, 0) +
          chain(
            [
              [33, 0],
              [68, -20],
              [103, 0],
            ],
            kind === 0 ? [1] : []
          ) +
          (kind === 0
            ? ''
            : bond(68, -20, 68, -47, kind === 1 ? 2 : 1, c) +
              species(68, -58, kind === 1 ? 'O' : 'OH', c, 15)) +
          (kind === 2 ? t(79, -23, '*', brick, 17) : '')
      )
    }
    examFigure(
      'C2024-广东-20',
      '苯乙烯侧链转化和乙酸异丙酯中的碳链',
      (i) => {
        if (!i)
          return (
            head('三个结构中的苯环都保持不变') +
            phenylethyl(135, 73, 0) +
            t(57, 79, 'Ⅰ', ink, 16) +
            phenylethyl(135, 182, 1) +
            t(57, 188, 'Ⅱ', ink, 16) +
            foot(257, '比较侧链上两个碳的成键方式', edge)
          )
        if (i === 1)
          return (
            head('Ⅱ 的同分异构体能发生银镜反应') +
            benz(180, 121, 40) +
            bond(180, 81, 180, 59) +
            species(190, 50, 'CHO', brick, 15) +
            bond(180, 161, 180, 181) +
            species(190, 193, 'CH₃', teal, 15) +
            rep(2, (j) => {
              const dir = 2 * j - 1
              return rep(2, (k) => {
                const v = 2 * k - 1,
                  col = k ? plum : blue
                return (
                  bond(180 + 34.64 * dir, 121 + 20 * v, 180 + 64 * dir, 121 + 37 * v, 1, col) +
                  species(180 + 73 * dir, 121 + 42 * v, 'H', col, 15)
                )
              })
            }) +
            foot(236, '对甲基苯甲醛　苯环氢分为两组', edge) +
            foot(273, '加上醛基氢和甲基氢，共四组', edge)
          )
        if (i === 2)
          return (
            head('Ⅱ 的酮羰基被还原成醇羟基') +
            phenylethyl(135, 116, 2) +
            t(180, 190, 'Ⅲ　星号碳连有四种不同基团', ink, 14) +
            foot(226, '苯基、甲基、羟基、氢原子', teal, 15) +
            foot(268, '葡萄糖转化为内酯时被氧化', edge)
          )
        return (
          head('把酯中五个碳分成两碳和三碳两组') +
          right(132, 101, 'CH₃', brick, 16) +
          bond(134, 96, 168, 96, 1, brick) +
          species(177, 96, 'C', brick, 16) +
          bond(177, 86, 177, 64, 2, brick) +
          species(177, 54, 'O', brick, 16) +
          bond(186, 96, 218, 96) +
          left(220, 101, 'OCH(CH₃)₂', teal, 16) +
          dash(202, 75, 202, 117, edge, 1.8) +
          t(94, 150, 'CH₃COOH', brick, 16) +
          t(266, 150, 'HOCH(CH₃)₂', teal, 16) +
          arrow(94, 205, 94, 167, brick, 1.75) +
          arrow(266, 205, 266, 167, teal, 1.75) +
          t(94, 231, '丙烯氧化断裂', brick, 14) +
          t(266, 231, '水解', teal, 14) +
          foot(278, '两条支路的有机起点都是 2-溴丙烷', edge)
        )
      },
      [
        [
          '用银镜和氢谱确定取代方式',
          String.raw`Ⅰ 是苯乙烯，分子式 $\ce{C8H8}$。Ⅱ 为苯乙酮，把它改写成含醛基的异构体并保留苯环。对甲基苯甲醛中，醛基两侧的环氢等效，甲基两侧的环氢也等效，符合四组峰。`,
        ],
        [
          '辨别氧化还原和手性',
          String.raw`Ⅰ 到Ⅱ既有 π 键断裂也有 π 键形成。Ⅱ 到Ⅲ时羰基碳和氧的杂化均改变，并出现一个手性碳。葡萄糖能与水形成氢键，转变为葡萄糖酸内酯时被氧化。应选 A、C、D。`,
        ],
        [
          '从酯的两侧倒推碳链',
          String.raw`一份 2-溴丙烷水解得到异丙醇，另一份消去得到丙烯，烯键氧化断裂可得乙酸。最后让乙酸与异丙醇酯化。若直接合成异丙醇，丙酮加氢和丙烯水合的原子利用率都为 $100\%$。`,
        ],
      ],
      301
    )
  }

  {
    function protectedAldehyde(x, y, mode) {
      const R = 25,
        d = Math.sqrt(3) * 12.5
      const cap = mode === 1 ? brick : teal
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(-d, -12.5, -1.8 * d, -22.5) +
          right(-1.8 * d - 1, -18.5, 'H₃CO', ink, 14) +
          bond(d, -12.5, 1.8 * d, -22.5) +
          left(1.8 * d + 1, -18.5, 'CHO', ink, 14) +
          bond(0, -25, 0, -57, 1, mode ? cap : ink) +
          (!mode
            ? species(4, -68, 'OH', ink, 15)
            : species(0, -67, 'O', cap, 15) +
              chain(
                [
                  [8, -72],
                  [32, -86],
                  [64, -67],
                ],
                [],
                cap
              ) +
              (mode === 1
                ? bond(32, -86, 32, -110, 2, cap) + species(32, -120, 'O', cap, 15)
                : species(64, -67, 'O', cap, 15) + bond(72, -72, 96, -86, 1, cap)))
      )
    }
    examFigure(
      'C2024-广西-18',
      '姜黄素类似物路线中两种酚羟基保护方式',
      (i) => {
        if (!i)
          return (
            head('A　先认清三个含氧取代基的位置') +
            protectedAldehyde(180, 129, 0) +
            t(180, 213, '两种设想都会经历 NaOH 溶液处理', ink, 14) +
            foot(258, '保护基要保留到哪一步？', edge)
          )
        if (i === 1)
          return (
            head('比较酚氧原子右侧连接的碳') +
            protectedAldehyde(93, 173, 2) +
            protectedAldehyde(263, 173, 1) +
            t(90, 242, 'B　连亚甲基', teal, 14) +
            t(258, 242, 'I　连羰基碳', brick, 14) +
            foot(283, '右边是酚酯，遇碱易水解', edge)
          )
        if (i === 2)
          return (
            head('按碱性水解规律追踪酚酯') +
            t(180, 85, 'Ar—O—C(＝O)—CH₃', ink, 16) +
            dash(157, 61, 157, 99, brick, 1.8) +
            arrow(180, 107, 180, 159, edge, 1.8) +
            left(201, 139, '足量碱', edge, 14) +
            t(180, 193, 'Ar—O⁻　＋　CH₃COO⁻', brick, 16) +
            foot(241, '酯基在形成 J 前就会受影响', edge) +
            foot(280, '此时无法按图保留乙酰基', edge)
          )
        return (
          head('原路线中，保护基在什么时候脱去？') +
          rep(3, (j) => {
            const y = 69 + 84 * j
            return (
              t(38, y + 6, 'BEF'[j], ink, 16) +
              left(80, y + 6, j === 2 ? 'Ar—OH' : 'Ar—O—CH₂—O—CH₃', j === 2 ? brick : teal, 16) +
              (j < 2
                ? arrow(108, y + 17, 108, y + 62, edge, 1.65) +
                  left(131, y + 45, j ? '酸性条件' : '经 D，保留醚键', edge, 14)
                : '')
            )
          }) +
          foot(287, 'Ar 仅表示各步与酚氧相连的芳基部分', edge)
        )
      },
      [
        [
          '比较酯与醚的连接方式',
          'A 含酚羟基、醚键和醛基。原路线 B 在酚氧之后接亚甲基，改进设想中的 I 在酚氧之后接羰基碳，形成酚酯。两种连接方式对碱的稳定性不同。',
        ],
        [
          '检查保护基与下一步的条件是否相容',
          String.raw`I 到 J 要用 $\ce{NaOH}$ 溶液。酚酯会发生碱性水解，在足量碱中形成酚盐和乙酸盐。J 按图仍保留原酯基，因而这条设想不合理。图中省略了钠离子。`,
        ],
        [
          '把保护和恢复放回路线',
          '原路线在碱性条件下能保留酚氧上的保护基，到 E 转化为 F 时再在酸性条件下恢复酚羟基。F 到 G 另将酮羰基还原为醇羟基，不能与脱保护混为一谈。',
        ],
      ],
      310
    )
  }

  {
    function quaternaryKetone(x, y, mode) {
      return g(
        x,
        y,
        benz(0, 0, 27, 0) +
          bond(-27, 0, -49, 0) +
          right(-51, 5, 'H₃CO', ink, 14) +
          chain(
            [
              [27, 0],
              [54, -16],
              [81, 0],
              [108, -16],
            ],
            mode === 2 ? [2] : [],
            ink,
            teal
          ) +
          bond(54, -16, 54, -37, 2) +
          species(54, -47, 'O', ink, 15) +
          (mode === 2
            ? ''
            : bond(108, -16, 128, -4, 1, mode ? brick : ink) +
              left(130, 5, 'N⁺(CH₃)₃', mode ? brick : ink, 14) +
              t(162, 36, 'OH⁻', ink, 14)) +
          (mode === 1
            ? bond(81, 0, 81, 20, 1, brick) +
              species(81, 30, 'H', brick, 14) +
              dash(121, -24, 110, -1, brick, 1.75)
            : '')
      )
    }
    function fiveMemberedProtection(x, y, atom) {
      const h = atom === 'O' ? teal : brick
      const pts = polygon(0, 0, 36, 5, 0)
      return g(
        x,
        y,
        skeleton(pts) +
          species(...pts[1], atom, h, 16) +
          species(...pts[4], atom, h, 16) +
          bond(36, 0, 60, -21) +
          bond(36, 0, 60, 21) +
          (atom === 'O'
            ? bond(...pts[3], -53, -42) + right(-54, -38, 'R', ink, 15)
            : left(62, -16, 'R¹', ink, 14) + left(62, 26, 'R²', ink, 14))
      )
    }
    examFigure(
      'C2024-江苏-15',
      '松柏基化合物中间体的带电侧链和五元环',
      (i) => {
        if (i < 2)
          return (
            head(i ? '在与带氮碳相邻的碳上补画一个氢' : 'C 和 D 共有的芳环与羰基') +
            quaternaryKetone(114, 101, i) +
            t(20, 77, 'C', ink, 15) +
            quaternaryKetone(114, 221, 2) +
            t(20, 197, 'D', ink, 15) +
            foot(277, i ? '脱去氢和含氮基团，两个相邻碳间形成双键' : '沿羰基向右比较两个碳之间的键', edge)
          )
        if (i === 2)
          return (
            head('核对 C 到 D 还生成了什么') +
            species(154, 100, 'N⁺', brick, 17) +
            rep(3, (j) => {
              const a = j * 75 - 105
              return (
                link(154, 100, ...xy(154, 100, 49, a + 30), 1, ink, 11, 18) +
                species(...xy(154, 100, 49, a + 30), 'CH₃', ink, 14)
              )
            }) +
            right(85, 105, '—CH₂', ink, 15) +
            bond(85, 100, 142, 100, 1, brick) +
            dash(111, 83, 111, 117, brick, 1.8) +
            left(237, 105, 'OH⁻ ＋ H⁺', teal, 15) +
            arrow(154, 171, 154, 207, brick, 1.8) +
            arrow(272, 131, 272, 207, teal, 1.8) +
            t(154, 230, 'N(CH₃)₃', brick, 16) +
            t(272, 230, 'H₂O', teal, 16) +
            foot(279, '三甲胺的氮只有三个碳氮单键', edge)
          )
        return (
          head('类比 E → F 的五元环') +
          fiveMemberedProtection(92, 127, 'O') +
          fiveMemberedProtection(251, 127, 'S') +
          t(92, 202, 'F 中的缩酮', teal, 14) +
          t(251, 202, '含硫的对应结构', brick, 14) +
          foot(246, '右图中两个硫共同连接的碳来自羰基', edge) +
          foot(282, 'R、R¹、R² 表示未画出的其余片段', edge)
        )
      },
      [
        [
          '寻找发生消去的两个相邻碳',
          'A 含有醚键和酮羰基。比较 C、D，羰基保留，连接季铵氮的碳与它的相邻碳之间变成双键。后一碳还失去一个氢，故为消去反应。',
        ],
        [
          '用氮原子的成键数核对副产物',
          String.raw`C 中季铵氮连着三个甲基和一条碳链，共四个键，带一个正电荷。与侧链的键断裂后得到中性三甲胺 $\ce{N(CH3)3}$，氢氧根离子接受相邻碳上脱去的质子，形成水。`,
        ],
        [
          '从成环位置追溯羰基',
          String.raw`E 中相邻的两个羟基与丙酮形成五元环。F 中同时连接两个氧的碳来自丙酮的羰基。按题给的硫醇与醇性质相似这一条件，含硫五元环也可按同样的原子对应关系拆回羰基和 $\ce{HSCH2CH2SH}$。`,
        ],
      ],
      305
    )
  }

  {
    function tolvaptanCore(mode) {
      const c = mode ? brick : ink,
        d = 13 * Math.sqrt(3)
      return (
        benz(65, 101, 26) +
        bond(65 - d, 88, 23, 77) +
        right(22, 82, 'Cl', ink, 14) +
        chain([
          [65 + d, 88],
          [111, 70],
          [140, 76],
          [156, 101],
          [143, 128],
          [114, 131],
          [65 + d, 114],
        ]) +
        bond(111, 70, 107, 51, 2) +
        species(105, 42, 'O', ink, 14) +
        species(114, 131, 'N', ink, 15) +
        bond(114, 140, 114, 160) +
        bond(114, 160, 91, 164, 2) +
        species(81, 166, 'O', ink, 15) +
        bond(114, 160, 158 - d, 173) +
        benz(158, 186, 26) +
        bond(158 - d, 199, 112, 213) +
        bond(158 + d, 199, 202, 212, 1, c) +
        (mode === 1
          ? left(204, 218, 'NH₂', c, 15)
          : mode === 2
            ? left(204, 218, 'NO₂', c, 15)
            : species(207, 212, 'N', ink, 15) +
              species(207, 232, 'H', ink, 14) +
              bond(214, 208, 232, 197) +
              bond(232, 197, 232, 176, 2) +
              species(232, 166, 'O', ink, 15) +
              bond(232, 197, 276 - d, 210) +
              benz(276, 223, 26) +
              bond(276 - d, 236, 231, 249) +
              (mode === 3 ? dash(213, 190, 228, 216, brick, 1.8) : ''))
      )
    }
    examFigure(
      'C2024-江西-18',
      '托伐普坦前体的七元环与两个酰胺片段',
      (i) => {
        if (!i)
          return (
            head('L　从七元环沿侧链找到最右侧的苯环') +
            g(0, 11, tolvaptanCore(0)) +
            foot(290, 'I → J → L　比较每一步中氮的连接方式', edge)
          )
        if (i === 1)
          return (
            head('I 中的硝基与 B 中的硝基发生相同变化') +
            g(0, 11, tolvaptanCore(2)) +
            arrow(222, 236, 222, 265, teal, 1.65) +
            right(200, 254, 'SnCl₂', teal, 15) +
            t(222, 285, 'NH₂', teal, 15) +
            left(254, 285, 'J', ink, 15)
          )
        if (i === 2)
          return (
            head('在 J → L 时新形成的酰胺键处断开') +
            g(0, 11, tolvaptanCore(3)) +
            left(35, 248, '左侧补 H 得 J', edge, 14) +
            foot(293, '右侧的羰基碳补 Cl 得 K', brick)
          )
        return (
          head('K 水解只改变酰氯中的氯') +
          rep(2, (j) => {
            const x = 81 + j * 195
            return (
              benz(x, 140, 37) +
              bond(x, 103, x, 76, 1, j ? teal : brick) +
              species(x + 12, 63, j ? 'COOH' : 'COCl', j ? teal : brick, 15) +
              bond(x - 32, 121.5, x - 56, 108) +
              t(x, 218, j ? '2-甲基苯甲酸' : 'K', ink, 15)
            )
          }) +
          arrow(137, 131, 207, 131, teal, 1.8) +
          t(173, 115, '水解', edge, 14) +
          foot(277, '甲基与羧基相邻，也叫邻甲基苯甲酸', edge)
        )
      },
      [
        [
          '借助相同结构选择反应物',
          String.raw`I 到 J 的变化集中在芳环上的硝基，$\ce{-NO2}$ 还原成 $\ce{-NH2}$。借用 B 到 C 的反应条件，X 可写作 $\ce{SnCl2}$。`,
        ],
        [
          '从新形成的键反推 K',
          'L 有两个酰胺片段。与 J 对照，连着七元环氮的那个早已存在，新形成的是右侧氨基与酰氯之间的酰胺键。沿虚线断开，只处理右侧的芳香酰基。',
        ],
        [
          '由水解产物确定名称',
          String.raw`K 为邻甲基苯甲酰氯，符合分子式 $\ce{C8H7ClO}$。水解后 $\ce{-COCl}$ 变成 $\ce{-COOH}$，邻位甲基保留，有机产物是邻甲基苯甲酸。`,
        ],
      ],
      317
    )
  }

  {
    function pNitroArene(x, y, group, c = ink) {
      return g(
        x,
        y,
        benz(0, 0, 33, 0) +
          bond(-33, 0, -62, 0) +
          right(-64, 5, 'O₂N', ink, 15) +
          bond(33, 0, 62, 0, 1, c) +
          left(64, 5, group, c, 15)
      )
    }
    function oxygenSlots(y, pos) {
      const slots = [69, 140, 211, 289]
      return rep(4, (j) => {
        const label = j === pos ? 'C' : ['Ar', 'CH₂', 'CH₂', 'CH₃'][j]
        return (
          species(slots[j], y, label, ink, 15) +
          (j === pos
            ? bond(slots[j], y - 10, slots[j], y - 30, 2) + species(slots[j], y - 41, 'O', ink, 15)
            : '') +
          (j === 3
            ? ''
            : link(slots[j], y, slots[j + 1], y, 1, ink, 17, 17) +
              dot((slots[j] + slots[j + 1]) / 2, y, 4.6, brick))
        )
      })
    }
    examFigure(
      'C2024-河北-18',
      '甲磺司特合成中间体 I 的谱图条件与异构体',
      (i) => {
        if (!i)
          return (
            head('I 的同分异构体　按峰面积比找等效氢') +
            t(180, 71, '核磁共振氢谱　4 组峰', ink, 15) +
            rep(
              4,
              (j) =>
                dots(70 + 73 * j, 131, j ? 2 : 3, j ? 'jade' : 'clay', 8, 19) +
                t(70 + 73 * j, 173, j ? '2' : '3', ink, 16)
            ) +
            foot(214, '圆点仅表示氢数之比，不表示化学位移', edge) +
            foot(261, '另有羰基和对硝基苯基的红外吸收', edge)
          )
        if (i === 1)
          return (
            head('先扣除芳环上已有的两组氢') +
            pNitroArene(151, 132, 'R', teal) +
            rep(2, (j) => {
              const dir = j ? 1 : -1,
                c = j ? blue : brick
              return rep(2, (k) => {
                const d = k ? 1 : -1
                return (
                  bond(151 + dir * 16.5, 132 + d * 28.58, 151 + dir * 32, 132 + d * 55, 1, c) +
                  species(151 + dir * 37, 132 + d * 65, 'H', c, 15)
                )
              })
            }) +
            foot(230, 'R 还应有 3 个碳、5 个氢和 2 个氧', edge) +
            foot(272, '5 个氢分为一个甲基和一个亚甲基', edge)
          )
        if (i === 2)
          return (
            head('先排羰基，红点是另一个氧可插入的位置') +
            oxygenSlots(106, 1) +
            oxygenSlots(200, 2) +
            foot(248, 'Ar 代表对硝基苯基', edge) +
            foot(282, '每种骨架有 3 个位置，共 2 × 3 ＝ 6 种', brick)
          )
        return (
          head('哪一种酯水解后给出对硝基苯酚？') +
          pNitroArene(111, 92, 'O', brick) +
          bond(189, 92, 216, 92, 1, brick) +
          left(218, 97, 'COCH₂CH₃', brick, 15) +
          dash(202, 71, 202, 110, edge, 1.7) +
          arrow(180, 128, 180, 174, teal, 1.7) +
          left(197, 157, '水解', teal, 14) +
          pNitroArene(151, 214, 'OH', teal) +
          foot(282, '让酯基中的单键氧直接连接芳环', edge)
        )
      },
      [
        [
          '先给苯环分配氢谱峰',
          String.raw`由 I 数得分子式 $\ce{C9H9NO4}$。红外信息表明结构中有对硝基苯基，两个不同取代基处于对位，四个环氢分为两对。其余五个氢的峰面积比为 $3:2$。`,
        ],
        [
          '枚举侧链中两种羰基位置',
          String.raw`把甲基、亚甲基和羰基排成链，末端是甲基，羰基有两个位置。再把剩下的氧插入各条单键中，得到六种结构。其中也有含醚键和酮羰基的结构。`,
        ],
        [
          '按水解产物反查单键氧的位置',
          String.raw`H 是对硝基苯酚。要在水解后得到酚羟基，水解前氧就应与苯环相连，还应连接羰基碳。满足要求的结构为 图中上方的丙酸对硝基苯酯，水解的另一产物是丙酸。`,
        ],
      ],
      305
    )
  }

  {
    function lactide(x, y, R, cut) {
      return g(
        x,
        y,
        ring(0, 0, R, [], ink, ink, 0) +
          rep(2, (j) => {
            const dir = j ? 1 : -1,
              c = cut ? brick : ink,
              h = cut ? teal : ink
            const u = (dir * R) / 2,
              v = (-dir * R * Math.sqrt(3)) / 2
            return (
              species(dir * R, 0, 'O', h, 16) +
              bond(u, v, u + dir * 12, v - dir * 21, 2, c) +
              species(u + dir * 17, v - dir * 30, 'O', c, 16) +
              bond(-u, v, -u - dir * 15, v - dir * 26) +
              (cut
                ? dash(1.5 * u - dir * 12, v / 2 + dir * 7, 1.5 * u + dir * 12, v / 2 - dir * 7, c, 1.8)
                : '')
            )
          })
      )
    }
    function lactateUnit(x, y, color) {
      return g(
        x,
        y,
        species(-59, 0, 'C', color, 15) +
          bond(-59, -10, -59, -33, 2, color) +
          species(-59, -44, 'O', color, 15) +
          species(0, 0, 'CH', color, 15) +
          bond(0, 10, 0, 32, 1, color) +
          species(0, 43, 'CH₃', color, 15) +
          species(59, 0, 'O', color, 15) +
          bond(-84, 0, -69, 0, 1, color) +
          bond(-50, 0, -14, 0, 1, color) +
          bond(14, 0, 50, 0, 1, color) +
          bond(68, 0, 84, 0, 1, color)
      )
    }
    examFigure(
      'C2024-浙江（1月）-21',
      '聚乳酸中的链节和开环聚合的原料 X',
      (i) => {
        if (i < 2)
          return (
            head(i ? '找环中两处羰基碳与单键氧之间的键' : '由 X 开环得到聚乳酸') +
            lactide(180, 133, 49, i) +
            (i
              ? foot(249, '按虚线断开，两半的组成和连接方式相同', edge) +
                foot(287, '每一半都有 3 个碳、2 个氧', edge)
              : t(180, 243, 'X　观察两个甲基和两个羰基的位置', ink, 14) +
                foot(287, '一个环能提供几个链节？', edge))
          )
        if (i === 2)
          return (
            head('用两种颜色标出聚乳酸中的两个链节') +
            lactateUnit(96, 109, teal) +
            lactateUnit(264, 109, brick) +
            right(129, 211, 'HO—', ink, 16) +
            t(180, 211, 'C(＝O)—CH', ink, 16) +
            left(230, 211, '—OH', ink, 16) +
            bond(216, 220, 216, 240) +
            species(216, 250, 'CH₃', ink, 15) +
            foot(293, '补回羧基和醇羟基，得到乳酸', edge)
          )
        return (
          head('从乳酸回到 X，核对成环时的脱水数') +
          t(180, 63, '2 CH₃CH(OH)COOH', ink, 15) +
          arrow(180, 76, 180, 124, teal, 1.8) +
          left(198, 107, '− 2 H₂O', teal, 15) +
          lactide(180, 192, 37, false) +
          foot(286, '2 C₃H₆O₃ − 2 H₂O　与 C₆H₈O₄ 相符', edge)
        )
      },
      [
        [
          '先把两个酯基分别标出',
          '在 X 中，两个氧是环的一部分，各与一个羰基碳直接相连。沿图中两条虚线拆分，便可看出 X 由两个相同的三碳片段构成。',
        ],
        [
          '把链节与成环前的小分子区分开',
          String.raw`X 开环后相当于提供两个 $\ce{-CO-CH(CH3)-O-}$ 链节。按水解的方向，在一个链节的羰基碳上补羟基，在单键氧上补氢，得到 $\ce{CH3CH(OH)COOH}$，即乳酸。`,
        ],
        [
          '按原子数核对环状二酯',
          String.raw`两个乳酸分子先形成一个酯基，再由两端的羟基和羧基形成另一个酯基。共脱去两分子水，得到六元环状二酯 X。从乙炔的两个碳到乳酸的三个碳，还须考虑增加一个碳。`,
        ],
      ],
      312
    )
  }

  function indoleFrame(x, y, R, detailed = false) {
    const d = (R * Math.sqrt(3)) / 2
    const a = d + R * Math.cos(Math.PI / 10),
      b = R / 2 + R * Math.sin(Math.PI / 10)
    const tip = a + R * Math.cos((3 * Math.PI) / 10)
    const pent = [
      [d, -R / 2],
      [a, -b],
      [tip, 0],
      [a, b],
      [d, R / 2],
    ]
    return g(
      x,
      y,
      benz(0, 0, R) +
        skeleton(pent, [1], ink, 4, 1.95, detailed ? teal : ink, [4]) +
        species(a, b, 'N', ink, 15)
    )
  }
  {
    function indomethacin(focus) {
      const R = 33,
        d = (R * Math.sqrt(3)) / 2
      return g(
        117,
        115,
        indoleFrame(0, 0, R, focus === 2) +
          bond(-d, -16.5, -2 * d, -33) +
          right(-2 * d - 1, -28, 'H₃CO', ink, 15) +
          bond(60, -26.7, 75, -53) +
          left(76, -50, focus === 2 ? 'CH₂COOCH₃' : 'CH₂COOH', ink, 15) +
          bond(79.4, 0, 108, 0) +
          left(111, 5, 'CH₃', ink, 15) +
          bond(60, 36, 60, 65) +
          bond(60, 65, 89, 65, 2) +
          species(99, 65, 'O', ink, 15) +
          bond(60, 65, 60, 94) +
          benz(60, 123, 29) +
          bond(60, 152, 60, 174) +
          species(60, 184, 'Cl', ink, 15) +
          (focus === 1 ? dash(43, 50, 77, 50, brick, 1.9) : '') +
          (focus === 2 ? dot(60, -26.7, 5.1, teal) + dot(79.4, 0, 5.1, brick) : '')
      )
    }
    examFigure(
      'C2024-浙江（6月）-21',
      '消炎痛的含氯芳环、酰基和吲哚环',
      (i) => {
        if (i < 2)
          return (
            head(i ? '对照 F 的苯环，断开酰基与氮之间的键' : '从消炎痛的两个苯环分别向外找取代基') +
            indomethacin(i) +
            (i ? right(156, 184, '酰基碳', brick, 14) + left(236, 245, '来自 G', brick, 14) : '')
          )
        if (i === 2)
          return (
            head('由 F 的羧基反推 G 的酰氯基团') +
            rep(2, (j) => {
              const x = 84 + 192 * j,
                c = j ? brick : teal
              return (
                benz(x, 164, 38) +
                bond(x, 126, x, 92, 1, c) +
                bond(x, 92, x + 25, 78, 2, c) +
                species(x + 34, 73, 'O', c, 15) +
                bond(x, 92, x - 25, 78, 1, c) +
                right(x - 27, 81, j ? 'Cl' : 'HO', c, 15) +
                bond(x, 202, x, 227) +
                species(x, 238, 'Cl', ink, 15) +
                t(x, 275, j ? 'G' : 'F', ink, 15)
              )
            }) +
            arrow(136, 164, 224, 164, teal, 1.7) +
            foot(308, 'G　对氯苯甲酰氯　C₇H₄Cl₂O', edge)
          )
        return (
          head('按成环信息，把两个相邻碳映射回 B') +
          indomethacin(2) +
          t(63, 170, 'B 中的', edge, 14) +
          t(63, 198, '酮羰基碳', brick, 14) +
          t(63, 227, '相邻亚甲基碳', teal, 14) +
          left(237, 190, 'I 水解前', edge, 14) +
          left(237, 217, '仍为甲酯', edge, 14)
        )
      },
      [
        [
          '从末端向前找酰基',
          '从目标分子的含氯苯环出发，氯的对位连着羰基碳，羰基碳再与氮成键。沿虚线断开，在酰基一侧补氯，便可确定 G 的连接方式。',
        ],
        [
          '区分苯环上的氯和酰基上的氯',
          String.raw`F 是对氯苯甲酸，官能团为羧基和碳氯键。酰氯形成时，羧基中的羟基被氯取代，芳环上的氯保留。因此 G 有两个氯原子。`,
        ],
        [
          '标出五元环上的两个碳来自哪里',
          String.raw`按题给成环规律，B 的酮羰基碳成为邻氮的红点碳，保留甲基。它旁边的亚甲基碳成为绿点碳，保留 $\ce{-CH2COOCH3}$。最后一步水解才把甲酯变成羧酸。`,
        ],
      ],
      327
    )
  }

  {
    function metaAryl(x, y, group) {
      return g(
        x,
        y,
        benz(0, 0, 32) +
          bond(0, -32, 0, -54) +
          species(8, -65, 'CH₃', ink, 15) +
          bond(-27.72, 16, -51, 29, 1, brick) +
          right(-54, 35, group, brick, 15)
      )
    }
    function benzophenone(x, y, tail, para = false, c = ink) {
      const d = 16 * Math.sqrt(3)
      return g(
        x,
        y,
        rep(2, (j) => {
          const dir = 2 * j - 1
          return (
            benz(2 * d * dir, 0, 32) +
            bond(d * dir, 16, 0, 32) +
            (para
              ? bond(3 * d * dir, -16, 4 * d * dir, -32, 1, c) +
                (j ? left(4 * d + 1, -28, 'CH₃', c, 15) : right(-4 * d - 1, -28, 'H₃C', c, 15))
              : '')
          )
        }) +
          bond(0, 32, 0, 56, 2) +
          species(0, 67, 'O', ink, 15) +
          (para ? '' : bond(2 * d, -32, 2 * d, -56, 1, c) + species(2 * d + 10, -67, tail, c, 15))
      )
    }
    examFigure(
      'C2024-海南-18',
      '由两个芳环上的取代位置追踪消炎药中间体',
      (i) => {
        if (!i)
          return (
            head('C　比较羰基和甲基在同一苯环上的位置') +
            benzophenone(171, 128, 'CH₃') +
            t(180, 241, 'A　C₈H₁₀　　　B 含一个羧基', ink, 15)
          )
        if (i === 1)
          return (
            head('从 B 反推 A，保留原来的间位关系') +
            metaAryl(111, 136, 'H₃C') +
            metaAryl(290, 136, 'HOOC') +
            arrow(160, 121, 226, 121, teal, 1.7) +
            t(193, 103, '氧化', teal, 14) +
            t(90, 218, 'A　间二甲苯', ink, 15) +
            t(267, 218, 'B　间甲基苯甲酸', ink, 14) +
            foot(265, '一个甲基氧化成羧基，另一个保持不变', edge)
          )
        if (i === 2)
          return (
            head('C → D　光照时发生苄位取代') +
            benzophenone(171, 128, 'CH₂Br', false, brick) +
            foot(239, 'D 含有酮羰基和碳溴键', edge) +
            foot(277, 'Br 连在侧链碳上，芳环氢未被取代', edge)
          )
        return (
          head('X 的氢谱只有三组峰，尽量保持对称') +
          benzophenone(180, 123, '', true, teal) +
          dash(180, 62, 180, 144, gray, 1.6) +
          foot(226, '两个甲基等效，一共 6 个氢', teal) +
          foot(266, '两个芳环上的 8 个氢分成两组', edge)
        )
      },
      [
        [
          '逆推甲基所在的位置',
          String.raw`B 的羧基与甲基互为间位。由原料的分子式 $\ce{C8H10}$ 和氧化条件可知，羧基来自侧链甲基，A 是 1,3-二甲苯。`,
        ],
        [
          '区分侧链取代和芳环取代',
          String.raw`C 到 D 时，芳环旁的甲基失去一个氢，变为 $\ce{-CH2Br}$。溴与苄位碳直接相连，两个芳环之间的酮羰基保持不变。`,
        ],
        [
          '用对称性验证异构体',
          String.raw`把两个苯环分置于羰基两侧，各在羰基的对位安排一个甲基。图中 X 的分子式为 $\ce{C15H14O}$。两个甲基等效，环氢又分成邻羰基和间羰基两组，共有三组峰。`,
        ],
      ],
      298
    )
  }

  {
    function ketoamineE(focus) {
      const c = focus ? brick : ink,
        h = focus ? teal : ink
      return g(
        168,
        178,
        chain([
          [-83, 26],
          [-42, 2],
          [0, 26],
          [42, 2],
          [84, 26],
          [126, 2],
          [168, 26],
        ]) +
          species(84, 26, 'O', h, 16) +
          bond(-42, 2, -42, -32, 2, c) +
          species(-42, -43, 'O', c, 16) +
          bond(42, 2, 42, -32, 2, h) +
          species(42, -43, 'O', h, 16) +
          chain([
            [0, 26],
            [0, 73],
            [42, 96],
            [84, 73],
            [113, 90],
          ]) +
          bond(42, 96, 42, 125) +
          left(114, 96, 'NH₂', focus ? teal : ink, 15)
      )
    }
    function cyclicEnamine(x, y, reduced) {
      const d = 19 * Math.sqrt(3)
      return g(
        x,
        y,
        ring(0, 0, 38, reduced ? [] : [3], ink, teal) +
          bond(0, -38, 0, -65) +
          bond(0, 38, 0, 65) +
          species(d, 19, 'N', ink, 15) +
          left(d + 7, 24, 'H', ink, 15) +
          chain([
            [-d, 19],
            [-2 * d, 38],
            [-3 * d, 19],
            [-4 * d, 38],
            [-5 * d, 19],
          ]) +
          species(-3 * d, 19, 'O', ink, 16) +
          bond(-2 * d, 38, -2 * d, 63, 2, teal) +
          species(-2 * d, 73, 'O', teal, 16) +
          (reduced
            ? bond(-d, 19, -d - 21, 4, 1, brick) +
              species(-d - 29, -2, 'H', brick, 15) +
              bond(0, 38, 0, 9, 1, brick) +
              species(0, -1, 'H', brick, 15)
            : '')
      )
    }
    examFigure(
      'C2024-湖北-19',
      '含氨基的酮酯 E 和环状产物 G 的官能团',
      (i) => {
        if (!i)
          return (
            head('E　观察氨基与两个羰基之间的距离') +
            g(-13, -70, ketoamineE(0)) +
            foot(279, '从氮出发，沿碳链依次辨认两处羰基', edge)
          )
        if (i === 1)
          return (
            head('先分清酮羰基和酯基的反应') +
            g(-13, -70, ketoamineE(3)) +
            t(63, 69, '酮羰基', brick, 14) +
            t(268, 71, '酯基', teal, 14) +
            foot(276, 'E → F 由氨基进攻酯基，形成环状酰胺', edge)
          )
        if (i === 2)
          return (
            head('用双键的位置解释 G 的稳定性') +
            cyclicEnamine(227, 119, false) +
            foot(232, 'G 中　O＝C—C＝C—NH', teal, 16) +
            foot(276, '羰基与环内的双键构成共轭体系', edge)
          )
        return (
          head('用分子式检验 H 中的饱和六元环') +
          cyclicEnamine(227, 119, true) +
          foot(226, 'C₁₀H₁₉NO₂　不饱和度为 2', brick, 15) +
          foot(272, '一个环和一个酯羰基恰好占用两处', edge)
        )
      },
      [
        [
          '先看氮与哪个羰基成键',
          'E 中左边是酮羰基，右边是酯基。若氨基与酯基发生分子内取代，脱去乙醇，形成内酰胺 F。因此 E 到 F 不属于加成反应。',
        ],
        [
          '再看亚胺与烯胺的关系',
          String.raw`若氨基与酮羰基缩合，则可先形成含 $\ce{C=N}$ 的环状亚胺。氢和双键位置变化后得到 G。此时环内双键与酯羰基相邻，形成共轭体系，有利于稳定。`,
        ],
        [
          '由不饱和度核对副产物',
          String.raw`氨基质子化后亲核性减弱，分子内缩合受到抑制。若环状亚胺继续被还原，可得图中 H。与 G 比较时，相当于在它的碳碳双键两端各补一个氢。H 的不饱和度为 $(2\times10+2+1-19)/2=2$。`,
        ],
      ],
      304
    )
  }

  {
    function benzodioxane(x, y, mode, mute = false) {
      const R = 32,
        d = 16 * Math.sqrt(3),
        c = mute ? ink : teal,
        h = mute ? ink : brick
      return g(
        x,
        y,
        benz(0, 0, R) +
          bond(0, -32, 0, -53) +
          species(0, -63, 'Cl', ink, 15) +
          (mode === 0
            ? bond(-d, 16, -2 * d, 32, 1, c) +
              right(-2 * d - 1, 38, 'HO', c, 15) +
              bond(0, 32, 0, 54, 1, c) +
              species(5, 65, 'OH', c, 15)
            : chain(
                [
                  [-d, 16],
                  [-2 * d, 32],
                  [-2 * d, 64],
                  [-d, 80],
                  [0, 64],
                  [0, 32],
                ],
                [],
                c
              ) +
              species(-2 * d, 32, 'O', c, 15) +
              species(0, 64, 'O', c, 15)) +
          bond(d, 16, 2 * d, 32, 1, h) +
          (mode === 2
            ? species(2 * d + 3, 33, 'O', h, 15) +
              bond(2 * d + 12, 28, 3 * d, 16, 1, h) +
              bond(3 * d, 16, 3 * d, -7, 2, h) +
              species(3 * d, -17, 'O', h, 15) +
              bond(3 * d, 16, 4 * d, 32, 1, h) +
              species(4 * d + 8, 37, 'H', h, 15)
            : left(2 * d + 2, 37, mode === 3 ? 'OH' : 'CHO', h, 15))
      )
    }
    examFigure(
      'C2024-湖南-17',
      '苯并呋喃路线中相邻酚羟基和醛基的位置',
      (i) => {
        if (!i)
          return (
            head('C　反应③、④的先后顺序有何影响？') +
            benzodioxane(175, 125, 0, true) +
            foot(239, '对照两个相邻的羟基和旁边的醛基', edge)
          )
        if (i === 1)
          return (
            head('③ 让两个相邻羟基共同成环') +
            benzodioxane(175, 125, 1) +
            t(180, 245, 'D　含有醚键和醛基', ink, 15) +
            foot(284, '原来两处酚羟基都转为醚键，避免被氧化', edge)
          )
        if (i === 2)
          return (
            head('④ 氧化醛基，注意新增的氧在哪里') +
            benzodioxane(157, 125, 2) +
            t(180, 244, 'E　—CHO 变成 —OCHO', brick, 15) +
            foot(281, '绿色六元环保持不变，右侧生成甲酸酯', edge)
          )
        return (
          head('⑤ 先水解再酸化，在原醛基位置形成羟基') +
          benzodioxane(175, 125, 3) +
          t(180, 245, 'F　红色酚羟基在环的右侧', brick, 15) +
          foot(282, '绿色两个氧仍在六元环中', teal)
        )
      },
      [
        [
          '先保护邻苯二酚结构',
          'C 中相邻的两个酚羟基易被氧化。先进行③，使两个氧通过一个二碳链段连接，形成含两个醚键的六元环，可避免原有酚羟基在④中同时被氧化。',
        ],
        [
          '再追踪醛基的氧化',
          String.raw`对照 D、E，氧化后在苯环与醛基碳之间多了一个氧，生成甲酸酯 $\ce{Ar-O-CHO}$。此时相邻两个酚羟基仍受保护。`,
        ],
        [
          '按苯环位置区分羟基来源',
          '甲酸酯水解、酸化，原来连接醛基的苯环碳上出现酚羟基。沿苯环数位置可见，F 中这个酚羟基与 C 中原有两个酚羟基的位置均不同。',
        ],
      ],
      307
    )
  }

  {
    function orchinol(x, y, ester) {
      const d = 15 * Math.sqrt(3)
      return g(
        x,
        y,
        ring(0, 0, 30, [4], ink, ink, 0) +
          benz(-45, d, 30, 0) +
          benz(45, d, 30, 0) +
          bond(-75, d, -98, d) +
          right(-100, d + 5, 'CH₃O', ink, 14) +
          bond(75, d, 98, d) +
          left(100, d + 5, 'OCH₃', ink, 14) +
          bond(-30, 2 * d, -17, 2 * d + 22) +
          left(-17, 2 * d + 32, 'OCH₃', ink, 14) +
          bond(60, 2 * d, 73, 2 * d + 22, 1, ester ? brick : teal) +
          left(73, 2 * d + 32, ester ? 'OCOCH₃' : 'OH', ester ? brick : teal, 14)
      )
    }
    function dimethoxytoluene(x, y, s, h) {
      const d = 15 * Math.sqrt(3)
      return g(
        x,
        y,
        benz(0, 0, 30) +
          bond(-d, 15, -d - 15, 24) +
          right(-d - 16, 28, 'CH₃O', ink, 14) +
          bond(d, 15, d + 15, 24) +
          left(d + 16, 28, 'OCH₃', ink, 14) +
          bond(0, -30, 0, -53, 1, h) +
          species(9, -65, s, h, 15)
      )
    }
    examFigure(
      'C2024-甘肃-18',
      '山药素合成前后的苄位和稠环上的含氧基团',
      (i) => {
        if (!i)
          return (
            head('由Ⅱ的苄位取代基回到Ⅰ') +
            dimethoxytoluene(170, 127, 'CH₂Cl', ink) +
            t(180, 208, 'Ⅰ　C₉H₁₂O₂　　　Ⅱ　如图所示', ink, 15) +
            foot(259, '光照下，氯原子取代了哪里的氢？', edge)
          )
        if (i === 1)
          return (
            head('保留两个甲氧基，仅把氯换回氢') +
            dimethoxytoluene(170, 122, 'CH₃', teal) +
            t(180, 207, 'Ⅰ　3,5-二甲氧基甲苯', ink, 15) +
            foot(256, '—CH₃ → —CH₂Cl　属于取代反应', teal, 15)
          )
        if (i === 2)
          return (
            head('V → Ⅵ　检查双键两端的原子') +
            t(181, 109, 'Ar—C＝CH—Ar′', ink, 17) +
            bond(155, 88, 155, 66, 1, brick) +
            species(170, 54, 'COOH', brick, 15) +
            arrow(179, 130, 179, 176, teal, 1.8) +
            left(205, 158, '− CO₂', brick, 15) +
            t(180, 210, 'Ar—CH＝CH—Ar′', ink, 17) +
            foot(263, '两个芳环保留，脱羧处补入一个氢', edge)
          )
        return (
          head('Ⅶ → 山药素-Ⅰ　比较右下角的基团') +
          orchinol(180, 69, true) +
          orchinol(180, 214, false) +
          arrow(58, 133, 58, 195, teal, 1.7) +
          left(71, 171, '碱性水解，再酸化', edge, 14) +
          foot(342, '酚酯先生成酚盐，酸化后得到酚羟基', edge)
        )
      },
      [
        [
          '利用光照条件确定反应位置',
          String.raw`Ⅱ 中氯在苄位。将其换回氢，得到含两个甲氧基和一个甲基的Ⅰ，分子式与题给一致。Ⅰ 到Ⅱ是取代反应，与选项 A、D 同类。`,
        ],
        [
          '按碳的四价核对脱羧',
          String.raw`图中 $\ce{Ar}$ 与 $\mathrm{Ar}'$ 代表两侧保留的芳基。V 中连羧基的烯碳与芳基形成单键，与相邻碳形成双键。脱去 $\ce{CO2}$ 后，该烯碳还要连一个氢。`,
        ],
        [
          '注意酸化之前酚羟基的存在形式',
          String.raw`Ⅶ 中酚羟基以乙酸酯形式存在。先用碱促进酯基充分水解，生成酚盐和乙酸盐。再酸化，使酚氧负离子接受质子，恢复目标物的酚羟基。`,
        ],
      ],
      366
    )
  }
})()
