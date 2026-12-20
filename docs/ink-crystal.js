'use strict'
// Parallel projection keeps opposite cell edges parallel. At z=0 we look
// at the front face. A site is encoded once, even if several faces share it.
const inkCrystal = (() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    rust,
    num,
    rep,
    p,
    l,
    o,
    g,
    f,
    group,
    dot,
    t,
    sub,
    tag,
    brace,
    ball,
    split,
  } = islandInk
  const positions = ['顶点', '棱心', '面心', '体心']
  const sharing = [8, 4, 2, 1]
  const corners = Array.from({ length: 8 }, (_, i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1])
  const edges = corners.flatMap((a, i) => [1, 2, 4].filter((n) => !(i & n)).map((n) => [a, corners[i + n]]))
  const sites = []
  for (const z of [1, 0.5, 0])
    for (const y of [1, 0.5, 0])
      for (const x of [0, 0.5, 1]) {
        const pos = [x, y, z]
        const kind = pos.filter((k) => k === 0.5).length
        sites.push({ pos, kind })
      }
  function layout(x, y, a = 102) {
    const at = ([i, j, k]) => [x + a * (i + 0.41 * k), y - a * (j + 0.27 * k)]
    const shape = (corners) => corners.map((key) => at(key).map(num).join(' ')).join('L')
    const face = (keys, c) => f('M' + shape(keys.map((i) => corners[i])) + 'Z', c)
    const rack =
      face([0, 1, 3, 2], '#eaf5ef') +
      face([1, 5, 7, 3], '#d0e6e1') +
      face([2, 3, 7, 6], '#dff0e7') +
      edges
        .map(([a, b]) => {
          const back = a === corners[4] || b === corners[4]
          return l(...at(a), ...at(b), back ? '#779d9b' : edge, back ? 1.4 : 1.75, back ? '4 3' : 'none')
        })
        .join('')
    function atoms(types, opts = {}) {
      const { hide = false, radius = a * 0.079 } = opts
      return sites
        .map(({ pos, kind }) => {
          const type = typeof types === 'function' ? types(kind, pos) : types[kind]
          if (!type) return ''
          const [u, v] = at(pos)
          const size = Array.isArray(radius) ? radius[kind] : radius
          const art =
            type === 'hole'
              ? o(u, v, size, ivory, gray, 1) +
                p(
                  `M${u - size * 0.45} ${v - size * 0.45}l${size * 0.9} ${size * 0.9}m0 ${-size * 0.9}l${-size * 0.9} ${size * 0.9}`,
                  gray,
                  1.3
                )
              : dot(u, v, size + 1, white) + ball(u, v, size, type)
          return group(
            art,
            `data-site="${kind}" data-coord="${pos.join(' ')}" data-material="1"${hide !== false && kind !== hide ? ' opacity=".16"' : ''}`
          )
        })
        .join('')
    }
    const diag = (body = true, c = rust) => l(...at([0, 0, 0]), ...at([1, 1, body ? 1 : 0]), c, 2.6)
    return { at, rack, atoms, diag }
  }
  const key = (x, y, name, color = 'jade', size = 13.7) =>
    ball(x, y - 5, 7.35, color) + t(x + 16, y, name, ink, size, 'start', 580)
  const projection = (title, types, lines, options = {}) => {
    const { h = 184, a = 106, axisName = '', diagonal, custom, style = '', subtitle = '' } = options
    const x = 94 - 0.705 * a,
      y = (h + (axisName ? -26 : 0) + 1.27 * a) / 2
    const { at, rack, atoms, diag } = layout(x, y, a)
    const start = (h - (lines.length - 1) * 30 - (subtitle ? 31 : 0)) / 2 + 5
    return fieldPlate(
      title,
      (axisName ? brace(x, y + 13, x + a, axisName, edge, 17) : '') +
        group(
          rack + (diagonal ? diag(diagonal === 'body') : '') + (custom?.(at) || '') + atoms(types),
          `data-crystal="${style || 'cell'}"`
        ) +
        lines
          .map(([name, c], i) =>
            c ? key(207, start + i * 30, name, c) : t(202, start + i * 30, name, edge, 13.4, 'start')
          )
          .join('') +
        (subtitle ? sub(202, start + lines.length * 30, subtitle, gray, 'start') : ''),
      h
    )
  }
  const compare = () => {
    return fieldPlate(
      '同一种金属的甲、乙两种立方晶型。边长之比为四比五，原子球标记各原子的位置。',
      rep(2, (i) => {
        const a = i ? 99 : 79.2,
          x = 90 + i * 180 - a * 0.705
        const { rack, atoms } = layout(x, 144, a)
        return (
          rack +
          atoms(i ? ['jade', null, 'jade'] : ['jade', null, null, 'jade']) +
          tag(x + a * 0.55, 167, i ? '乙 · 每胞 4 个原子' : '甲 · 每胞 2 个原子', ink, 13, 133, '#e2f2ea')
        )
      }) + split(180, 14, 162),
      186
    )
  }
  function exercise(k) {
    const face = ['jade', null, 'jade'],
      salt = ['azure', 'clay', 'azure', 'clay'],
      body = ['jade', null, null, 'jade']
    switch (k) {
      case 'C15-2_0':
        return projection('同种原子位于全部顶点和面心', face, [
          ['同种原子', 'jade'],
          ['顶点与面心'],
          ['无其他原子'],
        ])
      case 'C15-2_1':
        return projection(
          'A、B、O 的位置依次为顶点、体心、六个面心',
          ['jade', null, 'clay', 'iris'],
          [
            ['A · 顶点', 'jade'],
            ['B · 体心', 'iris'],
            ['O · 面心', 'clay'],
          ]
        )
      case 'C15-2_2':
        return projection(
          'X、Y 两类占满的位点，另有八个部分占据的 Z 位点未标出',
          salt,
          [['X · 顶点和面心', 'azure'], ['Y · 棱心和体心', 'clay'], ['内部 8 个 Z 位点'], ['占有率 25%']],
          { subtitle: '内部位置未画出' }
        )
      case 'C15-2_3':
        return projection(
          '氧离子占满顶点和面心，体内另有八个部分占据的金属位点',
          face,
          [['O²⁻ · 顶点和面心', 'jade'], ['内部 8 个金属位'], ['占有率 3/8']],
          { subtitle: '内部位置未画出' }
        )
      case 'C15-2_4':
        return projection(
          '八个 A 顶点与占据四个面心的 B 示意，另有 C 在八个内部位点部分占据',
          (k, v) => (k === 0 ? 'jade' : k === 2 && v[1] === 0.5 ? 'clay' : null),
          [['A · 全部顶点', 'jade'], ['B · 四个面心', 'clay'], ['内部 8 个 C 位点'], ['占有率 ？']],
          { subtitle: '面心位置仅作举例' }
        )
      case 'C15-3_0':
        return projection(
          '立方晶胞边长 400 皮米。体积用立方厘米。',
          [],
          [['立方晶胞'], ['a = 400 pm'], ['V = ？ cm³']],
          { axisName: 'a', a: 95 }
        )
      case 'C15-3_2':
        return projection(
          '立方晶胞边长半纳米，四个化学式单元',
          [],
          [['Z = 4'], ['M = 75 g/mol'], ['ρ = ？ g/cm³']],
          { axisName: '0.50 nm', a: 95 }
        )
      case 'C15-3_4':
        return compare()
      case 'C15-4_0':
        return projection('体心立方标记各原子球心', body, [
          ['体心立方', 'jade'],
          ['球心位置示意'],
          ['最近邻数 ？'],
        ])
      case 'C15-4_1':
        return projection(
          '面心立方硬球沿面对角线相切，球心位置示意',
          face,
          [['等径原子球', 'jade'], ['面对角线相切'], ['仅标球心位置']],
          { axisName: 'a', a: 95, diagonal: 'face' }
        )
      case 'C15-4_2':
        return projection(
          '岩盐晶胞中阴、阳离子的位置，边长 564 皮米',
          salt,
          [['Cl⁻ · 顶点和面心', 'azure'], ['Na⁺ · 棱心和体心', 'clay'], ['以顶点 Cl⁻ 为中心']],
          { axisName: '564 pm', a: 100 }
        )
      case 'C15-4_3':
        return projection(
          '体心立方晶胞。原子球沿体对角线相切，连接球心',
          body,
          [['等径原子球', 'jade'], ['体对角线相切'], ['仅标球心位置']],
          { axisName: 'a', a: 95, diagonal: 'body' }
        )
      case 'C15-4_4':
        return projection(
          '顶点球沿棱相切，空隙中放入体心球。图中仅标球心位置。',
          ['jade', null, null, 'clay'],
          [['A · 顶点球', 'jade'], ['B · 体心球', 'clay'], ['相邻 A 球相切']],
          { subtitle: '仅标球心位置' }
        )
      case 'C26-1_0':
        return projection('理想晶胞中金属离子和氧离子的位置，所有位点均占满', salt, [
          ['O²⁻ · 顶点和面心', 'azure'],
          ['M · 棱心和体心', 'clay'],
          ['所有位点均占满'],
        ])
      case 'C26-1_3':
        return projection(
          '铁氧化物的理想晶胞，实际有百分之五铁位点空缺',
          salt,
          [['O²⁻ · 顶点和面心', 'azure'], ['Fe · 棱心和体心', 'clay'], ['实际铁位缺 5%']],
          { subtitle: '图示为理想占位' }
        )
    }
  }
  return { layout, positions, sharing, corners, edges, sites, key, projection, exercise }
})()
