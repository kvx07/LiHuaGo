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
    dim,
    draw,
    dash,
    guide,
    axis,
    vector,
    band,
    atom,
    res,
    solid,
    aqua,
    grn,
    jar,
    gas,
    bubble,
    electrode,
    daniell,
    droplet,
    dc,
  } = guideKit
  draw(
    'CA11a',
    '反应体系同时向环境传热和做功，比较内能变化',
    () =>
      b(119, 37, 122, 78, pale, teal) +
      t(180, 70, '反应体系') +
      guide(180, 96, 'ΔU ＝ ？', teal) +
      vector(116, 73, 22, 73, '60 kJ', rust) +
      guide(69, 99, '放热') +
      vector(244, 73, 338, 73, '5 kJ', blue) +
      guide(288, 99, '做功'),
    139
  )
  draw(
    'CA11b',
    '恒压膨胀时体系内能减少，并有体积功输出',
    () =>
      p('M78 25V121H218V25', ink, 2) +
      band(79, 43, 138, 77, pale) +
      b(79, 31, 138, 12, solid, ink, 2) +
      dash(79, 70, 218, 70) +
      t(146, 99, 'ΔU＝−30 kJ') +
      arrow(243, 70, 243, 32, rust) +
      guide(292, 41, '对外做功') +
      t(294, 67, '4 kJ', rust) +
      guide(150, 143, '恒压')
  )
  draw(
    'CA12a',
    '从反应物和生成物各自出发到同一个能垒顶端，标出活化能',
    () =>
      axis(36, 130, 315, 11, '', 'E') +
      p('M55 88H88C133 88 140 24 183 24C230 24 222 124 272 124H293', teal, 2.4) +
      dash(67, 24, 291, 24) +
      rep(2, (i) => {
        const x = 67 + 221 * i
        return arrow(x, 84 + 36 * i, x, 26, rust, 1.6) + t(x + (i ? -24 : 22), 52, i ? '125' : '80', rust)
      }) +
      guide(181, 112, 'kJ/mol', gray) +
      guide(299, 147, '反应进程'),
    157
  )
  draw(
    'CA12b',
    '原热化学方程式和改写后的方程式，比较反应方向与物质的量',
    () =>
      t(180, 26, '2H₂(g) ＋ O₂(g) → 2H₂O(l)') +
      guide(180, 50, 'ΔH＝−572 kJ/mol', teal) +
      arrow(180, 61, 180, 80, gray) +
      t(180, 105, 'H₂O(l) → H₂(g) ＋ ½ O₂(g)') +
      guide(180, 132, 'ΔH ＝ ？', rust)
  )
  draw(
    'CA12c',
    '盖斯定律焓变图，比较直达和经过中间状态两条路径',
    () =>
      atom(63, 105, 'A', 18) +
      atom(182, 31, 'B', 18) +
      atom(298, 105, 'C', 18) +
      arrow(83, 93, 162, 43, teal) +
      arrow(200, 43, 279, 93, rust) +
      arrow(86, 105, 275, 105, teal) +
      t(92, 58, '−50', teal) +
      t(275, 58, '？', rust) +
      t(180, 97, '−130', teal) +
      guide(180, 136, '单位 kJ/mol', gray)
  )
  draw(
    'CA12d',
    '已知一定量甲烷的燃烧放热，换算每摩尔燃烧焓',
    () =>
      gas(70, 72, 'CH₄', pale, teal) +
      guide(70, 124, '0.25 mol') +
      vector(130, 73, 225, 73, '完全燃烧') +
      lab(290, 73, '222.5 kJ', 102, true) +
      guide(290, 124, '放出的热'),
    145
  )
  draw(
    'CA12e',
    '简易量热装置，给出溶液质量、温升和生成水的量',
    () =>
      b(54, 35, 111, 98, warm, rust) +
      jar(109.5, 127, 92, 82, sky) +
      b(47, 29, 125, 12, solid, ink, 2) +
      b(86, 8, 8, 97, white, ink, 3) +
      l(90, 51, 90, 104, rust, 3) +
      o(90, 104, 5, rust, rust) +
      p('M131 13V102h16', teal, 2.6) +
      t(257, 45, '100 g 溶液') +
      t(257, 75, '升高 5.0 ℃', rust) +
      guide(257, 111, '生成 0.040 mol H₂O')
  )
  draw(
    'CA12f',
    '混合盐酸和氢氧化钠溶液，根据投料和生成水的量求放热',
    () =>
      rep(2, (i) => {
        const x = 84 + i * 192
        return (
          jar(x, 94, 86, 66, i ? sky : warm) +
          t(x, 76, i ? 'NaOH' : 'HCl') +
          guide(x, 120, i ? '0.080 mol' : '0.050 mol')
        )
      }) + t(180, 70, '＋', gray, 20),
    139
  )
  const bath = (left, right, f = sky, a = solid, b = solid) =>
    jar(180, 137, 214, 82, f) +
    p('M113 42V21H247V42', ink, 2) +
    dc(180, 21) +
    electrode(113, 41, left, a, 34, 80) +
    electrode(247, 41, right, b, 34, 80)
  draw(
    'CA13a',
    '金属离子到工件表面析出为金属，电源极性待定',
    () =>
      bath('', '工件') +
      guide(285, 33, '？', rust) +
      arrow(185, 95, 224, 95) +
      t(164, 100, 'Mⁿ⁺', blue) +
      l(229, 82, 229, 118, rust, 4) +
      guide(318, 98, '镀层', rust)
  )
  draw(
    'CA13b',
    '氧气在碱性溶液中的阴极表面得到电子',
    () =>
      jar(214, 127, 202, 77, sky) +
      electrode(153, 40, '阴极', solid, 35, 74) +
      guide(43, 33, 'O₂', teal) +
      p('M33 37H126V53', teal, 2) +
      arrow(126, 53, 126, 82, teal) +
      bubble(124, 100, 3, teal) +
      arrow(153, 11, 153, 37, rust) +
      t(187, 27, '4e⁻', rust) +
      t(241, 98, '碱性介质'),
    143
  )
  guideScene(
    'CA13c',
    '锌与银离子反应形成原电池，观察两极各自变化',
    () => daniell(true, 'Ag', 'Ag⁺', sky),
    162
  )
  draw(
    'CA13d',
    '两室用离子选择膜分开，外电路的电量已知',
    () =>
      jar(180, 130, 230, 88, sky) +
      p('M99 45V32H261V45', ink, 2) +
      electrode(99, 40, '', solid, 19) +
      electrode(261, 40, '', solid, 19) +
      t(180, 21, '0.60 mol e⁻') +
      b(176, 49, 8, 81, grn, teal, 0) +
      t(134, 101, 'Mg²⁺', blue) +
      t(221, 101, 'Mg²⁺', blue) +
      guide(180, 149, '仅允许 Mg²⁺ 通过', teal),
    158
  )
  draw(
    'CA13e',
    '层状电极放电时有锂离子从电极中脱出',
    () =>
      rep(4, (i) => b(31, 20 + i * 28, 130, 7, solid, ink, 1)) +
      rep(3, (i) => t(75 + (i % 2) * 43, 42 + i * 28, 'Li⁺', teal)) +
      vector(151, 65, 224, 65, 'Li⁺', teal) +
      t(285, 71, '0.20 mol') +
      guide(96, 137, 'LiC₆') +
      guide(269, 118, '电极质量 ？', rust)
  )
  draw(
    'CA13f',
    '电池放电过程保持恒定电流，横轴给出分钟',
    () =>
      b(67, 36, 205, 72, pale, 'none', 0) +
      axis(67, 108, 319, 18, '', '') +
      l(67, 36, 272, 36, teal, 2.45) +
      dash(272, 36, 272, 108) +
      t(39, 21, 'I/A') +
      t(40, 45, '2.0') +
      t(272, 131, '30') +
      guide(324, 132, 't/min')
  )
  draw(
    'CA13g',
    '铜电极接直流电源，电解液为硫酸铜',
    () =>
      bath('Cu', 'Cu', aqua, '#f4b590', '#f4b590') +
      t(180, 110, 'CuSO₄') +
      t(94, 31, '＋', rust) +
      t(266, 31, '−', blue)
  )
  draw(
    'CA13h',
    '外电路总电子量中有一部分用于铜离子还原',
    () =>
      b(36, 42, 288, 35, white, gray, 1) +
      b(36, 42, 230.4, 35, pale, teal, 1) +
      t(150, 64, 'Cu²⁺ → Cu　80%', teal) +
      dim(36, 99, 324, '总电子量 0.50 mol') +
      t(296, 64, '其他', gray, 13),
    137
  )
  draw(
    'CA13i',
    '两个惰性电极电解稀硫酸钠溶液，观察阴极附近的酸碱性',
    () =>
      bath('阳极', '阴极') +
      t(180, 113, 'Na₂SO₄') +
      p('M266 97H305', rust, 1.2) +
      guide(324, 91, 'pH ？', rust)
  )
  draw(
    'CA13j',
    '潮湿空气中氧气参与铁的吸氧腐蚀，两处电极区域在同一铁表面',
    () =>
      b(38, 95, 282, 36, solid, ink, 1) +
      droplet(180, 95, '水膜') +
      guide(101, 118, 'Fe → Fe²⁺') +
      guide(260, 118, '正极') +
      arrow(256, 33, 238, 79, blue) +
      guide(269, 22, '0.10 mol O₂', blue) +
      t(100, 41, 'Fe ？', rust)
  )
  draw(
    'CA13k',
    '两种镀层同样破损，露出少量铁基体，表面均有水膜',
    () =>
      rep(2, (i) =>
        g(
          90 + 180 * i,
          0,
          b(-73, 85, 146, 34, solid, ink) +
            t(0, 108, 'Fe') +
            rep(2, (j) => b(-73 + j * 83, 74, 63, 11, i ? warm : pale, i ? rust : teal, 1)) +
            p('M-58 73Q0 20 58 73H9V84H-9V73Z', blue, 1.35, sky) +
            guide(0, 28, i ? 'Sn 镀层' : 'Zn 镀层')
        )
      ),
    138
  )
  draw(
    'CA14a',
    '均匀镀层的截面，标出覆盖面积、质量与未知厚度',
    () =>
      b(42, 74, 242, 45, solid, ink, 1) +
      b(42, 47, 242, 27, warm, rust, 1) +
      t(159, 66, '镀层　0.89 g', rust) +
      t(159, 102, '基体') +
      p('M290 47H299V74H290', ink, 1.2) +
      t(323, 66, 'd ？') +
      guide(151, 30, '覆盖面积 100 cm²'),
    137
  )
  draw(
    'CA14b',
    '氢氧燃料电池以质子交换膜分隔两侧气体，外电路接负载',
    () =>
      b(113, 52, 134, 77, pale, teal, 1) +
      b(175, 52, 10, 77, sky, blue, 1) +
      p('M125 53V26H235V53', ink, 2) +
      res(180, 26, '负载', 55) +
      rep(2, (i) => electrode(125 + i * 110, 52, '', solid, 18, 77)) +
      vector(30, 84, 111, 84, 'H₂') +
      vector(330, 84, 249, 84, 'O₂', rust) +
      guide(61, 112, '0.60 mol') +
      guide(300, 112, '？ mol') +
      guide(181, 148, '质子交换膜'),
    157
  )
})()
