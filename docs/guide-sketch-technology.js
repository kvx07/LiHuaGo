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
    gold,
    particle,
    dim,
    split,
    draw,
    dash,
    guide,
    box,
    orbit,
    coil,
    wire,
    em,
    vector,
    band,
    res,
    lamp,
  } = guideKit
  draw(
    'PX111a',
    '内外圆轨道共用一个中心，半径比为一比四',
    () =>
      orbit(143, 75, 63.2, blue) +
      orbit(143, 75, 15.8, teal) +
      o(143, 75, 6, gold, rust) +
      o(143, 59.2, 3, pale, teal) +
      o(206.2, 75, 4.8, sky, blue) +
      l(143, 75, 206, 75, blue, 1.4) +
      t(179, 66, '4r', blue) +
      l(143, 68, 143, 59, teal, 1.4) +
      t(131, 57, 'r', teal) +
      guide(280, 72, 'T外 / T内 ？')
  )
  draw(
    'PX112a',
    '小球从斜面进入完全光滑的水平轨道',
    () =>
      p('M33 22Q90 112 146 112H330', ink, 2.4) +
      o(161, 101, 11, pale, teal) +
      vector(162, 83, 236, 83, '初速度') +
      guide(237, 135, '完全光滑') +
      t(106, 59, '第一段', gray, 13)
  )
  draw('PX113a', '两根阴极射线管改变阴极和气体，所测荷质比不变', () =>
    rep(2, (i) => {
      const y = 42 + i * 68
      return (
        b(29, y - 22, 210, 44, i ? warm : pale, i ? rust : teal, 21) +
        b(56, y - 17, 6, 34, white, ink, 1) +
        wire(`M18 ${y}H55`) +
        t(80, y + 5, '−') +
        arrow(97, y, 218, y, i ? rust : teal) +
        guide(155, y - 6, i ? '气体乙' : '气体甲') +
        guide(290, y + 5, i ? '同一 q/m' : '测 q/m')
      )
    })
  )
  draw(
    'PX114a',
    '电子逐个入射双缝，从单个落点到多次探测所得的累积图样',
    () =>
      particle(32, 73, '−', 12) +
      arrow(49, 73, 104, 73) +
      p('M115 18V48M115 55V91M115 98V132', ink, 4) +
      guide(68, 115, '逐个发射') +
      b(164, 13, 63, 121, pale, teal, 1) +
      o(197, 88, 2.5, teal, teal) +
      arrow(237, 74, 267, 74, gray) +
      b(276, 13, 63, 121, sky, blue, 1) +
      rep(165, (i) => {
        const r = i % 7,
          d = Math.sin(39.14 * (i + 3)) * 239.38
        return o(281 + (d - Math.floor(d)) * 52, 22 + 16 * r + 4 * Math.cos(i * 1.37), 1.2, blue, blue, 0.24)
      })
  )
  draw(
    'PX115a',
    '可见光范围内的氢原子发射谱线，位置以纳米为单位',
    () =>
      band(19, 34, 322, 53, '#17383b') +
      rep(4, (i) => {
        const x = [43, 69, 122, 294][i]
        return (
          l(x, 38, x, 83, ['#bc96ff', '#aebcff', '#65eaff', '#fb8675'][i], 2 + i * 0.55) +
          guide(x, 105 + 17 * (i === 1), [410, 434, 486, 656][i])
        )
      }) +
      guide(303, 125, 'λ / nm'),
    141
  )
  draw(
    'PX116a',
    '比较两个探测方向的理论和观测结果，已排除效率差异',
    () =>
      rep(2, (i) => {
        const y = 38 + i * 68
        return (
          guide(46, y + 5, i ? '观测' : '预言') +
          o(200, y, 7, ink, ink) +
          arrow(190, y, i ? 151 : 106, y, teal, 2.4) +
          arrow(210, y, i ? 331 : 294, y, rust, 2.4) +
          guide(i ? 163 : 132, y - 12, i ? '少' : '相同', teal) +
          guide(i ? 270 : 264, y - 12, i ? '多' : '相同', rust)
        )
      }),
    135
  )
  draw(
    'PX121a',
    '两部蒸汽机输出相同有用功，热量输入不同',
    () =>
      rep(2, (i) => {
        const y = 36 + i * 65
        return (
          guide(49, y + 4, i ? '改造后' : '改造前') +
          b(88, y - 11, 100 - 20 * i, 22, warm, rust, 1) +
          guide(128, y + 5, i ? '0.8Q' : 'Q', rust) +
          arrow(199, y, 230, y, gray) +
          box(252, y + 17, '机', 40) +
          vector(276, y, 336, y, 'W')
        )
      }),
    132
  )
  draw(
    'PX122a',
    '发电、输电和用电，输电线路两侧各有变压器',
    () =>
      em(36, 74, '∿', 18) +
      rep(2, (i) =>
        g(
          90 + 178 * i,
          0,
          rep(2, (j) => coil(-15 + 22 * j, 75, 3, teal, 4, 21)) +
            l(0, 47, 0, 101, ink, 2.4) +
            guide(0, 131, i ? '降压' : '升压')
        )
      ) +
      p('M54 74H70M108 63H248M108 87H248M286 74H302') +
      res(179, 63, 'R线', 60, true) +
      lamp(317, 74, 17) +
      guide(179, 34, '输电线路')
  )
  draw(
    'PX123a',
    '八个独立二进制存储单元，每格可以取零或一',
    () =>
      rep(8, (i) => {
        const x = 43 + 39 * i
        return (
          b(x - 16, 39, 32, 51, i % 2 ? pale : sky, i % 2 ? teal : blue) +
          t(x, 70, '？') +
          guide(x, 114, i + 1)
        )
      }) + guide(180, 24, '每格选 0 或 1'),
    131
  )
  draw(
    'PX124a',
    '灰度像素矩阵经固定比特率的信道发送',
    () =>
      rep(80, (i) => {
        const f = Math.round(232 - (70 + 60 * Math.sin(i * 0.34) + 32 * Math.cos(i * 0.25)))
        return b(48 + (i % 10) * 11, 19 + Math.floor(i / 10) * 11, 11, 11, `rgb(${f},${f},${f})`, white, 0)
      }) +
      guide(103, 130, '1000 × 800') +
      vector(183, 63, 293, 63, '8 Mbit/s') +
      guide(247, 99, '8 bit / 像素') +
      b(304, 37, 30, 56, pale, teal, 6)
  )
  draw(
    'PX125a',
    '密闭示踪样品放在同一探测器前，比较两个时刻的平均计数率',
    () =>
      rep(2, (i) => {
        const x = 79 + i * 185
        return (
          b(x - 38, 41, 24, 54, sky, blue) +
          b(x - 40, 32, 28, 11, pale, ink, 1) +
          rep(6, (j) => o(x - 34 + (j % 3) * 7, 63 + Math.floor(j / 3) * 19, 1.9, blue, blue)) +
          b(x + 12, 33, 46, 64, white, ink) +
          b(x + 18, 46, 34, 25, pale, teal) +
          guide(x + 35, 64, i ? '？' : 'n') +
          guide(x + 6, 127, i ? '一个半衰期后' : '初始')
        )
      }) + split()
  )
  draw(
    'PX131a',
    '当月供电由水电和煤电构成，按比例分摊家庭用电量',
    () =>
      b(30, 43, 180, 44, sky, blue, 1) +
      b(210, 43, 120, 44, warm, rust, 1) +
      t(120, 71, '水电 60%', blue) +
      t(269, 71, '煤电', rust) +
      dim(30, 100, 330, '家庭当月用电 200 kW·h'),
    133
  )
  draw(
    'PX132a',
    '时间轴上相同帧尺寸，每秒的画面帧数提高',
    () =>
      rep(2, (i) => {
        const y = 35 + i * 64
        return (
          guide(60, y + 5, i ? '50 帧 / 秒' : '25 帧 / 秒') +
          rep(4 * (i + 1), (j) =>
            b(119 + Math.floor(45 / (i + 1)) * j, y - 13, 18, 26, i ? warm : pale, i ? rust : teal, 1)
          ) +
          l(115, y + 20, 303, y + 20, gray, 1.1)
        )
      }) + guide(206, 141, '相同时间 0.16 s'),
    153
  )
  draw(
    'PX133a',
    '手机电池标注容量和输出电压，设备消耗恒定平均功率',
    () =>
      b(26, 38, 144, 65, pale, teal, 7) +
      b(170, 54, 10, 34, white, teal, 1) +
      guide(97, 64, '4000 mA·h') +
      t(97, 88, '3.8 V') +
      vector(197, 69, 252, 69, '1.9 W', rust) +
      b(270, 18, 56, 105, white, ink, 7) +
      b(275, 27, 46, 79, sky, 'none') +
      t(298, 72, 't ？') +
      o(298, 114, 3, pale, teal),
    140
  )
  draw(
    'PX134a',
    '信号沿光纤从左端传到右端，仅计单程',
    () =>
      b(36, 47, 288, 32, sky, blue, 0) +
      p('M37 47L98 79L160 47L221 79L282 47L319 66', rust, 1.8) +
      arrow(312, 62, 322, 68, rust) +
      dim(36, 101, 324, '100 km') +
      guide(179, 30, 'v＝2×10⁸ m/s'),
    132
  )
  draw(
    'PX135a',
    '地面固定天线始终指向赤道上空的同一个卫星位置',
    () =>
      o(110, 74, 54, sky, blue) +
      ellipse(110, 74, 54, 14, 'none', blue) +
      dash(110, 9, 110, 141) +
      o(164, 74, 4, teal, teal) +
      p('M164 74L254 61M164 74L254 87', teal, 1.2, 'none', '3 3') +
      guide(79, 79, '赤道') +
      g(
        265,
        74,
        b(-9, -17, 18, 34, warm, rust) + rep(2, (i) => b(13 + i * -45, -12, 19, 24, pale, teal, 1)),
        -15
      ) +
      guide(265, 123, '卫星')
  )
})()
