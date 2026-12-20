'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    pine,
    teal,
    ice,
    blue,
    brick,
    rust,
    sun,
    plum,
    rep,
    p,
    l,
    o,
    g,
    f,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    dim,
    curve,
    xy,
    arc,
    arcArrow,
    panel,
    split,
  } = islandInk
  const { coast, pier, wheel } = inkMachines
  const { face, meter, pad } = benchInk
  const { strip } = inkLab

  const { PI, sin, min } = Math
  const { read, proof, plot, velocity } = studyInk

  const { link, joint, galv, res, source } = inkCircuit

  const { tower, flux } = inkStation

  read(
    'PS231a',
    '闭合线圈静止不动，穿过线圈并朝纸内的磁场随时间增强',
    '变化磁场在周围激发电场，感应电场使电荷定向运动',
    (show) => {
      return (
        pad(8, 7, 344, 140) +
        rep(2, (i) => o(100, 77, 52, 'none', i ? '#e59842' : edge, i ? 4 : 7)) +
        rep(3, (j) => rep(3, (k) => flux(76 + j * 24, 53 + k * 24, true, 5))) +
        (show
          ? rep(3, (j) => arcArrow(100, 77, 64, j * 120 + 19, j * 120 - 80, teal, 2.5)) +
            label(258, 45, '产生环形电场', teal) +
            label(259, 83, '电场力做功') +
            label(260, 120, '推动电荷定向运动', pine, 13)
          : label(252, 54, '线圈静止', ink) +
            label(255, 88, '磁场向里', blue) +
            label(257, 116, '正在增强', blue)) +
        proof(show, '闭合线圈没有运动，电荷为何定向移动？', '磁场随时间变化，激发感应电场')
      )
    }
  )
  function oscillation(x, phase) {
    return g(
      x,
      0,
      link('M-41 58V32H40V47M-41 76V104H40V87') +
        rep(4, (j) => arc(40, 52 + j * 10, 5, -90, 90, brick, 2.25)) +
        rep(2, (j) => strip(-56, 54 + j * 18, 30, 6, 'slate')) +
        (phase === 1
          ? arrow(-13, 32, 21, 32, teal) + arrow(20, 104, -15, 104, teal) + t(0, 71, 'I 最大', teal, 13)
          : rep(2, (j) =>
              t(
                -13,
                56 + j * 28,
                Boolean(j) === Boolean(phase) ? '+' : '−',
                Boolean(j) === Boolean(phase) ? brick : blue,
                16
              )
            ) + t(17, 70, 'I = 0', ink, 13)) +
        t(0, 132, ['起点', 'T/4', 'T/2'][phase], edge, 13)
    )
  }
  read(
    'PS232a',
    '理想 LC 回路起初电容器充满电，求半个周期后的状态',
    '四分之一周期时电流最大，半个周期时充电极性反转，电流归零',
    (show) => {
      return (
        oscillation(69, 0) +
        (show
          ? oscillation(184, 1) + oscillation(299, 2) + split(125, 16, 120) + split(240, 16, 120)
          : arrow(131, 67, 198, 67, teal) +
            t(164, 50, 'T/2', teal) +
            face(216, 23, 118, 89) +
            t(275, 60, '极板电性？') +
            t(275, 90, '电流大小？')) +
        proof(show, '电容器电荷量起初最大，线圈电流为零', '放电后反向充满，两板极性互换，电流为零')
      )
    }
  )
  read(
    'PS233a',
    '理想收音机选台电路，固定电感，调节电容使接收频率加倍',
    '频率与电容平方根成反比。频率加倍时电容变为原来的四分之一',
    (show) => {
      return (
        face(15, 21, 142, 112, 'sand', '#e9d7ab') +
        meter(23, 29, 126, '调谐频率', 'f → 2f', 'ochre') +
        rep(6, (i) => r(31, 89 + i * 5, 67, 3, edge)) +
        wheel(124, 104, 17, 'slate') +
        l(124, 102, 130, 94, ivory, 2) +
        link('M220 66V39H302V54M220 81V112H302V94') +
        strip(202, 63, 36, 6) +
        strip(202, 78, 36, 6) +
        arrow(199, 96, 241, 51, rust) +
        rep(4, (j) => arc(302, 59 + j * 10, 5, -90, 90, teal, 2.3)) +
        label(323, 78, 'L', teal) +
        label(190, 79, 'C', brick) +
        t(260, 135, show ? 'C′ = C/4' : 'L 保持不变', blue, 13) +
        proof(show, '保持电感不变，调节可变电容器', 'f = 1/(2π√(LC))，频率加倍，电容减为 1/4')
      )
    }
  )
  read(
    'PS233b',
    '雷达发出脉冲，静止目标反射，接收时距发射 40 微秒',
    '一次回波往返两程，单程用时 20 微秒，距离 6 千米',
    (show) => {
      return (
        coast(144) +
        tower(47, 131, 0.85) +
        pier(263, 117, 97, 24) +
        panel(284, 43, 52, 74, 'slate') +
        rep(3, (i) => rep(2, (j) => r(292 + j * 20, 54 + 21 * i, 14, 12, ice))) +
        velocity(77, 53, 196, show ? '20 μs' : '发射') +
        velocity(273, 91, -196, show ? '20 μs' : '回波', blue) +
        dim(47, 138, 284, 138, edge) +
        label(171, 143, show ? '6.0 km' : '单程距离', pine, 13) +
        proof(show, '发射到接收共 40 μs，计时包含往和返', 'd = ct/2 = 3.0 × 10⁸ × 20 × 10⁻⁶ m = 6.0 km')
      )
    }
  )
  read(
    'PS234a',
    '对比紫外线、红光和红外线的单个光子能量',
    '真空中紫外线的波长最短、频率最高，单个光子的能量最大',
    (show) => {
      return (
        rep(3, (j) => {
          const y = 32 + j * 42,
            c = [brick, rust, plum][j]
          return (
            t(48, y + 5, ['红外线', '红光', '紫外线'][j], c) +
            dash(91, y, 267, y, light) +
            (show
              ? curve((x) => [91 + x * 172, y - 13 * sin((2 + j * j) * 2 * PI * x)], 0, 1, c, 2.1, 131) +
                t(311, y + 5, ['低', '居中', '最高'][j], c, 13)
              : panel(96, y - 15, 158, 30, ['ochre', 'clay', 'iris'][j]) +
                label(175, y + 5, ['遥控发射管', '信号灯', '验钞灯'][j], ink, 13) +
                label(298, y + 4, 'E = ?', edge))
          )
        }) + proof(show, '色块用于区分波段，比较单个光子的能量', '同一段距离内，波长越短，光子能量 hc/λ 越大')
      )
    }
  )

  read(
    'PS241a',
    '压力传感器在无载和十牛时的电压为 0.20 伏和 1.20 伏，读 0.70 伏对应的力',
    '线性标定，扣去零点电压后为满量程增量的一半，所以为五牛',
    (show) => {
      return (
        plot(66, 126, 217, 92, '', 'U / V') +
        t(321, 140, 'F / N', edge, 13) +
        l(66, 111, 276, 36, teal, 2.8) +
        rep(
          2,
          (i) =>
            dot(66 + i * 210, 111 - i * 75, 4, teal) + label(38, 115 - 75 * i, i ? '1.20' : '0.20', teal, 13)
        ) +
        dash(66, 36, 276, 36) +
        dash(276, 36, 276, 126) +
        t(276, 143, '10', edge, 13) +
        t(59, 143, 'O', edge, 13) +
        label(38, 78, '0.70', brick, 13) +
        (show
          ? dash(66, 73.5, 171, 73.5, rust, 2) +
            dash(171, 73.5, 171, 126, rust, 2) +
            dot(171, 73.5, 4, rust) +
            t(171, 143, '5', brick, 13) +
            label(220, 109, '0.10 V/N', teal, 13)
          : label(212, 106, '输出与压力成线性关系', edge, 13)) +
        proof(show, '压力为零时也有电压，注意纵轴截距', 'F = (0.70 − 0.20) ÷ 0.10 = 5 N')
      )
    }
  )
  function divider(photo, show) {
    const x = photo ? 252 : 108,
      a = x - 47,
      b = x + 47
    return (
      pad(8, 6, 344, 140) +
      link('M112 33H41V84H320V33H128') +
      source(120, 33, true) +
      res(108, 84, photo ? '定值电阻' : '2 kΩ', 55, 'slate') +
      res(252, 84, '', 55, 'ochre') +
      (photo
        ? link(`M${a} 84V126H${b}V84`) +
          joint(a, 84) +
          joint(b, 84) +
          galv(x, 126, 'V', 14) +
          arrow(228, 46, 246, 71, rust) +
          arrow(244, 46, 262, 71, rust) +
          label(181, 26, '恒压', edge, 13) +
          label(106, 129, show ? '分压增大' : '固定阻值', teal, 13) +
          (show ? label(327, 130, '减小', brick, 13) : '')
        : l(238, 95, 266, 73, brick, 2) +
          l(266, 73, 274, 73, brick, 2) +
          label(252, 63, '热敏电阻', edge, 13) +
          label(176, 26, '6 V', edge) +
          dim(a, 126, b, 126, edge) +
          label(108, 131, '4 V', teal) +
          (show
            ? dim(205, 126, 299, 126, edge) + label(252, 131, '2 V', brick)
            : label(252, 131, '临界阻值？', brick, 13)))
    )
  }
  read(
    'PS242a',
    '光敏电阻与定值电阻串联，电压表跨接在光敏电阻两端',
    '光敏电阻阻值减小，电流增大，定值电阻分得更多的电压，电压表示数减小',
    (show) => {
      return (
        divider(true, show) +
        proof(show, '光照增强时，先看电压表接在哪两个端点', '总电压不变，定值电阻分压增大，光敏电阻分压减小')
      )
    }
  )
  read(
    'PS242b',
    '6 伏电源和两只串联电阻，定值电阻 2 千欧的分压恰好为 4 伏',
    '启动临界时热敏电阻分得 2 伏，电阻比等于电压比，所以热敏电阻最大为 1 千欧',
    (show) => {
      return (
        divider(false, show) +
        proof(show, '取刚好启动的临界状态，定值电阻分到 4 V', '热敏电阻最大值为 2 kΩ × (2/4) = 1 kΩ')
      )
    }
  )
  read(
    'PS243a',
    '转盘每圈有八个透光孔，传感器两秒记录八十个脉冲',
    '八个脉冲一圈，两秒十圈，转速为每分钟三百转',
    (show) => {
      return (
        pad(7, 7, 148, 140) +
        o(77, 77, 57, '#396d75', ink, 2.5) +
        o(77, 77, 49, '#6da5a3', light, 1.3) +
        rep(8, (j) => o(...xy(77, 77, 40, j * 45), 7, j ? ivory : sun, edge, 1.6)) +
        wheel(77, 77, 12) +
        arcArrow(77, 77, 65, -179, -81, teal, 2.5) +
        meter(174, 15, 162, show ? '2 秒内的转数' : '2 秒内的脉冲数', show ? '80 ÷ 8 = 10 圈' : '80') +
        p('M172 114' + rep(8, (j) => 'h5v-27h10v27h5'), blue, 1.9) +
        dim(172, 128, 332, 128, gray) +
        label(252, 142, show ? '8 个脉冲对应 1 圈' : '每孔 1 个脉冲', teal, 13) +
        proof(show, '一圈里，透光孔依次经过探头', '10 ÷ 2 = 5 r/s，换算为 300 r/min')
      )
    }
  )
})()
