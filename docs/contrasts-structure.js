'use strict'
;(() => {
  const {
    ringAt,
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
    brick,
    warm,
    plum,
    lilac,
    num,
    rep,
    p,
    l,
    ellipse,
    g,
    f,
    group,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    dim,
    curve,
    xy,
    arc,
    panel,
    split,
    vessel,
    tube,
    droplet,
    bench,
    strip,
    polygon,
    skeleton,
    ring,
    bond,
    scene,
    duet,
    bead,
    mark,
    span,
    rise,
    start,
    end,
    ray,
    point,
    axes,
    corner,
    heat,
    atom,
    balls,
    bottle,
    ion,
    react,
    equilibrium,
    focusBox,
  } = duetChem

  // 轨道格以相反箭头表示相反自旋。先单占再配对，移去的电子只留在答后示意中。
  function orbital(x, y, n, count, emphasis = -1) {
    return rep(n, (i) => {
      const u = x + i * 31
      return (
        p(`M${u} ${y}h29v35h-29Z`, i === emphasis ? brick : edge, 1.7, i === emphasis ? warm : ice) +
        (count > i ? arrow(u + 9, y + 29, u + 9, y + 6, teal, 2, 7) : '') +
        (count > i + n ? arrow(u + 20, y + 6, u + 20, y + 29, blue, 2, 7) : '')
      )
    })
  }
  function iron(s, cation) {
    const shown = s > 1
    return (
      label(67, 27, cation ? 'Fe → Fe²⁺' : 'Fe　Z = 26', edge, 16) +
      panel(17, 54, 81, 55, 'slate') +
      label(57, 75, '[Ar]', edge, 16) +
      label(57, 100, '18 e⁻', edge, 14) +
      label(196, 47, '3d', teal, 16) +
      label(307, 47, '4s', blue, 16) +
      orbital(119, 64, 5, shown ? 6 : 0) +
      orbital(293, 64, 1, shown && !cation ? 2 : 0) +
      (!shown
        ? cation
          ? rep(2, (i) => bead(144 + i * 21, 136, 6, 'azure')) +
            ray(184, 136, 219, 136, brick) +
            label(267, 141, '失去 2 e⁻', brick, 15)
          : label(217, 157, s ? '先按规则分配' : '待填的轨道', gray, 14)
        : '') +
      (s === 1
        ? cation
          ? focusBox(112, 54, 219, 53, teal) + label(226, 22, '从哪一层移去？', edge)
          : rep(8, (i) => bead(133 + i * 24, 126, 6, 'azure')) +
            label(230, 21, '剩余 26 − 18 个电子', edge, 14)
        : '') +
      (s > 1
        ? cation
          ? ray(300, 104, 300, 127, brick) +
            ray(315, 104, 315, 127, brick) +
            rep(2, (i) => bead(300 + i * 15, 136, 5, 'azure')) +
            label(186, 126, '移去 4s 电子', brick)
          : span(118, 272, 110, '五个轨道', teal) + span(293, 323, 110, '一个轨道', blue)
        : '') +
      (s === 3
        ? focusBox(113, 58, 166, 47, teal) +
          (!cation ? focusBox(287, 58, 40, 47, blue) : '') +
          label(158, 159, cation ? '[Ar] 3d⁶　共 24 e⁻' : '[Ar] 3d⁶ 4s²', brick, 16)
        : '')
    )
  }
  duet(
    'C13-1',
    '铁原子及其二价离子',
    '先扣除 [Ar] 所代表的内层电子。铁原子和二价铁离子各有多少个电子需要排入图中的轨道？',
    scene(
      '铁的原子序数为 26。[Ar] 代表内部 18 个电子，右侧是要填写的价层轨道。',
      '先从总电子数中扣掉 [Ar] 的 18 个。3d 有五个轨道，4s 有一个轨道。',
      '基态铁的 4s 轨道排两个电子，3d 五个轨道先各排一个，再将第六个配对。',
      '3d 有 6 个、4s 有 2 个，价电子排布为 3d⁶4s²，连同内层共 26 个。',
      (s) => iron(s, false)
    ),
    scene(
      '基态 Fe 原子形成 Fe²⁺。先对照甲图，想一想电子总数如何变化。',
      '总共少两个电子，注意主量子数不同的 3d 和 4s 轨道。',
      '形成 Fe²⁺ 时先移走最外层的两个 4s 电子，3d 的占据情况不变。',
      '剩下 [Ar]3d⁶，电子总数为 18 + 6 = 24，与二价阳离子的电荷吻合。',
      (s) => iron(s, true)
    )
  )
  function ionisation(s, third) {
    if (!s)
      return (
        rep(2, (i) => {
          const x = 90 + 180 * i,
            z = third ? 12 + i : 8 + i
          return (
            duetChem.shells(x, 79, z, third ? [2, 8, 2 + i] : [2, 6 + i], 48, i ? 'azure' : 'jade') +
            label(x, 19, (third ? ['Mg', 'Al'] : ['O', 'F'])[i], edge, 16) +
            label(x, 156, (third ? ['3s²', '3s²3p¹'] : ['2s²2p⁴', '2s²2p⁵'])[i], edge, 16)
          )
        }) + split(180, 17, 154)
      )
    return (
      rep(2, (i) => {
        const y = 29 + i * 67,
          paired = third ? (i ? 1 : 0) : 4 + i
        return (
          label(37, y + 24, (third ? ['Mg', 'Al'] : ['O', 'F'])[i], edge, 17) +
          orbital(78, y, 1, 2, third && !i && s > 1 ? 0 : -1) +
          orbital(143, y, 3, paired, s > 1 && (i || !third) ? 0 : -1) +
          label(285, y + 23, (third ? ['3s²', '3s²3p¹'] : ['2s²2p⁴', '2s²2p⁵'])[i], edge, 15) +
          (s > 1 ? ray(third && !i ? 93 : 158, y - 3, third && !i ? 93 : 158, y - 22, brick) : '')
        )
      }) +
      label(third && s > 1 ? 64 : 90, 19, third ? '3s' : '2s', teal) +
      label(201, 19, third ? '3p' : '2p', teal) +
      (s === 3
        ? focusBox(10, third ? 29 : 96, 54, 35, brick) +
          label(179, 157, third ? '第一电离能　Mg > Al' : '第一电离能　F > O', brick, 16)
        : '')
    )
  }
  duet(
    'C13-2',
    '移走的第一个电子在哪个亚层',
    '把最外层电子逐格填好。每组从左往右多出的那个电子，分别落在哪个亚层？',
    scene(
      '氧与氟都在第二周期。按所给排布，将 2s 和 2p 的电子填入轨道格。',
      '两者都有出现电子配对的 2p 轨道。注意它们的核电荷数不同。',
      '都从有一对电子的 2p 轨道移走一个电子。氟的核电荷更大，束缚更强。',
      '氟原子移走第一个电子更难，第一电离能大于氧。',
      (s) => ionisation(s, false)
    ),
    scene(
      '比较镁和铝的最外层，图中分别列出 3s 和 3p 轨道。',
      '镁只有填满的 3s，铝还多出一个 3p 电子。',
      '铝先移去能量较高的 3p 电子，镁要打破全充满的 3s 排布。',
      '铝的 3p 电子较易失去，镁的第一电离能反而更大。',
      (s) => ionisation(s, true)
    )
  )
  const lone = (x, y, a = 0) =>
    g(x, y, ellipse(0, 0, 17, 11, lilac, plum, 1.4) + dot(-5, 0, 3, plum) + dot(5, 0, 3, plum), a)
  function domains(s, water) {
    const el = water ? 'O' : 'S',
      side = water ? 'H' : 'O'
    if (s < 2)
      return (
        atom(69, 80, el, 21) +
        label(69, 127, '中心原子', edge) +
        split(120, 25, 123) +
        atom(170, 50, side, 14) +
        atom(213, 50, side, 14) +
        label(285, 56, '相连原子', edge) +
        (s
          ? lone(171, 113) + (water ? lone(216, 113) : '') + label(285, 118, '孤电子对', plum)
          : label(216, 120, water ? 'H₂O' : 'SO₂', teal, 19))
      )
    const x = 117,
      y = 88,
      a = water ? 52.25 : 60
    const left = xy(x, y, 68, 90 + a),
      right = xy(x, y, 68, 90 - a)
    return (
      (water
        ? f('M117 88L65 50L78 36Z', '#a18dc5') +
          rep(6, (i) =>
            l(
              123 + i * 8 - i * 0.94,
              81 - i * 7 - i * 0.94,
              123 + i * 8 + i * 0.94,
              81 - i * 7 + i * 0.94,
              plum,
              1.9
            )
          ) +
          lone(69, 41, 36) +
          lone(170, 40, -36)
        : l(117, 79, 117, 27, plum, 2.5) + lone(117, 26)) +
      balls(
        [
          [x, y, el, 17],
          [...left, side, 13],
          [...right, side, 13],
        ],
        [
          [0, 1, water ? 1 : 2],
          [0, 2, water ? 1 : 2],
        ]
      ) +
      label(269, 56, water ? '2 成键 + 2 孤对' : '2 成键 + 1 孤对', edge, 15) +
      label(269, 87, water ? '四面体排列' : '平面三角形', teal, 16) +
      (s === 3
        ? arc(x, y, 35, 90 - a, 90 + a, brick, 2.2) +
          label(269, 126, water ? '4 域，V 形' : '3 域，V 形', brick, 16)
        : '')
    )
  }
  duet(
    'C14-1',
    '成键方向与孤电子对',
    '在中心原子旁分别标出相连的原子和孤电子对。题目要看哪些位置的空间分布？',
    scene(
      'SO₂ 中硫与两个氧相连。先把相连原子列在一旁，不预设电子域的空间排布。',
      '中心硫还带一对孤电子。把成键方向和孤电子对分别记录。',
      '每个多重键只占一个方向。两个成键方向加一个孤对，共三个电子域，呈平面三角形排布。',
      '电子域构型是平面三角形。只看原子位置时，SO₂ 分子为 V 形。',
      (s) => domains(s, false)
    ),
    scene(
      'H₂O 的中心为氧，和两个氢相连。先读组成，再判断构型。',
      '中心氧还带两对孤电子。图中一组紫色双点表示一对孤电子。',
      '两个成键方向加两对孤电子，共四个电子域。楔形和虚楔表示伸向纸面前后。',
      '电子域按四面体排列。只看两个氢和一个氧，分子构型为 V 形。',
      (s) => domains(s, true)
    )
  )
  duet(
    'C14-2',
    '两条含碳支路与重复的氢',
    '从每个候选碳原子出发，顺着四根单键向外看。有没有两条支路的组成和连接完全相同？',
    scene(
      '苯丙氨酸甲酯中，考察连接氨基的碳。平面图只表达连通关系。',
      '从指定的碳出发，沿四根单键分别看到 H、NH₂ 和两条含碳支路。',
      '继续看两条含碳支路。左侧经过 CH₂ 连到苯环，右侧羰基碳直接连氧。',
      '四个基团各不相同，连接氨基的碳是手性碳。',
      (s) =>
        ring(51, 83, 34, [0, 2, 4], ink, ink, 0) +
        l(85, 83, 108, 83, edge, 2) +
        label(128, 89, 'CH₂', edge, 16) +
        l(147, 83, 173, 83, edge, 2) +
        label(187, 89, 'C', edge, 17) +
        l(199, 83, 222, 83, edge, 2) +
        start(228, 89, 'COOCH₃', edge, 16) +
        l(187, 70, 187, 41, edge, 2) +
        label(187, 31, 'NH₂', blue, 16) +
        l(187, 95, 187, 121, edge, 2) +
        label(187, 140, 'H', edge, 16) +
        (s ? mark(187, 83, 15) : '') +
        (s > 1 ? focusBox(102, 61, 51, 43, teal) + focusBox(224, 61, 83, 43, teal) : '') +
        (s === 3
          ? focusBox(160, 10, 54, 28, blue) +
            focusBox(171, 122, 32, 27, brick) +
            label(280, 137, '四种支路', brick, 16) +
            label(206, 69, '＊', brick, 13)
          : '')
    ),
    scene(
      '发光分子只在连接氮的两个乙基中含饱和碳，图中省略其余 sp² 碳骨架。',
      '分别检查每条乙基中的 CH₂ 和 CH₃。手性判断要求比较同一个碳的四个连接对象。',
      'CH₂ 上有两个相同的氢，CH₃ 上有三个。其余 sp² 碳也不满足四面体条件。',
      '下方小球数出一条乙基上各个碳所连的氢。所有饱和碳都带重复基团，手性碳数为 0。',
      (s) =>
        label(55, 86, '其余骨架', edge) +
        l(93, 81, 126, 81, edge, 2) +
        atom(140, 81, 'N', 14) +
        rep(2, (i) => {
          const y = 40 + i * 82
          return (
            l(152, 81, 184, y, edge, 2) +
            label(207, y + 6, 'CH₂', edge, 17) +
            l(229, y, 257, y, edge, 2) +
            label(286, y + 6, 'CH₃', edge, 17) +
            (s ? focusBox(181, y - 19, 131, 38, teal) : '') +
            (s > 1 ? rep(2, (j) => p('M' + (189 + j * 79) + ' ' + (y + 9) + 'v4h35v-4', brick, 1.8)) : '')
          )
        }) +
        (s === 3
          ? rep(2, (i) =>
              rep(i ? 3 : 2, (j) => bead(207 + i * 79 + (j - (i ? 1 : 0.5)) * 14, 151, 5.7, 'azure'))
            ) + label(244, 87, '手性碳 0 个', brick, 16)
          : '')
    )
  )
  function bent(x, y, heavy = false, tilt = 0) {
    const a = heavy ? 92 : 104.5
    return balls(
      [
        [x, y, heavy ? 'S' : 'O', 14],
        [...xy(x, y, 36, tilt), 'H', 10],
        [...xy(x, y, 36, tilt + a), 'H', 10],
      ],
      [
        [0, 1],
        [0, 2],
      ]
    )
  }
  duet(
    'C14-3',
    '汽化时分子之间的作用',
    '比较相邻分子时，先标出氢直接连着的原子，再核对每组分子的相对分子质量。',
    scene(
      '同一压强下比较 H₂O 与 H₂S 的沸点。两行各画出两个相邻分子。',
      '水的沸点远高于硫化氢。观察汽化时需要分开的究竟是哪两部分。',
      '上排的虚线从一个分子的氢指向相邻分子的氧，表示分子间氢键。',
      '水分子之间的氢键增加汽化所需的能量。汽化无需把 O—H 共价键拆开。',
      (s) =>
        bent(82, 39) +
        bent(208, 39, false, 5) +
        bent(82, 112, true) +
        bent(208, 112, true) +
        label(36, 43, 'H₂O', blue, 16) +
        label(36, 117, 'H₂S', edge, 16) +
        (s
          ? dim(262, 39, 262, 112, edge, 4) +
            point(262, 39, blue, 4.5) +
            point(262, 112, edge) +
            label(302, 48, '沸点较高', blue) +
            label(299, 121, '沸点较低', edge)
          : '') +
        (s > 1 ? dash(130, 39, 192, 39, brick, 2.5, '4 4') + label(162, 25, '氢键', brick, 15) : '') +
        (s === 3 ? ray(149, 87, 107, 87, teal) + ray(174, 87, 216, 87, teal) : '')
    ),
    scene(
      '同一压强下比较氯化氢和碘化氢，两个样品都没有典型分子间氢键。',
      '不要把分子内的 H—X 共价键与相邻分子的作用混在一起。',
      '碘化氢电子较多，电子云更易变形，分子之间的色散力更强。',
      '要让 HI 分子彼此分开需要更多能量，所以 HI 沸点高于 HCl。',
      (s) =>
        rep(2, (i) => {
          const y = 43 + i * 81
          return (
            label(24, y + 6, i ? 'HI' : 'HCl', edge, 16) +
            rep(2, (j) => {
              const x = 72 + j * 142
              return (
                (s > 1
                  ? ellipse(x + 20, y, i ? 55 : 46, i ? 29 : 23, i ? lilac : fog, i ? plum : teal, 1.2)
                  : '') +
                balls(
                  [
                    [x, y, 'H', 10],
                    [x + 40, y, i ? 'I' : 'Cl', i ? 19 : 15],
                  ],
                  [[0, 1]]
                )
              )
            }) +
            (s ? dash(137, y, 197, y, i && s > 1 ? plum : gray, i && s > 1 ? 3 : 1.6, '4 4') : '')
          )
        }) +
        (s > 1 ? label(312, 93, '色散力', plum) : '') +
        (s === 3
          ? ray(161, 105, 124, 105, brick) +
            ray(172, 105, 209, 105, brick) +
            label(309, 123, '较强', brick, 16)
          : '')
    )
  )

  function carbonSheet(x, y) {
    const R = 21,
      vertices = new Map()
    const project = ([a, b]) => [x + a + 0.42 * b, y + 0.55 * b]
    const hex = rep(8, (i) => {
      const row = Math.floor(i / 4)
      const coords = polygon(((i % 4) + row * 0.5) * Math.sqrt(3) * R, 1.5 * row * R, R).map(project)
      coords.forEach((pt) => vertices.set(pt.map(num).join(), pt))
      return skeleton(coords, [], edge, 4, 2)
    })
    return hex + [...vertices.values()].map((pt) => bead(...pt, 3.8, 'slate')).join('')
  }
  duet(
    'C15-1',
    '碳原子的空间骨架与层片',
    '沿碳原子之间的键走一遍。金刚石中的一条路径和石墨层内、层间的路径有何不同？',
    scene(
      '金刚石中每个碳与四个近邻相连。粗楔和虚楔分别表示朝前和向后的键。',
      '聚焦中央碳。四条键各连着一个近邻，近邻还继续连向网络其他部分。',
      '每个碳的四个价电子都参与了成键，成键电子受到共价网络束缚。',
      '常温下缺乏足够的可移动载流子，所以金刚石难导电。',
      (s) => {
        const pts = [
          [42, 42],
          [160, 30],
          [53, 128],
          [173, 123],
        ]
        return (
          rep(4, (i) => {
            const [x, y] = pts[i],
              a = i % 2 ? 0 : 180
            return rep(2, (j) => l(x, y, ...xy(x, y, 29, a - 42 + j * 84), gray, 2))
          }) +
          l(105, 81, 42, 42, edge, 2.6) +
          l(105, 81, 160, 30, edge, 2.6) +
          f('M105 81L47 121L59 135Z', edge) +
          rep(7, (i) =>
            l(113 + i * 9 - i * 0.6, 86 + i * 5.5 + i, 113 + i * 9 + i * 0.6, 86 + i * 5.5 - i, edge, 2.2)
          ) +
          pts.map(([x, y]) => bead(x, y, 12, 'slate')).join('') +
          atom(105, 81, 'C', 16) +
          label(279, 36, '金刚石', edge, 16) +
          (s ? mark(105, 81, 23) + label(278, 72, '四个近邻', teal) : '') +
          (s > 1
            ? pts.map(([x, y]) => point(105 + (x - 105) * 0.52, 81 + (y - 81) * 0.52, brick, 4)).join('') +
              label(278, 103, '价电子参与成键', brick)
            : '') +
          (s === 3
            ? pts.map(([x, y]) => ringAt(105 + (x - 105) * 0.52, 81 + (y - 81) * 0.52, 7.6, brick)).join('') +
              label(279, 142, '常温难导电', edge, 15)
            : '')
        )
      }
    ),
    scene(
      '石墨的每层由碳原子连成连续的六元环网络。上下两层彼此平行。',
      '层内靠共价键连接，而相邻层之间的作用力较弱。',
      '沿层面移动时，层内的六元环仍连成一片，主要改变层间的相对位置。',
      '相邻片层易相对滑动，因而能用作润滑材料。',
      (s) =>
        carbonSheet(49, 110) +
        carbonSheet(s === 3 ? 81 : 56, 46) +
        label(280, 48, '石墨层片', edge, 16) +
        (s
          ? rep(3, (i) => dash(59 + i * 54, 74, 53 + i * 54, 99, blue, 1.5, '3 4')) +
            label(282, 89, '层间作用弱', blue)
          : '') +
        (s > 1 ? ray(53, 20, 178, 20, brick) + ray(177, 157, 52, 157, brick) : '') +
        (s === 3 ? label(281, 139, '相对滑动', brick, 16) : '')
    )
  )
  const cell = (art, inner = false) =>
    group(art, 'data-crystal="cell"' + (inner ? ' data-face-sites="interior"' : ''))
  // V 位于各面的内部，不能把两个点合并成一个面心。对面采用相同切向分数坐标。
  function faceSites(at) {
    return rep(12, (i) => {
      const axis = Math.floor(i / 4),
        q = [0, 0, 0]
      q[axis] = Math.floor((i % 4) / 2)
      q[(axis + 2) % 3] = 0.5
      q[(axis + 1) % 3] = i % 2 ? 0.75 : 0.25
      return group(
        dot(...at(q), 6.4, white) + bead(...at(q), 5.4, 'clay'),
        `data-site="2" data-coord="${q.join(' ')}" data-material="1"`
      )
    })
  }
  duet(
    'C15-2',
    '晶胞中的顶点、体心和面内位置',
    '逐类点亮球心，把顶点、面内和体内的位点分开记录。每个位点由几个晶胞共有？',
    scene(
      '只标出氢化镁晶胞中的 Mg²⁺。球心表示占位，投影不表示真实轴比。',
      '核对八个顶点和一个体心。可以单独突出一类位置再数。',
      '顶点由八个晶胞共享。绿色八小格各为 1/8，蓝色整条对应一个体心。',
      '顶点折合 8 × 1/8 = 1，体心另有 1，合计 2 个 Mg²⁺。',
      (s) => {
        const { rack, atoms, at } = inkCrystal.layout(28, 150, 104)
        return (
          cell(rack + atoms(['jade', null, null, 'jade'], { radius: 9 })) +
          inkCrystal.key(214, 36, 'Mg²⁺', 'jade', 16) +
          (s
            ? mark(...at([0.5, 0.5, 0.5]), 14) +
              mark(...at([0, 0, 0]), 14) +
              start(203, 72, '8 顶点 + 1 体心', edge, 15)
            : '') +
          (s > 1
            ? rep(8, (i) => r(202 + i * 7.5, 82, 6.5, 8, teal)) +
              r(278, 82, 60, 8, blue) +
              start(202, 111, '顶点各计 1/8', teal)
            : '') +
          (s === 3
            ? dim(202, 121, 262, 121, teal, 3) +
              dim(278, 121, 338, 121, blue, 3) +
              start(203, 150, '1 + 1 = 2', brick, 17)
            : '')
        )
      }
    ),
    scene(
      '硅钒化合物晶胞的 Si 在顶点和体心，V 在各个面内，每面有两个。',
      '切换位点可以区分面内的 V 与顶点、体心的 Si。V 不在棱上。',
      '顶点每个计 1/8，体心计 1。面内位点由两个晶胞共享，每个 V 计 1/2。',
      'Si 折合 2 个，V 折合 6 个。化为最简整数比，得 V₃Si。',
      (s) => {
        const { rack, at, atoms } = inkCrystal.layout(22, 156, 109)
        return (
          cell(rack + faceSites(at) + atoms(['azure', null, null, 'azure'], { radius: 7.4 }), true) +
          inkCrystal.key(198, 32, 'Si　顶点和体心', 'azure', 14) +
          inkCrystal.key(198, 60, 'V　每面 2 个', 'clay', 14) +
          (s ? ringAt(...at([0.25, 0.5, 0]), 8, brick) + ringAt(...at([0.75, 0.5, 0]), 8, brick) : '') +
          (s > 1
            ? start(188, 88, 'Si　8 × ⅛ + 1', blue) +
              start(188, 121, 'V　6 × 2 × ½', brick) +
              rep(2, (i) => r(189 + i * 24, 94, 22, 6, blue)) +
              rep(6, (i) => r(189 + i * 24, 127, 10, 6, brick) + r(201 + i * 24, 127, 10, 6, brick))
            : '') +
          (s === 3
            ? rep(2, (i) => dim(189 + i * 72, 139, 259 + i * 72, 139, teal, 3)) +
              label(261, 164, '6 ∶ 2 → V₃Si', teal, 16)
            : '')
        )
      }
    )
  )
  duet(
    'C15-3',
    '晶胞质量和非直角底面的体积',
    '一张图给出粒子数，另一张图给出菱形底面和高度。所求量各要用哪些信息和单位？',
    scene(
      '立方晶胞折合有 8 个钠原子和 4 个氦原子。右侧按数量列出，不表示空间占位。',
      '钠与氦的相对原子质量分别取 23 和 4。题目求的是一个晶胞的质量。',
      '下方的质量条分成钠与氦两段。一摩尔晶胞的质量为 (8 × 23 + 4 × 4) g = 200 g。',
      '用 200 g 除以阿伏加德罗常数的数值，得到一个晶胞的质量。',
      (s) => {
        const { rack } = inkCrystal.layout(18, 128, 84)
        return (
          rack +
          span(18, 102, 142, 'a') +
          rep(2, (i) => {
            const y = 37 + i * 52
            return (
              label(170, y + 5, i ? 'He' : 'Na', edge, 16) +
              rep(i ? 4 : 8, (j) => bead(199 + j * 18, y, i ? 6 : 8, i ? 'azure' : 'ochre')) +
              (s
                ? dim(192, y + 14, i ? 259 : 332, y + 14, teal, 3) +
                  label(232, y + 32, i ? '4 × 4' : '8 × 23', teal)
                : '')
            )
          }) +
          (s === 3 ? ray(151, 119, 118, 95, brick) + label(74, 88, '1 个', teal, 15) : '') +
          (s > 1
            ? r(155, 129, 184 * 0.92, 7, '#cf9643') +
              r(155 + 184 * 0.92, 129, 184 * 0.08, 7, blue) +
              label(242, 159, s === 3 ? 'm = (200 / Nₐ) g' : 'M = 200 g/mol', brick, 16).replace(
                'Nₐ',
                'N<tspan font-size="12" dy="4">A</tspan><tspan dy="-4"> </tspan>'
              )
            : '')
        )
      }
    ),
    scene(
      '左图为菱形底面正视图，右图单独给出柱体的垂直高度。题设长度都用纳米。',
      '底面的两邻边长都是 a，夹角为 120°。垂直于底面的柱高是 c。',
      '菱形的高为 a sin 120°，底面积为 a² sin 120°。再乘柱高 c。',
      '1 nm = 10⁻⁷ cm，体积单位换算因子为 10⁻²¹。体积为 a²c sin 120° × 10⁻²¹ cm³。',
      (s) => {
        const x = 64,
          y = 115,
          a = 88,
          h = (a * Math.sqrt(3)) / 2
        return (
          p(`M${x} ${y}h${a}l${-a / 2} ${-h}h${-a}Z`, teal, 2.1, fog) +
          arc(x, y, 23, -120, 0, teal, 1.8) +
          label(77, 83, '120°', teal) +
          label(112, 134, 'a', edge, 16) +
          label(25, 82, 'a', edge, 16) +
          p('M213 115V25H301V115Z', blue, 2, ice) +
          span(213, 301, 121, 'a', edge, 16) +
          rise(318, 25, 115, 'c', blue) +
          (s
            ? corner(213, 115, 10, -10) +
              l(x, y, x + a, y, teal, 3.3) +
              l(x, y, x - a / 2, y - h, teal, 3.3) +
              label(86, 24, '菱形底面', teal) +
              label(257, 79, '侧视', blue)
            : '') +
          (s === 3
            ? rep(6, (i) => {
                const u = (i + 0.5) / 6
                return l(
                  i === 2 || i === 3 ? 98 : x - (u * a) / 2,
                  y - u * h,
                  x + a - (u * a) / 2,
                  y - u * h,
                  '#80b8aa',
                  1.5
                )
              }) + l(301, 25, 301, 115, brick, 3.1)
            : '') +
          (s > 1
            ? dash(x + a / 2, y - h, x + a / 2, y, brick, 2.1) +
              corner(x + a / 2, y, 9, -9) +
              label(178, 165, s === 3 ? 'a²c sin 120° × 10⁻²¹ cm³' : '底面积 a² sin 120°', brick, 15)
            : '')
        )
      }
    )
  )

  function cellDistance(s, body) {
    const { at, rack, atoms, diag } = inkCrystal.layout(25, 136, 89)
    const from = [0, 0, 0],
      end = [0.5, 0.5, body ? 0.5 : 0],
      via = [0.5, 0.5, 0]
    return (
      cell(
        rack +
          (s > 1 ? diag(body, light) : '') +
          (s ? l(...at(from), ...at(end), brick, 3) : '') +
          (s > 1
            ? dash(...at(from), ...at([0.5, 0, 0]), blue, 2) +
              dash(...at([0.5, 0, 0]), ...at(via), blue, 2) +
              (body ? dash(...at(via), ...at(end), blue, 2) : '')
            : '') +
          atoms(body ? ['slate', null, null, 'clay'] : ['jade', null, 'jade'], { radius: 6.5 })
      ) +
      span(25, 114, 149, body ? '0.30a' : 'a', edge, 18) +
      label(253, 34, body ? '中心与顶点' : '顶点与相邻面心', edge, 16) +
      (s
        ? mark(...at(end), 10) + mark(...at(from), 10) + label(254, 68, body ? '小立方体' : '同一个面', teal)
        : '') +
      (s > 1 ? label(254, 101, body ? '三向各 0.15a' : '两向各 a / 2', blue, 15) : '') +
      (s === 3
        ? corner(...at([0.5, 0, 0]), -8, -8, blue) +
          (body ? l(...at(from), ...at(via), teal, 1.85) + point(...at(via), teal, 3.2) : '') +
          label(255, 140, body ? 'd = 0.15√3 a' : 'd = √2 a / 2', brick, 17)
        : '')
    )
  }
  duet(
    'C15-4',
    '立方体里的两段距离',
    '先在立方体中连起题目指定的两点。哪条线段落在一个面上，哪条穿过了内部？',
    scene(
      '镍原子位于立方晶胞的顶点和面心。取左下顶点和前面的面心。',
      '标出的两个球心处在同一个正方形面内。边长为 a。',
      '在面内沿两个垂直方向各走 a/2，深度不变。距离是面对角线的一半。',
      'd² = (a/2)² + (a/2)²，故 d = √2 a / 2。',
      (s) => cellDistance(s, false)
    ),
    scene(
      '小立方体边长为 0.30a，比较中心与左下顶点。',
      '起点在三条棱的交点，终点在立方体内部。不要把小单元的边长当成 a。',
      '从顶点到中心，沿互相垂直的三个方向各走 0.15a。',
      'd² = 3(0.15a)²，所以 d = 0.15√3 a。',
      (s) => cellDistance(s, true)
    )
  )
  duet(
    'C15-5',
    '配体提供的原子与配离子电荷',
    '各圈出一个完整配体。它连到中心的原子有几个，整个配体又带多少电荷？',
    scene(
      '一个 Pt 配合物中有一分子二胺、一个草酸根和两个羟基配体。连线简图只用于计数。',
      '二胺提供两个 N，草酸根提供两个 O，两个羟基各提供一个 O。',
      '从 Pt 向外逐条数直接配位的原子。要分别计入同一配体的两个配位点。',
      '配位数为 2 + 2 + 1 + 1 = 6。完整配体共四个，按种类只有三种。',
      (s) => {
        if (!s)
          return (
            atom(66, 80, 'Pt', 24, 'slate') +
            label(66, 130, '中心原子', edge, 15) +
            p('M150 35H136V142H150M136 87H116', gray, 2) +
            rep(3, (i) => {
              const y = 35 + i * 52
              return (
                panel(162, y - 16, 99, 32, ['jade', 'iris', 'clay'][i]) +
                label(211, y + 6, ['二胺', '草酸根', '羟基'][i], edge, 16) +
                rep(i === 2 ? 2 : 1, (j) => bead(289 + 29 * j, y, 10, ['jade', 'iris', 'clay'][i]))
              )
            })
          )
        const pts = [
          [62, 49],
          [64, 118],
          [182, 49],
          [182, 118],
          [122, 26],
          [122, 142],
        ]
        return (
          p('M62 49Q12 84 64 118', teal, 4) +
          p('M182 49Q232 84 182 118', plum, 4) +
          (s > 1 ? pts.map(([x, y]) => l(122, 84, x, y, edge, 2.2)).join('') : '') +
          atom(122, 84, 'Pt', 19, 'slate') +
          pts
            .map(([x, y], i) =>
              s ? atom(x, y, i < 2 ? 'N' : 'O', 13) : bead(x, y, 12, i < 2 ? 'azure' : 'clay')
            )
            .join('') +
          label(48, 26, '二胺', teal) +
          label(194, 26, '草酸根', plum) +
          label(274, 61, '羟基 × 2', edge) +
          (s ? label(275, 99, '双齿配体 × 2', teal) : '') +
          (s === 3
            ? pts.map(([x, y]) => point(122 + (x - 122) * 0.56, 84 + (y - 84) * 0.56, brick, 3.3)).join('') +
              label(268, 132, '2 + 2 + 1 + 1', edge) +
              label(269, 160, '配位数 6', brick, 16)
            : '')
        )
      }
    ),
    scene(
      '配离子 [Fe(CN)₅(NO)]²⁻ 中有五个 CN 配体和一个 NO 配体。图中只表示连接与计数，角度不表示空间构型。',
      '按本题约定，NO 计作 +1，每个 CN 计作 −1。括号外给出整体电荷。',
      '设铁的形式氧化数为 x。把五个负电荷和一个正电荷计入内界电荷和。',
      'x − 5 + 1 = −2，解得 x = +2。配位原子总数不能代替配体净电荷。',
      (s) =>
        rep(6, (i) => {
          // 五个氰根均以碳端配位，亚硝酰基以氮端配位。电荷标在完整配体的图例里。
          const angle = -90 + i * 60,
            inside = xy(92, 87, 37, angle),
            outside = xy(92, 87, 67, angle)
          return (
            l(92, 87, ...inside, edge, 2.2) +
            bond(...inside, ...outside, 3, edge, 3.2, 1.5) +
            atom(...inside, i ? 'C' : 'N', 10.5) +
            atom(...outside, i ? 'N' : 'O', 10.5)
          )
        }) +
        atom(92, 87, 'Fe', 15, 'ochre') +
        p('M24 6H14V168H24M160 6H170V168H160', edge, 2) +
        label(185, 19, '2−', edge, 15) +
        label(266, 24, '整体 −2', edge, 16) +
        label(224, 49, s ? 'CN⁻ × 5' : 'CN × 5', teal, 15) +
        label(307, 49, s ? 'NO⁺ × 1' : 'NO × 1', brick, 15) +
        (s
          ? focusBox(76, 5, 32, 61, brick) +
            label(266, 76, s === 1 ? '按配体计电荷' : '5 × (−1) + 1', teal, 15)
          : '') +
        (s > 1
          ? rep(6, (i) => {
              const x = 211 + i * 22
              return (
                l(x - 5, 92, x + 5, 92, i === 5 ? brick : teal, 2.4) +
                (i === 5 ? l(x, 87, x, 97, brick, 2.4) : '')
              )
            }) + label(266, 119, 'x − 5 + 1 = −2', edge, 15)
          : '') +
        (s === 3 ? mark(92, 87, 19) + label(266, 147, 'Fe　+2', brick, 17) : '')
    )
  )
  duet(
    'C16-1',
    '从元素比例到连接方式',
    '把燃烧产物中的碳和氢追溯到样品，再逐一数出两种候选结构中的各类原子。',
    scene(
      '纯烃完全燃烧，得到等物质的量的二氧化碳和水。',
      '两个产物各有 0.20 mol，来源于烃的两种元素分别进入了哪种产物？',
      '每个 CO₂ 给出一个碳的计数，每个 H₂O 给出两个氢的计数。',
      '碳、氢分别为 0.20 和 0.40 mol，得到最简式 CH₂，分子式的倍数未知。',
      (s) =>
        heat(56, 108, 1.6) +
        label(55, 141, '纯烃', edge, 15) +
        ray(83, 78, 154, 42) +
        ray(83, 93, 154, 128) +
        balls(
          [
            [178, 42, 'O'],
            [212, 42, 'C'],
            [246, 42, 'O'],
          ],
          [
            [0, 1, 2],
            [1, 2, 2],
          ]
        ) +
        balls(
          [
            [210, 108, 'O'],
            [182, 130, 'H', 11],
            [238, 130, 'H', 11],
          ],
          [
            [0, 1],
            [0, 2],
          ]
        ) +
        (s
          ? dash(263, 42, 273, 42, edge) +
            dash(253, 128, 273, 128, edge) +
            dim(344, 43, 344, 125, edge, 4) +
            label(304, 47, '0.20 mol', edge) +
            label(304, 129, '0.20 mol', edge)
          : '') +
        (s > 1 ? mark(212, 42, 17) + mark(182, 130, 15) + mark(238, 130, 15) : '') +
        (s === 3
          ? p('M172 145v3h76v-3', brick, 1.7) + label(180, 164, 'C ∶ H = 1 ∶ 2　最简式 CH₂', brick, 15)
          : '')
    ),
    scene(
      '两个候选物为环氧丙烷和丙酮。样品最简式为 C₃H₆O。',
      '相对分子质量为 58。下方三段分别是碳、氢、氧对最简式相对质量的贡献。',
      '两个候选物均有三个碳、六个氢、一个氧。左侧氧在三元环内，右侧氧构成羰基。',
      '分子式相同，连接方式不同。仅凭元素组成和分子质量不能区分二者。',
      (s) =>
        label(178, 23, s ? '3 × 12 + 6 + 16 = 58' : '最简式 C₃H₆O', edge, 16) +
        split(180, 36, 110) +
        (s === 1 ? r(64, 154, 144, 8, gray) + r(208, 154, 24, 8, teal) + r(232, 154, 64, 8, brick) : '') +
        label(88, 136, '环氧丙烷', edge) +
        label(265, 136, '丙酮', edge) +
        (s > 1
          ? p('M65 97L91 51L118 97H65L29 80', edge, 2.5) +
            atom(91, 51, 'O', 13) +
            p('M216 108L266 82L316 108', edge, 2.5) +
            bond(266, 82, 266, 45, 2) +
            atom(266, 45, 'O', 13)
          : rep(2, (i) => bottle(89 + i * 176, 111, '样品', 'water', 0.91))) +
        (s === 3 ? mark(91, 51, 16) + mark(266, 45, 16) + label(179, 163, '同分异构体', brick, 15) : '')
    )
  )
  duet(
    'C16-2',
    '质谱峰和氢谱积分',
    '指出质谱的横坐标和氢谱的积分范围。每张图给出的数字，是峰的位置还是峰的面积？',
    scene(
      '古酒中一种有机成分的质谱。只标出题目已确认的分子离子峰。',
      '分子离子峰出现在 m/z = 46，对应一个单位正电荷。峰高不表示分子质量。',
      '单电荷分子离子的 z = 1，所以 m/z 的数值反映分子的相对质量。',
      '可得到相对分子质量约为 46。这个数值不能唯一确定分子结构。',
      (s) =>
        axes(40, 134, 338, 15, 'm/z', '相对强度', 50, 25) +
        rep(
          5,
          (i) =>
            l(40 + i * 50, 134, 40 + i * 50, 140, gray, 1.5) +
            (i ? t(40 + i * 50, 157, String(10 * i), edge, 13) : '')
        ) +
        l(270, 134, 270, 40, teal, 3.1) +
        label(270, 155, '46', teal, 15) +
        (s ? mark(270, 40, 9) + label(195, 41, '分子离子', teal) + label(208, 74, 'z = 1', edge, 16) : '') +
        (s > 1
          ? ray(285, 47, 285, 133, brick) +
            (s === 3 ? ringAt(270, 151, 14, brick) : '') +
            label(139, 104, s === 3 ? '相对分子质量 ≈ 46' : 'm/z = 46', brick, 16)
          : '')
    ),
    scene(
      '氢谱中有三组信号，峰位只示意先后。题中已排除重叠与交换干扰。',
      '彩色折线示意积分的台阶高度。三组积分之比为 3∶2∶1。',
      '按同一比例读每一段的积分增量。看的是峰面积，不是最高点。',
      '三组信号支持三类氢，相对个数为 3∶2∶1。不能仅由此确定分子总质量。',
      (s) =>
        arrow(337, 134, 23, 134, edge, 1.7, 7) +
        label(72, 158, '化学位移 δ', edge) +
        rep(3, (i) => {
          const x = 79 + i * 101,
            h = [70, 51, 71][i],
            width = (109 * (3 - i)) / h
          return curve((a) => [x + a, 134 - h * Math.exp(-((a / width) ** 2))], -27, 27, blue, 1.9, 100)
        }) +
        (s
          ? p('M35 99H57L101 57H159L201 29H260L302 15H327', teal, 2.2) +
            label(43, 79, '3', teal, 16) +
            label(147, 48, '2', teal, 16) +
            label(247, 22, '1', teal, 16)
          : '') +
        (s > 1
          ? rep(3, (i) => dim(112 + 99 * i, [99, 57, 29][i], 112 + 99 * i, [57, 29, 15][i], brick, 4))
          : '') +
        (s === 3
          ? rep(3, (i) => rep(3 - i, (j) => r(122 + 99 * i, [99, 57, 29][i] - 13 - j * 14, 8, 12, brick))) +
            label(240, 160, '三类氢　3 ∶ 2 ∶ 1', brick, 15)
          : '')
    )
  )

  function separatingFunnel(s) {
    const outline = 'M84 13V28C38 51 59 86 88 104V133H96V104C125 86 146 51 100 28V13'
    return (
      p(outline, edge, 2, '#effafa') +
      f('M65 48H119Q124 58 122 69H62Q60 58 65 48Z', s > 1 ? '#c8ecf4' : '#e1e9ea') +
      f('M62 69H122Q118 84 95 104V116H89V104Q66 84 62 69Z', s > 1 ? '#f3dfa5' : '#d6e2e4') +
      l(62, 69, 122, 69, edge, 1.5) +
      p(outline, edge, 2) +
      l(78, 13, 106, 13, edge, 3) +
      panel(79, 110, 26, 11, 'slate') +
      g(92, 115, strip(-8, -2, 16, 5, 'ochre'), s === 3 ? 90 : 0) +
      (s < 3 ? panel(79, 5, 26, 10, 'sand') : '') +
      vessel(92, 167, 71, 27, s === 3 ? 0.42 : 0, '#f3dfa5', '', false) +
      (s === 3 ? droplet(92, 140, '#f3dfa5', 0.64) : '')
    )
  }
  duet(
    'C16-3',
    '浸取后的过滤和洗涤后的分层',
    '先标出要保留的物质在哪一相。两次分离的对象是固体与液体，还是两种不相混的液体？',
    scene(
      '黄花蒿经石油醚浸取，得到植物残渣和含青蒿素的液体。',
      '青蒿素已溶于石油醚，植物残渣不溶。先标出过滤前的两种状态。',
      '不溶残渣被滤纸截留，溶解的青蒿素随石油醚通过滤纸。',
      '要保留滤液，再把青蒿素与溶剂分离。单靠过滤得不到纯青蒿素。',
      (s) =>
        vessel(
          61,
          118,
          88,
          63,
          0.73,
          '#eae6ab',
          rep(10, (i) =>
            g(15 + ((i * 23) % 59), 24 + ((i * 17) % 32), r(-6, -2, 13, 5, i % 2 ? pine : teal), i * 31)
          )
        ) +
        bench(119, 109, 6) +
        label(61, 153, '浸取物', edge) +
        react(119, 84, 168, '过滤') +
        vessel(234, 151, 90, 57, 0.43, '#f5edb3', '', false) +
        p('M140 18H256L204 70V103L194 110V70Z', edge, 2, ice) +
        p('M154 25L199 65L243 25Z', gray, 1.3, ivory) +
        rep(9, (i) => g(177 + i * 5, 34 + (i % 3) * 3, r(-5, -2, 11, 5, i % 2 ? teal : pine), i * 29)) +
        droplet(197, 117, '#f5edb3', 0.72) +
        (s
          ? label(66, 29, '石油醚', teal) +
            dash(66, 36, 67, 78) +
            label(296, 39, '植物残渣', edge) +
            dash(219, 36, 255, 36)
          : '') +
        (s > 1 ? ray(200, 49, 200, 88, blue) + label(302, 85, '溶解态', blue) : '') +
        (s === 3 ? label(234, 143, '留滤液', brick, 15) + mark(234, 138, 25) : '')
    ),
    scene(
      '粗溴苯经水洗后静置分层。两层先用相近的浅色表示，待判断组成。',
      '有机相密度为 1.49 g/cm³，水相为 1.05 g/cm³。溴苯主要在有机相。',
      '静置时密度较大的有机相在下层。色块只用来区分液层。',
      '打开上口通气，从下口放出下层溴苯。界面到达旋塞附近时换接收容器。',
      (s) =>
        separatingFunnel(s) +
        label(244, 22, '密度 / (g·cm⁻³)', edge) +
        (s === 1
          ? rep(2, (i) => {
              const x = 194 + i * 101,
                h = (i ? 1.05 : 1.49) * 52
              return (
                r(x - 22, 133 - h, 44, h, i ? '#c8ecf4' : '#f3dfa5') +
                l(x - 22, 133 - h, x + 22, 133 - h, i ? blue : teal, 2.1) +
                label(x, 126 - h, i ? '1.05' : '1.49', edge, 16) +
                label(x, 153, i ? '水相' : '有机相', edge)
              )
            }) + l(151, 133, 332, 133, gray, 1.8)
          : s > 1
            ? label(240, 61, '水相　1.05', blue, 16) + label(240, 97, '有机相　1.49', teal, 16)
            : label(234, 81, '静置分层', edge, 16)) +
        (s > 1 ? dash(118, 57, 181, 57, blue) + dash(105, 84, 173, 93, teal) : '') +
        (s === 3 ? ray(152, 110, 152, 148, brick) + label(250, 144, '从下口放出', brick, 16) : '')
    )
  )
  // 碳骨架的边按连接表绘制。高亮路径从起点到终点，不重复经过节点。
  function mainChain(s, short) {
    const nodes = short
      ? [
          [46, 99],
          [110, 64],
          [174, 99],
          [238, 64],
          [110, 25],
        ]
      : [
          [33, 84],
          [87, 54],
          [141, 84],
          [195, 54],
          [249, 84],
          [87, 17],
          [195, 114],
          [249, 144],
        ]
    const edges = short
      ? [
          [0, 1],
          [1, 2],
          [2, 3],
          [1, 4],
        ]
      : [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [1, 5],
          [3, 6],
          [6, 7],
        ]
    const route = short ? [0, 1, 2, 3] : [0, 1, 2, 3, 6, 7]
    return (
      edges.map(([a, b]) => l(...nodes[a], ...nodes[b], edge, 2.8)).join('') +
      (s > 1
        ? route
            .slice(1)
            .map((b, i) => l(...nodes[route[i]], ...nodes[b], teal, 6))
            .join('')
        : '') +
      nodes
        .map(
          ([x, y], i) =>
            bead(x, y, 11, s > 1 && route.includes(i) ? 'jade' : 'slate') +
            (s === 3 && route.includes(i) ? label(x, y + 5, String(route.indexOf(i) + 1), edge, 14) : '')
        )
        .join('') +
      (s
        ? short
          ? focusBox(26, 10, 232, 108, teal) + label(307, 102, '共 5 个碳', teal)
          : mark(33, 84, 17) + mark(249, 144, 17)
        : '') +
      (s === 3
        ? nodes.map(([x, y], i) => (route.includes(i) ? '' : ringAt(x, y, 15, brick))).join('') +
          (short ? label(181, 146, '2-甲基丁烷', brick, 16) : label(91, 136, '6 个连续的碳', brick, 15))
        : label(short ? 177 : 106, short ? 146 : 139, short ? '核对主链与总数' : '每个球代表一个碳', edge))
    )
  }
  duet(
    'C17-1',
    '主链的走向与模型的总碳数',
    '从不同端点出发描出连续碳链，每次都不重复经过同一个碳。哪些碳留在链外？',
    scene(
      '展开支链烷烃的碳骨架。球只代表碳原子，氢原子省略。',
      '从左端出发，终点在乙基支路的末端。沿键连续走，不重复经过同一个碳。',
      '走过第四个碳后向下转入乙基。未标绿的两个甲基都不在选取的主链上。',
      '这条路径有六个碳，余下两个甲基在 2、4 位，对应 2,4-二甲基己烷。',
      (s) => mainChain(s, false)
    ),
    scene(
      '模型有一处支链。核对标牌“2-甲基戊烷”是否与模型相符。',
      '模型中碳球总共五个。主链碳和支链碳都要算入总数。',
      '最长连续路径经过四个碳，剩下一碳形成甲基。编号从离支链近的一端开始。',
      '丁烷主链加一个甲基共五个碳，应标作 2-甲基丁烷。',
      (s) => mainChain(s, true)
    )
  )
  function doubleEnds(s, terminal) {
    // 双键碳按平面三角形展开。两端各留一条竖向比较通道，横向色带只在作答后出现。
    const a = 63,
      h = (a * Math.sqrt(3)) / 2
    return (
      (s > 1 && !terminal ? r(27, 9, 306, 37, fog) : '') +
      bond(149, 80, 211, 80, 2, edge, 7, 2.5) +
      rep(2, (i) => {
        const x = i ? 225 : 135,
          dx = i ? 1 : -1
        return (
          rep(2, (j) => {
            const u = x + (dx * a) / 2,
              v = 80 + (j ? h : -h)
            const group = j || (i && terminal) ? 'H' : i ? 'R′' : 'R'
            return (
              l(x, 80, u, v, edge, 2.1) +
              (group === 'H'
                ? atom(u, v, 'H', 11)
                : panel(u - 16, v - 12, 32, 24, 'jade') + label(u, v + 6, group, teal, 17)) +
              (s > 1 && i && terminal ? mark(u, v, 15) : '')
            )
          }) + atom(x, 80, 'C', 14)
        )
      }) +
      (s ? dash(180, 47, 180, 66, gray, 1.6) + dash(180, 94, 180, 137, gray, 1.6) : '') +
      (s > 1 ? (terminal ? label(180, 31, '右端', edge) : label(180, 32, '两条碳链', teal)) : '') +
      (s === 3
        ? (terminal ? p('M279 26h14v108h-14', brick, 2) : dash(114, 134.56, 245, 134.56, teal, 1.9)) +
          label(180, 164, terminal ? '两个 H 相同' : '碳链同侧，顺式', brick, 16)
        : '')
    )
  }
  duet(
    'C17-2',
    '末端双键与长链内部的双键',
    '分别看双键左、右两端，每一端接着哪两个基团？再看两条碳链位于双键的哪一侧。',
    scene(
      '把 R—CH=CH₂ 两端的原子和基团全部摊开。R 表示有机基团。',
      '先左右分开，只比较同一双键碳连接的那两个基团。',
      '右端连接两个相同的氢，交换上下位置也得不到另一个结构。',
      '右端不满足连接两种不同基团的条件，因此这条双键没有顺反异构。',
      (s) => doubleEnds(s, true)
    ),
    scene(
      '图中 R 与 R′ 是芥酸双键两端的碳链，题设给出它们位于同侧。',
      '两端碳各连一个氢和一条碳链。先看双键每一端，再看两条链的相对位置。',
      '两端各自的两个基团不同，可以比较顺反。绿色区域标出两条非氢碳链。',
      '两条碳链同侧，两个氢也同侧，因此是顺式构型。',
      (s) => doubleEnds(s, false)
    )
  )
  const phenyl = (x, y, z = 35) => ring(x, y, z, [0, 2, 4], ink, ink, 0)
  duet(
    'C17-3',
    '溴水振荡与液溴反应',
    '先核对用的是溴水还是液溴，再找催化剂。两图中，颜色和产物分别提供了哪些证据？',
    scene(
      '苯和甲苯分别与少量溴水振荡后静置，均为上层有色、水层颜色变浅。',
      '常温、避光、无催化剂。上层是密度较小的有机相。',
      '溴在两种有机相里都较易溶解，颜色主要转移到上层。',
      '两管现象都能用萃取解释，不能凭这一现象断定苯环上发生取代。',
      (s) =>
        rep(2, (i) => {
          const x = 60 + i * 236
          return (
            tube(
              x,
              139,
              '#fbf0db',
              108,
              53,
              0.51,
              r(-24, -84, 48, 28, '#e69246') + l(-24, -56, 24, -56, edge, 1.6)
            ) + label(x, 161, i ? '甲苯' : '苯', edge, 16)
          )
        }) +
        (s
          ? label(178, 28, '避光，无催化剂', edge) +
            label(179, 74, '有机相', brick) +
            label(179, 117, '水相', blue) +
            rep(
              2,
              (i) =>
                dash(89 + i * 146, 70, 139 + i * 128, 70, brick) +
                dash(89 + i * 146, 113, 139 + i * 128, 113, blue)
            )
          : '') +
        (s > 1 ? rep(2, (i) => ray(60 + i * 236, 109, 60 + i * 236, 62, brick)) : '') +
        (s === 3
          ? rep(2, (i) =>
              rep(2, (j) => {
                const x = 46 + i * 236 + 25 * j
                return bead(x, 74, 5, 'clay') + bead(x + 6, 65, 5, 'clay')
              })
            ) + label(178, 151, '都能萃取溴', teal, 15)
          : '')
    ),
    scene(
      '苯与液溴在溴化铁催化下反应，产物之一为溴苯。',
      '一分子溴有两个溴原子。把苯环上被取代的那个氢单独标出来。',
      '一个溴接到原来连氢的位置，另一个溴与离开的氢配对。',
      '另一个产物是 HBr。核对反应前后氢和溴的原子个数。',
      (s) =>
        phenyl(48, 54, 32) +
        l(80, 54, 97, 54, edge, 2.3) +
        atom(109, 54, 'H', 11) +
        balls(
          [
            [46, 128, 'Br', 16],
            [91, 128, 'Br', 16],
          ],
          [[0, 1]]
        ) +
        react(144, 78, 217, 'FeBr₃') +
        phenyl(265, 54, 32) +
        l(297, 54, 314, 54, edge, 2.1) +
        atom(331, 54, 'Br', 15) +
        (s ? mark(109, 54, 16) + mark(91, 128, 20) : '') +
        (s > 1
          ? dash(104, 111, 140, 87, teal) + mark(331, 54, 20, teal) + label(173, 120, '余下 H、Br', edge)
          : '') +
        (s === 3
          ? balls(
              [
                [262, 128, 'H', 11],
                [303, 128, 'Br', 16],
              ],
              [[0, 1]]
            ) + label(287, 163, 'HBr', brick, 16)
          : '')
    )
  )

  // 有机反应中，先用同一位置的碳骨架追踪原子，再在模型层标出键的改变。
  duet(
    'C18-1',
    '卤代烃遇到两种碱液',
    '在碳骨架上标出卤素的位置，再核对溶剂。反应后哪些键发生了变化，卤素去了哪里？',
    scene(
      '1,2,3-三氯丙烷与足量氢氧化钠水溶液反应，三处氯都被替换。',
      '按一个分子标记含氯的位置。注意每条 C—Cl 键与碳链的连接处。',
      '一个氯换成一个羟基，同一位置消耗一份 OH⁻，另生成一份 NaCl。',
      '三个位置各反应一次。每摩尔原料消耗 3 mol NaOH，碳链不变。',
      (s) =>
        label(178, 22, s > 1 ? '水解后的三碳骨架' : 'NaOH 水溶液', teal, 16) +
        rep(3, (i) => {
          const x = 66 + 114 * i
          return (
            (i ? l(x - 92, 60, x - 21, 60, edge, 2.6) : '') +
            ion(x, 60, i === 1 ? 'CH' : 'CH₂', ink, 19) +
            l(x, 74, x, 98, s > 1 ? teal : edge, 2.5) +
            (s > 1 ? ion(x, 113, 'OH', teal, 18) : atom(x, 114, 'Cl', 15)) +
            (s === 1 ? mark(x, 114, 21) : s === 2 ? label(x, 158, '1 份碱', brick, 15) : '')
          )
        }) +
        (s === 3
          ? rep(3, (i) => p('M' + (46 + 114 * i) + ' 126v6h40v-6', brick, 1.75)) +
            label(180, 157, '1 + 1 + 1 = 3 mol', brick, 18)
          : '')
    ),
    scene(
      '溴乙烷在 NaOH 的乙醇溶液中加热，生成乙烯。沿着溴原子追踪去向。',
      '溴与碳相连。图中展开邻碳的一个氢，另外四个氢仍写在 CH₂ 中。',
      '邻碳失去一个氢，溴所在的碳断开 C—Br 键，两碳间形成双键。',
      '溴以 Br⁻ 留在反应液中。要检验它，应取反应后的液体。',
      (s) =>
        label(102, 25, s > 1 ? '乙烯' : '溴乙烷', edge, 16) +
        ion(48, 76, 'CH₂', ink, 18) +
        ion(158, 76, 'CH₂', ink, 18) +
        bond(71, 76, 135, 76, s > 1 ? 2 : 1, s > 1 ? teal : edge, 6, 2.6) +
        (s < 2
          ? l(48, 90, 48, 118, edge, 2) +
            l(158, 90, 158, 116, edge, 2) +
            atom(48, 132, 'H') +
            atom(158, 132, 'Br', 16)
          : label(106, 135, '生成 H₂O', teal, 16)) +
        (s === 1 ? mark(158, 132, 22) + mark(48, 132, 18) : '') +
        vessel(279, 118, 104, 68, 0.65, 'water', s === 3 ? ion(53, 43, 'Br⁻', brick, 18) : '', false) +
        panel(217, 119, 124, 22, 'slate') +
        r(229, 124, 55, 11, ice) +
        r(236, 128, 39, 3, teal) +
        bead(321, 130, 8, 'ochre') +
        label(279, 162, '水浴加热', edge) +
        label(280, 28, 'NaOH / 乙醇', teal, 15) +
        (s > 1 ? ray(191, 95, 230, 94, brick) : '') +
        (s === 3 ? mark(280, 93, 21) : '')
    )
  )
  function alcohol(x, y, benzyl, oxidized = false) {
    return (
      phenyl(x, y, 30) +
      l(x + 30, y, x + 54, y, edge, 2.3) +
      (benzyl
        ? ion(x + 76, y, oxidized ? 'CH' : 'CH₂', edge, 17) +
          bond(x + 96, y, x + 120, y, oxidized ? 2 : 1, oxidized ? brick : edge, 5, 2.2)
        : '') +
      ion(x + (benzyl ? 139 : 74), y, oxidized ? 'O' : 'OH', brick, 17)
    )
  }
  duet(
    'C18-2',
    '比较苯环与羟基之间的连接',
    '顺着羟基的氧向碳骨架看。它直接连着芳环，还是先遇到一个亚甲基？',
    scene(
      '上方为苯酚，下方为苯甲醇。两份样品各加氯化铁溶液。',
      '从两个 OH 分别向左看，哪一个氧紧挨着苯环上的碳？',
      '上方是酚羟基，能与 Fe³⁺ 形成有色配合物。下方氧与侧链饱和碳连接。',
      '出现特征显色的是苯酚。苯甲醇虽然也有苯环，却属于醇。',
      (s) =>
        rep(2, (i) => {
          const y = 44 + 86 * i
          return (
            alcohol(46, y, !!i) +
            tube(306, y + 30, s === 3 && !i ? '#a981cd' : '#f6ecc4', 59, 37, 0.57) +
            (s ? focusBox(i ? 99 : 68, y - 19, i ? 110 : 74, 38, teal) : '') +
            (s > 1
              ? (i ? l(105, y + 12, 141, y + 12, blue, 2.8) : l(77, y, 99, y, teal, 3.8)) +
                label(248, y + 5, i ? '醇' : '酚', i ? blue : teal, 17)
              : '')
          )
        }) + label(310, 88, 'FeCl₃', edge, 14)
    ),
    scene(
      '从苯甲醇的侧链开始，参照乙醇被氧化为乙醛的过程。',
      '把碳上的一个氢和羟基上的氢分别画出。CuO 只参与题设的一步氧化。',
      '氧和与它相连的碳各失去一个氢，原有的 C—O 单键变成双键。',
      '苯环保留，侧链从 —CH₂OH 变为 —CHO，产物为苯甲醛。',
      (s) =>
        phenyl(54, 84, 40) +
        l(94, 84, 133, 84, edge, 2.4) +
        ion(154, 84, 'CH', ink, 18) +
        bond(175, 84, 220, 84, s > 1 ? 2 : 1, s > 1 ? teal : edge, 6, 2.5) +
        atom(236, 84, 'O', 15) +
        (s < 2
          ? l(154, 70, 154, 43, edge, 2) +
            atom(154, 29, 'H') +
            l(251, 84, 286, 84, edge, 2) +
            atom(300, 84, 'H')
          : '') +
        (s === 1 ? mark(154, 29, 19) + mark(300, 84, 19) : '') +
        (s > 1 ? mark(198, 84, 17, teal) + label(202, 38, '各去一个 H', brick, 16) : '') +
        (s === 3 ? focusBox(132, 60, 126, 48, brick) + l(192, 110, 192, 132, brick, 1.7) : '') +
        label(184, 154, s === 3 ? 'C₆H₅CHO' : 'CuO，加热', s === 3 ? brick : edge, 17)
    )
  )
  // α-D-吡喃葡萄糖。开链投影从上至下依次为醛基、四个手性碳和羟甲基。
  function glucose(s) {
    const pts = [
      [136, 81],
      [111, 118],
      [56, 118],
      [29, 81],
      [56, 46],
      [111, 46],
    ]
    return (
      skeleton(pts, [], edge, 4, 2.5) +
      atom(111, 46, 'O', 12) +
      rep(5, (i) => {
        const [x, y] = pts[i],
          d = i === 2 || i === 4 ? -1 : 1
        return (
          l(x, y, x, y + d * (i === 0 || i === 3 ? 22 : 21), edge, 2) +
          ion(x, y + d * 30, i === 4 ? 'CH₂OH' : 'OH', teal, 14)
        )
      }) +
      (s ? label(147, 69, '1', brick, 14) + label(45, 49, '5', brick, 14) : '') +
      (s < 2
        ? label(238, 78, '溶液中', edge, 16) +
          label(238, 107, '环状占多数', teal, 16) +
          (s ? focusBox(91, 29, 68, 65) : '')
        : dash(112, 59, 140, 45, brick, 2) +
          equilibrium(160, 86, 207) +
          l(282, 27, 282, 145, edge, 2) +
          ion(282, 18, 'CHO', brick, 16) +
          ion(282, 157, 'CH₂OH', edge, 15) +
          rep(4, (i) => {
            const y = 44 + i * 28
            return (
              l(253, y, 311, y, edge, 2.2) +
              ion(235, y, i === 1 ? 'HO' : 'H', i === 1 ? teal : ink, 15) +
              ion(329, y, i === 1 ? 'H' : 'OH', i === 1 ? ink : teal, 15)
            )
          }) +
          (s === 3
            ? focusBox(253, 5, 57, 26) + label(199, 24, '银镜反应', brick, 14) + ray(251, 17, 235, 17, brick)
            : ''))
    )
  }
  duet(
    'C18-3',
    '乙醛和环状葡萄糖的银镜实验',
    '圈出乙醛里参加反应的部位。葡萄糖在水中的结构是否只限于图示的环状形式？',
    scene(
      '取 0.010 mol 乙醛，与足量银氨溶液完全反应。',
      '乙醛中只有一处 —CHO。先圈出与同一个碳直接相连的氧和氢。',
      '醛基氧化为羧酸盐时转移两个电子。每个 Ag⁺ 只接收一个电子。',
      '每摩尔乙醛析出两摩尔银。0.010 mol × 2 = 0.020 mol。',
      (s) =>
        ion(40, 84, 'CH₃', edge, 18) +
        l(63, 84, 91, 84, edge, 2.4) +
        atom(107, 84, 'C', 15) +
        bond(107, 69, 107, 42, 2, edge, 6, 2.2) +
        atom(107, 28, 'O', 14) +
        l(122, 84, 152, 84, edge, 2.4) +
        atom(166, 84, 'H', 13) +
        label(105, 140, '0.010 mol', edge, 16) +
        (s ? focusBox(83, 8, 102, 102, teal) : '') +
        tube(
          310,
          139,
          'water',
          114,
          61,
          0.89,
          s === 3 ? rep(2, (i) => p('M' + (i ? 26 : -26) + ' -73v46', gray, 4)) : ''
        ) +
        (s > 1
          ? rep(
              2,
              (i) =>
                react(196, 51 + i * 49, 276, 'e⁻', blue) +
                ion(310, 51 + i * 49, s === 3 ? 'Ag' : 'Ag⁺', edge, 16)
            )
          : '') +
        (s === 3 ? label(268, 161, '0.020 mol Ag', brick, 16) : '')
    ),
    scene(
      '水溶液中的葡萄糖以环状结构为主。图示其中的 α 型，省略碳上的氢。',
      '从环内的氧出发，分清与它连接的 1 号和 5 号碳。注意“多数”的含义。',
      '环氧与 1 号碳间的键可断开，形成少量含醛基的链状葡萄糖。',
      '链状分子发生银镜反应后，环链平衡继续向开链方向移动，补充醛基。',
      glucose
    )
  )

  // 七叶亭用共用一条边的两个六元环构造。左侧 6、7 位各连一个羟基，右侧为内酯。
  // 用同一组颜色追踪开环新生的羟基和原有的羟基。计量示意省略钠离子。
  function openedLactone(aromatic, final) {
    if (!aromatic)
      return (
        p('M41 75L75 95L110 75L145 95L179 75', edge, 2.5) +
        ion(30, 70, 'HO', teal, 17) +
        ion(199, 70, 'COO⁻', brick, 17) +
        label(110, 126, '开环后的碳链', edge) +
        focusBox(12, 53, 37, 33, teal) +
        focusBox(174, 53, 53, 33, brick) +
        label(290, 45, '酯键水解', edge, 15) +
        label(288, 73, '1 份碱', brick, 16) +
        label(287, 108, '醇羟基', teal, 15) +
        (final
          ? dash(31, 87, 31, 151, teal) +
            start(42, 156, '保留 OH', teal, 14) +
            label(263, 151, '合计 1 mol', brick, 17)
          : '')
      )
    const x = 77,
      y = 86,
      z = 38,
      pts = polygon(x, y, z)
    return (
      ring(x, y, z, [1, 3, 5], edge, edge) +
      rep(2, (i) => {
        const [u, v] = pts[i ? 4 : 5]
        return (
          l(u, v, u - 15, v + (i ? 9 : -9), edge, 2.2) +
          ion(u - 25, v + (i ? 14 : -14), final ? '⁻O' : 'HO', blue, 16)
        )
      }) +
      l(...pts[1], 135, 53, edge, 2.3) +
      ion(146, 48, final ? 'O⁻' : 'OH', teal, 16) +
      l(...pts[2], 148, 127, edge, 2.4) +
      bond(148, 127, 186, 105, 2, edge, 5, 2.2) +
      l(186, 105, 186, 79, edge, 2.4) +
      start(180, 74, 'COO⁻', brick, 16) +
      focusBox(129, 32, 34, 31, teal) +
      label(289, 34, '酯键水解', edge, 15) +
      label(289, 60, '1 份碱', brick, 16) +
      label(289, 95, '酚羟基', teal, 15) +
      (final
        ? rep(2, (i) => r(258 + i * 17, 104, 14, 8, blue)) +
          r(292, 104, 14, 8, teal) +
          r(315, 104, 14, 8, brick) +
          label(270, 147, '1 + 3 = 4 mol', brick, 17)
        : label(286, 121, '原有 2 + 新生 1', edge, 14)) +
      label(99, 158, final ? '完全反应后' : '开环计量示意', edge, 14)
    )
  }
  function lactone(s, aromatic) {
    if (s > 1) return openedLactone(aromatic, s === 3)
    const x = aromatic ? 152 : 97,
      y = 87,
      z = aromatic ? 39 : 51
    const pts = polygon(x, y, z, aromatic ? 6 : 5),
      [a, b] = pts
    const ox = xy(...b, aromatic ? 35 : 38, aromatic ? -30 : -18)
    return (
      (aromatic
        ? ring(x - Math.sqrt(3) * z, y, z, [1, 3, 5], edge, edge) +
          rep(2, (i) => {
            const [u, v] = xy(x - Math.sqrt(3) * z, y, z, i ? 150 : 210)
            return (
              l(u, v, u - 16, v + (i ? 10 : -10), edge, 2.2) + ion(u - 29, v + (i ? 15 : -15), 'HO', blue, 15)
            )
          })
        : '') +
      skeleton(pts, aromatic ? [2] : [], edge, 5, 2.3, edge, aromatic ? [4] : []) +
      atom(...a, 'O', 12) +
      bond(...b, ...ox, 2, edge, 5, 2.1) +
      atom(...ox, 'O', 12) +
      (s ? mark((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, aromatic ? 8 : 12) : '') +
      label(277, 98, aromatic ? '七叶亭' : '内酯示例', edge, 16)
    )
  }
  duet(
    'C18-4',
    '两类内酯开环后羟基的位置',
    '标出原有的羟基和内酯中的氧。开环后新增的羟基分别连在哪一种碳原子上？',
    scene(
      '示例为只含一个酯基的内酯，开环后羟基连在饱和碳上。',
      '标记羰基碳与环内氧之间的单键，观察这个氧另一侧连着哪种碳。',
      '酯键皂化消耗一份碱。开环新生的醇羟基不再按酚羟基计量。',
      '每摩尔该内酯只需 1 mol NaOH。产物是羟基羧酸的钠盐，图中省略 Na⁺。',
      (s) => lactone(s, false)
    ),
    scene(
      '七叶亭的苯环上原有两个羟基，右侧是含氧的内酯环。',
      '酯键断开后，原先在环内的氧还连着芳环，题设说明会再生一个酚羟基。',
      '先按开环计一份碱。再数两个原有酚羟基与一个新生酚羟基。图示只为计量，不表示反应顺序。',
      '酯键开环用 1 份碱，原有的两个和新生的一个酚羟基再用 3 份。每摩尔七叶亭共需 4 mol NaOH，图中省略 Na⁺。',
      (s) => lactone(s, true)
    )
  )
  function protect(s, benzyl) {
    return (
      rep(3, (i) => {
        const y = 30 + i * 56
        return (
          (i ? ray(27, y - 40, 27, y - 17, gray) : '') +
          bead(27, y, 11, i === 1 ? 'ochre' : 'jade') +
          (benzyl ? ion(81, y, 'Ar', edge, 17) : ion(84, y, 'HO—R', edge, 17)) +
          l(benzyl ? 98 : 115, y, 135, y, edge, 2) +
          ion(153, y, benzyl ? 'O' : i === 1 ? 'NH' : 'NH₂', teal, 17) +
          (benzyl || i === 1
            ? l(170, y, 200, y, edge, 2) +
              start(207, y + 5, i === 1 ? (benzyl ? 'CH₂C₆H₅' : 'Boc') : 'H', i === 1 ? brick : ink, 17)
            : '') +
          (s > 0 && i === 1 ? focusBox(130, y - 20, benzyl ? 170 : 121, 40) : '') +
          (s > 1 && i !== 1 ? mark(benzyl ? 213 : 153, y, benzyl ? 20 : 24, teal) : '')
        )
      }) +
      (s === 3
        ? ray(318, 86, 318, 124, teal) +
          dash(benzyl ? 236 : 174, 30, 318, 30, teal) +
          dash(318, 30, 318, 86, teal) +
          end(346, 149, benzyl ? '恢复酚羟基' : '恢复氨基', teal, 15)
        : '')
    )
  }
  duet(
    'C18-5',
    '路线中先引入再脱去的基团',
    '在起始物、中间体和产物中追踪同一个氮或氧。哪一段路线改变了它所连的基团？',
    scene(
      '同一骨架上有羟基和氨基。沿合成路线只追踪两处官能团，R 代表其余骨架。',
      '中间步骤出现 Boc。看它与哪个原子相连，再对照首尾两行。',
      '氨基上的一个氢被 Boc 取代后，氨基暂时变成氨基甲酸酯，氮的反应性降低。',
      '经后续步骤恢复 —NH₂。引入 Boc 是为了使氨基在中途不干扰目标反应。',
      (s) => protect(s, false)
    ),
    scene(
      'Ar 表示芳基。路线从 Ar—OH 出发，末段重新得到这一处 Ar—OH。',
      '从中间行的氧向右追踪，辨认它连接的苄基。',
      '中间体含有 Ar—O—CH₂C₆H₅，该处已成醚，暂时没有 O—H 键。',
      '游离酚羟基暂时消失，脱去苄基后恢复。判断时只比较这一处氧。',
      (s) => protect(s, true)
    )
  )
  function sugar(x, y, fruit = false, size = 21) {
    const points = polygon(x, y, size, fruit ? 5 : 6, fruit ? -90 : 0)
    return (
      p('M' + points.map((a) => a.join(' ')).join('L') + 'Z', fruit ? brick : teal, 2.5, fruit ? warm : fog) +
      bead(x, y, size * 0.54, fruit ? 'ochre' : 'jade')
    )
  }
  duet(
    'C19-1',
    '淀粉与两种二糖的水解终点',
    '分别拆开长链和两个二糖。题目要辨认生成物的种类，还是比较其中某一种的数量？',
    scene(
      '从淀粉分子取一段，六边形代表相同的糖单元。两端还可继续延伸。',
      '题目限定完全水解。先标出相邻糖单元之间的连接。',
      '水解过程中可以出现麦芽糖。它还含有糖苷键，可以继续水解。',
      '继续水解到单糖，所得单元均为葡萄糖。这里画的是直链片段。',
      (s) =>
        dash(9, 46, 350, 46, edge, 2) +
        rep(5, (i) => sugar(48 + 66 * i, 46)) +
        (s
          ? rep(4, (i) => l(76 + i * 66, 58, 86 + i * 66, 34, brick, 2.6)) +
            label(182, 90, '完全水解', teal, 15)
          : '') +
        (s === 2
          ? l(67, 129, 131, 129, edge, 2) +
            sugar(67, 129) +
            sugar(131, 129) +
            label(244, 135, '还能继续水解', brick, 15)
          : '') +
        (s === 3
          ? rep(5, (i) => sugar(48 + 66 * i, 122, false, 17)) + label(181, 163, '葡萄糖', teal, 16)
          : '')
    ),
    scene(
      '取等物质的量的蔗糖和麦芽糖，每行用一对相连的球代表一份二糖。',
      '两种二糖各取一份，均完全水解。此时还不知道单糖的种类。',
      '六边形代表葡萄糖，五边形代表果糖。蔗糖水解得到两种单糖，麦芽糖只得到一种。',
      '只圈出葡萄糖，蔗糖一份、麦芽糖两份，所求比值为 1∶2。',
      (s) =>
        rep(2, (i) => {
          const y = 43 + i * 75
          return (
            label(35, y + 5, i ? '麦芽糖' : '蔗糖', edge, 15) +
            l(87, y, 135, y, edge, 3) +
            bead(87, y, 16, 'slate') +
            bead(135, y, 16, 'slate') +
            (s ? react(161, y, 216, '水解') : '') +
            (s > 1 ? sugar(248, y) + sugar(315, y, !i) : '') +
            (s === 3 ? mark(248, y, 27) + (i ? mark(315, y, 27) : '') : '')
          )
        }) + (s === 3 ? label(180, 162, '葡萄糖　1∶2', brick, 16) : '')
    )
  )
  function glycine(s) {
    return s < 2
      ? rep(2, (i) => {
          const y = 46 + 83 * i
          return (
            ion(43, y, 'H₂N', teal, 18) +
            l(65, y, 105, y, edge, 2) +
            ion(130, y, 'CH₂', edge, 18) +
            l(152, y, 204, y, edge, 2.1) +
            atom(220, y, 'C', 14) +
            bond(220, y - 12, 220, y - 24, 2, edge, 5, 2) +
            ion(220, y - 31, 'O', brick, 14) +
            l(235, y, 271, y, edge, 2.1) +
            ion(291, y, 'OH', brick, 17)
          )
        }) + (s ? focusBox(266, 28, 52, 36) + focusBox(17, 110, 54, 36) + dash(276, 64, 60, 110, teal) : '')
      : ion(34, 80, 'H₂N', teal, 17) +
          l(55, 80, 75, 80, edge, 2.2) +
          ion(96, 80, 'CH₂', edge, 17) +
          l(117, 80, 140, 80, edge, 2.2) +
          atom(155, 80, 'C', 14) +
          bond(155, 65, 155, 41, 2, edge, 5, 2.2) +
          atom(155, 28, 'O') +
          l(170, 80, 190, 80, brick, 3.2) +
          ion(208, 80, 'NH', brick, 17) +
          l(226, 80, 241, 80, edge, 2.2) +
          ion(262, 80, 'CH₂', edge, 17) +
          l(281, 80, 292, 80, edge, 2.2) +
          ion(323, 80, 'COOH', teal, 17) +
          focusBox(135, 8, 92, 95) +
          label(183, 125, '肽键', brick, 15) +
          (s === 3
            ? mark(34, 80, 24, teal) +
              focusBox(291, 60, 64, 40, teal) +
              label(181, 156, '游离氨基和羧基各 1 个', teal, 16)
            : '')
  }
  duet(
    'C19-2',
    '一条二肽和两条肽链',
    '先试着把两分子甘氨酸连起来，再标出胰岛素两条链的端点。哪些位置能形成肽键？',
    scene(
      '把两分子甘氨酸上下排开，分别找出氨基和羧基。',
      '题设只形成一个肽键。沿虚线找出将要连接的两个官能团。',
      '羧基脱去 OH，氨基脱去 H。两者合成一分子水，中间形成 —CO—NH—。',
      '沿二肽从左走到右。左端留一个游离氨基，右端留一个游离羧基。',
      glycine
    ),
    scene(
      '成熟胰岛素的两条链分别有 21、30 个残基。一个小球代表一个残基。',
      '只数沿主链连接相邻残基的键，分别看每条链的起点和终点。图中略去二硫键。',
      '每条链的第一个残基前没有肽键。两条开链分别有 20 个和 29 个肽键。',
      '20 + 29 = 49。两条链之间的二硫键没有算在主链肽键内。',
      (s) =>
        rep(2, (i) => {
          const n = i ? 30 : 21,
            y = 49 + i * 66
          return (
            start(28, y - 18, (i ? 'B 链　30' : 'A 链　21') + ' 个残基', edge) +
            rep(n - 1, (j) =>
              l(27 + j * 10.5, y, 37.5 + j * 10.5, y, s > 1 ? brick : edge, s > 1 ? 3.7 : 2.2)
            ) +
            rep(n, (j) => bead(27 + j * 10.5, y, 4.1, i ? 'azure' : 'jade')) +
            (s ? mark(27, y, 9) + mark(27 + 10.5 * (n - 1), y, 9) : '') +
            (s > 1 ? end(335, y - 18, i ? '30 − 1 = 29' : '21 − 1 = 20', brick, 15) : '')
          )
        }) +
        (s === 3
          ? rep(2, (i) => span(27, 27 + 10.5 * (i ? 29 : 20), 64 + 66 * i, '', teal)) +
            label(183, 157, '共 49 个肽键', teal, 17)
          : '')
    )
  )
  function nucleotide(s, deoxy) {
    // 图上顶部为环氧，右上、右下、左下、左上依次是 1′、2′、3′、4′。
    const ringPts = [
      [139, 44],
      [191, 77],
      [171, 122],
      [108, 122],
      [88, 77],
    ]
    return (
      skeleton(ringPts, [], edge, 3, 2.5) +
      atom(139, 44, 'O', 13) +
      l(88, 77, 68, 44, edge, 2.1) +
      ion(59, 36, 'CH₂', edge, 16) +
      l(108, 122, 108, 144, edge, 2) +
      ion(108, 155, 'OH', teal, 15) +
      l(171, 122, 171, 144, edge, 2) +
      ion(171, 155, deoxy ? 'H' : 'OH', brick, 15) +
      (s > 1 || deoxy
        ? l(191, 77, 234, 52, teal, 2.4) +
          panel(233, 33, 115, 33, 'jade') +
          label(290, 55, deoxy ? '胸腺嘧啶' : '碱基', ink, 16) +
          l(40, 36, 29, 36, edge, 2) +
          ion(20, 36, 'O', brick, 15) +
          l(20, 46, 20, 82, edge, 2) +
          atom(20, 95, 'P', 14) +
          label(25, 128, '磷酸', edge, 14)
        : ion(20, 36, 'HO', teal, 14) +
          l(33, 36, 41, 36, edge, 2) +
          l(191, 77, 225, 53, edge, 2) +
          ion(241, 51, 'OH', teal, 15)) +
      (s
        ? ringAt(171, 122, 6, brick) +
          ringAt(108, 122, 6, teal) +
          (deoxy ? l(237, 72, 341, 72, teal, 2.2) : focusBox(37, 24, 45, 23, teal)) +
          label(201, 97, '1′', edge) +
          label(194, 124, '2′', brick) +
          label(91, 120, '3′', edge) +
          label(77, 91, '4′', edge) +
          label(90, 22, '5′', edge)
        : '') +
      (deoxy
        ? (s > 1 ? focusBox(152, 138, 39, 32) + label(276, 110, '脱氧核糖', brick, 16) : '') +
          (s === 3
            ? ray(276, 115, 276, 133, teal) +
              ray(290, 73, 290, 91, teal) +
              dash(191, 154, 247, 154, brick) +
              label(276, 152, 'DNA', teal, 19)
            : '')
        : label(270, 105, s === 3 ? '核糖核苷酸' : '核糖', teal, 16) +
          (s === 3 ? ray(269, 113, 269, 133) + label(269, 156, 'RNA 链', edge, 16) : ''))
    )
  }
  duet(
    'C19-3',
    '核酸片段中的戊糖',
    '从戊糖开始找相连的其他部分。再放大糖的 2′ 位，看看这个位置和碱基各给了什么线索。',
    scene(
      '先画核糖的五个碳。省略部分氢和连接基团，只展开需要辨认的部位。',
      '从环内氧右侧的碳开始编号。核糖的第 5 个碳在环外。',
      '在糖的 1′ 位连接碱基，5′ 位经氧连磷酸。图中 P 简写磷酸其余部分。',
      '这三部分组成核糖核苷酸。许多核糖核苷酸依次连接构成 RNA。',
      (s) => nucleotide(s, false)
    ),
    scene(
      '图示核酸中一个单元的局部。P 代表磷酸中与糖氧相连的部分，图中只展开要辨认的部位。',
      '2′ 位接 H，另有胸腺嘧啶。对照 3′ 位的 OH 看两处差别。',
      '2′ 位少一个氧，戊糖为脱氧核糖。胸腺嘧啶提供第二条线索。',
      '两条线索共同支持 DNA。仅凭磷酸基团不能区分 DNA 与 RNA。',
      (s) => nucleotide(s, true)
    )
  )

  function vinyl(s, styrene) {
    return (
      (s < 2
        ? p('M90 23H77V150H90M270 23H283V150H270', gray, 2.1) +
          label(298, 154, 'n', edge, 15) +
          l(43, 54, 101, 54, edge, 2.3) +
          l(236, 54, 317, 54, edge, 2.3)
        : '') +
      ion(124, 54, 'CH₂', edge, 19) +
      ion(216, 54, 'CH', edge, 19) +
      bond(148, 54, 196, 54, s > 1 ? 2 : 1, s > 1 ? teal : edge, 6, 2.7) +
      l(216, 69, 216, 88, edge, 2.3) +
      (styrene ? ring(216, 115, 27, [0, 2, 4]) : atom(216, 104, 'Cl', 15)) +
      (s ? focusBox(96, 34, 147, 40, teal) : '') +
      (s > 1 ? label(170, 24, '恢复双键', teal, 15) : '') +
      (s === 3
        ? ringAt(216, styrene ? 115 : 104, styrene ? 34 : 21, brick) +
          dash(147, 114, styrene ? 181 : 195, 114, brick) +
          label(99, 119, styrene ? '苯环保留' : 'CH₂=CHCl', brick, 17)
        : '')
    )
  }
  duet(
    'C20-1',
    '唱片材料和聚苯乙烯的链节',
    '把链节括号两端延伸出去。哪些碳在连续主链上，哪些原子或基团挂在主链旁？',
    scene(
      '唱片材料的重复链节中，氯接在主链的第二个碳上。',
      '沿穿过括号的键找出两个主链碳。氯原子在主链外。',
      '撤去与左右链节相连的键，让两个主链碳之间恢复双键。',
      '氯仍接在原来的碳上。单体为 CH₂=CHCl，氯乙烯。',
      (s) => vinyl(s, false)
    ),
    scene(
      '聚苯乙烯的主链旁连着苯环，括号表示链节的重复范围。',
      '横向找出与相邻链节连接的两个碳，再看苯环与主链有几处连接。',
      '从链节反推单体，两个主链碳间恢复双键，苯环中的键保持原样。',
      '单体是苯乙烯。加聚时改变的是苯环侧链上的碳碳双键。',
      (s) => vinyl(s, true)
    )
  )
  duet(
    'C20-2',
    '缩聚链的端基和酯键水解',
    '给相邻乳酸分子的连接处做记号。沿另一条聚酯主链走，哪一段结构夹在两个酯基之间？',
    scene(
      '把十个乳酸分子依次排开。每个小球代表一个带羟基和羧基的乳酸分子。',
      '缩合后仍为一条开链，两端分别保留羟基和羧基。',
      '数相邻小球间的接头。每新增一个酯键，就从相邻两个分子脱去一分子水。',
      '十个片段只需连接九次，脱去 9 分子水。若首尾再连，才会多一次缩合。',
      (s) =>
        label(180, 29, 'HOCH(CH₃)COOH  × 10', teal, 17) +
        (s
          ? l(27, 83, 333, 83, edge, 3) + label(27, 61, 'HO', teal, 15) + label(330, 61, 'COOH', brick, 15)
          : '') +
        rep(10, (i) => bead(27 + 34 * i, 83, 10, 'jade')) +
        (s > 1
          ? rep(9, (i) => {
              const x = 44 + 34 * i
              return point(x, 83, brick, 3.5) + dash(x, 90, x, 110, brick) + droplet(x, 119, 'water', 1)
            })
          : '') +
        (s === 3 ? p('M34 128v6h292v-6M180 134v8', teal, 1.8) + label(182, 159, '10 − 1 = 9', brick, 18) : '')
    ),
    scene(
      '截取聚酯主链的一段。把两个羰基展开，顺着主链从左读到右。',
      '只水解两侧标出的酯键。先确定哪些氧随中间的碳链一起保留。',
      '在两侧酰氧键处断开，中间片段的两个氧各接一个氢。',
      '补氢后的分子为 HOCH₂CH₂OH。两个端羟基都可参与缩聚。',
      (s) =>
        ion(149, 83, 'CH₂', edge, 18) +
        ion(211, 83, 'CH₂', edge, 18) +
        l(171, 83, 189, 83, edge, 2.1) +
        rep(2, (i) => {
          const x = i ? 265 : 95,
            d = i ? 1 : -1
          return (
            l(x - 15 * d, 83, x - 32 * d, 83, edge, 2.4) +
            atom(x, 83, 'O', 14) +
            (s < 2
              ? l(x + d * 14, 83, x + d * 39, 83, edge, 2.1) +
                atom(x + d * 54, 83, 'C', 14) +
                l(x + d * 68, 83, x + d * 86, 83, edge, 2.1) +
                bond(x + d * 54, 66, x + d * 54, 41, 2, edge, 5, 2.3) +
                atom(x + d * 54, 27, 'O') +
                (s === 1 ? l(x + d * 21, 97, x + d * 32, 69, brick, 3.1) : '')
              : l(x + d * 14, 83, x + d * 39, 83, teal, 2.4) +
                atom(x + d * 52, 83, 'H') +
                mark(x + d * 52, 83, 19, teal))
          )
        }) +
        (s > 1 ? label(180, 35, '两端各补一个 H', teal, 16) : '') +
        (s === 3
          ? rep(2, (i) => focusBox(19 + i * 224, 53, 98, 60, teal)) + label(180, 147, 'HOCH₂CH₂OH', brick, 18)
          : '')
    )
  )
})()
