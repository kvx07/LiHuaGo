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
    brick,
    rust,
    warm,
    num,
    rep,
    p,
    l,
    g,
    crisp,
    group,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    dash,
    arrow,
    dim,
    brace,
    ball,
    split,
    caption,
  } = islandInk
  const { layout, positions, corners, edges, sites, key } = inkCrystal
  // Index order from inkCrystal: x is bit 0, height bit 1, depth bit 2.
  // Plane n contains the back-left and front-right vertical edges.
  const bodyCentred = ['slate', null, null, 'slate']
  function alphaIron(index) {
    const { at, rack, atoms } = layout(21 + index * 180, 163, 98)
    const face = index ? [6, 3, 1, 4] : [2, 3, 7, 6]
    const path = 'M' + face.map((n) => at(corners[n]).map(num).join(' ')).join('L') + 'Z'
    return (
      rack +
      p(path, index ? brick : teal, 2, index ? '#ffd2a4' : '#88dabe') +
      atoms(bodyCentred, { radius: 6.55 }) +
      tag(90 + 180 * index, 23, index ? '截面 n' : '截面 m', index ? brick : pine, 14, 81, index ? warm : fog)
    )
  }
  function ironDiagonal() {
    const { rack, atoms, diag } = layout(12, 160, 99)
    // The two nearest-neighbour distances are each 2r by tangency.
    const R = 24,
      x = 217,
      y = 108
    return (
      rack +
      diag(true, rust) +
      atoms(bodyCentred) +
      brace(12, 179, 111, 'a') +
      tag(264, 29, '沿体对角线看', teal, 14, 122, fog) +
      rep(3, (j) => ball(x + 2 * j * R, y, R, 'slate')) +
      dim(x, 64, x + 4 * R, 64, brick) +
      t(x + 2 * R, 56, '√3 a', brick, 15) +
      rep(3, (j) => {
        const u = x + 2 * j * R
        return dash(u, 67, u, 146, gray, 1.15, '3 3') + dot(u, y, 2.75, white)
      }) +
      l(x, y, x + 4 * R, y, white, 1.6) +
      brace(x, 147, x + R, 'r') +
      brace(x + R, 147, x + 3 * R, '2r') +
      brace(x + 3 * R, 147, x + 4 * R, 'r') +
      caption(262, 198, '4r = √3 a', brick)
    )
  }
  function slice(index) {
    const y = 48,
      h = 86,
      w = h * (index ? Math.SQRT2 : 1),
      u = 91 + 174 * index
    const x = u - w / 2,
      c = index ? brick : teal,
      col = index ? 'clay' : 'jade'
    return (
      tag(u, 22, index ? 'n · 矩形' : 'm · 正方形', c, 14, 109, index ? warm : fog) +
      r(x, y, w, h, index ? warm : fog) +
      p(`M${x} ${y}h${w}v${h}h${-w}Z`, c, 1.8) +
      rep(4, (j) => {
        const a = x + (((j + 1) >> 1) % 2) * w,
          b = y + (j >> 1) * h
        return g(
          a,
          b,
          p('M0 0H14A14 14 0 0 1 0 14Z', c, 1.5, index ? '#ffb070' : '#5dcaad') +
            crisp(r(3, 2, 4, 2, ivory) + r(2, 4, 2, 3, ivory)),
          j * 90
        )
      }) +
      (index ? ball(u, y + h / 2, 14, col) : '') +
      t(x - 12, y + h / 2 + 5, 'a', c, 14) +
      brace(x, 144, x + w, index ? '√2 a' : 'a') +
      t(u, 185, index ? '4 × ¼ + 1 = 2' : '4 × ¼ = 1', ink, 14) +
      t(u, 209, index ? '面密度 √2 / a²' : '面密度 1 / a²', c, 14)
    )
  }
  examFigure(
    'C2025-山东-16',
    '体心立方铁晶胞中，m 为上表面，n 为通过体心的斜截面',
    (i) => {
      if (!i)
        return (
          alphaIron(0) +
          alphaIron(1) +
          split(180, 18, 152) +
          t(180, 191, '晶胞棱长为 a pm，小球只标记原子中心', edge, 13) +
          t(180, 214, '单位面积内的铁原子越多，催化活性越低', ink, 14)
        )
      if (i === 1) return ironDiagonal()
      return slice(0) + slice(1) + split(172, 10, 204)
    },
    [
      [
        '沿体对角线',
        String.raw`体心原子与顶点原子相切。沿一条体对角线，从一个顶点的球心量到另一顶点的球心，依次经过 $r$、$2r$、$r$。体对角线长为 $\sqrt3\,a$，故铁原子半径为 $\dfrac{\sqrt3}{4}a\,\mathrm{pm}$。`,
      ],
      [
        '比较面密度',
        String.raw`改看平面内的重复图案。四角各分到 $1/4$ 个原子，n 面中央还有一个完整原子。n 面面积是 $\sqrt2\,a^2$，面密度为 $\dfrac{2}{\sqrt2\,a^2}=\dfrac{\sqrt2}{a^2}\,\mathrm{pm^{-2}}$。它比 m 面更密，催化活性更低。`,
      ],
    ],
    226
  )

  function magnesiumCell(solved) {
    // A rectangular prism. Only the cation centres are classified, since
    // those are the particles to count. Anion positions are schematic.
    const at = ([i, j, k]) => [22 + 97 * i + 34 * k, 198 - 151 * j - 23 * k]
    const rack =
      edges
        .map(([a, b]) => {
          const back = a === corners[4] || b === corners[4]
          return l(...at(a), ...at(b), back ? gray : edge, 1.6, back ? '4 3' : 'none')
        })
        .join('') +
      dash(...at(corners[1]), ...at(corners[6]), gray, 1.2) +
      dash(...at(corners[3]), ...at(corners[4]), gray, 1.2)
    const anions = solved
      ? ''
      : [
          [63, 74],
          [119, 78],
          [53, 144],
          [110, 147],
        ]
          .map(([x, y]) => ball(x, y, 6.55, 'ochre'))
          .join('')
    const cations = sites.filter(
      ({ pos, kind }) =>
        kind === 0 || kind === 3 || (kind === 1 && pos[1] === 0.5) || (kind === 2 && pos[1] !== 0.5)
    )
    const ions = cations
      .map(({ pos, kind }) => {
        const [x, y] = at(pos),
          col = solved ? ['azure', 'jade', 'iris', 'clay'][kind] : 'azure'
        return group(
          dot(x, y, 8.5, white) + ball(x, y, 7.5, col),
          `data-site="${kind}" data-coord="${pos.join(' ')}"`
        )
      })
      .join('')
    return group(rack + anions + ions, solved ? 'data-crystal="cell"' : 'data-crystal="prism"')
  }
  function tracer() {
    const center = [88, 105],
      end = [165, 105]
    const oxygens = [
      [52, 47],
      [35, 147],
      [105, 170],
    ]
    return (
      tag(111, 21, '只示意相邻原子', pine, 13, 147, fog) +
      rep(
        3,
        (j) =>
          l(...center, ...oxygens[j], gray, 4) +
          ball(...oxygens[j], 11, 'rose') +
          label(oxygens[j][0], oxygens[j][1] + 4, 'O', ink, 12.5)
      ) +
      l(...center, ...end, edge, 4) +
      rep(2, (j) => {
        const [x, y] = j ? end : center
        return ball(x, y, 22, j ? 'ochre' : 'jade') + label(x, y + 5, j ? '³⁵S' : '³²S', ink, 15)
      }) +
      dash(127, 76, 127, 130, brick, 2, '4 3') +
      label(127, 66, '断开', brick, 13) +
      p('M87 81V41H209', teal, 1.8) +
      arrow(201, 41, 228, 41, teal, 1.8) +
      t(286, 46, 'Na₂³²SO₄', pine, 17) +
      t(286, 67, '保留中心硫', edge, 13) +
      arrow(191, 105, 228, 105, brick, 1.8) +
      t(286, 110, 'Ag₂³⁵S', brick, 17) +
      t(286, 132, '取走端基硫', edge, 13) +
      t(236, 171, '端基硫有孤电子对', ink) +
      t(236, 194, '能与 Au⁺ 配位', pine) +
      sub(91, 211, 'S₂O₃²⁻ 中的两个硫')
    )
  }
  examFigure(
    'C2023-北京-15',
    '六水硫代硫酸镁的晶胞与硫同位素的示踪路线',
    (i) => {
      if (i === 1) return tracer()
      if (!i)
        return (
          magnesiumCell(false) +
          key(182, 27, '[Mg(H₂O)₆]²⁺', 'azure', 15) +
          key(182, 55, 'S₂O₃²⁻', 'ochre', 15) +
          t(259, 86, 'Na₂³²SO₃ + ³⁵S', ink, 16) +
          arrow(259, 94, 259, 115, teal, 1.8) +
          t(259, 134, 'S₂O₃²⁻', ink, 16) +
          arrow(259, 141, 259, 165, teal, 1.8) +
          t(293, 158, 'Ag⁺', edge, 13) +
          t(259, 184, 'Ag₂S + SO₄²⁻', ink, 16) +
          sub(87, 223, '棱长 a、b、c，单位 nm') +
          t(258, 219, '两种硫分别去哪里？', edge, 14)
        )
      return (
        magnesiumCell(true) +
        tag(263, 25, '只统计镁的配离子', pine, 14, 155, fog) +
        rep(
          4,
          (j) =>
            key(190, 56 + j * 32, positions[j], ['azure', 'jade', 'iris', 'clay'][j], 14) +
            t(298, 56 + j * 32, ['8 × ⅛ = 1', '4 × ¼ = 1', '2 × ½ = 1', '1 × 1 = 1'][j], ink, 14)
        ) +
        l(180, 168, 341, 168, light, 1.6) +
        caption(260, 191, '每个晶胞共 4 个', pine) +
        t(182, 222, '晶胞体积  abc × 10⁻²¹ cm³', ink, 15)
      )
    },
    [
      [
        '跟踪硫原子',
        String.raw`外加的 $\ce{^{35}S}$ 接在亚硫酸根的中心硫上。第二步只断开硫硫键，端基硫随银沉淀，原来的 $\ce{^{32}S}$ 进入硫酸根。中心硫没有孤电子对，端基硫有，能作配位原子。`,
      ],
      [
        '按位置均摊',
        String.raw`先只看 $\ce{[Mg(H2O)6]^2+}$。顶点、竖棱中点、上下面中心和体心各贡献 1 个，故每个晶胞含 4 个化学式单位。把边长从纳米换成厘米，得到 $\rho=\dfrac{4M\times10^{21}}{abcN_{\mathrm A}}\,\mathrm{g/cm^3}$。`,
      ],
    ],
    236
  )
})()
