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
    cup,
    drop,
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
    guide,
    vector,
    atom,
    tube,
    solid,
    jar,
    gas,
    filter,
    tubes,
    sample,
  } = guideKit
  tubes(
    'CB25a',
    '演示记录中紫色石蕊先变红后褪色',
    ['紫色石蕊', '加入氯水', '继续观察'],
    ['#b795d5', '#f58286', white],
    [],
    ['紫色', '变红', '褪色']
  )
  draw(
    'CB25b',
    '由化学式识别计量关系，求对应的次氯酸根物质的量',
    () =>
      sample(93, 101, 'Ca(ClO)₂', 115) +
      guide(91, 129, '0.10 mol') +
      arrow(161, 72, 219, 72, gray) +
      atom(267, 72, 'ClO⁻', 28, teal, pale) +
      guide(266, 129, '？ mol')
  )
  draw(
    'CB25c',
    '比较两种物质中各元素的去向，追踪可能损失的养分',
    () =>
      sample(74, 97, '(NH₄)₂SO₄', 100) +
      sample(193, 97, 'Ca(OH)₂', 91, 57, true) +
      guide(73, 124, '硫酸铵') +
      guide(194, 124, '熟石灰') +
      arrow(251, 63, 289, 36, gray) +
      guide(302, 70, '气体 ？'),
    141
  )
  draw(
    'CB25d',
    '模拟喷泉的水柱因密封状态改变而降低',
    () =>
      rep(2, (i) => {
        const x = 87 + i * 185
        return g(
          x,
          0,
          o(0, 44, 34, white, ink) +
            b(-11, 72, 22, 11, solid, ink, 1) +
            cup(-33, 94, 66, 36, 0.76, sky) +
            b(-3, 50, 6, 69, white, blue, 0) +
            l(0, 50, 0, 119, blue, 1.4) +
            (i
              ? p('M0 50Q5 40 10 51M0 50Q-4 40 -10 51', blue) + p('M6 69L11 74L7 83', rust, 2.4)
              : p('M0 50Q5 5 18 35M0 50Q-6 7 -18 36', blue, 2)) +
            guide(61, 50, 'NH₃') +
            guide(-58, 90, i ? '漏气' : '完好', i ? rust : teal)
        )
      }) + split()
  )
  draw(
    'CB25e',
    '将三组氮元素转化放在一起，辨认氮的固定',
    () =>
      rep(3, (i) => {
        const y = 28 + i * 46
        return (
          t(90, y + 5, ['NH₃', 'N₂', 'NO₂'][i]) +
          arrow(135, y, 222, y, teal) +
          t(270, y + 5, ['NO', 'NH₃', 'HNO₃'][i])
        )
      }),
    147
  )
  draw(
    'CB25f',
    '跟踪二氧化氮最终转变为硝酸，氧气用量待求',
    () =>
      gas(73, 35, 'NO₂', warm, rust) +
      gas(73, 107, 'O₂', sky, blue) +
      guide(162, 40, '0.60 mol') +
      guide(160, 112, '？ mol', rust) +
      arrow(199, 35, 242, 61, gray) +
      arrow(199, 107, 242, 81, gray) +
      lab(294, 72, 'HNO₃', 85) +
      guide(277, 29, '有水参与')
  )
  draw(
    'CB25g',
    '稀硝酸反应后的氮分别存在于硝酸盐和还原产物中',
    () =>
      lab(69, 65, '稀 HNO₃', 98) +
      guide(100, 110, 'Cu　0.30 mol') +
      rep(2, (i) => {
        const y = 35 + i * 72
        return arrow(125, 65, 224, y, i ? rust : teal) + lab(281, y, i ? 'NO' : 'Cu(NO₃)₂', 101, !!i)
      }) +
      guide(269, 140, '被还原的部分 ？', rust)
  )
  draw(
    'CB25h',
    '演示记录给出溶液褪色和硫元素的最终化合价',
    () =>
      tube(72, 111, '#b8a1d3', 80, 32, 0.7) +
      tube(210, 111, white, 80, 32, 0.7) +
      guide(76, 137, '酸性 KMnO₄') +
      vector(109, 69, 178, 69, 'SO₂') +
      guide(210, 137, '褪色') +
      guide(294, 61, '最终') +
      guide(295, 88, 'S 为 ＋6', rust)
  )
  draw(
    'CB25i',
    '根据反应式中硫的去向区分生成盐的硫和被还原的硫',
    () =>
      t(180, 26, 'Cu ＋ 2H₂SO₄ → CuSO₄ ＋ SO₂ ＋ 2H₂O') +
      lab(74, 85, '2H₂SO₄', 106) +
      rep(2, (i) => {
        const y = 59 + 55 * i
        return arrow(133, 84, 217, y, gray) + lab(276, y, i ? 'SO₂' : 'CuSO₄', 99, !!i)
      })
  )
  draw(
    'CB25j',
    '集成电路的基片与石英光纤，比较材料成分',
    () =>
      b(57, 37, 72, 64, pale, ink, 2) +
      rep(5, (i) =>
        rep(2, (j) =>
          p(
            `M${68 + i * 12} ${j ? 101 : 37}v${j ? 10 : -10}M${j ? 129 : 57} ${45 + 12 * i}h${j ? 10 : -10}`,
            ink,
            2
          )
        )
      ) +
      b(76, 50, 34, 38, teal, teal, 1) +
      guide(93, 137, '芯片基底') +
      split() +
      p('M220 33C252 35 236 94 310 95', blue, 16) +
      p('M220 33C252 35 236 94 310 95', sky, 11) +
      p('M220 33C252 35 236 94 310 95', rust, 2) +
      guide(272, 137, '石英光纤')
  )
  draw(
    'CB26a',
    '混合物经酸处理和过滤，判断应从滤液还是滤渣回收铜',
    () =>
      sample(62, 93, 'CuO、SiO₂', 104) +
      vector(116, 63, 188, 63, '稀硫酸') +
      filter(227, 111) +
      jar(227, 141, 47, 42, sky, 0.42) +
      guide(309, 60, '滤渣 ？') +
      guide(309, 129, '滤液 ？')
  )
  draw(
    'CB26b',
    '从铝的化合物获得金属铝，选择工业冶炼方法',
    () =>
      sample(73, 101, '铝的化合物', 100) +
      vector(135, 72, 215, 72, '冶炼 ？') +
      rep(2, (i) => g(266 + 14 * i, 80 - 15 * i, p('M-40 4L-33 -10H28L37 4Z', ink, 1.4, solid))) +
      guide(272, 117, '金属铝'),
    137
  )
  tubes(
    'CB27a',
    '铁盐溶液加硫氰酸钾，再加合适氧化剂的现象',
    ['原液', '加 KSCN', '再氧化'],
    ['#f5f7f7', '#f5f7f7', '#dc625a'],
    [],
    ['待测', '未显红', '显红']
  )
  draw(
    'CB27b',
    '反应后用稀硫酸酸化再检验硫酸根，审查证据来源',
    () =>
      jar(103, 115, 111, 68, sky) +
      drop(102, 44) +
      guide(102, 25, '稀 H₂SO₄', rust) +
      guide(103, 98, '反应后溶液') +
      arrow(177, 82, 218, 82, gray) +
      lab(279, 83, '检 SO₄²⁻', 103) +
      guide(260, 122, '来源唯一吗')
  )
  draw(
    'CB27c',
    '粗盐水净化的实际加药顺序，氯化钡最后加入',
    () =>
      rep(3, (i) => {
        const x = 62 + 118 * i
        return (
          jar(x, 107, 70, 53, sky) +
          guide(x, 26, ['NaOH', 'Na₂CO₃', 'BaCl₂'][i]) +
          drop(x, 42) +
          (i ? arrow(x - 77, 76, x - 40, 76, gray) : '')
        )
      }) + guide(180, 135, '三种除杂试剂都过量')
  )
})()
