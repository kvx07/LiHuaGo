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
    wave,
    split,
    draw,
    dash,
    guide,
    vector,
    flask,
    tube,
    solid,
    gas,
    sample,
    linePart,
    chain,
    branch,
    repeatUnit,
  } = guideKit
  draw(
    'CO31a',
    '加聚物主链和甲基支链，两个括号外的键通向相邻单元',
    () =>
      repeatUnit(
        176,
        72,
        l(-107, -18, 107, -18) + chain(0, -18, ['CH₂', 'CH'], [], 77) + branch(34, -18, 'CH₃', 1, 42),
        173,
        89
      ) + guide(180, 143, '由一种烯烃加聚得到'),
    157
  )
  draw(
    'CO31b',
    '聚丁二烯的重复单元，给定 n 等于一百',
    () =>
      repeatUnit(
        179,
        60,
        l(-139, 0, 139, 0) + chain(0, 0, ['CH₂', 'CH', 'CH', 'CH₂'], [1, 2, 1], 51),
        239,
        53
      ) + guide(180, 117, 'n＝100　忽略端基'),
    140
  )
  draw(
    'CO31c',
    '聚酯重复单元中的酯键与碳链连接，求单体',
    () =>
      repeatUnit(
        168,
        65,
        l(-118, 16, 118, 16) + chain(0, 16, ['O', 'CH₂', 'C'], [], 56) + branch(56, 16, 'O', 2, -42, rust),
        183,
        86
      ) + guide(179, 142, '由一种羟基酸缩聚得到'),
    156
  )
  draw(
    'CO31d',
    '等数目的二元酸和二元醇形成一条无环链，比较单体个数与连接数',
    () =>
      rep(10, (i) => {
        const x = 40 + i * 31
        return (
          (i ? l(x - 19, 55, x - 12, 55) : '') +
          b(x - 12, 41, 24, 28, i % 2 ? pale : warm, i % 2 ? teal : rust, 2) +
          guide(x, 97, i % 2 ? '醇' : '酸')
        )
      }) + guide(180, 128, '每形成一处酯键脱去 1 个 H₂O'),
    145
  )
  draw(
    'CO32a',
    '把葡萄糖水溶液中的环状和开链形式分别列出，考虑还原性',
    () =>
      p('M45 76L69 39H113L137 76L113 113H69Z', teal, 2) +
      linePart(113, 39, 'O', rust) +
      guide(89, 80, '环状') +
      guide(90, 137, '仅画环骨架', gray) +
      split(170) +
      t(257, 66, '开链') +
      guide(258, 93, '含醛基') +
      guide(258, 132, '比例很小', gray)
  )
  draw(
    'CO32b',
    '各一摩尔二糖分别充分水解，比较实际生成的葡萄糖量',
    () =>
      rep(2, (i) => {
        const y = 39 + i * 65
        return (
          lab(79, y, i ? '麦芽糖' : '蔗糖', 93, !!i) +
          guide(152, y + 5, '1 mol') +
          vector(180, y, 255, y, '水解') +
          guide(303, y + 5, '葡萄糖 ？')
        )
      }),
    142
  )
  draw(
    'CO32c',
    '由纯淀粉水解获得葡萄糖，关注计量单元中的元素组成',
    () =>
      sample(75, 97, '(C₆H₁₀O₅)ₙ', 111) +
      guide(75, 126, '32.4 g') +
      vector(144, 68, 218, 68, '水解') +
      gas(286, 68, 'C₆H₁₂O₆') +
      guide(285, 125, '？ g'),
    140
  )
  draw(
    'CO32d',
    '甘氨酸结构简式，在足量强碱中判断主要存在形态',
    () =>
      chain(179, 71, ['H₂N', 'CH₂', 'C', 'OH'], [], 63) +
      branch(210.5, 71, 'O', 2, -40, rust) +
      guide(179, 122, '置于强碱溶液，判断净电荷'),
    143
  )
  draw(
    'CO32e',
    '共有三条彼此独立的开链，链段长度未按实数绘制',
    () =>
      rep(3, (i) => {
        const y = 27 + i * 36
        return (
          t(41, y + 5, 'N', teal) +
          t(319, y + 5, 'C', rust) +
          rep(
            2,
            (j) =>
              l(60 + 150 * j, y, 148 + 150 * j, y, ink, 1.4) +
              rep(4, (k) => o(60 + 150 * j + k * 29.33, y, 8, pale, teal))
          ) +
          dash(158, y, 200, y)
        )
      }) + guide(180, 138, '总计 120 个残基　·　中间省略', gray)
  )
  draw(
    'CO32f',
    '鸡蛋清受热前可流动，受热后出现凝固现象',
    () =>
      tube(88, 109, sky, 76, 42, 0.62) +
      tube(274, 109, white, 76, 42, 0.62) +
      rep(15, (i) => o(274 + 12 * Math.sin(i * 5), 65 + Math.floor(i / 3) * 8, 5, solid, gray, 0.8)) +
      guide(89, 137, '蛋清') +
      vector(132, 77, 231, 77, '受热', rust) +
      guide(275, 137, '凝固')
  )
  draw(
    'CO32g',
    '腺嘌呤与核糖相连，给定分子没有磷酸基团',
    () =>
      p('M42 52L112 28L152 78L103 111L43 96Z', teal, 1.8, pale) +
      t(91, 78, '核糖') +
      l(152, 78, 218, 78, ink, 2.4) +
      guide(188, 62, '糖苷键') +
      b(218, 50, 102, 56, warm, rust, 3) +
      t(269, 83, '腺嘌呤') +
      guide(179, 136, '不含磷酸基团')
  )
  draw(
    'CO32h',
    '两条互补链，给定整段碱基对总数和腺嘌呤总数',
    () =>
      p('M33 43H326M33 99H326', ink, 2.5) +
      rep(7, (i) => {
        const x = 52 + i * 43
        return i === 3
          ? dash(x - 9, 71, x + 16, 71)
          : rep(2, (j) => b(x - 12, 44 + 31 * j, 24, 23, j ? pale : sky, j ? teal : blue, 2))
      }) +
      guide(180, 26, '共 100 对') +
      guide(180, 133, '两条链合计 30 个 A')
  )
  draw(
    'CO32i',
    '区分二肽链的氨基端和羧基端，两个待排残基分别来自甘氨酸和丙氨酸',
    () =>
      lab(100, 32, '甘氨酸', 107) +
      lab(260, 32, '丙氨酸', 107, true) +
      t(52, 102, 'N 端') +
      t(309, 102, 'C 端') +
      l(92, 97, 268, 97) +
      rep(2, (i) => b(107 + i * 83, 77, 63, 40, white, gray) + t(138 + i * 83, 103, '？', teal)),
    141
  )
  draw(
    'CO33a',
    '线性高分子与具有交联点的网络，线条仅表示链的连接关系',
    () =>
      rep(
        3,
        (i) =>
          wave(25, 37 + 31 * i, 128, 94, 10, teal, i * 0.79) +
          wave(206, 37 + 31 * i, 128, 94, 10, blue, i * 0.79)
      ) +
      rep(5, (i) => {
        const x = 225 + i * 24,
          k = i % 2
        const y = (j) => 37 + 31 * j - 10 * Math.sin(((x - 206) * Math.PI * 2) / 94 + j * 0.79)
        return l(x, y(k), x, y(k + 1), rust, 1.9) + o(x, y(k), 3, warm, rust) + o(x, y(k + 1), 3, warm, rust)
      }) +
      split() +
      guide(90, 137, '线性链') +
      guide(269, 137, '交联网络')
  )
  draw(
    'CO33b',
    '拉伸前后的链段取向变化，纤维轴沿水平方向',
    () =>
      rep(4, (i) => {
        const y = 43 + 19 * i
        return wave(28, y, 109, 60, 13, teal, i)
      }) +
      vector(145, 73, 206, 73, '拉伸', rust) +
      rep(4, (i) => wave(222, 32 + 20 * i, 106, 105, 3, teal, i)) +
      vector(222, 133, 328, 133, '轴向', ink)
  )
  draw(
    'CO34a',
    '同一水解液分为两份，一份遇碘显蓝，另一份检出还原性糖',
    () =>
      flask(77, 106) +
      guide(77, 132, '水解后') +
      rep(2, (i) => {
        const y = 38 + 71 * i
        return (
          arrow(131, 72, 194, y, gray) +
          tube(216, y + 23, i ? sky : '#596dad', 48, 23, 0.58) +
          guide(285, y + 4, i ? '还原糖阳性' : '遇碘显蓝')
        )
      })
  )
  draw(
    'CO34b',
    '水解样品和葡萄糖对照进行相同检验，未观察到阳性现象',
    () =>
      rep(2, (i) => {
        const x = 88 + i * 181
        return (
          tube(x, 108, sky, 69, 31, 0.6) +
          guide(x, 25, i ? '已知葡萄糖' : '水解液') +
          guide(x, 135, '未见阳性', rust)
        )
      }) + split()
  )
})()
