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
    grid,
    wave,
    draw,
    dash,
    guide,
    axis,
    coil,
    wire,
    em,
    band,
    res,
    cell,
    node,
    cap,
  } = guideKit
  draw(
    'PS231a',
    '线圈静止，磁场穿过线圈，磁感应强度随时间改变',
    () =>
      coil(70, 67, 7, teal, 10, 40) +
      rep(3, (i) => arrow(36, 48 + 19 * i, 170, 48 + 19 * i, blue)) +
      guide(99, 130, '静止线圈') +
      t(253, 52, 'B 随 t 变', blue) +
      guide(255, 91, '驱动电荷的是？', teal)
  )
  const tank = () =>
    wire('M138 31H258V121H138M71 31H100M100 121H71V31') +
    p('M100 31H138M100 121H138') +
    cap(179, 31) +
    band(143, 103, 72, 24, white) +
    p('M143 121' + rep(6, () => 'a6 12 0 0 1 12 0'), teal, 2) +
    t(181, 101, 'L', teal)
  draw(
    'PS232a',
    '理想 LC 回路初始时电容器两端带电量达到最大值',
    () =>
      tank() +
      t(158, 26, '＋', rust) +
      t(200, 26, '−', blue) +
      t(179, 68, 'Qₘ') +
      guide(306, 51, '初始') +
      guide(305, 80, 't＝0')
  )
  draw(
    'PS233a',
    '可变电容与固定电感构成调谐回路，要提高接收频率',
    () => tank() + arrow(156, 55, 202, 9, rust) + guide(181, 75, 'C 可调', rust) + guide(305, 87, 'f → 2f')
  )
  draw(
    'PS233b',
    '雷达发出脉冲再收到同一脉冲的回波，给出往返时间',
    () =>
      p('M42 82L58 121H25L42 82ZM28 43Q0 88 77 96Z', teal, 1.65, pale) +
      l(43, 79, 73, 49, ink) +
      o(73, 49, 4, warm, rust) +
      arrow(84, 49, 275, 49, rust) +
      arrow(276, 87, 88, 87, teal) +
      b(285, 35, 35, 69, sky, blue, 3) +
      guide(302, 127, '目标') +
      guide(179, 36, '发射', rust) +
      guide(179, 112, '回波', teal) +
      t(176, 72, '40 μs')
  )
  draw(
    'PS234a',
    '比较三种电磁波的单个光子能量，波形仅作示意',
    () =>
      rep(3, (i) => {
        const y = 29 + i * 44
        return (
          guide(55, y + 4, ['红外线', '可见红光', '紫外线'][i]) +
          wave(98, y, 230, [115, 76.667, 46][i], 14, [teal, rust, '#66568d'][i])
        )
      }),
    146
  )
  draw(
    'PS241a',
    '压力传感器输出电压随压力线性改变，在给定输出电压处求压力',
    () =>
      grid(67, 24, 222, 101, 22.2, 20.2) +
      axis(67, 125, 310, 12, 'F', '') +
      guide(91, 18, 'U/V') +
      l(67, 108.33, 289, 25, teal, 2.6) +
      rep(3, (i) => {
        const y = 108.33 - 41.665 * i,
          x = 67 + 111 * i
        return (
          dash(67, y, x, y, i === 1 ? rust : gray) +
          guide(35, y + 4, ['0.20', '0.70', '1.20'][i], i === 1 ? rust : ink) +
          (i === 1 ? '' : o(x, y, 3.6, white, teal))
        )
      }) +
      dash(289, 25, 289, 125) +
      guide(289, 145, '10 N'),
    156
  )
  function sensor() {
    return (
      wire('M46 38H314V85H46V38M180 85V132H290V85') +
      cell(180, 38) +
      res(108, 85, 'R₀', 62) +
      res(235, 85, '', 60, true) +
      node(180, 85) +
      node(290, 85) +
      em(235, 132, 'V', 15, blue)
    )
  }
  draw(
    'PS242a',
    '定值电阻串联光敏电阻，电压表并在光敏电阻两端',
    () =>
      sensor() +
      t(130, 32, 'U') +
      rep(2, (i) => arrow(214 + 16 * i, 53, 238 + 16 * i, 73, rust)) +
      guide(278, 60, '光照', rust),
    160
  )
  draw(
    'PS242b',
    '热敏电阻与定值电阻串联，监测的是定值电阻两端的电压',
    () =>
      wire('M57 35H303V95H57Z') +
      cell(151, 35) +
      t(105, 28, '6 V') +
      res(121, 95, '2 kΩ', 69) +
      res(239, 95, 'Rₜ', 66, true) +
      p('M86 78V68H156V78', teal, 1.4) +
      guide(121, 60, '≥ 4 V', teal) +
      guide(121, 132, '启动条件') +
      guide(239, 132, '热敏电阻', rust)
  )
  draw(
    'PS243a',
    '带八个等距孔的转盘，转到传感器前的孔会产生脉冲',
    () =>
      o(85, 75, 58, pale, teal) +
      o(85, 75, 6, white, teal) +
      rep(8, (i) => g(85, 75, o(0, -42, 7, white, teal), i * 45)) +
      b(128, 64, 38, 22, warm, rust) +
      guide(179, 55, '传感器', rust) +
      p('M205 86' + rep(5, () => 'h12v-22h8v22h6'), teal, 2) +
      guide(267, 121, '2 s · 80 个脉冲')
  )
})()
