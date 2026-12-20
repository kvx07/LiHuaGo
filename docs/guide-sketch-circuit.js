'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    pine,
    teal,
    mint,
    blue,
    brick,
    rust,
    peach,
    rep,
    l,
    o,
    ellipse,
    g,
    f,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    grid,
    curve,
    xy,
    arc,
    ball,
    panel,
    split,
  } = islandInk

  const { face, pad } = benchInk
  const { strip } = inkLab

  const { min, sqrt } = Math
  const { read, proof, plot, velocity } = studyInk

  const { link, joint, socket, galv, res, variable, source, knife, lamp } = inkCircuit

  read('PB321a', '欧姆挡指针指向 32，倍率为十', '欧姆刻线示数乘以倍率，电阻为 320 欧姆', (show) => {
    const theta = (v) => -156 + (132 * 32) / (32 + v)
    const major = [Infinity, 100, 32, 10, 0]
    const tick = (v, d) => xy(120, 122, d, theta(v))
    return (
      face(9, 9, 222, 136, 'slate', ivory) +
      arc(120, 122, 79, -156, -24, teal, 2) +
      [Infinity, 500, 250, 150, 100, 80, 60, 50, 40, 36, 32, 28, 24, 20, 17, 14, 12, 10, 8, 6, 4, 3, 2, 1, 0]
        .map((v) => l(...tick(v, major.includes(v) ? 64 : 71), ...tick(v, 79), ink, 1.5))
        .join('') +
      major
        .map((v, i) => {
          const [x, y] = tick(v, 96)
          return t(x, y + 4, i ? v : '∞', i === 2 ? brick : ink, 13)
        })
        .join('') +
      arrow(120, 122, ...tick(32, 78), rust, 2.3) +
      ball(120, 122, 6, 'ochre') +
      t(164, 118, 'Ω', teal, 15) +
      tag(293, 46, '欧姆挡', edge, 14) +
      panel(254, 65, 76, 41, 'slate') +
      chip(261, 71, 62, 27, ivory) +
      t(292, 91, '× 10', ink, 16) +
      (show ? label(293, 135, '320 Ω', brick, 15) : '') +
      proof(show, '小心区分表盘刻度和挡位倍率', '按欧姆刻度读 32，再乘 10 得 320 Ω')
    )
  })
  read(
    'PB321b',
    '表头内阻一百欧，满偏电流一毫安，改装成三伏电压表',
    '满偏时表头只能承受 0.10 V，串联电阻分担其余电压',
    (show) => {
      return (
        pad(10, 12, 340, 132) +
        link('M37 79H150 M211 79H322') +
        (show ? link('M150 79H211') : '') +
        galv(93, 79, 'G', 20) +
        res(265, 79, show ? '2 900 Ω' : '待接电阻', 62) +
        socket(37, 79) +
        socket(322, 79) +
        (show
          ? dim(36, 33, 174, 33, blue) +
            dim(174, 33, 322, 33, brick) +
            label(93, 38, '0.10 V', blue, 13) +
            label(260, 38, '2.90 V', brick, 13)
          : t(93, 40, '1 mA', edge) + socket(150, 79) + socket(211, 79)) +
        t(93, 124, '100 Ω', ink, 14) +
        t(260, 124, '量程 3 V', ink, 14) +
        proof(show, '电阻怎样接，才能保护表头？', '总阻值 3 000 Ω，扣除表头，串联 2 900 Ω')
      )
    }
  )
  read(
    'PB321c',
    '内接和外接电流表时，电压表所跨的端点不同',
    '内接误差 20%，外接误差约 0.1%，优先选择外接',
    (show) => {
      return (
        rep(2, (j) =>
          g(
            j * 176,
            0,
            link('M16 51H164') +
              link(`M${j ? 82 : 24} 51V101H156V51`, blue) +
              joint(j ? 82 : 24, 51) +
              joint(156, 51) +
              galv(52, 51) +
              res(118, 51, '5 Ω', 40) +
              galv(j ? 119 : 90, 101, 'V') +
              label(55, 24, j ? '外接' : '内接', pine, 14) +
              (show
                ? label(90, 138, j ? '测得约 4.995 Ω' : '测得 6 Ω', j ? pine : brick, 13)
                : t(90, 138, j ? '电压表 5 000 Ω' : '电流表 1 Ω', edge, 13))
          )
        ) +
        split(177, 13, 130) +
        proof(show, '两种接法都用同一组仪表', '内接多计电流表压降，外接多计电压表分流')
      )
    }
  )
  read(
    'PB321d',
    '比较限流和分压电路，找能从零调节灯泡端电压的方案',
    '分压电路的滑片移到左端时，灯泡两端接到同一点',
    (show) => {
      const x = show ? 243 : 278
      return (
        split(174, 13, 125) +
        link('M73 36H26V93H56 M92 93V124H149V36H89') +
        source(81, 36) +
        res(93, 93, '', 74, 'slate') +
        arrow(92, 124, 92, 101, teal, 2) +
        lamp(149, 84, false, 13) +
        link('M254 36H197V88H338V36H270') +
        source(262, 36) +
        res(286, 88, '', 86, 'slate') +
        link(`M197 88V132H${x}V111`) +
        arrow(x, 111, x, 96, teal, 2.1) +
        joint(197, 88) +
        lamp((197 + x) / 2, 132, false, 13) +
        t(84, 71, '限流', edge, 13) +
        t(269, 71, '分压', pine, 13) +
        proof(show, '哪个电路能让灯泡两端电压从零开始？', '分压接法可让灯泡两端等势，电压降到零')
      )
    }
  )
  read('PB322a', '等体积金属丝拉长为两倍，电阻率保持不变', '截面减半，长度加倍，电阻变为四倍', (show) => {
    return (
      rep(2, (j) => {
        const w = j ? 232 : 116,
          h = j ? 24 / sqrt(2) : 24,
          x = 49,
          y = 56 + j * 65
        return (
          strip(x, y - h / 2, w, h, 'ochre') +
          ellipse(x, y, 5, h / 2, peach, ink) +
          dim(x, y - 25, x + w, y - 25, edge) +
          label(x + w / 2, y - 20, j ? '2L' : 'L', edge, 14) +
          label(x + w + 27, y + 5, j ? (show ? 'S/2' : '?') : 'S', j ? brick : ink, 14)
        )
      }) + proof(show, '拉伸前后电阻率与体积均不变', 'R = ρL/S，长度乘 2、面积除以 2，电阻乘 4')
    )
  })
  read(
    'PB322b',
    '同种材料导线的粗细两段串联，横截面积之比为三比一',
    '相同时间通过两个截面的电荷量相等，细段的漂移速率是粗段的三倍',
    (show) => {
      return (
        strip(31, 54, 141, 52, 'sand') +
        strip(171, 65, 156, 30, 'sand') +
        ellipse(31, 80, 9, 26, peach, edge) +
        ellipse(327, 80, 6, 15, peach, edge) +
        rep(15, (i) => ball(58 + (i % 5) * 23, 65 + Math.floor(i / 5) * 15, 4, 'azure')) +
        rep(6, (i) => ball(190 + i * 23, 80, 4, 'azure')) +
        t(103, 34, '粗段 3S', ink, 14) +
        t(248, 34, '细段 S', ink, 14) +
        (show
          ? velocity(84, 139, 30, 'v', blue) + velocity(191, 139, 90, '3v', blue)
          : t(180, 136, '载流子数密度相同', edge, 14)) +
        proof(show, '电路工作在稳恒状态', 'I = n|q|Sv 相同，截面积变为 ⅓，漂移速率变为 3 倍')
      )
    }
  )

  read(
    'PB323a',
    '两电阻并联后又与 4 欧电阻串联',
    '同一对节点之间的两支路等效为 2 欧，再串联 4 欧',
    (show) => {
      return (
        pad(12, 11, 336, 133) +
        socket(25, 85) +
        socket(335, 85) +
        link('M25 85H74 M208 85H335') +
        res(266, 85, '4 Ω', 48, 'clay') +
        (show
          ? link('M74 85H208') + res(141, 85, '2 Ω', 72, 'jade') + t(143, 122, '6 × 3 ÷ (6 + 3)', pine, 13)
          : link('M74 85V43H208V115H74Z') + res(141, 43, '6 Ω') + res(141, 115, '3 Ω')) +
        joint(74, 85) +
        joint(208, 85) +
        t(57, 74, 'A', teal, 13) +
        t(221, 74, 'B', teal, 13) +
        proof(show, '先找同一对节点 A、B 之间的支路', '2 Ω + 4 Ω = 6 Ω')
      )
    }
  )
  read(
    'PB324a',
    '电源有内阻，在原支路两端再并上 5 欧电阻',
    '总电流增加，路端电压变小，原支路的电流随之减小',
    (show) => {
      return (
        link('M65 42H24V128H188V42H81 M24 85H188') +
        source(73, 42) +
        res(142, 42, '1 Ω', 45, 'slate') +
        label(81, 17, '6 V', ink, 13) +
        joint(24, 85) +
        joint(188, 85) +
        res(115, 85, '5 Ω', 54, 'jade') +
        res(115, 128, '5 Ω', 54, 'ochre') +
        knife(41, 128, show, brick, 31) +
        label(265, 86, '原支路', pine, 14) +
        label(265, 133, '新增支路', brick, 14) +
        (show
          ? label(263, 40, '路端电压降低', brick, 13) + arrow(38, 85, 75, 85, teal, 2.5)
          : label(263, 40, '合上开关', edge, 14)) +
        proof(show, '比较开关合上前后绿色电阻的电流', '总电流增大，内压降增大，原支路电流减小')
      )
    }
  )
  read('PB324b', '路端电压与总电流的两组测量值', '延长拟合线至电流为零，纵轴截距为三伏', (show) => {
    return (
      grid(53, 34, 268, 100, 26.8, 20) +
      arrow(49, 134, 345, 134, edge, 1.7) +
      arrow(53, 141, 53, 19, edge, 1.7) +
      t(31, 20, 'U/V', ink, 13) +
      t(331, 150, 'I/A', ink, 13) +
      [0, 1]
        .map((i) => {
          const xx = 106.6 + i * 160.8,
            y = 54 + 60 * i
          return (
            dash(xx, y, xx, 134, gray) +
            dash(53, y, xx, y, gray) +
            t(xx, 149, i ? '0.80' : '0.20', ink, 12.5) +
            t(45, y + 4, i ? '2.60' : '2.90', ink, 12.5, 'end') +
            dot(xx, y, 4.5, teal)
          )
        })
        .join('') +
      t(45, 139, '2.50', gray, 12.5, 'end') +
      l(106.6, 54, 267.4, 114, teal, 2.6) +
      (show
        ? dash(53, 34, 106.6, 54, rust, 2) +
          dot(53, 34, 3.5, brick) +
          label(96, 28, '3.00 V', brick, 13) +
          tag(251, 48, '斜率 −0.50 Ω', pine, 13)
        : '') +
      proof(show, '局部放大，纵轴从 2.50 V 起画', 'r = 0.50 Ω，E = U + Ir = 3.00 V')
    )
  })
  read(
    'PB324c',
    '电源串联可调负载，所求为负载功率的最大值',
    '外电阻等于内阻，电源输出功率达到最大值',
    (show) => {
      const circuit =
        link('M57 45H22V115H162V45H73') +
        source(65, 45) +
        res(125, 45, '2 Ω', 42, 'slate') +
        label(62, 20, '4 V', ink, 13) +
        variable(89, 115, show ? '2 Ω' : 'R', 68)
      return (
        circuit +
        split(179, 13, 128) +
        (show
          ? plot(214, 127, 104, 80, 'R / Ω', 'P / W') +
            curve((R) => [214 + R * 13, 127 - (40 * 16 * R) / (R + 2) ** 2], 0, 8, teal, 2.4) +
            dash(240, 47, 240, 127, gray) +
            dot(240, 47, 4, rust) +
            label(240, 143, '2', ink, 13) +
            label(279, 44, '2 W', brick, 13)
          : t(262, 57, '电阻可调', edge) + t(262, 98, '只看负载功率', teal, 13)) +
        proof(show, '电源内阻固定，外电阻可以连续调节', 'R = r 时电流 1 A，负载功率 1² × 2 = 2 W')
      )
    }
  )
  read(
    'PB325a',
    '电动机消耗电能，同时发热和对外做功',
    '输入二十四瓦，扣除四瓦焦耳热，机械功率二十瓦',
    (show) => {
      return (
        face(118, 44, 100, 68, 'slate', mint) +
        panel(134, 49, 66, 58, 'jade') +
        galv(166, 77, 'M', 19) +
        strip(218, 70, 29, 15, 'slate') +
        velocity(19, 78, 98, show ? '24 W' : '12 V · 2 A', blue) +
        arrow(246, 77, 336, 77, teal, 2.6) +
        label(289, 60, show ? '20 W' : '机械功率', pine, 13) +
        arrow(166, 113, 166, 145, rust, 2.6) +
        label(223, 135, show ? '发热 4 W' : '线圈 1 Ω', brick, 13) +
        proof(show, '忽略线圈发热以外的损耗', 'P机械 = UI − I²R = 24 − 4 = 20 W')
      )
    }
  )
  read('PB326a', '电热器以 1.2 kW 工作 20 min', '把分钟换成小时再乘以千瓦数', (show) => {
    return (
      face(21, 27, 100, 105, 'slate', '#25414e') +
      rep(4, (i) => strip(30 + 22 * i, 38, 14, 59, 'clay')) +
      t(71, 118, '1.2 kW', ivory, 14) +
      o(237, 77, 60, ivory, edge, 2.5) +
      rep(12, (i) => l(...xy(237, 77, 51, 30 * i), ...xy(237, 77, 57, 30 * i), gray, 2)) +
      (show ? f('M237 77V28A49 49 0 0 1 279.435 101.5Z', '#b3e3d2') : '') +
      l(237, 77, 237, 29, brick, 2.3) +
      l(237, 77, 278.57, 101, brick, 2.3) +
      ball(237, 77, 5, 'ochre') +
      label(237, 111, show ? '⅓ h' : '20 min', ink, 14) +
      proof(show, '圆盘转一周代表一小时', '电能 = 1.2 × ⅓ = 0.40 kW·h')
    )
  })
  read(
    'PB324d',
    '保护电阻与电源串联，理想电压表只测可变电阻',
    '图线斜率的绝对值含内阻和保护电阻两部分',
    (show) => {
      return (
        link('M71 38H25V91H323V38H87 M207 91V134H303V91') +
        source(79, 38) +
        res(147, 38, '内阻 r', 52, 'slate') +
        res(87, 91, '保护 2 Ω', 63, 'clay') +
        variable(255, 91, '可变 R', 64) +
        galv(255, 134, 'V') +
        joint(207, 91) +
        joint(303, 91) +
        galv(162, 91) +
        (show ? tag(108, 134, 'r + 2 = 3.5 Ω', brick, 13) : label(110, 135, '斜率 −3.5 V/A', edge, 13)) +
        proof(show, '电压表跨接在可变电阻的两端', 'U = E − I(r + 2 Ω)，内阻为 1.5 Ω')
      )
    }
  )
})()
