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

  // C02 · Sodium chemistry and measurements.
  function balance(x, y, n, load = '', w = 127) {
    return g(
      x,
      y,
      panel(-w / 2 + 9, 32, 17, 7, graphite) +
        panel(w / 2 - 26, 32, 17, 7, graphite) +
        panel(-w / 2, 4, w, 30, steel, 5) +
        shelf(-w / 2 + 6, -3, w / 2 - 6, 9, 'slate') +
        chip(-w / 2 + 10, 10, w - 42, 17, ink) +
        t(-11, 24, n, mint, 14) +
        ball(w / 2 - 16, 19, 6, 'ochre') +
        load
    )
  }
  function saltsPan(x, y, col = white) {
    return g(
      x,
      y,
      p('M-47 -24L-37 -3H37L47 -24Z', edge, 2, ice) +
        sediment(-34, -7, 68, 20, col, steel[3]) +
        l(-48, -24, 48, -24, steel[1], 2)
    )
  }
  {
    function acidLine(i) {
      const end = [0, 10, 14, 22][i],
        X = (n) => 33 + n * 9.4,
        Y = (n) => 150 - n * 9
      return (
        t(27, 22, '生成的 CO₂ / mmol', edge, 13, 'start') +
        grid(X(0), Y(10), 206.8, 90, 47, 45) +
        arrow(X(0), Y(0), X(22) + 10, Y(0), ink, 1.7, 7) +
        arrow(X(0), Y(0), X(0), Y(10) - 23, ink, 1.7, 7) +
        rep(5, (j) => t(X(5 * j), 171, 5 * j, edge, 13)) +
        t(15, Y(5) + 5, '5', edge, 13) +
        t(15, Y(10) + 5, '10', edge, 13) +
        t(144, 194, '累计加入 HCl / mmol', ink, 13) +
        (i === 2 ? dash(X(14), Y(0), X(14), Y(4), rust) + dash(X(0), Y(4), X(14), Y(4), rust) : '') +
        p(
          `M33 150H${X(Math.min(10, end))}L${X(Math.min(20, end))} ${Y(Math.min(10, Math.max(0, end - 10)))}H${X(end)}`,
          teal,
          3
        ) +
        o(X(end), Y(Math.min(10, Math.max(0, end - 10))), 4.5, sun, ink, 1.5) +
        pipette(305, 80, 'water', 0.82) +
        vessel(305, 152, 71, 62, 0.68, 'water', i === 2 ? bubbles(34, 53, 6) : '', false) +
        t(305, 180, end + ' mmol', ink, 14) +
        t(305, 199, '已加 HCl', edge, 13) +
        (i === 2 ? pad(165, 94, '(14, 4)', 72, pine) : '')
      )
    }
    fieldFigure(
      'C02-1',
      '碳酸钠逐滴遇酸',
      raw`起初有 $10\ \mathrm{mmol}$ 碳酸钠。逐滴加入盐酸，充分搅拌。按两段计量模型，忽略气体溶解。`,
      acidLine,
      [
        ['起点'],
        [
          '先转化',
          raw`前 $10\ \mathrm{mmol}$ 的 $\ce{H+}$ 用于 $\ce{CO3^2- + H+ -> HCO3-}$，还没有气体生成。`,
        ],
        [
          '再放气',
          raw`继续加入 $4\ \mathrm{mmol}$ 盐酸时发生 $\ce{HCO3- + H+ -> CO2 ^ + H2O}$，生成 $4\ \mathrm{mmol}$ 二氧化碳。`,
        ],
        [
          '到平台',
          raw`酸累计达到 $20\ \mathrm{mmol}$ 时，全部碳已进入二氧化碳。再加酸，生成的气体总量也不增加。`,
        ],
      ],
      215
    )
    workFigure(
      'C02-1_0',
      '少量钠和足量硫酸铜水溶液，分析反应现象',
      (i) => {
        if (!i)
          return (
            caption(24, '课堂记录中的两种物质') +
            inkLab.strip(54, 90, 50, 32, zinc) +
            r(54, 92, 45, 5, '#edf1ef') +
            p('M31 123H125L113 143H43Z', edge, 2, white) +
            vessel(264, 142, 113, 85, 0.72, 'cu') +
            desk(143) +
            t(78, 181, '少量钠', edge) +
            t(264, 181, '硫酸铜水溶液', blue)
          )
        return (
          caption(25, '水溶液中，按两步分析') +
          vessel(
            87,
            147,
            125,
            91,
            0.72,
            'cu',
            bubbles(37, 40, 6, sea, 5) +
              bubbles(76, 41, 6, sea, 6) +
              (i === 2
                ? sediment(4, 86, 117, 23, '#2c97df', '#1465a3') +
                  sediment(7, 78, 101, 11, '#3999ca', '#e1fcff')
                : '') +
              inkLab.strip(38, 20, 28, 12, zinc),
            false
          ) +
          desk(147, 12, 163) +
          table(
            173,
            65,
            173,
            [['先看水', 'Na 与 H₂O'], ['生成', 'NaOH 和 H₂'], ...(i === 2 ? [['再看离子', 'Cu(OH)₂↓']] : [])],
            i === 1 ? 1 : 2
          ) +
          caption(187, i === 1 ? '先判断气体的来源' : '放出氢气，出现蓝色沉淀', pine, 14)
        )
      },
      [
        [
          '钠先与水反应',
          raw`$\ce{2Na + 2H2O -> 2NaOH + H2 ^}$。水也能参加反应，不能直接套用“活泼金属置换铜”的判断。`,
        ],
        [
          '再检查溶液中的离子',
          raw`$\ce{Cu^2+ + 2OH- -> Cu(OH)2 v}$。反应生成的氢氧根遇铜离子，出现蓝色沉淀。`,
        ],
      ],
      202
    )
    workFigure(
      'C02-1_1',
      '0.30 mol 二氧化碳通过足量过氧化钠，生成碳酸钠和氧气',
      (i) => {
        if (!i)
          return (
            caption(27, '只分析反应计量') +
            pad(61, 90, 'CO₂', 87) +
            t(61, 124, '0.30 mol', blue) +
            arrow(111, 85, 142, 85, teal) +
            panel(149, 54, 117, 69, steel, 5) +
            chip(154, 59, 107, 59, ivory) +
            sediment(154, 118, 107, 43, '#f9e878', '#af8839') +
            t(207, 78, 'Na₂O₂', ink) +
            t(207, 155, '足量', edge) +
            arrow(274, 85, 301, 85, teal) +
            pad(326, 90, 'O₂', 42) +
            t(326, 124, '？', edge)
          )
        return (
          caption(25, '反应前后，氧原子总数不变') +
          each(
            [
              ['2Na₂O₂', '2CO₂'],
              ['2Na₂CO₃', 'O₂'],
            ],
            ([a, b], j) => {
              const y = 64 + 55 * j,
                n = j ? 6 : 4
              return (
                t(56, y + 4, a, ink) +
                rep(8, (k) => ball(102 + 22 * k, y, 9, k < n ? 'rose' : 'ochre')) +
                t(303, y + 4, b, ink) +
                dim(92, y + 18, 90 + n * 22, y + 18, pine) +
                dim(92 + n * 22, y + 18, 267, y + 18, brick)
              )
            }
          ) +
          band(180, i === 1 ? '2 份 CO₂ 对应 1 份 O₂' : '生成 O₂　0.30 mol ÷ 2 = 0.15 mol', i === 2)
        )
      },
      [
        [
          '先配平',
          raw`$\ce{2Na2O2 + 2CO2 -> 2Na2CO3 + O2}$。图中按每一侧的化学式分组数氧，只核对总数，不表示氧原子的实际来源。`,
        ],
        [
          '只按参加反应的量计算',
          raw`过氧化钠足量，$0.30\ \mathrm{mol}$ 二氧化碳全部反应，生成 $0.15\ \mathrm{mol}$ 氧气。`,
        ],
      ],
      197
    )
    workFigure(
      'C02-1_2',
      '碳酸钠和碳酸氢钠溶液，充分搅拌下逐滴加入 65 mmol 盐酸',
      (i) => {
        if (!i)
          return (
            pipette(93, 78) +
            vessel(93, 162, 105, 69, 0.78, 'water') +
            desk(162, 20, 163) +
            table(177, 57, 169, [
              ['Na₂CO₃', '30 mmol'],
              ['NaHCO₃', '20 mmol'],
              ['滴入 HCl', '65 mmol'],
            ])
          )
        return (
          caption(25, '盐酸共 65 mmol，按两段分配') +
          pixelsBar(
            24,
            43,
            312,
            [
              [30, ice, '30 mmol'],
              [35, i === 1 ? line : mint, '35 mmol'],
            ],
            27
          ) +
          t(96, 95, '碳酸根先转化', blue) +
          t(253, 95, i === 1 ? '剩余的酸' : '用于放气', pine) +
          caption(128, '第一段结束时，碳酸氢根共 50 mmol') +
          pixelsBar(
            60,
            145,
            240,
            i === 1
              ? [
                  [30, ice, '新生 30'],
                  [20, lilac, '原有 20'],
                ]
              : [
                  [35, mint, '放气 35'],
                  [15, line, '余 15'],
                ],
            26
          ) +
          caption(196, '两条长度按同一比例绘制，单位为 mmol')
        )
      },
      [
        [
          '找第一段终点',
          raw`先用 $30\ \mathrm{mmol}$ 氢离子把全部碳酸根转为碳酸氢根。与原有的合计，碳酸氢根为 $50\ \mathrm{mmol}$。`,
        ],
        [
          '第二段由谁限量',
          raw`剩余的酸只有 $65-30=35\ \mathrm{mmol}$。这部分酸与碳酸氢根等物质的量反应，生成 $35\ \mathrm{mmol}$ 二氧化碳。`,
        ],
      ],
      211
    )
    workFigure(
      'C02-1_3',
      '干燥混合物 19.0 g，充分加热后固体减轻 3.1 g',
      (i) => {
        if (!i)
          return (
            caption(25, '原样由 Na₂CO₃ 和 NaHCO₃ 组成') +
            balance(84, 109, '19.0 g', saltsPan(0, 0)) +
            balance(277, 109, '减轻 3.1 g', saltsPan(0, 0)) +
            arrow(148, 92, 212, 92, teal) +
            t(180, 75, '加热', edge) +
            t(84, 174, '干燥原样', edge) +
            t(277, 174, '反应后的固体', edge)
          )
        if (i === 1)
          return (
            caption(25, '按 2 mol 碳酸氢钠分解核算') +
            pixelsBar(
              18,
              53,
              324,
              [
                [106, ice, 'Na₂CO₃'],
                [44, peach, 'CO₂'],
                [18, sun, '水'],
              ],
              28
            ) +
            dim(18, 94, 222.43, 94, blue) +
            dim(222.43, 94, 342, 94, brick) +
            t(120, 120, '固体 106 g', blue) +
            t(283, 120, '减轻 62 g', brick) +
            band(174, '实测减轻 3.1 g，是上述情况的 1/20')
          )
        return (
          caption(26, '回到加热前的原样') +
          pixelsBar(
            19,
            48,
            322,
            [
              [10.6, ice, 'Na₂CO₃　10.6 g'],
              [8.4, fog, 'NaHCO₃　8.4 g'],
            ],
            30
          ) +
          t(108, 110, '0.10 mol', blue) +
          t(269, 110, '0.10 mol', pine) +
          (i === 3
            ? arrow(108, 122, 158, 153, blue) +
              arrow(269, 122, 202, 153, teal) +
              band(180, '原样遇足量酸，共生成 0.20 mol CO₂', true)
            : '')
        )
      },
      [
        [
          '解释减重',
          raw`$\ce{2NaHCO3 ->[\Delta] Na2CO3 + CO2 ^ + H2O}$。减重包括二氧化碳和水，每 $2\ \mathrm{mol}$ 碳酸氢钠共减轻 $62\ \mathrm g$。`,
        ],
        [
          '由减重还原组成',
          raw`原有碳酸氢钠 $2\times3.1/62=0.10\ \mathrm{mol}$，即 $8.4\ \mathrm g$。原有碳酸钠 $10.6\ \mathrm g$，也是 $0.10\ \mathrm{mol}$。`,
        ],
        [
          '分清哪份样品遇酸',
          '与酸反应的是未加热的原样。两种盐每个化学式单位都含一个碳，气体的量等于两种盐物质的量之和。',
        ],
      ],
      196
    )
    workFigure(
      'C02-1_4',
      '0.45 mol 氢氧化钠吸收 0.30 mol 二氧化碳，所得溶液含两种钠盐',
      (i) => {
        if (!i)
          return (
            t(180, 26, '反应物与吸收液') +
            vessel(83, 138, 104, 82, 0.77, 'water') +
            desk(138, 17, 147) +
            t(83, 180, 'NaOH　0.45 mol') +
            arrow(83, 43, 83, 88, teal) +
            t(204, 61, 'CO₂　0.30 mol', edge) +
            arrow(151, 113, 205, 113, teal) +
            pad(274, 102, 'Na₂CO₃', 114) +
            pad(274, 136, 'NaHCO₃', 114)
          )
        return (
          caption(23, '两种盐的物质的量依次为 x、y，单位为 mol') +
          t(45, 64, 'Na', ink, 16) +
          t(45, 107, 'C', ink, 16) +
          pixelsBar(
            80,
            45,
            201,
            [
              [2, ice, '2x'],
              [1, fog, 'y'],
            ],
            26
          ) +
          pixelsBar(
            80,
            88,
            134,
            [
              [1, ice, 'x'],
              [1, fog, 'y'],
            ],
            26
          ) +
          t(313, 64, '0.45') +
          t(313, 107, '0.30') +
          t(180, 150, '联立解得 x = y = 0.15', edge) +
          (i === 2 ? band(184, '加热分解放出 0.15 mol ÷ 2 = 0.075 mol CO₂', true) : '')
        )
      },
      [
        [
          '先做元素守恒',
          raw`由钠守恒得 $2x+y=0.45$，由碳守恒得 $x+y=0.30$。解得两种盐都是 $0.15\ \mathrm{mol}$。`,
        ],
        [
          '只看受热分解的一种盐',
          raw`碳酸钠在题设条件下不分解。每 $2\ \mathrm{mol}$ 碳酸氢钠受热分解才放出 $1\ \mathrm{mol}$ 二氧化碳。`,
        ],
      ],
      201
    )
  }

  function sampleBottle(x, y, fill = 'water', k = 1, dark = false, stop = true) {
    const colors = dark ? ['#59332f', '#915132', '#d18054', '#efb673'] : [steel[1], steel[2], steel[3], white]
    return g(
      x,
      y,
      p('M-12 -91V-70L-31 -54V-6L-26 0H26L31 -6V-54L12 -70V-91', colors[0], 2, dark ? colors[1] : ivory) +
        f('M-29 -54H29V-7L25 -2H-25L-29 -7Z', dark ? '#783b25' : inkLab.wash(fill)) +
        r(-26, -52, 4, 42, colors[3]) +
        r(-9, -88, 3, 18, colors[3]) +
        p('M8 -87V-68L26 -52V-8L22 -4', colors[2], 3) +
        r(-29, -54, 58, 2, colors[1]) +
        r(-29, -4, 54, 2, colors[0]) +
        chip(-15, -93, 30, 6, colors[0]) +
        r(-12, -92, 24, 2, colors[2]) +
        (stop ? panel(-18, -102, 36, 15, graphite) + rep(5, (j) => r(-12 + 6 * j, -99, 2, 9, steel[2])) : ''),
      0,
      k
    )
  }
  function cloth(x, y, c = '#ef7060', k = 1) {
    return g(
      x,
      y,
      p('M-37 -21H35V18L29 22H-33L-37 17Z', edge, 1.6, c) +
        rep(9, (j) => r(-32 + 7 * j, -18, 1.5, 35, white)) +
        rep(4, (j) => r(-34, -17 + 10 * j, 67, 1.5, white)) +
        rep(6, (j) => r(-29 + 11 * j, 21, 2, 4, edge)),
      0,
      k
    )
  }
  function flare(x, y, n = 13) {
    return ball(x, y, n, 'ochre') + rep(8, (j) => g(x, y, r(n + 4, -1.5, 6, 3, honey), 45 * j))
  }
  {
    fieldFigure(
      'C02-2',
      '氯水里的不同微粒',
      '氯气与水的反应只能进行到一定程度。图中列出的是与本节现象有关的几种微粒，没有画出所有成分。',
      (i) => {
        if (!i)
          return (
            sampleBottle(72, 149, 'chlorine', 1.12) +
            desk(149, 15, 132) +
            t(72, 186, '新制氯水', edge) +
            dim(97, 91, 151, 91, gray) +
            camera(
              148,
              31,
              188,
              132,
              pad(202, 74, 'Cl₂', 67) +
                pad(282, 74, 'HClO', 74) +
                pad(202, 126, 'H⁺', 64) +
                pad(282, 126, 'Cl⁻', 64),
              inkLab.colors.chlorine
            )
          )
        if (i === 1)
          return (
            caption(23, '湿润蓝色石蕊试纸的颜色记录') +
            rep(3, (j) => {
              const x = 62 + 118 * j
              return (
                panel(x - 40, 58, 80, 50, steel) +
                r(x - 36, 62, 72, 42, ['#6c94d6', '#df596b', '#fffef9'][j]) +
                t(x, 135, ['起初', '先变红', '后褪色'][j], edge) +
                (j < 2 ? arrow(x + 44, 83, x + 73, 83, teal) : '')
              )
            }) +
            t(180, 168, '溶液显酸性', brick) +
            t(298, 168, '发生氧化', pine)
          )
        return (
          caption(23, '久置光照，漂白能力减弱') +
          flare(36, 60) +
          sampleBottle(92, 148, 'water', 0.97) +
          desk(149, 23, 156) +
          t(252, 59, '光照分解 HClO', brick) +
          t(252, 93, '仍可能含 Cl⁻', edge) +
          t(252, 130, '检出 Cl⁻ ≠ 仍能漂白', pine) +
          cell(180, 187, 325, '含氯漂白剂严禁与酸性清洁剂混用', brick, warm)
        )
      },
      [
        ['看组成'],
        [
          '按顺序看',
          raw`先变红是酸性造成的。随后次氯酸氧化有色物质，使试纸褪色。两种现象对应的直接原因不同。`,
        ],
        [
          '比较久置后',
          raw`光照下 $\ce{2HClO -> 2HCl + O2 ^}$。即使仍能检出 $\ce{Cl-}$，也不能由此判断剩余的漂白能力。`,
        ],
      ],
      204
    )
    workFigure(
      'C02-2_0',
      '新制氯水使有色布条褪色',
      (i) =>
        caption(23, '有色布条的变化记录') +
        cloth(65, 70) +
        cloth(292, 70, '#f6f5e7') +
        arrow(119, 71, 237, 71, teal) +
        t(178, 57, '新制氯水', edge) +
        (i ? band(137, 'Cl₂ + H₂O ⇌ H⁺ + Cl⁻ + HClO') : '') +
        (i === 2 ? pad(180, 175, 'HClO 氧化有色物质', 210, pine) : ''),
      [
        [
          '先列出反应生成的微粒',
          raw`$\ce{Cl2 + H2O <=> H+ + Cl- + HClO}$。要区分生成的三种微粒各有什么性质。`,
        ],
        [
          '追问色素为何褪色',
          raw`次氯酸具有氧化性，是新制氯水的主要漂白成分。单独的 $\ce{H+}$ 或 $\ce{Cl-}$ 不具备这种作用。`,
        ],
      ],
      191
    )
    workFigure(
      'C02-2_1',
      '一份氯水密闭避光保存，另一份敞口长期光照',
      (i) =>
        rep(2, (j) => {
          const x = 91 + j * 179
          return (
            t(x, 25, j ? '敞口，长期光照' : '密闭，避光保存', edge) +
            sampleBottle(x, 138, 'water', 0.9, !j, !j) +
            (j ? flare(x + 45, 61, 13) : '') +
            (i ? t(x, 175, j ? 'HClO 减少' : '有 HClO', j ? brick : pine) : '')
          )
        }) +
        desk(139) +
        (i === 2 ? band(205, '后者漂白能力减弱，仍可能检出 Cl⁻', true) : ''),
      [
        ['有效成分的变化', raw`光照下次氯酸易分解为盐酸和氧气，敞口时氯气也可能逸出。`],
        [
          '区分两类证据',
          raw`后者漂白能力减弱。检出 $\ce{Cl-}$ 只能说明存在这种离子，不能证明还有足够的 $\ce{HClO}$。含氯漂白剂严禁与酸性清洁剂混用。`,
        ],
      ],
      221
    )
    workFigure(
      'C02-2_2',
      '10.0 mL 漂白液中次氯酸根氧化碘离子，生成 1.20 mmol 碘',
      (i) => {
        if (!i)
          return (
            caption(23, '规定条件下的检测记录') +
            sampleBottle(61, 147, 'water', 0.93) +
            desk(148, 11, 122) +
            t(61, 182, '10.0 mL', edge) +
            t(236, 66, 'ClO⁻ → Cl⁻', ink, 16) +
            t(236, 105, 'I⁻ → I₂', ink, 16) +
            pad(236, 147, '测得 I₂　1.20 mmol', 187, blue)
          )
        return (
          pad(77, 53, 'ClO⁻', 82, blue) +
          pad(282, 53, 'Cl⁻', 82, blue) +
          arrow(130, 48, 230, 48, blue) +
          t(180, 27, '氯得电子', edge) +
          eGroup(161, 88, 2, 38, 10) +
          arrows() +
          pad(77, 134, '2I⁻', 82, brick) +
          pad(282, 134, 'I₂', 82, brick) +
          arrow(130, 129, 230, 129, brick) +
          t(180, 155, '碘失电子', edge) +
          (i === 2 ? band(190, '1.20 mmol ÷ 10.0 mL = 0.120 mol/L', true) : '')
        )
        function arrows() {
          return rep(
            2,
            (j) =>
              arrow(161 + 38 * j, 119, 161 + 38 * j, 102, teal, 1.8, 7) +
              arrow(161 + 38 * j, 74, 161 + 38 * j, 57, teal, 1.8, 7)
          )
        }
      },
      [
        [
          '先用电子守恒',
          raw`每个 $\ce{ClO-}$ 得两个电子。两个 $\ce{I-}$ 生成一个 $\ce{I2}$，正好失两个电子。故次氯酸根与生成的碘等物质的量。`,
        ],
        [
          '换算浓度',
          raw`$1\ \mathrm{mmol/mL}=1\ \mathrm{mol/L}$，用 $1.20\ \mathrm{mmol}$ 除以 $10.0\ \mathrm{mL}$ 即可。`,
        ],
      ],
      207
    )
    workFigure(
      'C02-2_3',
      '消毒液只含氯化钠、次氯酸钠和水。两份体积不同的样品分别检测。',
      (i) => {
        if (i < 2)
          return (
            caption(23, '分别取样，体积不同') +
            rep(2, (j) => {
              const x = 92 + 176 * j
              return (
                t(x, 52, j ? '10.0 mL' : '20.0 mL') +
                vessel(x, 127, 82, 63, j ? 0.4 : 0.8, 'water', '', false) +
                t(x, 162, j ? '接受 3.0 mmol 电子' : '还原后 Cl⁻ 8.0 mmol', edge, 13) +
                (i ? t(x, 191, j ? 'NaClO　1.5 mmol' : '总氯　8.0 mmol', pine) : '')
              )
            }) +
            desk(128)
          )
        return (
          caption(24, '统一换成每升原液所含的量') +
          t(180, 57, '总氯　0.40 mol/L', ink, 15) +
          dim(20, 75, 340, 75, edge) +
          pixelsBar(
            20,
            93,
            320,
            [
              [0.25, ice, '来自 NaCl'],
              [0.15, fog, '来自 NaClO'],
            ],
            28
          ) +
          t(120, 151, '0.25 mol/L', blue) +
          t(279, 151, '0.15 mol/L', pine) +
          band(186, '总氯浓度扣除次氯酸根浓度', true)
        )
      },
      [
        [
          '不同读数代表什么',
          raw`第一份测到两种含氯粒子的总量。第二份只有 $\ce{ClO-}$ 得电子，$3.0\ \mathrm{mmol}$ 电子对应 $1.5\ \mathrm{mmol}$ 次氯酸根。`,
        ],
        [
          '统一体积再相减',
          raw`总氯浓度为 $8.0/20.0=0.40\ \mathrm{mol/L}$，次氯酸钠浓度为 $1.5/10.0=0.15\ \mathrm{mol/L}$。相减得到氯化钠浓度。`,
        ],
      ],
      207
    )
    workFigure(
      'C02-2_4',
      '原有 12 mmol 次氯酸根，放置后分解产生 3 mmol 氧气',
      (i) => {
        if (!i)
          return (
            caption(24, '放置前后的记录') +
            sampleBottle(77, 143, 'water', 0.9) +
            arrow(142, 97, 213, 97, teal) +
            sampleBottle(278, 143, 'water', 0.9) +
            desk(144) +
            t(77, 178, 'ClO⁻　12 mmol', ink) +
            t(278, 178, '生成 O₂　3 mmol', edge)
          )
        return (
          caption(24, '每格表示 1 mmol 次氯酸根') +
          rep(
            12,
            (j) =>
              panel(33 + j * 25, 48, 19, 21, j < 6 ? 'slate' : 'jade') +
              (j < 6 ? l(33 + j * 25, 69, 52 + j * 25, 48, brick, 2) : '')
          ) +
          dim(33, 82, 177, 82, edge) +
          dim(183, 82, 327, 82, pine) +
          t(105, 110, '已分解 6 格', edge) +
          t(255, 110, '剩余 6 格', pine) +
          (i === 2
            ? rep(6, (j) => eGroup(188 + j * 25, 135, 2, 10, 5)) +
              band(178, '剩余氧化能力对应 12 mmol Fe²⁺', true)
            : '')
        )
      },
      [
        [
          '先扣除分解损失',
          raw`由 $\ce{2ClO- -> 2Cl- + O2}$，生成 $3\ \mathrm{mmol}$ 氧气，消耗 $6\ \mathrm{mmol}$ 次氯酸根。`,
        ],
        [
          '再计算还能得到多少电子',
          raw`每摩尔剩余的次氯酸根还能得两摩尔电子。每摩尔 $\ce{Fe^2+}$ 失一摩尔电子变为 $\ce{Fe^3+}$，故可氧化 $12\ \mathrm{mmol}$ 亚铁离子。`,
        ],
      ],
      194
    )
  }

  function waterMolecule(x, y, R = 16, heavy = false) {
    const u = R * 1.38 * Math.sin((52.25 * Math.PI) / 180),
      v = R * 1.38 * Math.cos((52.25 * Math.PI) / 180)
    return (
      ball(x, y, R, 'rose') +
      rep(2, (j) => ball(x + (j ? u : -u), y + v, R * 0.64, pearl)) +
      (heavy ? rep(2, (j) => t(x + (j ? u : -u), y + v + 4, 'D', ink, 13)) : '')
    )
  }
  function dioxide(x, y, R = 12, center = graphite) {
    return ball(x - R * 1.8, y, R, 'rose') + ball(x + R * 1.8, y, R, 'rose') + ball(x, y, R * 1.13, center)
  }
  function triplet(x, y, R = 10) {
    return (
      ball(x - R * 1.53, y + R * 0.8, R, 'rose') +
      ball(x + R * 1.53, y + R * 0.8, R, 'rose') +
      ball(x, y, R, 'rose')
    )
  }
  {
    function sample(i) {
      if (i === 2)
        return (
          caption(24, '中性钠原子失去一个电子') +
          t(45, 68, 'Na', ink, 16) +
          t(45, 122, 'Na⁺', ink, 16) +
          rep(2, (j) => eGroup(84, 63 + 54 * j, 11 - j, 24, 8)) +
          arrow(325, 52, 343, 34, brick, 1.7, 6) +
          band(175, '1 mol Na⁺ 含 10 mol 电子', true)
        )
      return (
        caption(25, i ? '一个二氧化碳分子中有两个氧原子' : '二氧化碳净质量 4.4 g') +
        balance(
          75,
          111,
          '4.4 g',
          panel(-27, -64, 54, 61, steel, 9) +
            panel(-10, -72, 20, 9, graphite) +
            r(-20, -55, 4, 43, steel[3]) +
            badge(-22, -46, 44, 24, 'CO₂', white),
          115
        ) +
        arrow(142, 83, 200, 83, teal) +
        camera(205, 38, 139, 95, dioxide(275, 86, 17), ice) +
        (i
          ? rep(2, (j) => o(244.4 + 61.2 * j, 86, 20, 'none', brick, 2))
          : t(275, 157, 'M = 44 g/mol', edge)) +
        band(186, i ? '0.10 mol CO₂ 含 0.20 mol 氧原子' : '4.4 g ÷ (44 g/mol) = 0.10 mol', !!i)
      )
    }
    fieldFigure(
      'C02-3',
      '让计数对象跟着化学式走',
      raw`每摩尔二氧化碳的质量是 $44\ \mathrm g$。先用样品质量除以摩尔质量，得到分子的物质的量。`,
      sample,
      [
        ['称样'],
        [
          '数氧',
          raw`每个 $\ce{CO2}$ 分子含两个氧原子。$0.10\ \mathrm{mol}$ 分子含 $0.20\ \mathrm{mol}$ 氧原子。再乘阿伏加德罗常数，就得到氧原子数。`,
        ],
        ['数电子', raw`钠的原子序数是 $11$，一个 $\ce{Na+}$ 比钠原子少一个电子。图中的小球只用来计数。`],
      ],
      202
    )
    workFigure(
      'C02-3_0',
      '0.20 mol 硫酸铝，求其中氧原子的物质的量',
      (i) => {
        if (!i)
          return (
            caption(26, '按化学式计数') +
            camera(39, 45, 282, 72, t(180, 91, 'Al₂(SO₄)₃', ink, 28), ice) +
            t(180, 161, '0.20 mol', edge, 18)
          )
        return (
          caption(22, '每个化学式单位，数括号内的氧') +
          rep(3, (j) => {
            const x = 64 + 116 * j
            return (
              cabinet(x - 52, 34, 104, 107, ice) +
              ball(x, 85, 14, 'ochre') +
              rep(4, (k) => ball(x + [0, -21, 21, 7][k], 85 + [-23, 5, 5, 19][k], 10, 'rose')) +
              t(x, 132, 'SO₄²⁻', ink)
            )
          }) +
          ball(68, 161, 6, 'rose') +
          t(92, 166, '氧', ink) +
          ball(143, 161, 6, 'ochre') +
          t(166, 166, '硫', ink) +
          t(245, 166, '3 × 4 = 12', edge) +
          (i === 2 ? band(196, '0.20 mol × 12 = 2.4 mol 氧原子', true) : '')
        )
      },
      [
        [
          '先拆括号',
          raw`$\ce{Al2(SO4)3}$ 中，外面的 $3$ 作用于整个硫酸根。每个硫酸根中有四个氧原子，合计十二个。`,
        ],
        ['换算物质的量', raw`数氧原子时要把硫酸铝的物质的量乘 $12$，不是乘括号内的下标 $4$。`],
      ],
      211
    )
    workFigure(
      'C02-3_1',
      '9.0 g 水，氢和氧的原子序数分别为 1 和 8',
      (i) => {
        if (!i)
          return (
            balance(91, 117, '9.0 g', vessel(0, -3, 91, 64, 0.69)) +
            t(91, 185, '水', ink) +
            table(180, 40, 164, [
              ['H', '1'],
              ['O', '8'],
              ['M(H₂O)', '18 g/mol'],
            ]) +
            t(262, 26, '原子序数', edge)
          )
        return (
          caption(24, '中性分子的电子总数等于质子总数') +
          waterMolecule(79, 82, 29) +
          t(79, 146, 'H₂O', ink) +
          t(170, 65, '2H', ink) +
          eGroup(208, 60, 2, 17, 7) +
          t(170, 111, 'O', ink) +
          eGroup(208, 106, 8, 17, 7) +
          t(245, 146, '2 × 1 + 8 = 10', edge) +
          (i === 2 ? band(183, '0.50 mol H₂O 含 5.0 mol 电子', true) : '')
        )
      },
      [
        [
          '数每个分子的电子',
          raw`水分子不带电。两个氢核和一个氧核共有 $2\times1+8=10$ 个质子，所以每个水分子含十个电子。图中只计数，不表示电子的位置。`,
        ],
        [
          '再算样品中的电子',
          raw`水分子的物质的量为 $9.0/18=0.50\ \mathrm{mol}$。乘每个分子所含的电子数，得到 $5.0\ \mathrm{mol}$。`,
        ],
      ],
      199
    )
    workFigure(
      'C02-3_2',
      '氧气与臭氧共 16.0 g，分子总数为阿伏加德罗常数的值的 0.40 倍',
      (i) => {
        if (!i)
          return (
            caption(25, '两种分子的组成，不表示混合比例') +
            pair(89, 78, 'rose', 19) +
            triplet(269, 72, 17) +
            t(89, 129, 'O₂', ink, 18) +
            t(269, 129, 'O₃', ink, 18) +
            chip(13, 152, 334, 26, ice) +
            t(275, 170, '共 16.0 g，分子总数为 0.40 N', edge, 14, 'end') +
            t(276, 175, 'A', edge, 13, 'start')
          )
        return (
          caption(25, '以 0.10 mol 为一份，一共四份分子') +
          rep(4, (j) => {
            const x = 53 + 84 * j
            return (
              cabinet(x - 37, 42, 74, 71, ice) +
              (i === 2 && j >= 2 ? triplet(x, 72, 12) : pair(x, 78, 'rose', 12))
            )
          }) +
          (i === 1
            ? ball(107, 144, 10, 'rose') +
              ball(134, 144, 10, 'rose') +
              t(224, 149, '还剩两份氧原子', edge) +
              band(186, '若全是 O₂，只需八份氧原子')
            : dim(184, 130, 343, 130, teal) +
              t(264, 155, '两份 O₃', pine) +
              band(186, '实际共有十份氧原子，O₃ 为 0.20 mol', true))
        )
      },
      [
        [
          '先假设全为氧气',
          raw`共有 $16.0/16=1.00\ \mathrm{mol}$ 氧原子。若 $0.40\ \mathrm{mol}$ 分子都是 $\ce{O2}$，只用去 $0.80\ \mathrm{mol}$ 氧原子。`,
        ],
        [
          '保持分子总数不变',
          raw`每把一份 $\ce{O2}$ 换作 $\ce{O3}$，就多用一份氧原子。多出的 $0.20\ \mathrm{mol}$ 氧原子正好对应 $0.20\ \mathrm{mol}$ 臭氧。`,
        ],
      ],
      202
    )
    workFigure(
      'C02-3_3',
      '五水硫酸铜和无水硫酸铜的混合物共 20.5 g，脱水后剩 16.0 g',
      (i) => {
        if (!i)
          return (
            caption(25, '硫酸铜不分解，结晶水全部失去') +
            balance(82, 117, '20.5 g', saltsPan(0, 0) + sediment(-32, -7, 44, 23, '#49a5db', sea)) +
            balance(278, 117, '16.0 g', saltsPan(0, 0)) +
            arrow(145, 85, 215, 85, teal) +
            t(180, 69, '加热', edge) +
            t(82, 185, '混合物', ink) +
            t(278, 185, '无水 CuSO₄', ink)
          )
        if (i === 1)
          return (
            t(57, 46, '失去水', edge) +
            t(57, 75, '4.5 g', blue) +
            rep(5, (j) => waterMolecule(136 + 45 * j, 55, 11)) +
            dim(115, 97, 337, 97, blue) +
            t(227, 124, '0.25 mol H₂O', blue) +
            band(173, '每 5 份水对应 1 份 CuSO₄·5H₂O', true)
          )
        return (
          caption(26, '以铜原子的物质的量为基准') +
          dim(32, 65, 328, 65, ink) +
          t(180, 53, '16.0 g CuSO₄ 中含 0.10 mol 铜', edge) +
          pixelsBar(
            32,
            87,
            296,
            [
              [1, ice, '来自五水合物'],
              [1, fog, '来自无水盐'],
            ],
            28
          ) +
          t(105, 144, '0.050 mol', blue) +
          t(255, 144, '0.050 mol', pine) +
          band(185, '0.050 ÷ 0.10 = 50%', true)
        )
      },
      [
        [
          '由减重求五水合物',
          raw`失去 $20.5-16.0=4.5\ \mathrm g$ 水，即 $0.25\ \mathrm{mol}$。除以 $5$，得到 $0.050\ \mathrm{mol}$ 五水硫酸铜。`,
        ],
        [
          '分母是全部铜',
          raw`加热前后铜原子守恒。$16.0/160=0.10$，故原样含 $0.10\ \mathrm{mol}$ 铜。五水合物中的铜占一半。`,
        ],
      ],
      201
    )
    workFigure(
      'C02-3_4',
      '普通水和重水各 18.0 g，每个分子都有 10 个电子',
      (i) => {
        if (!i)
          return (
            caption(24, '两份样品质量相等') +
            rep(2, (j) => {
              const x = 91 + 178 * j
              return (
                waterMolecule(x, 81, 24, !!j) +
                t(x, 46, j ? 'D₂O' : 'H₂O', ink) +
                balance(x, 126, '18.0 g', '', 111) +
                t(x, 192, 'M = ' + (j ? 20 : 18) + ' g/mol', edge)
              )
            })
          )
        return (
          caption(26, '每格代表 0.10 mol 分子') +
          rep(2, (j) => {
            const y = 52 + j * 53
            return (
              t(41, y + 14, j ? 'D₂O' : 'H₂O', ink) +
              tally(79, y, 10 - j, 10, 'azure', 18, 20) +
              t(312, y + 14, j ? '0.90 mol' : '1.00 mol', edge)
            )
          }) +
          (i === 2 ? band(179, '相差 0.10 mol 分子，即 1.0 mol 电子', true) : '')
        )
      },
      [
        [
          '质量相等，分子数不同',
          raw`普通水为 $18.0/18=1.00\ \mathrm{mol}$，重水为 $18.0/20=0.90\ \mathrm{mol}$。质量相同时，摩尔质量更大的重水含分子较少。`,
        ],
        [
          '氘不额外增加电子',
          raw`氘与普通氢原子的质子数相同。两种中性分子各有十个电子，差值为 $(1.00-0.90)\times10=1.0\ \mathrm{mol}$。`,
        ],
      ],
      209
    )
  }

  function gasCell(x, y, w, h, inner = '', bg = '#e7f4f7') {
    return g(
      x,
      y,
      panel(0, 0, w, h, steel, 5) +
        chip(5, 5, w - 10, h - 10, bg, 3) +
        r(9, 9, 3, h - 18, white) +
        r(w - 13, 9, 3, h - 18, light) +
        r(12, 10, w * 0.39, 2, white) +
        inner
    )
  }
  function gasScale(x, y, w, z, n = 10) {
    const step = w / n
    return (
      gasCell(
        x - 5,
        y,
        w + 10,
        44,
        rep(n, (k) => r(5 + k * step, 6, step, 32, k < z ? mint : ice))
      ) + rep(n - 1, (j) => l(x + (j + 1) * step, y + 6, x + (j + 1) * step, y + 38, steel[1], 1.2))
    )
  }
  {
    fieldFigure(
      'C02-4',
      '量气体先对齐温度和压强',
      '同温同压下，等体积理想气体的分子数相同。图中两个观察窗的容积相同，每一对小球代表一份双原子分子。',
      (i) => {
        if (i < 2)
          return (
            caption(23, '同温、同压、等体积') +
            rep(2, (j) => {
              const x = 16 + 172 * j
              return (
                gasCell(
                  x,
                  40,
                  156,
                  93,
                  rep(6, (k) =>
                    g(
                      35 + (k % 3) * 43,
                      30 + 34 * Math.floor(k / 3),
                      pair(0, 0, j ? 'rose' : pearl, j ? 8 : 5),
                      13 * k + 21
                    )
                  )
                ) +
                t(x + 78, 155, j ? '氧气' : '氢气', ink, 15) +
                t(x + 78, 181, i ? (j ? 'M = 32 g/mol' : 'M = 2 g/mol') : '分子 6 份', edge)
              )
            }) +
            (i ? band(210, '等体积氧气的质量为氢气的 16 倍', true) : '')
          )
        return (
          caption(24, '同温同压下，3 L 甲烷与 8 L 氧气充分反应') +
          t(42, 61, '反应前', edge, 13) +
          pixelsBar(
            83,
            41,
            253,
            [
              [3, lilac, 'CH₄'],
              [8, ice, 'O₂'],
            ],
            29
          ) +
          t(118, 93, '3 L', plum) +
          t(242, 93, '8 L', blue) +
          t(42, 143, '除水后', edge, 13) +
          pixelsBar(
            83,
            123,
            115,
            [
              [3, fog, 'CO₂'],
              [2, ice, 'O₂'],
            ],
            29
          ) +
          t(118, 174, '3 L', pine) +
          t(175, 174, '2 L', blue) +
          band(208, '只算干气，剩 5 L', true)
        )
      },
      [
        ['等体积'],
        ['比质量', raw`等物质的量时，质量之比等于摩尔质量之比。氧气与氢气的质量之比为 $32:2=16:1$。`],
        [
          '算余气',
          raw`$\ce{CH4 + 2O2 -> CO2 + 2H2O}$。消耗 $6\ \mathrm L$ 氧气，剩 $2\ \mathrm L$。除水后要把剩余氧气和生成的 $3\ \mathrm L$ 二氧化碳都算上。`,
        ],
      ],
      225
    )
    workFigure(
      'C02-4_0',
      '四份体积都是 22.4 L 的样品',
      (i) =>
        caption(23, '样品体积均为 22.4 L') +
        each(
          [
            ['水', '标准状况'],
            ['氮气', '室温，压强未知'],
            ['液态溴', '标准状况'],
            ['氮气', '标准状况'],
          ],
          ([a, b], j) => {
            const y = 57 + j * 36,
              bad = i && j % 2 === 0
            return (
              gasCell(17, y - 22, 37, 32, '', j === 2 ? '#ab3d21' : j === 0 ? '#d4efef' : '#edf9f9') +
              t(90, y, a) +
              t(191, y, b, edge, 13) +
              (bad || i === 2
                ? cell(
                    304,
                    y,
                    89,
                    j % 2 === 0 ? '非气体' : j === 1 ? '条件不足' : '约 1 mol',
                    j === 3 ? pine : brick,
                    j === 3 ? fog : warm,
                    13
                  )
                : '')
            )
          }
        ),
      [
        ['先看物态', raw`标准状况下，水和液态溴都不能套用气体摩尔体积 $22.4\ \mathrm{L/mol}$。`],
        [
          '再看条件',
          raw`室温下压强未知，不能确定氮气的量。标准状况下，$22.4\ \mathrm L$ 氮气约含 $1\ \mathrm{mol}$ 分子。`,
        ],
      ],
      193
    )
    workFigure(
      'C02-4_1',
      '气体 3.6 g，体积 2.4 L，该条件下气体摩尔体积 24.0 L/mol',
      (i) => {
        if (!i)
          return (
            caption(24, '该条件下每摩尔气体占 24.0 L') +
            balance(89, 127, '3.6 g', gasCell(-40, -71, 80, 68, t(40, 41, '气样', edge))) +
            table(176, 72, 166, [
              ['体积', '2.4 L'],
              ['摩尔质量', '待求'],
            ]) +
            t(88, 190, '气体净质量', edge)
          )
        return (
          t(180, 24, '同温同压，整条代表 1 mol 气体', edge) +
          gasScale(36, 66, 288, 1) +
          dim(36, 50, 324, 50, ink) +
          t(180, 45, '24.0 L', ink) +
          dim(36, 121, 64.8, 121, teal) +
          t(52, 146, '2.4 L', pine) +
          t(203, 146, '占 1/10，即 0.10 mol', edge) +
          (i === 2 ? band(181, '3.6 g ÷ 0.10 mol = 36 g/mol', true) : '')
        )
      },
      [
        [
          '从体积到物质的量',
          raw`气样体积是该条件下一摩尔气体体积的十分之一，所以 $n=2.4/24.0=0.10\ \mathrm{mol}$。`,
        ],
        [
          '从物质的量到摩尔质量',
          raw`$M=m/n$。用同一份气样的质量除以它的物质的量，得到 $36\ \mathrm{g/mol}$。`,
        ],
      ],
      203
    )
    workFigure(
      'C02-4_2',
      '标准状况下 6.72 L 一氧化碳和二氧化碳混合气，质量为 10.0 g',
      (i) => {
        if (!i)
          return (
            caption(26, '标准状况，总质量 10.0 g，总体积 6.72 L') +
            pairCO(90, 94) +
            dioxide(270, 94, 17) +
            t(90, 143, 'CO', ink, 16) +
            t(270, 143, 'CO₂', ink, 16) +
            caption(173, '每种分子各举一例，不表示比例')
          )
        return (
          caption(25, '总物质的量不变，都是 0.30 mol') +
          t(46, 66, '全是 CO', edge) +
          pixelsBar(93, 47, 210, [[1, ice, '8.4 g']], 27) +
          t(46, 111, '实际', edge) +
          pixelsBar(
            93,
            92,
            250,
            [
              [8.4, ice, '8.4 g'],
              [1.6, peach, '差'],
            ],
            27
          ) +
          t(310, 141, '多 1.6 g', brick) +
          band(
            177,
            i === 1 ? '每把 1 mol CO 换成 CO₂，质量增加 16 g' : 'CO₂ 为 0.10 mol，标准状况下占 2.24 L',
            i === 2
          )
        )
        function pairCO(x, y) {
          return ball(x - 16, y, 18, graphite) + ball(x + 16, y, 17, 'rose')
        }
      },
      [
        [
          '先假设全是一氧化碳',
          raw`混合气共 $6.72/22.4=0.30\ \mathrm{mol}$。若全是一氧化碳，质量为 $0.30\times28=8.4\ \mathrm g$。实际多 $1.6\ \mathrm g$。`,
        ],
        [
          '把多出的质量换成体积',
          raw`每摩尔二氧化碳多 $16\ \mathrm g$，所以二氧化碳为 $1.6/16=0.10\ \mathrm{mol}$，体积是 $0.10\times22.4=2.24\ \mathrm L$。`,
        ],
      ],
      194
    )
    workFigure(
      'C02-4_3',
      '甲烷和氢气共 10.0 mL，与 25.0 mL 氧气反应，除水后余 16.0 mL 干气',
      (i) => {
        if (!i)
          return (
            caption(24, '所有气体折算至同温同压') +
            t(46, 71, '原气体', ink) +
            pixelsBar(
              89,
              51,
              252,
              [
                [10, lilac, '混合气'],
                [25, ice, 'O₂'],
              ],
              27
            ) +
            t(125, 103, '10.0 mL', plum) +
            t(251, 103, '25.0 mL', blue) +
            t(46, 151, '余干气', ink) +
            pixelsBar(89, 131, 115.2, [[16, fog, '16.0 mL']], 27)
          )
        if (i === 1)
          return (
            caption(26, '分别取 1 mL 燃料，比较气体体积缩减') +
            each(
              [
                ['CH₄', 2, '余 1 mL CO₂'],
                ['H₂', 0.5, '水已除去'],
              ],
              ([z, n, s], j) => {
                const y = 49 + 65 * j
                return (
                  pixelsBar(
                    19,
                    y,
                    (1 + n) * 64,
                    [
                      [1, lilac, z],
                      [n, ice, 'O₂'],
                    ],
                    24
                  ) +
                  t(273, y + 18, s, edge) +
                  dim(19 + (j ? 0 : 64), y + 35, 19 + (1 + n) * 64, y + 35, brick) +
                  t(273, y + 42, '净减 ' + (j ? '1.5' : '2') + ' mL', brick)
                )
              }
            )
          )
        return (
          caption(25, '全部气体从 35 mL 减为 16 mL') +
          t(45, 67, '燃料', edge) +
          pixelsBar(
            83,
            47,
            135,
            [
              [8, lilac, '8 mL CH₄'],
              [2, ice, 'H₂'],
            ],
            26
          ) +
          t(45, 115, '净减', edge) +
          pixelsBar(
            83,
            95,
            256.5,
            [
              [16, lilac, '甲烷贡献 16 mL'],
              [3, ice, '3 mL'],
            ],
            26
          ) +
          band(171, '2x + 1.5(10 − x) = 19，解得 x = 8', true)
        )
      },
      [
        [
          '每毫升分别缩小多少',
          raw`每 $1\ \mathrm{mL}$ 甲烷与 $2\ \mathrm{mL}$ 氧气反应，除水后余 $1\ \mathrm{mL}$ 二氧化碳，净减 $2\ \mathrm{mL}$。氢气这一项净减 $1.5\ \mathrm{mL}$。`,
        ],
        [
          '用总缩减量列式',
          raw`设甲烷有 $x\ \mathrm{mL}$，氢气有 $(10-x)\ \mathrm{mL}$。两者的净减体积合计为 $(35-16)\ \mathrm{mL}$，得甲烷 $8\ \mathrm{mL}$。`,
        ],
      ],
      192
    )
    workFigure(
      'C02-4_4',
      '同温同压，氧气与氮气混合气的密度是氢气的 15.5 倍',
      (i) => {
        if (!i)
          return (
            caption(25, '同温同压下比较密度') +
            gasCell(20, 49, 146, 73, t(73, 42, 'O₂、N₂', ink, 16)) +
            gasCell(194, 49, 146, 73, t(73, 42, 'H₂', ink, 16)) +
            t(93, 149, '混合气', edge) +
            t(267, 149, '参照气体', edge) +
            band(184, '密度之比为 15.5 ∶ 1')
          )
        return (
          caption(24, '平均摩尔质量 / (g/mol)') +
          l(44, 80, 316, 80, ink, 2.4) +
          rep(5, (k) => l(44 + k * 68, 72, 44 + k * 68, 88, ink, 2) + t(44 + k * 68, 109, 28 + k, edge)) +
          t(44, 57, 'N₂', blue) +
          t(316, 57, 'O₂', brick) +
          arrow(248, 52, 248, 77, teal, 2.5) +
          t(248, 43, '平均 31', pine) +
          (i === 1
            ? band(163, '15.5 × 2 = 31，平均值更靠近氧气')
            : pixelsBar(
                39,
                129,
                282,
                [
                  [1, ice, 'N₂　5 L'],
                  [3, warm, 'O₂　15 L'],
                ],
                26
              ) + t(180, 185, '1/4 是氮气，完全除氧后余 5 L', pine))
        )
      },
      [
        [
          '同温同压比密度',
          raw`气体摩尔体积相同，密度比等于摩尔质量比。混合气平均摩尔质量为 $15.5\times2=31\ \mathrm{g/mol}$。`,
        ],
        [
          '算出保留的氮气比例',
          raw`设氮气体积分数为 $x$，则 $28x+32(1-x)=31$，解得 $x=1/4$。恢复原温度和压强后，氮气占 $20\times1/4=5\ \mathrm L$。`,
        ],
      ],
      201
    )
  }

  {
    function rod(x, y, k = 1) {
      return g(x, y, l(0, 0, 30, -90, steel[1], 5) + l(0, 0, 30, -90, ice, 2.6), 0, k)
    }
    function neck(high = false) {
      // Side view. The sight line runs through the front mark (159,89).
      // The center of the neck is 43 px farther along it, so lifting
      // the eye by 32 px shifts the apparent level down by 16 px.
      const d = high ? 16 : 0
      return (
        cabinet(15, 38, 330, 104, white) +
        r(159, 40, 86, 100, '#ebfcfc') +
        f(`M159 ${74 + d}q43 30 86 0V140H159Z`, '#9cdee5') +
        p(`M159 ${74 + d}q43 30 86 0`, blue, 2.2) +
        dot(202, 89 + d, 4, blue) +
        dash(202, 89 + d, 261, 89 + d, blue) +
        t(301, 94 + d, '最低处', blue) +
        rep(2, (j) => r(157 + j * 86, 40, 4, 100, steel[1]) + r(162 + j * 77, 41, 2, 97, white)) +
        g(
          73,
          89 - 2 * d,
          p('M-18 0Q0 -20 19 0Q0 20 -18 0Z', ink, 1.5, white) + dot(0, 0, 7, teal) + dot(2, -3, 2, white)
        ) +
        dash(73, 89 - 2 * d, 202, 89 + d, brick, 1.8, '4 3') +
        r(147, 87.5, 24, 3, brick) +
        t(128, 120, '刻度', brick) +
        l(139, 107, 156, 92, brick, 1.3) +
        (d ? dash(158, 89, 245, 89, brick, 1.3, '4 3') : '')
      )
    }
    function flask(x, y, k = 1) {
      return volumetric(x, y, 'water', k)
    }
    function inverted(x, y) {
      // Air rises to the old base, away from the stoppered neck.
      return g(
        x,
        y,
        p(
          'M-7 -101V-54C-7 -39 -39 -30 -25 -9Q-21 -2 -13 0H13Q21 -2 25 -9C39 -30 7 -39 7 -54V-101',
          edge,
          2,
          inkLab.colors.water
        ) +
          f('M-20 -4Q-17 -2 -12 -1H12Q17 -2 20 -4Q0 -6 -20 -4Z', white) +
          p('M5 -97V-56C5 -39 34 -31 22 -10', white, 3) +
          p('M-5 -97V-56C-5 -39 -34 -31 -22 -10Q-16 -5 -11 -4', steel[3], 2) +
          l(-12, -82, 12, -82, brick, 1.8) +
          panel(-11, -111, 22, 10, 'slate'),
        180
      )
    }
    fieldFigure(
      'C02-5',
      '容量瓶标线规定的是总体积',
      '固体先在烧杯中用适量水溶解，恢复至室温后再转移。计算浓度时要用配成的溶液体积。',
      (i) => {
        if (!i)
          return (
            caption(24, '在烧杯中溶解，恢复至室温') +
            balance(90, 119, '称量', saltsPan(0, 0)) +
            arrow(162, 102, 214, 102, teal) +
            vessel(280, 155, 110, 86, 0.6, 'water', rod(48, 72, 1.13), false) +
            desk(155, 214, 342) +
            caption(194, '容量瓶不用于直接加热或溶解固体')
          )
        if (i === 1)
          return (
            caption(25, '用玻璃棒引流，洗液也要转入容量瓶') +
            vessel(82, 155, 106, 67, 0.14, 'water', rod(47, 57, 1.12), false) +
            arrow(151, 110, 205, 110, teal) +
            t(178, 93, '洗液', blue) +
            volumetric(273, 155, 'water', 1, 32, false) +
            desk(155) +
            caption(195, '转移和洗涤的目的在于不损失溶质')
          )
        if (i === 2)
          return caption(24, '瓶颈放大图') + neck() + band(177, '视线水平，凹液面最低处与标线相切', true)
        return (
          caption(24, '定容后塞紧，反复倒转摇匀') +
          flask(81, 153) +
          islandInk.arcArrow(180, 101, 44, 200, 356, teal, 2.5) +
          islandInk.arcArrow(180, 101, 44, 20, 176, teal, 2.5) +
          inverted(279, 43) +
          band(191, '少量液体附在瓶壁上，无需再加水', true)
        )
      },
      [
        ['溶解'],
        ['转移', '用玻璃棒引流。用少量蒸馏水洗涤烧杯和玻璃棒数次，洗液合并转入容量瓶。'],
        [
          '定容',
          '接近标线时改用胶头滴管滴加蒸馏水，平视液面最低处。先前带入的少量蒸馏水不影响最后的总体积。',
        ],
        ['摇匀', '摇匀后，部分溶液沾在瓶壁和瓶塞上。若再补水，溶质的量不变，溶液体积增大，浓度偏低。'],
      ],
      212
    )
    workFigure(
      'C02-5_0',
      '用固体配制指定浓度溶液时涉及的几件仪器',
      (i) => {
        if (!i)
          return (
            caption(24, '识别各件仪器的用途') +
            flask(68, 156) +
            pipette(177, 115, 'water', 1.4) +
            vessel(283, 155, 102, 80, 0.67, 'water') +
            desk(156) +
            t(68, 194, '容量瓶', edge) +
            t(177, 194, '胶头滴管', edge) +
            t(283, 194, '烧杯', edge)
          )
        return (
          caption(24, '追踪溶质与体积') +
          vessel(80, 150, 105, 77, 0.57, 'water', rod(41, 63, 1.08), false) +
          arrow(144, 92, 212, 92, teal) +
          t(178, 75, '室温', edge) +
          volumetric(273, 150, 'water', 1, i === 1 ? 31 : 0, i === 2) +
          desk(150) +
          t(80, 190, '在烧杯中溶解', ink) +
          t(272, 190, i === 1 ? '转移并洗涤' : '定容后再摇匀', pine)
        )
      },
      [
        ['先完成溶解', '在烧杯中溶解，恢复到室温后再转移。溶液和洗液都要进入容量瓶，以免损失溶质。'],
        ['按标线定容', '定容后塞紧摇匀。若液面略低，不能再加水，否则会把已经配好的溶液稀释。'],
      ],
      211
    )
    workFigure(
      'C02-5_1',
      '需要 220 mL 氯化钠溶液，有三种容量瓶可选',
      (i) => {
        if (i === 2)
          return (
            caption(24, '按容量瓶的规格计算') +
            flask(80, 157) +
            desk(157, 19, 133) +
            t(80, 195, '250 mL', edge) +
            table(
              151,
              60,
              195,
              [
                ['目标浓度', '0.20 mol/L'],
                ['NaCl 的量', '0.050 mol'],
                ['理论质量', '2.925 g'],
              ],
              2
            )
          )
        return (
          caption(24, '需一次配足 220 mL，选合适的最小规格') +
          rep(3, (j) => {
            const v = [100, 250, 500][j],
              x = 65 + 115 * j
            return (
              flask(x, 164, 1.12 * Math.cbrt(v / 500)) +
              pad(x, 201, v + ' mL', 101, j === 1 && i ? pine : edge)
            )
          }) +
          desk(164)
        )
      },
      [
        [
          '按可用规格选择',
          raw`$100\ \mathrm{mL}$ 不够。另两只中，$250\ \mathrm{mL}$ 是一次配足所需体积的最小规格。`,
        ],
        [
          '用配制体积求质量',
          raw`按 $250\ \mathrm{mL}$ 计算，理论质量为 $0.20\times0.250\times58.5=2.925\ \mathrm g$。按实际取用体积称量会使配制浓度偏低。`,
        ],
      ],
      219
    )
    workFigure(
      'C02-5_2',
      '用质量分数为 20.0% 的氢氧化钠溶液稀释到 250 mL',
      (i) => {
        if (!i)
          return (
            caption(25, '原液密度为 1.20 g/mL') +
            sampleBottle(89, 147, 'water', 1.03) +
            flask(277, 147) +
            desk(147) +
            arrow(144, 86, 216, 86, teal) +
            t(180, 69, '稀释', ink) +
            t(89, 182, '原液　20.0%', edge) +
            t(277, 182, '250 mL', edge) +
            t(277, 205, '0.60 mol/L', edge)
          )
        return (
          caption(24, '稀释前后 NaOH 不损失') +
          t(180, 56, '需要 0.15 mol NaOH，即 6.0 g', ink, 15) +
          pixelsBar(
            31,
            78,
            298,
            [
              [1, mint, '6.0 g'],
              [4, ice, '水'],
            ],
            28
          ) +
          dim(31, 119, 329, 119, edge) +
          t(180, 147, '原液质量为 6.0 g ÷ 20.0% = 30 g', edge) +
          (i === 2 ? band(186, '30 g ÷ (1.20 g/mL) = 25 mL', true) : '')
        )
      },
      [
        [
          '按目标求原液质量',
          raw`目标中有 $0.250\times0.60=0.15\ \mathrm{mol}$ 氢氧化钠，质量 $6.0\ \mathrm g$。它占所取原液质量的 $20.0\%$。`,
        ],
        [
          '把原液质量换成体积',
          raw`密度是原液质量与原液体积的比值。要用 $30\ \mathrm g$ 原液除以密度，不能直接用溶质的质量。`,
        ],
      ],
      218
    )
    workFigure(
      'C02-5_3',
      '甲未洗涤烧杯，乙俯视容量瓶刻度定容，另有一次加水过多',
      (i) => {
        if (!i)
          return (
            caption(24, '目标浓度相同，容量瓶均为 250 mL') +
            vessel(
              81,
              145,
              102,
              68,
              0,
              'water',
              inkLab.droplet(23, 31) + inkLab.droplet(84, 40) + inkLab.droplet(43, 58),
              false
            ) +
            flask(268, 145) +
            desk(145) +
            t(81, 184, '甲　未洗烧杯', ink) +
            t(268, 184, '乙　俯视定容', ink)
          )
        if (i === 1)
          return (
            caption(23, '甲　溶质在两处') +
            vessel(
              81,
              142,
              102,
              68,
              0,
              'water',
              inkLab.droplet(23, 31) + inkLab.droplet(84, 40) + inkLab.droplet(43, 58),
              false
            ) +
            arrow(147, 103, 203, 103, teal) +
            flask(268, 142) +
            desk(142) +
            t(81, 181, '烧杯残留溶质', brick) +
            t(268, 181, '定容体积不变', pine)
          )
        if (i === 2)
          return (
            caption(22, '乙　从高处看向近侧刻度') + neck(true) + band(180, '实际体积偏小，溶质的量不变', true)
          )
        return (
          caption(24, '加水超过标线') +
          volumetric(86, 155, 'water', 1, -10) +
          desk(155, 22, 141) +
          arrow(152, 92, 207, 92, brick) +
          pipette(273, 108, 'water', 1.3) +
          t(273, 145, '带走溶质', brick) +
          caption(195, '吸出的是溶液，不能靠此恢复浓度', brick, 14)
        )
      },
      [
        ['甲看溶质', '烧杯中残留的溶质未全部转入容量瓶。溶质的物质的量偏小，定容体积正常，浓度偏低。'],
        [
          '乙看体积',
          '俯视时，沿近侧刻度向下看，凹液面最低点实际低于标线。溶质的物质的量正常，体积偏小，浓度偏高。',
        ],
        ['定容过量要重配', '吸出多余溶液也会带走溶质，不能保证达到目标浓度。应重新配制。'],
      ],
      212
    )
    workFigure(
      'C02-5_4',
      '两种氯化钠溶液混合，浓液只剩 120 mL，目标 300 mL',
      (i) => {
        if (!i)
          return (
            caption(24, '配制 0.50 mol/L 溶液，不另加水') +
            rep(2, (j) => {
              const x = 91 + 178 * j
              return (
                sampleBottle(x, 145, 'water', 1) +
                t(x, 174, j ? '0.80 mol/L' : '0.20 mol/L', edge) +
                t(x, 198, j ? '余 120 mL' : '足量', ink)
              )
            }) +
            desk(145)
          )
        return (
          caption(25, '目标浓度在两种浓度正中间') +
          l(44, 65, 316, 65, edge, 2.3) +
          rep(
            3,
            (j) =>
              l(44 + 136 * j, 58, 44 + 136 * j, 72, ink, 2) +
              t(44 + 136 * j, 93, ['0.20', '0.50', '0.80'][j], j === 1 ? pine : ink)
          ) +
          arrow(180, 37, 180, 58, teal) +
          (i === 1
            ? band(153, '体积可加和时，稀液与浓液须等体积')
            : pixelsBar(
                24,
                122,
                249.6,
                [
                  [1, ice, '稀液 120 mL'],
                  [1, fog, '浓液 120 mL'],
                ],
                26
              ) +
              r(273.6, 122, 62.4, 26, warm) +
              t(305, 140, '缺 60', brick, 13) +
              dim(24, 162, 336, 162, edge) +
              caption(193, '计划 300 mL，最多配成 240 mL', pine, 14))
        )
      },
      [
        [
          '由目标浓度求配比',
          raw`稀液、浓液的体积分别为 $x$、$y$。由 $0.20x+0.80y=0.50(x+y)$，得 $x=y$。图中浓度单位均为 $\mathrm{mol/L}$。`,
        ],
        [
          '用库存限制总量',
          raw`浓液只有 $120\ \mathrm{mL}$，只能再配入 $120\ \mathrm{mL}$ 稀液。因此最多得到 $240\ \mathrm{mL}$ 目标溶液。`,
        ],
      ],
      212
    )
  }

  // C03 · Observe iron before changing its oxidation state.
  {
    const redSCN = '#ca333a'
    function redTest(x, y, plus = false) {
      return (
        tube(x, y, plus ? redSCN : 'ferrous', 72, 39, 0.68) +
        t(x, y + 24, plus ? '显红色' : '未显红色', plus ? brick : edge)
      )
    }
    function ironPath(x, y, j) {
      return (
        t(x, y, j ? '原有 Fe³⁺' : '原有 Fe²⁺', ink, 15) +
        tube(x, y + 95, j ? 'ferric' : 'ferrous', 74, 33) +
        arrow(x + 28, y + 58, x + 65, y + 58, teal) +
        redTest(x + 92, y + 95, true)
      )
    }
    fieldFigure(
      'C03-1',
      '先检验，后转化',
      '比较两份含铁溶液与硫氰酸钾的显色记录。铁离子可以与硫氰酸根形成红色配合物，亚铁离子不产生相同的红色。',
      (i) => {
        if (!i)
          return (
            caption(24, '分别加 KSCN 溶液，只列含铁离子') +
            t(92, 55, '只含 Fe²⁺', edge) +
            t(268, 55, '只含 Fe³⁺', edge) +
            redTest(92, 145) +
            redTest(268, 145, true) +
            split(180, 46, 131)
          )
        if (i === 1)
          return (
            caption(23, '若先把亚铁离子氧化，再显色') +
            ironPath(46, 50, 0) +
            ironPath(222, 50, 1) +
            split(180, 44, 136) +
            caption(197, '两份都可能显红，原有价态无法区分', brick, 14)
          )
        return (
          caption(23, '铁粉也会转变成溶液中的亚铁离子') +
          rep(3, (j) => {
            const x = 66 + 114 * j
            return (
              pad(x, 62, j ? 'Fe³⁺' : 'Fe', 83, j ? brick : edge) +
              arrow(x, 76, x, 125, teal) +
              pad(x, 151, 'Fe²⁺', 83, pine)
            )
          }) +
          eGroup(89, 96, 2, 22) +
          electron(203, 96) +
          electron(318, 96) +
          t(111, 124, '失 2e⁻', edge, 13) +
          t(215, 124, '得 1e⁻', edge, 13) +
          t(326, 124, '得 1e⁻', edge, 13) +
          band(192, 'Fe + 2Fe³⁺ → 3Fe²⁺', true)
        )
      },
      [
        ['比原样'],
        [
          '查顺序',
          raw`先氧化会让原有的 $\ce{Fe^2+}$ 和 $\ce{Fe^3+}$ 都变成 $\ce{Fe^3+}$。只看最后一次显色，证据不足。`,
        ],
        [
          '再还原',
          raw`一个铁原子失去两个电子，两个 $\ce{Fe^3+}$ 各得一个电子。最终生成的 $\ce{Fe^2+}$ 有两种来源。`,
        ],
      ],
      211
    )
    workFigure(
      'C03-1_0',
      '新制硫酸亚铁与氢氧化钠反应，沉淀在空气中最终变为红褐色',
      (i) => {
        if (!i)
          return (
            caption(23, '实验记录的起点和终点') +
            tube(80, 142, 'ferrous', 84, 41, 0.65) +
            sedimentTube(279, 142, 'water', '#a84625', 41, 84, 0.65) +
            arrow(121, 96, 239, 96, teal) +
            t(180, 61, '加 NaOH', edge) +
            t(180, 82, '接触空气', edge) +
            t(80, 176, '新制 FeSO₄', edge) +
            t(279, 176, '红褐色沉淀', brick)
          )
        return (
          caption(24, i === 1 ? '先确定刚生成的沉淀' : '再跟踪接触空气后的变化') +
          rep(i === 1 ? 1 : 3, (j) => {
            const x = 64 + 116 * j
            return (
              sedimentTube(x, 133, 'water', [white, '#839e86', '#a84625'][j], 41, 84, 0.67) +
              t(x, 160, ['白色', '迅速变灰绿', '红褐色'][j], j === 2 ? brick : edge, 13) +
              (i === 2 && j < 2 ? arrow(x + 31, 101, x + 85, 101, teal) : '')
            )
          }) +
          (i === 1
            ? pad(218, 77, 'Fe²⁺ + 2OH⁻ → Fe(OH)₂↓', 231, pine) + t(218, 116, '铁仍为 +2 价', edge)
            : t(64, 185, 'Fe(OH)₂', edge) + t(296, 185, 'Fe(OH)₃', brick))
        )
      },
      [
        [
          '生成沉淀',
          raw`先发生 $\ce{Fe^2+ + 2OH- -> Fe(OH)2 v}$。刚生成的白色沉淀在空气中很快变色，不一定能清楚观察到白色阶段。`,
        ],
        [
          '检查价态变化',
          raw`$\ce{4Fe(OH)2 + O2 + 2H2O -> 4Fe(OH)3}$。红褐色产物中的铁为 $+3$ 价，说明亚铁被氧气氧化。`,
        ],
      ],
      201
    )
    workFigure(
      'C03-1_1',
      '氯化亚铁溶液混有少量氯化铁，要求除杂且不引入新的杂质',
      (i) => {
        if (!i)
          return (
            caption(23, '待处理的样品') +
            sampleBottle(80, 144, 'ferrous', 1.03) +
            desk(144, 22, 138) +
            camera(167, 44, 165, 99, pad(249, 80, 'FeCl₂ 为主', 130) + pad(249, 120, '混有少量 FeCl₃', 133)) +
            caption(184, '保留目标溶质，不带入新杂质', edge, 14)
          )
        return (
          caption(24, '把 Fe³⁺ 变成原来就有的 Fe²⁺') +
          vessel(84, 143, 104, 75, 0.73, 'ferrous', sediment(5, 71, 94, 16, graphite[2], steel[0]), false) +
          t(84, 174, '过量铁粉', edge) +
          (i === 1
            ? pad(247, 94, 'Fe + 2Fe³⁺ → 3Fe²⁺', 184, pine) + t(247, 131, '不引入异种金属离子', edge)
            : filterMark(181, 99, 0.89) +
              t(181, 174, '过滤', edge) +
              vessel(280, 143, 91, 75, 0.73, 'ferrous') +
              t(280, 174, 'FeCl₂ 溶液', pine))
        )
      },
      [
        [
          '选转化途径',
          raw`用铁粉把 $\ce{Fe^3+}$ 还原成 $\ce{Fe^2+}$。铜粉也能还原铁离子，但会引入 $\ce{Cu^2+}$。`,
        ],
        [
          '除去过量试剂',
          '加过量铁粉使反应充分，最后过滤。加碱会同时消耗亚铁离子，通氧会使部分亚铁离子被氧化。',
        ],
      ],
      194
    )
    workFigure(
      'C03-1_2',
      '20 mmol 氯化铁和 10 mmol 氯化亚铁，加入 6 mmol 铁粉',
      (i) => {
        if (!i)
          return (
            caption(24, '只考虑铁粉和铁离子的反应') +
            saltsPan(81, 110, graphite[2]) +
            desk(108, 24, 138) +
            t(81, 152, '铁粉　6 mmol', edge) +
            table(164, 73, 177, [
              ['FeCl₃', '20 mmol'],
              ['FeCl₂', '10 mmol'],
            ])
          )
        if (i === 1)
          return (
            caption(24, '1 mol Fe 消耗 2 mol Fe³⁺') +
            t(53, 68, 'Fe', edge, 15) +
            pixelsBar(102, 48, 69, [[6, line, '6']], 27) +
            t(53, 111, 'Fe³⁺', edge, 15) +
            pixelsBar(
              102,
              91,
              230,
              [
                [12, warm, '消耗 12'],
                [8, ice, '剩 8'],
              ],
              27
            ) +
            caption(152, '铁粉耗尽，铁离子还有剩余', edge, 14) +
            caption(179, '图中物质的量单位为 mmol')
          )
        return (
          caption(25, '逐项合计最终的 Fe²⁺') +
          pixelsBar(
            26,
            68,
            308,
            [
              [10, ice, '原有 10'],
              [12, fog, '还原生成 12'],
              [6, line, '铁粉 6'],
            ],
            35
          ) +
          dim(136, 116, 334, 116, pine) +
          t(235, 141, '新生成 18 mmol', pine) +
          band(181, '最终 Fe²⁺ 的量为 (10 + 18) mmol = 28 mmol', true)
        )
      },
      [
        [
          '先查限量',
          raw`$\ce{Fe + 2Fe^3+ -> 3Fe^2+}$。$6\ \mathrm{mmol}$ 铁消耗 $12\ \mathrm{mmol}$ 铁离子。现有 $20\ \mathrm{mmol}$，足够。`,
        ],
        [
          '别漏原有的亚铁离子',
          raw`铁粉和被还原的铁离子合计生成 $18\ \mathrm{mmol}$ 亚铁离子。原有的 $10\ \mathrm{mmol}$ 仍在溶液中。`,
        ],
      ],
      198
    )
    workFigure(
      'C03-1_3',
      '用硫氰酸钾溶液和少量新制氯水辨别原样中的铁元素价态',
      (i) => {
        if (!i)
          return (
            caption(24, '两种可用试剂，先后顺序待定') +
            sampleBottle(90, 144, 'chlorine', 0.98) +
            sampleBottle(270, 144, 'water', 0.98) +
            desk(145) +
            t(90, 180, '少量新制氯水', edge) +
            t(270, 180, 'KSCN 溶液', edge)
          )
        if (i === 3)
          return (
            caption(24, '若顺序颠倒，先氧化后显色') +
            pad(72, 72, '原有 Fe²⁺', 117) +
            pad(72, 139, '原有 Fe³⁺', 117) +
            p('M131 67H150V134H131', edge, 2) +
            arrow(150, 100, 189, 100, teal) +
            pad(225, 105, 'Fe³⁺', 68) +
            arrow(263, 100, 287, 100, teal) +
            tube(316, 139, redSCN, 79, 35, 0.68) +
            caption(179, '两种情况均可能显红，原有价态不明', brick, 14)
          )
        return (
          caption(24, '要支持题设判断，需要以下记录') +
          t(82, 56, '先加 KSCN 溶液', edge) +
          redTest(82, 142, false) +
          (i === 2
            ? arrow(130, 104, 226, 104, teal) + t(272, 56, '再加少量新制氯水', edge) + redTest(272, 142, true)
            : t(245, 101, '原样未检出 Fe³⁺', pine)) +
          (i === 2 ? band(201, '2Fe²⁺ + Cl₂ → 2Fe³⁺ + 2Cl⁻', true) : '')
        )
      },
      [
        [
          '先保留原样证据',
          raw`先取原液加 $\ce{KSCN}$ 溶液。若未显红色，只能说在此条件下未检出 $\ce{Fe^3+}$。`,
        ],
        [
          '氧化后再看',
          raw`若再加少量新制氯水后显红色，在无干扰条件下说明原样中有 $\ce{Fe^2+}$。它被氧化为 $\ce{Fe^3+}$，后者与 $\ce{SCN-}$ 形成红色配合物。`,
        ],
        [
          '检查能否倒序',
          '若颠倒顺序，原来的亚铁离子也可能先被氧化。最后显红不能说明原样中铁元素是哪种价态。',
        ],
      ],
      217
    )
    workFigure(
      'C03-1_4',
      '铁氧化物中铁原子共 15 mmol，完全转为三价铁时共转移 5 mmol 电子',
      (i) => {
        if (!i)
          return (
            caption(24, '铁氧化物中只含三种离子') +
            rep(3, (j) => pad(64 + j * 116, 69, ['Fe²⁺', 'Fe³⁺', 'O²⁻'][j], 89)) +
            table(44, 104, 272, [
              ['铁原子总量', '15 mmol'],
              ['氧化剂接受的电子', '5 mmol'],
            ])
          )
        if (i === 1)
          return (
            caption(25, 'Fe²⁺ → Fe³⁺ 时，每个失 1 个电子') +
            eGroup(54, 60, 5, 18, 7) +
            pixelsBar(
              45,
              86,
              270,
              [
                [5, fog, 'Fe²⁺'],
                [10, ice, 'Fe³⁺'],
              ],
              26
            ) +
            t(90, 140, '5 mmol', pine) +
            t(225, 140, '10 mmol', blue) +
            caption(175, '两类铁离子所含铁原子的量合计 15 mmol')
          )
        return (
          caption(25, '回到原固体，用电中性配平电荷') +
          t(42, 66, '正', edge) +
          pixelsBar(
            76,
            46,
            248,
            [
              [10, fog, '5 × 2'],
              [30, ice, '10 × 3'],
            ],
            27
          ) +
          t(42, 112, '负', edge) +
          pixelsBar(76, 92, 248, [[40, warm, '每份 O²⁻ 带两份负电荷']], 27) +
          band(169, '氧原子共 40 mmol ÷ 2 = 20 mmol', true)
        )
      },
      [
        [
          '按电子数分铁的价态',
          raw`每个 $\ce{Fe^2+}$ 变为 $\ce{Fe^3+}$ 失一个电子。因此原有 $5\ \mathrm{mmol}$ 亚铁离子，另有 $10\ \mathrm{mmol}$ 铁离子。`,
        ],
        [
          '在原固体中守恒电荷',
          raw`正电荷对应的单位电荷数为 $2\times5+3\times10=40$ 份。每个氧离子带两个单位负电荷，故氧原子为 $20\ \mathrm{mmol}$。`,
        ],
      ],
      193
    )
  }

  function ingot(x, y, color = steel, k = 1) {
    return g(
      x,
      y,
      tile(
        -28,
        -22,
        [
          '....0000000000000000000000..',
          '...055544444444444444445540.',
          '..0544444433354333344455410.',
          '..0444444333543334444554110.',
          '.00000000000000000000001110.',
          '.04333333333333333333201110.',
          '.04332222222323332222201110.',
          '.04222222222222222222101110.',
          '043222221222222121222101110.',
          '04222111111111111111110110..',
          '0111111111111111111111000...',
          '00000000000000000000000.....',
        ],
        color,
        2
      ),
      0,
      k
    )
  }
  {
    function bridgeScene() {
      return camera(
        9,
        13,
        342,
        137,
        r(14, 18, 332, 127, '#c9ebec') +
          pixels((q) => {
            q('#91b9bc', 14, 94, 332, 51)
            q('#729da7', 14, 104, 332, 41)
            q('#4c7b88', 14, 128, 332, 17)
            for (let j = 0; j < 26; j++)
              q(j % 3 ? '#afd4ce' : '#8ec6c3', 15 + ((20 * j) % 314), 99 + ((11 * j) % 43), 9 + (j % 10), 2)
            for (let j = 0; j < 3; j++) {
              const x = 34 + j * 101
              q(steel[1], x, 65, 59, 18)
              q(steel[2], x + 3, 68, 53, 10)
              q(steel[3], x + 5, 69, 49, 3)
              q(steel[0], x + 10, 83, 40, 51)
              q(steel[1], x + 14, 83, 32, 48)
              q(steel[3], x + 16, 85, 6, 44)
              q(steel[2], x + 25, 86, 19, 45)
              q(steel[1], x + 6, 126, 49, 11)
              q(steel[2], x + 5, 131, 52, 4)
            }
          }) +
          rep(
            3,
            (j) =>
              p(`M${19 + j * 100} 64l48 -33 48 33`, edge, 4) +
              l(67 + j * 100, 33, 67 + j * 100, 62, steel[2], 3)
          ) +
          shelf(16, 58, 344, 9, 'slate') +
          shelf(60, 28, 275, 6, 'slate') +
          p('M185 83V99H181V113H176V117H170V126H163V109H160V85Z', ore[1], 1.5, ore[3]) +
          r(152, 94, 16, 3, ore[1]) +
          r(170, 108, 8, 2, ore[4]) +
          p('M187 110H221V100H240', edge, 2) +
          pad(286, 105, '海水侵蚀', 88, brick),
        ice
      )
    }
    fieldFigure(
      'C03-2',
      '从材料要求到合金组成',
      '海边支架既要承受荷载，还要耐腐蚀。候选合金必须同时满足规定条件，再从合格者中比较其他性能。',
      (i) => {
        if (!i) return bridgeScene() + band(183, '先检查强度下限和腐蚀深度上限')
        if (i === 1)
          return (
            caption(26, '6.0 g 镁铜合金，遇足量稀盐酸') +
            ingot(72, 125, steel, 1.5) +
            shelf(18, 128, 124, 7, 'slate') +
            arrow(126, 114, 170, 114, teal) +
            vessel(
              239,
              134,
              116,
              88,
              0.78,
              'water',
              bubbles(34, 76, 8, sea, 7) + bubbles(75, 64, 5) + sediment(5, 85, 106, 16, copper[2], copper[1])
            ) +
            t(72, 164, 'Mg、Cu', edge) +
            t(239, 164, '铜作为残渣留下', brick) +
            caption(196, '氢气为 0.10 mol，只有镁放氢')
          )
        return (
          caption(26, '两个电子对应一个氢分子') +
          t(78, 68, '1 mol Mg', ink) +
          eGroup(65, 96, 2) +
          t(272, 68, '1 mol Al', ink) +
          eGroup(246, 96, 3) +
          split(175, 40, 109) +
          t(78, 139, '1 mol H₂', pine) +
          t(272, 139, '1.5 mol H₂', pine) +
          band(182, '前提是只有 H⁺ 得电子，金属充分反应', true)
        )
      },
      [
        ['看要求'],
        [
          '找差异',
          raw`$\ce{Mg + 2H+ -> Mg^2+ + H2 ^}$。若生成 $0.10\ \mathrm{mol}$ 氢气，镁有 $0.10\ \mathrm{mol}$，即 $2.4\ \mathrm g$，剩余的铜为 $3.6\ \mathrm g$。`,
        ],
        [
          '换金属',
          raw`一摩尔铝变成 $\ce{Al^3+}$ 时失去三摩尔电子。与镁相比，同样物质的量的铝放出的氢气更多。`,
        ],
      ],
      211
    )
    workFigure(
      'C03-2_0',
      '海边支架要求抗拉强度至少 400 MPa，年腐蚀深度至多 0.05 mm',
      (i) => {
        const X = (v) => 45 + (v - 300) * 0.92,
          Y = (z) => 166 - z * 1400
        return (
          t(22, 23, '年腐蚀深度 / mm', edge, 13, 'start') +
          (i
            ? r(X(400), Y(i === 1 ? 0.09 : 0.05), X(600) - X(400), Y(0) - Y(i === 1 ? 0.09 : 0.05), fog)
            : '') +
          grid(45, 40, 276, 126, 46, 14) +
          arrow(45, 166, 331, 166, ink, 1.7, 7) +
          arrow(45, 166, 45, 32, ink, 1.7, 7) +
          rep(4, (j) => t(X(300 + j * 100), 185, 300 + j * 100, edge, 13)) +
          each([0, 0.05, 0.08], (z) => t(z ? 24 : 19, Y(z) + (z ? 4 : 1), z ? z.toFixed(2) : '0', edge, 13)) +
          (i ? dash(X(400), 40, X(400), 166, teal, 1.9) : '') +
          (i === 2 ? dash(45, Y(0.05), 321, Y(0.05), teal, 1.9) : '') +
          each(
            [
              [450, 0.04],
              [550, 0.08],
              [350, 0.01],
              [390, 0.06],
            ],
            ([v, z], j) => {
              const ok = i && v >= 400 && (i === 1 || z <= 0.05)
              return (
                ball(X(v), Y(z), 6, ok ? 'jade' : 'slate') +
                label(X(v) + (j === 3 ? -18 : 17), Y(z) + 4, ['甲', '乙', '丙', '丁'][j], ok ? pine : ink)
              )
            }
          ) +
          t(197, 207, '抗拉强度 / MPa', edge, 13)
        )
      },
      [
        ['先查强度', raw`横坐标不小于 $400\ \mathrm{MPa}$ 的只有甲、乙。丙虽然耐腐蚀，强度仍不够。`],
        [
          '再查腐蚀深度',
          raw`纵坐标还须不大于 $0.05\ \mathrm{mm}$。乙年腐蚀深度为 $0.08\ \mathrm{mm}$，只有甲同时满足两个条件。`,
        ],
      ],
      221
    )
    workFigure(
      'C03-2_1',
      '铁铜合金 10.0 g 与足量稀盐酸反应，干燥残渣 3.0 g',
      (i) => {
        if (!i)
          return (
            caption(26, '反应前后称量，忽略氧气影响') +
            balance(82, 116, '10.0 g', ingot(0, -4, steel, 1.35)) +
            balance(278, 116, '3.0 g', saltsPan(0, 0, '#7a7672')) +
            arrow(150, 88, 208, 88, teal) +
            t(180, 70, '处理', edge) +
            t(82, 184, '铁铜合金', ink) +
            t(278, 184, '干燥残渣', ink)
          )
        return (
          caption(25, '足量稀盐酸只使铁放出氢气') +
          dim(28, 61, 332, 61, ink) +
          t(180, 49, '10.0 g', edge) +
          pixelsBar(
            28,
            80,
            304,
            [
              [7, ice, '溶解的铁'],
              [3, warm, '铜残渣'],
            ],
            30
          ) +
          t(134, 139, '7.0 g', blue) +
          t(286, 139, '3.0 g', brick) +
          (i === 2 ? band(177, '铁的质量分数　7.0 ÷ 10.0 = 70%', true) : '')
        )
      },
      [
        ['识别残渣', '忽略氧气影响，铁能与稀盐酸反应，铜留下。干燥残渣的质量就是铜的质量。'],
        ['用差值作分子', raw`铁的质量为 $10.0-3.0=7.0\ \mathrm g$。用铁的质量除以原合金质量，得到 $70\%$。`],
      ],
      202
    )
    workFigure(
      'C03-2_2',
      '仅含镁和铝的合金 5.1 g，与足量稀盐酸反应生成 0.25 mol 氢气',
      (i) => {
        if (!i)
          return (
            caption(25, '只有镁、铝两种金属') +
            balance(82, 119, '5.1 g', ingot(0, -4, zinc, 1.36)) +
            arrow(153, 94, 205, 94, teal) +
            gasCell(213, 53, 121, 91, pair(60, 47, pearl, 15)) +
            t(82, 184, '合金', ink) +
            t(273, 184, 'H₂　0.25 mol', edge)
          )
        return (
          caption(26, '设镁、铝分别为 x mol、y mol') +
          t(51, 64, 'Mg', ink) +
          eGroup(106, 59, 2) +
          t(227, 64, 'Al', ink) +
          eGroup(266, 59, 3) +
          table(23, 85, 314, [
            ['质量 / g', '24x + 27y = 5.1'],
            ['电子 / mol', '2x + 3y = 0.50'],
          ]) +
          (i === 2 ? band(176, 'y = 0.10，铝的质量为 2.7 g', true) : '')
        )
      },
      [
        [
          '用放氢量表示电子总量',
          raw`每个氢分子的生成需要两个电子。镁、铝共提供 $0.50\ \mathrm{mol}$ 电子。每摩尔镁、铝分别提供 $2$、$3\ \mathrm{mol}$ 电子。`,
        ],
        [
          '联立两种守恒',
          raw`总质量还满足 $24x+27y=5.1$。联立解得 $x=y=0.10$，铝的质量为 $0.10\times27=2.7\ \mathrm g$。`,
        ],
      ],
      202
    )
    workFigure(
      'C03-2_3',
      '铁铝铜合金两份各 10.0 g，酸中放氢 0.25 mol，碱中放氢 0.15 mol',
      (i) => {
        if (i === 2)
          return (
            caption(26, '同一份 10.0 g 合金的组成') +
            pixelsBar(
              20,
              63,
              320,
              [
                [5.6, ice, 'Fe'],
                [2.7, fog, 'Al'],
                [1.7, warm, 'Cu'],
              ],
              31
            ) +
            t(110, 126, '5.6 g', blue) +
            t(242, 126, '2.7 g', pine) +
            t(313, 126, '1.7 g', brick) +
            band(172, '铜的质量由总质量减去铁和铝得到', true)
          )
        return (
          caption(25, '两份成分相同、质量相同的样品') +
          t(43, 68, '加酸', ink) +
          pixelsBar(
            78,
            49,
            250,
            i
              ? [
                  [0.15, fog, '铝的贡献'],
                  [0.1, ice, '铁的贡献'],
                ]
              : [[1, line, '生成 0.25 mol H₂']],
            27
          ) +
          t(43, 113, '加碱', ink) +
          pixelsBar(78, 94, 150, [[1, i ? fog : line, '生成 0.15 mol H₂']], 27) +
          (i
            ? dash(228, 40, 228, 138, pine) + dim(228, 139, 328, 139, blue) + t(277, 164, '0.10 mol', blue)
            : '')
        )
      },
      [
        [
          '利用选择性相减',
          raw`碱中只有铝放氢。酸中铝贡献相同的 $0.15\ \mathrm{mol}$ 氢气，故铁贡献 $0.10\ \mathrm{mol}$ 氢气。`,
        ],
        [
          '分别求质量再作差',
          raw`铁有 $0.10\ \mathrm{mol}$，铝有 $0.15\times2/3=0.10\ \mathrm{mol}$。每份中铜的质量为 $10.0-5.6-2.7=1.7\ \mathrm g$。`,
        ],
      ],
      194
    )
    workFigure(
      'C03-2_4',
      '15.6 g 铜银合金，处理后铜全部转化为氧化铜，银不变，增重 1.6 g',
      (i) => {
        if (!i)
          return (
            caption(24, '金属均无损失') +
            balance(84, 118, '15.6 g', ingot(0, -4, zinc, 1.44)) +
            balance(277, 118, '增重 1.6 g', saltsPan(0, 0, graphite[2])) +
            arrow(150, 88, 210, 88, teal) +
            t(179, 69, '处理', edge) +
            t(84, 187, 'Cu、Ag', edge) +
            t(277, 187, 'CuO、Ag', edge)
          )
        return (
          caption(25, '增加的质量只来自氧原子') +
          t(97, 62, '原有铜银合金', ink) +
          t(278, 62, '新增氧', brick) +
          pixelsBar(
            20,
            81,
            320,
            [
              [15.6, ice, '15.6 g'],
              [1.6, warm, 'O'],
            ],
            28
          ) +
          t(286, 137, '1.6 g 氧', brick) +
          band(
            178,
            i === 1 ? '1 mol CuO 含 1 mol Cu 和 1 mol O' : '银的质量　15.6 g − 6.4 g = 9.2 g',
            i === 2
          )
        )
      },
      [
        [
          '先看新引入的元素',
          raw`只有铜变成 $\ce{CuO}$。固体增加的 $1.6\ \mathrm g$ 是氧的质量，对应 $1.6/16=0.10\ \mathrm{mol}$ 氧原子。`,
        ],
        [
          '再回到原合金',
          raw`铜的物质的量也为 $0.10\ \mathrm{mol}$，质量 $0.10\times64=6.4\ \mathrm g$。从原合金质量中扣除铜，得到 $9.2\ \mathrm g$ 银。`,
        ],
      ],
      204
    )
  }

  // C04 · Track nuclear composition and charge independently.
  function nuclide(x, y, s, a, z, charge = '') {
    const offset = s.length > 1 ? 18 : 11
    return (
      t(x, y + 8, s, ink, 27) +
      t(x - offset, y - 5, String(a), brick, 15, 'end') +
      t(x - offset, y + 15, String(z), blue, 15, 'end') +
      (charge ? t(x + offset, y - 5, charge, pine, 15, 'start') : '')
    )
  }
  // Shell diagrams count electrons. Radii show ordering, not measured sizes.
  function radialCloud(x, y, z, pop, R = 53, palette = 'ochre') {
    const point = (rr, i, k) => islandInk.xy(x, y, rr, (360 * i) / pop[k] + [0, 22, 66, 128][k])
    return (
      rep(pop.length, (k) => {
        const rr = pop.length === 1 ? R : 21 + ((R - 21) * k) / (pop.length - 1)
        return o(x, y, rr, 'none', '#78aba8', 1.4) + rep(pop[k], (i) => dot(...point(rr, i, k), 3.1, teal))
      }) +
      ball(x, y, 14, palette) +
      label(x, y + 5, '+' + z, ink, 13)
    )
  }
  function particleLine(x, y, count, col, spacing = 10) {
    return rep(count, (j) => ball(x + j * spacing + Math.floor(j / 5) * 3, y, spacing * 0.46, col))
  }
  {
    const colors = ['ochre', 'slate', 'azure']
    function composition(y, index, n, captionText, spacing = 10) {
      return (
        t(41, y + 5, ['质子', '中子', '电子'][index], edge) +
        particleLine(68, y, n, colors[index], spacing) +
        t(311, y + 5, captionText || String(n), [brick, edge, blue][index], 15)
      )
    }
    fieldFigure(
      'C04-1',
      '核内和核外分开数',
      raw`左上角写质量数 $A$，左下角写质子数 $Z$，右上角写离子所带电荷。核内有质子和中子，核外有电子。`,
      (i) => {
        if (!i)
          return (
            nuclide(176, 94, 'S', 34, 16, '2−') +
            t(74, 49, '质量数 A', brick, 15) +
            p('M74 56V83H138', brick, 1.8) +
            t(74, 153, '质子数 Z', blue, 15) +
            p('M74 132V104H138', blue, 1.8) +
            t(278, 49, '所带电荷', pine, 15) +
            p('M278 56V83H219', pine, 1.8) +
            band(192, '硫的原子序数为 16')
          )
        if (i === 1)
          return (
            caption(25, '一个硫原子得到两个电子') +
            nuclide(78, 62, 'S', 34, 16) +
            arrow(111, 61, 236, 61, teal) +
            t(172, 54, '得到 2e⁻', pine) +
            nuclide(285, 62, 'S', 34, 16, '2−') +
            composition(109, 0, 16, '16') +
            composition(143, 1, 18, '34 − 16') +
            composition(177, 2, 18, '16 + 2')
          )
        return (
          caption(23, '不同硫核素的中性原子') +
          rep(2, (j) => {
            const x = 92 + j * 176
            return (
              nuclide(x + 6, 58, 'S', 32 + 2 * j, 16) +
              radialCloud(x, 129, 16, [2, 8, 6], 46, 'ochre') +
              t(x, 198, j ? '18 个中子' : '16 个中子', edge)
            )
          }) +
          split(180, 40, 151)
        )
      },
      [
        ['读符号'],
        [
          '跟踪电子',
          raw`电子带负电。$\ce{^{34}S^2-}$ 的电子比质子多两个。它与原来的硫原子一样，核内仍有 $16$ 个质子和 $18$ 个中子。`,
        ],
        [
          '比较核素',
          raw`$\ce{^{32}S}$ 与 $\ce{^{34}S}$ 质子数相同、中子数不同，互为同位素。中性原子的电子排布相同，化学性质很相近。圆圈只表示电子层。`,
        ],
      ],
      215
    )
    workFigure(
      'C04-1_0',
      '比较两种碳原子、两种氧单质、钠原子和钠离子、两种碳单质',
      (i) => {
        if (!i)
          return (
            caption(25, '四组对象，分别比较') +
            each(['O₂　O₃', '金刚石　石墨', '¹²C　¹⁴C', 'Na　Na⁺'], (s, j) => {
              const x = 93 + (j % 2) * 174,
                y = 72 + Math.floor(j / 2) * 66
              return camera(x - 79, y - 24, 158, 50, t(x, y + 5, s, ink, 17))
            })
          )
        if (i === 1)
          return (
            caption(24, '同位素关系要比较同种元素的原子') +
            table(15, 44, 330, [
              ['O₂ 和 O₃', '两种氧单质'],
              ['金刚石和石墨', '两种碳单质'],
              ['Na 和 Na⁺', '只体现电荷不同'],
            ]) +
            pad(180, 164, '还需比较两种碳原子的原子核', 300, pine)
          )
        return (
          caption(23, '两个碳原子的核内组成') +
          rep(2, (j) => {
            const x = 93 + j * 174
            return (
              nuclide(x + 6, 54, 'C', 12 + 2 * j, 6) +
              t(x - 44, 101, '质子', brick, 13) +
              particleLine(x - 10, 96, 6, 'ochre', 10) +
              t(x - 44, 134, '中子', edge, 13) +
              particleLine(x - 10, 129, 6 + 2 * j, 'slate', 10)
            )
          }) +
          split(180, 43, 96) +
          band(173, '质子数同为 6，中子数分别为 6 和 8', true)
        )
      },
      [
        ['先比对象', '同素异形体是同种元素形成的不同单质。钠原子与钠离子的符号没有给出中子数不同的证据。'],
        ['再数核内粒子', raw`碳原子的质子数为 $6$。质量数为 $12$ 和 $14$ 的碳原子互为同位素。`],
      ],
      192
    )
    workFigure(
      'C04-1_1',
      '质量数为 37、质子数为 17 的氯离子带一个单位负电荷',
      (i) => {
        if (!i)
          return (
            caption(24, '求中子数与电子数之和') +
            nuclide(87, 103, 'Cl', 37, 17, '−') +
            table(162, 63, 174, [
              ['质量数', '37'],
              ['质子数', '17'],
              ['所带电荷', '−1'],
            ])
          )
        return (
          caption(25, i === 1 ? '质量数只计核内的质子和中子' : '带负电，电子比质子多一个') +
          composition(63, 0, 17) +
          composition(95, 1, 20, '37 − 17') +
          (i === 1
            ? band(154, '中子数为 20')
            : composition(127, 2, 18, '17 + 1') + band(169, '中子数与电子数之和为 20 + 18 = 38', true))
        )
      },
      [
        ['先看核内', raw`质量数等于质子数与中子数之和。$37-17=20$，所带电荷不影响这一步。`],
        ['再看核外', raw`$\ce{^{37}Cl-}$ 有 $17+1=18$ 个电子。按题意把中子数与电子数相加。`],
      ],
      191
    )
    workFigure(
      'C04-1_2',
      '两种核素的相对原子质量近似为 35 和 37，平均值 35.5',
      (i) => {
        const bar =
          panel(31, 90, 298, 10, steel) +
          each(
            [
              [41, 35],
              [111, 35.5],
              [321, 37],
            ],
            ([x, value], j) =>
              t(x, 71, String(value), j === 1 ? pine : edge, 15) + r(x - 1, 77, 3, 22, j === 1 ? teal : ink)
          )
        return (
          caption(23, i ? '从全部为轻核素的情形算起' : '相对原子质量近似值') +
          bar +
          t(41, 48, '轻', edge) +
          t(111, 48, '平均', pine) +
          t(321, 48, '重', edge) +
          (i === 0
            ? caption(151, '求重核素的原子数占比', edge, 14)
            : i === 1
              ? dim(41, 113, 111, 113, teal) +
                t(76, 135, '上升 0.5', pine) +
                dim(41, 150, 321, 150, edge) +
                t(181, 175, '每替换一个原子，增加 2', edge)
              : pixelsBar(
                  41,
                  116,
                  280,
                  [
                    [3, ice, '轻核素 75%'],
                    [1, mint, '25%'],
                  ],
                  24
                ) + caption(175, '重核素原子数占比为 0.5 ÷ 2 = 25%', pine, 14))
        )
      },
      [
        [
          '找平均增加量',
          raw`若全是轻核素，平均值就是 $35$。每把一个轻核素原子换成一个重核素原子，该原子的相对质量增加 $2$。实际平均增加了 $0.5$。`,
        ],
        ['求原子数占比', raw`设重核素原子数占比为 $x$，则 $35+2x=35.5$。解得 $x=0.25$，按要求填 $25$。`],
      ],
      192
    )
    workFigure(
      'C04-1_3',
      '氮气共 1.00 mol，两类同核素分子的物质的量分别为 0.49 mol 和 0.09 mol',
      (i) => {
        if (i === 3)
          return (
            caption(24, '各类分子所含中子的物质的量') +
            table(36, 51, 288, [
              ['0.49 × 14', '6.86 mol'],
              ['0.09 × 16', '1.44 mol'],
              ['0.42 × 15', '6.30 mol'],
            ]) +
            band(176, '中子总量为 14.60 mol', true)
          )
        const molecule = (x, a, b) =>
          l(x - 23, 78, x + 23, 78, edge, 4) +
          each(
            [a, b],
            (n, j) =>
              ball(x - 20 + j * 40, 78, 18, n === 14 ? 'jade' : 'iris') +
              label(x - 20 + j * 40, 83, String(n), ink, 14)
          )
        return (
          caption(24, i === 2 ? '每个 ¹⁴N 有 7 个中子，每个 ¹⁵N 有 8 个' : '共 1.00 mol 分子，球内标质量数') +
          rep(i ? 3 : 2, (j) => {
            const x = 65 + j * 115
            return (
              molecule(x, j === 1 ? 15 : 14, j ? 15 : 14) +
              t(x, 125, ['0.49 mol', '0.09 mol', '0.42 mol'][j], edge) +
              (i === 2 ? t(x, 160, ['7 + 7 = 14', '8 + 8 = 16', '7 + 8 = 15'][j], pine) : '')
            )
          }) +
          (i === 0
            ? pad(295, 84, '其余待定', 95) + caption(176, '氮原子的质子数为 7')
            : i === 1
              ? band(176, '还需计入 0.42 mol 的混合核素分子', true)
              : caption(189, '下排为每个分子中的中子数'))
        )
      },
      [
        [
          '找出第三类分子',
          raw`由两种氮核素组成的氮分子还有一类，两种原子各一个。它的物质的量为 $(1.00-0.49-0.09)\ \mathrm{mol}=0.42\ \mathrm{mol}$。`,
        ],
        [
          '按核素数中子',
          raw`每个氮原子的中子数为质量数减 $7$。每个氮分子的中子数要把两个原子分别算出再相加。`,
        ],
        [
          '按分子物质的量加权',
          raw`每一类氮分子的物质的量乘以每个分子的中子数，就得到这一类分子所含中子的物质的量。最后三项相加。`,
        ],
      ],
      206
    )
    workFigure(
      'C04-1_4',
      '二价阳离子有 18 个电子，中子比质子多两个，另一核素少两个中子',
      (i) => {
        if (!i)
          return (
            caption(24, '原来的 X²⁺') +
            particleLine(87, 57, 18, 'azure') +
            t(180, 88, '18 个电子', blue) +
            table(29, 109, 302, [
              ['原核素', '中子比质子多 2 个'],
              ['同元素另一核素', '中子比原核素少 2 个'],
            ])
          )
        if (i === 1)
          return (
            caption(25, 'X²⁺ 的质子比电子多两个') +
            composition(61, 2, 18, '18') +
            composition(95, 0, 20, '18 + 2') +
            composition(129, 1, 22, '20 + 2', 9) +
            band(171, '原核素有 20 个质子、22 个中子')
          )
        return (
          caption(25, '另一核素，质子数不变') +
          composition(70, 0, 20, '20') +
          composition(114, 1, 20, '22 − 2') +
          band(171, '另一核素的质量数为 20 + 20 = 40', true)
        )
      },
      [
        [
          '由电荷找质子数',
          raw`二价阳离子比对应中性原子少两个电子。原核素的质子数为 $18+2=20$，中子数为 $20+2=22$。`,
        ],
        [
          '换核素',
          raw`仍是同一种元素，质子数不变。另一核素的中子数是 $22-2=20$。把质子数与中子数相加得到质量数。`,
        ],
      ],
      191
    )
  }

  {
    function ionSet(names, Z, R, outer, issue = false) {
      const step = 346 / names.length
      return rep(names.length, (j) => {
        const x = 7 + step * (j + 0.5)
        return (
          t(x, 49, names[j], ink, 15) +
          radialCloud(x, 106, Z[j], outer[j], R[j]) +
          t(x, 178, issue ? '电子 ' + outer[j].join('、') : 'Z = ' + Z[j], edge, 13)
        )
      })
    }
    function mainGrid(y, select) {
      const rows = [
        ['Li', 'Be', 'B', 'C', 'N', 'O', 'F'],
        ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'],
      ]
      return (
        rep(7, (j) => {
          const x = 42 + j * 44
          return (
            t(x + 20, y, ['ⅠA', 'ⅡA', 'ⅢA', 'ⅣA', 'ⅤA', 'ⅥA', 'ⅦA'][j], edge, 13) +
            rep(2, (k) => {
              const name = rows[k][j],
                on = select.includes(name),
                top = y + 9 + 38 * k
              return (
                (on ? panel(x, top, 40, 34, 'jade') : cabinet(x, top, 40, 34, ice)) +
                (on ? label(x + 20, top + 23, name, pine, 15) : t(x + 20, top + 23, name, edge, 15))
              )
            })
          )
        }) +
        t(20, y + 31, '二', edge) +
        t(20, y + 69, '三', edge)
      )
    }
    fieldFigure(
      'C04-2',
      '核电荷与电子层',
      raw`$\ce{Na+}$ 与 $\ce{Al^3+}$ 都有 $10$ 个电子。先核对各层的电子数，再看核内质子数。图中圆圈代表电子层，第一幅暂用等大的圆来数电子。`,
      (i) => {
        if (i <= 1)
          return (
            caption(22, i ? '相同电子层结构下，质子数增加' : '先数电子，不表示大小') +
            ionSet(
              ['Na⁺', 'Al³⁺'],
              [11, 13],
              i ? [46, 33] : [42, 42],
              [
                [2, 8],
                [2, 8],
              ],
              i === 0
            ) +
            (i ? band(206, '离子半径　Na⁺ > Al³⁺', true) : caption(207, '两种离子电子层结构相同'))
          )
        if (i === 2)
          return (
            caption(22, '同主族向下，增加电子层') +
            ionSet(
              ['Li', 'Na', 'K'],
              [3, 11, 19],
              [31, 40, 49],
              [
                [2, 1],
                [2, 8, 1],
                [2, 8, 8, 1],
              ]
            ) +
            band(207, '原子半径　Li < Na < K', true)
          )
        return (
          caption(22, '第二、三周期的主族元素') +
          mainGrid(60, ['O', 'S']) +
          arrow(284, 142, 284, 166, teal) +
          cell(240, 188, 212, '同主族，最外层均有 6 个电子', pine, fog, 13)
        )
      },
      [
        ['数电子'],
        [
          '比吸引',
          '核外电子排布相同时，核电荷数较大的离子对这些电子的吸引通常较强，半径较小。图中只表示大小顺序。',
        ],
        [
          '沿主族向下',
          raw`从 $\ce{Li}$ 到 $\ce{K}$，核电荷数增加，但电子层数也增加了。原子半径增大，不能照搬等电子离子的判据。`,
        ],
        [
          '由位置推元素',
          '电子层数给出周期。氧和硫的中性原子最外层都有六个电子，分别位于第二、三周期的第ⅥA族。',
        ],
      ],
      226
    )
    workFigure(
      'C04-2_0',
      '钠、镁、铝是第三周期元素，比较中性原子的半径',
      (i) => {
        if (!i)
          return (
            caption(25, '第三周期的三种中性原子') +
            each(['Na', 'Mg', 'Al'], (name, j) =>
              camera(17 + j * 112, 62, 102, 66, t(68 + j * 112, 102, name, ink, 20))
            ) +
            caption(172, '求半径最大的原子', edge, 14)
          )
        return (
          caption(22, i === 1 ? '先看电子排布，暂用等大的圆' : '同周期，核电荷数增大，原子半径减小') +
          ionSet(
            ['Na', 'Mg', 'Al'],
            [11, 12, 13],
            i === 1 ? [43, 43, 43] : [48, 42, 37],
            [
              [2, 8, 1],
              [2, 8, 2],
              [2, 8, 3],
            ],
            i === 1
          ) +
          (i === 1
            ? caption(205, '三者核电荷数依次为 11、12、13')
            : band(205, '原子半径　Na > Mg > Al', true))
        )
      },
      [
        ['先核对层数', '三者都是第三周期的主族元素，中性原子都有三个电子层。最外层电子数依次为一、二、三。'],
        [
          '再看核电荷',
          raw`从 $\ce{Na}$ 到 $\ce{Al}$，电子层数不变，核对外层电子的吸引总体增强。三者中 $\ce{Na}$ 的原子半径最大。图中只示顺序。`,
        ],
      ],
      222
    )
    workFigure(
      'C04-2_1',
      '氧离子、氟离子、钠离子、镁离子各有 10 个电子，核电荷数依次为 8、9、11、12',
      (i) => {
        const names = ['O²⁻', 'F⁻', 'Na⁺', 'Mg²⁺'],
          z = [8, 9, 11, 12]
        if (!i)
          return (
            caption(25, '每种离子都有 10 个电子') +
            rep(4, (j) => {
              const x = 51 + j * 86
              return (
                t(x, 69, names[j], ink, 16) +
                particleLine(x - 22, 98, 5, 'azure', 11) +
                particleLine(x - 22, 111, 5, 'azure', 11) +
                t(x, 151, 'Z = ' + z[j], edge)
              )
            }) +
            caption(185, '求半径最小的离子')
          )
        return (
          caption(23, i === 1 ? '先核对电子排布，暂用等大的圆' : '比较对相同电子层结构的束缚') +
          ionSet(
            names,
            z,
            i === 1 ? [35, 35, 35, 35] : [39, 36, 32, 29],
            names.map(() => [2, 8])
          ) +
          (i === 1
            ? caption(206, '各离子第一层 2 个电子，第二层 8 个')
            : band(207, '离子半径　O²⁻ > F⁻ > Na⁺ > Mg²⁺', true))
        )
      },
      [
        ['加上比较前提', '四种简单离子的电子层结构相同，才可以直接结合核电荷数判断半径顺序。'],
        [
          '按核电荷排序',
          raw`核电荷数依次增大，对核外电子的吸引逐渐增强。$\ce{Mg^2+}$ 的核电荷数最大，离子半径最小。图中只表示顺序。`,
        ],
      ],
      224
    )
    workFigure(
      'C04-2_2',
      '为非金属性从氯到硫再到磷依次减弱选择合适的酸性证据',
      (i) => {
        if (!i)
          return (
            caption(25, '待支持的非金属性顺序') +
            rep(3, (j) => {
              const x = 64 + j * 116
              return (
                camera(x - 38, 55, 76, 60, t(x, 92, ['Cl', 'S', 'P'][j], ink, 19)) +
                (j < 2 ? t(x + 58, 92, '>', edge, 18) : '')
              )
            }) +
            caption(159, '三种酸应该按什么共同标准选取？', edge, 14)
          )
        return (
          caption(24, '最高价氧化物对应的水化物') +
          each(
            [
              ['Cl', 7, 'HClO₄'],
              ['S', 6, 'H₂SO₄'],
              ['P', 5, 'H₃PO₄'],
            ],
            ([name, n, acid], j) => {
              const y = 58 + 43 * j
              return (
                t(35, y + 6, name, ink, 16) +
                tally(64, y - 8, n, 7, 'ochre', 17, 20) +
                t(224, y + 5, '+' + n, brick, 15) +
                (i === 2 ? pad(295, y + 5, acid, 86, pine) : '')
              )
            }
          ) +
          caption(194, i === 1 ? '方格表示中心元素的最高正价数值' : '低价含氧酸和氢化物不满足这一判据')
        )
      },
      [
        ['限定最高正价', '比较非金属性，可选最高价氧化物对应水化物的酸性。先列出氯、硫、磷各自的最高正价。'],
        [
          '逐一核对',
          raw`应比较 $\ce{HClO4}$、$\ce{H2SO4}$、$\ce{H3PO4}$。$\ce{HClO}$ 中氯为 $+1$ 价，$\ce{H2SO3}$ 中硫为 $+4$ 价，都未达到最高正价。`,
        ],
      ],
      212
    )
    workFigure(
      'C04-2_3',
      '短周期主族元素 X、Y、Z 原子序数递增，X 的二价阴离子和 Y 的一价阳离子均有 10 个电子，Z 与 X 同主族',
      (i) => {
        if (!i)
          return (
            caption(25, '短周期，原子序数 X < Y < Z') +
            rep(2, (j) => {
              const x = 91 + j * 178
              return camera(
                x - 74,
                52,
                148,
                82,
                t(x, 84, j ? 'Y⁺' : 'X²⁻', ink, 18) + particleLine(x - 51, 111, 10, 'azure', 11)
              )
            }) +
            caption(162, '两种离子各有 10 个电子') +
            caption(197, '另一条线索　Z 与 X 同主族', edge, 14)
          )
        if (i === 1)
          return (
            caption(22, '先由离子推算原子序数') +
            mainGrid(56, ['O', 'Na', 'S']) +
            t(93, 173, 'X　10 − 2 = 8', blue) +
            t(267, 173, 'Y　10 + 1 = 11', blue) +
            band(207, 'X 为 O，Y 为 Na，Z 为 S', true)
          )
        if (i === 2)
          return (
            caption(23, '电子层结构相同，再比核电荷') +
            ionSet(
              ['O²⁻', 'Na⁺'],
              [8, 11],
              [46, 35],
              [
                [2, 8],
                [2, 8],
              ]
            ) +
            band(207, '离子半径　O²⁻ > Na⁺', true)
          )
        return (
          caption(25, 'SO₃ 与过量 NaOH 溶液反应') +
          pad(61, 68, 'SO₃', 80) +
          t(122, 68, '+', ink, 15) +
          pad(209, 68, '2OH⁻', 116) +
          arrow(145, 87, 145, 122, teal) +
          pad(65, 152, 'SO₄²⁻', 87, pine) +
          t(132, 152, '+', ink, 15) +
          pad(214, 152, 'H₂O', 96, pine) +
          t(300, 110, '碱过量', blue) +
          band(205, '两边电荷均为 −2，原子逐种守恒', true)
        )
      },
      [
        [
          '用电荷定位',
          raw`$\ce{X^2-}$ 比原子多两个电子，$\ce{Y+}$ 比原子少一个电子。氧的同主族短周期元素中，排在钠之后的是硫。`,
        ],
        [
          '比较半径',
          raw`$\ce{O^2-}$ 与 $\ce{Na+}$ 都有十个电子。氧离子核电荷数较小，半径较大。图中只表示顺序。`,
        ],
        [
          '题设是碱过量',
          raw`硫的最高价氧化物为 $\ce{SO3}$，过量强碱使它生成正盐。净离子方程式为 $\ce{SO3 + 2OH- -> SO4^2- + H2O}$。`,
        ],
      ],
      224
    )
    workFigure(
      'C04-2_4',
      '第三周期三种主族元素序号连续递增，前两种的最高价氧化物分别为 X₂O、YO',
      (i) => {
        if (!i)
          return (
            caption(25, '第三周期，原子序数连续递增') +
            rep(3, (j) => {
              const x = 65 + j * 115
              return (
                t(x, 69, ['X', 'Y', 'Z'][j], ink, 17) +
                camera(x - 43, 87, 86, 44, t(x, 115, ['X₂O', 'YO', '？'][j], ink, 15)) +
                (j < 2 ? arrowGap(x + 34, 63, 47) : '')
              )
            }) +
            caption(169, '下排为最高价氧化物', edge, 14)
          )
        if (i === 1)
          return (
            caption(24, '按氧为 −2 价求最高正价') +
            mainGrid(59, ['Na', 'Mg', 'Al']) +
            caption(171, 'X 为 Na，Y 为 Mg，相邻的 Z 为 Al', pine, 14) +
            caption(199, '最高正价依次为 +1、+2、+3')
          )
        return (
          caption(23, '新制 Al(OH)₃ 白色沉淀，分成两份') +
          sedimentTube(180, 131, 'water', white, 43, 89) +
          rep(2, (j) => {
            const x = j ? 302 : 58
            return (
              tube(x, 131, 'water', 89, 43, 0.66) +
              arrow(j ? 209 : 151, 86, j ? 268 : 92, 86, teal) +
              t(x, 164, j ? '过量强碱' : '过量强酸', edge)
            )
          }) +
          caption(200, '两份白色沉淀都能溶解', pine, 14)
        )
      },
      [
        [
          '从氧化物解出元素',
          raw`$\ce{X2O}$ 中 $\ce{X}$ 为 $+1$ 价，$\ce{YO}$ 中 $\ce{Y}$ 为 $+2$ 价。结合第三周期和原子序数连续，三者依次是钠、镁、铝。`,
        ],
        [
          '推断氢氧化物性质',
          raw`$\ce{Al(OH)3}$ 是两性氢氧化物，能与强酸、强碱反应。这三种元素中，钠的原子半径最大、金属性最强。`,
        ],
      ],
      217
    )
  }

  // A single drawn bond represents a shared electron pair. Brackets delimit
  // one polyatomic ion. They do not turn each neighboring ion into a molecule.
  function ionicBrackets(x, y, w, h, q) {
    return (
      p(`M${x + 8} ${y}H${x}V${y + h}H${x + 8}`, edge, 2) +
      p(`M${x + w - 8} ${y}H${x + w}V${y + h}H${x + w - 8}`, edge, 2) +
      t(x + w + 3, y + 4, q, blue, 16, 'start')
    )
  }
  function atomSymbol(x, y, name, col, rad = 16) {
    return ball(x, y, rad, col) + label(x, y + 5, name, ink, 14)
  }
  function hydroxide(x, y, peroxide = false) {
    return (
      ionicBrackets(x - 47, y - 25, 94, 50, peroxide ? '2−' : '−') +
      l(x - 16, y, x + 16, y, brick, 3) +
      atomSymbol(x - 23, y, 'O', 'rose') +
      atomSymbol(x + 23, y, peroxide ? 'O' : 'H', peroxide ? 'rose' : pearl, peroxide ? 16 : 12)
    )
  }
  function waterSticks(x, y, mark = false, k = 1, a = 0) {
    // Rotate the bond geometry, keeping the molecule labels upright.
    const h1 = islandInk.xy(0, 0, 38, a),
      h2 = islandInk.xy(0, 0, 38, a + 104.5)
    return g(
      x,
      y,
      l(0, 0, ...h1, edge, 2.6) +
        l(0, 0, ...h2, mark ? brick : edge, mark ? 4 : 2.6) +
        atomSymbol(0, 0, 'O', 'rose') +
        atomSymbol(...h1, 'H', pearl, 12) +
        atomSymbol(...h2, 'H', pearl, 12),
      0,
      k
    )
  }
  {
    function waterPair(x, y, apart, k = 1) {
      return g(
        x,
        y,
        (apart ? '' : dash(53, 0, 85, 0, teal, 2, '4 3')) +
          waterSticks(0, 0) +
          (apart ? waterSticks(142, 34, false, 1, -59) : waterSticks(104, 0)),
        0,
        k
      )
    }
    function ionicSample(x, y, m = 'Na⁺') {
      return atomSymbol(x - 74, y, m, 'ochre', 23) + hydroxide(x + 20, y)
    }
    function options(i) {
      if (i === 1)
        return (
          caption(24, '分清离子晶体和分子') +
          table(23, 40, 314, [
            ['NaCl 晶体', 'Na⁺ 和 Cl⁻'],
            ['NaOH 晶体', 'Na⁺ 和 OH⁻'],
            ['HCl 分子', 'H 与 Cl 形成共价键'],
            ['O₂ 分子', 'O 之间形成共价键'],
          ]) +
          caption(181, '多原子离子还要再看内部')
        )
      if (i === 2)
        return (
          caption(23, 'NaOH 晶体中的两种作用') +
          ionicSample(183, 87) +
          t(103, 148, '离子间', edge) +
          t(231, 148, 'OH⁻ 内', edge) +
          p('M103 126V115H135V97', blue, 1.6) +
          p('M231 126V116H203V94', brick, 1.6) +
          pad(103, 183, '离子键', 115, blue) +
          pad(231, 183, '共价键', 115, brick)
        )
      return (
        caption(25, '从四种物质中判断') +
        each(['HCl', 'NaOH', 'O₂', 'NaCl'], (s, j) => {
          const x = 88 + (j % 2) * 184,
            y = 72 + Math.floor(j / 2) * 72
          return camera(x - 73, y - 25, 146, 50, t(x, y + 6, s, ink, 18))
        })
      )
    }
    fieldFigure(
      'C04-3',
      '对比粒子与粒子间的作用',
      '氯化钠熔化，晶格被破坏，离子可以自由移动。阴阳离子间仍有静电作用。图中只示意局部排列。',
      (i) => {
        if (!i)
          return (
            caption(23, 'NaCl 的组成粒子没有改变') +
            microSalt(82, 90, false, 1.38) +
            arrow(155, 88, 201, 88, teal) +
            microSalt(271, 90, true, 1.38) +
            t(80, 164, '晶体', edge) +
            t(271, 164, '熔融状态', edge) +
            caption(192, '带正、负号的小球分别表示钠离子和氯离子')
          )
        if (i === 1)
          return (
            caption(23, '水分子之间和分子内部') +
            waterPair(115, 86, false) +
            t(186, 53, '氢键', pine) +
            p('M185 60V77', teal, 2) +
            t(265, 151, '共价键', brick) +
            p('M265 133V109H240V95', brick, 1.7) +
            caption(191, '冰熔化时部分氢键被破坏，O—H 键仍保留')
          )
        return (
          caption(23, 'KOH 晶体的两种组成离子') +
          ionicSample(186, 97, 'K⁺') +
          t(108, 156, 'K⁺', edge) +
          t(201, 156, 'OH⁻', edge) +
          caption(194, '阴阳离子间有离子键，OH⁻ 内部有共价键')
        )
      },
      [
        ['看离子晶体'],
        [
          '看分子',
          raw`冰熔化时，水分子之间的氢键网络发生变化，分子内的 $\ce{O-H}$ 共价键仍在。虚线只标出一个氢键。`,
        ],
        [
          '看多原子离子',
          raw`氢氧化钾由 $\ce{K+}$ 和 $\ce{OH-}$ 构成。还要看氢氧根内部，氧与氢通过共用电子对形成共价键。`,
        ],
      ],
      212
    )
    workFigure(
      'C04-3_0',
      '在氯化氢、氢氧化钠、氧气和氯化钠中判断所含化学键',
      options,
      [
        [
          '先看组成粒子',
          raw`$\ce{HCl}$ 和 $\ce{O2}$ 由分子组成。两种钠的化合物由离子组成，阴、阳离子之间存在离子键。`,
        ],
        [
          '再看离子内部',
          raw`$\ce{NaCl}$ 的两种离子都是单原子离子。$\ce{NaOH}$ 含有多原子离子 $\ce{OH-}$，离子内部又有 $\ce{O-H}$ 共价键。`,
        ],
      ],
      205
    )
    workFigure(
      'C04-3_1',
      '纯水沸腾，由液态水变为水蒸气',
      (i) => {
        if (!i)
          return (
            caption(24, '液态水变成水蒸气') +
            vessel(86, 149, 104, 88, 0.68, 'water', bubbles(22, 79, 6, sea, 8) + bubbles(65, 76, 5, sea, 9)) +
            desk(149, 22, 150) +
            arrow(153, 102, 203, 102, teal) +
            t(269, 98, '水蒸气', edge, 16) +
            caption(187, '汽化时主要克服哪一种作用？')
          )
        return (
          caption(23, i === 1 ? '液态水中相邻的两个分子' : '汽化后仍是水分子') +
          waterPair(i === 1 ? 116 : 99, 85, i === 2) +
          (i === 1 ? t(186, 53, '氢键', pine) + p('M185 59V77', teal, 2) : t(56, 159, 'O—H 键仍在', brick)) +
          caption(192, i === 1 ? '虚线表示分子之间的氢键' : '汽化主要克服分子间作用力', pine, 14)
        )
      },
      [
        [
          '追踪同一个分子',
          raw`水分子内部靠两条 $\ce{O-H}$ 共价键把氢、氧原子连在一起。相邻分子之间还可能形成氢键。`,
        ],
        ['辨别改变的位置', '汽化主要克服分子间的作用力，包括氢键。不能把水沸腾当作水分解。'],
      ],
      210
    )
    workFigure(
      'C04-3_2',
      '0.20 mol 氯化铵晶体，每个单键对应一对共用电子',
      (i) => {
        if (!i)
          return (
            caption(24, '求参与 N—H 键的共用电子的物质的量') +
            saltsPan(95, 127, white) +
            desk(127, 29, 161) +
            t(235, 92, 'NH₄Cl 晶体', edge, 17) +
            t(235, 122, '0.20 mol', edge, 16) +
            caption(180, '一个单键对应一对共用电子')
          )
        if (i === 2)
          return (
            caption(25, '每个铵根内有四对成键电子') +
            rep(4, (j) => {
              const x = 55 + j * 83
              return cabinet(x - 32, 54, 64, 69) + eGroup(x - 12, 79, 2, 24, 10) + t(x, 111, '一对', edge, 13)
            }) +
            band(173, '0.20 mol × 4 × 2 = 1.60 mol', true)
          )
        return (
          caption(24, '氯化铵中要数的是 NH₄⁺ 内的单键') +
          ionicBrackets(35, 42, 120, 123, '+') +
          rep(4, (j) => {
            const a = ((j + 0.5) * Math.PI) / 2,
              x = 95 + 46 * Math.cos(a),
              y = 103 + 46 * Math.sin(a)
            return l(95, 103, x, y, edge, 2.6) + atomSymbol(x, y, 'H', pearl, 12)
          }) +
          atomSymbol(95, 103, 'N', 'azure') +
          atomSymbol(251, 91, 'Cl⁻', 'jade', 23) +
          t(251, 140, '不计入共用电子', edge, 13) +
          caption(193, '只示键的连接，不表示空间构型')
        )
      },
      [
        [
          '数共价键',
          raw`每个 $\ce{NH4+}$ 有四个 $\ce{N-H}$ 键。$\ce{NH4+}$ 和 $\ce{Cl-}$ 之间是离子键，不能再添一对共用电子。`,
        ],
        [
          '由电子对数到电子数',
          raw`$0.20\ \mathrm{mol}$ 氯化铵含 $0.20\ \mathrm{mol}$ 铵根。每个铵根的四个单键共用八个电子。`,
        ],
      ],
      213
    )
    workFigure(
      'C04-3_3',
      '氧化钠与过氧化钠合计含 0.60 mol 钠离子和 0.50 mol 氧原子，过氧根中有一条氧氧单键',
      (i) => {
        if (!i)
          return (
            caption(23, '比较两种物质中的阴离子') +
            atomSymbol(88, 78, 'O²⁻', 'rose', 23) +
            hydroxide(251, 78, true) +
            t(88, 133, 'Na₂O', edge, 15) +
            t(251, 133, 'Na₂O₂', edge, 15) +
            band(175, 'Na⁺ 共 0.60 mol，氧原子共 0.50 mol')
          )
        if (i === 1)
          return (
            caption(24, '每个化学式单位均有 2 个 Na⁺') +
            rep(3, (j) => {
              const x = 66 + j * 114
              return (
                cabinet(x - 49, 45, 98, 66) +
                atomSymbol(x - 21, 76, 'Na⁺', 'ochre', 19) +
                atomSymbol(x + 21, 76, 'Na⁺', 'ochre', 19)
              )
            }) +
            caption(139, '每个球表示 0.10 mol 钠离子') +
            band(175, '两种物质共 0.60 mol ÷ 2 = 0.30 mol', true)
          )
        return (
          caption(24, '先假设全部是氧化钠') +
          t(50, 66, '假设', edge) +
          pixelsBar(90, 46, 144, [[3, ice, '0.30']], 27) +
          t(50, 111, '实际', edge) +
          pixelsBar(
            90,
            91,
            240,
            [
              [3, ice, '0.30'],
              [2, mint, '多 0.20'],
            ],
            27
          ) +
          caption(149, '上图为氧原子的物质的量，单位 mol') +
          band(186, '多出的氧原子与 O—O 单键一一对应', true)
        )
      },
      [
        [
          '先用钠离子数化学式单位',
          raw`两种物质每个化学式单位都含两个 $\ce{Na+}$。无论比例如何，两种物质的总量都等于钠离子物质的量的一半。`,
        ],
        [
          '把多出的氧换算成键',
          raw`若全是 $\ce{Na2O}$，只有 $0.30\ \mathrm{mol}$ 氧原子。每把一份 $\ce{Na2O}$ 换成 $\ce{Na2O2}$，就多一个氧原子和一个氧氧单键。因此有 $0.50-0.30=0.20\ \mathrm{mol}$ 氧氧单键。`,
        ],
      ],
      204
    )
    workFigure(
      'C04-3_4',
      '在干冰升华、食盐熔化、氢氧化合、固体氢氧化钠与稀盐酸中和四个过程中辨别化学键的变化',
      (i) => {
        if (!i)
          return (
            caption(23, '逐一检查四个过程') +
            each(
              ['干冰升华', '氯化钠晶体熔化', '氢气与氧气化合成水', '固体 NaOH 溶于足量稀盐酸并发生中和'],
              (s, j) => pad(180, 62 + 33 * j, s, 316)
            )
          )
        if (i === 1)
          return (
            caption(23, '比较两个条件是否同时成立') +
            t(188, 55, '破坏离子晶格', edge, 13) +
            t(296, 55, '形成共价键', edge, 13) +
            each(
              [
                ['干冰升华', 0, 0],
                ['NaCl 熔化', 1, 0],
                ['氢氧化合', 0, 1],
                ['NaOH 中和', 1, 1],
              ],
              ([s, a, b], j) => {
                const y = 82 + j * 29
                return (
                  chip(13, y - 18, 334, 25, j === 3 ? fog : ice) +
                  t(70, y, s, edge) +
                  t(188, y, a ? '有' : '无', a ? pine : gray) +
                  t(296, y, b ? '有' : '无', b ? pine : gray)
                )
              }
            )
          )
        return (
          caption(23, '固体 NaOH 溶于酸，晶格中的离子分开') +
          hydroxide(79, 94) +
          t(161, 99, '+', edge, 16) +
          atomSymbol(189, 94, 'H⁺', pearl, 16) +
          arrow(211, 94, 249, 94, teal) +
          waterSticks(290, 84, true) +
          t(244, 154, '新键', brick) +
          p('M244 136V109H278', brick, 1.4) +
          band(193, 'OH⁻ + H⁺ → H₂O', true)
        )
      },
      [
        [
          '分别判断',
          '干冰升华主要克服分子间作用力。氯化钠熔化破坏离子晶格，却没有形成共价键。氢氧化合形成共价键，但反应物中没有离子晶格。',
        ],
        [
          '追踪中和时的新键',
          raw`固体氢氧化钠溶于酸时，离子晶格被破坏。用 $\ce{H+}$ 简写溶液中的水合氢离子，$\ce{OH-}$ 接受质子形成新的 $\ce{O-H}$ 键。`,
        ],
      ],
      212
    )
  }

  // C05 · A color change is a record. Identify the reacting species before
  // inferring a mechanism. These scenes show observations, not apparatus plans.
  function recordRow(x, y, w, labels, values, focus = -1) {
    return each(labels, (s, j) => {
      const at = y + j * 29
      return (
        pad(x + w / 2, at, s, w, j === focus ? pine : edge) + t(x + w + 9, at, values[j], edge, 14, 'start')
      )
    })
  }
  {
    const fuchsin = '#e14b8a'
    function changes(k) {
      const n = k === 0 ? 3 : 2
      const obs = [
        ['品红溶液', '褪色', '加热复色'],
        ['酸性高锰酸钾', '紫色褪去'],
        ['紫色石蕊溶液', '变红'],
      ][k]
      const cols = [
        [fuchsin, 'water', fuchsin],
        ['perm', 'water'],
        ['litmus', '#e76971'],
      ][k]
      return (
        caption(
          23,
          ['记录一　同一份品红前后的颜色', '记录二　两种元素的化合价都改变', '记录三　观察酸碱指示剂'][k]
        ) +
        rep(n, (j) => {
          const x = n === 3 ? 61 + 119 * j : 81 + 198 * j
          return (
            tube(x, 125, cols[j], 84, 39, 0.69) +
            t(x, 153, obs[j], edge) +
            (j < n - 1
              ? arrow(x + 28, 94, x + (n === 3 ? 87 : 161), 94, teal) +
                t(x + (n === 3 ? 56 : 94), 76, j ? '加热' : 'SO₂', brick)
              : '')
          )
        }) +
        (k === 1
          ? caption(190, 'S 由 +4 升至 +6，Mn 由 +7 降至 +2', pine, 14)
          : caption(
              190,
              k === 0 ? '与某些色素结合，生成不稳定的无色物质' : '水溶液呈酸性，S 仍为 +4 价',
              pine,
              14
            ))
      )
    }
    fieldFigure(
      'C05-1',
      '用试剂和产物解释颜色变化',
      raw`$\ce{SO2}$ 使品红溶液褪色，形成的无色物质不稳定。这份记录中，加热后红色又出现了。`,
      changes,
      [
        ['品红'],
        [
          '酸性高锰酸钾',
          raw`$\ce{MnO4-}$ 被还原，$\ce{SO2}$ 中的硫被氧化为 $+6$ 价。褪色现象在这里体现二氧化硫的还原性。`,
        ],
        ['石蕊', raw`$\ce{SO2}$ 的水溶液显酸性，能使紫色石蕊溶液变红。此处显色不需要硫元素变价。`],
      ],
      209
    )
    workFigure(
      'C05-1_0',
      '比较二氧化硫与石蕊、品红、酸性高锰酸钾、氢氧化钠反应的四条记录',
      (i) => {
        if (!i)
          return (
            caption(24, '同一种气体，四组记录') +
            recordRow(
              16,
              61,
              134,
              ['紫色石蕊', '品红', '酸性高锰酸钾', '足量 NaOH'],
              ['变红', '褪色，加热后复色', '紫色褪去', '生成 Na₂SO₃']
            )
          )
        if (i === 1)
          return (
            caption(24, '还原剂在反应中失电子') +
            pad(61, 84, 'SO₂', 92) +
            arrow(118, 79, 237, 79, teal) +
            eGroup(169, 56, 2, 21) +
            pad(296, 84, 'SO₄²⁻', 93, pine) +
            t(61, 124, '硫为 +4 价', edge) +
            t(296, 124, '硫为 +6 价', pine) +
            caption(169, '查哪一组反应能使硫升价')
          )
        return changes(1)
      },
      [
        [
          '确定所需证据',
          raw`要体现 $\ce{SO2}$ 的还原性，应有证据支持硫元素被氧化。硫从 $+4$ 价升至 $+6$ 价时，每个硫原子失去两个电子。`,
        ],
        [
          '核对具体试剂',
          '酸性高锰酸钾褪色源于高锰酸根被还原。品红复色对应可逆漂白，另外两组主要是酸碱作用。',
        ],
      ],
      209
    )
    workFigure(
      'C05-1_1',
      '0.12 mol 二氧化硫有 80% 被氧化，生成的三氧化硫全部用于制硫酸',
      (i) => {
        if (!i)
          return (
            caption(24, '按两步记录核算生成的硫酸') +
            rep(3, (j) => {
              const x = 62 + 118 * j
              return (
                pad(x, 93, ['SO₂', 'SO₃', 'H₂SO₄'][j], 81) +
                (j === 0 ? t(x, 132, '0.12 mol', edge) : '') +
                (j < 2 ? arrow(x + 46, 89, x + 72, 89, teal) + t(x + 59, 63, j ? '全部' : '80%', pine) : '')
              )
            })
          )
        if (i === 1)
          return (
            caption(23, '先扣除没有转化的 SO₂') +
            pixelsBar(
              28,
              67,
              304,
              [
                [80, mint, '转化 80%'],
                [20, line, '20%'],
              ],
              34
            ) +
            dim(28, 49, 332, 49, edge) +
            t(180, 43, '0.12 mol', edge) +
            dim(28, 117, 271.2, 117, pine) +
            t(149, 145, '转化 0.096 mol', pine) +
            caption(175, '生成的 SO₃ 会进入下一步')
          )
        return (
          caption(23, '只数转化部分的硫原子') +
          rep(3, (j) => {
            const x = 63 + j * 117
            return (
              t(x, 60, ['SO₂', 'SO₃', 'H₂SO₄'][j], edge, 15) +
              atomSymbol(x, 98, 'S', 'ochre') +
              t(x, 149, '0.096 mol', pine) +
              (j < 2 ? arrow(x + 25, 99, x + 87, 99, teal) : '')
            )
          }) +
          caption(184, '每个化学式中恰有一个 S')
        )
      },
      [
        [
          '先用转化率',
          raw`参加反应的二氧化硫为 $0.12\times80\%=0.096\ \mathrm{mol}$。未转化的部分不进入这次计算。`,
        ],
        [
          '由硫守恒找对应关系',
          raw`转化的 $\ce{SO2}$、生成的 $\ce{SO3}$ 与最终制得的 $\ce{H2SO4}$ 按 $1:1:1$ 对应，故得到 $0.096\ \mathrm{mol}$ 硫酸。`,
        ],
      ],
      201
    )
    workFigure(
      'C05-1_2',
      '烟气中的二氧化硫最终形成 68 kg 无水硫酸钙，求氧化亚硫酸钙时的耗氧量',
      (i) => {
        if (!i)
          return (
            caption(24, '烟气脱硫记录') +
            each(['SO₂', 'CaSO₃', 'CaSO₄'], (s, j) => {
              const x = 57 + 123 * j
              return (
                pad(x, 75, s, 85) +
                (j < 2
                  ? arrow(x + 46, 71, x + 76, 71, teal) + t(x + 60, 52, j ? '氧化' : '吸收', edge, 13)
                  : '')
              )
            }) +
            table(42, 109, 276, [
              ['无水 CaSO₄', '68 kg'],
              ['M(CaSO₄)', '136 g/mol'],
              ['M(O₂)', '32 g/mol'],
            ])
          )
        if (i === 1)
          return (
            caption(24, '每份 CaSO₃ 多一个氧原子') +
            t(76, 67, 'CaSO₃', edge) +
            t(76, 123, 'CaSO₃', edge) +
            pair(177, 93, 'rose', 13) +
            arrow(196, 84, 236, 62, teal) +
            arrow(196, 102, 236, 124, teal) +
            t(278, 67, 'CaSO₄', pine) +
            t(278, 127, 'CaSO₄', pine) +
            t(177, 146, 'O₂', brick) +
            band(181, '2CaSO₃ + O₂ → 2CaSO₄', true)
          )
        return (
          caption(24, '从产物反推氧气') +
          t(55, 66, 'CaSO₄', edge) +
          pixelsBar(101, 47, 225, [[1, ice, '500 mol']], 26) +
          t(55, 114, 'O₂', edge) +
          pixelsBar(101, 95, 112.5, [[1, fog, '250 mol']], 26) +
          band(171, '250 mol × 32 g/mol = 8 000 g = 8 kg', true)
        )
      },
      [
        [
          '找氧化一步的系数',
          raw`从 $\ce{CaSO3}$ 到 $\ce{CaSO4}$，每个化学式单位多一个氧原子。因此每生成两摩尔硫酸钙，需要一摩尔氧气。`,
        ],
        [
          '先按量，再按质量',
          raw`无水硫酸钙有 $68000/136=500\ \mathrm{mol}$。先按系数折算出 $250\ \mathrm{mol}$ 氧气，再乘氧气的摩尔质量。`,
        ],
      ],
      206
    )
    workFigure(
      'C05-1_3',
      '亚硫酸钠样品先加过量稀硝酸、再加氯化钡，出现白色沉淀',
      (i) => {
        if (!i)
          return (
            caption(25, '待判断原样中是否已有硫酸根') +
            sampleBottle(57, 140, 'water', 0.97) +
            t(57, 173, '原样', edge) +
            arrow(110, 98, 240, 98, teal) +
            t(175, 67, '① 稀硝酸', edge) +
            t(175, 138, '② BaCl₂', edge) +
            sedimentTube(291, 140, 'water', true, 43, 88) +
            t(291, 173, '白色沉淀', edge)
          )
        if (i === 1)
          return (
            caption(23, '检验过程中可能新生成待检离子') +
            pad(72, 65, '原有 SO₄²⁻', 113) +
            pad(72, 155, '原有 SO₃²⁻', 113) +
            arrow(134, 59, 227, 59, teal) +
            arrow(134, 150, 227, 71, teal) +
            t(194, 145, '稀硝酸', brick, 13) +
            pad(285, 65, 'SO₄²⁻', 100, pine) +
            t(285, 114, '再加 BaCl₂', edge) +
            t(285, 153, '白色沉淀', edge) +
            caption(195, '两条来源都可能得到白色沉淀', brick)
          )
        if (i === 2)
          return (
            caption(23, '另取样品，改用过量稀盐酸') +
            tube(68, 144, 'water', 92, 45, 0.71, bubbles(0, -15, 6, sea, 7)) +
            t(68, 176, 'SO₂ 逸出', edge) +
            pad(232, 85, 'SO₃²⁻ + 2H⁺ → SO₂↑ + H₂O', 222, pine) +
            t(232, 130, '不引入新的硫酸根', edge) +
            t(232, 174, '通风橱内，碱液吸收尾气', edge, 13)
          )
        return (
          caption(23, '放气结束后加 BaCl₂ 溶液') +
          rep(2, (j) => {
            const x = 92 + j * 176
            return (
              sedimentTube(x, 125, 'water', !j, 43, 80) +
              t(x, 155, j ? '无白色沉淀' : '白色沉淀', edge) +
              t(x, 188, j ? '未检出硫酸根' : '检出硫酸根', j ? gray : pine)
            )
          })
        )
      },
      [
        [
          '找假阳性原因',
          raw`稀硝酸可能氧化原样中的 $\ce{SO3^2-}$。检验后出现白色沉淀，不能证明 $\ce{SO4^2-}$ 原来就存在。`,
        ],
        [
          '避免氧化干扰',
          raw`用过量稀盐酸除去亚硫酸根，$\ce{SO3^2- + 2H+ -> SO2 ^ + H2O}$。题设要求在通风橱内操作，尾气用碱液吸收。`,
        ],
        [
          '再检验硫酸根',
          raw`若出现白色沉淀，可由 $\ce{Ba^2+ + SO4^2- -> BaSO4 v}$ 判断原样含有硫酸根。若无沉淀，只说在该条件下未检出。`,
        ],
      ],
      213
    )
    workFigure(
      'C05-1_4',
      '烟气中只考虑二氧化硫、二氧化碳和氮气，直接通入澄清石灰水出现浑浊',
      (i) => {
        if (!i)
          return (
            caption(25, '直接检验的记录') +
            camera(19, 58, 120, 85, t(79, 91, '烟气', edge) + t(79, 121, 'SO₂、CO₂、N₂', ink, 13)) +
            arrow(152, 103, 214, 103, teal) +
            vessel(281, 152, 96, 99, 0.76, '#eff3ef', sediment(6, 95, 84, 27, white, '#acb4ae'), false) +
            t(281, 182, '石灰水浑浊', edge)
          )
        if (i === 1)
          return (
            caption(25, '少量酸性气体都能使石灰水浑浊') +
            rep(2, (j) => {
              const x = 90 + 180 * j
              return (
                t(x, 54, j ? '少量 CO₂' : '少量 SO₂', edge) +
                sedimentTube(x, 146, 'water', true, 43, 78) +
                t(x, 180, j ? 'CaCO₃' : 'CaSO₃', ink, 15)
              )
            }) +
            split(180, 39, 143)
          )
        return (
          caption(23, '先排除干扰，再解释石灰水的现象') +
          rep(i === 2 ? 2 : 3, (j) => {
            const x = 62 + 118 * j
            return (
              t(x, 54, ['除 SO₂', '查残留', '查 CO₂'][j], edge) +
              sedimentTube(x, 132, ['perm', fuchsin, 'water'][j], j === 2, 34, 67) +
              (j < 1 || (j === 1 && i === 3) ? arrow(x + 27, 101, x + 85, 101, teal) : '') +
              t(x, 160, ['酸性 KMnO₄', '品红', '石灰水'][j], edge, 13) +
              t(x, 188, ['试剂足量', '不褪色', '出现浑浊'][j], pine, 13)
            )
          })
        )
      },
      [
        [
          '判断现象是否唯一',
          raw`$\ce{SO2}$ 和 $\ce{CO2}$ 都可能使澄清石灰水出现浑浊。直接通气后的记录不足以证明有 $\ce{CO2}$。`,
        ],
        [
          '先除去再验证',
          raw`足量酸性高锰酸钾溶液氧化吸收 $\ce{SO2}$。后续品红不褪色，说明没有检出剩余的二氧化硫。图示为各步观察记录。`,
        ],
        [
          '最后查二氧化碳',
          raw`题设忽略液滴夹带。排除 $\ce{SO2}$ 干扰后，石灰水出现浑浊才能支持气体中含 $\ce{CO2}$ 的判断。`,
        ],
      ],
      207
    )
  }

  // Compare a gas where it formed with the same sample after exposure to air.
  function viewingCell(x, y, col = 'clear', w = 110, h = 80) {
    const tintColor = col === 'brown' ? '#ad502d' : col === 'clear' ? '#f1fcfb' : col
    return camera(
      x - w / 2,
      y - h / 2,
      w,
      h,
      chip(x - w / 2 + 9, y - h / 2 + 9, w - 18, h - 18, tintColor, 3) +
        tint(
          0.52,
          r(x - w / 2 + 14, y - h / 2 + 14, 4, h * 0.31, white) +
            r(x - w / 2 + 14, y + h * 0.11, 4, h * 0.14, white)
        ) +
        rep(4, (j) => r(x + w / 2 - 18, y - h / 2 + 17 + 12 * j, 8, 1.5, col === 'brown' ? ivory : steel[2])),
      seaGlass
    )
  }
  {
    function colorPanel(mode) {
      return (
        caption(23, !mode ? '气体由无色变为红棕色' : '2NO + O₂ → 2NO₂') +
        viewingCell(72, 99) +
        viewingCell(288, 99, 'brown') +
        arrow(136, 98, 224, 98, teal) +
        t(180, 78, '遇 O₂', edge) +
        t(72, 167, mode ? 'NO' : '无色气体', edge, 16) +
        t(288, 167, mode ? 'NO₂' : '红棕色气体', brick, 16) +
        caption(207, '氮元素由 +2 价升至 +4 价')
      )
    }
    fieldFigure(
      'C05-2',
      '追踪同一批氮原子',
      raw`只考虑铜与稀硝酸反应，含氮的还原产物只有 $\ce{NO}$。把耗用的硝酸分成进入气体和留在硝酸盐中的两部分。`,
      (i) => {
        if (!i)
          return (
            caption(24, '3 mol 铜生成 3 mol 硝酸铜和 2 mol NO') +
            rep(8, (j) => atomSymbol(59 + 35 * j, 66, 'N', j < 6 ? 'jade' : 'azure', 13)) +
            dim(45, 91, 247, 91, pine) +
            dim(254, 91, 319, 91, blue) +
            t(146, 125, '6 mol N 留在硝酸盐', pine) +
            t(289, 125, '2 mol N', blue) +
            t(146, 159, '氮仍是 +5 价', edge) +
            t(289, 159, '进入 NO', blue) +
            band(201, '两部分合计消耗 8 mol HNO₃', true)
          )
        if (i === 1)
          return (
            caption(23, '只比较每个氮原子的电子得失') +
            rep(2, (j) => {
              const y = 75 + j * 67
              return (
                pad(60, y, 'N　+5', 81) +
                arrow(116, y - 5, 231, y - 5, teal) +
                eGroup(174 - (j ? 0 : 23), y - 24, j ? 1 : 3, 23, 8) +
                pad(291, y, j ? 'NO₂　+4' : 'NO　+2', 105, pine)
              )
            }) +
            caption(200, '生成 NO 得 3 个电子，生成 NO₂ 得 1 个')
          )
        return colorPanel(true)
      },
      [
        ['氮的去向'],
        ['电子数', raw`降价数给出每个变价氮原子所得到的电子数。硝酸盐中氮的化合价没有变，不计入得电子总数。`],
        [
          '气体后续变化',
          raw`$\ce{NO}$ 可被氧气氧化成红棕色 $\ce{NO2}$。若气体已接触空气，仅靠观察到的颜色不能确定原来的还原产物。`,
        ],
      ],
      224
    )
    workFigure(
      'C05-2_0',
      '无色气体遇氧气后变为红棕色，氮元素由正二价升至正四价',
      (i) => {
        if (i === 1)
          return (
            caption(25, '先由氮的起始价态筛选') +
            table(
              54,
              52,
              252,
              [
                ['N₂', '0'],
                ['NH₃', '−3'],
                ['NO', '+2'],
                ['NO₂', '+4'],
              ],
              2
            ) +
            caption(192, '氧化物中氧按 −2 价计')
          )
        return colorPanel(i)
      },
      [
        [
          '算初始价态',
          raw`原气体中氮为 $+2$ 价。氮气是单质，氮为零价。氨中氮为 $-3$ 价。两种氮氧化物还需结合氧的个数判断。`,
        ],
        [
          '与颜色相互核对',
          raw`$\ce{NO}$ 为无色气体。$\ce{2NO + O2 -> 2NO2}$，产物呈红棕色，氮的化合价也符合题意。`,
        ],
      ],
      224
    )
    workFigure(
      'C05-2_1',
      '0.30 mol 铜与稀硝酸反应成为二价铜离子，还原产物仅为一氧化氮',
      (i) => {
        if (!i)
          return (
            caption(24, '铜的去向与含氮的还原产物') +
            ingot(64, 117, copper, 0.76) +
            t(64, 158, 'Cu　0.30 mol', edge) +
            arrow(121, 95, 178, 95, teal) +
            t(150, 69, '稀硝酸', edge) +
            tube(220, 130, 'cu', 84, 42, 0.74) +
            t(220, 158, 'Cu²⁺', blue) +
            viewingCell(302, 88, 'clear', 83, 76) +
            t(302, 158, 'NO', edge)
          )
        return (
          caption(24, '每个球代表 0.10 mol 电子') +
          rep(3, (j) => {
            const x = 65 + 82 * j
            return (
              t(x + 31, 59, 'Cu → Cu²⁺', edge, 13) +
              cabinet(x - 6, 71, 73, 33, warm) +
              eGroup(x + 10, 87, 2, 38, 10)
            )
          }) +
          (i === 1
            ? band(153, '0.30 mol 铜失去 0.60 mol 电子', true)
            : rep(2, (j) => {
                const x = 59 + j * 123
                return dim(x, 120, x + 114, 120, pine) + t(x + 57, 147, '0.10 mol NO', pine)
              }) + caption(183, '每个氮降 3 价，0.60 ÷ 3 = 0.20', pine, 14))
        )
      },
      [
        ['由铜算电子', raw`$\ce{Cu -> Cu^2+ + 2e-}$。每摩尔铜失去两摩尔电子。`],
        [
          '把电子分给氮',
          raw`硝酸中氮从 $+5$ 降到 $+2$ 价，每形成一摩尔 $\ce{NO}$ 需要三摩尔电子。故生成 $0.20\ \mathrm{mol}$ 一氧化氮。`,
        ],
      ],
      202
    )
    workFigure(
      'C05-2_2',
      '生成的一氧化氮和二氧化氮各 0.10 mol，铜转为硝酸铜，无其他含氮产物',
      (i) => {
        if (!i)
          return (
            caption(24, '气体之外还生成 Cu(NO₃)₂') +
            rep(2, (j) => {
              const x = 89 + 182 * j
              return (
                viewingCell(x, 87, j ? 'brown' : 'clear') +
                t(x, 153, j ? 'NO₂　0.10 mol' : 'NO　0.10 mol', edge)
              )
            }) +
            caption(190, '求反应消耗的硝酸总量')
          )
        if (i === 1)
          return (
            caption(24, '两种气体中降价的氮分别得电子') +
            recordRow(
              17,
              62,
              159,
              ['NO　0.10 mol', 'NO₂　0.10 mol'],
              ['得 0.30 mol 电子', '得 0.10 mol 电子']
            ) +
            eGroup(102, 127, 4, 52, 12) +
            caption(181, '铜失去的电子共 0.40 mol', pine, 14)
          )
        if (i === 2)
          return (
            caption(24, '用失电子数确定铜的消耗量') +
            rep(2, (j) => {
              const x = 92 + j * 176
              return (
                pad(x, 69, 'Cu　0.10 mol', 140) +
                eGroup(x - 14, 102, 2, 28, 10) +
                arrow(x, 117, x, 139, teal) +
                pad(x, 166, '硝酸根 0.20 mol', 145, pine)
              )
            }) +
            caption(202, '0.20 mol Cu²⁺ 对应 0.40 mol NO₃⁻')
          )
        return (
          caption(24, '按氮元素守恒合并两种去向') +
          pixelsBar(
            26,
            65,
            308,
            [
              [0.4, fog, '硝酸盐　0.40'],
              [0.1, ice, 'NO'],
              [0.1, warm, 'NO₂'],
            ],
            35
          ) +
          dim(231.33, 115, 334, 115, blue) +
          t(282, 141, '气体　0.20', blue) +
          band(184, 'HNO₃ 消耗量为 (0.40 + 0.20) mol', true)
        )
      },
      [
        [
          '先按得失电子守恒',
          raw`$\ce{NO}$ 和 $\ce{NO2}$ 中氮的降价数依次为 3、1。两种还原产物共得 $(0.10\times3+0.10\times1)\ \mathrm{mol}$ 电子。`,
        ],
        [
          '算留在溶液中的氮',
          raw`铜每摩尔失去两摩尔电子，因此有 $0.20\ \mathrm{mol}$ 铜反应。每摩尔硝酸铜含两摩尔硝酸根。`,
        ],
        [
          '加回气体中的氮',
          raw`气体中的氮为 $0.10+0.10=0.20\ \mathrm{mol}$。硝酸盐中的氮也来自硝酸，总计消耗 $0.60\ \mathrm{mol}$ 硝酸。`,
        ],
      ],
      220
    )
    workFigure(
      'C05-2_3',
      '模拟吸收塔处理 30 L 一氧化氮和 50 L 二氧化氮，补氧并加足量水，氮全部转为硝酸',
      (i) => {
        if (!i)
          return (
            caption(24, '模拟吸收塔，体积按同温同压折算') +
            pixelsBar(
              21,
              53,
              137,
              [
                [3, ice, 'NO'],
                [5, warm, 'NO₂'],
              ],
              28
            ) +
            t(47, 108, '30 L', edge) +
            t(115, 108, '50 L', edge) +
            arrow(163, 68, 208, 68, teal) +
            panel(213, 43, 114, 93, steel) +
            chip(220, 50, 100, 79, seaGlass) +
            t(270, 85, '足量水', blue) +
            t(270, 112, '补充 O₂', blue) +
            arrow(270, 140, 270, 161, teal) +
            t(270, 186, 'HNO₃', pine) +
            caption(214, '不考虑 NO₂ 二聚等其他反应')
          )
        if (i === 1)
          return (
            caption(24, '每个 N 都升到 +5 价') +
            each(
              [
                ['NO', 2, 3],
                ['NO₂', 4, 1],
              ],
              ([s, n, e], j) => {
                const y = 76 + 60 * j
                return (
                  pad(47, y, s, 65) +
                  t(114, y, '+' + n, edge) +
                  arrow(141, y - 4, 199, y - 4, teal) +
                  t(221, y, '+5', pine) +
                  eGroup(269, y - 4, e, 27, 9)
                )
              }
            ) +
            caption(193, '每个 N 分别失去 3 个、1 个电子')
          )
        if (i === 2)
          return (
            caption(24, '以相同体积的气体为一份') +
            pixelsBar(
              20,
              63,
              320,
              [
                [90, mint, '30 × 3'],
                [50, peach, '50 × 1'],
              ],
              31
            ) +
            dim(20, 112, 340, 112, edge) +
            t(180, 140, '合计转移 140 份电子', edge) +
            caption(190, '同温同压下体积比等于物质的量之比')
          )
        return (
          caption(24, 'O₂ 的两个氧原子各得 2 个电子') +
          pair(86, 85, 'rose', 18) +
          eGroup(55, 131, 4, 21, 8) +
          arrow(138, 101, 194, 101, teal) +
          t(267, 80, '140 ÷ 4', edge, 17) +
          t(267, 124, '35 份氧气', pine, 16) +
          band(185, '所需氧气体积为 35 L', true)
        )
      },
      [
        [
          '确定每个氮的变价',
          raw`$\ce{NO}$ 中氮由 $+2$ 升到 $+5$，$\ce{NO2}$ 中氮由 $+4$ 升到 $+5$，失电子的系数不同。`,
        ],
        [
          '按同一基准计份数',
          raw`把相同条件下 $1\ \mathrm L$ 气体对应的物质的量看成一份。氮共失去 $30\times3+50\times1=140$ 份电子。`,
        ],
        [
          '用氧气得电子配平',
          raw`氧从零价变为 $-2$ 价，每份 $\ce{O2}$ 共得四份电子。所需体积是 $(140/4)\ \mathrm L=35\ \mathrm L$。`,
        ],
      ],
      232
    )
    workFigure(
      'C05-2_4',
      '90 mL 二氧化氮和 10 mL 氮气先与足量水反应，再补 5 mL 氧气，最终只剩一氧化氮和氮气',
      (i) => {
        const row = (name, y, v, w, c) =>
          t(51, y + 19, name, edge) +
          r(101, y, v * 2.36, 24, c) +
          (w ? t(101 + v * 1.18, y + 17, w, ink, 14) : '')
        if (!i)
          return (
            caption(24, '同温同压，体积单位 mL') +
            pixelsBar(
              23,
              58,
              310,
              [
                [90, warm, 'NO₂　90'],
                [10, ice, '10'],
              ],
              32
            ) +
            t(301, 118, 'N₂', blue) +
            p('M301 100H318V93', blue, 1.5) +
            pad(92, 155, '先加足量水', 138) +
            arrow(166, 151, 194, 151, teal) +
            pad(266, 155, '再补 5 mL O₂', 139) +
            caption(202, '最终只剩 NO 和 N₂')
          )
        if (i === 1)
          return (
            caption(24, '3NO₂ + H₂O → 2HNO₃ + NO') +
            row('NO₂', 52, 90, '90 mL', warm) +
            row('NO', 104, 30, '30 mL', fog) +
            caption(165, '原来的 10 mL N₂ 未参与反应') +
            caption(194, '先只计算氮氧化物体积')
          )
        if (i === 2)
          return (
            caption(24, '2NO + O₂ → 2NO₂') +
            pixelsBar(
              29,
              59,
              302,
              [
                [20, fog, '还剩 20 mL NO'],
                [10, ice, '消耗 10'],
              ],
              31
            ) +
            arrow(280, 97, 280, 132, teal) +
            t(279, 156, '10 mL NO₂', brick) +
            t(119, 127, '与 5 mL O₂ 反应', edge) +
            caption(202, '新产生的 NO₂ 还要继续和水反应')
          )
        return (
          caption(24, '10 mL NO₂ 又生成 10/3 mL NO') +
          pixelsBar(
            25,
            72,
            310,
            [
              [20, mint, '余下 NO　20'],
              [10 / 3, ice, ''],
              [10, line, 'N₂　10'],
            ],
            32
          ) +
          p('M226 111V127H202', blue, 1.6) +
          t(167, 132, '10/3', blue) +
          caption(165, '三段体积按 mL 计') +
          band(205, '20 + 10/3 + 10 ≈ 33.3 mL', true)
        )
      },
      [
        [
          '水吸收后',
          raw`反应中二氧化氮与新生成的一氧化氮的比例为 $3:1$。$90\ \mathrm{mL}$ 二氧化氮先得到 $30\ \mathrm{mL}$ 一氧化氮。`,
        ],
        [
          '补氧后',
          raw`加入的 $5\ \mathrm{mL}$ 氧气耗尽，消耗 $10\ \mathrm{mL}$ 一氧化氮，同时生成 $10\ \mathrm{mL}$ 二氧化氮。`,
        ],
        [
          '再次吸收并合计',
          raw`水足量，新生成的二氧化氮再次产生 $\dfrac{10}{3}\ \mathrm{mL}$ 一氧化氮。别漏掉全程未反应的氮气，最后再按要求舍入。`,
        ],
      ],
      224
    )
  }

  {
    const redPaper = '#de5060',
      bluePaper = '#396ece',
      fountainPink = '#d93e8a'
    function litmusStrip(x, y, c, wet = true) {
      return g(
        x,
        y,
        chip(-49, -10, 98, 20, c === redPaper ? '#90434c' : steel[1]) +
          r(-47, -8, 94, 16, c) +
          r(-46, -7, 92, 2, ivory) +
          r(-44, -4, 5, 8, c) +
          (wet ? inkLab.droplet(30, -2, seaGlass, 1.25) : '')
      )
    }
    function testPaper() {
      return (
        caption(24, '湿润的红色石蕊试纸遇 NH₃') +
        litmusStrip(79, 79, redPaper) +
        arrow(139, 79, 219, 79, edge) +
        litmusStrip(280, 79, bluePaper) +
        t(79, 121, '原来', edge) +
        t(280, 121, '液膜显碱性', blue) +
        band(166, '水中一部分 NH₃ 转化成 NH₄⁺ 和 OH⁻', true)
      )
    }
    function dryJar(x, y) {
      // The inverted collecting vessel stays open at the bottom. The delivery
      // tube reaches the closed upper end. The displaced air moves down.
      return g(
        x,
        y,
        p('M-47 41V-58H47V41', edge, 2, '#eaf8f7') +
          p('M-53 43H-45V-55H45V43H53', steel[2], 2.6) +
          r(-40, -51, 4, 76, white) +
          p('M-75 61H-18V-37', edge, 8) +
          p('M-75 61H-18V-37', ivory, 4) +
          r(-20, -43, 4, 8, '#eaf8f7') +
          arrow(-18, 33, -18, -26, teal, 1.6, 4) +
          arrow(22, 5, 22, 59, blue) +
          t(14, -18, 'NH₃', pine, 15) +
          t(58, 68, '空气', blue, 13)
      )
    }
    function fountain(x, y, mixed = false, arrows = false) {
      const jet = mixed ? 24 : 53
      const stem = 'M-8 178V71',
        injector = 'M10 143V90'
      return g(
        x,
        y,
        vessel(0, 193, 116, 39, 0.72, 'water', '', false) +
          p('M-18 116V101A47 47 0 1 1 18 101V116Z', steel[0], 2.2, '#eaf9f8') +
          p('M-38 47Q-30 24-12 23', white, 4) +
          p('M37 77Q44 52 34 37', '#b2dadd', 2.6) +
          f('M-27 92H27L17 100V113H-17V100Z', '#f7acd0') +
          panel(-21, 107, 42, 13, graphite) +
          p(injector, steel[0], 7) +
          p(injector, white, 3) +
          r(8.5, 85, 3, 6, white) +
          tile(
            2,
            134,
            ['..0000..', '.044330.', '04433330', '04433320', '04333220', '04333220', '.032220.', '..0000..'],
            copper,
            2
          ) +
          p(stem, steel[0], 10) +
          p(stem, seaGlass, 6) +
          r(-11, 68, 6, 9, seaGlass) +
          r(-11, 174, 6, 11, seaGlass) +
          r(-11, 72, 2, 102, white) +
          p(`M-8 72Q-7 ${72 - jet} -4 ${72 - jet}`, fountainPink, 4) +
          each(
            [1, -1],
            (side) =>
              p(
                `M-8 70Q${-8 + side * 9} ${70 - jet} ${-8 + side * 27} ${78 - jet * 0.45}`,
                fountainPink,
                2.6
              ) +
              dot(-8 + side * 28, 84 - jet * 0.45, 2.2, fountainPink) +
              dot(-8 + side * 24, 87 - jet * 0.28, 1.9, fountainPink)
          ) +
          (arrows
            ? arrow(-30, 133, -30, 162, blue) + arrow(35, 133, 35, 162, blue) + arrow(-8, 162, -8, 122, teal)
            : '')
      )
    }
    fieldFigure(
      'C05-3',
      '氨在气相和水中的变化',
      raw`铵盐与强碱共热，$\ce{NH4+ + OH- -> NH3 ^ + H2O}$。一个铵根可转化为一个氨分子，氮原子的数目不变。`,
      (i) => {
        if (!i)
          return (
            caption(24, '铵根把一个质子转移给氢氧根') +
            pad(76, 67, 'NH₄⁺', 98) +
            pad(280, 67, 'OH⁻', 98) +
            arrow(136, 71, 217, 71, brick) +
            t(176, 56, 'H⁺', brick) +
            arrow(76, 84, 76, 127, teal) +
            arrow(280, 84, 280, 127, teal) +
            pad(76, 155, 'NH₃ ↑', 102, pine) +
            pad(280, 155, 'H₂O', 102, pine) +
            caption(192, '条件为铵盐和强碱共热')
          )
        if (i === 1) return testPaper()
        return (
          caption(24, '用已知过量的酸吸收氨') +
          pixelsBar(
            27,
            70,
            306,
            [
              [13, mint, '吸收氨消耗 13'],
              [5, ice, '剩余 5'],
            ],
            27
          ) +
          dim(27, 53, 333, 53, edge) +
          t(180, 47, '原有 18 mmol H⁺', edge) +
          caption(140, 'NH₃ + H⁺ → NH₄⁺', edge, 15) +
          band(185, '吸收氨 (18 − 5) mmol = 13 mmol', true)
        )
      },
      [
        ['释放氨'],
        [
          '检验氨',
          raw`氨极易溶于水。试纸上的水膜中有 $\ce{OH-}$，红色石蕊试纸变蓝。干试纸缺少这种液相环境。`,
        ],
        [
          '用酸计量',
          raw`每摩尔氨消耗一摩尔氢离子。扣除剩余强酸，可求吸收的氨的物质的量。吸收易溶气体时还要防倒吸。`,
        ],
      ],
      210
    )
    workFigure(
      'C05-3_0',
      '铵盐和碱共热，利用试纸或其他现象判断有无氨产生',
      (i) => {
        if (!i)
          return (
            caption(24, '实验记录中的两种试纸') +
            litmusStrip(86, 86, redPaper, false) +
            litmusStrip(274, 86, bluePaper, false) +
            t(86, 127, '红色石蕊试纸', edge) +
            t(274, 127, '蓝色石蕊试纸', edge) +
            caption(180, '还要判断是否需要润湿')
          )
        if (i === 1)
          return (
            caption(23, '气体先溶入试纸上的水膜') +
            litmusStrip(180, 72, redPaper) +
            p('M141 89L110 123M222 89L250 123', steel[2], 1.5) +
            camera(81, 121, 198, 54, t(127, 154, 'NH₄⁺', edge) + t(227, 154, 'OH⁻', blue), ice) +
            caption(202, '水膜呈碱性')
          )
        return testPaper()
      },
      [
        ['确定显色条件', '氨气先溶于试纸上的水，部分与水反应，液膜显碱性。干燥的试纸不能可靠检验氨。'],
        ['判断颜色方向', '湿润的红色石蕊试纸变蓝支持有氨生成。蓝色石蕊试纸变红反映的是酸性环境。'],
      ],
      220
    )
    workFigure(
      'C05-3_1',
      '给制取的氨气选择合适的干燥剂和收集方法',
      (i) => {
        if (!i)
          return (
            caption(24, '从含水蒸气的氨气中取得干燥 NH₃') +
            viewingCell(74, 97, 'clear', 122, 86) +
            t(74, 102, 'NH₃、H₂O', edge) +
            arrow(145, 96, 192, 96, teal) +
            pad(269, 79, '如何干燥', 123) +
            pad(269, 125, '如何收集', 123) +
            caption(175, '两个条件需要同时满足')
          )
        if (i === 1)
          return (
            caption(24, '干燥剂只应除去水蒸气') +
            saltsPan(87, 122, pearl[3]) +
            desk(120, 29, 143) +
            sampleBottle(269, 121, 'water', 0.85) +
            t(87, 154, '碱石灰', pine) +
            t(269, 154, '浓硫酸', brick) +
            t(87, 185, '可干燥氨', pine) +
            t(269, 185, '会消耗氨', brick)
          )
        return (
          caption(24, '氨气向上，空气向下排出') +
          dryJar(105, 106) +
          t(266, 76, '极易溶于水', edge) +
          t(266, 104, '密度小于空气', edge) +
          pad(266, 155, '向下排空气法', 138, pine)
        )
      },
      [
        ['从性质选干燥剂', '可用碱石灰吸水。浓硫酸虽能吸水，也会把氨转化为铵盐，损失目标气体。'],
        [
          '再选收集方法',
          '氨极易溶于水，不用排水法。氨的密度比空气小，用向下排空气法。方法名称中的方向指被排走的空气。图中只示原理，尾气需妥善处理。',
        ],
      ],
      210
    )
    workFigure(
      'C05-3_2',
      '13.2 g 含硫酸铵的样品放出的氨完全收集，折算到标准状况为 3.36 L',
      (i) => {
        if (!i)
          return (
            caption(23, '惰性杂质不含氮') +
            saltsPan(69, 113, white) +
            desk(112, 17, 128) +
            t(69, 154, '样品 13.2 g', edge) +
            arrow(138, 92, 187, 92, teal) +
            viewingCell(268, 89, 'clear', 142, 87) +
            t(268, 93, 'NH₃　3.36 L', edge) +
            t(268, 154, '折算至标准状况', edge) +
            caption(194, '题给气体摩尔体积为 22.4 L/mol')
          )
        if (i === 1)
          return (
            caption(24, '每个化学式单位中有两个铵根') +
            pad(180, 65, '(NH₄)₂SO₄', 138) +
            rep(2, (j) => {
              const x = 92 + j * 176
              return (
                arrow(160 + 40 * j, 79, x, 107, teal) +
                pad(x, 132, 'NH₃', 109, pine) +
                t(x, 166, '0.075 mol', edge)
              )
            }) +
            caption(202, 'NH₃ 共 3.36 ÷ 22.4 = 0.15 mol')
          )
        return (
          caption(24, '由硫酸铵的量求纯度') +
          t(180, 57, '0.075 mol × 132 g/mol = 9.9 g', edge) +
          pixelsBar(
            29,
            87,
            302,
            [
              [9.9, mint, '硫酸铵 9.9 g'],
              [3.3, line, '杂质'],
            ],
            32
          ) +
          dim(29, 136, 331, 136, edge) +
          t(180, 158, '样品共 13.2 g', edge) +
          band(198, '9.9 ÷ 13.2 = 75%', true)
        )
      },
      [
        [
          '由氨的量反推盐的量',
          raw`标准状况下气体体积除以题给摩尔体积，得 $0.15\ \mathrm{mol}$ 氨。每摩尔硫酸铵释放两摩尔氨，故硫酸铵为 $0.075\ \mathrm{mol}$。`,
        ],
        [
          '换回质量分数',
          raw`硫酸铵质量为 $0.075\times132=9.9\ \mathrm g$。分母取样品总质量 $13.2\ \mathrm g$，得到硫酸铵质量分数为 $75\%$。`,
        ],
      ],
      220
    )
    workFigure(
      'C05-3_3',
      '盐酸吸收氨后的剩余强酸用氢氧化钠中和，样品中有 24 mmol 铵根',
      (i) => {
        if (!i)
          return (
            caption(24, '先用过量的酸吸收全部逸出的氨') +
            table(14, 52, 332, [
              ['HCl', '50.0 mL　0.50 mol/L'],
              ['NaOH', '40.0 mL　0.10 mol/L'],
              ['样品中的 NH₄⁺', '24 mmol'],
            ]) +
            caption(170, 'NaOH 恰好中和剩余强酸')
          )
        if (i === 1)
          return (
            caption(24, '用碱测出没有被氨消耗的酸') +
            t(43, 69, '原有', edge) +
            pixelsBar(80, 49, 250, [[25, ice, 'HCl　25 mmol']], 26) +
            t(43, 113, '剩余', edge) +
            pixelsBar(80, 93, 40, [[4, peach]], 26) +
            t(204, 113, 'HCl　4 mmol', edge) +
            caption(169, 'NaOH 和 HCl 按 1∶1 反应')
          )
        if (i === 2)
          return (
            caption(24, '氨和氢离子按 1∶1 结合') +
            pixelsBar(
              28,
              67,
              304,
              [
                [21, mint, '吸收 NH₃ 用去 21'],
                [4, peach, '4'],
              ],
              31
            ) +
            dim(28, 113, 283.36, 113, pine) +
            t(155, 141, '实际放出 NH₃　21 mmol', pine) +
            caption(186, '图中物质的量单位为 mmol')
          )
        return (
          caption(23, '每摩尔铵根理论上可放出一摩尔氨') +
          pixelsBar(
            29,
            80,
            302,
            [
              [21, mint, '实际放出 21'],
              [3, line, '3'],
            ],
            30
          ) +
          dim(29, 64, 331, 64, edge) +
          t(180, 56, '理论上可放出 24 mmol NH₃', edge) +
          band(166, '实际量占理论量的 21 ÷ 24 = 87.5%', true)
        )
      },
      [
        [
          '原有酸与剩余酸',
          raw`以 $\mathrm{mol/L}$ 为浓度单位、$\mathrm{mL}$ 为体积单位，两者相乘得到 $\mathrm{mmol}$。原有盐酸 $25$ mmol，剩余盐酸与碱等量，都是 $4$ mmol。`,
        ],
        [
          '取差求实际量',
          raw`$\ce{NH3 + H+ -> NH4+}$。排除其他反应后，原有酸与剩余强酸之差恰好给出实际放出的氨的物质的量。`,
        ],
        ['再除以理论量', raw`$24$ mmol 铵根全部转化可放出 $24$ mmol 氨。实际放出的氨占理论量的 $87.5\%$。`],
      ],
      206
    )
    workFigure(
      'C05-3_4',
      '干燥氨气的喷泉记录，长管下端浸在滴有酚酞的水中，挤入少量水后出现红色喷泉',
      (i) => {
        if (i === 3)
          return (
            caption(22, '相同条件下，比较通常的高度') +
            rep(2, (j) => {
              const x = 88 + j * 184
              return (
                g(x, 31, fountain(0, 0, !!j), 0, 0.89) +
                t(x, 230, j ? '混入大量空气' : '原来是干燥 NH₃', edge)
              )
            }) +
            split(180, 47, 165)
          )
        return (
          fountain(91, 19, false, i === 1) +
          (i === 0
            ? t(254, 44, '原来充满干燥 NH₃', edge) +
              t(254, 89, '挤入少量水后', edge) +
              t(254, 115, '出现红色喷泉', plum) +
              t(254, 176, '长管浸在水中', edge) +
              t(254, 201, '水中已加酚酞', edge)
            : i === 1
              ? pad(257, 51, 'NH₃ 迅速溶解', 156) +
                arrow(257, 66, 257, 91, teal) +
                pad(257, 118, '瓶内压强降低', 156) +
                t(257, 175, '外界大气压', blue) +
                t(257, 201, '推动水上升', blue)
              : pad(257, 58, 'NH₃ 溶于水', 150) +
                t(257, 108, '形成 NH₄⁺ 和 OH⁻', edge) +
                t(257, 138, '溶液显碱性', blue) +
                pad(257, 192, '酚酞变红', 139, brick))
        )
      },
      [
        [
          '解释水流方向',
          '氨气极易溶于水。挤入少量水后，瓶内气相分子数迅速减少，瓶内气压低于外界大气压。压强差推动水沿长管上升。',
        ],
        [
          '另解释颜色',
          raw`部分氨与水反应，溶液中 $\ce{OH-}$ 浓度增大。碱性溶液使酚酞变红。显色与水上升要分开说明。`,
        ],
        [
          '讨论混入空气',
          '若混入大量难溶于水的空气，氨溶解后瓶内仍有较多气体，能形成的压强差通常更小，喷泉会变低。图示为定性比较。',
        ],
      ],
      248
    )
  }

  {
    function panelStand(x, y) {
      return g(
        x,
        y,
        panel(-33, 34, 74, 9, steel) +
          p('M-21 35L-8 8H13L27 35', steel[2], 7) +
          p('M31 4V24Q31 37 50 37', graphite[1], 3) +
          group(
            panel(-60, -36, 120, 69, steel, 4) +
              rep(18, (j) => {
                const a = -55 + (j % 6) * 18.7,
                  b = -31 + 20 * Math.floor(j / 6)
                return (
                  chip(a, b, 16.5, 18, (j + Math.floor(j / 6)) % 2 ? '#215579' : '#2e7189') +
                  r(a + 1, b + 1, 14, 2, '#3983ae') +
                  r(a + 5, b + 1, 1, 16, '#9ed6eb') +
                  r(a + 11, b + 1, 1, 16, '#9ed6eb')
                )
              }) +
              tint(0.24, f('M32 -31H50L-15 27H-34Z', white)),
            'transform="skewX(-12)"'
          ) +
          panel(46, 30, 12, 12, 'ochre')
      )
    }
    function fiber(x, y) {
      const curve = 'M-58 -21H-17C40 -21 18 41 -22 32C-75 17 -43 -36 8 -3C30 13 44 16 56 12'
      return g(
        x,
        y,
        p(curve, steel[1], 14) +
          p(curve, '#4c9fbe', 9) +
          p(curve, '#c1fbff', 4) +
          panel(-67, -32, 29, 21, steel) +
          panel(-73, -28, 9, 13, pearl) +
          panel(29, 4, 19, 20, steel) +
          rep(3, (j) => r(33 + j * 4, 6, 1, 15, steel[3])) +
          panel(48, 7, 14, 11, pearl) +
          r(59, 11, 7, 3, '#ffd54e') +
          flare(67, 12, 8)
      )
    }
    function tiles(x, y, k = 1) {
      return g(
        x,
        y,
        tile(
          -52,
          -20,
          [
            '..00000000000000000000',
            '..04455555555553334440',
            '..04443333333333434430',
            '..04333333333334333330',
            '.000000000000000003330',
            '.045555555555554430330',
            '.044433333333444430330',
            '.043333333334443330330',
            '0000000000000000000030',
            '0455555555555544333030',
            '0433333333344433333030',
            '0433333333444333333030',
            '0433333334443333333000',
            '04333333444333333330..',
            '03444444444444444430..',
            '00000000000000000000..',
          ],
          ['#245363', '#317c9b', '#628ba5', '#92cdca', '#c7ece4', white],
          4.7
        ),
        0,
        k
      )
    }
    function stopper(x, y, deposit = false) {
      return g(
        x,
        y,
        f('M-46 63V-63H-30L-24 36H-18L-26-63H-2L-6 36H6L2-63H26L18 36H24L30-63H46V63Z', seaGlass) +
          p('M-44 61L-31 39V-45H-19L-14 34M44 61L31 39V-45H19L14 34', steel[1], 2.2) +
          panel(-35, -72, 70, 21, pearl) +
          p('M-22 -53L-14 33H14L22-53Z', steel[1], 2, '#c4e4e8') +
          r(-8, -46, 3, 66, white) +
          each([-1, 1], (s) =>
            rep(19, (j) => r(s * (20 - 0.27 * j) - 2, -43 + j * 4, 4, 2, deposit ? rust : steel[2]))
          ) +
          (deposit ? each([-1, 1], (s) => rep(4, (j) => ball(s * (17.7 - j), -14 + 13 * j, 3, 'ochre'))) : '')
      )
    }
    fieldFigure(
      'C05-4',
      '同含硅元素，用途为何不同',
      raw`晶体硅是半导体材料，晶体中硅原子相互成键。硅基光伏电池用半导体把光能转化为电能。`,
      (i) => {
        if (i === 2)
          return (
            caption(23, '用氧化物表示 Mg₂SiO₄ 的组成') +
            rep(3, (j) => {
              const x = 61 + j * 118
              return (
                pad(x, 66, j === 2 ? 'SiO₂' : 'MgO', 83) +
                atomSymbol(x, 104, j === 2 ? 'Si' : 'Mg', j === 2 ? 'azure' : 'slate', 17) +
                rep(j === 2 ? 2 : 1, (n) =>
                  atomSymbol(x + (j === 2 ? -17 + 34 * n : 0), 143, 'O', 'rose', 14)
                )
              )
            }) +
            band(194, '2MgO·SiO₂　氧原子数为 1 + 1 + 2 = 4', true)
          )
        return (
          caption(24, i ? '高纯二氧化硅　SiO₂' : '高纯晶体硅　Si') +
          (i ? fiber(87, 101) : panelStand(87, 102)) +
          t(87, 178, i ? '石英光纤' : '硅基光伏组件', edge) +
          camera(
            174,
            58,
            168,
            90,
            t(258, 94, i ? '透光性好' : '半导体', edge) +
              t(258, 127, i ? '传输光信号' : '把光能转化为电能', pine)
          ) +
          t(258, 179, i ? '化合物' : '单质', blue)
        )
      },
      [
        ['看单质'],
        [
          '看氧化物',
          raw`石英光纤主要用高纯 $\ce{SiO2}$。硅和二氧化硅所含的元素种类、原子间的连接方式都不同。`,
        ],
        [
          '看硅酸盐',
          raw`写成 $\ce{2MgO.SiO2}$ 是为了表达组成比例。图中粒子只用来计数，不表示硅酸盐的实际结构。`,
        ],
      ],
      214
    )
    workFigure(
      'C05-4_0',
      '常见光伏电池的半导体和石英光纤的主要材料待定',
      (i) => {
        return (
          caption(
            24,
            i === 0 ? '按用途辨认两种材料' : i === 1 ? '先识别两种器件的功能' : '同含硅元素，物质组成不同'
          ) +
          panelStand(84, 95) +
          fiber(264, 95) +
          t(84, 163, '光伏电池', edge) +
          t(264, 163, '石英光纤', edge) +
          split(170, 47, 120) +
          (i
            ? t(84, 195, i === 1 ? '半导体' : '高纯 Si', pine, 15) +
              t(264, 195, i === 1 ? '传输光信号' : '高纯 SiO₂', pine, 15)
            : '')
        )
      },
      [
        ['从用途找性质', '题问的是光伏电池中起半导体作用的材料，以及石英光纤中用来导光的主要材料。'],
        [
          '对应到具体物质',
          raw`前者为高纯硅，后者主要是高纯二氧化硅。不能因为石英中也含硅元素就把它当作单质硅。`,
        ],
      ],
      213
    )
    workFigure(
      'C05-4_1',
      '氢氧化钠溶液长期装在玻璃瓶中，考察磨口玻璃塞',
      (i) => {
        if (!i)
          return (
            caption(23, '玻璃瓶与磨口玻璃塞') +
            sampleBottle(82, 151, 'water', 1.08, false, false) +
            p('M71 49L74 75H90L93 49Z', steel[1], 1.5, seaGlass) +
            r(77, 54, 2, 17, white) +
            panel(64, 38, 36, 13, pearl) +
            desk(151, 25, 141) +
            arrow(105, 58, 191, 58, teal) +
            stopper(258, 110) +
            t(82, 193, 'NaOH 溶液', edge) +
            t(258, 193, '接触处放大', edge)
          )
        if (i === 1)
          return (
            caption(23, '玻璃中的 SiO₂ 可与强碱反应') +
            pad(62, 67, 'SiO₂', 85) +
            t(127, 67, '+', edge, 16) +
            pad(207, 67, '2NaOH', 116) +
            arrow(147, 83, 147, 118, teal) +
            pad(68, 145, 'Na₂SiO₃', 107, pine) +
            t(145, 145, '+', edge, 16) +
            pad(222, 145, 'H₂O', 100) +
            caption(192, '硅在反应前后都为 +4 价')
          )
        return (
          caption(23, '磨口接触处的黏结风险') +
          stopper(84, 109, true) +
          p('M110 116H161V93H191', brick, 1.8) +
          t(265, 88, '硅酸钠有黏性', brick) +
          t(262, 126, '瓶塞可能黏住', edge) +
          caption(195, '橙色只标出接触位置，不表示物质颜色')
        )
      },
      [
        ['看玻璃和强碱的反应', raw`$\ce{SiO2 + 2NaOH -> Na2SiO3 + H2O}$。没有生成气体，也没有元素改变价态。`],
        ['回到器材选择', '生成的硅酸钠容易使玻璃塞与瓶口黏结，因此盛放氢氧化钠溶液一般不用磨口玻璃塞。'],
      ],
      215
    )
    workFigure(
      'C05-4_2',
      '把 Ca₂Al₂SiO₇ 的组成写成氧化物形式，求 CaO、Al₂O₃、SiO₂ 的比',
      (i) => {
        if (!i)
          return (
            caption(24, '按氧化物组成表示') +
            camera(66, 48, 228, 68, t(180, 92, 'Ca₂Al₂SiO₇', ink, 24)) +
            t(180, 166, 'CaO、Al₂O₃、SiO₂ 的比为多少？', edge, 15)
          )
        if (i === 1)
          return (
            caption(23, '先把金属元素和硅逐种对齐') +
            each(
              [
                ['Ca', 2, 'CaO', 2],
                ['Al', 2, 'Al₂O₃', 1],
                ['Si', 1, 'SiO₂', 1],
              ],
              ([el, n, name, amount], j) => {
                const y = 64 + 50 * j
                return (
                  rep(n, (k) => atomSymbol(41 + 46 * k, y, el, ['ochre', 'slate', 'azure'][j], 17)) +
                  arrow(118, y, 161, y, teal) +
                  rep(amount, (k) => pad(211 + 82 * k, y + 5, name, 76, pine))
                )
              }
            )
          )
        return (
          caption(23, '再看各项提供的氧原子数') +
          each(
            [
              ['2CaO', 2],
              ['Al₂O₃', 3],
              ['SiO₂', 2],
            ],
            ([s, n], j) => {
              const x = 66 + 114 * j
              return (
                t(x, 65, s, edge, 15) +
                rep(n, (k) => atomSymbol(x + (k - (n - 1) / 2) * 31, 109, 'O', 'rose', 13))
              )
            }
          ) +
          caption(153, '氧原子共 2 + 3 + 2 = 7 个') +
          band(189, '2CaO·Al₂O₃·SiO₂　物质的量比 2∶1∶1', true)
        )
      },
      [
        [
          '分配非氧元素',
          raw`每个 $\ce{CaO}$ 只计一个钙，两个钙对应两份 $\ce{CaO}$。两个铝刚好对应一份 $\ce{Al2O3}$，一个硅对应一份 $\ce{SiO2}$。`,
        ],
        [
          '用氧原子复核',
          '氧原子总数与原式一致，比例成立。这种写法不表示原来的硅酸盐是三种氧化物简单混合而成的。',
        ],
      ],
      209
    )
    workFigure(
      'C05-4_3',
      '100 kg 石英砂含二氧化硅 90%，还原时保留硅的 80%，提纯又损失粗硅中硅的 10%',
      (i) => {
        if (!i)
          return (
            caption(24, '两步各自的基准为本步进料中的硅') +
            saltsPan(68, 99, pearl[3]) +
            desk(99, 17, 118) +
            t(68, 149, '100 kg', edge) +
            table(136, 49, 209, [
              ['SiO₂ 含量', '90%'],
              ['还原时转入', '80%'],
              ['提纯时损失', '10%'],
            ]) +
            caption(192, 'M(Si) 与 M(SiO₂) 分别为 28、60 g/mol')
          )
        if (i === 1)
          return (
            caption(24, '每 60 g SiO₂ 中含 28 g Si') +
            pixelsBar(
              21,
              52,
              318,
              [
                [90, ice, '含 90 kg SiO₂'],
                [10, line],
              ],
              29
            ) +
            arrow(88, 85, 88, 122, teal) +
            pixelsBar(
              21,
              129,
              286.2,
              [
                [28, mint, 'Si　42 kg'],
                [32, peach, '氧　48 kg'],
              ],
              28
            ) +
            caption(191, '按硅元素质量进入下一步')
          )
        return (
          caption(23, '图中各条只表示硅元素的质量') +
          rep(3, (j) => {
            const y = 51 + 43 * j,
              m = [42, 33.6, 30.24][j]
            return (
              t(54, y + 19, ['石英砂', '粗硅', '纯硅'][j], edge) +
              pixelsBar(106, y, m * 5.5, [[1, j === 2 ? mint : ice, m + ' kg']], 26)
            )
          }) +
          caption(200, '42 × 80% × (1 − 10%) = 30.24', pine, 14)
        )
      },
      [
        [
          '算出原料中的硅',
          raw`石英砂含 $\ce{SiO2}$ 的质量为 $100\times90\%=90$ kg。其中硅的质量为 $90\times28/60=42$ kg。`,
        ],
        [
          '逐步扣损失',
          raw`还原后粗硅中有 $33.6$ kg 硅。提纯又损失这部分的 $10\%$，保留 $90\%$，得到 $30.24$ kg 纯硅。`,
        ],
      ],
      216
    )
    workFigure(
      'C05-4_4',
      '以碳酸钠、碳酸钙和二氧化硅制 239 kg 玻璃，配方按 Na₂O·CaO·6SiO₂ 表示，碳全部以二氧化碳逸出',
      (i) => {
        if (!i)
          return (
            caption(24, 'Na₂CO₃、CaCO₃、SiO₂ 为原料') +
            tiles(76, 85, 0.93) +
            t(79, 169, '玻璃 239 kg', edge) +
            table(148, 53, 195, [
              ['配方', 'Na₂O·CaO·6SiO₂'],
              ['碳的去向', 'CO₂'],
            ]) +
            t(242, 151, '钠、钙、硅无损失', edge)
          )
        if (i === 1)
          return (
            caption(25, '按配方比取 1 mol、1 mol、6 mol') +
            pixelsBar(
              18,
              56,
              324,
              [
                [62, ice, '62'],
                [56, line, '56'],
                [360, mint, '6 × 60 = 360'],
              ],
              33
            ) +
            t(114, 128, 'Na₂O', edge) +
            p('M39 94V123H86', edge, 1.5) +
            t(196, 128, 'CaO', edge) +
            p('M79 94V104H168V123', edge, 1.5) +
            t(264, 128, 'SiO₂', edge) +
            p('M264 94V110', edge, 1.5) +
            band(176, '每组配方对应玻璃 478 g', true)
          )
        if (i === 2)
          return (
            caption(24, '只有两种碳酸盐提供碳') +
            rep(2, (j) => {
              const x = 92 + 176 * j
              return (
                pad(x, 64, j ? 'CaCO₃' : 'Na₂CO₃', 116) +
                arrow(x, 78, x, 107, teal) +
                dioxide(x, 126, 11) +
                t(x, 164, 'CO₂　44 g', edge)
              )
            }) +
            caption(201, '每组配方共放出 88 g CO₂', pine, 14)
          )
        return (
          caption(24, '质量关系不随批量改变') +
          table(
            35,
            53,
            290,
            [
              ['玻璃 478 g', 'CO₂　88 g'],
              ['玻璃 478 kg', 'CO₂　88 kg'],
              ['玻璃 239 kg', 'CO₂　44 kg'],
            ],
            2
          ) +
          caption(179, '同一行中的两项使用相同的质量单位')
        )
      },
      [
        [
          '统一配方基准',
          raw`取一摩尔氧化钠、一摩尔氧化钙和六摩尔二氧化硅对应的组成。玻璃质量为 $(62+56+6\times60)\ \mathrm g=478\ \mathrm g$。`,
        ],
        [
          '按碳元素守恒',
          raw`每组配方对应一摩尔碳酸钠和一摩尔碳酸钙。碳元素全部进入二氧化碳，共 $2\times44=88\ \mathrm g$。`,
        ],
        [
          '按比例折算',
          raw`质量比为 $88:478$。制得 $239\ \mathrm{kg}$ 玻璃，对应释放 $239\times88/478=44\ \mathrm{kg}$ 二氧化碳。`,
        ],
      ],
      217
    )
  }

  // C06 · Use the atomization path for bond accounting. Its upper line
  // is a bookkeeping state, not an activation barrier.
  function stickPair(x, y, a, b, n = 1, k = 1, accent = edge) {
    const tone = (s) => ({ H: pearl, N: 'azure', O: 'rose', Cl: 'jade', Br: 'clay', C: graphite })[s]
    return g(
      x,
      y,
      inkBonds.bond(-12, 0, 12, 0, n, accent, 4, 2) +
        atomSymbol(-24, 0, a, tone(a), a === 'H' ? 12 : 16) +
        atomSymbol(24, 0, b, tone(b), b === 'H' ? 12 : 16),
      0,
      k
    )
  }
  function ammoniaSticks(x, y, k = 1) {
    return g(
      x,
      y,
      each(
        [
          [-34, 8],
          [0, -32],
          [34, 8],
        ],
        ([u, v]) => l(0, 0, u, v, edge, 2.6) + atomSymbol(u, v, 'H', pearl, 12)
      ) + atomSymbol(0, 0, 'N', 'azure'),
      0,
      k
    )
  }
  function labCal(x, y, reading, { open = false, arrows = false, k = 1, level = 56 } = {}) {
    return g(
      x,
      y,
      p('M-54-101V-10L-44 0H44L54-10V-101', steel[0], 2.2, '#f6edc5') +
        rep(10, (j) => r(-52, -95 + 8 * j, 5, 3, '#cca96d') + r(47, -95 + 8 * j, 5, 3, '#cca96d')) +
        p('M-44-100V-11H44V-100', steel[2], 2.1, '#fcfffb') +
        r(-42, -12 - level, 84, level, seaGlass) +
        r(-40, -13 - level, 80, 1.5, '#78bebe') +
        r(-33, -9 - level, 3, level - 6, white) +
        (open ? '' : panel(-58, -111, 116, 13, graphite) + r(1, -111, 7, 13, '#fcfffb')) +
        // Probe and stirrer end within the liquid, not on the base.
        panel(-22, -143, 7, 112, steel) +
        ball(-18.5, -29, 5, steel) +
        p('M25 -132V-40Q25-35 33-35V-27H11V-35Q25-35 25-40', steel[1], 3) +
        panel(16, -140, 18, 10, 'slate') +
        panel(-59, -157, 74, 34, steel) +
        chip(-53, -151, 62, 22, ink) +
        t(-22, -135, reading, mint, 14) +
        (arrows ? rep(2, (j) => arrow(33 * (j ? 1 : -1), -73, 58 * (j ? 1 : -1), -116, brick, 1.9, 6)) : ''),
      0,
      k
    )
  }
  {
    function levels(y, a, b, c) {
      const k = 124 / Math.max(a, b),
        start = y + a * k,
        end = y + b * k
      return (
        l(38, start, 124, start, teal, 3) +
        t(79, start + 20, '反应物', pine) +
        l(89, y, 271, y, edge, 2.4) +
        t(180, y - 9, '分散的气态原子', edge) +
        arrow(105, start - 4, 105, y + 4, brick) +
        t(62, (start + y) / 2 + 4, '+' + a, brick, 15) +
        (c
          ? l(235, end, 321, end, teal, 3) +
            t(278, end + 20, '生成物', pine) +
            arrow(254, y + 3, 254, end - 3, blue) +
            t(297, (end + y) / 2 + 4, '−' + b, blue, 15)
          : '') +
        (c === 2
          ? dash(125, start, 214, start, teal) +
            dash(217, end, 234, end, teal) +
            arrow(217, start, 217, end, brick, 2, 6)
          : '')
      )
    }
    fieldFigure(
      'C06-1',
      '沿假想路径计算反应热',
      raw`某气相反应按题给反应量断键需 $720\ \mathrm{kJ}$。把反应物拆成分散的气态原子，能量上升。图中的原子态只用于计算。`,
      (i) => {
        return (
          levels(42, 720, 830, i) +
          caption(
            218,
            ['断键吸收　720 kJ', '成键释放　830 kJ', '能量变化　720 − 830 = −110 kJ'][i],
            i === 2 ? pine : edge,
            14
          )
        )
      },
      [
        ['断开旧键'],
        ['形成新键', raw`从同一批分散的原子形成生成物，释放 $830\ \mathrm{kJ}$。向下的箭头比向上的更长。`],
        [
          '比较净变化',
          raw`断键吸收减成键释放，能量净变化约为 $-110\ \mathrm{kJ}$。按题给反应量，放出热量约为 $110\ \mathrm{kJ}$。`,
        ],
      ],
      235
    )
    workFigure(
      'C06-1_0',
      '需要点燃，产物总能量低于反应物总能量',
      (i) => {
        return (
          caption(22, i ? '反应过程示意，纵轴表示能量' : '题给的起点和终点') +
          arrow(39, 174, 39, 38, edge) +
          arrow(39, 174, 338, 174, edge) +
          t(21, 53, '高', edge, 13) +
          l(59, 105, 120, 105, teal, 3) +
          l(251, 150, 316, 150, teal, 3) +
          t(91, 129, '反应物', edge) +
          t(286, 139, '生成物', edge) +
          (!i
            ? caption(203, '另一个条件　需要点燃')
            : p('M120 105C145 105 148 54 181 54S218 150 251 150', edge, 2.4) +
              (i === 1
                ? arrow(118, 101, 118, 54, brick) +
                  dash(120, 54, 181, 54, brick) +
                  t(82, 57, '启动', brick) +
                  caption(203, '启动条件与始末能量差要分开看')
                : dash(122, 105, 328, 105, teal) +
                  arrow(328, 105, 328, 150, brick) +
                  caption(203, '产物能量较低，反应总体放热', pine, 14)))
        )
      },
      [
        [
          '找启动条件',
          '横轴表示反应进程，峰代表反应需要克服的能量障碍。点燃能帮助启动反应，不能单凭这一点判断吸热还是放热。',
        ],
        ['再看起点和终点', '生成物总能量低于反应物总能量，多出的能量可以释放给环境。'],
      ],
      221
    )
    workFigure(
      'C06-1_1',
      '气态氮气与氢气合成氨，净生成 2 mol 氨，三类键能依次为 945、436、391 kJ/mol',
      (i) => {
        if (!i)
          return (
            caption(24, 'N₂ + 3H₂ ⇌ 2NH₃　均为气态') +
            table(30, 55, 300, [
              ['N≡N', '945 kJ/mol'],
              ['H—H', '436 kJ/mol'],
              ['N—H', '391 kJ/mol'],
            ]) +
            caption(185, '求净生成 2 mol NH₃ 时放出的热量')
          )
        if (i === 1)
          return (
            caption(24, '断开 N₂ 和 H₂ 中的键') +
            stickPair(57, 88, 'N', 'N', 3, 1.1) +
            rep(3, (j) => stickPair(144 + 78 * j, 88, 'H', 'H')) +
            t(57, 139, '1 mol N≡N', edge) +
            t(227, 139, '3 mol H—H', edge) +
            band(187, '吸收 (945 + 3 × 436) kJ = 2 253 kJ', true)
          )
        if (i === 2)
          return (
            caption(24, '每个 NH₃ 分子都有三个 N—H 键') +
            ammoniaSticks(91, 98) +
            ammoniaSticks(269, 98) +
            t(180, 149, '示意键的连接，不表示空间构型', edge, 13) +
            band(188, '成键释放 6 × 391 kJ = 2 346 kJ', true)
          )
        // Expand only the difference. Do not draw near-equal totals on an
        // unlabelled broken scale.
        return (
          caption(24, '净放热为成键释放量与断键吸收量之差') +
          t(62, 73, '断键吸收', edge) +
          pixelsBar(113, 53, 225.3, [[1, ice, '2 253 kJ']], 27) +
          t(62, 121, '成键释放', edge) +
          pixelsBar(
            113,
            101,
            234.6,
            [
              [2253, fog, '2 346 kJ'],
              [93, peach],
            ],
            27
          ) +
          band(181, '2 346 kJ − 2 253 kJ = 93 kJ', true)
        )
      },
      [
        [
          '先算吸收',
          raw`按方程式净生成两摩尔氨，对应一摩尔氮氮三键和三摩尔氢氢键。$945\ \mathrm{kJ/mol}$ 已经是整条三键的键能。`,
        ],
        ['再算释放', raw`两摩尔氨中共有六摩尔氮氢键，成键释放 $2346\ \mathrm{kJ}$。`],
        ['取放热量', '成键放出的热量较多，反应总体放热。题目要求放热量的大小，填正值。'],
      ],
      210
    )
    workFigure(
      'C06-1_2',
      '0.050 mol 酸与足量碱反应，150 g 混合液温升 4.5 ℃，忽略热损失和其他热效应',
      (i) => {
        if (!i)
          return (
            labCal(76, 188, '+4.5 ℃') +
            table(146, 37, 202, [
              ['酸', '0.050 mol'],
              ['碱', '足量'],
              ['混合液', '150 g'],
              ['比热容', '4.2 J/(g·℃)'],
            ]) +
            t(247, 178, '仪表显示温升', edge, 13)
          )
        if (i === 1)
          return (
            caption(25, '按混合后溶液的总质量算吸热量') +
            rowOfHeat(68, '150 g', '4.2 J/(g·℃)', '630 J/℃') +
            rowOfHeat(133, '630 J/℃', '4.5 ℃', '2 835 J') +
            band(189, '酸碱反应放热 2.835 kJ', true)
          )
        return (
          caption(24, '把反应量放大到 1 mol 酸') +
          rep(20, (j) =>
            panel(42 + (j % 10) * 28, 56 + 27 * Math.floor(j / 10), 24, 22, j ? 'slate' : 'ochre')
          ) +
          caption(139, '每格代表 0.050 mol 酸，共 20 格') +
          band(183, '每摩尔酸放热 2.835 × 20 = 56.7 kJ', true)
        )
        function rowOfHeat(y, a, b, c) {
          return (
            pad(57, y, a, 91) +
            t(110, y, '×', edge) +
            pad(178, y, b, 111) +
            t(241, y, '=', edge) +
            pad(300, y, c, 91, pine)
          )
        }
      },
      [
        [
          '从温升到热量',
          raw`忽略装置吸热等影响，反应放出的热量等于溶液吸收的热量。$150\times4.2\times4.5=2835\ \mathrm J$，还要换成千焦。`,
        ],
        ['换算到每摩尔酸', raw`$0.050$ mol 酸的反应已经完全。每摩尔酸放出的热量为 $2.835/0.050=56.7$ kJ。`],
      ],
      210
    )
    workFigure(
      'C06-1_3',
      '两组同量酸碱完全反应，甲温升 6.5 ℃，乙敞口且迟测，测得温升 5.8 ℃',
      (i) => {
        if (!i)
          return (
            caption(24, '两组初温相同，仪表显示温升') +
            rep(2, (j) => {
              const x = 90 + j * 180
              return (
                labCal(x, 191, j ? '+5.8 ℃' : '+6.5 ℃', { open: !!j, k: 0.9 }) +
                t(x, 222, j ? '乙　敞口迟测' : '甲', edge)
              )
            })
          )
        if (i === 1)
          return (
            caption(24, '两次实验的反应物相同') +
            rep(2, (j) => {
              const y = 55 + j * 61
              return (
                t(40, y + 19, j ? '乙' : '甲', edge) +
                pixelsBar(
                  70,
                  y,
                  263,
                  [
                    [1, ice, 'H⁺　0.050 mol'],
                    [1, fog, 'OH⁻　0.050 mol'],
                  ],
                  26
                )
              )
            }) +
            caption(189, '各有 0.050 mol H⁺ 被中和', pine, 14)
          )
        if (i === 2)
          return (
            caption(22, '可能的散热和迟测偏差') +
            labCal(76, 189, '+5.8 ℃', { open: true, arrows: true, k: 0.85 }) +
            arrow(172, 165, 172, 55, edge) +
            arrow(172, 165, 332, 165, edge) +
            p('M177 156Q194 80 218 80Q249 81 313 132', teal, 2.6) +
            dot(218, 80, 4, teal) +
            dot(300, 122, 4, brick) +
            t(218, 64, '最高温', pine) +
            t(294, 104, '迟测', brick) +
            t(179, 46, '温度', edge, 13) +
            t(302, 186, '时间', edge, 13) +
            caption(222, '示意图仅表示温度变化趋势')
          )
        return (
          caption(24, '减少热损失，及时记录最高温') +
          labCal(85, 199, 'ΔT') +
          p('M142 96H174V79H192', edge, 1.6) +
          t(261, 82, '加盖并保温', pine) +
          p('M109 159H162V140H179', edge, 1.6) +
          t(261, 143, '及时搅拌', edge) +
          t(261, 175, '连续测温', edge)
        )
      },
      [
        [
          '核对反应量',
          raw`每次酸和碱都是 $0.050$ mol 且恰好反应。化学反应相同，初态和反应量相同，反应本身的放热量应近似相同。`,
        ],
        [
          '解释温升偏小',
          '敞口使热损失增大。测温太迟还可能错过最高温。乙测得的温升较小，不能据此认定反应本身放热更少。',
        ],
        ['改进测量', '加盖并加强保温可以减少向外传热。及时搅拌使温度均匀，连续记录有助于找到最高温度。'],
      ],
      242
    )
    workFigure(
      'C06-1_4',
      '气态氢气与气态溴各反应 1 mol 生成气态溴化氢，共放热 103 kJ',
      (i) => {
        if (!i)
          return (
            caption(23, '均为气态，反应净放热 103 kJ') +
            stickPair(84, 82, 'H', 'H', 1, 1.25) +
            t(179, 87, '+', ink, 19) +
            stickPair(272, 82, 'Br', 'Br', 1, 1.25) +
            t(84, 130, 'H₂　1 mol', edge) +
            t(272, 130, 'Br₂　1 mol', edge) +
            caption(177, '题给键能　H—H 为 436，Br—Br 为 193 kJ/mol')
          )
        if (i === 1)
          return (
            caption(24, '净放热说明成键释放多于断键吸收') +
            t(66, 73, '断键吸收', edge) +
            pixelsBar(121, 51, 188.7, [[1, ice, '629 kJ']], 28) +
            t(66, 122, '成键释放', edge) +
            pixelsBar(
              121,
              100,
              219.6,
              [
                [629, mint, '629 kJ'],
                [103, peach],
              ],
              28
            ) +
            p('M325 132V149H286', brick, 1.6) +
            t(241, 154, '多 103 kJ', brick) +
            caption(195, '成键共释放 732 kJ', pine, 14)
          )
        return (
          caption(24, '生成两摩尔 HBr，形成两摩尔 H—Br 键') +
          rep(2, (j) => stickPair(92 + j * 175, 83, 'H', 'Br', 1, 1.16, brick)) +
          dim(48, 125, 311, 125, edge) +
          t(179, 150, '共释放 732 kJ', edge) +
          band(192, '键能约为 732 ÷ 2 = 366 kJ/mol', true)
        )
      },
      [
        [
          '由净热效应反推',
          raw`断键吸收 $(436+193)\ \mathrm{kJ}=629\ \mathrm{kJ}$。要多释放 $103$ kJ，成键释放量必须是 $629+103=732$ kJ。`,
        ],
        [
          '核对生成的键数',
          raw`$\ce{H2(g) + Br2(g) -> 2HBr(g)}$。题给放热量对应两摩尔溴化氢，所以还要除以二。`,
        ],
      ],
      213
    )
  }

  // C06 · Connecting two readings gives an average. Curves are reserved
  // for qualitative models, and use matched axes and true equal endpoints.
  {
    const axes = (what, x = 37, y = 161, end = 338) =>
      arrow(x, y, x, 34, edge, 1.9, 7) +
      arrow(x, y, end, y, edge, 1.9, 7) +
      t(x - 11, 21, what, edge, 14, 'start') +
      t(end - 23, y + 20, '时间', edge, 13)
    const swatch = (x, y, legend, c, d = 'none') =>
      l(x, y - 5, x + 29, y - 5, c, 2.5, d) + t(x + 36, y, legend, edge, 13, 'start')
    const point = (x, y, c = teal) => o(x, y, 4.5, sun, c, 2)
    const gen = (u, k) => 1 - Math.exp(-u * k)
    const reversible = (x, y, s = 'A', b = 'B') =>
      g(
        x,
        y,
        atomSymbol(-115, 0, s, 'azure', 17) +
          atomSymbol(115, 0, b, 'ochre', 17) +
          arrow(-82, -11, 82, -11, pine) +
          arrow(82, 11, -82, 11, brick)
      )
    function slope(i) {
      const ordinate = (u, k) => 162 - 109 * gen(u, k)
      const fast = 0.046,
        slow = 0.019
      const y = ordinate(86, slow),
        u = (86 * slow) / fast
      return (
        axes('产物 B 的浓度', 37, 162) +
        swatch(150, 22, '原条件', blue) +
        (i ? swatch(240, 22, '加催化剂', brick, '6 4') : '') +
        curve((v) => [37 + v, ordinate(v, slow)], 0, 281, blue, 2.7) +
        (i ? curve((v) => [37 + v, ordinate(v, fast)], 0, 281, brick, 2.7, 70, '6 4') : '') +
        (!i
          ? dash(37, 162, 123, y, teal, 2.4) +
            dim(131, 162, 131, y, teal) +
            point(37, 162) +
            point(123, y) +
            t(156, 122, 'Δc', pine, 15) +
            dim(38, 174, 123, 174, teal) +
            t(81, 196, 'Δt', pine, 15) +
            caption(226, '平均速率取浓度增量与所用时间的比值', pine)
          : i === 1
            ? dash(37, y, 123, y) +
              dash(37 + u, y, 37 + u, 162, brick) +
              dash(123, y, 123, 162, blue) +
              point(37 + u, y, brick) +
              point(123, y, blue) +
              t(37 + u, 183, '短', brick) +
              t(123, 183, '长', blue) +
              caption(222, '同一目标浓度，比较所用时间', pine, 14)
            : dim(327, 53, 327, 162, teal) +
              t(235, 115, '平台等高', pine, 15) +
              p('M236 95V82L269 57', teal, 1.4) +
              caption(222, '相同温度、体积和初始投料，平衡组成相同', pine))
      )
    }
    fieldFigure(
      'C06-3',
      '把快慢和限度分开读',
      raw`恒温恒容下，起始只加入 $\ce{A}$，发生 $\ce{A <=> B}$。图中虚线连起两个读数点，其斜率表示这段时间内以 $\ce{B}$ 表示的平均速率。`,
      (i) => {
        if (i < 3) return slope(i)
        return (
          caption(24, '恒温恒容达到平衡后，观察相同时间') +
          reversible(180, 106) +
          t(180, 76, '正向生成 B', pine) +
          t(180, 154, '逆向消耗 B', brick) +
          caption(192, '两边的箭头表示反应方向') +
          band(225, 'B 的生成速率和消耗速率相等', true)
        )
      },
      [
        ['读时间段'],
        ['看快慢', '取同一目标浓度，向下找到时间轴上的两个位置。催化剂使达到这一浓度所用的时间缩短。'],
        ['看平台', '同温同容、初始投料相同，催化剂能缩短达到平衡所需的时间，却不改变平衡组成。'],
        ['看微观', '平台处同一物质的生成和消耗速率相等。两个方向仍有反应发生，宏观浓度保持不变。'],
      ],
      244
    )
    workFigure(
      'C06-3_0',
      '恒温恒容，可逆反应达到平衡',
      (i) => {
        if (!i)
          return (
            caption(24, '以 A ⇌ B 为例，隔绝物质交换') +
            camera(23, 48, 314, 73, t(180, 92, '恒温　　恒容　　已达平衡', edge, 16)) +
            pad(96, 163, '正逆反应速率？', 156) +
            pad(264, 163, '各物质浓度？', 151)
          )
        if (i === 1)
          return (
            axes('浓度', 38, 150) +
            swatch(175, 22, 'A', blue) +
            swatch(251, 22, 'B', brick, '6 4') +
            curve((v) => [38 + v, 46 + 37 * gen(v, 0.026)], 0, 280, blue, 2.7) +
            curve((v) => [38 + v, 150 - 37 * gen(v, 0.026)], 0, 280, brick, 2.6, 70, '6 4') +
            caption(200, '示例中的两种浓度各自稳定，数值不同', pine)
          )
        return (
          caption(24, '比较平衡时单位时间内 B 的两种变化') +
          reversible(180, 103) +
          t(180, 72, '生成', pine) +
          t(180, 151, '消耗', brick) +
          band(193, '等速且都在继续，B 的净变化量为零', true)
        )
      },
      [
        [
          '辨认“保持不变”',
          '可以有不同高度的平台。平衡要求各物质自身的浓度随时间保持不变，各物质之间的浓度可以不同。',
        ],
        ['解释动态平衡', '平衡时，正逆反应仍在进行。同一物质的生成速率等于消耗速率，宏观量才能保持稳定。'],
      ],
      218
    )
    workFigure(
      'C06-3_1',
      '恒容合成氨，前 20 s 内氢气浓度由 1.20 降到 0.60 mol/L',
      (i) => {
        if (i < 2) {
          const x = 57,
            y = 161,
            z = 256,
            low = 111,
            high = 61
          return (
            t(29, 22, '氢气浓度 / (mol/L)', edge, 14, 'start') +
            t(279, 22, '恒容', edge, 14) +
            arrow(x, y, x, 33, edge) +
            arrow(x, y, 326, y, edge) +
            t(26, high + 5, '1.20', edge) +
            t(26, low + 5, '0.60', edge) +
            t(x, 183, '0', edge) +
            t(z, 183, '20', edge) +
            t(317, 183, 't / s', edge) +
            dash(x, low, z, low, gray) +
            dash(z, low, z, y, gray) +
            (!i
              ? ''
              : dash(x, high, z, high, teal) +
                dim(z + 10, high, z + 10, low, teal) +
                t(304, 90, '0.60', pine, 15) +
                dim(x, 194, z, 194, teal)) +
            point(x, high) +
            point(z, low) +
            caption(
              218,
              i ? '只算两次读数的差，不推断中间的变化趋势' : 'N₂ + 3H₂ ⇌ 2NH₃',
              i ? pine : edge,
              14
            )
          )
        }
        if (i === 2)
          return (
            caption(24, '按 N₂ + 3H₂ ⇌ 2NH₃ 的系数换算') +
            each(
              [
                ['H₂', '减小', 3],
                ['NH₃', '增大', 2],
              ],
              ([s, z, n], j) => {
                const y = 62 + 66 * j
                return (
                  t(60, y + 18, s + ' ' + z, edge) +
                  rep(n, (a) => cell(145 + 70 * a, y + 18, 66, '0.20', j ? pine : blue, j ? fog : ice)) +
                  dim(112, y + 35, 108 + 70 * n, y + 35, j ? pine : blue)
                )
              }
            ) +
            caption(208, '每格对应浓度变化量 0.20 mol/L')
          )
        return (
          caption(25, '氨的浓度增加量除以反应时间') +
          pad(180, 75, '0.40 mol/L', 181, pine) +
          l(71, 96, 289, 96, edge, 2) +
          pad(180, 128, '20 s', 111) +
          band(198, '平均速率为 0.020 mol/(L·s)', true)
        )
      },
      [
        ['求氢气浓度变化量', raw`取下降量的大小，$1.20-0.60=0.60\ \mathrm{mol/L}$。`],
        [
          '按计量数换算',
          raw`体积相同，氢气浓度每减少三份，氨的浓度就增加两份。氨的浓度增加 $0.60\times\dfrac{2}{3}=0.40\ \mathrm{mol/L}$。`,
        ],
        ['对准所求物质', raw`题目要求以氨的浓度变化表示速率，用 $0.40$ 除以 $20$。`],
      ],
      238
    )

    function chalk(cx, y, powder, lit) {
      const size = 14,
        gap = powder ? 10 : 0,
        stride = size + gap
      return (
        rep(16, (j) => {
          const x = cx + ((j % 4) - 1.5) * stride - size / 2,
            b = y + (Math.floor(j / 4) - 1.5) * stride - size / 2
          return (
            r(x, b, size, size, '#f8f6df') +
            r(x + 3, b + 4, 3, 2, '#d6d4b9') +
            r(x + 9, b + 7, 2, 4, '#d8dbd7') +
            r(x + 1, b + 1, 11, 2, white) +
            (powder ? p(`M${x} ${b}h14v14h-14Z`, lit ? brick : gray, lit ? 2 : 1.5) : '')
          )
        }) + (powder ? '' : p(`M${cx - 28} ${y - 28}h56v56h-56Z`, lit ? brick : gray, lit ? 2 : 1.5))
      )
    }
    workFigure(
      'C06-3_2',
      '等质量等纯度碳酸钙，块状与粉末状，分别同等量足量盐酸反应',
      (i) => {
        if (i < 2)
          return (
            caption(23, i ? '红边示意可与盐酸接触的表面' : '同质量、同纯度的 CaCO₃，形状示意') +
            rep(2, (j) => {
              const x = 89 + 182 * j
              return (
                camera(x - 74, 42, 148, 107, chalk(x, 96, j, i), i ? seaGlass : '#f1f2e7') +
                t(x, 174, j ? '粉末状' : '块状', edge)
              )
            }) +
            caption(
              207,
              i ? '分散后暴露出更多表面，开始时产气较快' : '两组盐酸浓度与体积相同，均足量',
              i ? pine : edge
            )
          )
        // A sphere shrinking at constant normal speed gives a finite-time
        // plateau. Use it as a qualitative sketch, not as experimental data.
        const vol = (v, d) => 161 - 101 * (1 - Math.pow(Math.max(1 - v / d, 0), 3))
        return (
          axes('CO₂ 体积') +
          swatch(145, 22, '块状', blue) +
          swatch(237, 22, '粉末状', brick, '6 4') +
          curve((u) => [37 + u, vol(u, 247)], 0, 283, blue, 2.7) +
          curve((u) => [37 + u, vol(u, 114)], 0, 283, brick, 2.7, 100, '6 4') +
          t(253, 98, '同一平台', pine, 14) +
          arrow(260, 80, 282, 63, teal) +
          caption(211, '同温同压收集，曲线表示变化趋势')
        )
      },
      [
        [
          '由表面看起始快慢',
          '碳酸钙总质量和纯度相同。分成粉末后，与盐酸的接触面积增大，起始阶段单位时间内放出更多二氧化碳。',
        ],
        [
          '由投料看最终总量',
          raw`盐酸足量，最终产生多少 $\ce{CO2}$ 由 $\ce{CaCO3}$ 决定。粉末组起始更陡，两组的最终体积相同。`,
        ],
      ],
      230
    )
    workFigure(
      'C06-3_3',
      '2.0 L 恒温恒容合成氨，起始 1.0 mol 氮气和 3.0 mol 氢气，5 min 时总量为 3.2 mol，此后不变',
      (i) => {
        if (i < 2)
          return (
            caption(24, '2.0 L 恒温恒容，物质的量按 mol 计') +
            t(54, 74, '起始', edge) +
            pixelsBar(
              101,
              53,
              240,
              [
                [1, ice, 'N₂ 1.0'],
                [3, fog, 'H₂ 3.0'],
              ],
              30
            ) +
            t(54, 139, '5 min', edge) +
            pixelsBar(101, 118, 192, [[3.2, mint, '总量 3.2']], 30) +
            (i
              ? dash(341, 84, 341, 152) +
                dim(293, 157, 341, 157, brick) +
                t(317, 183, '0.8', brick) +
                caption(218, '总量减少 0.8 mol，还需求氢气消耗量', pine)
              : caption(215, 'N₂ + 3H₂ ⇌ 2NH₃，5 min 后总量不变'))
          )
        if (i === 2)
          return (
            caption(24, '把一次正向变化按化学计量数分成份') +
            t(51, 72, '消耗', edge) +
            each(['N₂', 'H₂', 'H₂', 'H₂'], (s, j) => cell(127 + 60 * j, 72, 56, s, edge, j ? ice : fog)) +
            t(51, 133, '生成', edge) +
            rep(2, (j) => cell(127 + 60 * j, 133, 56, 'NH₃', pine, fog)) +
            dim(217, 120, 333, 120, brick) +
            t(276, 146, '总量少 2 份', brick) +
            band(204, '每减少 2 份气体，对应消耗 3 份氢气', true)
          )
        return (
          caption(24, '由气体总量的变化推算氢气的平均速率') +
          each(
            [
              ['总量减少', '0.8 mol'],
              ['消耗 H₂', '1.2 mol'],
              ['H₂ 浓度下降', '0.60 mol/L'],
            ],
            ([k, z], j) => {
              const y = 59 + 50 * j
              return (
                t(68, y, k, edge) +
                pad(189, y, z, 119, j ? pine : ink) +
                (j === 2
                  ? ''
                  : arrow(188, y + 9, 188, y + 30, teal) + t(291, y + 25, j ? '÷ 2.0 L' : '× 3/2', edge))
              )
            }
          ) +
          band(212, '0.60 ÷ 5 = 0.12，单位 mol/(L·min)', true)
        )
      },
      [
        [
          '找总量差',
          raw`起始总量为 $(1.0+3.0)\ \mathrm{mol}$。五分钟内总量减少 $4.0-3.2=0.8\ \mathrm{mol}$。`,
        ],
        [
          '扣除生成量',
          raw`按 $\ce{N2 + 3H2 <=> 2NH3}$，每消耗三份氢气，还消耗一份氮气，又生成两份氨，所以气体总量只减少两份。`,
        ],
        [
          '换算氢气速率',
          raw`氢气消耗 $0.8\times\dfrac32=1.2\ \mathrm{mol}$。先除以体积得到浓度下降量，再除以所用时间。`,
        ],
      ],
      238
    )
    workFigure(
      'C06-3_4',
      '恒温恒容密闭体系，二氧化氮与四氧化二氮共存，只有二氧化氮显色',
      (i) => {
        if (!i)
          return (
            caption(24, '密闭气室　2NO₂(g) ⇌ N₂O₄(g)') +
            viewingCell(89, 105, 'brown', 131, 103) +
            t(88, 186, '恒温、恒容', edge) +
            table(169, 58, 177, [
              ['NO₂', '显色'],
              ['N₂O₄', '无色'],
              ['两者', '均有'],
            ]) +
            caption(218, '哪项观测结果能单独作为平衡判据？')
          )
        if (i === 1)
          return (
            caption(22, '只有气体，质量不变，体积也不变') +
            rep(2, (j) => {
              const x = 94 + j * 172
              return (
                balance(x, 134, '质量不变', viewingCell(0, -42, j ? '#cd8263' : 'brown', 102, 77)) +
                t(x, 198, j ? '稍后' : '开始', edge)
              )
            }) +
            caption(228, '即使颜色还在改变，气体密度也不变', pine)
          )
        if (i === 2)
          return (
            caption(25, '若净反应向右，计量关系始终成立') +
            each([1, 2], (n, j) => {
              const y = 70 + 75 * j
              return (
                rep(2 * n, (a) => cell(34 + 43 * a + (2 - n) * 43, y, 40, 'NO₂', brick, warm, 13)) +
                arrow(194, y - 5, 229, y - 5, teal) +
                rep(n, (a) => cell(259 + 58 * a + (2 - n) * 29, y, 55, 'N₂O₄', edge, ice, 13))
              )
            }) +
            caption(213, '净消耗量与净生成量的比值与进度无关', pine)
          )
        return (
          caption(22, '同一气室、相同光照和光程，充分混合') +
          each(['#a34728', '#bc6142', '#d48660', '#d48660', '#d48660'], (c, j) =>
            viewingCell(46 + 67 * j, 88, c, 60, 83)
          ) +
          arrow(20, 146, 341, 146, edge) +
          t(53, 174, '时间', edge, 13) +
          dim(151, 164, 342, 164, teal) +
          t(247, 188, '颜色持续稳定', pine) +
          caption(222, '示例中只有 NO₂ 显色，颜色深浅反映其浓度')
        )
      },
      [
        ['排除始终不变的量', '只有气体且不逸出，气体总质量始终不变。体积也固定，密度在未平衡时同样不变。'],
        [
          '排除固定的比例',
          raw`若净反应向右，$\ce{NO2}$ 的净消耗量与 $\ce{N2O4}$ 的净生成量之比总是 $2:1$。达到平衡后两者的净变化量都为零。`,
        ],
        [
          '找能改变的量',
          raw`充分混合后，只有 $\ce{NO2}$ 显色。相同观测条件下颜色深浅持续不变，说明其浓度稳定，正逆反应速率相等。图中的颜色变化只示意一种可能的方向。`,
        ],
      ],
      244
    )
  }

  // C07 · These projections encode connectivity. The bond strokes are
  // beneath their atom symbols so ring size or label width cannot hide them.
  function molecule(cx, cy, atoms, bonds) {
    const palette = { H: pearl, C: graphite, O: 'rose', Br: 'clay', Cl: 'jade', N: 'azure' }
    const outer = (name) => ({ H: 12, C: 15, O: 14, Br: 17, Cl: 16, N: 14 })[name]
    return g(
      cx,
      cy,
      each(bonds, ([i, j, n = 1, col = edge]) => {
        const [x, y] = atoms[i],
          [u, v] = atoms[j]
        return inkBonds.bond(x, y, u, v, n, col, 5.6, col === edge ? 2.2 : 3)
      }) +
        each(atoms, ([x, y, name, col, size]) =>
          palette[name]
            ? atomSymbol(x, y, name, col || palette[name], size || outer(name))
            : cell(
                x,
                y + 5,
                size || 45,
                name,
                col || ink,
                col === brick ? warm : col === pine ? fog : white,
                15
              )
        )
    )
  }
  function ethene(x, y, sub = '', mark = false) {
    const a = [
        [-27, 0, 'C'],
        [27, 0, 'C'],
      ],
      b = [[0, 1, sub ? 1 : 2, mark ? brick : edge]]
    for (let j = 0; j < 2; j++) {
      const d = j ? 1 : -1
      for (let u of [-1, 1]) {
        b.push([j, a.length])
        a.push([d * (sub ? 27 : 50), u * 39, 'H'])
      }
      if (sub) {
        b.push([j, a.length, 1, mark && sub === 'Br' ? brick : edge])
        a.push([72 * d, 0, sub])
      }
    }
    return molecule(x, y, a, b)
  }
  function alkane(x, y, main, branches = [], step = 53, show = false) {
    const a = Array.from({ length: main }, (_, j) => [(j - (main - 1) / 2) * step, 0, 'C'])
    const b = Array.from({ length: main - 1 }, (_, j) => [j, j + 1])
    for (let [j, side] of branches) {
      b.push([j, a.length, 1, show ? pine : edge])
      a.push([a[j][0], 49 * side, 'C'])
    }
    if (show)
      a.forEach((node, j) => {
        const n = b.reduce((s, [u, v]) => s + Number(u === j || v === j), 0)
        node[2] = ['', 'CH₃', 'CH₂', 'CH', 'C'][n]
        node[3] = n === 1 ? pine : n === 4 ? graphite : edge
        node[4] = n === 4 ? 16 : n === 1 ? 42 : 39
      })
    return molecule(x, y, a, b)
  }
  function polyPair(x, y, { repeats = 1, bracket = false, show = false } = {}) {
    const dx = 53,
      h = dx * repeats
    return (
      l(x - h - 13, y, x + h + 13, y, edge, 2.6) +
      rep(repeats, (j) => {
        const u = x - h + 2 * dx * j
        return (
          rep(2, (k) =>
            cell(
              u + dx * (k + 0.5),
              y + 5,
              39,
              'CH₂',
              show && j === repeats >> 1 ? pine : ink,
              show && j === repeats >> 1 ? fog : white,
              14
            )
          ) + (show && j ? l(u - 7, y, u + 7, y, brick, 3.6) : '')
        )
      }) +
      (bracket
        ? p(`M${x - h + 8} ${y - 23}h-10v46h10M${x + h - 8} ${y - 23}h10v46h-10`, edge, 1.9) +
          t(x + h + 13, y + 34, 'n', edge, 15)
        : '')
    )
  }
  {
    fieldFigure(
      'C07-1',
      '先数原子的邻居，再读反应位置',
      '两种分子都含有两个碳。图中只表示连接方式。逐一核对每个碳的成键总数，双键按两个键计算。',
      (i) => {
        if (!i)
          return (
            caption(24, '每个碳对应四个共价键') +
            ethene(89, 104, 'H') +
            ethene(272, 104, '', true) +
            t(89, 184, '乙烷　C₂H₆', edge) +
            t(272, 184, '乙烯　C₂H₄', edge) +
            caption(220, '单键变成双键时，每个碳少连一个氢')
          )
        if (i === 1)
          return (
            caption(23, '比较乙烷中的一个氢被氯替代前后') +
            rep(2, (j) =>
              molecule(
                90 + 188 * j,
                104,
                [
                  [-56, 0, 'CH₃'],
                  [0, 0, 'CH₂'],
                  [51, 0, j ? 'Cl' : 'H'],
                ],
                [
                  [0, 1],
                  [1, 2, 1, brick],
                ]
              )
            ) +
            arrow(162, 104, 190, 104, teal) +
            t(141, 149, '原来的氢', edge) +
            t(303, 149, '新接上的氯', edge) +
            caption(186, '另有 Cl₂ 参与，生成 HCl，条件为光照') +
            band(219, '一氯取代示例　碳骨架不变', true)
          )
        if (i === 2)
          return (
            caption(25, '乙烯与 Br₂ 的加成') +
            ethene(75, 105, '', true) +
            arrow(147, 105, 168, 105, edge) +
            ethene(260, 105, 'Br', true) +
            caption(186, '碳碳双键变为单键，每个碳多接一个溴') +
            band(219, '四个氢都保留在原来的碳上', true)
          )
        return (
          caption(24, '聚乙烯长链中的一小段') +
          polyPair(180, 69, { repeats: 3, show: true }) +
          dim(128, 95, 232, 95, pine) +
          t(180, 118, '一个链节', pine) +
          polyPair(174, 160, { bracket: true }) +
          caption(223, '链节两侧的横线表示与相邻单元相连')
        )
      },
      [
        ['比较结构'],
        ['取代', '一氯取代时，一个氢被一个氯替换。碳与碳的连接没有改变。图中只示意一氯取代产物。'],
        [
          '加成',
          '乙烯加成时，双键中有一个键打开，两个碳各接一个溴。看反应类型时要检查有没有原来连着的原子被替换。',
        ],
        ['加聚', '许多乙烯分子通过打开双键中的一个键连接起来。聚乙烯的链节不含碳碳双键。图示忽略端基。'],
      ],
      243
    )
    workFigure(
      'C07-1_0',
      '乙烯与溴反应，得到 CH₂BrCH₂Br',
      (i) => {
        if (!i)
          return (
            caption(23, '反应物') +
            ethene(93, 94) +
            t(175, 98, '+', ink, 18) +
            stickPair(257, 94, 'Br', 'Br') +
            arrow(180, 151, 180, 170, teal) +
            caption(201, '题给产物　CH₂BrCH₂Br', edge, 15)
          )
        if (i === 1)
          return (
            caption(24, '固定碳原子的位置，先找氢有没有被替换') +
            ethene(180, 101, 'Br') +
            dim(140, 45, 220, 45, pine) +
            dim(140, 156, 220, 156, pine) +
            caption(202, '四个氢全部保留，两个碳仍彼此相连', pine)
          )
        return (
          caption(25, '把新接入的原子和改变的键标出来') +
          ethene(73, 103, '', true) +
          arrow(149, 103, 165, 103, edge) +
          ethene(259, 103, 'Br', true) +
          caption(174, '碳碳双键变单键，两个碳各加一个 Br') +
          band(208, '属于加成反应', true)
        )
      },
      [
        ['看原来的氢', '每个碳原先连两个氢，产物中仍各连两个。两个溴原子都进入产物，没有氢被替换。'],
        [
          '查碳碳键变化',
          raw`双键中的一个键打开，两个碳各形成一个碳溴键。这是加成反应，$\ce{CH2=CH2 + Br2 -> CH2BrCH2Br}$。`,
        ],
      ],
      230
    )
    workFigure(
      'C07-1_1',
      'C₄H₁₀ 的四个碳，要求不重复的碳骨架',
      (i) => {
        if (!i)
          return (
            caption(25, '给定分子式 C₄H₁₀') +
            rep(4, (j) => atomSymbol(72 + 72 * j, 79, 'C', graphite, 17)) +
            rep(10, (j) => atomSymbol(45 + 30 * j, 141, 'H', pearl, 12)) +
            caption(203, '先考虑碳之间的连接，再补氢')
          )
        if (i === 1)
          return (
            caption(24, '先把四个碳连成一条链') +
            alkane(180, 66, 4, [], 63, true) +
            molecule(
              180,
              137,
              [
                [-94, 18, 'C'],
                [-33, 18, 'C'],
                [30, 18, 'C'],
                [30, -29, 'C'],
              ],
              [
                [0, 1],
                [1, 2],
                [2, 3, 1, brick],
              ]
            ) +
            caption(209, '端点接支链仍可沿同一路径走过四个碳', pine)
          )
        return (
          caption(24, '最长链缩为三个碳，在中间接一个甲基') +
          alkane(176, 65, 3, [[1, 1]], 80, true) +
          t(176, 156, '中心碳连接三个碳，属于新骨架', edge) +
          band(204, '直链一种，支链一种，共两种', true)
        )
      },
      [
        [
          '排除重复',
          '先连一条四碳链。若在三碳链的端点加一个碳，能重新找到连续的四碳链，连接次序并没有变化。',
        ],
        [
          '缩短最长链',
          raw`在三碳链中间接一个甲基，得到 $\ce{CH3CH(CH3)CH3}$。四个碳彼此连通时，最长链至少有三个碳，因此不再缩短。`,
        ],
      ],
      229
    )
    workFigure(
      'C07-1_2',
      '140 kg 乙烯，转化率 80%，聚乙烯平均相对分子质量 56000，乙烯相对分子质量 28',
      (i) => {
        if (!i)
          return (
            caption(23, '整批与单条高分子链，分开记录') +
            table(24, 46, 312, [
              ['乙烯投料', '140 kg'],
              ['转化率', '80%'],
              ['乙烯相对分子质量', '28'],
              ['聚乙烯平均相对分子质量', '56 000'],
            ]) +
            caption(202, '问题问的是每条链平均有多少个链节')
          )
        if (i === 1)
          return (
            caption(24, '乙烯加聚不脱去小分子，忽略端基') +
            ethene(79, 103, '', true) +
            arrow(148, 103, 182, 103, teal) +
            polyPair(256, 103, { bracket: true }) +
            t(79, 183, '单体 C₂H₄', edge) +
            t(256, 183, '链节 C₂H₄', pine) +
            caption(213, '每个链节的相对质量也是 28')
          )
        return (
          caption(25, '把平均一条链按相同链节分组') +
          polyPair(180, 79, { repeats: 3, show: true }) +
          dim(127, 103, 233, 103, teal) +
          t(180, 128, '28', pine) +
          caption(166, '局部示意，长链两端还会延伸') +
          band(209, '平均链节数　56 000 ÷ 28 = 2 000', true)
        )
      },
      [
        ['确认每个链节', raw`乙烯的碳碳双键打开后形成新单键，链节仍含两个碳和四个氢。链节相对质量是 $28$。`],
        [
          '选单条链的数据',
          raw`忽略端基，平均聚合度为 $\dfrac{56000}{28}=2000$。$140\ \mathrm{kg}$ 与转化率用于求这批产品的总质量，不再乘入平均聚合度。`,
        ],
      ],
      231
    )

    workFigure(
      'C07-1_3',
      '同温同压，甲烷与乙烯混合气体 30 mL，燃烧产生 45 mL 二氧化碳',
      (i) => {
        if (!i)
          return (
            caption(22, '按同温同压下的气体体积比较') +
            t(62, 70, '混合气', edge) +
            pixelsBar(113, 48, 150, [[1, ice, 'CH₄ 与 C₂H₄']], 31) +
            t(308, 70, '30 mL', edge) +
            t(62, 138, 'CO₂', edge) +
            pixelsBar(113, 116, 225, [[1, fog, '45 mL']], 31) +
            caption(203, '另需判断原混合气中是否含有乙烯')
          )
        if (i === 1)
          return (
            caption(24, '每毫升甲烷给出 1 mL CO₂，乙烯给出 2 mL') +
            pixelsBar(
              28,
              59,
              300,
              [
                [30, ice, '假设全是甲烷　30'],
                [15, peach, '多出 15'],
              ],
              32
            ) +
            t(180, 119, '每把 1 mL 甲烷换成乙烯，就多 1 mL CO₂', edge, 13) +
            pixelsBar(
              28,
              146,
              200,
              [
                [15, fog, 'CH₄　15'],
                [15, warm, 'C₂H₄　15'],
              ],
              31
            ) +
            t(280, 167, '单位 mL', edge) +
            caption(209, '按碳守恒，甲烷和乙烯各为 15 mL', pine)
          )
        if (i === 2)
          return (
            caption(24, '完全燃烧所需氧气，体积单位 mL') +
            t(62, 67, 'CH₄', edge) +
            pixelsBar(
              113,
              47,
              140,
              [
                [15, ice, '15'],
                [15, ice, '15'],
              ],
              29
            ) +
            dim(113, 86, 253, 86, blue) +
            t(292, 67, '30', blue) +
            t(62, 127, 'C₂H₄', edge) +
            pixelsBar(
              113,
              107,
              210,
              [
                [1, fog, '15'],
                [1, fog, '15'],
                [1, fog, '15'],
              ],
              29
            ) +
            dim(113, 151, 323, 151, teal) +
            t(218, 176, '45', pine) +
            band(216, '需氧气　15 × 2 + 15 × 3 = 75 mL', true)
          )
        return (
          caption(24, '另取原混合气，比较溴水颜色') +
          tube(74, 154, '#eba457', 103, 43, 0.69) +
          arrow(120, 105, 238, 105, teal) +
          t(179, 87, '原混合气', edge) +
          tube(284, 154, 'water', 103, 43, 0.69) +
          t(74, 183, '橙黄色', edge) +
          t(284, 183, '褪色', edge) +
          caption(221, '给定两种气体中，乙烯在此条件下使溴水褪色', pine)
        )
      },
      [
        [
          '从碳守恒求组成',
          raw`设乙烯体积为 $x$ 毫升，按碳原子个数有 $(30-x)+2x=45$。所以乙烯为 $15$ mL，甲烷也为 $15$ mL。`,
        ],
        [
          '分别算需氧量',
          raw`完全燃烧，$\ce{CH4}$ 每份生成一份二氧化碳和两份水，消耗两份氧气。$\ce{C2H4}$ 每份生成两份二氧化碳和两份水，消耗三份氧气。`,
        ],
        [
          '回到原样检验',
          '另取原混合气检验。溴水褪色，在题设给出的两种组分中，支持含乙烯。燃烧后再取样已不能检验原来的乙烯。',
        ],
      ],
      236
    )
    workFigure(
      'C07-1_4',
      '链状烷烃含 12 个氢原子，不计立体异构时一氯代物只有一种',
      (i) => {
        if (!i)
          return (
            caption(25, '一分子含 12 个氢，碳原子数未知') +
            rep(12, (j) => atomSymbol(51 + (j % 6) * 52, 69 + 41 * Math.floor(j / 6), 'H', pearl, 13)) +
            t(180, 158, '一氯代物只有一种', edge, 16) +
            caption(197, '还要比较等物质的量时与乙烯的耗氧量')
          )
        if (i === 1)
          return (
            caption(24, '链状烷烃　2n + 2 = 12') +
            alkane(180, 53, 5, [], 52) +
            dash(39, 76, 320, 76) +
            alkane(79, 151, 4, [[1, 1]], 36) +
            alkane(
              269,
              151,
              3,
              [
                [1, 1],
                [1, -1],
              ],
              46
            ) +
            caption(235, 'C₅H₁₂ 的三种碳骨架，只画碳原子的连接')
          )
        if (i === 2)
          return (
            caption(23, '中心碳不连氢，四个甲基等价') +
            alkane(
              180,
              115,
              3,
              [
                [1, -1],
                [1, 1],
              ],
              67,
              true
            ) +
            caption(204, '任一氢被氯替换，得到同一连接方式', pine) +
            band(238, '结构简式　C(CH₃)₄', true)
          )
        return (
          caption(24, '完全燃烧，每摩尔烃需要的氧气') +
          t(53, 76, 'C₅H₁₂', edge, 15) +
          pixelsBar(
            96,
            54,
            248,
            [
              [5, ice, '碳　5 mol'],
              [3, fog, '氢　3 mol'],
            ],
            30
          ) +
          t(53, 140, 'C₂H₄', edge, 15) +
          pixelsBar(
            96,
            118,
            93,
            [
              [2, ice, '2'],
              [1, fog, '1'],
            ],
            30
          ) +
          caption(186, '每摩尔碳原子需 1 mol O₂，每四摩尔氢原子需 1 mol O₂') +
          band(231, '等物质的量完全燃烧，耗氧量之比为 8∶3', true)
        )
      },
      [
        ['由氢数求分子式', raw`$\ce{C_nH_{2n+2}}$ 中 $2n+2=12$，得 $n=5$。先列出五个碳能组成的三种骨架。`],
        [
          '按氢的环境筛选',
          '直链及只有一个甲基作支链的结构均有不等价的氢。中心碳接四个等价甲基时，十二个氢等价，一氯代物只有一种。',
        ],
        [
          '核对氧气的系数',
          raw`一摩尔 $\ce{C_xH_y}$ 完全燃烧需要 $(x+y/4)$ mol 氧气。两者分别为 $5+12/4=8$ 和 $2+4/4=3$。`,
        ],
      ],
      253
    )
  }

  // Esterification bookkeeping for ordinary acetic acid and ethanol.
  // Highlight the acid OH and the hydroxyl hydrogen of the alcohol.
  function acidAt(x, y, mark = false) {
    return molecule(
      x,
      y,
      [
        [-56, 0, 'CH₃'],
        [0, 0, 'C'],
        [0, -43, 'O'],
        [49, 0, 'O'],
        [85, 0, 'H'],
      ],
      [
        [0, 1],
        [1, 2, 2],
        [1, 3, 1, mark ? brick : edge],
        [3, 4],
      ]
    )
  }
  function alcoholAt(x, y, mark = false) {
    return molecule(
      x,
      y,
      [
        [-36, 0, 'H'],
        [0, 0, 'O'],
        [51, 0, 'CH₂'],
        [110, 0, 'CH₃'],
      ],
      [
        [0, 1, 1, mark ? brick : edge],
        [1, 2],
        [2, 3],
      ]
    )
  }
  function esterAt(x, y) {
    return molecule(
      x,
      y,
      [
        [-56, 0, 'CH₃'],
        [0, 0, 'C'],
        [0, -43, 'O'],
        [49, 0, 'O'],
        [102, 0, 'CH₂'],
        [161, 0, 'CH₃'],
      ],
      [
        [0, 1],
        [1, 2, 2],
        [1, 3, 1, teal],
        [3, 4],
        [4, 5],
      ]
    )
  }
  function progression(start, steps) {
    return each(steps, ([name, at, val, col], i) => {
      const top = start + 48 * i
      return (
        t(60, top + 17, name, edge, 14) +
        r(109, top, 224, 24, ice) +
        r(109, top, 224 * at, 24, col || mint) +
        t(109 + 112 * at, top + 17, val, ink, 14)
      )
    })
  }
  {
    function sites(mark) {
      return (
        caption(24, mark ? '红线表示按酯化反应拆开的键' : '乙酸含羧基，乙醇含醇羟基') +
        (mark ? chip(159, 74, 78, 46, warm, 4) + chip(129, 142, 37, 39, warm, 4) : '') +
        acidAt(129, 96, mark) +
        alcoholAt(183, 161, mark) +
        pad(299, 99, '乙酸', 66) +
        pad(55, 165, '乙醇', 66) +
        (mark ? p('M151 79L157 111M161 145L169 177', brick, 1.8, 'none', '4 3') : '') +
        caption(216, mark ? '乙酸给出羟基，乙醇给出羟基上的氢' : '结构图只示意连接方式')
      )
    }
    fieldFigure(
      'C07-2',
      '酯中的氧从哪里来',
      '比较乙酸和乙醇。羧基中的羟基与醇羟基所处的化学环境不同，不能只根据都有氧氢键来判断性质。',
      (i) => {
        if (i < 2) return sites(i === 1)
        if (i === 2)
          return (
            caption(23, '以乙酸与乙醇的酯化为例') +
            esterAt(126, 94) +
            pad(81, 165, '乙酸乙酯', 100, pine) +
            t(175, 166, '+', edge, 19) +
            waterSticks(273, 144, false, 1, 38) +
            t(275, 196, '水', edge) +
            caption(222, '酯基里的碳氧单键由羧基碳与醇氧相连', pine)
          )
        return (
          caption(24, '乙酸足量，乙醇转化率 60%') +
          progression(60, [
            ['乙醇起始', 1, '0.20 mol'],
            ['乙醇转化', 0.6, '0.12 mol'],
            ['生成酯', 0.6, '0.12 mol'],
          ]) +
          caption(220, '还未扣除分离时可能损失的酯')
        )
      },
      [
        ['辨认官能团'],
        ['从哪里断', '用“酸脱羟基，醇脱氢”追踪这个反应的原子去向。图中浅色底的羟基和氢合成一分子水。'],
        [
          '怎样连接',
          raw`酸催化下，乙酸与乙醇发生可逆酯化反应，生成 $\ce{CH3COOC2H5}$ 和 $\ce{H2O}$。绿色键把羧基的碳与来自醇的氧相连。`,
        ],
        [
          '对应反应量',
          raw`在只发生该反应且起始无酯时，每转化一摩尔乙醇生成一摩尔酯。按转化率计算，生成 $0.20\times60\%=0.12\ \mathrm{mol}$ 的酯。`,
        ],
      ],
      240
    )
    function acidPair(on) {
      return rep(2, (j) => {
        const x = 87 + 186 * j
        return (
          (on ? pipette(x, 65) : '') +
          tube(x, 164, 'water', 91, 39, 0.66, on && j ? bubbles(0, -20, 7, blue, 5) : '') +
          t(x, 190, j ? '乙酸水溶液' : '乙醇水溶液', edge) +
          t(x, 218, on ? (j ? '放出 CO₂' : '无此气泡') : j ? 'CH₃COOH' : 'CH₃CH₂OH', on && j ? pine : edge)
        )
      })
    }
    workFigure(
      'C07-2_0',
      '用一种试剂区分乙醇和乙酸的水溶液',
      (i) => {
        if (!i) return caption(24, '待区分的两种无色样品') + acidPair(false)
        if (i === 1) return sites(false) + dim(109, 121, 229, 121, teal) + dim(124, 184, 199, 184, teal)
        return pad(180, 52, 'NaHCO₃ 溶液', 121, pine) + acidPair(true)
      },
      [
        [
          '找性质差异',
          raw`乙酸的羧基能电离出 $\ce{H+}$，乙醇的羟基不表现同样的酸性。可选能与乙酸反应放出气体的试剂。`,
        ],
        [
          '把差异变成现象',
          raw`选 $\ce{NaHCO3}$ 溶液。$\ce{CH3COOH + HCO3- -> CH3COO- + CO2 ^ + H2O}$。乙醇无相同现象。`,
        ],
      ],
      239
    )
    workFigure(
      'C07-2_1',
      '铜催化、加热下，0.40 mol 乙醇被氧气氧化成乙醛和水',
      (i) => {
        if (!i)
          return (
            caption(23, '部分氧化生成乙醛，另有水生成') +
            pad(88, 68, '乙醇 0.40 mol', 139) +
            t(178, 68, '+', edge, 17) +
            pad(267, 68, '氧气', 111) +
            arrow(178, 87, 178, 141, teal) +
            t(254, 117, '铜催化、加热', edge) +
            pad(89, 168, 'CH₃CHO', 139) +
            t(178, 168, '+', edge, 17) +
            pad(267, 168, 'H₂O', 111) +
            caption(209, '求按此反应消耗的氧气量')
          )
        if (i === 1)
          return (
            caption(23, '一个乙醇分子转为乙醛，组成中少两个氢') +
            molecule(
              78,
              105,
              [
                [-48, 0, 'CH₃'],
                [0, 0, 'C'],
                [0, -42, 'H'],
                [0, 42, 'H'],
                [44, 0, 'O'],
                [78, 0, 'H'],
              ],
              [
                [0, 1],
                [1, 2],
                [1, 3, 1, brick],
                [1, 4],
                [4, 5, 1, brick],
              ]
            ) +
            arrow(179, 105, 200, 105, teal) +
            molecule(
              286,
              105,
              [
                [-53, 0, 'CH₃'],
                [0, 0, 'C'],
                [0, -42, 'H'],
                [44, 0, 'O'],
              ],
              [
                [0, 1],
                [1, 2],
                [1, 3, 2, teal],
              ]
            ) +
            caption(180, '生成一分子水，还需补入一个氧原子') +
            caption(214, '示意组成变化，不表示反应历程')
          )
        return (
          caption(25, '2CH₃CH₂OH + O₂ → 2CH₃CHO + 2H₂O') +
          rep(2, (j) => {
            const y = 63 + j * 65
            return (
              t(52, y + 18, j ? 'O₂' : '乙醇', edge) +
              rep(2 - j, (a) => cell(152 + a * 114, y + 18, 110, '0.20 mol', j ? pine : edge, j ? fog : ice))
            )
          }) +
          band(207, '消耗氧气　0.40 ÷ 2 = 0.20 mol', true)
        )
      },
      [
        [
          '按水补足氢和氧',
          '由分子组成看，乙醇转为乙醛时少两个氢，恰好对应一分子水。每个乙醇分子需再配一个来自氧气的氧原子。',
        ],
        [
          '按系数换算',
          raw`铜催化、加热条件下，每两摩尔乙醇按题给反应消耗一摩尔氧气。题中 $0.40$ mol 是已转化的乙醇量。`,
        ],
      ],
      235
    )
    function layers() {
      return (
        vessel(
          89,
          181,
          128,
          128,
          0.66,
          'water',
          r(3, 23, 122, 21, '#fdfefa') + r(3, 22, 122, 1.5, gray) + r(3, 43, 122, 1.6, teal),
          false
        ) +
        p('M100 86H171V73H194', edge, 1.5) +
        t(267, 78, '富含乙酸乙酯', edge) +
        p('M102 133H193', edge, 1.5) +
        t(262, 138, '水相', edge) +
        t(261, 169, '含可溶性盐', edge)
      )
    }
    workFigure(
      'C07-2_2',
      '粗酯含乙酸、乙醇，采用饱和碳酸钠溶液洗涤并分液',
      (i) => {
        if (!i)
          return (
            caption(24, '粗品与洗涤液') +
            cabinet(15, 53, 145, 121, ice) +
            t(87, 85, '乙酸乙酯', ink, 15) +
            t(87, 118, '乙酸', edge) +
            t(87, 150, '乙醇', edge) +
            t(178, 118, '+', edge, 18) +
            vessel(267, 175, 119, 110, 0.74, 'water', '', false) +
            t(267, 133, '饱和 Na₂CO₃', ink, 14) +
            t(267, 158, '溶液', edge, 14) +
            caption(213, '洗涤后分液，分别追踪三种有机物')
          )
        if (i === 1)
          return (
            caption(23, '先追踪两种杂质') +
            rep(2, (j) => {
              const y = 73 + 71 * j
              return (
                pad(64, y, j ? '乙醇' : '乙酸', 92) +
                arrow(116, y - 5, 181, y - 5, teal) +
                t(148, y - 21, j ? '溶解' : '中和', edge, 13) +
                pad(260, y, j ? '进入水相' : '乙酸钠', 138, pine)
              )
            }) +
            caption(210, '乙酸变成易溶于水的盐，乙醇也易溶于水', pine)
          )
        return (
          caption(24, '分层示意，层高不表示实际体积') +
          layers() +
          caption(217, '饱和盐溶液有助于减少酯在水相中的溶解', pine)
        )
      },
      [
        ['分清两种去杂方式', '碳酸钠中和乙酸，生成易溶于水的乙酸钠。乙醇与水互溶，能从酯相转移到洗涤液中。'],
        [
          '解释容易分层',
          '乙酸乙酯在饱和碳酸钠溶液中的溶解度较低，有利于分层和回收。此处要保留酯，不能以使其水解为目的。',
        ],
      ],
      235
    )

    workFigure(
      'C07-2_3',
      '12.0 g 乙酸与 13.8 g 乙醇酯化，乙酸转化率 75%，分离损失 10%',
      (i) => {
        if (!i)
          return (
            caption(24, '每生成 1 mol 酯，各消耗 1 mol 酸和醇') +
            table(26, 44, 308, [
              ['乙酸', '12.0 g　60 g/mol'],
              ['乙醇', '13.8 g　46 g/mol'],
              ['乙酸乙酯', '88 g/mol'],
            ]) +
            pad(85, 166, '乙酸转化 75%', 139) +
            arrow(160, 161, 197, 161, teal) +
            pad(273, 166, '酯损失 10%', 139) +
            caption(209, '分离损失按已生成的酯计算')
          )
        if (i === 1)
          return (
            caption(25, '先按质量和摩尔质量换算投料') +
            t(53, 79, '乙酸', edge) +
            pixelsBar(101, 59, 154, [[1, warm, '0.20 mol']], 30) +
            t(53, 132, '乙醇', edge) +
            pixelsBar(
              101,
              112,
              231,
              [
                [2, ice, '0.20 mol'],
                [1, line, '0.10'],
              ],
              30
            ) +
            dash(255, 51, 255, 159, brick) +
            caption(197, '乙酸是限量原料，乙醇过量', pine, 14)
          )
        if (i === 2)
          return (
            caption(24, '乙酸转化 75%，酯按 1∶1 生成') +
            pixelsBar(
              29,
              57,
              302,
              [
                [0.75, mint, '乙酸转化 0.15 mol'],
                [0.25, ice, '未转化'],
              ],
              32
            ) +
            arrow(142, 98, 142, 127, teal) +
            pixelsBar(29, 136, 226.5, [[1, fog, '酯　0.15 mol']], 30) +
            band(208, '分离前酯质量　0.15 × 88 = 13.2 g', true)
          )
        return (
          caption(24, '分离时保留 90% 的酯') +
          dim(27, 55, 333, 55, edge) +
          pixelsBar(
            27,
            73,
            306,
            [
              [9, mint, '回收部分'],
              [1, peach],
            ],
            35
          ) +
          t(176, 47, '13.2 g', edge) +
          p('M318 110V138H281', brick, 1.5) +
          t(226, 143, '损失 10%', brick) +
          band(205, '13.2 × 90% = 11.88 g', true)
        )
      },
      [
        [
          '按物质的量比较',
          raw`$n(\text{乙酸})=12.0/60=0.20\ \mathrm{mol}$，$n(\text{乙醇})=13.8/46=0.30\ \mathrm{mol}$。等物质的量反应，乙酸先达到理论上限。`,
        ],
        [
          '计算生成量',
          raw`实际转化的乙酸为 $0.20\times75\%=0.15\ \mathrm{mol}$。相应的酯质量是 $0.15\times88=13.2\ \mathrm g$。`,
        ],
        ['扣除分离损失', raw`分离回收率为 $1-10\%=90\%$。只对已生成的酯计这一次损失，转化率已在上一步使用。`],
      ],
      230
    )
    workFigure(
      'C07-2_4',
      '10.6 g 乙醇和乙酸的混合物遇足量碳酸氢钠，气体折合标准状况为 1.12 L',
      (i) => {
        if (!i)
          return (
            caption(24, '原样只含乙醇和乙酸') +
            vessel(68, 142, 90, 92, 0.71, 'water', '', false) +
            t(69, 173, '10.6 g', edge) +
            arrow(125, 100, 222, 100, teal) +
            t(174, 65, '足量', edge) +
            t(174, 87, 'NaHCO₃', edge) +
            viewingCell(283, 99, 'clear', 100, 75) +
            t(282, 172, '1.12 L 气体', edge) +
            caption(212, '气体体积折合标准状况，全部收集')
          )
        if (i === 1)
          return (
            caption(23, '乙酸与碳酸氢根反应放出 CO₂') +
            t(180, 60, 'CH₃COOH + HCO₃⁻ → CH₃COO⁻ + H₂O + CO₂', ink, 14) +
            pad(86, 106, '乙酸', 132) +
            dim(155, 102, 205, 102, edge) +
            pad(276, 106, 'CO₂', 126) +
            t(179, 91, '1∶1', edge) +
            t(86, 149, '0.050 mol', pine) +
            t(276, 149, '0.050 mol', edge) +
            band(207, '1.12 L ÷ (22.4 L/mol) = 0.050 mol', true)
          )
        return (
          caption(23, '乙酸质量　0.050 × 60 = 3.0 g') +
          t(180, 55, '原样 10.6 g', edge) +
          dim(21, 68, 339, 68, edge) +
          pixelsBar(
            21,
            85,
            318,
            [
              [3, warm, '乙酸'],
              [7.6, fog, '乙醇'],
            ],
            31
          ) +
          t(66, 144, '3.0 g', brick) +
          t(227, 144, '7.6 g', pine) +
          band(203, '乙醇质量　10.6 − 3.0 = 7.6 g', true)
        )
      },
      [
        [
          '把气体量换成乙酸量',
          raw`只有乙酸与碳酸氢根反应放出二氧化碳。每摩尔乙酸对应一摩尔气体。按题给摩尔体积，气体为 $0.050\ \mathrm{mol}$。`,
        ],
        [
          '从总质量减去乙酸',
          raw`气体由乙酸与碳酸氢钠反应产生，不能直接用气体质量去减。先用乙酸摩尔质量算出乙酸的 $3.0$ g，再由原样总质量求乙醇。`,
        ],
      ],
      233
    )
  }

  // Distinguish a reagent test for an unreacted substrate from a different
  // test for reducing products. A negative result is never drawn as a clean
  // blue copper solution after heating: only the specified signal is recorded.
  function peptide(x, y, state = 'fold') {
    const fold = [
      [-52, 11],
      [-41, -12],
      [-18, -15],
      [-2, 8],
      [22, 11],
      [44, -8],
      [22, -24],
      [2, -43],
      [-18, -57],
    ]
    const colors = ['jade', 'ochre', 'azure', 'rose', 'ochre', 'jade', 'iris', 'azure', 'rose']
    const pts =
      state === 'fold'
        ? fold
        : Array.from({ length: 9 }, (_, j) => [(j - 4) * (state === 'cut' ? 32 : 28), j % 2 ? 10 : -10])
    return g(
      x,
      y,
      (state === 'cut' ? '' : rep(8, (j) => l(...pts[j], ...pts[j + 1], steel[1], 3.1))) +
        each(pts, ([u, v], j) => ball(u, v, 10, colors[j]))
    )
  }
  function starch(x, y, n = 5, k = 1, end = false) {
    const a = Array.from({ length: n }, (_, j) => [(j - (n - 1) / 2) * (end ? 50 : 34), j % 2 ? 8 : 0])
    return g(
      x,
      y,
      (end ? '' : rep(n - 1, (j) => l(...a[j], ...a[j + 1], edge, 3))) +
        each(a, ([u, v]) => panel(u - 11, v - 11, 22, 22, 'sand', 4)),
      0,
      k
    )
  }
  function starchEvidence(x, y, iodine = true, blueMark = true) {
    return iodine
      ? tube(x, y, blueMark ? '#283f83' : '#c88a41', 81, 37, 0.63)
      : sedimentTube(x, y, '#e5f2f0', '#b84f2d', 37, 81, 0.63)
  }
  {
    const oil = (x, y, water = false) => {
      const gap = water ? 57 : 64,
        a = [
          [0, -gap, 'CH₂'],
          [0, 0, 'CH'],
          [0, gap, 'CH₂'],
        ],
        b = [
          [0, 1],
          [1, 2],
        ]
      for (let j = 0; j < 3; j++) {
        const z = gap * (j - 1),
          o = a.length
        a.push([59, z, water ? 'OH' : 'O'])
        b.push([j, o])
        if (!water) {
          a.push([119, z, 'C', graphite, 12], [119, z - 34, 'O', 'rose', 11], [181, z, ['R₁', 'R₂', 'R₃'][j]])
          b.push([o, o + 1, 1, brick], [o + 1, o + 2, 2], [o + 1, o + 3])
        }
      }
      return molecule(x, y, a, b)
    }
    function twin(top = 134) {
      return rep(2, (j) => {
        const x = 80 + 200 * j
        return (
          t(x, top - 99, j ? '碱性，新制 Cu(OH)₂' : '碘液', edge, 13) +
          starchEvidence(x, top, !j) +
          t(x, top + 27, j ? '砖红色沉淀' : '显蓝色', j ? brick : blue)
        )
      })
    }
    fieldFigure(
      'C07-3',
      '两份样品，分别回答两个问题',
      '酸催化水解后冷却，在同一时刻取样并分为两份。先想清楚要检验的是剩余原料，还是新生成的还原糖。',
      (i) => {
        if (!i)
          return (
            pad(180, 31, '冷却后的试样', 170) +
            p('M180 45V65H82V86M180 65H278V86', edge, 2) +
            rep(2, (j) => {
              const x = 82 + 196 * j
              return (
                tube(x, 160, 'water', 73, 36, 0.69) +
                t(x, 188, j ? '乙　查还原糖' : '甲　查淀粉', edge) +
                t(x, 219, j ? '先调至碱性' : '加碘液', pine)
              )
            })
          )
        if (i < 3)
          return (
            caption(24, i === 1 ? '甲　冷却后加碘液' : '乙　先调至碱性，再与新制 Cu(OH)₂ 共热') +
            starchEvidence(77, 152, i === 1) +
            arrow(117, 115, 168, 115, teal) +
            t(252, 91, i === 1 ? '显蓝色' : '有砖红色沉淀', i === 1 ? blue : brick, 15) +
            t(252, 135, i === 1 ? '仍检出淀粉' : '有还原性物质', edge) +
            caption(184, i === 1 ? '淀粉与碘的显色反应' : '砖红色固体为 Cu₂O') +
            caption(219, i === 1 ? '不能凭蓝色判断有没有水解产物' : '有还原性还要排查原样中的干扰')
          )
        return (
          caption(23, '设置原样对照，同法检测还原性') +
          table(
            28,
            56,
            304,
            [
              ['原样', '未检出'],
              ['水解后', '检出'],
              ['水解后淀粉', '仍检出'],
            ],
            2
          ) +
          caption(173, '若无其他干扰，支持已发生部分水解', pine) +
          caption(214, '不能从定性现象算出准确的转化率')
        )
      },
      [
        ['分样'],
        [
          '查剩余原料',
          '碘液遇淀粉显蓝色。还能显蓝，说明仍有可检出的淀粉。此项检验本身不能回答有没有生成还原糖。',
        ],
        [
          '查还原性',
          raw`残酸会消耗 $\ce{Cu(OH)2}$。另取一份先调至碱性，再与新制 $\ce{Cu(OH)2}$ 共热。砖红色 $\ce{Cu2O}$ 可作为还原性证据。`,
        ],
        [
          '与原样对照',
          '原样若已有葡萄糖，也能出现还原性检验的阳性现象。检验条件相同且无其他干扰时，结合处理前后的变化和残余淀粉进行判断。',
        ],
      ],
      239
    )
    workFigure(
      'C07-3_0',
      '比较蛋白质、淀粉、油脂和葡萄糖的水解能力及产物',
      (i) => {
        if (!i)
          return (
            caption(25, '完全水解后的产物应怎样配对？') +
            rep(4, (j) => {
              const x = 17 + (j % 2) * 168,
                y = 51 + Math.floor(j / 2) * 82
              return (
                cabinet(x, y, 158, 63, j === 1 || j === 2 ? warm : ice) +
                t(x + 41, y + 37, ['蛋白质', '淀粉', '油脂', '葡萄糖'][j], edge) +
                arrow(x + 80, y + 32, x + 105, y + 32, teal) +
                t(x + 130, y + 38, '?', edge, 16)
              )
            })
          )
        if (i === 1)
          return (
            caption(24, '先辨认淀粉和葡萄糖') +
            starch(180, 62) +
            t(73, 65, '淀粉', edge) +
            arrow(180, 91, 180, 122, teal) +
            t(237, 116, '彻底水解', edge, 13) +
            starch(180, 147, 5, 1, true) +
            caption(191, '方块示意链节和水解后的葡萄糖') +
            caption(221, '葡萄糖是单糖，不能再水解成更简单的糖', pine)
          )
        return (
          caption(22, '再看蛋白质与油脂') +
          peptide(75, 104) +
          arrow(135, 77, 176, 77, teal) +
          pad(264, 82, '氨基酸', 124, pine) +
          t(64, 149, '蛋白质', edge) +
          dash(17, 162, 343, 162) +
          pad(65, 199, '油脂', 76) +
          arrow(112, 194, 174, 194, teal) +
          t(142, 184, '酸性', edge, 13) +
          pad(264, 199, '甘油与高级脂肪酸', 150, pine)
        )
      },
      [
        [
          '排查糖类',
          '淀粉彻底水解的产物为葡萄糖。葡萄糖是单糖。乙醇可与发酵有关，不能作为淀粉直接水解的产物。',
        ],
        ['看组成单元', '普通蛋白质的肽链彻底水解得到氨基酸。油脂在酸性条件下彻底水解得到甘油和高级脂肪酸。'],
      ],
      240
    )
    workFigure(
      'C07-3_1',
      '区分油脂和蛋白质的结构、碱性水解和受热变化',
      (i) => {
        if (!i)
          return (
            caption(24, '两种不同的观察') +
            rep(2, (j) => {
              const x = 90 + 180 * j
              return (
                vessel(x, 144, 117, 83, 0.66, j ? '#f4f2e4' : '#efd285', '', false) +
                t(x, 176, j ? '鸡蛋清' : '油脂', edge) +
                t(x, 206, j ? '受热后加水' : '与 NaOH 反应', edge)
              )
            })
          )
        if (i === 1)
          return (
            caption(24, '油脂分子是高级脂肪酸的甘油三酯') +
            oil(82, 141) +
            caption(239, '红色单键位于三个酯基中') +
            caption(262, 'R₁、R₂、R₃ 表示烃基，可相同也可不同')
          )
        if (i === 2)
          return (
            caption(24, 'NaOH 溶液中充分水解') +
            oil(43, 118, true) +
            t(156, 123, '+', edge, 20) +
            rep(3, (j) =>
              cell(249, 66 + 57 * j, 142, ['R₁COO⁻ Na⁺', 'R₂COO⁻ Na⁺', 'R₃COO⁻ Na⁺'][j], pine, fog, 15)
            ) +
            t(74, 212, '甘油', edge) +
            t(249, 212, '高级脂肪酸钠', edge) +
            caption(239, '油脂的碱性水解称为皂化反应', pine)
          )
        return (
          caption(22, '蛋白质受热变性与彻底水解') +
          t(180, 53, '变性的一个示意，肽链仍相连', edge, 13) +
          peptide(180, 87, 'unfold') +
          dash(22, 123, 339, 123) +
          t(180, 152, '肽键全部水解，产生氨基酸', edge, 13) +
          peptide(180, 187, 'cut') +
          caption(234, '小球只示意各残基的种类与次序')
        )
      },
      [
        ['看油脂的键', '油脂含酯基。三个高级脂肪酸残基与一个甘油部分相连，不能因此把油脂归为天然高分子。'],
        ['在碱中水解', '油脂与氢氧化钠溶液充分反应生成甘油和高级脂肪酸钠。三个酯基可对应三份羧酸盐。'],
        [
          '辨析受热变性',
          '鸡蛋清受热凝固后，通常不能靠加水恢复原状。变性改变蛋白质的空间结构，不必把肽键全部切断。',
        ],
      ],
      278
    )
    workFigure(
      'C07-3_2',
      '酸催化水解后冷却分样，碘液显蓝色，另一份调至碱性与新制氢氧化铜共热出现砖红色沉淀',
      (i) => {
        if (!i)
          return (
            caption(22, '同一次取样，分开检验') +
            twin(151) +
            caption(209, '右管先调至碱性再共热，原样无其他还原性物质')
          )
        if (i === 1)
          return (
            twin(128) +
            t(80, 190, '仍有淀粉', blue) +
            t(280, 190, '有还原性产物', brick) +
            caption(223, '同一时刻，原料和产物都有检出')
          )
        return (
          caption(24, '若未开始，不能解释新出现的还原性') +
          table(
            22,
            50,
            316,
            [
              ['尚未发生水解', '与砖红色沉淀矛盾'],
              ['已发生部分水解', '两种现象都符合'],
              ['已经完全水解', '与蓝色矛盾'],
            ],
            1
          ) +
          caption(167, '有产物且有原料，说明水解尚未完全', pine) +
          caption(211, '没有定量数据，不能断定恰好转化一半')
        )
      },
      [
        [
          '两份证据分别判断',
          raw`加碘液显蓝色说明仍能检出淀粉。碱性条件下产生砖红色 $\ce{Cu2O}$，结合题设对原样的限定，可判断生成了具有还原性的物质。`,
        ],
        [
          '同时满足两项检验',
          '单看产物不足以判定完全水解。两项现象一起说明已发生部分水解，不能据此算转化率。',
        ],
      ],
      240
    )

    workFigure(
      'C07-3_3',
      '200 g 原料含淀粉 81%，完全水解后回收葡萄糖的 85%，链节和葡萄糖的摩尔质量为 162 和 180 g/mol',
      (i) => {
        if (!i)
          return (
            caption(24, '只考虑淀粉完全水解，各阶段分开读') +
            pixelsBar(
              26,
              53,
              308,
              [
                [81, ice, '淀粉占 81%'],
                [19, line, '杂质'],
              ],
              28
            ) +
            dim(26, 92, 334, 92, edge) +
            t(180, 118, '原料总质量 200 g', edge) +
            table(25, 139, 310, [
              ['链节', '162 g/mol'],
              ['葡萄糖', '180 g/mol'],
              ['葡萄糖回收率', '85%'],
            ])
          )
        if (i === 1)
          return (
            caption(22, '先从总质量中扣除不反应的杂质') +
            pixelsBar(
              25,
              60,
              310,
              [
                [162, mint, '淀粉　162 g'],
                [38, line, '38 g'],
              ],
              35
            ) +
            dim(25, 110, 276.1, 110, pine) +
            t(150, 143, '162 ÷ 162 = 1', pine, 16) +
            band(201, '相当于 1 mol 淀粉链节', true)
          )
        if (i === 2)
          return (
            caption(23, '每个链节按消耗一个水分子计') +
            t(180, 56, '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆', ink, 15) +
            pixelsBar(
              29,
              86,
              302,
              [
                [162, ice, '链节　162 g'],
                [18, peach],
              ],
              28
            ) +
            p('M316 79V69H289', brick, 1.6) +
            t(275, 74, '水 18 g', brick, 13, 'end') +
            arrow(180, 121, 180, 143, teal) +
            pixelsBar(29, 151, 302, [[180, mint, '葡萄糖　180 g']], 30) +
            caption(214, '增加的质量来自参与反应的水')
          )
        return (
          caption(24, '按已生成的葡萄糖算回收量') +
          dim(24, 52, 336, 52, edge) +
          pixelsBar(
            24,
            72,
            312,
            [
              [85, mint, '回收 85%'],
              [15, peach],
            ],
            35
          ) +
          t(157, 145, '153 g', pine, 16) +
          t(312, 145, '27 g', brick, 15) +
          band(198, '180 g × 85% = 153 g', true)
        )
      },
      [
        [
          '从原料提取链节数',
          raw`$200\times81\%=162\ \mathrm g$。按每摩尔链节 $162$ g 计，相当于 $1$ mol 链节，不能写成一摩尔淀粉分子。`,
        ],
        [
          '水参与反应',
          raw`按题给总反应，$1$ mol 链节生成 $1$ mol 葡萄糖，即 $180$ g。差出的 $18$ g 来自水。`,
        ],
        ['回收到成品', raw`回收率作用于生成的葡萄糖。最终回收 $180\times85\%=153\ \mathrm g$。`],
      ],
      239
    )
    workFigure(
      'C07-3_4',
      '候选为葡萄糖、蔗糖、淀粉。原样遇碘液不显蓝色，还原糖检验阴性，充分水解后还原糖检验阳性',
      (i) => {
        if (!i)
          return (
            caption(23, '候选为葡萄糖、蔗糖或淀粉中的一种') +
            each(
              [
                ['原样', '不显蓝色'],
                ['原样', '无砖红色'],
                ['水解后', '有砖红色'],
              ],
              ([s, m], j) => {
                const x = 61 + j * 119
                return (
                  t(x, 54, s, edge) +
                  (j === 1
                    ? camera(x - 46, 87, 92, 44, t(x, 116, '未观察到', edge, 14))
                    : starchEvidence(x, 149, !j, false)) +
                  t(x, 182, j ? '还原性检验' : '碘液', edge, 13) +
                  t(x, 211, m, j === 2 ? brick : ink)
                )
              }
            ) +
            caption(243, '后两栏仅记录有无砖红色沉淀')
          )
        if (i === 1)
          return (
            caption(24, '先用原样的两次检验排除') +
            table(
              24,
              51,
              312,
              [
                ['淀粉', '加碘液本应显蓝色'],
                ['葡萄糖', '本应有砖红色沉淀'],
                ['蔗糖', '符合两次阴性结果'],
              ],
              2
            ) +
            caption(171, '还要检查水解后出现的还原性') +
            caption(213, '以试剂有效、检验条件合适、样品足量为前提')
          )
        return (
          caption(23, '蔗糖水解得到葡萄糖和果糖') +
          pad(178, 61, '酸催化充分水解', 170) +
          arrow(178, 72, 178, 97, teal) +
          pad(178, 125, '先加碱调至碱性', 190, pine) +
          arrow(178, 138, 178, 162, teal) +
          pad(178, 189, '与新制 Cu(OH)₂ 共热', 234) +
          caption(230, '残留的酸会消耗检验用的 Cu(OH)₂', brick)
        )
      },
      [
        [
          '排除两种原样',
          '淀粉遇碘液显蓝色，葡萄糖属于还原糖。按题给检验条件，两项都不符合。蔗糖不显这两种特征。',
        ],
        [
          '核对水解产物与条件',
          '蔗糖水解可产生还原糖。检验酸性水解液前，要先加碱调至碱性，再与新制氢氧化铜共热。',
        ],
      ],
      262
    )
  }

  // C08 · A sediment is still in the reactor until the filter operation.
  // Formula tags identify phases and do not stand for the colors of solutions.
  function brine(x, y, w = 104, solid = 0, msg = '', col = white, inner = '') {
    return vessel(
      x,
      y,
      w,
      83,
      0.76,
      'water',
      (solid ? sediment(5, 79, w - 10, solid, col, steel[3]) : '') +
        (msg ? t(w / 2, 48, msg, edge, 15) : '') +
        inner,
      false
    )
  }
  function branch(x, y, term1, term2, col = pine) {
    return (
      filterMark(x, y) +
      t(x, y + 48, '过滤', edge) +
      p(`M${x + 31} ${y}h15v-39h20M${x + 46} ${y}v39h20`, edge, 2) +
      t(x + 102, y - 56, '滤渣', col, 13) +
      t(x + 102, y + 22, '滤液', edge, 13) +
      pad(x + 111, y - 35, term1, 128, col) +
      pad(x + 111, y + 45, term2, 128)
    )
  }
  {
    function fate(name, which, sed, sequence) {
      return (
        caption(24, name) +
        brine(81, 157, 139, sed, which) +
        t(81, 189, sed ? '固体仍在槽里' : '尚无沉淀', edge) +
        each(sequence, ([desc, val], j) => {
          const y = 59 + 59 * j
          return t(250, y, desc, edge, 13) + pad(250, y + 27, val, 165, j === 1 ? pine : ink)
        })
      )
    }
    fieldFigure(
      'C08-1',
      '沉淀、过滤和调节酸碱性',
      raw`在含 $\ce{Ca^2+}$ 与 $\ce{SO4^2-}$ 的粗盐水中先加过量氯化钡。跟踪杂质和过量试剂，钠离子、氯离子暂不列出。按完全沉淀且不发生沉淀转化计算。`,
      (i) => {
        if (!i)
          return (
            fate('过量 BaCl₂　先除硫酸根', 'Ca²⁺　Ba²⁺', 12, [
              ['新生成沉淀', 'BaSO₄'],
              ['留在液相', 'Ca²⁺、余量 Ba²⁺'],
            ]) + caption(222, '钡离子有剩余，还要继续除杂')
          )
        if (i === 1)
          return (
            fate('再加过量 Na₂CO₃', 'CO₃²⁻', 23, [
              ['原来已有的沉淀', 'BaSO₄'],
              ['新生成的沉淀', 'CaCO₃、BaCO₃'],
            ]) + caption(222, '余量碳酸根留在液相，三种沉淀都在槽里')
          )
        if (i === 2)
          return (
            caption(24, '分开固体和液体') +
            brine(66, 155, 99, 23, 'CO₃²⁻') +
            arrow(120, 114, 135, 114, teal) +
            branch(167, 114, '三种沉淀', '含 CO₃²⁻') +
            caption(222, '过滤后取滤液，再处理余量碳酸根', pine)
          )
        return (
          caption(24, '对比加酸的位置') +
          rep(2, (j) => {
            const x = 91 + 178 * j
            return (
              pipette(x, 77, 'water', 0.85) +
              brine(
                x,
                170,
                120,
                j ? 0 : 7,
                j ? '' : 'Ca²⁺　Ba²⁺',
                white,
                bubbles(12, 64, 4, blue) + bubbles(106, 50, 4, blue)
              ) +
              t(x, 196, j ? '过滤后加酸' : '过滤前加酸', j ? pine : brick) +
              t(x, 220, j ? '余量碳酸根被除去' : '碳酸盐会溶回', edge, 13)
            )
          })
        )
      },
      [
        ['先除硫酸根'],
        [
          '再除过量钡',
          raw`$\ce{Ca^2+}$ 与剩余的 $\ce{Ba^2+}$ 各结合等物质的量的 $\ce{CO3^2-}$ 形成沉淀。因此碳酸钠应在氯化钡之后加入。`,
        ],
        ['过滤分流', '过滤使不溶的杂质与盐水分开。滤渣中有硫酸钡、碳酸钙和碳酸钡。滤液仍含过量的碳酸根。'],
        [
          '最后加酸',
          raw`若提前加足量稀盐酸，$\ce{CaCO3}$ 和 $\ce{BaCO3}$ 也会溶解。先过滤，再适量加稀盐酸，把剩余的碳酸根转为二氧化碳和水。`,
        ],
      ],
      241
    )
    workFigure(
      'C08-1_0',
      '含氯化镁的溶液中加足量石灰乳，过滤后追踪镁元素',
      (i) => {
        if (!i)
          return (
            caption(24, '追踪镁元素的去向') +
            brine(61, 155, 93, 0, 'MgCl₂') +
            t(124, 119, '+', edge, 18) +
            vessel(
              187,
              155,
              80,
              85,
              0.7,
              '#f1f2e9',
              rep(9, (j) => r(14 + ((j * 19) % 53), 31 + ((j * 11) % 44), 7, 3, white)),
              false
            ) +
            arrow(237, 111, 261, 111, teal) +
            filterMark(305, 111) +
            t(61, 188, '待处理溶液', edge, 13) +
            t(187, 188, '足量石灰乳', edge) +
            t(305, 188, '过滤', edge)
          )
        if (i === 1)
          return (
            caption(23, '石灰乳提供的氢氧根参与沉淀反应') +
            pad(54, 79, 'Mg²⁺', 73) +
            t(104, 79, '+', edge, 17) +
            pad(176, 79, '2OH⁻', 111) +
            arrow(244, 75, 273, 75, teal) +
            sedimentTube(307, 119, 'water', true) +
            caption(151, 'Mg²⁺ + 2OH⁻ → Mg(OH)₂↓', pine, 16) +
            caption(202, '镁仍为 +2 价，未生成金属镁')
          )
        return (
          caption(24, '再判断固体和液体分别去哪儿') +
          brine(64, 146, 96, 19) +
          arrow(116, 106, 133, 106, teal) +
          branch(168, 106, 'Mg(OH)₂', '其他可溶成分') +
          band(211, '镁主要转移到滤渣中的 Mg(OH)₂', true)
        )
      },
      [
        [
          '先找生成物',
          raw`石灰乳中的 $\ce{Ca(OH)2}$ 提供氢氧根，$\ce{Mg^2+}$ 与 $\ce{OH-}$ 形成难溶的氢氧化镁。镁元素化合价不变。`,
        ],
        ['追踪分离去向', '过滤把氢氧化镁截留在滤渣中。“镁元素在滤渣”并不表示滤渣中有镁单质。'],
      ],
      234
    )
    workFigure(
      'C08-1_1',
      '粗盐水中有氯化钙、硫酸钠，依次用过量氯化钡和过量碳酸钠除杂',
      (i) => {
        if (!i)
          return (
            caption(24, 'NaCl 溶液中的杂质为 CaCl₂、Na₂SO₄') +
            rep(2, (j) => {
              const x = 73 + j * 174
              return sampleBottle(x, 127, 'water', 0.75) + t(x, 157, j ? '过量 Na₂CO₃' : '过量 BaCl₂', edge)
            }) +
            arrow(119, 91, 198, 91, teal) +
            t(158, 75, '再加', edge) +
            caption(201, '两种试剂加完再过滤')
          )
        if (i === 1)
          return (
            fate('刚加过量 BaCl₂ 后', 'Ca²⁺　Ba²⁺', 14, [
              ['沉淀', 'BaSO₄'],
              ['后续要除去', 'Ca²⁺、过量 Ba²⁺'],
            ]) + caption(220, '过量试剂又带来新的杂质离子')
          )
        return (
          caption(24, '第二步用同一种离子处理两类杂质') +
          each(
            [
              ['Ca²⁺', 'CaCO₃'],
              ['Ba²⁺', 'BaCO₃'],
            ],
            ([a, b], j) => {
              const y = 74 + 68 * j
              return (
                pad(47, y, a, 66) +
                t(96, y, '+', ink, 16) +
                pad(153, y, 'CO₃²⁻', 79) +
                arrow(202, y - 5, 236, y - 5, teal) +
                pad(291, y, b + '↓', 92, pine)
              )
            }
          ) +
          band(207, 'Na₂CO₃ 要放在过量 BaCl₂ 之后', true)
        )
      },
      [
        [
          '追踪过量试剂',
          raw`硫酸根生成 $\ce{BaSO4}$ 沉淀后，多加的 $\ce{Ba^2+}$ 留在液相中。原有钙离子也仍需除去。`,
        ],
        [
          '一个试剂处理两种离子',
          '再加过量碳酸钠，可以让钙离子和剩余钡离子都沉淀。若先加碳酸钠，不能保证除尽后来才多加的钡离子。',
        ],
      ],
      238
    )
    workFigure(
      'C08-1_2',
      '含 3 mmol 硫酸根和 4 mmol 钙离子，加入 5 mmol 氯化钡、8 mmol 碳酸钠，过滤后求盐酸需求量',
      (i) => {
        if (!i)
          return (
            caption(24, '物质的量单位为 mmol，按先后顺序投加') +
            table(27, 53, 306, [
              ['原盐水　SO₄²⁻', '3'],
              ['原盐水　Ca²⁺', '4'],
              ['先加　BaCl₂', '5'],
              ['再加　Na₂CO₃', '8'],
            ]) +
            caption(206, '过滤后，余下碳酸根全部转成 CO₂')
          )
        if (i === 1)
          return (
            caption(24, '第一步，每份硫酸根消耗一份钡离子') +
            t(51, 79, 'SO₄²⁻', edge) +
            pixelsBar(96, 59, 144, [[1, ice, '3 mmol']], 28) +
            t(51, 134, 'Ba²⁺', edge) +
            pixelsBar(
              96,
              114,
              240,
              [
                [3, fog, '消耗 3'],
                [2, peach, '剩余 2'],
              ],
              28
            ) +
            dash(240, 47, 240, 160, brick) +
            caption(201, '液相中还剩 2 mmol Ba²⁺', pine, 14)
          )
        if (i === 2)
          return (
            caption(24, '第二步，8 mmol 碳酸根分成三部分') +
            pixelsBar(
              20,
              64,
              320,
              [
                [4, mint, '除 Ca²⁺　4'],
                [2, peach, '除 Ba²⁺'],
                [2, ice, '剩余'],
              ],
              34
            ) +
            t(223, 124, '2', brick) +
            t(300, 124, '2', blue) +
            dim(20, 139, 260, 139, pine) +
            t(140, 168, '共消耗 6 mmol', pine) +
            caption(206, '过滤后只有剩余的碳酸根需要加酸处理')
          )
        return (
          caption(24, '完全转为 CO₂，每份碳酸根需两份氢离子') +
          rep(2, (j) => {
            const y = 76 + 65 * j
            return (
              pad(68, y, 'CO₃²⁻', 84) +
              t(129, y, '+', edge, 17) +
              cell(186, y, 83, '2H⁺', pine, fog) +
              arrow(238, y - 4, 257, y - 4, edge) +
              t(307, y, 'CO₂ 和水', edge, 14)
            )
          }) +
          band(206, '需要盐酸　2 × 2 = 4 mmol', true)
        )
      },
      [
        ['先扣除硫酸根', raw`过量的钡离子为 $5-3=2\ \mathrm{mmol}$。不要把投加的 $5$ mmol 全留给下一步。`],
        [
          '再扣除两种阳离子',
          raw`钡和钙分别消耗 $2$ 和 $4$ mmol 碳酸根，余 $8-2-4=2\ \mathrm{mmol}$。生成的三种沉淀已过滤除去。`,
        ],
        ['按氢离子数换算', raw`$\ce{CO3^2- + 2H+ -> CO2 ^ + H2O}$。每毫摩尔碳酸根需要两毫摩尔盐酸。`],
      ],
      228
    )

    workFigure(
      'C08-1_3',
      '粗盐含泥沙、氯化镁、氯化钙和硫酸钠，目标得到较纯氯化钠晶体',
      (i) => {
        if (!i)
          return (
            caption(22, '混合物中的主要成分与可用试剂') +
            pad(83, 60, '粗盐', 132) +
            pad(267, 60, '可用试剂', 143) +
            table(13, 77, 149, [
              ['', 'NaCl、泥沙'],
              ['', 'MgCl₂、CaCl₂'],
              ['', 'Na₂SO₄'],
            ]) +
            table(193, 77, 151, [
              ['', '水、BaCl₂ 溶液'],
              ['', 'NaOH 溶液'],
              ['', 'Na₂CO₃ 溶液'],
              ['', '稀盐酸'],
            ]) +
            caption(222, '按沉淀完全、不发生沉淀转化计算')
          )
        if (i === 1)
          return (
            caption(24, '一种可行的起始流程') +
            brine(70, 142, 99, 13, '盐水', '#9e7751') +
            arrow(128, 99, 142, 99, teal) +
            branch(173, 101, '泥沙', '含可溶性杂质') +
            t(87, 177, '加水溶解', edge) +
            caption(219, '先除难溶物，再处理溶液中的离子')
          )
        if (i === 2)
          return (
            caption(23, '各试剂均略过量，按下列次序处理') +
            each(
              [
                ['BaCl₂', 'SO₄²⁻', 'BaSO₄'],
                ['NaOH', 'Mg²⁺', 'Mg(OH)₂'],
                ['Na₂CO₃', 'Ca²⁺、余 Ba²⁺', '两种碳酸盐'],
              ],
              ([a, b, c], j) => {
                const y = 64 + j * 58
                return (
                  cell(49, y, 77, a, edge, ice) +
                  cell(151, y, 112, b, edge, j === 2 ? warm : white) +
                  arrow(211, y - 5, 235, y - 5, edge) +
                  cell(293, y, 107, c, pine, fog) +
                  (j < 2 ? arrow(49, y + 10, 49, y + 36, teal) : '')
                )
              }
            ) +
            caption(226, '最后加的碳酸钠还要除去第一步剩下的钡')
          )
        return (
          caption(24, '最后一次过滤后，把滤液与滤渣分开处理') +
          filterMark(43, 83) +
          t(44, 131, '过滤', edge, 13) +
          arrow(80, 83, 125, 83, teal) +
          brine(202, 122, 136, 0, 'OH⁻　CO₃²⁻') +
          t(306, 80, '滤液', edge) +
          p('M202 127V139H119', teal, 2) +
          arrow(119, 139, 119, 165, teal) +
          t(206, 163, '适量稀盐酸', edge) +
          pad(119, 186, '净化盐水', 98, pine) +
          arrow(174, 182, 238, 182, teal) +
          crystal(274, 162, 2.3) +
          t(203, 213, '蒸发结晶', edge) +
          t(294, 222, 'NaCl', pine)
        )
      },
      [
        ['先除泥沙', '先用水溶解粗盐，再过滤。泥沙留在滤渣，可溶的镁盐、钙盐和硫酸盐仍留在滤液中。'],
        [
          '再除可溶杂质',
          raw`依次加稍过量的 $\ce{BaCl2}$、$\ce{NaOH}$ 和 $\ce{Na2CO3}$。硫酸根、镁离子先沉淀。碳酸钠在氯化钡之后，能一起除掉钙离子与多余的钡离子。`,
        ],
        [
          '分离后再加酸',
          '过滤除去沉淀。滤液中加适量稀盐酸，除去剩余氢氧根和碳酸根，蒸发结晶。若提前加酸，部分沉淀会重新溶解。',
        ],
      ],
      245
    )
    workFigure(
      'C08-1_4',
      '两份洗净的滤渣合并后，消耗 30 mmol 盐酸，产生 6 mmol 二氧化碳',
      (i) => {
        if (!i)
          return (
            caption(23, '原盐水含 NaCl、CaCl₂、MgCl₂') +
            rep(2, (j) => {
              const x = 84 + 192 * j
              return (
                t(x, 60, j ? '第二次滤渣' : '第一次滤渣', edge) +
                saltsPan(x, 109) +
                t(x, 144, j ? 'CaCO₃' : 'Mg(OH)₂', ink, 15)
              )
            }) +
            t(180, 103, '+', edge, 17) +
            caption(185, '合并后消耗 30 mmol HCl') +
            caption(214, '产生 6 mmol CO₂')
          )
        if (i === 1)
          return (
            caption(24, '只有碳酸钙提供气体中的碳') +
            t(180, 69, 'CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O', edge, 15) +
            rep(3, (j) => pad(67 + 114 * j, 120, ['CaCO₃', 'HCl', 'CO₂'][j], 94, j === 2 ? pine : edge)) +
            rep(3, (j) => t(67 + 114 * j, 158, [6, 12, 6][j] + ' mmol', edge, 14)) +
            caption(210, '6 mmol CaCO₃ 消耗 12 mmol 盐酸', pine)
          )
        if (i === 2)
          return (
            caption(22, '总酸量按两种固体的去向分摊') +
            dim(23, 60, 337, 60, edge) +
            t(180, 51, '30 mmol HCl', edge) +
            pixelsBar(
              23,
              78,
              314,
              [
                [12, ice, 'CaCO₃　12'],
                [18, mint, 'Mg(OH)₂　18'],
              ],
              34
            ) +
            dim(148.6, 126, 337, 126, teal) +
            t(243, 156, '18 mmol', pine) +
            caption(211, '留给氢氧化镁的酸量　30 − 12 = 18')
          )
        return (
          caption(23, 'Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O') +
          t(58, 76, 'HCl', edge) +
          rep(2, (j) => cell(160 + 114 * j, 76, 108, '9 mmol', edge, ice)) +
          t(58, 132, 'Mg(OH)₂', edge) +
          pad(160, 132, '9 mmol', 108, pine) +
          arrow(160, 146, 160, 170, teal) +
          t(58, 195, '原 Mg²⁺', edge) +
          pad(160, 195, '9 mmol', 108, pine)
        )
      },
      [
        [
          '先用唯一的气体来源',
          raw`只有滤渣中的 $\ce{CaCO3}$ 含碳。生成 $6$ mmol 二氧化碳，说明有 $6$ mmol 碳酸钙，消耗 $12$ mmol 盐酸。`,
        ],
        [
          '从总酸耗扣除',
          raw`两份滤渣已经洗净，不含滤液中多加的碳酸钠。余下的 $30-12=18\ \mathrm{mmol}$ 盐酸只用于溶解氢氧化镁。`,
        ],
        [
          '由滤渣还原原料',
          raw`每份氢氧化镁消耗两份盐酸，滤渣中的氢氧化镁为 $18/2=9\ \mathrm{mmol}$。按镁元素守恒，原盐水中的镁离子也为 $9$ mmol。`,
        ],
      ],
      236
    )
  }

  // Track useful element, inert mass and recycling on their own bases.
  function rockPan(x, y, w = 122, col = ore) {
    return g(
      x,
      y,
      shelf(-w / 2, -6, w / 2, 10, 'slate') +
        rep(3, (j) => {
          const n = 5 - j
          return rep(n, (i) =>
            ball(w * 0.18 * (i - (n - 1) / 2), -17 - 16 * j, 11, (2 * j + i) % 3 ? col : steel)
          )
        })
    )
  }
  function splitFlow(x, y, w, mass1, mass2, mass3) {
    const up = x + w * mass1,
      mid = up + w * mass2
    return (
      pixelsBar(
        x,
        y,
        w,
        [
          [mass1, mint],
          [mass2, peach],
          [mass3, ice],
        ],
        28
      ) +
      dim(x, y - 10, x + w, y - 10, edge) +
      dim(x, y + 36, up, y + 36, pine) +
      dim(up, y + 36, mid, y + 36, brick) +
      dim(mid, y + 36, x + w, y + 36, blue)
    )
  }
  {
    function nickel(i) {
      if (!i)
        return (
          caption(24, '100 kg 原料中，镍的质量分数为 12%') +
          rockPan(91, 123, 121, graphite) +
          t(264, 80, '100 × 12%', edge, 16) +
          t(264, 119, '12 kg 镍', pine, 16) +
          pixelsBar(
            22,
            154,
            316,
            [
              [12, mint, 'Ni'],
              [88, ice, '其他成分 88 kg'],
            ],
            30
          ) +
          caption(220, '后面的回收率以这 12 kg 镍为起点')
        )
      if (i === 1)
        return (
          caption(24, '只追踪镍，以本步进料中的镍为分母') +
          progression(50, [
            ['原料中', 1, '12 kg'],
            ['浸出', 0.75, '9 kg'],
            ['收得', 0.6, '7.2 kg'],
          ]) +
          caption(214, '浸出 75%，再从浸出液中回收 80%', pine)
        )
      return (
        caption(22, '把进料中的 12 kg 镍按去向分开') +
        splitFlow(25, 80, 310, 0.6, 0.25, 0.15) +
        t(180, 56, '起始 12 kg', edge) +
        t(112, 151, '进入产品', pine) +
        t(250, 151, '未浸出', brick) +
        t(315, 151, '损失', blue) +
        t(112, 178, '7.2 kg', pine) +
        t(250, 178, '3 kg', brick) +
        t(315, 178, '1.8 kg', blue) +
        band(221, '总回收率　7.2 ÷ 12 = 60%', true)
      )
    }
    fieldFigure(
      'C08-2',
      '逐步追踪原料中的镍',
      '示例用一批镍矿原料。原料质量包含镍和其他成分。全流程只对镍做质量收支。',
      nickel,
      [
        ['找分母'],
        [
          '逐步换基准',
          raw`浸出 $12\times75\%=9\ \mathrm{kg}$ 镍。再用这 $9$ kg 作后一步的基准，得到 $9\times80\%=7.2\ \mathrm{kg}$。`,
        ],
        [
          '合并检验',
          raw`进料中的镍分到产品、浸出残渣和后续损失中。$7.2+3+1.8=12$，镍守恒。总回收率是 $75\%\times80\%=60\%$。`,
        ],
      ],
      239
    )
    function fraction(x, y) {
      return g(
        x,
        y,
        panel(-33, -130, 66, 130, steel, 7) +
          chip(-26, -124, 52, 118, ink, 5) +
          rep(4, (j) => r(-23, -115 + j * 29, 46, 28, [ice, fog, '#f5d896', '#efb881'][j])) +
          rep(3, (j) => panel(-26, -93 + j * 28, 52, 6, steel)) +
          rep(
            3,
            (j) =>
              p(`M29 ${-110 + j * 42}h31`, steel[1], 6) +
              arrow(41, -110 + j * 42, 75, -110 + j * 42, ink, 2, 8)
          ) +
          panel(-44, -4, 88, 9, steel) +
          p('M-70-39H-30', ink, 7) +
          arrow(-70, -39, -37, -39, honey, 3, 8)
      )
    }
    function chain(x, y, n, start = 0) {
      const dx = 24
      return (
        rep(n - 1, (j) =>
          inkBonds.bond(
            x + j * dx,
            y + 10 * (j % 2),
            x + (j + 1) * dx,
            y + 10 * ((j + 1) % 2),
            start === 1 && !j ? 2 : 1,
            start === 1 && !j ? brick : edge,
            4.4,
            2.5
          )
        ) + rep(n, (j) => ball(x + j * dx, y + 10 * (j % 2), 7, graphite))
      )
    }
    workFigure(
      'C08-2_0',
      '比较石油分馏与石油裂化的本质',
      (i) => {
        if (!i)
          return (
            caption(23, '同样来自石油，比较分馏和裂化') +
            panel(145, 47, 70, 64, graphite) +
            rep(2, (j) => panel(142, 57 + j * 35, 76, 7, steel)) +
            t(180, 84, '原料', ivory) +
            p('M180 113V133H87M180 133H273', edge, 2) +
            rep(
              2,
              (j) =>
                arrow(87 + 186 * j, 133, 87 + 186 * j, 158, edge) +
                pad(87 + 186 * j, 185, j ? '裂化' : '分馏', 114)
            ) +
            caption(222, '比较分子的组成和连接有没有改变')
          )
        if (i === 1)
          return (
            caption(23, '分馏塔中，塔顶温度相对较低') +
            fraction(116, 182) +
            t(43, 121, '进料', edge, 13) +
            t(264, 78, '较低沸点馏分', edge) +
            t(264, 119, '中间馏分', edge) +
            t(264, 161, '较高沸点馏分', edge) +
            caption(222, '利用沸点差异分离，馏分一般仍为混合物', pine)
          )
        return (
          caption(23, '举例说明裂化，球只代表碳原子') +
          chain(72, 55, 10) +
          t(180, 95, 'C₁₀H₂₂', edge) +
          arrow(180, 105, 180, 136, teal) +
          chain(40, 158, 5) +
          t(180, 168, '+', edge, 16) +
          chain(224, 158, 5, 1) +
          t(87, 196, 'C₅H₁₂', edge) +
          t(272, 196, 'C₅H₁₀', edge) +
          caption(229, '大分子变成较小的分子，有新物质生成', pine)
        )
      },
      [
        ['看分离依据', '石油分馏按沸点范围把组分分开，主要是物理变化。塔顶和塔底可得到不同的馏分。'],
        [
          '看分子如何变化',
          raw`裂化时较大的烃分子断裂，形成较小的烃。例如一分子癸烷裂化得到一分子戊烷和一分子戊烯，碳氢原子均守恒。该图仅示意一种可能。`,
        ],
      ],
      248
    )
    workFigure(
      'C08-2_1',
      '已知铝比铁活泼，判断工业上从氧化铝得到金属铝的途径',
      (i) => {
        if (!i)
          return (
            caption(23, '已知金属活动性　Al > Fe') +
            saltsPan(76, 130) +
            arrow(137, 103, 218, 103, teal) +
            t(178, 87, '？', edge, 18) +
            ingot(281, 130, pearl, 0.84) +
            t(77, 166, 'Al₂O₃', edge, 16) +
            t(282, 166, 'Al', edge, 16) +
            caption(208, '目标是从化合态得到单质')
          )
        if (i === 1)
          return (
            caption(24, '铝元素化合价由 +3 降到 0') +
            atomSymbol(55, 98, 'Al³⁺', pearl, 24) +
            arrow(95, 98, 249, 98, teal) +
            eGroup(144, 72, 3, 29, 10) +
            atomSymbol(301, 98, 'Al', pearl, 21) +
            caption(151, '每个铝由 +3 价还原到零价，需要三个电子') +
            caption(207, '氧化铝稳定，普通高炉炼铁条件不适用', pine)
          )
        return (
          caption(23, '工业铝电解槽的局部示意') +
          panel(19, 90, 169, 95, graphite) +
          chip(30, 87, 147, 84, '#f1be79', 3) +
          rep(2, (j) => panel(54 + j * 62, 54, 37, 71, graphite)) +
          r(31, 151, 145, 20, pearl[3]) +
          r(31, 151, 145, 2, white) +
          p('M155 130H214V101H225M144 160H230M124 71H225', edge, 1.5) +
          t(282, 75, '碳阳极', edge) +
          t(284, 105, '熔盐', edge) +
          t(286, 164, '液态铝', edge) +
          p('M137 179H228', edge, 1.4) +
          t(286, 185, '阴极碳衬', edge, 13) +
          caption(215, '电解溶有氧化铝的熔融冰晶石', pine, 14)
        )
      },
      [
        [
          '先看还原的难易',
          '铝比铁活泼，氧化铝稳定。普通加热不能直接使氧化铝分解，铁也不能从铝盐水溶液中置换出铝。',
        ],
        [
          '再选电解对象',
          '工业上将氧化铝溶于熔融冰晶石中，用电能驱动还原，在阴极得到铝。要区分熔盐体系与铝盐水溶液。',
        ],
      ],
      235
    )
    workFigure(
      'C08-2_2',
      '1.00 t 矿石含氧化铁 80%，铁回收率 90%，生铁含铁 96%',
      (i) => {
        if (!i)
          return (
            caption(22, '除 Fe₂O₃ 外，其他成分中不含铁') +
            rockPan(76, 123, 113, ore) +
            t(76, 157, '原料 1.00 t', edge) +
            table(151, 46, 195, [
              ['Fe₂O₃ 含量', '80%'],
              ['铁回收率', '90%'],
              ['生铁含铁', '96%'],
            ]) +
            caption(202, '摩尔质量　Fe 56，Fe₂O₃ 160 g/mol')
          )
        if (i === 1)
          return (
            caption(23, '按含铁质量逐层缩小范围') +
            t(61, 65, '原矿', edge) +
            pixelsBar(110, 46, 230, [[1, ice, '1 000 kg']], 27) +
            t(61, 113, 'Fe₂O₃', edge) +
            pixelsBar(110, 94, 184, [[1, warm, '800 kg']], 27) +
            t(61, 161, 'Fe', edge) +
            pixelsBar(110, 142, 128.8, [[1, mint, '560 kg']], 27) +
            caption(209, '氧化铁中铁的质量分数为 112 ÷ 160', pine)
          )
        if (i === 2)
          return (
            caption(22, '按铁的去向分开') +
            dim(28, 67, 332, 67, edge) +
            t(177, 56, '560 kg 铁', edge) +
            pixelsBar(
              28,
              78,
              304,
              [
                [9, mint, '进入生铁 90%'],
                [1, peach],
              ],
              32
            ) +
            t(153, 148, '504 kg Fe', pine, 16) +
            t(313, 148, '56 kg', brick, 14) +
            caption(204, '这一步得到的是生铁中铁的质量', pine)
          )
        return (
          caption(22, '由纯铁倒推含杂质的产品总量') +
          t(180, 61, '生铁总质量', edge) +
          dim(21, 74, 339, 74, edge) +
          pixelsBar(
            21,
            92,
            318,
            [
              [96, mint, '铁　504 kg，占 96%'],
              [4, peach],
            ],
            30
          ) +
          p('M332 124V149H276', brick, 1.5) +
          t(231, 154, '其余 4%', brick) +
          band(207, '504 ÷ 96% = 525 kg 生铁', true)
        )
      },
      [
        [
          '原矿中有多少铁',
          raw`先把吨换算成千克。每摩尔 $\ce{Fe2O3}$ 含两摩尔铁原子，原矿含铁 $1000\times80\%\times\dfrac{112}{160}=560\ \mathrm{kg}$。`,
        ],
        ['进入生铁的铁', raw`按回收率，$560\times90\%=504\ \mathrm{kg}$ 的铁进入生铁。`],
        [
          '换算产品总质量',
          raw`$504$ kg 占生铁质量的 $96\%$，故产品总质量为 $504/96\%=525\ \mathrm{kg}$。应比其中铁的质量大。`,
        ],
      ],
      228
    )

    workFigure(
      'C08-2_3',
      '原料含铜 100 kg，每次提取本次进料中 80% 的铜，残余铜一半损失、一半回流，共处理三次',
      (i) => {
        if (!i)
          return (
            caption(24, '同一批原料，初始含铜 100 kg') +
            pad(60, 79, '本次进料', 90) +
            arrow(110, 74, 134, 74, teal) +
            pad(188, 79, '提取 80%', 98) +
            arrow(241, 74, 264, 74, teal) +
            pad(303, 79, '产品', 75) +
            arrow(188, 93, 188, 114, edge) +
            pad(188, 140, '未提取部分', 120) +
            arrow(252, 135, 276, 135, brick) +
            t(312, 140, '损失', brick) +
            p('M124 135H60V110', blue, 2) +
            arrow(60, 111, 60, 90, blue) +
            t(60, 165, '一半返回', blue) +
            t(304, 165, '一半', brick) +
            caption(211, '连续处理三次，不补加新原料')
          )
        if (i === 1)
          return (
            caption(24, '把未提取的 20% 再平分') +
            splitFlow(20, 72, 320, 0.8, 0.1, 0.1) +
            t(183, 55, '本次铜进料　100%', edge, 13) +
            t(139, 139, '产品　80%', pine) +
            t(289, 139, '10%', brick) +
            t(326, 139, '10%', blue) +
            t(289, 161, '损失', brick, 13) +
            t(326, 161, '回流', blue, 13) +
            caption(208, '下次进料只剩本次的 10%', pine, 14)
          )
        return (
          caption(23, '逐次记录铜的质量，单位 kg') +
          rep(3, (j) => {
            const y = 83 + 46 * j
            return (
              t(37, y, ['一', '二', '三'][j], edge) +
              cell(91, y, 60, ['100', '10', '1'][j], edge, ice) +
              cell(193, y, 68, ['80', '8', '0.8'][j], pine, fog) +
              cell(297, y, 68, ['10', '1', '0.1'][j], blue, ice) +
              (j < 2 ? p(`M297 ${y + 8}v9H91`, blue, 1.4) + arrow(91, y + 17, 91, y + 30, blue, 1.5, 5) : '')
            )
          }) +
          t(91, 51, '进料', edge) +
          t(193, 51, '产品', pine) +
          t(297, 51, '可回流', blue) +
          band(218, '只加产品　80 + 8 + 0.8 = 88.8 kg', true)
        )
      },
      [
        ['先算回流比例', raw`每次余下 $20\%$，其中一半返回。下一次的进料为本次的 $20\%\times50\%=10\%$。`],
        [
          '三次只加产品',
          raw`进料含铜依次为 $100$、$10$、$1$ kg。各次只提取本次的 $80\%$。最后的 $0.1$ kg 可回流铜没有进入本题的产品。`,
        ],
      ],
      236
    )
    workFigure(
      'C08-2_4',
      '矿石含铜 4.0%，浸取率 80%，再回收其中 90%，库存 3000 kg，目标 90 kg 纯铜',
      (i) => {
        if (!i)
          return (
            caption(24, '从现有库存补足目标产品') +
            rockPan(78, 126, 117, copper) +
            t(78, 157, '矿石 3 000 kg', edge) +
            arrow(142, 102, 222, 102, teal) +
            ingot(282, 127, copper, 0.86) +
            t(280, 157, '目标铜 90 kg', edge) +
            caption(197, '矿石含铜 4.0%，浸取 80%，分离回收 90%')
          )
        if (i === 1)
          return (
            caption(25, '以每 1 kg 矿石为基准') +
            progression(52, [
              ['含铜', 1, '40 g'],
              ['浸出', 0.8, '32 g'],
              ['取得铜', 0.72, '28.8 g'],
            ]) +
            caption(208, '每千克矿石最终提供 0.0288 kg 纯铜', pine)
          )
        return (
          caption(25, '由产品目标倒推所需原料') +
          t(180, 64, '90 ÷ 0.0288 = 3 125 kg', edge, 16) +
          dim(22, 80, 338, 80, edge) +
          pixelsBar(
            22,
            95,
            316,
            [
              [3000, mint, '已有 3 000 kg'],
              [125, peach],
            ],
            31
          ) +
          p('M332 130V154H271', brick, 1.6) +
          t(222, 159, '待补充', brick) +
          band(204, '3 125 − 3 000 = 125 kg', true)
        )
      },
      [
        [
          '换算单位原料产出',
          raw`$1$ kg 矿石含 $0.040$ kg 铜，最终得到 $0.040\times0.80\times0.90=0.0288\ \mathrm{kg}$ 纯铜。`,
        ],
        [
          '扣掉已有库存',
          raw`达到目标需要 $90/0.0288=3125\ \mathrm{kg}$ 矿石。现有库存已计入总需量，只补差额。`,
        ],
      ],
      227
    )
  }

  // Reaction mass fractions and a process-level discharge ledger answer
  // different questions. Keep stoichiometric and field quantities separate.
  function fieldCrop(x, y, k = 1) {
    return g(
      x,
      y,
      tile(
        -18,
        -32,
        [
          '........3.........',
          '.......34.........',
          '.......34.2.......',
          '..222..3.23.......',
          '...332.233...1222.',
          '.....2233..123333.',
          '......223.1333....',
          '.......33222......',
          '...1222.32........',
          '..23333332........',
          '......2232..1333..',
          '........22123.....',
          '........232.......',
          '........13........',
          '........13........',
          '........13........',
        ],
        ['', '#17694c', '#34905b', '#72ae4e', '#b7d451'],
        2
      ) + crisp(rep(3, (j) => p(`M0 0v6h${(j - 1) * 6}v7h${(j - 1) * 5}v6`, '#f4d4a5', 2))),
      0,
      k
    )
  }
  function watershed(rain = false, improved = false) {
    return crisp(
      r(12, 29, 336, 154, '#d9eeee') +
        rep(12, (j) =>
          r(12 + 28 * j, 75 - [3, 5, 14, 20, 18, 22, 12, 4, 9, 13, 8, 2][j], 28, 53, '#accdb5')
        ) +
        rep(9, (j) => {
          const h = [0, 2, 4, 5, 6, 12, 22, 34, 46][j],
            x = 12 + 25 * j
          return (
            r(x, 89 + h, 25, 94 - h, '#926044') +
            r(x, 91 + h, 25, 21, '#b98854') +
            r(x, 86 + h, 25, 5, '#739b52') +
            r(x + 8, 121 + h, 9, 3, '#76533d')
          )
        }) +
        rep(4, (j) => fieldCrop(38 + 38 * j, 90 + [1, 3, 5, 10][j], 1.2)) +
        r(237, 127, 111, 56, '#5fb8c8') +
        r(237, 127, 111, 4, '#c3f2e8') +
        r(237, 156, 111, 27, '#3896b1') +
        rep(12, (j) => r(240 + ((j * 29) % 82), 135 + ((j * 7) % 41), 16, 2, '#8dd9dc')) +
        (rain
          ? rep(40, (j) =>
              g(34 + ((j * 37) % 300), 39 + ((j * 13) % 36), r(-3, 0, 2, 6, blue) + r(-5, 6, 2, 5, blue))
            )
          : '') +
        (rain && !improved
          ? rep(8, (j) => ball(113 + j * 19, 92 + j * 7, 4, 'ochre')) +
            p('M186 81v13h19v14h20', edge, 2.5) +
            arrow(225, 108, 255, 123, edge, 2.7, 10)
          : improved
            ? rep(4, (j) => ball(32 + 39 * j, 108 + j * 2, 4, 'ochre'))
            : '')
    )
  }
  function tankAt(x, b, volume, max, cl, captionText) {
    return (
      vessel(x, b, 116, 100, (0.85 * volume) / max, 'water', '', false) +
      t(x, b - 23, volume + ' m³', ink, 15) +
      t(x, b + 24, cl + ' mg/L', edge, 14) +
      t(x, 31, captionText, edge, 14)
    )
  }
  {
    const peroxide = (x, y) =>
      molecule(
        x,
        y,
        [
          [-24, 0, 'O'],
          [24, 0, 'O'],
          [-51, -25, 'H'],
          [51, 25, 'H'],
        ],
        [
          [0, 1],
          [0, 2],
          [1, 3],
        ]
      )
    fieldFigure(
      'C08-3',
      '原子利用率要先定目标产物',
      raw`以 $\ce{2H2O2 -> 2H2O + O2}$ 制取氧气。各物质按方程式的计量数取量，图中只表示原子连接。`,
      (i) => {
        if (!i)
          return (
            caption(21, '按方程式　两份过氧化氢') +
            peroxide(92, 93) +
            peroxide(268, 93) +
            t(180, 164, '2 × 34 g = 68 g', ink, 16) +
            caption(207, '先以全部反应物总质量作分母')
          )
        if (i === 1)
          return (
            caption(21, '两份水和一份氧气，只有氧气是目标产物') +
            waterSticks(57, 71, false, 1, 38) +
            waterSticks(150, 71, false, 1, 38) +
            stickPair(272, 85, 'O', 'O', 2) +
            dim(17, 123, 190, 123, blue) +
            dim(226, 123, 319, 123, teal) +
            t(102, 153, '36 g', blue) +
            t(271, 153, '32 g', pine) +
            caption(205, '水里的氢和氧也来自反应物')
          )
        return (
          caption(23, '全部反应物共 68 g') +
          dim(25, 60, 335, 60, edge) +
          pixelsBar(
            25,
            81,
            310,
            [
              [36, ice, '水　36 g'],
              [32, mint, '目标氧气　32 g'],
            ],
            35
          ) +
          dim(25 + (310 * 36) / 68, 127, 335, 127, pine) +
          t(255, 153, '32 ÷ 68', pine, 15) +
          band(205, '原子利用率约 47.1%', true)
        )
      },
      [
        ['反应物总量'],
        ['分清目标', raw`按反应式，$68$ g 过氧化氢对应 $36$ g 水和 $32$ g 氧气。分子只算目标氧气的质量。`],
        [
          '比较质量',
          raw`$\dfrac{32}{68}\times100\%\approx47.1\%$。即使全部过氧化氢都反应，仍有一部分质量进入水。`,
        ],
      ],
      225
    )
    workFigure(
      'C08-3_0',
      '农田与附近水体，目标从源头减少氮肥的影响',
      (i) => {
        return (
          caption(21, ['农田毗邻水体', '暴雨会增强地表径流', '让供应量与土壤、作物需要相适应'][i]) +
          watershed(i === 1, i === 2) +
          t(97, 161, '农田', ivory, 15) +
          t(293, 151, '附近水体', ink, 14) +
          caption(
            215,
            [
              '追踪从施用地点到水体的路径',
              '金色颗粒示意多余氮随水流失',
              '依据生长需要分期适量施肥，减少剩余氮',
            ][i],
            i ? pine : edge
          )
        )
      },
      [
        [
          '找流失路径',
          '暴雨前集中大量施肥，过量养分容易随径流进入水体，增加富营养化风险。直接冲入河道也不能减少输入。',
        ],
        [
          '回到施用环节',
          '按土壤和作物需求分期适量施肥，可减少田间多余氮。铵态氮肥与熟石灰混用还容易产生氨，降低肥效。',
        ],
      ],
      234
    )
    workFigure(
      'C08-3_1',
      '比较乙烯水合与葡萄糖发酵制乙醇，乙醇为唯一目标产物',
      (i) => {
        if (!i)
          return (
            caption(24, '两条路线都以乙醇为目标') +
            t(44, 73, '甲', edge) +
            cell(205, 73, 273, 'C₂H₄ + H₂O → C₂H₅OH', ink, ice, 15) +
            t(44, 137, '乙', edge) +
            cell(205, 137, 273, 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', ink, warm, 15) +
            caption(203, '按各自配平的方程式比较')
          )
        if (i === 1)
          return (
            caption(24, '路线甲，按方程式取量') +
            pixelsBar(
              32,
              52,
              296,
              [
                [28, ice, 'C₂H₄　28 g'],
                [18, fog, 'H₂O　18 g'],
              ],
              30
            ) +
            arrow(180, 93, 180, 116, teal) +
            pixelsBar(32, 127, 296, [[46, mint, 'C₂H₅OH　46 g']], 30) +
            band(206, '原子利用率　46 ÷ (28 + 18) = 100%', true)
          )
        return (
          caption(24, '路线乙，按方程式取量') +
          pixelsBar(29, 51, 302, [[180, ice, 'C₆H₁₂O₆　180 g']], 30) +
          arrow(180, 91, 180, 116, teal) +
          pixelsBar(
            29,
            126,
            302,
            [
              [92, mint, '乙醇　92 g'],
              [88, peach, 'CO₂　88 g'],
            ],
            30
          ) +
          caption(184, '原子利用率　92 ÷ 180 ≈ 51.1%', pine) +
          caption(214, '两幅图各以本路线的反应物总质量为基准')
        )
      },
      [
        [
          '看反应物全部去向',
          raw`甲中所有反应物的原子都进入目标乙醇，理论原子利用率为 $100\%$。不能因此保证实际原料全部转化、产品全部回收。`,
        ],
        [
          '找非目标产物',
          raw`乙除了乙醇还生成二氧化碳。按 $\ce{C}$、$\ce{H}$、$\ce{O}$ 相对原子质量分别为 $12$、$1$、$16$ 计，只有 $92/180$ 的反应物质量进入乙醇。`,
        ],
      ],
      234
    )
    workFigure(
      'C08-3_2',
      '制得生石灰 56 t，反应二氧化碳捕集 75%，燃料二氧化碳 12 t 不捕集',
      (i) => {
        if (!i)
          return (
            caption(24, 'CaCO₃ → CaO + CO₂') +
            pad(81, 70, '产 56 t CaO', 135) +
            pad(280, 70, '燃料', 114) +
            rep(2, (j) => {
              const x = j ? 280 : 81
              return (
                arrow(x, 82, x, 113, teal) +
                t(x, 138, j ? '12 t CO₂' : '反应产生的 CO₂', edge) +
                pad(x, 176, j ? '不捕集' : '捕集 75%', 129)
              )
            }) +
            caption(218, '分别核算两条排放路径')
          )
        if (i === 1)
          return (
            caption(24, '先求来自碳酸钙的 CO₂') +
            t(180, 60, 'CaO 与 CO₂ 的物质的量相等', edge) +
            pixelsBar(
              20,
              85,
              320,
              [
                [56, ice, 'CaO　56 t'],
                [44, warm, 'CO₂　44 t'],
              ],
              30
            ) +
            dim(199.2, 132, 340, 132, brick) +
            t(269, 161, '44 t', brick) +
            caption(207, '质量比等于摩尔质量之比 56∶44', pine)
          )
        if (i === 2)
          return (
            caption(24, '只有反应生成的 44 t CO₂ 进入捕集环节') +
            pixelsBar(
              24,
              71,
              312,
              [
                [33, fog, '捕集 75%，即 33 t'],
                [11, peach, '11 t'],
              ],
              31
            ) +
            arrow(297, 111, 297, 148, brick) +
            t(295, 177, '未捕集', brick) +
            caption(216, '未捕集部分占反应生成量的 25%')
          )
        return (
          caption(24, '实际进入空气的两部分') +
          pixelsBar(
            28,
            67,
            304,
            [
              [11, warm, '反应　11 t'],
              [12, ice, '燃料　12 t'],
            ],
            34
          ) +
          dim(28, 124, 332, 124, edge) +
          t(180, 154, '11 + 12', edge, 16) +
          band(210, '本批向空气排放 23 t CO₂', true)
        )
      },
      [
        [
          '从产品推反应排放',
          raw`$\ce{CaCO3}$ 分解时每生成一摩尔氧化钙就生成一摩尔二氧化碳。$56$ t 氧化钙对应 $44$ t 二氧化碳。`,
        ],
        ['扣除捕集量', raw`$44\times(1-75\%)=11\ \mathrm t$。捕集装置只覆盖反应产生的二氧化碳。`],
        ['补上燃料排放', raw`燃料的 $12$ t 全部排向空气，不再乘未捕集比例。两路合计 $23$ t。`],
      ],
      240
    )

    workFigure(
      'C08-3_3',
      '同规格产品，甲批产 2 t，乙批产 3 t，给出各自每批废水和耗电量',
      (i) => {
        if (!i)
          return (
            caption(24, '两条生产线的整批记录') +
            each(
              [
                ['产品 / t', 2, 3],
                ['废水 / t', 10, 12],
                ['耗电 / (kW·h)', '1 200', '2 100'],
              ],
              ([s, a, b], j) => {
                const y = 84 + 45 * j
                return t(73, y, s, edge, 14) + cell(196, y, 79, a, ink, ice) + cell(293, y, 79, b, edge, fog)
              }
            ) +
            t(196, 49, '甲', edge) +
            t(293, 49, '乙', edge) +
            caption(219, '两条线的产品规格相同，批量不同')
          )
        if (i < 3) {
          const second = i === 2,
            k = second ? 0.31 : 44
          return (
            caption(24, second ? '每吨产品的耗电量，单位 kW·h/t' : '每吨产品的废水量，单位 t/t') +
            rep(2, (j) => {
              const n = second ? 600 + 100 * j : 5 - j,
                top = 57 + 62 * j
              return (
                t(45, top + 20, j ? '乙' : '甲', edge) +
                pixelsBar(
                  85,
                  top,
                  n * k,
                  [
                    [
                      1,
                      j ? mint : ice,
                      (second ? (j ? '2 100' : '1 200') : j ? '12' : '10') + ' ÷ ' + (2 + j) + ' = ' + n,
                    ],
                  ],
                  31
                )
              )
            }) +
            caption(211, second ? '乙每吨产品多耗电 100 kW·h' : '乙每吨产品少排废水 1 t', pine, 14)
          )
        }
        return (
          caption(24, '以每吨同规格产品为基准') +
          table(24, 47, 312, [
            ['乙的废水量', '较少'],
            ['乙的耗电量', '较多'],
            ['排放物种类与含量', '待测'],
            ['电力来源与排放', '待查'],
          ]) +
          caption(189, '排水量 × 对应的质量分数 = 排放质量', pine) +
          caption(220, '现有数据不足以认定乙整体更绿色')
        )
      },
      [
        [
          '先统一废水指标',
          raw`按每吨产品折算。甲为 $10/2=5\ \mathrm{t/t}$，乙为 $12/3=4\ \mathrm{t/t}$。直接比较整批排水量会得出相反结论。`,
        ],
        [
          '再统一能耗指标',
          raw`每吨产品甲耗电 $600\ \mathrm{kW\cdot h}$，乙耗电 $700\ \mathrm{kW\cdot h}$。废水量与用电量的改善方向不同。`,
        ],
        [
          '补证据后再评价',
          '还需测废水中污染物的含量并换算单位产品的排放质量，比较毒性、电力来源和相关排放等。只凭两项指标不能认定整体更绿色。',
        ],
      ],
      240
    )
    workFigure(
      'C08-3_4',
      '每吨产品的废水由 8.0 m³ 降至 5.0 m³，污染物浓度由 150 增至 210 mg/L',
      (i) => {
        if (!i)
          return (
            tankAt(90, 152, 8, 8, 150, '改造前') +
            tankAt(270, 152, 5, 8, 210, '改造后') +
            caption(211, '液面高度按每吨产品的排水量绘制')
          )
        if (i === 1)
          return (
            caption(24, '先把排水体积都换成升') +
            rep(2, (j) => {
              const y = 73 + 66 * j
              return (
                t(43, y, j ? '改造后' : '改造前', edge) +
                pad(123, y, j ? '5 000 L' : '8 000 L', 86) +
                t(182, y, '×', edge) +
                pad(264, y, j ? '210 mg/L' : '150 mg/L', 126)
              )
            }) +
            caption(201, '浓度乘对应体积得到污染物排放质量')
          )
        if (i === 2)
          return (
            caption(23, '每吨产品排放该污染物的质量') +
            t(49, 78, '改造前', edge) +
            pixelsBar(103, 58, 232, [[1, ice, '1 200 000 mg']], 30) +
            t(49, 131, '改造后', edge) +
            pixelsBar(
              103,
              111,
              232,
              [
                [7, mint, '1 050 000 mg'],
                [1, peach],
              ],
              30
            ) +
            p('M320 146V165H284', brick, 1.6) +
            t(217, 170, '减少 150 000 mg', brick, 14) +
            caption(210, '排水变少且浓度增大，总质量仍然下降', pine)
          )
        return (
          caption(26, '以改造前的排放质量为分母') +
          t(180, 74, '150 000 mg', brick, 17) +
          l(69, 93, 291, 93, edge, 2) +
          t(180, 124, '1 200 000 mg', edge, 17) +
          band(181, '降幅　0.125 × 100% = 12.5%', true) +
          caption(216, '只填百分数的数值时写 12.5')
        )
      },
      [
        [
          '体积先统一',
          raw`浓度单位为 $\mathrm{mg/L}$。$1\ \mathrm{m^3}=1000\ \mathrm L$，改造前后每吨产品的排水量分别是 $8000$ L 和 $5000$ L。`,
        ],
        [
          '用质量比较',
          raw`改造前为 $8000\times150=1200000$ mg，改造后为 $5000\times210=1050000$ mg。减少量为 $150000$ mg。`,
        ],
        [
          '选对降幅的分母',
          raw`降幅是减少量占原来排放量的比值，$\dfrac{150000}{1200000}\times100\%=12.5\%$。`,
        ],
      ],
      237
    )
  }

  // C09 · Ordinates use one common scale. Barrier arrows start at the
  // preceding stationary point, including when the intermediate lies below 0.
  function profile(
    v,
    { accent = [], labels = [], other = null, zero = 129, k = 1, legend = '相对焓 / (kJ/mol)' } = {}
  ) {
    const x = v.length === 3 ? [80, 179, 285] : [64, 118, 181, 245, 299]
    const y = (n) => zero - n * k
    const path = (a, col, ghost) => {
      let d = `M43 ${y(a[0])}H${x[0]}`
      for (let i = 1; i < a.length; i++) {
        const u = x[i - 1],
          z = x[i],
          q = (z - u) * 0.45
        d += `C${u + q} ${y(a[i - 1])} ${z - q} ${y(a[i])} ${z} ${y(a[i])}`
      }
      return p(d + 'H323', col, ghost ? 2 : 2.7, 'none', ghost ? '5 4' : 'none')
    }
    return (
      arrow(34, 200, 34, 31, edge, 1.8, 7) +
      arrow(34, 200, 342, 200, edge, 1.8, 7) +
      t(15, 19, legend, edge, 14, 'start') +
      t(305, 222, '反应进程', edge, 13) +
      (other ? path(other, gray, true) : '') +
      path(v, teal, false) +
      each(accent, ([a, b, u, c = brick, name = '', tx]) => {
        const s = y(v[a]),
          z = y(v[b])
        return (
          dash(x[a], s, u, s, c) +
          dash(x[b], z, u, z, c) +
          arrow(u, s, u, z, c, 2.5, 7) +
          r(u - 4, s - 1, 8, 2, c) +
          (name ? label(tx, (s + z) / 2 + 5, name, c, 15) : '')
        )
      }) +
      each(
        v,
        (h, i) =>
          dot(x[i], y(h), 3.4, i % 2 ? brick : teal) +
          (labels[i]
            ? label(
                x[i],
                y(h) + (i % 2 ? (other && other[i] > h && Math.abs(other[i] - h) * k < 16 ? -22 : -10) : 17),
                labels[i],
                i % 2 ? brick : ink,
                14
              )
            : '')
      )
    )
  }
  {
    function setup(i) {
      const marks = [
        [0, 1, 103, brick, '80', 78],
        [2, 1, 256, blue, '125', 293],
        [0, 2, 326, pine, '−45', 293],
      ]
      const catalyst = i === 3
      return (
        profile([0, catalyst ? 47 : 80, -45], {
          labels: ['A', catalyst ? '新峰' : '过渡态', 'B'],
          accent: [marks[Math.min(i, 2)]],
          other: catalyst ? [0, 80, -45] : null,
          k: 0.97,
        }) +
        (catalyst ? t(262, 21, '虚线为原路径', edge, 13) : '') +
        t(
          146,
          224,
          ['从 A 到峰顶', '从 B 到峰顶', '从 A 到 B', '焓变仍为 −45 kJ/mol'][i],
          i >= 2 ? pine : edge,
          14
        )
      )
    }
    fieldFigure(
      'C09-1',
      '同一能量标尺上的三段差值',
      raw`以一个单峰放热反应为例，纵轴为相对焓。按题图模型，峰顶与反应物 A 的差对应正向能垒，这里为 $80\ \mathrm{kJ/mol}$。`,
      setup,
      [
        ['正向能垒'],
        [
          '逆向能垒',
          raw`逆反应从 B 出发。B 处的焓比 A 处低，到达同一个峰顶需要上升 $125\ \mathrm{kJ/mol}$。`,
        ],
        [
          '反应焓变',
          raw`正向能垒减去逆向能垒，抵消峰顶的值，得到 $\Delta H=H_B-H_A=80-125=-45\ \mathrm{kJ/mol}$。`,
        ],
        ['改变路径', '催化剂提供新的反应路径。图中峰顶降低，始末两种状态的焓不变，所以反应焓变不变。'],
      ],
      244
    )
    workFigure(
      'C09-1_0',
      '放热反应使用催化剂，反应物与生成物的状态保持不变',
      (i) => {
        return (
          profile([0, i ? 38 : 81, -44], {
            legend: '相对焓',
            labels: ['反应物', i ? '新路径' : '原路径', '生成物'],
            accent: i === 2 ? [[0, 2, 325, pine, 'ΔH', 293]] : [],
            other: i ? [0, 81, -44] : null,
          }) + t(140, 224, ['初始条件，放热反应', '虚线为原路径', '比较相同的始态和终态'][i], edge, 14)
        )
      },
      [
        [
          '看路径与能垒',
          '图示催化路径的峰顶更低。同一峰顶到两个出发态的距离都缩短，对应正、逆向能垒均降低。',
        ],
        ['只看起点与终点', '焓是状态函数，催化剂并未改变反应物、生成物及其状态，所以始末态焓差保持不变。'],
      ],
      245
    )
    workFigure(
      'C09-1_1',
      '同一基元反应，正向活化能 75 kJ/mol，逆向活化能 115 kJ/mol',
      (i) => {
        const v = [0, 75, -40]
        return (
          profile(v, {
            labels: ['A', '同一过渡态', 'B'],
            accent:
              i < 2
                ? [
                    [0, 1, 103, brick, '75', 75],
                    [2, 1, 256, blue, '115', 292],
                  ]
                : [[0, 2, 326, pine, '−40', 292]],
          }) +
          t(
            142,
            224,
            i === 0 ? '两支箭头有共同的终点' : i === 1 ? '两式相减，消去峰顶值' : 'ΔH = 75 − 115',
            i === 2 ? pine : edge,
            14
          ) +
          (i === 1 ? dash(80, 129, 256, 129, pine) + dim(265, 129, 265, 169, pine) : '')
        )
      },
      [
        [
          '共用同一过渡态',
          raw`正、逆向活化能分别为 $H^*-H_A$ 和 $H^*-H_B$。逆向活化能更大，说明 B 的焓更低。`,
        ],
        [
          '用正向减逆向',
          raw`$(H^*-H_A)-(H^*-H_B)=H_B-H_A$，所以正反应 $\Delta H=75-115=-40\ \mathrm{kJ/mol}$。`,
        ],
      ],
      245
    )
    workFigure(
      'C09-1_2',
      '气态氢气和氯气生成 1 mol 氯化氢，给定键能 H—H 436、Cl—Cl 243、H—Cl 431 kJ/mol',
      (i) => {
        if (!i)
          return (
            caption(25, '均为气态，按下表估算') +
            table(29, 54, 302, [
              ['H—H', '436 kJ/mol'],
              ['Cl—Cl', '243 kJ/mol'],
              ['H—Cl', '431 kJ/mol'],
            ]) +
            caption(185, '目标为生成 1 mol HCl 的焓变')
          )
        if (i === 1)
          return (
            caption(24, 'H₂(g) + Cl₂(g) → 2HCl(g)') +
            stickPair(72, 63, 'H', 'H') +
            t(178, 70, '+', ink, 17) +
            stickPair(276, 63, 'Cl', 'Cl') +
            arrow(180, 85, 180, 115, teal) +
            stickPair(72, 139, 'H', 'Cl', 1, 1.1, teal) +
            stickPair(276, 139, 'H', 'Cl', 1, 1.1, teal) +
            caption(197, '按整数系数，形成两份 H—Cl 键')
          )
        if (i === 2)
          return (
            caption(24, '按方程式反应量计算，单位 kJ') +
            t(59, 75, '断键', edge) +
            pixelsBar(106, 55, 169.75, [[1, ice, '436 + 243']], 29) +
            t(59, 130, '成键', edge) +
            pixelsBar(106, 110, 215.5, [[1, mint, '2 × 431']], 29) +
            dim(275.75, 150, 321.5, 150, brick) +
            t(298, 174, '183', brick) +
            caption(204, '生成 2 mol HCl 的焓变为 −183 kJ', pine)
          )
        return (
          caption(23, '生成量减半，焓变也减半') +
          t(180, 61, '−183 kJ', edge, 16) +
          dim(37, 77, 323, 77, edge) +
          rep(2, (j) => cell(108 + j * 144, 105, 138, '1 mol HCl', j ? edge : pine, j ? ice : fog)) +
          dim(38, 127, 176, 127, teal) +
          t(106, 150, '−91.5 kJ', pine) +
          band(199, '每生成 1 mol HCl，焓变约 −91.5 kJ', true)
        )
      },
      [
        ['先配系数', '写成整数系数时，断开氢氢键和氯氯键各一摩尔，形成两摩尔氢氯键。'],
        [
          '算净变化',
          raw`气相反应的焓变可用平均键能估算。断键吸收 $679$ kJ，成键放出 $862$ kJ，焓变为 $679-862=-183$ kJ。`,
        ],
        [
          '对准生成量',
          raw`题目只需生成 $1$ mol 氯化氢，按一半的反应量换算。每摩尔氯化氢对应的结果约为 $-91.5\ \mathrm{kJ/mol}$。`,
        ],
      ],
      221
    )
    workFigure(
      'C09-1_3',
      '两步反应的五个相对焓依次为 0、54、−30、42、−80 kJ/mol，另考虑只降低第一峰 10 kJ/mol',
      (i) => {
        const x = i === 3 ? 44 : 54,
          v = [0, x, -30, 42, -80]
        return (
          profile(v, {
            zero: 110,
            k: 0.83,
            labels: ['A　0', String(x), 'I　−30', '42', 'B　−80'],
            accent:
              i === 0
                ? []
                : i === 2
                  ? [[0, 4, 328, pine]]
                  : i === 3
                    ? [[0, 1, 87, brick]]
                    : [
                        [0, 1, 87, brick],
                        [2, 3, 219, blue],
                      ],
            other: i === 3 ? [0, 54, -30, 42, -80] : null,
          }) +
          t(
            140,
            224,
            [
              '依次为 A、第一峰、I、第二峰、B',
              '第一步 54　第二步 72',
              'ΔH = −80 − 0 = −80',
              '第一步变为 44，第二步不变',
            ][i],
            i ? pine : edge,
            13
          )
        )
      },
      [
        [
          '每一步重新找起点',
          raw`第一步从 $\ce{A}$ 出发，$54-0=54$。第二步从中间体 $\ce{I}$ 出发，$42-(-30)=72$。两者单位都是 $\mathrm{kJ/mol}$。`,
        ],
        [
          '看总焓变',
          raw`比较 $\ce{A}$ 和 $\ce{B}$，总焓变为 $-80\ \mathrm{kJ/mol}$。中间体和过渡态都不出现在总焓变的表达式中。`,
        ],
        [
          '只动第一个峰',
          raw`第一峰由 $54$ 降至 $44$。第一步正向活化能变为 $44\ \mathrm{kJ/mol}$。第二步的起点、峰顶与全程始末态均保持原值。`,
        ],
      ],
      246
    )
    workFigure(
      'C09-1_4',
      '气相合成氨反应焓变 −92 kJ/mol，氮氮三键键能 946 kJ/mol，氢氢键 436 kJ/mol',
      (i) => {
        if (!i)
          return (
            caption(25, 'N₂ + 3H₂ → 2NH₃　均为气态') +
            table(24, 49, 312, [
              ['题给 N≡N', '946 kJ/mol'],
              ['题给 H—H', '436 kJ/mol'],
              ['ΔH', '−92 kJ/mol'],
            ]) +
            caption(189, '求 N—H 平均键能')
          )
        if (i === 1)
          return (
            caption(24, '按题给数据，先加反应物的键能') +
            stickPair(58, 92, 'N', 'N', 3, 1.1) +
            rep(3, (j) => stickPair(144 + 78 * j, 92, 'H', 'H')) +
            t(59, 132, '946', edge, 15) +
            t(220, 132, '3 × 436', edge, 15) +
            band(193, '断键吸收　946 + 3 × 436 = 2 254 kJ', true)
          )
        if (i === 2)
          return (
            caption(23, '成键释放量比断键吸收量多 92 kJ') +
            rep(2, (j) => ammoniaSticks(96 + 168 * j, 94)) +
            dim(50, 122, 142, 122, pine) +
            dim(218, 122, 310, 122, pine) +
            t(96, 149, '3 份 N—H', edge) +
            t(264, 149, '3 份 N—H', edge) +
            caption(205, '形成 6 mol N—H 共释放 2 346 kJ', pine)
          )
        return (
          caption(24, '把成键释放量分给六份键') +
          dim(26, 66, 334, 66, edge) +
          t(180, 53, '2 254 + 92 = 2 346 kJ', edge) +
          rep(6, (j) => cell(53 + 51 * j, 99, 47, 'E', j ? edge : pine, j ? ice : fog, 15)) +
          t(180, 150, '2 254 − 6E = −92', ink, 16) +
          band(201, 'N—H 平均键能约 391 kJ/mol', true)
        )
      },
      [
        [
          '求断键吸收',
          raw`按方程式取量，断裂一摩尔氮氮三键和三摩尔氢氢键。用本题给出的键能，吸收 $2254$ kJ。`,
        ],
        [
          '确定形成的键数',
          raw`反应净放热 $92$ kJ，成键要释放 $2254+92=2346$ kJ。每个氨分子含三条氮氢键，此处生成两摩尔氨。`,
        ],
        [
          '除以键的物质的量',
          raw`设每摩尔氮氢键的平均键能数值为 $E$，$E=2346/6=391$，单位为 $\mathrm{kJ/mol}$。`,
        ],
      ],
      227
    )
  }

  // Each arrow in a Hess route retains its algebraic sign. Reaction routes
  // are not proposed apparatus or the actual sequence of a mechanism.
  function reactionCards(top, list, w = 245) {
    return each(list, ([expr, h, col], j) => {
      const y = top + 42 * j
      const k = col || edge
      return (
        cell(11 + w / 2, y, w, expr, ink, col === pine ? fog : col === brick ? warm : ice, 14) +
        t(339, y, h, k, 15, 'end')
      )
    })
  }
  function phaseBox(x, y, steam = false, w = 85, h = 56) {
    return camera(
      x - w / 2,
      y - h / 2,
      w,
      h,
      (!steam
        ? r(x - w / 2 + 7, y - 12, w - 14, h / 2 + 5, seaGlass) + r(x - w / 2 + 8, y - 12, w - 16, 1, blue)
        : '') + t(x, y + 5, steam ? 'H₂O(g)' : 'H₂O(l)', ink, 14),
      '#f7faf4'
    )
  }
  {
    function triangle(i) {
      return (
        caption(20, '各箭头旁为 ΔH，单位 kJ/mol') +
        pad(58, 54, 'B', 52) +
        pad(173, 104, 'A', 52) +
        pad(305, 187, 'C', 52) +
        (i ? arrow(86, 63, 142, 89, teal) : arrow(142, 89, 86, 63, blue)) +
        t(139, 55, i ? '−30' : '+30', i ? pine : blue, 15) +
        arrow(202, 112, 274, 164, teal) +
        t(267, 112, '−50', pine, 15) +
        (i === 2 ? arrow(69, 66, 271, 181, brick, 2.6, 9, '5 4') + label(130, 135, '−80', brick, 15) : '') +
        caption(
          222,
          [
            '目标从 B 到 C，先找两条已知路径',
            '从 B 出发需要把第一条箭头反过来',
            '两步相加，经过的 A 可以消去',
          ][i],
          i ? pine : edge
        )
      )
    }
    fieldFigure(
      'C09-2',
      '把箭头接成同一条路径',
      raw`同温同压，已知 $\ce{A -> B}$ 和 $\ce{A -> C}$ 两步的焓变。箭头只表示反应方向，数值写在旁边。要求从 B 到 C。`,
      triangle,
      [
        ['认起终点'],
        [
          '倒写变号',
          raw`从 B 出发，先把 $\ce{A -> B}$ 倒过来，得到 $\ce{B -> A}$。焓变由 $+30$ 变成 $-30\ \mathrm{kJ/mol}$。`,
        ],
        [
          '消去中间物',
          raw`$\ce{B -> A}$ 与 $\ce{A -> C}$ 相加，消去 A，得到 $\ce{B -> C}$。$\Delta H=-30-50=-80\ \mathrm{kJ/mol}$。`,
        ],
      ],
      240
    )
    workFigure(
      'C09-2_0',
      '2CO(g) + O₂(g) → 2CO₂(g) 的焓变为 −566 kJ/mol，求 1 mol CO₂(g) 反向分解的吸热量',
      (i) => {
        if (i < 2)
          return (
            caption(25, i ? '倒转反应，系数暂时不变' : '题给反应方向，各物质均为气态') +
            pad(76, 95, '2CO + O₂', 112) +
            pad(287, 95, '2CO₂', 107) +
            arrow(i ? 226 : 140, 91, i ? 140 : 226, 91, i ? brick : teal, 3, 10) +
            t(181, 71, i ? '+566' : '−566', i ? brick : pine, 16) +
            caption(149, '箭头上方为 ΔH 的数值，单位 kJ/mol') +
            caption(203, i ? '2 mol CO₂ 分解要吸收 566 kJ' : '只分解 1 mol CO₂，求吸热量', i ? brick : edge)
          )
        return (
          caption(24, '系数同除以二') +
          t(180, 59, 'CO₂(g) → CO(g) + ½O₂(g)', ink, 15) +
          pixelsBar(
            24,
            88,
            312,
            [
              [1, warm, '1 mol CO₂'],
              [1, ice, '1 mol CO₂'],
            ],
            31
          ) +
          dim(24, 131, 180, 131, brick) +
          t(102, 159, '吸收一半热量', brick) +
          band(201, '566 ÷ 2 = 283 kJ', true)
        )
      },
      [
        [
          '变方向',
          '原方程式写的是一氧化碳燃烧，反应放热。现在要分解二氧化碳，方向反过来，反应的焓变也需变号。',
        ],
        [
          '变反应量',
          raw`反向式中二氧化碳的计量数是 $2$，题中仅分解 $1\ \mathrm{mol}$。反应量减半，吸热量也减半。`,
        ],
      ],
      224
    )
    workFigure(
      'C09-2_1',
      '同温下生成液态水的焓变 −286 kJ/mol，液态水汽化焓 +44 kJ/mol，求生成水蒸气的焓变',
      (i) => {
        if (!i)
          return (
            caption(24, '两份记录的 ΔH，单位 kJ/mol') +
            reactionCards(73, [
              ['H₂(g) + ½O₂(g) → H₂O(l)', '−286'],
              ['H₂O(l) → H₂O(g)', '+44'],
            ]) +
            caption(194, '目标是由氢气和氧气生成 1 mol H₂O(g)')
          )
        // The drop from the elements to liquid water is 286 half-units.
        // The vapor endpoint is raised by exactly 44 of the same units.
        return (
          t(28, 22, '相对焓', edge, 13, 'start') +
          arrow(30, 206, 30, 31, edge) +
          l(51, 47, 203, 47, teal, 3) +
          t(127, 35, 'H₂(g) + ½O₂(g)', ink, 14) +
          l(95, 190, 209, 190, teal, 3) +
          t(151, 211, 'H₂O(l)', ink, 14) +
          l(248, 168, 338, 168, teal, 3) +
          t(296, 192, 'H₂O(g)', ink, 14) +
          (i === 1
            ? arrow(107, 50, 107, 187, teal, 2.7, 9) +
              t(73, 127, '−286', pine, 15) +
              dash(210, 190, 231, 190) +
              dash(232, 168, 248, 168) +
              arrow(230, 190, 230, 168, brick, 2.5, 7) +
              t(229, 149, '+44', brick, 15) +
              caption(239, '先降到液态水，再升到气态水，单位 kJ/mol')
            : dash(203, 47, 276, 47) +
              arrow(276, 47, 276, 166, teal, 3, 10) +
              t(224, 99, '−242', pine, 16) +
              band(239, 'ΔH = −286 + 44 = −242 kJ/mol', true))
        )
      },
      [
        [
          '连接相同物态',
          raw`第一步生成 $\ce{H2O(l)}$，第二步汽化消耗 $\ce{H2O(l)}$。两式中的液态水可以约去，气态水留在生成物一侧。`,
        ],
        [
          '相加时保留正负号',
          raw`汽化吸热，要加上正的 $44\ \mathrm{kJ/mol}$。生成水蒸气比生成等量液态水少放热。`,
        ],
      ],
      257
    )
    workFigure(
      'C09-2_2',
      '石墨和一氧化碳完全燃烧，每摩尔分别放热 394、283 kJ，求石墨与二氧化碳生成两摩尔一氧化碳的反应焓变',
      (i) => {
        if (!i)
          return (
            caption(24, '完全燃烧，每摩尔各自放热') +
            table(26, 53, 308, [
              ['C（石墨）', '394 kJ'],
              ['CO(g)', '283 kJ'],
            ]) +
            t(180, 150, '目标', edge) +
            t(180, 184, 'C（石墨） + CO₂(g) → 2CO(g)', ink, 15)
          )
        if (i === 1)
          return (
            caption(23, '石墨只在第一式中，CO 只在第二式中') +
            reactionCards(69, [
              ['C + O₂ → CO₂', '−394'],
              ['CO + ½O₂ → CO₂', '−283'],
            ]) +
            caption(155, 'C 指石墨，其他物质为气体，ΔH 单位 kJ/mol') +
            caption(203, '要生成两份 CO，第二式倒写后乘 2', pine)
          )
        if (i === 2)
          return (
            caption(24, '调整后，上下两式相加') +
            reactionCards(67, [
              ['C + O₂ → CO₂', '−394'],
              ['2CO₂ → 2CO + O₂', '+566', brick],
            ]) +
            caption(154, '氧气全部消去，左侧只剩一份 CO₂') +
            band(199, '合并　C + CO₂ → 2CO', true)
          )
        return (
          caption(25, '反应倒转变号，倍乘时焓变也倍乘') +
          pixelsBar(36, 55, 197, [[1, ice, '−394']], 29) +
          pixelsBar(
            36,
            102,
            283,
            [
              [1, warm, '+283'],
              [1, peach, '+283'],
            ],
            29
          ) +
          dash(233, 54, 233, 149) +
          dim(233, 144, 319, 144, pine) +
          t(275, 167, '+172', pine) +
          band(203, 'ΔH = −394 + 2 × 283 = +172 kJ/mol', true)
        )
      },
      [
        [
          '先确定方向',
          '完全燃烧时放热，两式焓变均为负。目标反应消耗石墨，生成一氧化碳，所以保留石墨燃烧式，倒写一氧化碳燃烧式。',
        ],
        [
          '约去重复项',
          raw`倒写并加倍后，第二式产生一份氧气、消耗两份二氧化碳。与第一式相加，消去全部氧气和两侧各一份二氧化碳。`,
        ],
        [
          '按同一倍数处理焓变',
          raw`第二式变成 $2\times(+283)=+566\ \mathrm{kJ/mol}$，相加后 $\Delta H=-394+566=+172\ \mathrm{kJ/mol}$。`,
        ],
      ],
      225
    )

    workFigure(
      'C09-2_3',
      '由甲烷、一氧化碳、氢气的燃烧热和水的汽化焓计算甲烷与水蒸气生成一氧化碳、氢气的反应焓变',
      (i) => {
        if (!i)
          return (
            caption(23, '燃烧热数据按生成液态水给出') +
            table(24, 43, 312, [
              ['每摩尔 CH₄ 放热', '890 kJ'],
              ['每摩尔 CO 放热', '283 kJ'],
              ['每摩尔 H₂ 放热', '286 kJ'],
              ['水的汽化焓', '+44 kJ/mol'],
            ]) +
            t(180, 188, '目标反应', edge) +
            caption(221, 'CH₄(g) + H₂O(g) → CO(g) + 3H₂(g)', ink, 14)
          )
        if (i === 1)
          return (
            caption(22, '只把水写成液态，其余均为气体') +
            reactionCards(
              65,
              [
                ['CH₄ + 2O₂ → CO₂ + 2H₂O(l)', '−890'],
                ['CO₂ → CO + ½O₂', '+283', brick],
                ['3H₂O(l) → 3H₂ + 1.5O₂', '+858', brick],
              ],
              248
            ) +
            caption(191, '各式的 ΔH 单位为 kJ/mol') +
            caption(223, '先保留甲烷燃烧式，另两式按目标改写', pine)
          )
        if (i === 2)
          return (
            caption(23, 'CO₂ 和 O₂ 恰好消去，单独核对液态水') +
            each(
              [
                ['左侧', 3],
                ['右侧', 2],
              ],
              ([name, n], j) => {
                const y = 69 + 57 * j
                return (
                  t(42, y, name, edge) +
                  rep(n, (k) =>
                    cell(112 + 90 * k, y, 82, 'H₂O(l)', k === 2 ? brick : ink, k === 2 ? warm : ice)
                  )
                )
              }
            ) +
            p('M82 85H228M82 141H228', gray, 1.5) +
            t(180, 178, 'CH₄(g) + H₂O(l) → CO(g) + 3H₂(g)', edge, 14) +
            band(220, 'ΔH = −890 + 283 + 858 = +251 kJ/mol', true)
          )
        return (
          caption(22, '需要气态水作反应物，先补上液化') +
          phaseBox(69, 77, true) +
          arrow(125, 77, 236, 77, teal) +
          phaseBox(291, 77) +
          t(180, 62, '−44 kJ/mol', pine) +
          t(181, 135, '液化产生的水，与左侧余下的液态水抵消', edge, 14) +
          t(180, 174, 'CH₄(g) + H₂O(g) → CO(g) + 3H₂(g)', ink, 14) +
          band(219, 'ΔH = +251 − 44 = +207 kJ/mol', true)
        )
      },
      [
        [
          '改写三条燃烧式',
          raw`甲烷作反应物，用正向燃烧式。一氧化碳和氢气作生成物，将各自燃烧式倒写。目标生成三份氢气，氢气燃烧式反向乘三。`,
        ],
        [
          '查水的物态',
          raw`左侧消耗三份液态水，右侧生成两份，约去后左侧还有一份。此时得到的是甲烷与液态水反应的焓变 $+251\ \mathrm{kJ/mol}$。`,
        ],
        [
          '补一条液化式',
          raw`加上 $\ce{H2O(g) -> H2O(l)}$，其焓变与汽化焓互为相反数。消去液态水后正好符合目标式。`,
        ],
      ],
      242
    )
    workFigure(
      'C09-2_4',
      '石墨和金刚石燃烧成相同状态的二氧化碳，焓变分别为 −393.5 和 −395.4 kJ/mol，求 2 mol 石墨转成金刚石的焓变',
      (i) => {
        if (i < 2)
          return (
            caption(22, '箭头表示反应方向，ΔH 单位为 kJ/mol') +
            pad(82, 68, 'C（石墨）+ O₂', 146) +
            pad(276, 68, 'C（金刚石）+ O₂', 149) +
            pad(180, 176, 'CO₂(g)', 86, pine) +
            arrow(83, 81, 145, 154, teal) +
            (i ? arrow(216, 154, 276, 81, brick) : arrow(276, 81, 216, 154, teal)) +
            t(64, 132, '−393.5', pine, 15) +
            t(296, 132, i ? '+395.4' : '−395.4', i ? brick : pine, 15) +
            caption(220, i ? '从石墨到金刚石，氧气也在两边约去' : '两种燃烧过程通向相同终态', i ? pine : edge)
          )
        return (
          caption(22, '每摩尔石墨变为金刚石') +
          t(180, 66, '−393.5 − (−395.4) = +1.9', ink, 16) +
          dim(33, 99, 327, 99, edge) +
          rep(2, (j) => cell(105 + 150 * j, 131, 144, '+1.9 kJ', pine, j ? ice : fog, 15)) +
          band(201, '2 mol 石墨转化　ΔH = +3.8 kJ', true)
        )
      },
      [
        [
          '把终态配成相同',
          '将金刚石的燃烧式倒写，配合石墨燃烧式。消去氧气和二氧化碳，剩下的就是石墨向金刚石的转化。',
        ],
        [
          '核对同素异形体和用量',
          raw`物质虽然都由碳组成，状态不同，焓不相同。每摩尔石墨转化吸热 $1.9$ kJ，$2$ mol 的焓变为 $+3.8$ kJ。`,
        ],
      ],
      239
    )
  }

  // C09 · The readout is a temperature difference. For a closed heat
  // budget the reaction's heat has the opposite sign to cup + solution.
  {
    function measure(x, y, name, concentration) {
      return (
        vessel(x, y, 99, 86, 0.63, 'water') +
        t(x, y - 66, name, ink) +
        t(x, y - 26, '50 mL', edge) +
        t(x, y + 24, concentration + ' mol/L', edge)
      )
    }
    function probes(delta, note, a, b) {
      return (
        labCal(83, 187, delta) +
        p('M143 89H213', edge, 1.5) +
        t(274, 94, a, edge) +
        p('M118 163H192V130H213', edge, 1.5) +
        t(274, 135, b, edge) +
        caption(215, note)
      )
    }
    function capacities(top, solution, cup, mass, addition) {
      const left = 25,
        w = 310,
        k = w / (solution + cup)
      return (
        pixelsBar(
          left,
          top,
          w,
          [
            [solution, ice, mass + ' × 4.2 = ' + solution],
            [cup, peach],
          ],
          29
        ) +
        p(`M${left + (solution + cup / 2) * k} ${top + 30}v15h-24`, rust, 1.4) +
        t(left + (solution + cup / 2) * k - 29, top + 50, addition, rust, 14, 'end')
      )
    }
    fieldFigure(
      'C09-3',
      '温度升高，热量从哪里来',
      raw`稀酸和稀碱在恒压绝热杯内反应。两份溶液及杯同温，反应后温度计的示数升高。把杯和溶液都看作吸收热量的一方。`,
      (i) => {
        if (!i) return probes('ΔT > 0', '测得温升 ΔT，怎样求中和焓？', '量热杯', '混合液')
        if (i === 1)
          return (
            caption(23, '忽略向外传热') +
            pad(181, 63, '中和反应放热', 149, brick) +
            arrow(148, 79, 90, 119, brick, 2.7, 9) +
            arrow(213, 79, 270, 119, brick, 2.7, 9) +
            each(
              [
                ['溶液吸热', 'mcΔT'],
                ['杯吸热', 'C杯 ΔT'],
              ],
              ([a, b], j) => {
                const x = j ? 270 : 90
                return pad(x, 142, a, 137, pine) + t(x, 172, b, ink, 16)
              }
            ) +
            caption(214, '反应放热量 = 溶液吸热量 + 杯吸热量', pine)
          )
        if (i === 2)
          return (
            caption(24, '按实际生成的水量计算') +
            labCal(81, 201, '+5 ℃', { k: 0.93 }) +
            table(150, 53, 198, [
              ['溶液', '50 g'],
              ['比热容', '4.2 J/(g·℃)'],
              ['杯吸热', '忽略'],
              ['新生成水', '0.020 mol'],
            ]) +
            t(248, 190, '反应放热 1 050 J', pine)
          )
        return (
          caption(22, '统一热量单位，再折合为每摩尔') +
          caption(58, '每格表示生成 0.020 mol 水，需 50 格') +
          rep(50, (j) =>
            panel(67 + (j % 10) * 23, 75 + Math.floor(j / 10) * 17, 19, 14, j ? 'slate' : 'ochre')
          ) +
          band(210, 'ΔH = (−1.05 ÷ 0.020) kJ/mol = −52.5 kJ/mol', true)
        )
      },
      [
        ['读温差'],
        [
          '列热量收支',
          raw`溶液和杯的温升相同。二者合计吸热 $q_{\text{吸}}=(mc+C_{\text{杯}})\Delta T$。若忽略散热，反应的热效应与之等大反号。`,
        ],
        [
          '代入数据',
          raw`例如忽略杯吸热，溶液吸热 $50\times4.2\times5=1050\ \mathrm J$，中和反应放热 $1.05\ \mathrm{kJ}$。`,
        ],
        [
          '折合到一摩尔',
          raw`测出的是生成 $0.020$ mol 水时的热效应，要除以新生成水的物质的量。原溶液中的水不计入。放热时焓变为负。`,
        ],
      ],
      233
    )
    workFigure(
      'C09-3_0',
      '稀盐酸与氢氧化钠溶液中和，量热杯明显向外散热',
      (i) => {
        if (!i)
          return (
            caption(24, '稀盐酸与氢氧化钠溶液反应') +
            labCal(123, 198, 'ΔT') +
            rep(3, (j) => arrow(177, 125 + 24 * j, 243, 111 + 24 * j, brick, 2.3, 8)) +
            t(285, 137, '散热', brick, 15)
          )
        if (i === 1)
          return (
            caption(24, '取相同反应量，比较热量去向') +
            t(53, 80, '理想', edge) +
            pixelsBar(95, 58, 242, [[1, ice, '用于升温']], 31) +
            t(53, 137, '实测', edge) +
            pixelsBar(
              95,
              115,
              242,
              [
                [4, ice, '用于升温'],
                [1, peach, '散失'],
              ],
              31
            ) +
            caption(194, '散热越多，测得的温升越低。比例仅示意', pine)
          )
        return (
          caption(24, '负值越接近零，数值越大') +
          arrow(27, 120, 339, 120, edge) +
          each(
            [
              [64, '真实值', pine],
              [191, '测得值', brick],
              [295, '0', edge],
            ],
            ([x, s, c]) => l(x, 114, x, 127, c, 2) + t(x, 148, s, c, 15)
          ) +
          arrow(64, 88, 191, 88, brick, 2.5, 9) +
          t(127, 69, 'ΔH 偏大', brick) +
          band(192, '|ΔH| 偏小，ΔH 偏大', true)
        )
      },
      [
        ['少算了哪部分热', '反应放出的热量中，有一部分散入外界。只按实测温升计算，会低估反应放出的热量。'],
        [
          '在数轴上找位置',
          '中和反应放热。算出的放热量偏小，焓变的绝对值也偏小。测得的焓变仍为负值，但比真实值大。',
        ],
      ],
      220
    )
    workFigure(
      'C09-3_1',
      '两份同温溶液混合，总质量 100 g，温升 6 ℃，忽略容器吸热',
      (i) => {
        if (!i) return probes('+6 ℃', '比热容 4.2 J/(g·℃)，求吸热量（kJ）', '忽略吸热', '合计 100 g')
        if (i === 1)
          return (
            caption(23, '每升高 1 ℃ 所需的热量') +
            t(180, 60, '100 × 4.2 = 420 J/℃', ink, 16) +
            rep(
              6,
              (j) => panel(22 + j * 53, 92, 49, 41, j ? 'slate' : 'ochre') + t(46 + j * 53, 156, '1 ℃', edge)
            ) +
            caption(202, '同一份 100 g 溶液，连续升高 6 ℃', pine)
          )
        return (
          caption(24, '每格代表吸收 420 J') +
          rep(6, (j) =>
            cell(80 + (j % 3) * 100, 78 + 40 * Math.floor(j / 3), 92, '420 J', ink, j % 2 ? fog : ice)
          ) +
          t(180, 164, '6 × 420 J = 2 520 J', edge, 15) +
          band(209, '2 520 J = 2.52 kJ', true)
        )
      },
      [
        [
          '求热容',
          raw`取两份溶液混合后的总质量 $100$ g。质量乘比热容得到这份混合液的热容 $420\ \mathrm{J/{}^\circ C}$。`,
        ],
        ['求吸热量', raw`溶液共吸热 $420\times 6=2520\ \mathrm J$。题设求千焦，数值除以 $1000$。`],
      ],
      231
    )

    workFigure(
      'C09-3_2',
      '各 50 mL 同温的稀盐酸和氢氧化钠溶液混合，温升 3.4 ℃，求实测中和焓',
      (i) => {
        if (!i)
          return (
            caption(24, '两份溶液初温、密度和比热容均相同') +
            measure(91, 136, '稀盐酸', '0.50') +
            measure(269, 136, 'NaOH 溶液', '0.60') +
            caption(199, 'ρ = 1.0 g/mL　c = 4.2 J/(g·℃)') +
            caption(225, '温升 3.4 ℃，忽略其他热效应')
          )
        if (i === 1)
          return (
            caption(23, '每格为 0.005 mol，同列一一配对') +
            each(
              [
                ['H⁺', 5],
                ['OH⁻', 6],
              ],
              ([name, n], j) => {
                const y = 56 + 66 * j
                return (
                  t(47, y + 20, name, ink, 15) +
                  rep(n, (k) => panel(92 + 40 * k, y, 33, 31, k === 5 ? 'ochre' : j ? 'azure' : 'jade'))
                )
              }
            ) +
            rep(5, (k) => l(108 + 40 * k, 88, 108 + 40 * k, 120, teal, 2)) +
            t(309, 177, '过量', rust) +
            dim(92, 168, 284, 168, pine) +
            band(217, '生成水　5 × 0.005 mol = 0.025 mol', true)
          )
        if (i === 2)
          return (
            caption(23, '求吸热量时，两份溶液都计入') +
            pixelsBar(
              34,
              55,
              292,
              [
                [1, ice, '50 g'],
                [1, fog, '50 g'],
              ],
              29
            ) +
            t(180, 121, '总质量 (50 + 50) × 1.0 g = 100 g', edge) +
            t(180, 163, '溶液吸热 (100 × 4.2 × 3.4) J', ink, 15) +
            band(216, '反应放热　1 428 J = 1.428 kJ', true)
          )
        return (
          caption(23, '把生成 0.025 mol 水时的放热量放大 40 倍') +
          rep(40, (j) =>
            panel(49 + (j % 10) * 27, 52 + Math.floor(j / 10) * 22, 22, 18, j ? 'slate' : 'ochre')
          ) +
          t(180, 171, 'ΔH = (−1.428 ÷ 0.025) kJ/mol', ink, 15) +
          band(217, 'ΔH ≈ −57.1 kJ/mol', true)
        )
      },
      [
        [
          '先配对',
          raw`酸提供 $0.50\times 0.050=0.025$ mol $\ce{H+}$，碱提供 $0.60\times0.050=0.030$ mol $\ce{OH-}$。两者等量中和，盐酸不足。`,
        ],
        [
          '分清两种用量',
          raw`计算溶液吸热用混合后的总质量，过量碱也在溶液中。计算生成水的物质的量时，只计实际反应的部分。`,
        ],
        [
          '加负号再折算',
          raw`溶液吸热，反应放热。生成 $0.025$ mol 水时反应放热 $1.428$ kJ，故中和焓为 $-57.12\ \mathrm{kJ/mol}$。按题意保留一位小数。`,
        ],
      ],
      245
    )
    workFigure(
      'C09-3_3',
      '恒压绝热，同温强酸强碱中和，量热杯热容 30 J/℃，温升 6.3 ℃，求中和焓及漏算杯吸热的影响',
      (i) => {
        if (!i)
          return (
            labCal(75, 190, '+6.3 ℃') +
            table(145, 44, 204, [
              ['混合液', '100 g'],
              ['比热容', '4.2 J/(g·℃)'],
              ['杯热容', '30 J/℃'],
              ['生成水', '0.050 mol'],
            ]) +
            caption(222, '恒压绝热，仪表显示温升')
          )
        if (i === 1)
          return (
            caption(23, '溶液和杯的热容，单位为 J/℃') +
            capacities(54, 420, 30, 100, '杯　30') +
            t(180, 146, '总热容 (420 + 30) J/℃ = 450 J/℃', edge) +
            band(210, '合计吸热 (450 × 6.3) J = 2 835 J', true)
          )
        if (i === 2)
          return (
            caption(23, '生成 0.050 mol 水，反应放热 2.835 kJ') +
            rep(20, (j) =>
              panel(48 + (j % 10) * 27, 66 + Math.floor(j / 10) * 28, 22, 23, j ? 'slate' : 'ochre')
            ) +
            caption(154, '每格代表生成 0.050 mol 水，共 20 格') +
            band(210, 'ΔH = (−2.835 ÷ 0.050) kJ/mol = −56.7 kJ/mol', true)
          )
        return (
          caption(24, '相同温升，漏算杯吸热会怎样？') +
          t(52, 78, '计入', edge) +
          pixelsBar(
            87,
            58,
            243,
            [
              [2646, ice, '溶液吸热 2 646 J'],
              [189, peach],
            ],
            29
          ) +
          t(52, 134, '漏算', edge) +
          pixelsBar(87, 114, 226.8, [[1, ice, '2 646 J']], 29) +
          dash(313.8, 89, 313.8, 160) +
          dash(330, 89, 330, 160) +
          t(286, 183, '少算 189 J', rust) +
          caption(220, '放热量被低估，|ΔH| 偏小', pine, 15)
        )
      },
      [
        [
          '热容相加',
          raw`杯和溶液共同升温。先把溶液的热容 $100\times4.2=420\ \mathrm{J/{}^\circ C}$ 和杯的热容相加，再乘 $6.3\ {}^\circ\mathrm C$。`,
        ],
        [
          '折合到每摩尔',
          raw`中和反应放出的热量为 $2.835$ kJ。以中和生成 $1$ mol 水为准，反应放出的热量是本次的 $20$ 倍。再根据放热确定焓变的符号。`,
        ],
        [
          '量化漏算的部分',
          raw`漏算杯吸收的 $30\times6.3=189$ J，反应放热量就少算了 $189$ J。计算时生成水的物质的量不变，所得焓变绝对值偏小。`,
        ],
      ],
      243
    )
    workFigure(
      'C09-3_4',
      '同一绝热杯中先给 100 g 水和杯供热，再测某盐在 100 g 水中溶解的热效应，两次初温各自相同',
      (i) => {
        if (!i)
          return (
            caption(23, '同一杯，两次各用 100 g 水。仪表显示温差') +
            each(
              [
                ['输入 940 J', '+2.0 ℃'],
                ['溶盐 5.0 g', '−4.0 ℃'],
              ],
              ([a, b], j) => {
                const x = 90 + 180 * j
                return labCal(x, 180, b, { level: j ? 59 : 56, k: 0.93 }) + t(x, 204, a, edge)
              }
            ) +
            caption(235, '比热容 4.2 J/(g·℃)　盐的摩尔质量 100 g/mol')
          )
        if (i === 1)
          return (
            caption(23, '第一次，热容的单位为 J/℃') +
            t(180, 61, '水和杯的总热容　940 ÷ 2.0 = 470', edge) +
            capacities(97, 420, 50, 100, '剩余部分属于杯') +
            band(214, '杯的热容　(470 − 420) J/℃ = 50 J/℃', true)
          )
        if (i === 2)
          return (
            caption(23, '第二次，热容的单位为 J/℃') +
            t(180, 61, '溶液质量　100 g + 5.0 g = 105 g', edge) +
            capacities(97, 441, 50, 105, '同一个杯　50') +
            band(214, '溶液和杯　(441 + 50) J/℃ = 491 J/℃', true)
          )
        return (
          caption(24, '温度降低，溶液和杯放热') +
          pad(93, 76, '溶液和杯', 127) +
          pad(267, 76, '盐溶解', 117) +
          arrow(95, 107, 265, 107, brick, 2.4, 8) +
          t(180, 132, '1 964 J', brick, 15) +
          caption(175, 'n(盐) = (5.0 ÷ 100) mol = 0.050 mol') +
          band(222, 'ΔH = (1.964 ÷ 0.050) kJ/mol = +39.28 kJ/mol', true)
        )
      },
      [
        [
          '先标定量热杯',
          raw`第一次已知输入热量和温升，二者相除得到总热容。减去 $100$ g 水的热容，得到量热杯自身的热容。`,
        ],
        [
          '只沿用杯的热容',
          raw`第二次杯没换，杯的热容仍是 $50\ \mathrm{J/{}^\circ C}$。溶液质量需要把盐也算进去，溶液热容变成 $105\times4.2=441\ \mathrm{J/{}^\circ C}$。`,
        ],
        [
          '从降温判断符号',
          raw`溶液与杯降温，合计放热 $491\times4.0=1964$ J，说明盐溶解吸热。除以盐的物质的量，此条件下的摩尔溶解焓为 $+39.28\ \mathrm{kJ/mol}$。`,
        ],
      ],
      253
    )
  }

  // C12 · Electron arrows are confined to metal leads. In source mode,
  // electrons leave one terminal and return to the other. Their direction
  // through the source is intentionally not drawn.
  function leads(a, b, { top = 70, dir = 0, y = 32, source = 0, name = '负载' } = {}) {
    const rail = (x, u, positive) => {
      const c = source ? (positive ? brick : blue) : gray
      const d = `M${x} ${top}V${y}H${u}`
      const lo = Math.min(x, u) + 5,
        hi = Math.max(x, u) - 5
      return (
        p(d, ink, 5) +
        p(d, c, 2.6) +
        (dir
          ? arrow(dir > 0 ? lo : hi, y, dir > 0 ? hi : lo, y, sun, 3, 9) +
            t((lo + hi) / 2, y - 10, 'e⁻', brick, 14)
          : '')
      )
    }
    return (
      rail(a, 135, source > 0) +
      rail(b, 225, source < 0) +
      panel(134, y - 18, 92, 36, steel, 5) +
      chip(139, y - 13, 82, 26, ink, 2) +
      (source
        ? t(151, y + 5, source > 0 ? '+' : '−', source > 0 ? peach : sea, 16) +
          t(209, y + 5, source > 0 ? '−' : '+', source > 0 ? sea : peach, 16) +
          t(180, y + 5, '电源', white, 14)
        : t(180, y + 5, name, mint, 14)) +
      rep(2, (j) => r(135 + 86 * j, y - 5, 4, 10, honey))
    )
  }
  function electrode(x, y, bottom, col = graphite, w = 24, porous = false) {
    return (
      panel(x - w / 2, y, w, bottom - y, col) +
      (porous
        ? rep(Math.floor((bottom - y - 16) / 10), (j) => r(x - w / 2 + 4, y + 9 + j * 10, w - 8, 3, col[1]))
        : '') +
      panel(x - 8, y - 5, 16, 11, steel) +
      r(x - 4, y - 2, 7, 2, white)
    )
  }
  function separator(x, y, h, col = 'azure') {
    return (
      panel(x - 8, y, 16, h, col) + rep(Math.floor((h - 6) / 8), (j) => r(x - 8, y + 5 + 8 * j, 16, 3, ivory))
    )
  }
  function bipolar(n, p, y = 66) {
    return (
      pad(32, y, '负极', 47, brick) +
      cell(201, y, 284, n, ink, warm, 15) +
      pad(32, y + 42, '正极', 47, pine) +
      cell(201, y + 42, 284, p, ink, fog, 15)
    )
  }
  function fuelPanel({
    left = 'H₂',
    right = 'O₂',
    middle = '碱性电解质',
    dir = 0,
    membrane = false,
    charge = '',
    motion = 0,
  } = {}) {
    return (
      leads(82, 278, { dir }) +
      panel(10, 75, 340, 108, steel, 6) +
      chip(16, 81, 328, 96, '#f7faf4', 3) +
      r(94, 81, 172, 96, seaGlass) +
      electrode(82, 66, 182, graphite, 24, true) +
      electrode(278, 66, 182, graphite, 24, true) +
      (membrane ? separator(180, 76, 105) : '') +
      pad(180, 114, middle, 141) +
      t(43, 107, left, ink, 15) +
      t(316, 107, right, ink, 15) +
      pair(43, 139, pearl, 10) +
      pair(316, 139, 'rose', 11) +
      (motion ? arrow(motion > 0 ? 111 : 249, 154, motion > 0 ? 249 : 111, 154, teal, 3.5, 10) : '') +
      (charge ? cell(180, 147, 57, charge, pine, fog, 15) : '')
    )
  }
  {
    function bridge(done) {
      const d = 'M130 165V86H230V165'
      return (
        leads(53, 307, { dir: done ? 1 : 0 }) +
        vessel(90, 186, 139, 90, 0.72, 'water', '', false) +
        vessel(270, 186, 139, 90, 0.72, 'cu', '', false) +
        electrode(53, 67, 176, zinc, 28) +
        electrode(307, 67, 176, copper, 28) +
        p(d, steel[1], 17) +
        p(d, ivory, 13) +
        p(d, '#f4d691', 9) +
        t(180, 71, '盐桥', edge) +
        label(53, 89, 'Zn', ink) +
        label(307, 89, 'Cu', ink) +
        label(94, 151, 'Zn²⁺', ink, 14) +
        label(264, 151, 'Cu²⁺', ink, 14) +
        (done
          ? arrow(130, 109, 130, 158, teal, 3, 8) +
            arrow(230, 109, 230, 158, teal, 3, 8) +
            t(91, 215, '阴离子进入负极室', brick) +
            t(269, 215, '阳离子进入正极室', pine)
          : band(219, 'Zn + Cu²⁺ → Zn²⁺ + Cu'))
      )
    }
    workFigure(
      'C12-1_0',
      '锌铜原电池，总反应为锌和铜离子生成锌离子和铜，判断外电路电子方向',
      (i) => {
        if (i !== 1) return bridge(i === 2)
        return (
          caption(23, '从总反应中分别追踪锌和铜') +
          each(
            [
              ['Zn', 'Zn²⁺', '失去', zinc],
              ['Cu²⁺', 'Cu', '得到', copper],
            ],
            ([a, b, c, col], j) => {
              const y = 69 + j * 77
              return (
                atomSymbol(41, y, a, col, 19) +
                arrow(71, y, 149, y, edge) +
                atomSymbol(179, y, b, col, 19) +
                t(240, y + 5, c, j ? pine : brick) +
                eGroup(284, y, 2, 27, 10)
              )
            }
          ) +
          band(216, 'Zn 被氧化，Cu²⁺ 被还原', true)
        )
      },
      [
        [
          '谁失电子',
          raw`锌从零价升到 $+2$ 价，失去电子，在负极发生氧化反应。铜离子得到电子，在正极还原为铜。`,
        ],
        ['沿导线追踪', '电子由锌极经外电路到达铜极。盐桥中阴、阳离子分别向负极室和正极室迁移，使电路连通。'],
      ],
      241
    )
    workFigure(
      'C12-1_1',
      '碱性氢氧燃料电池放电，写出氢气一极的反应',
      (i) => {
        if (!i) return fuelPanel() + caption(213, '放电时，氢气一极发生什么反应？')
        if (i === 1)
          return (
            caption(23, '只追踪来自 H₂ 的两个氢原子') +
            stickPair(62, 97, 'H', 'H', 1, 1.16) +
            arrow(112, 97, 224, 97, teal, 2.3, 8) +
            atomSymbol(255, 97, 'H', pearl, 13) +
            atomSymbol(302, 97, 'H', pearl, 13) +
            t(60, 150, '氢气中　0 价', edge) +
            t(272, 150, '水中　+1 价', edge) +
            eGroup(156, 69, 2, 26, 9) +
            caption(205, '两个氢原子合计失去 2 个电子', brick, 14)
          )
        return (
          caption(23, '碱性介质中，用 OH⁻ 和 H₂O 配平') +
          cell(89, 81, 142, 'H₂ + 2OH⁻', ink, ice, 16) +
          arrowGap(163, 76, 33) +
          cell(269, 81, 142, '2H₂O + 2e⁻', ink, fog, 16) +
          rep(2, (j) => {
            const x = 89 + 180 * j
            return t(x, 125, '4 H　2 O', edge) + t(x, 157, '电荷数之和 −2', pine)
          }) +
          band(210, '负极　H₂ + 2OH⁻ → 2H₂O + 2e⁻', true)
        )
      },
      [
        [
          '先确定电子一侧',
          raw`氢气被氧化，电子写在生成物一侧。一个 $\ce{H2}$ 分子含两个氢原子，每个氢原子的化合价升高一价。`,
        ],
        [
          '再查介质和电荷',
          raw`右侧有两个电子，左侧补两个 $\ce{OH-}$ 使电荷守恒。左边共四个氢、两个氧，所以右边写两个 $\ce{H2O}$。`,
        ],
      ],
      233
    )
    workFigure(
      'C12-1_2',
      '甲醇完全氧化生成二氧化碳，氧气还原成水，消耗甲醇 0.20 mol',
      (i) => {
        if (!i)
          return (
            caption(24, '两种物质分别发生的变化，未配平') +
            each(
              [
                ['CH₃OH', 'CO₂'],
                ['O₂', 'H₂O'],
              ],
              ([a, b], j) => {
                const y = 77 + j * 66
                return pad(71, y, a, 93) + arrow(130, y - 5, 230, y - 5, edge) + pad(289, y, b, 93)
              }
            ) +
            caption(203, '消耗 0.20 mol 甲醇，求氧气的物质的量')
          )
        if (i === 1)
          return (
            caption(24, '逐个原子核对升降价') +
            t(91, 68, '甲醇中的 C', edge) +
            t(269, 68, '氧气中的 O', edge) +
            t(91, 105, '−2 → +4', brick, 16) +
            t(269, 105, '0 → −2', pine, 16) +
            eGroup(39, 138, 6, 21) +
            rep(2, (k) => eGroup(232 + 52 * k, 138, 2, 21)) +
            t(91, 179, '1 个 C 失 6e⁻', brick) +
            t(269, 179, '2 个 O 得 4e⁻', pine) +
            caption(218, '每个 O₂ 分子中有两个氧原子')
          )
        return (
          caption(24, '两极的电子数相等') +
          t(50, 79, '甲醇', edge) +
          eGroup(92, 74, 12, 21) +
          rep(2, (k) => dim(83 + 126 * k, 53, 206 + 126 * k, 53, brick)) +
          t(50, 143, '氧气', edge) +
          eGroup(92, 138, 12, 21) +
          rep(3, (k) => dim(83 + 84 * k, 159, 164 + 84 * k, 159, pine)) +
          caption(113, '2 份甲醇对应 3 份氧气', edge) +
          band(212, 'n(O₂) = (0.20 × 6 ÷ 4) mol = 0.30 mol', true)
        )
      },
      [
        [
          '分别数电子',
          raw`甲醇分子中 $x+4\times(+1)-2=0$，碳的化合价 $x=-2$。变为二氧化碳时碳升高六价。氧气变成水时，每个氧原子降低两价。`,
        ],
        [
          '使得失相等',
          raw`同一外电路中，甲醇失去电子的物质的量等于氧气得到电子的物质的量。于是 $6n(\ce{CH3OH})=4n(\ce{O2})$。`,
        ],
      ],
      236
    )

    workFigure(
      'C12-1_3',
      '碱性锌空气电池，锌转化成氧化锌，消耗锌 13.0 g，忽略副反应',
      (i) => {
        if (!i)
          return (
            leads(66, 272) +
            camera(20, 77, 320, 99, r(25, 82, 235, 89, seaGlass)) +
            electrode(66, 66, 173, zinc, 30) +
            electrode(272, 66, 176, graphite, 24, true) +
            label(66, 135, 'Zn', ink) +
            t(164, 121, 'KOH 溶液', ink) +
            t(164, 151, 'Zn 转化为 ZnO', edge) +
            t(310, 108, '空气', edge) +
            t(310, 137, 'O₂', ink, 15) +
            caption(211, '锌的质量 13.0 g，摩尔质量 65 g/mol')
          )
        if (i === 1)
          return (
            caption(23, '锌失电子，氧气得电子') +
            bipolar('Zn + 2OH⁻ → ZnO + H₂O + 2e⁻', 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', 63) +
            rep(2, (j) => eGroup(104 + 87 * j, 153, 2, 39, 10)) +
            caption(198, '负极式要乘 2，才会失去 4 个电子', pine, 14)
          )
        if (i === 2)
          return (
            caption(23, '只看两极都出现的物质或电子') +
            each(
              [
                ['4OH⁻', '消耗', '生成'],
                ['2H₂O', '生成', '消耗'],
                ['4e⁻', '放出', '接受'],
              ],
              ([s, a, b], j) => {
                const x = 68 + 112 * j
                return pad(x, 65, s, 83) + t(x, 107, '负极' + a, brick) + t(x, 143, '正极' + b, pine)
              }
            ) +
            caption(177, '相加时这三项都能约去') +
            band(216, '总反应　2Zn + O₂ → 2ZnO', true)
          )
        return (
          caption(23, '每摩尔锌失去 2 mol 电子') +
          pad(84, 78, '13.0 g Zn', 125) +
          arrow(153, 73, 208, 73, edge) +
          pad(276, 78, '0.20 mol Zn', 122) +
          t(181, 59, '÷ 65', edge) +
          arrow(275, 102, 275, 151, brick) +
          t(238, 134, '× 2', brick) +
          eGroup(260, 168, 2, 30, 10) +
          band(213, 'n(e⁻) = (0.20 × 2) mol = 0.40 mol', true)
        )
      },
      [
        [
          '逐极配平',
          raw`锌变成氧化锌，锌从零价升至 $+2$ 价。用 $\ce{OH-}$ 和 $\ce{H2O}$ 分别配平两极反应。两式都要检查电荷和原子数。`,
        ],
        [
          '按电子数相加',
          raw`把负极式乘二，再与正极式相加，两边的 $\ce{4OH-}$、$\ce{2H2O}$ 和四个电子可以消去。剩下锌与氧气生成氧化锌。`,
        ],
        [
          '选一极计算',
          raw`锌的物质的量为 $13.0/65=0.20$ mol。每摩尔锌失两摩尔电子。负极失去的电子就是正极得到的电子，只统计一遍。`,
        ],
      ],
      237
    )
    workFigure(
      'C12-1_4',
      '铈铁酸性液流电池，惰性电极，放电时四价铈与亚铁离子反应，忽略金属离子跨膜',
      (i) => {
        if (!i)
          return (
            leads(43, 317) +
            camera(18, 80, 324, 99, '', '#f9fcf9') +
            separator(180, 78, 101) +
            electrode(43, 67, 175, graphite, 22, true) +
            electrode(317, 67, 175, graphite, 22, true) +
            t(112, 107, '铈一侧', edge) +
            t(251, 107, '铁一侧', edge) +
            t(112, 147, 'Ce⁴⁺ → Ce³⁺', ink) +
            t(251, 147, 'Fe²⁺ → Fe³⁺', ink) +
            caption(208, '两极均为惰性导体，金属离子不跨膜') +
            caption(234, '只示意反应区，省略储液罐和泵')
          )
        if (i === 1)
          return (
            leads(43, 317, { dir: -1 }) +
            camera(18, 80, 324, 99, '', '#f9fcf9') +
            separator(180, 78, 101) +
            electrode(43, 67, 175, graphite, 22, true) +
            electrode(317, 67, 175, graphite, 22, true) +
            t(112, 109, '正极还原', pine) +
            t(251, 109, '负极氧化', brick) +
            t(112, 147, 'Ce⁴⁺ 得 1e⁻', pine) +
            t(251, 147, 'Fe²⁺ 失 1e⁻', brick) +
            caption(216, '电极材料只负责传导电子，溶液中离子变价', edge)
          )
        return (
          caption(24, '只跟踪正极室中发生反应的那部分铈') +
          pad(78, 83, 'Ce⁴⁺', 95, brick) +
          arrow(142, 78, 218, 78, teal) +
          pad(282, 83, 'Ce³⁺', 95, pine) +
          t(180, 60, '+ e⁻', edge, 15) +
          t(78, 131, '−0.25 mol', brick, 15) +
          t(282, 131, '+0.25 mol', pine, 15) +
          t(180, 175, '一个 Ce⁴⁺ 变成一个 Ce³⁺', edge) +
          band(221, '正极室中铈元素的总物质的量不变', true)
        )
      },
      [
        [
          '惰性电极处谁变价',
          raw`正极得电子，$\ce{Ce^4+ + e- -> Ce^3+}$。负极失电子，$\ce{Fe^2+ -> Fe^3+ + e-}$。电子经外电路从铁离子所在一侧移向铈离子所在一侧。`,
        ],
        [
          '区分离子与元素',
          raw`每转移 $1$ mol 电子，有 $1$ mol $\ce{Ce^4+}$ 消耗且生成等量 $\ce{Ce^3+}$。转移 $0.25$ mol 电子时二者一减一增，铈元素总量不变。`,
        ],
      ],
      254
    )
  }

  // Compare the same electrode in discharge and charge. Its label stays
  // on the same side even when the current reverses.
  {
    function reversible(i) {
      return (
        leads(53, 307, { dir: i === 1 ? -1 : i === 2 ? 1 : 0, source: i === 2 ? 1 : 0 }) +
        camera(
          21,
          75,
          318,
          95,
          separator(180, 76, 94) +
            electrode(53, 68, 170, graphite, 28) +
            electrode(307, 68, 170, graphite, 28) +
            label(53, 125, 'X', ink, 15) +
            t(121, 111, i === 2 ? '氧化' : '还原', i === 2 ? brick : edge, 15) +
            (i ? t(121, 145, i === 2 ? '失电子' : '得电子', ink) : '') +
            (i
              ? t(241, 111, i === 2 ? '还原' : '氧化', edge, 15) +
                t(241, 145, i === 2 ? '得电子' : '失电子', edge)
              : t(241, 126, '另一极', edge)),
          seaGlass
        ) +
        caption(
          205,
          ['放电时 X 极发生还原反应', '放电时，X 是电池的正极', '充电时，X 接电源正极，作阳极'][i],
          i ? pine : edge,
          14
        )
      )
    }
    workFigure(
      'C12-2_0',
      '可充电电池，放电时 X 极发生还原反应，问理想可逆充电时如何接线',
      reversible,
      [
        [
          '先给放电的 X 定位',
          '放电时电池对外供电，发生还原反应的一极得到电子。电子从另一极经负载到达 X，X 是电池的正极。',
        ],
        [
          '再使反应倒过来',
          '充电时，X 极要把电子交给外电源的正极，使原来的还原产物发生氧化。按反应命名，X 在充电时作阳极。',
        ],
      ],
      225
    )
    workFigure(
      'C12-2_1',
      '两室电解槽只允许钙离子跨膜，外电路转移 0.60 mol 电子',
      (i) => {
        if (!i)
          return (
            caption(23, '隔膜只让 Ca²⁺ 通过') +
            camera(
              30,
              51,
              300,
              86,
              separator(180, 51, 86) +
                t(95, 100, '一侧', edge) +
                t(265, 100, '另一侧', edge) +
                pad(180, 99, 'Ca²⁺', 65),
              seaGlass
            ) +
            caption(175, '外电路共转移 0.60 mol 电子') +
            caption(203, '忽略其他载流方式，只求跨膜离子的量')
          )
        if (i === 1)
          return (
            caption(23, '比较每个粒子携带的电荷量大小') +
            each(
              [
                ['电子', 1],
                ['Ca²⁺', 2],
              ],
              ([name, n], j) => {
                const y = 71 + j * 69
                return (
                  t(48, y + 5, name, edge) +
                  (j ? atomSymbol(104, y, 'Ca²⁺', 'iris', 20) : electron(104, y, 15)) +
                  rep(n, (k) => panel(162 + 64 * k, y - 15, 60, 29, j ? 'jade' : 'ochre')) +
                  t(316, y + 5, n + ' 格', edge)
                )
              }
            ) +
            caption(207, '一格代表一个元电荷的电荷量')
          )
        return (
          caption(23, '每 0.20 mol 电子配 0.10 mol Ca²⁺') +
          t(43, 73, '电子', edge) +
          t(43, 151, 'Ca²⁺', edge) +
          rep(3, (j) => {
            const x = 117 + j * 88
            return (
              rep(2, (k) => panel(x - 39 + k * 41, 53, 37, 27, 'ochre')) +
              dim(x - 39, 101, x + 39, 101, teal) +
              panel(x - 39, 130, 78, 27, 'jade')
            )
          }) +
          band(210, 'n(Ca²⁺) = (0.60 ÷ 2) mol = 0.30 mol', true)
        )
      },
      [
        [
          '按电荷量对应',
          raw`只靠 $\ce{Ca^2+}$ 跨膜载流。内、外电路通过的电荷量大小相同。一个 $\ce{Ca^2+}$ 携带的电荷量大小是一个电子的两倍。`,
        ],
        [
          '将电子数成对分组',
          raw`电子和钙离子的物质的量应为 $2:1$，即 $2n(\ce{Ca^2+})=n(\ce{e-})$。不能直接把电子的物质的量当作钙离子的物质的量。`,
        ],
      ],
      233
    )
    workFigure(
      'C12-2_2',
      '质子交换膜氢氧燃料电池放电，氢气极消耗 0.15 mol 氢气',
      (i) => {
        if (!i)
          return (
            fuelPanel({ middle: '质子交换膜', membrane: true }) +
            caption(215, '氢气极消耗 0.15 mol H₂，膜内怎样载流？')
          )
        if (i === 1)
          return (
            caption(24, '先看 H⁺ 在哪一极产生') +
            bipolar('2H₂ → 4H⁺ + 4e⁻', 'O₂ + 4H⁺ + 4e⁻ → 2H₂O', 69) +
            t(62, 170, '氢气极', brick) +
            arrow(103, 165, 257, 165, teal, 2.8, 9) +
            t(180, 152, 'H⁺', pine, 16) +
            t(298, 170, '氧气极', pine) +
            caption(215, '膜只传导质子，电子经外电路传递')
          )
        return (
          fuelPanel({ dir: 1, middle: '质子交换膜', membrane: true, charge: 'H⁺', motion: 1 }) +
          band(215, 'n(H⁺) = (0.15 × 2) mol = 0.30 mol', true)
        )
      },
      [
        [
          '查两极反应',
          raw`酸性介质中，氢气被氧化产生 $\ce{H+}$，氧气还原时消耗 $\ce{H+}$。所以质子通过膜由氢气极向氧气极净迁移。`,
        ],
        [
          '用氢原子数核对',
          raw`每消耗 $1$ mol $\ce{H2}$ 产生 $2$ mol $\ce{H+}$，同时失去 $2$ mol 电子。题中消耗 $0.15$ mol $\ce{H2}$，有 $0.30$ mol $\ce{H+}$ 跨膜。`,
        ],
      ],
      236
    )

    function intercalation(full = false) {
      // One Li marker illustrates the change of host only. Lattice
      // geometry and site occupancy are not implied.
      return (
        leads(42, 318, { dir: full ? -1 : 0, source: full ? -1 : 0 }) +
        camera(
          16,
          80,
          328,
          99,
          separator(180, 80, 99) +
            electrode(42, 66, 174, copper, 19) +
            electrode(318, 66, 174, zinc, 19) +
            rep(3, (j) => panel(51, 95 + j * 30, 75, 10, graphite)) +
            rep(3, (j) =>
              rep(3, (k) => panel(239 + 23 * k, 94 + j * 26, 23, 22, (k + j) % 2 ? 'jade' : 'slate'))
            ) +
            (full
              ? ball(93, 115, 8, 'ochre') +
                arrow(233, 142, 130, 142, teal, 3, 9) +
                pad(180, 124, 'Li⁺', 54, pine)
              : pad(180, 132, '只过 Li⁺', 88)),
          '#f5f8ee'
        ) +
        t(88, 209, full ? '石墨侧嵌锂' : 'LiC₆ → C₆', edge) +
        t(271, 209, full ? '磷酸铁锂侧脱锂' : 'FePO₄ → LiFePO₄', edge) +
        caption(237, full ? '充电，Li⁺ 移回石墨侧' : '放电时的两侧变化。只示意电极材料', full ? pine : edge)
      )
    }
    workFigure(
      'C12-2_3',
      '石墨与磷酸铁锂体系，放电时石墨侧 LiC₆ 转成 C₆，另一侧 FePO₄ 转成 LiFePO₄，只有 Li⁺ 跨膜',
      (i) => {
        if (i === 0 || i === 2) return intercalation(i === 2)
        if (i === 1)
          return (
            caption(23, '放电时，每迁移一个 Li⁺，对应一个电子') +
            bipolar('LiC₆ → C₆ + Li⁺ + e⁻', 'FePO₄ + Li⁺ + e⁻ → LiFePO₄', 68) +
            t(83, 189, '石墨侧', brick) +
            t(287, 189, '另一侧', pine) +
            arrow(123, 184, 245, 184, teal, 2.8, 8) +
            t(179, 168, 'Li⁺', pine) +
            caption(231, '相加后恰好约去 Li⁺ 和电子')
          )
        return (
          caption(23, '充电电量全部用于题给反应') +
          table(27, 45, 306, [
            ['充电电量', '9 650 C'],
            ['法拉第常数', '96 500 C/mol'],
            ['通过的电子', '0.10 mol'],
          ]) +
          pad(82, 172, '0.10 mol e⁻', 126) +
          arrow(153, 167, 207, 167, edge) +
          pad(278, 172, '0.10 mol Li⁺', 126, pine) +
          band(225, '嵌入锂的质量　(0.10 × 7) g = 0.70 g', true)
        )
      },
      [
        [
          '先写放电反应',
          raw`石墨侧 $\ce{LiC6}$ 放出 $\ce{Li+}$ 和电子，作负极。另一侧 $\ce{FePO4}$ 同时得到 $\ce{Li+}$ 和电子，形成 $\ce{LiFePO4}$。`,
        ],
        [
          '把两式倒写',
          raw`充电时石墨侧发生 $\ce{C6 + Li+ + e- -> LiC6}$。另一侧释放 $\ce{Li+}$，锂离子通过膜移回石墨侧。`,
        ],
        [
          '按一价锂折算',
          raw`电流效率为 $100\%$，转移电子的物质的量为 $Q/F=0.10$ mol。每转移一摩尔电子，石墨中嵌入一摩尔锂。`,
        ],
      ],
      257
    )
    workFigure(
      'C12-2_4',
      '放电负极锌变为锌离子，隔膜只允许硫酸根离子通过，消耗 6.50 g 锌，求负极室溶液增重',
      (i) => {
        if (i < 2)
          return (
            leads(44, 316, { dir: 1 }) +
            camera(
              18,
              76,
              324,
              101,
              separator(204, 76, 101) +
                electrode(44, 66, 173, zinc, 28) +
                electrode(316, 66, 173) +
                label(44, 120, 'Zn', ink) +
                t(130, 111, i ? 'Zn²⁺ 增加' : '负极室', edge) +
                (i
                  ? arrow(285, 151, 114, 151, teal, 3, 9) + pad(209, 134, 'SO₄²⁻', 63, pine)
                  : pad(204, 147, '只过 SO₄²⁻', 104)),
              seaGlass
            ) +
            caption(
              208,
              i ? '负极室多出正电荷，需等量负电荷迁入' : '负极　Zn → Zn²⁺ + 2e⁻',
              i ? pine : edge,
              14
            ) +
            caption(234, i ? '每生成 1 mol Zn²⁺，迁入 1 mol SO₄²⁻' : '消耗 6.50 g 锌，忽略水迁移')
          )
        return (
          caption(24, '两项都增加负极室溶液质量') +
          each(
            [
              ['锌进入溶液', '0.100 × 65'],
              ['硫酸根迁入', '0.100 × 96'],
            ],
            ([name, m], j) => {
              const x = 91 + 178 * j
              return pad(x, 64, name, 147) + t(x, 103, '(' + m + ') g', edge)
            }
          ) +
          pixelsBar(
            25,
            128,
            310,
            [
              [6.5, ice, '6.50 g'],
              [9.6, fog, '9.60 g'],
            ],
            33
          ) +
          band(215, '增重　6.50 g + 9.60 g = 16.10 g', true)
        )
      },
      [
        [
          '确定跨膜方向',
          raw`锌失电子，以 $\ce{Zn^2+}$ 进入负极室。膜只允许 $\ce{SO4^2-}$ 通过。为补偿新增的正电荷，硫酸根离子应向负极室迁入。`,
        ],
        [
          '把两种增重相加',
          raw`消耗锌 $6.50/65=0.100$ mol，两种离子的电荷数绝对值相同，迁入的硫酸根也是 $0.100$ mol。锌进入溶液和阴离子迁入带来的质量都要计入。`,
        ],
      ],
      253
    )
  }

  // Compare effective charge with all charge passed. In a series circuit,
  // the charge balance is applied once in each cell.
  function plated(x, y, bottom, base = zinc, coating = copper, w = 23, depth = 48) {
    return (
      electrode(x, y, bottom, base, w) +
      rep(2, (j) => panel(x + (j ? w / 2 : -w / 2 - 6), bottom - depth, 6, depth, coating)) +
      panel(x - w / 2 - 4, bottom - 2, w + 8, 6, coating)
    )
  }
  function bath({
    anode = 'Cu',
    cathode = 'Fe',
    active = false,
    coating = false,
    acid = false,
    name = 'CuSO₄ 溶液',
    dir = 0,
    source = 1,
    sol = 'cu',
  } = {}) {
    return (
      leads(64, 296, { dir, source }) +
      vessel(180, 184, 310, 98, 0.74, sol, '', false) +
      electrode(64, 66, 166, anode === 'Cu' ? copper : graphite, 26) +
      (active
        ? p('M49 114V168H79V114', brick, 1.5, 'none', '3 4') +
          r(50, 115, 5, 52, inkLab.colors.cu) +
          r(73, 115, 5, 52, inkLab.colors.cu) +
          rep(5, (j) => r(54 + (j % 2) * 17, 120 + j * 9, 4, 4, copper[2]))
        : '') +
      (coating
        ? plated(296, 66, 166, cathode === 'Fe' ? zinc : graphite, copper, 24, 50)
        : electrode(296, 66, 166, cathode === 'Fe' ? zinc : graphite, 24)) +
      pad(111, 88, anode, 59) +
      pad(249, 88, cathode, 59) +
      (acid ? bubbles(88, 141, 6, steel[1], 5) + bubbles(271, 147, 7, steel[1], 5) : '') +
      label(180, 146, name, ink, 15)
    )
  }
  function efficient(top, a, b, name = '析铜', side = '其他') {
    return (
      caption(top, '将总电量平均分成 10 份') +
      rep(10, (j) => panel(32 + j * 30, top + 25, 27, 31, j < 8 ? 'jade' : 'ochre')) +
      dim(32, top + 71, 269, top + 71, teal) +
      dim(272, top + 71, 329, top + 71, rust) +
      t(150, top + 97, name + '　' + a, pine) +
      t(301, top + 97, b, rust, 14) +
      t(301, top + 119, side, rust, 13)
    )
  }
  {
    workFigure(
      'C12-3_0',
      '用铜作阳极、铁片作阴极，在硫酸铜溶液中电镀，忽略副反应',
      (i) => {
        if (i === 0) return bath() + t(75, 213, '阳极', edge) + t(286, 213, '阴极', edge)
        if (i === 1)
          return (
            bath({ dir: 1, active: true, name: 'Cu → Cu²⁺ + 2e⁻' }) +
            caption(215, '铜阳极失电子，铜离子进入溶液', brick, 14)
          )
        return (
          bath({ dir: 1, active: true, coating: true, name: 'Cu²⁺ + 2e⁻ → Cu' }) +
          caption(215, '阳极溶解，阴极的铁片表面镀上铜', pine, 14)
        )
      },
      [
        [
          '先看阳极材料',
          '阳极接电源正极。铜是活性阳极，铜原子可以失去电子形成铜离子。这里应先考虑阳极铜自身发生的反应。',
        ],
        [
          '用镀层核对',
          raw`阴极上 $\ce{Cu^2+}$ 得电子生成铜，附着在铁片表面。忽略副反应，阴极每析出一摩尔铜，阳极就有一摩尔铜溶解。`,
        ],
      ],
      237
    )
    workFigure(
      'C12-3_1',
      '足量硫酸铜溶液电解，阴极析铜 3.2 g，电流效率 100%，求通过外电路的电子量',
      (i) => {
        if (!i)
          return (
            caption(22, '阴极表面局部示意') +
            camera(
              22,
              44,
              123,
              137,
              plated(68, 48, 162, graphite, copper, 39, 91) +
                p('M91 122H108', ink, 1.6) +
                t(125, 127, 'Cu', ink, 14),
              inkLab.colors.cu
            ) +
            table(155, 65, 192, [
              ['铜镀层', '3.2 g'],
              ['铜', '64 g/mol'],
              ['效率', '100%'],
            ]) +
            caption(212, '求外电路转移电子的物质的量')
          )
        if (i === 1)
          return (
            caption(23, '阴极反应　Cu²⁺ + 2e⁻ → Cu') +
            atomSymbol(44, 96, 'Cu²⁺', copper, 21) +
            t(87, 101, '+', edge, 18) +
            eGroup(124, 96, 2, 33, 11) +
            arrow(184, 96, 267, 96, edge) +
            atomSymbol(306, 96, 'Cu', copper, 21) +
            t(180, 162, '析出一摩尔铜要得到两摩尔电子', pine) +
            caption(210, '效率 100%，没有分给其他反应的电量')
          )
        return (
          caption(23, '先由质量求物质的量，再按电子数折算') +
          t(180, 65, 'n(Cu) = (3.2 ÷ 64) mol = 0.050 mol', ink) +
          dim(78, 106, 282, 106, brick) +
          rep(2, (j) => cell(127 + 106 * j, 139, 100, '0.050 mol', edge, ice)) +
          band(201, 'n(e⁻) = (0.050 × 2) mol = 0.10 mol', true)
        )
      },
      [
        [
          '找电子与铜的比',
          raw`铜离子带两个单位正电荷，还原成一个铜原子要得到两个电子。用在析铜上的电子数是析出铜原子数的两倍。`,
        ],
        [
          '铜的量乘二',
          raw`析出铜 $3.2/64=0.050$ mol。因为电流效率是 $100\%$，外电路通过的电子量正好等于析铜用的电子量。`,
        ],
      ],
      234
    )
    function series(show) {
      return (
        leads(40, 320, { source: 1, dir: show ? 1 : 0, top: 83 }) +
        p('M139 83V62H221V83', ink, 4.5) +
        p('M139 83V62H221V83', gray, 2.4) +
        (show ? arrow(211, 62, 149, 62, sun, 3, 8) + t(180, 83, 'e⁻', brick) : '') +
        each(
          [
            [89, 'water', 'Ag⁺', '100%'],
            [271, 'cu', 'Cu²⁺', '80%'],
          ],
          ([x, c, s, eta], j) =>
            vessel(x, 180, 143, 83, 0.75, c, '', false) +
            electrode(x - 49, 80, 167, graphite, 19) +
            plated(x + 49, 80, 165, steel, j ? copper : pearl, 17, 38) +
            t(x, 151, s, ink, 15) +
            t(x, 206, (j ? '乙析铜　' : '甲析银　') + eta, edge)
        ) +
        caption(
          235,
          show ? '两槽串联，通过的总电量相等' : '甲析出 10.8 g 银，问乙析出铜的质量',
          show ? pine : edge
        )
      )
    }
    workFigure(
      'C12-3_2',
      '两电解槽串联，银槽阴极析银 10.8 g，银槽和铜槽的电流效率分别为 100% 和 80%',
      (i) => {
        if (i < 2) return series(i)
        if (i === 2)
          return (
            efficient(24, '0.080 mol e⁻', '20%') +
            t(180, 183, '乙槽通过 0.10 mol 电子，只有 80% 用于析铜', edge) +
            band(226, '0.10 mol × 80% = 0.080 mol', true)
          )
        return (
          caption(24, '乙槽只用有效电量算铜') +
          atomSymbol(49, 84, 'Cu²⁺', copper, 21) +
          t(89, 89, '+', edge, 18) +
          eGroup(124, 84, 2, 33, 11) +
          arrow(189, 84, 266, 84, edge) +
          atomSymbol(306, 84, 'Cu', copper, 21) +
          t(180, 140, 'n(Cu) = (0.080 ÷ 2) mol = 0.040 mol', edge) +
          band(208, 'm(Cu) = (0.040 × 64) g = 2.56 g', true)
        )
      },
      [
        [
          '从甲求总电量',
          raw`$\ce{Ag+ + e- -> Ag}$。甲析银 $10.8/108=0.10$ mol，效率为 $100\%$，所以串联电路通过 $0.10$ mol 电子。`,
        ],
        [
          '只在乙扣除损失',
          raw`串联两槽通过的总电量相同。乙只有 $80\%$ 的电量用于析铜，先乘乙的效率，再按电极反应求铜的量。`,
        ],
        [
          '每两个电子析出一个铜原子',
          raw`$\ce{Cu^2+ + 2e- -> Cu}$。将用于析铜的电子量除以二得到铜的物质的量，再乘铜的摩尔质量。`,
        ],
      ],
      255
    )

    workFigure(
      'C12-3_3',
      '惰性电极电解酸性硫酸铜溶液，电量 19300 C，阳极只产氧气，阴极析铜 5.12 g 并有氢气',
      (i) => {
        if (!i)
          return (
            bath({ anode: '惰性', cathode: '惰性', acid: true, coating: true, name: '酸性 CuSO₄ 溶液' }) +
            t(88, 209, 'O₂', edge) +
            t(266, 209, 'Cu 5.12 g 和 H₂', edge) +
            caption(240, '总电量 19 300 C，求析铜效率和两种气体的量')
          )
        if (i === 1)
          return (
            caption(23, '先求总电子量和析铜用的电子量') +
            table(24, 50, 312, [
              ['通过的电子', '19 300 ÷ 96 500 = 0.20 mol'],
              ['析出铜', '5.12 ÷ 64 = 0.080 mol'],
              ['析铜用电子', '0.080 × 2 = 0.16 mol'],
            ]) +
            pixelsBar(
              26,
              153,
              308,
              [
                [16, fog, '0.16 mol'],
                [4, peach, '其余'],
              ],
              26
            ) +
            band(224, '析铜电流效率　0.16 ÷ 0.20 = 80%', true)
          )
        if (i === 2)
          return (
            caption(23, '阴极电子只能分配一次') +
            pixelsBar(
              24,
              54,
              312,
              [
                [16, ice, '给 Cu²⁺'],
                [4, peach, '给 H⁺'],
              ],
              32
            ) +
            p('M306 89V108H277', rust, 1.5) +
            t(269, 113, '剩余 0.040 mol 电子', rust, 14, 'end') +
            t(180, 157, '2H⁺ + 2e⁻ → H₂↑', ink, 16) +
            band(218, 'n(H₂) = (0.040 ÷ 2) mol = 0.020 mol', true)
          )
        return (
          caption(23, '阳极只生成氧气，对应全部电量') +
          cell(180, 69, 315, '2H₂O → O₂↑ + 4H⁺ + 4e⁻', ink, ice, 16) +
          eGroup(126, 116, 4, 36, 11) +
          t(180, 164, '每生成 1 mol O₂ 就失去 4 mol 电子', edge) +
          band(218, 'n(O₂) = (0.20 ÷ 4) mol = 0.050 mol', true)
        )
      },
      [
        [
          '总电量作分母',
          raw`先用 $n(\ce{e-})=Q/F$ 求通过的电子总量。析铜 $0.080$ mol，对应电子 $0.16$ mol。用这部分除以总量得到析铜效率。`,
        ],
        [
          '阴极分两路',
          raw`阴极有两种产物。扣除析铜用的电子，剩下 $0.20-0.16=0.040$ mol 电子用于还原 $\ce{H+}$。每两个电子对应一个氢气分子。`,
        ],
        [
          '阳极另算',
          raw`阳极的全部电量都用于水的氧化，阳极失去的电子总量等于阴极得到的电子总量。不能再乘阴极的析铜效率。`,
        ],
      ],
      259
    )
    workFigure(
      'C12-3_4',
      '恒定电流 5.00 A，电流效率 80.0%，在阴极镀镍 2.95 g，需要多久',
      (i) => {
        if (!i)
          return (
            caption(24, '镀层局部示意') +
            camera(
              20,
              44,
              117,
              142,
              plated(64, 48, 168, graphite, zinc, 39, 89) +
                p('M88 118H103', ink, 1.6) +
                t(117, 123, 'Ni', ink, 14),
              '#d7edd7'
            ) +
            table(147, 54, 202, [
              ['镍', '2.95 g'],
              ['摩尔质量', '59 g/mol'],
              ['电流', '5.00 A'],
              ['效率', '80.0%'],
            ]) +
            caption(224, '含 Ni²⁺ 的溶液　F = 96 500 C/mol')
          )
        if (i === 1)
          return (
            caption(23, '先求镍镀层实际需要的电子') +
            t(180, 62, 'Ni²⁺ + 2e⁻ → Ni', ink, 17) +
            pad(69, 121, '2.95 g 镍', 102) +
            arrowGap(125, 116, 34) +
            pad(252, 121, '0.050 mol 镍', 154) +
            caption(159, '每生成 1 mol 镍需要 2 mol 电子') +
            band(217, '有效电量　(0.10 × 96 500) C = 9 650 C', true)
          )
        if (i === 2)
          return (
            efficient(24, '9 650 C', '20%', '析镍') +
            caption(178, '这 9 650 C 只是总电量的 80.0%') +
            band(218, '总电量　(9 650 ÷ 0.800) C = 12 062.5 C', true)
          )
        return (
          caption(23, '电流不变，总电量随时间均匀增加') +
          arrow(64, 164, 64, 52, edge) +
          arrow(64, 164, 332, 164, edge) +
          t(49, 44, 'Q / C', edge, 13) +
          t(314, 188, 't / s', edge, 13) +
          t(49, 183, '0', edge) +
          dash(64, 77, 267, 77) +
          dash(267, 77, 267, 164) +
          l(64, 164, 267, 77, teal, 3) +
          dot(267, 77, 4, teal) +
          t(118, 65, '12 062.5', edge) +
          t(266, 187, 't', pine) +
          t(187, 149, '斜率 5.00 A', pine) +
          band(227, 't = (12 062.5 ÷ 5.00) s = 2 412.5 s', true)
        )
      },
      [
        [
          '由镀层倒推有效电量',
          raw`析镍 $2.95/59=0.050$ mol。每摩尔 $\ce{Ni^2+}$ 接受两摩尔电子，故用于析镍的电子量为 $0.10$ mol，乘 $F$ 换算成电量。`,
        ],
        [
          '由部分反求总量',
          raw`有效电量等于总电量乘效率，反推总电量应除以效率。总电量必大于 $9650$ C，可用来检查乘除方向。`,
        ],
        [
          '按总电流求时间',
          raw`恒定电流每秒提供 $5.00$ C 的电量。用 $t=Q/I$，代入包含副反应消耗在内的总电量。`,
        ],
      ],
      249
    )
  }

  // Exposed metals can exchange electrons through the contacting solids.
  // The neutral liquid film is the ionic conductor.
  {
    const briny = '#cceff1'
    function contact(i) {
      return (
        caption(23, '相互接触的两块金属浸在中性含氧盐水中') +
        vessel(180, 184, 314, 146, 0.83, briny, '', false) +
        panel(53, 121, 127, 46, zinc) +
        panel(180, 121, 127, 46, copper) +
        label(88, 148, 'Fe', ink, 15) +
        label(270, 148, 'Cu', ink, 15) +
        (i
          ? arrow(118, 148, 237, 148, sun, 3.5, 10) +
            label(180, 138, 'e⁻', brick) +
            arrow(90, 119, 90, 92, brick, 2.3, 7) +
            t(90, 85, 'Fe²⁺', brick) +
            (i === 2
              ? arrow(269, 92, 269, 119, teal, 2.3, 7) + t(269, 85, 'O₂', pine) + t(212, 112, 'OH⁻', pine)
              : t(268, 93, '盐水', edge))
          : t(180, 92, 'O₂ 溶解在盐水中', edge)) +
        (i === 1
          ? band(219, '负极　Fe → Fe²⁺ + 2e⁻', true)
          : i === 2
            ? band(219, '正极　O₂ + 2H₂O + 4e⁻ → 4OH⁻', true)
            : caption(220, '忽略钝化，判断负极过程'))
      )
    }
    workFigure(
      'C12-4_0',
      '铁与铜接触后浸入中性含氧盐水，忽略钝化，判断负极过程',
      contact,
      [
        [
          '找失电子的一极',
          raw`在题给条件下，铁比铜易失去电子。铁作负极，生成 $\ce{Fe^2+}$ 进入水中，电子通过金属接触处流向铜。`,
        ],
        [
          '再核对正极',
          '中性含氧盐水中，溶解氧可以在铜表面得到电子。正极反应中的铜起传导电子的作用，铜本身不必转化为铜离子。',
        ],
      ],
      242
    )
    function protectedPipe(i) {
      return (
        (i === 0
          ? panel(118, 15, 124, 38, steel) +
            badge(125, 21, 110, 26, '直流电源') +
            p('M81 123V34H100M288 99V34H260', ink, 4) +
            o(100, 34, 4, sun, ink, 1.3) +
            o(260, 34, 4, sun, ink, 1.3)
          : leads(81, 288, { source: -1, dir: -1, top: 126 })) +
        chip(14, 82, 332, 99, '#ede4c4', 5) +
        rep(5, (j) => rep(9, (k) => r(26 + 35 * k + (j % 2) * 14, 88 + 20 * j, 7 + (k % 4), 3, '#d5bf87'))) +
        p('M81 78V130', ink, 4) +
        electrode(288, 81, 161, graphite, 25) +
        panel(34, 124, 155, 38, steel) +
        rep(2, (j) => panel(49 + 109 * j, 119, 15, 48, zinc)) +
        panel(77, 118, 12, 13, steel) +
        label(114, 147, '铁管', ink, 15) +
        label(149, 105, '潮湿土壤', edge) +
        label(236, 71, i ? '辅助阳极' : '另一电极', edge) +
        (i === 2
          ? arrow(272, 142, 194, 142, teal, 2.6, 9) +
            label(235, 130, '电流', pine) +
            band(213, '铁管作阴极，抑制铁失电子', true)
          : caption(
              213,
              i ? '外电源负极向铁管提供电子' : '外加电流保护，判断两端怎样接',
              i ? pine : edge,
              14
            ))
      )
    }
    workFigure(
      'C12-4_1',
      '在导电介质中采用外加电流法保护铁管，判断直流电源的接线方式',
      protectedPipe,
      [
        [
          '保护铁管的条件',
          '保护铁管就要抑制铁被氧化。把铁管接直流电源的负极，电源通过导线向铁管提供电子，使铁管作阴极。',
        ],
        [
          '找完整回路',
          '辅助阳极接正极，在导电介质中与铁管形成回路。图中土壤里的电流方向从阳极到阴极，载流的是离子。',
        ],
      ],
      237
    )
    workFigure(
      'C12-4_2',
      '吸氧腐蚀中铁仅生成亚铁离子，正极只还原氧气，铁损失 1.12 g，求氧气消耗量',
      (i) => {
        if (!i)
          return (
            caption(23, '铁发生吸氧腐蚀') +
            camera(
              24,
              49,
              312,
              108,
              panel(33, 113, 294, 35, zinc) +
                t(105, 93, 'Fe 变成 Fe²⁺', edge) +
                t(256, 93, 'O₂ 被还原', edge) +
                label(180, 135, '铁', ink),
              briny
            ) +
            caption(191, '损耗铁 1.12 g，铁的摩尔质量 56 g/mol') +
            caption(219, '求正极消耗氧气的物质的量（mmol）')
          )
        if (i === 1)
          return (
            caption(23, '以四个电子为一组') +
            rep(
              2,
              (j) =>
                atomSymbol(114 + 132 * j, 64, 'Fe', zinc, 18) +
                dim(73 + 132 * j, 97, 155 + 132 * j, 97, brick)
            ) +
            eGroup(82, 124, 4, 65, 10) +
            dim(73, 151, 287, 151, pine) +
            stickPair(180, 179, 'O', 'O', 2, 0.97) +
            caption(226, '2 个 Fe 失去的电子由 1 个 O₂ 接受', pine)
          )
        return (
          caption(23, '先统一成毫摩尔') +
          table(28, 53, 304, [
            ['Fe', '(1.12 ÷ 56) mol'],
            ['Fe', '0.020 mol = 20 mmol'],
            ['电子', '20 mmol × 2 = 40 mmol'],
          ]) +
          t(180, 169, 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', ink, 15) +
          band(218, 'n(O₂) = 40 mmol ÷ 4 = 10 mmol', true)
        )
      },
      [
        [
          '守恒的是电子数',
          raw`一个铁原子生成 $\ce{Fe^2+}$ 失去两个电子，一个氧气分子被还原要得到四个电子。所以两摩尔铁发生腐蚀对应消耗一摩尔氧气。`,
        ],
        [
          '核对单位',
          raw`$1.12$ g 铁为 $0.020$ mol，即 $20$ mmol，转移 $40$ mmol 电子。求氧气的物质的量时再除以四。`,
        ],
      ],
      244
    )

    function scratch(x, y, zincCoat, i) {
      const col = zincCoat ? zinc : pearl
      return (
        chip(x, y, 158, 112, briny, 4) +
        t(x + 79, y + 21, zincCoat ? '镀锌铁' : '镀锡铁', ink, 15) +
        panel(x + 3, y + 64, 152, 44, steel) +
        rep(2, (j) => panel(x + 3 + 92 * j, y + 43, 60, 21, col)) +
        label(x + 32, y + 58, zincCoat ? 'Zn' : 'Sn', ink, 14) +
        label(x + 111, y + 99, 'Fe', ink, 14) +
        (i
          ? arrow(x + (zincCoat ? 33 : 79), y + 78, x + (zincCoat ? 79 : 33), y + 78, sun, 3.2, 9) +
            label(x + 49, y + 100, 'e⁻', brick, 14) +
            (zincCoat
              ? arrow(x + 126, y + 42, x + 126, y + 21, brick, 2.6, 7)
              : arrow(x + 79, y + 62, x + 79, y + 30, brick, 2.6, 7))
          : dim(x + 64, y + 48, x + 94, y + 48, edge))
      )
    }
    workFigure(
      'C12-4_3',
      '镀锌铁和镀锡铁的镀层有相同划痕，均露出铁，置于相同中性含氧盐水中，忽略钝化',
      (i) => {
        if (i < 2)
          return (
            caption(22, i ? '竖箭头表示金属失电子后进入溶液' : '划痕处，两种金属都接触盐水') +
            scratch(12, 45, true, i) +
            scratch(190, 45, false, i) +
            (i
              ? t(91, 188, '锌先失电子', brick) +
                t(269, 188, '铁先失电子', brick) +
                caption(221, '锡层划破时，露出的铁更易被腐蚀', pine, 14)
              : caption(196, '活动性顺序　Zn > Fe > Sn', edge, 15))
          )
        if (i === 2)
          return (
            caption(24, '单看镀锌铁的划痕') +
            bipolar('Zn → Zn²⁺ + 2e⁻', 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', 69) +
            t(180, 163, '锌失去电子，裸露的铁表面还原氧气', edge) +
            band(214, '铁是被保护的正极', true)
          )
        return (
          caption(23, '锌能持续供电子吗？') +
          each(['还有锌且接触良好', '锌耗尽'], (name, j) => {
            const x = 17 + 176 * j
            return (
              chip(x, 46, 150, 97, briny) +
              panel(x + 5, 97, 140, 39, steel) +
              (j
                ? ''
                : panel(x + 5, 72, 49, 25, zinc) +
                  label(x + 30, 90, 'Zn', ink) +
                  arrow(x + 36, 115, x + 90, 115, sun, 2.8, 9) +
                  label(x + 65, 105, 'e⁻', brick)) +
              label(x + 116, 121, 'Fe', ink) +
              t(x + 75, 170, name, edge)
            )
          }) +
          caption(219, '锌耗尽或失去电接触后，保护作用减弱', pine, 14)
        )
      },
      [
        [
          '分别判断负极',
          '铁夹在锌和锡的活动性之间。与锌接触时，锌先失电子。与锡接触时，裸露的铁先失电子。两种金属必须有电接触，并同时接触电解质。',
        ],
        [
          '写镀锌铁的两极反应',
          '锌作负极生成锌离子，铁作正极。溶液为中性且含氧，正极消耗氧气和水，产生氢氧根离子。',
        ],
        [
          '补上保护的条件',
          '锌的保护依靠锌不断失去电子。若锌已耗尽或锌层脱落失去电接触，就不能继续这样保护裸露的铁。',
        ],
      ],
      240
    )
    function salineDrop(i) {
      return (
        caption(22, '纯铁表面一滴中性盐水的剖面') +
        p('M29 136Q82 50 180 50Q278 50 331 136Z', steel[2], 1.8, briny) +
        p('M99 78L114 72L129 67', ivory, 4) +
        panel(17, 136, 326, 42, steel) +
        label(180, 162, '纯铁', ink) +
        (i === 0
          ? label(180, 95, '中心缺氧', edge) +
            rep(
              2,
              (j) =>
                t(61 + 238 * j, 67, '氧气充足', edge, 13) +
                arrow(70 + 220 * j, 76, 87 + 186 * j, 120, teal, 2.3, 7)
            )
          : i === 1
            ? rep(
                2,
                (j) =>
                  label(82 + 196 * j, 116, 'O₂', pine) +
                  label(59 + 242 * j, 69, 'OH⁻ 增多', pine, 14) +
                  arrow(89 + 182 * j, 122, 89 + 182 * j, 133, teal, 2, 5)
              ) + label(180, 95, '中心缺氧', edge)
            : rep(
                2,
                (j) =>
                  arrow(145 + 70 * j, 156, 59 + 242 * j, 156, sun, 3.2, 10) +
                  label(99 + 162 * j, 150, 'e⁻', brick) +
                  label(94 + 172 * j, 120, 'OH⁻', pine)
              ) +
              arrow(180, 134, 180, 98, brick, 2.5, 9) +
              label(180, 88, 'Fe²⁺', brick)) +
        (i === 1
          ? band(214, '边缘　O₂ + 2H₂O + 4e⁻ → 4OH⁻', true)
          : i === 2
            ? band(214, '中心铁失电子，边缘 pH 升高', true)
            : caption(211, '已知氧气主要在边缘被还原'))
      )
    }
    workFigure(
      'C12-4_4',
      '纯铁上的中性盐水滴，边缘氧气充足，中心供氧不足，氧气主要在边缘被还原',
      salineDrop,
      [
        [
          '从已知反应推出 pH',
          raw`边缘氧气较充足。按题给条件，氧气主要在这里得到电子生成 $\ce{OH-}$。忽略扩散和后续沉淀，局部 $\mathrm{pH}$ 升高。`,
        ],
        [
          '在同一块铁上找负极',
          raw`中心区域为还原反应供应电子，铁失电子生成 $\ce{Fe^2+}$。电子通过金属铁流向边缘。盐水中传导电荷的是离子。`,
        ],
      ],
      235
    )
  }
})()
