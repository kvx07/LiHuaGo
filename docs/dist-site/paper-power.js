'use strict'
;
// paper-power.js
'use strict'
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
    paint,
    pal,
    num,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
    crisp,
    group,
    tint,
    layer,
    r,
    dot,
    bulb,
    glyphs,
    t,
    sub,
    label,
    tag,
    chip,
    dash,
    arrow,
    vec,
    dim,
    brace,
    grid,
    axis,
    path,
    curve,
    xy,
    arc,
    arcArrow,
    hatch,
    pixels,
    tile,
    ball,
    panel,
    shelf,
    split,
    caption,
  } = islandInk
  const { cloud, coast, fir, pier, rail, wheel, cart, auto, crate, walker, spring, pulley, belt } =
    inkMachines

  const {
    beaker,
    vessel,
    tube,
    conical,
    volumetric,
    bubbles,
    sediment,
    burette,
    droplet,
    bench,
    strip,
    clamp,
    salt,
    colors,
    material,
    glass,
    rim,
    clear,
    shade,
  } = inkLab
  const { polygon, skeleton, ring, bond, species } = inkBonds

  const oxygen = (x, y) => ball(x, y, 10, 'clay')
  const hydrogen = (x, y) => ball(x, y, 6, 'slate')
  function fragment(x, y, left, right, breaking = false) {
    const half = breaking ? 43 : 20
    const side = (d, h) =>
      (breaking ? '' : l(x, y, x + d * half, y, ink, 2.4)) +
      (h
        ? l(x + d * half, y, x + d * (half + 21), y - 12, ink, 2.3) + hydrogen(x + d * (half + 21), y - 12)
        : '') +
      oxygen(x + d * half, y)
    return side(-1, left) + side(1, right) + (breaking ? t(x, y + 5, '+', teal, 17) : '')
  }
  examFigure(
    'C2022-浙江（6月）-18',
    '气态 HOO 与过氧化氢的氧氧单键及相对能量',
    (i) => {
      const base = split(180, 35, 151) + t(180, 21, '气态相对能量 · kJ/mol', gray, 13)
      if (!i)
        return (
          base +
          fragment(90, 80, true, false) +
          fragment(269, 80, true, true) +
          caption(90, 115, 'HOO  ·  10') +
          caption(269, 115, 'H₂O₂  ·  −136') +
          t(90, 146, 'HO  ·  39', teal) +
          t(269, 146, 'O  ·  249', teal) +
          t(180, 181, '怎样判断断开哪条 O—O 键更费能量？', ink)
        )
      return (
        base +
        rep(2, (j) => {
          const x = 90 + j * 179,
            open = i === 2 || !j
          if (!open)
            return fragment(x, 84, true, true) + t(x, 116, 'H₂O₂', ink) + t(x, 145, '题给键能 214', teal)
          return (
            fragment(x, 64, true, j, true) +
            t(x, 92, j ? '2 × 39' : '39 + 249', ink) +
            arrow(x - 58, 133, x - 58, 92, rust, 2) +
            fragment(x + 5, 136, true, j) +
            t(x + 10, 119, j ? '−136' : '10', ink) +
            tag(x, 175, j ? '78 − (−136) = 214' : '288 − 10 = 278', brick, 13, 156, warm)
          )
        })
      )
    },
    [
      [
        '先画断键后的碎片',
        '保留原有的 O—H 键，只断开 O—O 键。每摩尔 HOO 生成各一摩尔 HO 和 O，断键需要的能量为 $39+249-10=278\\,\\mathrm{kJ/mol}$。',
      ],
      [
        '用同一把尺比较',
        '过氧化氢断键得到两个 HO，产物能量要算两份。$2\\times39-(-136)=214\\,\\mathrm{kJ/mol}$，比 HOO 的小，原卷 C 项的不等号写反了。',
      ],
    ],
    195
  )
  const driveColors = {
    k: ink,
    s: gray,
    t: teal,
    b: sea,
    m: mint,
    h: ivory,
    y: honey,
    w: ice,
    x: rust,
    l: light,
    i: blue,
    f: orange,
  }
  function vignette(x, y, rows, k = 3) {
    return tile(x - (rows[0].length * k) / 2, y - (rows.length * k) / 2, rows, driveColors, k)
  }
  function rocket(x, y, fire = true) {
    return vignette(x, y, [
      '.....k.....',
      '....kxk....',
      '....kfk....',
      '...khwhk...',
      '...khwlk...',
      '...kibik...',
      '...khwlk...',
      '...khwlk...',
      '..kkhwkkk..',
      '.kxkhwkkxk.',
      '.kfkllkkfk.',
      '.kkksskkkk.',
      '...kkkkk...',
      ...(fire ? ['...fyyyf...', '....fyf....', '.....f.....'] : ['...........']),
    ])
  }
  function lewis(x, y, solved) {
    return (
      t(x - 46, y + 6, 'H', ink, 18) +
      t(x, y + 6, 'O', ink, 18) +
      t(x + 46, y + 6, 'H', ink, 18) +
      rep(2, (n) => rep(2, (m) => dot(x - 23 + 46 * n, y - 4 + 8 * m, 2.5, teal))) +
      (solved ? rep(2, (n) => rep(2, (m) => dot(x - 5 + 10 * n, y - 20 + 40 * m, 2.6, rust))) : '')
    )
  }
  examFigure(
    'C2024-广东-2',
    '破冰船、天然气运输船、运载火箭和空间站的养鱼实验',
    (i) => {
      const ship = (x, y, tank) =>
        vignette(
          x,
          y,
          [
            '.....k.................',
            '.....k.................',
            '....kkk................',
            '...khhhk...............',
            tank ? '...kibik..kkk...kkk....' : '...kibik......k........',
            tank ? '..khhhhlkkhhlk.khhlk...' : '..khhhhlk.....kkk......',
            tank ? '..khhiilkhhwllkhhwllk..' : '..khhiilkk...k.........',
            'kkkkkkkkkkkkkkkkkkkkkkk',
            '.kxfffxxxsssssssssssk..',
            '..kxxxxxxxxxxxxxxxsk...',
            'bwbkkkkkkkkkkkkkkkwbwbb',
            'iiibbbbbbbbbbbbbbbbiiii',
          ],
          3
        )
      if (!i)
        return (
          split(180, 12, 174) +
          l(17, 96, 343, 96, line, 1.7) +
          ship(89, 42, false) +
          ship(270, 42, true) +
          t(89, 83, '极地破冰') +
          t(270, 83, '天然气液化') +
          rocket(89, 130) +
          vignette(270, 130, [
            '.kk...............',
            '.khkk...kkkkkk....',
            '..klhkkkhyyfyykk..',
            '..klhhkyhhyyfyyyk.',
            '...kllkhyyyffykhyk',
            '..klhhkyyfyyyyyyk.',
            '..khhkkkffyyyfkk..',
            '.khkk...kkkkkk....',
            '.kk...............',
          ]) +
          rep(3, (j) => o(301 + 5 * j, 131 - j * 9, 2 + j, white, sea, 1.3)) +
          t(89, 181, '煤油与氧气燃烧') +
          t(270, 181, '斑马鱼与水')
        )
      if (i === 1)
        return (
          split(180, 11, 179) +
          t(90, 23, '冰块破碎') +
          t(270, 23, '天然气液化') +
          chip(64, 41, 52, 42, blue) +
          chip(67, 44, 46, 36, ice) +
          r(71, 47, 5, 16, white) +
          rep(6, (j) => ball(220 + [1, 0, 17, 63, 88, 104][j], 43 + [0, 32, 14, 10, 28, 2][j], 7, 'jade')) +
          rep(2, (j) => arrow(90 + 180 * j, 91, 90 + 180 * j, 112, gray, 2)) +
          [
            [42, 127],
            [72, 139],
            [97, 121],
            [118, 133],
          ]
            .map(([u, v], j) => chip(u, v, 21, 16, sea) + chip(u + 2, v + 2, 17, 12, j % 2 ? ice : '#aee4eb'))
            .join('') +
          rep(6, (j) => ball(254 + 16 * (j % 3) + 4 * (j > 2), 129 + 15 * (j > 2), 7, 'jade')) +
          tag(90, 178, '形状改变', pine, 14, 127, fog) +
          tag(270, 178, '间距减小', pine, 14, 127, fog)
        )
      return (
        split(180, 12, 174) +
        rocket(90, 55) +
        t(90, 102, '燃烧') +
        tag(90, 132, '化学能', pine, 14, 96, fog) +
        arrow(90, 141, 90, 157, rust, 2.2) +
        tag(90, 177, '热能', brick, 14, 96, warm) +
        lewis(270, 84, true) +
        caption(270, 30, '水的电子式') +
        t(270, 141, '2 对共用电子', teal) +
        t(270, 170, '2 对孤电子', brick)
      )
    },
    [
      [
        '物质有没有变',
        '把冰敲碎只改变形状，天然气液化时分子靠得更近。两者均没有新物质生成，分子内部的化学键也没有因此改变。',
      ],
      [
        '分开查能量和电子',
        '液氧和煤油燃烧时化学能转化为热能。写水的电子式还要清点氧的六个价电子，两个参与成键，余下四个分成两对，原卷 D 漏画了这两对。',
      ],
    ],
    194
  )

  function heatBed(y, front) {
    const x = 50
    return (
      crisp(
        r(x - 9, y - 32, 278, 55, edge) +
          r(x - 7, y - 30, 274, 50, ice) +
          r(x - 4, y - 27, 268, 44, white) +
          r(x - 11, y + 21, 282, 3, light)
      ) +
      rep(18, (n) =>
        rep(2, (j) => {
          const glow = n >= front - 3 && n <= front
          const color = glow ? (j ? 'clay' : 'ochre') : n < front ? 'slate' : (n + j) % 2 ? 'slate' : 'ochre'
          const u = x + 9 + n * 14 + j * 6,
            v = y - 13 + j * 18 + Math.sin(n * j) * 3
          return ball(
            u,
            v,
            7,
            glow
              ? [rust, orange, peach, sun, '#ffeaad', white]
              : n < front
                ? ['#0a1927', '#203b50', '#284759', '#406269', '#577880', '#739396']
                : color
          )
        })
      )
    )
  }
  examFigure(
    'C2025-上海-41',
    '铁粉和硫粉混合物的红热区与热源位置',
    (i) => {
      if (!i)
        return (
          t(180, 24, '加热至局部红热', ink) +
          ball(137, 57, 7, 'slate') +
          t(157, 62, '铁', ink) +
          ball(202, 57, 7, 'ochre') +
          t(222, 62, '硫', ink) +
          heatBed(111, 2) +
          p('M71 140v9h28', brick, 1.8) +
          label(148, 155, '初始热区', brick) +
          t(180, 188, '移开热源后，红热会消失吗？')
        )
      if (i === 1)
        return (
          arrow(29, 157, 29, 28, gray, 1.8) +
          label(29, 19, '能量', edge, 13) +
          l(49, 60, 143, 60, teal, 3) +
          ball(69, 42, 10, 'slate') +
          t(96, 47, '+') +
          ball(121, 42, 10, 'ochre') +
          t(96, 86, 'Fe + S', ink, 15) +
          l(210, 138, 312, 138, ink, 3) +
          rep(4, (n) => rep(2, (j) => ball(240 + n * 14, 108 + j * 14, 7, (j + n) % 2 ? 'ochre' : 'slate'))) +
          t(261, 161, 'FeS') +
          dash(148, 60, 295, 60, light) +
          arrow(177, 60, 177, 138, rust, 2.8) +
          label(205, 92, '放热', brick) +
          t(180, 190, '由两种单质生成硫化亚铁', pine)
        )
      return (
        t(180, 22, '移开热源后', ink) +
        heatBed(99, 10) +
        arrow(134, 53, 225, 53, rust, 2.8) +
        t(179, 44, '传热', brick) +
        t(85, 148, '已反应', ink) +
        t(180, 148, '保持红热', brick) +
        t(275, 148, '未反应', teal) +
        tag(180, 183, '放出的热量使相邻部分继续反应', pine, 14, 292, fog)
      )
    },
    [
      [
        '先找热量来源',
        '铁和硫生成硫化亚铁，生成物的总能量低于反应物，反应放热。铁由 0 价升至 +2 价，硫由 0 价降至 −2 价。',
      ],
      [
        '解释持续红热',
        '外部加热只负责引发反应。题给条件下，已反应的部分放出的热足以使相邻的铁和硫继续反应，所以移开酒精灯后仍能观察到红热。',
      ],
    ],
    205
  )
  function substituted(x, y, groupName, bromine = false) {
    return (
      ring(x, y, 26, [0, 2, 4]) +
      l(x, y - 26, x, y - 41, ink, 2) +
      t(x, y - 46, groupName, teal) +
      (bromine
        ? [-30, 90, 210]
            .map(
              (a) =>
                l(...xy(x, y, 26, a), ...xy(x, y, 44, a), rust, 2.4) +
                label(...xy(x, y + 5, 55, a), 'Br', brick)
            )
            .join('')
        : '')
    )
  }
  function hydride(x, y, silicon) {
    return (
      rep(
        4,
        (n) => l(x, y, ...xy(x, y, 27, 45 + 90 * n), ink, 2.1) + hydrogen(...xy(x, y, 27, 45 + 90 * n))
      ) + ball(x, y, silicon ? 14 : 10, silicon ? 'iris' : 'slate')
    )
  }
  examFigure(
    'C2026-山东-11',
    '氢化物的键与两种苯环取代基的对照',
    (i) => {
      if (i === 2)
        return (
          split(180, 21, 167) +
          tag(89, 25, '苯酚 + 溴水', pine, 14, 136, fog) +
          tag(270, 25, '甲苯 + 溴水', pine, 14, 136, fog) +
          substituted(89, 98, 'OH', true) +
          substituted(270, 98, 'CH₃') +
          t(89, 187, '环上发生取代', brick) +
          t(270, 187, '相同条件不反应', edge)
        )
      if (i === 1)
        return (
          split(180, 16, 151) +
          rep(2, (j) => {
            const x = 89 + j * 181
            return (
              caption(x, 29, j ? 'SiH₄' : 'CH₄') +
              hydride(x, 73, j) +
              l(x - 47, 113, x + 47, 113, line, 2) +
              t(x, 138, j ? 'Si—H 键能较小' : 'C—H 键能较大', j ? edge : brick) +
              t(x, 161, j ? '断键所需能量较少' : '断键所需能量较多', pine, 13)
            )
          }) +
          caption(180, 193, '热稳定性  CH₄ > SiH₄', pine)
        )
      return (
        l(16, 92, 344, 92, line, 1.6) +
        split(180, 14, 183) +
        hydride(60, 52, false) +
        t(127, 57, 'CH₄') +
        hydride(233, 52, true) +
        t(300, 57, 'SiH₄') +
        substituted(61, 165, 'OH') +
        substituted(234, 165, 'CH₃') +
        t(127, 170, '苯酚') +
        t(300, 170, '甲苯')
      )
    },
    [
      [
        '看分子内的键',
        '分解氢化物要破坏分子内的键。C—H 的键能比 Si—H 大，更难断裂，能解释甲烷热稳定性更高。熔融时钠能置换出钾与钾易挥发有关。',
      ],
      [
        '做同条件对照',
        '同样用溴水，苯酚可以发生取代，甲苯不能，说明羟基使苯环更容易发生取代。另一个易错点是乙酸根水解会促进铵根水解，单看溶液 pH 容易误判。',
      ],
    ],
    207
  )
  function helium(x, y, m) {
    return (
      ball(x - 10, y - 7, 11, 'clay') +
      ball(x + 10, y - 7, 11, 'azure') +
      ball(x + (m === 3 ? 0 : 9), y + 10, 11, 'clay') +
      (m === 4 ? ball(x - 9, y + 10, 11, 'azure') : '')
    )
  }
  function hWater(x, y) {
    return (
      rep(2, (j) => l(x, y, x - 18 + j * 36, y + 14, ink, 2.5) + hydrogen(x - 18 + j * 36, y + 14)) +
      oxygen(x, y)
    )
  }
  function fuelAtoms(x, y, kind) {
    const arm = kind === 'O' ? 14 : 11
    return (
      bond(x - arm, y, x + arm, y, kind === 'O' ? 2 : 1) +
      rep(2, (j) => (kind === 'O' ? oxygen : hydrogen)(x - arm + 2 * arm * j, y))
    )
  }
  examFigure(
    'C2026-广东-2',
    '氢氧反应、氦的核素及碳纤维',
    (i) => {
      if (!i)
        return (
          split(180, 16, 179) +
          l(18, 95, 342, 95, line, 1.7) +
          fuelAtoms(61, 40, 'H') +
          fuelAtoms(115, 40, 'O') +
          t(89, 78, '氢燃料发动机') +
          rep(4, (n) =>
            rep(6, (j) =>
              crisp(
                r(219 + j * 14 + n * 7, 23 + 8 * n, 14, 7, (n + j) % 2 ? gray : ink) +
                  r(219 + j * 14 + n * 7, 23 + 8 * n, 13, 2, light)
              )
            )
          ) +
          t(270, 78, '高强度碳纤维') +
          t(92, 140, '³He   ·   ⁴He', ink, 18) +
          t(92, 173, '氦气球') +
          rep(
            2,
            (n) =>
              chip(226 + n * 52, 111, 41, 42, n ? ice : fog) +
              t(246 + n * 52, 129, n ? '41' : '12', teal, 13) +
              t(246 + n * 52, 146, n ? 'Nb' : 'Mg', ink, 15)
          ) +
          t(270, 177, '镁与铌')
        )
      if (i === 1)
        return (
          t(180, 25, '比较断键吸热和成键放热', ink) +
          fuelAtoms(52, 105, 'H') +
          fuelAtoms(108, 105, 'H') +
          fuelAtoms(80, 77, 'O') +
          t(80, 133, '2H₂ + O₂') +
          l(29, 141, 128, 141, ink, 2) +
          l(230, 178, 332, 178, ink, 2) +
          l(127, 52, 249, 52, edge, 2) +
          rep(4, (j) => hydrogen(138 + j * 16, 42)) +
          oxygen(209, 40) +
          oxygen(232, 40) +
          arrow(150, 141, 150, 54, teal, 2.8) +
          t(125, 81, '吸热', pine, 13) +
          arrow(211, 54, 211, 178, rust, 2.8) +
          t(236, 98, '放热', brick, 13) +
          dash(128, 141, 220, 141, gray) +
          hWater(253, 126) +
          hWater(311, 126) +
          t(282, 169, '2H₂O')
        )
      return (
        rep(2, (j) => {
          const x = 90 + 180 * j
          return (
            helium(x, 80, j + 3) +
            caption(x, 34, j ? '⁴He' : '³He') +
            t(x, 134, '2 个质子', brick) +
            t(x, 158, j ? '2 个中子' : '1 个中子', blue)
          )
        }) +
        split(180, 18, 162) +
        caption(180, 189, '中子数 = 质量数 − 质子数', pine)
      )
    },
    [
      [
        '数断键与成键',
        '每消耗两个氢分子和一个氧分子，要断开两条 H—H 和一条 O=O，生成水时形成四条 O—H。成键放出的能量更多，反应放热。',
      ],
      [
        '再辨核素和材料',
        '两种氦原子的质子数都是 2，中子数分别为 $3-2=1$ 和 $4-2=2$。碳纤维属于无机非金属材料，镁与铌分别位于第三、第五周期。',
      ],
    ],
    203
  )

  // External connections remain continuous. The polarity and arrows only
  // appear when the chosen half reaction gives enough information for them.
  function loadWire(a, b, y = 55, dir = 0, type = 'lamp', row = 25) {
    const mid = (a + b) / 2
    const wire = p(`M${a} ${y}V${row}H${b}V${y}`, ink, 2.5)
    let reader = ''
    if (type === 'lamp')
      reader =
        o(mid, row, 13, dir ? sun : ivory, ink, 2) +
        l(mid - 9, row - 9, mid + 9, row + 9, ink, 1.8) +
        l(mid + 9, row - 9, mid - 9, row + 9, ink, 1.8)
    else
      reader =
        chip(mid - 32, row - 12, 64, 24, ink) +
        chip(mid - 30, row - 10, 60, 20, white) +
        t(mid, row + 5, type, edge, 13)
    return (
      wire +
      reader +
      (dir
        ? rep(2, (j) => {
            const x = j ? mid + 40 : a + 15,
              u = j ? b - 15 : mid - 40
            return (
              arrow(dir > 0 ? x : u, row, dir > 0 ? u : x, row, rust, 2.6) +
              label((x + u) / 2, row - 7, 'e⁻', brick)
            )
          })
        : '')
    )
  }
  const lamina = (x, y, base, palette = 'slate', w = 18) =>
    strip(x - w / 2, y, w, base - y, palette) + clamp(x, y - 4)
  function separator(x, y, base, palette = 'jade') {
    const [dark, , mid, lit, lightest] = pal(palette)
    return crisp(
      r(x - 6, y, 12, base - y, dark) +
        r(x - 4, y + 1, 8, base - y - 2, lightest) +
        rep(Math.floor((base - y - 2) / 6), (j) =>
          r(x + (j % 2 ? -5 : -2), y + 3 + j * 6, 7, 2, j % 2 ? mid : lit)
        )
    )
  }
  function pole(x, y, positive) {
    return (
      o(x, y, 11, positive ? warm : fog, positive ? brick : teal, 1.6) +
      t(x, y + 5, positive ? '＋' : '−', positive ? brick : pine, 16)
    )
  }
  examFigure(
    'C2023-江苏-7',
    '氢气作燃料、液氨作制冷剂和水分子的结构',
    (i) => {
      if (i === 1)
        return (
          loadWire(78, 278, 65, 1) +
          beaker(60, 72, 236, 80, 0.8, 'acid', '', false) +
          lamina(78, 56, 142) +
          lamina(278, 56, 142) +
          pole(43, 46, false) +
          pole(316, 46, true) +
          fuelAtoms(25, 101, 'H') +
          fuelAtoms(333, 101, 'O') +
          arrow(44, 101, 65, 101, teal, 2, 6) +
          arrow(308, 101, 290, 101, teal, 2, 6) +
          label(26, 81, 'H₂', pine) +
          label(336, 81, 'O₂', blue) +
          t(180, 108, 'H 由 0 价升到 +1 价', brick) +
          t(180, 135, '一分子 H₂ 失去 2e⁻', pine) +
          caption(180, 181, '氢气是还原剂')
        )
      if (i === 2)
        return (
          split(180, 18, 158) +
          beaker(46, 73, 90, 74, 0.53, 'water', '', false) +
          rep(5, (j) => ball(58 + j * 16, 127 + 5 * (j % 2), 7, 'azure')) +
          rep(4, (j) => ball(50 + 27 * j, 37 + 10 * (j % 2), 7, 'azure')) +
          arrow(93, 101, 93, 61, teal, 2.5) +
          t(90, 179, '液氨汽化吸热', teal) +
          hWater(270, 61) +
          l(255, 80, 245, 101, rust, 1.6) +
          t(270, 123, '分子内 O—H', brick) +
          t(270, 148, '断键要吸热', ink) +
          t(270, 179, '解释热稳定性', teal)
        )
      return (
        rep(2, (j) => split(120 + 120 * j, 19, 149)) +
        fuelAtoms(58, 84, 'H') +
        strip(159, 59, 42, 70, 'azure') +
        strip(170, 49, 20, 11, 'slate') +
        r(162, 69, 36, 44, ice) +
        t(180, 95, 'NH₃', blue, 13) +
        hWater(300, 79) +
        ['氢气', '液氨', '水蒸气']
          .map(
            (s, j) =>
              t(60 + 120 * j, 33, s) + t(60 + 120 * j, 162, ['用作燃料', '用于制冷', '热稳定性'][j], teal)
          )
          .join('')
      )
    },
    [
      ['从用途反推性质', '燃料必须在负极提供电子。氢元素的化合价升高，氢气在燃料电池中作还原剂。'],
      [
        '其他理由成立吗',
        '液氨制冷利用汽化吸热。比较水蒸气和硫化氢的热稳定性，应看分子内的 O—H 和 S—H 键，分子间氢键主要影响熔点和沸点。',
      ],
    ],
    195
  )
  examFigure(
    'C2023-海南-8',
    '铝板 a 与石墨 b 在含溶解氧的海水中接成的回路',
    (i) => {
      const a = 78,
        b = 282
      return (
        loadWire(a, b, 58, i ? 1 : 0) +
        beaker(45, 66, 270, 92, 0.78, 'water', '', false) +
        bench(159, 290, 35) +
        lamina(a, 54, 148, 'slate', 25) +
        lamina(b, 54, 148, ['#152232', '#243445', '#364253', '#536270', '#859a9d', '#bad3d3'], 25) +
        label(47, 55, 'a · Al') +
        label(317, 55, 'b · 石墨') +
        (i ? pole(113, 52, false) + pole(247, 52, true) : '') +
        (!i
          ? fuelAtoms(131, 122, 'O') +
            fuelAtoms(229, 122, 'O') +
            label(180, 105, '海水') +
            t(180, 145, '含溶解氧', blue) +
            t(180, 188, '与铝板相连的是哪一极？')
          : i === 1
            ? t(137, 117, 'Al³⁺', teal, 16) +
              arrow(99, 112, 116, 112, teal, 2) +
              t(216, 117, 'O₂', blue, 16) +
              arrow(233, 112, 261, 112, blue, 2) +
              t(180, 187, '每个铝原子失去 3 个电子', pine)
            : arrow(135, 102, 232, 102, teal, 2.5) +
              t(111, 107, 'Na⁺', pine) +
              rep(3, (j) => ball(256 - j * 46, 136, 4, 'azure') + t(234 - j * 46, 140, 'OH⁻', blue, 13)) +
              t(180, 188, 'b 附近生成 OH⁻，碱性增强', pine))
      )
    },
    [
      [
        '顺着电子走',
        '铝在 a 处失电子，a 是负极。电子经导线和灯泡到达 b，被溶解氧接受，所以 b 是正极。$1\\,\\mathrm{mol}$ 铝可转移 $3\\,\\mathrm{mol}$ 电子。',
      ],
      [
        '从半反应看水质',
        'b 电极上发生 $\\ce{O2 + 2H2O + 4e- -> 4OH-}$，附近碱性增强。为维持电中性，海水中的钠离子向 b 一侧迁移。',
      ],
    ],
    202
  )
  function dryCell(alkaline, reveal) {
    const nb = alkaline
    const c = nb ? '#504855' : '#e6dbb9',
      v = nb ? '#ccdfda' : '#4d4859'
    const cut = crisp(
      chip(38, 25, 113, 132, ink, 7) +
        r(43, 29, 103, 123, light) +
        r(46, 31, 95, 120, '#92b0b3') +
        r(49, 32, 9, 116, '#cbdfdb') +
        r(63, 32, 4, 118, white) +
        r(71, 32, 8, 118, gray) +
        r(84, 29, 62, 124, ivory) +
        r(84, 36, 57, 110, c) +
        r(84, 36, 41, 110, v) +
        r(82, 36, 4, 111, nb ? honey : edge) +
        r(86, 36, 6, 110, nb ? '#efc98c' : '#69727c') +
        (nb ? r(123, 33, 4, 114, teal) : r(140, 33, 7, 114, gray)) +
        r(77, 14, 32, 14, ink) +
        r(79, 15, 28, 9, light) +
        r(82, 16, 17, 3, white) +
        r(44, 151, 100, 4, ink) +
        r(43, 29, 103, 3, edge) +
        r(50, 36, 4, 21, white) +
        rep(11, (n) => rep(3, (m) => r(95 + m * 9 + (n % 2) * 2, 40 + n * 9, 3, 3, nb ? gray : '#918692')))
    )
    const leads = (spots, ys, descriptions) =>
      spots
        .map(
          (u, j) =>
            dot(u, ys[j], 3, brick) +
            l(u + 3, ys[j], 173, ys[j], edge, 1.5) +
            t(181, ys[j] + 5, descriptions[j], ink, 14, 'start')
        )
        .join('')
    return (
      cut +
      (nb ? pole(52, 17, true) + pole(51, 171, false) : '') +
      (nb
        ? leads([109, 125, 134], [59, 97, 133], ['锌粉和 KOH', '隔膜', 'MnO₂ 和 KOH'])
        : leads(
            [86, 112, 134, 144],
            [49, 77, 107, 135],
            ['石墨棒', 'MnO₂ 和炭黑', 'NH₄Cl 和 ZnCl₂', '锌筒']
          )) +
      (reveal && !nb ? pole(126, 17, true) + pole(51, 171, false) : '')
    )
  }
  examFigure(
    'C2024-北京-3',
    '酸性锌锰干电池的锌筒、电解质糊和石墨棒',
    (i) => {
      if (!i) return dryCell(false, false) + t(215, 178, '哪种材料失电子？', pine)
      if (i === 1)
        return (
          dryCell(false, true) +
          p('M39 137H22V16H78', ink, 1.9) +
          o(50, 16, 10, sun, ink, 1.7) +
          l(43, 9, 57, 23, ink, 1.7) +
          l(43, 23, 57, 9, ink, 1.7) +
          arrow(22, 113, 22, 48, rust, 2.4) +
          label(22, 82, 'e⁻', brick) +
          tag(234, 174, 'Zn → Zn²⁺ + 2e⁻', brick, 14, 170, warm)
        )
      return (
        split(180, 26, 134) +
        rep(2, (j) => pole(90 + 180 * j, 36, j)) +
        caption(90, 78, '锌筒') +
        caption(270, 78, 'MnO₂') +
        t(90, 111, 'Zn 失电子', brick) +
        t(270, 111, '锰得电子', pine) +
        arrow(124, 145, 239, 145, teal, 2.4) +
        label(180, 137, 'NH₄⁺', pine) +
        t(180, 181, '阳离子向正极一侧迁移', ink)
      )
    },
    [
      [
        '从锌筒找负极',
        '石墨棒主要起导电作用。锌筒被消耗，锌由单质转化为二价锌离子，负极反应为 $\\ce{Zn - 2e- -> Zn^2+}$。',
      ],
      [
        '用电荷检查方向',
        '正极处二氧化锰发生还原反应。工作时铵根离子向正极一侧迁移，负极产生的电子经外电路到达正极。',
      ],
    ],
    197
  )
  examFigure(
    'C2024-江苏-8',
    '碱性锌锰电池的隔膜和两侧材料',
    (i) => {
      if (!i) return dryCell(true, false) + t(223, 177, 'ZnO 和 MnOOH 是产物', pine)
      if (i === 1)
        return (
          t(180, 23, '逐个看锰的化合价') +
          tag(79, 64, 'MnO₂', ink, 18, 115, ice) +
          tag(279, 64, 'MnOOH', ink, 18, 123, fog) +
          arrow(143, 60, 209, 60, teal, 2.5) +
          t(176, 51, '+ e⁻', teal) +
          t(79, 99, 'Mn 为 +4 价', brick) +
          t(279, 99, 'Mn 为 +3 价', pine) +
          t(180, 138, '每生成 1 mol MnOOH', ink) +
          t(180, 166, '转移 1 mol 电子', pine)
        )
      return (
        rep(2, (n) => pole(67 + n * 226, 31, n)) +
        separator(180, 26, 132) +
        lamina(47, 64, 130) +
        lamina(313, 64, 130, 'sand') +
        caption(111, 61, 'Zn') +
        caption(249, 61, 'MnO₂') +
        arrow(246, 89, 110, 89, teal, 2.3) +
        label(180, 83, 'OH⁻', pine) +
        t(114, 122, '消耗 OH⁻', brick) +
        t(249, 122, '生成 OH⁻', pine) +
        tag(180, 171, '温度过低，电极反应速率减小', blue, 14, 264, ice)
      )
    },
    [
      [
        '单个锰只降一价',
        '在 $\\ce{MnOOH}$ 中，一个氧为 $-2$ 价，羟基整体带一个单位负电荷，所以锰为 $+3$ 价。总反应生成两摩尔 MnOOH 才转移两摩尔电子。',
      ],
      [
        '对照两极和温度',
        '正极反应为 $\\ce{MnO2 + H2O + e- -> MnOOH + OH-}$。生成的氢氧根向负极迁移。低温时电极反应变慢，不利于放电。',
      ],
    ],
    193
  )

  function panelSolar(x, y) {
    return g(
      x,
      y,
      rep(8, (j) => l(...xy(-31, -15, 13, j * 45), ...xy(-31, -15, 17, j * 45), honey, 2)) +
        ball(-31, -15, 10, 'ochre') +
        crisp(
          r(-5, 19, 9, 15, gray) +
            r(-19, 29, 37, 5, edge) +
            rep(
              4,
              (j) =>
                r(-27 - j * 6, -8 + 8 * j, 62 + 3 * j, 8, ink) +
                rep(5, (m) =>
                  r(
                    -25 - j * 6 + m * (12 + j * 0.6),
                    -7 + 8 * j,
                    10 + j * 0.6,
                    6,
                    m + j < 3 ? '#75d2df' : blue
                  )
                )
            )
        ) +
        rep(2, (j) => arrow(-13 + 9 * j, -24, 0 + 9 * j, -11, honey, 2.2, 5))
    )
  }
  function battery(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        r(34, -7, 5, 14, gray) +
          chip(-34, -18, 69, 36, ink, 4) +
          r(-31, -15, 63, 30, ivory) +
          rep(
            5,
            (j) =>
              r(-28 + j * 12, -12, 9, 24, j < 4 ? teal : light) +
              r(-26 + j * 12, -10, 5, 15, j < 4 ? mint : ice)
          ) +
          r(-33, -14, 2, 28, light)
      ),
      0,
      k
    )
  }
  function microCell(x, y, show = false) {
    return g(
      x,
      y,
      p('M-24 -6V-20H24V-6', ink, 2.4) +
        beaker(-34, -5, 68, 36, 0.79, 'water', '', false) +
        lamina(-24, -10, 24, 'slate', 9) +
        lamina(24, -10, 24, 'sand', 9) +
        separator(0, -5, 31) +
        (show
          ? arrow(-14, -20, 14, -20, rust, 2.4) + label(0, -28, 'e⁻', brick)
          : o(0, -20, 6, sun, ink, 1.7))
    )
  }
  examFigure(
    'C2024-湖南-1',
    '太阳能、氢氧燃料电池和锂离子电池供电示意',
    (i) => {
      if (!i)
        return (
          rep(2, (j) => split(120 + j * 120, 19, 140)) +
          panelSolar(60, 86) +
          microCell(180, 86) +
          battery(299, 88) +
          ['太阳能电池', '燃料电池', '锂离子电池'].map((s, j) => t(60 + j * 120, 32, s)).join('') +
          rep(3, (j) => t(60 + j * 120, 156, '输出电能', teal))
        )
      if (i === 1)
        return (
          panelSolar(82, 82) +
          rep(3, (j) => arrow(145, 75 + j * 9, 218, 75 + j * 9, teal, 1.8, 6)) +
          vignette(
            271,
            84,
            [
              '....kkkk....',
              '...khhhhk...',
              '..khyyywhk..',
              '..kyyffyyk..',
              '..kyyffyyk..',
              '...kyffyk...',
              '....kssk....',
              '....kllk....',
              '.....kk.....',
            ],
            5
          ) +
          t(82, 145, '太阳光', blue) +
          t(271, 145, '用电器', pine) +
          caption(180, 36, '光伏发电') +
          tag(180, 178, '光能 → 电能', pine, 14, 136, fog)
        )
      return (
        microCell(90, 79, true) +
        battery(268, 80) +
        split(180, 19, 124) +
        t(90, 137, '燃料持续供给') +
        t(268, 137, '锂离子电池放电') +
        tag(180, 176, '化学能 → 电能', pine, 14, 187, fog)
      )
    },
    [
      [
        '看光伏电池的输入',
        '灯泡亮只能说明有电能输出。太阳能电池接收光，靠光伏效应发电，原卷 D 把输入的光能写成了化学能。',
      ],
      ['用原电池对照', '燃料电池和锂离子电池放电都发生氧化还原反应，电子经过外电路，化学能转化为电能。'],
    ],
    194
  )
  function turbine(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(r(-3, 0, 6, 40, gray) + r(-2, 0, 2, 39, white) + r(-11, 39, 22, 3, teal)) +
        rep(3, (j) =>
          g(
            0,
            0,
            f('M0 0L-5 -13L-1 -38H2L4 -15Z', edge) +
              f('M0 -4L-3 -13L0 -34L2 -14Z', white) +
              r(-2, -28, 4, 5, rust),
            j * 120 + 18
          )
        ) +
        ball(0, 0, 7, 'jade'),
      0,
      k
    )
  }
  function stream(x, y, seaSide) {
    return g(
      x,
      y,
      crisp(
        rep(
          6,
          (j) =>
            r(-41, -8 + j * 7, 84, 7, j % 2 ? sea : blue) +
            r(-34 + (j % 3) * 9, j * 7 - 7, 13, 2, ice) +
            r(14 - (j % 3) * 4, j * 7 - 7, 19, 2, light)
        )
      ) +
        (seaSide
          ? rep(2, (n) => arrow(-22 + 44 * n, -30 + n * 9, 22 - 44 * n, -30 + n * 9, blue, 1.8, 6))
          : crisp(
              rep(
                7,
                (j) =>
                  r(-38 + j * 5, -34, 6, 45, j % 2 ? sea : '#99d9e2') +
                  r(-37 + j * 5, -32 + (j % 3) * 6, 2, 18, white)
              )
            )) +
        o(5, 8, 16, ice, ink, 2) +
        rep(6, (j) => g(5, 8, r(-3, -15, 6, 12, teal), 60 * j)) +
        ball(5, 8, 6, 'ochre')
    )
  }
  examFigure(
    'C2026-江苏-1',
    '风力、水力、燃料电池和潮汐发电设备',
    (i) => {
      if (i === 2)
        return (
          loadWire(75, 285, 54, 1, '负载') +
          pole(42, 51, false) +
          pole(318, 51, true) +
          beaker(51, 65, 258, 83, 0.85, 'acid', '', false) +
          lamina(75, 54, 138) +
          lamina(285, 54, 138) +
          separator(180, 65, 148) +
          t(128, 98, '燃料', brick) +
          t(232, 98, '氧化剂', blue) +
          t(128, 128, '失电子') +
          t(232, 128, '得电子') +
          tag(180, 179, '化学能 → 电能', pine, 14, 160, fog)
        )
      if (i === 1)
        return (
          turbine(60, 64, 0.84) +
          stream(180, 64, false) +
          stream(300, 64, true) +
          rep(3, (j) => arrow(60 + j * 120, 111, 118 + j * 62, 141, teal, 1.8, 6)) +
          t(180, 161, '先使叶轮转动', pine) +
          t(180, 186, '机械能 → 电能', ink)
        )
      return (
        split(180, 13, 168) +
        l(16, 99, 344, 99, line, 1.8) +
        turbine(57, 52, 0.82) +
        stream(238, 52, false) +
        microCell(56, 145) +
        stream(237, 145, true) +
        t(129, 56, '风力') +
        t(310, 56, '水力') +
        t(130, 150, '燃料电池') +
        t(310, 150, '潮汐')
      )
    },
    [
      [
        '找同一种中间过程',
        '风力、水力和常见的潮汐发电都利用流体运动带动叶轮，再由发电机把机械能转化为电能。',
      ],
      [
        '找直接供电子的反应',
        '燃料在负极被氧化，氧化剂在正极被还原，电子经外电路做功。因此燃料电池直接利用化学能发电。',
      ],
    ],
    201
  )
  examFigure(
    'C2026-甘肃-12',
    '尿素电池的两室反应物与中间盐室的 a、b 两膜',
    (i) => {
      const box =
        loadWire(33, 326, 58, i ? 1 : 0, '用电器') +
        beaker(11, 62, 338, 112, 0.85, 'water', '', false) +
        lamina(33, 53, 163) +
        lamina(326, 53, 163) +
        separator(140, 62, 174) +
        separator(220, 62, 174, 'azure') +
        label(65, 58, '电极 1') +
        label(291, 58, '电极 2') +
        t(140, 54, 'a') +
        t(220, 54, 'b') +
        (i ? pole(15, 46, false) + pole(344, 46, true) : '')
      if (i === 2)
        return (
          box +
          arrow(171, 118, 92, 118, teal, 2.6) +
          label(180, 122, 'Cl⁻', pine) +
          arrow(197, 94, 265, 94, blue, 2.6) +
          label(180, 99, 'K⁺', blue) +
          t(90, 155, '生成 H⁺', brick) +
          t(267, 155, '消耗 H⁺', pine) +
          t(139, 200, '阴离子膜', teal) +
          t(225, 200, '阳离子膜', blue)
        )
      return (
        box +
        t(88, 100, i ? 'N：0 价' : 'N₂ + CO₂', ink, 13) +
        t(270, 100, i ? 'Cr：+3 价' : 'Cr³⁺', ink, 13) +
        arrow(88, 139, 88, 109, i ? rust : edge, 2.2) +
        arrow(270, 139, 270, 109, i ? teal : edge, 2.2) +
        t(88, 159, i ? 'N：−3 价' : 'CO(NH₂)₂', ink, 13) +
        t(270, 159, i ? 'Cr：+6 价' : 'Cr₂O₇²⁻', ink, 13) +
        t(180, 112, 'K⁺', blue) +
        t(180, 143, 'Cl⁻', teal) +
        t(180, 201, i ? '1 mol 尿素失去 6 mol 电子' : '电子从哪个电极流出？', pine)
      )
    },
    [
      [
        '从元素升降看电子',
        '尿素中碳已是 $+4$ 价，两个氮原子各由 $-3$ 价升至 0 价，共失去 6 个电子。铬由 $+6$ 价降到 $+3$ 价。电子从电极 1 经用电器流向电极 2。',
      ],
      [
        '核对两侧电荷',
        '电极 1 发生 $\\ce{CO(NH2)2 + H2O -> N2 + CO2 + 6H+ + 6e-}$，酸性增强，氯离子通过 a 向左补偿正电荷。电极 2 消耗氢离子，钾离子通过 b 移向右室。',
      ],
    ],
    215
  )
  function chipCore(x, y) {
    return g(
      x,
      y,
      rep(4, (j) =>
        g(
          0,
          0,
          crisp(rep(6, (k) => r(-23 + 8 * k, -35, 5, 10, honey) + r(-22 + 8 * k, -34, 2, 7, ivory))),
          90 * j
        )
      ) +
        chip(-28, -28, 56, 56, ink) +
        r(-25, -25, 50, 50, gray) +
        r(-21, -21, 42, 42, ink) +
        r(-17, -17, 34, 34, teal) +
        t(0, 5, 'GaN', ivory, 14)
    )
  }
  function opticCore(x, y) {
    return g(
      x,
      y,
      crisp(
        chip(-44, -19, 69, 38, ink) +
          r(-42, -16, 62, 32, teal) +
          r(-37, -12, 52, 4, mint) +
          r(-35, 7, 55, 6, pine) +
          chip(-13, -12, 49, 24, blue) +
          r(-10, -8, 48, 16, ice) +
          r(-3, -3, 49, 6, honey) +
          r(1, -2, 45, 2, ivory)
      )
    )
  }
  examFigure(
    'C2026-黑吉辽蒙-1',
    '智能设备的电源、芯片、光纤和冷却液',
    (i) => {
      if (!i)
        return (
          split(180, 19, 169) +
          l(18, 99, 342, 99, line, 1.7) +
          battery(57, 51) +
          t(134, 56, '锂电池') +
          chipCore(232, 52) +
          t(308, 57, '氮化镓') +
          opticCore(61, 148) +
          t(135, 153, '光纤') +
          beaker(205, 119, 56, 56, 0.68, 'water', '', false) +
          t(308, 153, '冷却液')
        )
      if (i === 1)
        return (
          loadWire(65, 295, 72, 1, '设备') +
          beaker(40, 84, 280, 64, 0.95, 'acid', '', false) +
          lamina(65, 71, 138) +
          lamina(295, 71, 138, 'sand') +
          separator(180, 83, 148) +
          pole(94, 62, false) +
          pole(266, 62, true) +
          arrow(107, 122, 255, 122, teal, 2.8) +
          label(180, 111, 'Li⁺', pine, 15) +
          tag(180, 177, '放电 · 化学能转化为电能', pine, 14, 244, fog)
        )
      return (
        chipCore(61, 70) +
        opticCore(184, 70) +
        rep(5, (j) => ball(279 + 14 * j, 92, 6, 'azure')) +
        rep(3, (j) => ball(278 + j * 28, 35 + 8 * (j % 2), 6, 'azure')) +
        arrow(305, 78, 305, 52, blue, 2.2) +
        split(124, 15, 157) +
        split(246, 15, 157) +
        t(61, 137, '氮化镓') +
        t(184, 137, '常见纤芯') +
        t(305, 137, '汽化') +
        t(61, 168, '无机材料', pine) +
        t(184, 168, 'SiO₂', pine) +
        t(305, 168, '分子间距增大', pine, 13)
      )
    },
    [
      [
        '只看放电方向',
        '放电时，电子从负极经外电路到正极，锂离子通过电解质向正极迁移。设备获得的电能来自电池中的氧化还原反应。',
      ],
      [
        '把材料和变化分开',
        '氮化镓由镓和氮组成，属于无机材料。常见通信光纤以二氧化硅为主，单晶硅常用于芯片。冷却液汽化是物理变化。',
      ],
    ],
    199
  )

  // Joined cubic segments with shared slopes at the knots. Conserved
  // quantities below are computed pointwise from the other traces.
  function smooth(nodes) {
    return (x) => {
      let j = 0
      while (j + 2 < nodes.length && nodes[j + 1][0] < x) j++
      const [a, v, m = 0] = nodes[j],
        [b, w, n = 0] = nodes[j + 1]
      const q = Math.min(1, Math.max(0, (x - a) / (b - a))),
        k = 1 - q
      return k * k * ((1 + 2 * q) * v + q * (b - a) * m) + q * q * ((1 + 2 * k) * w - k * (b - a) * n)
    }
  }
  function trace(xs, x0, x1, y, c = teal, d = 'none', weight = 2.45) {
    const fn = typeof xs === 'function' ? xs : smooth(xs)
    return curve((x) => [x, y(fn(x))], x0, x1, c, weight, 112, d)
  }
  const probeDot = (x, y, c = rust) => crisp(r(x - 4, y - 4, 8, 8, c) + r(x - 2, y - 2, 4, 4, white))
  function lineKey(x, y, name, c = teal, d = 'none') {
    return l(x, y - 5, x + 20, y - 5, c, 2.65, d) + t(x + 26, y, name, ink, 13, 'start')
  }
  const process = (x1, x2, y, what, rev = false, c = teal) => {
    return (
      (rev
        ? arrow(x2, y + 3, x1, y + 3, gray, 1.8, 6) + arrow(x1, y - 3, x2, y - 3, c, 1.8, 6)
        : arrow(x1, y, x2, y, c, 2.2)) + (what ? label((x1 + x2) / 2, y - 9, what, c, 13) : '')
    )
  }
  examFigure(
    'C2022-北京-14',
    '由碳酸钙和甲烷反应的尾气流量读出两条产氢途径',
    (i) => {
      if (i === 2)
        return (
          caption(180, 24, 't₂ 时两条路径合计产生 H₂') +
          chip(34, 46, 292, 36, ink) +
          r(37, 49, 286, 30, ice) +
          r(37, 49, 143, 30, fog) +
          l(180, 37, 180, 87, ink, 1.75, '4 3') +
          t(110, 69, '1', teal) +
          t(250, 69, '1', blue) +
          t(180, 111, '合计 2 mmol/min', ink) +
          arrow(54, 147, 177, 147, teal, 2.2) +
          arrow(306, 147, 183, 147, brick, 2.2) +
          t(110, 137, '反应② > 1', teal) +
          t(256, 137, '副反应 < 1', brick) +
          t(180, 184, '反应②产氢速率更大', pine)
        )
      const left = smooth([
        [39, 0],
        [200, 0],
        [235, 0.3, 0.019],
        [263, 0.9, 0.0105],
        [293, 1],
      ])
      return (
        lineKey(60, 19, 'CO', teal) +
        lineKey(158, 19, 'H₂', rust, '8 3 2 3') +
        lineKey(248, 19, 'CH₄', blue, '4 4') +
        axis(39, 149, 316, 35, 't', '') +
        rep(2, (j) => dash(39, 99 - 50 * j, 296, 99 - 50 * j) + t(26, 104 - j * 50, String(j + 1))) +
        rep(
          3,
          (j) =>
            dash(66 + j * 67, 149, 66 + j * 67, 44, j === 1 && i ? brick : light) +
            t(66 + j * 67, 167, ['t₁', 't₂', 't₃'][j])
        ) +
        p('M39 49 C76 49 103 54 133 67 S170 149 200 149 H296', teal, 2.65) +
        trace(left, 39, 296, (u) => 49 + 100 * u, rust, '8 3 2 3') +
        trace(left, 39, 296, (u) => 149 - 50 * u, blue, '4 4') +
        (i
          ? probeDot(133, 67, teal) +
            probeDot(133, 49) +
            label(103, 95, 'CO > 1', pine) +
            label(191, 40, 'H₂ = 2', brick) +
            t(180, 193, '反应②每产 1 mol CO 同时产 1 mol H₂', pine, 13)
          : t(180, 193, '气体流量单位为 mmol/min', gray, 13))
      )
    },
    [
      [
        '从 CO 追踪反应②',
        '反应②为 $\\ce{CaCO3 + CH4 -> CaO + 2CO + 2H2}$，产生的 CO 与氢气等量。$t_2$ 时 CO 流量超过 $1\\,\\mathrm{mmol/min}$，故反应②的产氢速率也超过 1。',
      ],
      [
        '给总量分账',
        '催化剂上积炭提示还可能发生 $\\ce{CH4 -> C + 2H2}$。总产氢速率是 2，反应②已超过一半，副反应产氢就少于一半。用不等式就足够，不必估读 CO 的精确值。',
      ],
    ],
    207
  )
  examFigure(
    'C2023-上海-21',
    '甲烷与水蒸气反应的气体总量变化',
    (i) => {
      const chamber = (x, v) => {
        return (
          chip(x - 59, 55, 118, 73, ink, 5) +
          chip(x - 56, 58, 112, 67, ice) +
          r(x - 13, 45, 26, 13, edge) +
          r(x - 9, 48, 18, 6, light) +
          t(x, 86, v, ink, 15) +
          t(x, 112, '5 L', teal)
        )
      }
      if (!i)
        return (
          t(180, 25, 'CH₄(g) + H₂O(g) ⇌ CO(g) + 3H₂(g)') +
          chamber(80, '起始') +
          chamber(280, '20 min 后') +
          arrow(144, 94, 217, 94, teal, 2.3) +
          t(180, 169, '气体总量比初始多 10 mol', pine)
        )
      if (i === 1)
        return (
          t(180, 24, '按正向反应的化学计量数清点气体') +
          hydride(55, 85, false) +
          hWater(125, 80) +
          process(154, 195, 85, '') +
          l(210, 85, 231, 85, ink, 3) +
          ball(209, 85, 9, 'slate') +
          oxygen(233, 85) +
          rep(3, (j) => fuelAtoms(277 + 24 * (j % 2), 55 + 30 * j, 'H')) +
          t(88, 140, '消耗 2 份', brick) +
          t(263, 140, '生成 4 份', pine) +
          caption(180, 174, '每消耗 1 mol CH₄，净增 2 mol 气体', pine)
        )
      return (
        t(180, 24, '每一格表示 1 mol') +
        t(21, 67, '总量增量', ink, 13, 'start') +
        rep(10, (j) => chip(94 + j * 24, 48, 19, 24, teal) + r(97 + j * 24, 51, 13, 16, mint)) +
        rep(
          5,
          (j) =>
            p(`M${103 + 48 * j} 77v5h24v-5`, edge, 1.4) +
            arrow(115 + 48 * j, 82, 115 + 48 * j, 97, edge, 1.7, 6)
        ) +
        t(21, 119, '消耗 CH₄', ink, 13, 'start') +
        rep(5, (j) => chip(105 + 48 * j, 101, 20, 24, brick) + r(108 + 48 * j, 104, 14, 16, peach)) +
        t(180, 159, '5 mol ÷ 5 L ÷ 20 min', pine) +
        t(180, 183, '= 0.050 mol/(L·min)', pine, 15)
      )
    },
    [
      [
        '比较反应前后总系数',
        '甲烷和水蒸气各消耗一份，生成一份一氧化碳、三份氢气。总物质的量净增两份，对应甲烷消耗一份。',
      ],
      [
        '把总增量换成消耗量',
        '甲烷的消耗量为 $10\\div2=5\\,\\mathrm{mol}$。求平均速率先除以容器体积得浓度变化量，再除以经过的时间，不能把 10 mol 直接代入速率公式。',
      ],
    ],
    196
  )
  examFigure(
    'C2023-海南-13',
    '乙苯脱氢的两条反应速率曲线和两个时刻',
    (i) => {
      const initial = i === 1
      return (
        axis(43, 149, 320, 24, 't', 'v') +
        t(26, 155, '0') +
        t(26, 49, 'v₂') +
        t(26, 100, 'v₁') +
        dash(43, 95, 319, 95) +
        dash(129, 149, 129, 67) +
        dash(269, 149, 269, 95) +
        t(129, 168, 't₁') +
        t(269, 168, 't₂') +
        p('M43 44 C92 76 175 95 253 95 H311', teal, 2.5) +
        p('M43 149 C93 110 178 95 253 95 H311', rust, 2.4, 'none', '6 4') +
        label(89, 47, i ? '正反应' : '①', teal) +
        label(89, 148, i ? '逆反应' : '②', brick) +
        (!i
          ? t(180, 194, '起始时只有乙苯', gray)
          : initial
            ? probeDot(43, 149) +
              arrow(141, 77, 141, 108, edge, 1.9, 7, '', true) +
              label(200, 57, 't₁ 时 v正 > v逆', pine) +
              t(180, 194, '反应向右净进行，Q < K', pine)
            : probeDot(269, 95) +
              arrow(269, 54, 269, 86, teal, 2.2) +
              label(250, 43, '正逆速率相等', pine) +
              t(180, 194, 't₂ 时已达平衡，反应仍在进行', pine))
      )
    },
    [
      [
        '从零点认方向',
        '开始时只有乙苯，没有苯乙烯和氢气，因此从零开始的②为逆反应速率。$t_1$ 时正反应速率更大，$Q<K$。',
      ],
      [
        '在同一时刻比较',
        '到 $t_2$ 时两条线已经重合，两个方向仍以相同的非零速率进行。催化剂会同时加快正、逆反应，所以原卷 B、D 正确。',
      ],
    ],
    209
  )
  examFigure(
    'C2024-黑吉辽-10',
    '山梨醇连续脱水中间产物和异山梨醇的浓度变化',
    (i) => {
      if (i === 2)
        return (
          t(65, 30, '山梨醇') +
          t(180, 30, '中间产物') +
          t(294, 30, '异山梨醇') +
          process(99, 141, 24, '①') +
          process(219, 252, 24, '②') +
          p('M65 45V88', gray, 2) +
          arrow(65, 86, 65, 96, gray, 2, 6) +
          t(65, 118, '副产物', gray) +
          g(
            114,
            0,
            axis(24, 148, 206, 57, 't', 'c') +
              p('M24 148 C57 76 131 71 187 71', teal, 2.8) +
              dash(61, 148, 61, 99) +
              probeDot(61, 102, teal) +
              t(61, 167, '3 h') +
              t(178, 167, '15 h') +
              label(145, 117, '继续增加', pine)
          ) +
          t(180, 197, '反应②仍在净生成异山梨醇', pine)
        )
      return (
        lineKey(64, 21, '中间产物', rust, '5 4') +
        lineKey(208, 21, '异山梨醇', teal) +
        axis(43, 146, 313, 35, 't/h', 'c') +
        t(27, 153, '0') +
        p('M43 146C51 50 56 49 62 49C71 49 83 68 94 80C137 120 198 130 298 132', rust, 2.4, 'none', '5 4') +
        p('M43 146 C66 146 76 102 94 80 C132 41 215 34 298 34', teal, 2.6) +
        rep(
          2,
          (j) => dash(94 + j * 204, 146, 94 + j * 204, j ? 34 : 80) + t(94 + j * 204, 165, j ? '15' : '3')
        ) +
        probeDot(94, 80, blue) +
        label(142, 82, '(3, 0.042)', blue, 13, 'start') +
        (!i
          ? t(180, 192, '浓度单位为 mol/kg', gray)
          : l(43, 49, 81, 49, brick, 2.5) +
            probeDot(62, 49) +
            label(101, 45, '峰顶', brick) +
            t(180, 193, '中间产物的峰顶在交点之前', brick))
      )
    },
    [
      [
        '先分清峰顶和交点',
        '中间产物先增后减，在峰顶生成速率等于消耗速率。3 h 时两条曲线相交，只表示两种物质的浓度相等，不能据此判断反应②达到平衡。',
      ],
      [
        '只看反应②的产物',
        '异山梨醇只在反应②中生成。3 h 后它的浓度还在增加，故当时正反应速率大于逆反应速率。前 3 h 的平均生成速率为 $0.042/3=0.014\\,\\mathrm{mol/(kg\\cdot h)}$。',
      ],
    ],
    211
  )
  examFigure(
    'C2025-安徽-11',
    '由气态 A 出发的两组可逆反应及组成曲线',
    (i) => {
      if (i === 2)
        return (
          t(61, 34, 'M(g)') +
          t(180, 34, 'A(g)') +
          t(299, 34, 'N(g)') +
          process(85, 154, 29, '支路一', true) +
          process(206, 275, 29, '支路二', true) +
          split(180, 59, 88) +
          t(91, 78, '催化剂改变速率', brick) +
          t(270, 78, '温度不变', pine) +
          arrow(91, 88, 91, 116, rust) +
          arrow(270, 88, 270, 116, teal) +
          t(91, 139, '峰值可能改变', brick) +
          t(270, 139, 'K 不变', pine) +
          tag(180, 179, '相同起始条件下，平衡组成不变', pine, 14, 256, fog)
        )
      const m = smooth([
        [44, 0, 5.2],
        [56, 44, 1.8],
        [72, 58],
        [150, 47, -0.11],
        [286, 39],
      ])
      const n = smooth([
        [44, 0, 1.6],
        [56, 14, 0.8],
        [72, 24, 0.48],
        [150, 47, 0.165],
        [286, 58],
      ])
      const rel = (x) => 152 - x
      return (
        axis(44, 152, 327, 13, 't', 'x') +
        t(29, 41, '1') +
        t(29, 158, '0') +
        trace((x) => 115 - m(x) - n(x), 44, 286, rel, gray) +
        trace(m, 44, 286, rel, rust) +
        trace(n, 44, 286, rel, teal) +
        t(304, 99, 'N', pine) +
        t(304, 118, 'M', brick) +
        t(304, 139, 'A', edge) +
        dash(150, 105, 150, 152) +
        t(150, 171, 't₁') +
        dash(44, 94, 72, 94) +
        t(27, 99, 'x₁') +
        (!i
          ? t(180, 195, 'x 表示物质的量分数', gray)
          : probeDot(72, 94) +
            label(96, 72, 'M 的峰值', brick) +
            probeDot(150, 105, blue) +
            label(190, 88, 'M 与 N 相等', blue) +
            t(180, 195, 'M 的峰值高于它的平衡值', pine))
      )
    },
    [
      [
        '按时刻读图',
        'M 曲线最高处的纵坐标是 $x_1$，最右端平台才给出 M 的平衡分数。到 $t_1$ 时 M、N 累积的量相等，只能说明这段时间二者的平均净生成速率相等。',
      ],
      [
        '区分过程和终点',
        '同温下，催化剂可以改变各支路达到平衡的快慢，进而影响 M 的峰值，却不改变平衡常数。起始投料相同，最终平衡组成不变。',
      ],
    ],
    209
  )

  examFigure(
    'C2025-广西-13',
    'HClO 和 ClO₂⁻ 反应产生的三种含氯微粒及两秒读数',
    (i) => {
      if (!i) {
        const a = smooth([
          [0, 0, 0.39],
          [2, 0.64, 0.16],
          [4, 0.76, 0.01],
        ])
        const b = smooth([
          [0, 0, 0.09],
          [2, 0.1, 0.012],
          [4, 0.115, 0.002],
        ])
        return (
          t(180, 21, 'HClO 与 ClO₂⁻ 的产物 · 10⁻³ mol/L') +
          axis(43, 157, 307, 35, 't/s', 'c') +
          rep(
            3,
            (j) =>
              dash(43, 157 - [0.64, 0.42, 0.1][j] * 145, 161, 157 - [0.64, 0.42, 0.1][j] * 145) +
              t(22, 162 - [0.64, 0.42, 0.1][j] * 145, ['0.64', '0.42', '0.10'][j], edge, 13)
          ) +
          rep(3, (j) => {
            const fn = [a, (x) => a(x) / 2 + b(x), b][j],
              Y = (x) => 157 - 145 * x,
              hue = [teal, blue, brick][j]
            return (
              curve((x) => [43 + x * 59, Y(fn(x))], 0, 4, hue, 2.45, 100, ['none', '7 3', '4 3'][j]) +
              probeDot(161, Y(fn(2)), hue) +
              t(292, Y(fn(4)) + 4, ['①', '②', '③'][j], hue)
            )
          }) +
          dash(161, 38, 161, 157) +
          t(161, 176, '2.0') +
          t(279, 176, '4.0') +
          t(180, 200, '哪条曲线对应 Cl⁻？', pine)
        )
      }
      if (i === 1)
        return (
          t(180, 25, '每进行 1 份反应，得到哪些产物？') +
          tag(47, 72, 'Ⅰ', pine, 15, 48, fog) +
          tag(47, 124, 'Ⅱ', brick, 15, 48, warm) +
          rep(2, (j) => t(198, 72 + 52 * j, 'Cl⁻', blue, 16) + t(155, 72 + 52 * j, '+')) +
          t(111, 72, '2ClO₂', pine) +
          t(111, 124, 'ClO₃⁻', brick) +
          arrow(224, 75, 254, 92, edge, 1.6) +
          arrow(224, 115, 254, 98, edge, 1.6) +
          tag(293, 100, '共 0.42', blue, 14, 85, ice) +
          t(180, 165, '0.64 ÷ 2 + 0.10 = 0.42', ink, 16) +
          caption(180, 194, '② 是两条支路都生成的 Cl⁻', pine)
        )
      return (
        t(180, 24, '0 至 2.0 秒 · 10⁻³ mol/L') +
        t(22, 67, 'Ⅰ 消耗 H⁺', ink, 13, 'start') +
        t(22, 117, 'Ⅱ 生成 H⁺', ink, 13, 'start') +
        rep(2, (j) =>
          rep(
            j ? 5 : 16,
            (n) =>
              r(103 + n * 12, 51 + 50 * j, 10, 20, j ? teal : rust) +
              r(105 + n * 12, 54 + 50 * j, 6, 12, j ? mint : peach)
          )
        ) +
        t(322, 66, '0.32', brick) +
        t(189, 116, '0.10', teal) +
        dash(161, 75, 161, 136) +
        dim(161, 138, 293, 138, brick) +
        t(227, 160, '净消耗 0.22', brick) +
        caption(180, 192, '氢离子浓度下降', pine)
      )
    },
    [
      [
        '先分配给两个反应',
        '反应Ⅰ生成两份二氧化氯和一份氯离子，反应Ⅱ生成各一份氯酸根与氯离子。三条曲线中只有 $0.42=0.64/2+0.10$ 符合这个关系。',
      ],
      [
        '再看氢离子的收支',
        'Ⅰ每生成 2 份二氧化氯就消耗 1 份氢离子，Ⅱ每生成 1 份氯酸根就补回 1 份氢离子。由图中两支路增量得到前 2 秒净消耗 $0.22\\times10^{-3}\\,\\mathrm{mol/L}$。',
      ],
    ],
    214
  )
  examFigure(
    'C2026-上海-17',
    '液相吸氢反应Ⅰ的气相与液相',
    (i) => {
      const chamber = (x, n) =>
        chip(x - 69, 49, 138, 94, ink, 3) +
        r(x - 66, 53, 132, 87, white) +
        r(x - 66, 109, 132, 31, '#b1dfde') +
        r(x - 66, 109, 132, 3, teal) +
        rep(n, (j) => fuelAtoms(x - 41 + 41 * (j % 3), 68 + 25 * Math.floor(j / 3), 'H'))
      if (i === 2)
        return (
          tag(180, 25, '动态平衡', pine, 14, 121, fog) +
          t(68, 84, 'GBL', teal, 16) +
          t(293, 84, 'BDO', teal, 16) +
          arrow(102, 65, 253, 65, teal, 2.1) +
          arrow(253, 96, 102, 96, brick, 2.1) +
          t(178, 57, '正向消耗 2H₂', pine, 13) +
          t(178, 119, '逆向生成 1 GBL', brick, 13) +
          t(180, 156, 'v逆(GBL) ∶ v正(H₂) = 1 ∶ 2') +
          t(180, 185, '两个方向依然在反应', pine)
        )
      return (
        caption(180, 26, 'GBL(l) + 2H₂(g) ⇌ BDO(l)') +
        chamber(89, 5) +
        chamber(271, i ? 3 : 5) +
        t(89, 131, 'GBL', ink) +
        t(271, 131, i ? 'GBL、BDO' : '液相', ink) +
        (i
          ? arrow(166, 94, 195, 94, teal, 2.3) +
            t(89, 165, '氢气较多', blue) +
            t(271, 165, '氢气减少', blue) +
            t(180, 189, '恒温恒容时，压强和气体密度都减小', pine, 13)
          : t(89, 165, '观察气体压强', pine) +
            t(271, 165, '观察气体密度', pine) +
            t(180, 189, '同一容器 · 恒容', gray))
      )
    },
    [
      [
        '判据必须能随反应变化',
        '液相吸收氢气时，气体的物质的量和质量都减小。按题设恒容、温度一定的模型，气体压强、密度起初会改变，随后保持不变可作为平衡标志。',
      ],
      [
        '把不同物质的速率换算',
        '每生成 1 mol BDO 要消耗 2 mol 氢气。平衡时每逆向生成 1 mol GBL，同一时间内正向恰好消耗 2 mol 氢气。BDO 仍会生成，只是生成与消耗抵消。',
      ],
    ],
    204
  )
  examFigure(
    'C2026-广东-15',
    '同分异构体 A、B、C 的两处浓度交点和能量高低',
    (i) => {
      if (i === 2)
        return (
          t(180, 22, 'A、B、C 按 1 ∶ 1 转化，总浓度不变') +
          rep(2, (j) => {
            const counts = j ? [100, 100, 44] : [122, 61, 61],
              y = 46 + 59 * j
            return (
              t(37, y + 22, j ? 't₂' : 't₁') +
              counts
                .map((w, n) => {
                  const x = 68 + counts.slice(0, n).reduce((a, b) => a + b, 0)
                  return (
                    r(x, y, w - 1, 35, [ice, fog, warm][n]) +
                    t(
                      x + w / 2,
                      y + 23,
                      (j ? ['z', 'z', '< x'] : ['y', 'x', 'x'])[n],
                      [blue, teal, brick][n],
                      15
                    )
                  )
                })
                .join('')
            )
          }) +
          dash(251, 43, 251, 148, brick) +
          t(180, 169, 'y + 2x = 2z + c₂(C)', ink) +
          caption(180, 195, 'c₂(C) < x，所以 2z > x + y', pine)
        )
      const b = smooth([
        [44, 0, 1.07],
        [115, 42, 0.45],
        [200, 67, 0.19],
        [292, 78, 0.07],
      ])
      const c = smooth([
        [44, 0, 2.45],
        [91, 43, 0.13],
        [115, 42, -0.083],
        [200, 37, -0.054],
        [292, 31, -0.04],
      ])
      const Y = (x) => 164 - x * 0.79
      return (
        axis(44, 164, 329, 15, 't', 'c') +
        trace((u) => 171 - b(u) - c(u), 44, 292, Y, blue) +
        trace(b, 44, 292, Y, teal) +
        trace(c, 44, 292, Y, brick, '6 3') +
        rep(
          2,
          (j) => dash(115 + 85 * j, Y(j ? 67 : 87), 115 + 85 * j, 164) + t(115 + 85 * j, 182, j ? 't₂' : 't₁')
        ) +
        probeDot(115, Y(87), blue) +
        probeDot(115, Y(42), teal) +
        probeDot(200, Y(67), ink) +
        label(113, 83, 'y', blue) +
        label(108, 154, 'x', teal) +
        label(197, 94, 'z', ink) +
        (!i
          ? t(144, 23, '能量', edge, 13) +
            arrow(167, 76, 167, 14, edge, 1.4, 6) +
            p('M184 57H198 C215 57 220 19 238 19 S259 71 282 71 H302', teal, 2.1) +
            p('M184 57H198 C215 57 218 34 238 34 S261 46 282 46H302', rust, 2.1, 'none', '4 3') +
            t(181, 50, 'A', blue, 13) +
            t(315, 76, 'B', teal, 13) +
            t(315, 51, 'C', brick, 13)
          : t(308, 100, 'B', teal) +
            t(308, 122, 'A', blue) +
            t(308, 144, 'C', brick) +
            dash(115, Y(42), 250, Y(42), brick) +
            probeDot(200, Y(37), brick) +
            label(188, 156, '低于 x', brick, 13)) +
        t(180, 207, i ? 'B 路径活化能较高，B 起初生成较慢' : '比较 2z 和 x + y', pine, 13)
      )
    },
    [
      [
        '先把浓度曲线认全',
        '从 A 到 C 的活化能更小，起初 C 增长更快。$t_1$ 时 B、C 浓度同为 $x$，A 为 $y$。$t_2$ 时 A、B 同为 $z$，C 已从峰值回落，低于 $x$。',
      ],
      [
        '列总量，再消去一项',
        '三种物质互为同分异构体，恒容下总浓度不变。令后一时刻 C 的浓度为 $w$，得 $2z=x+y+(x-w)$。因 $w<x$，所以 $2z>x+y$。色带仅示意各项的大小关系。',
      ],
    ],
    219
  )

  examFigure(
    'C2026-广西-13',
    '平行连续反应的浓度图和 500 min 时三种产物的浓度',
    (i) => {
      if (i === 2)
        return (
          t(180, 22, '比较同一个反应的正、逆速率') +
          rep(2, (j) => {
            const y = 68 + j * 62
            return (
              t(29, y + 5, j ? 'Ⅱ' : 'Ⅰ', edge) +
              t(95, y + 5, j ? 'A + C' : 'A + B') +
              process(132, 227, y, '', true) +
              t(265, y + 5, j ? 'E + D' : 'C + D') +
              t(180, y - 12, '正反应', pine, 13) +
              t(180, y + 25, '逆反应', gray, 13)
            )
          }) +
          tag(180, 188, '达到平衡时，两行各自满足正逆速率相等', pine, 14, 325, fog)
        )
      if (i === 1)
        return (
          t(180, 24, '只跟踪 500 min 内生成的 D') +
          t(20, 68, 'Ⅰ', ink, 14, 'start') +
          t(74, 68, 'A + B') +
          process(114, 169, 63, '') +
          t(206, 68, 'C + D', pine) +
          t(20, 116, 'Ⅱ', ink, 14, 'start') +
          t(74, 116, 'A + C') +
          process(114, 169, 111, '') +
          t(206, 116, 'E + D', brick) +
          r(253, 47, 72, 33, fog) +
          r(253, 93, 72, 33, warm) +
          t(289, 68, '0.039', teal) +
          t(289, 115, '0.007', brick) +
          t(180, 156, '0.046 − 0.007 = 0.039 mol/L') +
          t(180, 187, '再除以 500 min，得到 B 的平均消耗速率', pine, 13)
        )
      const c = smooth([
        [0, 0, 0.00025],
        [330, 0.034],
        [500, 0.032, -0.000013],
        [1100, 0.029],
        [1500, 0.029],
      ])
      const e = smooth([
        [0, 0],
        [190, 0.0037, 0.000018],
        [500, 0.007, 0.0000065],
        [1100, 0.00865],
        [1500, 0.00868],
      ])
      const X = (q) => 52 + q * 0.17,
        Y = (v) => 151 - v * 2240
      return (
        t(180, 21, 'A + B ⇌ C + D　　A + C ⇌ E + D') +
        axis(52, 151, 311, 36, '', 'c') +
        t(44, 156, '0', gray, 13, 'end') +
        t(312, 173, 't/min', gray, 13) +
        dash(137, 151, 137, 39) +
        t(137, 171, '500') +
        [(x) => c(x) + 2 * e(x), c, e]
          .map((fn, j) => {
            let shade = [teal, blue, rust][j]
            return (
              curve((q) => [X(q), Y(fn(q))], 0, 1500, shade, 2.45, 120, ['none', '6 3', '4 3'][j]) +
              dot(137, Y(fn(500)), 3.9, shade) +
              t(21, Y(fn(500)) + 5, ['0.046', '0.032', '0.007'][j], edge, 13) +
              dash(52, Y(fn(500)), 137, Y(fn(500)), gray, 1.2, '2 3') +
              t(327, Y(fn(1500)) + 5, ['D', 'C', 'E'][j], shade)
            )
          })
          .join('') +
        label(X(330), Y(0.034) - 9, 'a', blue) +
        t(180, 196, '浓度单位为 mol/L', gray)
      )
    },
    [
      [
        '由共同产物拆支路',
        '500 min 时，E 只由反应Ⅱ生成，故反应Ⅱ净生成的 D 也是 $0.007\\,\\mathrm{mol/L}$。用总量减掉这份，反应Ⅰ的贡献就是 B 的消耗量，平均速率为 $7.8\\times10^{-5}\\,\\mathrm{mol/(L\\cdot min)}$。',
      ],
      [
        '净速率和正速率不同',
        'a 点附近 C 达到峰值，只说明反应Ⅰ净生成 C 和反应Ⅱ净消耗 C 的速率相等。两个逆反应也可能在进行，不能把两个净速率直接换成正反应速率。',
      ],
    ],
    210
  )
  // A consecutive first-order profile. Each ordinate is a fraction of the
  // initial concentration. The coefficients only interpolate the shape.
  function sequential(x, w, y, h, fast, view) {
    const u = fast ? 2.85 : 0.38,
      v = fast ? 0.47 : 0.22
    const m = (q) => Math.exp(-u * q),
      n = (q) => (u * (Math.exp(-u * q) - Math.exp(-v * q))) / (v - u),
      X = (q) => x + (w * q) / 6,
      Y = (q) => y - h * q
    const peak = Math.log(u / v) / (u - v)
    const curves = [m, n, (q) => 1 - m(q) - n(q)]
    return (
      axis(x, y, x + w + 8, y - h - 9, 't', '') +
      curves
        .map((fn, j) => {
          const q = (fast ? [0.29, 2, 4.9] : [1.35, 3.3, 4.15])[j],
            xx = X(q),
            yy = Y(fn(q))
          return (
            curve(
              (t) => [X(t), Y(fn(t))],
              0,
              6,
              [blue, rust, teal][j],
              2.4,
              100,
              ['none', 'none', '5 3'][j]
            ) +
            label(
              xx + (fast && j === 0 ? 9 : fast && j === 1 ? -9 : 0),
              yy + (!fast && j === 2 ? 19 : fast && j === 1 ? 24 : -8),
              'MNQ'[j],
              [blue, brick, pine][j],
              13
            )
          )
        })
        .join('') +
      (view
        ? l(X(peak) - 29, Y(n(peak)), X(peak) + 29, Y(n(peak)), rust, 2, '4 2') +
          probeDot(X(peak), Y(n(peak))) +
          dash(X(peak), Y(n(peak)) + 6, X(peak), y, gray)
        : t(x - 6, y - h + 3, 'c₀', gray, 13, 'end'))
    )
  }
  examFigure(
    'C2026-河南-13',
    '两种温度下 M、N、Q 的连续反应浓度曲线',
    (i) => {
      if (!i)
        return (
          t(180, 23, 'M → N → Q') +
          sequential(32, 117, 157, 104, false, false) +
          sequential(207, 117, 157, 104, true, false) +
          t(93, 184, 'T₁') +
          t(270, 184, 'T₂')
        )
      if (i === 1)
        return (
          t(180, 24, '在 N 的峰顶画一条水平切线') +
          sequential(45, 248, 162, 110, false, true) +
          label(86, 156, '积累', brick) +
          label(261, 88, '减少', brick) +
          t(180, 189, '峰顶处浓度的瞬时变化率为 0', pine)
        )
      return (
        t(180, 25, '只看中间产物 N 的去向') +
        ball(52, 88, 15, 'azure') +
        ball(180, 88, 15, 'clay') +
        ball(308, 88, 15, 'jade') +
        t(52, 128, 'M', blue) +
        t(180, 128, 'N', brick) +
        t(308, 128, 'Q', teal) +
        process(75, 157, 88, '生成 N', false, blue) +
        process(203, 285, 88, '消耗 N', false, teal) +
        t(180, 161, '变化率 = 生成速率 − 消耗速率') +
        t(180, 189, '峰顶处两者相等，各自仍大于 0', pine)
      )
    },
    [
      [
        '读峰顶切线',
        'N 的浓度先升后降。在上升段，N 的生成比消耗快，在下降段，消耗比生成快。峰顶的切线水平，N 的浓度在该瞬间变化率为零。',
      ],
      [
        '写出中间物收支',
        '两步反应中 N 的系数都是 1。令 $\\mathrm{d}c(\\ce{N})/\\mathrm{d}t=v_1-v_2=0$，得到 $v_1=v_2$。这里是中间产物浓度最大，两步反应都还在进行。',
      ],
    ],
    204
  )
  examFigure(
    'C2026-海南-13',
    '乙酸在抽空的恒容容器中裂解时三条分压曲线',
    (i) => {
      const X = (v) => 48 + 760 * v,
        Y = (v) => 153 - 1.18 * v
      const acid = smooth([
        [0, 100, -810],
        [0.1, 44, -350],
        [0.2, 19, -158],
        [0.28, 10, -78],
        [0.3, 8.5, -65],
        [0.34, 6, -53],
      ])
      const rapid = smooth([
        [0, 0, 450],
        [0.1, 31, 202],
        [0.2, 45, 86],
        [0.28, 50, 38],
        [0.3, 51, 39],
        [0.34, 52, 20],
      ])
      const at = i === 2 ? 0.3 : 0.28
      return (
        grid(48, 35, 258.4, 118, 15.2, 11.8) +
        axis(48, 153, 322, 18, 't/s', '') +
        t(47, 19, 'p/kPa', ink, 13) +
        rep(3, (j) => t(30, Y(j * 50) + 4, String(j * 50), edge, 13)) +
        rep(3, (j) => t(X((j + 1) * 0.1), 171, ['0.10', '0.20', '0.30'][j], gray, 13)) +
        [rapid, (v) => 100 - acid(v) - rapid(v), acid]
          .map((fn, j) => {
            const c = [teal, blue, rust][j],
              t0 = 0.34
            return (
              curve((t) => [X(t), Y(fn(t))], 0, t0, c, 2.4, 120, ['none', '7 3', 'none'][j]) +
              label(320, Y(fn(t0)) + [-4, 7, 0][j], ['①', '②', '③'][j], c, 13)
            )
          })
          .join('') +
        (!i
          ? t(180, 199, '乙烯酮的生成速率大于甲烷', pine)
          : i === 1
            ? dash(X(at), 39, X(at), 153, brick) +
              probeDot(X(at), Y(10), brick) +
              label(227, 136, '约 10', brick, 13) +
              t(180, 199, '0.28 s 时总压约为 100 + 90 = 190 kPa', pine)
            : dash(X(at), Y(51), X(at), 153, teal) +
              dash(48, Y(51), X(at), Y(51), teal) +
              probeDot(X(at), Y(51), teal) +
              label(248, 70, '约 51', pine) +
              t(180, 199, '51 kPa ÷ 0.30 s ≈ 170 kPa/s', pine))
      )
    },
    [
      [
        '利用气体总量变化',
        '两条支路均为一份乙酸生成两份气体，温度、体积不变。0.28 s 时乙酸分压由 100 降至约 10 kPa，净增的气体对应 90 kPa，总压约 190 kPa。',
      ],
      [
        '找增长更快的曲线',
        '乙烯酮只在快支路生成，对应曲线①。前 0.30 s 内它的分压从 0 增至约 51 kPa，除以 0.30 s，平均生成速率约为 $1.7\\times10^2\\,\\mathrm{kPa/s}$。',
      ],
    ],
    215
  )
  examFigure(
    'C2026-湖北-11',
    '金基催化剂表面的含氮、含氧中间体及物流',
    (i) => {
      const block = (x, y, n) =>
        rep(3, (j) =>
          rep(n, (k) => ball(x + (j % 2) * 7 + k * 14, y + j * 12, 7, j || k === n - 1 ? 'slate' : 'ochre'))
        )
      const sample = (a, b, s, c = ink) => label(a, b, s, c)
      if (!i)
        return (
          block(102, 112, 12) +
          t(180, 172, 'Au / α-MoC', ink) +
          sample(44, 31, 'N₂ + H₂O', blue) +
          sample(309, 31, 'NH₃', teal) +
          sample(44, 132, 'CO₂', teal) +
          sample(315, 132, 'CO', blue) +
          arrow(69, 39, 115, 73, blue, 2) +
          arrow(224, 73, 286, 38, teal, 2) +
          arrow(287, 123, 256, 95, blue, 2) +
          arrow(112, 97, 68, 124, teal, 2) +
          t(180, 86, 'OH*   N₂*   CO*', ink) +
          t(180, 202, '* 表示吸附在催化剂表面', gray, 13)
        )
      if (i === 1)
        return (
          t(180, 24, '只清点进入和离开体系的物质') +
          rep(3, (j) => {
            const y = 62 + 44 * j
            return (
              t(62, y, ['N₂', '3H₂O', '3CO'][j], blue) +
              process(100, 234, y - 4, ['2 个 N', '6 个 H', '3 个 C'][j]) +
              t(288, y, ['2NH₃', '2NH₃', '3CO₂'][j], teal)
            )
          }) +
          t(180, 194, '氮和氢都进入同一份氨', pine)
        )
      const grain = (x, y, right) =>
        rep(4, (j) =>
          rep(3, (k) => ball(x + 17 * k, y + 17 * j, 8, k === (right ? 0 : 2) ? 'ochre' : 'slate'))
        )
      return (
        grain(37, 69, false) +
        grain(88, 69, true) +
        grain(191, 69, false) +
        grain(294, 69, true) +
        rep(
          4,
          (n) =>
            arrow(261, 68 + 17 * n, 238, 68 + 17 * n, teal, 1.9, 6) +
            arrow(262, 68 + 17 * n, 282, 68 + 17 * n, teal, 1.9, 6)
        ) +
        t(83, 31, '整块催化剂') +
        t(263, 31, '增加接触面') +
        arrow(142, 92, 171, 92, teal, 2.4) +
        t(180, 177, '可接触的位点增加，达到平衡更快', pine) +
        t(180, 203, '同温下平衡常数不变', ink)
      )
    },
    [
      [
        '消去表面中间体',
        '吸附态中间体在反应过程中生成又消耗，不写入总反应。由氮、氢、碳、氧守恒，得 $\\ce{N2 + 3H2O + 3CO -> 2NH3 + 3CO2}$。',
      ],
      [
        '分清快慢和限度',
        '相同质量的催化剂分散后，可接触的活性位点通常增多，能加快反应。在温度、投料等条件相同时，催化剂不改变平衡产率，原卷 B 错误。',
      ],
    ],
    217
  )
  examFigure(
    'C2026-甘肃-5',
    '固体硅和气态氯甲烷制备有机硅的反应比例',
    (i) => {
      if (!i)
        return (
          tag(180, 24, '硅与氯甲烷反应', edge, 14, 144, ice) +
          t(180, 59, 'Si(s) + 2CH₃Cl(g) ⇌ (CH₃)₂SiCl₂(g)', ink) +
          t(63, 113, 'Si(s)') +
          t(180, 113, 'CH₃Cl(g)') +
          t(300, 113, '产物(g)') +
          ball(63, 147, 12, 'slate') +
          rep(2, (n) => ball(165 + n * 29, 147, 11, 'jade')) +
          ball(301, 147, 14, 'ochre') +
          t(180, 189, '观察哪两个方向的速率？', pine)
        )
      return (
        t(180, 28, i === 1 ? '两种物质都按正向计' : '比较方向相反的两步') +
        rep(2, (n) => ball(50 + 32 * n, 97, 13, 'jade')) +
        ball(279, 97, 16, 'ochre') +
        arrow(107, 84, 245, 84, teal, 2.4) +
        t(175, 73, '正向', pine, 13) +
        (i === 2 ? arrow(245, 110, 107, 110, rust, 2.4) + t(175, 131, '逆向', brick, 13) : '') +
        t(73, 149, '2 份 CH₃Cl', ink) +
        t(280, 149, '1 份产物', ink) +
        t(
          180,
          189,
          i === 1 ? '正向速率之比始终为 2 ∶ 1' : '正向消耗 CH₃Cl 和逆向消耗产物之比为 2 ∶ 1',
          pine,
          13
        )
      )
    },
    [
      [
        '先标方向',
        'CH₃Cl 的正向消耗速率与产物的正向生成速率之比，始终等于化学计量数之比 $2:1$。只用正向速率就能满足这个比例，不能据此证明已平衡。',
      ],
      [
        '再判断正逆抵消',
        '用 CH₃Cl 的正向消耗速率除以 2，若恰等于产物的逆向消耗速率，就能判断平衡。恒温恒容时充入惰性气体，参与反应的各气体浓度不变。',
      ],
    ],
    204
  )
})()
