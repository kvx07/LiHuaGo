'use strict'
;(() => {
  const {
    t,
    l,
    b,
    p,
    g,
    rep,
    o,
    ellipse,
    arrow,
    ink,
    teal,
    rust,
    sky,
    pale,
    gray,
    blue,
    white,
    warm,
    wave,
    split,
    draw,
    dash,
    guide,
    wire,
    atom,
    res,
    cell,
    solid,
    gas,
    bond,
    linePart,
    chain,
    wedge,
    hiddenBond,
  } = guideKit
  draw('CS11a', '氢原子基态电子云的示意图，中心深色点代表原子核', () => {
    let seed = 14213
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    return (
      rep(555, () => {
        const a = rand() * 2 * Math.PI,
          r = -11.5 * Math.log(rand() * rand())
        return r < 68 ? o(111 + Math.cos(a) * r, 75 + Math.sin(a) * r, 0.93, teal, teal, 0.13) : ''
      }) +
      o(111, 75, 3.2, ink, ink) +
      t(256, 61, '氢原子基态') +
      guide(257, 91, '电子云示意', gray)
    )
  })
  const orbitals = (x, y, name, count, num = -1, d = 27, labels = true) => {
    return g(
      x,
      y,
      (labels ? guide(0, -24, name, teal) : '') +
        rep(count, (i) => {
          const u = (i - (count - 1) / 2) * d
          return (
            b(u - d / 2, -15, d, 30, white, ink, 0) +
            (num > i ? arrow(u - 4, 10, u - 4, -10, teal) : '') +
            (num >= count + i + 1 ? arrow(u + 4, -10, u + 4, 10, rust) : '')
          )
        })
    )
  }
  draw(
    'CS11b',
    '第三能层含有 s、p、d 三个能级的轨道框，待填入电子',
    () =>
      orbitals(45, 69, '3s', 1) +
      orbitals(121, 69, '3p', 3) +
      orbitals(264, 69, '3d', 5) +
      guide(180, 119, '第三能层 n＝3'),
    137
  )
  draw(
    'CS11c',
    '同一原子两条发射谱线，波长之比一比二',
    () =>
      rep(2, (i) => {
        const y = 39 + i * 67
        return (
          t(40, y + 5, i ? '乙' : '甲') +
          wave(67, y, 221, i ? 110.5 : 55.25, 20, i ? rust : blue) +
          t(321, y + 4, i ? '2λ' : 'λ')
        )
      }),
    143
  )
  draw(
    'CS12a',
    '四个电子待排入三个等能 2p 轨道，轨道框留空',
    () =>
      orbitals(238, 65, '2p', 3, -1, 39) +
      rep(
        4,
        (i) =>
          o(53 + (i % 2) * 32, 50 + Math.floor(i / 2) * 33, 11, sky, blue) +
          guide(53 + (i % 2) * 32, 55 + Math.floor(i / 2) * 33, 'e⁻', blue)
      ) +
      arrow(116, 65, 164, 65, gray) +
      guide(235, 118, '基态氧原子'),
    136
  )
  draw(
    'CS12b',
    '原子序数 33，从氩核外电子排布出发，判断其余电子的排布',
    () =>
      t(41, 75, '[Ar]') +
      orbitals(125, 70, '3d', 5, -1, 22) +
      orbitals(212, 70, '4s', 1, -1, 22) +
      orbitals(285, 70, '4p', 3, -1, 22) +
      guide(184, 114, '基态　Z＝33', teal),
    135
  )
  draw(
    'CS12c',
    '铬原子的氩芯与 3d、4s 空轨道框，待按基态排布',
    () =>
      t(55, 70, '[Ar]') +
      orbitals(174, 65, '3d', 5, -1, 30) +
      orbitals(295, 65, '4s', 1, -1, 30) +
      guide(178, 115, 'Cr　Z＝24', teal),
    137
  )
  draw(
    'CS12d',
    '已知铜原子的基态排布，判断失去两个电子后 3d 的占据',
    () =>
      guide(48, 62, 'Cu') +
      orbitals(168, 57, '3d', 5, 10, 30) +
      orbitals(287, 57, '4s', 1, 1, 30) +
      arrow(48, 73, 48, 99, gray) +
      guide(48, 123, 'Cu²⁺') +
      orbitals(168, 118, '', 5, -1, 30, false) +
      orbitals(287, 118, '', 1, -1, 30, false)
  )
  draw(
    'CS13a',
    '观察三个原子价层电子的分布，比较第一电离能',
    () =>
      rep(3, (i) => {
        const y = 39 + 41 * i
        return (
          guide(60, y + 5, ['Mg', 'Al', 'Si'][i]) +
          orbitals(124, y, '', 1, 2, 32, false) +
          orbitals(224, y, '', 3, i, 32, false)
        )
      }) +
      guide(124, 18, '3s', teal) +
      guide(226, 18, '3p', teal)
  )
  draw(
    'CS13b',
    '逐级电离能柱状图，柱高按给定能量绘制',
    () =>
      rep(4, (i) => {
        const v = [740, 1450, 7730, 10500][i],
          x = 68 + 71 * i,
          h = v * 0.0085
        return (
          b(x - 19, 122 - h, 38, h, pale, teal, 1) +
          guide(x, 114 - h, String(v)) +
          guide(x, 142, ['I₁', 'I₂', 'I₃', 'I₄'][i])
        )
      }) +
      l(30, 122, 331, 122) +
      guide(78, 26, 'kJ/mol', gray),
    154
  )
  draw(
    'CS13c',
    '给出的电负性关系和羰基的双键，判断电荷偏移',
    () =>
      atom(117, 78, 'C', 20, ink, solid) +
      atom(233, 78, 'O', 20, rust, warm) +
      bond(139, 78, 211, 78, 2, ink, 2, 7) +
      guide(180, 32, '电负性　O ＞ C ＞ H') +
      t(118, 125, 'δ ？', teal) +
      t(233, 125, 'δ ？', teal)
  )
  draw(
    'CS13d',
    '将已知排布末段画成轨道图，判断元素的位置',
    () =>
      orbitals(91, 70, '3d', 5, 10, 26) +
      orbitals(194, 70, '4s', 1, 2, 26) +
      orbitals(271, 70, '4p', 3, 4, 26) +
      guide(180, 118, '3d¹⁰ 4s² 4p⁴'),
    135
  )
  draw(
    'CS21a',
    '闭合直流电路中的金属导线，考察导线内部载流微粒',
    () =>
      wire('M60 35H300V99H60Z') +
      cell(121, 35) +
      res(246, 35, 'R') +
      b(101, 87, 166, 24, solid, ink) +
      ellipse(101, 99, 5, 12, white, ink) +
      ellipse(267, 99, 5, 12, solid, ink) +
      t(184, 104, '金属导线') +
      guide(186, 139, '载流微粒 ？')
  )
  draw(
    'CS21b',
    '氨分子与氢离子结合成为铵离子，找出共用电子对的来源',
    () =>
      gas(69, 65, 'NH₃', pale, teal, 78, 49) +
      t(127, 70, '＋') +
      atom(165, 65, 'H⁺', 17, blue, sky) +
      arrow(193, 65, 236, 65, gray) +
      gas(287, 65, 'NH₄⁺', warm, rust, 82, 49) +
      guide(180, 120, '成键电子对由谁提供 ？'),
    139
  )
  draw(
    'CS21c',
    '钴配离子含两个中性双齿配体和两个配位氯离子，仅示意连接',
    () =>
      rep(2, (i) =>
        g(
          144,
          68,
          g(
            0,
            0,
            rep(2, (j) => {
              const y = (j - 0.5) * 55
              return bond(0, 0, 61, y) + atom(61, y, 'N', 11)
            }) + p('M71 -27Q105 0 71 27', teal, 1.8),
            180 * i
          )
        )
      ) +
      bond(144, 22, 144, 114) +
      rep(2, (i) => atom(144, 21 + i * 94, 'Cl', 13, blue, sky)) +
      atom(144, 68, 'Co', 17, ink, white) +
      guide(292, 42, '2 个 en') +
      guide(292, 70, '2 个 Cl⁻') +
      guide(295, 104, '总电荷 ＋1', rust) +
      guide(144, 149, '仅示意连接关系', gray),
    160
  )
  draw(
    'CS21d',
    '比较相同分子式的直链和支链碳骨架',
    () =>
      p('M22 75l32 -24 32 24 32 -24 32 24', teal, 2.5) +
      p('M230 32L296 98M230 98L296 32', rust, 2.5) +
      guide(87, 126, '正戊烷') +
      guide(262, 126, '新戊烷') +
      split()
  )
  draw(
    'CS21e',
    '乙醇和二甲醚的氧原子相连对象不同，比较沸点',
    () =>
      chain(172, 41, ['CH₃', 'CH₂', ['O', rust], 'H'], [], 60) +
      chain(172, 104, ['CH₃', ['O', rust], 'CH₃']) +
      dash(50, 73, 312, 73) +
      guide(310, 46, '乙醇') +
      guide(312, 109, '二甲醚'),
    137
  )
  draw(
    'CS22a',
    '展开丙烯腈的所有碳氢键、碳碳键和碳氮键',
    () =>
      chain(180, 75, ['C', 'C', 'C', 'N'], [2, 1, 3], 58) +
      rep(3, (i) => {
        const x = i === 2 ? 151 : 93,
          y = i === 1 ? 116 : 34,
          u = i === 2 ? 151 : 43
        return (
          bond(x + (i === 2 ? 0 : -7), 75 + (i === 2 ? -10 : i === 1 ? 6 : -6), u, y) + linePart(u, y, 'H')
        )
      }) +
      guide(243, 127, 'CH₂＝CH—C≡N', teal)
  )
  draw(
    'CS22b',
    '三种结构简式中的碳碳键，图中长度不代表实测键长',
    () =>
      rep(
        3,
        (i) =>
          chain(68 + 112 * i, 60, [[['H₃C', 'H₂C', 'HC'][i], ink], ['CH₃', 'CH₂', 'CH'][i]], [i + 1], 57) +
          guide(68 + 112 * i, 99, ['乙烷', '乙烯', '乙炔'][i])
      ) + guide(180, 136, '排版长度不代表实际键长', gray)
  )
  draw(
    'CS22c',
    '四氯化碳的球棍图，实楔向前、虚楔向后',
    () =>
      bond(115, 68, 115, 22) +
      bond(115, 68, 48, 99) +
      wedge(115, 68, 144, 125) +
      hiddenBond(115, 68, 180, 97) +
      atom(115, 68, 'C', 14, ink, solid) +
      [
        [115, 21],
        [48, 99],
        [144, 125],
        [180, 97],
      ]
        .map(([x, y]) => atom(x, y, 'Cl', 15, teal, pale))
        .join('') +
      guide(272, 60, '每条 C—Cl') +
      guide(272, 86, '都有极性', rust)
  )
})()
