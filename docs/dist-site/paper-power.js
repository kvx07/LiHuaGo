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
              t(246 + n * 52, 126, n ? '41' : '12', teal, 13) +
              t(246 + n * 52, 147, n ? 'Nb' : 'Mg', ink, 15)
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
        t(47, 162, '0', gray, 13, 'end') +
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

const rawCopper=['#592f28','#8b402f','#b35231','#df7647','#ffa06a','#ffe0b0']
  const silverMetal=['#294552','#607782','#a8bbbe','#d9dfde','#f2fbf8','#ffffff']
  function meterHead(x,y,value,color=teal){
    return crisp(chip(x-35,y-17,70,34,ink,4)+chip(x-33,y-15,66,29,edge,3)+r(x-29,y-11,58,21,white)+r(x-26,y-9,52,17,fog)+r(x-19,y+15,7,4,ink)+r(x+12,y+15,7,4,ink))+t(x,y+5,value,color,14)
  }
  function phAssembly(x,val){
    return beaker(x-55,81,110,77,.8,'water','',false)+
      crisp(r(x+6,54,20,82,glass)+r(x+8,56,16,77,clear)+r(x+9,72,14,60,'#a5d7e5')+r(x+12,128,8,10,gray)+r(x+11,129,10,2,light))+lamina(x+16,51,115,silverMetal,8)+
      crisp(r(x-31,56,24,73,glass)+r(x-29,58,20,71,white)+r(x-27,78,16,55,peach)+r(x-21,43,5,72,ink)+r(x-19,52,2,58,light)+r(x-27,92,2,24,sun)+
        r(x+15,43,3,14,ink))+
      o(x-19,130,16,'#fef7de',glass,2)+o(x-19,130,13,peach,orange,1.3)+
      crisp(r(x-26,117,15,5,peach)+r(x-21,107,5,18,ink)+r(x-19,107,2,17,light)+r(x-29,126,3,6,white))+
      meterHead(x,29,val)
  }
  examFigure('C2022-浙江（1月）-21','pH 计的玻璃薄膜球、内液与另一支参比电极',i=>{
    if(!i)return phAssembly(103,'E / V')+
      p('M124 69H186V52H214',edge,1.4)+t(275,56,'Ag–AgCl 电极',edge)+
      p('M76 89H49V33H24',edge,1.4)+t(25,25,'内液',edge,13)+
      p('M92 145L105 162H188V129H206',edge,1.5)+t(266,133,'玻璃薄膜球',pine)+
      t(268,94,'外侧为待测液')+
      tag(180,189,'pH = (E − 常数) / 0.059',blue,15,239,ice)
    if(i===1)return split(180,13,149)+phAssembly(89,'E₁')+phAssembly(270,'E₂')+
      t(89,185,'标准液 · pH₁ 已知',pine)+t(270,185,'待测液 · pH₂ 待求',brick)
    return t(180,24,'同一温度，同一支电极')+
      axis(53,156,299,45,'pH','E')+
      l(65,149,280,43,teal,2.7)+
      dash(108,128,108,156)+dash(248,59,248,156)+
      arrow(109,128,247,128,blue,2.2)+arrow(248,128,248,59,rust,2.2)+
      probeDot(108,128,teal)+probeDot(248,59,rust)+
      label(177,119,'ΔpH',blue)+label(282,98,'ΔE',brick)+
      label(84,106,'标准液',pine)+label(205,52,'待测液',brick)+
      t(180,187,'pH₂ − pH₁ = (E₂ − E₁) / 0.059',ink,15)
  },[['用同一套电极测两次','固定温度，先测已知 pH 的标准液，按相同条件再测待测液。把题给关系改写为 $E=0.059\\,\\mathrm{pH}+b$，两次测量的常数 $b$ 相同。'],['两式相减','待测值减标准值，常数恰好抵消。图示 $E_2>E_1$ 的情形。若 $E$ 每增大 $0.059\\,\\mathrm V$，pH 就增大 1。若电动势更小，差值要带负号。']],207)
  function seaModule(turn) {
    const wall=crisp(r(27,56,306,101,ink)+r(31,60,124,93,light)+r(148,60,7,93,gray)+rep(14,n=>r(37+(n%5)*20,67+18*Math.floor(n/5),12,2,rim))+
      r(177,60,129,93,white)+r(177,74,129,79,'#b8e9ed')+
      rep(8,k=>r(177+k*16,72+2*(k%2),16,2,sea)))
    return loadWire(57,302,62,turn?1:0,'用电器',27)+wall+strip(33,58,20,97,'slate')+
      strip(302,58,27,97,'slate')+separator(161,57,156,'sand')+separator(175,57,156)+t(28,45,'M')+t(331,45,'N')+
      (turn?pole(77,76,false)+pole(282,77,true)+
        t(96,104,'Li → Li⁺ + e⁻',ink,13)+
        arrow(124,126,216,126,teal,2.5)+label(231,131,'Li⁺',pine)+
        droplet(256,98,'#5aafd1',1.2)+arrow(239,96,191,96,blue,2,7,'4 3')+l(185,88,185,104,brick,3)+
        t(180,185,'允许 Li⁺ 通过，隔开水与金属锂',pine)
      :t(95,111,'金属锂',ink,15)+t(240,111,'海水',blue,15)+
        p('M161 156v12H98',edge,1.4)+p('M175 156v12h47',edge,1.4)+t(72,173,'隔膜')+t(265,173,'玻璃陶瓷')+t(180,202,'外电路、隔离层、海水各起什么作用？',pine,13))
  }
  examFigure('C2022-湖南-8','锂海水电池中的 M、N 两端和隔膜、玻璃陶瓷层',i=>{
    if(i<2)return seaModule(i)
    return t(180,23,'水和溶解氧都可能在正极得电子')+split(180,35,129)+
      hWater(88,56)+fuelAtoms(271,65,'O')+
      t(89,100,'2H₂O',blue)+t(270,100,'O₂ + 2H₂O',brick)+
      rep(2,j=>arrow(88+j*182,108,88+j*182,143,teal,2.6)+t(113+182*j,130,j?'+4e⁻':'+2e⁻',pine,13))+
      t(89,166,'H₂ + 2OH⁻',ink,15)+t(270,166,'4OH⁻',ink,15)+
      tag(180,200,'海水可提供多种反应物',pine,14,225,fog)
  },[['先确定负极','M 侧锂失电子，外电路的电子由 M 流向 N。隔离层既要让锂离子迁移，又要防止海水直接接触金属锂。'],['检查“只发生”','水可以得到电子生成氢气。海水中若有溶解氧，还可能有 $\\ce{O2 + 2H2O + 4e- -> 4OH-}$。找到一种可能的反应，就足以排除“只放出氢气”。']],218)
  function copperCoupon(x,y,state,w=68,h=43){
    const coat=state===1?silverMetal:state===2?'ochre':rawCopper
    return strip(x-w/2,y-h/2,w,h,coat)+rep(4,n=>r(x-w/2+10+n*10,y+h/2-8,6,2,pal(coat)[2]))
  }
  function zincBath(x,contact){
    return beaker(x-60,62,120,91,.73,'acid','',false)+
      (contact?rep(10,j=>ball(x-48+10*j,143-4*(j%2),6,'slate')):'')+
      strip(x+12,47,16,contact?89:80,rawCopper)+
      (contact?strip(x+11,88,18,46,silverMetal):'')+
      label(x-15,111,'锌配离子',edge,13)
  }
  examFigure('C2023-天津-15','铜片接触剩余锌粉，出现银白色金属后再变黄',i=>{
    if(!i)return zincBath(78,true)+label(69,34,'铜片接触锌粉')+
      arrow(148,104,186,104,edge,2.1)+
      copperCoupon(244,47,1)+t(310,51,'银白')+
      arrow(244,78,244,124,edge,2.1)+label(286,106,'受热',brick)+
      copperCoupon(244,154,2)+t(310,158,'黄色')+
      t(180,199,'表面金属从哪里来？过滤后还能出现吗？',pine,13)
    if(i===1)return t(180,23,'铜片与锌粉直接接触')+
      strip(41,115,123,33,'slate')+strip(164,115,156,33,rawCopper)+
      rep(7,j=>ball(181+j*20,107,9,silverMetal))+
      label(100,138,'锌粉',ink)+label(257,138,'铜片',ink)+
      arrow(86,102,86,67,teal,2.4)+t(85,56,'[Zn(OH)₄]²⁻',pine)+
      arrow(250,66,250,95,rust,2.4)+t(251,56,'[Zn(OH)₄]²⁻',brick)+
      p('M88 150v19H253v-19',ink,1.7)+arrow(136,169,219,169,rust,2.5)+label(180,191,'电子经接触处移向铜片',brick)
    return split(180,12,150)+t(89,29,'保留锌粉')+t(272,29,'过滤除去锌粉')+
      zincBath(89,true)+zincBath(270,false)+t(89,178,'得到电子 · 析锌',pine)+
      t(270,178,'失去电子来源',brick)+caption(180,204,'银白层是锌，黄色表层是铜锌合金',edge)
  },[['找准电子来源','锌在负极失电子，生成 $\\ce{[Zn(OH)4]^2-}$。铜片表面可发生 $\\ce{[Zn(OH)4]^2- + 2e- -> Zn + 4OH-}$，水也能得电子析出氢气。'],['用过滤作对照','银白色镀锌层和铜在受热时形成黄色的黄铜。过滤后的清液仍含锌的配离子，但没有锌粉供电子，铜也不能把锌置换出来。']],220)

function chamberPair({left='slate',right='slate',fillL='water',fillR=fillL,dir=0,reader='lamp',height=159,labels=['',''],sep='jade',pad=47,sw=17}={}){
    const a=pad,b=360-pad
    return loadWire(a,b,63,dir,reader,29)+
      beaker(a-19,65,199-a,height-65,.81,fillL,'',false)+
      beaker(180,65,199-a,height-65,.81,fillR,'',false)+separator(180,58,height,sep)+
      lamina(a,55,height-12,left,sw)+lamina(b,55,height-12,right,sw)+
      (labels[0]?label(a+36,52,labels[0],edge,13):'')+
      (labels[1]?label(b-36,52,labels[1],edge,13):'')
  }
  function ionPair(x,y,name,col=teal){
    return o(x,y,16,col===blue?ice:col===brick?warm:fog,col,1.4)+t(x,y+5,name,col,13)
  }
  function atomBadge(x,y,name,c='slate',large=false){
    return ball(x,y,large?20:17,c)+label(x,y+5,name,ink,14)
  }
  examFigure('C2023-山东-11','两室同加硫酸铜溶液，甲室另加氨水，隔膜分开两极',i=>{
    if(!i)return chamberPair({left:rawCopper,right:rawCopper,fillL:'#b7e6f8',reader:'A'})+
      arrow(104,54,104,96,teal,2.5)+t(137,61,'NH₃',pine)+label(75,47,'Cu',edge,13)+label(285,47,'Cu',edge,13)+
      rep(2,j=>t(115+j*130,129,'CuSO₄',blue)+t(114+j*130,182,j?'乙室':'甲室'))+
      t(180,208,'两室起始时的电镀液相同',edge)
    if(i===1)return chamberPair({left:rawCopper,right:rawCopper,fillL:'#96bbea',fillR:'#b7e6f8',reader:'A',dir:1})+
      pole(22,49,false)+pole(338,49,true)+t(103,56,'失电子',pine)+t(256,56,'得电子',brick)+
      arrow(61,112,86,112,teal,2.4)+label(129,117,'[Cu(NH₃)₄]²⁺',ink,13)+
      ionPair(232,114,'Cu²⁺',blue)+arrow(251,114,297,114,teal,2)+rep(5,j=>ball(298,94+j*11,5,rawCopper))+
      t(107,183,'甲 · 铜溶解',pine)+t(254,183,'乙 · 铜析出',brick)+
      t(180,209,'Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺')
    return t(180,22,'乙室也进入氨时')+
      separator(180,57,164)+
      rep(2,j=>beaker(29+j*160,57,143,108,.73,j?'#bfdcf5':'#9cbcf5','',false))+
      rep(4,j=>ball(119+35*j,45,7,'jade'))+
      arrow(116,68,251,68,pine,2.2,8,'5 4')+label(71,53,'NH₃',pine)+
      label(101,116,'甲 · 先配位',ink)+label(263,111,'乙 · 也配位',ink)+
      label(260,138,'游离 Cu²⁺ 减少',blue,13)+
      caption(180,195,'两侧游离 Cu²⁺ 的浓度差缩小，电动势改变',pine)
  },[['两边的铜为什么行为不同','氨与铜离子形成配离子，甲室游离铜离子浓度下降，铜更容易失电子。甲为负极，乙侧铜离子得电子析出铜。把两极反应相加消去等量的铜。'],['把氨的扩散算进去','总反应为 $\\ce{Cu^2+ + 4NH3 -> [Cu(NH3)4]^2+}$。氨若扩散到乙室，也会与铜离子配位，改变两极间的电动势。图中每个绿色小球表示一个氨分子。']],224)
  function carbonGrains(y,w=301,x=30){
    return crisp(r(x,y,w,37,ink)+rep(Math.floor((w-3)/10),n=>rep(3,k=>{
      const u=x+3+10*n,v=y+3+10*k
      return r(u,v,8,8,[edge,gray,'#35626c','#0c2a37'][(7*n+k*5)%4])+r(u+1,v+1,3,2,(n+3*k)%5?edge:light)
    })))
  }
  function carbonContacts(reveal){
    return chip(29,18,302,123,'#dfefed')+
      rep(10,j=>r(31+30*j,17+(j%2)*2,30,2,shade))+
      t(180,43,'酸性溶液',edge)+
      ball(87,138,36,'slate')+ball(274,135,44,silverMetal)+
      label(87,127,'Pt',ink,15)+label(274,120,'Ag',ink,15)+
      carbonGrains(140)+
      fuelAtoms(87,52,'O')+arrow(87,72,87,97,blue,2.2)+label(55,70,'O₂',blue)+
      ionPair(272,47,'Cl⁻',blue)+arrow(272,66,272,87,blue,2.2)+
      (reveal?
        arrow(252,158,104,158,sun,3,10)+t(176,135,'电子',brick)+
        rep(6,j=>ball(241+13*j,98-7*Math.sin(j*Math.PI/5),6,['#77857b','#acb5a0','#b8c6b0','#e6eada','#fffff0','#fffffe']))+
        label(311,80,'AgCl',edge,13)+
        t(181,199,'Ag + Cl⁻ → AgCl + e⁻',brick,15)
      :t(180,200,'两种金属共用一层活性炭',pine))
  }
  examFigure('C2023-广东-6','负载铂和银的活性炭表面，氧气和氯离子的来向',i=>{
    if(i<2)return carbonContacts(i)
    return t(180,26,'用电子数把两极联系起来')+
      fuelAtoms(53,92,'O')+t(53,141,'1 个 O₂',blue)+
      rep(4,j=>ionPair(297,54+j*34,'Cl⁻',blue)+arrow(276,54+j*34,221,54+j*34,rust,2.1)+t(246,47+j*34,'e⁻',brick,13))+
      p('M210 53h-8v104h8',edge,1.6)+arrow(199,104,90,104,rust,2.6)+
      label(147,93,'共 4e⁻',brick)+
      t(180,188,'11.2 L O₂（标况）最多除去 2 mol Cl⁻',pine,14)
  },[['从沉淀判断电子流向','银与氯离子结合形成氯化银，Ag 从 0 价升为 +1 价。电子从 Ag 出发，经活性炭流向 Pt。'],['氧气在酸性条件下得电子','Pt 上发生 $\\ce{O2 + 4H+ + 4e- -> 2H2O}$。每消耗 1 mol 氧气，就要有 4 mol 银失电子，最多能除去 4 mol 氯离子。标况下 11.2 L 氧气对应 0.50 mol。']],215)
  examFigure('C2024-江西-11','处理甲醛和硝酸盐的双室电池，电子从 CuAg 移向 CuRu',i=>{
    if(!i)return chamberPair({dir:1,left:rawCopper,right:'slate',labels:['CuAg','CuRu'],fillL:'acid',height:170})+
      t(180,56,'质子交换膜',edge,13)+
      label(114,105,'HCOO⁻、H₂',pine,13)+label(114,154,'HCHO',blue)+
      p('M90 141Q58 125 90 112',edge,1.6)+arrow(77,120,94,110,edge,1.75,6)+
      label(236,105,'NH₃',pine)+label(236,154,'NO₃⁻',blue)+
      p('M257 141Q287 125 257 112',edge,1.6)+arrow(271,120,254,110,edge,1.75,6)+
      caption(180,198,'两室电解质均为 KOH 溶液',pine)
    if(i===1)return t(180,23,'电子到达 CuRu 极，含氮粒子被还原')+
      atomBadge(60,86,'N','azure',true)+atomBadge(298,86,'N','azure',true)+
      t(60,55,'NO₃⁻',ink)+t(298,55,'NH₃',ink)+
      t(60,133,'+5',blue,18)+t(298,133,'−3',brick,18)+
      rep(8,j=>ball(112+19*j,89,7,'ochre'))+t(180,69,'得到 8 个电子',brick)+arrow(89,127,271,127,teal,2.6)+
      caption(180,177,'一个 N 的化合价降低 8',pine)
    return t(180,22,'碱性溶液 · 用 H₂O 和 OH⁻ 配平')+
      tag(180,58,'NO₃⁻ + 6H₂O + 8e⁻ → NH₃ + 9OH⁻',ink,15,324,ice)+rep(3,j=>{
        const row=96+j*32
        return t(99,row,['3 + 6','6 × 2','−1 − 8'][j],blue)+t(180,row,['氧','氢','电荷'][j],edge)+t(264,row,['9','3 + 9','−9'][j],brick)+
        l(132,row-5,156,row-5,light,1.5)+l(203,row-5,227,row-5,light,1.5)
      })+t(180,198,'两侧氧、氢原子数和总电荷都相等',pine)
  },[['按电子箭头定位','电子流入右侧 CuRu 极，硝酸根在这里被还原成氨。氮元素从 +5 价降到 −3 价，一份硝酸根需要 8 份电子。'],['先平电荷，再平原子','左边一个硝酸根加 8 个电子，电荷数为 −9。生成物一侧要补 9 个氢氧根。右边有 9 个氧原子，左边还缺 6 个氧，补 6 个水分子，再检查氢原子总数。']],215)

const graphiteTone=['#13242f','#223846','#2b4754','#425965','#7c99a3','#9bc8c9']
  function carbonU(mid,powered,gas=false){
    const path=`M${mid-37} 61V137Q${mid-37} 172 ${mid} 172Q${mid+37} 172 ${mid+37} 137V61`
    const liquid=path.replace(' 61V',' 89V').replace('137V61','137V89')
    return p(path,glass,33)+p(path,clear,29)+p(liquid,'#ace3eb',29)+p(liquid,ice,19)+
      p(`M${mid-37} 66V27H${mid+37}V66`,edge,2.3)+
      (powered?r(mid-6,12,12,28,ivory)+l(mid-6,12,mid-6,42,ink,3)+l(mid+6,19,mid+6,35,ink,4)+
        label(mid-23,22,'+',brick)+label(mid+24,22,'−',teal):
        o(mid,27,14,ivory,ink,2)+t(mid,33,'V',ink,16))+
      rep(2,j=>{
        const x=mid-37+74*j
        return strip(x-7,58,14,78,graphiteTone)+clamp(x,54)+
          t(x+(j?25:-25),56,powered?(j?'2':'1'):(j?'Ⅱ':'Ⅰ'),gas?(j?teal:brick):edge,14)+
          (gas?rep(j?6:3,k=>ball(x+(j?-1:1)*(k%2?10:-10),97+8*k,4,j?'jade':'clay')):'')
      })
  }
  examFigure('C2025-北京-14','两根石墨电极先接电源，再与新石墨进行替换比较',i=>{
    if(!i)return carbonU(84,true)+carbonU(274,false)+
      process(149,211,107,'替换')+
      t(84,209,'电解 Na₂SO₄ 溶液',ink,13)+t(274,209,'新溶液中测电压',ink,13)
    if(i===1)return carbonU(94,true,true)+
      tag(257,55,'石墨 1 · 阳极',brick,14,128,warm)+
      t(254,83,'生成并吸附 O₂',ink)+
      tag(257,149,'石墨 2 · 阴极',pine,14,128,fog)+
      t(254,177,'生成并吸附 H₂',ink)
    return t(180,24,'固定电极Ⅱ，比较实验 iii 和 iv')+
      t(56,52,'实验',edge)+t(150,52,'电极Ⅰ',edge)+t(254,52,'电极Ⅱ',edge)+t(318,52,'电压',edge)+
      chip(219,61,70,102,fog)+rep(2,j=>{
       const y=85+54*j
       return t(56,y+6,j?'iv':'iii')+
         strip(102,y-17,18,36,graphiteTone)+t(168,y+6,j?'石墨 1':'新石墨',j?brick:ink)+
         (j?rep(3,m=>ball(124,y-13+12*m,5,'clay')):'')+
         t(254,y+6,'石墨 2',pine)+t(318,y+6,j?'d':'c',brick,15)
      })+arrow(319,117,319,100,rust,2)+
      tag(180,198,'d > c · 换入的石墨 1 带来更多氧气',brick,14,305,warm)
  },[['先确定电极携带的气体','电解时石墨 1 接电源正极，水失电子产生氧气。石墨 2 接负极，水得电子产生氢气。石墨能吸附这些气体，断开电源后可组成燃料电池。'],['只比较发生替换的一侧','实验 iii 和 iv 的右侧都是石墨 2。左侧换回石墨 1，氧气供应更充分，电压由 $c$ 增至 $d$。把这个变化解释为石墨 1 吸附的氢气更多，和电解时的产物不符。']],226)
  function siteBar(x,y,count){
    return crisp(rep(count,n=>strip(x+n*20,y,19,13,'slate'))+r(x,y+13,count*20-1,5,ink))
  }
  examFigure('C2025-广东-16','质子交换膜两侧的燃料电极和表面催化循环',i=>{
    if(!i)return chamberPair({height:148,fillL:'acid',labels:['Ⅰ','Ⅱ']})+
      fuelAtoms(111,94,'O')+fuelAtoms(247,94,'H')+
      t(111,129,'O₂',brick)+t(247,129,'H₂',pine)+
      caption(180,171,'质子交换膜',edge)+
      t(180,201,'表面循环一次，各自转移几份电子？',pine)
    if(i===1)return split(180,10,162)+t(90,25,'Ⅰ · 氧气侧')+t(270,25,'Ⅱ · 氢气侧')+
       fuelAtoms(90,52,'O')+fuelAtoms(270,52,'H')+
       rep(2,j=>siteBar(51+180*j,70,4)+
         (j?arrow(270,92,270,124,rust,2.5):arrow(90,124,90,92,teal,2.5))+
         rep(j?2:4,k=>ball(60+180*j+(j?20:0)+20*k,138,8,'ochre'))+
         t(90+180*j,166,j?'每次给出 2e⁻':'每次接收 4e⁻',j?brick:pine))+
       t(180,202,'电子数相同，Ⅱ 循环次数为 Ⅰ 的两倍',ink)
    return loadWire(58,300,61,-1,'灯泡',27)+
      separator(160,59,174,'sand')+strip(44,57,27,105,graphiteTone)+strip(286,57,27,105,graphiteTone)+
      label(92,69,'Ⅰ',teal)+label(264,69,'Ⅱ',brick)+
      fuelAtoms(244,87,'H')+arrow(268,87,283,87,teal,2.4)+
      rep(2,j=>ionPair(234,121+j*33,'H⁺',brick)+arrow(212,121+j*33,111,121+j*33,rust,2.1))+
      label(160,84,'质子膜',edge,13)+
      caption(180,199,'氢气进入负极，等质量的氢以 H⁺ 迁出',pine)
  },[['按一次循环数电子','Ⅰ 侧每消耗一个氧分子，需要四个电子。Ⅱ 侧每消耗一个氢分子，给出两个电子。同一电路通过的电子数相同，不能推成两侧完成的循环次数相同。'],['只看负极室的质量收支','负极发生 $\\ce{H2 -> 2H+ + 2e-}$。按题设的理想稳态，进入负极的氢气转化为质子并穿膜迁出。忽略电子质量，负极室溶液质量保持不变。']],218)
  function nickelGrid(x,y,occupied){
    const k=25
    return rep(3,a=>l(x+a*k,y,x+a*k,y+2*k,teal,3.4)+l(x,y+a*k,x+2*k,y+a*k,teal,3.4))+
      rep(9,n=>ball(x+(n%3)*k,y+Math.floor(n/3)*k,6,n%2?'slate':'azure'))+
      (occupied?rep(4,n=>ball(x+(n%2+.5)*k,y+(Math.floor(n/2)+.5)*k,8,'ochre')):'')
  }
  examFigure('C2025-江西-9','锌极和铜基普鲁士蓝电极之间的电路与含镍水溶液',i=>{
    if(!i)return chamberPair({right:'azure',labels:['Zn','CuHCF'],height:157})+
      t(110,129,'Zn²⁺ 溶液',blue)+ionPair(244,115,'Ni²⁺',blue)+arrow(265,115,299,115,teal,2)+
      t(180,182,'重金属离子被右侧电极捕获')+
      t(180,206,'怎样让这个电极再次使用？',pine)
    if(i===1)return chamberPair({right:'azure',dir:1,fillR:'#c5e8ef',height:163})+
      pole(25,53,false)+pole(335,53,true)+
      t(113,106,'Zn → Zn²⁺',teal)+t(116,140,'产生阳离子',ink)+
      t(244,106,'Ni²⁺ 进入电极',blue,13)+t(245,140,'减少阳离子',ink)+
      arrow(257,178,107,178,teal,2.5)+caption(180,204,'阴离子经膜向左迁移，维持电中性',pine)
    return t(180,22,'CuHCF 电极的两种状态 · 局部示意')+
      nickelGrid(43,78,true)+nickelGrid(268,78,false)+
      process(115,248,77,'洗脱',false,teal)+
      ball(121,102,8,'ochre')+t(187,107,'Ni²⁺ 进入洗脱液',edge,13)+
      arrow(246,138,116,138,blue,2.4)+label(180,159,'再次捕获',blue)+
      caption(180,194,'原图不足以区分表面吸附和内部嵌入',edge)
  },[['用电荷变化判断膜','锌极失电子，左室增加正电荷。右室的镍离子被电极捕获，正电荷减少。两室为维持电中性，需要阴离子从右室向左迁移。'],['分清捕获和再生','黄色粒子代表被捕获的镍。洗脱时镍离子进入洗脱液，电极再生。仅凭示意图很难确定镍离子所处的具体位置。此版本对吸附状态有歧义，只研读循环原理。']],220)

const phosphateRow=(x,y,n,present=true)=>rep(n,k=>{
    const u=x+18*k
    return crisp(r(u,y,16,56,edge)+r(u+2,y+2,12,51,'#9fbec6')+r(u+3,y+3,5,47,ice))+
      rep(2,j=>ball(u+8,y+17+22*j,6,present?'ochre':'slate'))
  })
  examFigure('C2025-黑吉辽蒙-13','储氯电池两极材料与溶液的流向',i=>{
    if(i<2)return loadWire(61,299,68,i,'负载',26)+
      chip(46,73,269,84,ink)+r(54,75,249,80,'#d3f3f6')+
      strip(46,60,30,106,i?'clay':rawCopper)+strip(283,60,30,106,'slate')+
      label(43,50,'a',ink,14)+label(317,50,'b',ink,14)+
      (!i?arrow(118,56,118,100,teal,2.3)+arrow(242,100,242,56,teal,2.3)+t(179,120,'NaCl 溶液',blue)+
        t(62,190,'Cu₂O',brick)+t(267,190,'NaTi₂(PO₄)₃',edge)+
        t(180,215,'放电时，a、b 两极都增重',pine):
        pole(22,108,false)+pole(336,108,true)+
        ionPair(160,96,'Cl⁻',blue)+arrow(139,95,90,95,blue,2.2)+
        ionPair(195,132,'Na⁺',teal)+arrow(216,132,270,132,teal,2.2)+
        t(84,188,'a · Cu₂(OH)₃Cl',brick,13)+t(274,188,'b · Na₃Ti₂(PO₄)₃',pine,13)+
        caption(180,215,'两种离子都进入电极固相',edge))
    return t(180,26,'把 a 换成 Ag / AgCl 电极')+
      strip(41,58,33,105,silverMetal)+rep(5,j=>ball(78,70+19*j,9,'slate'))+
      ionPair(173,108,'Cl⁻',blue)+arrow(152,108,96,108,blue,2.2)+
      p('M58 58V44H302V95',ink,2.2)+arrow(222,44,271,44,rust,2.6)+label(248,63,'e⁻',brick)+
      t(303,115,'正极',edge)+
      t(58,185,'银',ink)+t(134,144,'生成 AgCl',blue)+
      tag(206,191,'Ag + Cl⁻ → AgCl + e⁻',pine,14,196,fog)
  },[['两极都增重，吸收了什么','a 侧铜从 +1 升至 +2 价，氯离子进入固体。b 侧放电时嵌入钠离子。两极分别吸收盐中的阴、阳离子，溶液得以脱盐。'],['另换材料，重写半反应','银被氧化时可与氯离子形成难溶的氯化银。替换后的负极仍能把氯离子固定在固相中，因而电池仍能储氯。']],231)
  function magCut(){
    return crisp(chip(43,23,117,139,ink,7)+r(47,27,109,131,light)+r(55,27,16,129,white)+r(65,27,6,129,gray)+
      r(74,33,69,121,ivory)+r(145,31,8,125,edge)+r(85,28,59,125,'#d4e9e2')+r(86,35,31,114,'#414650')+
      rep(7,j=>r(118+7*(j%3),40+16*j,8,4,shade))+
      rep(10,j=>r(93+7*(j%2),40+11*j,8,3,'#afb6b9'))+
      r(86,16,8,135,ink)+r(84,13,14,9,edge)+r(82,12,18,3,light)+
      r(140,31,4,125,'#f5c575')+rep(20,j=>r(141,35+j*6,3,3,'#875732')))+
      [148,142,128,105].map((x,j)=>dot(x,45+j*31,3,rust)+l(x+2,45+j*31,189,45+j*31,gray,1.4)+t(201,50+j*31,['镁合金','多孔纸','MgBr₂ 电解质','MnO₂'][j],ink,14,'start')).join('')
  }
  examFigure('C2026-江苏-8','镁锰干电池中从外到内的四层材料',i=>{
    if(!i)return magCut()+t(180,192,'Mg + 2MnO₂ + H₂O → Mn₂O₃ + Mg(OH)₂',ink,14)
    if(i===1)return t(180,24,'先找氧化数发生变化的元素')+
      rep(2,j=>{
        const y=67+69*j
        return atomBadge(47,y,j?'Mn':'Mg',j?'azure':'slate')+t(99,y+5,j?'+4':'0',ink,16)+
          process(126,225,y,j?'得到 1e⁻':'失去 2e⁻',false,j?teal:rust)+
          t(253,y+5,j?'+3':'+2',ink,16)+t(308,y+5,j?'正极':'负极',j?blue:brick)
      })+caption(180,195,'放电时 Br⁻ 向镁合金一侧迁移',pine)
    return t(180,25,'两份 MnO₂ 对应两份电子')+
      rep(2,j=>atomBadge(80,78+j*62,'Mn','azure')+t(119,83+62*j,'+4',blue)+
        ball(174,69+j*62,8,'ochre')+arrow(143,86+j*62,205,86+j*62,teal,2.2)+
        t(230,83+j*62,'+3',pine)+atomBadge(269,78+62*j,'Mn','jade'))+
      tag(180,195,'1 mol MnO₂ 对应 1 mol 电子',pine,14,269,fog)
  },[['确定内外电路的方向','Mg 在负极失电子，MnO₂ 中的 Mn 在正极得电子。Br⁻ 在电解质中向负极迁移，和通常运动到正极的阳离子方向相反。'],['不要再乘一次 2','在 $\\ce{Mn2O3}$ 中锰的化合价为 +3。每个 Mn 从 +4 降到 +3 只得到一个电子。反应式里两份二氧化锰共得到两份电子，所以 1 mol 二氧化锰只对应 1 mol 电子。']],212)
  function coinCore(i){
    const shell=crisp(chip(40,60,280,92,ink,9)+chip(45,63,270,83,white,6)+
      r(49,70,101,69,'#e4b77e')+
      rep(4,j=>rep(5,n=>r(55+n*18+4*(j%2),75+j*16,11,7,'#ba7045')))+
      r(165,66,49,79,ice)+r(215,70,92,69,light)+r(225,77,73,10,white)+
      r(285,56,32,11,ink)+r(289,58,24,4,gray)+r(208,56,28,12,'#795e3d')+r(208,147,25,8,'#795e3d'))+
      separator(156,62,145,'slate')+separator(211,62,145,'jade')
    return loadWire(66,296,63,i?-1:0,'负载',26)+shell+
      (i?pole(22,93,true)+pole(338,93,false)+
        ionPair(260,109,'Li⁺',teal)+arrow(234,109,117,109,teal,2.7)+
        t(101,179,'左侧正极',brick)+t(261,179,'右侧负极',pine)+
        caption(180,207,'电子走外电路，Li⁺ 从电池内部穿过',edge)
      :label(99,110,'Ag₂CrO₄')+label(265,110,'Li')+
        p('M156 147v20H112',gray,1.6)+p('M211 147v20h21',gray,1.6)+
        t(84,172,'隔膜',edge,14)+t(283,172,'多孔聚丙烯',edge)+
        t(180,204,'有机溶剂中的扣式电池 · 局部示意',pine,13))
  }
  examFigure('C2026-湖南-7','有机电解质扣式电池的铬酸银、隔膜和锂',i=>{
    if(i<2)return coinCore(i)
    return t(180,23,'按 Ag₂CrO₄ 的组成数粒子')+
      atomBadge(57,73,'Ag⁺',silverMetal)+atomBadge(300,73,'Ag⁺',silverMetal)+
      tag(179,78,'CrO₄²⁻',brick,15,100,warm)+dash(77,74,130,74,gray,1.5)+dash(229,74,278,74,gray,1.5)+
      rep(2,j=>arrow(57+243*j,98,57+243*j,133,teal,2)+t(j?268:89,121,'+e⁻',pine)+
        t(57+243*j,153,'Ag',ink,16))+
      t(180,153,'CrO₄²⁻',brick,16)+arrow(180,98,180,133,teal,2.3)+
      tag(180,193,'Ag₂CrO₄ + 2e⁻ → 2Ag + CrO₄²⁻',ink,15,297,ice)
  },[['锂在负极失电子','右侧锂被氧化为锂离子。电子通过负载到达左侧，锂离子通过电解质向正极迁移。'],['回到题中电极材料','正极活性物质是难溶的铬酸银。两个 +1 价的 Ag 各得一个电子，铬酸根留在产物一侧。只写 $\\ce{Ag+ + e- -> Ag}$ 会漏掉真实反应物和另一种产物。']],220)
  examFigure('C2026-陕晋青宁-13','多孔碳电极上的 S 和 Cu₂S 以及两种不同的电解液',i=>{
    if(!i)return chamberPair({left:graphiteTone,right:graphiteTone,labels:['a','b'],reader:'负载',fillL:'#b5e3f7',fillR:'water'})+
      rep(5,j=>ball(60,93+12*j,6,'ochre')+ball(299,93+12*j,6,'slate'))+
      label(86,81,'S',brick)+label(265,81,'Cu₂S',edge)+
      t(119,112,'CuSO₄',blue)+t(241,112,'过量氨水',pine)+rep(2,j=>t(119+j*122,140,'Li₂SO₄',edge,13))+
      t(180,186,'工作时生成的 S 与 Cu₂S 物质的量相等',pine,13)
    if(i===1)return t(180,24,'先看有 Cu²⁺ 的一侧')+
      atomBadge(51,87,'S','ochre')+rep(2,k=>ionPair(108,62+k*49,'Cu²⁺',blue))+
      process(134,231,89,'得到 4e⁻')+
      atomBadge(284,88,'S','ochre')+rep(2,j=>atomBadge(263+42*j,115,'Cu',rawCopper))+
      t(180,157,'S + 2Cu²⁺ + 4e⁻ → Cu₂S',ink,16)+caption(180,191,'S 得 2e⁻，两个 Cu²⁺ 各得 1e⁻',pine)
    return t(180,23,'左右相加，先消去重复的物质和电子')+
    t(32,59,'左',teal)+t(190,59,'S + 2Cu²⁺ + 4e⁻ → Cu₂S',ink,15)+
    t(32,94,'右',teal)+t(190,94,'Cu₂S + 8NH₃ → S + 2[Cu(NH₃)₄]²⁺ + 4e⁻',ink,14)+
    l(18,108,342,108,edge,1.5)+
    t(180,137,'2Cu²⁺ + 8NH₃ → 2[Cu(NH₃)₄]²⁺',edge,15)+
    arrow(180,145,180,163,teal,2.2)+t(213,158,'÷ 2',pine)+
    tag(180,190,'Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺',pine,15,309,fog)
  },[['把硫、铜两种变价都算进去','左侧每生成 1 mol 硫化亚铜，硫得到 2 mol 电子，另外两份二价铜各得到 1 mol 电子。合计消耗 4 mol 电子，电极 a 是正极。'],['写出右侧再相加','右侧发生 $\\ce{Cu2S + 8NH3 -> S + 2[Cu(NH3)4]^2+ + 4e-}$。两式相加，硫、硫化亚铜和电子全部消去。剩余各项的系数再同除以 2。']],213)

function flowDrum(x,y,dye,wide=50,tall=66){
    const a=wide/2
    return crisp(chip(x-a,y,wide,tall,ink,7)+chip(x-a+2,y+3,wide-4,tall-6,clear,5)+
      chip(x-a+3,y+18,wide-6,tall-21,colors[dye]||dye,4)+
      r(x-a+6,y+7,3,tall-15,white)+r(x-a+7,y+18,wide-13,2,shade)+
      r(x+a-9,y+22,5,tall-29,'#78a79d')+r(x-a+4,y+tall-6,wide-8,2,shade)+
      r(x-8,y-4,16,5,edge)+r(x-5,y+tall-2,10,4,edge))
  }
  function feedLoop(x,u,dye,top=70,sign=1){
    const where=(x+u)/2
    const path=`M${u} ${top+18}V${top-14}H${x}V${top+82}H${u}V${top+54}`
    return p(path,edge,7)+p(path,clear,3)+flowDrum(x,top,dye)+
      o(where,top+82,12,ivory,ink,2)+
      f(`M${where-6*sign} ${top+75}l${14*sign} 7 ${-14*sign} 7z`,teal)
  }
  function sodiumVacancies(x,y,occupied,col='azure',num=3){
    return rep(num,j=>{
      const u=x+43*j
      return strip(u,y,39,8,col)+strip(u,y+46,39,8,col)+
      (j<occupied?ionPair(u+20,y+27,'Na⁺',teal):o(u+20,y+27,13,white,light,2,'4 3'))
    })
  }
  function chlorine(x,y){
    return l(x-13,y,x+13,y,edge,3)+rep(2,k=>ball(x-14+k*28,y,11,'jade'))
  }
  examFigure('C2022-广东-16','无离子交换膜的双液循环氯流电池，b 极在左、a 极在右',i=>{
    if(!i)return feedLoop(39,116,'chlorine')+feedLoop(321,244,'water',70,-1)+
      loadWire(164,256,91,0,'接线端',24)+
      crisp(r(91,76,179,72,ink)+r(94,80,65,64,'#d3eeae')+r(165,80,93,64,'#c6e8ea'))+
      strip(157,65,16,85,graphiteTone)+strip(248,70,17,80,'slate')+
      label(145,53,'b')+label(277,47,'a')+t(126,108,'Cl₂')+t(126,131,'CCl₄',edge,13)+
      t(210,108,'NaCl')+t(210,131,'溶液',edge,13)+
      t(180,181,'充电时 a 极嵌入 Na⁺',pine)+t(180,204,'放电时，哪种离子进出溶液？',edge,13)
    if(i===1)return t(180,23,'只看 a 极的材料')+
      t(74,56,'NaTi₂(PO₄)₃',edge,14)+t(283,56,'Na₃Ti₂(PO₄)₃',edge,14)+
      sodiumVacancies(12,77,1)+sodiumVacancies(222,77,3)+
      arrow(143,91,217,91,teal,2.3)+label(180,80,'充电',pine,13)+
      arrow(217,121,143,121,rust,2.3)+label(180,142,'放电',brick,13)+
      caption(180,176,'每个化学式单位放出 2Na⁺ 和 2e⁻',pine)+t(180,201,'每转移 2 mol 电子，a 极减轻 46 g',edge,13)
    return t(180,19,'放电时，盐溶液同时得到阴、阳离子')+
      beaker(109,59,143,97,.8,'water','',false)+strip(84,49,19,108,graphiteTone)+strip(259,49,19,108,'slate')+
      t(90,41,'b · 正极',brick)+t(270,41,'a · 负极',pine)+chlorine(43,99)+t(43,134,'Cl₂')+
      sodiumVacancies(297,76,1,'azure',1)+rep(2,k=>ionPair(162,95+37*k,'Cl⁻',blue)+ionPair(201,95+37*k,'Na⁺',teal)+
        arrow(99,95+37*k,140,95+37*k,blue,2.2)+arrow(262,95+37*k,221,95+37*k,teal,2.2))+
      t(180,190,'NaCl 浓度增大',pine,16)
  },[['把题给反应倒过来','放电时 $\\ce{Na3Ti2(PO4)3 -> NaTi2(PO4)3 + 2Na+ + 2e-}$。钠离子进入溶液。示意图按化学式数钠离子，不代表实际的晶体结构。'],['两极的离子合起来看','b 极放电时 $\\ce{Cl2 + 2e- -> 2Cl-}$，两种离子都增多。反过来，充电每产生 1 mol 氯气，a 极嵌入 2 mol 钠离子，增重 $2\\times 23=46\\,\\mathrm g$。']],222)
  function polymerSites(x,y,charged){
    return chip(x-38,y-41,77,82,ice)+
      rep(2,j=>{
        const k=y-18+37*j
        return bond(x-35,k,x-18,k,charged?1:2,edge,4,2)+species(x-10,k,charged?'N⁻':'N',ink)+
          l(x-11,k-8,x-11,k-16,edge,1.85)+
          (charged?ionPair(x+21,k,'K⁺',teal):o(x+22,k,12,clear,light,1.3))
      })
  }
  examFigure('C2022-福建-9','含氮有机电极的重复单元，放电和接触空气时的两种状态',i=>{
    if(!i)return t(180,23,'只追踪两个含氮位点 · 简图')+polymerSites(62,97,false)+polymerSites(298,97,true)+
      arrow(113,80,249,80,teal,2.4)+t(180,68,'放电 · K⁺',pine)+
      arrow(249,115,113,115,rust,2.4)+t(180,140,'自充电 · O₂',brick)+
      t(180,175,'电解质含 KOH 和乙酸锌',edge)+
      t(180,200,'接触空气，无需外接电源',edge,13)
    if(i===1)return t(180,24,'自充电时，含氮位点交出电子')+
      polymerSites(65,95,true)+fuelAtoms(286,62,'O')+t(285,97,'氧气',brick)+
      rep(2,k=>ionPair(176,111+k*36,'K⁺',teal)+arrow(111,98+k*36,155,111+k*36,teal,2.2))+
      arrow(112,61,248,61,rust,2.6)+label(180,52,'e⁻',brick)+
      arrow(286,105,286,125,teal,2.4)+t(286,149,'OH⁻',blue,16)+
      caption(180,192,'O₂ + 2H₂O + 4e⁻ → 4OH⁻',pine)
    return t(180,25,'放电时，K⁺ 进入正极材料')+
      ionPair(59,89,'K⁺',teal)+t(58,124,'0.02 mol',pine)+
      process(91,212,89,'与电子等量')+polymerSites(274,98,true)+
      t(180,164,'Δm = 0.02 mol × 39 g/mol',edge,15)+
      tag(180,196,'正极增重 0.78 g',pine,15,173,fog)
  },[['对照左右两种状态','自充电时，钾离子离开有机正极材料，氧气接受电子，与水反应生成氢氧根。判断的是有机电极的化学再生，不需要假定有外接电源。'],['对放电方向单独计量','放电时，图中每个重复单元接收两个电子的同时结合两个钾离子。通过 0.02 mol 电子对应 0.02 mol 钾离子，正极增重 0.78 g。']],218)
  examFigure('C2022-辽宁-14','整理版所列钠钛磷酸盐和氯气的反应粒子，装置原图缺失',i=>{
    if(!i)return tag(180,24,'题源缺图 · 按所列物质研读',edge,14,269,ice)+
      split(180,47,101)+sodiumVacancies(29,62,3)+chlorine(270,90)+
      t(92,143,'Na₃Ti₂(PO₄)₃')+t(270,143,'Cl₂')+
      t(180,184,'放电时，检查电子出现在等号哪一侧',pine,13)
    if(i===1)return t(180,24,'负极氧化 · 对照两种固体的化学式')+
      sodiumVacancies(18,54,3)+sodiumVacancies(213,54,1)+arrow(152,81,204,81,teal,2.4)+
      t(79,133,'Na₃Ti₂(PO₄)₃')+t(278,133,'NaTi₂(PO₄)₃')+
      rep(2,n=>ionPair(111+n*36,173,'Na⁺',teal)+ball(215+21*n,173,7,'ochre'))+t(272,178,'2e⁻',brick)
    return t(180,23,'正极还原 · 氯气被消耗')+chlorine(69,86)+
      process(114,227,86,'得到 2e⁻')+
      rep(2,n=>ionPair(258+n*43,86,'Cl⁻',blue))+
      t(180,132,'Cl₂ + 2e⁻ → 2Cl⁻',ink,16)+
      tag(180,178,'每转移 1 mol 电子，消耗 0.5 mol Cl₂',pine,14,306,fog)
  },[['先核对负极','钠钛磷酸盐脱出两个钠离子，同时失去两个电子。$\\ce{Na3Ti2(PO4)3 -> NaTi2(PO4)3 + 2Na+ + 2e-}$。固体中的钛由 +3 价变为 +4 价。'],['分清消耗和吸收','按氯气在正极被还原的模型，放电消耗原先储存的氯气。每转移 1 mol 电子消耗 0.5 mol 氯气。原图缺失，本图只复核反应关系。']],208)
})()
