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
    dim,
    split,
    draw,
    dash,
    guide,
    ticks,
    vector,
    band,
    atom,
    flask,
    tube,
    solid,
    pink,
    sand,
    jar,
    bottle,
    vol,
    gas,
    bubble,
    filter,
    bond,
    scale,
    pile,
  } = guideKit
  draw(
    'CB11a',
    '密闭容器内的冰受热全部熔化，选择恰当的微观变化',
    () =>
      rep(2, (i) => {
        const x = 78 + i * 203
        return (
          b(x - 51, 29, 102, 82, white, ink, 5) +
          b(x - 54, 21, 108, 10, solid, ink, 2) +
          (i
            ? band(x - 49, 84, 98, 25, sky) + l(x - 49, 84, x + 49, 84, blue)
            : rep(3, (j) =>
                g(x - 18 + j * 20, j === 1 ? 54 : 84, b(-15, -15, 30, 30, sky, blue, 3), [9, 18, 4][j])
              )) +
          t(x, 136, i ? '液态水' : '冰')
        )
      }) + vector(139, 69, 220, 69, '受热', rust)
  )
  draw(
    'CB11b',
    '称取无水硫酸钠，计数对象为钠离子',
    () =>
      scale(99, 119, '14.2 g') +
      pile(99, 72, solid) +
      t(99, 40, 'Na₂SO₄') +
      arrow(175, 81, 216, 81, gray) +
      o(269, 72, 33, pale, teal) +
      t(269, 78, 'Na⁺', teal, 17) +
      guide(269, 130, '计数 ？')
  )
  draw(
    'CB11c',
    '标出水分子中氢、氧的核素质量数',
    () =>
      bond(113, 49, 60, 91) +
      bond(113, 49, 166, 91) +
      atom(113, 49, '¹⁶O', 22, rust, warm) +
      rep(2, (i) => atom(60 + 106 * i, 91, '²H', 17, blue, sky)) +
      guide(112, 133, '²H₂¹⁶O') +
      lab(272, 58, '纯样 20 g', 108) +
      guide(271, 100, '中子物质的量')
  )
  draw(
    'CB11d',
    '相同温度和压强下相同体积的氧气和臭氧',
    () =>
      rep(2, (i) => {
        const x = 90 + 182 * i
        return (
          b(x - 57, 17, 114, 81, i ? sky : pale, i ? blue : teal) +
          rep(i ? 3 : 2, (j) =>
            o(x + (i ? (j - 1) * 21 : (j - 0.5) * 23), i && j === 1 ? 48 : 62, 13, white, i ? blue : teal)
          ) +
          guide(x, 121, i ? 'O₃　5.6 L' : 'O₂　5.6 L')
        )
      }) + split(),
    137
  )
  draw(
    'CB11e',
    '同温同压，氢气和氮气的气体体积比为一比三',
    () =>
      rep(4, (i) => gas(72 + i * 72, 61, i ? 'N₂' : 'H₂', i ? sky : warm, i ? blue : rust, 66, 64)) +
      dim(39, 103, 105, 'V') +
      dim(111, 103, 321, '3V'),
    136
  )
  draw(
    'CB11f',
    '根据质量分数、密度和摩尔质量换算溶质的物质的量浓度',
    () =>
      bottle(84, 115, 'NaOH') +
      guide(84, 137, '质量分数 10%') +
      arrow(132, 73, 182, 73, gray) +
      t(266, 45, 'ρ＝1.10 g/mL') +
      t(266, 72, 'M＝40 g/mol') +
      lab(266, 109, 'c ＝ ？')
  )
  draw(
    'CB11g',
    '对照反应式检查氢气和氧气的投料量',
    () =>
      rep(
        2,
        (i) =>
          gas(
            71,
            39 + 64 * i,
            [3, 1][i] + ' mol ' + (i ? 'O₂' : 'H₂'),
            i ? sky : pale,
            i ? blue : teal,
            98,
            42
          ) + arrow(125, 39 + i * 64, 188, 70, gray)
      ) +
      b(187, 48, 62, 49, white, ink) +
      guide(218, 77, '反应') +
      arrow(252, 72, 280, 72) +
      t(315, 77, 'H₂O ？'),
    142
  )
  draw(
    'CB12a',
    '用多组相同反应装置比较产气速率，温度与投料可调整',
    () =>
      rep(2, (i) => {
        const x = 55 + i * 173
        return (
          flask(x, 111, i ? warm : sky) +
          b(x - 10, 39, 20, 8, solid, ink, 1) +
          p(`M${x} 61V26h37`, ink, 2) +
          b(x + 37, 16, 57, 20, white, ink, 1) +
          b(x + 70, 17, 5, 18, pale, teal, 0) +
          l(x + 75, 26, x + 102, 26, teal, 2.4) +
          l(x + 102, 18, x + 102, 34, teal, 2) +
          ticks(x + 40, 17, 25, 5, gray, 6) +
          bubble(x, 102, 4) +
          t(x, 136, i ? '乙组' : '甲组') +
          t(x - 39, 64, i ? 'T₂' : 'T₁')
        )
      }) + split()
  )
  draw(
    'CB12b',
    '无色溶液加入酚酞后变红，判断溶质能否确定',
    () =>
      jar(81, 117, 69, 66, sky, 0.64) +
      drop(81, 38) +
      guide(118, 28, '酚酞') +
      arrow(136, 86, 220, 86, gray) +
      jar(273, 117, 69, 66, pink, 0.64) +
      guide(81, 139, '待测液') +
      guide(273, 139, '变红', rust)
  )
  draw(
    'CB13a',
    '含泥沙的食盐水，要保留溶液，去除不溶物',
    () =>
      rep(2, (i) => {
        const x = 82 + 196 * i
        return (
          jar(x, 112, 90, 79, i ? sky : '#e8e1cf') +
          (i
            ? ''
            : rep(27, (j) =>
                o(x + Math.cos(j * 3.36) * 38, 106 - (j % 4) * 3.5, 2.5, sand, '#8c725e', 0.65)
              )) +
          guide(x, 139, i ? '澄清食盐水' : '食盐水与泥沙')
        )
      }) + vector(141, 75, 222, 75, '操作 ？')
  )
  draw(
    'CB13b',
    '静置分层的分液漏斗，已知两相密度，判断有机相所在位置',
    () =>
      g(
        93,
        0,
        p('M-9 18V31Q-48 38 -37 67Q-34 80 -5 98V126L5 134V98Q34 80 37 67Q48 38 9 31V18Z', ink, 1.7, pale) +
          p('M-36 63Q-35 77 0 98Q35 77 36 63Z', 'none', 0, sky) +
          l(-37, 63, 37, 63, blue, 1.2) +
          b(-15, 11, 30, 11, solid, ink, 1) +
          b(-13, 102, 26, 8, solid, ink, 2) +
          guide(0, 56, '甲') +
          guide(0, 81, '乙')
      ) +
      t(250, 46, 'ρ有机＝1.25 g/mL') +
      t(250, 75, 'ρ水＝1.02 g/mL') +
      guide(250, 112, '有机相在 ？', teal)
  )
  draw(
    'CB13c',
    '洗涤难溶固体，原滤液和洗涤液分别收集',
    () =>
      filter(78, 111) +
      p('M59 46Q78 35 97 46L78 70Z', gray, 1.15, solid) +
      drop(78, 21) +
      jar(78, 138, 56, 44, sky, 0.42) +
      rep(
        3,
        (i) =>
          tube(170 + i * 72, 107, sky, 62, 26, 0.45) +
          guide(170 + i * 72, 133, ['原滤液', '初洗液', '末洗液'][i])
      )
  )
  draw(
    'CB13d',
    '在含有少量碳酸钾的氯化钾溶液中加入待选试剂',
    () =>
      jar(103, 120, 120, 89) +
      guide(103, 78, 'KCl') +
      guide(103, 103, '少量 K₂CO₃', rust) +
      drop(126, 33) +
      p('M143 23H219', gray, 1.25) +
      t(268, 36, '试剂 ？', teal) +
      t(263, 82, '去 K₂CO₃') +
      guide(262, 110, '不引入新盐')
  )
  draw(
    'CB14a',
    '无色液体瓶失去可辨认的标签，无法确认内容',
    () =>
      bottle(94, 123, '', sky) +
      g(
        196,
        96,
        b(-28, -17, 56, 34, white, gray, 1) +
          rep(3, (i) => l(-18, -9 + i * 9, 16, -9 + i * 9, gray, 1.3, '3 3')),
        12
      ) +
      t(95, 94, '？', rust) +
      guide(208, 44, '标签脱落') +
      p('M284 48L317 105H251Z', rust, 2, warm) +
      t(284, 92, '!', rust, 26)
  )
  draw(
    'CB14b',
    '废液的澄清度与酸碱性不能反映全部组分，需核对原记录',
    () =>
      jar(83, 112, 80, 69, sky) +
      guide(83, 135, '澄清废液') +
      b(168, 24, 149, 101, pale, teal) +
      b(211, 16, 63, 16, white, ink, 3) +
      t(241, 55, '废液记录') +
      guide(241, 83, '接近中性') +
      t(241, 111, '含 Ag⁺', rust)
  )
  draw(
    'CB15a',
    '容量瓶配液，求需称取的氯化钠质量',
    () =>
      scale(88, 123, '？ g') +
      pile(88, 76, solid) +
      t(88, 45, 'NaCl') +
      arrow(160, 86, 215, 86, gray) +
      vol(273, 128) +
      t(273, 115, '250', ink, 13) +
      guide(324, 121, 'mL') +
      guide(181, 33, '0.200 mol/L', teal)
  )
  draw(
    'CB15b',
    '眼睛低于刻度线，斜向上观察液面和近侧刻度',
    () =>
      p('M190 15V127M268 15V127', ink, 2) +
      p('M191 32Q229 53 267 32V128H191Z', 'none', 0, sky) +
      p('M191 32Q229 53 267 32', blue, 1.6) +
      l(179, 57, 191, 57, rust, 2.6) +
      dash(56, 106, 229, 42.5, teal) +
      p('M29 107Q42 90 62 106Q46 122 29 107Z', ink, 1.6, white) +
      o(48, 105, 5, teal, teal) +
      guide(138, 48, '刻度线', rust) +
      t(60, 140, '仰视') +
      guide(309, 84, '瓶颈')
  )
  draw(
    'CB15c',
    '原液量取后稀释至容量瓶刻度，溶质种类相同',
    () =>
      bottle(72, 113, '原液') +
      guide(72, 136, '2.00 mol/L') +
      vol(281, 116) +
      guide(282, 139, '0.300 mol/L') +
      t(281, 101, '100', blue, 13) +
      vector(118, 68, 231, 68, '量取 V ？') +
      guide(182, 91, '加水稀释') +
      guide(324, 114, 'mL')
  )
})()
