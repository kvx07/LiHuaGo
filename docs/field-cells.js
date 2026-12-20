'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    pine,
    teal,
    fog,
    ice,
    blue,
    brick,
    orange,
    rust,
    peach,
    honey,
    sun,
    rep,
    p,
    l,
    o,
    g,
    crisp,
    r,
    t,
    label,
    tag,
    chip,
    arrow,
    vec,
    ball,
    panel,
  } = islandInk

  const { vessel, bubbles, strip, clamp, daniell, colors, glass } = inkLab

  fieldFigure(
    'C06-2',
    '锌铜电池里，两条通路各传什么',
    String.raw`锌被氧化，电子沿导线从锌流向铜。$\ce{Cu^2+}$ 得到电子，在铜片上析出铜。`,
    (i) => daniell(i !== 2, 'Cu', 'Cu²⁺', ['e', 'ion', 'cut'][i]),
    [
      ['外电路'],
      [
        '盐桥',
        String.raw`锌极区新增 $\ce{Zn^2+}$，盐桥阴离子向锌极区移动。铜极区的 $\ce{Cu^2+}$ 被消耗，阳离子向铜极区移动。`,
      ],
      ['取走盐桥', '两槽之间失去离子通路。即使两端仍接着导线，电荷积累也会使持续电流很快趋近于零。'],
    ],
    163
  )
  function membrane(x, y, w, h, c = 'azure') {
    return strip(x, y, w, h, c) + rep(Math.floor(h / 9) - 1, (j) => r(x + 3, y + 6 + 9 * j, w - 6, 2, white))
  }
  function wire(a, b, y = 26, top = 44) {
    return (
      p(`M${a} ${top}V${y}H${b}V${top}`, ink, 3.6) +
      p(`M${a + 1} ${top}V${y - 1}H${b + 1}V${top}`, gray, 1.15)
    )
  }
  function bulbLoad(x = 180, y = 25) {
    return (
      o(x, y, 13, sun, edge, 2) +
      p(`M${x - 8} ${y - 8}l16 16m-16 0l16 -16`, edge, 1.9) +
      rep(6, (j) => g(x, y, l(0, -16, 0, -19, honey, 2), j * 60 + 30))
    )
  }
  fieldFigure(
    'C12-1',
    '氢氧燃料电池的电子和离子',
    String.raw`酸性膜让质子通过。负极 $\ce{H2 -> 2H+ + 2e-}$，正极 $\ce{O2 + 4H+ + 4e- -> 2H2O}$。`,
    (k) => {
      const c = k ? blue : teal
      return (
        wire(97, 263, 24, 62) +
        bulbLoad(180, 24) +
        arrow(108, 24, 145, 24, rust, 3) +
        arrow(213, 24, 250, 24, rust, 3) +
        t(126, 46, 'e⁻', brick, 14) +
        t(231, 46, 'e⁻', brick, 14) +
        vessel(180, 146, 240, 82, 0.91, k ? '#d4e7f7' : '#e2f6eb', '', false) +
        membrane(173, 52, 14, 92, k ? 'azure' : 'jade') +
        strip(90, 55, 14, 78) +
        strip(256, 55, 14, 78) +
        clamp(97, 49, 0.9) +
        clamp(263, 49, 0.9) +
        bubbles(79, 125, 6, blue) +
        bubbles(281, 125, 5, rust) +
        vec(18, 105, 68, 105, 'H₂', 36, 93, blue) +
        vec(341, 105, 292, 105, 'O₂', 325, 93, rust) +
        arrow(k ? 240 : 118, 109, k ? 118 : 240, 109, c, 3.2, 10) +
        tag(180, 93, k ? 'OH⁻' : 'H⁺', c, 15, 47) +
        tag(180, 134, k ? '阴离子膜' : '质子膜', ink, 12, 73) +
        t(96, 168, '负极 · 氧化', pine, 14) +
        t(264, 168, '正极 · 还原', brick, 14)
      )
    },
    [
      ['酸性介质'],
      [
        '碱性介质',
        String.raw`换成传导 $\ce{OH-}$ 的膜，迁移方向改变。负极 $\ce{H2 + 2OH- -> 2H2O + 2e-}$，正极 $\ce{O2 + 2H2O + 4e- -> 4OH-}$。`,
      ],
    ]
  )
  function source(x, y, right = true) {
    return g(
      x,
      y,
      panel(-34, -15, 68, 30, 'slate') +
        chip(-31, -12, 62, 24, ivory) +
        t(-20, 5, right ? '−' : '+', right ? blue : brick, 17) +
        t(20, 5, right ? '+' : '−', right ? brick : blue, 17) +
        p('M2 -9L-5 1H0L-2 9L5 -2H0Z', rust, 1, honey)
    )
  }
  fieldFigure(
    'C12-2',
    '锂离子在两极材料之间往返',
    String.raw`放电时，石墨一侧脱出 $\ce{Li+}$ 并失去电子。离子通过电解质和隔膜，电子经外电路流向磷酸铁一侧。`,
    (i) => {
      const back = !!i
      return (
        wire(62, 298, 26, 65) +
        (i ? source(180, 26) : bulbLoad(180, 26)) +
        rep(2, (j) => {
          let x = j ? 224 : 77
          return arrow(x + (i ? 58 : 0), 26, x + (i ? 0 : 58), 26, rust, 3) + t(x + 29, 17, 'e⁻', brick, 13)
        }) +
        vessel(180, 142, 302, 74, 1, ice, '', false) +
        membrane(175, 57, 10, 84) +
        rep(2, (j) => {
          const x = j ? 298 : 62,
            c = j ? 'clay' : 'slate'
          return (
            strip(x - 6, 57, 12, 78, c) +
            rep(4, (k) => panel(x - (j ? 40 : 0), 72 + k * 16, 40, 8, c)) +
            (i === j ? rep(3, (k) => ball(x + (j ? -24 : 24), 84 + k * 16, 4.5, 'jade')) : '') +
            tag(j ? 262 : 98, 49, i === j ? '氧化' : '还原', i === j ? brick : teal, 12, 48)
          )
        }) +
        tag(180, 93, 'Li⁺', pine, 15, 41) +
        arrow(i ? 249 : 111, 113, i ? 111 : 249, 113, teal, 3) +
        t(75, 165, i ? '石墨 · 阴极' : '石墨 · 负极', ink, 14) +
        t(275, 165, i ? '磷酸铁锂 · 阳极' : '磷酸铁锂 · 正极', ink, 14)
      )
    },
    [
      ['放电'],
      [
        '充电',
        String.raw`接通外电源，原负极接负端，得到电子成为阴极，$\ce{Li+}$ 回到石墨中。右边原正极接正端，失去电子成为阳极。`,
      ],
    ]
  )
  fieldFigure(
    'C12-3',
    '电解硫酸铜，两极怎样配电子',
    String.raw`用惰性电极，且 $\ce{Cu^2+}$ 足量。阴极 $\ce{Cu^2+ + 2e- -> Cu}$，阳极水放出氧气。通过 $4\ \mathrm{mol}$ 电子，理论上可析出 $2\ \mathrm{mol}$ 铜。`,
    (i) => {
      return (
        wire(91, 269, 24, 68) +
        source(180, 24) +
        arrow(134, 24, 103, 24, blue, 2.8) +
        arrow(258, 24, 227, 24, rust, 2.8) +
        t(120, 45, 'e⁻', blue, 13) +
        t(238, 45, 'e⁻', brick, 13) +
        vessel(180, 145, 254, 73, 0.78, 'cu', '', false) +
        strip(82, 51, 18, 80) +
        strip(260, 51, 18, 80, i ? 'clay' : 'slate') +
        clamp(91, 45, 0.87) +
        clamp(269, 45, 0.87) +
        crisp(
          r(79, 89, 4, 43, colors.copper) +
            r(99, 89, 4, 43, colors.copper) +
            r(80, 130, 22, 3, colors.copper) +
            rep(12, (j) => r(101, 91 + j * 3, 3 + (j % 3), 2, j % 2 ? peach : brick))
        ) +
        (i
          ? vec(250, 107, 209, 107, 'Cu²⁺', 229, 96, brick)
          : bubbles(246, 129, 8) + bubbles(285, 116, 6) + tag(232, 67, 'O₂', teal, 14, 38)) +
        arrow(185, 113, 119, 113, blue, 2.6) +
        label(149, 103, 'Cu²⁺', blue) +
        t(94, 169, '阴极 · 析铜', ink, 14) +
        t(254, 169, i ? '铜阳极 · 溶解' : '惰性阳极 · 水放电', ink, 14)
      )
    },
    [
      ['惰性阳极'],
      [
        '铜作阳极',
        String.raw`换成铜阳极。$\ce{Cu -> Cu^2+ + 2e-}$，恰好补充阴极消耗的铜离子。若电流效率均为 100%，两极质量变化量大小相同。`,
      ],
    ]
  )
  fieldFigure(
    'C12-4',
    '水膜下的钢铁为什么会锈蚀',
    String.raw`在中性水膜下，铁失去电子，氧气在另一部位接受电子。正极反应为 $\ce{O2 + 2H2O + 4e- -> 4OH-}$。`,
    (i) => {
      if (i === 2)
        return (
          wire(72, 276, 43, 84) +
          vessel(177, 159, 303, 77, 0.82, 'water', '', false) +
          strip(55, 68, 34, 75) +
          strip(243, 66, 66, 78, 'slate') +
          clamp(72, 62) +
          clamp(276, 60) +
          arrow(112, 43, 232, 43, orange, 2.9) +
          label(174, 29, 'e⁻', rust) +
          t(72, 112, 'Mg', ink) +
          label(143, 136, 'Mg²⁺', teal) +
          arrow(93, 120, 119, 120, teal) +
          t(276, 112, '钢', ink) +
          tag(164, 78, '牺牲阳极保护', pine, 14, 111, fog)
        )
      return (
        panel(20, 119, 320, 49, 'slate') +
        chip(190, 119, 96, 32, ink) +
        p('M32 118Q55 45 136 50C227 52 272 22 328 118Z', glass, 1.7, '#d2edee') +
        label(58, 45, '水膜', edge, 13) +
        l(72, 48, 96, 71, edge, 1.3) +
        label(47, 150, '铁', white, 14, 'middle', edge) +
        t(238, 141, '碳质区域', white, 13) +
        arrow(85, 142, 178, 142, sun, 3) +
        label(132, 160, 'e⁻', white, 14, 'middle', edge) +
        arrow(90, 117, 90, 91, teal, 2.6) +
        label(131, 87, 'Fe²⁺', pine) +
        (i
          ? bubbles(258, 95, 9) +
            label(288, 40, 'H₂', teal) +
            t(212, 88, 'H⁺', brick) +
            arrow(211, 93, 224, 115, rust)
          : arrow(258, 18, 241, 90, blue, 2.4) +
            label(279, 28, 'O₂', blue) +
            t(183, 83, 'OH⁻', teal) +
            arrow(216, 116, 199, 90, teal))
      )
    },
    [
      ['吸氧腐蚀'],
      [
        '析氢腐蚀',
        String.raw`换到强酸性且缺氧的条件，铁仍然氧化。正极接受电子的主要粒子改为质子，$\ce{2H+ + 2e- -> H2 ^}$。`,
      ],
      [
        '用镁保护',
        '较活泼的镁和钢直接电连接，同时接触电解质。镁作为负极优先溶解，钢得到电子，铁的氧化受到抑制。',
      ],
    ]
  )
})()
