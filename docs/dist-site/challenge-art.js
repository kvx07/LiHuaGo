'use strict'
;
// exam-mission-art.js
'use strict'
// A diagram belongs to an authored question, never to every use of the
// original paper. Draw the given data first and add the reasoning only after
// submission. Geometry uses model coordinates, sprites mark positions.
const examMissionArt = (() => {
  const {
    ink,
    edge,
    light,
    line,
    white,
    ivory,
    gray,
    teal,
    mint,
    fog,
    blue,
    sea,
    ice,
    brick,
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
    r,
    g,
    f,
    t,
    label,
    tag,
    dash,
    arrow,
    dim,
    vec,
    chip,
    curve,
    panel,
    tile,
    shelf,
    ball,
    dot,
    split,
    tint,
    layer,
    pal,
    grid,
    axis,
  } = islandInk
  const { coast, pier, belt, spring, crate, auto, rail } = inkMachines
  const { beaker, bench } = inkLab
  const scenes = Object.create(null)
  const register = (skill, key, draw) => {
    const task = examLinks[skill]?.[key]
    if (!task || scenes[key]?.[skill]) throw Error('核对真题挑战图号 ' + key)
    ;(scenes[key] ||= Object.create(null))[skill] = draw
  }
  function picture(body, height = 184) {
    return { body, height }
  }

  register('P04-3', 'P2024-北京-10', (v, solved) => {
    const compare = (i) => {
      const y = 61 + i * 78
      const u = v ? [5, 8][i] : 1 + i
      const length = u * (v ? 15 : 61)
      return (
        belt(42, y, 318, 16) +
        crate(61, y, 38, 28, 'sand') +
        label(61, y - 34, '静止', ink, 13) +
        vec(95, y - 11, 95 + length, y - 11, v ? u + ' m/s' : i ? '2u' : 'u', 95 + length / 2, y - 21, blue) +
        tag(
          285,
          y - 16,
          solved ? (v ? '4 m/s' : i ? '用时 2t' : '用时 t') : v ? '末速？' : '用时？',
          solved ? teal : brick,
          14,
          77,
          solved ? fog : warm
        )
      )
    }
    return picture(
      compare(0) +
        compare(1) +
        (v
          ? dim(42, 167, 318, 167) + label(180, 182, '两次均长 4 m', ink, 13)
          : label(
              180,
              176,
              solved ? '加速度相同，要增加的速度不同' : '同一个箱子 · 带面粗糙程度相同',
              edge,
              13
            )),
      190
    )
  })
  register('P04-3', 'P2024-安徽-4', (v, solved) => {
    const slope =
      belt(0, 0, 272, 20) +
      crate(91, 0, 48, 32, 'sand') +
      (v ? arrow(244, -14, 165, -14, blue) : arrow(151, -14, 230, -14, blue)) +
      (v ? arrow(89, -16, 17, -16, brick, 2.7) : '') +
      (v && solved ? arrow(89, -16, 137, -16, teal, 2.7) : '')
    const stand = (x, y) => panel(x - 6, y, 12, 163 - y, 'slate') + rail(x - 17, 161, x + 17, 7)
    return picture(
      coast(169) +
        stand(54, 151) +
        stand(275, 75) +
        g(34, 143, slope, -19) +
        tag(262, 24, v ? '带面匀速向下' : '带面匀速向上', blue) +
        (v
          ? tag(85, 25, '重力沿带 12 N', brick) +
            tag(85, 49, '最大静摩擦力 10 N', edge, 13) +
            tag(257, 135, solved ? '摩擦力向上 8 N' : '滑动摩擦力 8 N', teal, 13) +
            (solved ? tag(210, 158, '合力沿带向下 4 N', brick, 13) : '')
          : solved
            ? chip(11, 7, 158, 65, white) +
              axis(32, 58, 141, 14) +
              l(32, 58, 86, 26, brick, 2.6) +
              l(86, 26, 137, 26, teal, 2.6) +
              dash(86, 26, 86, 58) +
              t(110, 49, '共速', ink, 12) +
              tag(244, 145, '斜率从正值变成零', teal, 13)
            : tag(83, 39, '从静止开始上行', ink) + tag(242, 142, '途中追上带速', teal))
    )
  })
  register('P04-3', 'P2025-福建-8', (v, solved) => {
    const body =
      belt(29, 120, 331, 23) +
      spring(102, 99, 240, 7, 10) +
      crate(78, 120, 48, 36, 'sand', '甲') +
      crate(270, 120, 60, 43, 'jade', '乙') +
      label(78, 162, '1 kg') +
      label(270, 162, '2 kg') +
      vec(36, 45, 108, 45, '2 m/s', 72, 32, blue) +
      (v ? vec(252, 45, 270, 45, '0.5 m/s', 270, 32, blue) : label(270, 44, '静止', blue)) +
      vec(121, 73, 121 + (v ? 108 : 36), 73, '带速 ' + (v ? 3 : 1) + ' m/s', 171, 60, teal) +
      (solved ? arrow(78, 116, v ? 128 : 28, 116, brick, 3) + arrow(270, 116, 320, 116, brick, 3) : '')
    return picture(
      body +
        tag(
          177,
          189,
          solved
            ? v
              ? '两处摩擦力都向右'
              : '两处摩擦力反向、等大'
            : v
              ? '两块始终慢于带面'
              : '甲首次达到带速时，乙有多快？',
          solved ? brick : edge,
          13
        ),
      203
    )
  })

  function bike(x, y) {
    return g(
      x,
      y,
      o(-16, -9, 8, 'none', edge, 2.3) +
        o(16, -9, 8, 'none', edge, 2.3) +
        p('M-16 -9L-8 -20L1 -9Z M1 -9L11 -20H-8M16 -9L10 -24h6', teal, 2) +
        p('M-8 -20l9 -7 6 2 5 2M-8 -20l10 3 -3 8', ink, 3.4) +
        p('M-8 -21l9 -6', brick, 6) +
        ball(4, -32, 5, 'ochre')
    )
  }
  register('P05-2', 'P2024-海南-3', (v, solved) => {
    const x = v ? 59 : 66
    const y = v ? 36 : 62
    const h = v ? 110 : 44
    const right = v ? [235, 323] : [286]
    const where = y + h
    const landing = (X, index) =>
      (solved || !v
        ? curve((u) => [x + (X - x) * u, y + h * u * u], 0, 1, index ? teal : brick, 2, 38, '5 3')
        : '') + (solved ? dot(X, where, 3, index ? teal : brick) : '')
    return picture(
      coast(188) +
        (v
          ? panel(0, y - 9, x, 18, 'slate') + panel(x - 12, y - 12, 12, 24, 'azure') + ball(x, y, 5)
          : pier(0, y, x, 126) + bike(34, y)) +
        pier(right[0], where, v ? 88 : 74, 188 - where) +
        dash(x, y, x, where + (v ? 0 : 40)) +
        vec(x, y, x + 76, y, v ? '初速？' : '25 m/s', x + 42, y - 11, blue) +
        right.map(landing).join('') +
        (v
          ? dim(44, y, 44, where) +
            label(43, 102, '1.25 m', ink) +
            dash(44, where, right[0], where) +
            dim(x, 159, right[0], 159) +
            label(140, 155, '2 m') +
            dim(x, 179, right[1], 179) +
            label(188, 174, '3 m') +
            (solved ? tag(271, 29, '飞行 0.50 s', teal) : '')
          : dash(x + 76, y, right[0] + 51, y) +
            dim(324, y, 324, where) +
            label(324, 90, solved ? '5 m' : 'h？', brick) +
            dash(right[0], where, right[0], 146) +
            dim(x, 141, right[0], 141) +
            label(176, 135, '25 m') +
            (solved ? tag(211, 29, '用时 1 s', teal) : '')),
      188
    )
  })
  register('P05-2', 'P2024-浙江（1月）-8', (v, solved) => {
    const [x, y, h] = [48, 28, v ? 144 : 140]
    const end = v ? 192 : 290
    const part = v ? 1 / 3 : Math.SQRT1_2
    const mid = x + (end - x) * part
    const lineY = y + h * part * part
    const left = 2 * mid - end
    const pipe = panel(0, y - 7, x, 14, 'slate') + panel(x - 6, y - 10, 7, 20, 'azure')
    const water =
      curve((q) => [x + (end - x) * q, y + h * q * q], 0, 1, sea, 3) +
      ball(mid, lineY, 4, 'azure') +
      ball(end, y + h, 4, 'azure')
    return picture(
      pipe +
        dash(x, y, 324, y) +
        (v
          ? dash(21, lineY, 325, lineY) +
            dash(21, y + h, 325, y + h) +
            dim(306, y, 306, y + h) +
            label(301, 117, '1.80 m') +
            dim(230, y, 230, lineY) +
            label(230, 18, '0.20 m') +
            dash(mid, lineY, mid, 157) +
            dash(end, y + h, end, 154) +
            dim(mid, 157, end, 157) +
            label((mid + end) / 2, 151, '1.20 m', brick) +
            (solved ? label(156, 66, '0.20 s', teal) + label(226, 165, '0.60 s', teal) : '')
          : shelf(0, y + h + 3, 360, 9, 'slate') +
            p('M' + left + ' ' + lineY + 'V' + (y + h) + 'H' + end + 'V' + lineY, edge, 3, ice) +
            dash(left, lineY, 320, lineY) +
            dim(319, y, 319, lineY) +
            dim(319, lineY, 319, y + h) +
            label(333, 70, 'h') +
            label(333, 140, 'h') +
            dash(mid, lineY, mid, y + h) +
            dim(left, 186, end, 186) +
            label(mid, 191, 'D') +
            label(mid + 39, lineY - 9, '桶口中心', teal, 13) +
            (solved
              ? dim(mid, 152, end, 152, brick) +
                label((mid + end) / 2, 165, 'D/2', brick) +
                tag(72, 116, '桶内用时', teal) +
                tag(72, 140, 't₂ − t₁', teal) +
                label(mid - 17, lineY + 20, 't₁', teal) +
                label(end + 14, y + h, 't₂', teal)
              : '')) +
        water,
      v ? 190 : 202
    )
  })
  register('P05-2', 'P2022-重庆-14', (v, solved) => {
    if (v) {
      const X = 102,
        Y = 28,
        scale = 16,
        x = X + 6 * scale,
        y = Y + 9 * scale
      return picture(
        coast(y) +
          pier(0, Y, X, y - Y) +
          rail(0, y, 360, 9) +
          ball(X, Y, 5) +
          arrow(X, Y, X + 54, Y, blue, 2.4) +
          dash(X, Y, X, y) +
          dim(45, Y, 45, y) +
          label(45, 105, '9 m') +
          dim(X, 162, x, 162) +
          label(150, 156, '6 m') +
          dash(x, y, x, Y) +
          arrow(x, y - 34, x, y - 76, teal) +
          label(254, y - 53, '2 m/s', teal) +
          ball(x, y - 32, 7, 'jade') +
          label(267, y - 27, '球飞出这一刻', ink, 13) +
          (solved
            ? curve((u) => [X + 6 * scale * u, Y + 5 * scale * u * u], 0, 1, brick, 2, 36, '5 2') +
              dot(x, y - 64, 4, brick) +
              label(253, y - 74, '1 s 后相遇', brick)
            : tag(249, 47, '目标已先走 1 s', teal)),
        188
      )
    }
    const H = 138,
      x = 57,
      y = 25,
      a = x + (H * 2 * Math.SQRT2) / 3,
      b = y + H / 4
    const frog = tile(
      x - 18,
      y - 19,
      [
        '..00..00..',
        '.05500550.',
        '.05033050.',
        '0033333330',
        '0334444440',
        '0333444400',
        '.03333330.',
        '0322222230',
        '0000..0000',
      ],
      pal('jade'),
      2
    )
    return picture(
      coast(y + H) +
        rail(0, y + H, 360, 10) +
        shelf(0, y, x, 8) +
        frog +
        curve((u) => [x + (a - x) * u, y + (H * u * u) / 4], 0, 1, teal, 2.2, 44, '5 3') +
        arrow(a + H, y + H, a, b, plum, 2) +
        ball(a + H, y + H, 5, 'iris') +
        dot(a, b, 4, brick) +
        label(a + 13, b - 13, '相遇', brick) +
        dim(29, y, 29, y + H) +
        label(28, 100, 'H') +
        dash(a, b, a, y + H) +
        dim(a - 16, b, a - 16, y + H, gray) +
        label(a - 45, 118, '3H/4') +
        label(a + 102, b + 30, '虫向左上飞', plum, 13) +
        (solved
          ? dash(x, y, a, y) +
            dim(a, y, a, b, teal) +
            label(a + 26, y - 3, 'H/4', teal) +
            dim(a, y + H + 15, a + H, y + H + 15, plum) +
            label(a + H / 2, 184, 'H', plum)
          : label(97, 73, '蛙水平跳出', teal, 13)),
      195
    )
  })

  // Wire arrows and liquid arrows have different colors and do not occupy
  // the same path. The load remains a separate external-circuit element.
  function load(x, y) {
    return (
      o(x, y, 12, '#fff4ba', ink, 1.6) + p('M' + (x - 8) + ' ' + (y - 8) + 'l16 16m0 -16l-16 16', edge, 1.7)
    )
  }
  function circuit(x, u, solved, reverse = false) {
    const mid = (x + u) / 2
    const flow = (a, b) => arrow(reverse ? b : a, 26, reverse ? a : b, 26, brick, 3.4)
    return (
      p('M' + x + ' 62V26H' + u + 'V62', ink, 2.7) +
      load(mid, 26) +
      (solved
        ? flow(x + 8, mid - 18) +
          flow(mid + 18, u - 8) +
          label((x + mid) / 2, 18, 'e⁻', brick) +
          label((mid + u) / 2, 18, 'e⁻', brick)
        : '')
    )
  }
  function dryCell(solved) {
    return (
      circuit(61, 180, solved) +
      p('M61 62V88H111', ink, 2.7) +
      panel(106, 68, 125, 92, 'slate') +
      r(117, 70, 103, 79, '#dce9e8') +
      panel(132, 71, 73, 68, ['#393335', '#56474c', '#675f60', '#827878', '#9e9793', '#ddd6bf']) +
      rep(10, (i) => r(138 + ((31 * i) % 57), 80 + ((21 * i) % 50), 4, 3, '#3f3d41')) +
      panel(171, 48, 18, 86, ['#222c31', '#323e47', '#454c4b', '#5d6668', '#808a88', '#b7c9c2']) +
      panel(165, 43, 30, 9, 'slate') +
      l(184, 61, 263, 61, gray) +
      label(296, 66, '石墨棒') +
      l(202, 96, 249, 96, gray) +
      label(298, 101, '含锰活性物质', edge, 13) +
      l(218, 131, 261, 131, gray) +
      label(297, 136, '电解质', edge, 13) +
      l(111, 117, 77, 117, gray) +
      label(52, 122, '锌筒') +
      tag(180, 180, solved ? '锌筒失电子，作负极' : '放电时，锌筒逐渐变薄', solved ? brick : edge)
    )
  }
  register('C06-2', 'C2024-北京-3', (v, solved) => {
    if (!v) return picture(dryCell(solved), 195)
    return picture(
      circuit(50, 310, solved, true) +
        bench(154, 332, 14) +
        beaker(20, 83, 129, 71, 0.73, 'water', '', false) +
        beaker(211, 83, 129, 71, 0.73, 'ferrous', '', false) +
        inkLab.salt(122, 122, 238, 55) +
        [50, 310]
          .map((x, i) => inkLab.strip(x - 11, 58, 22, 78) + tag(x, 82, i ? '乙' : '甲', ink, 13, 22))
          .join('') +
        label(180, 89, '盐桥', teal, 13) +
        label(85, 143, 'Ag⁺ → Ag') +
        label(276, 143, 'Fe²⁺ → Fe³⁺') +
        (solved
          ? vec(108, 46, 252, 46, '电流', 180, 52, teal) +
            tag(86, 183, '甲为正极') +
            tag(278, 183, '乙为负极', brick)
          : tag(180, 183, '比较电子流向与常规电流方向', edge)),
      198
    )
  })
  register('C06-2', 'C2023-海南-8', (v, solved) => {
    if (v) {
      return picture(
        panel(15, 31, 82, 94, 'slate') +
          chip(26, 62, 60, 32, ivory) +
          t(56, 84, 'Al', ink, 19) +
          [0, 1, 2]
            .map(
              (i) =>
                ball(274 + 25 * (i % 2), 42 + i * 34, 11, 'rose') +
                ball(294 + 25 * (i % 2), 42 + i * 34, 11, 'rose')
            )
            .join('') +
          label(279, 139, 'O₂') +
          arrow(111, 80, 255, 80, teal, 2.8) +
          tag(183, 72, solved ? '0.120 mol e⁻' : '电子转移', teal) +
          label(182, 112, '外电路', gray, 13) +
          tag(60, 161, solved ? '消耗 1.08 g' : '消耗多少？', brick) +
          tag(276, 161, '0.030 mol 氧气', edge) +
          label(56, 18, '每个失 3e⁻', ink, 13) +
          label(282, 18, '每个得 4e⁻', ink, 13)
      )
    }
    return picture(
      circuit(66, 294, solved) +
        bench(153, 332, 14) +
        beaker(25, 76, 310, 77, 0.72, 'water', '', false) +
        inkLab.strip(50, 58, 32, 77) +
        panel(278, 58, 32, 77, ['#1b3238', '#343d43', '#46534f', '#5c615c', '#7f8d7e', '#cad2c3']) +
        tag(66, 80, '铝片', ink) +
        tag(294, 80, '石墨', ink) +
        label(104, 119, 'Al', ink) +
        label(180, 137, '海水', blue) +
        label(235, 118, '溶解氧', teal) +
        (solved
          ? tag(88, 181, '负极 · 氧化', brick) + tag(256, 181, '正极 · 产生 OH⁻', teal)
          : tag(180, 181, '铝被氧化，溶解氧被还原', edge)),
      196
    )
  })
  register('C06-2', 'C2026-甘肃-12', (v, solved) => {
    if (v)
      return picture(
        bench(149, 330, 15) +
          beaker(24, 63, 312, 86, 0.82, 'water', '', false) +
          panel(174, 61, 12, 88, 'slate') +
          rep(6, (i) => r(174, 68 + i * 13, 12, 4, ivory)) +
          inkLab.strip(42, 32, 16, 98) +
          arrow(50, 33, 50, 8, brick) +
          label(75, 21, 'e⁻', brick) +
          tag(114, 55, '负极室', edge) +
          tag(253, 55, '中间室', edge) +
          label(111, 98, 'H₂ → 2H⁺', ink) +
          label(251, 98, 'SO₄²⁻', blue) +
          (solved ? vec(267, 123, 109, 123, 'SO₄²⁻', 141, 143, teal) : '') +
          tag(180, 180, solved ? '迁入 0.30 mol 硫酸根' : '隔膜只允许硫酸根通过', teal),
        193
      )
    return picture(
      circuit(55, 305, solved) +
        bench(150, 330, 15) +
        beaker(25, 77, 310, 73, 0.78, 'water', '', false) +
        r(211, 94, 115, 52, '#f9d79c') +
        inkLab.strip(46, 58, 18, 76) +
        inkLab.strip(296, 58, 18, 76) +
        panel(141, 75, 8, 75, 'slate') +
        panel(211, 75, 8, 75, 'slate') +
        label(93, 67, '甲极') +
        label(267, 67, '乙极') +
        label(99, 110, '尿素中氮', edge, 13) +
        label(100, 135, '−3 → 0', brick) +
        label(180, 118, '盐溶液', teal, 13) +
        label(260, 110, '废水中铬', edge, 13) +
        label(258, 135, '+6 → +3', brick) +
        tag(180, 181, solved ? '1 mol 氮气对应 2 mol 铬原子' : '生成 1 mol 氮气时转移多少电子？', edge, 13),
      196
    )
  })

  // Numerical columns, unlike a molecule sketch, record amounts or
  // concentrations. Exact masks distinguish givens from unknown quantities.
  function ledger(title, header, rows, note, solved) {
    const n = header.length
    const cell = (row, col, value, explain = false) => {
      const w = 282 / n
      const x = col === 0 ? 40 : 74 + (col - 0.5) * w
      const c = row === 0 ? ivory : col === 0 ? ink : value === '？' ? brick : explain ? teal : edge
      return t(x, 59 + 30 * row, value, c, 14, 'middle', explain ? 680 : 580)
    }
    return picture(
      panel(10, 11, 19, 20, 'slate') +
        r(14, 16, 11, 2, ivory) +
        r(14, 21, 8, 2, ivory) +
        label(36, 26, title, ink, 14, 'start') +
        chip(6, 39, 348, 28, ink) +
        rep(3, (i) => chip(6, 69 + i * 30, 348, 28, i === 2 ? fog : white)) +
        rep(n, (i) => l(74 + (282 / n) * i, 69, 74 + (282 / n) * i, 155, line, 1.4)) +
        header.map((value, i) => cell(0, i + 1, value)).join('') +
        rows
          .map((row, i) =>
            row
              .map((value, j) => {
                const hidden = Array.isArray(value)
                return cell(i + 1, j, hidden ? (solved ? value[0] : '？') : value, hidden && solved)
              })
              .join('')
          )
          .join('') +
        label(180, 179, solved ? note : '问号所在处需要补全', solved ? teal : gray, 13),
      191
    )
  }
  register('C10-2', 'C2026-北京-12', (v, solved) =>
    ledger(
      '物质的量（mol）',
      ['H₂', 'I₂', 'HI'],
      v
        ? [
            ['起始', '2.0', '1.0', '0.40'],
            ['变化', ['−0.60'], ['−0.60'], ['+1.20']],
            ['平衡', ['1.40'], ['0.40'], '1.60'],
          ]
        : [
            ['起始', '1.0', '1.0', '0'],
            ['变化', ['−0.6'], ['−0.6'], ['+1.2']],
            ['平衡', ['0.4'], ['0.4'], ['1.2']],
          ],
      v ? '氢气转化率为 0.60 ÷ 2.0 = 30%' : '消耗一份氢气，生成两份碘化氢',
      solved
    )
  )
  register('C10-2', 'C2024-江西-9', (v, solved) =>
    ledger(
      '浓度（mol/L）',
      ['X', 'Y', 'Z'],
      v
        ? [
            ['原平衡', '0.60', '0.40', '0.40'],
            ['加料', '+1.0', '+1.0', '0'],
            ['瞬间', ['1.60'], ['1.40'], ['0.40']],
          ]
        : [
            ['起始', '1.0', '0', '0'],
            ['变化', ['−0.40'], ['+0.40'], ['+0.40']],
            ['平衡', ['0.60'], '0.40', ['0.40']],
          ],
      v ? 'Q 的数值为 0.35，超过 K 的数值' : '两种气态产物的浓度都要计入',
      solved
    )
  )
  register('C10-2', 'C2022-海南-16', (v, solved) =>
    ledger(
      v ? '换算平衡浓度（V 以 L 计）' : '物质的量（mol）',
      ['CO₂', 'H₂', 'CH₄', 'H₂O'],
      v
        ? [
            ['n/mol', '0.10', '0.40', '0.10', '0.20'],
            ['V/L', ['20'], ['20'], ['20'], ['20']],
            ['c/(mol/L)', ['0.005'], ['0.020'], ['0.005'], ['0.010']],
          ]
        : [
            ['起始', '0.10', '0.40', '0', '0'],
            ['变化', ['−0.05'], ['−0.20'], ['+0.05'], ['+0.10']],
            ['平衡', ['0.05'], ['0.20'], '0.05', ['0.10']],
          ],
      v ? '把算出的浓度代入，核对 K' : '水为气态，四项都要先除以 10 L',
      solved
    )
  )

  const { arc, arcArrow, xy, hatch, ellipse, brace, crisp, group, num, path, pixels, bulb, pine } = islandInk
  const { cloud, fir, wheel, walker, cart, pulley } = inkMachines
  const { globe, sky, orbiter } = inkSky
  const poly = (pts, c = teal, width = 2.4, fill = 'none', d = 'none') =>
    p('M' + pts.map(([x, y]) => num(x) + ' ' + num(y)).join('L'), c, width, fill, d)
  const fill = (pts, c = fog) => poly(pts, 'none', 0, c)
  const note = (text, solved, y = 177) => tag(180, y, text, solved ? pine : edge, 13.5, 0, solved ? fog : ice)

  // Ticks, traces and shaded regions share coordinates in the units printed
  // on each axis. When a graph is magnified, mark the omitted y interval.
  function plot(xMax, yMax, xs, ys, draw, footer, solved, opts = {}) {
    const { xLabel = 't/s', yLabel = 'v/(m/s)', yMin = 0, title = '' } = opts
    const X = (x) => 54 + (236 * x) / xMax
    const Y = (y) => 138 - (98 * (y - yMin)) / (yMax - yMin)
    const base = Y(Math.max(0, yMin))
    const pts = (ps) => ps.map(([x, y]) => [X(x), Y(y)])
    const trace = (ps, ...style) => poly(pts(ps), ...style)
    const shade = (ps, c) => fill(pts(ps), c)
    const pin = (x, y, c = teal) => dot(X(x), Y(y), 3.4, c)
    const text = (x, y, s, c = ink) => label(X(x), Y(y) + 4, s, c, 13)
    const rule = (x, y, u, v, c = gray) => dash(X(x), Y(y), X(u), Y(v), c)
    const axes =
      arrow(48, base, 310, base, ink, 1.7, 7) +
      arrow(54, 146, 54, 24, ink, 1.7, 7) +
      (yMin > 0 ? r(47, 140, 14, 8, '#f5faf7') + p('M48 144l12 -5m-12 10l12 -5', ink, 1.4) : '') +
      t(54, 17, yLabel, ink, 13.5) +
      t(316, base + 4.5, xLabel, ink, 13.5, 'start') +
      (title ? t(344, 18, title, blue, 13, 'end') : '') +
      xs
        .map((tick) => {
          const [x, value = x] = Array.isArray(tick) ? tick : [tick]
          return l(X(x), base - 3, X(x), base + 4, ink, 1.2) + t(X(x), 159, String(value), ink, 13)
        })
        .join('') +
      ys
        .map((tick) => {
          const [y, value = y] = Array.isArray(tick) ? tick : [tick]
          return (
            l(51, Y(y), 57, Y(y), ink, 1.2) + t(42, Y(y) + 4, String(value).replace('-', '−'), ink, 13, 'end')
          )
        })
        .join('')
    const [under, over] = draw({ X, Y, trace, shade, pin, text, rule })
    return picture(under + axes + over + note(footer, solved, 184), 196)
  }

  // Frames of reference, displacement and velocity.
  register('P01-1', 'P2023-浙江（1月）-3', (v, solved) => {
    if (!v)
      return picture(
        sky(360, 174) +
          globe(73, 91, 47) +
          arcArrow(73, 91, 81, -70, -18, mint, 2.2) +
          panel(144, 79, 53, 24, 'azure') +
          panel(169, 58, 16, 66, 'slate') +
          panel(158, 78, 47, 26, 'ochre') +
          panel(208, 85, 10, 12, 'slate') +
          panel(216, 80, 74, 22, 'slate') +
          panel(231, 65, 42, 51, 'azure') +
          panel(224, 76, 61, 30, 'jade') +
          panel(251, 81, 15, 20, 'ochre') +
          dot(190, 91, 6, ink) +
          dot(190, 91, 3, ice) +
          dash(196, 91, 250, 91, sun, 2) +
          t(178, 47, '核心舱', white) +
          t(251, 47, '飞船', white) +
          l(160, 131, 190, 99, light, 1.3) +
          t(150, 147, '摄像机', white) +
          l(278, 131, 258, 104, light, 1.3) +
          t(287, 147, '舱门', white) +
          t(267, 22, solved ? '距离与方位都不变' : '对接后共同绕地球飞行', solved ? sun : ice, 13),
        174
      )
    return picture(
      panel(45, 75, 261, 41, 'slate') +
        rep(8, (i) => panel(54 + 31 * i, 80, 25, 23, 'azure')) +
        rail(25, 128, 335, 9) +
        [72, 105, 248, 281].map((x) => wheel(x, 119, 9)).join('') +
        walker(290, 114, 1.45, -1) +
        vec(50, 37, 290, 37, '车厢相对站台向东 40 m', 170, 26, blue) +
        vec(290, 65, 254, 65, '乘客向西走 6 m', 255, 56, brick) +
        (solved
          ? dash(50, 39, 50, 151) +
            dash(254, 68, 254, 151) +
            vec(50, 151, 254, 151, '乘客相对站台向东 34 m', 152, 172, teal)
          : label(180, 162, '站台上的人看到乘客移了多远？', edge, 13))
    )
  })
  register('P01-1', 'P2025-四川-1', (v, solved) => {
    const altitudes = v ? [180, 120, 90] : [3090, 2010]
    const Y = v ? (h) => 153 - (h - 90) * 1.35 : (h) => 148 - (h - 2010) * 0.104
    const heights = altitudes
      .map((h) => dash(70, Y(h), 319, Y(h), light) + label(60, Y(h) + 4, h + ' m', ink, 13, 'end'))
      .join('')
    const balloon = (x, y) =>
      g(x, y, ball(0, -6, 10, 'clay') + r(-4, 2, 8, 3, ink) + panel(-5, 5, 10, 7, 'ochre'))
    const capsule = (x, y) =>
      g(
        x,
        y,
        arc(0, -5, 15, 180, 360, rust, 2) +
          f('M-15 -5 A15 15 0 0 1 15 -5Z', peach) +
          p('M-15 -5H15L4 6H-4Z', edge, 1.3) +
          panel(-8, 4, 16, 12, 'slate')
      )
    return picture(
      heights +
        vec(91, 157, 91, 26, '正方向', 91, 17, teal) +
        (v
          ? arrow(145, Y(120), 188, Y(180) + 13, blue) +
            arrow(196, Y(180), 250, Y(90) - 19, brick) +
            balloon(145, Y(120)) +
            balloon(196, Y(180)) +
            balloon(260, Y(90)) +
            label(146, Y(120) + 27, '出发', blue, 13) +
            label(232, 34, '折返', brick, 13) +
            label(235, 157, '到达', brick, 13) +
            (solved ? arrow(313, Y(120), 313, Y(90), plum) + label(304, 101, '位移', plum, 13) : '')
          : capsule(183, Y(3090)) +
            capsule(183, Y(2010)) +
            arrow(183, 61, 183, 121, brick) +
            tag(230, 95, '130 s', blue) +
            (solved
              ? dim(291, 36, 291, 148, plum) +
                label(290, 71, '下降', plum, 13) +
                label(291, 94, '1080 m', plum, 13)
              : '')) +
        note(
          solved
            ? v
              ? '总路程 60 + 90 = 150 m，位移为 −30 m'
              : '向下的位移为负，除以用时得到平均速度'
            : v
              ? '气球上下运动共用 30 s，横向错开标记'
              : '读出返回舱前后两次的高度',
          solved,
          188
        ),
      200
    )
  })
  register('P01-2', 'P2024-甘肃-2', (v, solved) =>
    v
      ? plot(
          4,
          6,
          solved ? [3, 4] : [4],
          [-2, 0, 6],
          ({ trace, shade, rule, pin, text }) => [
            (solved
              ? shade(
                  [
                    [0, 0],
                    [0, 6],
                    [3, 0],
                  ],
                  '#c0eee0'
                ) +
                shade(
                  [
                    [3, 0],
                    [4, 0],
                    [4, -2],
                  ],
                  '#ffcc99'
                )
              : '') +
              rule(4, 0, 4, -2) +
              rule(0, -2, 4, -2),
            trace([
              [0, 6],
              [4, -2],
            ]) +
              pin(0, 6) +
              pin(4, -2) +
              (solved ? pin(3, 0, brick) + text(1, 1.5, '9 m', pine) + text(3.76, 1, '1 m', brick) : ''),
          ],
          solved ? '速度变号后仍在走，两块面积都算入路程' : '检修车在 4 s 内匀变速',
          solved,
          { yMin: -2 }
        )
      : plot(
          60,
          18,
          [10, 50, 60],
          [0, 18],
          ({ trace, shade, rule, pin, text }) => [
            (solved
              ? shade(
                  [
                    [0, 0],
                    [10, 18],
                    [10, 0],
                  ],
                  warm
                ) +
                shade(
                  [
                    [10, 0],
                    [10, 18],
                    [50, 18],
                    [50, 0],
                  ],
                  '#c0eee0'
                ) +
                shade(
                  [
                    [50, 0],
                    [50, 18],
                    [60, 0],
                  ],
                  warm
                )
              : '') +
              rule(0, 18, 10, 18) +
              rule(10, 0, 10, 18) +
              rule(50, 0, 50, 18),
            trace([
              [0, 0],
              [10, 18],
              [50, 18],
              [60, 0],
            ]) +
              pin(10, 18) +
              pin(50, 18) +
              (solved ? text(30, 9, '匀速段 720 m', pine) : ''),
          ],
          solved ? '两端各 90 m，中间 720 m' : '列车从一站出发，到下一站停下',
          solved
        )
  )
  register('P01-2', 'P2025-江西-9', (v, solved) =>
    v
      ? plot(
          2,
          5,
          [1, 2],
          [4, 4.5, 5],
          ({ trace, shade, pin, text, rule }) => [
            (solved
              ? shade(
                  [
                    [0, 4],
                    [0, 4.5],
                    [0.5, 4.5],
                  ],
                  warm
                ) +
                shade(
                  [
                    [0.5, 4.5],
                    [1, 5],
                    [1.5, 4.5],
                  ],
                  '#b7ebd9'
                ) +
                shade(
                  [
                    [1.5, 4.5],
                    [2, 4.5],
                    [2, 4],
                  ],
                  warm
                )
              : '') +
              rule(0, 5, 1, 5) +
              rule(1, 4, 1, 5),
            trace([
              [0, 4],
              [1, 5],
              [2, 4],
            ]) +
              trace(
                [
                  [0, 4.5],
                  [2, 4.5],
                ],
                brick
              ) +
              pin(1, 5) +
              text(0.34, 4.81, '龙舟', teal) +
              text(1.3, 4.31, '无人机', brick) +
              (solved ? pin(0.5, 4.5, plum) + pin(1.5, 4.5, plum) : ''),
          ],
          solved ? '绿色部分向前，橙色部分向后，面积相等' : '两条线表示各自相对河岸的速度',
          solved,
          { yMin: 4, title: '纵轴从 4 m/s 画起' }
        )
      : plot(
          1,
          0.6,
          [
            [0.4, '0.40'],
            [1, '1.00'],
          ],
          [0, [0.6, '0.60']],
          ({ trace, shade, pin, rule, text }) => [
            (solved
              ? shade(
                  [
                    [0, 0],
                    [0.4, 0.6],
                    [1, 0],
                  ],
                  '#b7ebd9'
                )
              : '') +
              rule(0, 0.6, 0.4, 0.6) +
              rule(0.4, 0, 0.4, 0.6),
            trace([
              [0, 0],
              [0.4, 0.6],
              [1, 0],
            ]) +
              pin(0.4, 0.6) +
              (solved ? text(0.46, 0.17, '相对位移 0.30 m', pine) : ''),
          ],
          solved ? '三角形的底是整个周期 1.00 s' : '龙舟相对无人机，先加速再减速',
          solved,
          { yLabel: '相对速度/(m/s)' }
        )
  )

  register('P02-1', 'P2025-江苏-1', (v, solved) =>
    v
      ? plot(
          5,
          16,
          [1, 5],
          solved ? [0, 6, 16] : [0, 6, 14],
          ({ trace, rule, pin, text }) => [
            rule(1, 0, 1, 14) + rule(5, 0, 5, 6) + rule(0, 14, 1, 14) + rule(0, 6, 5, 6),
            trace([
              [1, 14],
              [5, 6],
            ]) +
              pin(1, 14) +
              pin(5, 6) +
              (solved
                ? trace(
                    [
                      [0, 16],
                      [1, 14],
                    ],
                    brick
                  ) +
                  pin(0, 16, brick) +
                  text(3.5, 13, '每秒减小 2 m/s', brick)
                : ''),
          ],
          solved ? '从第一次读数向前推 1 s' : '两次读数分别在第 1 s 末和第 5 s 末',
          solved
        )
      : plot(
          2,
          12,
          [2],
          [0, 12],
          ({ trace, rule, pin, text }) => [
            solved ? rule(0, 12, 2, 12) + rule(2, 12, 2, 0) : '',
            trace([
              [0, 12],
              [2, 0],
            ]) +
              pin(0, 12) +
              pin(2, 0) +
              (solved ? text(1.5, 10, '用时 2 s', brick) + text(1.6, 7, '速度减小 12 m/s', brick) : ''),
          ],
          solved ? '图线向右下方倾斜，加速度为负' : '测试车沿正方向减速，直到停止',
          solved
        )
  )

  register('P02-1', 'P2022-浙江（6月）-17', (v, solved) => {
    const xs = v ? [0, 6, 20] : [1.2, 3.2, 6.2],
      dx = v ? 13 : 42
    const X = (x) => 46 + dx * x
    return picture(
      panel(26, 43, 304, 41, 'sand') +
        r(30, 46, 295, 34, '#fff1c9') +
        r(29, 90, 297, 22, ice) +
        shelf(29, 111, 326, 6) +
        rep(v ? 41 : 66, (i) =>
          l(X(i / (v ? 2 : 10)), 90, X(i / (v ? 2 : 10)), i % (v ? 2 : 10) ? 97 : 107, blue, 1.2)
        ) +
        xs
          .map(
            (x, i) =>
              dash(X(x), 61, X(x), 94) +
              dot(X(x), 61, 4, ink) +
              label(X(x), 31, v ? '点 ' + 2 * i : '点 ' + ['A', 'B', 'C'][i], ink, 14) +
              label(X(x), 135, v ? x + ' cm' : x.toFixed(2) + ' cm', blue, 13) +
              (i && solved
                ? brace(
                    X(xs[i - 1]),
                    59,
                    X(x),
                    v ? (i === 1 ? '6' : '14') + ' cm' : (x - xs[i - 1]).toFixed(2) + ' cm',
                    brick,
                    17
                  )
                : '')
          )
          .join('') +
        (!v ? label(46, 135, '0', edge, 13) : '') +
        note(
          solved
            ? v
              ? '隔了一个计数点，每段用时 0.20 s'
              : '两段时间相同，第二段比第一段多走 1 cm'
            : v
              ? '纸带只读出第 0、2、4 个点的位置'
              : '连续计数，时间间隔为 0.10 s',
          solved,
          166
        ),
      179
    )
  })

  register('P02-1', 'P2026-重庆-14', (v, solved) => {
    if (!solved)
      return picture(
        coast(119) +
          rail(19, 114, 339) +
          auto(57, 114, 'clay', 1.1) +
          panel(292, 40, 9, 74, 'slate') +
          panel(284, 24, 25, 43, 'slate') +
          ball(296, 36, 7, 'slate') +
          ball(296, 55, 7, 'jade') +
          tag(168, 25, v ? '通行时段 35 s 至 40 s' : '出发 50 s 时到路口', brick) +
          t(57, 68, '静止', ink) +
          vec(102, 87, 270, 87, v ? '末速 12 m/s' : '末速 15 m/s', 184, 74, blue) +
          brace(57, 142, 296, v ? '闸门距起点 360 m' : '路口距起点 600 m', ink)
      )
    if (v)
      return plot(
        40,
        12,
        [10, 20, 35, 40],
        [0, 12],
        ({ trace, pin, rule, text, shade }) => [
          shade(
            [
              [35, 0],
              [35, 12],
              [40, 12],
              [40, 0],
            ],
            warm
          ) +
            rule(10, 0, 10, 12) +
            rule(20, 0, 20, 12) +
            rule(0, 12, 10, 12),
          trace(
            [
              [0, 0],
              [20, 12],
              [40, 12],
            ],
            brick
          ) +
            trace([
              [0, 0],
              [10, 12],
              [35, 12],
            ]) +
            pin(35, 12) +
            pin(40, 12, brick) +
            text(12.6, 10, '最早', teal) +
            text(10.5, 4, '最晚', brick),
        ],
        '两种临界情形的图线下方面积都为 360 m',
        solved
      )
    return plot(
      50,
      15,
      [20, 50],
      [0, 15],
      ({ trace, pin, rule, text, shade }) => [
        shade(
          [
            [0, 15],
            [20, 15],
            [0, 0],
          ],
          warm
        ) +
          shade(
            [
              [0, 0],
              [20, 15],
              [20, 0],
            ],
            '#bcf0d6'
          ) +
          shade(
            [
              [20, 0],
              [20, 15],
              [50, 15],
              [50, 0],
            ],
            ice
          ) +
          rule(20, 0, 20, 15) +
          rule(50, 0, 50, 15) +
          rule(0, 15, 20, 15),
        trace([
          [0, 0],
          [20, 15],
          [50, 15],
        ]) +
          pin(20, 15) +
          pin(50, 15) +
          text(6, 12, '少走', brick) +
          text(14, 3, '150 m', teal) +
          text(35, 8, '匀速段', blue) +
          text(35, 5, '450 m', blue),
      ],
      '橙色与绿色两个三角形等面积',
      solved
    )
  })
  register('P02-2', 'P2024-北京-2', (v, solved) => {
    if (!v)
      return plot(
        3,
        10,
        [2, 3],
        [0, 10],
        ({ trace, shade, pin, text }) => [
          solved
            ? shade(
                [
                  [0, 0],
                  [0, 10],
                  [2, 0],
                ],
                '#b7ebd9'
              )
            : '',
          trace([
            [0, 10],
            [2, 0],
            [3, 0],
          ]) +
            pin(2, 0) +
            pin(3, 0) +
            text(2.48, 2, '保持静止', blue) +
            (solved ? text(0.65, 2.8, '10 m', pine) : ''),
        ],
        solved ? '前两秒的三角形面积给出全部位移' : '观察从制动开始的 3 s',
        solved
      )
    if (!solved)
      return picture(
        tag(87, 32, '反应阶段', teal, 14, 98, fog) +
          tag(264, 32, '制动阶段', brick, 14, 98, warm) +
          split(176, 16, 121) +
          auto(53, 111) +
          auto(220, 111, 'clay') +
          rail(12, 111, 164) +
          rail(188, 111, 343) +
          vec(53, 73, 141, 73, '12 m/s', 97, 62, teal) +
          vec(220, 73, 308, 73, '12 m/s', 264, 62, brick) +
          label(87, 146, '先匀速 0.50 s', edge) +
          label(265, 146, '再匀减速至停', edge) +
          note('两幅图分别表示看到障碍物和开始制动的瞬间', false, 177),
        190
      )
    return plot(
      3.5,
      12,
      [[0.5, '0.50'], 3.5],
      [0, 12],
      ({ trace, shade, pin, rule, text }) => [
        shade(
          [
            [0, 0],
            [0, 12],
            [0.5, 12],
            [0.5, 0],
          ],
          '#b7ebd9'
        ) +
          shade(
            [
              [0.5, 0],
              [0.5, 12],
              [3.5, 0],
            ],
            warm
          ) +
          rule(0.5, 0, 0.5, 12),
        trace([
          [0, 12],
          [0.5, 12],
          [3.5, 0],
        ]) +
          pin(0.5, 12) +
          text(0.24, 5, '6 m', teal) +
          text(1.6, 3, '18 m', brick),
      ],
      '匀速 0.50 s 后再制动 3 s，共行驶 24 m',
      solved
    )
  })
  function flyer(x, y, col = 'azure') {
    return g(
      x,
      y,
      tile(
        -20,
        -13,
        [
          '.....00..............',
          '.....020.............',
          '0.....030............',
          '02....0320...........',
          '0320..04330..........',
          '04320004433000000....',
          '0544445555555511000..',
          '00443333333333333550.',
          '..00000443300000000..',
          '......05330..........',
          '......0320...........',
          '.....030.............',
          '.....00..............',
        ],
        pal(col),
        2
      )
    )
  }
  register('P02-2', 'P2026-河南-10', (v, solved) => {
    if (!v)
      return picture(
        tag(119, 20, '乙 · 匀加速', brick) +
          tag(287, 20, '甲 · 匀速', blue) +
          [281, 294, 297]
            .map((value, i) => {
              const y = 48 + 43 * i,
                u = 320 - value * 0.76
              return (
                t(26, y + 4, 2 * i + ' s', ink) +
                flyer(u, y, 'clay') +
                flyer(320, y) +
                dim(u + 20, y, 298, y) +
                label((u + 320) / 2, y + 4, value + ' m', teal, 14) +
                (solved && i < 2 ? label(242, y + 26, i ? '增加 3 m' : '增加 13 m', brick, 13) : '')
              )
            })
            .join('') +
          note(
            solved ? '相邻两个 2 s 内，间距增量相差 10 m' : '两架飞行器都向右飞，比较每次测得的间距',
            solved,
            176
          ),
        189
      )
    if (!solved)
      return picture(
        coast(125) +
          rail(17, 123, 343) +
          auto(63, 123, 'clay', 1.2) +
          auto(253, 123, 'azure', 1.2) +
          vec(63, 78, 156, 78, '18 m/s', 110, 65, brick) +
          vec(253, 78, 315, 78, '12 m/s', 284, 65, blue) +
          tag(90, 28, '后车匀减速至停', brick) +
          tag(273, 28, '前车匀速', blue) +
          brace(101, 147, 215, '净间距 15 m', ink)
      )
    return plot(
      9,
      18,
      [3, 9],
      [0, 12, 18],
      ({ trace, pin, rule, shade, text }) => [
        shade(
          [
            [0, 18],
            [3, 12],
            [0, 12],
          ],
          warm
        ) + rule(3, 0, 3, 12),
        trace(
          [
            [0, 18],
            [9, 0],
          ],
          brick
        ) +
          trace(
            [
              [0, 12],
              [9, 12],
            ],
            blue
          ) +
          pin(3, 12) +
          text(7.2, 14, '前车', blue) +
          text(5, 4, '后车', brick) +
          text(3, 16, '同速', pine),
      ],
      '3 s 时两车最近，后车追近了 9 m',
      solved
    )
  })

  register('P02-3', 'P2024-广西-3', (v, solved) => {
    const stones = (y) =>
      ball(155, y, 16, 'slate') +
      ball(191, y, 20, 'sand') +
      p('M141 ' + (y - 6) + 'h68m-68 6h68m-68 6h68', honey, 2.4)
    if (!v)
      return picture(
        stones(45) +
          t(136, 18, '1 kg', edge) +
          t(209, 18, '2 kg', edge) +
          vec(174, 73, 174, solved ? 102 : 132, 'g = 10 m/s²', 238, 95, brick) +
          (solved ? stones(128) + tag(269, 134, '10 m/s', brick) : '') +
          note(solved ? '绑在一起下落，整体加速度仍为 g' : '两块石头绑紧，从静止释放', solved, 177),
        190
      )
    return picture(
      dash(52, 53, 310, 53) +
        ball(109, 53, 10, 'jade') +
        ball(231, 53, 10, 'clay') +
        label(109, 30, '甲 · 静止', teal) +
        label(231, 30, '乙 · 向下抛', brick) +
        vec(231, 64, 231, 92, '3 m/s', 270, 83, brick) +
        (solved
          ? dash(109, 64, 109, 123) +
            dash(231, 93, 231, 144) +
            ball(109, 123, 10, 'jade') +
            ball(231, 144, 10, 'clay') +
            dash(119, 123, 293, 123) +
            dash(241, 144, 293, 144) +
            dim(293, 123, 293, 144, plum) +
            label(319, 137, '6 m', plum)
          : tag(109, 106, '2 s 后', ink) + t(224, 136, '相差多高？', brick)) +
        note(solved ? '加速度相同，乙始终比甲快 3 m/s' : '同时出发，两球都只受重力', solved, 183),
      195
    )
  })
  register('P02-3', 'P2022-辽宁-12', (v, solved) => {
    const band = v ? 44 : 73
    const low = v ? 149 : 133
    if (!solved)
      return picture(
        panel(147, 25, 61, 141, 'azure') +
          r(150, 28, 55, 134, ice) +
          r(150, low - band, 55, band, ink) +
          panel(60, low - 10, 34, 20, 'slate') +
          panel(261, low - 10, 34, 20, 'slate') +
          r(94, low - 2, 167, 3, rust) +
          t(76, low - 18, '光源', edge, 13) +
          t(317, low - 18, '接收器', edge, 13) +
          dim(219, low - band, 219, low) +
          label(227, low - band / 2 + 4, v ? '1.20 cm' : '4.50 cm', ink, 13, 'start') +
          (v
            ? dim(219, low - 2 * band, 219, low - band) +
              label(227, low - 1.5 * band + 4, '1.20 cm', ink, 13, 'start')
            : '') +
          vec(113, 45, 113, 91, '下落', 113, 34, blue) +
          note(v ? '先遮光 0.040 s，接着透光 0.020 s' : '遮光带刚开始经过固定光束', false, 189),
        202
      )
    const X = (ms) => 52 + ms * (v ? 4.35 : 8.7)
    const first = v ? 40 : 30
    const bar = (a, b, text, c) =>
      r(X(a), 60, X(b) - X(a), 29, c) + t((X(a) + X(b)) / 2, 80, text, c === ink ? white : blue, 14)
    const mark = (ms, value) =>
      dash(X(ms), 50, X(ms), 60) +
      dash(X(ms), 92, X(ms), 111) +
      dot(X(ms), 92, 4, rust) +
      label(X(ms), 129, value, brick)
    return picture(
      t(180, 23, '以开始遮光为计时起点，单位为 ms', ink, 13) +
        bar(0, first, '遮光', ink) +
        (v ? bar(first, 60, '透光', ice) : '') +
        arrow(35, 92, 338, 92, ink, 1.6) +
        (v ? [0, 20, 40, 50, 60] : [0, 15, 30]).map((ms) => t(X(ms), 48, String(ms), ink, 13)).join('') +
        (v ? mark(20, '0.30 m/s') + mark(50, '0.60 m/s') : mark(15, '1.50 m/s')) +
        note(v ? '两段的中间时刻相隔 30 ms' : '这一段的平均速率等于 15 ms 时的速率', true, 162),
      175
    )
  })

  // Contact forces, elastic forces and equilibrium.
  const waterline = (y) => {
    return (
      r(0, y, 360, 26, '#b6e5e9') +
      rep(30, (i) => r(i * 12, y + (i % 2 ? 2 : -1), 12, 4, sea)) +
      rep(13, (i) => r(9 + 26 * i, y + 9 + (i % 3) * 4, 13, 2, ice))
    )
  }
  const coil = (x, y, h, n = 7) => g(x, y, spring(0, 0, h, 7, n), 90)
  const block = (x, y, w = 38, h = 24, col = 'slate') => panel(x - w / 2, y - h / 2, w, h, col)
  const post = (x, y, h) => panel(x - 5, y, 10, h, 'slate')
  const crown = (x, w, y = 10) => shelf(x - w / 2, y, x + w / 2, 9, 'slate')
  const markCut = (x, y) => p('M' + (x - 7) + ' ' + (y - 6) + 'l14 12m-14 0l14 -12', brick, 2.5)
  const pointer = (x, y, d, a, c = teal, width = 2.5) => arrow(x, y, ...xy(x, y, d, a), c, width, 8.4)
  const angle = (x, y, rad, a, b, s, off = 17, c = ink) =>
    arc(x, y, rad, a, b, c, 1.5) +
    label(...xy(x, y, rad + off, (a + b) / 2).map((z, i) => z + (i ? 4 : 0)), s, c, 13)
  const vessel = (x, y, k = 1, col = 'jade') =>
    g(
      x,
      y,
      tile(
        -39,
        -20,
        [
          '.........................00000.........',
          '...............000000000053330.........',
          '...............055555555543330.........',
          '...............054222254444440.........',
          '...............054222242222240.........',
          '...............044444444444440.........',
          '..00000000000004444444444444400000000..',
          '...055555555555555555555555555555550...',
          '...04444444444444444444444444444440....',
          '....033333333333333333333333333330.....',
          '.....0111111111111111111111111110......',
          '.....000000000000000000000000000.......',
        ],
        pal(col),
        2
      ),
      0,
      k
    )
  register('P03-1', 'P2022-浙江（6月）-3', (v, solved) => {
    if (!v)
      return picture(
        waterline(23) +
          r(0, 48, 360, 110, '#d7f3f3') +
          tile(
            152,
            63,
            [
              '00........000000......',
              '030.....0055444400....',
              '0430...054444443330...',
              '04430004444440333330..',
              '043333333333003333330.',
              '023333333333333333330.',
              '03220002222222222220..',
              '020....011111111100...',
              '00......000000000.....',
            ],
            pal('clay'),
            5
          ) +
          rep(5, (i) => o(285 + 8 * i, 88 - i * 11, 3 + (i % 2), white, sea, 1)) +
          vec(155, 86, 61, 86, '尾鳍推水', 91, 72, blue) +
          (solved ? vec(155, 90, 249, 90, '水推尾鳍', 203, 130, brick) : label(136, 125, '尾鳍', ink)) +
          note(solved ? '两力分属水和尾鳍，同时产生' : '鱼向右游，尾鳍向后拨水', solved, 178),
        191
      )
    return picture(
      waterline(125) +
        panel(24, 72, 135, 60, 'slate') +
        shelf(19, 68, 140) +
        label(85, 109, '浮台', ink) +
        p('M164 111H313L292 133H177Z', ink, 2.1, peach) +
        walker(211, 111, 2, -1) +
        r(159, 82, 46, 7, '#f1b687') +
        arrow(159, 83, 84, 83, brick) +
        tag(97, 50, '手推浮台', brick) +
        (solved ? arrow(159, 86, 234, 86, teal) + tag(238, 43, '浮台推手', teal) : '') +
        note(solved ? '同一处接触，两边的推力等大反向' : '手与浮台仍接触，两边质量相差很大', solved, 174),
      188
    )
  })
  register('P03-1', 'P2023-山东-2', (v, solved) => {
    if (!v) {
      const tray = (x, loaded) => {
        const y = loaded ? 135 : 100
        return (
          crown(x, 124) +
          [-43, 0, 43]
            .map(
              (u) =>
                coil(x + u, 19, y - 19, 9) + (!loaded && solved ? label(x + u, 61, '−1 N', teal, 13) : '')
            )
            .join('') +
          shelf(x - 64, y, x + 64, 9) +
          (loaded
            ? panel(x - 36, y - 15, 72, 15, 'azure') + tag(x, y - 18, '300 g', brick)
            : dash(x - 58, 135, x + 58, 135) +
              dim(x + 24, y + 1, x + 24, 135) +
              label(x - 11, 126, '1.0 cm', brick, 13))
        )
      }
      return picture(
        tray(88, true) +
          tray(269, false) +
          arrow(157, 82, 198, 82, brick) +
          note(solved ? '并联时三根弹簧的拉力各减少 1 N' : '取走盘子前后，比较托盘静止时的高度', solved, 172),
        185
      )
    }
    const hang = (x, add) => {
      const h = add ? 55 : 41
      return (
        crown(x, 102) +
        coil(x, 19, h) +
        dot(x, h + 19, 3) +
        coil(x, h + 19, h) +
        block(x, h * 2 + 29, 35, 20) +
        (add
          ? panel(x - 16, 2 * h + 39, 32, 17, 'ochre') +
            (solved
              ? rep(2, (i) => label(x + 59, 55 + i * h, '+2 cm', teal, 13))
              : label(x + 53, 163, '0.20 kg', brick, 13))
          : '')
      )
    }
    return picture(
      hang(94, false) +
        hang(244, true) +
        dash(92, 101, 221, 101) +
        arrow(144, 78, 194, 78, brick) +
        dim(214, 101, 214, 129) +
        label(184, 121, solved ? '4 cm' : '？', brick) +
        note(
          solved ? '每根弹簧的拉力都增加 2 N，增加的长度相加' : '在原有物体下再挂砝码，观察弹簧最下端',
          solved,
          193
        ),
      206
    )
  })
  register('P03-1', 'P2024-湖南-3', (v, solved) => {
    const x = solved ? 90 : 169
    const y = v ? 65 : 94
    return picture(
      crown(x, 123) +
        (v
          ? l(x, 19, x, 65, edge, 2.5) +
            coil(x, 80, 51) +
            ball(x, 142, 12, 'clay') +
            label(x + 49, 147, '乙  m', brick) +
            markCut(x, 36) +
            label(x + 37, 41, '剪断', brick, 13)
          : coil(x, 19, 62) +
            l(x, 97, x, 142, edge, 2.3) +
            block(x, 149, 39, 26, 'clay') +
            label(x + 39, 153, '3m', brick) +
            markCut(x, 122) +
            label(x + 37, 127, '剪断', brick, 13)) +
        ball(x, y, 15, 'jade') +
        label(x + 46, y + 5, v ? '甲  2m' : '3m', teal) +
        (solved
          ? split(184, 20, 138) +
            (v
              ? ball(267, 40, 8, 'jade') +
                vec(262, 40, 262, 84, '2mg', 235, 75, teal) +
                vec(272, 40, 272, 62, 'mg', 302, 62, brick) +
                ball(267, 132, 8, 'clay') +
                vec(267, 132, 267, 110, 'mg', 299, 112, brick) +
                vec(267, 132, 267, 154, 'mg', 299, 158, teal)
              : ball(267, 103, 10, 'jade') +
                vec(267, 103, 267, 27, '6mg', 296, 35, brick) +
                vec(267, 103, 267, 141, '3mg', 296, 141, teal))
          : '') +
        note(solved ? '剪断瞬间，弹簧长度和弹力来不及改变' : '剪断前，两个物体都静止', solved, 188),
      201
    )
  })
  register('P03-2', 'P2024-广西-2', (v, solved) => {
    if (!v)
      return picture(
        g(
          37,
          148,
          shelf(0, 0, 295, 13) +
            crate(77, 0, 64, 35) +
            crate(212, 0, 35, 64) +
            arrow(163, -37, 121, -37, brick) +
            (solved ? arrow(77, -20, 129, -20, teal) + arrow(212, -32, 264, -32, teal) : ''),
          -17
        ) +
          label(95, 66, '大面接触', edge) +
          label(245, 121, '小面接触', edge) +
          label(137, 23, '两箱都沿斜板下滑', brick) +
          note(solved ? '支持力和动摩擦因数相同，摩擦力相等' : '两箱完全相同，动摩擦因数相同', solved, 181),
        194
      )
    return picture(
      shelf(31, 129, 329, 11) +
        crate(168, 129, 87, 63) +
        vec(168, 46, 168, 66, '压力 20 N', 229, 49, brick) +
        label(167, 104, '80 N', ink) +
        vec(229, 109, 303, 109, '滑动', 265, 96, blue) +
        (solved
          ? vec(132, 125, 107, 125, '25 N', 85, 106, teal) + vec(140, 126, 140, 26, '100 N', 106, 59, plum)
          : '') +
        note(solved ? '向下压使支持力增至 100 N' : '箱子重 80 N，动摩擦因数为 0.25', solved, 171),
      184
    )
  })
  register('P03-2', 'P2022-江苏-1', (v, solved) =>
    picture(
      panel(19, 35, 322, 82, 'slate') +
        r(26, 42, 308, 67, ice) +
        rep(5, (i) => cloud(40 + i * 62, 66 + (i % 2) * 18, 0.4)) +
        post(103, 122, 34) +
        post(247, 122, 34) +
        shelf(59, 117, 294, 11) +
        panel(128, 101, 90, 16, v ? 'azure' : 'clay') +
        r(132, 105, 78, 8, v ? ink : ivory) +
        vec(128, 26, 248, 26, v ? '列车向右运动' : '列车向右加速', 188, 17, blue) +
        (v
          ? vec(237, 73, 115, 73, '制动加速度 2.0 m/s²', 176, 62, brick)
          : tag(176, 69, '书与桌面相对静止', edge)) +
        (solved
          ? v
            ? vec(170, 109, 64, 109, '1 N', 74, 99, teal)
            : vec(170, 109, 276, 109, '静摩擦力', 279, 95, teal)
          : '') +
        note(
          solved
            ? v
              ? '实际只需向左 1 N，未达上限'
              : '最大静摩擦力恰好提供所需加速度'
            : v
              ? '平板电脑相对桌面没有滑动'
              : '最大静摩擦力是支持力的 0.40 倍',
          solved,
          182
        ),
      195
    )
  )
  register('P03-2', 'P2022-浙江（1月）-5', (v, solved) => {
    const y = v ? 52 : 129,
      sign = v ? 1 : -1,
      x = 138,
      u = x + 112,
      z = y + sign * 84
    return picture(
      (solved
        ? dot(x, y, 6, edge)
        : shelf(22, 154, 338, 10) +
          panel(60, v ? 47 : 102, 78, v ? 107 : 52, 'slate') +
          label(99, v ? 117 : 135, '100 N', ink)) +
        dash(x, y, u + 65, y) +
        angle(x, y, 30, 0, sign * 36.87, 'θ', 21) +
        vec(x, y, u, z, 'F', u + 15, z + 4, brick) +
        (solved
          ? arrow(x, y, u, y, teal) +
            label(212, y - 16 * sign + 5, '0.8F', teal) +
            vec(u, y, u, z, '0.6F', 282, (y + z) / 2 + 5, blue) +
            tag(75, v ? 120 : 58, v ? '支持力增加' : '支持力减小', plum, 13)
          : tag(65, 28, v ? '向下推' : '向上拉', brick)) +
        note(
          solved
            ? v
              ? '支持力等于 100 N 加上 0.6F'
              : '支持力等于 100 N 减去 0.6F'
            : '沿水平面匀速滑动，sin θ = 0.6',
          solved,
          188
        ),
      201
    )
  })

  function vesselTop(x, y, col = 'jade', k = 1, dir = 0) {
    return g(
      x,
      y,
      tile(
        -26,
        -9,
        [
          '000000000000000000000.....',
          '05444444444444444444300...',
          '0433333333333333333333200.',
          '04333333333333333333332220',
          '04333333333333333333333220',
          '04333333333333333333332220',
          '0433333333333333333333200.',
          '04322222222222222222200...',
          '000000000000000000000.....',
        ],
        pal(col),
        2
      ) +
        panel(-18, -7, 17, 14, 'slate') +
        r(-8, -5, 5, 9, ice),
      dir,
      k
    )
  }
  register('P03-3', 'P2022-辽宁-4', (v, solved) => {
    if (v) {
      const show = (x, degrees) => {
        const [u, y] = xy(x, 26, 78, 90 - degrees)
        const dx = u - x
        return (
          crown(x, 155, 17) +
          poly(
            [
              [x - dx, 26],
              [x, y],
              [u, 26],
            ],
            edge,
            2.4
          ) +
          dash(x, 25, x, y) +
          dot(x, y, 3) +
          angle(x, y, 23, -90, -90 + degrees, degrees + '°', 16) +
          l(x, y, x, y + 18) +
          ball(x, y + 27, 12, 'ochre') +
          panel(x - 11, y + 7, 22, 11, 'slate') +
          (solved ? pointer(x, y, 28 / Math.cos((degrees * Math.PI) / 180), degrees - 90, brick) : '')
        )
      }
      return picture(
        show(88, 30) +
          show(272, 60) +
          split(180) +
          note(solved ? '每根绳都分担一半重力，越偏离竖直拉力越大' : '两幅图用虚线标出竖直方向', solved, 178),
        191
      )
    }
    const x = 197,
      y = 111
    return picture(
      crown(155, 300) +
        poly(
          [
            [x - 92 * Math.sqrt(3), 19],
            [x, y],
            [x + 92 / Math.sqrt(3), 19],
          ],
          edge,
          2.4
        ) +
        dash(x, y, x, 19) +
        angle(x, y, 30, -150, -90, '60°', 18) +
        angle(x, y, 45, -90, -60, '30°', 21) +
        l(x, y, x, 138) +
        dot(x, y, 3) +
        rep(4, (i) =>
          poly(
            [
              [181, 133 + 7 * i],
              [186, 130 + 6 * i],
              [197, 136 + 2 * i],
              [208, 130 + 6 * i],
              [213, 133 + 7 * i],
            ],
            edge,
            1.7
          )
        ) +
        ball(197, 141, 10, 'iris') +
        dot(193, 137, 1.8, white) +
        dot(201, 137, 1.8, white) +
        label(92, 36, '左丝', teal) +
        label(267, 59, '右丝', brick) +
        (solved
          ? pointer(x, y, 46, -150, teal) +
            pointer(x, y, 46 * Math.sqrt(3), -60, brick) +
            dash(x - 23 * Math.sqrt(3), y - 23, x - 23 * Math.sqrt(3), y) +
            dash(x + 23 * Math.sqrt(3), y - 69, x + 23 * Math.sqrt(3), y) +
            pointer(x, y, 23 * Math.sqrt(3), 180, teal) +
            pointer(x, y, 23 * Math.sqrt(3), 0, brick)
          : '') +
        note(solved ? '两根蛛丝的拉力在水平方向恰好抵消' : '蜘蛛静止，角度均从竖直方向量起', solved, 175),
      188
    )
  })
  register('P03-3', 'P2024-湖北-6', (v, solved) => {
    const scene =
      r(0, 0, 360, 173, ice) + rep(32, (i) => r(12 + ((i * 37) % 304), 8 + ((i * 83) % 147), 18, 2, white))
    if (!v) {
      const x = solved ? 145 : 120,
        d = 68
      return picture(
        scene +
          (solved ? dot(x, 86, 5, ink) : vesselTop(88, 86, 'ochre', 1.4)) +
          [30, -30]
            .map((a) => {
              const [u, z] = xy(x, 86, 133, a)
              return (
                l(x, 86, u, z, edge, 2) +
                vesselTop(u + 25, z, 'jade') +
                angle(x, 86, 37, 0, a, '30°', 17) +
                (solved
                  ? pointer(x, 86, d, a, teal) + dash(...xy(x, 86, d, a), x + (d * Math.sqrt(3)) / 2, 86)
                  : '')
              )
            })
            .join('') +
          dash(x, 86, 312, 86) +
          vec(242, 86, 318, 86, '航向', 287, 74, blue) +
          (solved
            ? pointer(x, 86, d * Math.sqrt(3), 180, brick) + label(65, 72, 'f', brick)
            : vec(53, 86, 12, 86, 'f', 32, 74, brick) + label(84, 123, '货船', edge)) +
          (solved ? label(193, 139, 'T', teal) + label(193, 40, 'T', teal) : '') +
          note(solved ? '沿航向的两个分力之和等于阻力 f' : '从上方看，缆绳对称分布在航向两侧', solved, 191),
        204
      )
    }
    const x = 184,
      y = 91
    return picture(
      scene +
        (solved ? dot(x, y, 6, ink) : vesselTop(x, y, 'ochre')) +
        vec(x, y, x - 60, y, '300 N', 97, 94, blue) +
        pointer(x, y, 80, 240, brick) +
        label(solved ? x - 129 : x - 75, y - 57, '400 N', brick) +
        angle(x, y, 24, 180, 240, '60°', 16) +
        vec(238, 44, 318, 44, '航向', 278, 33, blue) +
        (solved
          ? arrow(x - 60, y, x - 100, y - 40 * Math.sqrt(3), brick, 1.6, 7, '4 4') +
            dash(x - 40, y - 40 * Math.sqrt(3), x - 100, y - 40 * Math.sqrt(3)) +
            arrow(x, y, x + 100, y + 40 * Math.sqrt(3), teal, 2.7) +
            label(286, 130, '推力', teal)
          : '') +
        note(solved ? '推力需要抵消阻力与绳拉力的合力' : '绳的拉力与航向的反方向成 60°', solved, 192),
      205
    )
  })
  register('P03-3', 'P2026-四川-10', (v, solved) => {
    const radius = v ? 56 : 91,
      y = v ? 70 : 159
    const side = (sign) => {
      const angleN = -90 + sign * (v ? -45 : 30)
      const angleF = -90 + sign * (v ? 45 : -60)
      const [x, z] = xy(180, y, radius, angleN + (v ? 180 : 0))
      const base = v ? g(x, z, panel(-26, 0, 52, 15, 'slate'), -sign * 45) : ball(x, z, 8, 'sand')
      return (
        base +
        dash(x, z, x, z - 62) +
        (v ? dash(x, z, 180, y) : dash(180, y, x, z)) +
        pointer(x, z, v ? 48 : 60, angleN, teal) +
        (sign === 1 ? angle(x, z, 22, -90, angleN, v ? '45°' : '30°', 18) : '') +
        (v ? label(x - sign * 20, z + 2, 'N', teal) : label(x + sign * 51, z - 41, 'N', teal)) +
        (solved ? pointer(x, z, v ? 48 * (Math.SQRT2 - 1) : 60 / Math.sqrt(3), angleF, brick, 3.4) : '')
      )
    }
    return picture(
      (v
        ? o(180, y, radius, ice, blue, 2) + dot(180, y, 3, blue)
        : f('M89 159a91 91 0 0 1 182 0Z', ice) +
          arc(180, y, radius, 180, 360, blue, 2.2) +
          rail(63, 159, 297, 8)) +
        side(-1) +
        side(1) +
        (v ? label(180, 40, '400 N', ink) : label(180, 140, '半球', blue)) +
        (solved
          ? tag(v ? 299 : 61, v ? 101 : 115, '静摩擦力', brick, 13) +
            (v ? l(257, 100, 241, 95, brick, 1.3) : l(94, 110, 156, 68, brick, 1.3))
          : '') +
        note(
          solved
            ? '橙色箭头表示静摩擦力，竖直分力向上'
            : v
              ? '两只夹爪从下方托球，N 为法向支持力'
              : '只画两手的接触点和支持力',
          solved,
          191
        ),
      204
    )
  })

  register('P04-1', 'P2022-上海-11', (v, solved) => {
    if (!v)
      return picture(
        r(0, 0, 360, 167, ice) +
          cloud(19, 36, 0.9) +
          cloud(250, 55, 0.8) +
          g(
            133,
            63,
            p('M-53 0 A53 53 0 0 1 53 0 Z', brick, 1.8, peach) +
              p('M-31 0Q-30 -54 0 -53Q30 -54 31 0Z', brick, 1.6, sun) +
              [-53, -30, 0, 30, 53].map((x) => l(x, 0, x / 4, 48, edge, 1.3)).join('') +
              panel(-19, 46, 38, 24, 'slate') +
              panel(-10, 51, 20, 12, 'azure')
          ) +
          vec(62, 77, 62, 143, 'v', 44, 110, blue) +
          (solved
            ? dot(260, 95, 5, ink) +
              vec(260, 95, 260, 26, '阻力', 296, 34, teal) +
              vec(260, 95, 260, 143, '重力', 296, 142, brick)
            : tag(258, 109, '正在减速下落', blue)) +
          note(solved ? '合力向上，阻力大于重力' : '以伞和返回舱为整体', solved, 188),
        201
      )
    return picture(
      split(180, 14, 143) +
        [140, 110]
          .map((res, i) => {
            const x = 81 + i * 179
            return (
              panel(x - 16, 78, 32, 25, 'ochre') +
              r(x - 12, 83, 13, 11, ink) +
              vec(x, 80, x, 80 - 0.4 * res, res + ' N', x + 35, 35, teal) +
              vec(x, 103, x, 143, solved ? '100 N' : '重力', x + 33, 146, brick) +
              (solved ? tag(x + 49, 83, i ? '↑ 10 N' : '↑ 40 N', plum, 13) : '')
            )
          })
          .join('') +
        note(solved ? '紫色标出合力，都是向上' : '同一台探空仪先后两次的受力', solved, 177),
      190
    )
  })
  register('P04-1', 'P2025-广西-12', (v, solved) => {
    return picture(
      rep(2, (i) => {
        const y = 65 + i * 78,
          end = v && !i ? 126 : 306
        return (
          rail(26, y, 337, 8) +
          cart(66, y, i ? 'azure' : 'jade', i ? '乙' : '甲', 1) +
          dash(end, y - 51, end, y) +
          brace(66, y - 37, end, v ? (i ? '4 m' : '1 m') : '位移相同', ink, -8) +
          (v
            ? label(i ? 190 : 203, y - 13, i ? '质量 m' : '质量 4m', blue)
            : label(249, y - 13, i ? '1.5 s' : '1.0 s', blue)) +
          (solved && !v ? arrow(98, y - 20, 98 + (i ? 48 : 108), y - 20, brick) : '')
        )
      }) +
        note(
          solved
            ? v
              ? '质量与位移的乘积相同，合力相同，用时相同'
              : '合力比等于时间比平方的倒数'
            : v
              ? '从静止出发，两车所受合力相同'
              : '从静止出发，两车质量相同',
          solved,
          178
        ),
      191
    )
  })
  function horizontalPulley(v, solved) {
    return (
      rail(20, 88, 242, 10) +
      post(212, 97, 50) +
      rail(193, 146, 230, 7) +
      p('M223 93L254 80', ink, 6) +
      pulley(254, 80, 14) +
      cart(88, 88, 'jade') +
      l(114, 66, 254, 66, ink, 2) +
      l(268, 80, 268, 127, ink, 2) +
      arc(254, 80, 14, -90, 0, ink, 2) +
      (v
        ? rep(3, (i) => block(69 + 19 * i, 52, 17, 13, 'ochre')) +
          p('M240 139L268 116L296 139', edge, 1.6) +
          panel(238, 138, 61, 8, 'slate') +
          block(268, 132, 19, 12, 'ochre') +
          (solved
            ? tag(143, 25, '总质量 M 不变', blue) + vec(268, 146, 268, 169, 'G', 293, 165, brick)
            : p('M118 40Q263 -29 318 78', teal, 1.5, 'none', '4 3') +
              arrow(318, 78, 310, 122, teal, 1.7) +
              label(211, 37, '转移砝码', teal))
        : block(268, 133, 26, 28, 'slate') +
          label(86, 47, '0.32 kg', ink) +
          label(314, 135, '0.080 kg', ink) +
          (solved
            ? vec(114, 66, 190, 66, '0.64 N', 156, 57, brick) + tag(119, 126, '加速度 2 m/s²', teal)
            : '')) +
      (solved ? arrow(201, 49, 250, 49, teal) + arrow(287, 82, 287, 111, teal) : '')
    )
  }
  register('P04-1', 'P2024-江西-11', (v, solved) =>
    picture(
      horizontalPulley(v, solved) +
        note(
          solved
            ? v
              ? '驱动力是 G，加速度为 G/M'
              : '整体求加速度，再单看小车的水平拉力'
            : v
              ? '把车上的砝码逐个移到悬盘'
              : '绳绷紧，车在光滑轨道上',
          solved,
          188
        ),
      201
    )
  )
  register('P04-2', 'P2025-浙江（1月）-3', (v, solved) => {
    const athlete = tile(
      135,
      43,
      [
        '00..............00',
        '03..............30',
        '030....0000....030',
        '030...033330...030',
        '030...032230...030',
        '030...033330...030',
        '.030..033330..030.',
        '..030..0000..030..',
        '...002222222200...',
        '.....05555550.....',
        '.....05555550.....',
        '.....05555550.....',
        '.....05555550.....',
        '.....05555550.....',
        '.....02222220.....',
        '.....02222220.....',
        '.....02200220.....',
        '.....02200220.....',
        '....0220..0220....',
        '....0220..0220....',
        '....0220..0220....',
        '...02220..02220...',
        '..000000..000000..',
      ],
      [ink, edge, '#235475', '#ffd497', ice, teal],
      5
    )
    return picture(
      shelf(32, 158, 328, 8, 'slate') +
        athlete +
        rail(62, 34, 298, 10) +
        [74, 94, 250, 270].map((x) => panel(x, 17, 16, 45, 'clay')).join('') +
        vec(44, 88, 44, 24, 'v', 27, 60, blue) +
        (v ? label(180, 22, '40 kg', ink) + label(109, 127, '600 N', ink) : '') +
        (solved
          ? v
            ? vec(314, 34, 314, 89, 'a', 333, 72, brick) +
              label(273, 127, '支持力', teal) +
              label(273, 148, '920 N', teal)
            : vec(314, 89, 314, 34, 'a', 333, 59, brick) + tag(276, 142, '支持力增大', teal)
          : '') +
        note(
          solved
            ? v
              ? '杠铃向上减速，加速度向下'
              : '杠铃向上加速，地面的支持力大于总重力'
            : v
              ? '杠铃上升得越来越慢，身体重心高度不变'
              : '杠铃上升得越来越快，身体重心高度不变',
          solved,
          188
        ),
      202
    )
  })
  register('P04-2', 'P2023-福建-5', (v, solved) => {
    if (!v)
      return picture(
        rail(10, 103, 349, 10) +
          r(32, 90, 286, 4, ink) +
          rep(4, (i) => cart(42 + i * 68, 103, 'jade', ['四', '三', '二', '一'][i], 0.9)) +
          auto(313, 103, 'clay', 0.91) +
          vec(206, 36, 328, 36, '匀加速', 266, 27, blue) +
          [76, 212]
            .map(
              (x, i) =>
                dash(x, 58, x, 122, brick, 1.6) + label(x, 53, i ? '一、二之间' : '三、四之间', brick, 13)
            )
            .join('') +
          (solved ? brace(14, 129, 76, '一节', teal) + brace(14, 156, 212, '三节', teal) : '') +
          note(solved ? '连接处拉力只需带动它后面的拖车' : '拖车质量都相同，右端是车头', solved, 198),
        211
      )
    return picture(
      rail(21, 115, 339, 10) +
        cart(99, 115, 'jade', '', 1.15) +
        auto(222, 115, 'clay', 1.1) +
        l(131, 99, 188, 99, ink, 3) +
        label(99, 60, solved ? '200 kg' : '2000 N', ink) +
        label(214, 60, '100 kg', ink) +
        vec(67, 95, 57, 95, '30 N', 44, 82, blue) +
        vec(258, 95, 338, 95, '240 N', 318, 82, brick) +
        (solved
          ? vec(132, 99, 188.67, 99, '170 N', 154, 83, teal) + tag(179, 29, '加速度 0.70 m/s²', pine)
          : '') +
        note(
          solved ? '后车要克服 30 N 的阻力，同时向右加速' : '只标外力方向，两节车一起向右加速',
          solved,
          156
        ),
      170
    )
  })
  register('P04-4', 'P2025-江苏-10', (v, solved) =>
    picture(
      rail(23, 139, 337, 9) +
        shelf(65, 125, 290, 14) +
        panel(65, 66, 14, 60, 'sand') +
        panel(276, 66, 14, 60, 'sand') +
        crate(175, 125, 54, 39, 'azure') +
        vec(83, 38, 266, 38, v ? '箱子向右减速' : '箱子向右加速', 175, 26, blue) +
        (v
          ? label(175, 108, '2 kg', ink) + tag(175, 67, '已经同速', edge)
          : vec(175, 79, 93, 79, '相对箱底左滑', 141, 68, brick)) +
        (solved
          ? v
            ? vec(160, 120, 103, 120, '3 N', 117, 108, teal)
            : vec(193, 120, 255, 120, '摩擦力', 239, 109, teal)
          : '') +
        note(
          solved
            ? v
              ? '箱底靠静摩擦力带着物块一起减速'
              : '对小块来说，箱底相对它向右滑'
            : v
              ? '最大静摩擦力为 4 N'
              : '物块没有碰到侧壁',
          solved,
          173
        ),
      186
    )
  )
  register('P04-4', 'P2024-辽宁-10', (v, solved) => {
    if (!solved) {
      const x = v ? 62 : 296
      return picture(
        shelf(43, 109, 315, 20) +
          rail(25, 129, 334, 10) +
          crate(x, 109, 38, 33, 'jade') +
          (v
            ? vec(x, 60, x + 200, 60, '小块 5 m/s', 164, 46, brick) +
              vec(100, 119, 140, 119, '长板 1 m/s', 207, 124, blue)
            : vec(x, 60, x - 113, 60, '小块 2 m/s', 236, 46, brick) +
              vec(73, 119, 186, 119, '长板 2 m/s', 239, 124, blue)) +
          note(v ? '两者都向右，初速度不同' : '初始时小块和长板反向运动', false, 170)
      )
    }
    return v
      ? plot(
          1,
          5,
          [1],
          [0, 1, 2, 5],
          ({ trace, pin, text, shade, rule }) => [
            shade(
              [
                [0, 5],
                [1, 2],
                [0, 1],
              ],
              warm
            ) +
              rule(0, 2, 1, 2) +
              rule(1, 2, 1, 0),
            trace(
              [
                [0, 5],
                [1, 2],
              ],
              brick
            ) +
              trace(
                [
                  [0, 1],
                  [1, 2],
                ],
                blue
              ) +
              pin(1, 2) +
              text(0.71, 4.1, '小块', brick) +
              text(0.77, 0.9, '长板', blue) +
              text(0.25, 2.8, '2 m', plum),
          ],
          '两条线围出的面积就是小块相对长板的位移',
          true
        )
      : plot(
          1,
          2,
          [1],
          [-2, 0, 1, 2],
          ({ trace, pin, rule, text }) => [
            rule(0, 1, 1, 1) + rule(1, 0, 1, 1),
            trace(
              [
                [0, -2],
                [1, 1],
              ],
              brick
            ) +
              trace(
                [
                  [0, 2],
                  [1, 1],
                ],
                blue
              ) +
              pin(1, 1) +
              text(0.8, -1, '小块', brick) +
              text(0.7, 1.9, '长板', blue),
          ],
          '1 s 时两条图线相交，速度均为 1 m/s',
          true,
          { yMin: -2 }
        )
  })

  // Component motion, taut strings and two-dimensional projectile paths.
  register('P05-1', 'P2022-辽宁-1', (v, solved) => {
    if (!v)
      return picture(
        rail(24, 17, 340, 10) +
          rail(24, 136, 340, 10) +
          tint(0.48, post(66, 26, 112)) +
          post(282, 26, 112) +
          dash(66, 36, 282, 36) +
          vec(66, 126, 282, 126, '向东 12 m', 165, 117, blue) +
          vec(282, 126, 282, 36, '向北 5 m', 315, 87, brick) +
          block(66, 126, 22, 16, 'azure') +
          block(282, 36, 22, 16, 'clay') +
          (solved ? vec(66, 126, 282, 36, '13 m', 150, 69, teal) : '') +
          note(solved ? '起点连到终点，得到对地位移' : '灰色桥架为初始位置，上北右东', solved, 175),
        188
      )
    return picture(
      r(0, 20, 360, 116, ice) +
        shelf(0, 15, 360, 9, 'slate') +
        shelf(0, 136, 360, 11, 'slate') +
        dim(46, 24, 46, 136) +
        label(45, 84, '60 m', ink) +
        vesselTop(123, 124, 'jade', 0.55, -90) +
        vec(123, 122, 123, 50, '4 m/s', 94, 69, blue) +
        vec(257, 79, 311, 79, '3 m/s', 284, 65, brick) +
        label(283, 41, '北岸', edge) +
        label(283, 130, '南岸', edge) +
        (solved
          ? arrow(123, 136, 207, 24, teal) +
            dash(207, 24, 207, 136) +
            brace(123, 28, 207, '45 m', teal, -12) +
            label(164, 114, '15 s', teal)
          : '') +
        note(solved ? '船头一直向北，实际航线斜向东北' : '船头朝北，河水向东流', solved, 176),
      189
    )
  })
  register('P05-1', 'P2025-黑吉辽内-6', (v, solved) => {
    if (!v) {
      const y = 44 + 55 * Math.sqrt(3)
      return picture(
        rail(44, 38, 316, 12) +
          poly(
            [
              [125, 44],
              [180, y],
              [235, 44],
            ],
            edge,
            2.4
          ) +
          block(125, 44, 20, 17, 'ochre') +
          block(235, 44, 20, 17, 'ochre') +
          p('M180 ' + y + 'v14a8 8 0 1 0 8 -8', edge, 3) +
          dot(180, y, 4) +
          angle(125, 44, 27, 0, 60, '60°', 12) +
          (solved
            ? arrow(125, 44, 125 + 31 * Math.sqrt(3), 44, blue) +
              arrow(235, 44, 235 - 31 * Math.sqrt(3), 44, blue) +
              pointer(125, 44, (31 * Math.sqrt(3)) / 2, 60, plum, 3.4) +
              pointer(180, y, (31 * Math.sqrt(3)) / 2, 60, plum, 3.4) +
              tag(77, 131, '沿绳分量相等', plum, 13)
            : arrow(90, 20, 143, 20, blue) + arrow(270, 20, 217, 20, blue)) +
          vec(180, y, 180, y + 31, 'u', 154, 169, brick) +
          note(solved ? '上端速率乘 cos 60° 等于 u 乘 cos 30°' : '两端相向运动，挂钩竖直下降', solved, 199),
        212
      )
    }
    const a = -28,
      b = 11
    const [u, z] = xy(274, 48, b, a - 90)
    const x = 94,
      y = z + (x - u) * Math.tan((a * Math.PI) / 180)
    return picture(
      waterline(144) +
        pier(279, 64, 81, 84) +
        post(274, 49, 43) +
        l(x, y, u, z, edge, 2.2) +
        l(274, 37, 346, 37, edge, 2.2) +
        pulley(274, 48, b) +
        vessel(62, 141, 0.94) +
        dot(x, y, 4, ink) +
        dash(x, y, 257, y) +
        angle(x, y, 62, a, 0, 'θ', 19) +
        vec(281, 25, 337, 25, '收绳', 309, 17, blue) +
        (solved
          ? arrow(x, y, x + 125, y, brick) +
            pointer(x, y, 125 * Math.cos((a * Math.PI) / 180), a, teal) +
            dash(x + 125, y, ...xy(x, y, 125 * Math.cos((a * Math.PI) / 180), a)) +
            label(97, 90, '沿绳分量不变', teal, 13)
          : arrow(117, 150, 226, 150, brick)) +
        note(
          solved ? '靠岸时 θ 增大，船速 v 满足 v cos θ = 收绳速率' : '绳绷紧，船朝右水平靠岸',
          solved,
          193
        ),
      206
    )
  })
  register('P05-3', 'P2024-江苏-4', (v, solved) => {
    const y = 139
    const jet = (x, d, h, col, color) => {
      const shown = v && !solved ? 0.45 : 1
      const start = curve((s) => [x + s * d, y - 4 * h * s * (1 - s)], 0, shown, col, 2.7, 64, '5 3')
      return (
        start +
        g(x, y, panel(-19, -5, 20, 10, 'slate'), -50) +
        (shown === 1 ? ball(x + d / 2, y - h, 5, color) : '') +
        (!v && solved
          ? vec(x + d / 2, y - h, x + d / 2, y - h + 33, 'g', x + d / 2 + 15, y - h + 25, brick)
          : '')
      )
    }
    return picture(
      r(0, y, 360, 21, ice) +
        dash(24, y, 337, y) +
        jet(48, v ? 156 : 132, v ? 84 : 58, teal, 'jade') +
        jet(95, v ? 234 : 226, v ? 84 : 111, blue, 'azure') +
        (v
          ? solved
            ? brace(48, 149, 204, '2 份', teal) + brace(95, 176, 329, '3 份', blue)
            : tag(190, 22, '竖直初速度相同，图示为上升段', edge, 13)
          : label(111, 44, '最高点', teal, 13) + label(274, 46, '最高点', blue, 13)) +
        note(
          solved
            ? v
              ? '飞行时间相同，射程与水平初速度成正比'
              : '最高点仍受重力，加速度相同'
            : v
              ? '两滴水都要落回喷口所在的水平面'
              : '两个喷口同高，两股水柱最高点不同',
          solved,
          v && solved ? 220 : 184
        ),
      v && solved ? 232 : 196
    )
  })
  register('P05-3', 'P2024-山东-12', (v, solved) => {
    const dx = v ? 9 : 24,
      dy = v ? 3.75 : 4,
      scale = v ? 21 : 8.3
    const k = v ? 6 : 12,
      tEnd = dx / k
    const x = 66,
      y = v ? 68 : 84,
      u = x + scale * dx,
      z = y + scale * dy
    return picture(
      coast(173) +
        pier(0, y, x, 173 - y) +
        (v
          ? panel(u, z, 360 - u, 173 - z, 'azure') + dim(310, y, 310, z) + label(308, (z + y) / 2, '3.75 m')
          : solved
            ? tint(0.38, pier(u, z, 360 - u, 173 - z))
            : dash(u, 30, u, 160, teal) + tag(u, 38, '平台边缘', teal)) +
        dash(x, y, 333, y) +
        (solved
          ? curve(
              (t) => [x + k * t * scale, y + scale * (5 * t * t - (v ? 5 : 8) * t)],
              0,
              tEnd,
              teal,
              2.5,
              48,
              '5 3'
            ) +
            ball(u, z, 5, 'clay') +
            (!v
              ? arrow(u, z, u + 43, z + 43, brick) + dash(u, z, u + 62, z) + angle(u, z, 26, 0, 45, '45°', 24)
              : '')
          : '') +
        vec(x, y, x + (v ? 60 : 84), y, v ? '6 m/s' : '12 m/s', x + 54, y + 20, blue) +
        (v && !solved
          ? dash(x, y, x, 17, brick, 2) + label(44, 37, '？', brick)
          : vec(x, y, x, v ? y - 50 : y - 56, v ? '5 m/s' : '8 m/s', 34, 42, brick)) +
        ball(x, y, 6, 'clay') +
        brace(x, 163, u, dx + ' m', ink, -7) +
        note(
          solved
            ? v
              ? '飞行 1.5 s，竖直位移为 −3.75 m'
              : '到达时水平向右和竖直向下的分速度等大'
            : v
              ? '落点比起点低，向上为正'
              : '给出水平间距，平台高度待定',
          solved,
          193
        ),
      206
    )
  })

  // Circular motion. Gear circumferences are pitch circles. A belt follows
  // common outer tangents and the intervening arcs on the two pulleys.
  function cog(x, y, radius, n, angle, col) {
    const [a, b, c, d, e] = pal(col)
    return (
      rep(n, (i) => g(x, y, panel(-4, -radius - 5, 8, 13, col, 1), angle + (i * 360) / n)) +
      o(x, y, radius - 4, c, a, 2) +
      o(x, y, radius - 10, d, b, 2) +
      rep(5, (i) => dot(...xy(x, y, radius * 0.45, i * 72 + angle), radius * 0.14, b)) +
      o(x, y, 8, e, a, 2) +
      wheel(x, y, 6) +
      arc(x, y, radius, 0, 360, ink, 1.35, '3 3')
    )
  }
  function twoWheels(x, u, y, r, R) {
    const a = (Math.acos((r - R) / (u - x)) * 180) / Math.PI
    return (
      pulley(x, y, r) +
      pulley(u, y, R) +
      [-a, a].map((d) => l(...xy(x, y, r, d), ...xy(u, y, R, d), ink, 3.1)).join('') +
      arc(x, y, r, a, 360 - a, ink, 3.1) +
      arc(u, y, R, -a, a, ink, 3.1)
    )
  }
  register('P06-1', 'P2024-辽宁-2', (v, solved) => {
    const r = v ? 21 : 25.2,
      R = 63,
      x = 145,
      y = 87
    const [a, b] = xy(x, y, r, -30)
    const [u, z] = xy(x, y, R, 35)
    return picture(
      (v
        ? o(x, y, 73, ink, edge, 1.6) +
          rep(8, (i) => o(x, y, 23 + i * 6, 'none', edge, 1)) +
          o(x, y, 15, sun, light)
        : o(x, y, 73, '#f5ad69', brick, 2) +
          arc(x - 74, y, 98, -45, 45, brick, 1.5) +
          arc(x + 74, y, 98, 135, 225, brick, 1.5) +
          l(x - 73, y, x + 73, y, brick) +
          l(x, y - 73, x, y + 73, brick)) +
        arcArrow(x, y, 82, 212, 300, teal) +
        l(x, y, a, b, white, 2) +
        l(x, y, u, z, white, 2) +
        dot(x, y, 4, white) +
        ball(a, b, 6, 'jade') +
        ball(u, z, 6, 'clay') +
        dash(a + 5, b, 225, b) +
        dash(u + 6, z, 225, z) +
        label(272, b + 4, v ? '甲  3 cm' : '4 cm', teal) +
        label(272, z + 4, v ? '乙  9 cm' : '10 cm', brick) +
        (solved && v ? arrow(a, b, x, y, mint, 2.6, 6) + arrow(u, z, x, y, peach, 2.6, 6) : '') +
        note(
          solved
            ? v
              ? '向心加速度指向轴心，大小之比等于半径之比'
              : '在同一时间内，两点绕轴转过相同的角度'
            : '沿转轴看，两点到轴心的距离不同',
          solved,
          184
        ),
      197
    )
  })
  register('P06-1', 'P2026-天津-5', (v, solved) => {
    if (!v)
      return picture(
        cog(111, 91, 60, 24, 0, 'jade') +
          cog(211, 91, 40, 16, 11.25, 'ochre') +
          arcArrow(111, 91, 75, 165, 288, teal) +
          (solved ? arcArrow(211, 91, 54, 65, -58, brick) : '') +
          label(111, 96, '甲', ink) +
          label(211, 96, '乙', ink) +
          label(161, 22, '2 圈/秒', teal, 13) +
          label(298, 65, solved ? '3 圈/秒' : '？', brick, 13) +
          label(298, 115, '半径', edge, 13) +
          label(298, 135, '3 ∶ 2', edge) +
          note(solved ? '啮合处的节圆线速度相同，转向相反' : '从同一侧看，虚线为节圆', solved, 183),
        196
      )
    return picture(
      twoWheels(92, 255, 92, 60, 20) +
        pulley(255, 92, 10) +
        l(265, 92, 265, 155, brick, 2.5) +
        label(92, 97, '12 cm', ink) +
        label(251, 54, '4 cm', blue) +
        label(308, 92, '2 cm', brick) +
        dash(265, 92, 289, 89) +
        arcArrow(92, 92, 71, 196, 90, teal) +
        label(143, 24, '0.60 m/s', teal) +
        (solved
          ? vec(285, 148, 285, 112, '0.30 m/s', 318, 158, brick) + tag(217, 140, '同轴', blue, 13)
          : '') +
        note(
          solved ? '卷筒与小轮同轴，半径减半，边缘速率减半' : '皮带不打滑，橙线为卷筒上的绳子',
          solved,
          183
        ),
      196
    )
  })
  register('P06-1', 'P2022-山东-8', (v, solved) => {
    const road = (...a) => arc(...a, edge, 17) + arc(...a, white, 1.6, '6 5')
    if (v)
      return picture(
        l(32, 72, 202, 72, edge, 17) +
          dash(32, 72, 202, 72, white, 1.5, '6 5') +
          road(202, 169, 97, -90, -10) +
          auto(60, 67, 'jade', 0.86) +
          vec(91, 45, 155, 45, '6 m/s', 120, 31, blue) +
          dash(202, 35, 202, 159) +
          label(202, 24, '弯道入口', ink) +
          l(202, 169, ...xy(202, 169, 96, -49), teal) +
          label(244, 136, '8 m', teal) +
          label(196, 109, solved ? '入口最多 4 m/s' : '弯内匀速', brick) +
          note(
            solved ? '先求入弯速率的上限，再算直道制动距离' : '仅示意弯道位置，弯内向心加速度不超过 2 m/s²',
            solved,
            189
          ),
        202
      )
    return picture(
      road(133, 40, 26, 90, 186) +
        road(133, 170, 104, -90, -7) +
        dot(133, 40, 3) +
        dot(133, 170, 3) +
        dash(133, 40, 133, 170) +
        l(133, 170, ...xy(133, 170, 104, -28), blue) +
        label(164, 40, '2 m', teal) +
        label(186, 155, '8 m', blue) +
        label(52, 31, '第一弯', ink) +
        label(285, 124, '第二弯', ink) +
        label(55, 52, solved ? '≤ √8 m/s' : '4 m/s²', brick, 13) +
        label(292, 147, solved ? '≤ 2 m/s' : '0.50 m/s²', brick, 13) +
        arrow(140, 66, 162, 69, sun, 2.5, 7) +
        note(
          solved ? '两弯都要安全，还要满足车速不超过 3 m/s' : '标出半径和各弯允许的最大加速度',
          solved,
          193
        ),
      206
    )
  })
  register('P06-2', 'P2024-北京-7', (v, solved) => {
    if (v)
      return picture(
        coast(171) +
          arc(180, 243, 154, 207, 333, edge, 13) +
          arc(180, 243, 161, 207, 333, ink, 2) +
          auto(180, 82, 'clay') +
          vec(206, 51, 295, 51, '10 m/s', 251, 40, blue) +
          dash(180, 82, 180, 164) +
          label(solved ? 214 : 180, 137, '圆心在下方', ink, 13) +
          label(70, 94, 'R = 40 m', edge) +
          (solved
            ? vec(165, 71, 165, 23, 'N', 150, 28, teal) + vec(165, 71, 165, 135, 'mg', 137, 124, brick)
            : '') +
          note(solved ? '向下的合力提供向心力，mg − N = mv²/R' : '汽车在圆弧桥面的最高处', solved, 187),
        200
      )
    return picture(
      o(159, 93, 77, ice, edge, 4) +
        o(159, 93, 68, 'none', light, 1.4) +
        ball(159, 25, 8) +
        dot(159, 93, 3) +
        label(144, 99, 'O', ink) +
        dash(159, 93, 227, 93) +
        label(211, 122, '0.9 m', ink) +
        vec(159, 25, 260, 25, 'v', 278, 29, blue) +
        (solved ? vec(159, 25, 159, 79, 'mg', 184, 60, brick) + tag(286, 85, 'N = 0', teal) : '') +
        note(solved ? '恰好接触时，重力单独提供向心力' : '小球在圆轨道内侧，恰好能通过最高点', solved, 193),
      206
    )
  })
  register('P06-2', 'P2025-山东-4', (v, solved) => {
    const a = ((v ? 0.05 / 0.5 : 0.04 / 0.8) * 90) / Math.PI
    return picture(
      crown(121, 65, 12) +
        arc(121, 21, 104, 38, 142, edge, 1.3, '5 4') +
        dot(121, 21, 4) +
        l(121, 21, 121, 125, ink, 2.4) +
        ball(121, 125, 8, 'ochre') +
        label(73, 67, v ? '0.50 m' : '0.80 m', edge) +
        (solved
          ? arc(121, 21, 104, 90 - a, 90 + a, brick, 4) +
            vec(121, 125, 121, 53, 'T', 143, 66, teal) +
            vec(121, 125, 121, v ? 137 : 149, 'mg', 145, 153, brick)
          : '') +
        chip(217, 25, 119, 118, ice, 5) +
        label(276, 47, '短弧放大', blue) +
        arc(276, -613, 705, 86.4, 93.6, rust, 4) +
        label(276, 72, '0.010 s', edge, 13) +
        label(276, 122, v ? (solved ? '最多 5.0 cm' : '最长？') : '4.0 cm', brick) +
        note(
          solved
            ? v
              ? '最大张力 6 N，扣除重力后向心力最大为 5 N'
              : '在最低点，绳的拉力比重力大 4 N'
            : '同一曝光时间内，记录最低点附近的运动弧长',
          solved,
          182
        ),
      195
    )
  })

  // Orbit diagrams place the central body at a focus of every ellipse.
  const ring = (x, y, r, c = light) => o(x, y, r, 'none', c, 1.65)
  const space = (body, footer, solved, h = 178) =>
    picture(sky(360, h) + body + note(footer, solved, h + 20), h + 33)
  const star = (x, y, size) => ball(x, y, size, 'ochre')
  function orbit(x, y, near, far, c = mint) {
    return ellipse(x + (far - near) / 2, y, (near + far) / 2, Math.sqrt(near * far), 'none', c)
  }
  register('P07-1', 'P2023-湖南-4', (v, solved) => {
    const planets = [98, 268]
      .map((x, i) => {
        const radius = i ? 22 : 44
        return (
          (v ? globe(x, 86, radius) : star(x, 86, radius)) +
          l(x, 86, x + radius, 86, white, 2) +
          dot(x, 86, 2.8, white) +
          t(x, 26, v ? (i ? '乙 · 半径 R' : '甲 · 半径 2R') : i ? '收缩后 · R/2' : '收缩前 · R', white, 14) +
          t(x, 156, v ? (solved ? (i ? '质量 m' : '质量 8m') : '密度 ρ') : '质量 M', sun, 14)
        )
      })
      .join('')
    return space(
      planets +
        (v ? '' : arrow(161, 86, 222, 86, sun)) +
        (solved
          ? v
            ? arrow(143, 86, 119, 86, ink) + arrow(291, 86, 279, 86, ink)
            : arrow(143, 86, 133, 86, ink) + arrow(291, 86, 251, 86, ink)
          : ''),
      solved
        ? v
          ? '密度相同，质量比 8 ∶ 1，表面重力加速度比 2 ∶ 1'
          : '质量不变，半径减半，表面重力加速度变为 4 倍'
        : v
          ? '两颗行星的密度均匀且相等'
          : '同一颗恒星收缩，质量不变',
      solved
    )
  })
  register('P07-1', 'P2023-浙江（6月）-9', (v, solved) => {
    if (!v)
      return space(
        [86, 268]
          .map((x, i) => {
            const radius = i ? 29 : 58,
              y = 85
            return (
              ring(x, y, radius) +
              globe(x, y, 17) +
              l(x, y, x + radius, y, light) +
              orbiter(x + radius, y, 0.5, -90) +
              label(x, y + 5, i ? '乙' : '甲', ink) +
              t(x, 165, i ? '半径 r，周期 T' : '半径 2r，周期 2T', sun, 14) +
              (solved ? t(x, 19, i ? '质量 M' : '质量 2M', white) : '')
            )
          })
          .join(''),
        solved ? '比较轨道半径的三次方与周期平方之比' : '分别读两颗卫星的轨道半径和周期',
        solved
      )
    return space(
      ring(113, 91, 64) +
        globe(113, 91, 60) +
        orbiter(113, 27, 0.9) +
        dot(113, 91, 3, white) +
        l(113, 91, 177, 91, white) +
        label(145, 80, 'R', ink) +
        t(260, 44, '贴近表面绕行', sun) +
        t(260, 79, '测得周期 T', white) +
        (solved ? t(260, 119, '轨道半径 ≈ R', mint) + t(260, 145, '能算出 M/R³', mint) : ''),
      solved ? '再除以 4π/3，得到平均密度' : '轨道半径从行星中心量起',
      solved
    )
  })
  register('P07-1', 'P2023-福建-8', (v, solved) => {
    const planet = v ? 294 : 194,
      probe = v ? 194 : 294
    return space(
      dash(61, 74, 330, 74, light) +
        arc(61, 74, planet - 61, -14, 14, sea, 1.65, '4 4') +
        arc(61, 74, probe - 61, -14, 14, sea, 1.65, '4 4') +
        star(61, 74, 25) +
        globe(planet, 74, 16) +
        orbiter(probe, 74, 0.75, 90) +
        t(61, 29, '恒星 M', white) +
        t(planet, 34, '行星 m', white) +
        t(probe, 29, '探测器', sun) +
        (solved
          ? (v
              ? arrow(probe, 69, probe - 82, 69, peach) + arrow(probe, 80, probe + 56, 80, mint)
              : arrow(probe, 67, probe - 60, 67, peach) + arrow(probe, 82, probe - 60, 82, mint)) +
            t(180, 131, '橙色为恒星引力，绿色为行星引力', white, 13) +
            t(180, 156, '箭头只表示方向', sun, 13)
          : v
            ? t(180, 138, '探测器在两星之间', white)
            : dim(61, 119, 194, 119, white) +
              t(126, 143, 'R', white) +
              dim(194, 119, 294, 119, white) +
              t(244, 143, 'd', white)),
      solved
        ? v
          ? '行星引力背离圆心，合力比恒星引力小'
          : '两个引力同向，都指向中心天体一侧'
        : '行星和探测器绕恒星转动，角速度相同',
      solved
    )
  })
  register('P07-2', 'P2024-湖北-4', (v, solved) => {
    if (v)
      return space(
        ring(128, 90, 74, mint) +
          ring(128, 90, 42, peach) +
          globe(128, 90, 21) +
          orbiter(128, 16, 0.52) +
          orbiter(128, 48, 0.52) +
          t(274, 49, '高圆轨道', mint) +
          t(274, 85, '低圆轨道', peach) +
          (solved
            ? arrow(144, 16, 180, 16, mint) +
              arrow(144, 48, 192, 48, peach) +
              t(274, 126, '高轨道速率小', white, 13) +
              t(274, 149, '绕一圈更久', white, 13)
            : ''),
        solved ? '圆轨道半径越大，速率越小，周期越长' : '只比较变轨前后两条圆轨道',
        solved
      )
    return space(
      ring(128, 89, 53, peach) +
        orbit(128, 89, 53, 112) +
        globe(128, 89, 22) +
        orbiter(75, 89, 0.72, 90) +
        t(39, 95, '点火', sun, 13) +
        t(287, 47, '原圆轨道', peach, 13) +
        t(291, 76, '新椭圆轨道', mint, 13) +
        (solved
          ? arrow(75, 89, 114, 89, sun, 2.5) + t(292, 115, '地心距离', white) + t(292, 139, '相同', white)
          : arrow(65, 72, 65, 38, peach) + arrow(82, 72, 82, 29, mint)),
      solved ? '刚关机后与点火前，在同一点受到相同的地球引力' : '瞬时加速，比较点火前和发动机刚关闭后',
      solved
    )
  })
  register('P07-2', 'P2026-湖北-6', (v, solved) => {
    const R = v ? 24 : 19,
      x = solved ? (v ? 156 : 143) : 180,
      y = 88
    const near = solved ? 2 * R : 82,
      far = solved ? (v ? 4 * R : 6 * R) : 82
    return space(
      (solved ? orbit(x, y, near, far) + ring(x, y, v ? 3 * R : R, peach) : '') +
        globe(x, y, R) +
        dot(x, y, 2.8, white) +
        dim(x - near, y, x + far, y, light) +
        orbiter(x - near, y, 0.42, 90) +
        orbiter(x + far, y, 0.42, -90) +
        t(51, y - 18, '近地点', light, 14) +
        t(306, y - 18, '远地点', light, 14) +
        t(50, y + 26, solved ? '2R' : v ? '高度 R' : 'g/4', sun, 14) +
        t(307, y + 26, solved ? (v ? '4R' : '6R') : v ? '高度？' : 'g/36', sun, 14) +
        (solved ? t(295, 161, v ? '半长轴 3R' : '半长轴 4R', sun, 13) : ''),
      solved
        ? v
          ? '先从地心量到远地点，再减去地球半径 R'
          : '两端到地心的距离分别是 2R 和 6R'
        : v
          ? '比较等周期的两条轨道，图示不按比例'
          : '两端加速度均与地表 g 比较，图示不按比例',
      solved
    )
  })
  register('P07-2', 'P2023-重庆-10', (v, solved) => {
    if (!solved)
      return space(
        ellipse(135, 90, 110, 22, 'none', peach) +
          ellipse(135, 90, 110, 69, 'none', mint) +
          globe(135, 90, 40) +
          dash(25, 90, 245, 90, light) +
          dot(95, 90, 5, sun) +
          orbiter(25, 90, 0.6, 90) +
          t(83, 68, '测站', white, 13) +
          t(298, 55, '卫星轨道', mint) +
          t(298, 89, '赤道平面', peach) +
          t(279, 144, v ? '卫星周期 T/3' : '卫星周期 2T/5', sun, 13),
        '轨道平面与赤道平面斜交，虚线表示交线',
        false
      )
    const values = v
      ? [
          [0, 0],
          [0.5, 1.5],
        ]
      : [
          [0, 0],
          [0.5, 1.25],
          [1, 2.5],
          [1.5, 3.75],
          [2, 5],
        ]
    return space(
      values
        .map(([turns, n], i) => {
          const x = v ? 93 + i * 174 : 44 + i * 68
          return (
            t(x, 24, turns ? (turns === 1 ? '' : turns) + 'T' : '出发', light, 13) +
            ring(x, 83, 25) +
            globe(x, 83, 11) +
            dot(...xy(x, 83, 13, 180 + turns * 360), 4, sun) +
            ball(...xy(x, 83, 25, 180 + n * 360), 5, 'jade') +
            t(x, 132, n + ' 圈', mint, 13) +
            t(x, 157, i && i !== values.length - 1 ? '错开' : '对齐', sun, 13)
          )
        })
        .join(''),
      '黄点为测站，绿点为卫星，圆环表示各自的转角',
      true
    )
  })

  // Work, power and changes of energy.
  const pipe = (x, y, w, h = 28) =>
    panel(x, y - h / 2, w, h, 'slate') + panel(x + w - 6, y - h / 2 - 3, 10, h + 6, 'azure')
  register('P08-1', 'P2024-浙江（6月）-5', (v, solved) => {
    const jet = (y, n) => {
      const len = v ? n * 89 : 184
      return (
        r(107, y - 10, len, 20, ice) +
        rep(v ? n * 12 : 25, (i) => r(113 + 7 * i, y - 9 + ((i * 3) % 16), 3, 2, sea)) +
        pipe(26, y, 81) +
        vec(
          107,
          y - 23,
          107 + len,
          y - 23,
          v ? (n === 1 ? 'v' : '2v') : '8 m/s',
          107 + len / 2,
          y - 32,
          blue
        ) +
        dim(107 + len, y - 14, 107 + len, y + 13) +
        (solved && v ? label(122 + len, y + 4, n === 1 ? 'm' : '2m', teal) : '')
      )
    }
    return picture(
      (v ? jet(59, 1) + jet(132, 2) : jet(83, 1) + brace(107, 112, 291, '1 s 喷出 3 kg', blue)) +
        note(
          solved
            ? v
              ? '流速加倍，每秒通过的质量也加倍'
              : '每秒 3 kg 水带走的动能为 96 J'
            : v
              ? '比较相同时间内通过同一喷口的水柱'
              : '取 1 s 内通过喷口的水作为研究对象',
          solved,
          171
        ),
      184
    )
  })
  register('P08-1', 'P2023-湖北-4', (v, solved) => {
    const linked = (y, one, two) =>
      rail(38, y, 320, 11) +
      auto(128, y, 'clay') +
      auto(227, y, 'jade') +
      l(157, y - 11, 197, y - 11, ink, 3) +
      label(128, y - 37, one, brick) +
      label(227, y - 37, two, teal)
    if (v)
      return picture(
        linked(63, '额定功率', '额定功率') +
          linked(143, '停机', '额定功率') +
          t(45, 49, '36 m/s', ink, 13) +
          t(45, 128, '12 m/s', ink, 13) +
          note(
            solved ? '只剩一台供能，新的最高速率为 18 m/s' : '上图是双机的最高速率，下图是单机工作的瞬间',
            solved,
            184
          ),
        197
      )
    return picture(
      auto(88, 72, 'clay') +
        auto(260, 72, 'jade') +
        rail(18, 72, 158) +
        rail(190, 72, 331) +
        label(88, 35, solved ? '阻力 3000 N' : '20 m/s', brick) +
        label(260, 35, solved ? '阻力 2000 N' : '30 m/s', teal) +
        linked(153, '60 kW', '60 kW') +
        note(
          solved ? '合用功率 120 kW，合计阻力 5000 N' : '上图为单独行驶的最高速率，下图为编组后',
          solved,
          188
        ),
      201
    )
  })
  register('P08-1', 'P2022-浙江（6月）-13', (v, solved) =>
    picture(
      crown(130, 94) +
        panel(103, 19, 54, 32, 'slate') +
        wheel(130, 35, 11, 'jade') +
        l(130, 42, 130, 116, ink, 2.2) +
        crate(130, 140, 76, 45, 'sand') +
        label(130, 123, '20 kg', ink) +
        vec(74, 133, 74, 73, v ? '4 m/s' : 'v', 42, 100, blue) +
        tag(252, 36, v ? '恒功率 1.2 kW' : '功率上限 900 W', blue) +
        tag(252, 74, v ? '绳最多承受 400 N' : '拉力 300 N', brick) +
        (solved
          ? vec(130, 94, 130, 52, '300 N', 164, 70, teal) +
            vec(130, 132, 130, 160, '200 N', 161, 159, brick) +
            tag(266, 127, v ? '合力 100 N' : '限速 3 m/s', teal)
          : '') +
        note(
          solved
            ? v
              ? '功率除以此刻的速度，得到实际拉力'
              : '到达功率上限后，不能继续保持 300 N 的拉力'
            : v
              ? '已知此刻的功率和速度'
              : '匀加速上升的这段时间，拉力保持最大值',
          solved,
          187
        ),
      200
    )
  )
  register('P08-2', 'P2024-安徽-2', (v, solved) => {
    const gradient = 22,
      a = (Math.PI * gradient) / 180
    const x = 62,
      y = 43,
      h = 255 * Math.sin(a),
      end = x + 255 * Math.cos(a)
    const board = g(
      x,
      y,
      shelf(0, 0, 255, 10) +
        (v
          ? crate(220, 0, 38, 26) + arrow(193, -11, 106, -11, blue)
          : walker(24, -11, 0.94) + block(24, -9, 44, 6, 'jade') + wheel(12, -4, 4) + wheel(36, -4, 4)) +
        (solved ? (v ? arrow(231, -18, 253, -18, brick) : arrow(137, -15, 87, -15, brick)) : ''),
      gradient
    )
    return picture(
      coast(166) +
        board +
        dash(x, y, x, y + h) +
        dash(x, y + h, end, y + h) +
        dim(50, y, 50, y + h) +
        label(50, y + h / 2 + 4, v ? '1.2 m' : '2.0 m', ink) +
        label(160, 31, v ? '恰好停下' : '由静止出发', ink) +
        label(260, 85, v ? '上冲 6 m/s' : '到底 5.0 m/s', blue) +
        (solved ? tag(158, 125, v ? '重力势能增加 24 J' : '重力势能减少 1000 J', teal, 13) : '') +
        note(
          solved
            ? v
              ? '重力和摩擦力都做负功，合计 −36 J'
              : '减少的重力势能，一部分变为动能，其余转化为内能'
            : '图中标出的是竖直高度差',
          solved,
          186
        ),
      199
    )
  })
  register('P08-2', 'P2025-浙江（6月）-6', (v, solved) => {
    const rope = (y) => l(88, 86, 292, y, brick, 3) + dot(292, y, 5, brick)
    return picture(
      r(21, 36, 318, 100, '#f3e4c8') +
        (v ? rope(86) : rope(44) + rope(128)) +
        crate(88, 101, 45, 30, 'jade') +
        arrow(112, 86, 252, 86, blue) +
        label(92, 28, v ? '1 m/s' : '从静止开始', ink) +
        label(253, 28, v ? '3 m/s' : '2.0 m/s', ink) +
        dash(252, 70, 252, 134) +
        brace(88, 135, 252, v ? '2 m' : '0.80 m', edge) +
        (solved
          ? vec(88, 104, 35, 104, v ? '1 N' : '1.5 N', 56, 124, teal) +
            tag(188, 58, v ? '动能增加 4 J' : '动能增加 1.0 J', blue, 13)
          : '') +
        note(
          solved
            ? '动能的增量等于拉力和摩擦力做功的代数和'
            : v
              ? '俯视图，橡皮绳顺着运动方向拉'
              : '俯视图，两根橡皮绳都在水平面内',
          solved,
          183
        ),
      196
    )
  })
  register('P08-2', 'P2025-广东-14', (v, solved) => {
    const d = v ? 10 : 4,
      z = v ? 8 : 20
    return plot(
      d,
      z,
      [[d, v ? '10' : '4.0']],
      [0, z],
      ({ trace, pin, shade, text }) => [
        solved
          ? shade(
              [
                [0, 0],
                [0, z],
                [d, 0],
              ],
              warm
            )
          : '',
        trace(
          [
            [0, z],
            [d, 0],
          ],
          brick
        ) +
          pin(0, z, brick) +
          pin(d, 0, brick) +
          (solved ? (v ? text(6.1, 6, '末端阻力为 0', brick) : text(1.2, 5, '0.40 J', brick)) : ''),
      ],
      solved
        ? v
          ? '求末端瞬时功率，只用这一刻的阻力'
          : '三角形面积对应克服阻力做的功，横轴要换成米'
        : '纵轴表示阻力大小，横轴为向上位移',
      solved,
      { xLabel: 'x/cm', yLabel: '阻力/N' }
    )
  })
  register('P08-3', 'P2023-上海-3', (v, solved) => {
    if (v)
      return picture(
        coast(164) +
          rail(15, 151, 349, 10) +
          pier(15, 36, 51, 115) +
          pier(189, 77.4, 37, 73.6) +
          dash(79, 36, 79, 151) +
          dash(233, 77.4, 233, 151) +
          ball(79, 36, 7, 'jade') +
          ball(233, 77.4, 7, 'clay') +
          dim(42, 36, 42, 151) +
          label(42, 97, '5 m', ink) +
          dim(189, 77.4, 189, 151) +
          label(190, 121, '3.2 m', ink) +
          label(88, 21, '甲 · 静止', teal) +
          vec(233, 77.4, 307, 77.4, solved ? '6 m/s' : '乙', 277, 65, brick) +
          (solved
            ? curve((q) => [233 + 110.4 * q, 77.4 + 73.6 * q * q], 0, 1, brick, 2, 48, '4 3') +
              tag(230, 30, '落地速率都为 10 m/s', teal, 13)
            : '') +
          note(solved ? '乙少下降 1.8 m，需要由初动能补足' : '两球落地速率相同', solved, 185),
        198
      )
    const x = 75,
      y = 73,
      h = 88
    const flight = (deg, c) => {
      const rad = (deg * Math.PI) / 180,
        u = 102 * Math.cos(rad),
        z = 102 * Math.sin(rad)
      const end = (-z + Math.sqrt(z * z + 2 * 152 * h)) / 152
      return (
        (solved
          ? curve((time) => [x + u * time, y + z * time + 76 * time * time], 0, end, c, 2, 48, '4 3')
          : '') + pointer(x, y, 70, deg, c)
      )
    }
    return picture(
      coast(170) +
        pier(0, y, 75, h) +
        rail(75, 161, 285, 9) +
        flight(-35, blue) +
        flight(0, teal) +
        flight(35, brick) +
        ball(x, y, 5, 'ochre') +
        tag(246, 32, '初速大小相同', edge, 13) +
        (solved ? label(277, 110, '落地速率相等', teal) : '') +
        note(
          solved ? '下降的高度相同，速度平方的增加量相等' : '三枚球从同一位置抛出，忽略空气阻力',
          solved,
          189
        ),
      202
    )
  })
  register('P08-3', 'P2022-广东-11', (v, solved) => {
    if (v)
      return picture(
        o(114, 90, 65, ice, sea, 2.2) +
          dot(114, 90, 3, teal) +
          dim(114, 25, 114, 155) +
          label(84, 90, '直径', blue) +
          l(153, 38, 153, 142, brick, 3) +
          dash(114, 38, 183, 38) +
          dash(114, 142, 183, 142) +
          dim(183, 38, 183, 142, brick) +
          label(252, 78, '遮光弦长', brick) +
          label(254, 100, '为直径的 80%', brick) +
          (solved ? tag(260, 133, '速率高估 25%', teal) : '') +
          note(
            solved ? '两次速率都乘了 1.25，动能损失也要按平方放大' : '在球的参照系中，光束经过的轨迹偏离球心',
            solved,
            184
          ),
        197
      )
    return picture(
      panel(30, 83, 24, 20, 'slate') +
        panel(304, 83, 24, 20, 'slate') +
        l(54, 93, 304, 93, rust, 2.6) +
        panel(78, 142, 200, 17, 'azure') +
        ball(178, 93, 16, 'ochre') +
        label(178, 67, '直径 12 mm', ink) +
        vec(99, 45, 99, 117, solved ? '4 m/s' : '3.0 ms', 98, 31, blue) +
        vec(256, 117, 256, solved ? 63 : 45, solved ? '3 m/s' : '4.0 ms', 256, 31, teal) +
        note(
          solved ? '遮光高度相同，只比较前后两次的动能' : '下落和反弹各通过一次光束，箭头错开表示方向',
          solved,
          183
        ),
      196
    )
  })
  register('P08-4', 'P2024-山东-7', (v, solved) => {
    const attach = (y, x, loose) => {
      return (
        shelf(31, y, 335, 9) +
        post(37, y - 46, 46) +
        (v
          ? spring(42, y - 16, x - 26, 6, 9)
          : loose
            ? curve((u) => [42 + (x - 68) * u, y - 14 + 10 * Math.sin(4 * Math.PI * u)], 0, 1, brick, 2.5)
            : l(42, y - 16, x - 26, y - 16, brick, 2.6)) +
        crate(x, y, 52, 31)
      )
    }
    return picture(
      attach(67, 151, true) +
        attach(142, 252, false) +
        vec(181, 51, 275, 51, v ? '拉出 0.50 m' : '绳松弛', 233, 38, blue) +
        (v
          ? vec(225, 112, 133, 112, '送回原处', 179, 100, blue)
          : vec(279, 126, 329, 126, '绳拉紧', 307, 111, blue)) +
        (solved
          ? tag(78, 24, v ? '去程 3 J' : '摩擦耗能 6 J', teal, 13) +
            tag(82, 103, v ? '回程 3 J' : '储能 2 J', teal, 13)
          : '') +
        note(
          solved
            ? v
              ? '弹簧最终复原，两段的摩擦耗能都要算'
              : '外力既要克服摩擦，又要使绳伸长'
            : v
              ? '拉出后再送回，弹簧恢复原状'
              : '木板平移 0.60 m，弹性绳由松变紧',
          solved,
          179
        ),
      192
    )
  })
  register('P08-4', 'P2025-浙江（1月）-8', (v, solved) => {
    const x = v ? 83 : 216,
      u = v ? 278 : 156,
      w = v ? 213 : 316
    return picture(
      shelf(26, 102, 333, 19) +
        crate(x, 102, 43, 30, 'jade') +
        vec(x, 63, u, 63, v ? '滑块 3 m' : '滑块 0.30 m', (u + x) / 2, 50, blue) +
        vec(x, 132, w, 132, v ? '长板 2 m' : '长板 0.50 m', (w + x) / 2, 155, brick) +
        (solved
          ? dash(u, 25, u, 138) +
            dash(w, 25, w, 138) +
            brace(Math.min(u, w), 26, Math.max(u, w), v ? '1 m' : '0.80 m', teal, -8)
          : '') +
        note(
          solved ? '两位移箭头的末端之差，给出相对滑动距离' : '从同一竖线出发，比较两段对地位移',
          solved,
          186
        ),
      199
    )
  })

  // Charge redistribution, Coulomb forces and field superposition.
  const ground = (x, y) =>
    l(x, y - 13, x, y, ink, 2) +
    rep(3, (i) => l(x - 13 + i * 4, y + 4 * i, x + 13 - i * 4, y + 4 * i, ink, 2))
  const charge = (x, y, sign = '+', size = 12) => {
    const col = sign === '+' ? 'clay' : sign === '−' ? 'azure' : 'slate'
    return (
      ball(x, y, size, col) +
      (sign === '+' || sign === '−'
        ? l(x - 0.52 * size, y, x + 0.52 * size, y, white, 2.6) +
          (sign === '+' ? l(x, y - 0.52 * size, x, y + 0.52 * size, white, 2.6) : '')
        : sign
          ? label(x, y + 4, sign, ink, 13)
          : '')
    )
  }
  register('P09-1', 'P2025-海南-2', (v, solved) => {
    const x = 209
    const open = !v && solved
    return picture(
      (v
        ? r(137, 15, 144, 146, light) +
          r(145, 23, 128, 130, white) +
          l(278, 133, 315, 133) +
          l(315, 133, 315, 154) +
          ground(315, 154)
        : '') +
        panel(16, 35, v ? 101 : 153, 24, 'azure') +
        rep(v ? 4 : 6, (i) => t(33 + 24 * i, 52, v ? '+' : '−', white, 15)) +
        t(v ? 66 : 91, 23, v ? '带电棒' : '带负电的棒', edge, 13) +
        p('M171 82H247V144H171Z', edge, 2, ice) +
        panel(181, 76, 56, 10, 'sand') +
        r(x - 3, 52, 6, 58, gray) +
        charge(x, 46, open ? '+' : '', 17) +
        [-1, 1]
          .map(
            (sign) =>
              l(x + sign * 2, 110, x + sign * (open ? 22 : 2), 136, gray, 3) +
              (open ? label(x + sign * 23, 132, '−', blue) : '')
          )
          .join('') +
        (v
          ? label(85, 119, '接地金属壳', ink, 13) + arrow(81, 126, 137, 141, edge, 1.5)
          : solved
            ? vec(165, 68, 165, 122, '电子', 136, 97, blue)
            : label(99, 118, '靠近前箔片合拢', ink, 13)) +
        note(
          solved
            ? v
              ? '达到静电平衡后，外部电场不影响空腔内部'
              : '负电棒排斥电子，金属球缺电子，箔片聚集电子'
            : v
              ? '棒在壳外，图示靠近前的验电器'
              : '图示靠近前的验电器，棒不接触金属球',
          solved,
          186
        ),
      199
    )
  })
  register('P09-1', 'P2023-上海-6', (v, solved) => {
    const rows = v
      ? [
          [['+12'], 0, -2],
          [['+6'], ['+6'], -2],
          [['+6'], '+2', ['+2']],
        ]
      : [
          ['+8', 0, -6],
          [['+4'], ['+4'], -6],
          [['+4'], ['−1'], ['−1']],
        ]
    return ledger(
      '三个小球的电荷量（μC）',
      ['甲', '乙', '丙'],
      rows.map((values, i) => [
        ['初始', '乙碰甲', '乙碰丙'][i],
        ...values.map((x) => (String(x).startsWith('-') ? String(x).replace('-', '−') : x)),
      ]),
      v ? '先倒推第二次接触前乙的电荷量' : '每次只有接触的两球重新平分总电荷',
      solved
    )
  })
  register('P09-2', 'P2026-浙江（1月）-7', (v, solved) => {
    if (!v)
      return picture(
        crown(135, 91, 16) +
          l(135, 25, 135, 89, ink, 1.6) +
          r(47, 84, 158, 8, gray) +
          block(47, 88, 23, 25) +
          charge(205, 88, '+', 16) +
          charge(295, 88, solved ? '+' : '？', 16) +
          label(206, 57, '悬挂球', ink) +
          label(295, 57, '另一球', ink) +
          (solved
            ? arrow(205, 125, 159, 125, teal) + arrow(295, 125, 341, 125, teal)
            : tag(247, 130, '希望相互排斥', edge, 13)) +
          note(
            solved ? '悬挂球带正电，要排斥，另一球也应带正电' : '扭秤横杆一端装有带正电的小球',
            solved,
            172
          ),
        185
      )
    return picture(
      rep(2, (i) => {
        const x = 81,
          u = i ? 279 : 180,
          y = i ? 118 : 41
        return (
          charge(x, y, '+', 13) +
          charge(u, y, '+', 13) +
          label(x, y - 20, i ? '2q₁' : 'q₁', ink) +
          label(u, y - 20, 'q₂', ink) +
          brace(x, y + 19, u, i ? '2r' : 'r', edge, 17) +
          (solved
            ? pointer(u, y, i ? 28 : 56, 0, teal) + label(u + (i ? 47 : 75), y + 4, i ? 'F/2' : 'F', teal)
            : '')
        )
      }) + note(solved ? '电荷量加倍，距离平方成为 4 倍' : '以两球都带正电为例，比较两次斥力', solved, 172),
      185
    )
  })
  register('P09-2', 'P2023-海南-8', (v, solved) => {
    if (!v) {
      const x = solved ? 245 : 180
      return picture(
        rail(22, 97, 338, 9) +
          charge(50, 82, '+', 15) +
          charge(310, 82, '+', 15) +
          charge(x, 86, '+', 11) +
          label(50, 49, '+9Q', brick) +
          label(310, 49, '+Q', brick) +
          brace(50, 128, 310, '40 cm', edge) +
          (solved
            ? vec(x, 86, x - 40, 86, 'F', 205, 72, teal) +
              vec(x, 86, x + 40, 86, 'F', 278, 72, blue) +
              brace(50, 29, x, '30 cm', teal, -7)
            : label(x, 49, '位置待定', edge, 13)) +
          note(
            solved ? '两侧斥力平衡，距离之比为 3 ∶ 1' : '轨道水平，图中小球仅示意可移动的位置',
            solved,
            178
          ),
        191
      )
    }
    const x = 166,
      y = 90
    return picture(
      r(22, y - 16, 313, 32, ice) +
        l(22, y - 16, 335, y - 16, gray) +
        l(22, y + 16, 335, y + 16, gray) +
        dash(...xy(x, y, 80, 120), x, y) +
        charge(...xy(x, y, 80, 120), '+', 13) +
        charge(304, y, '+', 13) +
        charge(x, y, '+', 11) +
        pointer(x, y, 72, -60, brick) +
        label(219, 32, '6 N', brick) +
        angle(x, y, 35, -60, 0, '60°', 19) +
        (solved
          ? pointer(x, y, 36, 180, teal) +
            label(x - 39, 69, '3 N', teal) +
            dash(x + 36, y, x + 36, y - 62) +
            pointer(x, y, 36, 0, blue)
          : '') +
        note(solved ? '左侧电荷提供向右的分力为 6 cos 60° 牛' : '俯视图，轨道约束力垂直于轨道', solved, 194),
      207
    )
  })
  register('P09-3', 'P2024-北京-11', (v, solved) =>
    picture(
      dash(59, 85, 301, 85) +
        charge(59, 85, '+', 18) +
        charge(301, 85, v ? '+' : '−', 18) +
        dot(180, 85, 4, ink) +
        label(179, 55, '中点', ink) +
        label(59, 48, v ? '正电荷' : '＋Q', brick) +
        label(301, 48, v ? '正电荷' : '−Q', v ? brick : blue) +
        brace(59, 131, 180, 'r') +
        brace(180, 131, 301, 'r') +
        (solved
          ? pointer(180, 76, 71, 0, teal) +
            pointer(180, 93, 71, v ? 180 : 0, blue) +
            label(223, 66, 'E₁', teal) +
            label(v ? 137 : 223, 115, 'E₂', blue)
          : '') +
        note(
          solved
            ? v
              ? '两侧场强等大反向，改变前后都抵消'
              : '两侧场强都指向右，大小相加'
            : v
              ? '两侧电荷相同，电荷量同步变为原来的 3 倍'
              : '两个电荷等量异号',
          solved,
          180
        ),
      193
    )
  )
  register('P09-3', 'P2022-山东-3', (v, solved) => {
    const x = v ? 232 : 113,
      y = 92,
      R = 66
    const u = x + (v ? -2 : 2) * R
    const cuts = v ? [60, -60] : [0]
    return picture(
      ring(x, y, R, brick) +
        rep(18, (i) => {
          const deg = i * 20 - 180
          return cuts.includes(deg) ? '' : charge(...xy(x, y, R, deg), '+', 6)
        }) +
        dash(x, y, u, y) +
        cuts
          .map((deg) => {
            const [x1, y1] = xy(x, y, R, deg)
            return (
              dash(x, y, x1, y1) +
              o(x1, y1, 7, white, blue, 1.7) +
              label(x1 + 26, y1 + (v ? 5 : -14), '缺口', blue, 13)
            )
          })
          .join('') +
        charge(u, y, solved ? (v ? '−' : '+') : '？') +
        dot(x, y, 3, ink) +
        label(x, y + 23, 'O', edge) +
        label(u, y - 25, solved ? (v ? '−4q' : '+4q') : '待放电荷', ink, 13) +
        (v ? angle(x, y, 23, -60, 60, '120°', 17) : label(138, 80, 'R', edge, 13)) +
        brace(Math.min(x, u), 174, Math.max(x, u), '2R', edge) +
        (solved ? pointer(x, y - 6, 30, 0, teal) + pointer(x, y + 6, 30, 180, blue) : '') +
        note(
          solved
            ? '圆环剩余电荷的合场强向右，要补一个向左的场强'
            : v
              ? '上下两缺口各移走 +q，位置关于水平直径对称'
              : '从均匀带正电的圆环上移走 +q',
          solved,
          217
        ),
      230
    )
  })

  // Schematic symbols mask only the portion of wire they replace. External
  // contacts and measured terminals are distinct from wire crossings.
  const baseColor = '#f5faf7'
  const wire = (pts, c = ink, width = 2.3) => poly(pts, c, width)
  const contact = (x, y) => dot(x, y, 3.8, ink)
  const terminal = (x, y) => o(x, y, 4, white, ink, 2)
  const R = (x, y, msg, w = 52, color = ink) =>
    p('M' + (x - w / 2) + ' ' + (y - 10) + 'h' + w + 'v20h-' + w + 'Z', color, 2.1, ivory) +
    t(x, y + 5, msg, color, 13.5)
  const emf = (x, y, msg, reverse = false) => {
    const z = reverse ? -1 : 1
    return (
      r(x - 5, y - 14, 10, 28, baseColor) +
      l(x - z * 5, y - 16, x - z * 5, y + 16, ink, 2.2) +
      l(x + z * 5, y - 9, x + z * 5, y + 9, ink, 5) +
      label(x - z * 16, y - 9, '+', brick, 13) +
      (msg ? label(x, y + 34, msg, edge, 13) : '')
    )
  }
  const capacitor = (x, y, msg = 'C') =>
    r(x - 6, y - 17, 12, 34, baseColor) +
    l(x - 6, y - 17, x - 6, y + 17, ink, 2.6) +
    l(x + 6, y - 17, x + 6, y + 17, ink, 2.6) +
    label(x, y + 34, msg, blue, 13)
  const lamp = (x, y, msg = '', cx = x, cy = y - 23) =>
    o(x, y, 15, '#ffefc5', ink, 2) +
    p('M' + (x - 10) + ' ' + (y - 10) + 'l20 20m0 -20l-20 20', ink, 2) +
    (msg ? label(cx, cy, msg, ink) : '')
  const meter = (x, y, name, c = blue) => o(x, y, 16, white, c, 2.2) + t(x, y + 5, name, c, 15, 'middle', 650)
  const lever = (x, y, on = false, n = 39) =>
    r(x + 1, y - 2, n - 1, 4, baseColor) +
    l(x, y, x + n, y - (on ? 0 : 19), ink, 2.6) +
    terminal(x, y) +
    terminal(x + n, y)
  const loop = (x, y, u, z) =>
    wire([
      [x, y],
      [u, y],
      [u, z],
      [x, z],
      [x, y],
    ])
  register('P10-1', 'P2025-云南-4', (v, solved) =>
    picture(
      dash(76, 43, 76, 139) +
        dash(277, 43, 277, 139) +
        tag(76, 34, '甲  −2 V', ink) +
        tag(277, 34, '乙  3 V', ink) +
        charge(76, 90, v ? '+' : '−', 14) +
        arrow(96, 90, 277, 90, teal) +
        dot(277, 90, 5) +
        label(176, 73, v ? '离子 +2e' : '电子 −e', teal) +
        (solved ? label(176, 122, v ? '电势能增加 10 eV' : '电场力做功 +5 eV', brick) : '') +
        note(
          solved ? '电势由甲到乙升高 5 V，注意粒子电荷的正负' : '图中箭头只表示从甲点运动到乙点',
          solved,
          162
        ),
      175
    )
  )
  register('P10-1', 'P2024-广东-8', (v, solved) => {
    if (v)
      return picture(
        r(14, 27, 332, 115, ice) +
          ball(180, 85, 15, 'iris') +
          vec(195, 85, 307, 85, '电场力做功 12 nJ', 269, 67, teal) +
          vec(165, 85, 81, 85, '阻力做功 −9 nJ', 88, 67, brick) +
          (solved ? tag(178, 127, '合力做功 3 nJ', ink) : '') +
          note(
            solved ? '合力做功看动能，只有电场力做功看电势能' : '微粒沿水平直线移动，图中标出两项功',
            solved,
            169
          ),
        182
      )
    return picture(
      r(14, 27, 332, 118, ice) +
        [46, 126].map((y) => arrow(288, y, 60, y, teal, 1.8, 8)).join('') +
        label(176, 22, '场强方向', teal) +
        charge(71, 84, '−', 13) +
        vec(92, 84, 281, 84, '带负电的絮体', 183, 69, blue) +
        label(72, 115, '2 V', ink) +
        label(282, 115, '8 V', ink) +
        (solved ? vec(99, 102, 184, 102, '电场力', 214, 107, brick) : '') +
        note(solved ? '负电荷受到的电场力沿运动方向，做正功' : '箭头标出电场线和絮体的运动方向', solved, 171),
      184
    )
  })
  register('P10-1', 'P2025-北京-20', (v, solved) => {
    if (solved) {
      const b = v ? 4 : 3
      const X = (r) => 53 + 69 * r,
        Y = (r) => 151 - 108 / r
      const area = (a, b, c) => f(path((z) => [X(z), Y(z)], a, b) + 'L' + X(b) + ' 151H' + X(a) + 'Z', c)
      return picture(
        area(1, 2, '#b6e8d9') +
          area(2, b, '#ffd5aa') +
          axis(53, 151, 344, 23, 'r', 'E') +
          curve((z) => [X(z), Y(z)], 1, b, teal, 2.6) +
          [1, 2, b].map((n) => dash(X(n), Y(n), X(n), 151) + t(X(n), 173, n === 1 ? 'a' : n + 'a')).join('') +
          label(154, 124, 'W₁', teal) +
          label(X((2 + b) / 2), 138, 'W₂', brick) +
          note(
            v ? '半径都变为原来的 2 倍，两块面积相同' : '两段位移相同，前一段场强更大，电场力做功更多',
            solved,
            198
          ),
        211
      )
    }
    const y = 88
    return picture(
      ring(121, y, 74, edge) +
        ring(121, y, 78, edge) +
        charge(121, y, v ? '+' : '−', 9) +
        rep(7, (i) => charge(...xy(121, y, 76, 45 * (i + 1)), v ? '−' : '+', 7)) +
        [1, 2, 3]
          .map((i) => pointer(...xy(121, y, v ? 17 : 59, 90 * i), 38, v ? 90 * i : 90 * i + 180, blue, 1.9))
          .join('') +
        arrow(139, y, 185, y, brick) +
        (v ? [1, 2, 4] : [1, 2, 3]).map((i) => dot(121 + i * (v ? 16 : 21), y, 3, brick)).join('') +
        t(272, 45, '从轴线量起', ink, 14) +
        t(272, 77, v ? 'a → 2a → 4a' : 'a → 2a → 3a', brick) +
        t(272, 110, v ? '正电荷' : '负电荷', ink) +
        t(272, 141, 'E ∝ 1/r', blue) +
        note('横截面图，蓝色表示电场方向，橙色表示运动方向', false, 188),
      201
    )
  })
  register('P10-2', 'P2024-甘肃-7', (v, solved) => {
    return picture(
      loop(65, 43, 291, 130) +
        R(175, 43, 'R') +
        capacitor(v ? 232 : 175, 130, 'C') +
        (v ? emf(120, 130, 'E') : label(151, 121, '+', brick) + label(198, 121, '−', blue)) +
        (solved
          ? vec(86, 43, 133, 43, 'I', 108, 30, teal) +
            tag(176, 83, v ? '电源电压不变' : '极板电荷量减少', teal, 13)
          : '') +
        note(
          solved
            ? v
              ? '电容器分去的电压增大，电阻分到的电压减小'
              : '电容器两端电压降低，放电电流随之减小'
            : v
              ? '初始不带电的电容器正在充电'
              : '移去电源，带电电容器通过电阻放电',
          solved,
          191
        ),
      204
    )
  })
  register('P10-2', 'P2024-浙江（6月）-6', (v, solved) => {
    const setup = (x, after) => {
      const d = !v && after ? 64 : 32
      return (
        (v
          ? wire([
              [x + 34, 62],
              [x + 64, 62],
              [x + 64, 94],
              [x + 34, 94],
            ]) + g(x + 64, 78, emf(0, 0, ''), 90)
          : '') +
        (v && after ? r(x - 53, 62, 92, d, '#c6e7ed') : '') +
        block(x - 7, 78 - d / 2, 95, 6, 'clay') +
        block(x - 7, 78 + d / 2, 95, 6, 'azure') +
        (v
          ? label(x - 9, 132, after ? '充满介质' : '原介质', ink, 13)
          : dim(x + 52, 78 - d / 2, x + 52, 78 + d / 2) + label(x + 68, 83, after ? '2d' : 'd', ink)) +
        (solved
          ? rep(3, (i) => arrow(x - 42 + i * 33, 70, x - 42 + i * 33, 86, teal, 1.9, 6)) +
            tag(x, 29, v ? (after ? '3Q' : 'Q') : after ? '2U' : 'U', brick, 14)
          : '')
      )
    }
    return picture(
      setup(80, false) +
        setup(260, true) +
        arrow(162, 78, 188, 78, ink) +
        note(
          solved
            ? '两种状态中板间场强相同，箭头等长'
            : v
              ? '板距不变，电源始终连接'
              : '电源已断开，板距从 d 增至 2d',
          solved,
          168
        ),
      181
    )
  })
  const plates = (x, u, y, h, reverse = false) => {
    return [y - h / 2, y + h / 2]
      .map((z, i) => {
        const pos = reverse ? !!i : !i
        return (
          panel(x, z - (i ? 0 : 9), u - x, 9, pos ? 'clay' : 'azure') +
          label(x - 13, z + (i ? 10 : 0), pos ? '+' : '−', pos ? brick : blue)
        )
      })
      .join('')
  }
  register('P10-3', 'P2022-浙江（6月）-9', (v, solved) => {
    function accelerate(y, first) {
      return (
        g(49, y, panel(-4, -33, 8, 23, 'clay') + panel(-4, 10, 8, 23, 'clay')) +
        g(287, y, panel(-4, -33, 8, 23, 'azure') + panel(-4, 10, 8, 23, 'azure')) +
        label(33, y - 20, '+', brick) +
        label(303, y - 20, '−', blue) +
        charge(71, y, '+', 9) +
        (v ? label(108, y + 5, first ? 'm' : '4m', ink) : vec(86, y, 125, y, 'v₀', 107, y + 20, teal)) +
        vec(134, y - 19, 231, y - 19, v ? '同电压 U' : '电场方向', 184, y - 31, blue) +
        (solved ? arrow(250, y, 250 + (first ? 78 : 39), y, brick) : '')
      )
    }
    return picture(
      (v
        ? accelerate(54, true) + accelerate(126, false)
        : accelerate(86, true) + tag(175, 129, solved ? '末动能 4K' : '电场力做功 3K', brick)) +
        note(
          solved
            ? v
              ? '获得的动能一样，质量小的离子速度大'
              : '动能是原来的 4 倍，速率是原来的 2 倍'
            : v
              ? '两种正离子均由静止加速，电荷量相等'
              : '粒子沿场强方向射入',
          solved,
          186
        ),
      199
    )
  })
  register('P10-3', 'P2023-浙江（1月）-12', (v, solved) => {
    const x = 69,
      d = v ? 121 : 210,
      y = 128,
      h = v ? 26 : d / 8
    return picture(
      plates(x, x + d, y, v ? 86 : d / 2, v) +
        dash(20, y, 334, y) +
        vec(20, y, 67, y, '入射', 41, y + 25, blue) +
        (v
          ? panel(309, 22, 8, 152, 'slate') +
            label(335, 71, '屏', edge) +
            brace(x, 26, x + d, 'L', ink, -8) +
            brace(x + d, 26, 311, 'L', ink, -8) +
            dim(x + d + 8, y, x + d + 8, y - h) +
            label(x + d + 22, y - 11, 'y', brick)
          : brace(x, 49, x + d, '2d', edge, -8) +
            dim(319, y - d / 4, 319, y + d / 4) +
            label(335, y + 4, 'd', ink) +
            tag(151, 98, '板间电压 U₀/4', edge, 13)) +
        (v || solved ? curve((u) => [x + d * u, y - h * u * u], 0, 1, teal, 2.5) : '') +
        (solved
          ? v
            ? l(x + d, y - h, x + 2 * d, y - 3 * h, teal, 2.5) +
              dot(x + 2 * d, y - 3 * h, 4, teal) +
              label(254, 66, '直线', teal) +
              dim(296, y - 3 * h, 296, y) +
              label(272, 105, '3y', teal)
            : dim(x + d + 3, y - h, x + d + 3, y) + label(296, y - 31, 'd/4', brick)
          : '') +
        note(
          solved
            ? v
              ? '离开电场后沿切线前进，后半段再偏移 2y'
              : '电子在板间匀速向右、匀加速向上'
            : v
              ? '以正离子向上偏转为例，离板后不再受力'
              : '以正极板在上方为例，电子沿中线射入',
          solved,
          211
        ),
      224
    )
  })
  register('P10-3', 'P2022-江苏-15', (v, solved) => {
    const x = 58,
      d = v ? 89 : 129,
      end = x + (v ? 3 : 2) * d,
      y = 137,
      h = 35
    return picture(
      r(x, 40, d, 117, ice) +
        r(x + d, 40, end - x - d, 117, warm) +
        dash(x + d, 25, x + d, 166) +
        brace(x, 29, x + d, 'L', ink, -9) +
        brace(x + d, 29, end, v ? '2L' : 'L', ink, -9) +
        vec(x + 25, 96, x + 25, 55, v ? '+a' : 'E', x + 47, 67, blue) +
        vec(end - 30, 101, end - 30, 142, v ? '−a' : 'E', end - 10, 124, brick) +
        dash(20, y, 344, y) +
        arrow(15, y, x, y, ink) +
        curve((t) => [x + t * d, y - h * t * t], 0, 1, teal, 2.6) +
        dim(x + d, y - h, x + d, y) +
        label(x + d + 13, y - 14, 'h', ink) +
        (solved
          ? curve((t) => [x + (1 + t) * d, y - h * (1 + 2 * t - t * t)], 0, v ? 2 : 1, teal, 2.6) +
            (v
              ? arrow(end, y - h, end + 21, y - h + (42 * h) / d, teal)
              : arrow(end, y - 2 * h, end + 25, y - 2 * h, teal))
          : '') +
        note(
          solved
            ? v
              ? '第二段先上升后下降，回到两场交界时的高度'
              : '第二段上升 h，末速度水平向右'
            : v
              ? '两段加速度等大反向，第二段更宽'
              : '两个相邻的匀强电场方向相反',
          solved,
          185
        ),
      198
    )
  })

  register('P11-1', 'P2023-北京-13', (v, solved) =>
    picture(
      p('M22 40H338M22 138H338', edge, 2.5) +
        r(22, 42, 316, 93, v ? ice : white) +
        (v ? charge(274, 112, '−') + vec(257, 112, 100, 112, '−0.40 C', 69, 116, blue) : '') +
        charge(81, v ? 69 : 88, '+') +
        vec(98, v ? 69 : 88, 256, v ? 69 : 88, v ? '+0.60 C' : '正电荷', 293, v ? 73 : 92, brick) +
        dash(177, 34, 177, 145) +
        label(177, 25, '同一横截面', ink) +
        (solved ? vec(135, 155, 224, 155, 'I', 242, 159, teal) : '') +
        note(
          solved
            ? v
              ? '负离子向左也贡献向右的电流'
              : '正电荷向右通过，电流向右'
            : v
              ? '记录 2 s 内通过的电荷量'
              : '只考虑单位时间内通过此截面的粒子',
          solved,
          187
        ),
      200
    )
  )
  register('P11-1', 'P2022-浙江（1月）-18', (v, solved) => {
    if (!v)
      return picture(
        block(65, 87, 38, 81, 'sand') +
          block(266, 87, 38, 81, 'sand') +
          r(31, 84, 292, 6, edge) +
          r(31, 85, 292, 2, light) +
          panel(55, 72, 20, 30, 'slate') +
          panel(256, 72, 20, 30, 'slate') +
          brace(65, 38, 266, '接入长度 L', ink, -9) +
          tag(164, 66, 'S = 0.50 mm²', blue, 13) +
          tag(167, 119, solved ? '斜率 = ρ/S' : '斜率 4.0 Ω/m', teal) +
          note(solved ? '相同温度下，电阻率等于斜率乘横截面积' : '横轴为长度 L，纵轴为电阻 R', solved, 162),
        175
      )
    return plot(
      0.6,
      2.9,
      [
        [0.2, '0.20'],
        [0.6, '0.60'],
      ],
      solved ? [0, 0.5, 1.3, 2.9] : [0, 1.3, 2.9],
      ({ trace, pin, rule, text }) => [
        rule(0.2, 0, 0.2, 1.3) + rule(0, 1.3, 0.2, 1.3) + rule(0.6, 0, 0.6, 2.9) + rule(0, 2.9, 0.6, 2.9),
        trace([
          [0.2, 1.3],
          [0.6, 2.9],
        ]) +
          pin(0.2, 1.3) +
          pin(0.6, 2.9) +
          (solved
            ? trace(
                [
                  [0, 0.5],
                  [0.2, 1.3],
                ],
                brick
              ) + text(0.39, 0.63, '接触电阻 0.50 Ω', brick)
            : ''),
      ],
      solved ? '两次电阻相减，消去不变的接触电阻' : '读出两组长度与总电阻',
      solved,
      { xLabel: 'L/m', yLabel: 'R/Ω' }
    )
  })
  register('P11-1', 'P2024-山东-14', (v, solved) => {
    // Sleeve ticks alternate above and below the reference line. The
    // thimble labels wrap after 49, so a zero reading leaves a true half mm.
    const start = 47,
      right = 192,
      dy = 8.5
    const dx = v ? 47 : 118
    return picture(
      panel(17, 45, 181, 77, 'slate') +
        r(22, 49, 174, 66, '#e3ece8') +
        r(22, 76, 170, 16, '#fafff7') +
        l(25, 84, right, 84, ink, 1.8) +
        rep(v ? 4 : 2, (i) => {
          const x = start + i * dx,
            z = i % 2 ? 106 : 66
          return (
            l(x, 84, x, z, i % 2 && solved ? brick : ink, i % 2 && solved ? 3 : 1.8) +
            (i % 2
              ? solved
                ? t(x - 10, 139, (i / 2).toFixed(2), brick, 13, 'end')
                : ''
              : t(x, 62, String(i / 2), ink, 13))
          )
        }) +
        p('M192 35L259 23H324V145H259L192 133Z', edge, 2, ice) +
        panel(263, 21, 62, 126, 'slate') +
        rep(8, (i) => r(269 + 6 * i, 25, 2, 117, light)) +
        rep(11, (i) => {
          const n = i - 5,
            y = 84 - n * dy
          return (
            l(
              right,
              y,
              right + (n % 5 ? 18 : 31),
              y,
              n === 0 && solved ? brick : ink,
              n === 0 && solved ? 3 : 1.5
            ) + (n % 5 ? '' : t(238, y + 4, String((50 + (v ? 0 : 10) + n) % 50), ink, 13))
          )
        }) +
        label(88, 26, '固定刻度 / mm', ink, 13) +
        label(274, 168, '每格 0.01 mm', ink, 13) +
        note(
          solved
            ? v
              ? '漏去 0.50 mm 会把直径读成 1.00 mm'
              : '甲的直径为 0.50 + 0.10 = 0.60 mm'
            : v
              ? '先读套筒露出的刻线，再看可动刻度'
              : '甲的测微器读数示意图',
          solved,
          192
        ),
      205
    )
  })
  register('P11-2', 'P2023-上海-2', (v, solved) => {
    const left = v ? 101 : 155,
      right = 269
    return picture(
      loop(42, 71, 318, 171) +
        emf(180, 171, '') +
        loop(left, 39, right, 104) +
        r(left + 2, 69, right - left - 4, 5, baseColor) +
        contact(left, 71) +
        contact(right, 71) +
        (v
          ? lamp(145, 39, '甲', 145, 77) + lamp(219, 39, '乙', 219, 77) + lamp(184, 104, '丙', 227, 95)
          : lamp(95, 71, '甲') + lamp(211, 39, '乙', 248, 29) + lamp(211, 104, '丙', 248, 94)) +
        (solved
          ? v
            ? vec(76, 171, 42, 171, 'I', 60, 161, teal) + tag(183, 135, '丙的电压为甲的 2 倍', brick, 13)
            : vec(49, 71, 77, 71, '2I', 64, 100, teal) +
              arrow(158, 39, 188, 39, teal) +
              arrow(158, 104, 188, 104, teal) +
              label(174, 26, 'I', teal) +
              label(174, 129, 'I', teal)
          : '') +
        note(
          solved
            ? v
              ? '相同电阻，功率与电压的平方成正比'
              : '两支路电流相同，流过甲的电流是乙的两倍'
            : '三只灯泡的电阻相同，均视为常量',
          solved,
          210
        ),
      223
    )
  })
  register('P11-2', 'P2022-海南-16', (v, solved) => {
    const shunt = v || solved
    const y = shunt ? 46 : 68
    return picture(
      (shunt ? loop(104, y, 255, 128) + contact(104, y) + contact(255, y) : '') +
        wire([
          [36, y],
          [321, y],
        ]) +
        terminal(36, y) +
        terminal(321, y) +
        meter(179, y, 'G') +
        label(179, y - 24, '表头', edge, 13) +
        (v
          ? tag(179, 84, solved ? '分流电流偏小' : '表头已满偏', teal)
          : tag(179, y + 39, '90 Ω，1.0 mA', ink, 13)) +
        (shunt ? R(179, 128, solved && !v ? '10 Ω' : 'R', 56) : tag(179, 139, '要改成 10 mA 量程', brick)) +
        (solved
          ? arrow(115, 128, 146, 128, teal) +
            arrow(115, y, 146, y, teal) +
            label(128, 154, v ? '分流增大' : '9.0 mA', teal, 13)
          : '') +
        note(
          solved
            ? v
              ? '同一满偏电压，需要分流更多，应减小并联电阻'
              : '表头只通过总电流的十分之一，其余由并联电阻分流'
            : v
              ? '标准表测得总电流 4.80 mA，低于计划量程'
              : '图中只画需要改装的表头',
          solved,
          187
        ),
      200
    )
  })
  register('P11-3', 'P2022-河北-12', (v, solved) => {
    if (!v)
      return picture(
        wire([
          [38, 86],
          [319, 86],
        ]) +
          R(113, 86, 'R') +
          lamp(238, 86, '灯丝') +
          terminal(38, 86) +
          terminal(319, 86) +
          dash(80, 62, 80, 104) +
          dash(146, 62, 146, 104) +
          brace(80, 52, 146, '100 Ω', teal, -10) +
          brace(213, 124, 263, '断路', brick) +
          (solved ? markCut(238, 86) : '') +
          note(
            solved ? '只有一个故障，逐个测量可定位到灯丝' : '已断电并与其他部分断开，两个元件分别测量',
            solved,
            174
          ),
        187
      )
    const x = solved ? 177 : 112,
      u = solved ? 181 : 248
    return picture(
      panel(124, 20, 112, 81, 'slate') +
        r(137, 31, 86, 39, ivory) +
        arc(180, 86, 49, 225, 315, ink, 1.6) +
        rep(9, (i) =>
          l(...xy(180, 86, 44, 225 + 11.25 * i), ...xy(180, 86, 49, 225 + 11.25 * i), ink, 1.35)
        ) +
        l(180, 68, solved ? 210 : 152, 49, brick, 1.9) +
        label(180, 63, 'Ω', ink, 14) +
        label(179, 90, '倍率已换', ink, 13) +
        p('M143 101C40 136 47 159 ' + (x - 54) + ' 151', brick, 2.6) +
        p('M217 101C320 136 313 159 ' + (u + 54) + ' 151', ink, 2.6) +
        panel(x - 56, 144, 44, 14, 'clay') +
        panel(u + 12, 144, 44, 14, 'slate') +
        l(x - 12, 151, x + 2, 151, edge, 3) +
        l(u - 2, 151, u + 12, 151, edge, 3) +
        (solved ? label(180, 135, '短接', teal, 13) : '') +
        note(solved ? '短接两表笔，将指针调至欧姆刻度右端零位' : '待测电阻已取下，表笔尚未接入', solved, 184),
      197
    )
  })
  register('P11-3', 'P2022-北京-15', (v, solved) => {
    const layout = (x, out) => {
      const right = x + (v ? 243 : 146),
        a = x + (v ? 53 : 34),
        b = x + (v ? 152 : 99),
        j = out ? x + (v ? 98 : 65) : x + 9
      return (
        wire([
          [x, 114],
          [right, 114],
        ]) +
        terminal(x, 114) +
        terminal(right, 114) +
        meter(a, 114, 'A') +
        R(b, 114, 'Rₓ', 41) +
        wire([
          [j, 114],
          [j, 51],
          [right - 9, 51],
          [right - 9, 114],
        ]) +
        contact(j, 114) +
        contact(right - 9, 114) +
        meter((j + right - 9) / 2, 51, 'V') +
        (v
          ? label(a, 150, '4.0 mA', blue) +
            label((j + right - 9) / 2, 26, '3.0 V', blue) +
            (solved ? label(245, 81, '1.0 mA', teal) + label(b, 150, '3.0 mA', teal) : '')
          : label(x + 73, 153, out ? '只测 Rₓ' : '测 Rₓ 与 A', out && solved ? teal : ink, 13))
      )
    }
    return picture(
      (v ? layout(57, true) : layout(18, false) + split(180) + layout(196, true)) +
        note(
          solved
            ? v
              ? '先扣除电压表的电流，再求待测电阻'
              : '右图的电压表分流很小，此时测量误差更小'
            : v
              ? '电流表测干路电流，电压表只跨接待测电阻'
              : '比较电压表两种接法，A、V 均有内阻',
          solved,
          183
        ),
      196
    )
  })

  register('P12-1', 'P2025-浙江（1月）-1', (v, solved) =>
    picture(
      panel(38, 51, 136, 66, 'slate') +
        panel(172, 70, 10, 28, 'slate') +
        rep(4, (i) => panel(48 + i * 29, 58, 27, 51, 'jade')) +
        label(105, 90, v ? '2.0 A·h' : '30 W·h', ink, 16) +
        arrow(197, 85, 252, 85, blue) +
        (v ? meter(288, 84, 'V') + label(286, 40, '12 V', edge) : lamp(288, 84, '5.0 W', 288, 44)) +
        (solved ? label(176, 143, v ? '12 V × 2.0 A·h = 24 W·h' : '30 W·h ÷ 5.0 W = 6.0 h', teal) : '') +
        note(v ? '安时表示电荷量，瓦时表示能量' : '已知可输出电能和灯的功率', solved, 174),
      187
    )
  )
  function energyBars(input, labels, solved, footer) {
    const sum = labels.reduce((sum, [value]) => sum + value, 0)
    const w = solved ? 292 / sum : 0
    let x = 34
    return picture(
      tag(180, 25, input, ink) +
        (solved
          ? labels
              .map(([value, _, color], i) => {
                const stripe =
                  r(x, 44, w * value, 21, color) + t(x + (w * value) / 2, 60, String(value), white, 13)
                x += w * value
                return stripe
              })
              .join('')
          : '') +
        labels
          .map(([value, name, c], i) => {
            const u = [29, 206][i % 2],
              y = 94 + 46 * Math.floor(i / 2)
            return (
              chip(u, y - 13, 12, 13, c) +
              t(u + 20, y, name + (solved ? ' ' + value + ' W' : ''), ink, 13.5, 'start')
            )
          })
          .join('') +
        note(footer, solved, 177),
      190
    )
  }
  register('P12-1', 'P2022-浙江（1月）-12', (v, solved) => {
    if (!v && !solved)
      return picture(
        waterline(139) +
          panel(81, 121, 46, 32, 'slate') +
          wheel(104, 137, 11, 'azure') +
          panel(99, 38, 13, 86, 'slate') +
          pipe(99, 38, 97, 17) +
          dim(54, 38, 54, 139) +
          label(51, 91, '3.0 m', ink) +
          vec(204, 38, 316, 38, '10 m/s', 258, 26, blue) +
          label(249, 78, '每秒 1.0 kg 水', blue) +
          label(232, 122, '电动机 24 V、5.0 A', ink) +
          note('以水面为高度零点，水从喷口水平喷出', false, 187),
        200
      )
    return v
      ? energyBars(
          solved ? '电功率 80 W' : '电动机 20 V、4 A',
          [
            [56, '机械输出', teal],
            [16, '线圈发热', brick],
            [8, '摩擦损耗', plum],
          ],
          solved,
          solved ? '机械输出占输入的 70%' : '线圈电阻 1 Ω，每秒摩擦损耗 8 J'
        )
      : energyBars(
          '电功率 120 W',
          [
            [30, '增加势能', teal],
            [50, '增加动能', blue],
            [40, '线圈发热', brick],
          ],
          true,
          '用于提升和加速的功率都要扣除'
        )
  })
  register('P12-2', 'P2026-重庆-9', (v, solved) => {
    const y = v ? 86 : 62
    return picture(
      loop(41, y, 315, 143) +
        lamp(100, y, v ? '灯' : '5 Ω') +
        R(221, y, v ? '调光电阻' : '4 Ω', 74) +
        emf(124, 143, v ? 'E' : '6 V') +
        R(221, 143, v ? 'r' : '1 Ω') +
        (v
          ? wire([
              [166, y],
              [166, 33],
              [277, 33],
              [277, y],
            ]) +
            lever(202, 33, solved) +
            contact(166, y) +
            contact(277, y)
          : '') +
        (solved
          ? v
            ? wire(
                [
                  [166, y],
                  [166, 33],
                  [277, 33],
                  [277, y],
                ],
                teal,
                2.5
              ) + label(224, 63, '短接', teal, 13)
            : vec(42, y, 79, y, '0.60 A', 62, 43, teal) + label(185, 106, '电路总电阻 10 Ω', teal)
          : '') +
        note(
          solved
            ? v
              ? '总电流增大，内阻分得的电压增大'
              : '灯的电压等于电流乘灯的电阻'
            : v
              ? '考虑并联开关闭合后的变化'
              : '电源内阻也和灯串联',
          solved,
          205
        ),
      218
    )
  })
  register('P12-2', 'P2026-湖南-5', (v, solved) => {
    const setup = (x, i) => {
      const twice = v || i === 1
      return (
        loop(x - 66, 56, x + 66, 125) +
        R(x, 56, v ? (i ? '5 Ω' : '2 Ω') : '12 Ω') +
        (twice ? emf(x - 31, 125, '') + emf(x + 31, 125, '') : emf(x, 125, '')) +
        (v
          ? label(x, 27, solved ? (i ? '0.50 A' : '1.00 A') : i ? '调整后' : '调整前', ink)
          : arrow(x - 50, 27, x + 6, 27, teal) + label(x + 32, 31, i ? '1.6 A' : '1.0 A', teal)) +
        label(
          x,
          95,
          solved
            ? v
              ? '总内阻 1 Ω'
              : twice
                ? '2E，2r'
                : 'E，r'
            : twice
              ? v
                ? '两节串联'
                : '两组串联'
              : '一组电池',
          edge,
          13
        )
      )
    }
    return picture(
      setup(92, 0) +
        split(180, 15, 136) +
        setup(268, 1) +
        note(
          solved
            ? v
              ? '总电动势为 3 V，电路总电阻从 3 Ω 变为 6 Ω'
              : '加一组相同电池，电动势和内阻都翻倍'
            : v
              ? '每节电池的内阻都是 0.50 Ω'
              : '两次使用同样的外电阻',
          solved,
          175
        ),
      188
    )
  })
  register('P12-2', 'P2025-浙江（6月）-10', (v, solved) =>
    picture(
      loop(46, 51, 313, 135) +
        R(187, 51, v ? '' : '负载 R', 83, brick) +
        (v
          ? arrow(211, 24, 164, 75, brick) +
            label(187, 98, '可调负载', brick, 13) +
            emf(96, 135, '10 V') +
            R(165, 135, '1 Ω') +
            R(260, 135, '3 Ω')
          : emf(117, 135, '12 V') + R(221, 135, '3 Ω')) +
        (v ? label(259, 114, '导线', edge, 13) : label(178, 97, '1 Ω、3 Ω 或 9 Ω', edge, 13)) +
        (solved
          ? label(v ? 163 : 222, 165, '内阻', edge, 13) + label(276, 29, v ? '4 Ω' : '3 Ω', teal)
          : '') +
        note(
          solved
            ? '负载电阻等于其余部分的等效电阻时功率最大'
            : v
              ? '只求可调负载获得的功率'
              : '比较三种负载获得的功率',
          solved,
          196
        ),
      209
    )
  )
  register('P12-3', 'P2026-广西-11', (v, solved) =>
    picture(
      loop(70, 38, 288, 145) +
        emf(139, 145, 'E') +
        R(223, 145, 'r') +
        meter(179, 38, 'V') +
        (!v
          ? wire([
              [70, 99],
              [288, 99],
            ]) +
            contact(70, 99) +
            contact(288, 99) +
            lever(97, 99, solved) +
            R(202, 99, '6.0 Ω', 68) +
            label(241, 29, solved ? '1.20 V' : '1.50 V', blue) +
            (solved ? vec(204, 74, 253, 74, '0.20 A', 324, 77, teal) : '')
          : label(179, 82, '电压表内阻有限', edge) +
            (solved ? vec(87, 38, 141, 38, 'I', 114, 26, teal) + label(180, 110, 'U = E − Ir', brick) : '')) +
        note(
          solved
            ? v
              ? '电压表中有电流通过，电源内阻分去一部分电压'
              : '接上外电阻后，内阻分得 0.30 V'
            : v
              ? '只有电压表接在电源两端'
              : '先只接电压表，再闭合开关',
          solved,
          207
        ),
      220
    )
  )
  register('P12-3', 'P2025-海南-15', (v, solved) => {
    if (v && solved)
      return plot(
        0.4,
        3,
        [
          [0.1, '0.10'],
          [0.4, '0.40'],
        ],
        [
          [2.6, '2.60'],
          [2.9, '2.90'],
          [3, '3.00'],
        ],
        ({ trace, pin, rule }) => [
          rule(0, 2.9, 0.1, 2.9) +
            rule(0.1, 2.5, 0.1, 2.9) +
            rule(0, 2.6, 0.4, 2.6) +
            rule(0.4, 2.5, 0.4, 2.6),
          trace([
            [0.1, 2.9],
            [0.4, 2.6],
          ]) +
            trace(
              [
                [0, 3],
                [0.1, 2.9],
              ],
              brick
            ) +
            pin(0.1, 2.9) +
            pin(0.4, 2.6) +
            pin(0, 3, brick),
        ],
        '电流为零时的纵截距是电动势',
        true,
        { xLabel: 'I/A', yLabel: 'U/V', yMin: 2.5, title: '纵轴有省略' }
      )
    const y = v ? 48 : 92
    return picture(
      loop(39, y, 315, y + 64) +
        meter(87, y, 'A') +
        R(156, y, v ? '保护' : '2 Ω', 51) +
        R(251, y, '', 65) +
        label(251, y + 26, '负载', edge, 13) +
        arrow(271, y - 21, 231, y + 21, ink) +
        emf(130, y + 64, 'E') +
        R(216, y + 64, 'r') +
        (v
          ? wire([
              [39, y + 64],
              [39, 166],
              [315, 166],
              [315, y + 64],
            ]) +
            meter(178, 166, 'V') +
            contact(39, y + 64) +
            contact(315, y + 64)
          : wire([
              [199, y],
              [199, 37],
              [315, 37],
              [315, y],
            ]) +
            meter(256, 37, 'V') +
            contact(199, y) +
            contact(315, y)) +
        (!v ? label(120, 43, solved ? '斜率 = −(r + 2 Ω)' : '斜率 −2.8 V/A', teal, 13) : '') +
        note(
          v
            ? '电压表跨在电源外部两端'
            : solved
              ? '斜率的绝对值包括保护电阻和电源内阻'
              : '电压表只跨接负载，保护电阻为 2 Ω',
          solved,
          215
        ),
      228
    )
  })

  // Magnetic field symbols viewed along the field axis.
  const fieldDot = (x, y, out = false, c = teal, z = 5) => {
    return (
      ring(x, y, z, c) +
      (out
        ? dot(x, y, z * 0.36, c)
        : l(x - z * 0.65, y - z * 0.65, x + z * 0.65, y + z * 0.65, c, 1.6) +
          l(x - z * 0.65, y + z * 0.65, x + z * 0.65, y - z * 0.65, c, 1.6))
    )
  }
  function fluxGrid(x, y, u, z, out = false, c = teal, n = 5, m = 3) {
    return rep(n, (i) =>
      rep(m, (j) => fieldDot(x + ((i + 0.5) * (u - x)) / n, y + ((j + 0.5) * (z - y)) / m, out, c))
    )
  }
  register('P13-1', 'P2022-浙江（6月）-5', (v, solved) => {
    if (!v)
      return picture(
        ring(163, 90, 63, blue) +
          rep(8, (i) => l(...xy(163, 90, 56, i * 45), ...xy(163, 90, 63, i * 45), edge, 1.6)) +
          poly(
            [
              [89, 90],
              [163, 77],
              [163, 103],
              [89, 90],
            ],
            ink,
            1.6,
            blue
          ) +
          poly(
            [
              [237, 90],
              [163, 77],
              [163, 103],
              [237, 90],
            ],
            ink,
            1.6,
            brick
          ) +
          ball(163, 90, 6, 'ochre') +
          label(256, 95, 'N', brick) +
          label(69, 95, 'S', blue) +
          label(163, 20, '北', ink) +
          label(305, 95, '东', ink) +
          (solved ? vec(163, 129, 262, 129, 'B', 276, 133, teal) : '') +
          note(
            solved ? '小磁针北极所指的方向就是该点的磁场方向' : '俯视静止的小磁针，红色一端是北极',
            solved,
            178
          ),
        191
      )
    return picture(
      [90, 268]
        .map((x, i) => {
          return (
            rep(3, (j) => arrow(x - 68, 49 + 37 * j, x + 68, 49 + 37 * j, blue, 1.8, 7)) +
            (i ? panel(x - 4, 34, 8, 104, 'clay') : panel(x - 52, 82, 104, 8, 'clay')) +
            label(x, 22, i ? '线圈面竖直' : '线圈面水平', ink) +
            (solved ? label(x, 158, i ? 'Φ = BS' : 'Φ = 0', teal) : '')
          )
        })
        .join('') +
        split(179, 13, 144) +
        note(solved ? '磁场垂直穿过线圈平面时，磁通量最大' : '从南向北看，箭头为水平向东的磁场', solved, 190),
      203
    )
  })
  register('P13-1', 'P2022-上海-15', (v, solved) => {
    if (!v) {
      return picture(
        [86, 267]
          .map((x, i) => {
            return (
              o(x, 85, 61, 'none', edge, 2.3) +
              o(x, 85, 30.5, i ? ice : warm, i ? blue : brick, 1.3) +
              fluxGrid(x - 19, 65, x + 19, 105, !!i, i ? blue : brick, 2, 2) +
              label(x, 41, '2r', edge, 13) +
              label(x, 112, 'r', edge, 13) +
              label(x, 167, i ? '竖直向上' : '竖直向下', i ? blue : brick) +
              (solved ? label(x, 132, i ? '+Bπr²' : '−Bπr²', ink, 13) : '')
            )
          })
          .join('') +
          arrow(159, 85, 193, 85, ink) +
          note(solved ? '只有半径为 r 的区域有磁场，两次通量异号' : '俯视圆环，取向上为正', solved, 197),
        210
      )
    }
    return picture(
      r(52, 41, 128, 95, ice) +
        r(180, 41, 128, 95, warm) +
        loop(52, 41, 308, 136) +
        dash(180, 41, 180, 136) +
        fluxGrid(52, 41, 180, 136, true, blue, 5, 3) +
        fluxGrid(180, 41, 308, 136, false, brick, 3, 2) +
        label(116, 25, '向外 0.30 T', blue) +
        label(244, 25, '向里 0.10 T', brick) +
        (solved ? label(116, 159, '+0.0030 Wb', blue) + label(244, 159, '−0.0010 Wb', brick) : '') +
        note(solved ? '左右区域的磁通量要保留正负号再相加' : '线圈面积均分，取向外为正', solved, 186),
      199
    )
  })
  const sine = (x, y, length, wavelength, amp, phase = 0, c = teal, dashStyle = 'none') =>
    curve(
      (u) => [x + u, y - amp * Math.sin((Math.PI * 2 * u) / wavelength + phase)],
      0,
      length,
      c,
      2.4,
      Math.max(40, Math.ceil((24 * length) / wavelength)),
      dashStyle
    )
  register('P13-2', 'P2023-海南-10', (v, solved) =>
    picture(
      [55, 129]
        .map((y, i) => {
          const len = i ? 84 : 56,
            col = i ? brick : plum
          if (v)
            return (
              pipe(25, y, 35, 18) +
              r(65, y - 12, 200, 24, ice) +
              (i && !solved
                ? label(159, y + 4, '每秒光子数？', edge, 13)
                : rep(i ? 10 : 5, (j) => ball(75 + (i ? 20 : 40) * j, y, 6, 'ochre'))) +
              label(305, y + 4, i ? '2P' : 'P', teal)
            )
          return (
            dash(67, y, 322, y, light) +
            sine(67, y, 252, len, 15, 0, col) +
            label(42, y + 4, i ? '600' : '400', col) +
            (v ? '' : brace(67, y - 24, 67 + len, 'λ', col, -6))
          )
        })
        .join('') +
        note(
          solved
            ? v
              ? '频率相同，每个光子的能量不变，光子数加倍'
              : '波长越短，频率越高，光子能量越大'
            : v
              ? '比较同一频率下每秒发出的光子数，数量为示意'
              : '两段的水平长度相同，波长单位为 nm',
          solved,
          180
        ),
      193
    )
  )
  register('P13-2', 'P2023-江苏-14', (v, solved) => {
    const frame = (x, y, len, d) => {
      const add = (q) => l(x, y, x + len, y + q, peach, 1.5)
      return (
        [d, -d].map(add).join('') +
        star(x, y, 9) +
        panel(x + len - 3, y - d, 7, 2 * d, 'azure') +
        dim(x, y + 30, x + len, y + 30, light)
      )
    }
    if (v)
      return space(
        frame(60, 39, 74, 9) +
          frame(60, 117, 222, 18) +
          t(97, 62, 'r', white) +
          t(169, 141, '3r', white) +
          t(190, 39, '直径 d', white) +
          t(319, 122, '2d', white) +
          (solved ? t(267, 78, '面积 ×4', sun) : ''),
        solved ? '同样时间内，光强降为九分之一，镜头面积变为四倍' : '以通过镜头边缘的两条光线表示接收范围',
        solved
      )
    return space(
      rep(12, (i) => pointer(81, 84, 59, i * 30, light, 1.3)) +
        star(81, 84, 13) +
        orbiter(274, 84, 1.12, 90) +
        panel(251, 72, 6, 24, 'azure') +
        l(100, 84, 251, 72, sun) +
        l(100, 84, 251, 96, sun) +
        t(249, 30, '接收比例 10⁻⁸', white) +
        t(85, 165, '点光源', white) +
        t(250, 141, solved ? '接收功率 6×10⁻¹⁰ W' : '2.0×10⁶ 个/秒', sun, 13),
      solved ? '接收功率除以接收比例，才是光源总功率' : '卫星镜头只接收很小一部分光，图示不按比例',
      solved
    )
  })

  // Distinguish trajectories measured in the ground frame from slips
  // measured on a board. Motion arrows refer to a single instant.
  function bot(x, y, col = 'azure', k = 1) {
    return g(
      x,
      y,
      tile(
        -16,
        -38,
        [
          '......00........',
          '......03........',
          '..000000000000..',
          '..044444444440..',
          '..043000000030..',
          '..043055005530..',
          '..043000000030..',
          '..022222222220..',
          '....00000000....',
          '0000433333330000',
          '0320455555530230',
          '0220423322230320',
          '0000422222230000',
          '....00000000....',
          '.....03..03.....',
          '.....00..00.....',
        ],
        pal(col),
        2
      ) +
        wheel(-7, -5, 5) +
        wheel(7, -5, 5),
      0,
      k
    )
  }
  const tracks = (row) => rep(2, (i) => row(i, 63 + i * 79))
  register('P14-1', 'P2026-四川-1', (v, solved) =>
    picture(
      tracks((i, y) => {
        const x = v && i ? 262 : 80
        const distance = v ? (i ? -90 : 135) : 110
        return (
          rail(20, y, 320) +
          bot(x, y, i ? 'azure' : 'jade') +
          label(v && i ? 303 : 41, y - 16, v ? '40 kg' : i ? '35 kg' : '60 kg', ink, 13) +
          vec(
            x,
            y - 45,
            x + distance,
            y - 45,
            v ? (i ? '2 m/s' : '3 m/s') : '5 m/s',
            x + distance / 2,
            y - 23,
            blue
          ) +
          (solved ? label(i && v ? 83 : 272, y - 25, v ? (i ? '−80' : '120') : i ? '175' : '300', teal) : '')
        )
      }) +
        note(
          solved
            ? '绿色数字是动量，单位为 kg·m/s'
            : v
              ? '同一台机器人，先向右，后向左'
              : '两台机器人的质量不同，向右匀速行驶',
          solved,
          185
        ),
      198
    )
  )
  register('P14-1', 'P2023-广东-10', (v, solved) =>
    picture(
      rail(24, 115, 335, 10) +
        crate(148, 115, 60, 42, 'jade', '甲') +
        crate(208, 115, 60, 42, 'azure', '乙') +
        (v
          ? vec(263, 95, 243, 95, '阻力 1 N', 282, 81, brick) +
            vec(177, 70, 257, 70, solved ? '平均 4 N' : '推力', 210, 60, teal) +
            label(206, 32, '乙从静止到 1.2 m/s', blue)
          : vec(43, 92, 117, 92, '2 N', 80, 80, brick) +
            vec(95, 52, 159, 52, '0.60 m/s', 126, 40, blue) +
            label(208, 50, '静止', edge)) +
        (solved ? label(180, 155, v ? '乙的动量增加 0.60 kg·m/s' : '外力冲量为 0.20 N·s', teal) : '') +
        note(v ? '只分析乙受到的两个水平力' : '两滑块刚接触，之后仍有电机向右推甲', solved, 186),
      199
    )
  )
  register('P14-1', 'P2022-湖南-14', (v, solved) => {
    const h = v ? 85 : 57
    return picture(
      rail(30, 155, 308, 11) +
        dash(109, 155, 109, v ? 155 - h : 38) +
        dash(244, 155, 244, 155 - h) +
        ball(109, v ? 155 - h : 38, 9, 'clay') +
        ball(244, 155 - h, 9, 'clay') +
        ball(109, 146, 9, 'clay') +
        ball(244, 146, 9, 'clay') +
        dim(50, v ? 155 - h : 38, 50, 146) +
        label(50, 119, v ? '0.80 m' : '1.80 m', ink, 13) +
        dim(300, 155 - h, 300, 146) +
        label(300, 129, '0.80 m', ink, 13) +
        vec(127, v ? 80 : 55, 127, 133, solved ? (v ? '5 m/s' : '6 m/s') : '下落', 159, 116, blue) +
        vec(226, 136, 226, 155 - h + 6, solved ? '4 m/s' : '反弹', 201, 145, teal) +
        (v
          ? vec(109, 24, 109, 59, solved ? '3 m/s' : '拍击', 147, 46, brick)
          : tag(206, 62, '接触 0.10 s', brick, 13)) +
        note(
          v ? '最高点拍击，左右两列错开表示下落和反弹' : '两列错开表示下落和反弹，碰撞中还受重力',
          solved,
          189
        ),
      202
    )
  })
  register('P14-2', 'P2025-贵州-2', (v, solved) =>
    picture(
      tracks((i, y) => {
        const x = v && i ? 140 : 76,
          u = i ? 229 : 157
        const distance = v ? (i ? -32 : 64) : i ? 30 : 120
        return (
          rail(20, y, 338, 9) +
          walker(x, y, 1.28) +
          walker(u, y, 1.28) +
          label(x - 24, y - 9, '甲', teal) +
          label(u + 24, y - 9, '乙', blue) +
          vec(
            x,
            y - 44,
            x + distance,
            y - 44,
            v ? (i ? '1 m/s' : '2 m/s') : i ? 'v/4' : 'v',
            v ? (i ? 70 : 111) : i ? 121 : 133,
            y - 23,
            teal
          ) +
          (i
            ? solved
              ? v
                ? vec(u, y - 44, 325, y - 44, '3 m/s', 300, y - 24, brick)
                : label(299, y - 36, '乙占总动量 ¾', brick, 13)
              : label(278, y - 33, '乙未知', brick, 13)
            : label(221, y - 30, '静止', edge))
        )
      }) + note(solved ? '推开前后，甲、乙两者的总动量不变' : '上图是推开前，下图是推开后', solved, 180),
      193
    )
  )
  register('P14-2', 'P2022-北京-10', (v, solved) => {
    const last = v ? 7 : 4,
      cross = v ? 4 : 3
    return plot(
      2,
      last,
      [1, 2],
      v ? [0, 4, 7] : [0, 2, 3, 4],
      ({ trace, pin, text, rule }) => [
        rule(1, 0, 1, cross) + rule(0, cross, 1, cross),
        trace(
          [
            [0, 0],
            [1, cross],
            [2, v ? 5 : 2],
          ],
          blue
        ) +
          trace(
            [
              [0, 4],
              [1, cross],
              [2, last],
            ],
            brick
          ) +
          pin(1, cross) +
          text(0.36, v ? 1.1 : 0.55, '甲', blue) +
          text(0.36, v ? 5 : 3, '乙', brick) +
          (solved ? text(1.46, 0.97, v ? '甲 1　乙 3' : '甲 −1　乙 1', teal) : ''),
      ],
      solved ? '右侧斜率表示碰后速度，单位 m/s' : '按所给斜率作图，示意两车在 1 s 时相碰',
      solved,
      { yLabel: 'x/m' }
    )
  })
  register('P14-2', 'P2025-江苏-14', (v, solved) => {
    const M = v ? '2m' : '3m'
    const row = (y, n) => {
      const x = [156, 229, 128][n],
        dx = [80, -80 / (v ? 3 : 2), 80 / (v ? 9 : 4)][n]
      return (
        rail(21, y, 339, 8) +
        ball(74, y - 16, 16, 'slate') +
        ball(287, y - 16, 16, 'slate') +
        ball(x, y - 10, 10, 'clay') +
        label(x, y - 24, 'm', brick, 13) +
        label(74, y - 12, M, edge, 13) +
        label(287, y - 12, M, edge, 13) +
        arrow(x + Math.sign(dx) * 10, y - 10, x + Math.sign(dx) * 10 + dx, y - 10, brick) +
        label(82 + n * 103, y - 37, n === 0 ? '初始' : n === 1 ? '第一次后' : '第二次后', edge, 13) +
        (n > 0
          ? label(n === 1 ? 142 : 192, y - 11, n === 1 ? (v ? 'v/3' : 'v/2') : v ? 'v/9' : 'v/4', brick, 13)
          : label(218, y - 24, 'v', brick))
      )
    }
    return picture(
      (solved
        ? row(56, 0) + row(121, 1) + row(186, 2)
        : row(93, 0) + tag(180, 130, '两边大球原来都静止', ink)) +
        note(
          solved ? '只标小球的速度，每次碰撞后都反向' : '第一次先碰右球，第二次再碰左球',
          solved,
          solved ? 218 : 171
        ),
      solved ? 231 : 184
    )
  })
  register('P14-3', 'P2025-山东-6', (v, solved) => {
    if (v)
      return picture(
        tracks(
          (i, y) =>
            rail(32, y, 324) +
            cart(i ? 91 : 118, y, 'jade', '后') +
            cart(i ? 254 : 208, y, 'clay', '前') +
            (i
              ? solved
                ? vec(91, y - 37, 103, y - 37, '1 m/s', 71, y - 45, teal) +
                  vec(254, y - 37, 338, y - 37, '7 m/s', 285, y - 45, brick)
                : label(190, y - 43, '前车相对后车向右 6 m/s', blue)
              : spring(148, y - 15, 178, 5, 5) + vec(124, y - 44, 172, y - 44, '4 m/s', 207, y - 39, blue))
        ) +
          note(solved ? '对地速度相差 6 m/s，平均值仍为 4 m/s' : '两车质量相同，释放弹簧后分开', solved, 183),
        196
      )
    return space(
      tracks((i, y) => {
        const x = i ? 75 : 133,
          u = i ? 220 : 198
        return (
          panel(x - 32, y - 25, 64, 28, 'jade') +
          panel(u - 31, y - 25, 62, 28, 'ochre') +
          label(x, y - 6, '3m', ink) +
          label(u, y - 6, 'm', ink) +
          (i
            ? arrow(u, y - 39, u + 108, y - 39, peach) +
              t(297, y - 47, '2v', peach) +
              (solved ? arrow(x, y - 39, x + 36, y - 39, mint) + t(46, y - 34, '2v/3', mint) : '')
            : arrow(x, y - 39, x + 54, y - 39, mint) + t(210, y - 34, 'v', mint))
        )
      }),
      '上图为分离前，下图为分离后，箭头都相对同一参考系',
      solved
    )
  })
  register('P14-3', 'P2024-河北-15', (v, solved) => {
    if (v)
      return picture(
        tracks((i, y) => {
          const x = 65 + 113 * i
          y += 6
          return (
            p('M24 ' + (y - 11) + 'h310l-13 19H37Z', edge, 2, peach) +
            walker(x, y - 12, 1.25) +
            crate(i ? 168 : x - 25, y - 11, 27, 21) +
            vec(x + 10, y - 42, x + 113, y - 42, i ? '人再走 2 m' : '背包同行 2 m', x + 66, y - 51, blue) +
            (solved ? tag(i ? 88 : 252, y - 23, i ? '船退 ⅔ m' : '船退 1 m', teal, 13) : '')
          )
        }) + note('相对船看，第一段人和包一起走，第二段只走人', solved, 182),
        195
      )
    const shift = solved ? 58 : 0
    return picture(
      waterline(134) +
        shelf(93, 68, 325, 11) +
        bot(93, 68) +
        label(93, 23, '20 kg', blue, 13) +
        label(207, 55, '浮板 60 kg', ink) +
        dash(93, 71, 93, 164) +
        shelf(93 - shift, 133, 325 - shift, 11) +
        bot(325 - shift, 133) +
        (solved
          ? brace(93 - shift, 161, 93, '1 m', brick) + brace(93, 161, 325 - shift, '3 m', teal)
          : brace(93, 160, 325, '沿板 4 m', teal)) +
        note(
          solved ? '机器人和板反向移动，位移大小之比为 3 ∶ 1' : '按板对齐画出行走前后，浮板对岸位移未知',
          solved,
          205
        ),
      218
    )
  })

  // Oscillations measure displacement from equilibrium. Amplitude is
  // measured to an endpoint, while each interval between gate passages
  // spans only half of one complete trip.
  const equilibrium = (x, y, h = 65) => dash(x, y - h, x, y + 12) + label(x, y + 31, '平衡位置', edge, 13)
  register('P15-1', 'P2023-上海-8', (v, solved) => {
    const x = v ? 146 : 253
    return picture(
      equilibrium(180, 107, 56) +
        (v
          ? post(28, 64, 52) + spring(33, 94, x - 12, 8, 10) + rail(22, 107, 328, 10)
          : dash(25, 94, 318, 94, light)) +
        arrow(127, 26, 271, 26, ink, 1.7) +
        label(302, 31, '正向', ink, 13) +
        ball(x, 94, 12, 'jade') +
        vec(x, 65, x - 58, 65, 'v', x - 39, 55, blue) +
        (solved ? vec(x, 95, x + (v ? 63 : -63), 95, 'a', v ? 222 : 203, 86, brick) : '') +
        note(
          solved
            ? v
              ? '速度向左，加速度向右，越远离平衡位置减速越快'
              : '加速度始终指向平衡位置，此刻也向左'
            : v
              ? '振子刚向左越过平衡位置'
              : '微粒在平衡位置右侧，正向左运动',
          solved,
          170
        ),
      183
    )
  })
  register('P15-1', 'P2022-浙江（6月）-11', (v, solved) => {
    if (v)
      return picture(
        post(22, 32, 96) +
          rail(15, 123, 339, 9) +
          spring(27, 107, 220, 9, 13) +
          ball(236, 107, 16, 'ochre') +
          dash(180, 31, 180, 132) +
          brace(180, 36, 292, 'A', edge, -12) +
          brace(180, 69, 236, 'A/2', teal, -9) +
          label(180, 155, 'O', ink) +
          label(292, 155, '右端', edge) +
          dash(292, 34, 292, 139) +
          note(
            solved ? '形变量为最大值的一半，弹性势能为最大值的四分之一' : 'O 为平衡位置，振幅为 A',
            solved,
            186
          ),
        199
      )
    return picture(
      post(25, 55, 69) +
        post(335, 55, 69) +
        l(25, 97, 335, 97, gray, 5) +
        spring(31, 97, 108, 9, 9) +
        spring(252, 97, 330, 9, 9) +
        ball(180, 97, 13, 'clay') +
        brace(108, 52, 252, '空隙', edge, -9) +
        vec(180, 74, 238, 74, 'v', 209, 66, blue) +
        (solved ? arrow(181, 132, 116, 132, teal) + label(222, 138, '半个周期后', teal, 13) : '') +
        note(
          solved ? '半个周期后反向经过中点，后半程的动能变化重复' : '从中点向右出发，两侧弹簧完全相同',
          solved,
          173
        ),
      186
    )
  })
  register('P15-1', 'P2025-湖北-9', (v, solved) => {
    const top = 50,
      x = 93,
      y = 133
    return picture(
      crown(x, 105) +
        l(x, 18, x, top, ink, 2) +
        ball(x, top, 13, 'jade') +
        coil(x, top + 13, y - top - 26, 8) +
        ball(x, y, 13, 'clay') +
        label(58, 54, '上球', teal) +
        label(57, 138, '下球', brick) +
        dash(110, y, 196, y) +
        dim(151, 97, 151, 169) +
        label(174, 117, 'A', edge) +
        label(174, 158, 'A', edge) +
        label(243, y + 4, '平衡位置', edge, 13) +
        (solved
          ? ball(251, 69, 9, 'jade') +
            (v
              ? vec(251, 69, 251, 18, '5 N', 277, 23, teal) +
                vec(246, 69, 246, 89, '2 N', 219, 90, brick) +
                vec(256, 69, 256, 99, '3 N', 285, 103, plum)
              : vec(251, 69, 251, 34, '弹力 mg', 294, 45, plum) +
                vec(251, 69, 251, 104, '重力 mg', 291, 106, brick))
          : tag(249, 44, v ? '线最多承受 5 N' : '上球始终静止', teal, 13) +
            tag(249, 78, v ? '每球 0.20 kg' : '两球质量相同', ink, 13)) +
        note(
          solved
            ? v
              ? '下球到最低点时，线的张力最大'
              : '下球到最高点时，细线张力最小，临界值为零'
            : '下球在平衡位置上下振动，振幅为 A',
          solved,
          198
        ),
      211
    )
  })
  register('P15-2', 'P2026-浙江（6月）-11', (v, solved) => {
    if (v)
      return picture(
        crown(127, 125, 19) +
          block(127, 34, 58, 21, 'ochre') +
          dot(127, 45, 3, ink) +
          l(127, 45, ...xy(127, 45, 100, 85), edge, 2) +
          ball(...xy(127, 45, 100, 85), 10, 'azure') +
          arrow(79, 34, 48, 34, brick) +
          arrow(177, 34, 208, 34, brick) +
          dash(127, 45, 127, 153) +
          tag(261, 61, '驱动 0.80 Hz', brick) +
          tag(261, 98, '固有 0.50 Hz', blue) +
          note(
            solved ? '稳定后，摆动频率与驱动频率相同' : '周期性驱动悬点，观察足够长时间后的摆动',
            solved,
            179
          ),
        192
      )
    const curveAt = (f, c) =>
      curve((k) => [44 + 284 * k, 140 - 93 / Math.sqrt(1 + 1300 * (k - f) ** 2)], 0.03, 1, c, 2.3, 150)
    return picture(
      axis(44, 145, 329, 27, 'f', 'A') +
        curveAt(0.4, teal) +
        curveAt(0.8, brick) +
        [0.4, 0.8]
          .map((freq, i) => {
            const x = 44 + 284 * freq
            return (
              dash(x, 47, x, 145) +
              label(x, 35, i ? '乙' : '甲', i ? brick : teal) +
              label(x, 166, freq.toFixed(2) + ' Hz', ink, 13)
            )
          })
          .join('') +
        note(
          solved ? '甲的峰值频率为乙的一半，摆长约为乙的四倍' : '只比较共振峰所在的频率，峰形为示意',
          solved,
          191
        ),
      204
    )
  })
  register('P15-2', 'P2023-河北-11', (v, solved) => {
    if (v)
      return picture(
        crown(95, 93) +
          l(95, 19, 95, 111, edge, 2) +
          ball(95, 127, 16, 'slate') +
          dim(131, 19, 131, 111) +
          dim(131, 111, 131, 127) +
          label(149, 70, 'l', ink) +
          label(149, 123, 'r', ink) +
          dash(95, 127, 136, 127) +
          (solved
            ? axis(206, 142, 332, 37, 'l', 'T²') +
              l(206, 119, 314, 40, teal, 2.6) +
              dash(206, 119, 314, 119) +
              tag(270, 137, '斜率 4π²/g', brick, 13)
            : tag(258, 57, '摆线长 l', blue) + tag(258, 95, '球半径 r', brick)) +
          note(solved ? '加上同一个半径，只改变纵截距' : '每次都用同一小球，只改变细线长度', solved, 183),
        196
      )
    return picture(
      crown(94, 101) +
        l(94, 19, 94, 132, edge, 2) +
        ball(94, 132, 10, 'slate') +
        arc(94, 19, 113, 76, 104, gray, 1.4, '4 4') +
        panel(51, 124, 15, 16, 'slate') +
        panel(123, 124, 15, 16, 'slate') +
        l(65, 132, 123, 132, brick, 2) +
        label(94, 162, '光电门', edge) +
        label(247, 39, '从第 1 次到第 41 次', ink, 14) +
        rep(
          3,
          (i) => dot(195 + i * 55, 93, 4, teal) + label(195 + i * 55, 118, ['1', '2', '3'][i], ink, 13)
        ) +
        arrow(198, 93, 247, 93, teal) +
        arrow(253, 93, 302, 93, teal) +
        (solved ? brace(195, 75, 305, '1 个周期', brick, -8) : tag(251, 148, '总用时 36.0 s', blue, 13)) +
        note(
          solved ? '每两次相邻通过间隔半个周期，共经过 20 周期' : '右图按先后顺序标出前三次通过',
          solved,
          194
        ),
      207
    )
  })

  register('P16-1', 'P2022-福建-9', (v, solved) => {
    const center = 181
    const wave = (shift, color, d = 'none') =>
      curve(
        (x) => [x, 96 + (v ? -1 : 1) * 45 * Math.sin(((x - center - shift) * Math.PI) / 114)],
        25,
        328,
        color,
        2.5,
        91,
        d
      )
    return picture(
      dash(26, 96, 328, 96) +
        wave(0, teal) +
        (solved
          ? wave(v ? -19 : 19, blue, '4 4') +
            vec(center, 96, center, 59, '质点', center + (v ? -30 : 30), 53, brick)
          : '') +
        dot(center, 96, 4, ink) +
        vec(v ? 291 : 71, 31, v ? 191 : 171, 31, '传播方向', v ? 241 : 121, 20, blue) +
        note(
          solved ? '虚线是稍后波形，在同一横坐标处比较位移' : '黑点位于平衡位置，实线为此刻的波形',
          solved,
          175
        ),
      188
    )
  })
  register('P16-1', 'P2023-上海-7', (v, solved) => {
    const length = v ? 10 : 4.6,
      scale = 258 / length
    const x = 44,
      u = x + scale * (v ? 4 : 3)
    return picture(
      dash(26, 99, 332, 99) +
        dot(x, 99, 4) +
        (solved
          ? sine(x, 99, 258, 0.8 * scale * (v ? 2.5 : 1), 25, v ? 0 : Math.PI / 2, blue) +
            dot(u, 99, 4, ink) +
            dash(u, 52, u, 132) +
            brace(x, 141, u, v ? '4.0 m' : '3.0 m', ink) +
            brace(u, 48, x + 258, v ? '3 个波长' : '2 个波长', teal, -10) +
            label(301, 144, '波前', blue)
          : (v
              ? tag(99, 142, '原点', ink)
              : brace(x, 141, u, '3.0 m', ink) +
                dot(u, 99, 4, ink) +
                label(x, 78, '甲', ink) +
                label(u, 78, '乙', ink)) +
            vec(88, 47, 274, 47, v ? '波速 5.0 m/s' : '波速 2 m/s', 181, 34, blue)) +
        note(
          solved
            ? '示例波形中，相隔的波长数等于已振动的周期数'
            : v
              ? '从原点开始计时，只向右传播'
              : '从波刚到甲点时开始计时',
          solved,
          186
        ),
      199
    )
  })
  register('P16-1', 'P2022-河北-16', (v, solved) => {
    if (!solved)
      return picture(
        dash(24, 89, 333, 89) +
          dot(73, 89, 4, ink) +
          dot(282, 89, 4, ink) +
          vec(73, 89, 73, v ? 41 : 133, '甲', 52, 94, brick) +
          label(281, 76, '乙', teal) +
          vec(117, 53, 264, 53, v ? '6 m/s' : '8 m/s', 190, 39, blue) +
          brace(73, 147, 282, v ? '3 m' : '4.0 m', edge) +
          note(v ? '波刚到甲，甲先向上' : '波刚到甲，甲先向下', false, 194),
        207
      )
    const k = 249,
      u = 52 + 0.5 * k
    return picture(
      axis(52, 94, 316, 27, 't/s', 'y', 142) +
        l(52, 94, u, 94, teal, 3) +
        sine(u, 94, 0.5 * k, 0.4 * k, 46, v ? 0 : Math.PI, teal) +
        (v ? [0.6, 1] : [0.8])
          .map((n, i) => {
            const x = 52 + n * k
            return (
              dot(x, 48, 4, brick) +
              dash(x, 48, x, 134) +
              label(x, 33, i ? '第二次' : '第一次', brick, 13) +
              label(x, 153, n.toFixed(2), ink, 13)
            )
          })
          .join('') +
        label(u - 5, 118, '0.50', ink, 13, 'end') +
        dot(u, 94, 4, ink) +
        note(v ? '乙起振后到第二次波峰，共经过 1.25 个周期' : '乙到 0.50 s 才起振，先下后上', true, 183),
      196
    )
  })
  register('P16-2', 'P2025-海南-5', (v, solved) => {
    const X = (m) => 63 + m * 48
    const trace = (y, shift, c) =>
      dash(18, y, 339, y) +
      curve((m) => [X(m), y - 21 * Math.cos(((m - shift) * Math.PI) / 2)], -0.75, 5.65, c, 2.3)
    return picture(
      trace(69, 0, teal) +
        trace(138, 1, brick) +
        dot(X(0), 48, 4, teal) +
        dot(X(1), 117, 4, brick) +
        label(X(0), 37, '0', ink) +
        label(solved && !v ? X(1) + 21 : X(1), 106, '1 m', brick) +
        label(318, 39, '初始', teal, 13) +
        label(305, 108, '0.20 s 后', brick, 13) +
        (solved
          ? dash(X(v ? 4 : 0), 48, X(1), 117, blue, 2.1) +
            dot(X(v ? 4 : 0), 48, 4, teal) +
            label(X(v ? 4 : 2), 35, v ? '4 m' : '右移 1 m', blue, 13)
          : vec(X(3), 27, X(v ? 1.5 : 4.5), 27, '传播', X(v ? 2.25 : 3.75), 18, blue)) +
        note(
          solved
            ? v
              ? '从 4 m 处的峰左移到 1 m，移动 3 m'
              : '原点的峰移到 1 m 处，移动 1 m'
            : '两图横轴对齐，只考虑不到一个周期的传播',
          solved,
          189
        ),
      202
    )
  })
  register('P16-2', 'P2025-陕晋宁青-8', (v, solved) => {
    const interval = v ? '6 m' : '3 m'
    const line = (y, n = 0) => {
      const end = v ? y - 21 : y + 21
      return (
        dash(45, y, 301, y) +
        (n ? sine(45, y, 256, 256 / n, 21, Math.PI / 2, teal) : '') +
        dot(45, y - 21, 5, blue) +
        dot(301, end, 5, brick) +
        label(24, y - 16, '甲', blue) +
        label(324, end + 4, '乙', brick)
      )
    }
    if (!solved)
      return picture(
        line(93) +
          brace(45, 37, 301, interval, ink, -10) +
          note(v ? '甲、乙始终同相，图示同到波峰的时刻' : '甲、乙始终反相，图示甲在波峰的时刻', false, 159),
        172
      )
    if (v)
      return picture(
        line(87, 2) +
          brace(45, 35, 301, '6 m', ink, -8) +
          brace(45, 132, 173, '一个波长 3 m', teal) +
          note('在题设波速范围内，两点之间只能放下 2 个波长', true, 184),
        197
      )
    return picture(
      line(59, 0.5) +
        line(140, 1.5) +
        label(179, 30, '相距半个波长', teal, 13) +
        label(179, 100, '相距 1.5 个波长', teal, 13) +
        note('波长可以是 6 m 或 2 m，其余都不超过 1.5 m', true, 193),
      206
    )
  })
  register('P16-3', 'P2023-浙江（1月）-6', (v, solved) => {
    return picture(
      dash(35, 70, 325, 70) +
        sine(35, 70, 288, 144, 27, 0, teal) +
        (solved
          ? sine(35, 70, 288, 144, 27, Math.PI, brick, '5 4') +
            label(180, 23, '实线为噪声，虚线为抵消它的波', edge, 13)
          : label(180, 23, v ? '噪声 500 Hz' : '噪声频率 f', teal)) +
        brace(35, 126, 179, v && solved ? '周期 2 ms' : '一个周期', teal) +
        (solved ? brace(179, 126, 251, v ? '1 ms' : '半周期', brick) : '') +
        note(
          solved
            ? '任一时刻两波的位移互为相反数，合位移为零'
            : v
              ? '另一列波原本与噪声同相'
              : '只看耳膜这一点的振动，横轴表示时间',
          solved,
          175
        ),
      188
    )
  })
  register('P16-3', 'P2025-黑吉辽内-5', (v, solved) => {
    if (v)
      return picture(
        axis(50, 96, 322, 25, 't', 'y', 149) +
          (solved ? sine(50, 96, 250, 224, 52, Math.PI / 2, teal) : '') +
          sine(50, 96, 250, 224, 26, Math.PI / 2, brick, '6 3') +
          label(30, 75, 'A', brick) +
          (solved
            ? label(29, 49, '2A', teal) +
              dash(106, 39, 106, 147) +
              dot(106, 96, 4, teal) +
              label(106, 163, 'T/4', teal, 13)
            : '') +
          note(
            solved ? '实线为合振动，此刻位移为零，振幅仍为 2A' : '两列波完全同相，用一条虚线表示各自的振动',
            solved,
            189
          ),
        202
      )
    const source = (x, y, n) => {
      return ball(x, y, 7, 'azure') + l(x, y, 180, 38, edge, 1.7) + label(x, y + 28, 'S' + n, blue)
    }
    return picture(
      r(20, 17, 320, 149, ice) +
        source(116, 86, '₁') +
        source(282.4, 114.8, '₂') +
        dot(180, 38, 4, ink) +
        label(180, 24, 'P', ink) +
        label(102, 58, solved ? '2.5λ' : '1.00 m', ink) +
        label(280, 62, solved ? '4λ' : '1.60 m', ink) +
        label(178, 144, 'λ = 0.40 m', blue) +
        note(
          solved ? '路程相差 1.5 个波长，同相波源在 P 处振动相反' : '两波源同相，比较到 P 点的路程',
          solved,
          190
        ),
      203
    )
  })

  // Angles in ray diagrams are defined by the interface normal. On the
  // screen, band centres (including dark bands) follow the same spacing.
  const boundary = (y, top = '空气', bottom = '液体') =>
    r(13, y, 334, 91, ice) +
    l(13, y, 347, y, edge, 2) +
    label(318, y - 50, top, ink, 13) +
    label(318, y + 61, bottom, blue, 13)
  const toward = (x, y, length, deg, c = brick) => arrow(...xy(x, y, length, deg), x, y, c, 2.4)
  const rightAngle = (x, y, deg) => g(x, y, p('M0 9H9V0', edge, 1.4), deg)
  register('P17-1', 'P2024-天津-1', (v, solved) => {
    const x = 177,
      y = 93,
      a = v ? 195 : 165
    return picture(
      boundary(y, '包层', '纤芯') +
        dash(x, 19, x, 168) +
        label(x, 18, '法线', edge, 13) +
        toward(x, y, 143, a) +
        (v
          ? angle(x, y, 42, -165, -90, '75°', 22)
          : angle(x, y, 62, 165, 180, '15°', 29) + tag(102, 39, '临界角 68°', ink, 13)) +
        (solved
          ? v
            ? pointer(x, y, 84, 45, blue) + label(228, 124, '折射光', blue) + angle(x, y, 29, 45, 90, 'r', 14)
            : pointer(x, y, 144, 15, blue) + angle(x, y, 31, 90, 165, '75°', 18)
          : '') +
        note(
          solved
            ? v
              ? '折射角 r 小于 75°，出射方向仅为示意'
              : '入射角 75° 大于临界角，在纤芯内全反射'
            : v
              ? '从折射率较小的包层射向纤芯'
              : '光从纤芯内部射向包层',
          solved,
          203
        ),
      216
    )
  })
  register('P17-1', 'P2022-江苏-12', (v, solved) => {
    const y = 83
    if (!v)
      return picture(
        boundary(y) +
          dash(171, 15, 171, 172) +
          toward(171, y, 133, 210) +
          pointer(171, y, 133, -30, brick) +
          pointer(171, y, 99, 60, blue) +
          rightAngle(171, y, -30) +
          angle(171, y, 36, 210, 270, '60°', 18) +
          label(74, 67, '入射光', brick, 13) +
          label(260, 66, '反射光', brick, 13) +
          label(257, 150, '折射光', blue, 13) +
          (solved ? angle(171, y, 32, -90, -30, '60°', 17) + angle(171, y, 35, 60, 90, '30°', 24) : '') +
          note(
            solved ? '反射角 60°，折射角 30°，用折射定律求折射率' : '反射光与折射光垂直，虚线为法线',
            solved,
            200
          ),
        213
      )
    const a = 90,
      b = 250,
      h = 80
    const [x, z] = xy(a, y, h, 60)
    return picture(
      boundary(y) +
        [a, b]
          .map((u) => toward(u, y, 76, 225) + dash(u, y - 28, u, 179) + pointer(u, y, 103, 60, blue))
          .join('') +
        brace(a, 28, b, '10 cm', ink, -9) +
        angle(b, y, 36, 60, 90, '30°', 20) +
        (solved
          ? l(x, z, b, y, teal, 2.6) + rightAngle(x, z, -120) + label(207, 144, '垂直距离', teal, 13)
          : '') +
        note(
          solved ? '过右侧入射点作垂线，垂距等于 10 cm 乘 cos 30°' : '入射方向仅为示意，两条折射光线互相平行',
          solved,
          208
        ),
      221
    )
  })
  register('P17-1', 'P2023-浙江（6月）-13', (v, solved) => {
    const y = 65,
      dist = v ? 70 : 100,
      h = solved ? (v ? (dist * 4) / 3 : dist * 0.75) : 85
    const lamps = v ? [110, 250] : [180]
    return picture(
      r(15, y, 330, 104, ice) +
        l(15, y, 345, y, edge, 2) +
        lamps
          .map((x) => {
            const rays = (v ? [x < 180 ? 1 : -1] : [-1, 1])
              .map((s) => {
                const u = x + s * dist
                return (
                  toward(u, y, Math.hypot(dist, h), (Math.atan2(h, -s * dist) * 180) / Math.PI) +
                  dash(u, y - 17, u, y + 68) +
                  (solved ? angle(u, y, 22, 90, (Math.atan2(h, -s * dist) * 180) / Math.PI, 'C', 15) : '')
                )
              })
              .join('')
            return rays + ball(x, y + h, 8, 'ochre')
          })
          .join('') +
        (v
          ? brace(110, 180, 250, '2.0 m', ink) +
            brace(110, 35, 180, solved ? '1.0 m' : 'r', edge, -9) +
            brace(180, 35, 250, solved ? '1.0 m' : 'r', edge, -9)
          : brace(180, 37, 280, solved ? '1.20 m' : 'r', edge, -9)) +
        dim(35, y, 35, y + h) +
        label(40, y + h / 2 + 4, v ? (solved ? '4/3 m' : 'h') : '0.90 m', blue) +
        note(
          solved
            ? v
              ? '外切时每个出光圆半径为 1.0 m，C 为临界角'
              : '直达水面的边界光线以临界角 C 入射'
            : '沿竖直平面剖开看，图中角度不作测量依据',
          solved,
          v ? 223 : 196
        ),
      v ? 236 : 209
    )
  })
  const polarizer = (x, y, angleDeg) =>
    g(
      x,
      y,
      ring(0, 0, 32, blue) +
        rep(7, (i) => {
          const u = 8 * (i - 3),
            h = Math.sqrt(31 * 31 - u * u)
          return l(u, -h, u, h, blue, 1.1)
        }) +
        arrow(0, -22, 0, 22, brick, 2.3, 7, '', true),
      angleDeg
    )
  const slits = (x, y, double = true) => {
    const width = 8
    return double
      ? panel(x, y - 48, width, 28, 'slate') +
          panel(x, y - 13, width, 26, 'slate') +
          panel(x, y + 20, width, 28, 'slate')
      : panel(x, y - 48, width, 44, 'slate') + panel(x, y + 4, width, 44, 'slate')
  }
  register('P17-2', 'P2022-北京-2', (v, solved) => {
    if (!v)
      return picture(
        split(117, 21, 116) +
          split(235, 21, 116) +
          [0, 1]
            .map((i) => {
              const x = 29 + 117 * i,
                y = 81
              return (
                slits(x, y, !i) +
                (i ? [0] : [-16.5, 16.5])
                  .map((offset, j) =>
                    rep(3, (k) => arc(x + 8, y + offset, 17 + 16 * k, -46, 46, j ? brick : teal, 1.8))
                  )
                  .join('') +
                label(x + 29, 153, i ? '单缝衍射' : '双缝干涉', edge, 13)
              )
            })
            .join('') +
          polarizer(296, 81, 0) +
          label(296, 153, '光的偏振', solved ? brick : edge, 13) +
          note(
            solved ? '偏振选择垂直于传播方向的振动分量，是横波的特征' : '比较三种现象所说明的光的性质',
            solved,
            186
          ),
        199
      )
    return picture(
      polarizer(90, 84, 0) +
        polarizer(265, 84, 90) +
        arcArrow(265, 84, 46, -90, 0, teal) +
        label(90, 137, '第一片', edge) +
        label(265, 137, '第二片', edge) +
        label(312, 44, '90°', teal) +
        (solved ? tag(176, 29, '透振方向互相垂直', teal) : '') +
        note(
          solved ? '通过第一片的偏振光不能再通过第二片' : '沿光轴看，红色双箭头表示各自的透振方向',
          solved,
          170
        ),
      183
    )
  })
  const fringes = (x, y, w, period, c, offset = 0, h = 26) => {
    const n = Math.ceil(w / 1.35)
    const rgb = (hex, t) => [1, 3, 5].map((j) => parseInt(hex.slice(j, j + 2), 16) * t)
    return rep(n, (i) => {
      const u = (w * i) / n
      const intensity = Math.cos(((u - offset) * Math.PI) / period) ** 2
      const dark = rgb(ink, 1 - intensity)
      const mix = rgb(c, intensity).map((qty, i) => Math.round(qty + dark[i]))
      return r(x + u, y, w / n + 1, h, 'rgb(' + mix.join(',') + ')')
    })
  }
  register('P17-2', 'P2022-海南-14', (v, solved) => {
    const n = v ? 5 : 6,
      x = 54,
      k = 252 / n
    return picture(
      brace(x, 42, x + 252, v ? '12.0 mm' : '14.4 mm', edge, -11) +
        fringes(34, 65, 292, k, sun, 20 + (v ? k / 2 : 0), 39) +
        rep(
          n + 1,
          (i) =>
            dash(x + i * k, 44, x + i * k, 62) +
            label(
              x + i * k,
              126,
              i === 0 ? '1' : i === n ? String(n + 1) : solved ? String(i + 1) : '',
              edge,
              13
            )
        ) +
        (solved ? brace(x, 145, x + k, '2.4 mm', teal) : '') +
        note(
          solved
            ? v
              ? '从第一条到第六条暗纹，跨过 5 个间距'
              : '从第一条到第七条亮纹，跨过 6 个间距'
            : v
              ? '两端虚线都对准暗纹中心，起点计作第 1 条'
              : '两端虚线都对准亮纹中心，起点计作第 1 条',
          solved,
          191
        ),
      204
    )
  })
  register('P17-2', 'P2025-陕晋宁青-9', (v, solved) => {
    if (!solved)
      return picture(
        slits(110, 91) +
          panel(299, 20, 9, 140, 'slate') +
          vec(24, 61, 103, 61, v ? '480 nm' : '400 nm', 58, 47, v ? blue : plum) +
          vec(24, 117, 103, 117, '600 nm', 58, 139, brick) +
          dash(119, 91, 296, 91) +
          dot(298, 91, 3, ink) +
          label(241, 80, '中央亮纹', edge) +
          brace(118, 145, 299, v ? '屏距相同' : '1.0 m', ink) +
          note('两种单色光垂直照射同一双缝，位置标记为示意', false, 188),
        201
      )
    const x = 85,
      y = 58,
      k = 80,
      target = x + 2 * k
    return picture(
      fringes(52, y, 279, k * (v ? 0.8 : 2 / 3), v ? '#58b6ff' : '#cb9cfa', 33) +
        fringes(52, 118, 279, k, '#ffae40', 33) +
        label(28, y + 18, v ? '蓝' : '紫', v ? blue : plum) +
        label(28, 136, '橙', brick) +
        dash(x, 32, x, 160) +
        label(x, 23, '中央', edge) +
        dash(target, 31, target, 157, brick, 1.6) +
        label(target, 24, v ? '蓝暗与橙亮' : '两亮纹重合', brick, 13) +
        brace(x, 164, target, v ? '橙光第 2 级' : '2.4 mm', edge) +
        note(
          v ? '2 个橙光间距等于 2.5 个蓝光间距' : '紫光第 3 级与橙光第 2 级亮纹重合，中央为零级',
          true,
          211
        ),
      224
    )
  })

  // Keep the handedness of field symbols fixed to the viewer. The particle
  // path is computed from the same centre and radius as its construction.
  register('P18-1', 'P2023-江苏-2', (v, solved) => {
    const a = [112, 144],
      b = v ? [232, 144] : [112, 54],
      c = [232, 54]
    return picture(
      (v
        ? tint(0.35, fluxGrid(38, 23, 300, 169, false, blue, 8, 5))
        : rep(3, (i) => arrow(42, 32 + i * 49, 321, 32 + i * 49, blue, 1.75))) +
        poly([a, b, c], ink, 6) +
        arrow(...a, ...b, peach, 2.4, 10) +
        arrow(...b, ...c, peach, 2.4, 10) +
        label(v ? 263 : 82, 99, '0.30 m', edge, 13) +
        label(171, v ? 163 : 45, '0.40 m', edge, 13) +
        label(107, 163, '入', ink, 13) +
        label(246, 44, '出', ink, 13) +
        (solved
          ? v
            ? dash(...a, ...c, brick, 2.1) +
              pointer(171, 99, 57, (Math.atan2(-120, -90) * 180) / Math.PI, brick) +
              label(207, 110, '0.50 m', brick, 13)
            : fieldDot(112, 99, false, brick, 10) + label(204, 102, '安培力向里', brick)
          : '') +
        note(
          solved
            ? v
              ? '首尾相连得到有效长度，合力垂直于这条连线'
              : '水平段与磁场平行，只有竖直段受安培力'
            : v
              ? '蓝色叉号表示磁场垂直向里，橙色表示电流'
              : '蓝色箭头表示磁场，橙色箭头表示电流',
          solved,
          193
        ),
      206
    )
  })
  function incline(solved, desc, opposite = false) {
    const y = 157,
      x = 62,
      theta = 30
    const [u, z] = xy(x, y, 232, -theta)
    const a = xy(x, y, 105, -theta)
    return (
      g(
        x,
        y,
        shelf(0, 0, 232, 11, 'slate') +
          wheel(105, -9, 9, 'ochre') +
          (solved ? (opposite ? arrow(105, -11, 40, -11, brick) : arrow(105, -11, 163, -11, teal)) : ''),
        -theta
      ) +
      dash(x, y, u, y, gray) +
      angle(x, y, 52, -theta, 0, '30°', 24) +
      (desc ? label(u + 26, z + 5, desc, blue, 13) : '') +
      label(a[0] - 26, a[1] - 32, '棒', ink)
    )
  }
  register('P18-1', 'P2026-山东-16', (v, solved) => {
    if (v)
      return picture(
        rail(48, 97, 312, 10) +
          wheel(177, 88, 13, 'ochre') +
          vec(177, 74, solved ? 287 : 266, 74, solved ? '安培力 1.5 N' : '安培力', 267, 57, teal) +
          vec(177, 74, 89, 74, '重力分力 1.2 N', 108, 57, brick) +
          tag(76, 135, '下坡方向', ink) +
          tag(279, 135, '上坡方向', ink) +
          (solved ? vec(177, 117, 155, 117, '0.30 N', 167, 146, plum) : '') +
          note(
            solved ? '电流最大时，静摩擦力沿斜面向下' : '只看沿导轨的力，限制电流的是静摩擦力',
            solved,
            178
          ),
        191
      )
    return picture(
      incline(solved, '') +
        tag(103, 24, '磁场垂直斜轨', blue) +
        tag(278, 110, solved ? '安培力 0.80 N' : '安培力沿轨向上', teal, 13) +
        (solved ? tag(276, 141, '摩擦力 0.20 N', plum, 13) : '') +
        note(solved ? '电流最小时，静摩擦力沿斜轨向上，达到最大' : '侧视图，通电棒垂直于图面', solved, 190),
      203
    )
  })
  register('P18-2', 'P2023-海南-2', (v, solved) => {
    const x = v ? 262 : 97,
      y = v ? 66 : 113
    return picture(
      r(97, 24, 165, 132, ice) +
        tint(0.47, fluxGrid(97, 24, 262, 156, v, blue, 5, 4)) +
        charge(x, y, v ? '−' : '+', 11) +
        vec(x, y, x + (v ? -66 : 66), y, 'v', x + (v ? -43 : 43), y - 11, brick) +
        label(v ? 307 : 47, y + 5, v ? '电子' : '正粒子', ink) +
        (solved
          ? (v ? arc(x, y + 80, 80, 180, 270, teal, 2.6) : arc(x, y - 80, 80, 0, 90, teal, 2.6)) +
            vec(x, y, x, v ? 124 : 55, 'F', x + (v ? 18 : -18), v ? 120 : 64, teal)
          : '') +
        note(
          solved
            ? v
              ? '带负电，磁场力向下，轨迹也向下弯'
              : '向上的磁场力使轨迹向上弯'
            : v
              ? '磁场垂直纸面向外'
              : '磁场垂直纸面向里',
          solved,
          185
        ),
      198
    )
  })
  register('P18-2', 'P2024-广西-5', (v, solved) => {
    const x = 93,
      y = 36,
      R = 118,
      start = y + R
    const a = v ? (Math.asin(0.6) * 180) / Math.PI : 30
    const [u, z] = xy(x, y, R, a)
    return picture(
      r(x, 17, u - x, 151, ice) +
        (v ? '' : tint(0.45, fluxGrid(x, 17, u, 168, false, blue, 4, 5))) +
        l(x, 17, x, 172, gray) +
        l(u, 17, u, 172, gray) +
        vec(24, start, x, start, v ? 'O' : '入射', 52, start - 12, brick) +
        (v
          ? label(264, z + 4, '(4 cm，2 cm)', brick)
          : pointer(u, z, 65, -60, brick) + dash(u, z, 310, z) + angle(u, z, 32, -60, 0, '60°', 23)) +
        dot(u, z, 4, brick) +
        (solved
          ? arc(x, y, R, a, 90, teal, 2.6) +
            dot(x, y, 4, ink) +
            label(x - 16, y, 'C', ink) +
            l(x, y, u, z, teal, 1.7) +
            angle(x, y, 24, a, 90, v ? 'θ' : '60°', 23) +
            label(x - 21, y + 61, v ? '5 cm' : 'R', teal, 13)
          : v
            ? ''
            : label(x + 51, 82, 'B', blue)) +
        brace(x, 181, u, solved ? (v ? '4 cm' : '√3 R/2') : v ? '4 cm' : '磁区宽度', ink) +
        note(
          solved ? '从入射点和出射点分别向圆心连线' : '粒子从左侧沿水平方向进入，在右边界离开',
          solved,
          224
        ),
      237
    )
  })
  register('P18-2', 'P2024-重庆-14', (v, solved) => {
    const unit = v ? 25 : 21,
      x = 53,
      y = 151,
      start = v ? x : x + 8 * unit
    const R = 5 * unit,
      u = start + 4 * unit,
      z = y - 2 * unit
    return picture(
      axis(x, y, 333, 22, 'x', 'y') +
        label(x - 12, y + 15, 'O', ink) +
        dash(u, z, u, y) +
        dash(x, z, u, z) +
        dot(u, z, 4, brick) +
        label(u + (v ? 38 : 1), z - 30, v ? '(4r，2r)' : '(12，2)', brick) +
        vec(x, y, x + (v ? 51 : 109), y, '入射', v ? 91 : 112, 139, blue) +
        (!v ? tag(117, 31, '坐标单位为 cm', ink, 13) : '') +
        (solved
          ? dot(start, y - R, 4, ink) +
            l(start, y - R, start, y, teal, 1.8) +
            l(start, y - R, u, z, teal, 1.8) +
            arc(start, y - R, R, (Math.asin(0.6) * 180) / Math.PI, 90, teal, 2.6) +
            label(start + 27, y - R + 38, v ? '5r' : '5 cm', teal) +
            (v ? '' : dot(start, y, 4, ink) + label(start, 173, '8 cm', ink))
          : tag(v ? 260 : 243, v ? 33 : 58, v ? '半径未知' : 'R = 5 cm', blue)) +
        note(
          solved
            ? '圆心在开始偏转处的正上方，收集点也在圆上'
            : v
              ? '粒子从原点入射，轨迹向上弯'
              : '先沿 x 轴运动，开启磁场后开始偏转',
          solved,
          198
        ),
      211
    )
  })
  register('P18-3', 'P2024-甘肃-15', (v, solved) => {
    const x = 173,
      y = 95
    return picture(
      plates(68, 294, y, 111) +
        tint(0.38, fluxGrid(68, 39, 294, 151, false, blue, 7, 4)) +
        arrow(29, y, solved ? 329 : 139, y, teal, 2.5, 8) +
        charge(x, y, v ? '−' : '+') +
        label(45, y - 13, 'v', teal) +
        vec(267, 60, 267, 128, 'E', 290, 98, brick) +
        (solved
          ? vec(x, y, x, y - 42, v ? '电场力' : '磁场力', 135, 64, v ? brick : blue) +
            vec(x, y, x, y + 42, v ? '磁场力' : '电场力', 135, 130, v ? blue : brick)
          : '') +
        note(
          solved
            ? v
              ? '换成负电荷，两个力同时反向，仍然抵消'
              : '匀速直穿时，电场力和磁场力大小相等'
            : v
              ? '入射速度不变，换成负离子，场方向如图所示'
              : '速度向右，电场向下，磁场垂直纸面向里',
          solved,
          186
        ),
      199
    )
  })
  register('P18-3', 'P2022-海南-7', (v, solved) => {
    const x = 68,
      y = 156
    return picture(
      r(x, 22, 249, 145, ice) +
        tint(0.55, fluxGrid(x, 22, 317, 167, false, blue, 8, 5)) +
        arrow(15, y, x, y, ink) +
        charge(x, y, '+', 8) +
        [78, 117]
          .map((radius, i) => {
            const c = i ? brick : teal
            return (
              arc(x, y - radius, radius, 0, 90, c, 2.7) +
              dash(x, y - radius, x + radius, y - radius, c) +
              dot(x, y - radius, 3, c) +
              label(x + radius + (i ? 47 : 80), y - radius + 4, i ? '乙 3r' : '甲 2r', c)
            )
          })
          .join('') +
        note(
          solved
            ? v
              ? '加速电压相同，比荷与半径平方成反比'
              : '入射速度相同，比荷与半径成反比'
            : v
              ? '在相同电压下加速，再进入同一磁场'
              : '以相同速度进入同一磁场',
          solved,
          193
        ),
      206
    )
  })

  // Flux changes and moving conductors. A gap drawn on a wire is a true
  // interruption of that branch. The bar contacts are shown explicitly.
  const magnet = (x, y, south = false) =>
    panel(x - 17, y - 31, 34, 34, south ? 'clay' : 'azure') +
    panel(x - 17, y, 34, 34, south ? 'azure' : 'clay') +
    t(x, y - 10, south ? 'N' : 'S', white) +
    t(x, y + 21, south ? 'S' : 'N', white)
  function wind(x, y, w, n = 5, c = ink, vert = false) {
    const rad = w / (2 * n)
    return g(
      x,
      y,
      r(-w / 2, -2, w, 4, baseColor) +
        rep(n, (i) => arc(-w / 2 + (2 * i + 1) * rad, 0, rad, 180, 360, c, 2.3)),
      vert ? 90 : 0
    )
  }
  register('P19-1', 'P2025-浙江（1月）-15', (v, solved) =>
    picture(
      split(177, 18, 138) +
        magnet(91, 56, v) +
        vec(51, v ? 88 : 24, 51, v ? 24 : 88, 'v', 35, 60, teal) +
        ellipse(91, 135, 61, 17, 'none', edge) +
        dash(91, 92, 91, 162) +
        label(134, 101, v ? '离开' : '靠近', edge, 13) +
        ring(266, 95, 58, edge) +
        label(266, 23, '从上方看', edge, 13) +
        (solved
          ? arrow(90, 134, 90, 95, brick) +
            arcArrow(266, 95, 58, 180, -95, brick, 3) +
            fieldDot(266, 95, true, teal, 9) +
            label(266, 126, '感应磁场', teal, 13)
          : label(266, 100, '电流？', edge)) +
        note(
          solved
            ? v
              ? '向上磁通量减小，感应磁场向上'
              : '向下磁通量增加，感应磁场向上'
            : '左图看运动，右图判断线圈里的电流方向',
          solved,
          185
        ),
      198
    )
  )
  register('P19-1', 'P2023-北京-9', (v, solved) => {
    if (v)
      return picture(
        axesForFlux(solved) +
          note(
            solved
              ? '离场时间减半，电流大小加倍，发热时间减半'
              : '磁通量变化示意图，进场和离场的变化量大小相等',
            solved,
            178
          ),
        191
      )
    return picture(
      r(156, 24, 178, 124, ice) +
        fluxGrid(156, 24, 334, 148, false, blue, 6, 4) +
        loop(56, 42, 143, 129) +
        (solved
          ? loop(201, 42, 288, 129) +
            r(203, 44, 83, 83, '#fdf0bc') +
            fluxGrid(201, 42, 288, 129, false, blue, 3, 3) +
            label(243, 88, '面积', ink)
          : '') +
        dim(37, 42, 37, 129) +
        label(59, 150, '0.20 m', edge, 13) +
        vec(75, 86, 173, 86, '进入', 117, 76, teal) +
        note(
          solved ? '磁通量从 0 增至 0.020 Wb，除以电阻求电荷量' : '只研究从完全在外到完全进入的过程',
          solved,
          177
        ),
      190
    )
  })
  function axesForFlux(solved) {
    return (
      axis(38, 136, 328, 24, 't', 'Φ') +
      dash(38, 48, 298, 48) +
      dash(160, 48, 160, 136) +
      dash(228, 48, 228, 136) +
      poly(
        [
          [38, 136],
          [160, 48],
          [228, 48],
          [289, 136],
        ],
        teal,
        2.7
      ) +
      label(95, 44, '进入', blue) +
      label(272, 44, '离开', brick) +
      label(100, 155, solved ? 't' : '', blue) +
      label(257, 155, solved ? 't/2' : '', brick)
    )
  }
  register('P19-1', 'P2023-浙江（1月）-19', (v, solved) => {
    const end = v ? 4 : 3,
      mid = v ? 1 : 2
    return plot(
      end,
      4,
      [mid, end],
      v ? [0, 4] : [0, 2, 4],
      ({ trace, pin, rule, text }) => [
        rule(0, 4, mid, 4) + rule(mid, 0, mid, 4) + (v ? '' : rule(0, 2, 3, 2) + rule(3, 0, 3, 2)),
        trace([
          [0, 0],
          [mid, 4],
        ]) +
          trace(
            [
              [mid, 4],
              [end, v ? 0 : 2],
            ],
            brick
          ) +
          pin(mid, 4) +
          (solved
            ? text(mid / 2, 3.18, v ? '2 A' : '1 A', teal) +
              text((end + mid) / 2, 0.79, v ? '2/3 A' : '1 A', brick)
            : ''),
      ],
      solved ? '标出的电流为大小，净电荷要考虑前后电流反向' : '先增大后减小，比较两段磁通量变化的快慢',
      solved,
      { yLabel: 'Φ/Wb' }
    )
  })
  function movingBar(x, w, rName, broken = false, field = true) {
    return (
      (field ? r(30, 30, 300, 129, ice) + tint(0.38, fluxGrid(30, 30, 330, 159, false, blue, 8, 4)) : '') +
      wire([
        [330, 54],
        [46, 54],
        [46, 134],
        [330, 134],
      ]) +
      (broken ? g(46, 76, lever(0, 0), 90) : rName ? g(46, 94, R(0, 0, rName, 52), 90) : '') +
      panel(x - 6, 94 - w / 2, 12, w, 'ochre') +
      contact(x, 54) +
      contact(x, 134)
    )
  }
  register('P19-2', 'P2024-甘肃-4', (v, solved) =>
    picture(
      movingBar(155, v ? 106 : 128, '', v) +
        vec(165, 91, 271, 91, v ? 'v' : '4 m/s', 222, 79, teal) +
        (v
          ? label(36, 97, '断', edge, 13)
          : dim(121, 30, 121, 158) +
            label(104, 105, '0.80 m', ink, 13) +
            dim(287, 54, 287, 134) +
            label(312, 101, '0.50 m', ink, 13)) +
        (solved
          ? l(155, 54, 155, 134, brick, 4) + label(153, 48, '+', brick) + label(153, 151, '−', blue)
          : '') +
        note(
          solved
            ? v
              ? '电路即使断开，运动电荷仍会向棒的两端分离'
              : '回路中起作用的棒长是两接触点间的 0.50 m'
            : v
              ? '以磁场垂直向里为例，左边的开关断开'
              : '俯视导轨，量出棒长与两轨的间距',
          solved,
          188
        ),
      201
    )
  )
  register('P19-2', 'P2024-天津-4', (v, solved) => {
    if (v)
      return plot(
        2,
        2,
        [1, 2],
        solved ? [0, 1, 2] : [0, 1],
        ({ trace, pin, text, rule }) => [
          rule(0, 1, 1, 1) + rule(1, 0, 1, 1) + rule(2, 0, 2, 1),
          (solved
            ? trace(
                [
                  [1, 0],
                  [1, 1],
                ],
                teal
              ) +
              trace(
                [
                  [2, 0],
                  [2, 2],
                ],
                brick
              ) +
              pin(2, 2, brick) +
              text(1.53, 1.6, '新稳态', brick)
            : '') +
            pin(1, 1) +
            text(0.63, 1.26, '原稳态', blue),
        ],
        solved ? '稳态时安培力等于重力分力，稳定速度与电阻成正比' : '横轴和纵轴都以原稳态数值为单位',
        solved,
        { xLabel: 'R/R₀', yLabel: 'v/v₀' }
      )
    return picture(
      incline(solved, '') +
        tag(99, 25, '间距 1.0 m', ink) +
        label(272, 116, solved ? '安培力 0.50 N' : '磁场垂直轨道', blue, 13) +
        vec(108, 72, 73, 92, 'v', 65, 78, brick) +
        note(
          solved ? '稳定时，安培力沿斜轨向上，恰与重力分力平衡' : '侧视图，导体棒沿斜轨由静止下滑',
          solved,
          190
        ),
      203
    )
  })
  register('P19-2', 'P2026-北京-17', (v, solved) =>
    picture(
      movingBar(164, 101, v ? '3 Ω' : 'R') +
        vec(175, 86, 272, 86, '5 m/s', 224, 76, blue) +
        vec(175, 114, 175 + (v ? 19.4 : 38.8), 114, v ? '1 m/s' : '2 m/s', 255, 121, blue) +
        (v ? label(159, 26, '棒 1 Ω', ink) : label(154, 28, '轨距 0.50 m', edge, 13)) +
        (solved
          ? v
            ? label(94, 102, '1.8 J', brick)
            : vec(155, 96, 80, 96, '安培力', 116, 83, brick)
          : '') +
        note(
          solved
            ? v
              ? '总热量等于动能的减少量，外电阻分得 3/4'
              : '用速度变化求安培力冲量，再由冲量求电荷量'
            : '向右减速，蓝色长短箭头分别表示初速和末速',
          solved,
          187
        ),
      200
    )
  )
  register('P19-3', 'P2023-北京-5', (v, solved) => {
    const x = 51,
      u = 170,
      z = 292
    return picture(
      loop(x, 32, z, 154) +
        g(x, 96, emf(0, 0, ''), 90) +
        lever(81, 32, solved ? v : !v) +
        l(u, 32, u, 154, ink, 2.3) +
        contact(u, 32) +
        contact(u, 154) +
        lamp(u, 96, v ? '甲' : '灯', 138, 102) +
        wind(z, v ? 124 : 94, v ? 44 : 67, 5, ink, true) +
        label(z + 28, v ? 129 : 99, 'L', ink) +
        (v ? lamp(z, 68, '乙', 260, 72) : '') +
        (solved
          ? v
            ? arrow(u, 56, u, 78, teal) + label(215, 124, '甲先亮', teal, 13)
            : arrow(u, 145, u, 118, brick) +
              arrow(z, 33, z, 57, teal) +
              label(220, 73, '电流', teal, 13) +
              label(221, 94, '先维持', teal, 13)
          : v
            ? ''
            : arrow(u, 40, u, 70, teal) + arrow(z, 33, z, 60, teal)) +
        note(
          solved
            ? v
              ? '稳定后两支路的电流相等，两灯等亮'
              : '切断电源后，原先流过线圈的电流改从灯泡返回'
            : v
              ? '甲灯独立接在一条支路，乙灯与线圈串联'
              : '切断开关之前，电流从上向下通过两支路',
          solved,
          187
        ),
      200
    )
  })
  register('P19-3', 'P2025-河南-5', (v, solved) => {
    const plate = (x, slotted) =>
      panel(x, 49, 104, 97, 'sand') + (slotted ? rep(4, (i) => r(x + 19 + i * 20, 70, 5, 78, ice)) : '')
    if (!v)
      return picture(
        r(168, 25, 159, 136, ice) +
          fluxGrid(168, 25, 327, 161, false, blue, 6, 5) +
          plate(94, false) +
          tint(0.6, fluxGrid(168, 56, 198, 142, false, blue, 1, 3)) +
          dash(168, 23, 168, 165) +
          vec(62, 36, 136, 36, 'v', 97, 24, teal) +
          (solved ? arcArrow(163, 98, 27, 25, -311, ink, 2.7) + fieldDot(163, 98, true, ink, 7) : '') +
          note(solved ? '向里的磁通量增大，涡流产生向外的磁场' : '俯视金属片，右端正在进入磁场', solved, 185),
        198
      )
    return picture(
      plate(32, false) +
        plate(222, true) +
        label(84, 31, '完整摆片', edge) +
        label(274, 31, '开缝摆片', edge) +
        (solved
          ? ring(84, 102, 32, ink) + rep(5, (i) => ellipse(41 + 190 + 20 * i, 106, 5, 24, 'none', ink))
          : '') +
        note(solved ? '狭缝阻断大范围涡流，通常减弱电磁阻尼' : '摆片进入磁场的部分开有纵向狭缝', solved, 179),
      192
    )
  })
  register('P19-3', 'P2026-浙江（1月）-10', (v, solved) => {
    if (v)
      return plot(
        2,
        1,
        [
          [1, 't/2'],
          [2, 't'],
        ],
        [
          [0, '0'],
          [1, 'ΔI'],
        ],
        ({ trace, text, rule }) => [
          rule(0, 1, 2, 1) + rule(1, 0, 1, 1) + rule(2, 0, 2, 1),
          trace([
            [0, 0],
            [2, 1],
          ]) +
            trace(
              [
                [0, 0],
                [1, 1],
              ],
              brick
            ) +
            (solved ? text(1.54, 0.28, '原变化率', teal) + text(0.45, 0.85, '2 倍', brick) : ''),
        ],
        solved ? '感应电动势加倍，发热功率变为 4 倍，时间减半' : '只比较甲线圈同一电流变化量所用时间',
        solved,
        { xLabel: '时间', yLabel: 'I − I₀' }
      )
    return plot(
      0.3,
      2,
      [
        [0.1, '0.10'],
        [0.3, '0.30'],
      ],
      [0, [2, '2.0']],
      ({ trace, rule, pin, text }) => [
        rule(0.1, 0, 0.1, 2) + rule(0, 2, 0.1, 2),
        trace([
          [0, 0],
          [0.1, 2],
          [0.3, 2],
        ]) +
          pin(0.1, 2) +
          (solved ? text(0.06, 0.55, '发热', brick) + text(0.2, 1.24, '不再发热', teal) : ''),
      ],
      solved ? '只有甲的电流变化时，乙才有感应电流' : '图线表示甲线圈的电流随时间变化',
      solved,
      { yLabel: 'I/A' }
    )
  })

  // Alternating currents and transmission. The winding glyph denotes a
  // coil only. Voltages, currents and turns are given by adjacent labels.
  register('P20-1', 'P2022-海南-5', (v, solved) => {
    return picture(
      rep(4, (i) => arrow(38, 47 + 31 * i, 319, 47 + 31 * i, blue, 1.6)) +
        g(179, 94, panel(-64, -4, 128, 8, 'ochre'), v ? 90 : 0) +
        fieldDot(179, 94, true, ink, 6) +
        arcArrow(179, 94, 31, -90, -12, brick) +
        label(304, 32, 'B', blue) +
        (solved
          ? v
            ? dash(110, 94, 248, 94, brick, 3) + label(247, 70, 'T/4 后', brick)
            : label(99, 72, '磁通量为零', brick)
          : '') +
        note(
          solved ? '线圈平面平行磁场时，感应电动势的绝对值最大' : '沿转轴看，橙色线段表示开始时的线圈平面',
          solved,
          183
        ),
      196
    )
  })
  register('P20-1', 'P2025-山东-7', (v, solved) => {
    return plot(
      4,
      v ? 6 : 4,
      v
        ? [
            [1, 'T/4'],
            [2, 'T/2'],
            [4, 'T'],
          ]
        : [
            [2, 'T/2'],
            [4, 'T'],
          ],
      v ? [-6, 0, 6] : [-2, 0, 4],
      ({ trace, text, rule, shade }) => {
        const n = v ? 1 : 2,
          h = v ? 6 : 4,
          low = v ? -6 : -2
        return [
          (solved
            ? shade(
                [
                  [0, 0],
                  [0, h],
                  [n, h],
                  [n, 0],
                ],
                '#bce9db'
              ) +
              shade(
                [
                  [n, 0],
                  [n, low],
                  [n * 2, low],
                  [n * 2, 0],
                ],
                '#ffdab9'
              )
            : '') +
            rule(n, h, n, low) +
            rule(2 * n, low, 2 * n, 0),
          trace([
            [0, h],
            [n, h],
          ]) +
            trace(
              [
                [n, low],
                [2 * n, low],
              ],
              brick
            ) +
            (v
              ? trace(
                  [
                    [2, 0],
                    [4, 0],
                  ],
                  blue
                )
              : '') +
            (solved ? text(v ? 2.92 : 2.85, v ? 3 : 2, v ? '后半周电压为零' : '两段时间相同', edge) : ''),
        ]
      },
      solved ? '分别计算每段的电压平方，再按时间取平均' : '取一个完整周期，时间刻度按周期 T 标出',
      solved,
      { xLabel: 't', yLabel: 'U/V', yMin: v ? -6 : -2 }
    )
  })
  function transformer(x, y, h = 93) {
    return (
      l(x - 4, y - h / 2, x - 4, y + h / 2, edge, 2.3) +
      l(x + 4, y - h / 2, x + 4, y + h / 2, edge, 2.3) +
      g(x - 23, y, wind(0, 0, h, 6, ink), 90) +
      g(x + 23, y, wind(0, 0, h, 6, ink), -90)
    )
  }
  const acSource = (x, y) => o(x, y, 17, white, ink, 2) + sine(x - 11, y, 22, 22, 5, 0, blue)
  register('P20-2', 'P2022-北京-4', (v, solved) =>
    picture(
      loop(49, 43, 157, 141) +
        loop(203, 43, 311, 141) +
        transformer(180, 92, 84) +
        acSource(49, 92) +
        g(311, 92, R(0, 0, 'R'), 90) +
        label(102, 21, v ? '0.20 A' : solved ? '5.0 A' : '电流？', teal) +
        label(257, 21, v ? '1.0 A' : '0.50 A', teal) +
        label(102, 96, v ? '600 匝' : '220 V', blue) +
        label(257, 96, v ? (solved ? '120 匝' : '匝数？') : '2200 V', brick) +
        note(
          solved
            ? v
              ? '匝数之比与电流之比互为倒数'
              : '输入功率和输出功率相等，均为 1100 W'
            : '左为原线圈，右为副线圈，绕组匝数仅为示意',
          solved,
          182
        ),
      195
    )
  )
  function powerLine({ source, Rline, ratio, load, extra = '', parallel = false, closed = false }) {
    const u = parallel ? 282 : 312
    return (
      loop(46, 45, 189, 141) +
      loop(235, 45, u, 141) +
      acSource(46, 93) +
      R(113, 45, Rline, 54) +
      label(113, 25, '线路电阻', ink, 13) +
      transformer(212, 93, 83) +
      g(u, 93, R(0, 0, load, 46), 90) +
      (parallel
        ? wire([
            [u, 45],
            [333, 45],
            [333, 141],
            [u, 141],
          ]) +
          contact(u, 45) +
          contact(u, 141) +
          g(333, 65, lever(0, 0, closed, 25), 90) +
          g(333, 115, R(0, 0, 'R', 31), 90)
        : '') +
      label(112, 96, source, blue) +
      label(212, 26, ratio, brick) +
      (extra ? label(158, 172, extra, teal, 13) : '')
    )
  }
  register('P20-2', 'P2022-天津-8', (v, solved) =>
    picture(
      powerLine(
        v
          ? {
              source: '送端恒压',
              Rline: 'R线',
              ratio: '降压',
              load: 'R',
              parallel: true,
              closed: solved,
              extra: solved ? '线路电流增大，线损电压增大' : '并联第二个用电器',
            }
          : {
              source: '2200 V',
              Rline: '10 Ω',
              ratio: '10 ∶ 1',
              load: 'R',
              extra: solved ? '降压前为 2200 − 100 = 2100 V' : '线路电流 10 A',
            }
      ) +
        note(
          solved
            ? v
              ? '进入降压变压器的电压降低，用户电压也降低'
              : '先扣除输电线上的压降，再按匝数比降压'
            : '只画送电端以后的电路，降压器为理想变压器',
          solved,
          201
        ),
      214
    )
  )
  register('P20-2', 'P2023-天津-6', (v, solved) => {
    if (v)
      return ledger(
        '两种方案均交付 10 kW，线路电阻 20 Ω',
        ['方案一', '方案二'],
        [
          ['收端电压', '1 kV', '2 kV'],
          ['电流', ['10 A'], ['5 A']],
          ['线损', ['2.0 kW'], ['0.5 kW']],
        ],
        '相同有用功率下，发送功率之差等于线损之差',
        solved
      )
    return picture(
      powerLine({
        source: '1200 V',
        Rline: '20 Ω',
        ratio: '5 ∶ 1',
        load: '4 Ω',
        extra: solved ? '把 4 Ω 折算到原边得 100 Ω' : '副线圈只接一个纯电阻',
      }) +
        note(
          solved ? '线路电流 10 A，扣去 200 V 压降再降压' : '图中匝数比和电压有效值以标注为准',
          solved,
          199
        ),
      212
    )
  })
  function lc(x, d, L, C) {
    return (
      loop(x - 57, 47, x + 57, 135) +
      wind(x + 57, 91, 70, 6, ink, true) +
      r(x - 60, 91 - d / 2, 6, d, baseColor) +
      l(x - 76, 91 - d / 2, x - 38, 91 - d / 2, brick, 3) +
      l(x - 76, 91 + d / 2, x - 38, 91 + d / 2, blue, 3) +
      (L ? label(x + 28, 94, L, ink, 13) : '') +
      (C ? label(x - 19, 94, C, ink, 13) : '')
    )
  }
  register('P21-1', 'P2025-浙江（6月）-5', (v, solved) =>
    picture(
      lc(89, 10, 'L', 'C') +
        lc(270, v ? 10 : 40, v ? '2L' : 'L', solved ? (v ? 'C/2' : 'C/4') : '？') +
        label(89, 27, v ? '原状态' : '板距 d', edge) +
        label(270, 27, v ? '保持频率' : '板距 4d', edge) +
        arrow(162, 89, 189, 89, teal) +
        note(
          solved
            ? v
              ? '频率要保持不变，LC 的乘积必须不变'
              : '板距变为 4 倍，电容变为原来的四分之一'
            : '两种状态均为理想 LC 振荡回路',
          solved,
          173
        ),
      186
    )
  )
  register('P21-1', 'P2025-江苏-5', (v, solved) => {
    if (!solved)
      return picture(
        lc(168, 24, 'L', 'C') +
          label(87, 74, '+', brick) +
          label(87, 117, '−', blue) +
          vec(123, 47, 190, 47, '第一次放电', 156, 35, teal) +
          tag(293, 95, v ? '周期 T' : '周期 8.0 μs', edge, 13) +
          note('从电容器电荷量最大时开始计时', false, 177),
        190
      )
    const x = v ? 238 : 115
    return picture(
      axis(53, 93, 318, 32, 't', '', 157) +
        sine(53, 93, 246, 246, 48, Math.PI / 2, teal) +
        sine(53, 93, 246, 246, 48, 0, brick) +
        label(88, 24, '电荷量', teal, 13) +
        label(208, 24, '电流', brick, 13) +
        dash(x, 33, x, 155) +
        dot(x, 93, 4, teal) +
        dot(x, v ? 141 : 45, 4, brick) +
        label(x, 171, v ? '3T/4' : 'T/4', ink) +
        label(299, 115, 'T', ink) +
        note('两条曲线分别以各自最大值为单位', solved, 198),
      211
    )
  })
  register('P21-2', 'P2026-重庆-2', (v, solved) => {
    const length = 250
    return picture(
      [58, 135]
        .map((y, i) => {
          const period = i ? length / (v ? 2 : 10) : length
          return (
            dash(57, y, 313, y, light) +
            sine(57, y, length, period, 18, 0, i ? blue : teal) +
            label(32, y + 5, i ? '乙' : '甲', ink) +
            (i && solved && v
              ? label(276, y - 35, '200 MHz', brick)
              : brace(57, y - 29, 57 + period, v ? (i ? 'λ/2' : 'λ') : i ? '3 mm' : '3 cm', edge, -8))
          )
        })
        .join('') +
        note(
          solved
            ? '真空中传播速率相同，波长越短频率越高'
            : v
              ? '甲的频率为 100 MHz，乙的波长是甲的一半'
              : '两行水平方向表示相同的距离',
          solved,
          187
        ),
      200
    )
  })
  register('P21-2', 'P2026-黑吉辽-11', (v, solved) => {
    if (v)
      return picture(
        r(18, 79, 324, 89, ice) +
          l(18, 79, 342, 79, blue, 2) +
          shelf(18, 166, 342, 10, 'slate') +
          panel(131, 17, 89, 28, 'slate') +
          panel(162, 43, 26, 7, 'azure') +
          vec(167, 50, 167, 166, '去', 148, 108, brick) +
          vec(183, 166, 183, 50, '回', 201, 108, teal) +
          dim(68, 50, 68, 79) +
          label(105, 67, '1.0 m', edge) +
          dim(68, 79, 68, 166) +
          label(105, 127, solved ? '3.0 m' : '水深？', blue) +
          label(273, 64, '空气 c', ink) +
          label(271, 128, '水中 3c/4', blue) +
          note(
            solved ? '示数中扣除 1.0 m 空气段，再按水中光速换算' : '竖直测距，往返光线错开示意，请勿量取距离',
            solved,
            200
          ),
        213
      )
    return picture(
      panel(36, 48, 62, 74, 'slate') +
        panel(82, 65, 18, 40, 'azure') +
        r(100, 33, 187, 105, ice) +
        l(100, 33, 100, 138, blue, 2) +
        l(287, 33, 287, 138, blue, 2) +
        arrow(100, 76, 287, 76, brick) +
        arrow(287, 94, 100, 94, teal) +
        brace(100, 36, 287, '6 cm', edge, -12) +
        label(197, 123, '玻璃 n = 1.5', blue) +
        label(315, 89, '反射', ink) +
        note(
          solved ? '双程都在玻璃中，示数按真空光速换算成 9 cm' : '垂直入射，往返光线错开画出',
          solved,
          167
        ),
      180
    )
  })

  register('P22-1', 'P2022-重庆-11', (v, solved) => {
    if (v)
      return picture(
        wire([
          [34, 108],
          [325, 108],
        ]) +
          terminal(34, 108) +
          terminal(325, 108) +
          wire([
            [113, 108],
            [113, 44],
            [257, 44],
            [257, 108],
          ]) +
          meter(185, 44, 'V') +
          contact(113, 108) +
          contact(257, 108) +
          vec(41, 108, 95, 108, '50 μA', 69, 93, teal) +
          label(239, 34, '0.75 V', blue) +
          R(185, 108, solved ? '15 kΩ' : '热敏电阻', 78) +
          note('温度稳定后，记录热敏电阻两端的电压', solved, 158),
        171
      )
    return plot(
      30,
      1.8,
      [20, 30],
      [0, 1.2, 1.8],
      ({ trace, pin, rule, text }) => [
        rule(0, 1.2, 30, 1.2) + rule(0, 1.8, 20, 1.8) + rule(20, 0, 20, 1.8) + rule(30, 0, 30, 1.2),
        pin(20, 1.8) +
          pin(30, 1.2) +
          (solved
            ? trace(
                [
                  [20, 1.8],
                  [30, 1.2],
                ],
                brick,
                2,
                'none',
                '4 3'
              ) + text(16, 0.78, '下降 0.60 V', brick)
            : ''),
      ],
      solved ? '虚线连接两次读数，温差为 10 ℃' : '恒流 0.10 mA，比较两次读数',
      solved,
      { yLabel: 'U/V', xLabel: 't/℃' }
    )
  })
  register('P22-1', 'P2025-江西-12', (v, solved) => {
    if (v) {
      const max = solved ? 0.25 : 1
      return plot(
        max,
        40 * max,
        solved ? [0.125, 0.2] : [1],
        solved ? [0, 5, 10] : [0, 25, 40],
        ({ trace, rule, text, pin }) => [
          solved
            ? rule(0, 5, 0.2, 5) + rule(0.125, 5, 0.125, 0) + rule(0.2, 5, 0.2, 0)
            : rule(0, 25, 1, 25) + rule(0, 40, 1, 40),
          trace([
            [0, 0],
            [max, 40 * max],
          ]) +
            trace(
              [
                [0, 0],
                [max, 25 * max],
              ],
              brick
            ) +
            text(0.62 * max, 31 * max, '甲', teal) +
            text(0.94 * max, 17 * max, '乙', brick) +
            (solved ? pin(0.125, 5) + pin(0.2, 5, brick) : ''),
        ],
        solved ? '同样的电压变化，甲对应的温差更小' : '升温时，纵轴表示电压下降的大小',
        solved,
        { xLabel: 'Δt/℃', yLabel: '降幅/mV' }
      )
    }
    return plot(
      10,
      2.4,
      solved
        ? [
            [0, 30],
            [7.5, 37.5],
            [10, 40],
          ]
        : [
            [0, 30],
            [10, 40],
          ],
      [[1.8, '1.80'], 1.95, [2.4, '2.40']],
      ({ trace, pin, rule }) => [
        rule(0, 1.8, 10, 1.8) +
          rule(10, 1.8, 10, 2.4) +
          (solved ? rule(0, 1.95, 7.5, 1.95) + rule(7.5, 1.95, 7.5, 1.8) : ''),
        trace([
          [0, 2.4],
          [10, 1.8],
        ]) +
          pin(0, 2.4) +
          pin(10, 1.8) +
          (solved ? pin(7.5, 1.95, brick) : ''),
      ],
      solved ? '从 1.95 V 水平找到直线，再向下读温度' : '只看标定区间，近似为一条直线',
      solved,
      { yMin: 1.8, xLabel: 't/℃', yLabel: 'U/V' }
    )
  })
  function divider(sensor, other, source, pickR = null, value = '') {
    const x = pickR ? 244 : 116
    return (
      loop(46, 82, 314, 151) +
      emf(180, 151, '') +
      R(116, 82, sensor, 82, blue) +
      R(244, 82, other, 82, brick) +
      label(228, 139, source, edge, 13) +
      (pickR === null
        ? ''
        : wire([
            [x - 54, 82],
            [x - 54, 32],
            [x + 54, 32],
            [x + 54, 82],
          ]) +
          contact(x - 54, 82) +
          contact(x + 54, 82) +
          meter(x, 32, 'V') +
          (value ? label(x + 68, 32, value, teal, 13) : ''))
    )
  }
  register('P22-2', 'P2022-北京-13', (v, solved) =>
    picture(
      divider('压力传感器', v ? '电阻箱' : '定值电阻', '恒压源', solved || v ? true : null) +
        label(116, 52, '水位 ↑　阻值 ↓', blue, 13) +
        (solved
          ? label(177, 115, v ? '相同水位下，让输出电压降低' : '电流增大，定值电阻电压升高', teal, 13)
          : '') +
        note(
          v
            ? '监测电阻箱电压，报警阈值固定'
            : solved
              ? '水位越高，定值电阻分得的电压越多'
              : '想让控制电压随水位升高而升高',
          solved,
          191
        ),
      204
    )
  )
  register('P22-2', 'P2025-海南-7', (v, solved) =>
    picture(
      divider(v ? (solved ? '10 kΩ' : '？') : '12 kΩ', v ? '5 kΩ' : solved ? '6 kΩ' : '？', '6 V', v) +
        label(v ? 244 : 116, 60, v ? '2 V' : '4 V', teal, 13) +
        label(v ? 116 : 244, 55, v ? '光敏电阻' : '定值电阻', edge, 13) +
        (solved ? label(181, 118, '光敏端 4 V，定值端 2 V', teal) : '') +
        note(v ? '控制器只测定值电阻两端的电压' : '控制器只测光敏电阻两端的电压', solved, 191),
      204
    )
  )
  register('P22-2', 'P2025-河南-11', (v, solved) =>
    picture(
      loop(46, 40, 314, 108) +
        emf(113, 108, '') +
        R(117, 40, v ? '180 Ω' : '热敏电阻', 77, blue) +
        R(245, 40, solved && v ? '70 Ω' : '电阻箱', 77, brick) +
        wind(246, 108, 66, 5) +
        label(248, 134, v ? '线圈 50 Ω' : '电磁铁线圈', ink, 13) +
        label(73, 95, v ? '6 V' : '恒压', ink, 13) +
        (v
          ? vec(159, 40, 201, 40, '20 mA', 180, 27, teal)
          : tag(178, 77, solved ? '低温时电流小' : '温度 ↑　热敏阻值 ↓', teal, 13)) +
        note(
          v
            ? solved
              ? '目标温度时总电阻应为 300 Ω'
              : '达到目标温度时，电流恰为 20 mA'
            : '控制回路中，电流低于阈值接甲，高于阈值接乙',
          solved,
          171
        ),
      184
    )
  )

  // Molecular models and oil film measurements.
  register('P23-1', 'P2023-海南-5', (v, solved) => {
    if (v && solved) {
      const at = (s) => [179 + 89 * s, 130 - 48 * ((1 - Math.exp(-0.12 * s)) / (1 - Math.exp(-0.12))) ** 2]
      return picture(
        axis(41, 130, 322, 30, 'r', 'Eₚ') +
          tag(179, 25, '平衡位置附近的势能示意', edge, 14) +
          curve(at, -1.18, 1.25, teal, 2.6) +
          [-1, 0, 1]
            .map((s) => {
              const [x, y] = at(s)
              return (
                (s
                  ? dash(x, y, x, 130, gray) +
                    dot(x, y, 4.2, brick) +
                    label(x + (s === 1 ? -28 : 28), y - 12, '正值', brick, 13)
                  : dot(x, y, 4.2, teal)) + label(x, 154, ['0.99 r₀', 'r₀', '1.01 r₀'][s + 1], ink)
              )
            })
            .join('') +
          label(31, 135, '0', ink) +
          note('把最低点定为零，两个红点均在零势能线上方', true, 189),
        202
      )
    }
    if (solved)
      return picture(
        axis(42, 143, 328, 28, 'r', 'Eₚ') +
          curve((q) => [168 + q * 80, 143 - 112 * (1 - Math.exp(-0.78 * q)) ** 2], -0.87, 1.83, teal, 2.8) +
          dash(168, 34, 168, 143) +
          dot(168, 143, 4, teal) +
          label(168, 162, 'r₀', ink) +
          [-1, 1]
            .map((sign) => {
              const q = sign * 0.31
              return dot(168 + q * 80, 143 - 112 * (1 - Math.exp(-0.78 * q)) ** 2, 4, brick)
            })
            .join('') +
          vec(265, 61, 132, 61, '间距减小', 193, 47, blue) +
          note('沿曲线从右向左读，势能先下降，到 r₀ 后再上升', true, 189),
        202
      )
    return picture(
      [55, 131]
        .map((y, i) => {
          const u = (v ? !i : i) ? 213 : 259
          return (
            ball(92, y, 19, 'azure') +
            ball(u, y, 19, 'clay') +
            brace(92, y - 28, u, v ? (i ? '1.01 r₀' : '0.99 r₀') : i ? '稍小于 r₀' : '稍大于 r₀', ink, -8)
          )
        })
        .join('') +
        note(v ? '比较平衡距离附近两点，间距差异放大示意' : '两分子由远及近，经过平衡距离', false, 178),
      191
    )
  })
  register('P23-1', 'P2025-江苏-8', (v, solved) => {
    if (v)
      return picture(
        r(21, 20, 318, 127, ice) +
          (solved
            ? rep(7, (i) => {
                const a = (360 * i) / 7,
                  [x, y] = xy(180, 89, 41 + (i % 2) * 11, a)
                return ball(x, y, 5, 'azure') + pointer(x, y, 16, a + 180, blue, 1.45)
              })
            : '') +
          ball(180, 89, 19, 'sand') +
          label(269, 45, '悬浮颗粒', edge) +
          (solved
            ? label(80, 126, '水分子', blue)
            : poly(
                [
                  [50, 103],
                  [109, 59],
                  [145, 120],
                  [122, 84],
                  [180, 89],
                ],
                teal,
                2,
                'none',
                '3 4'
              )) +
          note(
            solved ? '放大示意，周围水分子的撞击并不平衡' : '虚线依次连接显微镜下不同时刻的颗粒位置',
            solved,
            176
          ),
        189
      )
    const sites = [
      [20, 16],
      [51, 29],
      [102, 18],
      [84, 52],
      [113, 69],
      [38, 76],
      [16, 47],
      [70, 87],
    ]
    return picture(
      [28, 205]
        .map(
          (x, i) =>
            panel(x, 45, 128, 102, 'slate') +
            r(x + 5, 50, 118, 92, ice) +
            sites
              .map(
                ([u, z], j) =>
                  ball(x + u, 45 + z, 5, 'azure') +
                  (solved
                    ? pointer(x + u, 45 + z, (i ? 17 : 11) * (0.6 + (j % 4) * 0.15), j * 137 + 49, blue, 1.5)
                    : '')
              )
              .join('') +
            label(x + 64, 28, i ? '升温后' : '升温前', i ? brick : blue)
        )
        .join('') +
        arrow(164, 91, 198, 91, brick) +
        note(
          solved ? '分子数和体积不变，分子的平均动能增大' : '同一密闭刚性容器，粒子数量为示意',
          solved,
          180
        ),
      193
    )
  })
  function film(x, y, a, b, shade = false) {
    const trace = (s) => [
      x + a * Math.cos(s) * (1 + 0.1 * Math.sin(3 * s)),
      y + b * Math.sin(s) * (1 + 0.08 * Math.sin(4 * s)),
    ]
    return p(
      path(trace, 0, 2 * Math.PI, 140) + 'Z',
      teal,
      2,
      shade ? 'none' : '#b8ebdb',
      shade ? '4 4' : 'none'
    )
  }
  register('P23-2', 'P2025-广西-8', (v, solved) => {
    if (v)
      return picture(
        film(180, 91, 117, 59) +
          grid(34, 15, 288, 144, 18, 18, '#8ab2a5') +
          (solved
            ? tint(0.67, r(52, 87, 18, 18, honey) + r(286, 87, 18, 18, honey) + r(160, 33, 18, 18, honey))
            : '') +
          note(
            solved ? '被舍去的边界格仍含油膜，记录的面积会偏小' : '描下轮廓，观察边界方格中被油膜覆盖的部分',
            solved,
            184
          ),
        197
      )
    if (!solved)
      return picture(
        film(170, 90, 122, 56) +
          label(173, 93, '铺展面积 S', teal) +
          tag(287, 27, '油酸体积 V', blue, 13) +
          note('俯视水面上摊开的油膜', false, 182),
        195
      )
    return picture(
      waterline(121) +
        rep(15, (i) => ball(51 + i * 17, 110, 8, 'ochre')) +
        dim(309, 102, 309, 118, brick) +
        label(324, 115, 'd', brick) +
        brace(42, 82, 297, '只排一层，尽量紧密', teal, -10) +
        note('球形为简化模型，单层厚度可近似作为分子直径', true, 177),
      190
    )
  })
  register('P23-2', 'P2026-海南-14', (v, solved) => {
    if (v)
      return picture(
        film(173, 86, 124, 61) +
          film(173, 86, 124 * Math.sqrt(0.8), 61 * Math.sqrt(0.8), true) +
          tag(167, 70, '虚线 200 cm²', ink) +
          tag(171, 107, '实线 250 cm²', teal) +
          note(
            solved
              ? '体积相同，面积之比为 4 ∶ 5，油膜厚度之比为 5 ∶ 4'
              : '虚线为提前描下的轮廓，实线为完全铺开后',
            solved,
            178
          ),
        191
      )
    return picture(
      panel(66, 17, 21, 72, 'slate') +
        r(70, 24, 13, 57, ice) +
        panel(72, 87, 9, 15, 'azure') +
        ball(76, 118, 6, 'ochre') +
        arrow(95, 118, 146, 118, teal) +
        film(235, 113, 83, 32) +
        label(234, 119, '200 cm²', teal) +
        label(188, 36, '1.0 mL 溶液共 50 滴', edge) +
        label(198, 64, solved ? '每滴纯油酸 4.0×10⁻⁵ cm³' : '油酸体积分数 1/500', brick, 13) +
        note(solved ? '用纯油酸体积除以面积，再把厘米换成米' : '一滴溶液铺成单层油膜', solved, 177),
      190
    )
  })

  // Gas laws. The bottom face of each piston marks the gas volume.
  function syringe(y, n, readout) {
    const x = 135,
      w = 7 * n
    return (
      panel(x, y - 20, 153, 43, 'slate') +
      r(x + 3, y - 17, 146, 36, white) +
      r(x + 3, y - 17, w, 36, ice) +
      panel(x + 3 + w, y - 18, 7, 38, 'slate') +
      r(x + 10 + w, y - 5, 188 - w, 13, gray) +
      panel(327, y - 17, 8, 37, 'slate') +
      rep(21, (i) => l(x + 3 + i * 7, y - 17, x + 3 + i * 7, y - 17 + (i % 5 ? 4 : 9), ink, 1.3)) +
      r(93, y - 5, 45, 11, edge) +
      r(93, y - 2, 47, 5, ice) +
      block(69, y, 52, 37, 'azure') +
      label(69, y + 5, 'p', ink) +
      (readout ? label(135 + w * 0.56, y + 10, n + ' mL', edge, 13) : '')
    )
  }
  register('P24-1', 'P2023-江苏-9', (v, solved) => {
    if (!v)
      return picture(
        syringe(98, 13, false) +
          label(71, 61, '压强传感器', blue, 13) +
          label(295, 61, '柱塞', ink, 13) +
          (solved
            ? tag(174, 31, '等温需要充分换热', teal) +
              rep(3, (i) => arrow(155 + i * 29, 109, 155 + i * 29, 143, teal))
            : '') +
          note(
            solved ? '以压缩为例，移动要慢，并等读数稳定再记录' : '注射器内封闭一定质量的空气',
            solved,
            168
          ),
        181
      )
    return picture(
      syringe(58, 18, true) +
        syringe(138, 8, true) +
        label(104, 24, '连接管 2 mL', blue, 13) +
        (solved
          ? label(232, 24, '共 20 mL', teal, 13) + label(232, 106, '共 10 mL', teal, 13)
          : label(104, 107, '连接管 2 mL', blue, 13)) +
        note(solved ? '两次总体积都要算上管内空气' : '观察柱塞位置，连接管也充满空气', solved, 190),
      203
    )
  })
  function manometer(x, level, final = false) {
    const left = final ? 70 : 82,
      right = final ? 70 : 112
    const bend = 'M' + x + ' 23V126a28 28 0 0 0 56 0V23'
    const tube = 'M' + x + ' ' + left + 'V126a28 28 0 0 0 56 0V' + right
    return (
      p(bend, edge, 26) +
      p(bend, ice, 22) +
      p(tube, '#8e9f9e', 22) +
      p(tube, '#b9cdcb', 9) +
      l(x - 13, 22, x + 13, 22, edge, 4) +
      r(x + 45, 17, 22, 10, baseColor) +
      label(x + 56, 16, '开口', ink, 13) +
      dash(x - 21, left, x + 98, left) +
      (!final
        ? dash(x - 21, right, x + 98, right) +
          dim(x + 88, left, x + 88, right) +
          label(x + 89, 102, '15 cm', brick, 13)
        : '') +
      (level ? dim(x - 20, 22, x - 20, left) + label(x - 23, (22 + left) / 2 + 5, level, ink, 13) : '')
    )
  }
  register('P24-1', 'P2022-上海-9', (v, solved) => {
    return picture(
      manometer(v ? 60 : 130, v ? '30 cm' : '') +
        (v
          ? solved
            ? manometer(239, '24 cm', true)
            : tag(263, 55, '终态液面相平', edge, 13) + tag(263, 98, '末态气柱长？', brick, 13)
          : label(81, 47, '封闭气体', blue, 13) +
            label(265, 43, '大气压', edge, 13) +
            label(267, 64, '75 cmHg', ink, 13)) +
        note(
          solved
            ? v
              ? '初压 60 cmHg，末压 75 cmHg，气柱缩短'
              : '右侧液面与左管内同一高度处的水银压强相同'
            : '左管封闭，右管开口，汞面高度以虚线标记',
          solved,
          192
        ),
      205
    )
  })
  register('P24-1', 'P2023-湖南-13', (v, solved) => {
    if (v)
      return picture(
        panel(57, 53, 179, 80, 'slate') +
          r(62, 58, 178, 70, ice) +
          post(217, 56, 73) +
          l(224, 91, 313, 91, edge, 6) +
          rep(3, (i) => arrow(296, 69 + i * 23, 229, 69 + i * 23, brick)) +
          label(124, 83, '缸内初压', edge) +
          label(124, 104, '90 kPa', ink) +
          label(277, 37, '外压 90 kPa', brick) +
          label(123, 153, '面积 20 cm²', edge) +
          note(
            solved ? '每轮剩余压强取前一轮的 2/3，比较压差' : '外界压强不变，每轮抽气使缸内压强降低',
            solved,
            182
          ),
        195
      )
    return picture(
      panel(36, 43, 153, 108, 'slate') +
        r(41, 48, 143, 98, ice) +
        panel(251, 43, 61, 108, 'slate') +
        r(256, 48, 51, 98, solved ? ice : white) +
        r(183, 89, 74, 11, edge) +
        r(183, 92, 75, 5, ice) +
        panel(215, 82, 12, 25, 'ochre') +
        label(221, 72, '阀门', edge, 13) +
        label(113, 28, '大室 3 L', ink) +
        label(280, 28, '小室 1 L', ink) +
        label(111, 96, solved ? '75 kPa' : '100 kPa', blue) +
        label(281, 96, solved ? '75 kPa' : '真空', teal, 13) +
        note(
          solved ? '首次接通后，两室压强相等。再抽空小室重复一次' : '每轮抽空小室前必须先关阀',
          solved,
          181
        ),
      194
    )
  })
  function cylinder(x, y, gas, blocks = 0, stop = false) {
    const z = 156,
      w = 108
    return (
      r(x - w / 2, y, w, z - y, ice) +
      p('M' + (x - w / 2) + ' 29V' + z + 'h' + w + 'V29', edge, 4) +
      panel(x - w / 2 + 2, y - 10, w - 4, 10, 'slate') +
      rep(blocks, (i) => block(x, y - 18 - 13 * i, 58, 14, 'ochre')) +
      (stop ? panel(x - w / 2 + 1, 26, 19, 11, 'clay') + panel(x + w / 2 - 20, 26, 19, 11, 'clay') : '') +
      label(x, (y + z) / 2 + 5, gas, ink, 14)
    )
  }
  register('P24-2', 'P2025-海南-16', (v, solved) => {
    if (!v)
      return picture(
        cylinder(140, 91, solved ? '105 kPa' : '气体', 1) +
          label(139, 27, '100 kPa', blue) +
          rep(2, (i) => arrow(98 + 84 * i, 41, 98 + 84 * i, 78, blue)) +
          label(247, 72, '5.0 kg', brick) +
          dash(170, 72, 216, 72) +
          label(273, 104, solved ? '增加 5 kPa' : '面积 0.010 m²', edge, 13) +
          note(solved ? '砝码重力除以活塞面积，得到额外压强' : '气体在轻质活塞下方，忽略摩擦', solved, 181),
        194
      )
    return picture(
      cylinder(91, 73, '1.0 L', 2) +
        label(91, 23, '额外 20 kPa', brick, 13) +
        cylinder(267, solved ? 156 - (83 * 12) / 11 : 66, solved ? '12/11 L' : '？', 1) +
        label(267, 23, '额外 10 kPa', brick, 13) +
        arrow(155, 91, 204, 91, teal) +
        note(
          solved
            ? '气体压强由 120 kPa 降至 110 kPa，保持等温'
            : '大气压为 100 kPa，两次额外压强均包括活塞自重',
          solved,
          183
        ),
      196
    )
  })
  register('P24-2', 'P2023-浙江（1月）-17', (v, solved) => {
    const limit = 47
    const y = v ? limit : 156 - 109 / 1.2
    return picture(
      cylinder(89, y, '2.0 L', 0, true) +
        cylinder(270, limit, v ? '2.0 L' : '2.4 L', 0, true) +
        arrow(154, 95, 204, 95, v ? blue : brick) +
        label(89, 20, v ? '140 kPa' : '100 kPa', ink, 13) +
        label(271, 20, v ? '100 kPa' : '刚碰挡板', ink, 13) +
        label(88, 136, v ? '420 K' : '300 K', edge) +
        label(271, 136, solved ? (v ? '300 K' : '360 K') : '温度？', edge) +
        note(
          solved
            ? v
              ? '冷到 300 K 后离开挡板，再等压收缩'
              : '加热到 360 K 后活塞到顶，再等容升温'
            : v
              ? '右图表示刚要离开挡板，温度继续降低'
              : '右图是刚碰到上挡板的时刻',
          solved,
          184
        ),
      197
    )
  })
  register('P24-3', 'P2023-浙江（6月）-14', (v, solved) => {
    if (v)
      return picture(
        ellipse(100, 81, 71, 30, ice, sea) +
          arrow(179, 81, 205, 81, teal) +
          o(277, 81, 40, ice, sea, 2) +
          dot(266, 63, 10, white) +
          dot(69, 70, 9, white) +
          note(
            solved ? '相同体积下，球的表面积最小，表面能也最低' : '悬浮水滴趋向球形，图示只比较外形',
            solved,
            162
          ),
        175
      )
    return picture(
      panel(89, 19, 175, 138, 'slate') +
        r(95, 25, 163, 125, ice) +
        r(95, 88, 163, 62, '#b4e4e7') +
        dash(65, 88, 286, 88, ink, 2) +
        label(174, 51, '上方液膜', blue) +
        label(174, 130, '下方液膜', ink) +
        (solved
          ? rep(5, (i) => arrow(110 + i * 33, 88, 110 + i * 33, 63, teal))
          : label(307, 82, '分界线', edge, 13)) +
        note(solved ? '张力沿液膜表面，垂直于分界线向上' : '正视液膜，虚线是想象的水平分界线', solved, 182),
      195
    )
  })
  register('P24-3', 'P2026-浙江（6月）-12', (v, solved) => {
    if (v)
      return picture(
        rep(18, (i) => {
          const x = 65 + 46 * (i % 6),
            y = 43 + 45 * Math.floor(i / 6),
            a = (i * 47 + i * i * 19) % 180
          return (
            chip(x - 22, y - 22, 44, 44, [ice, fog, warm][i % 3]) +
            g(
              x,
              y,
              rep(4, (j) => l(-13, -11 + j * 7, 13, -11 + j * 7, [sea, teal, brick][i % 3], 1.6)),
              a
            )
          )
        }) +
          note(
            solved
              ? '不同取向的晶粒混合，宏观性质可以近似各向同性'
              : '短线表示各微小晶粒内部的取向，形状仅作示意',
            solved,
            182
          ),
        195
      )
    return picture(
      p('M118 23L241 23L241 145H118Z', edge, 2, ice) +
        l(30, 92, 118, 92, brick, 2.4) +
        arrow(118, 92, 241, 92, blue) +
        arrow(118, 92, 241, 72, teal) +
        l(241, 92, 325, 92, blue, 2.3) +
        l(241, 72, 325, 72, teal, 2.3) +
        label(58, 79, '入射光', brick) +
        label(167, 127, '方解石', ink) +
        label(290, 58, '一束', teal) +
        label(290, 121, '另一束', blue) +
        note(
          solved ? '双折射是某些晶体光学性质各向异性的表现' : '双折射示意，光束的分开角度不作测量依据',
          solved,
          180
        ),
      193
    )
  })

  register('P25-1', 'P2024-重庆-3', (v, solved) => {
    const y = v ? 48 : 128,
      d = v ? 1 : -1
    return picture(
      r(14, 16, 332, 147, ice) +
        waterline(15) +
        ellipse(123, y, 45, 29, fog, teal) +
        label(123, y + 4, '气囊', ink) +
        ellipse(123, y + d * 80, 45 - d * 15, 29 - d * 8, fog, teal) +
        vec(40, y, 40, y + d * 80, v ? '下沉' : '上浮', 41, 90, blue) +
        (v
          ? vec(303, 64, 198, 64, '外界做功 25 J', 250, 52, brick)
          : vec(198, 64, 303, 64, '气体做功 30 J', 250, 52, brick)) +
        (solved
          ? v
            ? vec(198, 119, 303, 119, '放热 25 J', 250, 106, teal)
            : vec(303, 119, 198, 119, '吸热 30 J', 250, 106, teal)
          : '') +
        note(solved ? '理想气体温度不变，内能不变' : '气囊内气体的质量、温度都不变', solved, 187),
      200
    )
  })
  register('P25-1', 'P2022-天津-6', (v, solved) =>
    ledger(
      '单位为 J，吸热和外界做功取正',
      ['热量 Q', '外界做功', '内能变化'],
      v
        ? [
            ['等压', '+200', '−80', ['+120']],
            ['绝热', '0', ['−120'], ['−120']],
            ['合计', ['+200'], ['−200'], ['0']],
          ]
        : [
            ['绝热', '0', '+120', ['+120']],
            ['等压', ['−150'], '+30', ['−120']],
            ['合计', ['−150'], ['+150'], ['0']],
          ],
      '两段结束后温度回到初值，合计内能变化为零',
      solved
    )
  )
  register('P25-1', 'P2025-山东-16', (v, solved) => {
    if (v)
      return picture(
        [89, 268]
          .map((x, i) => {
            return (
              cylinder(x, 101, '气体') +
              (i
                ? vec(x, 34, x, 84, '下降', x + 23, 60, blue)
                : vec(x, 84, x, 34, '上升', x + 24, 61, blue)) +
              vec(x - 38, i ? 93 : 55, x - 38, i ? 55 : 93, '6 N', x - 33, 44, brick)
            )
          })
          .join('') +
          note(
            solved
              ? '两次摩擦力都阻碍活塞运动，每段克服摩擦做功 1.2 J'
              : '橙色表示摩擦力，上升和下降各 0.20 m',
            solved,
            183
          ),
        196
      )
    return picture(
      (solved ? r(87, 51, 204, 52, '#c1eddc') : '') +
        axis(67, 156, 321, 25, 'V', '') +
        label(69, 19, 'p/kPa', ink, 13) +
        [51, 103]
          .map((y, i) => dash(67, y, 87, y) + t(57, y + 4, i ? '80' : '120', ink, 13, 'end'))
          .join('') +
        arrow(87, 51, 291, 51, brick, 2.7) +
        arrow(291, 51, 291, 103, edge) +
        arrow(291, 103, 87, 103, blue, 2.7) +
        label(180, 39, '膨胀', brick) +
        label(253, 124, '压缩', blue) +
        brace(87, 145, 291, '2.0 L', ink, -7) +
        (solved ? label(181, 82, '净做功 80 J', teal) : '') +
        note(
          solved ? '膨胀做功 240 J，压缩时外界做功 160 J' : '横轴只标体积变化量，活塞停留时体积不变',
          solved,
          187
        ),
      200
    )
  })
  register('P25-2', 'P2023-福建-11', (v, solved) => {
    return picture(
      chip(75, 12, 204, 29, warm, 4) +
        label(177, 32, '高温热源', brick) +
        chip(75, 153, 204, 29, ice, 4) +
        label(177, 173, '低温热源', blue) +
        panel(126, 79, 102, 34, 'slate') +
        t(177, 101, v ? '制冷机' : '热机', white) +
        (v
          ? vec(177, 79, 177, 41, solved ? '400 J' : '放热？', 221, 65, brick) +
            vec(177, 153, 177, 113, '300 J', 214, 139, blue) +
            vec(79, 96, 126, 96, '100 J', 56, 86, teal)
          : vec(177, 41, 177, 79, '500 J', 217, 65, brick) +
            vec(177, 113, 177, 153, '320 J', 217, 138, blue) +
            vec(228, 96, 302, 96, solved ? '180 J' : '做功？', 271, 82, teal)) +
        note(
          solved ? '工质完成一次循环后内能不变，流入和流出能量相等' : '箭头表示每个循环中的能量传递方向',
          solved,
          211
        ),
      224
    )
  })
  register('P25-2', 'P2024-江西-13', (v, solved) => {
    const X = (V) => 42 + 120 * V,
      Y = (P) => 170 - 0.34 * P
    const iso = (n, c) => curve((q) => [X(q), Y(n / q)], 1, 2, c, 2.6)
    if (!v && !solved)
      return ledger(
        '斯特林循环中的状态',
        ['温度/K', '体积/L', '压强/kPa'],
        [
          ['甲', '600', '1.0', '400'],
          ['膨胀后', '600', '2.0', ['200']],
          ['冷却后', '300', '2.0', ['100']],
        ],
        '',
        false
      )
    const hot = [1.43, 1.53].map((t) => [X(t), Y(400 / t)])
    const cold = [1.53, 1.43].map((t) => [X(t), Y(200 / t)])
    return picture(
      axis(42, 170, 319, 19, 'V', '') +
        t(57, 18, 'p', ink) +
        (v
          ? ''
          : [
              [1, '1.0'],
              [2, '2.0'],
            ]
              .map(([x, n]) => t(X(x), 187, n, ink, 13))
              .join('') +
            [100, 200, 400]
              .map((q) => t(35, Y(q) + 4, String(q), ink, 13, 'end') + dash(42, Y(q), 162, Y(q)))
              .join('')) +
        iso(400, brick) +
        iso(200, blue) +
        arrow(...hot[0], ...hot[1], brick, 2.7, 8) +
        arrow(...cold[0], ...cold[1], blue, 2.7, 8) +
        arrow(X(2), Y(200), X(2), Y(100), teal) +
        arrow(X(1), Y(200), X(1), Y(400), teal) +
        label(111, 66, v ? '高温' : '600 K', brick) +
        label(109, 125, v ? '低温' : '300 K', blue) +
        (v
          ? label(252, 39, '做功 90 J', brick) + label(226, 152, '外界做功 45 J', blue)
          : dot(X(2), Y(100), 4, brick) + label(312, 148, '100', brick, 13)) +
        note(
          v
            ? solved
              ? '两段等容过程不做功，净做功 45 J'
              : '先沿上方等温线膨胀，转一圈回到原状态'
            : '纵轴单位为 kPa，横轴单位为 L，标出第二段末态',
          solved,
          215
        ),
      228
    )
  })

  // Atom and photoelectron models. An energy interval can be compressed in
  // a transition-counting sketch but must be to scale in a comparison plot.
  register('P26-1', 'P2023-上海-1', (v, solved) => {
    const scatter = p('M36 84 H141 Q200 84 149 44', brick, 2.1) + pointer(149, 44, 21, -140, brick)
    if (v && solved)
      return picture(
        o(180, 89, 77, ice) +
          ring(180, 89, 77, line) +
          [29, 50, 126, 147]
            .map(
              (y, i) =>
                p('M35 ' + y + 'H160 Q181 ' + y + ' 201 ' + (y + (i > 1 ? 1 : -1) * 2), teal) +
                arrow(201, y + (i > 1 ? 1 : -1) * 2, 324, y + (i > 1 ? 1 : -1) * 12, teal, 1.7, 7)
            )
            .join('') +
          charge(180, 93, '+', 8) +
          scatter +
          label(276, 95, '带正电的核', brick) +
          note('示意图中，只有非常靠近核的粒子才大角度偏转', true, 194),
        207
      )
    return picture(
      panel(20, 74, 41, 32, 'slate') +
        ball(45, 90, 9, 'ochre') +
        panel(59, 62, 10, 23, 'slate') +
        panel(59, 95, 10, 23, 'slate') +
        panel(182, 50, 8, 80, 'ochre') +
        label(47, 138, '放射源', edge) +
        label(186, 36, '金箔', edge) +
        arc(186, 90, 130, -34, 34, teal, 6) +
        label(252, 30, '探测屏', teal) +
        arrow(69, 90, 182, 90, brick, 2.2) +
        label(123, 75, 'α 粒子', brick) +
        (v
          ? arrow(189, 90, 313, 90, teal, 2.4) +
            arrow(189, 91, 313, 103, teal, 1.6) +
            arrow(189, 89, 313, 77, teal, 1.6) +
            arrow(184, 89, 113, 39, brick) +
            label(252, 133, '大多数', teal)
          : solved
            ? dash(99, 90, 149, 31, brick) + ball(99, 90, 7, 'azure') + label(116, 125, '气体分子', blue)
            : '') +
        note(
          solved
            ? '若有空气，粒子在到达金箔前就可能偏转'
            : v
              ? '直行和大角度偏转两种情况，数量不按比例'
              : '从放射源到探测屏，粒子经过的空间接近真空',
          solved,
          185
        ),
      198
    )
  })
  register('P26-1', 'P2022-海南-11', (v, solved) => {
    const Y = (n) => 20 + (5 - n) * 33
    let x = 84
    const rain = [teal, blue, brick, plum]
    return picture(
      rep(
        5,
        (i) => l(69, Y(5 - i), 329, Y(5 - i), edge, 1.7) + label(35, Y(5 - i) + 5, 'n = ' + (5 - i), ink)
      ) +
        (!solved
          ? ball(192, Y(5), 8, 'ochre') + tag(190, 40, '起始能级', edge, 13)
          : rep(4, (i) => {
              const n = 5 - i
              x += i ? (v ? 58 : 15) : 0
              return rep(v ? 1 : n - 1, (j) => {
                x += v ? 0 : 20
                return arrow(x, Y(n), x, Y(n - 1 - j), rain[i], 2.1, 8)
              })
            })) +
        note(
          solved
            ? v
              ? '一次只走一条路径，逐级下降最多发出 4 个光子'
              : '大量原子可走不同路径，每一对能级都能连一次'
            : v
              ? '一个原子从第 5 级降到第 1 级，间距为示意'
              : '大量原子从第 5 级退激，间距不代表实际能量差',
          solved,
          183
        ),
      196
    )
  })
  register('P26-2', 'P2022-河北-4', (v, solved) => {
    if (v)
      return picture(
        [0, 1]
          .map((i) => {
            const x = 86 + i * 181
            return (
              panel(x - 63, 128, 126, 19, 'slate') +
              label(x, 25, i ? '光强加倍' : '原光强', edge) +
              rep(i ? 4 : 2, (j) => {
                const u = x - 15 * (1 + 2 * i) + 30 * j
                return g(u, 48, sine(0, 0, 67, 22, 5, 0, blue), 90) + pointer(u, 115, 11, 90, blue)
              }) +
              (solved ? label(x, 165, '无电子逸出', brick, 13) : '')
            )
          })
          .join('') +
          note(
            solved ? '单位时间的光子数增加，每个光子的能量不变' : '两束光频率相同，都低于这块金属的截止频率',
            solved,
            194
          ),
        207
      )
    return picture(
      axis(45, 141, 321, 25, 'ν', '') +
        t(47, 17, '遏止电压', ink, 13) +
        l(189, 141, 287, 40, blue, 2.7) +
        dot(189, 141, 4.5, brick) +
        t(189, 161, '5.0 × 10¹⁴ Hz', brick) +
        (solved ? tag(115, 80, '截止频率 ν₀', teal) + arrow(149, 98, 184, 136, teal) : '') +
        note(
          solved ? '在截止频率处，光子能量恰好等于逸出功' : '横坐标是入射光频率，取遏止电压的大小',
          solved,
          190
        ),
      203
    )
  })
  register('P26-2', 'P2024-浙江（6月）-10', (v, solved) => {
    if (v)
      return picture(
        label(178, 21, '同一束光照射两种金属', ink) +
          ['甲', '乙']
            .map((m, i) => {
              const x = 94 + i * 169
              return (
                panel(x - 55, 69, 110, 16, 'slate') +
                rep(3, (j) => pointer(x - 41 + 31 * j, 34, 40, 54, blue)) +
                label(x, 104, '金属' + m, edge) +
                label(x, 131, '遏止电压 ' + (i ? '0.7' : '1.8') + ' V', blue, 13) +
                (solved ? label(x, 155, i ? '逸出功较大' : '最大初动能较大', teal, 13) : '')
              )
            })
            .join('') +
          note(
            solved ? '同一光子能量减去最大初动能，就得到逸出功' : '入射频率相同，两块金属都能发射光电子',
            solved,
            184
          ),
        197
      )
    const Y = (val) => 24 + 11 * (val - 1.51)
    const a = Y(1.51),
      b = Y(3.4),
      c = Y(13.6)
    return picture(
      ['1.51', '3.40', '13.60']
        .map((val, i) => {
          const y = Y(+val)
          return (
            l(100, y, 295, y, edge, 1.8) +
            t(90, y + 5, '−' + val + ' eV', ink, 13.5, 'end') +
            t(302, y + 5, 'n = ' + (3 - i), ink, 13, 'start')
          )
        })
        .join('') +
        vec(138, a, 138, c, '3 → 1', 138, 106, blue) +
        vec(251, b, 251, c, '2 → 1', 251, 106, brick) +
        (solved ? dim(193, a, 193, b, teal) + label(195, 66, '1.89 eV', teal) : '') +
        note(
          solved ? '终点相同，两束光的光子能量差等于上两级之差' : '两种跃迁产生的光，分别照射同一金属',
          solved,
          187
        ),
      200
    )
  })
  register('P26-3', 'P2025-浙江（6月）-4', (v, solved) => {
    if (v)
      return picture(
        label(67, 25, '单电子源', ink, 13) +
          panel(19, 72, 34, 26, 'slate') +
          pointer(51, 85, 55, 0, blue) +
          ball(79, 85, 6, 'azure') +
          slits(110, 85) +
          label(113, 155, '双缝', edge, 13) +
          panel(191, 22, 136, 129, 'slate') +
          r(196, 27, 126, 119, ink) +
          (solved
            ? rep(300, (i) => {
                const u = (i % 59) * 2 + 201,
                  v =
                    83 +
                    Math.round(((i * 37) % 7) - 3) +
                    Math.round(3 * Math.sin(i * 4.11)) +
                    ((i % 5) - 2) * 22
                return r(u, v, 2, 2, '#b1ffdc')
              })
            : t(259, 91, '？', ivory, 16)) +
          note(
            solved ? '每次只记一个点，累积足够多次出现亮暗相间条纹' : '不测路径。右侧表示观察屏的正面',
            solved,
            186
          ),
        199
      )
    return picture(
      panel(21, 12, 151, 150, 'slate') +
        r(25, 16, 143, 142, ink) +
        rep(3, (j) =>
          rep(82 + j * 50, (i) => {
            const rho = 22 + j * 21 + Math.sin(i * 1.22) * 1.6 + Math.cos(i * 3.405) * 1.5
            const [x, y] = xy(96, 87, rho, i * 137.5)
            return r(Math.round(x) - 1, Math.round(y) - 1, 2, 2, '#d0ffbd')
          })
        ) +
        p('M134 81h11v11h-11z M120 97h11v11h-11z', white, 1.5) +
        l(145, 86, 214, 61, edge) +
        l(131, 102, 214, 119, edge) +
        label(251, 65, solved ? '次数多' : '亮环', teal) +
        label(251, 123, solved ? '次数少' : '环间暗区', edge) +
        note(
          solved ? '比较面积相同的小区域，亮环处记录的落点更多' : '屏上累积落点示意，比较两个等面积方框',
          solved,
          184
        ),
      197
    )
  })
  register('P26-3', 'P2022-浙江（1月）-16', (v, solved) => {
    if (v)
      return picture(
        [0, 1]
          .map((i) => {
            const y = 45 + 82 * i
            return (
              label(33, y + 4, i ? '4U' : 'U', ink) +
              g(68, y, slits(0, 0), 0, 0.63) +
              pointer(49, y, 16, 0, blue) +
              panel(137, y - 32, 184, 64, 'slate') +
              (i && !solved
                ? t(229, y + 4, '间距？', white)
                : fringes(142, y - 27, 174, i ? 14 : 28, '#bcffe8', 87, 54))
            )
          })
          .join('') +
          note(
            solved ? '加速电压变为四倍，波长和亮纹间距都减半' : '双缝和屏固定，右侧表示屏上的条纹',
            solved,
            182
          ),
        195
      )
    return picture(
      vec(64, 45, 284, 45, '电子动量 p', 175, 32, blue) +
        ball(62, 45, 10, 'azure') +
        sine(37, 106, 282, 94, 22, 0, teal) +
        brace(60.5, 146, 154.5, solved ? '0.20 nm' : 'λ', brick, 16) +
        note(
          solved ? '波长等于普朗克常量除以动量的大小' : '物质波示意，波形不表示电子的运动轨迹',
          solved,
          189
        ),
      202
    )
  })

  register('P27-1', 'P2022-上海-14', (v, solved) => {
    if (v)
      return ledger(
        '衰变后核内粒子数',
        ['质量数', '质子数', '中子数'],
        [
          ['初核', 'A', 'Z', 'N'],
          ['α 后', ['A − 4'], ['Z − 2'], ['N − 2']],
          ['β⁻ 后', ['A − 4'], ['Z − 1'], ['N − 3']],
        ],
        '一次 β⁻ 衰变中，一个中子转为质子',
        solved
      )
    return ledger(
      '用守恒关系核对衰变方程',
      ['质量数', '电荷数'],
      [
        ['母核', 'A', 'Z'],
        ['子核', 'A − 4', 'Z − 2'],
        ['粒子', ['4'], ['2']],
      ],
      '每一列用母核的数减去子核的数，所得粒子为氦核',
      solved
    )
  })
  register('P27-1', 'P2025-河南-6', (v, solved) => {
    const span = v ? 30 : 50
    return picture(
      rep(3, (i) => {
        const x = 95 + 105 * i
        const top = 122,
          bottom = 160
        const n = 8 / 2 ** i
        return (
          label(x, 28, span * i + ' 天', ink) +
          (solved || !i
            ? rep(8, (j) => chip(x - 34 + 9 * j, 50, 7, 26, j < n ? blue : line)) +
              label(x, 99, i === 0 ? '甲的初量' : i === 1 ? '剩 1/2' : '剩 1/4', blue, 13)
            : tag(x, 69, '？', brick, 16, 68)) +
          (v ? label(x, top + 7, '稳定', teal) : rep(8, (j) => chip(x - 34 + 9 * j, top - 13, 7, 26, teal))) +
          label(
            x,
            bottom,
            i === 0
              ? v
                ? '100%'
                : '2N'
              : v
                ? i === 1
                  ? solved
                    ? '80%'
                    : '？'
                  : '70%'
                : !solved
                  ? '？'
                  : i === 1
                    ? '3N/2'
                    : '5N/4',
            ink
          )
        )
      }) +
        label(29, 66, '甲', blue) +
        label(29, 128, '乙', teal) +
        label(29, 160, '合计', ink) +
        note(
          solved
            ? v
              ? '总数减少的 30%，相当于甲初量的 3/4'
              : '经过两个半衰期，甲剩 1/4，乙基本不变'
            : v
              ? '每格为甲初量的 1/8。乙的初量未给出'
              : '甲和乙的初量均为 N，只统计剩余的母核',
          solved,
          189
        ),
      202
    )
  })
  function nucleus(x, y, kind) {
    const pts =
      kind === '氦四'
        ? [
            [-9, -9, 1],
            [9, 9, 1],
            [9, -9, 0],
            [-9, 9, 0],
          ]
        : kind === '氦三'
          ? [
              [-9, 7, 1],
              [9, 7, 1],
              [0, -9, 0],
            ]
          : kind === '氘核'
            ? [
                [-9, 0, 1],
                [9, 0, 0],
              ]
            : [[0, 0, 1]]
    return pts.map(([u, v, q]) => charge(x + u, y + v, q ? '+' : '', 9.5)).join('')
  }
  register('P27-2', 'P2022-天津-1', (v, solved) => {
    if (v)
      return picture(
        tag(180, 24, '反应前后核子数不变', edge) +
          panel(24, 59, 100, 56, 'azure') +
          t(74, 92, '反应物', white) +
          arrow(128, 87, 208, 87, teal) +
          panel(213, 59, 108, 56, 'slate') +
          t(267, 92, '生成物', white) +
          pointer(167, 87, 47, 90, brick) +
          label(167, 155, '释放能量', brick) +
          (solved ? label(75, 138, '静质量较大', blue, 13) + label(272, 138, '静质量较小', edge, 13) : '') +
          note(
            solved ? '释放的能量对应静质量的减少，质量数仍守恒' : '质量数表示核子数，静质量是另一个量',
            solved,
            186
          ),
        199
      )
    return picture(
      nucleus(46, 81, '氦三') +
        nucleus(115, 81, '氦三') +
        t(80, 89, '+', ink, 21) +
        pointer(149, 81, 40, 0, edge) +
        nucleus(222, 81, '氦四') +
        t(258, 89, '+', ink, 21) +
        (solved
          ? nucleus(288, 81, '质子') + nucleus(319, 81, '质子')
          : tag(289, 86, '？', brick, 16) + tag(320, 86, '？', brick, 16)) +
        label(84, 131, '两个氦三核', edge) +
        label(222, 131, '氦四核', edge) +
        label(302, 131, '两个粒子', brick) +
        charge(82, 23, '+', 9) +
        t(119, 28, '质子', ink) +
        charge(232, 23, '', 9) +
        t(269, 28, '中子', ink) +
        note(solved ? '两边都应有四个质子和两个中子' : '对照质子数和总核子数，两个未知粒子相同', solved, 167),
      180
    )
  })
  register('P27-2', 'P2022-浙江（1月）-14', (v, solved) =>
    picture(
      tag(180, 24, v ? '两次反应的质量亏损相同' : solved ? '总释能 9.0 × 10¹³ J' : '总释能待求', edge) +
        rep(v ? 2 : 1, (i) => {
          const x = 67,
            y = 54 + i * 54,
            amount = i ? 36 : 30
          return (
            r(x, y, 258, 25, line) +
            r(x, y, (258 * amount) / 100, 25, teal) +
            t(x + (258 * amount) / 200, y + 18, amount + '%', ivory, 14, 'middle', 660) +
            t(39, y + 18, v ? (i ? '乙' : '甲') : '总量', ink) +
            t(246, y + 18, '其余能量', edge, 13)
          )
        }) +
        (v
          ? ''
          : label(108, 105, '电能 2.7 × 10¹³ J', teal, 13) +
            (solved ? tag(179, 142, '质量亏损 = 总释能 ÷ c²', brick) : '')) +
        note(
          solved
            ? v
              ? '新增部分占总量的 6%，比较对象是原来的 30%'
              : '先由效率求总释能，再换算为质量亏损'
            : '绿色表示转化为电能的部分，整条表示反应总释能',
          solved,
          171
        ),
      184
    )
  )
  register('P27-2', 'P2024-上海-5', (v, solved) => {
    if (v)
      return picture(
        l(42, 33, 228, 33, ink, 2) +
          l(125, 121, 322, 121, edge, 2) +
          l(125, 145, 322, 145, ink, 2) +
          label(137, 22, '反应前', ink) +
          label(258, 110, '激发态', edge) +
          label(258, 165, '基态', ink) +
          vec(162, 33, 162, 121, solved ? '7.315 MeV' : '第一步？', 216, 77, blue) +
          vec(162, 121, 162, 145, '2.0 MeV', 252, 138, brick) +
          dim(46, 33, 46, 145, teal) +
          label(55, 91, solved ? '9.315 MeV' : '总释能', teal, 13) +
          note('横线表示反应前后体系的总静能', solved, 192),
        205
      )
    return picture(
      nucleus(44, 73, '质子') +
        nucleus(127, 73, '氘核') +
        t(78, 80, '+', ink, 20) +
        pointer(171, 73, 44, 0, teal) +
        nucleus(269, 73, '氦三') +
        t(309, 80, '+ γ', ink, 18) +
        label(43, 118, '质子', edge) +
        label(127, 118, '氘核', edge) +
        label(269, 118, '氦三核', edge) +
        label(43, 145, '0', ink) +
        label(127, 145, solved ? '2.22 MeV' : '1.11 MeV', teal) +
        label(269, 145, solved ? '7.71 MeV' : '2.57 MeV', brick) +
        tag(177, 23, solved ? '总结合能 = 比结合能 × 核子数' : '每个核子的平均结合能', ink) +
        note(
          solved ? '生成物总结合能更大，差值就是释放的能量' : '带正电的是质子，灰色是中子，γ 表示光子',
          solved,
          177
        ),
      190
    )
  })

  register('P28-1', 'P2026-湖北-2', (v, solved) => {
    const solar = (x, y, w) =>
      panel(x - w / 2, y, w, 36, 'azure') +
      rep(w / 14 - 1, (i) => l(x - w / 2 + 14 + i * 14, y + 4, x - w / 2 + 14 + i * 14, y + 32, ice, 1)) +
      l(x - w / 2 + 4, y + 18, x + w / 2 - 4, y + 18, ice, 1) +
      rep(3, (i) => pointer(x - 30 + i * 30, 47, 26, 78, rust, 2))
    if (v)
      return picture(
        r(10, 8, 340, 130, ice) +
          cloud(42, 18, 1) +
          cloud(223, 18, 1.3) +
          solar(96, 77, 98) +
          solar(257, 77, 140) +
          label(96, 134, '电输出 80 W', ink) +
          label(257, 134, '电输出 100 W', ink) +
          (solved ? label(96, 36, '光输入？', brick) + label(257, 36, '光输入？', brick) : '') +
          note(
            solved ? '效率要比较电输出和各自接收的光功率' : '同一时刻的两块光伏板，受光面积不同',
            solved,
            166
          ),
        179
      )
    return picture(
      r(10, 8, 340, 133, ice) +
        cloud(24, 26, 1.2) +
        cloud(167, 18, 1.35) +
        solar(97, 77, 112) +
        wire([
          [153, 92],
          [317, 92],
          [317, 155],
          [98, 155],
          [98, 113],
        ]) +
        R(274, 92, solved ? '2.0 W' : '负载', 64, edge) +
        label(274, 70, '10 V', ink) +
        vec(168, 92, 233, 92, '0.20 A', 200, 78, teal) +
        note(solved ? '这一刻输出功率等于端电压和电流的乘积' : '多云时有漫射光照到光伏板上', solved, 183),
      196
    )
  })
  register('P28-1', 'P2026-北京-14', (v, solved) => {
    const Y = (x) => (v ? 141 - ((x - 180) / 124) ** 2 * 88 : 143 - (((x - 180) / 90) ** 2 - 1) ** 2 * 91)
    const points = Array.from({ length: 52 }, (_, i) => [50 + i * 5, Y(50 + i * 5)])
    points.push([310, Y(310)])
    const ribbon = curve((x) => [x, Y(x)], 50, 310, teal, 3)
    return picture(
      fill([...points, [310, 161], [50, 161]], fog) +
        ribbon +
        (v
          ? ball(56, Y(56) - 8, 8, 'clay') +
            label(100, 31, '静止释放', brick) +
            (solved
              ? dash(56, Y(56) - 8, 304, Y(304) - 8) +
                ball(180, 133, 8, 'clay') +
                ball(304, Y(304) - 8, 8, 'clay') +
                pointer(152, 114, 52, 0, blue) +
                pointer(240, 100, 46, -45, blue)
              : '')
          : label(180, 31, '山脊', brick) +
            label(90, 160, '甲谷底', edge) +
            label(270, 160, '乙谷底', edge) +
            (solved
              ? [171, 189]
                  .map(
                    (x, i) =>
                      ball(x, Y(x) - 7, 7, i ? 'clay' : 'azure') +
                      pointer(i ? 208 : 152, 62, 52, i ? 51 : 129, i ? brick : blue)
                  )
                  .join('') +
                ball(90, 135, 8, 'azure') +
                ball(270, 135, 8, 'clay')
              : '')) +
        note(
          solved
            ? v
              ? '小球过最低点后继续上升，重力势能重新增大'
              : '山脊两侧的初始点可以很近，却滑向不同的谷底'
            : v
              ? '凹槽光滑，不计阻力'
              : '模型中的点每一步都向更低处移动',
          solved,
          190
        ),
      203
    )
  })
  register('P28-1', 'P2023-北京-20', (v, solved) => {
    if (v)
      return space(
        t(180, 27, '同一半径以内的质量估计', ivory) +
          label(83, 75, '可见物质', ink) +
          label(83, 123, '模型反推', ink) +
          panel(142, 57, 36, 24, 'ochre') +
          rep(5, (i) => panel(142 + i * 36, 105, 36, 24, solved && i ? 'slate' : 'ochre')) +
          (solved ? dim(178, 134, 322, 134, sun) + t(250, 155, '尚待解释', ivory, 13) : ''),
        solved ? '模型提示有额外质量，仍需证据确定它的成分' : '每格代表相同质量。该模型假设质量分布球对称',
        solved
      )
    return space(
      ring(97, 88, 25, mint) +
        ring(97, 88, 75, mint) +
        l(97, 88, 97, 13, light) +
        l(97, 88, 122, 88, light) +
        dot(97, 88, 3, sun) +
        star(122, 88, 6) +
        star(97, 13, 6) +
        pointer(122, 88, 39, 90, sun) +
        pointer(97, 13, 39, 0, sun) +
        t(230, 48, '内圈半径 R', white) +
        t(230, 78, '外圈半径 3R', white) +
        t(230, 108, '两处速率相同', sun) +
        (solved ? t(230, 146, '包围质量比 1 ∶ 3', mint) : ''),
      solved ? '用牛顿引力提供向心力，速率相同时质量正比于半径' : '俯视圆轨道，箭头表示恒星的切向速度',
      solved
    )
  })
  register('P29-1', 'P2025-河北-13', (v, solved) => {
    const A = 69,
      B = 293
    return picture(
      panel(21, 52, 48, 65, 'slate') +
        r(30, 66, 30, 20, fog) +
        p('M32 80h6v-9h6v9h14', teal, 2) +
        r(A, 60, B - A, 49, ice) +
        l(A, 60, B, 60, blue, 2) +
        l(A, 109, B, 109, blue, 2) +
        label(47, 138, v ? '检测仪' : '发送端', edge) +
        (v
          ? markCut(B, 84) +
            label(B, 138, '断点', edge) +
            arrow(A, 74, B - 5, 74, teal, 2.4) +
            arrow(B - 5, 96, A, 96, brick, 2.4) +
            label(182, 45, '往返共 40 μs', ink)
          : panel(B, 52, 42, 65, 'azure') +
            label(B + 18, 138, '接收端', edge) +
            poly(
              [
                [A, 84.5],
                [125, 60],
                [237, 109],
                [B, 84.5],
              ],
              teal,
              2.4
            ) +
            arrow(167, 78.375, 191, 88.875, teal, 2.4) +
            label(182, 42, '实际光路长 30 km', ink)) +
        (solved ? label(181, 156, v ? '单程用时 20 μs' : '单程用时 150 μs', teal) : '') +
        note(v ? '箭头分别表示发出脉冲和接收回波' : '光纤示意，已知长度是沿光线测得的', solved, 183),
      196
    )
  })
  register('P29-1', 'P2024-浙江（1月）-10', (v, solved) => {
    const a = 48,
      b = v ? 170 : a + 244 / 3,
      c = 292,
      y = v ? 61 : 110,
      ys = v ? y - 24 : y,
      yp = v ? y + 24 : y - 28
    const end = v ? y + 72 : y - 84
    return picture(
      panel(c, 12, 11, 151, 'slate') +
        label(326, 88, '屏', edge) +
        brace(a, 167, b, 'L', edge, 16) +
        brace(b, 167, c, v ? 'L' : '2L', edge, 16) +
        dash(a, y, c, y) +
        (v ? vec(a, y, a, ys, '1 cm', 24, 51, blue) : '') +
        vec(b, y, b, yp, v ? '1 cm' : '2 cm', v ? b - 25 : b + 27, v ? 101 : 104, blue) +
        star(a, ys, 8) +
        ball(b, yp, 7, 'clay') +
        label(a + 9, ys - 17, '光源', ink) +
        label(b + 7, yp + (v ? 26 : -17), '小珠', brick) +
        (solved
          ? l(a, ys, c, end, teal, 2.3) +
            dim(c - 8, y, c - 8, end, teal) +
            label(257, v ? 99 : 66, v ? '3 cm' : '6 cm', teal) +
            dot(c, end, 4, ink)
          : '') +
        note(
          solved ? '连接移动后的光源和珠心，延长到屏上' : '虚线表示原来的高度，箭头表示移动方向',
          solved,
          207
        ),
      220
    )
  })
  register('P30-1', 'P2024-浙江（6月）-14', (v, solved) =>
    space(
      orbiter(165, 84, 1.22) +
        globe(36, 131, 21) +
        pointer(145, 42, 48, 0, sun) +
        t(167, 28, '飞船速度', white) +
        pointer(v ? 208 : 311, 84, 89, v ? 0 : 180, mint) +
        (v ? pointer(121, 84, 89, 180, mint) + t(78, 111, solved ? '速率 c' : '光脉冲', mint) : '') +
        t(265, 111, solved ? '速率 c' : v ? '光脉冲' : '迎面来光', mint) +
        t(36, 166, '实验室', white, 13),
      solved
        ? '在任一惯性系中，真空光速均为 c'
        : v
          ? '在实验室系测量，箭头只表示运动方向'
          : '在飞船系测量，箭头只表示相对实验室的方向',
      solved
    )
  )
  register('P30-1', 'P2025-浙江（6月）-11', (v, solved) =>
    picture(
      tag(179, 23, v ? '速度 0.80c，γ = 5/3' : '洛伦兹因子 γ = 5', ink) +
        label(65, 70, '粒子静止系', edge, 13) +
        label(65, 128, '实验室系', edge, 13) +
        panel(119, 52, v ? 110 : 44, 24, 'azure') +
        label(v ? 257 : 200, 70, v ? 'τ' : '2.0 μs', blue) +
        (solved
          ? panel(119, 110, v ? 183.333 : 220, 24, 'jade') +
            label(v ? 215 : 228, 128, v ? '5τ/3' : '10 μs', ink)
          : tag(205, 128, '平均寿命？', brick)) +
        note(
          solved
            ? v
              ? '实验室中的平均距离要用实验室系的平均寿命'
              : '粒子静止系的平均寿命乘 γ，得到实验室测量值'
            : '比较两个参考系测得的平均寿命',
          solved,
          171
        ),
      184
    )
  )

  // Linked mechanics. Different snapshots use different baselines so
  // the instant of collision stays separate from the following motion.
  register('P31-1', 'P2026-贵州-3', (v, solved) => {
    const y = 26,
      L = 112,
      h = 60,
      h2 = v ? 15 : 60
    const x = 169 - Math.sqrt(h * (2 * L - h)),
      u = 191 + Math.sqrt(h2 * (2 * L - h2))
    const a = (Math.acos(1 - h / L) * 180) / Math.PI,
      b = (Math.acos(1 - h2 / L) * 180) / Math.PI
    return picture(
      crown(180, 101, 15) +
        contact(169, y) +
        contact(191, y) +
        l(169, y, x, y + L - h, edge, 1.8) +
        l(191, y, 191, y + L, edge, 1.8) +
        arc(169, y, L, 90, 90 + a, blue, 1.6, '4 4') +
        ball(x, 78, 11, 'azure') +
        label(x, 57, '甲', blue) +
        dash(169, y, 169, 138) +
        dash(36, 138, 333, 138) +
        ball(191, 138, 11, 'clay') +
        label(191, 167, '乙', brick) +
        dim(45, 78, 45, 138, blue) +
        label(49, 112, '0.20 m', blue, 13) +
        (solved
          ? arc(191, y, L, 90 - b, 90, brick, 1.5, '4 4') +
            l(191, y, u, 138 - h2, brick) +
            ball(u, 138 - h2, 11, 'clay') +
            (v ? l(169, y, u - 22, 138 - h2, blue) + ball(u - 22, 138 - h2, 11, 'azure') : '') +
            dim(316, 138 - h2, 316, 138, brick) +
            label(304, v ? 105 : 112, v ? '0.050 m' : '0.20 m', brick, 13)
          : label(288, 92, v ? '粘合后上摆' : '乙上摆', edge)) +
        note(
          solved
            ? v
              ? '粘合后速度减半，升高量是原来的四分之一'
              : '弹性正碰后乙获得甲的速度，上升到相同高度'
            : '水平虚线经过两球在最低点时的球心',
          solved,
          197
        ),
      210
    )
  })
  register('P31-1', 'P2026-福建-14', (v, solved) => {
    const puck = (x, y, col) => panel(x - 17, y - 9, 34, 18, 'slate') + panel(x - 13, y - 15, 26, 7, col)
    return picture(
      tag(180, 22, '碰撞前', ink) +
        r(19, 64, 324, 15, ice) +
        puck(47, 55, 'azure') +
        puck(169, 55, 'clay') +
        vec(70, 55, 125, 55, '甲', 96, 46, blue) +
        label(202, 58, '乙', brick) +
        (v ? brace(47, 79, 135, '3 m', blue, 15) : label(259, 60, '初静止', edge, 13)) +
        tag(180, 107, '碰撞后', ink) +
        r(19, 149, 324, 13, ice) +
        puck(135, 140, 'azure') +
        puck(169, 140, 'clay') +
        dash(314, 99, 314, 157) +
        label(314, 92, '靶心', ink, 13) +
        (v
          ? label(88, 143, solved ? '甲停下' : '甲', blue)
          : vec(36, 140, 102, 140, '1.0 m/s', 69, 128, blue)) +
        vec(190, 140, 259, 140, solved ? (v ? '√10 m/s' : '2.0 m/s') : '乙', 230, 127, brick) +
        brace(169, 164, 314, v ? '5 m' : '4.0 m', ink, 16) +
        note(
          solved ? '先由乙滑停的距离求刚碰后速率，再回到碰撞瞬间' : '分两段记录，距离取各自壶心的位移大小',
          solved,
          209
        ),
      222
    )
  })
  register('P31-1', 'P2025-山东-17', (v, solved) => {
    const systems = (y, start) => {
      const x = start ? 147 : 205,
        z = start ? 276 : 308
      return (
        rail(22, y + 13, 337, 8) +
        (v ? block(z, y, 32, 26, 'jade') + label(z, y - 20, '丙', teal) : post(306, y - 28, 41)) +
        spring(x + 16, y, v ? z - 16 : 301, 7, 8) +
        block(x, y, 32, 26, 'slate') +
        label(x, y - 20, v ? '乙' : '2 kg', ink) +
        block(start ? 45 : x - 32, y, 32, 26, 'azure') +
        label(start ? 45 : x - 39, y - 20, v ? '甲' : '1 kg', blue)
      )
    }
    return picture(
      systems(55, true) +
        vec(70, 55, 125, 55, '6 m/s', 97, 39, blue) +
        (solved
          ? systems(151, false) +
            (v ? vec(76, 149, 146, 149, '2 m/s', 111, 136, teal) : brace(147, 94, 205, '0.20 m', teal, 17))
          : tag(180, 125, v ? '全都可移动，三个小块质量相等' : '右端固定，弹簧最初处于原长', edge)) +
        note(
          solved
            ? v
              ? '下图压缩量最大，三者同速，仍有平动动能'
              : '下图压缩量最大，粘合后的动能转为弹性势能'
            : '碰撞后粘在一起，再压缩弹簧',
          solved,
          198
        ),
      211
    )
  })
  register('P31-2', 'P2022-河北-13', (v, solved) =>
    picture(
      panel(57, 92, v ? 252 : 282, 36, 'sand') +
        block(57, 79, 36, 26, 'azure') +
        label(56, 54, '1 kg', blue) +
        vec(85, 74, 171, 74, v ? '5 m/s' : '4 m/s', 129, 58, blue) +
        label(168, 114, v ? '板 1 kg' : '板 3 kg', ink) +
        (v ? vec(280, 111, 325, 111, '1 m/s', 253, 115, teal) : label(269, 114, '初静止', ink)) +
        rail(19, 128, 347, 9) +
        (solved
          ? tint(0.62, block(309, 79, 36, 26, 'azure')) + brace(57, 21, 309, '相对前进 2 m', teal, 17)
          : label(236, 62, v ? '摩擦力 2 N' : '摩擦力 3 N', edge, 13)) +
        note(
          solved
            ? v
              ? '达到共同速度 3 m/s 时，滑块恰到最短板的右端'
              : '相对于板看，共速时滑块从起点滑过 2 m'
            : '滑块按质点处理，速度均相对地面',
          solved,
          166
        ),
      179
    )
  )
  register('P31-2', 'P2024-湖北-10', (v, solved) => {
    const stage = (y, long) => {
      const w = solved ? (long ? 228 : 114) : 205
      return (
        panel(73, y, w, 23, 'slate') +
        panel(73, y, w, 8, 'azure') +
        block(73, y - 13, 29, 26, 'clay') +
        vec(
          92,
          y - 23,
          92 + (long ? 95 : 48),
          y - 23,
          long ? '2v₀' : v ? 'v₀' : '6 m/s',
          106,
          y - 36,
          brick
        ) +
        label(253, y - 24, long ? '阻力 2kv₀' : '阻力 kv₀', edge, 13) +
        (solved ? label(73 + w / 2, y + 19, v ? (long ? '2L' : 'L') : '1.5 m', ink) : '')
      )
    }
    return picture(
      stage(v ? 57 : 78, false) +
        (v
          ? stage(149, true)
          : label(175, 140, solved ? '阻力 6 N，需耗散 9 J' : '槽初静止，滑块和槽均为 1 kg', edge)) +
        note(
          solved
            ? v
              ? '应耗散能量增至四倍，阻力加倍，最短槽长也加倍'
              : '用耗散动能除以阻力，得到所需的相对距离'
            : '图示表示入槽时刻，阻力由当次入槽速度决定',
          solved,
          199
        ),
      212
    )
  })
  register('P31-2', 'P2024-浙江（1月）-18', (v, solved) =>
    picture(
      panel(56, 112, 252, 30, 'sand') +
        panel(304, 34, 12, 108, 'slate') +
        block(56, 99, 31, 26, 'azure') +
        vec(80, 98, 164, 98, '4 m/s', 128, 83, blue) +
        label(177, 132, '板初静止', ink) +
        rail(19, 142, 320, 8) +
        label(305, 24, '挡板', edge) +
        brace(56, 158, 304, v ? '1.5 m' : solved ? '2 m' : 'L', ink, 18) +
        (solved
          ? arrow(56, 65, 304, 65, blue) +
            arrow(304, 46, 56, 46, brick) +
            label(163, 28, v ? '相对路程 3 m' : '相对路程 4 m', teal)
          : label(164, 51, '弹性正碰后返回左端', edge)) +
        note(
          solved
            ? v
              ? '摩擦耗散 3 J，返回左端时仍有相对速度'
              : '来回两段的路程相加，得到板长的两倍'
            : '在长板上标出相对运动的起点和折返点',
          solved,
          202
        ),
      215
    )
  )
  register('P31-3', 'P2024-重庆-15', (v, solved) => {
    const x = 90,
      y = v ? 103 : 39,
      R = v ? 37.5 : 36,
      c = v ? y - R : y + R,
      L = v ? 120 : 233.4,
      H = v ? 60 : 97.25
    return picture(
      ring(x, c, R) +
        contact(x, c) +
        l(x, c, x, y, gray, 2) +
        markCut(x, (c + y) / 2) +
        vec(x, y, x + 64, y, v ? 'v' : '6 m/s', x + 48, y - 14, blue) +
        ball(x, y, 7, 'clay') +
        rail(12, y + H, 349, 9) +
        dim(31, y, 31, y + H, ink) +
        label(34, y + H / 2 + 4, v ? '0.80 m' : '1.25 m', ink, 13) +
        (v ? label(132, c, '0.50 m', edge, 13) : '') +
        (solved || v
          ? curve((t) => [x + t * L, y + H * t * t], 0, 1, brick, 2.3) +
            brace(x, y + H + 15, x + L, v ? '1.60 m' : '3.0 m', teal, 17)
          : '') +
        note(
          solved
            ? v
              ? '切断后平抛，先反推断绳前的速率，再求张力'
              : '在最高点沿切线飞出，下落 1.25 m 用时 0.50 s'
            : '剪断瞬间小球速度沿圆周切线方向',
          solved,
          v ? 216 : 193
        ),
      v ? 229 : 206
    )
  })
  register('P31-3', 'P2023-河北-15', (v, solved) => {
    const x = v ? 105 : 87,
      y = 62,
      s = v ? 100 : 60,
      t = v ? 0.4 : 0.6,
      h = v ? 0.8 : 1.8
    const x1 = x + (v ? -1 : 1) * s * t,
      x2 = x + 5 * s * t,
      Y = y + h * s
    return picture(
      ball(x, y, 8, 'clay') +
        (v
          ? vec(x, y, x - 28, y, '1 m/s', 49, 45, blue)
          : vec(x, y + 17, x + 28, y + 17, '1 m/s', 151, solved ? y + 47 : y + 24, blue)) +
        (v && !solved
          ? label(190, 46, '乙速度未知', brick)
          : vec(x, y, x + 140, y, '5 m/s', 182, 44, brick)) +
        rail(12, Y, 347, 8) +
        dim(29, y, 29, Y, edge) +
        label(31, y + (Y - y) / 2, v ? '0.80 m' : '1.8 m', edge, 13) +
        (solved
          ? [x1, x2]
              .map(
                (u, i) =>
                  curve((q) => [x + q * (u - x), y + (Y - y) * q * q], 0, 1, i ? brick : blue, 2.1) +
                  dot(u, Y, 4, i ? brick : blue)
              )
              .join('') + brace(x1, Y + 13, x2, '2.4 m', ink, 16)
          : tag(234, 124, v ? '等质量，分开前向右 2 m/s' : '两块同时从最高点飞出', edge, 13)) +
        note(
          solved
            ? '竖直方向都是自由落体，分别求两个水平位移'
            : v
              ? '箭头表示甲速度，忽略分裂过程中外力冲量'
              : '两块速度都向右，箭头错开以方便观察',
          solved,
          Y + 55
        ),
      Y + 68
    )
  })
  register('P31-3', 'P2023-湖北-14', (v, solved) => {
    if (v)
      return picture(
        arc(226, 70, 41, -90, 90, edge, 4) +
          ball(226, 29, 7, 'clay') +
          pointer(226, 29, 64, 180, blue) +
          pointer(154, 111, 70, 0, blue) +
          dot(226, 70, 3, ink) +
          dim(226, 70, 267, 70, edge) +
          label(297, 76, '0.50 m', edge, 13) +
          dim(327, 29, 327, 176.6, ink) +
          label(319, 126, '1.80 m', ink, 13) +
          rail(13, 176.6, 347, 9) +
          (solved
            ? curve((t) => [226 - 0.6 * Math.sqrt(5) * 82 * t, 29 + 147.6 * t * t], 0, 1, brick, 2.3) +
              label(151, 18, '√5 m/s', teal, 13) +
              label(188, 137, '5 m/s', blue)
            : '') +
          note(
            solved ? '过顶临界时支持力为零，随后沿切线水平飞出' : '沿半圆内侧恰好过顶，箭头只表示速度方向',
            solved,
            208
          ),
        221
      )
    const x = 66,
      y = 35,
      w = 154,
      h = 77,
      radius = 102
    const u = x + w,
      z = y + h,
      k = radius / Math.SQRT2
    return picture(
      shelf(12, y, x, 10, 'sand') +
        post(31, y + 10, 108) +
        ball(x, y, 7, 'clay') +
        pointer(x, y, 57, 0, blue) +
        curve((t) => [x + t * w, y + h * t * t], 0, 1, blue) +
        arc(u + k, z - k, radius, 72, 135, edge, 4) +
        dot(u, z, 3.8, ink) +
        dash(u, z, 326, z) +
        pointer(u, z, 76, 45, brick) +
        arc(u, z, 44, 0, 45, ink) +
        label(288, 162, '45°', edge, 13) +
        dim(110, y, 110, z, ink) +
        label(110, 82, '0.80 m', ink, 13) +
        (solved
          ? vec(u, z, u, z + 54, '4 m/s', 191, z + 44, teal) + vec(u, z, u + 54, z, '4 m/s', 253, z - 9, teal)
          : '') +
        note(solved ? '入轨时切线与水平成 45°，两分速度大小相同' : '入轨时速度沿圆弧的切线方向', solved, 191),
      204
    )
  })

  register('P32-1', 'P2025-广东-6', (v, solved) =>
    picture(
      [0, 1]
        .map((i) => {
          const x = 88 + i * 182
          const K = i ? (v ? (solved ? '9K' : '？') : '4K') : 'K'
          const B = i ? (v ? '3B' : solved ? '2B' : '？') : 'B'
          return (
            r(x - 62, 31, 124, 47, ice) +
            tint(0.48, fluxGrid(x - 62, 31, x + 62, 78, true, blue, 5, 2)) +
            arc(x, 78, 36, 180, 360, teal, 2.7) +
            pointer(x - 36, 123, 45, -90, teal) +
            pointer(x + 36, 78, 45, 90, teal) +
            contact(x, 78) +
            l(x, 78, x + 36, 78, ink) +
            label(x + 18, 70, 'R', ink, 13) +
            label(x, 20, i ? '加速后' : '加速前', edge) +
            label(x, 147, '动能 ' + K, brick) +
            label(x, 170, '磁感应强度 ' + B, blue, 13)
          )
        })
        .join('') +
        note(
          solved
            ? v
              ? '半径不变，速率增至三倍，动能增至九倍'
              : '动能增至四倍，速率和磁感应强度都变为两倍'
            : '两次进入偏转区的轨迹半径相同',
          solved,
          197
        ),
      210
    )
  )
  register('P32-1', 'P2022-天津-11', (v, solved) => {
    const x = 178,
      y = 126,
      d = 104
    const flight = (a, c) => {
      const R = d / (2 * Math.sin((a * Math.PI) / 360)),
        z = y - Math.sqrt(R ** 2 - (d * d) / 4)
      return (
        arc(x, z, R, 90 - a / 2, 90 + a / 2, c, 2.6) +
        (solved
          ? poly(
              [
                [x - d / 2, y],
                [x, z],
                [x + d / 2, y],
              ],
              c,
              1.45
            ) +
            dot(x, z, 3, c) +
            arc(x, z, 17, 90 - a / 2, 90 + a / 2, c) +
            label(x + (a === 60 ? -63 : 87), z + 14, a + '°', c)
          : '')
      )
    }
    return picture(
      o(x, y, d / 2, ice, blue, 1.7) +
        dash(x - d / 2, y, x + d / 2, y, ink) +
        flight(60, blue) +
        (v ? flight(90, brick) : '') +
        dot(x - d / 2, y, 4, ink) +
        dot(x + d / 2, y, 4, ink) +
        label(x - d / 2 - 27, y + 5, '入', ink) +
        label(x + d / 2 + 27, y + 5, '出', ink) +
        (v
          ? label(81, 23, '蓝色为原轨迹', blue, 13) + label(269, 23, '橙色为新轨迹', brick, 13)
          : label(268, 30, '轨迹半径 = d', edge, 13)) +
        label(x, y - 7, 'd', ink, 13) +
        note(
          solved
            ? '连两条轨迹半径，飞行时间与圆心角成正比'
            : v
              ? '两次入、出点固定，虚线表示公共弦'
              : '浅蓝圆为磁区，虚线表示磁区直径',
          solved,
          203
        ),
      216
    )
  })
  register('P32-1', 'P2022-山东-17', (v, solved) => {
    if (v && solved)
      return picture(
        poly(
          [
            [54, 150],
            [299, 150],
            [299, 150 - 245 / Math.sqrt(3)],
            [54, 150],
          ],
          teal,
          2.3
        ) +
          rightAngle(299, 150, 180) +
          angle(54, 150, 59, -30, 0, '30°', 29) +
          label(178, 172, '沿磁场前进 2√3 πR', blue) +
          label(326, 84, '2πR', brick) +
          label(111, 66, '一周的轨迹长', ink, 13) +
          note('把螺旋线沿圆柱面展开，直角边分别为螺距和周长', true, 199),
        212
      )
    if (v) {
      const y = 83,
        step = 217,
        R = step / (2 * Math.PI * Math.sqrt(3))
      const helix = (t) => [
        67 + step * t + R * 0.32 * Math.cos(t * 2 * Math.PI),
        y + R * Math.sin(t * 2 * Math.PI),
      ]
      return picture(
        vec(34, 31, 326, 31, 'B', 172, 22, blue) +
          [67, 284].map((x) => ellipse(x, y, R * 0.32, R, 'none', gray)).join('') +
          dash(67, y, 284, y) +
          dash(67, y - R, 284, y - R) +
          dash(67, y + R, 284, y + R) +
          curve(helix, 0, 1, teal, 2.8) +
          dim(284, y - R, 284, y, brick) +
          label(314, y - 4, 'R', brick) +
          brace(67, 126, 284, '2√3 πR', blue, 19) +
          note('螺旋运动一周，沿磁场前进一个螺距', false, 176),
        189
      )
    }
    const x = 68,
      y = 136,
      b = 160,
      c = x + (b * Math.sqrt(3)) / 2
    return picture(
      label(180, 22, '进入第二段磁场', ink) +
        vec(x, y, 318, y, 'B', 328, y + 5, blue) +
        vec(x, y, c, y - 80, 'v', 145, 77, teal) +
        charge(x, y, '+', 8) +
        angle(x, y, 71, -30, 0, '30°', 24) +
        (solved
          ? vec(c, y, c, y - 80, 'v/2', c + 28, y - 34, brick) +
            rightAngle(c, y, 180) +
            dash(x, y, c, y, brick)
          : '') +
        note(
          solved ? '垂直于磁场的分速度决定半径，平行分速度不变' : '速度与磁场夹角为 30°，两者画在同一平面内',
          solved,
          174
        ),
      187
    )
  })
  const rods = (x, u, y, h, handle = false) => {
    const left = handle ? x : 27
    return (
      l(left, y, 332, y, ink, 3) +
      l(left, y + h, 332, y + h, ink, 3) +
      (handle ? l(x, y, x, y + h, ink, 3) : panel(x - 5, y - 9, 10, h + 18, 'azure')) +
      panel(u - 5, y - 9, 10, h + 18, 'ochre') +
      [x, u].map((z) => contact(z, y) + contact(z, y + h)).join('')
    )
  }
  register('P32-2', 'P2025-湖北-5', (v, solved) => {
    if (v)
      return picture(
        [0, 1]
          .map((i) => {
            const x = 96 + i * 168,
              w = i ? 122 : 61
            return (
              label(x, 22, i ? '末态 0.20 T' : '初态 0.40 T', edge, 13) +
              r(x - 75, 32, 150, 102, ice) +
              tint(0.5, fluxGrid(x - 75, 32, x + 75, 134, true, blue, i ? 4 : 8, 3)) +
              poly(
                [
                  [x - 71, 43],
                  [x + 71, 43],
                ],
                ink,
                3
              ) +
              poly(
                [
                  [x - 71, 115],
                  [x + 71, 115],
                ],
                ink,
                3
              ) +
              panel(x - w / 2 - 5, 35, 10, 88, 'azure') +
              panel(x + w / 2 - 5, 35, 10, 88, 'ochre') +
              brace(x - w / 2, 139, x + w / 2, i ? '0.60 m' : '0.30 m', ink, 17) +
              (solved ? label(x, 83, i ? '面积 2S' : '面积 S', teal) : '')
            )
          })
          .join('') +
          note(
            solved
              ? '面积变为两倍，磁感应强度减半，初末磁通量相等'
              : '两次轨距相同，圆点表示磁场方向垂直纸面向外',
            solved,
            185
          ),
        198
      )
    return picture(
      r(55, 30, 268, 119, ice) +
        tint(0.5, fluxGrid(55, 30, 323, 149, false, blue, 9, 4)) +
        (solved ? r(140, 35, 80, 100, '#c1ecdc') : '') +
        rods(140, 220, 35, 100) +
        dim(36, 35, 36, 135, ink) +
        label(50, 95, '0.50 m', ink, 13) +
        brace(140, 152, 220, '0.40 m', ink, 17) +
        label(184, 19, '初始磁场 0.60 T', edge, 13) +
        label(181, 89, solved ? '0.12 Wb' : '初态', teal) +
        note(
          solved ? '初磁通量取两棒围成的面积，末磁通量为零' : '只画初态。两棒各 1 Ω，导轨电阻忽略',
          solved,
          197
        ),
      210
    )
  })
  register('P32-2', 'P2023-山东-12', (v, solved) =>
    picture(
      r(18, 29, 324, 117, ice) +
        (v
          ? tint(0.58, fluxGrid(18, 29, 180, 146, true, blue) + fluxGrid(180, 29, 342, 146, false, brick)) +
            dash(180, 30, 180, 149) +
            label(90, 20, '向上 0.40 T', blue) +
            label(261, 20, '向下 0.20 T', brick)
          : tint(0.5, fluxGrid(18, 29, 342, 146, true, blue, 10, 3)) + label(180, 20, 'B = 0.40 T', blue)) +
        rods(81, 226, 46, 82, !v) +
        vec(87, 85, 87 + (v ? 55 : 31), 85, '2 m/s', 115, 72, teal) +
        vec(232, 85, 232 + (v ? 55 : 93), 85, v ? '2 m/s' : '6 m/s', 276, 72, teal) +
        (v && solved ? pointer(63, 62, 53, 90, brick) + pointer(209, 110, 53, -90, brick) : '') +
        label(180, 166, '轨距 0.50 m', ink) +
        note(
          solved
            ? v
              ? '橙色箭头表示动生电动势方向，沿回路相加'
              : '棒比导轨快 4 m/s，按相对速度算面积变化率'
            : v
              ? '俯视轨道，两棒所在区域的磁场方向相反'
              : '俯视同一磁场内的 U 形导轨和导体棒',
          solved,
          194
        ),
      207
    )
  )
  register('P32-2', 'P2022-辽宁-15', (v, solved) => {
    const speed = v ? [5, 1] : [6, 0],
      last = v ? [3, 3] : [4, 2]
    const pair = solved ? last : speed
    return picture(
      label(179, 21, solved ? (v ? '最终同速' : '前棒达到 2 m/s 时') : '初始状态', edge) +
        r(18, 28, 324, 111, ice) +
        tint(0.48, fluxGrid(18, 28, 342, 139, true, blue, 10, 3)) +
        rods(82, 223, 38, 89) +
        [82, 223]
          .map((x, i) => {
            const u = pair[i],
              desc = v ? (i ? '3 Ω' : '1 Ω') : i ? '前棒' : '后棒'
            return (
              label(x, 162, desc, ink) +
              (u
                ? vec(x + 7, 87, x + 7 + 17 * u, 87, u + ' m/s', x + 45, 72, teal)
                : label(x + 49, 84, '静止', edge))
            )
          })
          .join('') +
        note(
          solved
            ? v
              ? '两棒串联，相同电流下发热量之比等于电阻之比'
              : '水平总动量守恒，前棒的冲量大小等于 BLq'
            : v
              ? '两棒各 1 kg，沿光滑导轨向右运动'
              : '俯视光滑导轨，磁场竖直向上',
          solved,
          190
        ),
      203
    )
  })

  register('P33-1', 'P2025-陕晋宁青-11', (v, solved) => {
    if (!v && !solved)
      return picture(
        rep(2, (i) => {
          const y = 67 + 77 * i
          return (
            rail(27, y, 329, 8) +
            cart(109, y, 'azure', '', 0.96) +
            (i ? crate(109, y - 29, 49, 21, 'ochre') : '') +
            vec(146, y - 19, 229, y - 19, 'F', 186, y - 29, blue) +
            label(275, y - 21, i ? '加砝码' : '空车', edge)
          )
        }) + note('改变总质量，比较相同合力下的加速度', false, 180),
        193
      )
    return picture(
      axis(50, 147, 307, 32, '1/m', 'a') +
        l(50, 147, 289, 36, teal, 2.6) +
        t(35, 160, 'O', ink) +
        (v ? label(132, 45, '斜率 2.4 N', teal) : label(133, 45, '斜率为 F', teal)) +
        (v ? label(258, 114, '拉力 3.0 N', blue) : dash(171, 147, 171, 90.8) + dash(50, 90.8, 171, 90.8)) +
        note(
          solved ? '斜率给出合力大小，合力等于质量乘加速度' : '横轴为质量的倒数，纵轴为加速度',
          solved,
          180
        ),
      193
    )
  })
  register('P33-1', 'P2022-江苏-11', (v, solved) => {
    if (v)
      return picture(
        chip(56, 13, 14, 15, blue) +
          label(109, 26, '下落时间', edge, 13) +
          chip(211, 13, 14, 15, brick) +
          label(261, 26, '延迟 τ', edge, 13) +
          [0, 1]
            .map((i) => {
              const x = 73,
                y = 54 + 67 * i,
                w = i ? 185 : 73
              return (
                label(41, y + 17, i ? '长时' : '短时', ink, 13) +
                r(x, y, w, 23, blue) +
                r(x + w, y, 39, 23, brick) +
                brace(x, y + 31, x + w + 39, '记录时间 t', edge, 16) +
                (solved ? t(x + w + 19.5, y + 17, 'τ', white) : '')
              )
            })
            .join('') +
          note(
            solved ? '同样的延迟加在较短的记录上，所占的比例更大' : '从释放时开始计时，信号到达后才停止',
            solved,
            194
          ),
        207
      )
    if (solved)
      return picture(
        axis(53, 151, 300, 32, 't²', 'H') +
          t(40, 161, 'O', ink) +
          l(53, 116, 279, 38, teal, 2.4) +
          dot(53, 116, 4, brick) +
          label(32, 120, 'b', brick) +
          l(53, 151, 279, 73, blue, 2, '5 5') +
          label(139, 57, '高度读数 H', teal) +
          label(241, 131, '实际高度', blue) +
          note('整条直线上移 b，斜率仍为 g/2', true, 186),
        199
      )
    return picture(
      ball(153, 28, 10, 'clay') +
        pointer(153, 49, 52, 90, brick) +
        dash(72, 28, 264, 28) +
        l(70, 116, 270, 116, ink, 3) +
        dash(153, 148, 272, 148) +
        dim(80, 28, 80, 116, teal) +
        label(81, 76, '实际高度', teal, 13) +
        dim(261, 28, 261, 148, blue) +
        label(261, 80, '读数 H', blue) +
        dim(187, 116, 187, 148, brick) +
        label(165, 136, 'b', brick) +
        note('每组高度读数都多出同一个长度 b', false, 180),
      193
    )
  })
  register('P33-2', 'P2026-云南-12', (v, solved) =>
    picture(
      loop(44, 43, 314, 133) +
        meter(104, 43, 'A') +
        R(239, 43, '电阻箱 R', 91) +
        emf(106, 133, '') +
        R(238, 133, v && solved ? 'r = 1.5 Ω' : '内阻 r', 76) +
        label(104, 19, v ? '内阻 0.30 Ω' : '电流表', blue, 13) +
        label(105, 162, v ? 'E = 3.0 V' : solved ? 'E = 4.0 V' : 'E = ？', ink) +
        tag(179, 95, v ? '纵截距 0.60 A⁻¹' : '斜率 0.25 A⁻¹/Ω', teal) +
        note(
          solved
            ? v
              ? '纵截距乘电动势等于全部固定电阻之和'
              : '以 1/I 对 R 作图，斜率为电动势的倒数'
            : '电流表与电阻箱串联，以 1/I 对 R 作图',
          solved,
          190
        ),
      203
    )
  )
  register('P33-2', 'P2026-甘肃-12', (v, solved) =>
    picture(
      wire([
        [21, 97],
        [109, 97],
        [109, 49],
        [286, 49],
        [286, 145],
        [109, 145],
        [109, 97],
      ]) +
        wire([
          [286, 97],
          [339, 97],
        ]) +
        contact(109, 97) +
        contact(286, 97) +
        terminal(21, 97) +
        terminal(339, 97) +
        meter(59, 97, v ? 'A' : 'A₂') +
        meter(144, 49, 'A₁') +
        R(229, 49, v ? '3.0 kΩ' : '2.0 kΩ', 74) +
        R(196, 145, solved ? (v ? '2.0 kΩ' : '4.0 kΩ') : v ? '待测电阻' : '热敏电阻', 96) +
        label(60, 66, v ? '总电流' : 'I₂', blue) +
        label(144, 23, 'I₁', blue) +
        tag(197, 102, v ? 'I₁ 占总电流 40%' : 'I₂ = 1.50 I₁', ink, 13) +
        note(
          solved ? '两支路电压相同，阻值之比等于电流的反比' : '理想电流表分别测干路和定值电阻支路的电流',
          solved,
          187
        ),
      200
    )
  )
  register('P33-2', 'P2025-贵州-12', (v, solved) =>
    picture(
      wire([
        [22, 92],
        [108, 92],
        [108, 41],
        [282, 41],
        [282, 142],
        [108, 142],
        [108, 92],
      ]) +
        wire([
          [282, 92],
          [334, 92],
        ]) +
        contact(108, 92) +
        contact(282, 92) +
        terminal(22, 92) +
        terminal(334, 92) +
        vec(27, 92, 100, 92, v ? '10 mA' : 'I₀', 63, 75, blue) +
        R(195, 41, '铅笔芯 kx', 101) +
        meter(195, 142, 'V') +
        (solved && v
          ? label(196, 22, '支路电流趋近于零', teal, 13)
          : vec(118, 41, 139, 41, solved ? 'U/(kx)' : '', 121, 22, teal)) +
        arrow(117, 142, 158, 142, teal) +
        label(247, 129, solved && v ? '500 Ω' : '内阻 Rᵥ', edge, 13) +
        tag(196, 98, v ? '纵截距 0.20 V⁻¹' : '以 1/U 对 1/x 作图', ink, 13) +
        note(
          solved
            ? v
              ? '取纵截距时，铅笔芯的电阻趋于无穷大'
              : '总电流不变，铅笔芯和电压表各分得一部分电流'
            : '电压表有内阻，接入后也会有电流通过',
          solved,
          188
        ),
      201
    )
  )

  // In a sample sketch colour can denote an observation (such as a white
  // precipitate). In a particle model, always attach a chemical symbol or
  // key instead. A masked value belongs to the worked version of a diagram.
  const { tube, wash, glass, bubbles, sediment, conical, volumetric, droplet, strip } = inkLab
  const { bond, species: moleculeLabel, polygon, skeleton, shells } = inkBonds
  // Break structural bonds at the label's bounding box. A white halo
  // alone would leave a line through the centre of O, C and other symbols.
  function species(x, y, s, c = ink, n = 14) {
    const w =
      1.5 +
      n *
        Array.from(s).reduce((sum, ch) => sum + (/[A-Z]/.test(ch) ? 0.76 : /[₀-₉]/.test(ch) ? 0.42 : 0.56), 0)
    return r(x - w / 2, y - 0.51 * n, w, 1.02 * n, baseColor) + moleculeLabel(x, y, s, c, n)
  }
  const cup = (x, y, inside = '', col = 'water', w = 94, h = 79, f = 0.65) =>
    beaker(x - w / 2, y - h, w, h, f, col, inside, false)
  const unitCard = (x, y, w, head, body, accent = teal, bg = fog) =>
    chip(x - w / 2, y, w, 52, bg, 4) +
    t(x, y + 19, head, accent, 13.5, 'middle', 630) +
    t(x, y + 41, body, ink, 14, 'middle', 620)
  function processLine(stages, arrows, solved, footer, title = '', subtitle = '') {
    const w = stages.length === 2 ? 137 : 93,
      m = stages.length
    const x = (i) => 12 + w / 2 + ((336 - w) * i) / (m - 1)
    return picture(
      (title ? tag(180, 26, title, edge, 14) : '') +
        stages
          .map(([head, body, col = teal, bg = fog], i) => {
            const a = x(i),
              b = x(i + 1)
            const key = Array.isArray(body)
            return (
              unitCard(a, 71, w, head, key ? (solved ? body[0] : '？') : body, col, bg) +
              (i < m - 1
                ? arrow(a + w / 2 + 2, 98, b - w / 2 - 2, 98, edge, 2, 7) +
                  label((a + b) / 2, 65, arrows[i], edge, 13)
                : '')
            )
          })
          .join('') +
        (subtitle ? label(180, 151, subtitle, edge, 13) : '') +
        note(footer, solved, subtitle ? 183 : 154),
      subtitle ? 196 : 167
    )
  }
  function labSequence(stages, solved, footer) {
    const step = stages.length === 2 ? 166 : 116
    return picture(
      stages
        .map(([name, caption, color = 'water', inner = ''], i) => {
          const x = 180 + (i - (stages.length - 1) / 2) * step,
            w = stages.length === 2 ? 95 : 80
          const text = Array.isArray(caption) ? (solved ? caption[0] : '？') : caption
          return (
            label(x, 24, name, ink, 13.5) +
            cup(x, 121, inner, color, w, 76, 0.66) +
            (i < stages.length - 1 ? arrow(x + w / 2 + 6, 86, x + step - w / 2 - 7, 86, teal) : '') +
            label(x, 148, text, solved ? teal : edge, 13)
          )
        })
        .join('') + note(footer, solved, 181),
      194
    )
  }
  const modelAtom = (x, y, s, radius = 14, c = 'slate') =>
    ball(x, y, radius, c) + label(x, y + 4.5, s, ink, 13.5)
  function ion(x, y, s, col = 'blue') {
    const pos = col === 'blue'
    return (
      o(x, y, s.length > 3 ? 23 : 18, pos ? '#f0fcff' : '#fff7ef', pos ? blue : brick, 1.4) +
      t(x, y + 4.5, s, pos ? blue : brick, 13.5, 'middle', 630)
    )
  }
  function eye(x, y) {
    return g(
      x,
      y,
      p('M-18 0 Q0 -19 18 0 Q0 19 -18 0', ink, 1.7, white) +
        o(0, 0, 8, blue) +
        dot(0, 0, 5, ink) +
        dot(-2, -3, 2, white)
    )
  }
  register('C01-1', 'C2023-广东-5', (v, solved) => {
    if (v)
      return picture(
        [80, 275]
          .map(
            (x, i) =>
              cup(
                x,
                131,
                i ? r(2, 52, 100, 7, '#faac75') + l(2, 55, 102, 55, brick, 1.8) : '',
                'water',
                104,
                94,
                0.71
              ) +
              label(x, 23, i ? '乙' : '甲', ink) +
              label(
                x,
                157,
                solved ? (i ? '淀粉胶体' : '氯化钠溶液') : i ? '可见明显光路' : '无明显光路',
                edge,
                13
              )
          )
          .join('') +
          panel(4, 88, 16, 8, 'clay') +
          l(20, 92, 28, 92, brick, 2) +
          arrow(135, 92, 218, 92, brick, 1.8, 7) +
          arrow(330, 92, 354, 92, brick, 1.8, 7) +
          note(solved ? '较大的分散质粒子使乙样品的散射更明显' : '从侧面观察两杯透明样品', solved, 188),
        201
      )
    return picture(
      r(8, 10, 344, 158, ice) +
        tint(0.8, cloud(20, 22, 1) + cloud(228, 21, 1.1)) +
        panel(18, 59, 33, 23, 'slate') +
        panel(49, 56, 9, 29, 'ochre') +
        r(58, 62, 287, 16, '#fae8a3') +
        l(58, 70, 345, 70, white, 4) +
        rep(9, (i) => dot(69 + i * 32, 62 + ((i * 29) % 15), 3.1, sea)) +
        eye(188, 142) +
        label(266, 147, '侧面观察', edge) +
        (solved
          ? arrow(133, 75, 178, 132, teal) +
            arrow(197, 72, 189, 132, teal) +
            arrow(261, 69, 201, 133, teal) +
            label(104, 119, '散射光', teal)
          : '') +
        note(
          solved ? '小液滴把入射光散向各处，一部分进入观察者眼中' : '俯视薄雾中的光束，蓝点代表微小液滴',
          solved,
          193
        ),
      206
    )
  })
  register('C01-1', 'C2024-贵州-8', (v, solved) => {
    if (!v)
      return ledger(
        '从外形再看组成',
        ['富勒烯 C₆₀', '另一种笼状粒子'],
        [
          ['外形', '笼状', '笼状'],
          ['元素', ['只有碳'], '金、锑等'],
          ['类别', ['单质分子'], '离子'],
        ],
        '判断同素异形体，先看是否为同一元素的不同单质',
        solved
      )
    const oxygen = (x, y) => modelAtom(x, y, 'O', 13, 'clay')
    return picture(
      r(30, 19, 300, 108, ice) +
        p('M30 19H330V127H30Z', edge, 2.1) +
        bond(67, 57, 100, 57, 2) +
        oxygen(67, 57) +
        oxygen(100, 57) +
        l(199, 94, 226, 78, edge, 2) +
        l(226, 78, 253, 94, edge, 2) +
        oxygen(199, 94) +
        oxygen(226, 78) +
        oxygen(253, 94) +
        label(84, 103, 'O₂', ink) +
        label(226, 47, 'O₃', ink) +
        note(
          solved ? '只看到一种元素符号，却有两种不同的分子' : '选取容器中各一个分子示意组成，连线不表示键级',
          solved,
          155
        ),
      168
    )
  })
  register('C01-2', 'C2022-浙江（1月）-2', (v, solved) => {
    if (!v)
      return picture(
        wire(
          [
            [26, 93],
            [67, 54],
            [108, 93],
          ],
          rust,
          6
        ) +
          label(67, 134, '铜丝', edge) +
          cup(179, 110, '', 'water', 75, 73) +
          label(179, 134, '氯化钾水溶液', edge) +
          [
            [277, 52],
            [322, 52],
            [277, 95],
            [322, 95],
          ]
            .map(([x, y]) => l(x, y, 300, 73, edge, 1.8) + modelAtom(x, y, 'H', 10, 'jade'))
            .join('') +
          modelAtom(300, 73, 'C') +
          label(300, 134, '甲烷', edge) +
          (solved
            ? label(67, 25, '单质', blue) + label(179, 25, '混合物', blue) + label(300, 25, '化合物', teal)
            : '') +
          note(
            solved ? '非电解质是不能在水中或熔融时自身电离的化合物' : '三种对象示意，甲烷只画原子连接关系',
            solved,
            169
          ),
        182
      )
    return picture(
      [86, 268]
        .map((x, i) => {
          const ions = rep(12, (j) => {
            const u = (j % 4) - 1.5,
              z = Math.floor(j / 4) - 1
            const a = x + u * 28 + (i ? Math.sin(j * 113) * 6 : 0),
              b = 88 + z * 29 + (i ? Math.cos(j * 77) * 7 : 0)
            const positive = (j + Math.floor(j / 4)) % 2 === 0
            return solved
              ? charge(a, b, positive ? '+' : '−', positive ? 8 : 11)
              : ball(a, b, positive ? 8 : 11, positive ? 'clay' : 'azure')
          })
          return (
            label(x, 23, i ? '熔融态' : '晶体', edge) +
            ions +
            label(x, 153, i ? '能导电' : '几乎不导电', ink, 13)
          )
        })
        .join('') +
        note(
          solved ? '晶体中离子位置受束缚，熔融后离子能自由移动' : '同一种氯化钠，两种状态的微粒排列示意',
          solved,
          182
        ),
      195
    )
  })
  register('C01-2', 'C2023-北京-6', (v, solved) =>
    picture(
      cup(96, 125, v ? '' : sediment(4, 78, 87, 12, white)) +
        cup(264, 125) +
        label(95, 32, v ? '碳酸钠溶液' : '有水垢的水', edge) +
        label(263, 32, v ? '足量稀盐酸' : '食醋', edge) +
        label(95, 97, solved ? (v ? 'CO₃²⁻' : 'CaCO₃') : v ? 'Na₂CO₃' : '水垢', ink) +
        label(264, 97, solved ? (v ? '2H⁺' : 'CH₃COOH') : v ? 'HCl' : '醋酸', ink) +
        t(180, 97, '+', ink, 20) +
        (solved
          ? label(95, 150, v ? '每个碳酸根' : '难溶固体', teal, 13) +
            label(264, 150, v ? '需两个氢离子' : '弱酸', teal, 13)
          : '') +
        note(
          solved
            ? v
              ? '氯离子和钠离子在反应前后不变，可约去'
              : '一份碳酸钙消耗两份醋酸，两者都保留化学式'
            : '写离子方程式时，先辨别物质在水中的存在形式',
          solved,
          182
        ),
      195
    )
  )
  register('C01-3', 'C2022-湖北-4', (v, solved) => {
    const candidates = v ? ['Cu²⁺', 'HCO₃⁻', 'Cl⁻'] : ['CO₃²⁻', 'Cl⁻', 'NO₃⁻']
    return picture(
      cup(75, 138, '', 'water', 115, 100, 0.78) +
        label(75, 26, v ? '原液无色透明' : '稀硝酸银溶液', ink) +
        label(75, 103, v ? 'H⁺ 大量存在' : solved ? 'Ag⁺、NO₃⁻' : 'AgNO₃', edge) +
        label(246, 22, '分别核对候选离子', ink, 13) +
        candidates
          .map((s, i) => {
            const y = 55 + 42 * i
            return (
              chip(169, y - 17, 63, 28, ice) +
              t(201, y + 2, s, blue) +
              (solved
                ? label(
                    286,
                    y + 2,
                    i === 2 ? '可共存' : v ? (i ? '与酸反应' : '有颜色') : '生成沉淀',
                    i === 2 ? teal : brick,
                    13
                  )
                : '')
            )
          })
          .join('') +
        note(
          solved ? '既要检查同组其他离子，也要检查原液条件' : '表中每个离子分别与原有条件比较',
          solved,
          185
        ),
      198
    )
  })
  register('C01-3', 'C2022-浙江（6月）-25', (v, solved) => {
    const salt = sediment(3, 74, 72, 13, white)
    if (!v)
      return labSequence(
        [
          ['原样', 'NaCl 或 NaNO₃'],
          ['加稀盐酸', solved ? '引入 Cl⁻' : '溶液澄清'],
          ['加硝酸银', '白色沉淀', 'water', salt],
        ],
        solved,
        solved ? '盐酸本身就能提供氯离子，不能判定其来自原样' : '从左向右读，留意试剂加入的顺序'
      )
    return labSequence(
      [
        ['待测溶液', '可能有 CO₃²⁻'],
        ['先处理', ['足量稀硝酸'], 'water', solved ? bubbles(37, 64, 4) : ''],
        ['再检验', ['加硝酸银']],
      ],
      solved,
      solved ? '若有碳酸根，加稀硝酸后待气泡停止再检验' : '目标是检验氯离子，先排除可能的干扰'
    )
  })
  register('C01-4', 'C2024-山东-1', (v, solved) => {
    if (v)
      return ledger(
        '化合价跟踪　CaCO₃ → CaO + CO₂',
        ['Ca', 'C', 'O'],
        [
          ['反应前', ['+2'], ['+4'], ['−2']],
          ['反应后', ['+2'], ['+4'], ['−2']],
          ['是否变', ['否'], ['否'], ['否']],
        ],
        '生成气体也可能没有化合价变化',
        solved
      )
    return picture(
      rep(3, (i) => ball(41 + i * 16, 92 + (i % 2) * 15, 10, 'slate')) +
        p('M46 84Q26 64 50 42Q49 53 57 53Q65 51 58 21Q93 54 72 84Z', rust, 1.5, peach) +
        g(173, 84, panel(-36, -10, 72, 20, 'slate') + panel(-28, -43, 53, 35, 'sand'), -20) +
        sediment(142, 118, 72, 10, ink) +
        cup(302, 119, '', '#34484b', 76, 81) +
        label(56, 144, '燃烧', ink) +
        label(175, 144, '研磨', ink) +
        label(300, 144, '分散到水中', ink) +
        note(solved ? '碳单质燃烧，碳从 0 价升至 +4 价' : '三个过程分别考虑，检查有无元素变价', solved, 177),
      190
    )
  })
  register('C01-4', 'C2022-浙江（1月）-10', (v, solved) =>
    ledger(
      '追踪反应前后各元素的化合价',
      v ? ['含铁物质', 'Fe', '含碳物质', 'C'] : ['Si', 'H', 'C'],
      v
        ? [
            ['反应前', 'Fe₂O₃', ['+3'], 'CO', ['+2']],
            ['反应后', 'Fe', ['0'], 'CO₂', ['+4']],
            ['每原子', '变化', ['降 3'], '变化', ['升 2']],
          ]
        : [
            ['反应前', ['+4'], '−1', ['+4']],
            ['反应后', ['+4'], ['+1'], ['+2']],
            ['每原子', ['不变'], ['升 2'], ['降 2']],
          ],
      v ? '铁由 +3 价降到 0 价，每摩尔铁对应 3 mol 电子' : '一个硅烷分子含四个氢原子，合计失去八个电子',
      solved
    )
  )
  register('C01-4', 'C2024-北京-14', (v, solved) =>
    ledger(
      '比较变价，n 表示对应原子的物质的量',
      ['锰 Mn', '碘 I'],
      v
        ? [
            ['转化', 'MnO₄⁻ → Mn²⁺', 'I⁻ → I₂'],
            ['价态', ['+7 → +2'], ['−1 → 0']],
            ['n', ['0.006 mol'], ['0.030 mol']],
          ]
        : [
            ['转化', 'MnO₄⁻ → MnO₂', 'I⁻ → 含氧酸根'],
            ['价态', ['+7 → +4'], ['−1 → +5']],
            ['n', '0.020 mol', '0.010 mol'],
          ],
      v ? '碘失去 0.030 mol 电子，每摩尔锰得到 5 mol 电子' : '每个锰得到 3 个电子，每个碘要失去 6 个电子',
      solved
    )
  )

  register('C02-1', 'C2022-海南-1', (v, solved) => {
    if (v)
      return picture(
        tag(180, 23, '受热分解', edge) +
          unitCard(74, 57, 119, '原固体', 'NaHCO₃') +
          arrow(136, 83, 198, 83, teal) +
          unitCard(272, 57, 137, '留下的固体', solved ? 'Na₂CO₃' : '？', brick, warm) +
          label(179, 140, solved ? '2NaHCO₃ → Na₂CO₃ + CO₂↑ + H₂O' : '另生成 CO₂ 和 H₂O', ink) +
          note('比较反应前后钠、氢、碳、氧原子的个数', solved, 176),
        189
      )
    return picture(
      panel(25, 19, 112, 121, 'sand') +
        panel(32, 12, 98, 13, 'ochre') +
        chip(37, 44, 88, 62, ivory, 5) +
        t(81, 69, '配料表', edge, 13) +
        t(81, 93, '小苏打', ink, 17, 'middle', 700) +
        label(241, 45, solved ? '碳酸氢钠' : '对应的化学式', edge) +
        (solved
          ? ion(201, 83, 'Na⁺') + ion(279, 83, 'HCO₃⁻', 'red') + label(240, 133, 'NaHCO₃', teal, 16)
          : tag(243, 95, '？', brick, 19, 62)) +
        note(solved ? 'Na⁺ 和 HCO₃⁻ 的个数比为 1 ∶ 1' : '试着把配料表中的俗名换成化学式', solved, 170),
      183
    )
  })
  register('C02-1', 'C2023-广东-10', (v, solved) => {
    if (!v)
      return ledger(
        '按与足量水反应的总方程式分析',
        ['含钠产物', '气体产物'],
        [
          ['Na', ['NaOH'], ['H₂']],
          ['Na₂O', ['NaOH'], ['无']],
          ['Na₂O₂', ['NaOH'], ['O₂']],
        ],
        '钠生成氢气，过氧化钠生成氧气，氧化钠不生成气体',
        solved
      )
    return picture(
      [0, 1]
        .map((i) => {
          const y = 42 + i * 78
          return (
            label(51, y + 5, i ? 'Na₂O₂' : 'Na', ink, 15) +
            rep(4, (j) => modelAtom(95 + j * 32, y, 'Na', 13, 'ochre')) +
            arrow(216, y, 250, y, edge) +
            label(296, y + 5, i ? 'O₂' : 'H₂', teal, 16) +
            (solved
              ? label(145, y + 33, i ? '2 mol Na₂O₂' : '4 mol Na', edge, 13) +
                label(295, y + 33, i ? '1 mol' : '2 mol', teal, 13)
              : '')
          )
        })
        .join('') +
        note(
          solved ? '以两组各含 4 mol 钠原子为例，比较气体生成量' : '每行只用球标出钠原子，右边列出气体产物',
          solved,
          183
        ),
      196
    )
  })
  register('C02-1', 'C2025-安徽-16', (v, solved) =>
    processLine(
      v
        ? [
            ['理论晶体', '0.50 mol'],
            ['收回晶体', ['0.40 mol']],
            ['Na₂CO₃', '21.2 g', brick, warm],
          ]
        : [
            ['NaHCO₃', '16.8 g'],
            ['NaHCO₃', ['0.20 mol']],
            ['Na₂CO₃', ['0.10 mol'], brick, warm],
          ],
      v ? ['回收', '受热'] : ['换算', '受热'],
      solved,
      solved
        ? v
          ? '由 0.20 mol 纯碱倒推实际晶体量，再与理论量比较'
          : '碳酸钠物质的量乘 106 g/mol，得到质量'
        : '制碱时把析晶与晶体受热分解分成两步',
      '只比较含钠固体',
      solved ? 'NaHCO₃ 与 Na₂CO₃ 的计量数之比为 2 ∶ 1' : ''
    )
  )
  register('C02-2', 'C2024-浙江（1月）-2', (v, solved) => {
    if (v)
      return picture(
        tag(178, 25, 'ClO⁻ + H₂O ⇌ HClO + OH⁻', ink, 15) +
          cup(174, 149, '', 'water', 152, 97, 0.78) +
          label(174, 101, solved ? '生成 OH⁻' : 'NaClO 溶液', ink) +
          label(174, 132, solved ? '呈碱性' : '酸碱性？', teal) +
          note(solved ? '次氯酸根和水反应，使氢氧根浓度增大' : '只用次氯酸钠和水配成溶液', solved, 177),
        190
      )
    return picture(
      panel(69, 18, 59, 22, 'azure') +
        panel(43, 38, 111, 109, 'slate') +
        chip(51, 63, 95, 58, ivory, 4) +
        t(98, 87, '漂白液', ink, 17) +
        t(98, 109, '成分', edge, 13) +
        label(204, 54, 'NaCl', ink) +
        label(205, 115, 'NaClO', ink) +
        (solved ? label(285, 54, 'Cl 为 −1 价', edge, 13) + label(285, 115, 'Cl 为 +1 价', teal, 13) : '') +
        note(solved ? '次氯酸钠能提供具有氧化性的次氯酸根' : '比较标签上的两种含氯盐', solved, 173),
      186
    )
  })
  register('C02-2', 'C2022-浙江（6月）-19', (v, solved) => {
    if (v)
      return picture(
        tag(180, 24, '只追踪光照分解这一步', edge) +
          cup(78, 134, '', 'water', 108, 82) +
          cup(282, 134, bubbles(89, 56, 4), 'water', 108, 82) +
          label(78, 113, 'HClO', ink) +
          label(282, 113, solved ? 'H⁺、Cl⁻' : 'HCl', ink) +
          label(309, 40, 'O₂↑', blue) +
          star(180, 57, 14) +
          arrow(142, 92, 218, 92, teal) +
          label(181, 121, '光照', brick) +
          note(solved ? '氧气逸出，氯元素仍留在溶液中' : '2HClO → 2HCl + O₂↑', solved, 165),
        178
      )
    return picture(
      label(180, 20, '同一份氯水', ink) +
        tube(179, 86, 'chlorine', 55, 27, 0.63) +
        arrow(159, 67, 96, 100, edge) +
        arrow(198, 67, 264, 100, edge) +
        tube(67, 155, 'chlorine', 61, 26, 0.54) +
        chip(268, 108, 32, 41, '#c5dcd5') +
        chip(275, 120, 18, 19, '#27469a') +
        label(67, 180, '检出 Cl⁻', ink) +
        label(272, 180, '淀粉碘化钾试纸变蓝', ink, 13) +
        (solved ? label(178, 126, '氧化性', teal) + label(178, 151, 'Cl₂ 或 HClO', teal, 13) : '') +
        note(
          solved ? '试纸变蓝说明发生氧化，不能判断是哪种氧化剂' : '一份检验离子，另一份观察试纸的颜色',
          solved,
          208
        ),
      221
    )
  })
  const triad = (x, y, center, side, angleDeg = 104.5) => {
    const pts = [-1, 1].map((s) => xy(x, y, 42, 90 + (angleDeg / 2) * s))
    return (
      pts.map(([a, b]) => l(x, y, a, b, edge, 2.3) + modelAtom(a, b, side, 12, 'jade')).join('') +
      modelAtom(x, y, center, 17, 'clay')
    )
  }
  register('C02-3', 'C2024-海南-6', (v, solved) => {
    if (v)
      return picture(
        tag(245, 30, '0.50 mol NH₄⁺', edge) +
          rep(4, (i) => {
            const [a, b] = xy(92, 97, 42, 45 + i * 90)
            return l(92, 97, a, b, edge, 2.4) + modelAtom(a, b, 'H', 12, 'jade')
          }) +
          modelAtom(92, 97, 'N', 16, 'azure') +
          p('M48 46 H38V148H48M136 46H146V148H136', edge, 1.7) +
          t(154, 46, '+', ink, 20) +
          label(250, 71, 'N 有 7 个质子', ink) +
          label(250, 102, 'H 有 1 个质子', ink) +
          (solved ? label(250, 135, '每个离子有 10 个电子', teal, 13) : '') +
          note(
            solved
              ? '质子共 11 个，带一个单位正电荷，要减去一个电子'
              : '只画原子连接关系，右上角表示离子电荷',
            solved,
            179
          ),
        192
      )
    return picture(
      tag(181, 22, '4.4 g 超重水', edge) +
        triad(83, 81, 'O', 'T') +
        label(240, 66, 'T 的质子数为 1', ink) +
        label(240, 99, 'O 的质子数为 8', ink) +
        (solved ? label(240, 134, '每个分子有 10 个电子', teal, 13) : '') +
        note(
          solved ? '分子不带电，质子数和电子数相等' : 'T 表示氚，图示只关心一个分子中的原子数',
          solved,
          173
        ),
      186
    )
  })
  register('C02-3', 'C2023-北京-12', (v, solved) => {
    if (v)
      return ledger(
        '只追踪反应中氢的价态',
        ['氢化钙中 H', '水中 H', '氢气中 H'],
        [
          ['化合价', '−1', ['+1'], ['0']],
          ['变化', ['升 1'], ['降 1'], '产物'],
          ['变价 H', ['0.40 mol'], ['0.40 mol'], '0.80 mol'],
        ],
        '每生成 1 mol 氢气，得失电子的量各为 1 mol',
        solved
      )
    return picture(
      tag(180, 23, '过氧化钠中离子配比示意', ink) +
        ion(57, 90, 'Na⁺') +
        ion(120, 90, 'Na⁺') +
        p('M194 62 H184V118H194 M288 62 H298V118H288', ink, 1.8) +
        bond(221, 90, 261, 90) +
        modelAtom(221, 90, 'O', 16, 'clay') +
        modelAtom(261, 90, 'O', 16, 'clay') +
        t(312, 63, '2−', ink, 15) +
        label(87, 146, solved ? '阳离子 0.60 mol' : 'Na⁺', edge, 13) +
        label(242, 146, solved ? '阴离子 0.30 mol' : 'O₂²⁻', edge, 13) +
        note(
          solved ? '方括号内两个氧原子共同组成一个过氧根离子' : '按一个 Na₂O₂ 化学式单位计，不表示晶体结构',
          solved,
          179
        ),
      192
    )
  })
  const nitr = (x, y) => modelAtom(x, y, 'N', 14, 'azure')
  const oxy = (x, y) => modelAtom(x, y, 'O', 14, 'clay')
  register('C02-4', 'C2024-安徽-6', (v, solved) =>
    picture(
      tag(179, 23, v ? 'NO 和 N₂O 共 0.20 mol' : '标准状况下，混合气体共 4.48 L', edge) +
        nitr(53, 86) +
        oxy(87, 86) +
        nitr(217, 86) +
        nitr(251, 86) +
        oxy(285, 86) +
        label(70, 54, 'NO', ink) +
        label(251, 54, 'N₂O', ink) +
        (solved
          ? label(70, 131, v ? '1 个 N' : '1 个 O', teal) + label(251, 131, v ? '2 个 N' : '1 个 O', teal)
          : '') +
        note(
          solved
            ? v
              ? '氮原子数与混合比例有关，两种气体都存在'
              : '两种分子都含一个氧原子，不需要混合比例'
            : '各取一个分子比较原子组成',
          solved,
          161
        ),
      174
    )
  )
  const noUnit = (x, y, dir) => {
    const points = [-1, 1].map((sign) => [x + dir * 19, y + sign * 29])
    return points.map(([a, b]) => l(x, y, a, b, edge, 2) + oxy(a, b)).join('') + nitr(x, y)
  }
  register('C02-4', 'C2025-贵州-6', (v, solved) =>
    picture(
      tag(179, 24, v ? '总体积 2.5 L，摩尔体积 25 L/mol' : '混合气体总质量 9.2 g', ink) +
        noUnit(78, 89, -1) +
        l(230, 89, 272, 89, edge, 2) +
        noUnit(230, 89, -1) +
        noUnit(272, 89, 1) +
        label(78, 158, 'NO₂', edge) +
        label(251, 158, 'N₂O₄', edge) +
        (solved && !v
          ? dash(251, 42, 251, 138, brick) + label(136, 92, '1 份', teal) + label(327, 92, '2 份', teal)
          : '') +
        note(
          solved
            ? v
              ? '同温同压时，气体总体积可确定分子总量'
              : '按 NO₂ 为一份组成，N₂O₄ 相当于两份'
            : '各取一个分子看组成，连线不表示键级',
          solved,
          188
        ),
      201
    )
  )
  function meniscus(x, y, h, k = 1) {
    return g(
      x,
      y,
      r(-31, -60, 62, 128, white) +
        p('M-32 -60V68 M32 68V-60', glass, 2) +
        p('M-30 ' + (h - 11) + 'Q0 ' + (h + 11) + ' 30 ' + (h - 11) + 'V68H-30Z', 'none', 0, ice) +
        p('M-30 ' + (h - 11) + 'Q0 ' + (h + 11) + ' 30 ' + (h - 11), teal, 1.3) +
        l(-56, 0, 56, 0, brick, 2),
      0,
      k
    )
  }
  register('C02-5', 'C2024-北京-6', (v, solved) => {
    const dy = v ? -11 : solved ? 0 : 14
    return picture(
      volumetric(60, 153, 'water', 1.02, dy, v) +
        meniscus(207, 81, dy * 2.3) +
        dash(74, 69, 172, 81, gray) +
        label(207, 15, '瓶颈放大', edge, 13) +
        label(287, solved && !v ? 62 : 85, '刻度线', brick, 13) +
        (v
          ? label(297, 47, '超线', blue, 13)
          : solved
            ? eye(311, 81)
            : dim(268, 81, 268, 113, ink) + label(305, 116, '约 1 cm', ink, 13)) +
        note(
          solved
            ? v
              ? '混匀后取出部分溶液，剩余溶液的浓度仍偏低'
              : '平视刻度线，凹液面最低点恰与线相切'
            : v
              ? '定容时水超过刻度线，已经摇匀'
              : '液面接近刻度，溶液已冷却',
          solved,
          177
        ),
      190
    )
  })
  register('C02-5', 'C2025-山东-4', (v, solved) => {
    if (v)
      return picture(
        cup(60, 135, '', 'water', 87, 62, 0.18) +
          label(60, 60, '残留 2%', brick) +
          volumetric(277, 144, 'water', 1.1, 0, true) +
          label(277, 166, '500 mL', edge) +
          vec(115, 90, 233, 90, solved ? '溶质 98%' : '转移', 173, 76, teal) +
          note(
            solved ? '体积不变，溶质少 2%，所得浓度也低 2%' : '烧杯未洗涤，容量瓶中液面恰好到刻度线',
            solved,
            193
          ),
        206
      )
    return picture(
      [250, 500, 1000]
        .map((ml, i) => {
          const x = 63 + i * 117,
            k = 0.68 * Math.cbrt(ml / 250)
          return (
            (solved && i === 1 ? chip(x - 49, 11, 98, 158, fog, 4) : '') +
            volumetric(x, 139, 'water', k) +
            label(x, 161, ml + ' mL', ink)
          )
        })
        .join('') +
        note(
          solved ? '选用 500 mL，称量时应按 0.500 L 计算' : '一次配成，选能提供约 400 mL 溶液的最小规格',
          solved,
          191
        ),
      204
    )
  })

  register('C03-1', 'C2025-云南-3', (v, solved) => {
    const metal = v ? 'Fe' : 'Cu'
    return picture(
      label(175, 25, v ? '铁粉与三价铁反应' : '氯化铁溶液蚀刻铜箔', edge) +
        modelAtom(57, 90, metal, 20, v ? 'slate' : 'sand') +
        arrow(86, 90, 151, 90, blue) +
        ion(179, 90, metal + '²⁺') +
        label(179, 137, '失去 2e⁻', blue, 13) +
        (solved
          ? [53, 127]
              .map((y) => ion(246, y, 'Fe³⁺') + arrow(267, y, 299, y, teal) + ion(324, y, 'Fe²⁺'))
              .join('') + label(282, 95, '各得到 1e⁻', teal, 13)
          : ion(260, 90, 'Fe³⁺') + label(311, 95, '？个', brick)) +
        note(
          solved
            ? v
              ? '铁粉自身也成为 Fe²⁺，三份产物都要计入'
              : '一个铜原子失去的电子可供两个三价铁离子接受'
            : '只追踪金属和铁离子的变化',
          solved,
          176
        ),
      189
    )
  })
  register('C03-1', 'C2022-北京-4', (v, solved) => {
    if (v)
      return labSequence(
        [
          ['原铁盐', '待判断'],
          ['加 KSCN', '无明显红色'],
          ['再氧化', '显红色', 'red'],
        ],
        solved,
        solved ? '氧化后才出现三价铁的显色反应，原样含二价铁' : '按顺序观察，颜色只突出显红与否'
      )
    return picture(
      cup(87, 133, sediment(4, 92, 109, 16, gray), solved ? 'ferrous' : 'water', 117, 94, 0.7) +
        label(87, 24, '反应结束', edge) +
        label(86, 91, '硝酸耗尽', ink) +
        label(85, 156, '剩余铁粉', edge) +
        (solved
          ? ion(215, 76, 'Fe³⁺') +
            ion(312, 76, 'Fe²⁺') +
            vec(239, 76, 289, 76, '得电子', 264, 56, teal) +
            label(264, 128, '铁粉可继续还原', teal)
          : unitCard(255, 61, 155, '滤液中的铁', '主要价态？')) +
        note(
          solved ? '过量铁粉使滤液中铁主要以 Fe²⁺ 存在' : '考察剩余固体还能否与液相中的离子反应',
          solved,
          183
        ),
      196
    )
  })
  register('C03-1', 'C2022-湖南-13', (v, solved) => {
    if (v)
      return ledger(
        '按化合价升降核算电子转移',
        ['Fe³⁺ → Fe²⁺', 'SO₃²⁻ → SO₄²⁻'],
        [
          ['价态', ['+3 → +2'], ['+4 → +6']],
          ['每原子', ['得 1e⁻'], ['失 2e⁻']],
          ['新产物', '0.020 mol', ['0.010 mol']],
        ],
        '铁得到的电子总数与硫失去的电子总数相等',
        solved
      )
    return picture(
      label(91, 24, '原样未检出 Fe²⁺', edge, 13) +
        cup(91, 130, '', 'ferric') +
        cup(273, 130, '', '#b77651') +
        label(91, 110, 'FeCl₃', ink) +
        vec(143, 89, 221, 89, 'Na₂SO₃', 182, 78, teal) +
        label(273, 154, '出现红褐色', brick, 13) +
        label(271, 25, solved ? '还要检查 Fe²⁺' : '发生还原？', ink, 13) +
        note(
          solved ? '水解也能产生红褐色，应检查有没有新生成的 Fe²⁺' : '现象是颜色变化，待判定的是铁的价态',
          solved,
          182
        ),
      195
    )
  })
  register('C03-2', 'C2022-广东-1', (v, solved) => {
    if (v)
      return picture(
        cog(57, 84, 38, 10, 5, 'sand') +
          label(218, 33, '两者都符合耐腐蚀要求', ink, 13) +
          unitCard(165, 59, 103, '铜合金', '硬度更高', teal, solved ? fog : ice) +
          unitCard(282, 59, 103, '纯铜', '导电率更高', edge, ice) +
          label(182, 151, '齿轮需要硬、耐磨，无需导电', ink, 14) +
          note(solved ? '根据已知条件，优先考察铜合金' : '按用途判断应该先比较哪项性能', solved, 180),
        193
      )
    return picture(
      panel(18, 40, 93, 68, 'sand') +
        panel(24, 45, 81, 57, 'ochre') +
        t(64, 78, '铭牌', ink, 14) +
        t(64, 133, '含铜、锡等', ink, 13) +
        p('M141 97 C218 112 215 44 176 44 C151 44 141 98 202 85', rust, 6) +
        t(178, 133, '纯铜丝', ink, 13) +
        panel(249, 44, 83, 59, 'slate') +
        chip(255, 50, 72, 47, ivory) +
        rep(4, (i) => p('M' + (257 + i * 17) + ' 75l8 -8l8 8l-8 8z', blue, 2)) +
        t(287, 133, '陶瓷片', ink, 13) +
        (solved
          ? label(65, 23, '合金', teal) +
            label(178, 23, '单质', edge) +
            label(287, 23, '无机非金属', edge, 13)
          : '') +
        note(solved ? '铜和锡熔制而成的青铜具有金属特性' : '只看主要材料，比较组成和材料类别', solved, 167),
      180
    )
  })
  register('C03-2', 'C2024-湖北-11', (v, solved) => {
    if (v)
      return picture(
        tag(180, 22, '只加入纯铜', ink) +
          [0, 1]
            .map((i) => {
              const y = 54 + 64 * i
              return (
                label(45, y + 17, i ? '新合金' : '原合金', edge, 13) +
                (i && !solved
                  ? chip(84, y, 239, 24, ice) + label(200, y + 17, '含金 60%', ink)
                  : r(84, y, 144, 24, sun) +
                    r(228, y, 48 + 48 * i, 24, '#cc8254') +
                    t(153, y + 17, solved ? '金 9 g' : '金 75%', ink) +
                    t(252 + 24 * i, y + 17, solved ? (i ? '铜 6 g' : '铜 3 g') : '铜', ink, 13)) +
                label(198, y + 44, i ? (solved ? '15 g' : '总质量？') : '12 g', ink, 13)
              )
            })
            .join('') +
          note(
            solved ? '金的质量没有变化，多出的总质量来自新加的铜' : '给出的百分数均指质量分数',
            solved,
            190
          ),
        203
      )
    return picture(
      tag(179, 22, '取相同个数的金原子和铜原子', ink, 14) +
        [0, 1]
          .map((i) => {
            const y = 56 + 57 * i
            return (
              modelAtom(52, y, i ? 'Cu' : 'Au', 17, i ? 'sand' : 'ochre') +
              (solved ? r(88, y - 11, 1.25 * (i ? 64 : 197), 22, i ? '#cc8254' : sun) : '') +
              label(130, y + 4, i ? '64' : '197', ink, 14)
            )
          })
          .join('') +
        label(180, 153, solved ? '色条长度表示质量之比' : '图中数字是相对原子质量', edge, 13) +
        note(
          solved ? '原子数相同，质量比等于相对原子质量之比' : '合金只含金和铜，求金的质量分数',
          solved,
          180
        ),
      193
    )
  })

  register('C04-1', 'C2024-北京-1', (v, solved) => {
    if (v)
      return ledger(
        '两个中性钙原子',
        ['质量数 40', '质量数 44'],
        [
          ['质子', '20', '20'],
          ['中子', ['20'], ['24']],
          ['电子', ['20'], ['20']],
        ],
        '质子数不变，质量数之差等于中子数之差',
        solved
      )
    return picture(
      tag(177, 24, '一个钙离子', ink) +
        t(88, 103, 'Ca', ink, 34, 'middle', 680) +
        t(51, 76, '41', ink, 16) +
        t(49, 110, '20', ink, 16) +
        t(126, 76, '2+', blue, 17) +
        label(249, 65, '质子 20 个', ink) +
        label(249, 97, solved ? '中子 21 个' : '中子 ？ 个', edge) +
        label(249, 129, solved ? '电子 18 个' : '电子 ？ 个', blue) +
        note(
          solved ? '中子数 = 41 − 20，电子数 = 20 − 2' : '左上是质量数，左下是原子序数，右上是离子电荷',
          solved,
          169
        ),
      182
    )
  })
  register('C04-1', 'C2022-山东-3', (v, solved) => {
    if (!v)
      return ledger(
        '核反应前后的两个守恒量',
        ['质量数', '电荷数'],
        [
          ['反应前', '19', '10'],
          ['氧核', '15', '8'],
          ['未知核', ['4'], ['2']],
        ],
        '未知核有两个质子，四个核子里其余两个为中子',
        solved
      )
    return picture(
      tag(180, 25, '氧分子中的两个层次', edge) +
        o(113, 87, 47, ice, blue, 1.4) +
        o(246, 87, 47, ice, blue, 1.4) +
        bond(113, 87, 246, 87, 2, edge, 6) +
        ball(113, 87, 14, 'clay') +
        ball(246, 87, 14, 'clay') +
        label(107, 153, solved ? '半衰期反映核稳定性' : '原子核', brick, 13) +
        label(265, 153, solved ? '键强弱可看键能' : '氧氧键', teal, 13) +
        l(113, 104, 109, 135, brick) +
        l(181, 93, 239, 134, teal) +
        note(
          solved ? '半衰期短，不能直接推出氧氧键弱' : '示意图只区分原子核与化学键，大小不按比例',
          solved,
          181
        ),
      194
    )
  })
  register('C04-2', 'C2022-江苏-3', (v, solved) => {
    const ns = v ? [8, 9, 11] : [11, 12, 13]
    const tags = v ? ['O²⁻', 'F⁻', 'Na⁺'] : ['Na⁺', 'Mg²⁺', 'Al³⁺']
    return picture(
      ns
        .map((n, i) => {
          const x = 65 + 114 * i
          return (
            label(x, 25, tags[i], ink, 16) +
            (solved
              ? shells(x, 88, n, [2, 8], 49 - i * 6)
              : ball(x, 87, 19, 'jade') + label(x, 91, '+' + n, ink)) +
            label(x, 160, solved ? '10 个电子' : '核电荷数 ' + n, edge, 13)
          )
        })
        .join('') +
        note(
          solved ? '电子层结构相同，核电荷数越大，离子半径越小' : '只画原子核作标记，核大小不代表离子半径',
          solved,
          188
        ),
      201
    )
  })
  function miniTable(values, solved, footer, subtitle) {
    const x = (j) => 58 + j * 59,
      y = (i) => 49 + i * 47
    return picture(
      ['IIIA', 'IVA', 'VA', 'VIA', 'VIIA'].map((s, j) => label(x(j) + 26, 29, s, ink, 14)).join('') +
        [0, 1]
          .map(
            (i) =>
              label(30, y(i) + 26, i ? '三' : '二', ink) +
              values[i]
                .map((s, j) => {
                  const highlighted = Array.isArray(s)
                  return (
                    chip(x(j), y(i), 54, 39, highlighted ? (solved ? fog : warm) : ice, 3) +
                    t(
                      x(j) + 27,
                      y(i) + 25,
                      highlighted ? s[solved ? 1 : 0] : s,
                      highlighted ? (solved ? teal : brick) : edge,
                      14,
                      'middle',
                      660
                    )
                  )
                })
                .join('')
          )
          .join('') +
        (subtitle ? label(179, 161, subtitle, edge, 13) : '') +
        note(footer, solved, subtitle ? 189 : 162),
      subtitle ? 202 : 175
    )
  }
  register('C04-2', 'C2022-广东-7', (v, solved) =>
    miniTable(
      v
        ? [
            ['', '', ['', 'N'], '', ''],
            ['', '', ['', 'P'], ['', 'S'], ''],
          ].map((row) => row.map((cell) => (solved ? cell : '')))
        : [
            ['', 'C', '', '', ''],
            ['', ['甲', 'Si'], ['乙', 'P'], ['丙', 'S'], ''],
          ],
      solved,
      solved
        ? '从磷到硫，非金属性增强，最高价含氧酸酸性增强'
        : v
          ? '甲最外层有五个电子，乙在甲的正下方'
          : '甲在碳的正下方，三者按原子序数连续排列',
      solved ? '硫酸的酸性比磷酸强' : v ? '表中哪两格分别对应乙和丙？' : '截取第二、三周期的一部分'
    )
  )
  register('C04-2', 'C2025-江西-13', (v, solved) => {
    if (v)
      return picture(
        tag(180, 25, '三种第二周期元素', ink) +
          ['甲', '乙', '丙']
            .map((s, i) => {
              const x = 70 + 110 * i
              return (
                unitCard(x, 54, 89, s, solved ? ['N', 'O', 'F'][i] : '？', edge, ice) +
                label(
                  x,
                  139,
                  solved ? [5, 6, 7][i] + ' 个' : i === 1 ? '半径居中' : i === 2 ? '半径最小' : '半径最大',
                  ink,
                  13
                )
              )
            })
            .join('') +
          note(
            solved ? '最外层电子总数达到上限 5 + 6 + 7 = 18' : '原子半径依次减小，最外层电子总数为 18',
            solved,
            175
          ),
        188
      )
    if (!solved)
      return picture(
        unitCard(79, 39, 123, '第二周期', 'X、W、Y', edge, ice) +
          unitCard(278, 39, 120, '第三周期', 'Z', edge, ice) +
          l(143, 64, 215, 64, teal) +
          label(180, 41, 'W、Z 同族', teal, 13) +
          label(90, 123, '半径依次减小', edge, 13) +
          note('四个原子的最外层电子总数为 23', false, 161),
        174
      )
    return miniTable(
      [
        ['', ['X', 'X · C'], '', ['W', 'W · O'], ['Y', 'Y · F']],
        ['', '', '', ['Z', 'Z · S'], ''],
      ],
      true,
      '仅当 W 最外层有六个电子，四者的总数才可能达标',
      '最外层电子数为 4、6、7、6，合计 23'
    )
  })
  register('C04-3', 'C2024-北京-2', (v, solved) => {
    const xs = [67, 141, 217, 291]
    return picture(
      tag(177, 26, '过氧化氢 H₂O₂', edge) +
        (v || solved
          ? xs
              .slice(0, -1)
              .map((x, i) => l(x, 85, xs[i + 1], 85, solved ? (i === 1 ? blue : brick) : edge, 2.5))
              .join('')
          : '') +
        xs
          .map((x, i) => {
            const isO = v || solved ? i === 1 || i === 2 : i >= 2
            return (
              modelAtom(x, 85, isO ? 'O' : 'H', isO ? 17 : 13, isO ? 'clay' : 'jade') +
              (v ? '' : label(x, 128, isO ? '成两键' : '成一键', ink, 13))
            )
          })
          .join('') +
        (v && solved
          ? label(102, 132, '极性', brick) + label(180, 132, '非极性', blue) + label(253, 132, '极性', brick)
          : '') +
        note(
          v || solved ? '只看连接次序，不表示空间构型' : '先数氢和氧各需要几个成键位置，再尝试连接',
          solved,
          167
        ),
      180
    )
  })
  register('C04-3', 'C2022-海南-10', (v, solved) => {
    return picture(
      [0, 1]
        .map((i) => {
          const y = 53 + i * 73,
            x = 181
          const a = v && !i ? 'H' : i && !v ? 'I' : 'Cl',
            b = i && !v ? 'I' : 'Cl'
          const d = v ? 110 : solved ? (i ? 130 : 96) : 110
          const w = x + (i || !v ? 0 : 16)
          return (
            label(46, y + 4, v && !i ? 'HCl' : i && !v ? 'I₂' : 'Cl₂', ink) +
            bond(x - d / 2, y, x + d / 2, y) +
            modelAtom(x - d / 2, y, a, solved ? (a === 'I' ? 22 : a === 'Cl' ? 15 : 11) : 15, 'jade') +
            modelAtom(x + d / 2, y, b, solved && b === 'I' ? 22 : 15, 'jade') +
            (v && solved ? dot(w, y - 5, 3, brick) + dot(w, y + 5, 3, brick) : '') +
            (solved ? label(309, y + 5, v ? (i ? '不偏向' : '偏向氯') : i ? '较长' : '较短', teal, 13) : '')
          )
        })
        .join('') +
        note(
          solved
            ? v
              ? '成键电子对更靠近吸引电子能力强的氯原子'
              : '碘原子较大，两种同核分子的键都没有极性'
            : '连线表示单键，初图不表示实际键长',
          solved,
          184
        ),
      197
    )
  })
  register('C04-3', 'C2024-浙江（6月）-14', (v, solved) => {
    if (v)
      return picture(
        rep(4, (i) => {
          const x = 76 + 69 * i
          return (
            (i < 3 ? bond(x, 84, x + 69, 84) : '') +
            (solved
              ? [90, -90, ...(i === 3 ? [0] : i === 0 ? [180] : [])]
                  .map((a) => {
                    const [u, z] = xy(x, 84, 45, a)
                    return bond(x, 84, u, z) + modelAtom(u, z, 'Cl', 12, 'jade')
                  })
                  .join('')
              : '') +
            modelAtom(x, 84, 'Si', 16, 'slate')
          )
        }) +
          note(
            solved ? '两端各接 3 个氯，中间各接 2 个氯' : '硅骨架连接关系已给出，剩余位置用氯补足',
            solved,
            175
          ),
        188
      )
    if (solved) {
      const pts = polygon(181, 94, 56, 5)
      return picture(
        skeleton(pts, []) +
          pts.map(([x, y]) => tag(x, y + 4, 'SiCl₂', ink, 14, 51)).join('') +
          note('以环状连接为例，共有五根硅硅单键', true, 180),
        193
      )
    }
    return picture(
      tag(180, 25, 'Si₅Cl₁₀ 的成键位置', ink) +
        rep(5, (i) => {
          const x = 55 + 62 * i
          return rep(4, (j) => l(x, 83, ...xy(x, 83, 24, j * 90), edge, 2.3)) + modelAtom(x, 83, 'Si', 15)
        }) +
        label(181, 134, '另有 10 个 Cl，每个只接一个 Si', edge) +
        note('短线表示每个 Si 有四个成键位置，未确定连接方式', false, 171),
      184
    )
  })

  register('C05-1', 'C2023-北京-7', (v, solved) => {
    if (v)
      return ledger(
        '跟踪反应物和产物中的硫、碳',
        ['含硫物质', '含碳物质'],
        [
          ['反应前', 'H₂SO₄', 'C'],
          ['反应后', 'SO₂', 'CO₂'],
          ['化合价', ['+6 → +4'], ['0 → +4']],
        ],
        '硫的化合价降低，浓硫酸得到电子，体现氧化性',
        solved
      )
    return picture(
      [0, 1, 2]
        .map((i) => {
          const x = 67 + 113 * i
          return (
            cup(
              x,
              131,
              i === 2
                ? p('M3 89V42H9V27H17V22H28V30H35V17H48V25H61V31H69V42H76V89Z', ink, 1.5, ink) +
                    rep(17, (j) => r(10 + ((j * 29) % 56), 34 + ((j * 17) % 47), 3, 3, edge))
                : sediment(3, 89, 73, 21, i ? ink : '#e9ebe7'),
              'water',
              80,
              91,
              0
            ) +
            label(x, 156, ['白色蔗糖', '变黑', '黑色物膨胀'][i], ink, 13) +
            (i < 2 ? arrow(x + 44, 94, x + 70, 94, teal) : '')
          )
        })
        .join('') +
        tag(178, 22, '录像中的三个画面', edge) +
        note(
          solved ? '变黑来自炭的形成，膨胀还与气体的产生有关' : '从左到右看，分开考虑颜色与体积变化',
          solved,
          184
        ),
      197
    )
  })
  register('C05-1', 'C2022-广东-5', (v, solved) => {
    if (v)
      return picture(
        tag(180, 24, '加入 BaCl₂ 后有白色沉淀', edge) +
          cup(67, 131, sediment(4, 80, 94, 16, white), 'water', 103, 82) +
          label(239, 54, '可能的沉淀', ink, 13) +
          label(187, 90, 'BaSO₄', ink) +
          label(187, 127, 'BaSO₃', ink) +
          (solved ? label(282, 90, '遇盐酸不溶', teal, 13) + label(282, 127, '遇盐酸溶解', blue, 13) : '') +
          note(solved ? '检验沉淀是否有不溶残余，注意排除氧化干扰' : '现有证据只描述了沉淀颜色', solved, 169),
        182
      )
    return picture(
      ['品红溶液', '酸性高锰酸钾']
        .map((s, i) => {
          const x = 95 + i * 170
          return (
            label(x, 26, s, ink, 14) +
            tube(x - 37, 125, i ? 'perm' : 'pink', 81, 29) +
            tube(x + 37, 125, 'water', 81, 29) +
            vec(x - 17, 87, x + 17, 87, 'SO₂', x, 73, edge) +
            label(x, 151, solved ? (i ? '锰的价态降低' : '漂白作用') : '褪色', solved ? teal : edge)
          )
        })
        .join('') +
        note(
          solved ? '高锰酸钾被还原，说明二氧化硫具有还原性' : '教材现象对照，同样褪色，原因是否相同？',
          solved,
          179
        ),
      192
    )
  })
  register('C05-1', 'C2023-江苏-16', (v, solved) => {
    if (v)
      return picture(
        tag(181, 23, '总硫量不变', ink) +
          rep(2, (i) => {
            const y = 50 + 65 * i,
              w = i ? 28 : 210
            return (
              label(39, y + 19, i ? '目标' : '初始', edge, 13) +
              r(66, y, w, 28, blue) +
              r(66 + w, y, 280 - w, 28, teal) +
              t(66 + w / 2, y + 19, i ? '10%' : '0.60 mol', ivory, 13) +
              t(206 + w / 2, y + 19, i ? (solved ? '90% 即 0.72 mol' : '90%') : '0.20 mol', ivory, 13)
            )
          }) +
          chip(76, 165, 15, 14, blue) +
          label(125, 178, 'SO₃²⁻', ink) +
          chip(207, 165, 15, 14, teal) +
          label(257, 178, 'SO₄²⁻', ink) +
          note(
            solved
              ? '还需氧化 0.52 mol 亚硫酸根，每两份耗一份氧气'
              : '蓝色与绿色分别表示两种含硫粒子的物质的量',
            solved,
            208
          ),
        221
      )
    return processLine(
      [
        ['SO₂', '1.00 mol'],
        ['吸收的硫', ['0.90 mol']],
        ['晶体', ['0.72 mol'], brick, warm],
      ],
      ['90%', '80%'],
      solved,
      solved ? '再乘晶体摩尔质量，七份结晶水也计入质量' : '吸收率针对烟气，结晶回收率针对吸收后的硫',
      '追踪硫元素',
      '晶体 MgSO₄·7H₂O，摩尔质量 246 g/mol'
    )
  })
  register('C05-2', 'C2022-江苏-8', (v, solved) => {
    if (v)
      return processLine(
        [
          ['NH₃', ['−3']],
          ['NO', ['+2']],
          ['NO₂', ['+4']],
        ],
        solved ? ['升 5', '升 2'] : ['第一步', '第二步'],
        solved,
        solved ? '从氨到一氧化氮，氮的化合价升高更多' : '先标转化前后氮元素的化合价',
        '每个氮原子分别计算'
      )
    return ledger(
      '三种转化只列出其中的含氮物质',
      ['含氮原料', '含氮产物', '原料类别'],
      [
        ['甲', 'NO₂', 'HNO₃', ['化合物']],
        ['乙', 'N₂', 'NO', ['单质']],
        ['丙', 'NH₃', 'NO', ['化合物']],
      ],
      '氮的固定要求把游离态氮转化为化合态氮',
      solved
    )
  })
  register('C05-2', 'C2024-湖南-7', (v, solved) => {
    if (v)
      return ledger(
        '只追踪变价的铜与氮',
        ['铜', '被还原的氮'],
        [
          ['转化', 'Cu → Cu²⁺', 'HNO₃ → NO'],
          ['价态', ['0 → +2'], ['+5 → +2']],
          ['物质的量', '0.30 mol', ['0.20 mol']],
        ],
        '铜共失去 0.60 mol 电子，只计算真正被还原的硝酸',
        solved
      )
    return picture(
      tag(179, 23, '观察演示中的气体颜色', ink) +
        [88, 272]
          .map(
            (x, i) =>
              chip(x - 53, 47, 106, 87, i ? '#b96741' : '#e4eef4', 7) +
              t(x, 95, i ? '红棕色' : '无色', i ? ivory : ink, 15) +
              (solved ? label(x, 157, i ? 'NO₂' : 'NO', teal, 15) : '')
          )
          .join('') +
        vec(146, 93, 213, 93, '遇空气', 179, 80, edge) +
        note(solved ? '一氧化氮中的氮由 +2 价升到 +4 价' : '关注气体离开原反应体系后的变化', solved, 183),
      196
    )
  })
  register('C05-3', 'C2023-广东-4', (v, solved) => {
    const color = v && solved ? wash('pink') : ice
    const flash = (x, y) =>
      g(
        x,
        y,
        o(0, 0, 51, '#ecf7f7', glass, 2) +
          p('M-48 13Q-35 51 0 50 Q35 51 48 13Z', 'none', 0, color) +
          p('M-47 13H47', glass, 1) +
          rep(3, (i) => p('M0 11 Q' + (i * 22 - 22) + ' -40 ' + (i * 31 - 31) + ' -8', sea, 2.5)) +
          rep(4, (i) => dot(i * 16 - 24, i % 2 ? -25 : -15, 3, sea))
      )
    return picture(
      label(85, 23, '开始时', edge) +
        label(268, 23, '出现喷泉', edge) +
        o(84, 92, 51, '#ecf7f7', glass, 2) +
        label(84, 96, 'NH₃', ink, 17) +
        arrow(146, 89, 206, 89, teal) +
        label(177, 70, '进水', blue) +
        flash(269, 92) +
        (solved
          ? label(269, 163, v ? '酚酞变红' : '气体压强下降', teal)
          : label(269, 163, v ? '液体颜色？' : '低压原因？', edge)) +
        note(
          solved
            ? v
              ? '氨溶于水形成碱性溶液，酚酞显红色'
              : '大量氨分子进入水中，气相中的分子数减少'
            : '只看烧瓶内现象，图中未画实验装置',
          solved,
          194
        ),
      207
    )
  })
  register('C05-3', 'C2025-湖南-4', (v, solved) => {
    if (v)
      return picture(
        [95, 264]
          .map(
            (x, i) =>
              cup(x, 123, sediment(4, 79, 86, 12, white)) +
              label(x, 25, i ? '硫酸钠' : '硫酸铵', ink) +
              label(x, 150, solved ? (i ? '不含铵根' : '有 NH₄⁺') : '白色沉淀', edge)
          )
          .join('') +
          note(
            solved ? '氯化钡只能检出共同的硫酸根，要另找铵根的证据' : '两种样品分别与氯化钡反应，记录相同',
            solved,
            182
          ),
        195
      )
    return picture(
      label(81, 26, '加入氢氧化钡', ink) +
        cup(81, 127, sediment(3, 77, 87, 13, white)) +
        label(81, 151, '白色沉淀', edge) +
        label(249, 26, '温热后，湿润石蕊试纸', ink, 13) +
        chip(195, 58, 36, 65, '#be4d66') +
        arrow(239, 90, 269, 90, teal) +
        chip(277, 58, 36, 65, '#3e68a9') +
        label(254, 151, solved ? '气体为 NH₃' : '红色变蓝色', edge) +
        note(
          solved ? '同时有沉淀和铵根的证据，符合碳酸铵' : '核对两条记录，看同一种样品能否同时满足',
          solved,
          182
        ),
      195
    )
  })
  const porcelain = (x, y, baked = false) =>
    g(
      x,
      y,
      p(
        'M-45 -26H45Q41 12 13 19V24H-13V19Q-41 12 -45 -26Z',
        baked ? blue : edge,
        2,
        baked ? white : '#d5bea0'
      ) +
        (baked
          ? l(-41, -20, 41, -20, blue, 2) +
            rep(5, (i) => p('M' + (i * 14 - 35) + ' -7l7 -7l7 7l-7 7z', blue, 1.6))
          : '')
    )
  register('C05-4', 'C2022-河北-1', (v, solved) =>
    picture(
      porcelain(80, 83) +
        porcelain(278, 83, true) +
        (v
          ? panel(141, 50, 76, 57, 'clay') +
            panel(151, 61, 56, 44, 'slate') +
            rep(3, (i) =>
              g(
                162 + i * 17,
                98,
                fill(
                  [
                    [-8, 0],
                    [0, -27 + i * 3],
                    [7, 0],
                  ],
                  honey
                ) +
                  fill(
                    [
                      [-4, 0],
                      [0, -14],
                      [4, 0],
                    ],
                    rust
                  )
              )
            ) +
            label(179, 134, '窑内升温', brick, 13)
          : vec(137, 84, 222, 84, '高温烧制', 179, 68, brick)) +
        label(80, 134, '瓷坯', ink) +
        label(278, 134, '白瓷', ink) +
        (solved ? tag(177, 20, v ? '出现新的晶相和玻璃相' : '主要原料为瓷土等', teal) : '') +
        note(
          solved
            ? v
              ? '判断化学变化要看有没有生成新物质'
              : '传统陶瓷属于无机非金属材料'
            : v
              ? '比较温度、含水量与物质组成的变化'
              : '图案用来区分烧制前后，不作为判断依据',
          solved,
          168
        ),
      181
    )
  )
  register('C05-4', 'C2022-广东-12', (v, solved) => {
    if (v)
      return ledger(
        'SiO₂ + 2C → Si + 2CO',
        ['Si', 'C'],
        [
          ['反应前', ['+4'], ['0']],
          ['反应后', ['0'], ['+2']],
          ['变化', ['降低'], ['升高']],
        ],
        '碳的化合价升高，碳失去电子，作还原剂',
        solved
      )
    return picture(
      rep(3, (i) =>
        g(
          24,
          55 + i * 22,
          panel(0, 0, 122, 12, 'azure') + r(1, 4, 121, 4, ice) + l(6, 6, 105, 6, brick, 1.6),
          i * 6 - 7
        )
      ) +
        panel(225, 43, 86, 79, 'jade') +
        panel(242, 57, 51, 48, 'slate') +
        rep(6, (i) => r(231 + 12 * i, 36, 4, 12, honey) + r(231 + 12 * i, 117, 4, 12, honey)) +
        label(83, 147, '普通石英光纤', ink) +
        label(269, 147, '芯片硅基底', ink) +
        label(83, 25, solved ? 'SiO₂' : '含硅', blue) +
        label(269, 25, solved ? 'Si' : '含硅', teal) +
        note(
          solved ? '石英主要是二氧化硅，芯片基底使用高纯硅' : '都含硅元素，主要材料是否相同？',
          solved,
          177
        ),
      190
    )
  })
  register('C05-4', 'C2023-湖北-3', (v, solved) =>
    processLine(
      v
        ? [
            ['首轮进料', '10 mol'],
            ['二轮进料', ['4 mol']],
            ['剩余原料', ['1.6 mol']],
          ]
        : [
            ['原料中的硅', ['56 kg']],
            ['粗硅中的硅', ['50.4 kg']],
            ['回收的硅', ['40.32 kg']],
          ],
      v ? ['余 40%', '余 40%'] : ['90%', '80%'],
      solved,
      solved
        ? v
          ? '由两轮剩余原料倒推进入产品的硅，10 − 1.6 = 8.4'
          : '每一步都只追踪硅元素的质量，粗硅中还有杂质'
        : v
          ? '每轮把上轮未反应的中间体全部投入'
          : '先由二氧化硅质量求原料中的硅元素质量',
      v ? '中间体每个分子含一个硅原子' : '石英砂 150 kg，含 SiO₂ 80%',
      solved ? (v ? '每轮有 60% 进入产品' : '150 × 80% × 28/60 = 56') : ''
    )
  )

  register('C06-1', 'C2024-广东-2', (v, solved) => {
    if (v) {
      if (!solved)
        return processLine(
          [
            ['反应物', 'CH₄、O₂'],
            ['中间假想态', '自由原子'],
            ['生成物', 'CO₂、H₂O'],
          ],
          ['断键', '成键'],
          false,
          '总体放热，比较两步的能量大小',
          '将气态物质的反应分为两步来看'
        )
      return picture(
        arrow(41, 168, 41, 29, ink) +
          t(42, 20, '能量', ink, 13) +
          l(67, 105, 150, 105, blue, 2.8) +
          l(194, 145, 309, 145, brick, 2.8) +
          l(67, 37, 309, 37, ink, 2.4) +
          label(190, 25, '气态原子', edge) +
          vec(116, 103, 116, 39, '断键吸热', 104, 76, teal) +
          vec(256, 40, 256, 143, '成键放热', 243, 85, brick) +
          label(110, 128, '反应物', blue) +
          label(249, 166, '生成物', brick) +
          note('生成物总能量更低，成键放出的能量更多', true, 194),
        207
      )
    }
    const gas = [
      [23, 22],
      [106, 23],
      [53, 52],
      [23, 83],
      [108, 87],
    ]
    const liquid = [
      [52, 65],
      [86, 65],
      [35, 93],
      [69, 93],
      [103, 93],
    ]
    return picture(
      [gas, liquid]
        .map((pts, i) => {
          const x = 24 + i * 180
          return (
            label(x + 66, 23, i ? '液态甲烷' : '气态甲烷', ink) +
            panel(x, 38, 132, 112, 'slate') +
            r(x + 3, 41, 126, 106, white) +
            (i && solved ? r(x + 3, 85, 126, 62, ice) + l(x + 3, 85, x + 129, 85, teal) : '') +
            (solved
              ? pts.map(([u, z]) => ball(x + u, 38 + z, 11, 'azure')).join('')
              : label(x + 65, 98, 'CH₄', ink, 17))
          )
        })
        .join('') +
        arrow(159, 95, 201, 95, blue) +
        label(179, 78, '冷却', blue, 13) +
        note(
          solved ? '每个球表示一个甲烷分子，分子靠近，组成不变' : '两边是同一份甲烷，比较液化前后',
          solved,
          179
        ),
      192
    )
  })
  register('C06-1', 'C2022-浙江（6月）-18', (v, solved) => {
    if (!solved)
      return picture(
        tag(180, 20, '气态物质的相对能量', edge) +
          (v
            ? unitCard(90, 53, 142, 'OH 自由基', '39 kJ/mol') +
              unitCard(268, 53, 143, 'H₂O₂', '−136 kJ/mol', brick, warm)
            : unitCard(91, 53, 143, 'H₂', '0 kJ/mol') +
              unitCard(268, 53, 143, 'H 原子', '218 kJ/mol', brick, warm)) +
          label(180, 134, v ? '2 mol OH → 1 mol H₂O₂' : '0.50 mol H₂ → 气态 H 原子', ink) +
          note('先按反应中各物质的量折算能量，再比较初末两态', false, 168),
        181
      )
    return picture(
      arrow(48, 168, 48, 26, ink) +
        t(45, 18, '能量/kJ', ink, 13) +
        l(75, 39, 314, 39, brick, 2.5) +
        l(75, 149, 314, 149, blue, 2.5) +
        t(41, 44, v ? '78' : '218', ink, 13, 'end') +
        t(41, 154, v ? '−136' : '0', ink, 13, 'end') +
        (v ? dash(49, 79, 314, 79) + t(38, 84, '0', edge) : '') +
        label(194, 27, v ? '2 mol OH' : '1 mol H', brick) +
        label(194, 170, v ? '1 mol H₂O₂' : '0.50 mol H₂', blue) +
        arrow(114, v ? 39 : 149, 114, v ? 149 : 39, teal, 2.5) +
        label(202, 110, v ? '放出 214 kJ' : '吸收 218 kJ', teal) +
        note(v ? '有 2 mol 自由基，能量需按物质的量乘二' : '每个氢分子拆成两个氢原子', true, 198),
      211
    )
  })
  register('C06-3', 'C2026-甘肃-5', (v, solved) => {
    if (v)
      return picture(
        tag(180, 24, '每秒内两个方向各自发生的变化', edge) +
          label(62, 88, 'N₂ + 3H₂', ink, 16) +
          label(302, 88, '2NH₃', ink, 16) +
          vec(110, 67, 256, 67, '消耗 H₂ 0.30 mol', 182, 55, teal) +
          vec(256, 101, 110, 101, '消耗 NH₃ 0.20 mol', 182, 124, brick) +
          (solved ? label(182, 152, '正向生成 NH₃ 0.20 mol', teal) : '') +
          note(
            solved ? '换成同一种物质，氨的生成量和消耗量恰好相等' : '正反应与逆反应分别以不同的物质计量',
            solved,
            183
          ),
        196
      )
    return picture(
      tag(181, 22, 'N₂ + 3H₂ ⇌ 2NH₃', edge, 15) +
        label(78, 73, 'H₂ 净消耗', ink, 14) +
        label(78, 127, 'NH₃ 净生成', ink, 14) +
        rep(3, (i) => panel(145 + 58 * i, 50, 54, 30, 'azure')) +
        rep(2, (i) => panel(145 + 58 * i, 104, 54, 30, 'jade')) +
        note(
          solved ? '净变化速率都大于零，反应尚未达到平衡' : '方格表示相同的速率单位，只比较大小',
          solved,
          165
        ),
      178
    )
  })
  register('C06-3', 'C2026-河南-13', (v, solved) => {
    if (v)
      return picture(
        tag(181, 23, '同一段时间内的浓度变化', edge) +
          ['A', 'B', 'C']
            .map((s, i) => {
              const x = 52 + 128 * i
              return (
                ball(x, 89, 19, ['azure', 'slate', 'jade'][i]) +
                label(x, 94, s, ink, 16) +
                label(x, 140, ['−0.12', solved ? '−0.08' : '？', '+0.20'][i], ink) +
                (i < 2
                  ? solved
                    ? vec(x + 21, 89, x + 107, 89, i ? '0.20' : '0.12', x + 66, 69, teal)
                    : arrow(x + 21, 89, x + 107, 89, teal)
                  : '')
              )
            })
            .join('') +
          note(
            solved
              ? '用生成量减去消耗量，得到 B 的净变化，单位 mol/L'
              : '数值单位为 mol/L，只考虑箭头所示两步',
            solved,
            175
          ),
        188
      )
    const Y = (t) => 141 - 95 * t * Math.exp(1 - t)
    const X = (t) => 53 + t * 59
    return picture(
      axis(53, 141, 315, 25, 't', 'c(B)') +
        curve((t) => [X(t), Y(t)], 0, 4, teal, 2.7) +
        dot(X(1), Y(1), 4, brick) +
        label(112, 30, '最高点', ink, 13) +
        tag(244, 37, 'A → B → C', edge) +
        (solved ? dash(63, Y(1), 174, Y(1), brick) + label(224, 66, '切线斜率为 0', brick, 13) : '') +
        note(
          solved ? 'B 的净变化速率为零，生成和消耗仍在继续' : '只示意浓度先升后降的趋势，无具体数值',
          solved,
          173
        ),
      186
    )
  })

  const carbonyl = (x, y, d = 1, c = ink) => {
    const u = y - 42 * d
    return bond(x, y, x, u, 2, c, 5) + species(x, y, 'C', c, 16) + species(x, u, 'O', c, 16)
  }
  const hydroChain = (x, y, n, s = 27, k = 13, endDouble = false, c = edge) => {
    const points = Array.from({ length: n }, (_, i) => [x + s * i, y + (i % 2 ? 1 : -1) * k])
    return poly(points, c, 2.4) + (endDouble ? l(x + 2, y - k + 7, x + s - 2, y + k + 7, brick, 2) : '')
  }
  register('C07-1', 'C2023-北京-3', (v, solved) => {
    if (v)
      return picture(
        [0, 1]
          .map((i) => {
            const x = 91 + 177 * i
            return (
              label(x, 29, i ? '乙烯' : '乙烷', ink) +
              (solved
                ? bond(x - 36, 84, x + 36, 84, i ? 2 : 1, i ? brick : edge, 6, 2.3) +
                  species(x - 40, 84, i ? 'H₂C' : 'H₃C', ink, 16) +
                  species(x + 40, 84, i ? 'CH₂' : 'CH₃', ink, 16)
                : tag(x, 87, i ? 'C₂H₄' : 'C₂H₆', ink, 16)) +
              (solved ? label(x, 135, i ? '碳碳双键' : '碳碳单键', i ? brick : edge) : '')
            )
          })
          .join('') +
          note(solved ? '乙烯的碳碳双键可与溴发生加成反应' : '常温避光，比较两种烃的碳碳键', solved, 172),
        185
      )
    return picture(
      hydroChain(34, 47, 10, 32, 12) +
        label(180, 20, '长链烃', ink) +
        (solved
          ? markCut(210, 47) + hydroChain(26, 119, 6, 27, 11) + hydroChain(224, 119, 4, 31, 11, true, brick)
          : label(180, 85, '受热，催化剂', edge)) +
        label(95, 157, '较小的烷烃', edge) +
        label(271, 157, '烯烃', brick) +
        note(
          solved ? '以一条含十个碳的链为例，断成含六个和四个碳的烃' : '碳骨架示例，折点和端点各代表一个碳',
          solved,
          189
        ),
      202
    )
  })
  register('C07-1', 'C2026-四川-2', (v, solved) => {
    if (v)
      return picture(
        label(177, 23, '0.50 mol 丙烷', ink) +
          unitCard(74, 55, 117, '丙烷', 'CH₃CH₂CH₃') +
          vec(137, 81, 211, 81, '60%', 175, 65, edge) +
          unitCard(276, 55, 119, '丙烯', 'CH₃CH＝CH₂', brick, warm) +
          (solved ? label(277, 140, '0.30 mol', brick) : '') +
          note(
            solved ? '一个丙烯分子含一个碳碳双键，可加成一个溴分子' : '只计算发生转化的丙烷所生成的丙烯',
            solved,
            174
          ),
        187
      )
    return picture(
      tag(180, 20, '22 g 丙烷，摩尔质量 44 g/mol', edge) +
        rep(3, (i) => {
          const x = 98 + 82 * i
          return (
            (i < 2 ? bond(x, 95, x + 82, 95, 1, solved ? brick : ink, 4, 2.3) : '') +
            [90, -90, ...(i === 0 ? [180] : i === 2 ? [0] : [])]
              .map((a) => {
                const [u, z] = xy(x, 95, 46, a)
                return l(x, 95, u, z, solved ? blue : ink, 2) + species(u, z, 'H', ink, 15)
              })
              .join('') +
            species(x, 95, 'C', ink, 16)
          )
        }) +
        note(
          solved ? '每个分子有八根碳氢单键、两根碳碳单键' : '展开氢原子，只表示原子之间的连接',
          solved,
          177
        ),
      190
    )
  })
  register('C07-2', 'C2024-山东-11', (v, solved) => {
    if (!v)
      return picture(
        tag(182, 21, '乙醇转化为乙酸', ink) +
          label(69, 102, 'CH₃CH₂OH', ink, 16) +
          vec(128, 96, 190, 96, 'O₂', 160, 77, teal) +
          bond(224, 96, 313, 96) +
          species(220, 96, 'CH₃', ink, 15) +
          carbonyl(267, 96, 1, solved ? brick : ink) +
          species(315, 96, 'OH', ink, 16) +
          (solved ? label(178, 140, '碳原子数不变，含氧数增加，含氢数减少', teal, 13) : '') +
          note(solved ? '有机物得到氧或失去氢，属于氧化反应' : '只画有机物的变化，另有水生成', solved, 176),
        189
      )
    return picture(
      solved
        ? bond(68, 99, 259, 99) +
            species(67, 99, 'CH₃', blue, 16) +
            carbonyl(130, 99, 1, blue) +
            species(193, 99, 'O', teal, 16) +
            species(268, 99, 'CH₂CH₃', teal, 16) +
            label(95, 147, '乙酸部分', blue) +
            label(231, 147, '乙醇部分', teal) +
            tag(180, 21, '乙酸乙酯', edge)
        : bond(34, 99, 135, 99) +
            species(33, 99, 'CH₃', ink, 16) +
            carbonyl(85, 99) +
            species(137, 99, 'OH', ink, 16) +
            t(178, 104, '+', edge, 20) +
            bond(225, 99, 294, 99) +
            species(222, 99, 'HO', ink, 16) +
            species(296, 99, 'CH₂CH₃', ink, 16) +
            label(84, 141, '乙酸', edge) +
            label(253, 141, '乙醇', edge) +
            tag(180, 20, '酯和水如何形成？', ink),
      181
    )
  })
  function layerCup(x, y, a, b) {
    return (
      cup(x, y, r(2, 18, 115, 25, warm) + l(2, 43, 117, 43, gray, 1.3), 'water', 119, 103, 0.59) +
      label(x, y - 68, a, brick, 13) +
      label(x, y - 26, b, blue, 13)
    )
  }
  register('C07-2', 'C2025-四川-5', (v, solved) => {
    return picture(
      label(84, 26, '粗乙酸乙酯', ink) +
        cup(83, 141, '', warm, 117, 95, 0.8) +
        label(83, 91, '酯、乙酸', ink, 13) +
        label(83, 118, '乙醇', ink, 13) +
        vec(147, 99, 213, 99, v ? '热碱' : '洗涤', 180, 86, edge) +
        (v
          ? solved
            ? cup(279, 141, '', 'water', 115, 95, 0.78) +
              label(278, 95, '乙酸钠', ink) +
              label(278, 118, '乙醇', ink)
            : unitCard(276, 70, 115, '处理后', '酯明显减少', brick, warm)
          : layerCup(279, 141, solved ? '富含酯' : '有机层', solved ? '盐、乙醇等' : '水层')) +
        label(278, 26, v ? '热 NaOH 溶液' : '饱和 Na₂CO₃ 溶液', ink, 13) +
        note(
          solved
            ? v
              ? '酯在热碱溶液中发生水解，目标产物会受损失'
              : '乙酸被中和，乙醇易溶于水，酯在盐溶液中难溶'
            : '只比较处理前后主要成分，体积不按比例',
          solved,
          175
        ),
      188
    )
  })
  function textile(x, y, w = 69) {
    const n = Math.floor(w / 8)
    return (
      panel(x - w / 2, y - 27, w, 54, 'sand') +
      rep(n, (i) => r(x - w / 2 + 3 + 8 * i, y - 23, 4, 46, peach)) +
      rep(6, (j) => rep(n, (i) => r(x - w / 2 + 2 + 8 * i, y - 23 + j * 8, 7, 4, (i + j) % 2 ? sun : ivory)))
    )
  }
  register('C07-3', 'C2024-广东-1', (v, solved) => {
    if (v)
      return picture(
        textile(75, 77, 88) +
          vec(131, 79, 212, 79, '完全水解', 171, 60, edge) +
          unitCard(282, 53, 130, '唯一产物', '葡萄糖') +
          label(75, 135, solved ? '纯棉' : '天然纤维布', ink) +
          (solved ? label(274, 135, '源于纤维素', teal) : '') +
          note(
            solved ? '丝、毛含蛋白质，完全水解主要得到氨基酸' : '比较三种天然纤维完全水解后的产物种类',
            solved,
            174
          ),
        187
      )
    return picture(
      textile(61, 76) +
        p('M278 36H308V52Q340 94 309 109H277Q244 94 278 52Z', blue, 2, ivory) +
        l(270, 71, 316, 71, blue, 3) +
        l(267, 91, 319, 91, blue, 2) +
        panel(145, 52, 69, 51, 'jade') +
        panel(141, 48, 77, 9, 'jade') +
        rep(2, (i) => panel(149 + i * 47, 100, 12, 13, 'jade')) +
        ['天然蚕丝', '青铜器', '白瓷瓶']
          .map(
            (s, i) =>
              label(62 + i * 116, 140, s, ink) +
              (solved ? label(62 + i * 116, 25, ['蛋白质', '合金', '陶瓷'][i], teal) : '')
          )
          .join('') +
        note('按主要材料分类，判断其基本组成', solved, 174),
      187
    )
  })
  register('C07-3', 'C2025-北京-3', (v, solved) => {
    if (v)
      return picture(
        tag(179, 20, '油脂分子中的两处结构', ink) +
          bond(34, 92, 155, 92) +
          species(39, 92, 'R', edge, 15) +
          carbonyl(77, 92) +
          species(118, 92, 'O', ink, 16) +
          species(155, 92, 'R′', edge, 15) +
          label(97, 137, '酯基', teal) +
          bond(202, 92, 240, 92) +
          bond(291, 92, 328, 92) +
          bond(242, 92, 292, 92, solved ? 1 : 2, brick, 5) +
          species(244, 92, solved ? 'CH₂' : 'CH', brick, 15) +
          species(292, 92, solved ? 'CH₂' : 'CH', brick, 15) +
          label(268, 137, solved ? '加氢后' : '不饱和链段', brick) +
          note(
            solved ? '碳碳双键变为单键，酯基保留，油脂还可水解' : '这里只让链上的碳碳双键参与加氢反应',
            solved,
            173
          ),
        186
      )
    return picture(
      unitCard(77, 56, 110, '蔗糖', 'C₁₂H₂₂O₁₁') +
        arrow(139, 78, 219, 47, teal) +
        arrow(139, 85, 219, 120, teal) +
        label(176, 91, '水解', edge, 13) +
        unitCard(281, 18, 119, '葡萄糖', 'C₆H₁₂O₆') +
        unitCard(281, 96, 119, '果糖', 'C₆H₁₂O₆', brick, warm) +
        note(solved ? '分子式相同，原子连接不同，互为同分异构体' : '两种产物的原子连接方式不同', solved, 179),
      192
    )
  })

  function funnel(x, y, k = 1) {
    return g(
      x,
      y,
      p('M-44 0H44L5 46V82L-5 89V46Z', glass, 1.9, white) +
        p('M-34 4L0 41L34 4', gray, 1.8, '#fbf4db') +
        p('M-17 22H17L0 39Z', edge, 1, '#bb865b') +
        l(-1, 54, -1, 84, sea, 1.8) +
        droplet(-1, 102),
      0,
      k
    )
  }
  register('C08-1', 'C2023-河北-1', (v, solved) => {
    return picture(
      cup(68, 138, v ? '' : sediment(3, 86, 105, 21, '#98603b'), 'water', 112, 88, 0.72) +
        label(68, 32, v ? '食盐溶液' : '粗盐加水后', edge) +
        label(68, 98, 'NaCl 溶液', ink, 13) +
        arrow(135, 92, 186, 92, edge) +
        (v
          ? solved
            ? p('M203 92Q259 166 318 92Z', glass, 2, white) +
              p('M216 102Q260 146 306 102Z', sea, 1.3, ice) +
              rep(7, (i) => chip(233 + 8 * i, 111 + (i % 2) * 4, 8, 7, white)) +
              rep(3, (i) => pointer(235 + 26 * i, 86, 32, -90, blue)) +
              label(261, 31, '水分蒸发', blue)
            : unitCard(262, 67, 131, '目标', '回收食盐晶体')
          : solved
            ? cup(284, 164, '', 'water', 84, 82, 0.43) +
              funnel(247, 19, 0.91) +
              label(320, 53, '泥沙', brick, 13) +
              label(285, 151, '滤液', ink, 13)
            : unitCard(261, 67, 131, '目标', '除去泥沙')) +
        note(
          solved
            ? v
              ? '水分减少，达到饱和后氯化钠可结晶析出'
              : '滤纸截留不溶性固体，食盐随水进入滤液'
            : v
              ? '滤液中只有食盐和水'
              : '粗盐的杂质只有不溶性泥沙',
          solved,
          186
        ),
      199
    )
  })
  register('C08-1', 'C2025-浙江（1月）-10', (v, solved) => {
    if (v)
      return picture(
        cup(81, 142, sediment(4, 103, 119, 17, white), 'water', 128, 105, 0.74) +
          label(79, 94, '上层溶液', ink) +
          label(79, 158, '沉淀', edge) +
          label(251, 72, 'NaOH、Na₂CO₃', ink) +
          label(252, 133, 'CaCO₃、Mg(OH)₂', ink, 13) +
          dash(145, 81, 231, 81, teal) +
          dash(145, 141, 225, 141, teal) +
          tag(178, 20, solved ? '先分离沉淀，再处理滤液' : '何时加入稀盐酸？', edge) +
          note(
            solved ? '若先加盐酸，已除去的钙、镁可能回到溶液中' : '上层和下层分别有哪些物质会和盐酸反应？',
            solved,
            184
          ),
        197
      )
    return picture(
      unitCard(83, 49, 119, '加入 BaCl₂', '略过量', edge, ice) +
        unitCard(279, 49, 119, '加入 Na₂CO₃', '略过量', edge, ice) +
        arrow(148, 73, 213, 73, teal) +
        label(82, 130, solved ? '除去 SO₄²⁻' : '溶液中还有 Ba²⁺', edge, 13) +
        label(277, 130, solved ? '除去 Ca²⁺、Ba²⁺' : '除去哪些离子？', teal, 13) +
        note(solved ? '过量氯化钡引入的钡离子要由碳酸根沉淀' : '只比较这两种试剂的相对顺序', solved, 164),
      177
    )
  })
  register('C08-2', 'C2026-陕晋青宁-1', (v, solved) => {
    if (v)
      return picture(
        label(182, 27, '卤水中原有 120 kg 氯化钠', edge) +
          r(40, 54, 280, 27, line) +
          (solved
            ? r(40, 54, 210, 27, teal) +
              r(250, 54, 70, 27, blue) +
              t(144, 74, '回收 75%', ivory) +
              t(286, 74, '25%', white)
            : '') +
          chip(38, 99, 106, 34, '#b5d1d2', 3) +
          sediment(44, 129, 94, 23, white) +
          cup(268, 129, '', 'water', 92, 36, 0.68) +
          label(88, 149, '结晶 90 kg', ink) +
          label(270, 149, solved ? '母液剩 30 kg' : '留在母液中', ink, 13) +
          note('图中质量只计氯化钠', solved, 179),
        192
      )
    return ledger(
      '判断工业过程的主要变化',
      ['原料', '目标', '有新物质'],
      [
        ['晒盐', '卤水', '食盐', ['否']],
        ['分馏', '原油', '汽油馏分', ['否']],
        ['制甲醇', '煤', '甲醇', ['是']],
      ],
      '前两种主要分离原有物质，甲醇需要经过化学反应生成',
      solved
    )
  })
  register('C08-2', 'C2022-浙江（6月）-27', (v, solved) => {
    if (!v)
      return picture(
        unitCard(77, 19, 129, '碳酸钙分解', '100 mol') +
          unitCard(77, 101, 129, '碳完全燃烧', '30 mol', brick, warm) +
          arrow(144, 45, 227, 76, teal) +
          arrow(144, 124, 227, 94, teal) +
          unitCard(289, 59, 114, '窑气中 CO₂', solved ? '130 mol' : '？') +
          label(288, 145, '回收 40%', edge) +
          note(solved ? '两个来源的二氧化碳先相加，再乘回收率' : '原料和燃料都可产生二氧化碳', solved, 182),
        195
      )
    return picture(
      label(182, 30, '燃料放热 30 kJ/g', ink) +
        r(34, 57, 175.2, 33, teal) +
        r(209.2, 57, 116.8, 33, line) +
        t(121, 79, '用于分解 60%', white) +
        t(265, 79, '其余 40%', edge) +
        label(121, 125, solved ? '18 kJ/g' : '有效热量？', teal) +
        label(265, 126, solved ? '12 kJ/g' : '其他损耗', edge) +
        note('用于石灰石分解的热量共需 3600 kJ', solved, 161),
      174
    )
  })
  function reagent(x, y, title, palette = 'slate') {
    return (
      panel(x - 18, y - 99, 36, 17, palette) +
      panel(x - 34, y - 86, 68, 85, palette) +
      chip(x - 30, y - 62, 60, 40, ivory, 3) +
      t(x, y - 37, title, ink, 13.5)
    )
  }
  register('C08-3', 'C2025-河北-2', (v, solved) => {
    if (v)
      return picture(
        (solved ? reagent(87, 141, '乙醇', 'sand') : unitCard(82, 57, 121, '乙醇', 'C₂H₅OH')) +
          label(251, 57, '易挥发', ink, 15) +
          label(251, 116, '易燃', brick, 15) +
          (solved ? label(251, 82, '密封', teal) + label(251, 142, '远离火源和热源', teal) : '') +
          note(solved ? '保存条件要同时考虑挥发和燃烧风险' : '结合两条性质判断试剂怎么保存', solved, 174),
        187
      )
    return picture(
      reagent(93, 141, '酸性废液', 'slate') +
        reagent(264, 141, '碱性废液', 'slate') +
        label(180, 25, '可能含有金属离子', brick) +
        note(
          solved ? '分类标明成分与危险性，交给指定人员处理' : '两类废液已分别收集，判断后续处理方式',
          solved,
          173
        ),
      186
    )
  })
  register('C08-3', 'C2025-北京-10', (v, solved) => {
    if (!v)
      return picture(
        tag(180, 24, '生成 1 mol 乙酸乙烯酯', ink) +
          unitCard(88, 57, 126, '目标产物', '86 g') +
          unitCard(271, 57, 126, '副产物水', '18 g', edge, ice) +
          (solved
            ? r(36, 136, (288 * 86) / 104, 18, teal) +
              r(36 + (288 * 86) / 104, 136, (288 * 18) / 104, 18, line)
            : '') +
          note(
            solved ? '目标物质量为 86 g，全部产物质量为 104 g' : '只有两种产物，二者物质的量相等',
            solved,
            179
          ),
        192
      )
    return picture(
      unitCard(80, 44, 128, '乙炔和乙酸', '1 ∶ 1') +
        unitCard(286, 44, 116, '唯一产物', '乙酸乙烯酯') +
        arrow(149, 70, 223, 70, teal) +
        label(186, 54, '加成', ink, 13) +
        label(179, 134, '实际分离收率 90%', edge) +
        note(solved ? '产物只有一种，理论原子利用率为 100%' : '反应本身和实际分离是两个环节', solved, 169),
      182
    )
  })

  register('C09-1', 'C2024-安徽-10', (v, solved) => {
    if (!v && !solved)
      return processLine(
        [
          ['起点', 'X'],
          ['中间态', 'Y'],
          ['终点', 'Z'],
        ],
        ['放热', '放热'],
        false,
        '把前后两步的焓变分别记在箭头上',
        '相同计量关系下比较三态的焓'
      )
    const Ys = v ? [38, 148, 115] : [38, 85, 142],
      names = ['X', 'Y', 'Z']
    return picture(
      arrow(39, 160, 39, 25, ink) +
        t(34, 17, '焓', ink) +
        Ys.map((y, i) => {
          const x = 74 + i * 97
          return (
            l(x, y, x + 60, y, edge, 2.7) +
            label(x + 30, y - 12, v ? [70, 20, 35][i] + '' : names[i], ink) +
            (i < 2 ? arrow(x + 60, y, x + 97, Ys[i + 1], Ys[i + 1] > y ? brick : blue) : '')
          )
        }).join('') +
        (solved && v ? dim(326, 38, 326, 115, teal) + label(282, 77, '减小 35', teal) : '') +
        note(
          v
            ? solved
              ? '总焓变只看终点减起点，单位为 kJ/mol'
              : '相对焓单位为 kJ/mol，沿箭头依次变化'
            : '两步都放热，每一步终态的焓都更低',
          solved,
          183
        ),
      196
    )
  })
  function chemPath(yValues, c = teal) {
    return yValues
      .slice(0, -1)
      .map((y, i) => {
        const x = 57 + 62 * i,
          z = yValues[i + 1]
        return p(
          'M' + x + ' ' + y + 'C' + (x + 26) + ' ' + y + ' ' + (x + 36) + ' ' + z + ' ' + (x + 62) + ' ' + z,
          c,
          2.6
        )
      })
      .join('')
  }
  register('C09-1', 'C2023-广东-15', (v, solved) => {
    if (v && !solved)
      return picture(
        tag(181, 21, '同一温度和反应物态', edge) +
          unitCard(91, 48, 143, '路径甲', '原催化剂', blue, ice) +
          unitCard(267, 48, 144, '路径乙', '新催化剂') +
          label(178, 131, '路径乙的两步正向活化能都较低', ink, 13) +
          note('能由此确定哪一个能量差？', false, 164),
        177
      )
    if (v)
      return picture(
        axis(38, 165, 325, 23, '', '') +
          t(38, 16, '能量', ink) +
          chemPath([116, 27, 132, 44, 149], blue) +
          chemPath([116, 63, 122, 79, 149], teal) +
          label(74, 140, '反应物', edge, 13) +
          label(320, 115, '生成物', edge, 13) +
          label(177, 22, '甲', blue) +
          label(178, 76, '乙', teal) +
          note('示意两条可行路径，起点和终点相同，总焓变相同', true, 192),
        205
      )
    const levels = [0, 60, -20, 50, -40]
    const Y = (e) => 110 - 1.24 * e
    return picture(
      axis(38, 190, 331, 29, '', '') +
        t(57, 19, 'E/(kJ/mol)', ink, 13) +
        chemPath(levels.map(Y)) +
        levels
          .map((n, i) => label(57 + 62 * i, Y(n) + (i % 2 ? -10 : 20), String(n).replace('-', '−'), edge, 14))
          .join('') +
        (solved
          ? dash(179, Y(-20), 293, Y(-20), brick) +
            dash(243, Y(50), 293, Y(50), brick) +
            dim(289, Y(50), 289, Y(-20), brick) +
            label(313, 96, '70', brick)
          : label(181, 99, '中间产物', edge, 13)) +
        note(
          solved
            ? '第二步要从中间产物出发，取第二个峰高减谷底能量'
            : '从左向右表示反应过程，两座峰表示两个过渡态',
          solved,
          214
        ),
      227
    )
  })
  register('C09-2', 'C2023-海南-7', (v, solved) => {
    if (v)
      return picture(
        label(66, 58, 'H₂ 和 O₂', ink) +
          label(292, 58, '1 mol 水', ink) +
          vec(113, 53, 242, 53, '放热 285.8 kJ', 176, 39, brick) +
          label(66, 125, 'H₂ 和 O₂', ink) +
          label(292, 125, '2 mol 水', ink) +
          vec(242, 120, 113, 120, solved ? '吸热 571.6 kJ' : '焓变？', 177, 105, blue) +
          note(
            solved ? '反向时焓变变号，计量数加倍时焓变也加倍' : '两式中水均为液态，气体按相应比例反应',
            solved,
            165
          ),
        178
      )
    return picture(
      label(74, 29, '1 mol 氢气', edge) +
        label(269, 29, '1 mol 水', edge) +
        unitCard(71, 62, 110, '完全燃烧', '同温同压') +
        unitCard(276, 54, 121, '液态', '放热 285.8 kJ', brick, warm) +
        arrow(128, 83, 211, 79, brick) +
        arrow(128, 102, 220, 133, blue) +
        label(271, 141, '气态', blue) +
        (solved ? pointer(328, 108, 29, 90, teal) + label(293, 116, '汽化吸热', teal, 13) : '') +
        note(
          solved ? '液态水变成水蒸气需吸热，生成水蒸气时放热较少' : '将两种产物的物态分开标记',
          solved,
          176
        ),
      189
    )
  })
  register('C09-2', 'C2025-浙江（6月）-11', (v, solved) => {
    const labels = v
      ? [
          ['Na₂O', '式一左侧', '目标左侧', solved ? '正用 2 次' : '？'],
          ['H₂SO₄', '式二右侧', '目标左侧', solved ? '反用 2 次' : '？'],
        ]
      : [
          ['Na₂O', '式二左侧', '目标左侧', solved ? '正用' : '？'],
          ['NaOH', '式一左侧', '目标右侧', solved ? '反用' : '？'],
        ]
    return picture(
      tag(180, 24, '挑出各自只在一个已知反应中出现的物质', ink, 13) +
        labels
          .map(([s, a, b, c], i) => {
            const y = 55 + 53 * i
            return (
              chip(11, y, 338, 36, i ? ice : fog, 3) +
              t(54, y + 22, s, ink, 13.5) +
              t(132, y + 22, a, edge, 13) +
              t(216, y + 22, b, edge, 13) +
              t(302, y + 22, c, solved ? teal : brick, 13)
            )
          })
          .join('') +
        note(
          solved
            ? v
              ? '反应一减反应二，再将差乘以二'
              : '反应二减反应一，保留净消耗的一份水'
            : '只追踪位置，反应物、生成物状态均按题设',
          solved,
          172
        ),
      185
    )
  })
  register('C09-2', 'C2022-重庆-13', (v, solved) =>
    picture(
      label(64, 42, v ? 'M₂Y 固体' : 'MX 固体', ink) +
        label(271, 42, '气态离子', edge) +
        label(270, 146, '水合离子', ink) +
        vec(108, 38, 222, 38, v ? (solved ? '+1605' : '？') : '+700', 166, 23, brick) +
        vec(271, 55, 271, 123, solved ? (v ? '−1600' : '−685') : '水合焓', 311, 92, teal) +
        arrow(94, 59, 218, 133, blue) +
        label(146, 119, v ? '总计 +5' : '总计 +15', blue) +
        note(
          solved
            ? v
              ? '每摩尔盐有两摩尔阳离子，水合焓要计两次'
              : '水合焓总和减去阴离子水合焓，得到阳离子水合焓'
            : '沿两条路径到达同一终态，焓变单位为 kJ/mol',
          solved,
          180
        ),
      193
    )
  )
  function calorimeter(x, y, temperature = false) {
    return g(
      x,
      y,
      panel(-58, -81, 116, 82, 'slate') +
        r(-48, -80, 96, 71, white) +
        r(-48, -65, 96, 56, ice) +
        panel(-65, -91, 130, 12, 'slate') +
        panel(13, -142, 10, 111, 'slate') +
        r(16, -138, 4, 102, white) +
        r(16, temperature ? -119 : -102, 4, temperature ? 84 : 67, brick) +
        rep(6, (i) => r(21, -136 + 7 * i, i % 2 === 0 ? 7 : 4, 1, ink)) +
        o(18, -30, 6, '#cc563d', glass, 1.5) +
        p('M-39 -21H-16V-43H-29V-112H-11', gray, 3.1)
    )
  }
  register('C09-3', 'C2025-天津-11', (v, solved) =>
    picture(
      calorimeter(96, 162, v) +
        label(234, 30, '温度计', ink, 13) +
        l(126, 31, 204, 25, edge) +
        label(245, 86, '泡沫杯', ink, 13) +
        l(156, 96, 205, 82, edge) +
        label(248, 143, '混合溶液', edge, 13) +
        l(129, 138, 213, 138, edge) +
        (v && solved
          ? label(305, 30, '吸热', brick, 13) +
            label(307, 86, '吸热', brick, 13) +
            label(312, 145, '吸热', brick, 13)
          : '') +
        note(
          solved
            ? v
              ? '漏掉杯体和温度计吸热，估算的放热量会偏小'
              : '反应应快速完成，减少体系与外界的热交换'
            : '量热计示意，仪器没有标出具体读数',
          solved,
          189
        ),
      202
    )
  )
  register('C09-3', 'C2023-广东-17', (v, solved) => {
    if (v)
      return picture(
        tag(180, 22, '每格代表 0.005 mol', ink) +
          [0, 1]
            .map((i) => {
              const y = 57 + 59 * i
              return (
                label(49, y + 22, i ? 'OH⁻' : 'H⁺', ink, 15) +
                rep(i ? 5 : 4, (j) => panel(90 + j * 49, y, 43, 32, i ? 'jade' : 'azure')) +
                (solved && i ? label(306, 164, '多余', brick, 13) : '')
              )
            })
            .join('') +
          (solved ? rep(4, (i) => arrow(111 + 49 * i, 89, 111 + 49 * i, 116, edge, 1.5, 6)) : '') +
          note(
            solved ? '生成水 0.020 mol，再将放热量折算为每摩尔的焓变' : '中和反应共放热 1.14 kJ',
            solved,
            192
          ),
        205
      )
    return picture(
      calorimeter(92, 162, true) +
        unitCard(257, 24, 152, '混合液总质量', '100 g') +
        unitCard(257, 94, 152, '温度升高', '3.0 ℃', blue, ice) +
        note(
          solved ? '100 × 4.2 × 3.0 = 1260，单位为焦耳' : '只计算溶液吸收的热量，忽略其他热效应',
          solved,
          189
        ),
      202
    )
  })

  register('C10-1', 'C2024-甘肃-4', (v, solved) => {
    if (v && !solved)
      return ledger(
        '两组对照，温度相同',
        ['碳酸钙颗粒', '盐酸浓度', '盐酸体积'],
        [
          ['甲', ['粉末'], ['相同'], ['相同']],
          ['乙', ['块状'], ['相同'], ['相同']],
          ['比较', '颗粒大小', '？', '？'],
        ],
        '',
        false
      )
    return picture(
      [83, 274]
        .map((x, i) => {
          const sample = v
            ? i
              ? panel(25, 50, 51, 33, 'slate')
              : sediment(4, 83, 95, 20, '#a3b4b3')
            : rep(
                3,
                (j) =>
                  ball(31 + j * 22, 76, 8, 'slate') +
                  (solved ? bubbles(31 + j * 22, 63 - (j % 2) * 6, i ? 1 : 4) : '')
              )
          return (
            label(x, 25, v ? '相同盐酸' : i ? '稀释后的盐酸' : '原盐酸', edge, 13) +
            cup(x, 130, sample, 'water', 103, 85, 0.8) +
            label(x, 154, v ? (i ? '块状碳酸钙' : '碳酸钙粉末') : '相同锌粒', ink)
          )
        })
        .join('') +
        note(
          v
            ? '碳酸钙质量相同，盐酸体积、浓度与温度相同'
            : solved
              ? '盐酸浓度较低，起初产生氢气较慢'
              : '温度相同，盐酸都足量，比较反应刚开始的时刻',
          solved,
          184
        ),
      197
    )
  })
  register('C10-1', 'C2022-广东-15', (v, solved) => {
    const data = v ? ['2 min', '5 min', '0.80', '0.50'] : ['0 min', '2 min', '0', '1.20']
    return picture(
      tag(180, 23, 'X → 2Y', edge, 16) +
        unitCard(80, 54, 134, data[0], (v ? 'c(X) = ' : 'c(Y) = ') + data[2]) +
        unitCard(281, 54, 134, data[1], (v ? 'c(X) = ' : 'c(Y) = ') + data[3]) +
        arrow(151, 81, 209, 81, edge) +
        label(181, 136, solved ? (v ? 'Y 增加 0.60 mol/L' : 'X 减少 0.60 mol/L') : '浓度单位为 mol/L', ink) +
        note(
          solved
            ? v
              ? '3 min 内 Y 的平均生成速率 0.20 mol/(L·min)'
              : '2 min 内 X 的平均消耗速率 0.30 mol/(L·min)'
            : '两张记录分别是起始时刻和终止时刻的测量值',
          solved,
          171
        ),
      184
    )
  })
  register('C10-1', 'C2023-山东-14', (v, solved) =>
    picture(
      tag(178, 22, v ? '10 s 内的变化' : '从起始到观察时刻', ink) +
        label(53, 92, 'A + R', ink, 16) +
        label(180, 92, 'B', edge, 17) +
        label(308, 92, 'P + R', ink, 16) +
        vec(86, 86, 157, 86, v ? (solved ? '0.030' : '？') : '0.060', 121, 72, blue) +
        vec(201, 86, 268, 86, v ? '0.050' : '0.040', 234, 72, brick) +
        (v
          ? label(184, 134, 'c(B) 从 0.030 降至 0.010', edge)
          : arrow(322, 105, 322, 138, edge) +
            l(322, 138, 72, 138, edge, 1.8) +
            arrow(72, 138, 72, 106, edge) +
            label(198, 143, solved ? '净消耗 0.020' : '第二步再生 R', teal, 13)) +
        note(
          solved
            ? v
              ? 'B 的净减少量等于消耗量减生成量，单位 mol/L'
              : '从第一步消耗的 R 中扣去第二步再生的 R'
            : '箭头上方标出每步反应的浓度变化量，单位 mol/L',
          solved,
          177
        ),
      190
    )
  )
  const rigidGas = (x, y, w, h, col = ice) => panel(x, y, w, h, 'slate') + r(x + 4, y + 4, w - 8, h - 8, col)
  register('C10-3', 'C2022-天津-6', (v, solved) =>
    picture(
      tag(180, 23, '恒温恒容，2SO₂ + O₂ ⇌ 2SO₃', edge, 15) +
        rigidGas(26, 58, 121, 76) +
        label(87, 85, '原平衡', ink) +
        label(87, 111, 'SO₂、O₂、SO₃', edge, 13) +
        vec(151, 95, 209, 95, v ? '加 Ar' : '加 O₂', 180, 82, brick) +
        rigidGas(214, 58, 121, 76) +
        label(275, 85, '加入瞬间', ink) +
        label(
          275,
          111,
          solved ? (v ? '原分压不变' : '氧分压升高') : '分压变化？',
          solved ? teal : brick,
          13
        ) +
        note(
          solved
            ? v
              ? '总压变大，原来三种气体的分压都不变'
              : '反应商减小，平衡正向移动，平衡常数仍不变'
            : '两边温度和体积相同，比较三种反应气体的分压',
          solved,
          170
        ),
      183
    )
  )
  register('C10-3', 'C2022-海南-8', (v, solved) => {
    const w = v ? 66 : 158,
      u = v ? 182 : 83
    return picture(
      tag(180, 22, v ? 'A(g) + B(g) ⇌ C(g)' : 'C₂H₄(g) + H₂O(g) ⇌ C₂H₅OH(g)', ink) +
        rigidGas(19, 57, w, 67) +
        rigidGas(341 - u, 57, u, 67) +
        label(19 + w / 2, 96, 'V', ink) +
        label(341 - u / 2, 96, v ? '3V' : 'V/2', ink) +
        arrow(24 + w, 90, 336 - u, 90, teal) +
        label(180 + (w - u) / 2, 54, v ? '加惰性气体' : '压缩', edge, 13) +
        label(
          178,
          153,
          solved
            ? v
              ? '原气体各自的分压变为 1/3'
              : '三种气体的分压都变为两倍'
            : v
              ? '温度、总压不变，体积扩大'
              : '温度不变，体积减半',
          ink,
          13
        ) +
        note(
          solved
            ? v
              ? '分压商的分子为原来的 1/3，分母为原来的 1/9'
              : '分压商的分子变为两倍，分母变为四倍，商减半'
            : '只看体积改变的瞬间，原物质来不及转化',
          solved,
          182
        ),
      195
    )
  })
  register('C10-3', 'C2022-重庆-14', (v, solved) => {
    if (v)
      return ledger(
        '分压数值均以 kPa 代入',
        ['铵盐分解', '钠盐分解'],
        [
          ['Kₚ', '36', '4'],
          ['气体', 'NH₃、H₂O、CO₂', 'H₂O、CO₂'],
          ['共同项', ['p(H₂O) × p(CO₂)'], ['p(H₂O) × p(CO₂)']],
        ],
        '消去水蒸气与二氧化碳的分压乘积，氨分压为 9 kPa',
        solved
      )
    return picture(
      label(179, 24, '达到平衡时总压为 4 kPa', ink) +
        rigidGas(31, 46, 298, 107) +
        sediment(38, 147, 141, 19, '#a5b2af') +
        sediment(180, 147, 142, 16, white) +
        label(105, 121, 'NaHCO₃(s)', edge, 13) +
        label(252, 121, 'Na₂CO₃(s)', edge, 13) +
        label(104, 81, solved ? 'H₂O  2 kPa' : 'H₂O(g)', blue) +
        label(254, 81, solved ? 'CO₂  2 kPa' : 'CO₂(g)', teal) +
        note(
          solved ? '两气体等量产生，分别取总压的一半，相乘得平衡常数' : '初始容器抽空，只加入足量碳酸氢钠',
          solved,
          183
        ),
      196
    )
  })
  const gasBottle = (x, y, c) =>
    g(
      x,
      y,
      p('M-11 -59V-39 A41 41 0 1 0 11 -39V-59Z', glass, 2, c) +
        panel(-15, -66, 30, 10, 'slate') +
        p('M-30 -14 Q-35 3 -24 17', white, 3)
    )
  register('C10-4', 'C2023-北京-4', (v, solved) => {
    if (v) {
      return picture(
        axis(45, 143, 316, 23, 't', '') +
          label(84, 17, '生成物浓度', edge, 13) +
          dash(45, 50, 310, 50) +
          curve((t) => [45 + t, 50 + 78 * Math.exp(-t / 28)], 0, 258, teal) +
          curve((t) => [45 + t, 50 + 78 * Math.exp(-t / 58)], 0, 258, brick) +
          label(126, 38, '加催化剂', teal, 13) +
          label(148, 90, '未加催化剂', brick, 13) +
          (solved ? label(252, 39, '同一平衡', ink, 13) : '') +
          note(
            solved ? '催化剂缩短接近平衡所需的时间，平衡组成不变' : '以生成物浓度随时间上升为例示意趋势',
            solved,
            177
          ),
        190
      )
    }
    return picture(
      tag(180, 21, 'N₂O₄(g) ⇌ 2NO₂(g)', ink, 15) +
        gasBottle(82, 102, '#d5ac83') +
        gasBottle(282, 102, '#a15930') +
        vec(137, 97, 225, 97, '升温', 180, 82, brick) +
        label(81, 166, '原平衡', edge) +
        label(282, 166, '新平衡', edge) +
        note(
          solved ? 'NO₂ 浓度升高，升温促进的正反应为吸热反应' : '同一密闭烧瓶，达到新平衡后颜色更深',
          solved,
          195
        ),
      208
    )
  })
  register('C10-4', 'C2024-北京-10', (v, solved) => {
    if (v) {
      const X = (t) => 48 + 233 * t,
        Y = (t, hi) => 137 - (hi ? 63 : 108) * (1 - Math.exp(-(hi ? 9 : 2.95) * t))
      const limit = 0.169
      const end = solved ? 1 : limit
      return picture(
        axis(48, 137, 310, 24, 't', '') +
          t(63, 17, '生成量', ink, 13) +
          dash(X(limit), 45, X(limit), 137) +
          t(X(limit), 156, '10 min', ink, 13) +
          curve((t) => [X(t), Y(t, true)], 0, end, brick) +
          curve((t) => [X(t), Y(t, false)], 0, end, blue) +
          dot(X(limit), Y(limit, true), 3.5, brick) +
          dot(X(limit), Y(limit, false), 3.5, blue) +
          label(solved ? 302 : 123, solved ? 82 : 70, '高温', brick, 13) +
          label(solved ? 302 : 120, solved ? 43 : 112, '低温', blue, 13) +
          (solved ? dash(153, 29, 280, 29, blue) + dash(153, 74, 280, 74, brick) : '') +
          note(
            solved
              ? '可能的后续趋势，早期产量较高，平衡产量仍可较低'
              : '前 10 min 生成量示意，两组都还未平衡',
            solved,
            185
          ),
        198
      )
    }
    return ledger(
      '放热反应升温，正逆活化能均为正',
      ['研究量', '升温后'],
      [
        ['正反应', '速率常数', ['增大']],
        ['逆反应', '速率常数', ['增大']],
        ['平衡', '平衡常数', ['减小']],
      ],
      '正逆反应都加快，平衡向吸热的逆反应方向移动',
      solved
    )
  })

  register('C11-1', 'C2022-福建-5', (v, solved) => {
    if (v)
      return picture(
        label(181, 22, '同一份醋酸溶液，加水稀释十倍', edge) +
          conical(68, 135, 'water', 1.27) +
          arrow(127, 100, 221, 100, teal) +
          cup(276, 135, '', 'water', 107, 100, 0.81) +
          label(68, 161, '0.10 mol/L', ink) +
          label(273, 161, solved ? '0.010 mol/L' : '新平衡', ink) +
          (solved ? label(174, 60, '电离度上升', teal, 13) + label(174, 83, 'c(H⁺) 下降', brick, 13) : '') +
          note(
            solved ? '电离出的氢离子增多，但体积的增幅更大' : '比较电离比例和氢离子浓度，体积不按比例',
            solved,
            190
          ),
        203
      )
    return picture(
      tag(178, 24, 'CH₃COOH ⇌ H⁺ + CH₃COO⁻', edge, 15) +
        unitCard(95, 52, 135, '初始醋酸', '0.10 mol/L') +
        unitCard(268, 52, 143, '平衡时 H⁺', '0.0013 mol/L', blue, ice) +
        (solved
          ? brace(35, 130, 325, '初始醋酸', ink, 34) +
            r(35, 118, 290, 18, teal) +
            r(35, 118, 290 * 0.013, 18, peach)
          : '') +
        note(
          solved ? '橙色短条占整条的 1.3%，表示已电离的部分' : '忽略水的电离，氢离子由醋酸电离产生',
          solved,
          189
        ),
      202
    )
  })
  register('C11-1', 'C2023-天津-11', (v, solved) => {
    if (v)
      return picture(
        tag(179, 24, 'HA ⇌ H⁺ + A⁻', ink, 16) +
          unitCard(89, 50, 123, 'pKₐ = 3.0', solved ? 'Kₐ = 10⁻³' : 'Kₐ = ？') +
          unitCard(268, 50, 148, 'pH = 4.0', solved ? 'c(H⁺) = 10⁻⁴' : 'c(H⁺) = ？', blue, ice) +
          label(178, 133, '求 c(A⁻)/c(HA)', ink) +
          note(
            solved ? '比值等于 Kₐ 除以氢离子浓度，浓度单位为 mol/L' : '两项数据来自同一温度下的平衡溶液',
            solved,
            168
          ),
        181
      )
    return picture(
      label(177, 24, '同温、相同起始浓度', ink) +
        [90, 268]
          .map(
            (x, i) =>
              cup(x, 130, '', 'water', 117, 80, 0.75) +
              label(x, 93, i ? 'ClCH₂COOH' : 'CH₃COOH', ink) +
              label(x, 118, i ? 'pKₐ = 2.9' : 'pKₐ = 4.8', edge) +
              (solved ? label(x, 154, i ? '电离程度较大' : '电离程度较小', teal) : '')
          )
          .join('') +
        note(solved ? 'pKₐ 越小，对应的 Kₐ 越大' : '比较乙酸与氯乙酸的电离程度', solved, 181),
      194
    )
  })
  register('C11-2', 'C2022-浙江（1月）-1', (v, solved) => {
    if (v)
      return picture(
        cup(83, 132, '', 'water', 116, 90, 0.77) +
          label(83, 25, '乙酸钠溶液', edge) +
          label(83, 90, 'CH₃COO⁻', ink) +
          label(83, 117, 'Na⁺', ink) +
          unitCard(255, 44, 145, '溶液呈碱性', 'c(OH⁻) > c(H⁺)', blue, ice) +
          (solved ? label(254, 123, '乙酸根结合 H⁺', teal) : '') +
          note(
            solved ? 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻' : '检查哪个离子能与水作用，生成什么产物',
            solved,
            168
          ),
        181
      )
    return picture(
      ['NH₄Cl', 'NaCl', 'CH₃COONa']
        .map((s, i) => {
          const x = 64 + 116 * i
          return (
            cup(x, 114, '', 'water', 87, 80) +
            label(x, 85, s, ink, 13) +
            label(x, 144, solved ? ['酸性', '中性', '碱性'][i] : '0.10 mol/L', edge, 13)
          )
        })
        .join('') +
        note(solved ? '铵根水解生成氢离子，氯化铵溶液呈酸性' : '三种盐溶液均为室温，浓度相同', solved, 175),
      188
    )
  })
  register('C11-2', 'C2024-北京-8', (v, solved) => {
    if (v)
      return picture(
        ['Na₂CO₃', 'NaHCO₃']
          .map((s, i) => {
            const x = 86 + 186 * i
            return (
              cup(x, 124, '', 'water', 124, 94, 0.73) +
              label(x, 84, s, ink, 16) +
              label(x, 109, '0.10 mol/L', edge, 13) +
              (solved ? label(x, 152, i ? 'pH 较小' : 'pH 较大', i ? edge : blue) : '')
            )
          })
          .join('') +
          note(
            solved ? '碳酸根结合氢离子的能力更强，碳酸氢根还能电离' : '比较同温同浓度两份溶液的 pH',
            solved,
            181
          ),
        194
      )
    return picture(
      unitCard(90, 23, 122, '溶液甲', 'Na₂CO₃') +
        unitCard(266, 23, 122, '溶液乙', 'NaHCO₃', blue, ice) +
        (solved
          ? label(178, 119, 'CO₃²⁻ ⇌ HCO₃⁻ ⇌ H₂CO₃', ink, 16) +
            label(179, 150, '只列含碳微粒的相互转化', teal, 13)
          : label(178, 122, '两份溶液分别有哪些含碳微粒？', edge)) +
        note(
          solved ? '两种溶液都存在这三种含碳微粒，比例可不同' : '考虑碳酸的两步电离和相应的水解',
          solved,
          178
        ),
      191
    )
  })
  register('C11-2', 'C2023-海南-14', (v, solved) => {
    if (v)
      return picture(
        tag(179, 23, 'CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻', edge, 15) +
          cup(69, 137, '', 'water', 103, 79, 0.66) +
          cup(289, 137, '', 'water', 103, 79, 0.66) +
          label(69, 115, '原平衡', ink) +
          label(289, 115, '新平衡', ink) +
          vec(125, 93, 232, 93, '加 NaHCO₃', 179, 76, edge) +
          (solved ? label(179, 147, 'OH⁻ 减少，CO₃²⁻ 增加', teal, 13) : '') +
          note(
            solved ? '忽略体积变化，加入生成物后该水解平衡逆向移动' : '只考虑上式，不计其他平衡',
            solved,
            181
          ),
        194
      )
    return ledger(
      '碳酸根水解，浓度单位为 mol/L',
      ['CO₃²⁻', 'HCO₃⁻', 'OH⁻'],
      [
        ['起始', '0.20', '0', '0'],
        ['变化', ['−0.0063'], ['+0.0063'], ['+0.0063']],
        ['平衡', ['0.1937'], ['0.0063'], ['0.0063']],
      ],
      '按 25 ℃ 下 pH 约 11.8 计算，忽略水自身电离',
      solved
    )
  })
  register('C11-3', 'C2026-浙江（6月）-5', (v, solved) =>
    picture(
      tag(180, 23, '只跟踪含铬微粒中的铬原子', ink) +
        [0, 1]
          .map((i) => {
            const y = 66 + 67 * i
            return (
              label(66, y + 4, i ? 'Cr₂O₇²⁻' : 'CrO₄²⁻', ink) +
              modelAtom(136, y, 'Cr', 15, 'ochre') +
              (i ? modelAtom(175, y, 'Cr', 15, 'ochre') : '') +
              label(
                266,
                y + 4,
                v ? (i ? '+0.004' : solved ? '−0.008' : '变化？') : i ? '0.010' : '0.030',
                edge
              ) +
              (solved && !v ? label(260, y + 27, i ? '含铬 0.020' : '含铬 0.030', teal, 13) : '')
            )
          })
          .join('') +
        note(
          v
            ? solved
              ? '铬原子总数不变，铬酸根减少量是增加量的两倍'
              : '右侧记录浓度的变化量，单位为 mol/L'
            : '右侧浓度单位为 mol/L，图中只标出铬原子',
          solved,
          188
        ),
      201
    )
  )
  register('C11-3', 'C2023-天津-10', (v, solved) => {
    if (v)
      return ledger(
        '含磷阴离子对电荷守恒的贡献',
        ['浓度', '电荷数', '负电荷量系数'],
        [
          ['H₂PO₄⁻', 'x', ['−1'], ['1']],
          ['HPO₄²⁻', 'y', ['−2'], ['2']],
          ['PO₄³⁻', 'z', ['−3'], ['3']],
        ],
        '每一项的浓度乘电荷数的绝对值，再相加',
        solved
      )
    return picture(
      label(180, 23, 'NaH₂PO₄  0.10 mol，配成 1.0 L', ink) +
        volumetric(76, 155, 'water', 1.02) +
        ['H₃PO₄', 'H₂PO₄⁻', 'HPO₄²⁻', 'PO₄³⁻']
          .map((s, i) => {
            const x = 188 + 100 * (i % 2),
              y = 72 + 56 * Math.floor(i / 2)
            return chip(x - 44, y - 18, 88, 35, i < 2 ? ice : fog) + t(x, y + 5, s, ink, 15)
          })
          .join('') +
        note(
          solved ? '每种微粒只含一个磷，浓度总和等于总磷浓度' : '含磷微粒只有图中四种，未给出各自比例',
          solved,
          181
        ),
      194
    )
  })
  register('C11-3', 'C2022-辽宁-15', (v, solved) =>
    picture(
      rep(2, (i) => {
        const x = 92 + 177 * i
        const value = v ? (i ? '10⁻⁹' : '10⁻³') : i ? '9.8' : '2.4'
        return (
          tag(x, 22, (v ? 'Kₐ' : 'pKₐ') + (i ? '₂' : '₁') + ' = ' + value, edge, 14) +
          label(x, 62, i ? 'HA ⇌ H⁺ + A⁻' : 'H₂A⁺ ⇌ H⁺ + HA', ink, 14)
        )
      }) +
        split(180, 19, 56) +
        label(179, 102, v ? '求 c²(HA) / [c(H₂A⁺) c(A⁻)]' : '已知 c(H₂A⁺) = c(A⁻)', ink, 15) +
        (solved ? tag(178, 142, v ? 'Kₐ₁ ÷ Kₐ₂ = 10⁶' : '2pH = 2.4 + 9.8', teal) : '') +
        note(
          solved
            ? v
              ? '两级电离常数相除，约去氢离子浓度'
              : '两级电离常数相乘，中间形态 HA 的浓度相消'
            : '同一溶液中的两步电离平衡',
          solved,
          174
        ),
      187
    )
  )
  function buretteSlice(x, y, start, reading, desc) {
    const h = (reading - start) * 210
    return (
      label(x, 18, desc, ink) +
      r(x - 25, y - 5, 50, 98, white) +
      r(x - 24, y + h, 48, 93 - h, ice) +
      p('M' + (x - 24) + ' ' + (y + h - 10) + 'q24 20 48 0v10h-48Z', 'none', 0, ice) +
      p('M' + (x - 24) + ' ' + (y + h - 10) + 'q24 20 48 0', teal, 1.5) +
      [x - 25, x + 25].map((u) => l(u, y - 5, u, y + 93, glass, 2)).join('') +
      rep(5, (j) => {
        const z = y + 21 * j
        return (
          l(x - 25, z, x - 9, z, ink, 1.6) + t(x - 33, z + 4, (start + j * 0.1).toFixed(1), edge, 13, 'end')
        )
      }) +
      dash(x - 30, y + h, x + 45, y + h, brick) +
      label(x, y + 119, reading.toFixed(2) + ' mL', ink)
    )
  }
  register('C11-4', 'C2023-山东-8', (v, solved) => {
    if (v)
      return picture(
        buretteSlice(94, 38, 1, 1.2, '滴定前') +
          buretteSlice(279, 38, 19.4, 19.65, '滴定后') +
          note(
            solved ? '量取体积为末读数减去初读数，保留两位小数' : '两段刻度局部放大，每小格 0.1 mL',
            solved,
            186
          ),
        199
      )
    return picture(
      conical(80, 133, 'water', 1.3, tint(0.8, o(9, -14, 8, wash('pink')))) +
        conical(282, 133, 'water', 1.3) +
        droplet(80, 23) +
        vec(132, 86, 229, 86, '摇匀', 181, 73, edge) +
        label(81, 156, '局部浅红', brick) +
        label(282, 156, '立即褪色', edge) +
        note(
          solved
            ? '应继续小量滴加，摇匀后观察浅红色能否保持约半分钟'
            : '锥形瓶中有稀酸和酚酞，滴入氢氧化钠标准液',
          solved,
          187
        ),
      200
    )
  })
  register('C11-4', 'C2022-河北-9', (v, solved) => {
    if (!v)
      return picture(
        tag(179, 23, '第一计量点以前', ink) +
          unitCard(76, 65, 102, '原样', 'CO₃²⁻') +
          vec(133, 91, 226, 91, '8.00 mL 盐酸', 179, 75, teal) +
          unitCard(283, 65, 108, '第一计量点', 'HCO₃⁻', blue, ice) +
          (solved ? label(178, 151, 'CO₃²⁻ + H⁺ → HCO₃⁻', teal, 15) : '') +
          note('盐酸浓度为 0.100 mol/L，追踪第一段反应', solved, 182),
        195
      )
    return picture(
      tag(178, 23, '横轴为累计耗酸体积，单位 mL', edge) +
        r(42, 60, 84, 33, teal) +
        r(126, 60, 196, 33, blue) +
        t(84, 82, '第一段', ivory) +
        t(225, 82, '第二段', white) +
        [0, 6, 20]
          .map(
            (x) =>
              l(42 + x * 14, 94, 42 + x * 14, 101, ink, 1.8) +
              label(42 + x * 14, 118, x ? x.toFixed(2) : '0', ink, 13)
          )
          .join('') +
        (solved
          ? brace(126, 133, 210, '6.00', edge) + brace(210, 133, 322, '8.00', teal)
          : label(181, 154, '原有 HCO₃⁻ 对应哪一部分？', edge, 13)) +
        note(
          solved ? '第二段中先扣去 6.00 mL，剩下的才对应原有碳酸氢根' : '每一段的耗酸量取该段两端读数之差',
          solved,
          184
        ),
      197
    )
  })

  register('C11-5', 'C2024-北京-5', (v, solved) => {
    if (v)
      return picture(
        tag(178, 24, '比较离子积和溶度积，浓度单位 mol/L', edge) +
          unitCard(91, 52, 137, 'Ca²⁺', '1.0 × 10⁻⁴', blue, ice) +
          unitCard(265, 52, 137, 'CO₃²⁻', '1.0 × 10⁻³') +
          label(178, 135, solved ? '1.0 × 10⁻⁷ > 3.0 × 10⁻⁹' : 'Q 与 3.0 × 10⁻⁹ 谁大？', ink, 16) +
          note(
            solved ? '两种离子浓度的乘积超过溶度积，可析出沉淀' : '检查混合瞬间的两种离子浓度',
            solved,
            166
          ),
        179
      )
    return picture(
      [75, 281]
        .map(
          (x, i) =>
            cup(x, 123, sediment(3, 85, 103, 20), 'water', 109, 88, 0.8) +
            label(x, 23, i ? '转化后' : '转化前', ink) +
            label(x, 82, i ? (solved ? 'SO₄²⁻' : '生成的离子？') : 'CO₃²⁻', edge, 13) +
            label(x, 150, i ? 'CaCO₃(s)' : 'CaSO₄(s)', ink)
        )
        .join('') +
        arrow(139, 90, 216, 90, teal) +
        (solved ? label(177, 78, '经 Ca²⁺', teal, 13) : '') +
        note(solved ? '硫酸钙先溶出钙离子，再与碳酸根形成沉淀' : '先分清固体与溶液中的离子', solved, 181),
      194
    )
  })
  register('C11-5', 'C2022-福建-7', (v, solved) => {
    if (v)
      return processLine(
        [
          ['M²⁺', '10⁻⁵', blue, ice],
          ['OH⁻', ['10⁻⁶']],
          ['pH', ['8'], plum, lilac],
        ],
        ['溶度积', '水的电离'],
        solved,
        solved ? '氢氧根的系数为 2，浓度先平方再代入' : '求恰好达到除杂要求时的 pH',
        'M(OH)₂ ⇌ M²⁺ + 2OH⁻',
        '25 ℃，溶度积取 10⁻¹⁷，浓度单位 mol/L'
      )
    const X = (x) => 32 + (x - 2) * 34
    return picture(
      tag(178, 23, '逐渐提高 pH，忽略再溶解', edge) +
        arrow(18, 94, 332, 94, ink, 1.8, 8) +
        label(338, 83, 'pH', ink) +
        [3.5, 5.2, 8.6]
          .map((x, i) => {
            const u = X(x),
              y = i === 1 ? 126 : 57
            return (
              l(u, 89, u, 99, ink) +
              l(u, 94, u, i === 1 ? 103 : 76, edge, 1.4) +
              label(u, y + 4, ['铁达标', '铝达标', '镁开始沉淀'][i], edge, 13) +
              label(u, i === 1 ? 82 : 117, x.toFixed(1), ink, 14)
            )
          })
          .join('') +
        (solved
          ? l(X(5.2), 94, X(8.6), 94, teal, 4) +
            dot(X(5.2), 94, 5, teal) +
            o(X(8.6), 94, 5, white, teal, 2) +
            label(213, 155, '实心含端点，空心不含', teal, 13)
          : '') +
        note(
          solved ? '铁和铝均已达标，且镁尚未开始沉淀' : '标出三处临界值，再找出满足全部条件的区间',
          solved,
          183
        ),
      196
    )
  })
  register('C11-5', 'C2022-山东-14', (v, solved) => {
    if (v)
      return picture(
        tag(178, 23, '总无机碳浓度为 0.020 mol/L', edge) +
          label(178, 62, '游离 CO₃²⁻ 至少达到 2 × 10⁻⁴ mol/L', ink) +
          (solved
            ? r(34, 95, 292, 25, blue) +
              r(34, 95, 2.92, 25, rust) +
              l(35.4, 120, 35.4, 144, rust) +
              label(83, 151, '占比 1%', brick)
            : chip(34, 95, 292, 25, ice) + label(180, 113, '总无机碳', edge)) +
          note(
            solved ? '游离碳酸根只占总量中的一部分，图中标成红色' : '游离碳酸根占总无机碳的比例至少是多少？',
            solved,
            181
          ),
        194
      )
    return picture(
      tag(178, 23, '两种沉淀共用同一种离子，浓度单位 mol/L', edge, 13.5) +
        unitCard(75, 50, 128, 'SrSO₄  平衡', '3 × 10⁻⁷', blue, ice) +
        unitCard(285, 50, 128, 'SrCO₃  临界', '6 × 10⁻¹⁰') +
        label(74, 135, 'SO₄²⁻  0.10', edge) +
        label(286, 135, solved ? 'CO₃²⁻  2 × 10⁻⁴' : 'CO₃²⁻  ？', edge) +
        l(139, 76, 221, 76, edge) +
        ion(180, 76, 'Sr²⁺') +
        (solved ? label(180, 116, '3 × 10⁻⁶', blue, 13) : '') +
        note(
          solved ? '用左侧溶度积先求锶离子浓度，再用右侧溶度积' : '框内为溶度积，下方为相应的阴离子浓度',
          solved,
          173
        ),
      186
    )
  })

  function membrane(x, y, h) {
    return (
      panel(x - 5, y, 10, h, 'slate') + rep(Math.floor(h / 11), (i) => r(x - 5, y + 5 + i * 11, 10, 3, ivory))
    )
  }
  register('C12-1', 'C2023-广东-6', (v, solved) => {
    if (v)
      return ledger(
        '原电池两极的物质的量，单位 mol',
        ['去除 Cl⁻', '转移 e⁻', '消耗 O₂'],
        [
          ['银极', '1', '1', '—'],
          ['铂极', '—', '4', '1'],
          ['实际', '0.40', ['0.40'], ['0.10']],
        ],
        '两极得失电子数相等，氧气的量为电子的四分之一',
        solved
      )
    return picture(
      cup(180, 148, '', 'water', 306, 86, 0.78) +
        panel(43, 26, 272, 21, 'slate') +
        panel(43, 43, 32, 82, 'slate') +
        panel(283, 43, 32, 82, 'slate') +
        label(180, 41, '导电炭', ink) +
        tag(59, 65, 'Ag') +
        tag(299, 65, 'Pt') +
        label(107, 114, 'Cl⁻', edge) +
        label(250, 114, 'O₂', edge) +
        label(179, 136, '酸性溶液', ink, 13.5) +
        (solved
          ? vec(76, 20, 278, 20, 'e⁻', 177, 15, brick) +
            label(116, 74, '负极', brick) +
            label(240, 74, '正极', teal)
          : '') +
        note(
          solved ? '银失去电子，电子通过导电炭流向铂' : '银表面形成氯化银，氧气在铂表面得电子',
          solved,
          181
        ),
      194
    )
  })
  register('C12-1', 'C2025-江苏-8', (v, solved) =>
    picture(
      p('M48 60V24H312V60', ink, 2.8) +
        arrow(105, 24, 148, 24, brick, 3.2) +
        arrow(203, 24, 246, 24, brick, 3.2) +
        label(176, 28, 'e⁻', brick) +
        cup(180, 157, '', 'water', 319, 102, 0.73) +
        membrane(180, 57, 100) +
        strip(36, 47, 24, 97) +
        strip(300, 47, 24, 97) +
        [0, 1].map((i) => bubbles(i ? 288 : 70, 135, 7, sea, 7)).join('') +
        label(118, 60, v || solved ? '左室 · O₂' : '左室', ink) +
        label(241, 60, v || solved ? '右室 · H₂' : '右室', ink) +
        (solved ? vec(124, 117, 235, 117, 'H⁺', 141, 102, teal) : label(180, 110, '质子交换膜', edge, 13)) +
        (v ? label(250, 144, '0.060 mol', edge) : '') +
        note(
          solved
            ? v
              ? '每生成 1 mol 氢气，消耗 2 mol 质子'
              : '电子从左侧流出，水在左室被氧化'
            : v
              ? '只允许质子通过，比较右室反应前后电荷'
              : '光能驱动分解水，图上方为电子流向',
          solved,
          187
        ),
      200
    )
  )
  register('C12-2', 'C2022-广东-16', (v, solved) => {
    const card = (x, full) =>
      panel(x - 57, 32, 114, 103, 'slate') +
      rep(3, (i) => panel(x - 50, 38 + 39 * i, 100, 13, 'jade')) +
      (full ? rep(2, (i) => rep(3, (j) => ball(x - 30 + 30 * j, 64 + 39 * i, 9, 'ochre'))) : '') +
      label(x, 156, full ? 'Na₂M' : 'M', ink, 15)
    return picture(
      label(181, 21, v ? '充电，接受 0.20 mol 电子' : '同一电极在两种状态下的材料', edge, 13.5) +
        card(72, false) +
        card(287, true) +
        vec(137, 72, 221, 72, '充电', 179, 61, teal) +
        (v
          ? label(180, 106, solved ? '增重 4.6 g' : '质量变化？', ink, 13)
          : solved
            ? vec(221, 103, 137, 103, '放电', 179, 128, brick)
            : '') +
        ball(82, 184, 8, 'ochre') +
        label(190, 189, '表示嵌入的 Na⁺，排布示意', edge, 13) +
        note(
          solved
            ? v
              ? '电子与嵌入的钠离子等量，忽略电子质量'
              : '放电时反向进行，释放钠离子并失去电子'
            : '充电时每嵌入两个钠离子，电极接受两个电子',
          solved,
          216
        ),
      229
    )
  })
  register('C12-2', 'C2023-河北-13', (v, solved) =>
    picture(
      tag(
        179,
        21,
        v
          ? solved
            ? '充电 · 右室电极接受 0.30 mol 电子'
            : '放电时右室电极失电子，现改为充电'
          : '放电 · 左室电极接受 2 mol 电子',
        edge,
        14
      ) +
        cup(180, 154, '', 'water', 330, 114, 0.7) +
        membrane(127, 42, 112) +
        membrane(232, 42, 112) +
        strip(28, 36, 16, 108) +
        strip(316, 36, 16, 108) +
        [82, 179, 275].map((x, i) => label(x, 61, ['左室', '中室', '右室'][i], ink)).join('') +
        (v
          ? label(274, 102, solved ? '消耗 K⁺' : 'K⁺', ink, 13.5)
          : label(87, 91, '耗 4H⁺', ink, 13) + label(87, 113, '生 Mn²⁺', ink, 13)) +
        (solved
          ? v
            ? vec(166, 130, 290, 130, 'K⁺', 180, 115, teal)
            : vec(68, 132, 188, 132, 'SO₄²⁻', 178, 114, blue)
          : label(177, 129, '迁移方向？', edge, 13)) +
        note(
          solved
            ? v
              ? '右室需补入 0.30 mol 钾离子'
              : '左室净少 2 mol 正电荷，需移走 1 mol 硫酸根'
            : v
              ? '右侧的膜只允许钾离子通过'
              : '左侧的膜只允许硫酸根通过',
          solved,
          184
        ),
      197
    )
  )
  register('C12-3', 'C2023-辽宁-3', (v, solved) => {
    if (v)
      return processLine(
        [
          ['通过的 e⁻', '0.50 mol', blue, ice],
          ['生成 Mg', ['0.25 mol']],
          ['质量', ['6.0 g'], brick, peach],
        ],
        ['阴极反应', '摩尔质量'],
        solved,
        solved ? '电子的物质的量除以 2，得到镁的物质的量' : '镁的摩尔质量为 24 g/mol',
        '熔融氯化镁，阴极只有镁离子放电',
        solved ? 'Mg²⁺ + 2e⁻ → Mg' : '每个镁离子需要得到多少电子？'
      )
    return picture(
      tag(179, 25, '电解法制镁 · 观察阴极附近', edge) +
        panel(17, 58, 326, 92, 'slate') +
        r(26, 58, 308, 82, '#ffe7ae') +
        strip(50, 44, 32, 90) +
        label(66, 90, '阴极', ink) +
        ion(160, 93, 'Mg²⁺') +
        ion(274, 110, 'Cl⁻', 'red') +
        (solved
          ? arrow(136, 94, 87, 94, teal) +
            arrow(66, 10, 66, 47, brick) +
            label(85, 27, 'e⁻', brick) +
            label(210, 130, '熔融氯化镁', ink, 13)
          : label(216, 63, '电解质的状态？', ink, 13.5)) +
        note(
          solved ? '熔盐中镁离子在阴极得电子，生成镁' : '若用氯化镁，熔融态和水溶液有何区别？',
          solved,
          180
        ),
      193
    )
  })
  register('C12-3', 'C2022-广东-10', (v, solved) => {
    if (v)
      return ledger(
        '阳极溶解与电子转移，单位 mol',
        ['金属', '失去 e⁻', '析出 Al'],
        [
          ['Mg', '0.10', ['0.20'], '—'],
          ['Al', '0.10', ['0.30'], '—'],
          ['合计', '0.20', ['0.50'], ['0.50 ÷ 3']],
        ],
        '两种金属失去的电子相加，每 3 mol 电子析出 1 mol 铝',
        solved
      )
    return picture(
      tag(178, 24, '只跟踪阴极析出的铝', ink) +
        panel(21, 46, 318, 103, 'slate') +
        r(30, 45, 300, 94, '#ffe5b7') +
        strip(54, 34, 34, 97) +
        strip(278, 34, 28, 97) +
        tag(70, 65, '阳极') +
        tag(291, 65, '阴极') +
        label(68, 117, '含镁合金', edge, 13) +
        label(180, 125, '熔盐', ink, 13.5) +
        ion(186, 82, 'Al³⁺') +
        arrow(212, 82, 272, 82, teal) +
        (solved ? label(288, 114, '+ 5.4 g', teal) : '') +
        note(
          solved ? '通过 0.60 mol 电子，析出 0.20 mol 铝' : '通过 0.60 mol 电子，铝的摩尔质量为 27 g/mol',
          solved,
          181
        ),
      194
    )
  })
  register('C12-3', 'C2024-海南-13', (v, solved) =>
    picture(
      tag(180, 23, v ? '从实测氢气量求电子总量' : '外电路转移 0.80 mol 电子', edge) +
        unitCard(
          86,
          53,
          138,
          '阳极 · 目标反应',
          v ? '0.40 mol S₂O₈²⁻' : solved ? '0.30 mol S₂O₈²⁻' : 'S₂O₈²⁻  ？'
        ) +
        unitCard(
          272,
          53,
          138,
          v ? '阴极 · 析氢' : '阳极 · 副反应',
          v ? '0.50 mol H₂' : '0.050 mol O₂',
          blue,
          ice
        ) +
        (solved
          ? v
            ? r(36, 128, 288, 24, blue) +
              r(36, 128, 288 * 0.8, 24, teal) +
              t(150, 145, '目标反应 0.80 mol 电子', white, 13.5)
            : r(36, 128, 288, 24, blue) +
              r(36, 128, 216, 24, teal) +
              t(144, 145, '0.60 mol', white, 13.5) +
              t(288, 145, '0.20 mol', white, 13)
          : label(179, 141, v ? '目标反应转移的电子占比？' : '两种反应各转移多少电子？', ink)) +
        note(
          solved
            ? v
              ? '全条为电子总量 1.0 mol，目标反应占 80%'
              : '先扣除析氧转移的电子，再将余量除以 2'
            : v
              ? '阴极仅析氢，阴阳两极转移的电子数相等'
              : '析氧为副反应，也要计入外电路电子总量',
          solved,
          183
        ),
      196
    )
  )

  function coatedMetal(x, y, w, color, breach) {
    return (
      panel(x, y, w, 41, 'slate') +
      (breach
        ? panel(x, y - 11, w * 0.39, 11, color) + panel(x + w * 0.61, y - 11, w * 0.39, 11, color)
        : panel(x, y - 11, w, 11, color))
    )
  }
  register('C12-4', 'C2024-湖北-2', (v, solved) =>
    picture(
      tag(179, 23, v ? '锌块与钢直接导电接触' : '完整防锈漆覆盖船体', edge) +
        r(17, 43, 326, 67, '#d7f2f1') +
        coatedMetal(17, 111, 326, 'jade', v) +
        label(283, 76, '海水', blue) +
        (v
          ? panel(38, 72, 51, 40, 'slate') +
            label(63, 97, '锌', ink) +
            (solved
              ? vec(67, 130, 179, 130, 'e⁻', 124, 130, brick) +
                label(180, 86, '破损处', edge, 13) +
                arrow(63, 73, 63, 48, teal) +
                label(93, 60, 'Zn²⁺', teal)
              : label(180, 86, '漆膜破损', edge))
          : label(97, 72, 'H₂O', blue) +
            label(181, 72, 'O₂', blue) +
            (solved
              ? [97, 181]
                  .map((x) => arrow(x, 76, x, 97, blue, 2, 6) + l(x - 11, 99, x + 11, 99, brick, 3))
                  .join('') + label(288, 104, '防锈漆', teal, 13)
              : '')) +
        label(274, 138, '钢质船体', ink) +
        note(
          solved
            ? v
              ? '锌先失电子，使附近的铁更难失去电子'
              : '漆膜减少钢与水、氧气接触'
            : v
              ? '没有外接电源，破损处的钢如何受到保护？'
              : '船体截面局部放大，绿色层表示漆膜',
          solved,
          182
        ),
      195
    )
  )
  register('C12-4', 'C2022-广东-11', (v, solved) => {
    if (v)
      return picture(
        tag(179, 24, '两处划痕均露出铁基体，镀层保持导电接触', edge, 13.5) +
          [20, 198]
            .map((x, i) => {
              const u = x + 71
              return (
                coatedMetal(x, 102, 142, i ? 'clay' : 'azure', true) +
                label(u, 65, i ? '镀铜' : '镀锌', ink) +
                label(u, 133, '铁', ink) +
                (solved
                  ? (i ? arrow(u, 111, x + 30, 111, brick, 2.5) : arrow(x + 30, 111, u, 111, brick, 2.5)) +
                    label(x + 30, 130, 'e⁻', brick) +
                    label(u, 170, i ? '铁先失电子' : '锌先失电子', i ? brick : teal)
                  : '')
              )
            })
            .join('') +
          note(solved ? '镀铜铁片的划痕处，铁更容易失去电子' : '两片都处在含氧、潮湿的环境中', solved, 199),
        212
      )
    return picture(
      tag(179, 23, '酸化食盐水起初不含铁离子', edge) +
        cup(91, 151, '', 'water', 147, 105, 0.8) +
        coatedMetal(34, 100, 114, 'azure', true) +
        label(91, 125, '铁', ink) +
        label(91, 74, '锌层破损', edge, 13.5) +
        arrow(174, 94, 218, 94, teal, 2.2) +
        unitCard(
          282,
          68,
          116,
          solved ? '检验 Fe²⁺' : '检验溶液',
          solved ? '铁氰化钾' : '用何试剂？',
          blue,
          ice
        ) +
        (solved ? label(282, 148, '蓝色沉淀', blue) : '') +
        note(solved ? '出现蓝色沉淀可证明有亚铁离子' : '假定腐蚀第一步为 Fe → Fe²⁺ + 2e⁻', solved, 181),
      194
    )
  })

  // Each outlined box is one spatial orbital. Reverse one spin arrow
  // when it is doubly occupied. null is a missing entry, 0 an empty one.
  function orbitalBoxes(x, y, n, population, size = 33, highlight = false) {
    return rep(n, (i) => {
      const u = x + (i - (n - 1) / 2) * size,
        s = size / 2 - 1
      const count = population === null ? null : Number(i < population) + Number(i + n < population)
      const a = size * 0.175,
        b = size * 0.31
      const spin = (z, d, c) => arrow(z, y + d * b, z, y - d * b, c, 1.9, Math.min(6, size * 0.16))
      return (
        r(u - s, y - s, s * 2, s * 2, edge) +
        r(u - s + 1.6, y - s + 1.6, 2 * s - 3.2, 2 * s - 3.2, highlight && count === 1 ? fog : white) +
        (count === null
          ? t(u, y + 5, '？', gray, 13)
          : (count > 0 ? spin(u - (count === 2 ? a : 0), 1, highlight && count === 1 ? teal : blue) : '') +
            (count > 1 ? spin(u + a, -1, brick) : ''))
      )
    })
  }
  register('C13-1', 'C2022-北京-2', (v, solved) =>
    picture(
      tag(178, 24, v ? '硫 · 3s²3p⁴' : '硅 · 3s²3p²', edge, 15) +
        orbitalBoxes(68, 83, 1, 2, 46) +
        orbitalBoxes(223, 83, 3, solved ? (v ? 4 : 2) : null, 46, true) +
        label(68, 134, '3s', ink, 16) +
        label(223, 134, '3p', ink, 16) +
        note(
          solved
            ? v
              ? '先各占一格，再配对，留下两个未成对电子'
              : '同一能级中的两个电子先分占两格，自旋方向相同'
            : v
              ? '把四个电子分配到右边的三个轨道'
              : '把两个电子分配到右边的三个轨道',
          solved,
          165
        ),
      178
    )
  )
  register('C13-1', 'C2023-湖南-6', (v, solved) => {
    if (v)
      return picture(
        [0, 1, 2]
          .map((i) => {
            const y = 33 + 52 * i
            return (
              label(49, y + 4, solved ? ['X · C', 'Y · N', 'Z · O'][i] : ['X', 'Y', 'Z'][i], ink, 15) +
              orbitalBoxes(155, y, 3, solved || i === 1 ? i + 2 : null, 35, true) +
              label(278, y + 4, solved ? ['2p²', '2p³', '2p⁴'][i] : i === 1 ? '3 个未成对' : '2p ？', edge)
            )
          })
          .join('') +
          note(
            solved ? '与 Y 相邻的两种基态原子各有两个未成对电子' : '三个元素在第二周期中紧邻，按原子序数递增',
            solved,
            184
          ),
        197
      )
    return picture(
      tag(180, 24, '第二周期 · s 电子数与 p 电子数相同', edge) +
        orbitalBoxes(53, 87, 1, solved ? 2 : null, 40) +
        orbitalBoxes(123, 87, 1, solved ? 2 : null, 40) +
        orbitalBoxes(256, 87, 3, solved ? 4 : null, 40) +
        ['1s', '2s', '2p'].map((s, i) => label([53, 123, 256][i], 136, s, ink, 15)).join('') +
        note(
          solved ? '两个 s 轨道各有两个电子，2p 能级有四个电子' : '方框表示空间轨道，问号处待填',
          solved,
          170
        ),
      183
    )
  })
  register('C13-1', 'C2026-重庆-12', (v, solved) => {
    if (v)
      return picture(
        label(152, 25, '3d', ink, 15) +
          label(294, 25, '4s', ink, 15) +
          [0, 1]
            .map((i) => {
              const y = 60 + 73 * i
              return (
                label(32, y + 5, i ? 'W²⁺' : 'W', ink, 15) +
                orbitalBoxes(152, y, 5, !i || solved ? 6 : null, 37, solved && !!i) +
                orbitalBoxes(294, y, 1, !i ? 2 : solved ? 0 : null, 37)
              )
            })
            .join('') +
          note(
            solved ? '铁原子先失去两个 4s 电子，留下 3d⁶' : '原子失去两个电子后，数一数只占一个电子的方框',
            solved,
            184
          ),
        197
      )
    return picture(
      [0, 1]
        .map((i) => {
          const y = 35 + i * 54
          return (
            label(42, y + 4, i ? 'Y' : 'X', ink, 16) +
            orbitalBoxes(86, y, 1, solved ? 2 : null, 32) +
            orbitalBoxes(133, y, 1, solved ? 2 : null, 32) +
            orbitalBoxes(222, y, 3, solved ? i + 2 : null, 32) +
            label(308, y + 4, solved ? (i ? '氮' : '碳') : i ? '右邻' : '占 4 格', edge, 13)
          )
        })
        .join('') +
        label(86, 126, '1s', ink) +
        label(133, 126, '2s', ink) +
        label(222, 126, '2p', ink) +
        label(
          181,
          154,
          solved ? 'Z 的 3p 电子数为 2 + 3 = 5' : 'Z 的 3p 电子数等于两行 2p 电子的总数',
          teal,
          13.5
        ) +
        note(
          solved ? '四个轨道被占据时，两个 2p 电子分占两格' : '第二周期 X 的基态原子占据四个空间轨道',
          solved,
          183
        ),
      196
    )
  })
  register('C13-2', 'C2022-海南-5', (v, solved) => {
    if (v)
      return picture(
        [58, 181, 305]
          .map(
            (x, i) =>
              label(x, 26, ['Na', 'Na⁺', 'Na²⁺'][i], ink, 15) +
              (solved || !i
                ? shells(
                    x,
                    104,
                    11,
                    [
                      [2, 8, 1],
                      [2, 8],
                      [2, 7],
                    ][i],
                    i ? 36 : 45,
                    'ochre'
                  )
                : o(x, 104, 35, ice, blue, 1.4) + label(x, 110, '？', blue, 17)) +
              (i < 2 ? vec(x + 46, 104, x + 79, 104, i ? '第二次' : '第一次', x + 63, 57, edge) : '')
          )
          .join('') +
          note(
            solved ? '第一次移去最外层电子，第二次要从内层移去' : '每次移走一个电子，依次比较所需能量',
            solved,
            180
          ),
        193
      )
    return picture(
      shells(90, 88, 11, [2, 8, 1], 47, 'ochre') +
        shells(264, 88, 19, [2, 8, 8, 1], 61, 'ochre') +
        label(90, 169, 'Na · 3s¹', ink, 15) +
        label(264, 169, 'K · 4s¹', ink, 15) +
        note(
          solved ? '钾多一层电子，最外层电子受核的束缚较弱' : '比较移走最外层电子所需的能量，半径不按比例',
          solved,
          200
        ),
      213
    )
  })
  register('C13-2', 'C2024-北京-12', (v, solved) =>
    picture(
      [86, 271]
        .map((x, i) => {
          const s = v ? (i ? 'Al' : 'Mg') : i ? 'O' : 'N'
          return (
            label(x, 23, s, ink, 16) +
            orbitalBoxes(x, 78, 3, v ? i : solved ? i + 3 : null, 34, true) +
            (v
              ? orbitalBoxes(x, 132, 1, 2, 34)
              : label(x, 136, solved ? (i ? '出现一对' : '半充满') : '2p', edge)) +
            (v ? label(x - 12, 54, '3p', ink, 13) + label(x - 41, 137, '3s', ink, 13) : '')
          )
        })
        .join('') +
        (v && solved
          ? arrow(176, 145, 176, 32, edge, 1.8) + label(177, 23, '能量', edge, 13)
          : dash(177, 43, 177, 143, gray)) +
        note(
          solved
            ? v
              ? '铝先失去能量较高的 3p 电子，镁的 3s 已充满'
              : '氮的 2p 半充满，第一电离能高于氧'
            : v
              ? '比较两原子的 3s、3p 电子占位'
              : '电负性从氮到氧增大，第一电离能是否也增大？',
          solved,
          180
        ),
      193
    )
  )
  register('C13-2', 'C2025-广东-9', (v, solved) => {
    const ns = v ? [578, 1817, 2745, 11578] : [1681, 2081, 496, 738, 578]
    const X = (i) => (v ? 68 + 72 * i : 60 + 60 * i)
    const Y = (n) => 145 - (96 * n) / (v ? 11578 : 2081)
    return picture(
      label(177, 21, v ? '逐级电离能，单位 kJ/mol' : '第一电离能，单位 kJ/mol', ink) +
        l(24, 145, 337, 145, edge, 1.5) +
        ns
          .map((n, i) => {
            const x = X(i),
              y = Y(n),
              key = v ? i === 3 : i === 1 || i === 2
            return (
              r(x - 18, y, 36, 145 - y, solved && key ? rust : teal) +
              label(x, y - 7, String(n), edge, 13) +
              label(
                x,
                167,
                v ? '第' + (i + 1) + '级' : solved ? ['F', 'Ne', 'Na', 'Mg', 'Al'][i] : 'abcde'[i],
                ink
              )
            )
          })
          .join('') +
        note(
          solved
            ? v
              ? '第 4 级突增，说明前三次已移完最外层电子'
              : '从 b 到 c 骤降，标出氖和紧跟其后的钠'
            : v
              ? '同一元素，每次移走一个电子'
              : '短周期中按原子序数排列的五种相邻元素',
          solved,
          195
        ),
      208
    )
  })

  // Symmetric tetrahedral bond directions projected with a 24° tilt.
  // The pale patches mark lone pairs. No bond connects a lone pair.
  function geometry(x, y, R, center, outer, mode = 'tetra', options = {}) {
    const { lone = false, double = [], frame = false, compact = false } = options
    const phi = (24 * Math.PI) / 180
    const points =
      mode === 'tetra'
        ? [
            [x, y - R * Math.cos(phi)],
            ...[198, 318, 78].map((a) => {
              const [u, v] = xy(0, 0, (R * 2 * Math.SQRT2) / 3, a)
              return [x + u, y + (R * Math.cos(phi)) / 3 + v * Math.sin(phi)]
            }),
          ]
        : mode === 'linear'
          ? [
              [x - R, y],
              [x + R, y],
            ]
          : polygon(x, y, R, 3)
    const atom = (u, z, s, center = false) => {
      const hue =
        s === 'O'
          ? 'clay'
          : s === 'N'
            ? 'azure'
            : s === 'H'
              ? 'sand'
              : s === 'F' || s === 'Cl'
                ? 'jade'
                : 'slate'
      const size = compact ? (center ? 10 : 8) : center ? 16 : s === 'H' ? 10 : 13.4
      return ball(u, z, size, hue) + (compact ? '' : label(u, z + 4.6, s, ink, 13.5))
    }
    const pair = (u, z) =>
      ellipse(u, z, 17, 12, ice, blue, 1.5) + dot(u - 5, z, 3.3, blue) + dot(u + 5, z, 3.3, blue)
    const back = points.slice(1)
    return (
      (frame ? poly([...back, back[0]], gray, 1.3, 'none', '4 3') : '') +
      points
        .map(([u, z], i) =>
          lone && i === 0 ? '' : bond(x, y, u, z, double.includes(i) ? 2 : 1, edge, 5, 2.3)
        )
        .join('') +
      points
        .map(([u, z], i) =>
          lone && i === 0 ? pair(u, z) : atom(u, z, Array.isArray(outer) ? outer[i] : outer)
        )
        .join('') +
      atom(x, y, center, true)
    )
  }
  register('C14-1', 'C2023-河北-6', (v, solved) => {
    const a = v ? 'N' : 'C'
    return picture(
      label(99, 23, v ? '氨 · NH₃' : '甲烷 · CH₄', ink, 15) +
        (solved
          ? geometry(100, 106, 64, a, 'H', 'tetra', { lone: v, frame: true })
          : modelAtom(99, 99, a, 20, v ? 'azure' : 'slate') +
            rep(v ? 3 : 4, (i) => modelAtom(99 + 35 * (i - ((v ? 3 : 4) - 1) / 2), 148, 'H', 12, 'sand'))) +
        unitCard(259, 43, 142, '成键电子对', v ? '3 对' : '4 对') +
        unitCard(259, 110, 142, '孤电子对', v ? '1 对' : '0 对', blue, ice) +
        note(
          solved
            ? v
              ? '蓝色两点表示孤电子对，只看原子为三角锥形'
              : '四个氢占据四个顶点，碳在正四面体中心'
            : '左侧只列原子，按右侧数据推断空间排布',
          solved,
          193
        ),
      206
    )
  })
  register('C14-1', 'C2024-河北-8', (v, solved) => {
    if (v)
      return picture(
        [65, 180, 295]
          .map((x, i) => {
            const type = ['linear', 'triangle', 'tetra'][i]
            return (
              label(x, 26, ['CO₂', 'H₂C＝O', 'CCl₄'][i], ink, 15) +
              (solved
                ? geometry(x, 96, 44, 'C', ['O', ['O', 'H', 'H'], 'Cl'][i], type, {
                    compact: true,
                    frame: i === 2,
                    double: [[0, 1], [0], []][i],
                  }) + label(x, 164, ['180°', '120°', '约 109.5°'][i], teal)
                : unitCard(x, 71, 99, '中心碳', '夹角？', edge, ice))
            )
          })
          .join('') +
          note(
            solved ? '由成键方向数判断理想构型，再比较夹角' : '比较中心碳周围相邻成键方向的理想夹角',
            solved,
            195
          ),
        208
      )
    return picture(
      tag(177, 24, '甲醛 · 中心碳没有孤电子对', edge) +
        (solved
          ? geometry(109, 106, 51, 'C', ['O', 'H', 'H'], 'triangle', { double: [0] })
          : unitCard(97, 70, 140, '结构简式', 'H₂C＝O')) +
        label(264, 73, '两条碳氢单键', ink) +
        label(265, 109, '一条碳氧双键', ink) +
        (solved ? label(265, 146, '三个成键方向', teal) : '') +
        note(
          solved ? '一条双键占一个方向，三方向近似在同一平面内' : '先分清共价键的条数和成键方向的个数',
          solved,
          181
        ),
      194
    )
  })
  register('C14-1', 'C2024-北京-15', (v, solved) =>
    picture(
      label(98, 23, v ? 'SnCl₃⁻' : 'SnCl₂', ink, 16) +
        (solved
          ? geometry(100, 108, 65, 'Sn', 'Cl', v ? 'tetra' : 'triangle', { lone: true, frame: v })
          : modelAtom(97, 86, 'Sn', 19, 'slate') +
            rep(v ? 3 : 2, (i) => modelAtom(97 + 48 * (i - (v ? 1 : 0.5)), 143, 'Cl', 15, 'jade'))) +
        unitCard(256, 44, 148, '中心原子', '第 IVA 族') +
        unitCard(
          256,
          111,
          148,
          '剩余价电子',
          solved ? (v ? '4 + 1 − 3 = 2' : '4 − 2 = 2') : '？',
          blue,
          ice
        ) +
        note(
          solved
            ? v
              ? '蓝色两点为孤电子对，三个氯和锡构成三角锥'
              : '三个电子域中有一对孤电子，分子呈角形'
            : v
              ? '先数电子，负电荷也要计入，左图只列原子'
              : '孤立的气态分子，左图只列原子',
          solved,
          192
        ),
      205
    )
  )
  register('C14-2', 'C2023-北京-1', (v, solved) => {
    if (v)
      return picture(
        tag(178, 25, '乙烯分子的全部共价键', edge) +
          bond(130, 94, 230, 94, 2, solved ? brick : ink, 7, 2.2) +
          [130, 230]
            .map(
              (x, i) =>
                [-1, 1]
                  .map((m) => {
                    const u = x + (i ? 56 : -56),
                      z = 94 + 40 * m
                    return bond(x, 94, u, z, 1, solved ? teal : ink, 4, 2.2) + species(u, z, 'H', ink, 16)
                  })
                  .join('') + species(x, 94, 'C', ink, 17)
            )
            .join('') +
          (solved
            ? label(179, 79, '1σ + 1π', brick, 14) + label(180, 154, '四条 C—H 均为 σ 键', teal, 14)
            : '') +
          note(solved ? '将四条单键与一条双键中包含的键分类相加' : '先分别数碳氢键和碳碳键', solved, 182),
        195
      )
    return picture(
      tag(178, 25, '只看结构片段中的碳碳三键', ink) +
        l(37, 96, 99, 96, gray, 2, '5 3') +
        l(261, 96, 323, 96, gray, 2, '5 3') +
        bond(99, 96, 261, 96, 3, solved ? teal : ink, 7, 2.5) +
        species(99, 96, 'C', ink, 18) +
        species(261, 96, 'C', ink, 18) +
        (solved
          ? label(180, 72, '1σ + 2π', teal, 16) +
            label(180, 144, '一条沿核间连线，两条由侧向重叠形成', edge, 13)
          : '') +
        note(solved ? '三条线表示键级，不表示轨道的实际朝向' : '两端虚线表示各自与其余部分相连', solved, 177),
      190
    )
  })
  register('C14-2', 'C2022-北京-8', (v, solved) => {
    const accent = v && solved ? brick : ink
    return picture(
      bond(70, 91, 293, 91) +
        bond(175, 32, 175, 146) +
        species(175, 91, 'C', solved ? teal : ink, 17) +
        species(69, 91, 'H₃C', accent, 16) +
        species(294, 91, 'COOH', ink, 16) +
        species(175, 32, 'NH₂', ink, 16) +
        species(175, 146, v ? 'CH₃' : 'H', accent, 16) +
        (solved
          ? v
            ? ellipse(69, 91, 27, 18, 'none', brick, 1.8) + ellipse(175, 146, 28, 17, 'none', brick, 1.8)
            : o(175, 91, 22, 'none', teal, 2)
          : '') +
        note(
          solved
            ? v
              ? '左侧和下方是相同的两个甲基，中心碳没有手性'
              : '中间的碳连着四种不同基团，是手性碳'
            : '平面图只表示基团之间的连接，不指定构型',
          solved,
          186
        ),
      199
    )
  })
  register('C14-2', 'C2025-福建-8', (v, solved) => {
    if (v)
      return processLine(
        [
          ['Z', '0.30 mol', blue, ice],
          ['Z·⁺', ['余 0.10 mol']],
          ['Z²⁺', ['0.20 mol'], plum, lilac],
        ],
        ['失 1e⁻', '再失 1e⁻'],
        solved,
        solved ? '第一步全部参加，第二步又消耗 0.20 mol 中间体' : '圆点表示中间体中的一个未成对电子',
        '逐级失电子，合计失去 0.50 mol 电子',
        solved ? '未成对电子只由余下的中间体贡献' : '求产物中未成对电子的物质的量'
      )
    return picture(
      tag(178, 23, '只画长单键附近，省去其余骨架', edge) +
        [115, 245]
          .map((x, i) => {
            const q = i ? 1 : -1
            return (
              [0, -1, 1]
                .map((j) => {
                  const u = x + q * (j === 0 ? (solved ? 53 : 63) : solved ? -26.5 : 30),
                    z = 99 + j * (solved ? (53 * Math.sqrt(3)) / 2 : 42)
                  return bond(x, 99, u, z) + species(u, z, 'C', ink, 15)
                })
                .join('') + species(x, 99, solved ? 'C⁺' : 'C', solved ? brick : ink, 17)
            )
          })
          .join('') +
        (solved
          ? label(180, 104, '已断开', brick, 13.5)
          : l(127, 99, 233, 99, teal, 2.8) + label(180, 85, '长单键', teal)) +
        label(
          181,
          169,
          solved ? '新增两个平面三配位的正碳中心' : '成键位置示意，不表示真实夹角',
          edge,
          13.5
        ) +
        note(
          solved ? '其余四十个碳的杂化不变，断键后共有 42 个 sp² 碳' : '两端原为 sp³ 碳，其余碳均为 sp²',
          solved,
          197
        ),
      210
    )
  })

  register('C14-3', 'C2023-山东-3', (v, solved) => {
    if (v)
      return picture(
        [87, 270]
          .map(
            (x, i) =>
              label(x, 26, i ? 'CHCl₃' : 'CCl₄', ink, 16) +
              geometry(x, 101, 62, 'C', i ? ['H', 'Cl', 'Cl', 'Cl'] : 'Cl', 'tetra', { frame: true }) +
              (solved ? label(x, 173, i ? '偶极不能抵消' : '偶极抵消', i ? brick : teal, 14) : '')
          )
          .join('') +
          note(
            solved ? '一个氯原子换成氢后，四条键不再等同' : '比较空间排布和四条键是否等同，虚线只辅助看构型',
            solved,
            201
          ),
        214
      )
    return picture(
      [65, 180, 295]
        .map((x, i) => {
          const molecule =
            i === 0
              ? geometry(x, 90, 50, 'N', 'F', 'tetra', { frame: true, lone: true })
              : i === 1
                ? geometry(x, 94, 44, 'S', 'O', 'triangle')
                : geometry(x, 90, 50, 'Si', 'F', 'tetra', { frame: true })
          return (
            label(x, 22, ['NF₃', 'SO₃', 'SiF₄'][i], ink, 15) +
            molecule +
            label(
              x,
              158,
              solved ? (i ? '抵消' : '不抵消') : ['三角锥形', '平面正三角形', '正四面体形'][i],
              solved ? teal : edge,
              13.5
            )
          )
        })
        .join('') +
        note(
          solved ? '三氟化氮有净偶极矩，其余两种分子没有' : '实线表示原子连接，虚线只辅助看形状',
          solved,
          189
        ),
      202
    )
  })
  register('C14-3', 'C2022-浙江（1月）-26', (v, solved) => {
    const amide = (x, y, sub, c) =>
      bond(x - 40, y, x + 42, y) +
      bond(x + 42, y - 42, x + 42, y + 42) +
      species(x - 40, y, 'H', ink, 15) +
      carbonyl(x, y) +
      species(x + 42, y, 'N', c, 15) +
      species(x + 42, y - 42, sub ? 'CH₃' : 'H', c, 15) +
      species(x + 42, y + 42, sub ? 'CH₃' : 'H', c, 15)
    if (v)
      return picture(
        label(89, 23, '酰胺分子', ink) +
          label(263, 23, '水分子', ink) +
          bond(68, 115, 124, 115) +
          bond(124, 115, 124, 153) +
          species(124, 153, 'H', ink, 15) +
          carbonyl(124, 115) +
          [73, 157].map((y) => bond(68, 115, 37, y) + species(37, y, 'H₃C', ink, 15)).join('') +
          species(68, 115, 'N', ink, 15) +
          bond(240, 73, 283, 73) +
          bond(283, 73, 299, 116) +
          species(240, 73, 'H', ink, 15) +
          species(283, 73, 'O', ink, 15) +
          species(299, 116, 'H', ink, 15) +
          (solved
            ? l(135, 73, 231, 73, teal, 2.7, '4 4') +
              label(180, 58, '氢键', teal) +
              label(265, 147, '提供 O—H', edge, 13.5)
            : '') +
          note(
            solved ? '羰基氧可作受体，接受来自水分子的氢键' : '图中只画连接关系，不代表真实角度',
            solved,
            189
          ),
        202
      )
    return picture(
      label(86, 25, '甲酰胺', ink) +
        label(268, 25, 'N,N-二甲基甲酰胺', ink, 13.5) +
        amide(79, 102, false, solved ? teal : ink) +
        amide(248, 102, true, ink) +
        dash(172, 43, 172, 147, gray) +
        (solved ? label(87, 175, '有 N—H', teal) + label(264, 175, '无 N—H', edge) : '') +
        note(
          solved ? '两种分子都有羰基，只有左边能提供 N—H' : '比较两种纯物质的分子间作用力，左边沸点更高',
          solved,
          201
        ),
      214
    )
  })
  register('C14-3', 'C2024-海南-19', (v, solved) => {
    if (v)
      return picture(
        tag(179, 25, '两种锂盐等浓度，正负离子按一比一缔合', edge, 13.5) +
          [0, 1]
            .map((i) => {
              const y = 69 + 63 * i,
                k = i ? 0.2 : 0.6
              return (
                label(30, y + 4, i ? '乙' : '甲', ink) +
                r(58, y - 15, 280, 30, ice) +
                r(58, y - 15, 280 * k, 30, edge) +
                t(58 + 140 * k, y + 5, i ? '20%' : '60%', white, 14) +
                t(198 + 140 * k, y + 5, solved ? (i ? '80%' : '40%') : '？', teal, 14)
              )
            })
            .join('') +
          label(179, 178, '深色为缔合比例，浅色为自由离子比例', edge, 13.5) +
          note(
            solved ? '40% 与 80% 相比，电导率之比约 1 ∶ 2' : '每摩尔自由离子的导电贡献视为相同',
            solved,
            205
          ),
        218
      )
    return picture(
      label(179, 23, '只看两个甲分子间的质子转移', edge) +
        [74, 283]
          .map(
            (x, i) =>
              unitCard(x, 57, 114, i ? '得到质子' : '失去质子', 'R₂NH', blue, ice) +
              label(x, 146, solved ? (i ? 'R₂NH₂⁺' : 'R₂N⁻') : '？', solved ? teal : ink, 16)
          )
          .join('') +
        vec(138, 84, 220, 84, 'H⁺', 179, 66, teal) +
        note(
          solved
            ? '一个氮失去 H⁺，另一个氮得到 H⁺，总电荷不变'
            : '还需比较纯物质 R₂NH 与 R₂NF 的分子间作用力',
          solved,
          180
        ),
      193
    )
  })

  register('C15-1', 'C2024-山东-4', (v, solved) =>
    picture(
      [88, 272]
        .map((x, i) => {
          const a = v ? (i ? 'N' : 'B') : i ? 'C' : 'Si'
          const b = v ? (i ? 'B' : 'N') : a
          return (
            label(x, 26, v ? (i ? '氮周围' : '硼周围') : i ? '金刚石' : '单晶硅', ink, 15) +
            geometry(x, 103, 55, a, b) +
            (!v && solved ? label(x, 173, i ? 'C—C 较强' : 'Si—Si 较弱', i ? teal : brick) : '')
          )
        })
        .join('') +
        note(
          solved
            ? v
              ? '共价键向空间连续延伸，形成立方氮化硼的网络'
              : '相似的成键网络中，硅硅键较弱，单晶硅熔点较低'
            : v
              ? '只画出每种原子最近的四个共价键邻居'
              : '只画中心原子和与它相连的四个邻近原子',
          solved,
          198
        ),
      211
    )
  )
  register('C15-1', 'C2022-北京-9', (v, solved) =>
    picture(
      [85, 270]
        .map((x, i) => {
          const separate = v || !i
          return (
            label(x, 24, i ? (v ? '固态 CS₂' : 'SiO₂') : '固态 CO₂', ink, 15) +
            (separate
              ? [68, 133]
                  .map((y, j) =>
                    geometry(x + (j ? 11 : -11), y, 41, 'C', i ? 'S' : 'O', 'linear', { double: [0, 1] })
                  )
                  .join('') +
                (solved ? rep(3, (j) => l(x - 46 + 41 * j, 84, x - 41 + 41 * j, 116, teal, 2.2, '4 4')) : '')
              : geometry(x, 104, 55, 'Si', 'O')) +
            (solved ? label(x, 172, separate ? '主要克服分子间作用力' : '破坏共价网络', teal, 13) : '')
          )
        })
        .join('') +
        note(
          solved
            ? v
              ? '实线保留在分子内，虚线示意分子间作用力'
              : '干冰升华保留分子，不能仅比较键能'
            : v
              ? '两边都由独立的直线形分子组成，只示意局部'
              : '左侧各分子单独画出，右侧只画一个硅周围的氧',
          solved,
          201
        ),
      214
    )
  )
  const latticeKey = (y, name, hue, x = 212) => inkCrystal.key(x, y, name, hue, 14)
  register('C15-2', 'C2024-重庆-10', (v, solved) => {
    if (v)
      return picture(
        tag(179, 25, '一个晶胞的总电荷为零', edge) +
          ion(58, 88, 'Mg²⁺') +
          ion(111, 88, 'Mg²⁺') +
          t(178, 94, '+', edge, 20) +
          (solved
            ? rep(4, (i) => ion(247 + 44 * (i % 2), 66 + 43 * Math.floor(i / 2), 'H⁻', 'red'))
            : unitCard(267, 65, 117, 'H⁻', '多少个？', brick, warm)) +
          label(83, 145, '两个镁离子', ink) +
          (solved ? label(267, 150, '四个氢负离子', edge) : '') +
          note(
            solved ? '正、负电荷总量相等，图中位置不代表实际坐标' : '只列晶胞实际分得的离子，不按位置排列',
            solved,
            180
          ),
        193
      )
    const { rack, atoms } = inkCrystal.layout(25, 149, 98)
    return picture(
      rack +
        atoms(['jade', null, null, 'ochre']) +
        latticeKey(43, '顶点的镁离子', 'jade', 202) +
        latticeKey(104, '体心的镁离子', 'ochre', 202) +
        label(271, 72, solved ? '8 × 1/8 = 1' : '8 个顶点', edge) +
        label(271, 132, solved ? '完整占 1 个' : '1 个体心', edge) +
        note(
          solved ? '顶点合计一个，再加一个体心，实际分得两个' : '只画出镁离子，晶胞长宽高不按比例',
          solved,
          184
        ),
      197
    )
  })
  register('C15-2', 'C2025-重庆-8', (v, solved) => {
    const { rack, atoms } = inkCrystal.layout(24, 154, 103)
    if (v)
      return picture(
        rack +
          atoms([null, 'jade', 'clay', 'clay'], { radius: 6.5 }) +
          latticeKey(40, 'A · 十二个棱心', 'jade', 199) +
          label(275, 73, solved ? '12 × 1/4 = 3' : '分得多少个？', edge, 13.5) +
          latticeKey(111, 'B · 面心和体心', 'clay', 199) +
          label(275, 145, solved ? '6 × 1/2 + 1 = 4' : '分得多少个？', edge, 13.5) +
          note(solved ? '晶胞实际含 3 个 A 和 4 个 B' : '棱心、面心和体心分别由几个晶胞共享？', solved, 188),
        201
      )
    return picture(
      rack +
        atoms([null, null, 'slate']) +
        latticeKey(44, 'C · 六个面心', 'slate', 204) +
        label(268, 78, solved ? '6 × 1/2 = 3' : '每个分得多少？', edge, 13.5) +
        rep(4, (i) => ball(221 + 29 * i, 112, 9, 'azure')) +
        label(263, 146, 'N · 胞内 4 个', ink) +
        note(
          solved ? '六个面心合计三个碳，内部四个氮全计入' : '氮原子单列在右侧，未给出它们在胞内的位置',
          solved,
          187
        ),
      200
    )
  })
  register('C15-2', 'C2022-山东-16', (v, solved) => {
    if (v)
      return ledger(
        '包合晶胞中客体位置的折算',
        ['内部', '面心', '合计'],
        [
          ['位置', '2', '6', '8'],
          ['均摊后', ['2'], ['3'], ['5']],
          ['占六成', ['1.2'], ['1.8'], ['3']],
        ],
        '每胞平均有三个客体，再除以四个主体单元',
        solved
      )
    const ringAt = (x, y) => inkBonds.ring(x, y, 22, [0, 2, 4], edge, edge, 0)
    return picture(
      r(42, 41, 100, 100, ice) +
        (solved
          ? [
              [92, 41, 0],
              [142, 91, 90],
              [92, 141, 180],
              [42, 91, 270],
            ]
              .map(([x, y, a]) =>
                g(
                  x,
                  y,
                  fill(
                    [
                      [22, 0],
                      [11, 19.05],
                      [-11, 19.05],
                      [-22, 0],
                    ],
                    mint
                  ),
                  a
                )
              )
              .join('')
          : '') +
        [
          [92, 41, 0],
          [142, 91, 90],
          [92, 141, 180],
          [42, 91, 270],
        ]
          .map(([x, y, a]) => g(x, y, ringAt(0, 0), a))
          .join('') +
        poly(
          [
            [42, 41],
            [142, 41],
            [142, 141],
            [42, 141],
            [42, 41],
          ],
          brick,
          1.8,
          'none',
          '4 3'
        ) +
        label(92, 96, '本晶胞', ink) +
        unitCard(262, 46, 144, '主体 M', '每胞 2 个') +
        label(261, 129, solved ? '4 × 1/2 = 2' : '四个苯环各占一半', edge, 13.5) +
        note(
          solved ? '四个半环折算成两个苯分子，苯与主体之比为 1 ∶ 1' : '平面分摊示意，虚线只表示晶胞边界',
          solved,
          185
        ),
      198
    )
  })
  register('C15-3', 'C2023-河北-11', (v, solved) => {
    if (v) {
      const { rack } = inkCrystal.layout(28, 148, 96)
      return picture(
        rack +
          brace(28, 159, 124, 'a pm', ink) +
          unitCard(260, 32, 148, '晶胞质量', 'm g') +
          label(260, 115, '1 pm = 10⁻¹⁰ cm', edge) +
          label(260, 151, solved ? 'V = a³ × 10⁻³⁰ cm³' : '体积是多少 cm³？', edge, 13.5) +
          note(solved ? '先把棱长化为厘米，再对整个数值取三次方' : '立方晶胞的三个方向棱长相等', solved, 199),
        212
      )
    }
    return picture(
      tag(179, 24, '一个晶胞的原子数，不表示实际排布', edge) +
        [0, 1, 2, 3]
          .map((i) => {
            const x = 61 + 79 * i
            return (
              (solved ? chip(x - 35, 48, 70, 92, ice) : '') +
              modelAtom(x, 75, 'Zr', 14, 'slate') +
              modelAtom(x - 16, 115, 'O', 12, 'clay') +
              modelAtom(x + 16, 115, 'O', 12, 'clay') +
              (solved ? label(x, 163, 'ZrO₂', edge) : '')
            )
          })
          .join('') +
        note(
          solved ? '每个晶胞含四份 ZrO₂，1 mol 晶胞质量为 492 g' : '锆原子 4 个、氧原子 8 个，按化学式折算',
          solved,
          193
        ),
      206
    )
  })
  register('C15-3', 'C2025-广西-12', (v, solved) => {
    if (v)
      return picture(
        tag(179, 23, '比较 A 位置发生空缺前后的晶胞', edge) +
          [90, 275]
            .map(
              (x, i) =>
                label(x, 53, i ? '四分之一 A 空缺' : '位置全满', ink, 13.5) +
                rep(12, (j) => {
                  const u = x - 48 + 32 * (j % 4),
                    z = 79 + 29 * Math.floor(j / 4)
                  return i && (j === 1 || j === 6)
                    ? o(u, z, 10, 'none', brick, 1.7)
                    : modelAtom(u, z, j < 8 ? 'A' : 'B', 11, j < 8 ? 'jade' : 'ochre')
                }) +
                (solved ? label(x, 168, i ? '432' : '480', edge) : '')
            )
            .join('') +
          note(
            solved ? '体积相同，密度之比等于晶胞质量之比' : '红圈标空缺，只示意数量，不标真实位置',
            solved,
            194
          ),
        207
      )
    return picture(
      [0, 1]
        .map((i) => {
          const a = 77 * (i ? 639 / 634 : 1),
            x = 33 + 181 * i
          return (
            label(x + 56, 22, i ? 'Mg₂Ge' : 'Mg₂Si', ink, 16) +
            inkCrystal.layout(x, 135, a).rack +
            brace(x, 147, x + a, i ? '639 pm' : '634 pm', edge) +
            label(x + 69, 184, i ? '121 g/mol' : '76 g/mol', ink, 13.5)
          )
        })
        .join('') +
        note(
          solved ? '质量比乘以体积的反比，体积比取棱长比的三次方' : '两晶胞含相同数目的化学式单元',
          solved,
          211
        ),
      224
    )
  })

  register('C15-4', 'C2022-湖北-9', (v, solved) => {
    const { rack, at, atoms } = inkCrystal.layout(24, 153, 103)
    const center = at([0.5, 0.5, 0.5]),
      face = at([0.5, 0.5, 0]),
      corner = at([0, 0, 0])
    return picture(
      rack +
        (solved
          ? v
            ? inkCrystal.sites
                .filter((s) => s.kind === 2)
                .map((s) => l(...center, ...at(s.pos), teal, 2.5))
                .join('')
            : l(...center, ...face, teal, 3) + l(...face, ...corner, brick, 3)
          : '') +
        atoms([v ? null : 'clay', null, 'azure', 'jade'], { radius: 6.5 }) +
        latticeKey(42, 'Ca²⁺ · 体心', 'jade', 204) +
        latticeKey(78, 'F⁻ · 面心', 'azure', 204) +
        (v
          ? label(265, 127, solved ? '每个轴上有两个' : '沿三轴正负方向', edge, 13.5)
          : latticeKey(114, 'K⁺ · 顶点', 'clay', 204) +
            label(264, 154, solved ? '到钙 a/2，到钾 (√2/2)a' : '立方晶胞棱长 a', edge, 13)) +
        note(
          solved
            ? v
              ? '每个最近邻都完整计数，无须按面心均摊'
              : '绿线为半棱长，红线为面对角线的一半'
            : v
              ? '只画体心和面心，寻找钙离子的最近邻'
              : '比较一个面心到体心、同面顶点的距离',
          solved,
          190
        ),
      203
    )
  })
  register('C15-4', 'C2026-河北-10', (v, solved) => {
    const { rack, at, atoms, diag } = inkCrystal.layout(20, 148, 96)
    return picture(
      rack +
        (solved ? diag(true, brick) : '') +
        atoms(['jade', null, null, v ? 'jade' : 'clay'], { radius: 7.2 }) +
        brace(20, 159, 116, v ? 'a' : 'b', edge) +
        (v
          ? solved
            ? rep(3, (i) => o(214 + 50 * i, 84, 25, ice, blue, 1.5)) +
              l(214, 84, 314, 84, brick, 2.2) +
              dot(214, 84, 3, brick) +
              dot(264, 84, 3, brick) +
              dot(314, 84, 3, brick) +
              brace(214, 123, 314, '4r', edge) +
              label(263, 31, '沿体对角线剖开', edge)
            : unitCard(264, 57, 153, '体心与顶点', '球心连线方向相切') +
              label(263, 144, '左图仅标球心', edge, 13.5)
          : latticeKey(38, 'Be · 体心', 'clay') +
            latticeKey(80, 'H · 顶点', 'jade') +
            label(260, 121, '(1/2, 1/2, 1/2)', edge) +
            (solved
              ? label(260, 155, '距离为 (√3/2)b', brick)
              : label(at([0, 0, 0])[0] - 8, 136, 'O', edge, 13))) +
        note(
          solved
            ? v
              ? '体对角线长为棱长的 √3 倍，等于四个半径'
              : '从顶点到体心，沿每个方向前进半个棱长'
            : v
              ? '找出经过体心球和顶点球球心的直线'
              : '以左下方标 O 的顶点为原点，右侧为体心分数坐标',
          solved,
          201
        ),
      214
    )
  })
  register('C15-5', 'C2026-甘肃-6', (v, solved) =>
    picture(
      label(71, 25, '乙二胺', ink) +
        label(285, 25, '草酸根', ink) +
        [0, 1]
          .map((i) => {
            const q = i ? 1 : -1,
              x = 180 + 82 * q,
              y = 101
            return (
              poly(
                [
                  [x, y - 30],
                  [x + 36 * q, y - 30],
                  [x + 36 * q, y + 30],
                  [x, y + 30],
                ],
                gray,
                1.8,
                'none',
                '5 4'
              ) +
              [y - 30, y + 30]
                .map(
                  (z) =>
                    l(180, y, x, z, solved ? teal : edge, 2.3) +
                    modelAtom(x, z, i ? 'O' : 'N', 13, i ? 'clay' : 'azure')
                )
                .join('')
            )
          })
          .join('') +
        (v
          ? bond(180, 47, 180, 155, 1, solved ? teal : edge, 4, 2.3) +
            modelAtom(180, 47, 'Cl', 14, 'jade') +
            modelAtom(180, 155, 'Cl', 14, 'jade')
          : '') +
        modelAtom(180, 101, 'Pt', 18, 'slate') +
        (!v ? label(178, 165, '虚线代表同一配体的其余部分', edge, 13.5) : '') +
        note(
          solved
            ? v
              ? '配体有三种，直接与铂配位的原子有六个'
              : '每个配体贡献两个配位原子，铂的配位数为四'
            : v
              ? '实线只表示配位连接，虚线表示同一个配体'
              : '实线只表示配位连接，不表示空间构型',
          solved,
          195
        ),
      208
    )
  )
  register('C15-5', 'C2025-江苏-11', (v, solved) => {
    if (v)
      return picture(
        tag(180, 23, 'Cu²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺', edge, 15) +
          cup(77, 132, '', '#3461ad', 97, 86, 0.75) +
          cup(280, 132, '', solved ? 'cu' : '#c9e8f6', 97, 86, 0.75) +
          vec(139, 94, 222, 94, '加足量稀酸', 180, 77, teal) +
          label(77, 157, '深蓝色', blue) +
          label(280, 157, '深蓝色减弱', edge) +
          note(solved ? '氨与氢离子结合，配位平衡逆向移动' : '比较加酸前后游离氨的浓度', solved, 188),
        201
      )
    return labSequence(
      [
        ['原溶液', '含铜离子', 'cu'],
        ['加入氨水', '蓝色沉淀', 'water', sediment(4, 72, 72, 17, '#5db0df', '#266eab')],
        ['氨水过量', solved ? '形成配离子' : '深蓝色溶液', '#3461ad'],
      ],
      solved,
      solved ? '氨与铜离子配位，使游离铜离子浓度降低' : '观察加氨水后沉淀的出现和消失'
    )
  })
  register('C15-5', 'C2023-湖北-14', (v, solved) => {
    if (v)
      return ledger(
        '配体总浓度为 0.020 mol/L',
        ['ML', 'ML₂', '合计'],
        [
          ['分数', ['0.50'], ['0.50'], '1'],
          ['金属', ['0.005'], ['0.005'], '0.010'],
          ['结合 L', ['0.005'], ['0.010'], ['0.015']],
        ],
        '浓度单位为 mol/L，用总配体浓度减去已结合的部分',
        solved
      )
    return picture(
      tag(179, 22, 'ML + L ⇌ ML₂', ink, 16) +
        unitCard(79, 55, 126, 'ML', '分布分数 α', blue, ice) +
        unitCard(278, 55, 126, 'ML₂', '分布分数 α') +
        t(179, 88, '＝', ink, 20) +
        label(179, 143, solved ? 'c(ML₂) / c(ML) = 1' : '游离 L 为 2.0 × 10⁻⁵ mol/L', edge, 14) +
        note(
          solved ? '配位常数等于游离配体浓度数值的倒数' : '两种配离子分布分数相同，各含一个金属中心',
          solved,
          176
        ),
      189
    )
  })

  register('C16-1', 'C2023-天津-8', (v, solved) => {
    if (v)
      return ledger(
        '完全燃烧，取脂肪酸 0.010 mol，量以 mol 计',
        ['碳', '氢', '氧'],
        [
          ['依据', 'CO₂', 'H₂O', '已知'],
          ['产物量', '0.160', '0.150', '—'],
          ['原子数', ['16'], ['30'], '2'],
        ],
        '每个水分子含两个氢原子，氢的物质的量要乘 2',
        solved
      )
    return picture(
      tag(179, 25, '开链一元羧酸 · 共十八个碳', edge) +
        unitCard(85, 58, 133, '碳链饱和', solved ? 'C₁₈H₃₆O₂' : '通式 CₙH₂ₙO₂', blue, ice) +
        arrow(157, 84, 201, 84, teal) +
        unitCard(273, 58, 133, '多一个 C＝C', solved ? 'C₁₈H₃₄O₂' : '分子式？') +
        label(181, 144, solved ? '少两个氢，氧原子数不变' : '两者都含一个羧基', ink) +
        note(solved ? '氢原子数从 36 变为 34' : '比较碳原子数相同的两种开链一元羧酸', solved, 176),
      189
    )
  })
  register('C16-1', 'C2024-浙江（6月）-9', (v, solved) => {
    if (v)
      return processLine(
        [
          ['原子数比', '1 ∶ 2 ∶ 1', blue, ice],
          ['最简式', ['CH₂O']],
          ['分子式', ['C₃H₆O₃'], brick, warm],
        ],
        ['按比写', '求倍数'],
        solved,
        solved ? '每份相对质量 30，分子中含有三份' : '先按最简整数比记录元素组成',
        '从左到右按 C、H、O 的顺序记录',
        '相对分子质量为 90'
      )
    return picture(
      unitCard(76, 24, 126, 'CO₂', '4.40 g', blue, ice) +
        unitCard(282, 24, 126, 'H₂O', '1.80 g', blue, ice) +
        label(77, 111, solved ? '含碳 1.20 g' : '含碳？', edge) +
        label(282, 111, solved ? '含氢 0.20 g' : '含氢？', edge) +
        (solved
          ? r(30, 135, 120, 26, teal) +
            r(150, 135, 20, 26, blue) +
            r(170, 135, 160, 26, brick) +
            t(90, 153, 'C', white) +
            t(160, 153, 'H', white) +
            t(250, 153, 'O  1.60 g', white)
          : chip(30, 135, 300, 26, ice) + label(180, 153, '原样 3.00 g，仅含 C、H、O', edge)) +
        note(solved ? '剩余质量就是原样中氧的质量' : '燃烧时，产物中的氧还可能来自氧气', solved, 193),
      206
    )
  })
  // Display full groups for structure comparisons; colours distinguish
  // environments only in the worked variant.
  function chainRow(x, y, groups, step = 52, colors = [], orders = [], n = 16) {
    const X = (i) => x + step * (i - (groups.length - 1) / 2)
    return (
      rep(groups.length - 1, (i) => bond(X(i), y, X(i + 1), y, orders[i] || 1, edge, 5.2)) +
      groups.map((s, i) => species(X(i), y, s, colors[i] || ink, n)).join('')
    )
  }
  register('C16-2', 'C2024-山东-7', (v, solved) => {
    if (v)
      return picture(
        tag(180, 24, 'C₂H₆O · 忽略峰裂分', edge) +
          chainRow(127, 71, ['H₃C', 'CH₂', 'OH'], 64, solved ? [teal, brick, blue] : []) +
          chainRow(127, 131, ['H₃C', 'O', 'CH₃'], 64, solved ? [teal, ink, teal] : []) +
          (solved
            ? label(278, 76, '三类氢', teal) + label(278, 136, '一类氢', teal)
            : label(278, 76, '乙醇', ink) + label(278, 136, '二甲醚', ink)) +
          note(
            solved ? '在同一分子中，含等效氢的基团标成同色' : '比较每种分子中氢原子所处的化学环境',
            solved,
            177
          ),
        190
      )
    return picture(
      tag(180, 24, '已知分子式 · 要判断是否含 C＝O', edge) +
        bond(70, 90, 144, 90, 2, edge, 6) +
        modelAtom(70, 90, 'C', 16, 'slate') +
        modelAtom(144, 90, 'O', 16, 'clay') +
        l(43, 55, 70, 78, gray, 1.9, '5 3') +
        l(43, 125, 70, 102, gray, 1.9, '5 3') +
        unitCard(264, 64, 143, '查特征吸收', solved ? '红外光谱' : '哪类数据？', blue, ice) +
        (solved
          ? arrow(51, 90, 21, 90, brick) + arrow(163, 90, 193, 90, brick) + label(105, 150, '伸缩振动', brick)
          : '') +
        note(solved ? '碳氧双键伸缩振动可产生特征红外吸收' : '左图是一种可能含有的结构片段', solved, 179),
      192
    )
  })
  register('C16-2', 'C2023-辽宁-8', (v, solved) => {
    if (v)
      return picture(
        tag(181, 22, '开链醚的氢谱，忽略峰裂分与偶然重叠', edge, 13.5) +
          chainRow(
            180,
            81,
            ['H₃C', 'O', 'CH₂', 'CH₂', 'O', 'CH₃'],
            56,
            solved ? [teal, ink, brick, brick, ink, teal] : []
          ) +
          (solved
            ? label(178, 128, '两端共 6 个氢，中间共 4 个氢', ink) + dash(180, 42, 180, 100, gray)
            : '') +
          note(
            solved ? '同色基团中的氢等效，积分面积比为 6 ∶ 4' : '先观察碳链两端是否相同，再比较内部基团',
            solved,
            162
          ),
        175
      )
    const vertices = polygon(180, 97, 67, 6, 0)
    return picture(
      skeleton(vertices) +
        vertices
          .map(([x, y], i) => {
            const ox = i % 3 === 0
            return species(
              x,
              y,
              ox ? 'O' : i === 2 || i === 4 ? 'H₂C' : 'CH₂',
              !ox && solved ? teal : ink,
              16
            )
          })
          .join('') +
        (solved ? label(180, 101, '8 个氢等效', teal, 13.5) : '') +
        note(
          solved ? '考虑构象快速互变，四个亚甲基处于相同环境' : '连接关系示意，六元环构象可快速互变',
          solved,
          191
        ),
      204
    )
  })
  register('C16-3', 'C2024-广东-6', (v, solved) => {
    if (v)
      return picture(
        tag(179, 24, '洗去晶体表面的含盐母液', edge) +
          p('M91 153L91 130L22 65H160L100 130V150', glass, 1.8, white) +
          p('M34 72H148L93 133Z', gray, 1.5, '#fff3da') +
          p('M49 89H135L93 130Z', sea, 1.2, '#b5e5ef') +
          rep(3, (i) => rep(3 - i, (j) => o(71 + i * 10 + j * 21, 95 + 11 * i, 6, white, edge, 1.2))) +
          unitCard(259, 49, 156, '食盐', '易溶于水', blue, ice) +
          label(258, 129, '苯甲酸微溶于冷水', ink, 13.5) +
          label(258, 154, '在热水中溶解较多', edge, 13.5) +
          note(solved ? '用少量冷水分次洗涤，减少晶体溶解损失' : '图中白色颗粒表示苯甲酸晶体', solved, 183),
        196
      )
    return picture(
      [82, 278]
        .map(
          (x, i) =>
            cup(x, 128, i ? sediment(4, 88, 112, 19, white) : '', 'water', 120, 91, 0.7) +
            label(x, 23, i ? '目标' : '热滤液', ink) +
            label(x, 85, i ? '食盐仍溶解' : '苯甲酸、食盐', ink, 13) +
            label(x, 154, i ? '苯甲酸析出' : '泥沙已除去', edge)
        )
        .join('') +
        vec(147, 91, 211, 91, solved ? '冷却' : '？', 179, 74, teal) +
        note(
          solved ? '苯甲酸在冷水中的溶解度较小，冷却可结晶' : '控制温度，利用两种物质溶解度的差异',
          solved,
          181
        ),
      194
    )
  })
  register('C16-3', 'C2025-甘肃-6', (v, solved) => {
    if (v)
      return picture(
        p('M80 15V37Q22 58 85 126V175 M97 175V126Q160 58 102 37V15', glass, 2, white) +
          p('M57 59Q51 69 58 84H124Q130 69 125 59Z', honey, 1, warm) +
          p('M58 84Q63 103 88 125V141H94V125Q119 103 124 84Z', sea, 1, '#c7eff2') +
          l(75, 15, 80, 15, glass, 3) +
          l(102, 15, 107, 15, glass, 3) +
          panel(70, 140, 42, 11, 'slate') +
          label(92, 76, '酯', ink, 13) +
          label(92, 103, '水', blue, 13) +
          l(129, 67, 173, 67, edge, 1.5) +
          l(124, 99, 173, 106, edge, 1.5) +
          label(255, 71, solved ? '后从上口倒出' : '上层，密度较小', edge) +
          label(255, 110, solved ? '先从下口放出' : '下层，密度较大', edge) +
          note(
            solved ? '酯从上口倒出，可避免沾到下口残留的水' : '酯难溶于水，两层已经分开，颜色仅作区分',
            solved,
            194
          ),
        207
      )
    return picture(
      tag(180, 23, '挥发性酯的制备和分离', edge) +
        unitCard(82, 58, 137, '反应阶段', '减少挥发损失', blue, ice) +
        unitCard(279, 58, 137, '分离阶段', '按沸点收集馏分') +
        arrow(157, 84, 205, 84, teal) +
        label(82, 148, solved ? '冷凝液回到原瓶' : '操作一', ink, 13.5) +
        label(279, 148, solved ? '冷凝液另行收集' : '操作二', ink, 13.5) +
        note(
          solved ? '先回流，再蒸馏，关键差别在冷凝液的去向' : '考虑蒸气冷凝后，液体应回到哪里',
          solved,
          181
        ),
      194
    )
  })
  register('C16-3', 'C2025-江西-6', (v, solved) => {
    if (v)
      return processLine(
        [
          ['产品', '16.0 g', blue, ice],
          ['纯品', ['14.4 g']],
          ['分离前', ['18.0 g'], brick, warm],
        ],
        [solved ? '× 90%' : '纯度 90%', solved ? '÷ 80%' : '回收 80%'],
        solved,
        solved ? '纯品质量除以回收率，再和理论值比较' : '从产品质量反推反应结束时的量',
        '反推分离损失，理论值为 20.0 g',
        solved ? '收率 = 18.0 ÷ 20.0 = 90%' : '分离前的实际生成量有多少？'
      )
    return processLine(
      [
        ['A', '初始 1.0', blue, ice],
        ['B', '剩余 x'],
        ['C', '生成 y', brick, warm],
      ],
      ['释放 Cl⁻', '释放 Cl⁻'],
      solved,
      solved ? 'x 和 y 都未知，只有一个等式不足以确定 y' : '两个步骤均可能贡献氯离子',
      '量的单位为 mol，氯离子共生成 1.2 mol',
      solved ? 'x + 2y = 1.2' : '保留下来的 B 与生成的 C 各对应多少氯离子？'
    )
  })

  register('C17-1', 'C2024-浙江（1月）-3', (v, solved) => {
    const points = v
      ? [
          [38, 120],
          [94, 120],
          [150, 120],
          [206, 120],
          [262, 120],
          [318, 120],
          [150, 64],
        ]
      : [
          [42, 92],
          [105, 92],
          [168, 92],
          [231, 92],
          [294, 92],
          [105, 39],
          [231, 147],
          [294, 147],
        ]
    const joins = v
      ? [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [4, 5],
          [2, 6],
        ]
      : [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 6],
          [6, 7],
          [1, 5],
          [3, 4],
        ]
    const groups = v
      ? ['H₃C', 'CH₂', 'CH', 'CH₂', 'CH₂', 'CH₃', 'CH₃']
      : ['H₃C', 'CH', 'CH₂', 'CH', 'CH₃', 'CH₃', 'CH₂', 'CH₃']
    return picture(
      (v ? label(179, 23, '从主链的哪一端开始编号？', edge) : '') +
        joins
          .map(([i, j], k) =>
            bond(...points[i], ...points[j], 1, solved && k < 5 ? teal : edge, 4, solved && k < 5 ? 3.1 : 1.9)
          )
          .join('') +
        groups
          .map((s, i) =>
            species(...points[i], s, solved && (v ? i < 6 : i !== 4 && i !== 5) ? teal : ink, 15)
          )
          .join('') +
        (solved
          ? v
            ? rep(6, (i) => label(points[i][0], 153, String(i + 1), teal))
            : label(254, 35, '绿色部分为一条最长链', teal, 13)
          : '') +
        note(
          solved
            ? v
              ? '从左编号，甲基在第 3 个碳上'
              : '在第四个碳处转向下方，连续六个碳构成主链'
            : '只标原子间的连接关系，不表示真实键角',
          solved,
          188
        ),
      201
    )
  })
  register('C17-1', 'C2025-浙江（1月）-14', (v, solved) => {
    const groups = ['H₃C', 'CH', v ? 'CH' : 'CH₂', 'CH₃']
    return picture(
      tag(177, 24, v ? '2,3-二甲基丁烷' : '2-甲基丁烷', edge, 15) +
        [135, ...(v ? [225] : [])]
          .map((x) => bond(x, 69, x, 134) + species(x, 69, 'CH₃', solved ? teal : ink, 16))
          .join('') +
        chainRow(
          180,
          134,
          groups,
          90,
          solved ? (v ? [teal, brick, brick, teal] : [teal, brick, blue, plum]) : []
        ) +
        (solved
          ? label(180, 169, v ? '四个甲基等效，两个次甲基等效' : '左侧和上方的两个甲基等效', edge, 13.5)
          : '') +
        note(
          solved ? '同色基团上的氢被取代，得到同一构造的产物' : '任选一个氢换成溴，只比较产物的构造',
          solved,
          198
        ),
      211
    )
  })
  register('C17-2', 'C2026-河北-6', (v, solved) => {
    if (v)
      return picture(
        tag(180, 24, '0.20 mol 链状烃，完全加氢', edge) +
          chainRow(180, 86, ['H₂C', 'CH', 'C', 'CH'], 76, [], [2, 1, 3]) +
          (solved ? brace(66, 113, 142, '1 份氢气', teal) + brace(218, 113, 294, '2 份氢气', brick) : '') +
          note(
            solved ? '每摩尔烃消耗 3 mol 氢气，总量为 0.60 mol' : '先分别数双键和三键中包含的 π 键',
            solved,
            169
          ),
        182
      )
    return picture(
      tag(179, 24, '乙炔与 N—H 发生一次加成', edge) +
        chainRow(77, 93, ['HC', 'CH'], 62, [], [3]) +
        arrow(133, 93, 167, 93, teal, 2.3) +
        l(208, 71, 188, 40, gray, 1.6, '4 3') +
        l(208, 71, 229, 40, gray, 1.6, '4 3') +
        bond(208, 71, 237, 115) +
        species(208, 71, 'N', ink, 16) +
        chainRow(275, 115, ['CH', 'CH₂'], 76, solved ? [teal, teal] : [], [2]) +
        (solved ? label(79, 147, '原有 2π', edge) + label(275, 147, '剩余 1π', teal) : '') +
        note(
          solved ? '乙炔三键加成一次，两个碳之间还有一条双键' : '仅画出变化附近的部分，虚线通向其余基团',
          solved,
          182
        ),
      195
    )
  })
  register('C17-2', 'C2024-广西-4', (v, solved) => {
    if (v)
      return picture(
        chainRow(94, 72, ['H₃C', 'CH', 'O'], 53, [], [1, 2], 15) +
          chainRow(263, 72, ['O', 'CH', 'CH₂', 'CH₃'], 45, [], [2, 1, 1], 15) +
          t(179, 77, '+', ink, 17) +
          label(179, 24, '双键断开后的两种产物', ink) +
          (solved
            ? arrow(179, 85, 179, 120, teal, 2.2) +
              chainRow(
                179,
                147,
                ['H₃C', 'CH', 'CH', 'CH₂', 'CH₃'],
                59,
                [ink, teal, teal, ink, ink],
                [1, 2, 1, 1]
              )
            : label(180, 142, '原来两个醛基碳怎样相连？', edge)) +
          note(
            solved
              ? '去掉两个羰基氧，把原来的两个碳用双键连起来'
              : '每个醛基碳各连着一个氢，碳骨架其余部分不变',
            solved,
            182
          ),
        195
      )
    return picture(
      label(47, 59, '氧化前', ink) +
        chainRow(208, 54, ['Ar', 'CH₂', 'CH', 'CH₂'], 69, solved ? [ink, ink, brick, brick] : [], [1, 1, 2]) +
        arrow(193, 75, 193, 110, teal) +
        label(47, 143, '氧化后', ink) +
        chainRow(153, 138, ['Ar', 'COOH'], 90) +
        (solved ? label(285, 139, '无 C＝C', edge) : '') +
        note(
          solved ? '氧化前的侧链末端含 C＝C，可以发生烯烃加聚' : 'Ar 代表同一个芳环，只比较侧链的变化',
          solved,
          180
        ),
      193
    )
  })
  const arRing = (x, y, h, c = ink) =>
    skeleton(polygon(x, y, h, 6, 0), [], c) + o(x, y, h * 0.53, 'none', c, 1.7)
  register('C17-3', 'C2024-安徽-2', (v, solved) =>
    picture(
      [86, 270]
        .map((x, i) => {
          const a = x - (i ? 22 : 0)
          return (
            arRing(a, 40, 26) +
            (i
              ? bond(a + 26, 40, a + 67, 40) + species(a + 68, 40, 'CH₃', solved && v ? brick : ink, 14)
              : '') +
            (v
              ? cup(x, 151, '', i && solved ? 'water' : 'perm', 105, 65, 0.69)
              : cup(x, 151, r(2, 16, 101, 23, '#fa9d49'), '#fff5ce', 105, 65, 0.76)) +
            label(
              x,
              175,
              v ? (solved ? (i ? '紫色褪去' : '无明显变化') : '酸性高锰酸钾') : '上层均为橙色',
              edge,
              13.5
            )
          )
        })
        .join('') +
        note(
          solved
            ? v
              ? '甲苯侧链被氧化，苯在相同条件下无明显变化'
              : '两种有机物都能萃取溴，不能凭此现象区分'
            : v
              ? '比较两种烃，图示加入试剂时的颜色'
              : '常温避光、无催化剂，与溴水振荡后静置',
          solved,
          202
        ),
      215
    )
  )
  register('C17-3', 'C2022-河北-11', (v, solved) => {
    if (v)
      return picture(
        [0, 1]
          .map((i) => {
            const x = 44 + i * 178,
              u = x + 67,
              y = 97
            return (
              arRing(x, y, 29) +
              bond(x + 29, y, u, y) +
              [-1, 1, ...(i ? [0] : [])]
                .map((j) => {
                  const b = u + (j === 0 ? 45 : 7),
                    z = y + 47 * j
                  return bond(u, y, b, z) + species(b, z, 'CH₃', ink, 14.5)
                })
                .join('') +
              species(u, y, i ? 'C' : 'CH', solved ? (i ? brick : teal) : ink, 16) +
              label(x + 38, 23, i ? '叔丁基苯' : '异丙基苯', ink) +
              (solved ? label(x + 39, 174, i ? '苄位无氢' : '有一个苄位氢', i ? brick : teal, 13.5) : '')
            )
          })
          .join('') +
          dash(176, 23, 176, 160, gray) +
          note(solved ? '只看与苯环直接相连的第一个侧链碳' : '比较两种烃中苄位碳所连的原子', solved, 200),
        213
      )
    return picture(
      arRing(102, 96, 56) +
        bond(158, 96, 211, 96) +
        [47, 145]
          .map((y) => bond(211, 96, 287, y) + species(287, y, 'CH₃', solved ? blue : ink, 16))
          .join('') +
        species(211, 96, 'CH', solved ? teal : ink, 16) +
        (solved
          ? [1, 2, 3, 4, 5]
              .map((j) => {
                const [u, z] = xy(102, 96, 76, 60 * j)
                return label(u, z + 4, ['', '邻', '间', '对', '间', '邻'][j], brick, 13.5)
              })
              .join('') + label(290, 102, '侧链两类', edge, 13)
          : '') +
        note(solved ? '环上有三类氢，侧链有两类氢' : '只取代一个氢，环上和侧链均需考察', solved, 189),
      202
    )
  })

  register('C18-1', 'C2023-海南-11', (v, solved) => {
    if (v)
      return picture(
        tag(178, 24, '碱性水解液，检验氯离子前要酸化', edge) +
          [84, 274]
            .map(
              (x, i) =>
                unitCard(x, 52, 142, '酸化试剂', i ? '稀盐酸' : '稀硝酸', i ? brick : teal, i ? warm : fog) +
                label(
                  x,
                  140,
                  solved ? (i ? '额外带入 Cl⁻' : '未额外带入 Cl⁻') : '是否引入氯离子？',
                  edge,
                  13.5
                )
            )
            .join('') +
          note(
            solved ? '若试剂带入氯离子，就不能据沉淀判断样品含氯' : '检验用的硝酸银与氯离子可形成白色沉淀',
            solved,
            173
          ),
        186
      )
    return picture(
      tag(178, 23, '1-氯丁烷的连接关系', edge) +
        chainRow(
          180,
          71,
          ['H₃C', 'CH₂', 'CH₂', 'CH₂', 'Cl'],
          64,
          solved ? [ink, ink, ink, brick, brick] : []
        ) +
        (solved ? ellipse(276, 71, 59, 21, 'none', brick, 1.7) : '') +
        label(180, 132, '直接加硝酸银水溶液，无明显白色沉淀', ink) +
        note(
          solved ? '氯以共价键连在碳上，要先将它转化为氯离子' : '分清氯元素和溶液中的游离氯离子',
          solved,
          172
        ),
      185
    )
  })
  register('C18-1', 'C2024-浙江（1月）-11', (v, solved) => {
    if (v)
      return picture(
        tag(179, 23, '比较连溴碳旁边的碳是否带氢', edge) +
          [0, 1, 2]
            .map((i) => {
              const y = 61 + 45 * i
              const groups = [
                ['H₃C', 'CH₂', 'Br'],
                ['(CH₃)₃C', 'CH₂', 'Br'],
                ['(CH₃)₃C', 'Br'],
              ][i]
              return (
                chainRow(139, y, groups, 80, [], [], 15) +
                (solved ? label(291, y + 4, i === 1 ? '无邻氢' : '有邻氢', i === 1 ? brick : teal) : '')
              )
            })
            .join('') +
          note(
            solved ? '中间一行的相邻碳已连四个碳，不能脱去溴化氢' : '只考虑脱一分子溴化氢，碳骨架不重排',
            solved,
            189
          ),
        202
      )
    return picture(
      chainRow(179, 43, ['Br', 'CH₂', 'CH₂', 'Br'], 74, solved ? [brick, ink, ink, brick] : []) +
        arrow(179, 65, 179, 105, teal, 2.2) +
        (solved ? label(264, 88, '水解取代', teal) : '') +
        chainRow(179, 132, ['HO', 'CH₂', 'CH₂', 'OH'], 74, solved ? [teal, ink, ink, teal] : []) +
        note(solved ? '碳链不变，两端的溴分别被羟基取代' : '上方为原料，下方为目标有机物', solved, 172),
      185
    )
  })
  register('C18-2', 'C2026-北京-3', (v, solved) =>
    picture(
      [83, 262]
        .map((x, i) => {
          const a = x - (i ? 34 : 23),
            y = v ? 63 : 92
          return (
            label(x, 23, i ? '苯甲醇' : '苯酚', ink) +
            arRing(a, y, 27) +
            bond(a + 27, y, a + (i ? 106 : 83), y) +
            (i ? species(a + 64, y, 'CH₂', solved ? brick : ink, 14.5) : '') +
            species(a + (i ? 106 : 83), y, 'OH', solved ? teal : ink, 15) +
            (v
              ? cup(x, 160, '', solved ? (i ? '#ffecb7' : '#b780d3') : 'water', 91, 61, 0.67)
              : solved
                ? label(x, 151, i ? '醇羟基' : '酚羟基', teal)
                : '')
          )
        })
        .join('') +
        note(
          solved
            ? v
              ? '加入氯化铁，苯酚溶液显特征紫色'
              : '苯甲醇的羟基和苯环之间隔着一个亚甲基'
            : v
              ? '两杯均为低浓度水溶液，观察哪种试剂能区分'
              : '比较羟基直接连接的原子',
          solved,
          191
        ),
      204
    )
  )
  register('C18-2', 'C2022-湖北-2', (v, solved) => {
    if (v)
      return picture(
        tag(179, 21, '羧酸甲酯不变，只画酚羟基的转化', edge) +
          rep(3, (i) => {
            const y = 61 + i * 45
            return (
              chainRow(85, y, ['Ar', 'OH'], 61, solved ? [ink, brick] : [], [], 14.5) +
              arrow(149, y, 207, y, teal) +
              chainRow(268, y, ['Ar', 'OCH₃'], 66, solved ? [ink, teal] : [], [], 14.5)
            )
          }) +
          note(solved ? '不再有游离酚羟基，酚类特征显色消失' : 'Ar 表示与官能团相连的芳环部分', solved, 188),
        201
      )
    return picture(
      tag(180, 22, '0.20 mol 样品 · 只列含羟基的片段', edge) +
        [62, 180, 298]
          .map(
            (x, i) =>
              unitCard(
                x,
                55,
                101,
                i === 2 ? '醇羟基' : '酚羟基',
                i === 2 ? '—CH₂OH' : 'Ar—OH',
                i === 2 ? blue : teal,
                i === 2 ? ice : fog
              ) + label(x, 142, solved ? (i === 2 ? '不计入' : '0.20 mol') : '耗碱量？', edge, 13.5)
          )
          .join('') +
        note(
          solved ? '两个酚羟基都耗碱，每摩尔样品消耗 2 mol 碱' : 'Ar 表示芳环部分，三个片段在同一分子中',
          solved,
          175
        ),
      188
    )
  })
  register('C18-2', 'C2022-浙江（6月）-15', (v, solved) => {
    const x = 110,
      y = 101
    const subs = v ? ['OH', 'H', 'OH', 'R', 'H', 'H'] : ['OH', 'H', 'OH', 'H', 'H₃C', 'H']
    const spots = polygon(x, y, 49),
      keys = v ? [1, 5] : [1, 3, 5]
    return picture(
      skeleton(spots) +
        o(x, y, 25, 'none', edge, 1.6) +
        subs
          .map((s, i) => {
            const a = i * 60 - 90,
              [u, z] = xy(x, y, 82, a),
              [b, d] = xy(x, y, 38, a)
            const c = solved && keys.includes(i) ? brick : ink
            return (
              l(...spots[i], u, z, c, 2) +
              label(b, d + 4, String(i + 1), edge, 13) +
              species(u, z, s, c, 14.5)
            )
          })
          .join('') +
        (v
          ? unitCard(269, 45, 158, '4 号位的 R', '—CH₂CH＝CH₂', blue, ice)
          : unitCard(273, 56, 141, '酚羟基', '1、3 号位')) +
        (solved
          ? label(269, 131, v ? '取代 2 处' : '取代 3 处', brick) +
            (v ? label(269, 165, '另有双键加成', teal) : '')
          : label(271, 138, '哪些氢可被取代？', edge, 13.5)) +
        note(
          solved
            ? v
              ? '每分子两处环上取代，侧链再加成一分子溴'
              : '两组邻、对位重合，2、4、6 号位各计一次'
            : '按题设考查酚羟基的邻、对位',
          solved,
          211
        ),
      224
    )
  })
  register('C18-3', 'C2024-重庆-4', (v, solved) => {
    if (v)
      return processLine(
        [
          ['乙醛', '0.020 mol', blue, ice],
          ['转移 e⁻', ['0.040 mol']],
          ['析银', ['0.040 mol'], plum, lilac],
        ],
        ['每个失 2e⁻', 'Ag⁺ 得 1e⁻'],
        solved,
        solved ? '用析出银的物质的量乘 108 g/mol，得到 4.32 g' : '比较乙醛失去的电子数和银离子得到的电子数',
        '足量银氨溶液，乙醛完全反应',
        '银的摩尔质量为 108 g/mol'
      )
    return picture(
      ['乙醛', '丙酮', '乙醇']
        .map((s, i) => {
          const y = 37 + 55 * i
          return (
            label(49, y + 4, s, ink) +
            label(175, y + 4, ['CH₃CHO', 'CH₃COCH₃', 'CH₃CH₂OH'][i], solved && !i ? teal : ink, 16) +
            label(291, y + 4, solved ? (i ? '不含醛基' : '含醛基') : '？', solved && !i ? teal : edge)
          )
        })
        .join('') +
        note(
          solved ? '乙醛含醛基，能被氧化，同时析出金属银' : '只按有无能直接发生银镜反应的醛基判断',
          solved,
          186
        ),
      199
    )
  })
  register('C18-3', 'C2023-江苏-9', (v, solved) => {
    if (v)
      return picture(
        tag(180, 21, '共 0.10 mol 分子，析出 0.28 mol 银', edge) +
          unitCard(82, 53, 132, '苯甲醛', '每分子 1 个醛基', blue, ice) +
          unitCard(274, 53, 139, '苯二甲醛', '每分子 2 个醛基') +
          label(
            179,
            142,
            solved ? '共 0.14 mol 醛基，比 0.10 mol 多 0.04 mol' : '每摩尔醛基对应两摩尔银',
            edge,
            13.5
          ) +
          note(solved ? '额外的醛基都来自苯二甲醛' : '先用银的量反推混合物中醛基的总量', solved, 177),
        190
      )
    return picture(
      tag(179, 23, '苯环和甲氧基不变，比较另一端', edge) +
        chainRow(176, 60, ['H₃CO', 'C₆H₄', 'COOCH₃'], 85, solved ? [ink, ink, blue] : []) +
        vec(176, 80, 176, 118, '还原', 226, 104, teal) +
        chainRow(176, 141, ['H₃CO', 'C₆H₄', 'CHO'], 85, solved ? [ink, ink, teal] : []) +
        note(solved ? '右侧酯基转为醛基，产物可发生银镜反应' : '比较两种物质可供检验的官能团', solved, 181),
      194
    )
  })

  function esterParts(left, oxygen, right, solved, annotation) {
    return picture(
      tag(178, 23, annotation, edge) +
        bond(55, 104, 300, 104) +
        species(55, 104, left, ink, 16) +
        carbonyl(132, 104, 1, solved ? blue : ink) +
        species(213, 104, oxygen, oxygen === '¹⁸O' ? brick : solved ? teal : ink, 16) +
        species(300, 104, right, ink, 16) +
        (solved
          ? markCut(171, 104) + label(96, 147, '羧酸盐一侧', blue) + label(263, 147, '醇一侧', teal)
          : '') +
        note(
          solved
            ? oxygen === '¹⁸O'
              ? '标记氧与乙基保持相连，随乙醇离开'
              : '左段有三个碳，右段有一个碳，水解分别得盐和醇'
            : '比较酰基一侧和单键氧一侧的碳链',
          solved,
          181
        ),
      194
    )
  }
  register('C18-4', 'C2026-江西-5', (v, solved) => {
    if (v) return esterParts('H₃CCH₂', 'O', 'CH₃', solved, '酯的结构，加入足量氢氧化钠')
    return picture(
      [0, 1, 2]
        .map((i) => {
          const y = 50 + 65 * i
          return (
            (i < 2
              ? bond(60, y, 235, y) +
                bond(118, y, 118, y - 32, 2, edge, 5) +
                species(60, y, 'H₃C', ink, 15) +
                species(118, y, 'C', ink, 15) +
                species(118, y - 32, 'O', ink, 15) +
                species(177, y, i ? 'NH' : 'O', solved ? teal : ink, 15) +
                species(235, y, 'CH₃', ink, 15)
              : chainRow(147, y, ['H₃C', 'O', 'CH₃'], 88, [], [], 15)) +
            (solved ? label(303, y + 5, ['酯', '酰胺', '醚'][i], i ? edge : teal) : '')
          )
        })
        .join('') +
        note(
          solved ? '酯基中，羰基碳通过单键氧与另一个碳相连' : '都含氧，比较双键和单键分别连着什么原子',
          solved,
          214
        ),
      227
    )
  })
  register('C18-4', 'C2024-浙江（1月）-14', (v, solved) => {
    if (!v) return esterParts('H₃C', '¹⁸O', 'CH₂CH₃', solved, '乙酸乙酯，图中红色为标记氧')
    return picture(
      tag(179, 24, '0.15 mol 乙酸苯酯，氢氧化钠足量', edge) +
        unitCard(84, 61, 134, '第一步', '酯水解', blue, ice) +
        arrow(159, 87, 203, 87, teal) +
        unitCard(276, 61, 135, '第二步', '苯酚生成酚钠') +
        [84, 276].map((x) => label(x, 145, solved ? '耗碱 0.15 mol' : '耗碱量？', edge)).join('') +
        note(
          solved ? '水解和苯酚成盐都消耗碱，合计 0.30 mol' : '两个步骤中的氢氧化钠要分别考虑',
          solved,
          179
        ),
      192
    )
  })
  register('C18-5', 'C2025-山东-14', (v, solved) => {
    if (v) {
      const pts = polygon(91, 111, 53, 5)
      return picture(
        skeleton(pts) +
          bond(91, 58, 91, 18, 2, edge, 5) +
          species(91, 18, 'O', ink, 15) +
          pts.map(([x, y], i) => species(x, y, ['C', 'O', 'CH₂', 'H₂C', 'H₂C'][i], ink, 14.5)).join('') +
          (solved ? markCut(116, 76) : '') +
          arrow(168, 107, 206, 107, teal) +
          unitCard(277, 52, 135, '酸性水解', solved ? '同一条碳链' : '开链产物？') +
          (solved ? label(274, 145, 'HO(CH₂)₃COOH', teal, 15) : '') +
          note(
            solved ? '五元环有一个氧原子，开环后四个碳仍然相连' : '环中包括一个单键氧，羰基氧在环外',
            solved,
            187
          ),
        200
      )
    }
    return picture(
      tag(179, 24, 'C₄H₈O + X → 下方产物，无小分子离去', edge) +
        bond(71, 100, 278, 100) +
        bond(176, 56, 176, 144) +
        species(71, 100, 'HOCH₂', ink, 16) +
        species(176, 100, 'C', ink, 16) +
        species(278, 100, 'CHO', ink, 16) +
        [56, 144].map((y) => species(176, y, 'CH₃', ink, 16)).join('') +
        note(
          solved ? '产物是 C₅H₁₀O₂，分别减去原料中的碳、氢、氧' : '逐个基团数产物中的碳、氢、氧原子',
          solved,
          180
        ),
      193
    )
  })
  register('C18-5', 'C2023-北京-11', (v, solved) => {
    if (v)
      return processLine(
        [
          ['二醛', '0.15 mol', blue, ice],
          ['醛基', ['0.30 mol']],
          ['伯氨基', ['0.30 mol'], brick, warm],
        ],
        ['每个含 2 个', '一对一'],
        solved,
        solved ? '每个醛基消耗一个伯氨基，脱去一个水分子' : '原料 R 每分子只含一个伯氨基',
        '两个醛基各自完成一次缩合',
        solved ? '需要 0.30 mol 的 R，同时生成 0.30 mol 水' : '求 R 的用量和水的生成量'
      )
    return ledger(
      'K + L → M + 2H₂O，按原子种类记账',
      ['C', 'H', 'N', 'O'],
      [
        ['K', '3', '7', '3', '2'],
        ['M + 2 水', ['5'], ['9'], ['3'], ['4']],
        ['L', ['2'], ['2'], ['0'], ['2']],
      ],
      '先把两分子水计入产物，再减去 K 中的原子数',
      solved
    )
  })
  register('C18-5', 'C2022-湖南-19', (v, solved) => {
    if (v)
      return ledger(
        '分步追踪官能团，最终应保留醛基',
        ['醛基一端', '酯基一端', '试剂'],
        [
          ['第一步', ['缩醛'], ['酯基'], ['甲']],
          ['第二步', ['缩醛'], ['醇羟基'], ['乙']],
          ['第三步', ['醛基'], ['醇羟基'], ['丙']],
        ],
        '先把醛基转为耐还原的缩醛，酯基还原后再恢复醛基',
        solved
      )
    return picture(
      chainRow(118, 23, ['R', 'CHO'], 68, solved ? [blue, teal] : []) +
        arrow(152, 41, 152, 87, edge) +
        label(235, 68, '按已知规则', edge) +
        chainRow(186, 104, ['R', 'CH', 'CH', 'COOH'], 68, solved ? [blue, teal, ink, ink] : [], [1, 2, 1]) +
        chainRow(
          186,
          151,
          ['H₃CCH₂', 'CH', 'CH', 'COOH'],
          68,
          solved ? [blue, teal, ink, ink] : [],
          [1, 2, 1]
        ) +
        note(
          solved ? '左段 R 为乙基，与它直接相连的烯碳来自醛基' : '中间为规则给出的结构，下面是目标产物',
          solved,
          190
        ),
      203
    )
  })

  register('C19-1', 'C2022-天津-1', (v, solved) => {
    const unit = (x, y, c = 'ochre') => ball(x, y, 12, c)
    return picture(
      tag(179, 24, v ? '淀粉完全水解，比较前后的结构' : '人工合成的淀粉 · 局部示意', edge) +
        rep(8, (i) => {
          const x = 40 + i * 40,
            y = 70 + (i % 2 ? 9 : -9)
          return (i < 7 ? l(x, y, x + 40, 140 - y, edge, 3) : '') + unit(x, y)
        }) +
        (v
          ? arrow(179, 91, 179, 119, teal) +
            rep(8, (i) => unit(40 + i * 40, 142 + (i % 2 ? 9 : -9), 'jade')) +
            label(181, 182, '下方绿色球表示彼此独立的葡萄糖分子', edge, 13.5)
          : unit(75, 131) + label(202, 136, '每个黄球表示一个葡萄糖单元', ink, 13.5)) +
        note(
          solved
            ? v
              ? '长链结构已被破坏，碘液不再显特征蓝色'
              : '由许多葡萄糖单元连接，淀粉属于多糖'
            : v
              ? '水解完全后，加入碘液观察颜色'
              : '按结构分类，图中只截取一段链',
          solved,
          v ? 210 : 176
        ),
      v ? 223 : 189
    )
  })
  register('C19-1', 'C2026-江西-8', (v, solved) => {
    if (v)
      return picture(
        tag(180, 24, '果汁未经水解，还原糖检验呈阳性', edge) +
          ['葡萄糖', '麦芽糖', '蔗糖']
            .map((s, i) => {
              const x = 65 + 115 * i,
                a = solved && i < 2
              return unitCard(
                x,
                63,
                99,
                s,
                solved ? (i < 2 ? '阳性' : '阴性') : '？',
                a ? teal : edge,
                a ? fog : ice
              )
            })
            .join('') +
          label(180, 151, '可能含一种或多种糖', ink) +
          note(solved ? '葡萄糖、麦芽糖都可能使检验呈阳性' : '比较三种糖各自的检验现象', solved, 180),
        193
      )
    return picture(
      tag(179, 24, '淀粉水解后，取两份样品分别检验', edge) +
        [86, 271]
          .map(
            (x, i) =>
              label(x, 57, i ? '与新制氢氧化铜共热' : '加碘液', ink, 13.5) +
              cup(
                x,
                138,
                i ? sediment(4, 62, 95, 16, '#bb4e27', '#8d3118') : '',
                i ? '#e2eff3' : '#465aa9',
                102,
                66,
                0.8
              ) +
              label(x, 164, solved ? (i ? '出现还原糖' : '仍有淀粉') : i ? '砖红色沉淀' : '变蓝', edge)
          )
          .join('') +
        note(solved ? '两种证据同时出现，说明淀粉只水解了一部分' : '已排除其他还原性物质的干扰', solved, 195),
      208
    )
  })
  register('C19-2', 'C2024-北京-4', (v, solved) => {
    if (v) {
      const pts = polygon(101, 102, 60, 6, 0)
      return picture(
        skeleton(pts) +
          [1, 4]
            .map((i) => {
              const [x, y] = pts[i],
                z = y + (i === 1 ? 39 : -33)
              return (
                bond(x, y, x, z, 2, edge, 5) +
                species(x, z, 'O', ink, 15) +
                (solved ? l(x, y, ...pts[i + 1], teal, 3.3) : '')
              )
            })
            .join('') +
          pts.map(([x, y], i) => species(x, y, ['CH₂', 'C', 'NH', 'H₂C', 'C', 'NH'][i], ink, 14.5)).join('') +
          unitCard(271, 44, 138, '环状二肽', '两个肽键', blue, ice) +
          label(270, 137, solved ? '脱去两分子水' : '脱去多少水？', edge) +
          note(solved ? '连接一次再闭环一次，每次各脱去一分子水' : '两个甘氨酸形成一个环状二肽', solved, 222),
        235
      )
    }
    return picture(
      [92, 269].map((x, i) => chainRow(x, 54, ['H₂N', 'CH₂', 'COOH'], 53, [], [], 14.5)).join('') +
        t(180, 59, '+', ink, 18) +
        vec(180, 77, 180, 112, '脱一分子水', 246, 101, teal) +
        (solved
          ? chainRow(
              179,
              142,
              ['H₂N', 'CH₂', 'CO', 'NH', 'CH₂', 'COOH'],
              55,
              [teal, ink, blue, blue, ink, teal],
              [],
              14.5
            )
          : label(180, 147, '直链二肽，两端是什么？', ink)) +
        note(
          solved ? '中间蓝色部分是肽键，两端各保留一个游离基团' : '先数两个甘氨酸原有的氨基和羧基',
          solved,
          180
        ),
      193
    )
  })
  register('C19-2', 'C2022-北京-11', (v, solved) => {
    if (v)
      return picture(
        tag(180, 24, '直链六肽 · 按残基统计氮原子', edge) +
          rep(6, (i) => {
            const x = 46 + 53 * i
            return (
              (i < 5 ? l(x, 120, x + 53, 120, solved ? teal : edge, 3) : '') +
              modelAtom(x, 120, '1N', 15, 'azure')
            )
          }) +
          l(152, 104, 152, 78, gray, 1.8, '4 3') +
          modelAtom(152, 63, 'N', 14, 'ochre') +
          label(235, 68, '侧链额外的氮', edge, 13.5) +
          label(
            179,
            159,
            solved ? '氮共七个，连接共五处' : '每个蓝球代表一个残基，均含一个主链氮',
            edge,
            13.5
          ) +
          note(
            solved ? '只断开相邻残基间的五处肽键，需五分子水' : '虚线标出氮所在侧链，连接位置仅作示意',
            solved,
            189
          ),
        202
      )
    return picture(
      [9, 13]
        .map((n, i) => {
          const y = 52 + 99 * i
          return (
            rep(n, (j) => {
              const x = 193 + (j - (n - 1) / 2) * 22
              return (
                (j < n - 1 ? l(x, y, x + 22, y, solved ? teal : edge, 3) : '') +
                ball(x, y, 7, i ? 'azure' : 'jade')
              )
            }) + label(181, y + (i ? 31 : -27), solved ? n - 1 + ' 个肽键' : n + ' 个残基', edge)
          )
        })
        .join('') +
        l(193, 61, 193, 141, brick, 2.2, '4 3') +
        label(193, 105, 'S—S', brick, 14) +
        label(273, 106, '二硫键', brick, 13) +
        note(
          solved ? '肽键数是各链内部连接数之和，不计二硫键' : '只看残基间的连接，二硫键位置仅作示意',
          solved,
          211
        ),
      224
    )
  })
  function nucleoside(x, y, sugar, base, phosphate = false) {
    return (
      (phosphate
        ? l(x - 34, y, x - 94, y, edge, 2.2) +
          o(x - 107, y, 23, warm, honey, 1.6) +
          label(x - 107, y + 5, phosphate === true ? '磷酸' : phosphate, ink, 13)
        : '') +
      l(x + 30, y, x + 72, y, edge, 2.2) +
      poly([...polygon(x, y, 41, 5), xy(x, y, 41, -90)], teal, 1.8, fog) +
      label(x, y + 6, sugar, teal, 13.5) +
      chip(x + 71, y - 23, 81, 46, ice, 4) +
      label(x + 112, y + 5, base, blue, 13.5)
    )
  }
  register('C19-3', 'C2024-湖南-5', (v, solved) =>
    picture(
      tag(180, 23, v ? '一份含腺嘌呤的核苷酸' : '核苷与一磷酸核苷酸', edge) +
        nucleoside(168, 90, '五碳糖', v ? '腺嘌呤' : '碱基', v || solved ? true : '？') +
        (solved
          ? label(
              180,
              158,
              v ? 'DNA 含脱氧核糖，RNA 含核糖' : '碱基和五碳糖组成核苷，再接一个磷酸基团',
              teal,
              13.5
            )
          : '') +
        note(
          v
            ? solved
              ? '仅凭腺嘌呤和磷酸基团不能区分两类核酸'
              : '从三部分的组成判断是 DNA 还是 RNA'
            : solved
              ? '圆形表示一个磷酸基团'
              : '图中问号处还应补充哪部分？',
          solved,
          187
        ),
      200
    )
  )
  register('C19-3', 'C2025-黑吉辽蒙-10', (v, solved) => {
    if (v)
      return picture(
        tag(180, 24, '只看参与变化的四个碳', edge) +
          [0, 1]
            .map((i) => {
              const y = 71 + 60 * i
              return (
                chainRow(76, y, ['C', 'C'], 60, [], [2]) +
                bond(246, y, 306, y) +
                (i === 0
                  ? bond(246, 71, 246, 131, 1, solved ? teal : edge, 4, 2.5) +
                    bond(306, 71, 306, 131, 1, solved ? teal : edge, 4, 2.5)
                  : '') +
                species(246, y, 'C', ink, 16) +
                species(306, y, 'C', ink, 16)
              )
            })
            .join('') +
          arrow(129, 101, 219, 101, teal) +
          label(178, 85, '无小分子脱去', ink, 13) +
          note(
            solved ? '两条双键变为单键，另形成两条新单键并成环' : '两端碳原子上的其他基团均省略',
            solved,
            176
          ),
        189
      )
    return picture(
      [53, 144].map((y) => nucleoside(107, y, '糖', '碱基')).join('') +
        [201, 235].map((x) => l(x, 76, x, 121, solved ? teal : edge, 2.2)).join('') +
        label(289, 104, '两个新键', edge, 13.5) +
        note(solved ? '新增的两条碳碳键都在碱基之间' : '五边形表示脱氧核糖，两条横线为原连接', solved, 206),
      219
    )
  })

  function chainBrackets(x, y, u, two) {
    const top = y - 58,
      base = y + (two ? 58 : 24)
    return (
      p(
        'M' +
          (x + 11) +
          ' ' +
          top +
          'H' +
          x +
          'V' +
          base +
          'H' +
          (x + 11) +
          'M' +
          (u - 11) +
          ' ' +
          top +
          'H' +
          u +
          'V' +
          base +
          'H' +
          (u - 11),
        edge,
        2
      ) + label(u + 12, base + 4, 'n', ink, 14.5)
    )
  }
  function polymerUnit(x, y, sub, second = '', color = ink) {
    return (
      chainBrackets(x - 108, y, x + 108, !!second) +
      bond(x - 124, y, x + 124, y, 1, color, 4, 2.2) +
      bond(x + 41, y - 40, x + 41, second ? y + 41 : y) +
      species(x - 41, y, 'CH₂', color, 16) +
      species(x + 41, y, second ? 'C' : 'CH', color, 16) +
      species(x + 41, y - 40, sub, ink, 15) +
      (second ? species(x + 41, y + 41, second, ink, 15) : '')
    )
  }
  register('C20-1', 'C2023-河北-3', (v, solved) => {
    if (v)
      return picture(
        label(177, 22, '单体与聚合物的主链', edge) +
          chainRow(180, 48, ['H₂C', 'CH', 'Cl'], 68, [], [2, 1]) +
          arrow(155, 64, 155, 104, teal) +
          label(124, 87, '加聚', teal, 13) +
          (solved
            ? polymerUnit(180, 140, 'Cl', '', teal)
            : label(178, 128, '加聚后，氯原子连在哪里？', ink)) +
          note(solved ? '氯原子仍连在原来的碳上，作为侧基保留' : '只跟踪原双键上的两个碳和氯', solved, 202),
        215
      )
    return picture(
      polymerUnit(180, 69, 'CH₃', '', solved ? teal : ink) +
        (solved
          ? chainRow(180, 144, ['H₂C', 'CH', 'CH₃'], 72, [teal, teal, ink], [2, 1])
          : label(178, 145, '主链上的两个碳原来怎样相连？', edge)) +
        note(
          solved ? '恢复主链两碳之间的双键，甲基仍连在第二个碳上' : '已知由一种单烯烃直接加聚形成',
          solved,
          182
        ),
      195
    )
  })
  register('C20-1', 'C2024-河北-3', (v, solved) => {
    if (v)
      return picture(
        polymerUnit(180, 71, 'COOCH₃', '', solved ? teal : ink) +
          arrow(220, 113, 220, 145, teal) +
          label(278, 131, '侧基碱解', teal, 13) +
          label(220, 173, solved ? '—COO⁻' : '侧基变成什么？', edge, 15) +
          note(solved ? '酯基水解成羧酸盐，聚合物主链不变' : '只水解酯基，其他部分不发生反应', solved, 207),
        220
      )
    return picture(
      polymerUnit(180, 80, 'CH₃', 'COOCH₃', solved ? teal : ink) +
        (solved
          ? label(180, 165, 'H₂C＝C(CH₃)COOCH₃', teal, 16)
          : label(180, 165, '甲基和酯基连在哪个碳上？', edge)) +
        note(
          solved ? '保持两个侧基的位置，恢复原单体的碳碳双键' : '有机玻璃的主要成分，图示一个重复单元',
          solved,
          196
        ),
      209
    )
  })
  register('C20-2', 'C2026-河北-3', (v, solved) =>
    picture(
      tag(179, 24, v ? '未封端直链 · 两端各剩什么？' : '五个乳酸分子缩合为一条直链', edge) +
        (v
          ? chainRow(117, 97, ['HO', 'CH', 'COOH'], 72, solved ? [teal, ink, teal] : []) +
            bond(117, 89, 117, 56) +
            species(117, 56, 'CH₃', ink, 15) +
            label(117, 148, '乳酸', ink, 14) +
            unitCard(283, 71, 125, '链两端', solved ? '—OH、—COOH' : '？')
          : rep(5, (i) => {
              const x = 44 + 68 * i
              return (
                (i < 4
                  ? l(x, 91, x + 68, 91, solved ? teal : edge, 3.4) +
                    (solved ? label(x + 34, 128, '酯键', teal, 13) : '')
                  : '') +
                panel(x - 15, 76, 30, 30, 'ochre') +
                label(x, 96, String(i + 1), ink, 14)
              )
            }) + label(179, 157, '每个方块对应一个乳酸分子留下的单元', edge, 13.5)) +
        note(
          solved
            ? v
              ? '每形成一处酯键，消耗一个羟基和一个羧基'
              : '开链共四处连接，每处酯化脱去一分子水'
            : v
              ? '图中是缩聚前的乳酸，考虑成链时哪些基团会反应'
              : '只数相邻单元间的连接，不发生闭环',
          solved,
          187
        ),
      200
    )
  )
  register('C20-2', 'C2022-湖南-3', (v, solved) => {
    if (v) {
      const pts = polygon(98, 99, 56, 6, 0)
      return picture(
        skeleton(pts) +
          [1, 4]
            .map((i) => {
              const [x, y] = pts[i],
                z = y + (i === 1 ? 31 : -33)
              return (
                bond(x, y, x, z, 2, edge, 5) +
                species(x, z, 'O', ink, 15) +
                (solved ? l(x, y, ...pts[i + 1], teal, 3.3) : '')
              )
            })
            .join('') +
          [0, 3]
            .map((i) => {
              const [x, y] = pts[i],
                z = y + (i ? -41 : 41),
                u = x + (i ? -14 : 14)
              return bond(x, y, u, z) + species(u, z, 'CH₃', ink, 14.5)
            })
            .join('') +
          pts.map(([x, y], i) => species(x, y, ['CH', 'C', 'O', 'CH', 'C', 'O'][i], ink, 15)).join('') +
          unitCard(270, 52, 142, '乳酸', '相对分子质量 90') +
          label(270, 136, '水的相对分子质量为 18', edge) +
          (solved ? label(267, 170, '2 × 90 − 2 × 18', teal) : '') +
          note(
            solved
              ? '闭环还要脱去一分子水，环状二酯相对分子质量 144'
              : '两分子乳酸成环，右侧数值是相对分子质量',
            solved,
            211
          ),
        224
      )
    }
    return picture(
      tag(179, 22, 'n 个乳酸分子，形成单条未封端直链', edge) +
        unitCard(81, 55, 131, '乳酸', '相对分子质量 90', blue, ice) +
        unitCard(278, 55, 133, '水', '相对分子质量 18') +
        label(180, 144, solved ? '90n − 18(n − 1) = 738' : '所得直链相对分子质量为 738', ink, 14.5) +
        note(solved ? '未闭环，脱水次数比单体个数少一次' : '把总质量按单体和脱去的水分开核算', solved, 178),
      191
    )
  })

  register('C21-1', 'C2024-广西-3', (v, solved) => {
    if (v)
      return picture(
        volumetric(81, 151, 'water', 1.18, -9) +
          volumetric(280, 151, 'water', 1.18) +
          vec(125, 83, 232, 83, '摇匀后吸去', 178, 66, edge) +
          label(82, 176, '超过刻线', brick) +
          label(282, 176, '回到刻线', edge) +
          (solved ? label(180, 140, '浓度不变', teal) : '') +
          note(solved ? '吸出的溶液也带走了溶质，浓度仍偏低' : '比较吸去少量均匀溶液前后的浓度', solved, 205),
        218
      )
    return picture(
      cup(80, 147, sediment(4, 104, 110, 30, white), 'water', 118, 107, 0.8) +
        label(80, 24, '氯化钠已结晶', ink) +
        label(80, 95, '母液', edge) +
        label(80, 137, '晶体', edge) +
        (solved ? arrow(144, 95, 201, 95, teal) + label(174, 82, '过滤', teal, 13) : '') +
        unitCard(273, 29, 132, '固相', '氯化钠晶体', edge, ice) +
        unitCard(273, 104, 132, '液相', '含可溶性杂质') +
        note(solved ? '晶体留在滤纸上，母液大部分流过滤纸' : '让已析出的晶体与母液分开', solved, 186),
      199
    )
  })
  register('C21-1', 'C2022-湖南-15', (v, solved) => {
    if (v)
      return picture(
        tag(180, 24, '沉淀未洗净，随后干燥至恒重', edge) +
          [86, 274]
            .map(
              (x, i) =>
                p('M' + (x - 63) + ' 80q12 41 63 41t63 -41Z', glass, 1.9, white) +
                sediment(x - 38, 107, 76, 25, '#d6e6e3', edge) +
                (i
                  ? solved
                    ? rep(5, (j) => r(x - 30 + j * 13, 87 + (j % 2) * 4, 6, 6, honey))
                    : label(x, 97, '？', ink)
                  : r(x - 38, 83, 76, 9, '#93dfe6')) +
                label(x, 61, i ? '干燥后' : '干燥前', ink) +
                label(x, 151, i ? (solved ? '残留硫酸钠' : '称量值？') : '母液含硫酸钠', edge, 13.5)
            )
            .join('') +
          arrow(153, 93, 207, 93, teal) +
          note(
            solved ? '水分蒸发后，母液中的盐仍留在固体中' : '硫酸钡沉淀没有损失，图中只看固体表面',
            solved,
            184
          ),
        197
      )
    return processLine(
      [
        ['BaSO₄', '2.33 g', blue, ice],
        ['Ba²⁺', ['0.0100 mol']],
        ['原结晶盐', ['2.44 g'], brick, warm],
      ],
      ['按钡计', '一比一'],
      solved,
      solved ? '2.44 g 除以原样 2.50 g，质量分数为 97.6%' : '样品中只有二水氯化钡含钡',
      '用硫酸钡的质量反推原样中二水氯化钡的质量',
      '两种钡盐的摩尔质量依次为 233、244 g/mol'
    )
  })

  register('C22-1', 'C2025-海南-1', (v, solved) => {
    if (v)
      return picture(
        tag(180, 23, '判断光伏组件全生命周期的碳排放', edge) +
          unitCard(62, 61, 94, '制造', '原料运输', blue, ice) +
          arrow(113, 89, 131, 89, teal) +
          inkStation.pv(180, 114, 1.03) +
          arrow(228, 89, 246, 89, teal) +
          unitCard(298, 61, 94, '报废', '回收处理', blue, ice) +
          label(182, 143, '发电时不燃烧化石燃料', edge, 13.5) +
          note(solved ? '只了解发电阶段，还不能断定全部环节零排放' : '宣传语覆盖了哪些阶段？', solved, 175),
        188
      )
    return picture(
      r(10, 12, 340, 120, ice) +
        tint(0.85, cloud(31, 25, 1) + cloud(153, 18, 0.8)) +
        rep(4, (i) => panel(22 + i * 18, 100 - (i % 2) * 7, 24, 31, 'slate')) +
        rep(3, (i) => panel(34 + i * 19, 81 - (i % 2) * 10, 21, 25, 'slate')) +
        [154, 184]
          .map(
            (x) =>
              panel(x, 73, 22, 57, 'azure') +
              panel(x + 5, 65, 12, 9, 'slate') +
              panel(x + 3, 61, 16, 5, 'clay')
          )
          .join('') +
        inkStation.turbine(292, 130, 0.96) +
        shelf(10, 130, 350, 9) +
        ['煤', '天然气', '风']
          .map((s, i) => label(61 + 115 * i, 161, s, solved && i === 2 ? teal : ink, 14.5))
          .join('') +
        note(solved ? '风能可再生，煤和天然气属于化石能源' : '比较三种发电方式直接利用的能源', solved, 190),
      203
    )
  })
  register('C22-1', 'C2024-甘肃-15', (v, solved) => {
    if (v)
      return picture(
        tag(179, 23, '每批工艺的 CO₂ 变化，单位 kg', edge) +
          r(46, 57, 270, 27, teal) +
          t(181, 76, '烟气少排 180', white, 14) +
          (solved
            ? r(226, 91, 90, 26, brick) +
              t(271, 110, '用电多排 60', white, 13) +
              brace(46, 126, 226, '净减排 120', teal)
            : label(180, 116, '增加用电 120 kW·h', ink) +
              label(179, 145, '每度电排放 0.50 kg 二氧化碳', edge, 13.5)) +
          note(
            solved ? '用减少的烟气排放减去额外电力对应的排放' : '只考虑烟气和新增电力两个来源',
            solved,
            179
          ),
        192
      )
    return processLine(
      [
        ['干燥产品', '500 kg', blue, ice],
        ['CaCO₃', ['400 kg']],
        ['CO₂', ['176 kg'], brick, warm],
      ],
      ['80%', solved ? '× 44/100' : '按碳算'],
      solved,
      solved ? '碳原子一一对应，按两者的摩尔质量比换算' : '碳酸钙中的碳全部来自烟气中的二氧化碳',
      '按碳元素追踪烟气进入产品的质量',
      '碳酸钙、二氧化碳的摩尔质量分别是 100、44 g/mol'
    )
  })

  register('C23-1', 'C2025-江西-1', (v, solved) => {
    if (v)
      return picture(
        tag(179, 22, '核对包装正反面的信息', edge) +
          panel(45, 67, 85, 86, 'azure') +
          panel(60, 46, 55, 23, 'slate') +
          chip(53, 89, 69, 41, white) +
          t(87, 105, '不含任何', ink, 13) +
          t(87, 122, '化学物质', ink, 13) +
          chip(171, 48, 165, 107, ice) +
          t(253, 73, '成分表节选', edge, 14) +
          t(252, 105, solved ? '水 H₂O' : '水', ink, 14) +
          t(251, 134, solved ? '甘油 C₃H₈O₃' : '甘油', ink, 14) +
          note(
            solved
              ? '水与甘油都有确定的化学组成，宣传与成分表矛盾'
              : '只判断宣传是否属实，暂不判断产品安全性',
            solved,
            185
          ),
        198
      )
    const n = [2, 8, 8, 18, 18, 18, 18, 14, 14]
    const table = n
      .map((count, j) =>
        rep(count, (i) => {
          const k = j === 0 ? 17 * i : j < 3 && i > 1 ? 10 + i : j > 6 ? i + 2 : i
          return r(78 + 11.4 * k, 46 + j * 10 + (j > 6 ? 6 : 0), 9, 8, j > 6 ? blue : teal)
        })
      )
      .join('')
    return picture(
      tag(178, 22, '饮料广告声称含一千多种微量元素', edge) +
        (solved
          ? table + label(180, 165, '每格代表一种元素，共 118 种', edge, 13.5)
          : unitCard(84, 66, 144, '要核实', '微量元素种类') +
            unitCard(270, 66, 144, '可查阅', '元素周期表', blue, ice)) +
        note(solved ? '人体所需的微量元素只是已知元素中的一部分' : '这里的计数对象是元素', solved, 196),
      209
    )
  })
  register('C23-1', 'C2025-广西-5', (v, solved) => {
    if (v)
      return picture(
        tag(180, 23, '比较新样与再生样的吸水能力', edge) +
          [84, 274]
            .map(
              (x, i) =>
                rep(3, (j) => rep(5 - j, (k) => ball(x + 19 * (k - 2 + j / 2), 114 - 17 * j, 9, 'azure'))) +
                shelf(x - 62, 124, x + 62, 10) +
                label(x, 55, i ? '再生样' : '新样', ink) +
                label(x, 160, solved ? '比较单位干质量增重' : '已呈原色', edge, 13)
            )
            .join('') +
          note(
            solved ? '控制干质量、温湿度相同，吸湿至恒重后比较' : '颜色表示外观，图中颗粒只作示意',
            solved,
            190
          ),
        203
      )
    return picture(
      tag(180, 23, '用个别盐的性质推出所有离子化合物的性质？', edge, 13.5) +
        unitCard(83, 53, 138, '变色硅胶中的盐', '易溶于水') +
        unitCard(
          276,
          53,
          138,
          solved ? '硫酸钡' : '其他含离子键的盐',
          solved ? '难溶于水' : '一定易溶吗？',
          blue,
          ice
        ) +
        label(
          179,
          143,
          solved ? 'BaSO₄ 既含离子键，又难溶于水' : '需要什么样的事实才能否定推断？',
          edge,
          13.5
        ) +
        note(
          solved ? '只要存在一个反例，原来的全称判断就不能成立' : '先检查证据是否满足原推断的前提',
          solved,
          177
        ),
      190
    )
  })

  register('C24-1', 'C2025-云南-7', (v, solved) => {
    if (v)
      return picture(
        unitCard(73, 61, 119, '混合物', 'Si 和 MgO') +
          vec(140, 87, 218, 87, '稀盐酸处理', 178, 66, edge) +
          label(178, 113, '再过滤', edge, 13.5) +
          unitCard(284, 22, 118, '滤渣', solved ? 'Si' : '？', blue, ice) +
          unitCard(284, 103, 118, '滤液', solved ? '含 MgCl₂' : '？') +
          note(
            solved ? '镁转为可溶的氯化镁，硅在酸处理后仍为固体' : '题设条件下，硅不反应，氧化镁完全溶解',
            solved,
            185
          ),
        198
      )
    return picture(
      tag(180, 24, 'SiO₂ + 2Mg → Si + 2MgO', edge, 16) +
        [0, 1]
          .map((i) => {
            const y = 76 + i * 59
            return (
              modelAtom(57, y, i ? 'Mg' : 'Si', 16, i ? 'jade' : 'slate') +
              arrow(161, y, 213, y, edge) +
              label(119, y + 4, solved ? (i ? '0' : '+4') : '？', ink, 15) +
              label(252, y + 4, solved ? (i ? '+2' : '0') : '？', ink, 15) +
              (solved ? label(308, y + 4, i ? '升高' : '降低', i ? brick : teal) : '')
            )
          })
          .join('') +
        note(solved ? '镁的化合价升高，失电子，作还原剂' : '比较反应前后硅和镁的化合价', solved, 182),
      195
    )
  })
  register('C24-1', 'C2026-黑吉辽蒙-12', (v, solved) => {
    if (v)
      return ledger(
        '两种半反应间的电子守恒，单位 mol',
        ['Te₂²⁻', 'O₂', 'OH⁻', 'e⁻'],
        [
          ['氧化', '1', '—', '—', '2'],
          ['还原', '—', '1', '4', '4'],
          ['实际', '0.30', ['0.15'], ['0.60'], ['0.60']],
        ],
        '按相同的电子转移量换算氧气与氢氧根的量',
        solved
      )
    return picture(
      tag(180, 25, '钠均为 +1 价，比较碲的平均化合价', edge) +
        [80, 275]
          .map(
            (x, i) =>
              modelAtom(x - 20, 72, 'Na', 14, 'ochre') +
              modelAtom(x + 20, 72, 'Na', 14, 'ochre') +
              rep(i + 1, (j) => modelAtom(x + (j - i / 2) * 40, 110, 'Te', 14, 'slate')) +
              label(x, 152, i ? 'Na₂Te₂' : 'Na₂Te', ink, 15)
          )
          .join('') +
        vec(137, 100, 218, 100, '氧化', 179, 82, edge) +
        note(
          solved ? '碲由 −2 价升至平均 −1 价，每个碲平均失一个电子' : '每组只表示化学式中的原子个数比',
          solved,
          186
        ),
      199
    )
  })
  register('C24-1', 'C2022-辽宁-16', (v, solved) => {
    if (v)
      return picture(
        tag(179, 24, 'Bi + 3Fe³⁺ → Bi³⁺ + 3Fe²⁺', edge, 15) +
          unitCard(82, 50, 133, '原有 Bi³⁺', '0.40 mol', blue, ice) +
          unitCard(276, 50, 133, 'Fe³⁺', '0.30 mol') +
          label(
            179,
            138,
            solved ? '新增 Bi³⁺ 0.10 mol，合计 0.50 mol' : '金属铋反应后溶液中的三价铋有多少？',
            edge,
            13.5
          ) +
          note(
            solved ? '三价铋有九成转为 BiOCl，得到 0.45 mol' : '应在铋与铁离子反应后再按九成计算',
            solved,
            176
          ),
        189
      )
    const x = (u) => 29 + 32 * u
    return picture(
      tag(178, 24, '沉铋的 pH 为 2.8', edge) +
        arrow(31, 93, 328, 93, ink) +
        label(332, 80, 'pH', ink) +
        [2.8, 6.5, 8.1]
          .map((n, i) => {
            const u = x(n)
            return (
              l(u, 83, u, 103, edge, 2.1) +
              label(u, 123, String(n), ink) +
              label(u, 65, ['BiOCl 析出', 'Fe²⁺', 'Mn²⁺'][i], i ? edge : brick, 13.5)
            )
          })
          .join('') +
        label(
          180,
          154,
          solved ? 'pH = 2.8 时，二价铁和二价锰均留在溶液中' : '后两点表示相应离子开始沉淀的 pH',
          edge,
          13.5
        ) +
        note(
          solved ? '先将三价铁转为二价铁，减少铋产品中的杂质' : '三价铁在沉铋时也几乎完全沉淀',
          solved,
          184
        ),
      197
    )
  })
  register('C24-2', 'C2022-辽宁-13', (v, solved) => {
    if (v)
      return picture(
        unitCard(82, 29, 141, '待洗涤的沉淀', 'BaCO₃', blue, ice) +
          unitCard(82, 104, 141, '残留母液', 'NaCl、Na₂CO₃') +
          arrow(161, 95, 203, 95, teal) +
          unitCard(279, 69, 139, '检查氯离子', solved ? '末次洗涤液' : '取哪份液体？', brick, warm) +
          note(
            solved ? '先用稀硝酸除去碳酸根干扰，再加硝酸银' : '既要判断取样位置，也要考虑共存离子的影响',
            solved,
            185
          ),
        198
      )
    return picture(
      cup(91, 143, sediment(3, 108, 126, 22, white), 'water', 133, 111, 0.77) +
        label(91, 88, '上层清液', ink) +
        label(90, 137, 'BaCO₃', ink, 13) +
        unitCard(267, 60, 144, '检验 Ba²⁺', solved ? '取少量清液' : '取样后加什么？') +
        (solved ? arrow(135, 82, 191, 82, teal) + label(265, 148, '再加碳酸钠', teal) : '') +
        note(
          solved ? '没有新沉淀时，可按课堂观察标准判断沉淀完全' : '已静置分层，要判断钡离子是否沉淀完全',
          solved,
          180
        ),
      193
    )
  })
  register('C24-2', 'C2022-海南-15', (v, solved) => {
    if (v)
      return processLine(
        [
          ['应得质量', '10.0 g', blue, ice],
          ['实收晶体', ['9.40 g']],
          ['称量值', ['9.60 g'], brick, warm],
        ],
        ['损失 0.60 g', '附液 0.20 g'],
        solved,
        solved ? '附着的洗液计入称量，表观回收率为 96%' : '把晶体损失和未挥发洗液的影响分开考虑',
        '胆矾晶体的质量变化',
        '表观回收率按称量值与应得质量之比计算'
      )
    return picture(
      tag(180, 22, '洗去胆矾表面的酸性母液', edge) +
        [0, 1]
          .map((i) => {
            const x = 82 + i * 193
            return (
              unitCard(x, 57, 141, i ? '乙醇' : '水', i ? '胆矾难溶' : '胆矾易溶', blue, ice) +
              label(x, 145, i ? '和水互溶' : '母液的溶剂', edge)
            )
          })
          .join('') +
        note(
          solved ? '少量冷乙醇快速洗涤，兼顾洗除母液与减少损失' : '洗涤液既要带走母液，又要少溶解晶体',
          solved,
          179
        ),
      192
    )
  })
  register('C24-2', 'C2022-湖北-18', (v, solved) => {
    if (v)
      return ledger(
        '碳酸锂在两种温度下的溶解量，单位 g',
        ['冷水', '热水', '差值'],
        [
          ['水 100 g', '1.3', '0.8', ['0.5']],
          ['水 20 g', ['0.26'], ['0.16'], ['0.10']],
          ['比例', ['1/5'], ['1/5'], ['1/5']],
        ],
        '同为饱和时，溶解量随用水质量按比例变化',
        solved
      )
    return picture(
      label(180, 22, '游离碳酸根浓度 c，单位 mol/L', edge) +
        unitCard(85, 55, 145, 'CaCO₃', '溶度积 3 × 10⁻⁹') +
        unitCard(275, 55, 145, 'Li₂CO₃', '溶度积 8 × 10⁻⁴', blue, ice) +
        label(85, 143, solved ? 'c ≥ 3 × 10⁻⁴' : '钙离子须达标', edge) +
        label(275, 143, solved ? 'c < 2 × 10⁻²' : '锂离子不起沉', edge) +
        note(
          solved ? '左侧给下限，右侧给上限，同时满足才可除钙保锂' : '注意两个溶度积中金属离子浓度的指数',
          solved,
          179
        ),
      192
    )
  })
  register('C24-3', 'C2024-湖南-8', (v, solved) => {
    const alum = (x, cloudy) =>
      cup(
        x,
        140,
        cloudy
          ? rep(5, (i) =>
              g(
                17 + 19 * i,
                81 - (i % 2) * 5,
                fill(
                  [
                    [0, -10],
                    [9, 0],
                    [0, 9],
                    [-9, 0],
                  ],
                  ivory
                ) +
                  poly(
                    [
                      [0, -10],
                      [9, 0],
                      [0, 9],
                      [-9, 0],
                      [0, -10],
                    ],
                    sea,
                    1.6
                  )
              )
            )
          : '',
        'water',
        111,
        96,
        0.77
      )
    if (v)
      return picture(
        tag(180, 22, '同温下充分平衡，两份均有固体共存', edge) +
          [86, 271]
            .map(
              (x, i) =>
                alum(x, true) +
                label(x, 95, i ? '未加晶种' : '加过晶种', ink, 14) +
                label(x, 165, solved ? '母液饱和' : '母液浓度？', edge, 13.5)
            )
            .join('') +
          note(
            solved ? '晶种影响结晶快慢，同温平衡后的母液浓度相同' : '起初为两份相同的过饱和明矾溶液',
            solved,
            193
          ),
        206
      )
    return picture(
      tag(181, 23, '过饱和明矾溶液，温度已稳定', edge) +
        alum(80, false) +
        alum(280, true) +
        label(79, 95, '仍澄清', ink) +
        label(280, 95, '目标', ink) +
        vec(144, 99, 216, 99, solved ? '加晶种' : '？', 179, 77, teal) +
        note(solved ? '加入少量明矾晶种，为晶体生长提供起点' : '如何让溶质更容易开始结晶？', solved, 176),
      189
    )
  })
  register('C24-3', 'C2025-北京-8', (v, solved) => {
    if (v)
      return ledger(
        '析出晶体 x 克，质量单位为 g',
        ['无水盐', '水'],
        [
          ['原来', '50', '100'],
          ['晶体', ['0.80x'], ['0.20x']],
          ['母液', ['50 − 0.80x'], ['100 − 0.20x']],
        ],
        '母液中，无水盐的质量为水质量的四分之一',
        solved
      )
    return picture(
      tag(178, 23, '100 g 水 · 降温后的两种溶解上限', edge) +
        [0, 1]
          .map((i) => {
            const y = 70 + i * 63,
              n = i ? 55 : 34,
              z = i ? 40 : 36,
              k = 4.4,
              x = 70 + k * z
            return (
              label(33, y + 4, i ? '盐乙' : '盐甲', ink) +
              r(70, y - 11, n * k, 22, teal) +
              t(109, y + 5, n + ' g', white, 13.5) +
              (solved && i ? r(x, y - 11, 15 * k, 22, rust) + t(x + 33, y + 5, '15 g', white, 13.5) : '') +
              l(x, y - 18, x, y + 18, brick, 2.2) +
              label(x, y + 32, z + ' g', brick, 13)
            )
          })
          .join('') +
        note(solved ? '甲未达上限，乙超出上限的 15 g 析出' : '色条为原有质量，红线标记溶解上限', solved, 190),
      203
    )
  })

  register('C25-1', 'C2022-浙江（1月）-3', (v, solved) =>
    picture(
      label(177, 22, '气流从左到右，最后一个装置称重', edge) +
        r(23, 81, 304, 13, ice) +
        [0, 1, 2]
          .map((i) => {
            const x = 62 + i * 119
            return (
              unitCard(
                x,
                62,
                91,
                ['气流', '干燥管', '称量管'][i],
                i === 0
                  ? 'CO₂、H₂O'
                  : i === 1
                    ? v
                      ? '水未除尽'
                      : solved
                        ? '无水 CaCl₂'
                        : '选填料'
                    : v
                      ? solved
                        ? '两者均吸收'
                        : '测 CO₂'
                      : '吸收 CO₂',
                i === 1 ? teal : blue,
                i === 1 ? fog : ice
              ) + (i === 2 ? '' : arrow(x + 49, 88, x + 69, 88, edge, 2, 6))
            )
          })
          .join('') +
        label(
          179,
          146,
          v ? (solved ? '增重包括水蒸气的质量' : '干燥后仍有少量水蒸气') : '先除尽水蒸气，再吸收二氧化碳',
          edge,
          13.5
        ) +
        note(
          solved
            ? v
              ? '若将全部增重计作二氧化碳，测量值会偏大'
              : '无水氯化钙吸水，通常不消耗二氧化碳'
            : '原气流仅含二氧化碳和水蒸气',
          solved,
          178
        ),
      191
    )
  )
  register('C25-1', 'C2022-福建-12', (v, solved) => {
    if (v)
      return processLine(
        [
          ['原有 CO', '0.100 mol', blue, ice],
          ['未反应 CO', ['0.020 mol']],
          ['称得 CO₂', '0.88 g', brick, warm],
        ],
        ['反应后', '全部转化'],
        solved,
        solved ? '末端二氧化碳只来自剩余一氧化碳，转化率 80%' : '原反应产生的二氧化碳已经除尽',
        '只看原反应剩余的一氧化碳',
        '二氧化碳的摩尔质量为 44 g/mol'
      )
    return picture(
      tag(179, 23, '停料后管内仍有未反应气体', edge) +
        r(85, 76, 203, 25, ice) +
        l(85, 76, 287, 76, edge, 1.8) +
        l(85, 101, 287, 101, edge, 1.8) +
        rep(4, (i) => ball(122 + i * 29, 88 + (i % 2 ? 4 : -3), 6, 'ochre')) +
        unitCard(60, 62, 87, '反应区', '已停料') +
        unitCard(292, 62, 113, '末端', '测未反应量', blue, ice) +
        label(170, 139, '黄色球表示滞留的未反应气体', edge, 13.5) +
        note(
          solved ? '未反应量测得偏小，相减得到的转化量偏大' : '按投料量减去末端测得量，结果会怎样？',
          solved,
          174
        ),
      187
    )
  })
  register('C25-2', 'C2023-海南-17', (v, solved) => {
    if (v)
      return processLine(
        [
          ['标准液', '3.00 mL', blue, ice],
          ['Cr₂O₇²⁻', ['0.0300']],
          ['Fe²⁺', ['0.180'], brick, warm],
        ],
        ['用浓度', '1 ∶ 6'],
        solved,
        solved ? '一份重铬酸根对应六份亚铁离子' : '一份试液中的亚铁离子恰好被完全氧化',
        '重铬酸钾标准液浓度为 0.0100 mol/L',
        '后两栏表示物质的量，单位 mmol'
      )
    return picture(
      tag(177, 22, '平行滴定耗液量，单位 mL', edge) +
        [2.71, 2.92, 2.73]
          .map((n, i) => {
            const x = 67 + 113 * i
            return (
              unitCard(
                x,
                52,
                99,
                '第' + (i + 1) + '次',
                n.toFixed(3),
                i === 1 ? brick : teal,
                i === 1 ? warm : fog
              ) + label(x, 133, i === 1 ? '已滴过量' : solved ? '取用' : '待核对', i === 1 ? brick : edge, 13)
            )
          })
          .join('') +
        note(
          solved ? '第一次与第三次相差 0.020 mL，符合要求' : '两次有效读数相差不超过 0.030 mL 才可取平均',
          solved,
          170
        ),
      183
    )
  })
  register('C25-2', 'C2025-黑吉辽蒙-12', (v, solved) => {
    const ns = v ? [12, 8] : [8, 5],
      step = 236 / ns[0]
    return picture(
      tag(181, 23, '硫代硫酸钠标准液的消耗体积', edge) +
        ns
          .map((n, i) => {
            const y = 57 + 51 * i
            return (
              label(39, y + 18, v ? (i ? '水样' : '空白') : i ? '乙' : '甲', ink) +
              r(73, y, n * step, 25, i ? teal : blue) +
              t(133, y + 18, n.toFixed(1) + ' mL', white, 14) +
              (i && v && solved ? brace(73 + n * step, 123, 309, '4.0 mL', brick) : '')
            )
          })
          .join('') +
        note(
          solved
            ? v
              ? '差值对应原 100 mL 水样消耗的氧化剂'
              : '乙用标准液少，剩余氧化剂少，原来消耗得更多'
            : v
              ? '空白与水样均为 100 mL，取两组耗液量之差'
              : '剩余氧化剂越多，滴定消耗的标准液越多',
          solved,
          181
        ),
      194
    )
  })
  register('C25-3', 'C2024-甘肃-9', (v, solved) => {
    if (v)
      return picture(
        tag(179, 22, '某种无色气体使溴水褪色', edge) +
          ['乙烯', '二氧化硫', '氮气']
            .map((s, i) => {
              const x = 64 + i * 116
              return (
                label(x, 56, s, ink) +
                cup(x, 137, '', solved && i < 2 ? 'water' : '#ffbc7f', 85, 67, 0.75) +
                label(x, 162, solved ? (i < 2 ? '褪色' : '颜色保留') : '加入气体前', edge, 13)
              )
            })
            .join('') +
          note(
            solved ? '乙烯可与溴加成，二氧化硫也能使溴水褪色' : '比较三种候选气体可能产生的现象',
            solved,
            192
          ),
        205
      )
    return picture(
      tag(180, 24, '检验无色水溶液的酸碱性', edge) +
        r(29, 70, 108, 36, '#6caee4') +
        r(222, 70, 108, 36, '#ef8a7c') +
        vec(144, 88, 215, 88, '接触溶液', 178, 72, edge) +
        label(84, 135, '蓝色石蕊试纸', ink) +
        label(276, 135, '试纸变红', brick) +
        note(
          solved ? '可判断溶液呈酸性，溶质的种类仍需另外检验' : '只根据这一步现象，能确定什么？',
          solved,
          169
        ),
      182
    )
  })
  register('C25-3', 'C2024-江西-6', (v, solved) => {
    if (v)
      return picture(
        tag(178, 23, '白色固体只有以下两种可能', edge) +
          unitCard(82, 54, 136, '单一成分', 'NaOH') +
          unitCard(275, 54, 152, '混合物', 'NaOH 和 Na₂CO₃', blue, ice) +
          label(180, 140, solved ? '只有碳酸钠遇过量盐酸能产生 CO₂' : '怎样通过补充证据区分？', edge) +
          note(
            solved ? '产生的气体能使澄清石灰水变浑浊' : '既要检查反应现象，也要考虑两种候选成分',
            solved,
            173
          ),
        186
      )
    return picture(
      tag(180, 21, '氢氧化钠溶液久置后，瓶口有白色固体', edge) +
        p('M66 40V70L39 88V154H144V88L117 70V40', glass, 2.1, white) +
        r(42, 104, 98, 47, '#c4eeef') +
        l(62, 40, 121, 40, edge, 2.5) +
        rep(9, (i) => o(66 + 6 * i, 37 + (i % 3) * 2, 4, white, gray, 0.9)) +
        label(91, 133, 'NaOH 溶液', ink, 13) +
        vec(246, 49, 128, 49, solved ? 'CO₂' : '空气', 269, 54, edge) +
        label(253, 112, solved ? '还可能生成 Na₂CO₃' : '只有蒸发吗？', edge, 13.5) +
        note(solved ? '氢氧化钠能与空气中的二氧化碳反应' : '水分蒸发和与空气接触都需考虑', solved, 185),
      198
    )
  })
  register('C25-3', 'C2023-北京-19', (v, solved) => {
    if (v)
      return picture(
        tag(180, 22, '要验证的是氧气是否参与变蓝过程', edge) +
          [83, 276]
            .map(
              (x, i) =>
                cup(x, 125, '', 'water', 112, 77, 0.74) +
                label(x, 98, '无色样品', ink) +
                label(x, 151, solved ? (i ? '接触氧气' : '保持无氧') : '条件待选', edge)
            )
            .join('') +
          note(
            solved ? '同一份样品等分，同温同量，只改变有无氧气' : '已排除其他氧化剂与有色杂质',
            solved,
            181
          ),
        194
      )
    return picture(
      tag(180, 22, '原样与观察时的价态一定相同吗？', edge) +
        cup(70, 134, '', 'water', 90, 81, 0.75) +
        cup(288, 134, '', '#364e9b', 90, 81, 0.75) +
        label(70, 159, '原样无色', ink, 13.5) +
        label(288, 159, '变深蓝色', blue, 13.5) +
        vec(121, 95, 236, 95, '加氨水，接触空气', 178, 77, edge) +
        (solved ? label(179, 125, 'Cu(I) → Cu(II)', teal, 13.5) : '') +
        note(solved ? '空气可将一价铜氧化为二价铜，不能据此倒推原样' : '二价铜氨配离子呈深蓝色', solved, 190),
      203
    )
  })

  register('C26-1', 'C2025-黑吉辽蒙-9', (v, solved) =>
    ledger(
      '按一个 W 折算，组成 NaₓWO₃',
      ['Na', 'W', 'O'],
      [
        ['个数', v ? ['0.75'] : '0.60', '1', '3'],
        ['化合价', '+1', v ? '+5.25' : ['+5.40'], '−2'],
        ['价数和', [v ? '+0.75' : '+0.60'], [v ? '+5.25' : '+5.40'], ['−6']],
      ],
      v ? '钠位点占有率为 75%，余下的 25% 为空缺' : '把平均个数与相应化合价相乘，三项相加为零',
      solved
    )
  )
  register('C26-1', 'C2023-辽宁-14', (v, solved) => {
    if (v)
      return ledger(
        '每个 Li₃OCl 原有三个锂位点',
        ['Mg²⁺', 'Li⁺', '空缺'],
        [
          ['个数', 'x', ['3 − 2x'], ['x']],
          ['电荷', ['+2x'], ['3 − 2x'], '0'],
          ['占比', ['x/3'], ['1 − 2x/3'], ['x/3']],
        ],
        '先使总正电荷等于三，再用总位点数减去已占的位置',
        solved
      )
    return picture(
      rep(100, (i) => {
        const x = 23 + 15 * (i % 10),
          y = 19 + 15 * Math.floor(i / 10)
        return i < 10
          ? ball(x, y, 6, 'ochre')
          : !solved
            ? o(x, y, 5.7, ice, line, 1.25)
            : i < 90
              ? ball(x, y, 5.5, 'jade')
              : o(x, y, 5.7, 'none', brick, 1.7)
      }) +
        label(259, 26, '原有 100 个锂位点', ink, 13.5) +
        latticeKey(67, 'Mg²⁺ · 10 个', 'ochre', 204) +
        (solved
          ? latticeKey(103, 'Li⁺ · 80 个', 'jade', 204) +
            o(204, 134, 6.2, 'none', brick, 1.7) +
            label(256, 139, '空缺 10 个', brick, 13.5)
          : label(263, 111, '其他位点如何分配？', edge, 13)) +
        note(
          solved ? '每个镁带两份正电荷，图中只表示数量' : '每个小圆表示一个位置，不表示晶体中的实际坐标',
          solved,
          187
        ),
      200
    )
  })
  register('C26-2', 'C2024-北京-7', (v, solved) => {
    if (v)
      return picture(
        tag(179, 23, '放热可逆反应，实际生产时间有限', edge) +
          unitCard(82, 56, 136, '平衡转化率', '降温通常提高', blue, ice) +
          unitCard(276, 56, 138, '反应速率', solved ? '降温通常减慢' : '降温会怎样？') +
          label(180, 150, '还要考虑催化剂的适用温度', edge) +
          note(
            solved ? '温度过低，有限时间内的实际产量可能更低' : '要比较理想平衡结果与实际产量',
            solved,
            181
          ),
        194
      )
    return picture(
      tag(178, 22, '2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', ink, 15) +
        (solved
          ? axis(44, 156, 318, 53, 't', '') +
            label(48, 41, '转化率', ink, 13.5) +
            dash(43, 71, 294, 71, gray) +
            curve((t) => [45 + t, 71 + 85 * Math.exp(-t / 25)], 0, 260, teal, 2.2) +
            curve((t) => [45 + t, 71 + 85 * Math.exp(-t / 59)], 0, 260, brick, 2.2) +
            label(114, 58, '加催化剂', teal, 13) +
            label(174, 114, '未加催化剂', brick, 13)
          : unitCard(82, 66, 131, '甲组', '未加催化剂', blue, ice) +
            unitCard(274, 66, 131, '乙组', '加合适催化剂')) +
        note(
          solved ? '示意起初无产物时，催化剂使体系更快接近平衡' : '温度、压强和起始组成均相同',
          solved,
          191
        ),
      204
    )
  })
  register('C26-2', 'C2026-山东-10', (v, solved) =>
    picture(
      label(179, 24, v ? '按投入碳原子总数比较甲烷收率' : '理论平衡转化率为 80%', edge) +
        [0, 1]
          .map((i) => {
            const y = 54 + i * 64,
              k = v ? (i ? 0.75 : 0.9) : i ? 0.6 : 0.72
            const w = 285,
              sel = i ? 0.8 : 0.6
            return (
              label(29, y + 17, i ? '乙' : '甲', ink) +
              r(55, y, w, 23, ice) +
              r(55, y, k * w, 23, teal) +
              (v && solved ? r(55, y, k * sel * w, 23, blue) : '') +
              t(115, y + 17, v && solved ? (i ? '60%' : '54%') : Math.round(k * 100) + '%', white, 14) +
              (!v ? l(55 + w * 0.8, y - 5, 55 + w * 0.8, y + 28, brick, 2.2) : '') +
              (v
                ? label(
                    189,
                    y + 44,
                    i ? '已转化的碳有 80% 进入甲烷' : '已转化的碳有 60% 进入甲烷',
                    edge,
                    13.5
                  )
                : solved
                  ? label(207, y + 44, i ? '相差 20 个百分点' : '相差 8 个百分点', brick, 13.5)
                  : '')
            )
          })
          .join('') +
        note(
          solved
            ? v
              ? '蓝色为甲烷收率，等于转化率乘目标碳所占比例'
              : '红线为平衡值，两组都没有到达'
            : v
              ? '深色条表示二氧化碳转化率，两组投料相同'
              : '实测时刻相同，红线标出相同条件下的平衡值',
          solved,
          193
        ),
      206
    )
  )
  register('C26-2', 'C2022-江苏-13', (v, solved) => {
    if (v)
      return ledger(
        '每组投乙醇 1 mol，产氢量单位 mol',
        ['主反应产氢', '副反应耗氢', '净产氢'],
        [
          ['甲', ['5.40'], ['0.60'], ['4.80']],
          ['乙', ['5.10'], ['0.10'], ['5.00']],
          ['甲 − 乙', ['0.30'], ['0.50'], ['−0.20']],
        ],
        '甲的主反应产氢更多，乙的净产氢量更大',
        solved
      )
    return picture(
      tag(179, 24, '投入乙醇 1.0 mol，转化率 80%', edge) +
        unitCard(84, 56, 145, '主反应产氢', solved ? '4.8 mol' : '每份乙醇产 6 份氢') +
        t(180, 88, '−', edge, 18) +
        unitCard(276, 56, 147, '副反应耗氢', solved ? '0.40 mol' : '每份 CO 耗 1 份氢', blue, ice) +
        label(179, 148, solved ? 'CO 共 1.6 × 25% = 0.40 mol' : '含碳气体中，CO 摩尔分数为 25%', edge) +
        note(
          solved ? '主反应产氢减去副反应耗氢，得到 4.4 mol' : '只发生两种反应，含碳气体指 CO₂ 和 CO',
          solved,
          181
        ),
      194
    )
  })

  return (item, variant = false, solved = false, skillId = '') => {
    const bySkillId = scenes[item?.key]
    const id = skillId || item?.ids.find((key) => bySkillId?.[key])
    const draw = bySkillId?.[id]
    if (!draw) return ''
    const task = examLinks[id][item.key][variant ? 'variant' : 'drill']
    const { body, height } = draw(variant, solved)
    if (!body) return ''
    const raw = fieldPlate(task.caption + (solved ? ' · 解题图' : ' · 条件图'), body, height)
    return typeof pixelFigures === 'undefined' ? raw : pixelFigures.transform(raw)
  }
})()
