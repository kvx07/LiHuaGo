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
    grid,
    wave,
    dim,
    split,
    draw,
    table,
    dash,
    guide,
    box,
    axis,
    arc,
    coil,
    wire,
    em,
    vector,
    band,
  } = guideKit
  draw(
    'PX211a',
    '探头和反射界面之间的脉冲往返，已知总耗时',
    () =>
      band(45, 43, 270, 81, sky) +
      l(45, 43, 315, 43, blue) +
      l(45, 124, 315, 124, blue, 2.2) +
      box(160, 42, '探头', 87, 30) +
      arrow(147, 46, 147, 120, teal) +
      arrow(176, 120, 176, 46, rust) +
      guide(100, 89, '发射', teal) +
      guide(216, 89, '返回', rust) +
      guide(254, 28, '共 60 μs') +
      guide(187, 142, '反射界面') +
      p('M322 43H331V124H322', gray, 1.3) +
      t(343, 89, 'd')
  )
  draw(
    'PX212a',
    '血流速度沿血管方向不变，比较两个声束与血流的夹角',
    () =>
      rep(2, (i) => {
        const x = 87 + i * 180
        return (
          band(x - 72, 65, 144, 48, warm) +
          p(`M${x - 72} 65h144M${x - 72} 113h144`, rust) +
          arrow(x, 89, x + 63, 89, rust, 2) +
          arrow(x - (i ? 40.5 : 67), 89 - (i ? 70.15 : 0), x - (i ? 2.6 : 5), 89 - (i ? 4.5 : 0), teal, 2.4) +
          o(x, 89, 4.5, white, ink) +
          guide(x, 136, i ? '60°' : '0°')
        )
      }) +
      dash(267, 89, 291, 130.57) +
      arc(267, 89, 31, 0, 60, teal) +
      guide(310, 81, '血流', rust) +
      guide(61, 52, '声束', teal) +
      split()
  )
  draw(
    'PX213a',
    '入射强度和厚度相同，两块样品的衰减比例不同',
    () =>
      rep(2, (i) => {
        const y = 42 + 66 * i
        return (
          vector(27, y, 119, y, 'I₀', blue) +
          b(119, y - 24, 130, 48, i ? warm : pale, i ? rust : teal) +
          t(184, y + 4, i ? '乙　40%' : '甲　70%') +
          vector(250, y, 332, y, 'I ？', ink)
        )
      }) + guide(184, 147, '标注为衰减百分比'),
    161
  )
  draw(
    'PX214a',
    '两块平行薄片在正面观察时轮廓完全重合',
    () =>
      rep(2, (i) =>
        g(
          113 + i * 84,
          72,
          p('M0 -35L29 -52V35L0 52Z', i ? teal : blue, 1.5, i ? pale : sky) + t(14, 5, i ? '乙' : '甲')
        )
      ) +
      rep(2, (i) => dash(113, 37 + 87 * i, 197, 37 + 87 * i)) +
      vector(18, 73, 97, 73, '正视', gray) +
      arrow(235, 72, 262, 72, gray) +
      b(275, 30, 62, 85, '#d2e8eb', teal, 1) +
      guide(305, 136, '投影')
  )
  draw(
    'PX215a',
    '利用传播和回波定位内部界面，示意从探头获得的回波信号',
    () =>
      b(28, 50, 48, 49, pale, teal) +
      p('M76 50L92 37V112L76 99Z', teal, 1.4, pale) +
      rep(3, (i) => arc(87, 75, 19 + i * 9, -42, 42, blue)) +
      p('M151 20Q170 42 155 67T159 123', ink, 2.6) +
      guide(152, 141, '界面') +
      axis(207, 104, 317, 27, 't', '') +
      p('M211 96H222l4 -54 5 54H266l3 -34 4 34H309', rust, 2) +
      guide(274, 29, '回波')
  )
  draw(
    'PX221a',
    '按一天计量，比较实际发电量和全天满功率发电量',
    () =>
      grid(61, 39, 247, 65, 61.75, 32.5) +
      p('M61 102V39H308V102Z', teal, 1.5, pale) +
      t(185, 63, '额定 100 MW', teal) +
      guide(185, 87, '实际 720 MW·h') +
      dim(61, 115, 308, '一天'),
    144
  )
  draw(
    'PX222a',
    '入射线与面板法线的夹角为 60 度，标出面板面积',
    () =>
      b(50, 99, 260, 13, sky, blue, 2) +
      rep(10, (i) => l(61 + 26 * i, 99, 61 + 26 * i, 112, blue, 1.1)) +
      dash(186, 13, 186, 99) +
      guide(212, 26, '法线') +
      arrow(50, 20.48, 186, 99, rust, 2.6) +
      arc(186, 99, 48, -150, -90) +
      t(153, 48, '60°', rust) +
      guide(266, 73, '效率 20%') +
      guide(180, 139, '面板 2 m²', blue)
  )
  draw(
    'PX223a',
    '相同时间间隔均为一个半衰期，观察发热功率变化',
    () =>
      rep(3, (i) => {
        const x = 62 + i * 118
        return (
          o(x, 64, 24, i ? warm : pale, i ? rust : teal) +
          t(x, 69, ['P₀', 'P₁', 'P₂'][i]) +
          guide(x, 120, ['初始', 'T½', '2T½'][i]) +
          (i < 2 ? arrow(x + 30, 64, x + 86, 64, gray) : '')
        )
      }),
    139
  )
  draw(
    'PX224a',
    '同样扫风面积和空气密度下，入射风速翻倍',
    () =>
      rep(2, (i) => {
        const x = 132 + i * 171
        return (
          ellipse(x, 68, 15, 46, pale, teal) +
          rep(3, (j) => arrow(x - 18 - 46 * (i + 1), 48 + 20 * j, x - 18, 48 + 20 * j, blue)) +
          t(x - 51, 33, i ? '2v' : 'v', blue) +
          guide(x, 137, '面积 S')
        )
      }) + split()
  )
  table(
    'PX231a',
    '两种材料的强度和密度，按单位密度对应强度比较',
    ['材料', '强度 / MPa', '密度 / (g·cm⁻³)'],
    [
      ['甲', 600, 3],
      ['乙', 800, 5],
    ]
  )
  draw('PX232a', '立方体沿每一条边分成十等份，再把所有小立方体分开', () => {
    const cube = (x, y, n) =>
      g(
        x,
        y,
        p('M0 0L3 -2H13V8L10 10H0Z', teal, 0.24, pale) + p('M0 0H10V10M10 0L13 -2M10 10L13 8', teal, 0.24),
        0,
        n
      )
    return (
      cube(49, 41, 8) +
      rep(9, (i) => {
        const a = 8 + 8 * i
        return p(
          `M49 ${41 + a}h80l24 -16M${49 + a} 121V41l24 -16M${51.4 + 2.4 * i} ${39.4 - i * 1.6}h80v80`,
          teal,
          0.72
        )
      }) +
      arrow(171, 76, 208, 76, gray) +
      rep(9, (i) => cube(225 + (i % 3) * 32, 33 + Math.floor(i / 3) * 32, 1.79)) +
      guide(265, 137, '共 1000 块')
    )
  })
  draw(
    'PX233a',
    '超导线圈在恒定直流下工作，考察线圈本身的电阻损耗',
    () =>
      coil(97, 72, 11, teal, 16, 39) +
      wire('M23 72H85M269 72H337') +
      vector(26, 72, 82, 72, 'I', rust) +
      guide(178, 134, '保持超导')
  )
  draw(
    'PX234a',
    '传感器接收声压变化，输出电信号',
    () =>
      rep(5, (i) => arc(25, 67, 32 + i * 13, -32, 32, blue)) +
      guide(85, 132, '声压变化', blue) +
      b(140, 30, 60, 73, pale, teal) +
      t(170, 72, '探头') +
      p('M200 48H233V76H260M200 82H223V101H260') +
      b(260, 49, 74, 64, white, ink) +
      wave(266, 80, 62, 24, 15, rust) +
      guide(295, 132, '电信号', rust)
  )
  draw(
    'PX241a',
    '连续声信号在等间隔时刻采样，每次按相同位数编码',
    () =>
      wave(29, 61, 300, 159, 38, blue) +
      l(29, 61, 329, 61, gray, 1.2) +
      rep(15, (i) => {
        const x = 32 + i * 21,
          y = 61 - 38 * Math.sin(((x - 29) * Math.PI * 2) / 159)
        return l(x, 61, x, y, teal, 1.4) + o(x, y, 3.5, warm, rust)
      }) +
      guide(179, 134, '每秒 8000 次，每次 16 bit')
  )
  draw(
    'PX242a',
    '手机和机内敏感元件一同自由下落，忽略空气阻力',
    () =>
      b(120, 16, 64, 110, pale, teal, 8) +
      b(126, 23, 52, 87, white, teal) +
      o(152, 118, 3, pale, teal) +
      b(140, 57, 24, 21, sky, blue, 1) +
      p('M164 67L208 44H222', gray, 1.3) +
      guide(268, 47, '加速度计') +
      arrow(90, 26, 90, 111, rust) +
      guide(56, 73, '下落', rust) +
      guide(269, 100, '读数 ？', teal)
  )
  draw(
    'PX243a',
    '屏幕上的新修改，已保存文件和纸质备份处在不同介质中',
    () =>
      b(31, 39, 78, 58, pale, teal, 4) +
      b(36, 44, 68, 46, white, gray, 1) +
      rep(3, (i) => l(43, 54 + 11 * i, 85 + 6 * i, 54 + 11 * i, i === 2 ? rust : teal, 2)) +
      p('M70 98v12m-20 0h40') +
      b(152, 40, 57, 67, sky, blue, 7) +
      o(180, 69, 19, white, blue) +
      o(180, 69, 4, white, ink) +
      l(199, 96, 187, 72, ink, 3) +
      b(255, 41, 57, 67, pale, teal, 1) +
      b(263, 32, 57, 67, white, ink, 1) +
      rep(4, (i) => l(272, 47 + 12 * i, 311, 47 + 12 * i, gray, 1.1)) +
      rep(3, (i) => guide(70 + 109 * i, 135, ['编辑器', '硬盘', '纸质备份'][i]))
  )
  draw(
    'PX244a',
    '卫星发出定位信号，接收机本地时钟带有偏差',
    () =>
      g(
        68,
        40,
        b(-11, -20, 22, 40, white, teal) + rep(2, (i) => b(-49 + 64 * i, -10, 34, 20, sky, blue)),
        20
      ) +
      p('M28 130Q188 108 326 135', teal, 2.5) +
      arrow(78, 65, 245, 108, blue) +
      guide(186, 56, '传播') +
      b(249, 100, 38, 26, pale, teal) +
      l(277, 83, 277, 100, ink, 2.2) +
      em(277, 43, '', 18) +
      p('M278 30V43H290', rust) +
      guide(320, 76, '1 μs', rust)
  )
})()
