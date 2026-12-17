'use strict'
// 题面小图都保留待判断的条件，答案与变化后的结果留到对照时展示。
const twinChem = (() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    lab,
    pic,
    grid,
    cup,
    drop,
  } = plateKit
  const powder = (x, y, color = gold) =>
    g(
      x,
      y,
      p('M-23 0 Q-12 -6 -4 -10 Q0 -14 6 -9 L22 0 Z', rust, 1.2, color) +
        rep(4, (j) => o(j * 9 - 15, -1 - (j % 2) * 3, 1.5, warm, rust, 0.6))
    )
  const pipet = (x, y, liquid = teal) =>
    g(
      x,
      y,
      p('M-4 -34v19l3 6h2l3 -6v-19Z', ink, 1.3, sky) +
        p('M-3 -23v7l3 5 3 -5v-7Z', liquid, 1, liquid) +
        b(-6, -47, 12, 14, ink, ink, 5) +
        o(0, -3, 2, liquid, liquid)
    )
  const add = (name, liquid, target, prompt, solid = false, color = sky) => {
    return pic(
      name,
      cup(66, 47, 80, 62, solid ? 0.32 : 0.65, color) +
        (solid ? powder(106, 107, liquid === '稀 HNO₃' ? '#fce499' : white) : '') +
        pipet(106, 50) +
        l(123, 23, 162, 23, gray, 1.1, '3 3') +
        t(174, 28, liquid, teal, 16, 'start') +
        l(131, 85, 163, 85, gray, 1.1, '3 3') +
        t(174, 90, target, ink, 16, 'start') +
        t(174, 57, prompt, rust, 14, 'start'),
      121
    )
  }
  const quantity = (name, known, how, unknown, unit = '', hint = '') =>
    pic(
      name,
      b(14, 19, 118, 76, pale, 'none', 10) +
        t(73, 47, known, teal, 17) +
        t(73, 78, how, ink) +
        arrow(143, 57, 217, 57, gray) +
        t(180, 38, hint, gray, 13) +
        b(228, 19, 118, 76, warm, 'none', 10) +
        t(287, 47, unknown, rust, 16) +
        t(287, 78, unit, ink),
      115
    )
  const atom = (x, y, letter, r = 14, c = ink, f = white) =>
    o(x, y, r, f, c, 1.65) + t(x, y + 5, letter, c, Math.min(r + 1, 15))
  const flask = (x, y, label = '', color = sky, level = 30) =>
    g(
      x,
      y,
      p('M-9 0v41q-4 12 -16 31q-13 24 0 33h50q13 -9 0 -33q-12 -19 -16 -31v-41Z', ink, 1.8, white) +
        p(
          'M-7 ' + level + ' V41 Q-11 53 -23 72 Q-35 94 -24 103 H24 Q35 94 23 72 Q11 53 7 41 V' + level + 'Z',
          'none',
          1,
          color
        ) +
        l(-10, 30, 10, 30, rust, 1.8) +
        l(-13, 0, 13, 0, ink, 2) +
        t(0, 90, label, ink, 12)
    )
  const ring = (x, y, r = 25, aromatic = true, c = ink, rotate = 0) =>
    g(
      x,
      y,
      p(
        'M' + rep(6, (k) => `${r * Math.cos((k * Math.PI) / 3)} ${r * Math.sin((k * Math.PI) / 3)} `) + 'Z',
        c,
        2
      ) + (aromatic ? o(0, 0, r * 0.61, 'none', c, 1.6) : ''),
      rotate
    )
  const axes = (yl, xl, body) =>
    grid(57, 20, 238, 84, 34, 21) +
    arrow(57, 104, 315, 104, gray, 1.5) +
    arrow(57, 104, 57, 7, gray, 1.5) +
    t(48, 116, 'O', gray, 12) +
    t(47, 17, yl, ink, 13, 'end') +
    t(321, 109, xl, ink, 13, 'start') +
    body
  const tube = (x, y, liquid = sky, fill = 31) =>
    g(
      x,
      y,
      p('M0 0v67a12 12 0 0 0 24 0V0', ink, 1.8) +
        p('M2 ' + fill + 'V67a10 10 0 0 0 20 0V' + fill + 'Z', 'none', 1, liquid) +
        l(-3, 0, 27, 0, ink, 1.7) +
        (liquid === white ? '' : l(1, fill, 23, fill, gray, 1.3))
    )
  const oxid = (title, from, to, tag, a, z, question) =>
    pic(
      title,
      lab(75, 41, from, 106, false, 17) +
        arrow(145, 41, 215, 41, gray) +
        t(180, 27, tag, gray, 13) +
        lab(285, 41, to, 106, true, 17) +
        l(75, 63, 75, 76, teal, 1.4, '2 3') +
        l(285, 63, 285, 76, rust, 1.4, '2 3') +
        t(75, 95, a, teal, 15) +
        t(180, 95, question, ink, 14) +
        t(285, 95, z, rust, 15),
      116
    )
  return { powder, pipet, add, quantity, atom, flask, ring, axes, tube, oxid }
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { add, atom, oxid, pipet, tube, flask, powder } = twinChem
  A['C01-1'] = (i) =>
    i
      ? pic(
          '隔绝空气，竹片受热后产生气体和焦油。',
          g(
            36,
            36,
            rep(4, (k) =>
              g(13 * k, 0, b(0, 0, 10, 55, pale, teal, 3) + l(0, 14 + k * 4, 10, 14 + k * 4, teal, 2), -6)
            )
          ) +
            arrow(110, 61, 220, 61, ink) +
            t(164, 42, '隔绝空气', gray) +
            t(164, 86, '加热', rust) +
            b(236, 13, 104, 94, sky, blue, 7) +
            rep(8, (k) => o(250 + ((k * 33) % 78), 27 + ((k * 14) % 34), 3, white, blue)) +
            b(237, 79, 102, 27, ink, ink, 4) +
            t(288, 72, '气体', blue, 13) +
            t(288, 98, '焦油', white, 13),
          121
        )
      : pic(
          '横向光束穿过水雾，部分光线向侧面传播。',
          b(82, 12, 202, 92, sky, 'none', 14) +
            rep(21, (k) =>
              o(
                99 + 26 * (k % 7) + 7 * Math.cos(k * 4),
                23 + 28 * Math.floor(k / 7) + 8 * Math.sin(k * 1.35),
                2.4,
                white,
                blue,
                1
              )
            ) +
            b(17, 49, 42, 18, pale, ink, 3) +
            l(59, 58, 306, 58, gold, 4) +
            arrow(155, 58, 186, 17, rust, 1.6) +
            arrow(204, 58, 246, 93, rust, 1.6) +
            t(119, 101, '小水滴', blue) +
            t(43, 36, '光源') +
            t(319, 42, '光束', rust),
          121
        )
  A['C01-2'] = (i) =>
    i
      ? add('向碳酸银沉淀中加稀硝酸。', '稀 HNO₃', 'Ag₂CO₃ 固体', '观察到气泡', true)
      : add('用乙酸溶液溶解碳酸钙水垢。', 'CH₃COOH 溶液', 'CaCO₃ 固体', '观察到气泡', true)
  A['C01-3'] = (i) =>
    i
      ? add('含三价铁离子的溶液中加入碘化钾。', 'KI 溶液', 'Fe³⁺ 溶液', 'Fe³⁺ 和 I⁻ 能共存吗？', false, warm)
      : add('氯化钠溶液中加入溴水。', '溴水', 'NaCl 溶液', 'Br₂ 能氧化 Cl⁻ 吗？')
  A['C01-4'] = (i) =>
    i
      ? oxid(
          '硫从二氧化硫进入硫酸根，高锰酸根变为二价锰。',
          'SO₂',
          'SO₄²⁻',
          '酸性条件',
          'MnO₄⁻',
          'Mn²⁺',
          'e⁻ 如何转移？'
        )
      : oxid('二氧化硫变为硫单质，一氧化碳变为二氧化碳。', 'SO₂', 'S', '脱硫', 'CO', 'CO₂', 'e⁻ 如何转移？')
  A['C02-1'] = (i) =>
    pic(
      i ? '将无水碳酸钠和碳酸氢钠两种固体分别加热。' : '在碳酸钠和碳酸氢钠溶液中分别加入足量氢氧化钡。',
      rep(2, (j) =>
        g(
          98 + j * 164,
          0,
          (i
            ? b(-48, 44, 96, 31, sky, ink, 6) +
              powder(0, 73, white) +
              rep(3, (k) => p('M' + (-12 + k * 13) + ' 92q-7 -4 0 -11', rust, 2))
            : cup(-42, 47, 84, 46) + pipet(0, 50)) + t(0, 114, j ? 'NaHCO₃' : 'Na₂CO₃', ink, 16)
        )
      ) + lab(180, 23, i ? '加热' : 'Ba(OH)₂', 106, true),
      125
    )
  A['C02-2'] = (i) =>
    i
      ? pic(
          '漂白粉中的次氯酸钙遇到水和二氧化碳。',
          cup(32, 35, 86, 68, 0.44) +
            rep(6, (j) => o(49 + j * 11, 97 - (j % 2) * 4, 4, warm, rust)) +
            drop(52, 43) +
            p('M88 20v58', ink, 2) +
            o(87, 81, 3, white, blue) +
            o(98, 69, 4, white, blue) +
            t(47, 22, 'H₂O', blue) +
            t(110, 22, 'CO₂', teal) +
            arrow(143, 64, 207, 64, gray) +
            t(281, 46, 'CaCO₃ ↓', teal, 17) +
            lab(281, 85, '含氯产物 ？', 118, true),
          121
        )
      : pic(
          '次氯酸根与水之间可以转移质子。',
          atom(74, 70, 'Cl', 21, teal, pale) +
            l(96, 70, 114, 70, teal, 2) +
            atom(132, 70, 'O', 18) +
            t(157, 54, '−', teal, 18) +
            l(158, 70, 207, 70, rust, 1.7, '3 4') +
            atom(223, 70, 'H', 13, rust, warm) +
            l(235, 63, 253, 52) +
            atom(267, 46, 'O', 18) +
            l(280, 58, 295, 72) +
            atom(305, 82, 'H', 13, rust, warm) +
            t(103, 26, 'ClO⁻', teal, 16) +
            t(315, 31, 'H₂O', blue, 16) +
            t(188, 101, '质子转移？', rust, 13),
          121
        )
  A['C02-3'] = (i) =>
    i
      ? pic(
          '甲烷中心为碳，周围有四个氢。给出两种元素的质子数。',
          p('M65 27L97 59L129 27') +
            p('M97 59L68 95L62 88Z', ink, 1.5, ink) +
            rep(5, (k) => g(110 + k * 3, 72 + k * 3, l(-k * 0.8, k * 0.8, k * 0.8, -k * 0.8, ink, 1.7))) +
            atom(97, 59, 'C', 15) +
            rep(4, (k) => atom(97 + (k % 2 ? 32 : -32), 59 + (k < 2 ? 32 : -32), 'H', 12, rust, warm)) +
            lab(249, 23, '2.24 L  CH₄', 142) +
            t(249, 66, '碳核　6 个质子', ink, 15) +
            t(249, 96, '氢核　1 个质子', rust, 15),
          121
        )
      : pic(
          '相同最简式的两种含氮物质，总质量十三点五克。',
          rep(2, (k) =>
            g(
              86 + k * 188,
              39,
              b(-66, -27, 132, 56, k ? warm : pale, 'none', 8) +
                rep(3, (j) => atom(-36 + 36 * j, 0, 'CHN'[j], 13, [ink, rust, blue][j]))
            )
          ) +
            p('M22 75v7h316v-7m-158 7v7', gray, 1.4) +
            t(180, 111, '最简式相同　共 13.5 g', teal, 16),
          121
        )
  A['C02-4'] = (i) =>
    pic(
      i
        ? '左侧二氧化氮，右侧四氧化二氮，两种气体的分子总数给定。'
        : '左侧一氧化氮，右侧一氧化二氮，两种气体的分子总数给定。',
      (i
        ? g(
            94,
            43,
            p('M-34 24L0 0L34 24') +
              atom(0, 0, 'N', 14, blue, sky) +
              rep(2, (k) => atom(-34 + k * 68, 24, 'O', 13, rust, warm))
          ) +
          g(
            262,
            53,
            l(-21, 0, 21, 0) +
              rep(2, (k) =>
                g(
                  k ? 21 : -21,
                  0,
                  p(k ? 'M29 -29L0 0L29 29' : 'M-29 -29L0 0L-29 29') +
                    atom(0, 0, 'N', 14, blue, sky) +
                    rep(2, (j) => atom(k ? 29 : -29, -29 + j * 58, 'O', 13, rust, warm))
                )
              )
          )
        : rep(2, (k) =>
            g(
              94 + k * 172,
              52,
              l(k ? -41 : -20, 0, k ? 41 : 20, 0) +
                rep(k + 1, (j) => atom((j - k / 2) * 41 - 20, 0, 'N', 15, blue, sky)) +
                atom(k ? 41 : 20, 0, 'O', 15, rust, warm)
            )
          )) +
        t(94, 114, i ? 'NO₂' : 'NO', teal, 15) +
        t(262, 114, i ? 'N₂O₄' : 'N₂O', teal, 15) +
        l(178, 24, 178, 93, gray, 1, '4 3'),
      126
    )
  A['C02-5'] = (i) =>
    i
      ? pic(
          '容量瓶中原有少量蒸馏水，定容后液面与刻度相切。',
          flask(83, 6, '', white) +
            drop(74, 96) +
            drop(95, 88) +
            arrow(135, 67, 221, 67, gray) +
            t(178, 45, '定容', teal, 15) +
            flask(274, 6) +
            l(290, 36, 337, 36, rust, 1, '3 3') +
            t(318, 24, '刻度', rust, 13),
          121
        )
      : pic(
          '无水碳酸钠的质量和目标浓度已知，待选容量瓶。',
          flask(273, 6, '？') +
            t(101, 33, '无水 Na₂CO₃', ink, 16) +
            lab(101, 66, '1.0600 g', 123) +
            t(101, 107, '0.0500 mol/L', rust, 16) +
            arrow(181, 66, 220, 66, gray),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { tube, add, atom, oxid } = twinChem
  A['C03-1'] = (i) =>
    i
      ? pic(
          '用硫氰酸钾分别检验硫酸铁和铁氰化钾溶液。',
          rep(2, (k) => g(88 + 184 * k, 7, tube(-12, 17, k ? '#f9eaac' : warm) + drop(0, 6))) +
            lab(180, 45, 'KSCN', 85) +
            t(88, 119, 'Fe₂(SO₄)₃') +
            t(272, 119, 'K₃[Fe(CN)₆]'),
          130
        )
      : add('在含有溴化钠的样液中直接检验二价铁离子。', '待选试剂', 'NaBr 溶液', '能直接检出 Fe²⁺ 吗？')
  A['C03-2'] = (i) =>
    i
      ? pic(
          '冰刀受到侧向力，刀刃与冰面接触。',
          b(22, 93, 316, 19, sky, 'none', 4) +
            t(305, 107, '冰面', blue, 12) +
            g(
              39,
              15,
              p('M47 26H171Q198 24 211 7L238 11Q214 49 188 50H34Z', ink, 1.5, pale) +
                b(65, 49, 20, 23, gray, ink, 1) +
                b(171, 49, 20, 23, gray, ink, 1) +
                p('M17 66H198q22 0 32 -14q4 23 -34 24H17Z', ink, 2, white) +
                t(87, 16, '合金钢', teal)
            ) +
            arrow(272, 67, 312, 67, rust),
          121
        )
      : pic(
          '示意钢中铁、铬和镍原子占据的部分位置，不表示含量。',
          rep(24, (k) =>
            o(
              53 + (k % 6) * 25,
              23 + Math.floor(k / 6) * 24,
              10,
              k === 3 || k === 14 ? warm : k === 22 ? sky : pale,
              k === 3 || k === 14 ? rust : k === 22 ? blue : teal
            )
          ) +
            rep(
              3,
              (k) =>
                o(224, 25 + k * 32, 10, [pale, warm, sky][k], [teal, rust, blue][k]) +
                t(267, 30 + k * 32, ['铁 Fe', '铬 Cr', '镍 Ni'][k], ink)
            ),
          121
        )
  A['C04-1'] = (i) =>
    pic(
      i ? '质量数为 18 的氧原子得到两个电子。' : '氘和氚的质子数相同，质量数分别为二和三。',
      rep(2, (k) =>
        g(
          82 + 196 * k,
          0,
          t(0, 67, i ? 'O' : 'H', ink, 38) +
            t(-19, 44, i ? '18' : 2 + k, teal, 19, 'end') +
            t(-19, 70, i ? '8' : '1', rust, 19, 'end') +
            (k && i ? t(18, 46, '2−', blue, 19, 'start') : '') +
            t(0, 105, i ? (k ? '离子' : '原子') : k ? '氚原子' : '氘原子')
        )
      ) + (i ? arrow(131, 56, 221, 56, gray) + t(176, 38, '＋2e⁻', teal, 16) : t(180, 56, '比较', gray)),
      121
    )
  A['C04-2'] = (i) =>
    compare(
      i ? '钠离子与铝离子同为十电子微粒。' : '碳和氧的原子序数是 6 和 8。',
      ['微粒', '质子数', '核外电子数'],
      i
        ? [
            ['Na⁺', '11', '10'],
            ['Al³⁺', '13', '10'],
          ]
        : [
            ['C', '6', '6'],
            ['O', '8', '8'],
          ]
    )
  A['C04-3'] = (i) =>
    pic(
      i ? '固定的含氧骨架中氢离子可自由穿行。' : '固态氟化钠中离子仅在平衡位置附近振动。',
      (i
        ? rep(
            8,
            (k) =>
              o(43 + 43 * (k % 4), 29 + 57 * Math.floor(k / 4), 14, sky, blue) +
              t(43 + 43 * (k % 4), 34 + 57 * Math.floor(k / 4), '−', blue, 16)
          ) +
          rep(
            3,
            (k) => particle(47 + k * 45, 58, '+', 8) + arrow(58 + k * 45, 58, 76 + k * 45, 58, rust, 1.4)
          )
        : rep(12, (k) =>
            particle(
              43 + 39 * (k % 4),
              25 + 33 * Math.floor(k / 4),
              (k + Math.floor(k / 4)) % 2 ? '-' : '+',
              12
            )
          )) +
        lab(270, 34, i ? '含氧骨架固定' : 'Na⁺ 和 F⁻', 136) +
        t(270, 82, i ? 'H⁺ 可在其中穿行' : '只在原位附近振动', ink, 14),
      121
    )
  const pink = '#ce3267'
  A['C05-1'] = (i) =>
    i
      ? pic(
          '酸性高锰酸钾溶液由紫色褪为近乎无色，并生成二价锰离子。',
          cup(48, 20, 76, 65, 0.73, '#9854bb') +
            t(86, 109, 'MnO₄⁻', ink, 16) +
            arrow(153, 55, 210, 55, gray) +
            t(181, 36, 'SO₂', teal, 16) +
            cup(238, 20, 76, 65, 0.73, sky) +
            t(276, 109, 'Mn²⁺', ink, 16),
          122
        )
      : pic(
          '品红遇二氧化硫褪色，加热后红色恢复。',
          rep(3, (k) =>
            g(57 + 123 * k, 0, tube(-12, 10, k === 1 ? sky : pink) + t(0, 111, ['品红', '褪色', '复色'][k]))
          ) +
            arrow(85, 47, 152, 47, gray) +
            arrow(208, 47, 275, 47, gray) +
            t(119, 30, 'SO₂', teal) +
            t(241, 30, '加热', rust),
          122
        )
  A['C05-2'] = (i) =>
    i
      ? pic(
          '见光后浓硝酸分解，有红棕色气体与氧气产生。',
          b(46, 14, 28, 17, ink, ink, 3) +
            p('M47 31V43L29 55V102H91V55L73 43V31Z', ink, 2, warm) +
            b(31, 69, 58, 31, '#efd08c', 'none', 1) +
            t(60, 90, 'HNO₃') +
            g(135, 35, o(0, 0, 9, warm, rust) + rep(8, (k) => g(0, 0, l(12, 0, 17, 0, rust), k * 45))) +
            arrow(112, 78, 206, 78, gray) +
            t(268, 44, 'O₂ ＋ H₂O', teal, 16) +
            lab(268, 82, '红棕色气体', 129, true),
          121
        )
      : pic(
          '铜接触稀硝酸，先产生无色气体，接触空气后变红棕色。',
          cup(25, 16, 76, 68) +
            p('M44 69l32 -6 4 9 -32 6Z', rust, 1, warm) +
            rep(3, (k) => o(54 + 9 * (k % 2), 53 - k * 15, 3, white, blue)) +
            t(63, 109, 'Cu ＋ 稀硝酸') +
            t(168, 64, '无色气体', teal) +
            arrow(209, 59, 260, 59, gray) +
            t(234, 42, '空气', gray) +
            lab(306, 59, '红棕色', 78, true),
          121
        )
  A['C05-3'] = (i) =>
    i
      ? pic(
          '潮湿氨气经过干燥管，要求出口为干燥的氨气。',
          p('M49 51H113L127 34H233L247 51H311M49 69H113L127 86H233L247 69H311', ink, 2) +
            rep(2, (k) => p('M' + (128 + k * 104) + ' 36v47', gray, 4, 'none', '2 4')) +
            lab(180, 60, '干燥剂 ？', 93, true) +
            arrow(19, 60, 85, 60, teal) +
            arrow(275, 60, 338, 60, teal) +
            t(63, 32, 'NH₃、H₂O') +
            t(307, 32, 'NH₃', teal, 16),
          121
        )
      : pic(
          '两个待选的装置，试管口分别朝上与朝下。',
          g(80, 22, tube(-12, 0, white) + p('M-44 -11H0V58', teal, 3) + arrow(-56, -11, -24, -11)) +
            t(119, 63, '口朝上', ink, 14, 'start') +
            g(
              222,
              89,
              g(12, 0, tube(0, 0, white), 180) + p('M-39 12H0V-58', teal, 3) + arrow(-53, 12, -25, 12)
            ) +
            t(262, 63, '口朝下', ink, 14, 'start'),
          121
        )
  A['C05-4'] = (i) =>
    i
      ? pic(
          '光在石英光纤的芯部传播，芯和包层具有不同的折射率。',
          b(31, 28, 298, 68, sky, blue, 2) +
            b(31, 43, 298, 38, white, teal, 1) +
            p('M31 48L87 80L150 44L213 80L276 44L329 74', rust, 2.3) +
            t(181, 19, '石英纤芯', teal) +
            t(181, 115, '包层', blue),
          124
        )
      : pic(
          'LED 的发光层与单晶硅衬底属于不同材料。',
          b(29, 63, 171, 35, pale, teal, 2) +
            b(29, 45, 171, 14, warm, rust, 2) +
            rep(3, (k) => arrow(68 + k * 46, 37, 53 + k * 61, 7, gold, 2.2)) +
            l(200, 52, 230, 52, rust, 1.3) +
            t(242, 57, '发光层', rust, 15, 'start') +
            l(200, 80, 230, 80, teal, 1.3) +
            t(242, 85, '单晶硅衬底', teal, 15, 'start'),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['C06-1'] = (i) =>
    i
      ? pic(
          '断开旧键吸热一千三百五十千焦，形成新键放热一千八百七十千焦。',
          arrow(30, 112, 30, 9, gray) +
            l(40, 79, 116, 79, teal, 2.4) +
            l(140, 25, 216, 25, ink, 2.4) +
            l(240, 100, 324, 100, rust, 2.4) +
            arrow(108, 76, 140, 29, teal) +
            arrow(218, 29, 249, 97, rust) +
            t(179, 17, '气态原子', gray, 13) +
            t(79, 101, '反应物') +
            t(285, 120, '生成物') +
            t(79, 46, '＋1350', teal) +
            t(288, 50, '−1870', rust) +
            t(54, 18, 'kJ', gray),
          132
        )
      : compare(
          '相对能量以同一状态为参照。',
          ['HOO', 'HO', 'O', '单位'],
          [
            ['10', '39', '249', 'kJ/mol'],
            ['HOO', '→', 'HO＋O', 'ΔH？'],
          ]
        )
  A['C06-2'] = (i) =>
    pic(
      i ? '电极一处理尿素，电极二还原六价铬，两极由导线相连。' : '锌筒变薄，外电路连接锌与正极集流体。',
      p('M74 47V18H286V47', ink, 1.8) +
        lab(180, 18, 'e⁻ 去向 ？', 112, true) +
        rep(2, (k) =>
          g(
            74 + 212 * k,
            0,
            cup(-49, 47, 98, 54, 0.72, k ? warm : sky) +
              b(-7, 39, 14, 44, k ? ink : gray, ink, 1) +
              t(0, 122, (i ? ['1　尿素 → N₂', '2　Cr(Ⅵ) → Cr(Ⅲ)'] : ['锌筒变薄', '正极集流体'])[k], ink, 14)
          )
        ) +
        b(123, 74, 114, 16, pale, teal, 1) +
        t(180, 63, '离子通道', teal, 13),
      134
    )
  A['C06-3'] = (i) =>
    pic(
      i ? '左侧为二氧化碳和环氧化物，右侧为环状碳酸酯。比较正反应与逆反应。' : '两种速率均取自正反应。',
      lab(80, 54, i ? 'CO₂ ＋ 环氧化物' : '2A', 133) +
        lab(281, 54, i ? '环状碳酸酯' : 'B', 133, true) +
        arrow(154, 45, 206, 45, teal, 2.5) +
        arrow(206, 63, 154, 63, i ? rust : gray, i ? 2.5 : 1.2) +
        t(180, 24, i ? '正向　消耗 CO₂' : '正向　消耗 A，也生成 B', teal) +
        t(180, 98, i ? '逆向　消耗酯' : '逆向速率未知', i ? rust : gray),
      120
    )
  A['C07-1'] = (i) =>
    i
      ? pic(
          '先是丙烷，脱去氢气后成为含碳碳双键的丙烯。',
          t(180, 29, 'CH₃ — CH₂ — CH₃', ink, 18) +
            arrow(176, 40, 176, 75, gray) +
            t(210, 64, '−H₂', rust, 16) +
            t(180, 102, 'CH₃ — CH ＝ CH₂', teal, 18),
          123
        )
      : pic(
          '十个碳的直链断成八个碳和两个碳的片段，图中只表示碳的数量。',
          t(180, 22, 'C₁₀H₂₂', ink, 16) +
            rep(10, (k) => o(36 + k * 32, 47, 9, k < 8 ? pale : warm, k < 8 ? teal : rust)) +
            p('M26 69v6h244v-6m11 0v6h52v-6', gray, 1.5) +
            t(148, 104, 'C₈H₁₈', teal, 16) +
            t(309, 104, '？', rust, 17),
          122
        )
  A['C07-2'] = (i) =>
    i
      ? pic(
          '乙酸乙酯、乙酸和乙醇蒸气流向盛碳酸钠溶液的接收器。导管末端位置待选。',
          cup(208, 38, 106, 77, 0.57) +
            p('M42 23H257V36M42 31H249V36', ink, 1.9) +
            arrow(57, 27, 137, 27, teal, 2) +
            l(253, 39, 253, 102, rust, 2, '3 4') +
            o(253, 51, 3, rust, rust) +
            o(253, 96, 3, rust, rust) +
            t(280, 53, '甲', rust) +
            t(280, 101, '乙', rust) +
            t(95, 69, '酯、乙醇、乙酸') +
            t(91, 106, '饱和 Na₂CO₃ 溶液', teal, 13) +
            l(164, 102, 206, 95, teal, 1.3),
          127
        )
      : pic(
          '一个羧基变为甲酯，醇的结构待判断。',
          t(68, 69, 'R—C', ink, 17) +
            p('M79 51V26M84 51V26') +
            t(81, 21, 'O', ink, 16) +
            t(111, 69, '—OH', teal, 17) +
            arrow(148, 63, 201, 63, gray) +
            t(174, 43, '＋醇', gray) +
            t(174, 95, '−H₂O', gray) +
            t(237, 69, 'R—C', ink, 17) +
            p('M247 51V26M252 51V26') +
            t(250, 21, 'O', ink, 16) +
            t(292, 69, '—OCH₃', rust, 17),
          121
        )
  A['C07-3'] = (i) =>
    i
      ? pic(
          '一根蚕丝纤维上有油污，两者都会接触热的碱性溶液。',
          b(18, 16, 324, 91, sky, 'none', 12) +
            rep(4, (k) => wave(47, 65 + k * 7, 260, 176, 5, teal, 0)) +
            p('M110 57q3 -17 18 -11q13 -19 29 1q21 -3 23 14q-28 11 -70 -4Z', rust, 1.6, warm) +
            t(145, 33, '油污', rust, 13) +
            t(272, 39, '热苏打溶液', blue, 14) +
            t(85, 39, '蚕丝', teal) +
            l(85, 43, 73, 59, teal, 1.2),
          122
        )
      : pic(
          '油脂中有三条酯键，产物为甘油与高级脂肪酸钠。',
          rep(
            3,
            (k) =>
              t(72, 28 + 35 * k, 'R' + ['₁', '₂', '₃'][k] + '—COO—', teal, 15) +
              t(112, 28 + 35 * k, k === 1 ? 'CH' : 'CH₂', ink, 15, 'start')
          ) +
            p('M117 34v10m0 24v11') +
            arrow(151, 58, 211, 58, gray) +
            t(180, 42, '？', rust, 18) +
            lab(282, 35, '甘油', 118, false) +
            lab(282, 81, '高级脂肪酸钠', 118, true),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { powder } = twinChem
  A['C08-1'] = (i) =>
    i
      ? pic(
          '硫酸根和镁已被除去。水中还含钙和过量的钡。',
          cup(43, 19, 153, 88, 0.88) +
            lab(86, 53, 'Ca²⁺', 57, false, 15) +
            lab(153, 53, 'Ba²⁺', 57, true, 15) +
            rep(15, (k) => o(53 + k * 9, 101 - (k % 3) * 2, 3, white, gray, 1)) +
            t(268, 45, '钡盐过量', rust, 15) +
            t(268, 91, '怎样一起除去？', ink, 14),
          123
        )
      : pic(
          '含泥沙的粗盐溶于水后过滤，分别得到滤渣与滤液。',
          p('M52 9H156L108 63V95L100 86V63Z', ink, 1.8, white) +
            p('M68 19H140L104 56Z', teal, 1, sky) +
            powder(104, 37) +
            l(128, 34, 182, 34, gray, 1.2, '3 4') +
            t(213, 39, '滤渣') +
            drop(104, 108) +
            l(117, 106, 179, 93, gray, 1.2, '3 4') +
            t(213, 94, '滤液') +
            t(292, 68, '盐在哪？', rust),
          128
        )
  A['C08-2'] = (i) =>
    i
      ? flow(
          '硫元素经过两道工序的保留量。',
          ['原料硫', 'SO₂', 'H₂SO₄'],
          ['投入', '第一段', '第二段'],
          ['100%', '先损失 2%', '再转化 97%']
        )
      : compare(
          '按氧化铝折算的原料和残渣成分。',
          ['阶段', '总质量', 'Al₂O₃ 占比'],
          [
            ['原料', '5.0 g', '30%'],
            ['残渣', '3.0 g', '8%'],
          ]
        )
  A['C08-3'] = (i) =>
    i
      ? pic(
          '干燥剂吸水效果和意外接触水后的危险要分别判断。',
          b(60, 16, 95, 90, white, ink, 2) +
            rep(2, (k) => rep(13, (j) => l(65 + j * 7, 17 + k * 79, 65 + j * 7, 25 + k * 79, gray, 1))) +
            t(107, 68, 'P₂O₅', rust, 20) +
            drop(199, 49) +
            drop(210, 69) +
            t(267, 47, '能吸水', teal) +
            t(267, 91, '接触风险？', rust),
          121
        )
      : compare(
          '防腐剂的使用范围和限量都要按食品类别查对。',
          ['食品', '允许范围', '限量'],
          [
            ['甲类', '已知', '有上限'],
            ['乙类', '？', '？'],
          ]
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['C09-1'] = (i) =>
    pic(
      i
        ? '以中间体的能量负一点一电子伏特为起点，峰顶一点五九。'
        : '从同一过渡态向两端分别落差四十二点四和一百三十九点九，单位千焦每摩尔。',
      arrow(27, 111, 27, 6, gray) +
        t(36, 17, i ? 'eV' : 'kJ/mol', gray, 13, 'start') +
        (i
          ? p('M39 16C73 16 67 99 112 99S169 19 211 19S245 82 312 82', teal, 2.2) +
            l(29, 66, 328, 66, gray, 1.3, '3 4') +
            t(17, 71, '0', gray, 12) +
            t(113, 119, '−1.10', rust, 15) +
            t(266, 21, '＋1.59', rust, 15) +
            arrow(211, 98, 211, 24, rust) +
            l(122, 99, 213, 99, rust, 1, '3 4')
          : p('M46 48H105C131 48 136 19 177 19S222 111 263 111H325', teal, 2.2) +
            l(111, 19, 269, 19, gray, 1.3, '4 3') +
            arrow(108, 46, 108, 20, rust) +
            arrow(266, 109, 266, 21, rust) +
            t(79, 38, '42.4', rust) +
            t(298, 64, '139.9', rust) +
            t(74, 73, '初态') +
            t(297, 101, '终态')),
      129
    )
  A['C09-2'] = (i) =>
    i
      ? compare(
          '将三式相加得到四摩尔液态肼的燃烧反应。',
          ['方程式', '①', '②', '③'],
          [
            ['焓变', 'a', 'b', 'c'],
            ['倍数', '1', '−3', '1'],
          ]
        )
      : pic(
          '一摩尔甲烷和氧气经两条路径都生成气态二氧化碳和液态水。',
          lab(71, 65, 'CH₄ ＋ 2O₂', 116) +
            p('M128 65Q154 5 218 59M128 65Q154 125 218 71', gray, 1.6) +
            arrow(211, 53, 221, 62, gray) +
            arrow(211, 77, 221, 68, gray) +
            t(173, 20, '直接燃烧', teal) +
            t(173, 119, '燃料电池', rust) +
            b(224, 32, 125, 66, warm, 'none', 8) +
            t(286, 58, 'CO₂(g)') +
            t(286, 85, '＋2H₂O(l)'),
          130
        )
  A['C09-3'] = (i) =>
    i
      ? flow(
          '碳酸钠从固体溶解到与酸反应，共包含两个能量过程。',
          ['Na₂CO₃(s)', 'Na₂CO₃(aq)', '与酸反应'],
          ['投入', '溶解', '反应'],
          ['同一初温', '放热', '放热']
        )
      : pic(
          '中和量热杯侧壁、底部与环境发生热交换。',
          cup(116, 37, 128, 61) +
            b(110, 31, 140, 7, gray, ink, 1) +
            b(160, 5, 9, 75, white, ink, 3) +
            l(164.5, 51, 164.5, 77, rust, 3) +
            o(164.5, 79, 6, rust, ink) +
            t(190, 21, 'ΔT', ink, 14) +
            arrow(106, 67, 51, 67, rust) +
            arrow(254, 67, 309, 67, rust) +
            arrow(180, 104, 180, 125, rust) +
            t(61, 44, '环境', gray) +
            t(299, 44, '环境', gray),
          134
        )
  A['C10-1'] = (i) =>
    i
      ? compare(
          '三个等体积水样在相同温度下处理。',
          ['组别', 'pH', '纳米铁'],
          [
            ['甲', '5', '2 mg'],
            ['乙', '5', '8 mg'],
            ['丙', '7', '2 mg'],
          ]
        )
      : pic(
          '相同表面积的锌粒分别放入浓度不同的盐酸中。',
          rep(2, (k) =>
            g(
              99 + k * 162,
              0,
              cup(-54, 11, 108, 76, 0.86) +
                rep(4, (m) => b(-43 + m * 22, 74, 18, 10, gray, ink, 3)) +
                rep(
                  k ? 4 : 8,
                  (j) =>
                    o(-38 + (j % 4) * 25, 35 + Math.floor(j / 4) * 23, 7, white, teal, 1.3) +
                    t(-38 + (j % 4) * 25, 39 + Math.floor(j / 4) * 23, '+', teal, 12)
                ) +
                t(0, 111, k ? '0.50 mol/L' : '1.0 mol/L', ink, 15)
            )
          ),
          124
        )
  A['C10-2'] = (i) =>
    pic(
      i ? '丙烷减少和硫化氢增加的两条线交于一点。' : '氢气减少和碘化氢增加的两条线交于一点。',
      arrow(42, 108, 309, 108, gray) +
        arrow(42, 108, 42, 7, gray) +
        t(33, 20, 'n', gray, 15) +
        t(290, 129, '反应进度', gray, 13) +
        (i
          ? l(42, 20, 282, 108, teal, 2.3) +
            l(42, 108, 282, 108 - 88 / 3, rust, 2.3) +
            t(101, 25, 'C₃H₈', teal, 16) +
            t(285, 69, 'H₂S', rust, 16) +
            o(222, 86, 4, ink)
          : l(42, 18, 298, 108, teal, 2.3) +
            l(42, 108, 177, 13.08, rust, 2.3) +
            t(78, 18, 'H₂', teal, 16) +
            t(201, 24, 'HI', rust, 16) +
            o(42 + 256 / 3, 48, 4, ink)) +
        t(i ? 218 : 162, i ? 61 : 49, '交点', ink, 13),
      139
    )
  A['C10-3'] = (i) =>
    pic(
      i ? '恒温恒容下，原气体粒子数不变，加入氩气。' : '恒温条件下活塞移动，反应器缩小为原体积的一半。',
      rep(2, (k) =>
        g(
          74 + k * 212,
          0,
          b(-54, 17, 108, 76, white, ink, 2) +
            b(-53, 18, 106, 5, gray, ink, 1) +
            (k && !i ? b(-53, 18, 106, 37, pale, gray, 1) + l(-53, 55, 53, 55, ink, 3) : '') +
            rep(6, (j) =>
              o(
                -30 + (j % 3) * 30,
                k && !i ? 65 + 17 * Math.floor(j / 3) : 43 + 28 * Math.floor(j / 3),
                6,
                j % 2 ? warm : sky,
                j % 2 ? rust : blue
              )
            ) +
            (k && i ? rep(4, (j) => o(-17 + (j % 2) * 32, 34 + 27 * Math.floor(j / 2), 5, pale, teal)) : '')
        )
      ) +
        arrow(141, 58, 219, 58, gray) +
        t(180, 41, i ? '加 Ar' : '压缩', i ? teal : rust) +
        t(75, 117, 'V', teal, 16) +
        t(288, 117, i ? 'V' : 'V/2', rust, 16),
      130
    )
  A['C10-4'] = (i) =>
    pic(
      i ? '四氧化二氮解离吸热，增加温度。' : '合成氨放热，增加温度。',
      b(25, 29, 310, 75, sky, blue, 6) +
        t(180, 56, i ? 'N₂O₄(g)  ⇌  2NO₂(g)' : 'N₂(g) ＋ 3H₂(g)  ⇌  2NH₃(g)', ink, 16) +
        lab(117, 83, i ? '正向吸热' : '正向放热', 108, true) +
        t(238, 88, i ? '定容升温' : '恒压升温', teal) +
        rep(4, (j) => arrow(107 + j * 49, 6, 107 + j * 49, 22, rust, 1.5)),
      124
    )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { pipet, add, atom, tube } = twinChem
  A['C11-1'] = (i) =>
    i
      ? add('强酸将二元弱酸溶液的 pH 调到三。', '加入盐酸', 'H₂A 溶液', 'pH 调至 3')
      : pic(
          '将乙酸溶液用水稀释至原体积的十倍。',
          cup(37, 33, 76, 59, 0.3) +
            cup(234, 9, 94, 83, 0.83) +
            arrow(129, 59, 218, 59, gray) +
            t(173, 36, '只加水', teal) +
            t(75, 115, 'V　乙酸', teal) +
            t(281, 115, '10V', rust, 16),
          129
        )
  A['C11-2'] = (i) =>
    pic(
      i ? '醋酸钠溶于水，钠离子和乙酸根分散在溶液中。' : '氯化铵溶于水，铵根和氯离子分散在溶液中。',
      cup(56, 14, 248, 90, 0.8) +
        lab(116, 63, i ? 'Na⁺' : 'NH₄⁺', 74, true, 16) +
        t(181, 68, 'H₂O', blue, 14) +
        lab(251, 63, i ? 'CH₃COO⁻' : 'Cl⁻', 91, false, 16),
      121
    )
  A['C11-3'] = (i) =>
    i
      ? pic(
          '把钠离子和氢离子的正电荷相加，负电荷一边列出了氯离子和次氯酸根，还少一项。',
          rep(2, (k) => lab(74, 39 + 50 * k, ['Na⁺', 'H⁺'][k], 92, true, 16)) +
            rep(3, (k) => lab(285, 26 + 38 * k, ['Cl⁻', 'ClO⁻', '？'][k], 92, false, 16)) +
            p('M138 26h6v76h-6m81 0h-6V26h6', gray, 1.6) +
            t(179, 70, '＝', ink, 21),
          132
        )
      : pic(
          '含磷微粒的四种形式，逐次失去质子。',
          rep(4, (k) =>
            g(
              48 + k * 88,
              0,
              b(-37, 12, 74, 94, k % 2 ? warm : pale, 'none', 7) +
                t(0, 44, ['H₃PO₄', 'H₂PO₄⁻', 'HPO₄²⁻', 'PO₄³⁻'][k], ink, 15) +
                atom(0, 78, 'P', 15, teal)
            )
          ),
          121
        )
  A['C11-4'] = (i) =>
    i
      ? pic(
          '在 pH 为六时，弱碱占百分之八十八，共轭酸占百分之十二。',
          b(32, 48, 296, 35, warm, 'none', 2) +
            b(32, 48, 260.48, 35, pale, teal, 2) +
            t(141, 72, 'B　88%', teal, 17) +
            t(280, 27, 'BH⁺　12%', rust) +
            l(310, 34, 310, 48, rust, 1.6) +
            t(180, 111, 'pH＝6', ink, 15),
          123
        )
      : pic(
          'NaOH 已滴入理论中和体积的一半，此时溶液仍呈酸性。',
          b(43, 48, 274, 18, sky, blue, 2) +
            b(43, 48, 137, 18, pale, teal, 1) +
            rep(3, (k) => l(43 + k * 137, 43, 43 + k * 137, 71, k === 1 ? rust : gray, k === 1 ? 2 : 1)) +
            t(180, 28, 'pH＜7', rust, 16) +
            t(43, 94, '开始') +
            t(180, 94, '一半', rust) +
            t(317, 94, '当量点'),
          119
        )
  A['C11-5'] = (i) =>
    i
      ? pic(
          'pH 轴上标出铁除净与铜开始沉淀的两个界点。',
          arrow(25, 68, 332, 68, ink) +
            t(338, 56, 'pH', ink) +
            rep(
              2,
              (k) =>
                l(103 + k * 143, 35, 103 + k * 143, 80, k ? rust : teal, 2, '4 3') +
                t(103 + k * 143, 101, k ? '4.2' : '3.2', k ? rust : teal, 16) +
                t(103 + k * 143, 24, k ? '铜开始沉淀' : '铁已除净', k ? rust : teal)
            ),
          121
        )
      : pic(
          '氟化物开始沉淀时，二价金属离子和氟离子按一比二结合。',
          atom(51, 57, 'M²⁺', 24, rust, warm) +
            t(92, 64, '＋', ink, 18) +
            rep(2, (k) => atom(135, 33 + k * 49, 'F⁻', 18, blue, sky)) +
            arrow(172, 58, 230, 58, gray) +
            t(201, 40, '临界值', gray, 13) +
            lab(288, 57, 'MF₂ ↓', 92, false, 17),
          118
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { atom, oxid, quantity } = twinChem
  A['C12-1'] = (i) =>
    i
      ? pic(
          '银电极表面的氯化银不断积累，氯离子从溶液进入固体。',
          cup(34, 20, 176, 82, 0.78) +
            b(67, 7, 23, 84, gray, ink, 1) +
            b(91, 43, 14, 48, white, ink, 2) +
            t(79, 30, 'Ag', white, 13) +
            rep(
              2,
              (k) =>
                atom(171, 54 + k * 30, 'Cl⁻', 13, blue, white) +
                arrow(151, 54 + k * 30, 110, 54 + k * 30, teal)
            ) +
            p('M99 78v32h131', gray, 1.3) +
            t(242, 114, 'AgCl 层', ink, 14, 'start') +
            t(278, 51, '质量变化？', rust),
          129
        )
      : pic(
          '正极含锰物质由二氧化锰变成三氧化二锰。比较同样多的锰原子。',
          lab(77, 29, '2MnO₂', 105) +
            arrow(145, 59, 217, 59, gray) +
            lab(285, 29, 'Mn₂O₃', 105, true) +
            rep(2, (k) => rep(2, (j) => atom(52 + j * 49 + k * 208, 72, 'Mn', 16, k ? rust : teal))) +
            t(180, 112, '以相同数量的 Mn 为基准', gray, 13),
          122
        )
  A['C12-2'] = (i) =>
    i
      ? pic(
          '全铁电池两侧在放电时都生成亚铁离子。现在反向充电。',
          lab(78, 22, '左侧　Fe', 115) +
            lab(282, 22, '右侧　Fe³⁺', 115, true) +
            rep(
              2,
              (k) => arrow(78 + 204 * k, 42, 78 + 204 * k, 81, teal) + t(78 + 204 * k, 107, 'Fe²⁺', ink, 17)
            ) +
            t(180, 58, '图示放电', teal) +
            t(180, 86, '反向充电 ？', rust),
          122
        )
      : pic(
          '充电时，磷酸铁锂脱出锂离子，形成磷酸铁。',
          lab(67, 53, 'LiFePO₄', 112, false, 16) +
            arrow(132, 53, 222, 53, gray) +
            t(176, 35, '充电', teal) +
            lab(286, 53, 'FePO₄', 112, true, 16) +
            arrow(137, 65, 166, 87, blue) +
            atom(191, 96, 'Li⁺', 17, blue, sky) +
            t(276, 99, '电源哪一极？', rust),
          123
        )
  A['C12-3'] = (i) =>
    i
      ? compare(
          '还原二氧化碳时两种产物对应的电子份额。',
          ['产物', '电流效率', '每摩尔耗 e⁻'],
          [
            ['C₂H₄', '24%', '12 mol'],
            ['HCOO⁻', '8%', '2 mol'],
          ]
        )
      : oxid(
          '硝酸根被还原成氨，电子总量零点八摩尔。',
          'NO₃⁻',
          'NH₃',
          '阴极',
          '＋5 价',
          '−3 价',
          '0.80 mol e⁻'
        )
  A['C12-4'] = (i) =>
    pic(
      i ? '钢桩和铜片在海水中连接。' : '钢壳和锌块在海水中连接。',
      b(20, 50, 320, 61, sky, 'none', 4) +
        wave(20, 50, 320, 32, 3, blue) +
        p('M95 35V18H265V35', ink) +
        lab(180, 19, 'e⁻ 方向 ？', 105, true) +
        b(68, 31, 54, 70, gray, ink, 1) +
        b(238, 31, 54, 70, i ? '#b45536' : pale, ink, 1) +
        t(95, 73, i ? '钢桩' : '钢壳', white, 15) +
        t(265, 73, i ? 'Cu' : 'Zn', i ? white : ink, 16) +
        t(180, 91, '海水', blue),
      125
    )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { atom, ring } = twinChem
  const orbit = (x, y, number, count = -1, step = 24) =>
    rep(number, (k) =>
      g(
        x + step * k,
        y,
        b(0, 0, step - 1, 26, white, gray, 1) +
          (count >= 0 && k < count ? arrow(7, 21, 7, 5, teal, 1.4) : '') +
          (count >= 0 && number + k < count ? arrow(step - 8, 5, step - 8, 21, rust, 1.4) : '') +
          (count < 0 ? t((step - 1) / 2, 18, '?', gray) : '')
      )
    )
  A['C13-1'] = (i) =>
    pic(
      i
        ? '电子排布图中五个三 d 轨道有六个电子，四 s 轨道有两个电子，失去两个电子后的排布待求。'
        : '氩内层十八个电子，外面还有八个电子待分配。',
      t(51, 69, '[Ar]', ink, 17) +
        orbit(88, 48, 5, i ? 6 : -1, 31) +
        orbit(277, 48, 1, i ? 2 : -1, 31) +
        t(166, 35, '3d', teal, 16) +
        t(292, 35, '4s', rust, 16) +
        t(180, 107, i ? 'Fe　→　Fe²⁺ ＋ 2e⁻' : 'Fe　核外共 26 个电子', ink, 15),
      123
    )
  A['C13-2'] = (i) =>
    pic(
      i ? '镁和铝具有相同的满三 s 亚层，铝多一个三 p 电子。' : '氧和氟的二 p 轨道分别有四、五个电子。',
      t(119, 23, i ? '3s' : '2s', gray, 15) +
        t(231, 23, i ? '3p' : '2p', gray, 15) +
        rep(
          2,
          (k) =>
            t(57, 54 + k * 44, (i ? ['Mg', 'Al'] : ['O', 'F'])[k], ink, 16) +
            orbit(104, 35 + k * 44, 1, 2, 31) +
            orbit(186, 35 + k * 44, 3, i ? k : 4 + k, 31)
        ),
      119
    )
  A['C14-1'] = (i) =>
    pic(
      i ? '水分子中一个氧与两个氢成键，氧上还有两对孤电子。' : '二氧化硫中硫有两个成键方向和一对孤电子。',
      g(
        180,
        52,
        p(i ? 'M-55 42L0 0L55 42' : 'M-65 38L0 0L65 38', teal, 2.6) +
          atom(0, 0, i ? 'O' : 'S', 19, rust, warm) +
          rep(2, (k) => atom((i ? 55 : 65) * (k ? 1 : -1), i ? 42 : 38, i ? 'H' : 'O', 16, teal, pale)) +
          rep(i ? 2 : 1, (k) =>
            g(
              i ? -24 + 48 * k : 0,
              i ? -27 : -31,
              o(-4, 0, 2.4, blue, blue) + o(4, 0, 2.4, blue, blue),
              i ? (k ? 40 : -40) : 0
            )
          )
      ) +
        t(65, 28, '孤电子对', blue, 13) +
        l(101, 24, i ? 141 : 164, 22, blue, 1, '3 3') +
        t(300, 28, '成键方向', teal, 13) +
        l(277, 37, 227, 71, teal, 1, '3 3'),
      125
    )
  A['C14-2'] = (i) =>
    i
      ? pic(
          '氮原子连接两个相同的乙基，展示其中亚甲基和甲基。',
          ring(62, 59, 30) +
            l(92, 59, 120, 59) +
            t(132, 65, 'N', ink, 18) +
            rep(
              2,
              (k) =>
                l(142, 56 + k * 7, 183, 28 + 64 * k) +
                t(208, 33 + 64 * k, 'CH₂', teal, 17) +
                l(229, 28 + 64 * k, 259, 28 + 64 * k) +
                t(284, 33 + 64 * k, 'CH₃', rust, 17)
            ),
          120
        )
      : pic(
          '苯丙氨酸甲酯的连接示意，橙色碳原子与四个基团相连，不表示立体构型。',
          ring(57, 61, 29) +
            l(86, 61, 100, 61) +
            t(123, 67, 'CH₂', teal, 17) +
            l(144, 61, 169, 61) +
            atom(184, 61, 'C', 15, rust, warm) +
            p('M184 24v22m0 30v19M199 61h25') +
            t(184, 19, 'NH₂', ink, 16) +
            t(184, 113, 'H', ink, 16) +
            t(277, 67, 'COOCH₃', teal, 17),
          124
        )
  A['C14-3'] = (i) =>
    i
      ? pic(
          '氯化氢与碘化氢分子，示意碘原子的电子云范围较大。',
          rep(2, (k) =>
            g(
              75 + k * 161,
              54,
              ellipse(20, 0, k ? 74 : 52, k ? 42 : 32, k ? warm : pale, k ? rust : teal) +
                l(-15, 0, 40, 0, ink, 2.2) +
                atom(-15, 0, 'H', 11) +
                atom(k ? 47 : 37, 0, k ? 'I' : 'Cl', k ? 27 : 18, k ? rust : teal) +
                t(20, 61, k ? 'HI' : 'HCl', ink, 15)
            )
          ),
          127
        )
      : pic(
          '左边两个水分子，右边两个硫化氢分子。比较分子间的相互作用。',
          rep(2, (k) =>
            g(
              k * 174 + 61,
              58,
              rep(2, (j) =>
                g(
                  j * 74,
                  0,
                  p(k ? 'M-1 27L0 0L27 0' : 'M-7 26L0 0L27 0', ink, 2) +
                    atom(0, 0, k ? 'S' : 'O', 14, k ? rust : blue, k ? warm : sky) +
                    atom(k ? -1 : -7, k ? 27 : 26, 'H', 10) +
                    atom(27, 0, 'H', 10)
                )
              ) +
                l(39, 0, 57, 0, gray, 1.5, '2 4') +
                t(48, -16, '？', rust) +
                t(40, 54, k ? 'H₂S' : 'H₂O', ink, 15)
            )
          ) + l(188, 13, 188, 112, gray, 1, '3 4'),
          125
        )
  A['C15-1'] = (i) =>
    i
      ? pic(
          '石墨的两片六元环网络，层间作用较弱。',
          rep(2, (k) =>
            g(
              29 + k * 12,
              18 + 52 * k,
              rep(5, (j) => ring(31 + j * 27, 8 + (j % 2) * 15.59, 18, false, k ? teal : ink)) +
                t(243, 24, k ? '下层碳网' : '上层碳网', k ? teal : ink)
            )
          ) + arrow(225, 59, 304, 59, rust),
          127
        )
      : pic(
          '金刚石局部，中心碳向四个相邻碳成键。',
          g(
            120,
            63,
            p('M-43 -24L0 0L45 -16M0 0L-52 33') +
              p('M0 0L34 26L25 34Z', teal, 1.4, teal) +
              rep(4, (k) => atom([-43, 45, -52, 32][k], [-24, -16, 33, 34][k], 'C', 13)) +
              atom(0, 0, 'C', 14, teal, pale)
          ) +
            t(258, 55, '四个邻碳', ink, 16) +
            t(258, 88, '三维网络', teal),
          125
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { atom } = twinChem
  function cell(extra, vertices = false, r = 5) {
    const xy = ([x, y, z]) => [47 + 84 * x + 23 * y, 122 - 23 * y - 84 * z]
    const vertices3D = Array.from({ length: 8 }, (_, k) => [k % 2, (k >> 1) % 2, k >> 2])
    const pt = (coords, f = sky, c = blue, radius = r) => o(...xy(coords), radius, f, c, 1.6)
    const edge = (v, w, c = gray, s = 1.35, dash = 'none') => l(...xy(v), ...xy(w), c, s, dash)
    return (
      vertices3D
        .map((v) =>
          rep(3, (d) => {
            let w = v.slice()
            w[d] = 1
            const back = (v[1] || d === 1) && !v[2] && !v[0]
            return v[d] ? '' : edge(v, w, gray, 1.4, back ? '3 3' : 'none')
          })
        )
        .join('') +
      extra(pt, edge) +
      (vertices ? vertices3D.map((v) => pt(v)).join('') : '')
    )
  }
  const mid = [0.5, 0.5, 0.5]
  A['C15-2'] = (i) =>
    pic(
      i ? '硅原子在顶点与体心，钒原子只在面上，每面两个。' : '顶点与体心的镁离子，图中略去其他粒子。',
      cell(
        (dot) =>
          (i
            ? rep(3, (k) =>
                rep(2, (a) =>
                  rep(2, (m) => {
                    const v = mid.slice()
                    v[k] = a
                    v[(k + 1) % 3] = 0.25 + 0.5 * m
                    return dot(v, warm, rust, 4)
                  })
                )
              )
            : '') + dot(mid),
        true
      ) +
        o(195, 40, 5, sky, blue) +
        t(252, 45, i ? 'Si　顶点、体心' : 'Mg²⁺', blue) +
        (i ? o(195, 86, 5, warm, rust) + t(254, 91, 'V　各面 2 个', rust) : t(257, 89, '只标出镁离子', gray)),
      138
    )
  A['C15-3'] = (i) =>
    i
      ? pic(
          '菱形底面的两条边相等，夹角一百二十度，高与底面垂直。',
          p('M30 53H132L182 15H80ZM30 53V117H132V53M132 117L182 79V15L132 53Z', ink, 1.6, sky) +
            p('M30 117L80 79H182M80 79V15', gray, 1, 'none', '3 4') +
            p('M113 53Q112 37 143 44', rust, 1.6) +
            t(115, 33, '120°', rust, 13) +
            t(79, 134, 'a', teal, 16) +
            t(167, 117, 'a', teal, 16) +
            t(17, 90, 'c', ink, 16) +
            t(274, 52, '底面为菱形', teal, 15) +
            t(274, 86, '体积 ？', rust, 16),
          144
        )
      : pic(
          '一个晶胞内有八个钠和四个氦，按元素分类计数。',
          rep(2, (k) =>
            g(
              0,
              40 + k * 52,
              t(55, 5, k ? 'He' : 'Na', k ? rust : teal, 16) +
                rep(k ? 4 : 8, (j) => o(96 + 31 * j, 0, 10, k ? warm : pale, k ? rust : teal))
            )
          ) + t(275, 98, '每个晶胞', gray),
          130
        )
  A['C15-4'] = (i) =>
    pic(
      i ? '由立方体中心连到上侧后方顶点，边长为零点三倍 a。' : '由立方体左下角连到同一面中心，边长为 a。',
      cell((dot, line) => {
        const start = i ? mid : [0, 0, 0],
          end = i ? [1, 1, 1] : [0.5, 0, 0.5],
          k = [end[0], start[1], start[2]],
          m = [end[0], end[1], start[2]]
        return (
          line(start, k, teal, 2.1, '4 3') +
          (i ? line(k, m, teal, 2.1, '4 3') : '') +
          line(m, end, teal, 2.1, '4 3') +
          line(start, end, rust, 3) +
          dot(start, warm, rust) +
          dot(end, warm, rust)
        )
      }) +
        t(89, 141, i ? '0.30a' : 'a', ink, 16) +
        lab(261, 41, i ? '中心到顶点' : '顶点到面心', 133) +
        t(261, 89, '连线长度 ？', rust, 15),
      151
    )
  A['C15-5'] = (i) =>
    pic(
      i
        ? '硝普钠中的配离子含一个亚硝酰正离子和五个氰根作为配体。'
        : '中心铂与一分子二胺、一个草酸根和两个羟基配位。',
      (i ? '' : g(121, 72, p('M-43 -26Q-80 0 -43 26', teal, 3) + p('M43 -26Q80 0 43 26', rust, 3))) +
        rep(6, (k) => g(121, 72, g(0, 0, l(0, 0, 49, 0, gray, 1.5), 60 * k + (i ? 0 : 30)))) +
        rep(6, (k) => {
          const label = i ? (k === 5 ? 'NO⁺' : 'CN⁻') : ['O', 'OH', 'N', 'N', 'OH', 'O'][k]
          return g(
            121 + 51 * Math.cos((Math.PI * (k + (i ? 0 : 0.5))) / 3),
            72 + 51 * Math.sin((Math.PI * (k + (i ? 0 : 0.5))) / 3),
            i
              ? lab(0, 0, label, 46, k === 5, 13)
              : atom(0, 0, label, 14, k >= 4 ? teal : rust, k >= 4 ? pale : warm)
          )
        }) +
        atom(121, 72, i ? 'Fe' : 'Pt', 17) +
        t(268, 49, i ? '5 CN⁻ ＋ NO⁺' : '二胺　1 个', teal, 14) +
        t(268, 80, i ? '配离子总电荷' : '草酸根　1 个', ink) +
        t(268, 111, i ? '−2' : '羟基　2 个', rust, 15),
      142
    )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { flask, powder, ring } = twinChem
  A['C16-1'] = (i) =>
    i
      ? pic(
          '两个候选，环氧丙烷和丙酮。比较原子连接方式。',
          t(78, 21, 'O', rust, 16) +
            p('M72 27L48 54M85 27l20 27M60 66h29M123 66h16') +
            t(42, 72, 'CH₂', ink, 16) +
            t(106, 72, 'CH', ink, 16) +
            t(160, 72, 'CH₃', ink, 16) +
            t(282, 21, 'O', rust, 16) +
            p('M279 27v26M285 27v26M251 66h20M293 66h20') +
            t(282, 72, 'C', ink, 16) +
            t(229, 72, 'CH₃', ink, 16) +
            t(334, 72, 'CH₃', ink, 16) +
            t(93, 110, '环氧丙烷', teal) +
            t(282, 110, '丙酮', teal) +
            l(193, 9, 193, 115, gray, 1.2, '3 4'),
          125
        )
      : pic(
          '待测烃完全燃烧，两种产物各有零点二摩尔。',
          lab(75, 60, '纯烃 ＋ O₂', 122) +
            p('M143 60L184 26M143 60L184 94', gray, 1.4) +
            arrow(184, 26, 211, 26) +
            arrow(184, 94, 211, 94) +
            lab(283, 26, '0.20 mol CO₂', 129, true) +
            lab(283, 94, '0.20 mol H₂O', 129, false),
          122
        )
  A['C16-2'] = (i) =>
    pic(
      i
        ? '氢谱三组信号，从左到右积分为三比二比一，已排除重叠和交换。'
        : '质谱中分子离子对应的峰在质荷比四十六的位置。',
      p('M25 13V95H327', gray, 1.4) +
        (i
          ? rep(3, (k) =>
              g(
                79 + 92 * k,
                95,
                p(`M-19 0Q-4 0 -2 -${(3 - k) * 7}L0 -${(3 - k) * 17}L2 -${(3 - k) * 7}Q4 0 19 0`, teal, 1.7) +
                  lab(0, -74, '积分 ' + (3 - k), 76, false, 13)
              )
            ) + t(166, 117, '化学位移 δ　高场 →', gray, 13)
          : rep(7, (k) =>
              l(
                35 + 5 * [15, 26, 27, 29, 31, 45, 46][k],
                95,
                35 + 5 * [15, 26, 27, 29, 31, 45, 46][k],
                [77, 71, 42, 64, 18, 68, 46][k],
                k === 6 ? rust : teal,
                2.6
              )
            ) +
            t(265, 114, '46', rust) +
            t(321, 115, 'm/z', gray, 13) +
            t(268, 27, '分子离子', rust) +
            arrow(267, 31, 266, 42, rust, 1.3)),
      127
    )
  A['C16-3'] = (i) =>
    i
      ? pic(
          '水相在上，较重的溴苯相在下，打开活塞时下层先流出。',
          p('M86 9H114V18Q161 31 100 91Q39 31 86 18Z', ink, 2, white) +
            p('M76 32H124Q132 41 128 55H72Q68 41 76 32Z', blue, 1, sky) +
            p('M73 55H127L100 89Z', rust, 1, warm) +
            p('M100 90V117M87 101H113', ink, 3) +
            l(128, 42, 163, 42, blue, 1.3) +
            l(117, 67, 163, 84, rust, 1.3) +
            t(171, 47, '1.05 g/cm³', blue, 15, 'start') +
            t(171, 89, '1.49 g/cm³', rust, 15, 'start'),
          125
        )
      : pic(
          '黄花蒿浸取后过滤，滤渣为植物碎片，滤液流入烧杯。',
          p('M39 9H160L104 52V67L94 59V52Z', ink, 1.5, white) +
            p('M69 24H130L99 49Z', teal, 1.4, pale) +
            rep(5, (k) => ellipse(80 + 10 * k, 19 + (k % 2) * 5, 9, 4, pale, teal)) +
            drop(99, 76) +
            cup(57, 77, 84, 38, 0.43, pale) +
            t(237, 33, '黄花蒿残渣', ink) +
            t(237, 95, '石油醚提取液', teal) +
            l(130, 22, 182, 28, gray, 1.2, '3 3') +
            l(135, 103, 182, 92, gray, 1.2, '3 3'),
          123
        )
  const tree = (a, b) =>
    b.map(([m, n]) => l(...a[m], ...a[n])).join('') + a.map((v, i) => o(...v, 9, pale, teal, 1.8)).join('')
  A['C17-1'] = (i) =>
    i
      ? pic(
          '五个碳球，四个连续的碳上带一个甲基支链。',
          tree(
            [
              [82, 91],
              [148, 49],
              [214, 91],
              [280, 49],
              [148, 14],
            ],
            [
              [0, 1],
              [1, 2],
              [2, 3],
              [1, 4],
            ]
          ) + t(180, 120, '每个球代表一个碳', gray, 13),
          130
        )
      : pic(
          '图中有八个碳，两条支路上分别有一个和两个碳，找最长连续链。',
          tree(
            [
              [56, 57],
              [118, 57],
              [180, 57],
              [242, 57],
              [304, 57],
              [118, 16],
              [242, 99],
              [304, 99],
            ],
            [
              [0, 1],
              [1, 2],
              [2, 3],
              [3, 4],
              [1, 5],
              [3, 6],
              [6, 7],
            ]
          ) + t(116, 107, '每个球代表一个碳', gray, 13),
          125
        )
  A['C17-2'] = (i) =>
    pic(
      i ? '内部双键两端的碳链 R 和 R′ 在同一侧。' : '乙烯基右端碳原子连接两个氢。',
      p('M148 57H212M148 64H212', teal, 2.6) +
        p('M125 53L84 30M125 68L84 94M235 53L276 30M235 68L276 94') +
        t(137, 67, 'C', teal, 18) +
        t(223, 67, 'C', teal, 18) +
        t(69, 29, 'R', rust, 17) +
        t(291, 29, i ? 'R′' : 'H', i ? rust : ink, 17) +
        t(69, 104, 'H', ink, 17) +
        t(291, 104, 'H', ink, 17),
      121
    )
  A['C17-3'] = (i) =>
    i
      ? pic(
          '苯与液溴在溴化铁催化下取代，另一产物待定。',
          ring(54, 60, 33) +
            t(119, 66, '＋ Br₂', rust, 16) +
            arrow(156, 60, 205, 60, gray) +
            t(181, 45, 'FeBr₃', teal) +
            ring(248, 60, 30) +
            l(278, 60, 299, 60) +
            t(315, 65, 'Br', rust, 16) +
            t(280, 113, '＋ ？', ink, 16),
          124
        )
      : pic(
          '苯与甲苯分别萃取溴水中的溴，上层有色。',
          rep(2, (k) =>
            g(
              89 + k * 181,
              8,
              p('M0 0V77a13 13 0 0 0 26 0V0', ink, 2) +
                p('M2 54V77a11 11 0 0 0 22 0V54Z', 'none', 1, sky) +
                b(2, 27, 22, 27, '#eb9543', 'none', 0) +
                ring(-38, 42, 17) +
                (k ? l(-55, 42, -71, 42) + t(-91, 48, 'CH₃') : '') +
                t(11, 110, k ? '甲苯' : '苯', teal)
            )
          ),
          128
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { ring } = twinChem
  A['C18-1'] = (i) =>
    i
      ? pic(
          '溴乙烷和氢氧化钠的乙醇溶液加热，反应后的溴在哪一相？',
          cup(41, 43, 88, 64) +
            t(85, 91, '反应液', rust, 15) +
            t(85, 25, 'CH₃CH₂Br', ink, 17) +
            arrow(100, 60, 169, 17, teal, 1.6) +
            t(188, 25, '乙烯 ↑', teal, 15, 'start') +
            lab(240, 67, 'NaOH 乙醇溶液', 145, true) +
            t(240, 107, '加热', ink),
          121
        )
      : pic(
          '三氯丙烷的三个碳分别连有一个氯。碳骨架保留。',
          rep(
            3,
            (k) =>
              t(87 + k * 93, 35, 'Cl', rust, 16) +
              l(82 + k * 93, 41, 82 + k * 93, 62) +
              t(87 + k * 93, 81, k === 1 ? 'CH' : 'CH₂', ink, 17)
          ) +
            p('M111 75h48M201 75h48') +
            t(180, 113, 'NaOH 水溶液，加热', teal),
          126
        )
  A['C18-2'] = (i) =>
    i
      ? pic(
          '苯甲醇的苯环连着一个带羟基的亚甲基。',
          ring(64, 61, 33) +
            l(97, 61, 121, 61) +
            t(143, 67, 'CH₂', teal, 17) +
            l(162, 61, 181, 61) +
            t(203, 67, 'OH', rust, 17) +
            arrow(235, 61, 303, 61, gray) +
            t(269, 43, 'CuO', ink, 15) +
            t(269, 89, '加热', ink) +
            t(327, 69, '？', rust, 18),
          121
        )
      : pic(
          '苯酚的羟基直接连芳环，苯甲醇的羟基连到侧链。',
          ring(69, 51, 33) +
            l(102, 51, 127, 51) +
            t(148, 57, 'OH', rust, 17) +
            t(95, 108, '苯酚') +
            ring(223, 51, 33) +
            l(256, 51, 275, 51) +
            t(294, 57, 'CH₂', teal, 16) +
            l(311, 51, 319, 51) +
            t(336, 57, 'OH', rust, 16) +
            t(266, 108, '苯甲醇') +
            l(177, 14, 177, 111, gray, 1, '4 3'),
          121
        )
  A['C18-3'] = (i) =>
    i
      ? pic(
          '葡萄糖的环状和链状结构能相互转化。环上仅标出氧的位置。',
          ring(67, 61, 37, false) +
            o(85.5, 29, 12, white, 'none') +
            t(85.5, 34, 'O', rust, 17) +
            arrow(126, 54, 187, 54, teal) +
            arrow(187, 68, 126, 68, teal) +
            t(278, 64, 'HOCH₂(CHOH)₄CHO', ink, 14) +
            t(68, 117, '环状骨架', teal) +
            t(270, 117, '开链形式', teal),
          130
        )
      : pic(
          '乙醛的一个醛基发生氧化，银离子得到电子形成金属银。',
          t(67, 67, 'CH₃', ink, 17) +
            l(89, 61, 113, 61) +
            t(126, 67, 'C', rust, 17) +
            p('M123 45V26M129 45V26M139 61h23') +
            t(126, 20, 'O', rust, 17) +
            t(174, 67, 'H', rust, 17) +
            t(115, 107, '0.010 mol 乙醛', ink) +
            arrow(196, 61, 246, 61, gray) +
            t(296, 67, 'Ag ↓', teal, 18) +
            t(298, 107, '？ mol', teal),
          123
        )
  A['C18-4'] = (i) =>
    i
      ? pic(
          '七叶亭的两个酚羟基和内酯环。环上酯氧与芳环直接相连。',
          g(
            142,
            61,
            ring(0, 0, 39, true, ink, 30) +
              p('M33.8 -19.5L56 -32M78 -32L101 -19.5V19.5L67.5 39L33.8 19.5') +
              l(94, 16, 67.5, 31.5) +
              t(67.5, -31, 'O', rust, 17) +
              l(101, -23, 125, -37, rust) +
              l(105, -16, 129, -30, rust) +
              t(142, -33, 'O', rust, 17) +
              rep(
                2,
                (k) =>
                  l(-33.8, k ? 19.5 : -19.5, -63, k ? 36 : -36, teal) + t(-84, k ? 44 : -32, 'HO', teal, 16)
              )
          ) + t(277, 108, '内酯环', rust),
          121
        )
      : pic(
          '含有一个酯键的五元内酯模型。开环后产生羧酸盐和普通醇羟基。',
          g(
            142,
            10,
            p('M-35 38L-10 18M10 18L38 38L24 83H-24L-35 38') +
              t(0, 21, 'O', rust, 17) +
              l(38, 34, 64, 12, rust) +
              l(43, 39, 69, 17, rust) +
              t(82, 14, 'O', rust, 17)
          ) +
            t(278, 69, '碱性水解', teal) +
            t(278, 98, '耗碱 ？', rust),
          121
        )
  A['C18-5'] = (i) =>
    i
      ? flow(
          '酚转成含苄基的醚，末步再回到酚。',
          ['Ar—OH', 'Ar—O—Bn', 'Ar—OH'],
          ['反应前', '暂时保护', '脱保护后'],
          ['', 'Bn 为苄基', '']
        )
      : flow(
          '氨基暂时引入 Boc，末步再恢复。',
          ['R—NH₂', 'R—NH—Boc', 'R—NH₂'],
          ['反应前', '引入 Boc', '末步'],
          ['', '处理其他位点', '']
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { atom } = twinChem
  A['C19-1'] = (i) =>
    i
      ? pic(
          '蔗糖分解为两份单糖，麦芽糖也分解成两份单糖。比较生成葡萄糖的份数。',
          rep(2, (k) =>
            g(
              0,
              k * 57,
              lab(66, 32, k ? '麦芽糖' : '蔗糖', 93, k) +
                arrow(124, 32, 219, 32, gray) +
                t(171, 21, '＋ H₂O', teal) +
                rep(
                  2,
                  (j) => b(233 + 62 * j, 14, 40, 36, sky, blue, 12) + t(253 + 62 * j, 37, '？', ink, 14)
                ) +
                t(284, 37, '＋', ink, 13)
            )
          ),
          121
        )
      : pic(
          '示意多糖链和断开连接后得到的若干单元。',
          rep(6, (k) =>
            g(
              180 + (k - 2.5) * 45,
              29,
              b(-14, -15, 28, 28, pale, teal, 7) + (k !== 5 ? l(14, -1, 31, -1, teal, 2) : '')
            )
          ) +
            arrow(180, 51, 180, 75, gray) +
            t(219, 68, '水解', teal) +
            rep(6, (k) => b(180 + (k - 2.5) * 53 - 14, 85, 28, 28, warm, rust, 7)),
          125
        )
  A['C19-2'] = (i) =>
    i
      ? pic(
          '两条独立肽链，分别含二十一和三十个残基，每个圆点表示一个残基。',
          rep(2, (k) =>
            g(
              0,
              35 + 55 * k,
              t(47, 4, k ? 'B 链' : 'A 链') +
                rep(k ? 30 : 21, (j) =>
                  o(82 + j * 8.8, 6 * Math.sin((Math.PI * j) / 7), 3.9, k ? warm : pale, k ? rust : teal)
                ) +
                t(179, -16, k ? '30 个残基' : '21 个残基', k ? rust : teal, 13)
            )
          ),
          116
        )
      : pic(
          '两个甘氨酸分子中间脱水形成肽键，比较两端基团。',
          rep(2, (k) => g(93 + 174 * k, 33, t(0, 2, 'H₂N—CH₂—COOH', ink, 15))) +
            p('M124 46v9h85v-9', rust) +
            arrow(166, 56, 166, 77, rust) +
            t(205, 77, '−H₂O', rust) +
            t(180, 105, '？—CH₂—CO—NH—CH₂—？', teal, 17),
          121
        )
  A['C19-3'] = (i) =>
    i
      ? pic(
          '戊糖环的二撇位连接氢，并可辨认出胸腺嘧啶。',
          g(
            120,
            56,
            p('M-45 -21L-30 29H30L45 -21M45 -21L12 -33M-12 -33L-45 -21') +
              t(0, -29, 'O', ink, 17) +
              l(45, -21, 85, -21) +
              lab(140, -21, '胸腺嘧啶', 108) +
              l(30, 29, 30, 46, rust) +
              t(30, 64, 'H', rust, 16) +
              t(55, 42, '2′', rust, 15) +
              p('M-45 -21L-60 -43M-30 29V55', gray, 1.7) +
              t(139, 42, '2′ 位接 H', teal, 15)
          ),
          132
        )
      : pic(
          '一个单元由磷酸、戊糖和碱基三部分连接，重复连接形成链。',
          rep(2, (k) =>
            g(
              23 + k * 165,
              54,
              o(8, 0, 18, sky, blue) +
                t(8, 5, '磷酸', ink, 13) +
                l(26, 0, 46, 0) +
                p('M48 -17H84L92 9L66 31L40 9Z', teal, 1.5, pale) +
                t(66, 5, '戊糖', teal, 13) +
                l(87, -3, 99, -16) +
                lab(122, -20, '碱基', 49, true, 13) +
                (k === 0 ? p('M78 24Q120 59 166 18', gray, 1.4) : '')
            )
          ) + t(183, 118, '一段核酸链', gray),
          130
        )
  A['C20-1'] = (i) =>
    pic(
      i ? '聚苯乙烯链节，苯基挂在第二个主链碳上。' : '聚氯乙烯链节，氯挂在第二个主链碳上。',
      p('M75 9H67V62H75M267 9H275V62H267') +
        t(289, 73, 'n', ink, 15) +
        p('M53 35H110M157 35H194M234 35H286M207 49V69') +
        t(133, 41, 'CH₂', teal, 17) +
        t(212, 41, 'CH', teal, 17) +
        (i ? t(207, 88, 'C₆H₅', rust, 17) : t(207, 88, 'Cl', rust, 17)) +
        t(125, 107, '单体 ？', gray),
      122
    )
  A['C20-2'] = (i) =>
    i
      ? pic(
          '两处酯键中间有氧、两个亚甲基和氧，需反推对应的二元醇。',
          t(46, 65, '—CO', ink, 16) +
            t(314, 65, 'CO—', ink, 16) +
            t(180, 65, 'O—CH₂—CH₂—O', teal, 18) +
            l(68, 59, 104, 59) +
            l(256, 59, 292, 59) +
            rep(2, (k) => l(84 + 192 * k, 27, 84 + 192 * k, 96, rust, 1.5, '4 4')) +
            t(180, 101, '醇的片段', teal),
          120
        )
      : pic(
          '十个乳酸分子连成一条链，首尾分别保留羟基和羧基。',
          t(180, 24, 'HO—CH(CH₃)—COOH', teal, 16) +
            arrow(179, 34, 179, 58, gray) +
            rep(
              10,
              (k) =>
                o(68 + 25 * k, 78, 9, pale, teal) +
                (k === 9 ? '' : l(77 + 25 * k, 78, 84 + 25 * k, 78, teal, 2))
            ) +
            t(36, 83, 'HO—', rust, 14) +
            t(327, 83, '—COOH', rust, 14) +
            t(179, 115, '10 份乳酸连成 1 条开链', ink, 14),
          130
        )
  A['C21-1'] = (i) =>
    i
      ? pic(
          '水合盐失水时损失的质量约为原质量的百分之十二。',
          b(25, 29, 310, 43, sky, blue, 3) +
            b(25, 29, 272.8, 43, pale, teal, 3) +
            t(144, 55, '无水盐　262 g/mol', teal, 15) +
            t(316, 55, '水', blue, 15) +
            t(272, 106, '失重约 12%', rust) +
            l(316, 76, 316, 88, rust),
          120
        )
      : flow(
          '由硫酸钡反算二水氯化钡。',
          ['含水盐样品', 'Ba²⁺', 'BaSO₄'],
          ['0.5000 g', '定量转化', '0.4660 g'],
          ['244 g/mol', '钡守恒', '233 g/mol']
        )
  A['C22-1'] = (i) =>
    i
      ? pic(
          '石灰窑中两条二氧化碳来源相加。',
          rep(
            2,
            (k) =>
              lab(93, 30 + 60 * k, k ? '燃料碳　0.60 kmol' : 'CaCO₃　0.90 kmol', 155, k) +
              arrow(181, 30 + 60 * k, 246, 55 + 10 * k, gray)
          ) + lab(300, 60, 'CO₂ ？', 90, false, 17),
          122
        )
      : pic(
          '燃料中的碳与氧结合成二氧化碳，碳原子数不变。',
          atom(51, 59, 'C', 19) +
            t(51, 107, '12 kg', teal) +
            t(90, 65, '＋', ink, 17) +
            rep(2, (k) => atom(126 + k * 32, 59, 'O', 16, blue, sky)) +
            arrow(183, 59, 219, 59, gray) +
            rep(3, (k) =>
              atom(246 + k * 36, 59, k === 1 ? 'C' : 'O', 17, k === 1 ? ink : blue, k === 1 ? white : sky)
            ) +
            t(282, 107, '？ kg', rust),
          121
        )
  A['C23-1'] = (i) =>
    i
      ? pic(
          '铁锅烹调的菜里检出了少量铁。',
          p('M47 45Q97 139 147 45H47M146 44L184 25', ink, 4, pale) +
            p('M52 50H142Q98 117 52 50', teal, 1.3, sky) +
            rep(3, (k) => o(82 + 16 * k, 60, 5, warm, rust)) +
            t(98, 113, '铁锅烹调', ink) +
            arrow(168, 68, 213, 68, gray) +
            lab(274, 67, '检出少量铁', 113, true),
          124
        )
      : pic(
          '酸度计分别读取两种盐溶液的 pH。',
          rep(2, (k) =>
            g(
              98 + k * 164,
              0,
              cup(-46, 35, 92, 56) +
                b(-4, 27, 8, 51, gray, ink, 2) +
                lab(0, 19, 'pH ？', 84, k) +
                t(0, 117, k ? 'NaNO₃' : 'KCl', ink, 16)
            )
          ),
          126
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { oxid, quantity, add } = twinChem
  A['C24-1'] = (i) =>
    i
      ? oxid(
          '碲化钠氧化，钠保持一价，比较碲的平均价态。',
          'Na₂Te',
          'Na₂Te₂',
          '氧化',
          '2 Na',
          '2 Na',
          'Te 的价态 ？'
        )
      : oxid(
          '氧化铁变为羟基氧化铁，比较铁的价态。',
          'Fe₂O₃',
          'FeO(OH)',
          '处理后',
          '3 个 O²⁻',
          'O²⁻ 和 OH⁻',
          'Fe 的价态 ？'
        )
  A['C24-2'] = (i) =>
    i
      ? pic(
          '胆矾晶体的表面附有少量母液，需要选择洗涤条件。',
          p('M40 33H148L100 80V110L89 101V80Z', ink, 1.5, white) +
            rep(4, (k) => g(69 + 16 * k, 43 + 7 * (k % 2), b(-5, -7, 12, 16, sky, blue, 1), k * 22)) +
            drop(96, 19) +
            t(206, 27, '洗涤用水', teal) +
            l(126, 51, 172, 63, blue, 1.4, '3 3') +
            t(245, 69, '易溶晶体', blue, 15) +
            t(249, 103, '水量和温度 ？', rust),
          121
        )
      : pic(
          '上清液中铁离子浓度与除铁判据对比。',
          cup(34, 13, 95, 91, 0.83) +
            p('M35 93L48 83L79 91L101 84L127 89V102H35Z', rust, 1.5, warm) +
            t(240, 30, 'pH＝3', ink, 16) +
            l(106, 54, 154, 54, gray, 1.2, '3 4') +
            t(239, 60, '2.7×10⁻⁶ mol/L', teal, 16) +
            t(242, 94, '限值  1.0×10⁻⁵ mol/L', rust, 14),
          121
        )
  A['C24-3'] = (i) =>
    pic(
      i ? '清澈的明矾过饱和溶液中还没有明显晶体。' : '浓缩后的母液中杂盐已经析出，目标物仍在液相。',
      cup(41, 24, 117, 80, 0.88) +
        (i ? '' : rep(8, (k) => g(52 + k * 13, 96 - (k % 3) * 2, b(-4, -5, 8, 10, warm, rust, 1), 30 * k))) +
        t(254, 46, i ? '过饱和明矾溶液' : '目标盐已溶解', teal, 15) +
        t(254, 90, i ? '尚无晶体析出' : '杂盐已经析出', rust, 15) +
        l(149, 43, 183, 43, teal, 1, '3 4') +
        (i ? '' : l(149, 92, 183, 87, rust, 1, '3 4')),
      123
    )
  A['C25-1'] = (i) =>
    i
      ? flow(
          '一摩尔硫化氢最终对应一摩尔氧化铜。',
          ['H₂S', 'CuS', 'CuO'],
          ['气体', '定量沉淀', '称量'],
          ['？ mol', '1∶1', '1.584 g']
        )
      : pic(
          '混有少量氯化氢的二氧化碳气体经过洗气瓶，长管进短管出。',
          p('M154 26V39L126 58V110H234V58L206 39V26Z', ink, 1.8, white) +
            b(128, 68, 104, 40, sky, 'none', 0) +
            b(149, 21, 62, 9, gray, ink, 1) +
            p('M41 13H164V98M196 50V13H306', ink, 2.8) +
            arrow(38, 13, 71, 13, teal, 2.6) +
            arrow(301, 13, 328, 13, teal, 2.6) +
            rep(3, (k) => o(172 + (k % 2) * 7, 97 - k * 10, 3, white, blue)) +
            t(66, 46, 'CO₂ ＋ HCl', ink, 15) +
            t(302, 46, 'CO₂', teal, 16) +
            t(205, 97, '？', rust, 17),
          123
        )
  A['C25-2'] = (i) =>
    i
      ? compare(
          '等量氧化剂和等体积水样，回滴剩余量。',
          ['水样', '初始氧化剂', '回滴体积'],
          [
            ['甲', '相同', '15 mL'],
            ['乙', '相同', '10 mL'],
          ]
        )
      : pic(
          '每摩尔碘酸根与三摩尔硫对应，给出标准液浓度及体积。',
          lab(85, 35, '0.002000 mol/L', 147) +
            t(85, 75, '10.00 mL', ink, 16) +
            arrow(169, 56, 242, 56, gray) +
            t(206, 38, '1∶3', rust, 16) +
            lab(289, 56, 'S', 68, true, 16) +
            t(85, 107, 'IO₃⁻', teal, 16) +
            t(289, 107, '？ mg', rust),
          123
        )
  A['C25-3'] = (i) =>
    i
      ? pic(
          '大理石和稀盐酸产生气体，检验能否使高锰酸钾溶液褪色。',
          b(12, 23, 135, 76, pale, 'none', 5) +
            t(80, 55, '大理石', teal, 16) +
            t(80, 83, '＋ 稀盐酸', ink) +
            arrow(155, 61, 220, 61, gray) +
            t(186, 47, '气体', gray) +
            cup(242, 14, 83, 74, 0.76, '#914c9c') +
            t(281, 112, '酸性 KMnO₄', ink),
          123
        )
      : pic(
          '水果提取液与新制氢氧化铜在碱性环境下加热，出现砖红色沉淀。',
          cup(37, 24, 95, 71, 0.76, '#99d5ed') +
            t(87, 115, '新制 Cu(OH)₂', blue) +
            arrow(144, 59, 216, 59, gray) +
            t(180, 40, '加热', rust) +
            cup(228, 24, 95, 71, 0.76) +
            p('M230 84Q258 68 275 82Q303 78 321 81V93H230Z', rust, 1, rust) +
            t(275, 115, '砖红色沉淀', rust),
          127
        )
  A['C26-1'] = (i) =>
    i
      ? pic(
          '两个三价镧的位置被四价铈替代，用锂离子空位补偿。',
          rep(2, (k) =>
            g(
              82 + k * 196,
              0,
              rep(
                2,
                (j) =>
                  b(-48 + j * 52, 15, 44, 37, k ? warm : pale, 'none', 6) +
                  t(-26 + j * 52, 39, k ? 'Ce⁴⁺' : 'La³⁺', k ? rust : teal, 15)
              ) + t(0, 96, k ? 'Li⁺ 空位数 ？' : '原有格点', ink)
            )
          ) + arrow(147, 33, 211, 33, teal),
          121
        )
      : pic(
          '钠占有率零点七，氧对一个钨的比例为三比一。',
          t(177, 31, 'Na₀.₇₀WO₃', ink, 20) +
            rep(
              10,
              (k) =>
                o(44 + k * 30, 68, 10, k < 7 ? pale : white, k < 7 ? teal : gray) +
                t(44 + k * 30, 73, k < 7 ? '+' : '', teal)
            ) +
            t(177, 107, '10 个钠位中有 7 个被占据', gray),
          121
        )
  A['C26-2'] = (i) =>
    i
      ? pic(
          '反应气体的系数由三份变两份，反应放热。',
          t(180, 26, '2SO₂(g) ＋ O₂(g)  ⇌  2SO₃(g)', ink, 16) +
            lab(85, 78, 'ΔH＜0', 114, true, 16) +
            arrow(169, 78, 209, 78, gray) +
            t(277, 63, '改变条件', teal) +
            t(277, 95, '转化率 ？', rust),
          121
        )
      : pic(
          '实测值先低于平衡值，达到图示区间后两者重合。',
          b(196, 10, 123, 91, pale, 'none', 2) +
            arrow(50, 101, 319, 101, gray) +
            arrow(50, 101, 50, 6, gray) +
            t(35, 25, 'α', ink, 16) +
            p('M52 24Q146 21 196 36Q255 53 305 70', teal, 3) +
            p('M52 96C101 96 139 22 196 36Q255 53 305 70', rust, 2.3, 'none', '4 4') +
            t(86, 17, '平衡', teal, 13) +
            t(136, 85, '实测', rust, 13) +
            t(259, 31, '重合区间', teal, 13) +
            t(331, 107, 'T'),
          122
        )
})()
