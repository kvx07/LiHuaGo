'use strict'

// 图中数据为独立示例。每个图解均带可访问标题与文字说明。
function conceptChemistry(s) {
  if (fieldFigures[s.id]) return fieldLesson(s)
  const ink = '#1b3536',
    green = '#106a60',
    red = '#b44b25',
    pale = '#e8f3ef',
    warm = '#fbece3',
    line = '#b4c9c3',
    white = '#fff'
  const esc = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const t = (x, y, v, c = ink, size = 14, align = 'middle') =>
    v === ''
      ? ''
      : '<text x="' +
        x +
        '" y="' +
        y +
        '" fill="' +
        c +
        '" font-size="' +
        size +
        '" text-anchor="' +
        align +
        '">' +
        esc(v) +
        '</text>'
  const p = (d, c = ink, w = 1.6, dash = 'none') =>
    '<path d="' +
    d +
    '" fill="none" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="' +
    dash +
    '"/>'
  const rect = (x, y, w, h, c = pale, edge = 'none', r = 2) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="' +
    c +
    '" stroke="' +
    edge +
    '" rx="' +
    r +
    '"/>'
  const dot = (x, y, r = 4, c = green, edge = 'none') =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + edge + '"/>'
  const a = (x, y, u, v, c = ink) =>
    p('M' + x + ' ' + y + 'L' + u + ' ' + v, c) +
    '<path transform="translate(' +
    u +
    ' ' +
    v +
    ') rotate(' +
    (Math.atan2(v - y, u - x) * 180) / Math.PI +
    ')" d="M0 0L-7 -3V3Z" fill="' +
    c +
    '"/>'
  const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const bottom = (v) => t(180, 145, v, green)
  const guide = (d) => p(d, line, 1.2, '4 4')
  const axes = (x, y, u, v) => a(x, y, u, y) + a(x, y, x, v)
  const shift = (x, y, body) => '<g transform="translate(' + x + ' ' + y + ')">' + body + '</g>'
  const frame = (name, body) =>
    '<div class="chem-figure concept-chemistry" style="width:100%;max-width:480px;margin:16px auto;background:white;break-inside:avoid"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="知识图解，' +
    esc(name) +
    '" viewBox="0 0 360 192" style="display:block;width:100%;height:auto;font-family:inherit"><title>知识图解 · ' +
    esc(name) +
    '</title>' +
    rect(0, 0, 360, 192, white) +
    t(12, 21, '知识图解', green, 13, 'start') +
    p('M78 10V23', line, 1) +
    t(90, 21, name, ink, 14, 'start') +
    p('M12 31H348', line, 1) +
    shift(0, 35, body) +
    '</svg></div>'
  const bead = (x, y, label, c = green, r = 16) =>
    dot(x, y, r, c === green ? pale : warm, c) + t(x, y + 5, label, c)
  const cup = (x, y, w, h, fill = pale) =>
    rect(x + 1, y + 12, w - 2, h - 13, fill) +
    shift(x, y, p('M0 0V' + h + 'H' + w + 'V0') + p('M0 12H' + w, line, 1))
  const split = guide('M180 10V119')
  const flask = (x, y, c) =>
    shift(
      x,
      y,
      p('M-10 0V36L-36 82Q-38 90-30 90H30Q38 90 36 82L10 36V0') +
        '<path d="M-9 19Q0 25 9 19V36L35 82Q37 89 30 89H-30Q-37 89-35 82L-9 36Z" fill="' +
        c +
        '"/>' +
        p('M-16 22H16', green, 1)
    )
  const benzene = (x, y) => shift(x, y, p('M-24 0L-12 -21H12L24 0L12 21H-12Z') + dot(0, 0, 14, 'none', green))
  const atomRow = (x, y, n, c) => many(n, (i) => dot(x + 15 * i, y, 5, c))
  const cube = (body = '') =>
    shift(
      42,
      40,
      p('M0 0L38 -24H117V55L79 79M79 0L117 -24') +
        guide('M0 79L38 55V-24M38 55H117') +
        p('M0 0H79V79H0Z') +
        body
    )
  const corners = () =>
    many(8, (i) => dot(79 * (i % 2) + 38 * (i >> 2), 79 * ((i >> 1) % 2) - 24 * (i >> 2), 5, green, white))
  switch (s.id) {
    case 'C01-1':
      return frame(
        '按粒子直径区分分散系',
        many(
          3,
          (i) =>
            t(75 + i * 105, 23, ['溶液', '胶体', '浊液'][i]) +
            many([10, 4, 2][i], (j) =>
              dot(
                56 + 105 * i + (j % [5, 2, 2][i]) * [10, 31, 34][i],
                i === 2 ? 57 : 47 + 20 * Math.floor(j / [5, 2, 2][i]),
                [1.7, 6, 14][i],
                i === 1 ? red : green
              )
            )
        ) +
          a(22, 91, 341, 91) +
          p('M126 82V99M233 82V99', red, 2) +
          t(126, 117, '1 nm', red) +
          t(233, 117, '100 nm', red) +
          bottom('直径从左向右增大，图中大小为示意')
      )
    case 'C01-2':
      return frame(
        '从离子变化找净反应',
        cup(16, 8, 131, 105) +
          cup(213, 8, 131, 105) +
          a(158, 63, 202, 63) +
          many(2, (i) => t(48 + 197 * i, 43, 'K⁺', green) + t(109 + 197 * i, 43, 'NO₃⁻', green)) +
          bead(49, 81, 'Ag⁺', red, 19) +
          bead(109, 81, 'Cl⁻', red, 19) +
          rect(215, 89, 127, 22, white, line) +
          t(278, 105, 'AgCl ↓', red) +
          bottom('K⁺ 和 NO₃⁻ 留在水中，书写时可约去')
      )
    case 'C01-3':
      return frame(
        '强酸性溶液里还要考虑 H⁺',
        bead(46, 64, 'H⁺', red, 23) +
          a(72, 50, 111, 27, red) +
          a(75, 64, 111, 64, red) +
          a(72, 78, 111, 103, red) +
          ['OH⁻', 'HCO₃⁻', 'CH₃COO⁻']
            .map(
              (v, i) =>
                t(165, 31 + 38 * i, v) +
                a(213, 26 + 38 * i, 247, 26 + 38 * i) +
                t(299, 31 + 38 * i, ['H₂O', 'CO₂ ↑ + H₂O', 'CH₃COOH'][i], green)
            )
            .join('') +
          bottom('生成水、气体或弱酸，原离子难以大量保留')
      )
    case 'C01-4':
      return frame(
        '两种元素之间的电子转移',
        bead(45, 37, '2Al', green, 23) +
          bead(308, 37, '2Al³⁺', red, 27) +
          bead(45, 102, '3Cu²⁺', red, 27) +
          bead(308, 102, '3Cu', green, 23) +
          a(86, 37, 267, 37, red) +
          a(86, 102, 267, 102, green) +
          t(177, 23, '2 × 3 = 6  失电子', red) +
          t(177, 122, '3 × 2 = 6  得电子', green) +
          many(6, (i) => a(115 + 25 * i, 45, 115 + 25 * i, 94, red) + dot(115 + 25 * i, 65, 3, red)) +
          bottom('上下两行转移的是同一批电子')
      )
    case 'C02-1':
      return frame(
        '向碳酸钠溶液缓慢滴酸',
        axes(45, 102, 331, 12) +
          t(53, 18, 'n(CO₂)', ink, 13, 'start') +
          t(341, 120, 'n(H⁺)', ink, 13, 'end') +
          guide('M154 31V111M261 111V31H45') +
          p('M45 102H154L261 31H315', green, 3) +
          t(154, 120, 'n') +
          t(261, 120, '2n') +
          t(29, 36, 'n') +
          t(102, 86, '生成 HCO₃⁻', green, 13) +
          t(190, 42, '放出 CO₂', red, 13) +
          bottom('设原有 n mol 碳酸钠，按两步完全反应计算')
      )
    case 'C02-2':
      return frame(
        '氯水中的价态分流',
        bead(56, 63, 'Cl₂', green, 27) +
          t(56, 109, '0 价') +
          a(88, 55, 159, 29) +
          a(88, 72, 159, 99) +
          t(198, 33, 'HClO', red, 17) +
          t(198, 105, 'Cl⁻', ink, 17) +
          t(290, 33, '+1 价', red) +
          t(290, 105, '−1 价') +
          a(199, 42, 199, 85, red) +
          t(275, 69, '光照分解', red) +
          bottom('Cl₂ + H₂O ⇌ H⁺ + Cl⁻ + HClO')
      )
    case 'C02-3':
      return frame(
        '从样品质量数到原子',
        t(65, 24, '质量 m') +
          t(180, 24, '物质的量 n') +
          t(294, 24, '分子数 N') +
          t(65, 64, '18 g 水', green, 16) +
          a(102, 59, 140, 59) +
          t(121, 47, '÷ M') +
          t(180, 64, '1 mol', green, 16) +
          a(219, 59, 256, 59) +
          t(238, 47, '× Nᴀ') +
          dot(294, 59, 14, red) +
          dot(276, 71, 9, pale, green) +
          dot(312, 71, 9, pale, green) +
          t(294, 64, 'O', white) +
          t(276, 75, 'H', green, 11) +
          t(312, 75, 'H', green, 11) +
          t(180, 109, '每个 H₂O 有两个 H 和一个 O') +
          bottom('1 mol 水含 2 mol 氢原子和 1 mol 氧原子')
      )
    case 'C02-4':
      return frame(
        '同温同压下比较气体体积',
        many(5, (i) => {
          const x = [12, 65, 140, 242, 295][i]
          return (
            rect(x, 25, 52, 65, i === 2 ? warm : pale, line) +
            many(3, (j) => dot(x + 14 + j * 11, 43 + 14 * j, 4, i === 2 ? red : green))
          )
        }) +
          t(129, 63, '+') +
          a(201, 57, 232, 57) +
          t(64, 113, '2 体积 CO') +
          t(166, 113, '1 体积 O₂') +
          t(294, 113, '2 体积 CO₂') +
          bottom('每格代表等量气体，按完全反应计算')
      )
    case 'C02-5':
      return frame(
        '定容时视线与凹液面最低点齐平',
        flask(70, 15, pale) +
          p('M80 37L163 21M80 37L163 101', line, 1) +
          rect(167, 14, 94, 95, white, line) +
          '<path d="M179 38Q214 82 249 38V108H179Z" fill="' +
          pale +
          '"/>' +
          p('M179 16V107M249 16V107') +
          p('M179 38Q214 82 249 38', green, 2) +
          p('M170 60H258', red) +
          guide('M219 60H329') +
          p('M284 60Q305 40 326 60Q305 80 284 60Z') +
          dot(305, 60, 6, ink) +
          t(302, 95, '平视') +
          bottom('溶质不变时，体积偏大使浓度偏低')
      )
    case 'C03-1':
      return frame(
        '铁离子检验的先后顺序',
        many(2, (i) =>
          shift(
            64 + i * 225,
            9,
            p('M-15 0V78A15 15 0 0 0 15 78V0') +
              '<path d="M-14 37H14V78A14 14 0 0 1 -14 78Z" fill="' +
              (i ? '#d07858' : pale) +
              '"/>'
          )
        ) +
          t(64, 24, 'Fe²⁺', green) +
          t(289, 24, 'Fe³⁺', red) +
          a(102, 55, 251, 55, red) +
          t(176, 42, '氧化，失去 e⁻', red) +
          t(64, 121, '加 SCN⁻ 不显红') +
          t(289, 121, '加 SCN⁻ 显红', red) +
          bottom('先检验原液，再观察氧化前后的变化')
      )
    case 'C03-2':
      return frame(
        '用气体量拆分二元合金',
        rect(21, 20, 81, 82, pale, line) +
          many(16, (i) => dot(34 + 18 * (i % 4), 34 + 18 * (i >> 2), 7, i % 3 === 0 ? red : green)) +
          t(61, 122, '镁铜合金') +
          a(114, 60, 197, 60) +
          t(155, 45, '稀盐酸') +
          cup(212, 17, 124, 86) +
          atomRow(233, 94, 6, red) +
          t(274, 76, 'Mg²⁺', green) +
          dot(228, 47, 5, white, green) +
          dot(253, 28, 4, white, green) +
          dot(238, 15, 3, white, green) +
          t(286, 20, 'H₂ ↑') +
          t(274, 122, '铜留在残渣中', red) +
          bottom('镁与氢气的物质的量之比为 1∶1')
      )
    case 'C04-1':
      return frame(
        '从核素符号读出粒子数',
        t(170, 86, 'X', ink, 53) +
          t(138, 51, 'A', green, 23) +
          t(138, 91, 'Z', red, 23) +
          t(209, 50, 'n+', ink, 20) +
          p('M123 44H89M123 84H89M227 44H262', line, 2) +
          t(56, 49, '质量数', green) +
          t(56, 89, '质子数', red) +
          t(300, 49, '离子电荷') +
          t(180, 120, '中子数 = A − Z', green) +
          bottom('带 n 个单位正电荷时，电子数 = Z − n')
      )
    case 'C04-2':
      return frame(
        '同电子层结构的离子半径变化',
        many(3, (i) => {
          const x = 75 + i * 105
          return (
            dot(x, 58, 40 - i * 7, pale, green) +
            dot(x, 58, 19, white, line) +
            t(x, 63, '+' + (11 + i), red) +
            t(x, 119, ['Na⁺', 'Mg²⁺', 'Al³⁺'][i])
          )
        }) + bottom('均含 10 个电子，核电荷越大，半径越小')
      )
    case 'C04-3':
      return frame(
        '氢氧化钠晶体中的两类作用',
        bead(66, 60, 'Na⁺', red, 27) +
          bead(226, 60, 'O', green, 21) +
          bead(294, 60, 'H', green, 17) +
          p('M247 60H277', green, 3) +
          p('M200 26H191V94H200M317 26H326V94H317') +
          t(335, 31, '−', ink, 18) +
          guide('M96 60H186') +
          t(141, 42, '离子键', red) +
          t(262, 119, '内部为共价键', green) +
          bottom('熔化使离子可以移动，OH⁻ 内的键仍在')
      )

    case 'C05-1':
      return frame(
        'SO₂ 中间价态的两种去向',
        a(24, 87, 338, 87) +
          many(4, (i) => {
            const x = 41 + i * 92
            return (
              t(x, 70, ['H₂S', 'S', 'SO₂', 'SO₄²⁻'][i], i === 2 ? red : ink, 16) +
              dot(x, 87, 4) +
              t(x, 111, ['−2', '0', '+4', '+6'][i])
            )
          }) +
          a(221, 39, 136, 39, green) +
          t(159, 25, '得 4e⁻', green) +
          a(229, 39, 315, 39, red) +
          t(268, 25, '失 2e⁻', red) +
          bottom('硫从 +4 价降低时，SO₂ 作氧化剂')
      )
    case 'C05-2':
      return frame(
        '铜与稀硝酸反应中的氮守恒',
        atomRow(22, 64, 8, green) +
          t(75, 42, '8HNO₃') +
          a(143, 60, 207, 28) +
          a(143, 68, 207, 101) +
          atomRow(223, 28, 6, green) +
          atomRow(223, 101, 2, red) +
          t(271, 52, '3Cu(NO₃)₂') +
          t(288, 106, '2NO', red) +
          bottom('8 个氮中 6 个价态不变，2 个被还原')
      )
    case 'C05-3':
      return frame(
        '铵根与氨的相互转化',
        bead(55, 62, 'NH₄⁺', green, 29) +
          bead(303, 62, 'NH₃', red, 29) +
          a(95, 41, 263, 41, red) +
          t(180, 27, '加浓碱、加热', red) +
          a(263, 83, 95, 83, green) +
          t(180, 108, '吸收 H⁺', green) +
          bottom('用湿润的红色石蕊试纸检验，遇氨变蓝')
      )
    case 'C05-4':
      return frame(
        '单质硅与二氧化硅的局部连接',
        split +
          many(2, (i) => {
            const x = 90 + i * 180
            return shift(
              x,
              61,
              p('M-52 0H52M0 -39V39') +
                bead(0, 0, 'Si') +
                [
                  [-52, 0],
                  [52, 0],
                  [0, -39],
                  [0, 39],
                ]
                  .map(([u, v]) => bead(u, v, i ? 'O' : 'Si', i ? red : green, 13))
                  .join('')
            )
          }) +
          t(90, 143, '晶体硅中 Si 连 4 个 Si') +
          t(267, 143, '石英中 Si 连 4 个 O')
      )
    case 'C06-1':
      return frame(
        '气相反应的断键和成键',
        p('M28 79H108M135 22H225M252 109H332') +
          a(90, 75, 146, 25, red) +
          a(214, 25, 268, 105, green) +
          t(69, 40, '断键吸热', red) +
          t(282, 42, '成键放热', green) +
          t(180, 15, '分散的原子') +
          t(68, 101, '反应物') +
          t(292, 124, '生成物') +
          guide('M111 79H241M111 109H247') +
          a(184, 80, 184, 108, green) +
          t(151, 99, 'ΔH') +
          bottom('成键放热多于断键吸热，反应放热')
      )
    case 'C06-2':
      return frame(
        '锌铜原电池的两条通路',
        cup(23, 43, 314, 77) +
          p('M59 48V22H301V48') +
          a(122, 22, 238, 22, red) +
          t(180, 15, '电子', red) +
          rect(49, 37, 20, 67, line, ink) +
          rect(291, 37, 20, 67, warm, red) +
          t(94, 48, 'Zn') +
          t(267, 48, 'Cu') +
          t(106, 79, 'Zn²⁺') +
          t(251, 79, 'Cu²⁺') +
          a(70, 74, 84, 74) +
          a(273, 74, 289, 74) +
          a(219, 101, 139, 101, green) +
          t(180, 89, 'SO₄²⁻', green) +
          bottom('以 CuSO₄ 为电解质，负极锌失电子')
      )
    case 'C06-3':
      return frame(
        '速率不同，终点相同',
        axes(45, 113, 336, 10) +
          t(29, 17, '量') +
          t(320, 126, '时间') +
          guide('M45 37H321') +
          p('M45 113Q75 37 143 37H320', green, 2.5) +
          p('M45 113Q153 37 277 37H320', red, 2, '6 3') +
          t(96, 28, '较快', green) +
          t(210, 78, '较慢', red) +
          bottom('同样投料，两组最终生成量相同')
      )
    case 'C07-1':
      return frame(
        '乙烯与溴的加成位置',
        t(37, 70, 'CH₂') +
          t(106, 70, 'CH₂') +
          p('M55 62H87M55 70H87', red, 2.5) +
          t(70, 29, 'Br—Br', red) +
          a(70, 35, 70, 54, red) +
          a(143, 65, 212, 65) +
          t(246, 70, 'CH₂') +
          t(315, 70, 'CH₂') +
          p('M264 65H297') +
          p('M246 52V32M315 52V32', red, 2) +
          t(246, 25, 'Br', red) +
          t(315, 25, 'Br', red) +
          t(180, 110, '双键变为单键，两个碳各接一个溴原子') +
          bottom('反应物的原子全部进入同一个产物')
      )
    case 'C07-2':
      return frame(
        '乙酸和乙醇酯化时氧的去向',
        t(57, 41, 'CH₃CO', ink, 17) +
          rect(89, 21, 36, 29, warm) +
          t(107, 41, 'OH', red, 17) +
          t(151, 41, '+') +
          rect(179, 21, 24, 29, warm) +
          t(191, 41, 'H', red, 17) +
          t(215, 41, 'O', green, 17) +
          t(249, 41, 'C₂H₅', ink, 17) +
          a(180, 57, 180, 80) +
          t(94, 105, 'CH₃CO', ink, 17) +
          t(134, 105, 'O', green, 17) +
          t(169, 105, 'C₂H₅', ink, 17) +
          t(217, 105, '+') +
          t(257, 105, 'H₂O', red, 17) +
          bottom('按常规酯化机理，醇的氧留在酯中')
      )
    case 'C07-3':
      return frame(
        '分样检验淀粉及其水解产物',
        t(180, 21, '水解后的样品') +
          a(144, 27, 91, 50) +
          a(216, 27, 269, 50) +
          t(90, 69, '冷却，加碘液') +
          t(270, 69, '中和余酸，检验还原糖') +
          dot(90, 94, 13, '#39467b') +
          dot(270, 94, 13, '#aa461c') +
          t(90, 125, '蓝色提示淀粉残留') +
          t(269, 125, '碱性铜试剂加热后') +
          t(269, 145, '砖红色沉淀为阳性', red)
      )
    case 'C08-1':
      return frame(
        '海盐提纯中的试剂顺序',
        many(3, (i) => {
          const x = 62 + 117 * i
          return (
            t(x, 22, ['BaCl₂', 'Na₂CO₃', '盐酸'][i], green) +
            a(x, 29, x, 52, green) +
            t(x, 71, ['除 SO₄²⁻', '除 Ca²⁺、Ba²⁺', '除 CO₃²⁻'][i]) +
            t(x, 110, ['BaSO₄ ↓', '碳酸盐 ↓', '放出 CO₂'][i], red)
          )
        }) +
          guide('M124 14V119M238 14V119') +
          bottom('本例不含镁，先过滤除沉淀，再加酸')
      )
    case 'C08-2':
      return frame(
        '跟踪每一步的目标元素',
        many(3, (i) => {
          const y = 15 + 39 * i,
            w = [200, 160, 120][i]
          return (
            t(43, y + 18, ['原矿', '浸出液', '成品'][i]) +
            rect(81, y, 200, 24, pale) +
            rect(81, y, w, 24, green) +
            t(313, y + 18, ['100 g', '80 g', '60 g'][i])
          )
        }) + bottom('总回收率 = 80% × 75% = 60%')
      )
    case 'C08-3':
      return frame(
        '按反应式追踪原子的利用',
        rect(40, 17, 280, 32, pale, line) +
          t(180, 39, '反应物总质量 100 份') +
          a(180, 56, 180, 72) +
          rect(40, 80, 196, 32, green) +
          rect(236, 80, 84, 32, warm) +
          t(138, 102, '目标产物 70 份', white) +
          t(278, 102, '副产物 30', red) +
          bottom('原子利用率 70%，按理论反应量计算')
      )
    case 'C09-1':
      return frame(
        '活化能与反应焓变',
        axes(38, 118, 337, 12) +
          t(17, 20, 'H') +
          guide('M46 70H310M46 100H310M46 22H310') +
          p('M42 70H100C138 70 132 22 175 22S221 100 260 100H310', green, 2.4) +
          a(83, 68, 83, 23, red) +
          t(116, 43, '正向', red) +
          a(279, 99, 279, 23, red) +
          t(246, 43, '逆向', red) +
          a(172, 70, 172, 100) +
          t(151, 91, 'ΔH') +
          bottom('正向活化能 − 逆向活化能 = ΔH')
      )
    case 'C09-2':
      return frame(
        '盖斯定律中的两条路径',
        bead(54, 95, 'A') +
          bead(180, 22, 'B') +
          bead(306, 95, 'C') +
          a(72, 84, 160, 32) +
          a(200, 32, 288, 84) +
          a(78, 95, 282, 95, green) +
          t(94, 45, 'ΔH₁') +
          t(266, 45, 'ΔH₂') +
          t(180, 83, 'ΔH₃', green) +
          bottom('ΔH₃ = ΔH₁ + ΔH₂，物态须一致')
      )
    case 'C09-3':
      return frame(
        '放热反应的热量流向',
        rect(18, 13, 123, 104, pale, line, 5) +
          cup(26, 19, 107, 90) +
          rect(77, 7, 6, 77, white, ink) +
          dot(80, 85, 6, red) +
          p('M80 84V35', red, 2) +
          a(57, 94, 57, 54, red) +
          a(104, 94, 104, 54, red) +
          t(241, 32, '溶液吸热', red) +
          t(241, 57, 'q = mcΔT', red, 17) +
          p('M161 72H321', line, 1) +
          t(241, 100, '反应放热量为 q') +
          bottom('忽略容器吸热与散热，反应的 ΔH 为负')
      )

    case 'C10-1':
      return frame(
        '用曲线起点的切线比较初速',
        axes(40, 113, 328, 12) +
          t(28, 22, 'c') +
          t(336, 119, 't') +
          p('M40 113Q80 22 216 22H301', green, 2.4) +
          p('M40 113Q155 39 301 39', red, 2.4) +
          p('M40 113L84 13', green, 1.2, '3 3') +
          p('M40 113L201 10', red, 1.2, '3 3') +
          t(240, 72, '产物浓度') +
          bottom('比较起始斜率时，先检查其他条件是否一致')
      )
    case 'C10-2':
      return frame(
        '三段式示例 · 2A ⇌ B',
        rect(18, 60, 324, 30, pale) +
          ['', '起始量', '变化量', '平衡量']
            .map(
              (q, i) =>
                t(64, 22 + 28 * i, q) +
                t(170, 22 + 28 * i, ['A', 'a', '−2x', 'a − 2x'][i], green) +
                t(282, 22 + 28 * i, ['B', '0', '+x', 'x'][i], red)
            )
            .join('') +
          p('M18 31H342M18 89H342', line, 1) +
          bottom('单位为 mol，A 的转化率为 2x/a')
      )
    case 'C10-3':
      return frame(
        '恒温压缩与恒容加惰性气体',
        split +
          many(2, (i) => {
            const x = 40 + 180 * i
            return (
              shift(x, 9, p('M0 0V85H100V0')) +
              rect(x + 1, 19 + (1 - i) * 29, 98, 9, line, ink) +
              many(6, (j) => dot(x + 20 + 29 * (j % 3), 67 + 16 * (j >= 3 ? 1 : 0), 5)) +
              (i ? atomRow(x + 20, 44, 5, red) : a(x + 50, 10, x + 50, 42, red))
            )
          }) +
          t(90, 118, '压缩后分压升高') +
          t(270, 118, '恒容时原气体分压不变') +
          bottom('比较的是原有气体在瞬间的分压')
      )
    case 'C10-4':
      return frame(
        '放热反应的温度与平衡常数',
        axes(40, 111, 329, 10) +
          t(25, 19, 'K') +
          t(332, 126, 'T') +
          p('M59 20C91 69 157 91 302 99', green, 2.5) +
          dot(96, 57, 4, red) +
          dot(232, 93, 4, red) +
          guide('M96 111V57H40M232 111V93H40') +
          t(96, 125, 'T₁') +
          t(232, 125, 'T₂') +
          t(233, 33, 'ΔH < 0', green, 16) +
          bottom('在图示温度范围内，升温使 K 减小')
      )
    case 'C11-1':
      return frame(
        '稀释弱酸时的两种变化',
        cup(50, 67, 60, 52) +
          cup(219, 2, 113, 117) +
          a(148, 74, 208, 74) +
          t(178, 60, '加水') +
          many(
            2,
            (i) =>
              t(80 + 195 * i, 110, i ? '4HA' : '5HA', ink, 13) +
              t(80 + 195 * i, i ? 54 : 92, i ? '2H⁺ + 2A⁻' : 'H⁺ + A⁻', red, 13)
          ) +
          t(80, 52, '体积 V') +
          t(276, 33, '体积 5V') +
          bottom('示意中 H⁺ 总数加倍，浓度变为原来的 2/5')
      )
    case 'C11-2':
      return frame(
        '醋酸钠水溶液为何显碱性',
        t(180, 26, 'CH₃COONa  →  Na⁺ + CH₃COO⁻') +
          a(258, 36, 91, 62, green) +
          t(97, 84, 'CH₃COO⁻ + H₂O') +
          t(180, 84, '⇌', green, 17) +
          t(240, 84, 'CH₃COOH') +
          t(292, 84, '+') +
          t(320, 84, 'OH⁻', red) +
          p('M303 93H338', red, 2) +
          t(180, 117, '醋酸根从水中结合 H⁺') +
          bottom('水解后 c(OH⁻) > c(H⁺)')
      )
    case 'C11-3':
      return frame(
        'NaA 溶液的两种守恒',
        t(180, 22, '含 A 的微粒总量保持不变') +
          rect(42, 35, 276, 22, pale, line) +
          t(180, 51, 'Na⁺', green) +
          rect(42, 61, 209, 22, pale, line) +
          rect(251, 61, 67, 22, warm, line) +
          t(147, 77, 'A⁻', green) +
          t(285, 77, 'HA', red) +
          t(180, 110, '正电荷总量等于负电荷总量') +
          bottom('c(Na⁺) + c(H⁺) = c(A⁻) + c(OH⁻)')
      )
    case 'C11-4':
      return frame(
        '强碱滴定一元弱酸 · 25 ℃',
        axes(43, 110, 327, 9) +
          t(24, 18, 'pH') +
          t(26, 72, '7') +
          t(302, 125, '碱体积') +
          guide('M43 67H324M206 110V50H43') +
          p('M44 100Q65 86 125 84C201 81 204 74 206 50S224 25 305 21', green, 2.4) +
          dot(206, 50, 4, red) +
          t(265, 54, '计量点', red) +
          t(205, 125, 'V') +
          bottom('计量点溶液呈碱性，选突跃范围内的指示剂')
      )
    case 'C11-5':
      return frame(
        '调 pH 时要同时满足两个限制',
        rect(120, 25, 117, 86, pale) +
          a(26, 91, 331, 91) +
          t(327, 113, 'pH') +
          p('M120 25V100M237 25V100', green, 1.5) +
          dot(120, 91, 4) +
          dot(237, 91, 4, white, green) +
          t(65, 42, '杂质残留') +
          t(66, 65, '过多') +
          t(178, 63, '可选范围', green) +
          t(292, 42, '目标离子') +
          t(292, 65, '开始沉淀') +
          t(120, 119, '下限') +
          t(237, 119, '上限') +
          bottom('下限看杂质残留量，上限看目标离子开始沉淀')
      )
    case 'C12-1':
      return frame(
        '碱性氢氧燃料电池',
        rect(77, 37, 206, 70, pale, line) +
          rect(78, 37, 14, 70, line, ink) +
          rect(268, 37, 14, 70, line, ink) +
          p('M85 36V14H275V36') +
          a(113, 14, 211, 14, red) +
          rect(222, 4, 24, 21, white) +
          t(234, 19, 'e⁻', red) +
          a(22, 71, 74, 71) +
          a(338, 71, 286, 71) +
          t(43, 60, 'H₂') +
          t(317, 60, 'O₂') +
          a(239, 78, 121, 78, green) +
          t(180, 65, 'OH⁻', green) +
          t(85, 124, '负极') +
          t(275, 124, '正极') +
          bottom('负极消耗 OH⁻，正极生成 OH⁻')
      )
    case 'C12-2':
      return frame(
        '锂离子电池内部的迁移方向',
        rect(38, 22, 60, 83, pale, line) +
          rect(262, 22, 60, 83, warm, line) +
          many(4, (i) => p('M47 ' + (34 + 19 * i) + 'h41M272 ' + (34 + 19 * i) + 'h41', line, 3)) +
          a(105, 46, 255, 46, green) +
          a(255, 81, 105, 81, red) +
          t(180, 34, '放电 Li⁺', green) +
          t(180, 105, '充电 Li⁺', red) +
          t(68, 125, '石墨电极') +
          t(292, 125, '正极材料') +
          bottom('充放电时离子在电解质中的迁移方向相反')
      )
    case 'C12-3':
      return frame(
        '通电量分给主反应和副反应',
        t(61, 38, '电量 It') +
          rect(23, 51, 77, 36, pale, line) +
          t(61, 74, 'It / F') +
          a(107, 59, 184, 30, green) +
          a(107, 80, 184, 106, red) +
          t(150, 31, '× η', green) +
          t(265, 35, '析出金属的电子量', green) +
          t(265, 111, '副反应的电子量', red) +
          guide('M186 71H341') +
          bottom('每个金属离子得 z 个电子，n = ηIt / (zF)')
      )
    case 'C12-4':
      return frame(
        '破损镀层与牺牲阳极保护',
        rect(36, 75, 288, 43, line, ink) +
          rect(36, 58, 108, 17, pale, green) +
          rect(216, 58, 108, 17, pale, green) +
          p('M37 49Q168 -13 323 49', line, 2) +
          t(86, 72, 'Zn', green, 13) +
          t(274, 72, 'Zn', green, 13) +
          t(179, 71, 'Fe') +
          a(91, 94, 178, 94, red) +
          t(130, 111, '电子', red) +
          a(91, 56, 91, 36, green) +
          t(133, 43, 'Zn²⁺', green) +
          t(241, 42, '水膜') +
          bottom('锌先被氧化，电子流向裸露的铁')
      )
    case 'C13-1':
      return frame(
        '铁原子与铁离子的轨道排布',
        t(162, 20, '3d') +
          t(295, 20, '4s') +
          ['Fe', 'Fe²⁺', 'Fe³⁺']
            .map(
              (q, i) =>
                t(41, 45 + i * 31, q) +
                many(6, (j) => {
                  const x = 84 + j * 33 + (j === 5 ? 31 : 0)
                  return (
                    rect(x, 27 + 31 * i, 30, 24, j === 5 ? warm : pale, line) +
                    t(
                      x + 15,
                      45 + i * 31,
                      j === 5 ? (i === 0 ? '↑↓' : '') : j === 0 && i < 2 ? '↑↓' : '↑',
                      j === 5 ? red : green,
                      16
                    )
                  )
                })
            )
            .join('') +
          bottom('形成阳离子时，先失去 4s 电子')
      )
    case 'C13-2':
      return frame(
        '由连续电离能的突跃找价电子',
        axes(46, 106, 316, 13) +
          t(57, 17, 'kJ/mol', ink, 12, 'start') +
          [738, 1451, 7733]
            .map(
              (v, i) =>
                rect(77 + 91 * i, 106 - v / 100, 34, v / 100, i === 2 ? red : green) +
                t(94 + 91 * i, 99 - v / 100, v) +
                t(94 + 91 * i, 123, '第' + '一二三'[i] + '次')
            )
            .join('') +
          bottom('Mg 移走两个价电子后，再失电子非常困难')
      )
    case 'C14-1':
      return frame(
        '四个电子域，三种分子形状',
        many(3, (i) =>
          shift(
            61 + i * 119,
            62,
            many(4, (j) => {
              const x = (i === 2 ? [-12, 12, 33, -33] : [0, -36, 36, 4])[j],
                y = (i === 2 ? [-30, -30, 25, 25] : [-38, 17, 17, 31])[j]
              return j < i
                ? dot(x - 3, y, 2.5, red) + dot(x + 4, y, 2.5, red)
                : p('M0 0L' + x + ' ' + y, green, j === 3 ? 4 : 1.6, j === 1 ? '3 3' : 'none') +
                    bead(x, y, 'H', green, 11)
            }) +
              bead(0, 0, ['C', 'N', 'O'][i], green, 13) +
              t(0, 64, ['正四面体', '三角锥形', 'V 形'][i])
          )
        ) + bottom('橙色点对表示孤电子对，构型看原子位置')
      )
    case 'C14-2':
      return frame(
        '乙烯中碳碳双键的两种成键方式',
        many(2, (i) =>
          shift(
            141 + i * 78,
            63,
            '<ellipse cx="0" cy="-25" rx="22" ry="23" fill="' +
              pale +
              '"/><ellipse cx="0" cy="25" rx="22" ry="23" fill="' +
              warm +
              '"/>' +
              t(0, 5, 'C', ink, 17)
          )
        ) +
          p('M152 63H208', ink, 3) +
          p('M141 35H219M141 91H219', green, 4) +
          t(78, 38, 'π 键', green) +
          t(78, 95, 'π 键', green) +
          p('M102 33H135M102 90H135M186 57L255 31', line, 1) +
          t(282, 35, 'σ 键') +
          bottom('轴上一个 σ 键，轴上下共同组成一个 π 键')
      )
    case 'C14-3':
      return frame(
        '键偶极的方向与分子极性',
        split +
          bead(90, 54, 'C') +
          bead(31, 54, 'O', red) +
          bead(149, 54, 'O', red) +
          a(72, 54, 49, 54, red) +
          a(108, 54, 131, 54, red) +
          bead(270, 40, 'O', red) +
          bead(223, 78, 'H') +
          bead(317, 78, 'H') +
          a(236, 66, 256, 50, red) +
          a(304, 66, 284, 50, red) +
          t(90, 118, 'CO₂ 方向相反') +
          t(270, 118, 'H₂O 形成夹角') +
          bottom('箭头指向偏负端，合成后看能否抵消')
      )

    case 'C15-1':
      return frame(
        '氯化钠晶体与熔体的离子运动',
        split +
          many(2, (i) =>
            many(12, (j) => {
              const x = 39 + 180 * i + (j % 4) * 34 + (i ? Math.sin(j) * 9 : 0),
                y = 26 + (j >> 2) * 32 + (i ? Math.cos(j) * 5 : 0)
              return bead(x, y, (j + (j >> 2)) % 2 ? '−' : '+', (j + (j >> 2)) % 2 ? red : green, 10)
            })
          ) +
          t(90, 123, '固态 · 位置受限') +
          t(270, 123, '熔融 · 可以迁移') +
          bottom('离子能否定向移动决定能否导电')
      )
    case 'C15-2':
      return frame(
        '立方晶胞的位置与分摊系数',
        cube(corners() + dot(39.5, 39.5, 6, red) + dot(79, 39.5, 5, ink) + dot(58.5, 27.5, 5, white, green)) +
          ['顶点', '棱上', '面上', '体内']
            .map(
              (v, i) =>
                dot(210, 26 + 29 * i, 5, [green, ink, red, white][i], i === 3 ? green : 'none') +
                t(247, 31 + 29 * i, v) +
                t(309, 31 + 29 * i, ['1/8', '1/4', '1/2', '1'][i])
            )
            .join('') +
          bottom('先数图中有几个，再乘所占份额')
      )
    case 'C15-3':
      return frame(
        '晶胞密度与空位的关系',
        cube(corners() + dot(58, 27, 10, white, red) + p('M52 21L64 33M52 33L64 21', red)) +
          p('M125 65L196 40', red, 1) +
          t(239, 43, '未占位', red) +
          t(257, 78, 'ρ = m / a³', ink, 18) +
          t(257, 106, 'a 为晶胞边长') +
          bottom('在边长不变时，出现空位会降低晶胞质量')
      )
    case 'C15-4':
      return frame(
        '面心立方晶胞的一个面',
        rect(33, 14, 105, 105, white, ink, 0) +
          many(4, (i) => dot(33 + 105 * (i % 2), 14 + 105 * (i >> 1), 4, green)) +
          dot(85.5, 66.5, 37.12, pale, green) +
          p(
            'M33 51A37 37 0 0 0 70 14M101 119A37 37 0 0 1 138 82M101 14A37 37 0 0 0 138 51M33 82A37 37 0 0 1 70 119',
            green
          ) +
          p('M33 14L138 119', red, 2) +
          t(17, 72, 'a') +
          t(87, 137, 'a') +
          t(252, 39, '面对角线', red) +
          t(252, 68, '√2 a = 4r', ink, 18) +
          t(252, 101, '最近邻距离为 2r')
      )
    case 'C15-5':
      return frame(
        '银氨配离子的内界与外界',
        p('M40 27H28V89H40M232 27H244V89H232') +
          t(254, 30, '+', ink, 18) +
          t(64, 63, 'H₃N', green, 18) +
          t(136, 63, 'Ag', ink, 18) +
          t(208, 63, 'NH₃', green, 18) +
          a(86, 58, 118, 58, green) +
          a(187, 58, 154, 58, green) +
          t(304, 63, 'NO₃⁻', red, 18) +
          t(136, 113, '内部两个 N 提供孤电子对') +
          t(304, 113, '外界离子', red) +
          bottom('Ag⁺ 的配位数为 2，配离子呈直线形')
      )
    case 'C16-1':
      return frame(
        '完全燃烧后的元素追踪',
        bead(51, 29, 'C') +
          bead(51, 73, 'H') +
          bead(51, 117, 'O', red) +
          a(73, 29, 154, 29, green) +
          a(73, 73, 154, 73, green) +
          t(189, 34, 'CO₂') +
          t(189, 78, 'H₂O') +
          t(279, 34, 'n(C) = n(CO₂)') +
          t(279, 78, 'n(H) = 2n(H₂O)') +
          t(208, 121, 'm(O) = m(样品) − m(C) − m(H)', red) +
          bottom('仅适用于样品中只有碳、氢、氧的情况')
      )
    case 'C16-2':
      return frame(
        '等效氢与核磁共振氢谱示例',
        t(58, 30, 'CH₃', green, 18) +
          t(119, 30, 'O', ink, 18) +
          t(181, 30, 'CH₃', green, 18) +
          p('M79 24H105M132 24H160') +
          t(277, 28, '两组甲基等效') +
          a(329, 109, 28, 109) +
          p('M32 108H156L161 49L166 108H326', green, 2) +
          t(207, 63, '一组峰', green) +
          t(62, 125, 'δ / ppm') +
          bottom('二甲醚中六个氢处于同一化学环境')
      )
    case 'C16-3':
      return frame(
        '分液时先分清哪一层是目标层',
        shift(
          82,
          10,
          '<path d="M-40 34H40L21 68H-21Z" fill="' +
            warm +
            '"/><path d="M-21 68H21L4 91H-4Z" fill="' +
            pale +
            '"/>' +
            p('M-12 0V13Q-55 20 -32 51L-4 91V113M12 0V13Q55 20 32 51L4 91V113M-13 98H13') +
            p('M-20 68H20', green)
        ) +
          p('M101 47H165M89 85H165', line) +
          t(249, 51, '上层从上口倒出', red) +
          t(249, 89, '下层从下口放出', green) +
          bottom('先按密度或加水试验确定水层位置')
      )
    case 'C17-1':
      return frame(
        '2-甲基丙烷的一氯代物计数',
        t(83, 80, 'CH') +
          t(27, 80, 'CH₃', green) +
          t(139, 80, 'CH₃', green) +
          t(83, 25, 'CH₃', green) +
          p('M45 75H69M98 75H121M83 34V61') +
          dot(89, 89, 3, red) +
          t(259, 36, '三组甲基等效', green) +
          t(259, 65, '甲基氢共 9 个') +
          t(259, 94, '中心碳上另有 1 个氢', red) +
          bottom('分成两类氢，得到两种连接方式')
      )
    case 'C17-2':
      return frame(
        '由羰基片段还原碳碳双键',
        t(86, 34, 'R₂C', ink, 18) +
          t(131, 34, 'O', red, 18) +
          t(230, 34, 'O', red, 18) +
          t(279, 34, 'CR′₂', ink, 18) +
          p('M105 25H120M105 32H120M241 25H258M241 32H258', red) +
          t(180, 34, '+') +
          a(86, 46, 144, 84) +
          a(279, 46, 216, 84) +
          t(139, 106, 'R₂C', ink, 18) +
          t(224, 106, 'CR′₂', ink, 18) +
          p('M159 96H201M159 103H201', green, 2.3) +
          bottom('题设断裂得到酮时，保留两侧原有基团')
      )
    case 'C17-3':
      return frame(
        '甲苯溴代的两种位置',
        benzene(90, 54) +
          benzene(269, 54) +
          split +
          p('M114 54H128M293 54H307') +
          t(147, 59, 'CH₃') +
          t(326, 59, 'CH₃', red) +
          dot(102, 33, 4, red) +
          dot(66, 54, 4, red) +
          dot(102, 75, 4, red) +
          t(90, 111, 'Br₂、铁催化') +
          t(270, 111, 'Br₂、光照') +
          t(90, 140, '环上以邻、对位为主', red) +
          t(270, 140, '取代侧链氢', red)
      )
    case 'C18-1':
      return frame(
        '溴乙烷与 NaOH 的反应分支',
        t(80, 67, 'CH₃CH₂Br', ink, 18) +
          a(139, 53, 239, 26, green) +
          a(139, 72, 239, 102, red) +
          t(164, 24, '水溶液', green) +
          t(164, 107, '醇溶液', red) +
          t(293, 31, 'CH₃CH₂OH', green, 16) +
          t(293, 107, 'CH₂=CH₂', red, 16) +
          bottom('均需加热，消去时相邻碳必须有氢')
      )
    case 'C18-2':
      return frame(
        '看羟基是否直接连接苯环',
        split +
          benzene(54, 53) +
          p('M78 53H107') +
          t(126, 58, 'OH', red, 17) +
          benzene(224, 53) +
          p('M248 53H264M298 53H314') +
          t(281, 58, 'CH₂', green) +
          t(330, 58, 'OH', red, 17) +
          t(90, 105, '苯酚') +
          t(270, 105, '苯甲醇') +
          t(90, 137, '可与 NaOH 反应', green) +
          t(270, 137, '通常不与 NaOH 反应')
      )
    case 'C18-3':
      return frame(
        '普通醛基氧化到羧酸盐',
        t(60, 45, 'R—CHO', ink, 18) +
          a(108, 40, 244, 40) +
          t(298, 45, 'R—COO⁻', ink, 18) +
          t(180, 25, '失 2e⁻', red) +
          a(180, 47, 180, 87, red) +
          t(59, 107, '2Ag⁺', green, 18) +
          a(108, 102, 244, 102, green) +
          t(297, 107, '2Ag', green, 18) +
          bottom('只计一个普通醛基，甲醛的进一步氧化另算')
      )
    case 'C18-4':
      return frame(
        '乙酸苯酯水解后的两次耗碱',
        t(113, 35, 'CH₃CO', ink, 17) +
          t(174, 35, 'O', red, 17) +
          p('M143 29H162M186 29H205') +
          benzene(229, 29) +
          p('M153 10V48', red, 1.5, '3 3') +
          a(137, 52, 91, 80) +
          a(190, 52, 269, 80) +
          t(90, 102, 'CH₃COO⁻') +
          t(269, 102, 'C₆H₅OH → C₆H₅O⁻', red) +
          t(90, 134, '酯水解耗 1 份碱', green) +
          t(269, 134, '酚再耗 1 份碱', red)
      )
    case 'C18-5':
      return frame(
        '逆推酯的两种原料',
        rect(90, 15, 86, 31, pale) +
          rect(178, 15, 88, 31, warm) +
          t(133, 36, 'CH₃CO', green, 17) +
          t(222, 36, 'OCH₃', red, 17) +
          p('M164 30H193') +
          p('M177 7V55', ink, 1.2, '3 3') +
          a(129, 51, 85, 83, green) +
          a(227, 51, 271, 83, red) +
          t(84, 107, 'CH₃COOH', green, 17) +
          t(270, 107, 'HOCH₃', red, 17) +
          bottom('沿酰氧键逆切，左端补 OH，右端补 H')
      )

    case 'C19-1':
      return frame(
        '淀粉水解为什么会增重',
        rect(30, 19, 270, 32, pale, line) +
          rect(300, 19, 30, 32, warm, line) +
          t(165, 40, '链节 C₆H₁₀O₅ · 162 g', green) +
          t(315, 40, '18', red) +
          t(314, 71, '水 / g', red) +
          a(180, 58, 180, 80) +
          rect(30, 87, 300, 32, green) +
          t(180, 109, '葡萄糖 C₆H₁₂O₆ · 180 g', white) +
          bottom('按链节计算，每 162 g 淀粉结合 18 g 水')
      )
    case 'C19-2':
      return frame(
        '肽链首尾相连时增加一个肽键',
        split +
          p('M27 56H153M233 26H301V91H233Z', green, 3) +
          p('M233 26V91', red, 3) +
          many(
            4,
            (i) =>
              bead(27 + 42 * i, 56, i + 1) + bead(233 + 68 * (i % 2), 26 + 65 * (i >> 1), [1, 2, 4, 3][i])
          ) +
          t(90, 131, '直链四肽 · 3 个键') +
          t(269, 131, '环状四肽 · 4 个键')
      )
    case 'C19-3':
      return frame(
        '双链 DNA 中的互补配对',
        p('M32 19H328M32 111H328', ink, 2) +
          many(6, (i) => {
            const x = 55 + i * 50,
              b = 'ACTGCA'[i],
              c = 'TGACGT'[i],
              color = 'AT'.includes(b) ? green : red
            return (
              p('M' + x + ' 19v10M' + x + ' 101v10') +
              many(color === green ? 2 : 3, (j) => p('M' + (x + (j - 1) * 5) + ' 56v18', color, 1.1, '3 3')) +
              bead(x, 41, b, color, 13) +
              bead(x, 89, c, color, 13)
            )
          }) +
          bottom('A 与 T 形成两个氢键，G 与 C 形成三个氢键')
      )
    case 'C20-1':
      return frame(
        '从聚丙烯链节找回丙烯',
        t(69, 54, 'CH₂') +
          t(128, 54, 'CH') +
          p('M24 49H51M87 49H113M142 49H168M128 62V83') +
          t(128, 103, 'CH₃', green) +
          p('M47 23H39V115H47M144 23H152V115H144') +
          t(162, 119, 'n') +
          a(177, 49, 220, 49, red) +
          t(246, 54, 'CH₂') +
          t(312, 54, 'CH') +
          p('M264 46H296M264 53H296', red, 2) +
          p('M312 62V83') +
          t(312, 103, 'CH₃', green) +
          bottom('甲基留在原碳上，两个主链碳恢复双键')
      )
    case 'C20-2':
      return frame(
        '羟基酸缩聚形成一条直链',
        many(4, (i) => rect(38 + i * 80, 22, 43, 40, pale, line) + t(59 + i * 80, 48, 'R', green, 17)) +
          many(
            3,
            (i) =>
              p('M' + (81 + 80 * i) + ' 42h37', red, 3) +
              a(99 + i * 80, 52, 99 + i * 80, 78, red) +
              t(99 + i * 80, 101, 'H₂O', red)
          ) +
          t(22, 47, 'H') +
          t(337, 47, 'OH') +
          bottom('示意每块为一个残基，4 个单体脱 3 个水')
      )
    case 'C21-1':
      return frame(
        '区分原盐回收量与产品总量',
        t(58, 32, '原 NaCl') +
          rect(110, 12, 200, 29, pale, line) +
          t(210, 32, '20 g', green) +
          t(58, 83, '所得 NaCl') +
          rect(110, 63, 170, 29, green) +
          rect(280, 63, 30, 29, warm, red) +
          t(195, 83, '原有 17 g', white) +
          t(295, 83, '3 g', red) +
          t(272, 114, '除杂反应新生成', red) +
          bottom('原 NaCl 回收率为 17/20 = 85%')
      )
    case 'C22-1':
      return frame(
        '复用次数与累计排放',
        axes(38, 112, 332, 9) +
          t(61, 18, '排放量', ink, 13, 'start') +
          t(316, 125, '次数') +
          p('M38 112L308 13', red, 2.2) +
          p('M38 64L308 46', green, 2.2) +
          dot(198, 53.33, 4, ink) +
          guide('M198 54V112') +
          t(225, 26, '一次性', red) +
          t(273, 77, '复用', green) +
          t(198, 125, '持平') +
          bottom('复用方案有固定排放，但每次增加量较少')
      )
    case 'C23-1':
      return frame(
        '吸附前后的质量去向',
        cup(24, 12, 107, 103) +
          cup(229, 12, 107, 103) +
          many(9, (i) => dot(51 + (i % 3) * 26, 42 + Math.floor(i / 3) * 23, 4, red)) +
          a(144, 55, 216, 55) +
          t(180, 43, '吸附') +
          rect(238, 83, 89, 24, line, ink) +
          atomRow(245, 82, 6, red) +
          dot(251, 53, 4, red) +
          dot(285, 42, 4, red) +
          dot(314, 61, 4, red) +
          bottom('溶液少了六个粒子，吸附材料上多了六个')
      )
    case 'C24-1':
      return frame(
        '浸出率只跟踪目标元素',
        rect(18, 20, 97, 87, pale, line) +
          many(12, (i) => dot(36 + 20 * (i % 4), 39 + 23 * (i >> 2), 6, i < 8 ? green : line)) +
          a(130, 49, 216, 30) +
          a(130, 78, 216, 98) +
          t(175, 67, '浸出过滤') +
          atomRow(236, 29, 6, green) +
          t(280, 54, '液相') +
          atomRow(236, 95, 2, green) +
          atomRow(266, 95, 4, line) +
          t(280, 118, '固相') +
          bottom('绿色为目标元素，浸出率为 6/8 = 75%')
      )
    case 'C24-2':
      return frame(
        '两种检验应分别从哪里取样',
        split +
          cup(19, 8, 100, 83) +
          atomRow(28, 84, 6, red) +
          a(69, 41, 142, 41, green) +
          t(95, 111, '取澄清上层液') +
          p('M221 11L260 53V69M305 11L268 53V69') +
          p('M233 23H293L264 47Z', red, 1.7) +
          cup(223, 80, 82, 25) +
          dot(264, 77, 4) +
          t(90, 138, '判断沉淀是否完全', green) +
          t(267, 123, '取末次洗液') +
          t(267, 144, '判断是否洗净', green)
      )
    case 'C24-3':
      return frame(
        '水合盐析晶时两部分都减少',
        t(73, 24, '溶液中的盐') +
          t(280, 24, '溶液中的水') +
          rect(26, 35, 95, 20, pale, line) +
          rect(211, 35, 138, 20, pale, line) +
          rect(82, 35, 39, 20, warm, red) +
          rect(211, 35, 33, 20, warm, red) +
          a(102, 61, 142, 88, red) +
          a(228, 61, 203, 88, red) +
          t(174, 107, 'CuSO₄·5H₂O', red, 17) +
          bottom('每析出 1 mol 晶体，盐减少 1 mol，水减少 5 mol')
      )
    case 'C25-1':
      return frame(
        '增重法测 CO₂ 的气路功能',
        a(14, 62, 342, 62, green) +
          many(3, (i) => {
            const x = 74 + 106 * i
            return (
              rect(x - 33, 30, 66, 64, i === 1 ? warm : pale, i === 1 ? red : green) +
              t(x, 66, ['干燥', '吸收', '防护'][i], i === 1 ? red : green) +
              t(x, 116, ['除水', '记录增重', '隔离空气'][i])
            )
          }) +
          t(180, 20, '只称中间一段', red) +
          bottom('干燥剂应能吸水，且不消耗 CO₂')
      )
    case 'C25-2':
      return frame(
        '滴定后从一小份换算到全样',
        flask(62, 9, pale) +
          t(62, 120, '总量 100 mL') +
          a(112, 44, 243, 44, green) +
          t(177, 31, '移取 25 mL', green) +
          a(243, 80, 112, 80, red) +
          t(177, 105, '结果乘 4', red) +
          p('M279 20V40L250 87Q243 100 256 100H326Q339 100 332 87L303 40V20') +
          p('M261 73H322', green) +
          t(291, 121, '滴定小份') +
          bottom('定容后需混匀，各份浓度才能相同')
      )
    case 'C25-3':
      return frame(
        '比较达到同一产量所需的时间',
        axes(39, 111, 332, 10) +
          t(58, 16, '气体体积', ink, 13, 'start') +
          t(321, 125, '时间') +
          p('M39 111L161 24', green, 2.4) +
          p('M39 111L318 26', red, 2.4) +
          guide('M39 53H301M120 53V111M229 53V111') +
          dot(120, 53, 4, green) +
          dot(229, 53, 4, red) +
          t(120, 125, 't₁', green) +
          t(229, 125, 't₂', red) +
          t(22, 58, 'V') +
          bottom('气体测量条件相同时，平均产气速率之比为 t₂/t₁')
      )
    case 'C26-1':
      return frame(
        '阳离子空位与电荷补偿示意',
        many(2, (i) => many(4, (j) => bead(35 + j * 44, 34 + i * 63, i ? '2−' : '2+', i ? green : red, 17))) +
          a(194, 65, 222, 65) +
          t(274, 26, '移走 1 个二价') +
          t(274, 46, '阳离子', red) +
          p('M235 60H326', line) +
          t(274, 86, '另有 2 个阳离子') +
          t(274, 108, '从 +2 升至 +3', red) +
          bottom('负电荷不变，缺少的两份正电荷由变价补足')
      )
    case 'C26-2':
      return frame(
        '催化剂改变速率与达到平衡的时间',
        axes(41, 110, 331, 14) +
          t(57, 19, '转化率', ink, 13, 'start') +
          t(320, 125, '时间') +
          guide('M41 35H327') +
          p('M41 110Q68 35 145 35H317', green, 2.3) +
          p('M41 110Q184 35 283 35H317', red, 2.2, '5 4') +
          t(130, 25, '催化', green) +
          t(237, 83, '未催化', red) +
          t(257, 24, '同一平衡值') +
          bottom('在同温、同投料和相同容器中比较')
      )
    default:
      return ''
  }
}
