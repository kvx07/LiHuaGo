'use strict'
// Concept views and answer-locked practice drawings for C01–09 and C12.
// All coordinates are in a 360-unit viewport. Color in solution is evidence,
// so labels and instrument marks use a separate palette from the chemistry.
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
    g,
    f,
    crisp,
    group,
    tint,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    grid,
    curve,
    arc,
    pixels,
    tile,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const { vessel, tube, bubbles, sediment, volumetric, conical } = inkLab
  const raw = String.raw
  const steel = ['#14313c', '#2f5367', '#4e7b89', '#88b8bd', '#c3e4de', '#f3fffc']
  const copper = ['#562c26', '#914734', '#bf6944', '#ea8d5b', '#ffc88b', '#ffeecc']
  const ore = ['#4b2a25', '#7c3927', '#a4502c', '#c77544', '#f4ac69', '#f9d5a3']
  const zinc = ['#29384e', '#4a647b', '#798b9f', '#9fbdc8', '#dde2e5', '#fff']
  const pearl = ['#3f5b6a', '#89aabe', '#bacfd8', '#dfeff4', '#effffe', '#ffffff']
  const graphite = ['#192736', '#2a4148', '#445862', '#6f8690', '#9eb0b1', '#d7e5e2']
  const seaGlass = '#d6eff2'
  const each = (items, fn) => items.map(fn).join('')
  const cell = (x, y, w, text, color = ink, fill = white, size = 14) => tag(x, y, text, color, size, w, fill)
  const caption = (y, text, color = edge, size = 13) => t(180, y, text, color, size)
  const band = (y, text, focus = false) => cell(180, y, 334, text, focus ? pine : edge, focus ? fog : ice)
  const period = (x, y, positive = true) =>
    dot(x, y, 5, positive ? teal : brick) +
    r(x - 3, y - 1, 6, 2, ivory) +
    (positive ? r(x - 1, y - 3, 2, 6, ivory) : '')
  function camera(x, y, w, h, body, base = '#ebf5ef') {
    return panel(x, y, w, h, steel, 5) + chip(x + 5, y + 5, w - 10, h - 10, base, 3) + body
  }
  function pixelsBar(x, y, width, entries, h = 22) {
    const total = entries.reduce((s, [value]) => s + value, 0)
    let at = x
    return each(entries, ([value, fill, text, fg]) => {
      const w = (value * width) / total,
        cx = at + w / 2
      at += w
      return r(at - w, y, w, h, fill) + (text ? t(cx, y + h / 2 + 5, text, fg || ink) : '')
    })
  }
  function desk(y, from = 15, to = 345) {
    return shelf(from, y, to, 8, 'slate') + rep(2, (i) => panel(i ? to - 20 : from + 6, y + 7, 14, 7, steel))
  }
  const cabinet = (x, y, w, h, fill = ice) => chip(x, y, w, h, fill, 4) + r(x + 3, y + 3, w - 6, 1, white)
  const symbol = (x, y, z, c = teal) => label(x, y, z, c, 15)
  const pad = (x, y, text, w, c = ink) =>
    cell(x, y, w, text, c, c === brick ? warm : c === blue ? ice : c === pine ? fog : white)
  const active = (x, y, w, name, stage) => pad(x, y, name, w, stage ? pine : ink)
  function tally(x, y, n, total, palette = 'jade', size = 17, step = 20) {
    return rep(total, (i) =>
      i < n ? panel(x + i * step, y, size, size, palette) : chip(x + i * step, y, size, size, line)
    )
  }
  function table(x, y, width, rows, highlight = -1) {
    return each(rows, ([name, value], i) => {
      const top = y + 27 * i
      return (
        chip(x, top, width, 24, i === highlight ? fog : i % 2 ? white : ice) +
        t(x + 7, top + 17, name, edge, 14, 'start') +
        t(x + width - 7, top + 17, value, i === highlight ? pine : ink, 14, 'end', 650)
      )
    })
  }
  const badge = (x, y, w, h, s, col = mint) =>
    chip(x, y, w, h, ink, 3) + t(x + w / 2, y + h / 2 + 5, s, col, 15)
  const arrowGap = (x, y, dx = 32, c = teal) => arrow(x, y, x + dx, y, c, 2, 7)

  // C01 · Composition, transport and reaction evidence.
  {
    const gel = '#ea9650'
    const pebble = (x, y, index) => ball(x, y, [3, 8, 14][index], ['jade', 'ochre', ore][index])
    const chipIce = (x, y) =>
      tile(
        x,
        y,
        [
          '..111111....',
          '..15555311..',
          '.1544444531.',
          '15555555321.',
          '13334443121.',
          '14454334121.',
          '14443324121.',
          '14332223121.',
          '1332223211..',
          '.11111111...',
        ],
        ['', '#497e9c', '#78b5d3', '#9edbe3', '#d8f8fe', white],
        1.8
      )
    function lightBox(x, y, sample, beam = true) {
      const ray = sample && beam
      return g(
        x,
        y,
        camera(
          0,
          0,
          160,
          101,
          r(7, 8, 146, 85, '#15303e') +
            rep(3, (i) => r(8, 10 + 7 * i, 144, 2, '#193643')) +
            r(66, 19, 67, 65, '#244456') +
            r(66, 37, 67, 46, sample ? '#7e5137' : '#245364') +
            r(68, 37, 63, 1, sample ? '#d69a6f' : '#639daf') +
            (beam
              ? shelf(11, 54, 42, 14, 'slate') +
                panel(26, 51, 23, 20, 'slate') +
                r(44, 53, 5, 15, edge) +
                r(47, 57, 3, 7, honey)
              : '') +
            (ray
              ? tint(0.25, r(66, 54, 67, 12, honey)) +
                r(66, 58, 67, 4, '#ffc268') +
                r(66, 59, 67, 2, '#fffbb4') +
                rep(16, (i) => r(72 + ((13 * i) % 56), 48 + ((9 * i) % 24), 2, 2, i % 2 ? peach : sun))
              : '') +
            p('M60 18H66V80H68V84H131V80H133V18H139', '#a5cccf', 2) +
            r(70, 22, 3, 22, '#bbdcd7') +
            r(129, 24, 1, 52, '#a5cccf') +
            r(70, 71, 3, 9, '#73b7bc') +
            (beam ? r(142, 57, 3, 6, '#fff591') + panel(144, 47, 8, 26, 'slate') : ''),
          '#15303e'
        )
      )
    }
    fieldFigure(
      'C01-1',
      '清澈的水里有什么',
      raw`对分散系，按分散质粒径分类。图中直径用数字标出，粒子图只示意大小顺序。`,
      (i) => {
        if (i === 1)
          return (
            lightBox(13, 19, false) +
            lightBox(187, 19, true) +
            t(93, 142, '食盐水', blue) +
            t(267, 142, '氢氧化铁胶体', brick) +
            band(176, '从垂直于光束的方向看杯内的光路', true)
          )
        return (
          caption(23, i ? '同一张理想滤膜，孔径 50 nm' : '分散质粒子直径举例') +
          each(['溶液', '胶体', '浊液'], (s, j) => {
            const x = 66 + j * 114,
              pass = i && j !== 2
            return (
              cabinet(x - 51, 36, 102, 112, pass ? fog : ice) +
              t(x, 56, ['0.5 nm', '12 nm', '800 nm'][j]) +
              (i
                ? panel(x - 44, 97, 32, 8, steel) +
                  panel(x + 12, 97, 32, 8, steel) +
                  (pass ? arrow(x, 70, x, 115, teal) : '')
                : '') +
              pebble(x, pass ? 128 : i ? 81 : 94, j) +
              t(x, 168, s, edge, 15) +
              t(
                x,
                189,
                i ? (pass ? '通过' : '被截留') : ['小于 1 nm', '1～100 nm', '大于 100 nm'][j],
                i && !pass ? brick : pine,
                13
              )
            )
          })
        )
      },
      [
        ['看粒径'],
        ['看散射', '在暗处分别用同样的光束照射。在胶体中，胶粒散射光，使侧面可见明亮的光路。'],
        [
          '试滤膜',
          raw`只考虑尺寸，$12\ \mathrm{nm}$ 的胶粒能通过孔径 $50\ \mathrm{nm}$ 的膜。滤液仍可能出现丁达尔效应。`,
        ],
      ],
      203
    )
    workFigure(
      'C01-1_0',
      '冰和水、石灰水、空气、铁粉与铁锈',
      (i) =>
        caption(22, ['四份样品', '各自含哪些物质？', '按组成判别'][i]) +
        desk(105, 13, 347) +
        each(['冰和水', '澄清石灰水', '洁净空气', '铁粉和铁锈'], (s, j) => {
          const x = 51 + 86 * j
          return (
            vessel(
              x,
              105,
              60,
              67,
              j > 1 ? 0 : 0.68,
              'water',
              j === 0
                ? chipIce(10, 19) + chipIce(31, 22)
                : j === 2
                  ? panel(-3, -5, 66, 7, steel) + r(1, 2, 58, 2, light)
                  : j === 3
                    ? sediment(4, 64, 52, 17, ore[3], ore[1]) +
                      sediment(4, 64, 32, 19, graphite[2], graphite[0]) +
                      r(42, 61, 7, 3, edge)
                    : '',
              false
            ) +
            t(x, 139, s, edge, 14) +
            (i ? t(x, 164, ['H₂O', '水和溶质', 'N₂、O₂ 等', '铁和锈'][j], ink) : '') +
            (i === 2 ? pad(x, 192, j ? '混合物' : '纯净物', 75, j ? edge : pine) : '')
          )
        }),
      [
        ['拆开组成', raw`石灰水有水和溶质，空气含氮气、氧气等。冰和水虽分上下两层，化学式都是 $\ce{H2O}$。`],
        ['比较种类', '按物质种类判断。四份样品中，只有题设的冰水混合物只含一种物质。'],
      ],
      204
    )
    workFigure(
      'C01-1_1',
      '考查四条从单质到盐的转化路线',
      (i) =>
        each(['单质', '碱性氧化物？', '碱？', '盐？'], (s, j) => t([31, 117, 209, 305][j], 25, s, edge)) +
        each(
          [
            ['Cu', 'CuO', 'Cu(OH)₂', 'CuSO₄'],
            ['Na', 'Na₂O₂', 'NaOH', 'NaCl'],
            ['Ca', 'CaO', 'Ca(OH)₂', 'CaCO₃'],
            ['C', 'CO₂', 'H₂CO₃', 'Na₂CO₃'],
          ],
          (seq, j) => {
            const y = 54 + j * 36
            return (
              each(seq, (z, k) => {
                const x = [31, 117, 209, 305][k],
                  bad = i && k === 1 && (j === 1 || j === 3),
                  good = i === 2 && j === 2
                return (
                  cell(
                    x,
                    y,
                    [42, 56, 76, 78][k],
                    z,
                    bad ? brick : good ? pine : ink,
                    bad ? warm : good ? fog : white
                  ) +
                  (k === 3
                    ? ''
                    : arrowGap(
                        [55, 146, 250][k],
                        y - 5,
                        [28, 22, 14][k],
                        i === 2 && j === 0 && k === 1 ? brick : good ? teal : gray
                      ))
                )
              }) + (j === 0 && i === 2 ? p('M151 42l12 14m0 -14l-12 14', brick, 2.5) : '')
            )
          }
        ) +
        (i ? band(195, i === 1 ? '先排查氧化物的类别' : '钙的路线依次用 O₂、H₂O、少量 CO₂', i === 2) : ''),
      [
        [
          '先按类别筛选',
          raw`$\ce{Na2O2}$ 是过氧化物，$\ce{CO2}$ 是酸性氧化物。两条路线都不符合第二项的要求。`,
        ],
        [
          '再看能否一步实现',
          raw`常规条件下，$\ce{CuO}$ 加水不能直接得到 $\ce{Cu(OH)2}$。钙经氧化、加水、通少量 $\ce{CO2}$ 可逐步到达目标。`,
        ],
      ],
      209
    )
    workFigure(
      'C01-1_2',
      '依次通过孔径 200 nm 和 2 nm 的滤膜',
      (i) =>
        t(55, 23, '粒径 / nm', edge) +
        t(159, 23, '200 nm', edge) +
        t(260, 23, '2 nm', edge) +
        cabinet(9, 34, 342, 124) +
        rep(2, (k) =>
          rep(4, (j) =>
            panel(
              153 + 101 * k,
              34 + j * 38 - (j === 3 ? 2 : k * 4),
              12,
              j === 0 || j === 3 ? 12 : 12 + k * 8,
              steel
            )
          )
        ) +
        each(['500', '30', '0.6'], (z, j) => {
          const y = 58 + j * 38,
            end = i ? (j === 0 ? 136 : i === 1 ? 207 : j === 1 ? 242 : 325) : 101
          return (
            t(45, y + 5, z) +
            (i
              ? arrow(82, y, end - 17 + j * 5, y, edge, 2, 6) +
                (j < i ? l(end + 16 - j * 5, y - 11 + j * 4, end + 16 - j * 5, y + 11 - j * 4, brick, 3) : '')
              : '') +
            pebble(end, y, 2 - j)
          )
        }) +
        caption(
          184,
          ['示意图，比较时以标注的数值为准', '第一张膜截留 500 nm 的粒子', '第二张膜截留 30 nm 的粒子'][i],
          i ? pine : edge,
          14
        ),
      [
        [
          '只拿滤液去下一步',
          raw`$500>200$，这样的粒子留在第一张膜上。第二张膜只会遇到直径 $30$ 和 $0.6\ \mathrm{nm}$ 的粒子。`,
        ],
        ['看第二次截留', raw`$0.6<2<30$，所以第二张膜截留的粒子直径是 $30\ \mathrm{nm}$。`],
      ],
      197
    )
    workFigure(
      'C01-1_3',
      '氢氧化铁胶体混有少量食盐',
      (i) => {
        const gelDots = (x, y) =>
          each(
            [
              [0, 0],
              [31, 1],
              [16, 16],
              [5, 33],
              [33, 36],
            ],
            ([dx, dy]) => ball(x + dx, y + dy, 6, ore)
          )
        if (!i)
          return (
            vessel(84, 148, 110, 102, 0.69, gel) +
            desk(148, 17, 150) +
            dim(114, 102, 173, 102, gray) +
            camera(
              172,
              42,
              157,
              120,
              gelDots(220, 74) +
                gelDots(267, 98) +
                period(203, 98) +
                period(235, 62, false) +
                period(247, 137) +
                period(298, 76, false),
              warm
            ) +
            caption(25, '样品与微观示意图') +
            ball(189, 184, 6, ore) +
            t(213, 189, '胶粒') +
            period(256, 184) +
            t(277, 189, 'Na⁺') +
            period(308, 184, false) +
            t(330, 189, 'Cl⁻')
          )
        return (
          vessel(
            107,
            157,
            171,
            112,
            0.79,
            'water',
            p('M67 11V18H57V84H60V87H113V84H116V18H106V11', steel[1], 2, gel) +
              p('M65 9H108V15H65Z', edge, 2, white) +
              gelDots(70, 32) +
              (i === 1
                ? arrow(61, 68, 36, 68, teal) +
                  arrow(110, 42, 137, 42, brick) +
                  period(30, 68) +
                  period(143, 42, false)
                : ''),
            false
          ) +
          l(107, 52, 107, 30, gray, 2) +
          t(107, 23, '半透膜袋', ink) +
          desk(157, 10, 204) +
          t(105, 195, '外液用蒸馏水', pine) +
          (i === 1
            ? t(276, 57, '离子扩散到袋外', blue) +
              t(276, 90, '胶粒留在袋内', brick) +
              pad(276, 137, '多次换水', 102, pine)
            : arrow(184, 117, 243, 117, edge) +
              tube(284, 158, 'water', 88, 36, 0.48) +
              inkLab.droplet(284, 54) +
              t(284, 32, 'AgNO₃ 溶液', edge) +
              t(281, 195, '未见白色沉淀', pine))
        )
      },
      [
        [
          '用膜分开',
          '装入半透膜袋，浸在蒸馏水中。小离子可扩散到袋外，胶粒留在袋内。反复更换外液以保持浓度差。',
        ],
        [
          '取样要等够时间',
          raw`最后一次换水并充分渗析后，取外液加 $\ce{AgNO3}$ 溶液。未见白色沉淀支持 $\ce{Cl-}$ 已低于检出限。`,
        ],
      ],
      209
    )
    workFigure(
      'C01-1_4',
      '泥沙和氢氧化铁胶粒共存的水样经过普通滤纸',
      (i) => {
        if (!i)
          return (
            caption(23, '过滤前后肉眼观察') +
            desk(150) +
            vessel(72, 150, 90, 90, 0.75, '#c49b65', sediment(4, 86, 82, 19, '#99623c', '#655539')) +
            vessel(286, 150, 90, 90, 0.75, '#fae1ae') +
            arrow(136, 104, 220, 104, teal) +
            p('M144 58H212L188 83V93H178V83Z', edge, 2, white) +
            p('M147 61H209L183 82Z', light, 2, ivory) +
            t(178, 127, '普通滤纸', edge) +
            t(72, 187, '含泥沙和胶粒', edge) +
            t(286, 187, '滤液澄清', pine)
          )
        return (
          caption(23, '暗处，垂直于同样的入射光束观察') +
          lightBox(13, 36, false, i === 2) +
          lightBox(187, 36, true, i === 2) +
          t(93, 159, '蒸馏水', blue) +
          t(267, 159, '滤液', brick) +
          (i === 2
            ? t(93, 186, '光路不明显', edge) + t(267, 186, '若有明亮光路', pine)
            : caption(186, '保持容器、液量和观察条件相同'))
        )
      },
      [
        ['安排对照', '分别用同一束可见光照射蒸馏水和滤液，眼睛在与入射光垂直的方向观察。'],
        [
          '寻找反例',
          '若滤液中出现明亮光路而蒸馏水中不明显，就能反驳原判断。胶粒可通过普通滤纸，能散射可见光。',
        ],
      ],
      202
    )
  }

  // Ion inventories use one tile per stated amount, never per elementary charge.
  function mixer(x, y, name, amount, w = 98, col = 'water', inner = '', h = 68) {
    return t(x, y - h - 14, name, ink, 15) + vessel(x, y, w, h, 0.7, col, inner) + t(x, y + 32, amount, edge)
  }
  function crystal(x, y, k = 2, dark = false) {
    const glass = dark ? steel : pearl
    return tile(
      x,
      y,
      [
        '.....000000......',
        '...005555530.....',
        '..0445444430.....',
        '.05555443210.....',
        '.04455321210.....',
        '.04345213210.00..',
        '.043442102100450.',
        '.0433421020545430',
        '.0434421044543220',
        '.0433421054321110',
        '.0323421043322110',
        '..012211034422110',
        '...0112102222110.',
        '.....0000111100..',
        '.........0000....',
      ],
      glass,
      k
    )
  }
  function microSalt(cx, y, free = false, k = 1) {
    return g(
      cx,
      y,
      each(
        [
          [-29, -14],
          [-9, -14],
          [11, -14],
          [31, -14],
          [-29, 11],
          [-9, 11],
          [11, 11],
          [31, 11],
        ],
        ([x, z], i) => {
          const plus = (i % 2 === 0) === i < 4
          const u = x + (free ? [0, 6, 6, 7, -8, -7, 3, 7][i] : 0),
            v = z + (free ? [5, -12, -4, 17, 11, -1, 4, 13][i] : 0)
          return (
            ball(u, v, plus ? 8 : 10, plus ? 'ochre' : 'azure') +
            r(u - 4, v - 1, 8, 2, ink) +
            (plus ? r(u - 1, v - 4, 2, 8, ink) : '')
          )
        }
      ),
      0,
      k
    )
  }
  {
    const photo = (x, y, liq = false) =>
      vessel(
        x,
        y,
        124,
        97,
        0.81,
        'water',
        liq
          ? t(41, 52, 'Na⁺', pine) +
              t(81, 33, 'NO₃⁻', pine) +
              sediment(5, 92, 115, 18, white, '#88a7ae') +
              symbol(63, 84, 'AgCl', edge)
          : '',
        false
      )
    fieldFigure(
      'C01-2',
      '混合前后，哪些离子变了',
      '两杯稀溶液中，各取等物质的量的硝酸银和氯化钠。先把可溶性盐拆写成离子。',
      (i) => {
        const net = i === 2
        if (!i)
          return (
            t(90, 25, 'AgNO₃ 溶液', edge) +
            t(270, 25, 'NaCl 溶液', edge) +
            rep(2, (k) =>
              vessel(
                90 + 180 * k,
                140,
                125,
                99,
                0.79,
                'water',
                t(40, 75, k ? 'Cl⁻' : 'Ag⁺', brick, 16) + t(76, 46, k ? 'Na⁺' : 'NO₃⁻', pine, 16),
                false
              )
            ) +
            desk(140) +
            symbol(180, 94, '+', edge) +
            caption(184, '每个符号表示相同物质的量的离子')
          )
        return (
          photo(85, 134, true) +
          desk(134, 14, 155) +
          t(85, 23, '混合后', edge) +
          each(
            [
              ['Na⁺', 'Na⁺'],
              ['NO₃⁻', 'NO₃⁻'],
            ],
            ([a, b], j) => {
              const y = 52 + j * 32
              return (
                pad(214, y, a, 61, net ? gray : pine) +
                arrowGap(248, y - 5, 32, gray) +
                pad(315, y, b, 61, net ? gray : pine) +
                (net ? l(193, y - 5, 336, y - 5, brick, 2) : '')
              )
            }
          ) +
          t(265, 26, net ? '约去旁观离子' : '比较反应前后', edge) +
          pad(265, 131, 'Ag⁺ + Cl⁻ → AgCl↓', 162, brick) +
          band(184, net ? '原子守恒，电荷总数均为 0' : '白色沉淀中有原来的银离子和氯离子', net)
        )
      },
      [
        ['拆写'],
        ['沉淀', '银离子和氯离子生成难溶的氯化银。沉淀写化学式，不能拆回溶液中的自由离子。'],
        ['约去', raw`钠离子、硝酸根离子在反应前后种类和数量都不变。约去后剩 $\ce{Ag+ + Cl- -> AgCl v}$。`],
      ],
      199
    )
    workFigure(
      'C01-2_0',
      '四份纯物质和它们的固态样品',
      (i) => {
        if (i === 2)
          return (
            t(86, 26, '氯化钠晶体', edge) +
            t(274, 26, '溶于水后', edge) +
            camera(17, 43, 137, 91, microSalt(85, 90, false, 1.35)) +
            vessel(274, 142, 137, 108, 0.85, 'water', microSalt(68, 59, true, 1.08), false) +
            arrow(161, 90, 197, 90, teal) +
            t(86, 169, '离子位置固定', brick) +
            t(274, 169, '离子能自由移动', pine)
          )
        return (
          caption(25, i ? '电解质须是自身能电离的化合物' : '分别考查四种纯物质') +
          desk(111) +
          each(['蔗糖晶体', 'NaCl 晶体', '纯铜丝', '干冰'], (s, j) => {
            const x = 51 + j * 86
            let object =
              j === 2
                ? rep(
                    6,
                    (k) =>
                      o(x - 12 + 5 * k, 88 - (k % 2) * 2, 20, 'none', copper[1], 4) +
                      arc(x - 12 + 5 * k, 88 - (k % 2) * 2, 20, 190, 339, copper[4], 2)
                  )
                : j === 3
                  ? g(
                      x - 24,
                      73,
                      p('M0 0l17 -11h34l-17 11Z', pearl[0], 2, white) +
                        p('M0 0h34v37H0Z', pearl[0], 2, pearl[3]) +
                        p('M34 0l17 -11v36l-17 12Z', pearl[0], 2, pearl[2]) +
                        r(4, 5, 25, 3, white) +
                        r(4, 8, 4, 22, white)
                    )
                  : j === 1
                    ? tile(
                        x - 24,
                        67,
                        [
                          '.....0000000....',
                          '....055555550...',
                          '...05544445550..',
                          '..0554444455550.',
                          '.000000000000310',
                          '.054555455302310',
                          '.055444445302310',
                          '.054444345302310',
                          '.054443345302310',
                          '.054433345302310',
                          '.05455545530230.',
                          '.0533333333030..',
                          '.033222222203...',
                          '.00000000000....',
                        ],
                        pearl,
                        3.1
                      )
                    : crystal(x - 27, 64, 3.2)
            return (
              object +
              t(x, 147, s) +
              (i ? t(x, 173, ['不电离', '含离子', '单质', '分子晶体'][j], j === 1 ? pine : edge) : '')
            )
          })
        )
      },
      [
        [
          '先核对物质类别',
          raw`铜是单质，蔗糖不电离。$\ce{CO2}$ 的水溶液能导电与生成的碳酸有关，不能说明 $\ce{CO2}$ 是电解质。`,
        ],
        ['再看离子能否移动', '氯化钠晶体中的离子位置固定。溶于水或熔化时，离子才可自由移动。'],
      ],
      187
    )
    workFigure(
      'C01-2_1',
      '四对酸和碱，目标净反应是氢离子和氢氧根生成水',
      (i) =>
        band(27, '目标　H⁺ + OH⁻ → H₂O') +
        each(
          [
            ['稀硫酸', 'Ba(OH)₂ 溶液', '还生成沉淀'],
            ['醋酸', 'NaOH 溶液', '保留弱酸'],
            ['稀硝酸', 'KOH 溶液', '符合'],
            ['稀盐酸', 'Cu(OH)₂ 固体', '保留固体'],
          ],
          ([a, b, c], j) => {
            const y = 66 + j * 36,
              known = (i > 0 && j % 2 === 1) || i === 2
            return (
              tube(25, y + 8, 'water', 25, 15, 0.45) +
              t(84, y, a) +
              t(131, y, '+', edge) +
              tube(160, y + 8, 'water', 25, 15, j === 3 ? 0 : 0.45, j === 3 ? ball(0, -9, 6, 'azure') : '') +
              t(222, y, b, ink, 13) +
              (known ? cell(310, y, 81, c, j === 2 ? pine : brick, j === 2 ? fog : warm, 13) : '')
            )
          }
        ),
      [
        [
          '检查能否全拆',
          raw`醋酸是弱酸，$\ce{Cu(OH)2}$ 是难溶固体。直接把它们拆写成离子都会改变反应的含义。`,
        ],
        [
          '检查有无遗漏',
          raw`稀硫酸和氢氧化钡溶液混合还生成 $\ce{BaSO4}$ 沉淀。只有稀硝酸和氢氧化钾溶液混合时，约去旁观离子恰好得到目标式。`,
        ],
      ],
      199
    )
    workFigure(
      'C01-2_2',
      '氯化镁和氯化钠的混合水样中加入氢氧化钠',
      (i) => {
        if (!i)
          return (
            mixer(97, 138, '混合水样', 'MgCl₂　3 mmol', 138) +
            t(97, 195, 'NaCl　2 mmol', edge) +
            mixer(275, 138, '加入的溶质', 'NaOH　4 mmol') +
            desk(138) +
            arrow(214, 98, 177, 98, teal)
          )
        return (
          caption(25, '每格代表 1 mmol 离子') +
          each(
            [
              ['Mg²⁺', 3, 2],
              ['OH⁻', 4, 4],
              ['Na⁺', 6, 0],
            ],
            ([z, n, m], j) => {
              const y = 57 + 39 * j
              return (
                t(47, y + 5, z, ink, 15) +
                rep(
                  n,
                  (k) =>
                    panel(
                      87 + k * 24,
                      y - 11,
                      20,
                      21,
                      k < m ? 'slate' : j === 2 && k < 2 ? 'jade' : 'azure'
                    ) + (k < m ? l(87 + k * 24, y + 10, 107 + k * 24, y - 12, brick, 2.5) : '')
                ) +
                (i === 2 ? pad(291, y + 5, '余 ' + (n - m) + ' 格', 91, n === m ? edge : pine) : '')
              )
            }
          ) +
          band(185, i === 1 ? '划去沉淀消耗的 Mg²⁺ 和 OH⁻' : '阳离子合计 7 格，即 7 mmol', i === 2)
        )
      },
      [
        [
          '按反应比划去',
          raw`$\ce{Mg^2+ + 2OH- -> Mg(OH)2 v}$。$4\ \mathrm{mmol}$ 氢氧根只能沉淀 $2\ \mathrm{mmol}$ 镁离子。`,
        ],
        [
          '合计阳离子',
          raw`$\ce{Na+}$ 来自两种溶质，共 $(2+4)\ \mathrm{mmol}$。再加剩余的 $1\ \mathrm{mmol}$ 镁离子，得到 $7\ \mathrm{mmol}$。`,
        ],
      ],
      208
    )
    workFigure(
      'C01-2_3',
      '混合氢氧化钡和硫酸氢钠的稀溶液',
      (i) => {
        if (!i)
          return (
            mixer(89, 143, 'Ba(OH)₂', '2 mmol', 112) +
            mixer(271, 143, 'NaHSO₄', '3 mmol', 112) +
            desk(143) +
            symbol(179, 106, '+', edge) +
            caption(24, '两份溶质的物质的量不同')
          )
        return (
          caption(23, '每格代表 1 mmol 离子') +
          each(
            [
              ['Ba²⁺', 2, 2],
              ['SO₄²⁻', 3, 2],
              ['H⁺', 3, 3],
              ['OH⁻', 4, 3],
              ['Na⁺', 3, 0],
            ],
            ([z, n, m], j) => {
              const y = 49 + j * 30
              return (
                t(47, y + 5, z) +
                rep(
                  n,
                  (k) =>
                    panel(88 + 24 * k, y - 11, 19, 19, k >= m ? 'jade' : j < 2 ? 'ochre' : 'azure') +
                    (k < m && i > 1 ? l(88 + k * 24, y + 8, 107 + k * 24, y - 11, brick, 2.2) : '')
                ) +
                (i === 2
                  ? t(295, y + 5, n === m ? '耗尽' : '余 ' + (n - m) + ' 格', n === m ? gray : pine)
                  : j % 2
                    ? ''
                    : pad(
                        269,
                        y + (j === 4 ? 5 : 19),
                        ['生成 BaSO₄', '', '生成 H₂O', '', '旁观离子'][j],
                        112,
                        j === 4 ? pine : edge
                      ))
              )
            }
          )
        )
      },
      [
        [
          '分别找限量离子',
          raw`沉淀按 $1:1$ 消耗 $\ce{Ba^2+}$ 和 $\ce{SO4^2-}$ 各 $2\ \mathrm{mmol}$。中和按 $1:1$ 消耗 $\ce{H+}$ 和 $\ce{OH-}$ 各 $3\ \mathrm{mmol}$。`,
        ],
        [
          '合并并验电荷',
          raw`$\ce{2Ba^2+ + 2SO4^2- + 3H+ + 3OH- -> 2BaSO4 v + 3H2O}$。剩余离子所带正负电荷相抵，$3=2\times1+1$。`,
        ],
      ],
      192
    )
    workFigure(
      'C01-2_4',
      '氢氧化钙和碳酸氢钠的稀溶液，溶质等物质的量',
      (i) => {
        if (!i)
          return (
            caption(25, '溶质的物质的量之比') +
            mixer(86, 144, 'Ca(OH)₂', '1 份', 112) +
            mixer(274, 144, 'NaHCO₃', '1 份', 112) +
            t(180, 114, '1 ∶ 1', ink, 16) +
            desk(144)
          )
        return (
          caption(23, '各取 1 份，追踪参与反应的离子') +
          pad(49, 58, 'HCO₃⁻', 78) +
          pad(49, 96, 'OH⁻', 78) +
          p('M88 53H106V91H88', edge, 2) +
          arrowGap(106, 72, 23) +
          pad(172, 77, 'CO₃²⁻', 77, pine) +
          pad(172, 117, 'Ca²⁺', 77) +
          pad(49, 145, '另 1 份 OH⁻', 87, blue) +
          t(173, 49, '同时生成水', edge, 13) +
          (i === 2
            ? p('M210 72H224V112H210', edge, 2) +
              arrowGap(224, 92, 16) +
              vessel(295, 130, 96, 76, 0.73, 'water', sediment(4, 72, 88, 17, white, steel[3]), false) +
              t(295, 102, 'CaCO₃↓', ink) +
              band(177, '剩余 OH⁻ 不计入净反应', true)
            : '')
        )
      },
      [
        [
          '先转化碳酸氢根',
          raw`每份 $\ce{HCO3-}$ 只消耗一份 $\ce{OH-}$，生成一份 $\ce{CO3^2-}$ 和一份水。另一份 $\ce{OH-}$ 留在溶液中。`,
        ],
        [
          '再合并沉淀反应',
          raw`生成的碳酸根恰好沉淀全部钙离子。约去中间生成物，得 $\ce{Ca^2+ + OH- + HCO3- -> CaCO3 v + H2O}$。`,
        ],
      ],
      191
    )
  }

  function pipette(x, y, fill = 'water', k = 1, drop = true) {
    const col = inkLab.wash(fill)
    return g(
      x,
      y,
      tile(
        -6,
        -48,
        [
          '..0000..',
          '.044440.',
          '04444330',
          '04443330',
          '04443330',
          '04433320',
          '04333220',
          '03333220',
          '.022220.',
          '.000000.',
          '..5555..',
          '..5555..',
        ],
        ['#512b21', '#733826', '#89362b', '#c14c32', '#e97952', '#acc5cb'],
        1.5
      ) +
        p('M-3 -32V-16L-1 -10V-6H1V-10L3 -16V-32Z', steel[0], 1.5, ivory) +
        f('M-2 -25H2V-16L0 -11L-2 -16Z', col) +
        r(-2, -30, 1, 12, white) +
        (drop ? inkLab.droplet(0, 4, col, 0.73) : ''),
      0,
      k
    )
  }
  function sedimentTube(x, y, color = 'water', ppt = false, w = 33, h = 75, frac = 0.59) {
    const z = w / 2 - 2
    return tube(
      x,
      y,
      color,
      h,
      w,
      frac,
      ppt
        ? f(`M${-z} ${-z - 5}H${z}v3a${z} ${z} 0 0 1 ${-2 * z} 0Z`, ppt === true ? white : ppt) +
            sediment(-z, -z - 2, z * 2, 11, ppt === true ? white : ppt, '#829da1')
        : ''
    )
  }
  function rack(y, x = 20, u = 340, positions = []) {
    return (
      panel(x, y - 12, u - x, 12, steel) +
      shelf(x - 5, y, u + 5, 6, 'sand') +
      each(positions, (x) => r(x - 10, y - 9, 20, 5, steel[0]))
    )
  }
  function filterMark(x, y, k = 1) {
    return g(
      x,
      y,
      p('M-28 -19H28L6 6V21H-6V6Z', edge, 2, seaGlass) +
        p('M-24 -17H24L0 5Z', steel[3], 1, white) +
        p('M-17 -13H17L0 2Z', light, 1.5, ivory) +
        r(-3, 7, 2, 11, white),
      0,
      k
    )
  }
  {
    fieldFigure(
      'C01-3',
      '条件会改变检验结果',
      '透过液体还能看清背后的花纹，这叫透明。显蓝色的硫酸铜溶液也可以透明。',
      (i) => {
        if (!i)
          return (
            desk(146) +
            rep(2, (j) => {
              const x = 91 + j * 178
              return (
                t(x, 27, j ? '硫酸铜溶液' : '氯化钠溶液', edge, 15) +
                vessel(
                  x,
                  146,
                  121,
                  102,
                  0.74,
                  j ? 'cu' : 'water',
                  rep(5, (k) => p(`M${24 + 16 * k} 14V89`, edge, 1.25)) +
                    p('M18 57H101M18 74H101', edge, 1.25) +
                    crisp(
                      panel(43, 38, 27, 44, 'slate') +
                        tile(
                          47,
                          46,
                          [
                            '....1....',
                            '...111...',
                            '..11211..',
                            '.1122211.',
                            '112232211',
                            '.1122211.',
                            '..11211..',
                            '...111...',
                            '....1....',
                          ],
                          ['', honey, sun, white],
                          2
                        )
                    ),
                  false
                ) +
                t(x, 181, j ? '透明，有色' : '透明，无色', j ? blue : edge)
              )
            })
          )
        if (i === 1)
          return (
            caption(24, '同样加碳酸氢钠溶液') +
            rep(2, (j) => {
              const x = 89 + 182 * j
              return (
                pipette(x, 78, 'water', 0.82) +
                vessel(
                  x,
                  149,
                  109,
                  58,
                  0.73,
                  'water',
                  j ? bubbles(34, 49, 6, sea, 6) + bubbles(72, 46, 6) : ''
                ) +
                t(x, 184, j ? '稀盐酸，放气' : '食盐水，不放气', j ? brick : edge)
              )
            }) +
            desk(149)
          )
        return (
          caption(24, '原样不含 Cl⁻，也可能出现白色沉淀') +
          tube(60, 144, 'water', 78, 32) +
          t(60, 174, '蒸馏水', ink) +
          arrow(89, 97, 144, 97, teal) +
          t(116, 79, '加盐酸', edge) +
          tube(175, 144, 'water', 78, 32, 0.66, t(0, -18, 'Cl⁻', brick)) +
          arrow(206, 97, 269, 97, teal) +
          t(236, 79, '加 AgNO₃', edge) +
          sedimentTube(303, 144, 'water', true) +
          t(303, 174, 'AgCl', ink) +
          t(175, 174, '引入 Cl⁻', brick)
        )
      },
      [
        ['看颜色'],
        [
          '补条件',
          raw`在酸性溶液中，还要考虑 $\ce{H+}$。$\ce{HCO3- + H+ -> CO2 ^ + H2O}$，所以碳酸氢根不能在强酸中大量存在。`,
        ],
        [
          '追来源',
          raw`蒸馏水中先加盐酸，再加硝酸银，也会生成 $\ce{AgCl}$。判断原样成分时，必须排除试剂带入的离子。`,
        ],
      ],
      199
    )
    workFigure(
      'C01-3_0',
      '无色透明溶液中四组待判断的离子',
      (i) =>
        band(26, '原溶液无色且透明') +
        each(
          [
            ['Ba²⁺', 'K⁺', 'SO₄²⁻', 'Cl⁻'],
            ['Cu²⁺', 'Na⁺', 'Cl⁻', 'NO₃⁻'],
            ['Na⁺', 'K⁺', 'Cl⁻', 'NO₃⁻'],
            ['Mg²⁺', 'Na⁺', 'OH⁻', 'Cl⁻'],
          ],
          (zs, j) => {
            const y = 60 + j * 37,
              known = i === 2 || (j === 1 && i)
            return (
              each(zs, (z, k) => {
                const bad = known && j !== 2 && (k === 0 || (j !== 1 && k === 2))
                return cell(
                  36 + k * 58,
                  y,
                  53,
                  z,
                  bad ? brick : known && j === 2 ? pine : ink,
                  bad ? warm : known && j === 2 ? fog : white
                )
              }) +
              (known
                ? sedimentTube(256, y + 9, j === 1 ? 'cu' : 'water', j === 0 || j === 3, 19, 30, 0.7) +
                  t(310, y, ['BaSO₄↓', '有色', '可共存', 'Mg(OH)₂↓'][j], j === 2 ? pine : brick, 13)
                : '')
            )
          }
        ),
      [
        ['先排除有色离子', raw`含大量水合铜离子的水溶液显蓝色，清澈透明也不符合“无色”这一要求。`],
        [
          '再查成对反应',
          raw`另外两组分别生成 $\ce{BaSO4}$、$\ce{Mg(OH)2}$ 沉淀。剩下的钠、钾、氯、硝酸根离子都无色，彼此不发生明显反应。`,
        ],
      ],
      197
    )
    workFigure(
      'C01-3_1',
      '石蕊变红，氢离子浓度为每升 0.10 摩尔',
      (i) => {
        if (!i)
          return (
            caption(24, '观察石蕊溶液的颜色') +
            t(181, 121, '紫色石蕊', edge) +
            tube(72, 142, 'litmus', 85, 39, 0.66) +
            arrow(118, 91, 243, 91, edge) +
            t(181, 74, '遇水样', edge) +
            tube(287, 142, 'red', 85, 39, 0.66) +
            band(180, 'c(H⁺) = 0.10 mol/L')
          )
        return (
          band(26, '先补入 H⁺，再看每组离子', true) +
          each(
            [
              ['Na⁺、K⁺、CO₃²⁻', '酸消耗碳酸根'],
              ['Fe²⁺、K⁺、NO₃⁻', '发生氧化还原'],
              ['K⁺、Mg²⁺、Cl⁻', '可以大量共存'],
              ['Ba²⁺、Na⁺、SO₄²⁻', '生成硫酸钡'],
            ],
            ([z, c], j) => {
              const y = 62 + j * 36,
                show = i === 2 || j < 2
              return (
                cell(93, y, 166, z, ink, white, 14) +
                (show
                  ? arrow(181, y - 5, 201, y - 5, j === 2 ? teal : rust, 2) +
                    pad(275, y, c, 140, j === 2 ? pine : brick)
                  : '')
              )
            }
          )
        )
      },
      [
        [
          '酸性改变判断',
          raw`$\ce{CO3^2-}$ 被酸消耗。酸性条件下硝酸根能氧化 $\ce{Fe^2+}$，只查沉淀会漏掉这一组。`,
        ],
        [
          '再查沉淀',
          raw`$\ce{Ba^2+}$ 和 $\ce{SO4^2-}$ 生成沉淀。$\ce{K+}$、$\ce{Mg^2+}$、$\ce{Cl-}$ 与题设酸性条件相容，彼此也能大量共存。`,
        ],
      ],
      197
    )
    workFigure(
      'C01-3_2',
      '四种可能的离子，取一百毫升水样加足量氯化钡',
      (i) => {
        if (!i)
          return (
            vessel(83, 144, 114, 96, 0.76, 'water') +
            desk(144, 16, 149) +
            t(83, 179, '100 mL 水样', ink) +
            t(259, 27, '浓度 / (mol/L)', edge) +
            table(175, 41, 166, [
              ['Na⁺', '0.12'],
              ['K⁺', '0.08'],
              ['Cl⁻', '0.14'],
              ['SO₄²⁻', '待求'],
            ]) +
            t(259, 179, '加足量 BaCl₂', edge)
          )
        return (
          caption(24, '以 100 mL 水样为准，每格表示 1 mmol 电荷') +
          each(
            [
              ['正', 12, 'Na⁺', 'K⁺'],
              ['负', 14, 'Cl⁻', 'SO₄²⁻'],
            ],
            ([s, n, a, b], j) => {
              const y = 47 + j * 55
              return (
                t(26, y + 16, s, ink) +
                rep(20, (k) => panel(49 + k * 14.5, y, 13, 20, k < n ? 'azure' : j ? 'ochre' : 'jade')) +
                t(49 + n * 7.25, y + 39, a, edge) +
                t(49 + (n + 20) * 7.25, y + 39, b, edge)
              )
            }
          ) +
          band(180, i === 1 ? '硫酸根共提供 6 mmol 负电荷' : '3 mmol 硫酸根 → 3 mmol 硫酸钡', i === 2)
        )
      },
      [
        [
          '配平正负电荷',
          raw`每份样品中，钠、钾、氯离子各有 $12$、$8$、$14\ \mathrm{mmol}$。还需 $(12+8-14)\ \mathrm{mmol}$ 负电荷才能相抵。`,
        ],
        [
          '区分电荷和离子',
          raw`$1$ 个硫酸根带 $2$ 个单位负电荷，故有 $6/2=3\ \mathrm{mmol}$ 硫酸根。钡离子足量，生成 $3\ \mathrm{mmol}$ 硫酸钡。`,
        ],
      ],
      196
    )
    workFigure(
      'C01-3_3',
      '依次加盐酸、氯化钡和硝酸银检验无色水样',
      (i) => {
        const fixed = i === 2
        return (
          caption(
            23,
            fixed ? '修正方案，图示对应三种离子都存在的情况' : '原方案试剂　待检 CO₃²⁻、SO₄²⁻、Cl⁻'
          ) +
          desk(144) +
          each(fixed ? ['过量稀 HNO₃', '足量 Ba(NO₃)₂', 'AgNO₃'] : ['盐酸', 'BaCl₂', 'AgNO₃'], (z, j) => {
            const x = [59, 170, 296][j],
              bad = i === 1 && j < 2
            return (
              t(x, 49, z, bad ? brick : edge) +
              (j === 0 && fixed
                ? tube(x, 141, 'water', 73, 37, 0.6, bubbles(0, -12, 6))
                : sedimentTube(x, 141, 'water', fixed && j > 0, 37, 73, 0.6)) +
              (j < 2
                ? fixed && j === 1
                  ? filterMark(232, 95, 0.78) + t(231, 134, '过滤', pine, 13)
                  : arrow(x + 29, 102, x + 78, 102, edge)
                : '') +
              (i
                ? pad(
                    x,
                    178,
                    fixed ? ['看气泡', '看沉淀', '检验滤液'][j] : bad ? '带入 Cl⁻' : '来源不明',
                    96,
                    fixed ? pine : brick
                  )
                : '')
            )
          })
        )
      },
      [
        [
          '追踪氯离子',
          raw`盐酸和 $\ce{BaCl2}$ 都带入 $\ce{Cl-}$。即使原样没有氯离子，最后仍能产生白色沉淀。`,
        ],
        [
          '改变试剂并过滤',
          raw`加过量稀硝酸，看是否放气。待放气结束，加足量硝酸钡，看是否有白色沉淀。过滤后向滤液加硝酸银，看是否有白色沉淀。三项依次检验碳酸根、硫酸根和氯离子。`,
        ],
      ],
      197
    )
    workFigure(
      'C01-3_4',
      '一份无色溶液，先加足量盐酸放气，后加氯化钡生成沉淀',
      (i) => {
        if (i === 2)
          return (
            caption(24, '由阴离子倒推原样中的阳离子') +
            pad(58, 66, 'CO₃²⁻', 88) +
            pad(58, 109, 'SO₄²⁻', 88) +
            p('M102 61H119V104H102', edge, 2) +
            arrow(119, 83, 154, 83, brick) +
            pad(190, 66, 'Ba²⁺', 69, brick) +
            t(287, 66, '均不能共存', brick) +
            pad(190, 109, 'K⁺', 69, pine) +
            t(287, 109, '一定存在', pine) +
            band(164, '试剂带入 Cl⁻，原样中是否含 Cl⁻ 未知')
          )
        return (
          t(90, 26, '加足量稀盐酸', edge) +
          t(270, 26, '再加 BaCl₂ 溶液', edge) +
          tube(90, 143, 'water', 92, 46, 0.69, bubbles(-5, -13, 8) + bubbles(7, -22, 5)) +
          sedimentTube(270, 143, 'water', true, 46, 92, 0.69) +
          arrow(130, 100, 230, 100, teal) +
          t(180, 83, '放气结束', edge) +
          t(90, 174, i ? '有 CO₃²⁻' : '有气泡', i ? pine : ink) +
          t(270, 174, i ? '有 SO₄²⁻' : '白色沉淀', i ? pine : ink)
        )
      },
      [
        [
          '按顺序认现象',
          raw`题设范围内，遇酸放气说明含碳酸根。待其除尽，再加钡盐仍有白色沉淀，说明含硫酸根。`,
        ],
        [
          '反推阳离子',
          raw`这两种阴离子都不能与 $\ce{Ba^2+}$ 大量共存。原样必须有 $\ce{K+}$ 才能保持电中性。两种试剂都引入氯离子，不能确认原样是否含它。`,
        ],
      ],
      192
    )
  }

  function electron(x, y, sz = 9) {
    return ball(x, y, sz, 'ochre') + r(x - sz * 0.47, y - 1.1, 0.94 * sz, 2.2, ink)
  }
  function eGroup(x, y, n, step = 26, k = 8) {
    return rep(n, (j) => electron(x + step * j, y, k))
  }
  function pair(x, y, color, R = 13) {
    return g(x, y, ball(-R, 0, R, color) + ball(R, 0, R, color))
  }
  {
    fieldFigure(
      'C01-4',
      '把两种电子得失对齐',
      raw`沿着同种元素追踪化合价。一个铝原子变为 $\ce{Al^3+}$ 时失去三个电子。一个 $\ce{Cu^2+}$ 变成铜原子时得到两个电子。`,
      (i) => {
        if (i === 2)
          return (
            caption(23, '加入的铝全部转化成 Al³⁺') +
            each(
              [
                ['铝原子', '0.15 mol', 2.5, 'slate'],
                ['转移电子', '0.45 mol', 7.5, 'ochre'],
                ['铜离子', '0.225 mol', 3.75, 'clay'],
              ],
              ([s, n, z, c], j) => {
                const y = 54 + j * 42
                return t(48, y + 4, s, ink) + panel(91, y - 11, 21 * z, 20, c) + t(299, y + 4, n, edge)
              }
            ) +
            band(182, '失去和得到的是同一批电子，只数一边', true)
          )
        if (i === 1)
          return (
            caption(24, '最少能把几组凑成相同的电子数？') +
            rep(
              2,
              (j) => pad(116 + 129 * j, 58, 'Al', 106, edge) + dim(63 + 129 * j, 74, 169 + 129 * j, 74, gray)
            ) +
            eGroup(73, 93, 6, 43, 10) +
            rep(
              3,
              (j) =>
                dim(64 + 86 * j, 113, 126 + 86 * j, 113, brick) + pad(95 + 86 * j, 140, 'Cu²⁺', 65, brick)
            ) +
            band(181, '2 个 Al 失去 6e⁻，3 个 Cu²⁺ 得到 6e⁻', true)
          )
        return (
          caption(23, '每个变价原子对应多少个电子？') +
          each(
            [
              ['Al', 'Al³⁺', 3, '失去', zinc],
              ['Cu²⁺', 'Cu', 2, '得到', copper],
            ],
            ([a, b, n, z, c], j) => {
              const y = 64 + 70 * j
              return (
                ball(39, y, 19, c) +
                label(39, y + 5, a, ink) +
                arrow(67, y, 125, y, edge) +
                ball(155, y, 19, c) +
                label(155, y + 5, b, ink) +
                t(216, y + 5, z, edge) +
                eGroup(260, y, n)
              )
            }
          )
        )
      },
      [
        ['每个原子'],
        ['配最小整数比', '把电子画在中间。上边每三个一组，下边每两个一组。最少画六个就能同时分完。'],
        [
          '按物质的量计算',
          raw`$0.15\ \mathrm{mol}$ 铝失去 $0.45\ \mathrm{mol}$ 电子，能还原 $0.45/2=0.225\ \mathrm{mol}$ 铜离子。`,
        ],
      ],
      197
    )
    workFigure(
      'C01-4_0',
      '锌与铜离子反应，生成锌离子和铜',
      (i) => {
        if (!i)
          return (
            band(28, 'Zn + Cu²⁺ → Zn²⁺ + Cu') +
            each(['反应前', '锌过量，反应后'], (s, j) => {
              const x = 80 + j * 200
              return (
                vessel(
                  x,
                  146,
                  106,
                  70,
                  0.71,
                  j ? 'water' : 'cu',
                  inkLab.strip(40, -24, 24, 80, zinc) +
                    (j
                      ? sediment(39, 59, 26, 15, copper[2], copper[1]) +
                        r(38, 29, 4, 22, copper[3]) +
                        r(63, 25, 4, 32, copper[2])
                      : ''),
                  false
                ) + t(x, 181, s)
              )
            }) +
            desk(146) +
            arrow(147, 105, 213, 105, teal)
          )
        return (
          caption(24, '化合价') +
          t(35, 61, '+2', edge) +
          t(35, 135, '0', edge) +
          rep(2, (j) => dash(59, 56 + j * 74, 330, 56 + j * 74, gray)) +
          pad(94, 135, 'Zn', 59, pine) +
          arrow(95, 114, 146, 73, teal) +
          pad(154, 61, 'Zn²⁺', 60, pine) +
          pad(217, 61, 'Cu²⁺', 61, brick) +
          arrow(226, 73, 276, 114, brick) +
          pad(283, 135, 'Cu', 61, brick) +
          t(119, 163, '失去 2e⁻', pine) +
          t(255, 163, '得到 2e⁻', brick) +
          (i === 2 ? t(119, 188, '还原剂 Zn', pine) + t(255, 188, '氧化剂 Cu²⁺', brick) : '')
        )
      },
      [
        ['沿同种元素看升降', raw`锌由 $0$ 价升到 $+2$ 价，失电子。铜由 $+2$ 价降到 $0$ 价，得电子。`],
        [
          '判断两种反应物',
          raw`锌被氧化，是还原剂。$\ce{Cu^2+}$ 被还原，是氧化剂。两种角色都要回到反应物中找。`,
        ],
      ],
      202
    )
    workFigure(
      'C01-4_1',
      '酸性条件下高锰酸根变为二价锰，亚铁离子变为三价铁',
      (i) => {
        if (!i)
          return (
            caption(24, '足量稀硫酸中，两种元素发生变价') +
            each(
              [
                ['MnO₄⁻', 'Mn²⁺', '0.02 mol'],
                ['Fe²⁺', 'Fe³⁺', '待求'],
              ],
              ([a, b, z], j) => {
                const y = 73 + j * 78
                return (
                  pad(70, y, a, 85) +
                  t(70, y + 26, z, edge) +
                  arrow(131, y - 5, 230, y - 5, teal) +
                  pad(290, y, b, 85)
                )
              }
            )
          )
        return (
          t(66, 28, 'MnO₄⁻', ink) +
          t(185, 28, 'Mn 的化合价', edge) +
          t(300, 28, 'Mn²⁺', ink) +
          pad(66, 62, '+7', 61, blue) +
          arrow(105, 57, 260, 57, sea) +
          pad(300, 62, '+2', 61, blue) +
          t(47, 105, '得到', edge) +
          eGroup(104, 100, 5, 38) +
          (i === 1
            ? band(165, 'Fe²⁺ → Fe³⁺，每个离子失去 1 个电子')
            : rep(
                5,
                (j) =>
                  arrow(104 + 38 * j, 131, 104 + 38 * j, 112, teal, 1.8, 6) +
                  t(104 + 38 * j, 149, 'Fe²⁺', pine, 13)
              ) + band(183, '0.02 × 5 = 0.10，消耗 0.10 mol Fe²⁺', true))
        )
      },
      [
        [
          '从总电荷反推化合价',
          raw`若锰为 $x$ 价，则 $x+4\times(-2)=-1$。由 $+7$ 价降至 $+2$ 价，每个高锰酸根得到五个电子。`,
        ],
        [
          '把得失一一对上',
          raw`每个 $\ce{Fe^2+}$ 只提供一个电子。消耗的 $\ce{Fe^2+}$ 和转移的电子等物质的量，均为 $0.10\ \mathrm{mol}$。`,
        ],
      ],
      199
    )
    workFigure(
      'C01-4_2',
      '氯气全部转化为氯离子和氯酸根离子',
      (i) => {
        if (i === 2)
          return (
            caption(25, '按氯原子分成六个等份') +
            rep(6, (j) => ball(55 + 50 * j, 77, 18, j === 5 ? 'ochre' : 'jade')) +
            dim(37, 108, 273, 108, teal) +
            dim(287, 108, 324, 108, brick) +
            t(155, 136, 'Cl⁻ 占 5 份', pine) +
            t(304, 136, '其余 1 份', brick, 13) +
            band(174, '1.20 mol × 5/6 = 1.00 mol', true)
          )
        return (
          t(85, 27, '0.60 mol Cl₂') +
          pair(85, 91, 'jade', 21) +
          t(85, 142, i ? '氯为 0 价' : '只示两种去向', edge) +
          p('M132 91H160V53M160 91V133', edge, 2) +
          arrowGap(160, 53, 54) +
          arrowGap(160, 133, 54) +
          pad(272, 58, 'Cl⁻', 81, i ? pine : ink) +
          pad(272, 138, 'ClO₃⁻', 81, i ? brick : ink) +
          (i ? t(272, 86, '−1 价，得 1e⁻', pine) + t(272, 166, '+5 价，失 5e⁻', brick) : '')
        )
      },
      [
        [
          '分别跟踪两条去向',
          raw`每个氯原子还原为 $\ce{Cl-}$ 得一个电子，氧化为 $\ce{ClO3-}$ 中的氯时失五个电子。得失相等，两者之比为 $5:1$。`,
        ],
        [
          '先按原子总量分份',
          raw`$0.60\ \mathrm{mol}$ 氯气含 $1.20\ \mathrm{mol}$ 氯原子。其中 $5/6$ 转化为氯离子，得到 $1.00\ \mathrm{mol}$。`,
        ],
      ],
      191
    )
    workFigure(
      'C01-4_3',
      '酸性废水中用亚铁离子还原重铬酸根，杂质消耗投入量的百分之二十',
      (i) => {
        if (!i)
          return (
            mixer(93, 136, '酸性废水', 'Cr₂O₇²⁻　0.040 mol', 123, '#fca842') +
            desk(136, 16, 169) +
            t(263, 44, '投入 Fe²⁺', edge) +
            pixelsBar(186, 62, 154, [
              [4, light],
              [1, peach],
            ]) +
            l(323, 90, 323, 109, edge) +
            t(266, 132, '杂质消耗 20%', brick) +
            t(264, 168, '产物含 Cr³⁺、Fe³⁺', edge)
          )
        if (i === 1)
          return (
            caption(24, '每个重铬酸根含 2 个变价的铬原子') +
            rep(2, (j) => {
              const x = 92 + 176 * j
              return (
                pad(x, 61, 'Cr　+6 → +3', 139, pine) +
                dim(x - 42, 81, x + 42, 81, teal) +
                eGroup(x - 34, 105, 3, 34, 10)
              )
            }) +
            t(180, 144, '两个铬原子各得到 3 个电子', edge) +
            band(179, '共需 6 个 Fe²⁺，每个提供 1 个电子')
          )
        if (i === 2)
          return (
            caption(24, '酸性条件下补齐氧和氢') +
            t(86, 56, '反应物', edge) +
            t(274, 56, '生成物', edge) +
            each(
              [
                ['Cr₂O₇²⁻', '2Cr³⁺'],
                ['6Fe²⁺', '6Fe³⁺'],
                ['14H⁺', '7H₂O'],
              ],
              ([a, b], j) => {
                const y = 86 + j * 31
                return pad(86, y, a, 118, j === 2 ? blue : ink) + pad(274, y, b, 118, j === 2 ? blue : ink)
              }
            ) +
            arrow(151, 112, 209, 112, gray) +
            t(180, 180, '两侧电荷总数均为 +24', pine)
          )
        return (
          caption(30, '投入的 Fe²⁺ 总量') +
          dim(25, 50, 335, 50, edge) +
          pixelsBar(
            25,
            67,
            310,
            [
              [4, mint, '还原重铬酸根'],
              [1, peach, '杂质'],
            ],
            30
          ) +
          t(149, 123, '80% 对应 0.240 mol', pine) +
          t(304, 123, '20%', brick) +
          band(172, '至少投入 0.240 mol ÷ 0.80 = 0.300 mol', true)
        )
      },
      [
        ['先配电子', raw`铬由 $+6$ 价降为 $+3$ 价。一个重铬酸根得到 $2\times3=6$ 个电子，需六个亚铁离子。`],
        [
          '再配原子和电荷',
          raw`$\ce{Cr2O7^2- + 6Fe^2+ + 14H+ -> 2Cr^3+ + 6Fe^3+ + 7H2O}$。先用水配平氧，再用氢离子配平氢。`,
        ],
        [
          '还原所需量与总投入量',
          raw`有效用量为 $6\times0.040=0.240\ \mathrm{mol}$。这是总投入的 $80\%$，须除以 $0.80$。`,
        ],
      ],
      198
    )
    workFigure(
      'C01-4_4',
      '过氧化氢分解，生成零点一八摩尔氧气',
      (i) => {
        if (!i)
          return (
            t(76, 28, 'H₂O₂', ink, 16) +
            t(275, 28, 'O₂', ink, 16) +
            conical(76, 135, 'water', 1.25, bubbles(-5, -10, 3) + bubbles(6, -7, 4)) +
            bubbles(76, 81, 5) +
            arrow(123, 94, 225, 94, edge) +
            t(175, 76, '追踪氧气', edge) +
            pair(275, 94, 'rose', 19) +
            t(76, 166, '氧为 −1 价', edge) +
            t(275, 166, '0.18 mol', edge)
          )
        return (
          caption(25, '只跟踪转变为氧气的氧原子') +
          pair(180, 78, 'rose', 24) +
          rep(2, (j) => {
            const x = 69 + 222 * j
            return (
              t(x, 67, '−1 价 → 0 价', edge) +
              t(x, 105, '失去', pine) +
              electron(x + 32, 100) +
              arrow(160 + j * 40, 109, 160 + j * 40, 131, teal)
            )
          }) +
          t(180, 152, '0.36 mol 氧原子', ink) +
          (i === 2 ? band(185, '只数失去的一侧，共转移 0.36 mol 电子', true) : '')
        )
      },
      [
        [
          '每个氧气分子有两个氧原子',
          raw`$0.18\ \mathrm{mol}$ 氧气中有 $0.36\ \mathrm{mol}$ 氧原子。它们的化合价由 $-1$ 升到 $0$。`,
        ],
        [
          '只计一侧',
          raw`每个变为单质的氧原子失去一个电子，共失去 $0.36\ \mathrm{mol}$ 电子。变为水的氧原子得到的是同一批电子。`,
        ],
      ],
      201
    )
  }
})()
