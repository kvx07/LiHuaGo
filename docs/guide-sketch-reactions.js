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
    flow,
    guide,
    wire,
    vector,
    atom,
    flask,
    tube,
    cell,
    lamp,
    solid,
    aqua,
    jar,
    gas,
    bubble,
    reaction,
    sample,
    scale,
  } = guideKit
  draw(
    'CB21a',
    '容器中只有由同一种原子构成的两种分子模型',
    () =>
      b(46, 14, 268, 117, white, teal, 3) +
      rep(8, (i) => {
        const n = i % 3 === 0 ? 3 : 2
        return g(
          81 + 65 * (i % 4),
          42 + 56 * Math.floor(i / 4),
          rep(n, (j) => o((j - (n - 1) / 2) * 15, j === 1 && n === 3 ? -9 : 0, 9, sky, blue)),
          ((i * 47) % 150) - 65
        )
      })
  )
  draw(
    'CB21b',
    '同一种氧化物在酸和碱溶液中的两条反应路径',
    () =>
      sample(68, 99, '氧化物') +
      rep(2, (i) => {
        const y = 36 + i * 73
        return (
          arrow(119, 73, 218, y, i ? teal : rust) +
          guide(162, y + (i ? 16 : 0), i ? '强碱' : '强酸', i ? teal : rust) +
          lab(278, y, i ? '铝酸盐' : '铝盐', 105, !!i)
        )
      })
  )
  draw(
    'CB21c',
    '一个分散系中共存较大的胶体粒子和小离子，区分两者尺寸',
    () =>
      jar(110, 122, 148, 100, pale, 0.88) +
      rep(4, (i) => o([80, 124, 147, 89][i], [64, 51, 95, 97][i], 11, '#ceede3', teal)) +
      rep(10, (i) => {
        const x = [55, 88, 105, 163, 110, 134, 64, 118, 172, 59][i],
          y = [47, 44, 73, 63, 111, 72, 91, 90, 104, 111][i]
        return o(x, y, 3.7, i % 2 ? sky : warm, i % 2 ? blue : rust)
      }) +
      o(228, 54, 11, '#ceede3', teal) +
      guide(284, 59, '胶体粒子') +
      o(228, 94, 3.7, warm, rust) +
      guide(284, 99, '小离子')
  )
  draw(
    'CB21d',
    '在几条转化中跟踪反应前后的铁元素',
    () =>
      gas(76, 32, 'Fe₂O₃') +
      gas(76, 112, 'Fe²⁺', sky, blue) +
      gas(205, 72, 'Fe³⁺', warm, rust, 70, 42) +
      gas(317, 72, 'Fe', pale, teal, 56, 42) +
      arrow(129, 32, 167, 58) +
      arrow(129, 112, 167, 86) +
      arrow(247, 72, 284, 72)
  )
  reaction(
    'CB22a',
    '在铁和铜离子反应中分别追踪两种元素',
    [
      ['Fe', 'Fe²⁺'],
      ['Cu²⁺', 'Cu'],
    ],
    ['', ''],
    '判断谁得到电子'
  )
  draw(
    'CB22b',
    '跟踪铝从单质变成三价离子时转移的电子',
    () =>
      atom(76, 78, 'Al', 25, ink, solid) +
      atom(279, 78, 'Al³⁺', 27, teal, pale) +
      arrow(105, 78, 246, 78, teal) +
      guide(76, 125, '0.20 mol') +
      p('M116 67Q177 0 238 67', gray, 1.4, 'none', '4 4') +
      t(174, 26, 'n(e⁻) ？', rust)
  )
  reaction(
    'CB22c',
    '酸性条件下高锰酸根和二价铁分别变化，反应式尚未配平',
    [
      ['MnO₄⁻', 'Mn²⁺'],
      ['Fe²⁺', 'Fe³⁺'],
    ],
    ['1 mol', '？ mol'],
    '',
    '按元素分别追踪'
  )
  draw(
    'CB22d',
    '同一物质中氯元素分别进入两种不同产物',
    () =>
      o(82, 73, 47, pale, teal) +
      atom(66, 73, 'Cl', 16, teal, white) +
      atom(98, 73, 'Cl', 16, teal, white) +
      guide(80, 140, 'Cl₂　1 mol') +
      rep(2, (i) => {
        const y = 38 + i * 69
        return arrow(134, 73, 225, y, i ? rust : teal) + lab(276, y, i ? 'ClO⁻' : 'Cl⁻', 86, !!i)
      }) +
      guide(180, 26, 'OH⁻')
  )
  reaction(
    'CB22e',
    '按已经发生的反应追踪铁与碘两种元素',
    [
      ['2Fe³⁺', '2Fe²⁺'],
      ['2I⁻', 'I₂'],
    ],
    '',
    '反应显著向右'
  )
  draw(
    'CB23a',
    '将不同固体接入相同的导电性检测电路，另判断物质分类',
    () =>
      wire('M139 91H60V42H300V91H221') +
      cell(118, 42) +
      lamp(232, 42) +
      o(139, 91, 4, white, ink) +
      o(221, 91, 4, white, ink) +
      p('M145 77H215V106H145Z', gray, 1.4, 'none', '4 3') +
      guide(180, 96, '样品') +
      guide(180, 134, '室温固态')
  )
  draw(
    'CB23b',
    '醋酸和氢氧化钠两溶液混合，判断净离子式里的粒子形式',
    () =>
      rep(2, (i) => {
        const x = 95 + i * 169
        return (
          jar(x, 107, 89, 74, i ? sky : warm) +
          guide(x, 87, i ? 'NaOH' : 'CH₃COOH') +
          guide(x, 133, i ? '氢氧化钠溶液' : '醋酸溶液')
        )
      }) + t(180, 84, '＋', gray, 20)
  )
  draw(
    'CB23c',
    '缓慢少量加酸到碳酸钠溶液中，滴加顺序固定',
    () =>
      jar(144, 127, 142, 74, sky) +
      t(144, 110, '1 mol Na₂CO₃') +
      p('M128 11V33L134 44L140 33V11') +
      drop(134, 61) +
      l(158, 87, 219, 26, teal, 3) +
      guide(251, 38, '搅拌') +
      guide(68, 31, '0.50 mol HCl', rust) +
      t(277, 104, '主要产物 ？', teal)
  )
  draw(
    'CB23d',
    '澄清无色的酸性溶液，考察可大量共存的离子',
    () =>
      jar(101, 117, 111, 92, sky) +
      rep(3, (i) => guide(72 + 31 * i, [75, 97, 71][i], 'H⁺', blue)) +
      guide(101, 140, '大量 H⁺') +
      guide(255, 44, '澄清、无色') +
      lab(255, 78, '候选离子组', 124) +
      t(255, 122, '能否大量共存 ？')
  )
  draw(
    'CB23e',
    '依次观察加盐酸和加氯化钡时的现象',
    () =>
      rep(3, (i) => {
        const x = 63 + 117 * i
        return (
          tube(x, 107, sky, 66, 28, 0.66) +
          guide(x, 25, ['原液', '加稀盐酸', '再加 BaCl₂'][i]) +
          guide(x, 133, ['待测', '无沉淀', '白色沉淀'][i]) +
          (i ? arrow(x - 83, 73, x - 36, 73, gray) : '')
        )
      }) + rep(10, (i) => o(289 + (i % 5) * 4, 98 - Math.floor(i / 5) * 5, 2.35, white, gray, 0.6))
  )
  flow(
    'CB23f',
    '先加盐酸再加硝酸银，判断能否据此追溯原有氯离子',
    ['原样', '加盐酸', '加 AgNO₃'],
    ['待检 Cl⁻', 'HCl', '观察'],
    ['可能有碳酸盐', '', '证据足够吗']
  )
  guideSteps(
    'CB24a',
    '模拟，少量钠在足量稀硫酸铜溶液表面反应，判断产生的固体',
    '钠与水反应，生成的氢氧根和铜离子结合为蓝色氢氧化铜沉淀。',
    (done) => {
      const { bench, vessel, bubbles, sediment } = inkLab
      const {
        ball,
        tag,
        layer,
        dash,
        sub,
        t,
        edge,
        ink,
        blue,
        teal,
        label,
        gray,
        arrow,
        l,
        p,
        o,
        white,
        warm,
      } = islandInk
      return (
        bench(142, 224, 68) +
        vessel(
          180,
          142,
          159,
          106,
          0.66,
          'cu',
          layer(
            'surface',
            (done ? '' : ball(51, 35, 7, 'slate')) +
              bubbles(33, 45, 4, blue) +
              bubbles(58, 33, 4, blue) +
              bubbles(75, 42, 5, blue)
          ) + (done ? sediment(3, 103, 153, 14, '#346ba8', '#174791') : '')
        ) +
        (done
          ? t(180, 112, 'Cu²⁺ + 2OH⁻', ink, 14, 'middle', 650) + arrow(180, 115, 180, 129, teal, 2, 6)
          : t(180, 112, '稀 CuSO₄ 溶液', ink, 14, 'middle', 650)) +
        t(92, 21, done ? 'Na 先与水反应' : '少量 Na', ink, 13) +
        p('M143 18H158L154 60', edge, 1.5) +
        tag(279, 20, '模拟现象', teal, 13, 79, '#d9f3e9') +
        p('M184 58L210 42H266', blue, 1.4) +
        sub(291, 46, done ? 'H₂' : '气泡', blue) +
        (done
          ? t(305, 104, 'Cu(OH)₂', blue, 13) + p('M236 135L282 113H329', ink, 1.3)
          : t(309, 106, '固体？', ink, 14) +
            dash(240, 121, 319, 121, edge, 1.4) +
            o(235, 121, 3.5, white, edge, 1.5))
      )
    },
    162
  )
  draw(
    'CB24b',
    '按反应计量，给定过氧化钠和过量二氧化碳，求氧气的量',
    () =>
      sample(63, 93, 'Na₂O₂', 70) +
      guide(63, 122, '0.40 mol') +
      t(120, 75, '＋') +
      gas(175, 69, 'CO₂', sky, blue, 73, 48) +
      guide(175, 122, '足量') +
      arrow(224, 69, 252, 69, gray) +
      gas(301, 69, 'O₂', warm, rust, 76, 48) +
      guide(301, 122, '？ mol'),
    140
  )
  draw(
    'CB24c',
    '两种钠盐各取相同物质的量，分别与足量盐酸反应',
    () =>
      rep(2, (i) => {
        const x = 90 + 180 * i
        return (
          flask(x, 111) +
          bubble(x, 100, 4) +
          guide(x, 25, i ? 'NaHCO₃' : 'Na₂CO₃') +
          guide(x, 136, '0.10 mol') +
          guide(x + 53, 86, 'HCl', rust)
        )
      }) + split()
  )
  draw(
    'CB24d',
    '观察记录中火焰呈黄色，所取样品成分未知',
    () =>
      b(85, 108, 40, 29, sky, ink, 3) +
      p('M92 108C58 72 111 62 101 14Q158 70 119 108Z', rust, 1.5, '#ffd55b') +
      p('M101 108Q80 90 107 70Q123 97 111 108Z', 'none', 0, '#fffce1') +
      guide(239, 62, '观察记录') +
      t(239, 91, '火焰呈黄色', rust)
  )
  draw(
    'CB24e',
    '四氧化三铁在非氧化性酸中溶解，追踪铁的两种价态',
    () =>
      sample(74, 99, 'Fe₃O₄') +
      guide(74, 125, '1 mol') +
      vector(125, 70, 222, 70, '溶解') +
      jar(276, 109, 88, 86, pale) +
      t(276, 66, 'Fe²⁺') +
      t(276, 93, 'Fe³⁺')
  )
  draw(
    'CB24f',
    '铜在氯化铁溶液中全部转化为铜离子，追踪电子转移',
    () =>
      jar(107, 113, 108, 79, '#fee4a6') +
      g(86, 76, b(-7, -33, 14, 66, '#d98659', rust, 1), 21) +
      guide(126, 91, 'Fe³⁺') +
      guide(107, 137, 'Cu　0.10 mol') +
      arrow(173, 74, 217, 74, gray) +
      lab(273, 52, 'Cu²⁺', 95) +
      guide(271, 108, '耗 Fe³⁺ ？')
  )
  draw(
    'CB24g',
    '铁铜混合样品的总质量和反应后氢气的物质的量',
    () =>
      scale(93, 118, '10.0 g') +
      b(71, 48, 21, 24, solid, gray, 1) +
      b(94, 53, 26, 19, '#ecaa82', rust, 1) +
      guide(94, 31, 'Fe、Cu') +
      vector(166, 77, 236, 77, '稀盐酸') +
      gas(289, 77, 'H₂', sky, blue, 83, 49) +
      guide(289, 130, '0.10 mol')
  )
  draw(
    'CB24h',
    '按给定量向铝盐溶液加入氢氧根，判断最终沉淀量',
    () =>
      jar(129, 116, 123, 67, sky) +
      drop(127, 41) +
      guide(124, 23, '3.5 mol OH⁻') +
      guide(129, 96, '1 mol Al³⁺') +
      arrow(206, 85, 244, 85, gray) +
      guide(287, 78, 'Al(OH)₃') +
      guide(287, 102, '？ mol', teal),
    136
  )
})()
