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
    lab,
    split,
    draw,
    dash,
    guide,
    axis,
    vector,
    atom,
    solid,
    jar,
    bubble,
    bond,
    daniell,
    triad,
    hinge,
  } = guideKit
  draw(
    'CB31a',
    '用核素符号标出质量数、原子序数和离子电荷',
    () =>
      t(172, 86, 'Cl', ink, 38) +
      t(139, 63, '37', blue, 18) +
      t(139, 94, '17', teal, 18) +
      t(203, 58, '−', rust, 21) +
      guide(73, 51, '质量数', blue) +
      l(100, 50, 124, 55, blue, 1) +
      guide(65, 110, '原子序数', teal) +
      l(100, 104, 124, 94, teal, 1) +
      guide(277, 44, '所带电荷', rust) +
      l(217, 50, 241, 43, rust, 1),
    136
  )
  draw(
    'CB31b',
    '样品中的两种核素按个数三比一出现',
    () =>
      rep(4, (i) =>
        atom(75 + i * 70, 61, i === 3 ? '37' : '35', 26, i === 3 ? rust : teal, i === 3 ? warm : pale)
      ) + guide(180, 116, '圆内为各核素的近似相对质量'),
    134
  )
  draw(
    'CB31c',
    '两种粒子中一种为中性原子，一种已形成二价阴离子',
    () =>
      atom(77, 65, 'X', 27) +
      atom(277, 65, 'X²⁻', 29, blue, sky) +
      vector(116, 65, 238, 65, '得到 2e⁻') +
      guide(77, 121, '原子序数 ？') +
      guide(277, 121, '18 个电子'),
    138
  )
  draw(
    'CB31d',
    '三种离子的核电荷数和核外电子数，未表示半径大小',
    () =>
      triad(['O²⁻', 'Na⁺', 'Mg²⁺'], { above: ['Z＝8', 'Z＝11', 'Z＝12'], below: ['10e⁻', '10e⁻', '10e⁻'] }),
    126
  )
  draw(
    'CB31e',
    '在元素周期表的第三周期标出硫、氯两个位置',
    () =>
      rep(
        6,
        (i) =>
          b(
            32 + 50 * i,
            41,
            46,
            40,
            i === 3 ? warm : i === 4 ? sky : white,
            i === 3 ? rust : i === 4 ? blue : gray,
            1
          ) +
          t(55 + i * 50, 67, ['Al', 'Si', 'P', 'S', 'Cl', 'Ar'][i]) +
          guide(55 + i * 50, 27, 13 + i)
      ) +
      guide(88, 111, '最高价含氧酸') +
      guide(189, 111, 'H₂SO₄', rust) +
      guide(275, 111, 'HClO₄', blue),
    131
  )
  draw(
    'CB31f',
    '三种卤素的氧化性顺序已知，判断溴能参与的置换',
    () =>
      rep(
        3,
        (i) =>
          lab(67 + 113 * i, 57, ['Cl₂', 'Br₂', 'I₂'][i], 76, i === 1) +
          t(67 + 113 * i, 121, ['Cl⁻', 'Br⁻', 'I⁻'][i])
      ) +
      vector(32, 28, 327, 28, '氧化性减弱', ink, 0, -6) +
      guide(180, 93, '对应离子', gray),
    138
  )
  draw(
    'CB32a',
    '在三种物质的化学式中寻找粒子之间的成键关系',
    () => triad(['NaCl', 'H₂O', 'NH₄Cl']) + guide(180, 109, '哪些粒子之间形成哪种键 ？'),
    128
  )
  draw('CB32b', '由固态升华到气态，比较二氧化碳分子本身和分子间的关系', () => {
    const co2 = (x, y, d = 0) =>
      g(
        x,
        y,
        rep(3, (i) => o((i - 1) * 13, 0, 7.4, i === 1 ? solid : warm, i === 1 ? ink : rust)),
        d
      )
    return (
      rep(4, (i) => co2(58 + (i % 2) * 50, 48 + Math.floor(i / 2) * 37)) +
      vector(134, 66, 203, 66, '升华') +
      co2(229, 34, 34) +
      co2(311, 51, -15) +
      co2(236, 96, -58) +
      co2(303, 105, 26) +
      guide(82, 133, '干冰') +
      guide(271, 137, '气体')
    )
  })
  draw(
    'CB32c',
    '水分子的两个氧氢单键，未标出非键合电子',
    () =>
      g(
        127,
        52,
        rep(2, (i) => bond(0, 0, (i ? 1 : -1) * 53, 41) + atom((i ? 1 : -1) * 53, 41, 'H', 15, blue, sky)) +
          atom(0, 0, 'O', 22, rust, warm)
      ) +
      guide(264, 55, '共 8 个价电子') +
      guide(264, 90, '孤电子对 ？', teal),
    131
  )
  draw(
    'CB33a',
    '恒容反应中跟踪十秒内氢气消耗量与氨气净增加量',
    () =>
      b(28, 22, 304, 106, white, ink, 4) +
      t(180, 57, 'N₂ ＋ 3H₂ ⇌ 2NH₃') +
      dash(42, 72, 318, 72) +
      guide(93, 103, '2 L　·　10 s') +
      guide(237, 103, 'NH₃　＋0.40 mol', teal)
  )
  draw(
    'CB33b',
    '可逆反应在恒温恒容密闭容器中进行，判断哪些量能反映平衡状态',
    () =>
      b(52, 26, 255, 80, pale, teal) +
      rep(3, (i) => t(100 + i * 80, 71, ['N₂', '3H₂', '2NH₃'][i])) +
      t(139, 71, '＋') +
      hinge(218, 73) +
      guide(180, 134, '恒温　恒容　密闭')
  )
  draw(
    'CB33c',
    '两组初态、温度和体积相同，比较使用催化剂和未使用催化剂的结果',
    () =>
      rep(2, (i) => {
        const x = 89 + i * 182
        return (
          b(x - 60, 33, 120, 64, sky, blue) +
          t(x, 72, '反应物 ⇌ 产物') +
          (i ? rep(9, (j) => o(x - 40 + j * 10, 91, 3, solid, teal)) : '') +
          guide(x, 124, i ? '另加催化剂' : '未加催化剂')
        )
      }) + split()
  )
  draw(
    'CB34a',
    '氢气与氯气反应，比较反应前后的化学键种类和个数',
    () =>
      rep(4, (i) => {
        const x = i < 2 ? 76 : 278,
          y = i % 2 ? 97 : 34
        const a = i === 1 ? 'Cl' : 'H',
          z = i === 0 ? 'H' : 'Cl'
        return (
          bond(x - 25, y, x + 25, y) +
          atom(x - 25, y, a, 14, a === 'H' ? blue : teal, a === 'H' ? sky : pale) +
          atom(x + 25, y, z, 14, z === 'H' ? blue : teal, z === 'H' ? sky : pale)
        )
      }) +
      arrow(133, 68, 226, 68, gray) +
      guide(77, 135, '反应前') +
      guide(278, 135, '反应后')
  )
  guideSteps(
    'CB34b',
    '锌铜原电池由导线和盐桥连通，未标电子流向',
    '金属锌失电子，电子经导线到达铜极。',
    (done) => (done ? inkLab.daniell(true, 'Cu', 'Cu²⁺', 'e') : daniell()),
    162
  )
  draw(
    'CB34c',
    '反应需要点燃，反应结束时已向环境净放热',
    () =>
      b(124, 43, 91, 64, pale, teal) +
      t(170, 81, '反应体系') +
      vector(26, 75, 121, 75, '点燃') +
      vector(219, 75, 334, 75, '净放热 85 kJ', rust) +
      guide(177, 137, '恒压')
  )
  draw(
    'CB35a',
    '同种酸中两种金属最初的反应现象，表面状态未经统一处理',
    () =>
      rep(2, (i) => {
        const x = 91 + i * 178
        return (
          jar(x, 115, 100, 82, sky, 0.73) +
          g(x, 80, b(-10, -39, 20, 65, solid, gray, 1), -20) +
          bubble(x + 31, 94, i ? 2 : 6) +
          (i ? '' : bubble(x - 20, 97, 6)) +
          guide(x, 137, i ? '未处理 Al' : 'Mg')
        )
      }) + split()
  )
  draw(
    'CB35b',
    '记录两条产气曲线首次达到 30 毫升所需时间，总产气量相同',
    () =>
      axis(71, 117, 317, 18, 't', '') +
      guide(111, 18, 'V/mL') +
      dash(71, 30, 307, 30) +
      dash(71, 64.8, 214, 64.8) +
      guide(51, 34, '50') +
      guide(51, 70, '30') +
      rep(2, (i) => {
        const x = 142 + 71 * i
        return (
          p(
            i
              ? 'M71 117Q145 84 213 64.8Q292 42 317 34Q329 30 340 30'
              : 'M71 117Q108 83 142 64.8Q210 30 266 30H340',
            i ? rust : teal,
            2.4
          ) +
          dash(x, 65, x, 117) +
          o(x, 64.8, 3.5, white, i ? rust : teal) +
          guide(x, 137, i ? '40 s' : '20 s')
        )
      }) +
      t(141, 51, '甲', teal) +
      t(233, 88, '乙', rust)
  )
  guideSteps(
    'CB35c',
    '锌铜装置两槽间盐桥已取走，导线和电流表仍保持连接',
    '盐桥已取走，两槽失去离子通路，电荷积累使电流很快趋于零。',
    (done) => (done ? inkLab.daniell(false, 'Cu', 'Cu²⁺', 'cut') : daniell(false)),
    162
  )
})()
