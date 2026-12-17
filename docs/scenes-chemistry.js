'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  const amt = (v, u = 'mmol') => fmt(v, u)
  function partition(y, parts) {
    let x = 22
    return parts
      .map(([k, c]) => {
        const w = k * 316
        const box = b(x, y, Math.max(0, w), 23, c, 'none', 0)
        x += w
        return box
      })
      .join('')
  }
  function halfReaction(y, a, z, change, c) {
    return (
      lab(58, y, a, 90, c === rust) +
      east(112, y, 126, c) +
      t(176, y - 9, change, c, 13) +
      lab(299, y, z, 92, c === rust)
    )
  }
  scene(
    'C01-4',
    '转移电子',
    '上下两行转移同样数目的电子。标注只追踪变价中心，配平还需补齐 O 与 H。',
    (x, y) => {
      return (
        title('变价的原子', '得失电子量相等') +
        halfReaction(66, 'Mn(+7)', 'Mn(+2)', '每个得到 5e⁻', teal) +
        halfReaction(129, 'Fe(+2)', 'Fe(+3)', '每个失去 1e⁻', rust) +
        values('得电子 ' + amt(5 * x), '失电子 ' + amt(y))
      )
    }
  )
  scene('C02-1', '碳的去向', '三条横条合计始终为 10 mmol。碳先进入 HCO₃⁻，再进入 CO₂。', (x, y) => {
    const carbonate = max(0, 10 - x),
      bicarbonate = 10 - carbonate - y
    return (
      title('10 mmol 碳', '过量 H⁺ ' + amt(max(0, x - 20))) +
      row(54, 'CO₃²⁻', carbonate / 10, amt(carbonate), blue, 78) +
      row(94, 'HCO₃⁻', bicarbonate / 10, amt(bicarbonate), teal, 78) +
      row(134, 'CO₂', y / 10, amt(y), rust, 78) +
      values(
        '已消耗 H⁺ ' + amt(min(x, 20)),
        x < 10 ? '第一步' : x === 10 ? '第一步恰好完成' : x < 20 ? '第二步' : '碳酸盐耗尽'
      )
    )
  })
  scene(
    'C02-4',
    '混合气体',
    '以总量 1 mol 为基准，按体积分数换算各自的物质的量，再分别计算质量。',
    (percent, M) => {
      const part = percent / 100
      return (
        title('He + O₂ 共 1 mol', '同温同压') +
        partition(53, [
          [1 - part, teal],
          [part, rust],
        ]) +
        t(21, 105, 'He　' + fmt(1 - part, 'mol'), teal, 13, 'start') +
        t(339, 105, 'O₂　' + fmt(part, 'mol'), rust, 13, 'end') +
        t(180, 139, '总质量 ' + fmt(M, 'g'), ink, 14) +
        values('He ' + fmt(4 * (1 - part), 'g'), 'O₂ ' + fmt(32 * part, 'g'))
      )
    }
  )
  scene('C03-1', '反应限量', '按 Fe + 2Fe³⁺ → 3Fe²⁺ 核算。横条展示反应结束后的铁元素去向。', (n, y) => {
    const solid = max(0, n - 6),
      trivalent = max(12 - 2 * n, 0)
    return (
      title('铁元素守恒', '铁总量 ' + amt(12 + n)) +
      row(54, 'Fe 固体', solid / 18, amt(solid), gray, 85) +
      row(94, 'Fe³⁺', trivalent / 18, amt(trivalent), rust, 85) +
      row(134, 'Fe²⁺', y / 18, amt(y), teal, 85) +
      values('反应掉 ' + amt(min(n, 6)) + ' 铁', n === 6 ? '恰好反应' : n > 6 ? '铁粉过量' : 'Fe³⁺ 过量')
    )
  })
  scene(
    'C03-2',
    '分开计量',
    '上条按合金质量分配，下条按贡献的电子量分配。每摩尔 Al 失去 3 mol 电子，每摩尔 Mg 失去 2 mol 电子。',
    (x, h2) => {
      const mg = (100 - x) * 0.06,
        al = x * 0.06
      return (
        title('镁 ' + amt(mg, 'g'), '铝 ' + amt(al, 'g')) +
        partition(40, [
          [mg / 6, teal],
          [al / 6, rust],
        ]) +
        t(22, 96, '镁失 ' + amt(mg / 12, 'mol') + ' e⁻', teal, 13, 'start') +
        t(338, 96, '铝失 ' + amt(al / 9, 'mol') + ' e⁻', rust, 13, 'end') +
        partition(114, [
          [mg / (24 * h2), teal],
          [al / (18 * h2), rust],
        ]) +
        values('电子总量 ' + amt(2 * h2, 'mol'), 'H₂ ' + amt(h2, 'mol'))
      )
    }
  )
  scene('C05-2', '氮的变价', '每摩尔 NO 的得电子量是每摩尔 NO₂ 的 3 倍。两者得电子总量固定。', (x, total) => {
    const no = (total * x) / 100,
      no2 = total - no
    return (
      title('铜给出 0.60 mol 电子', '分配给两种产物') +
      partition(47, [
        [(3 * no) / 0.6, teal],
        [no2 / 0.6, rust],
      ]) +
      t(22, 98, 'NO 得 ' + fmt(3 * no, 'mol') + ' e⁻', teal, 13, 'start') +
      t(338, 98, 'NO₂ 得 ' + fmt(no2, 'mol') + ' e⁻', rust, 13, 'end') +
      t(180, 137, '还原产物共 ' + fmt(total, 'mol'), dim, 14) +
      values('NO ' + amt(no, 'mol'), 'NO₂ ' + amt(no2, 'mol'))
    )
  })
  scene(
    'C06-1',
    '断键成键',
    '按键能计算能量收支。上行表示断键吸热，下行表示成键放热，中间是假想的气态原子。',
    (q, dH) => {
      const end = 120 - dH * 0.1
      return (
        title('气态原子', '每摩尔反应') +
        l(21, 120, 91, 120, teal, 2.5) +
        l(143, 40, 217, 40, dim, 2.5) +
        l(269, end, 339, end, rust, 2.5) +
        segment(91, 120, 143, 40, teal) +
        segment(217, 40, 269, end, rust) +
        t(55, 142, '反应物', teal, 13) +
        t(305, end - 12, '产物', rust, 13) +
        t(26, 69, '+800 kJ', teal, 13, 'start') +
        t(333, 59, '−' + q + ' kJ', rust, 13, 'end') +
        values('ΔH = ' + fmt(dH, 'kJ/mol'), dH < 0 ? '放热' : dH > 0 ? '吸热' : '焓变为零')
      )
    }
  )
  scene(
    'C06-3',
    '速率对照',
    '同一条反应中，A 的消耗速率数值为 B 的生成速率数值的两倍。图中用浓度变化量的绝对值。',
    (sec, v) => {
      return (
        title('2A → B', '单位 mmol/(L·s)') +
        row(56, '消耗 A', v / 40, fmt(v)) +
        row(98, '生成 B', v / 80, fmt(v / 2), rust) +
        t(180, 140, '观测时长 ' + fmt(sec, 's'), ink, 13) +
        values('|Δc(A)| 200 mmol/L', '|Δc(B)| 100 mmol/L')
      )
    }
  )
  scene(
    'C08-2',
    '金属回收',
    '浸出、分离各会损失一部分金属。算下一段的产量时，基数取上一段的产出。',
    (pct, amount) => {
      return (
        title('只追踪目标金属', '原料总质量 100 kg') +
        row(52, '原料中', 1, '20 kg', blue) +
        row(92, '已浸出', 0.8, '16 kg', teal) +
        row(132, '已回收', amount / 20, fmt(amount, 'kg'), rust) +
        values('分离损失 ' + fmt(16 - amount, 'kg'), '总回收率 ' + fmt(0.8 * pct, '%'))
      )
    }
  )
  scene(
    'C09-1',
    '能量路径',
    '两端的高度差固定，路径的最高点改变。图中只比较正、逆能垒与焓变。',
    (E, back) => {
      const y = 121 - E * 0.56,
        end = 149
      return (
        title('相对焓 / (kJ·mol⁻¹)', 'ΔH = −50 kJ/mol') +
        l(26, 121, 79, 121, teal, 2.6) +
        l(273, end, 334, end, rust, 2.6) +
        dash(67, y, 292, y) +
        p(`M79 121C129 121 136 ${y} 180 ${y}S222 ${end} 273 ${end}`, ink, 2.1) +
        north(68, 121, 121 - y, teal) +
        north(292, end, end - y, rust) +
        t(85, 145, '反应物', teal, 12) +
        t(322, 136, '产物', rust, 12) +
        values('正向 ' + fmt(E, 'kJ/mol'), '逆向 ' + fmt(back, 'kJ/mol'))
      )
    }
  )
  scene('C09-3', '量热校正', '把计量的热量分给溶液与量热器两部分，再除以本次生成水的量。', (C, H) => {
    return (
      title('共同升温 6 ℃', '水 0.050 mol') +
      partition(49, [
        [420 / (420 + C), teal],
        [C / (420 + C), rust],
      ]) +
      t(23, 101, '溶液吸热 2520 J', teal, 13, 'start') +
      t(338, 101, '量热器吸热 ' + fmt(C * 6, 'J'), rust, 13, 'end') +
      t(180, 141, '反应放热共 ' + fmt(2520 + C * 6, 'J'), dim, 14) +
      values('溶液热容 420 J/℃', '量热器 ' + fmt(C, 'J/℃'))
    )
  })
  scene('C10-2', '三段式', '表内为 2 L 容器中的物质的量。代入平衡常数前还要除以体积。', (n, pct) => {
    const rows = [
      ['量 / mol', 'A', 'B'],
      ['起始', '2', '0.20'],
      ['变化', '−' + fmt(pct / 50), '+' + fmt(n - 0.2)],
      ['平衡', fmt(2 - pct / 50), fmt(n)],
    ]
    return (
      rows
        .map(
          (fields, i) =>
            b(14, 11 + i * 36, 332, 34, [pale, bg, white, warm][i], 'none', 3) +
            fields
              .map((s, j) => t(68 + 111 * j, 33 + i * 36, s, i === 0 ? teal : i === 3 ? rust : ink, 14))
              .join('')
        )
        .join('') + values('A 净消耗 ' + fmt(pct / 50, 'mol'), 'B 净增加 ' + fmt(n - 0.2, 'mol'))
    )
  })
  scene('C10-3', '体积改变', '粒子的种类和数量暂时不变。容积越小，各组分的分压就越大。', (v, ratio) => {
    const w = 94 * v
    return (
      title('各分压同时改变', '温度保持不变') +
      b(24, 43, 302, 91, bg, gray, 1) +
      b(25, 44, w, 89, sky, 'none', 1) +
      b(25 + w, 39, 9, 99, warm, rust, 1) +
      l(34 + w, 89, 344, 89, rust, 4) +
      rep(10, (i) =>
        o(
          25 + w * (0.25 + 0.5 * (i % 2)),
          54 + 17 * Math.floor(i / 2),
          4.5,
          [teal, rust, blue][i % 3],
          white,
          1
        )
      ) +
      values('分压比 ' + fmt(1 / v), ratio === 1 ? '不移动' : ratio > 1 ? '逆向移动' : '正向移动')
    )
  })
  scene(
    'C10-4',
    '焓与熵',
    '同一标尺比较 ΔH° 和 TΔS°。横条相等时 ΔG° 为零，不能由此得出反应速率。',
    (T, G) => {
      return (
        title('反应商为 1', '单位 kJ/mol') +
        row(57, 'ΔH°', 0.5, '60') +
        row(99, 'TΔS°', T / 800, fmt(T * 0.15), rust) +
        t(180, 139, 'ΔH° − TΔS° = ' + fmt(G, 'kJ/mol'), ink, 14) +
        values('温度 ' + fmt(T, 'K'), G < 0 ? '正向有利' : G === 0 ? '处于平衡' : '逆向有利')
      )
    }
  )
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'C11-1',
    '稀释前后',
    '烧杯示意总体积。HA 的总量仍为 1 mmol，电离的份额上升，但单位体积内 H⁺ 变少。',
    (V, alpha) => {
      const H = (10 * alpha) / V
      return (
        title('稀释前 10 mL', '稀释后 ' + fmt(V, 'mL')) +
        cup(33, 42, 90, 102, 0.05) +
        cup(238, 42, 90, 102, V / 200) +
        east(140, 97, 77, dim) +
        t(179, 83, '加水', blue) +
        values('电离度 ' + fmt(alpha, '%'), 'H⁺ ' + fmt(H, 'mmol/L'))
      )
    }
  )
  scene(
    'C11-4',
    '滴定读数',
    '以计量点为界，先找过量的 H⁺ 或 OH⁻。色条标记 pH 区间，未向溶液添加指示剂。',
    (V, pH) => {
      const diff = 2 - 0.1 * V
      const x = 33 + (294 * pH) / 14
      return (
        title('HCl 2.00 mmol', 'NaOH ' + fmt(0.1 * V, 'mmol')) +
        b(33, 55, 147, 13, '#f2bea1', 'none', 1) +
        b(180, 55, 147, 13, '#a9cde4', 'none', 1) +
        rep(15, (i) => l(33 + i * 21, 70, 33 + i * 21, 75 + (i % 7 === 0 ? 6 : 0), gray, 1.15)) +
        t(33, 100, '0', dim, 13) +
        t(180, 100, '7', dim, 13) +
        t(327, 100, '14', dim, 13) +
        p(`M${x - 7} 37h14l-7 13Z`, teal, 1.6, teal) +
        l(x, 55, x, 68, ink, 2.6) +
        t(
          180,
          138,
          diff === 0 ? '恰好中和' : (diff > 0 ? 'H⁺' : 'OH⁻') + ' 理论过量 ' + fmt(abs(diff), 'mmol'),
          ink,
          14
        ) +
        values('总体积 ' + fmt(20 + V, 'mL'), 'pH = ' + fmt(pH))
      )
    }
  )
  scene(
    'C11-5',
    '浓度换算',
    'pM 每升高 1，残余金属离子浓度就降为原来的十分之一。下方两种离子的浓度单位均为 mol/L。',
    (x, y) => {
      return (
        title('Kₛₚ = 10⁻¹⁶', 'M(OH)₂ 固液平衡') +
        lab(78, 68, 'pOH = ' + fmt(14 - x), 121) +
        east(151, 68, 50, gray) +
        lab(276, 68, 'pM = ' + fmt(y), 126, true) +
        t(180, 119, 'pM + 2pOH = 16', ink, 16) +
        t(180, 145, fmt(y) + ' + 2 × ' + fmt(14 - x) + ' = 16', dim, 13) +
        values('OH⁻  ' + fmt(10 ** (x - 14)), 'M²⁺  ' + fmt(10 ** -y))
      )
    }
  )
  scene(
    'C12-3',
    '电流分配',
    '用电流效率把通过的总电量分给主反应与其他反应。析铜消耗的电子数是铜原子数的两倍。',
    (n, gCu) => {
      return (
        title('通过 100 mmol 电子', '阴极') +
        b(23, 48, 3.14 * n, 26, teal, 'none', 2) +
        b(23 + 3.14 * n, 48, 3.14 * (100 - n), 26, rust, 'none', 2) +
        t(22, 102, '析铜 ' + fmt(n, 'mmol') + ' e⁻', teal, 13, 'start') +
        t(338, 102, '其他 ' + fmt(100 - n, 'mmol') + ' e⁻', rust, 13, 'end') +
        t(180, 140, 'Cu²⁺ + 2e⁻ → Cu', ink, 16) +
        values('铜 ' + fmt(n / 2, 'mmol'), '质量 ' + fmt(gCu, 'g'))
      )
    }
  )
  scene(
    'C13-1',
    '轨道排布',
    '每格一个轨道。单占电子的自旋平行，同一轨道的一对电子自旋相反。',
    (n, single) => {
      return (
        title('3d 的五个轨道', '电子数 ' + n) +
        rep(5, (i) => {
          const x = 52 + 64 * i,
            paired = n > i + 5,
            occupies = n > i
          return (
            b(
              x - 26,
              53,
              52,
              52,
              occupies ? (paired ? warm : pale) : bg,
              occupies ? (paired ? rust : teal) : gray,
              3
            ) +
            (occupies ? north(paired ? x - 9 : x, 96, 34, teal) : '') +
            (paired ? north(x + 9, 62, -34, rust) : '') +
            t(x, 134, paired ? '成对' : occupies ? '单占' : '空', dim, 12)
          )
        }) +
        values('成对 ' + fmt((n - single) / 2) + ' 对', '未成对 ' + single + ' 个')
      )
    }
  )
  // A dashed outline marks a site, and the radial sector gives its occupancy probability.
  function site(x, y, portion) {
    const a = PI * 2 * portion - PI / 2
    const mark =
      portion === 1
        ? o(x, y, 8.8, rust, 'none')
        : portion === 0
          ? ''
          : p(
              `M${x} ${y}v-9A9 9 0 ${portion > 0.5 ? 1 : 0} 1 ${x + 9 * cos(a)} ${y + 9 * sin(a)}Z`,
              'none',
              0,
              rust
            )
    return o(x, y, 9, white, rust, 1.2) + mark
  }
  function cell(x, y, l0, d, drawSites = false, portion = 1) {
    return (
      b(x + d, y - d, l0, l0, 'none', gray, 0) +
      b(x, y, l0, l0, 'none', teal, 0) +
      [
        [x, y],
        [x + l0, y],
        [x + l0, y + l0],
        [x, y + l0],
      ]
        .map(([a, b]) => l(a, b, a + d, b - d, dim, 1.2) + ball(a, b, teal, 4) + ball(a + d, b - d, teal, 4))
        .join('') +
      (drawSites
        ? [
            [x + l0 / 2, y + l0 / 2],
            [x + l0 / 2 + d, y + l0 / 2 - d],
            [x + d / 2, y + l0 / 2 - d / 2],
            [x + d / 2 + l0, y + l0 / 2 - d / 2],
            [x + l0 / 2 + d / 2, y - d / 2],
            [x + l0 / 2 + d / 2, y + l0 - d / 2],
          ]
            .map((q) => site(q[0], q[1], portion))
            .join('')
        : '')
    )
  }
  scene('C15-2', '晶胞占位', '橙色扇形表示面心的平均占位率。每个面心由两个相邻晶胞共享。', (pct, n) => {
    return (
      title('A 在顶点', 'B 在面心') +
      cell(36, 73, 78, 32, true, pct / 100) +
      t(254, 72, 'A　8 × ⅛ = 1', teal, 14) +
      t(254, 106, 'B　6 × ½ × ' + fmt(pct, '%'), rust, 14) +
      t(254, 134, '= ' + fmt(n), rust, 14) +
      values('顶点 A 共 1 个', '面心 B 平均 ' + fmt(n) + ' 个')
    )
  })
  scene(
    'C15-3',
    '晶胞膨胀',
    '左右晶胞的化学式单位数相同。图中只用顶点定位边界，未展开内部结构。',
    (a, rho) => {
      return (
        title('原晶胞', '均匀膨胀后') +
        cell(33, 71, 72, 28) +
        cell(223, 71, 72 * a, 28 * a) +
        east(150, 90, 47, gray) +
        values('体积比 ' + fmt(a ** 3), '密度比 ' + fmt(rho))
      )
    }
  )
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'C16-1',
    '缺氢计数',
    '把 14 个位置两两分组，每比饱和式少一对 H，就增加一个不饱和度。圆点只用于计数。',
    (h, du) => {
      return (
        title('饱和式氢数 14', '氧不改变饱和氢数') +
        rep(
          7,
          (i) =>
            b(25 + i * 45, 48, 40, 59, i < h / 2 ? pale : warm, 'none', 6) +
            rep(2, (j) =>
              o(45 + i * 45, 66 + 23 * j, 7, i < h / 2 ? teal : white, i < h / 2 ? teal : rust, 1.3)
            )
        ) +
        t(180, 137, '(14 − ' + h + ') ÷ 2 = ' + du, ink, 16) +
        values('现有 ' + h + ' 个 H', '缺少 ' + du * 2 + ' 个 H')
      )
    }
  )
  scene('C16-3', '扣除杂质', '同一标尺下，纯度以实际取得的粗产品为分母，产率以理论纯产品为分母。', (p, y) => {
    return (
      title('质量 / g', '理论产量 10 g') +
      row(50, '理论产量', 1, '10 g', blue) +
      row(91, '粗产品', 0.8, '8 g', rust) +
      row(132, '纯产品', y / 100, fmt(0.1 * y, 'g'), teal) +
      values('杂质 ' + fmt(8 - 0.1 * y, 'g'), '产率 ' + fmt(y, '%'))
    )
  })
  scene('C18-3', '银镜折算', '在约定的计量关系中，先把不同物质折为普通醛基，再统一换算成银。', (n, gAg) => {
    return (
      title('二元醛 10 mmol', '一元醛 ' + fmt(n, 'mmol')) +
      lab(77, 64, '20 mmol —CHO', 140) +
      lab(282, 64, fmt(n, 'mmol') + ' —CHO', 140, true) +
      t(180, 69, '+', ink, 18) +
      p('M77 84V99H282V84', dim, 1.35) +
      north(180, 99, -17, dim) +
      t(180, 143, '析出 ' + fmt(40 + 2 * n, 'mmol') + ' Ag', ink, 15) +
      values('醛基 ' + fmt(n + 20, 'mmol'), '银 ' + fmt(gAg, 'g'))
    )
  })
  scene(
    'C19-2',
    '拆分肽链',
    '每个点代表一个残基，连线代表肽键。橙点是每条独立开放链的起点。示意一种分法。',
    (n, bonds) => {
      const begin = new Set(Array.from({ length: n }, (_, i) => Math.floor((i * 24) / n)))
      const point = (i) => [32 + 27 * (i < 12 ? i : 23 - i), i < 12 ? 64 : 118]
      return (
        title('沿折线共 24 个残基', '起点 ' + n + ' 个') +
        rep(23, (i) => (begin.has(i + 1) ? '' : l(...point(i), ...point(i + 1), dim, 3))) +
        rep(24, (i) => ball(...point(i), begin.has(i) ? rust : teal, 7)) +
        values('主链肽键 ' + bonds + ' 个', '水解需 ' + bonds + ' 个 H₂O')
      )
    }
  )
  scene(
    'C19-3',
    '互补配对',
    '两条链合计 500 对碱基。每对 G—C 贡献一个 G，每对 A—T 贡献一个 A。',
    (gPct, A) => {
      const GC = 500 - A
      const pair = (x, left, right, col, n) =>
        o(x, 66, 16, white, col) +
        o(x + 84, 66, 16, white, col) +
        t(x, 71, left, col) +
        t(x + 84, 71, right, col) +
        rep(n, (i) => dash(x + 18, 66 + 6 * (i - (n - 1) / 2), x + 66, 66 + 6 * (i - (n - 1) / 2), col))
      return (
        title('A—T 配对', 'G—C 配对') +
        pair(47, 'A', 'T', teal, 2) +
        pair(228, 'G', 'C', rust, 3) +
        b(22, 111, A * 0.632, 21, teal, 'none', 1) +
        b(22 + A * 0.632, 111, GC * 0.632, 21, rust, 'none', 1) +
        values('A—T ' + A + ' 对', 'G—C ' + GC + ' 对')
      )
    }
  )
  scene(
    'C20-2',
    '链与端基',
    '每个圆点表示一个单体形成的残基。相邻两点之间形成一个酯键，两端各保留一个官能团。',
    (n, M) => {
      const x = (i) => 180 + (i - (n - 1) / 2) * 13
      return (
        title('直链缩合', '相对分子质量') +
        l(x(0), 72, x(n - 1), 72, gray, 2.8) +
        rep(n, (i) => o(x(i), 72, 4.8, teal, teal)) +
        t(x(0) - 10, 77, 'HO', rust, 12, 'end') +
        t(x(n - 1) + 10, 77, 'COOH', rust, 12, 'start') +
        t(180, 131, '90 × ' + n + ' − 18 × ' + (n - 1) + ' = ' + M, ink, 15) +
        values('酯键 ' + (n - 1) + ' 个', '脱水 ' + (n - 1) + ' 个分子')
      )
    }
  )
  scene(
    'C21-1',
    '盐的来源',
    '绿色为产品中原料自带的 NaCl，橙色为除杂时新生成的 NaCl，灰色补至 18 g 参考线。',
    (x, y) => {
      return (
        title('原有目标物 18 g', '实际取得 17.1 g') +
        b(22, 56, 315, 26, ground, 'none', 1) +
        b(22, 56, 17.5 * (17.1 - x), 26, teal, 'none', 1) +
        b(22 + 17.5 * (17.1 - x), 56, 17.5 * x, 26, rust, 'none', 1) +
        t(22, 111, '来自原料 ' + fmt(17.1 - x, 'g'), teal, 13, 'start') +
        t(338, 111, '新生成 ' + fmt(x, 'g'), rust, 13, 'end') +
        t(180, 142, '原料中未回收 ' + fmt(0.9 + x, 'g'), dim, 13) +
        values('原有量 18 g', '回收率 ' + fmt(y, '%'))
      )
    }
  )
  scene('C22-1', '排放对比', '交点只代表排放相等。要严格低于另一方案，还要再多使用一次。', (n, y) => {
    const path = (x) => 48 + 14 * x
    const yAt = (g) => 143 - g * 0.21
    const x = path(n),
      fixed = yAt(180 + 5 * n),
      once = yAt(25 * n)
    return (
      title('总排放 / g', '使用次数') +
      arrow(48, 143, 344, 143, gray, 1.25) +
      arrow(48, 143, 48, 27, gray, 1.25) +
      l(48, 143, path(20), yAt(500), teal, 2.2) +
      l(48, yAt(180), path(20), yAt(280), rust, 2.2) +
      dash(x, 143, x, min(fixed, once)) +
      o(x, fixed, 4, rust, white) +
      o(x, once, 4, teal, white) +
      o(path(9), yAt(225), 6, 'none', ink) +
      t(36, yAt(180) + 4, '180', dim, 12, 'end') +
      t(48, 157, '0', dim, 12) +
      t(path(9), 157, '9', dim, 12) +
      t(path(20), 157, '20', dim, 12) +
      values('一次性 ' + fmt(25 * n, 'g'), '复用 ' + fmt(180 + 5 * n, 'g'))
    )
  })
  scene(
    'C23-1',
    '溶质去向',
    '起始 20 mg 溶质分成水中残留和材料吸附两部分。底部读数是总量，换算单位质量时再除以 0.50 g。',
    (c, q) => {
      const fixed = 20 - 0.25 * c
      return (
        title('只发生吸附', '质量守恒') +
        b(22, 46, (20 - fixed) * 15.8, 25, blue, 'none', 1) +
        b(22 + (20 - fixed) * 15.8, 46, fixed * 15.8, 25, rust, 'none', 1) +
        t(22, 101, '溶液残留', blue, 14, 'start') +
        t(336, 101, '材料吸附', rust, 14, 'end') +
        t(180, 139, '吸附量 ' + fmt(fixed, 'mg') + ' ÷ 0.50 g', dim, 14) +
        values('剩余 ' + fmt(20 - fixed, 'mg'), '吸附 ' + fmt(fixed, 'mg'))
      )
    }
  )
  scene('C24-3', '母液守恒', '左侧用液面高度表示水量。晶体不带结晶水，母液里的水只受蒸发影响。', (x, y) => {
    const water = 100 - x
    return (
      title('先蒸发再降温', '终温溶解度 20 g / 100 g 水') +
      cup(34, 39, 92, 111, water / 110) +
      t(246, 65, '母液中水 ' + fmt(water, 'g'), blue, 14) +
      t(246, 99, '溶解量 = ' + fmt(water, 'g') + ' × 0.2', dim, 13) +
      t(246, 133, '原有无水盐 60 g', ink, 14) +
      values('仍溶解 ' + fmt(60 - y, 'g'), '析晶 ' + fmt(y, 'g'))
    )
  })
  scene('C25-2', '计量与取样', '一个 MnO₄⁻ 氧化五个 Fe²⁺。箭头末端再按取样体积分数折回整份。', (v, n) => {
    return (
      title('样品定容 100.0 mL', '移取 25.00 mL') +
      rep(
        4,
        (i) =>
          b(24 + 79 * i, 57, 75, 37, i === 0 ? teal : pale, teal, 3) +
          t(61 + 79 * i, 80, '¼', i === 0 ? white : teal, 16)
      ) +
      t(62, 47, '滴定这份', teal, 12) +
      t(180, 133, fmt(0.02 * v, 'mmol') + ' × 5 × 4 = ' + fmt(n, 'mmol'), ink, 15) +
      values('移取部分 ' + fmt(n / 4, 'mmol'), '整份 ' + fmt(n, 'mmol'))
    )
  })
  scene(
    'C26-1',
    '缺陷示意',
    '100 个金属位点中，空框为空位，实心橙点为三价，实心绿点为二价。排列仅用于计数。',
    (n, t3) => {
      return (
        title('金属离子位点', '100 个 O²⁻') +
        rep(100, (i) => {
          const x = 32 + (i % 20) * 15.5,
            y = 47 + Math.floor(i / 20) * 18
          return i < n
            ? b(x - 4.5, y - 4.5, 9, 9, white, gray, 2)
            : o(x, y, 5, i < n + t3 ? rust : teal, 'none')
        }) +
        t(180, 147, '2 × ' + (100 - n - t3) + ' + 3 × ' + t3 + ' = 200', ink, 14) +
        values('M²⁺ ' + (100 - n - t3) + ' 个', 'M³⁺ ' + t3 + ' 个')
      )
    }
  )
  scene('C26-2', '反应方向', '同温下比较 Q 与 K。Q 增至 K 为止，或从更大的值降回 K。', (x, r) => {
    return (
      title('A(g) ⇌ 2B(g)', '起始 c(A) = 1 mol/L') +
      row(58, 'Q', (x * x) / 16, fmt(x * x), teal) +
      row(98, 'K', 0.25, '4', rust) +
      t(180, 141, r > 1 ? 'Q > K，B 净消耗' : r < 1 ? 'Q < K，B 净生成' : 'Q = K，无净变化', dim, 14) +
      values('c(B) ' + fmt(x, 'mol/L'), 'Q/K = ' + fmt(r))
    )
  })
})()
