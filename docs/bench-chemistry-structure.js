'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    line,
    ivory,
    white,
    pine,
    teal,
    blue,
    brick,
    rust,
    honey,
    rep,
    p,
    l,
    g,
    f,
    r,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    axis,
    ball,
  } = islandInk

  const { face, meter, pad, port, wire } = benchInk
  const { clear, beaker, tube, conical, bubbles, droplet, strip } = inkLab
  const { ppt, rack, pair, stage } = benchChem
  const { abs, cos, sin, min } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  const carbons = ['#102e3d', '#1c4650', '#356265', '#56978e', '#a4cbbc', ivory]
  const hydrogens = ['#42616b', '#86acb1', '#b7d2d3', '#e0f3ee', '#fbfff9', white]
  const bead = (x, y, R, isC) => ball(x, y, R, isC ? carbons : hydrogens)
  function ballStick(P, links) {
    const pieces = []
    // Short rod segments and the atom centres are depth sorted together.
    // The second line of C=C is perpendicular to its projected screen axis.
    for (const { a, b, two } of links) {
      const A = P[a],
        B = P[b]
      const angle = Math.atan2(B.y - A.y, B.x - A.x)
      const at = (key, f) => A[key] + (B[key] - A[key]) * f
      const n = 1 + Math.floor(abs(B.z - A.z) / 8)
      for (let i = 0; i < n; i++) {
        const from = i / n,
          to = (i + 1) / n
        pieces.push({
          z: at('z', (i + 0.5) / n),
          markup: rep(two ? 2 : 1, (j) => {
            const offset = two ? (j ? 4.1 : -4.1) : 0,
              dx = sin(angle) * offset,
              dy = -cos(angle) * offset
            const q = [at('x', from) + dx, at('y', from) + dy, at('x', to) + dx, at('y', to) + dy]
            return l(...q, two ? teal : edge, two ? 3.8 : 5.5)
          }),
        })
      }
    }
    for (const { x, y, z, carbon } of P) {
      const R = (carbon ? 14 : 9) * (1 + z / 500)
      pieces.push({ z: z + R * 0.92, markup: bead(x, y, R, carbon) })
    }
    return pieces
      .sort((a, b) => a.z - b.z)
      .map((p) => p.markup)
      .join('')
  }
  const chain = (model) => {
    const points =
      model === 4
        ? [
            [288, 134],
            [255, 134],
            [321, 134],
            [288, 101],
          ]
        : model === 3
          ? [
              [249, 145],
              [274, 121],
              [299, 145],
              [324, 121],
            ]
          : model === 0
            ? [[288, 132]]
            : [
                [263, 132],
                [313, 132],
              ]
    return (
      rep(points.length - 1, (j) => {
        const [x, y] = points[model === 4 ? 0 : j],
          [u, v] = points[j + 1]
        return model === 2
          ? l(x, y - 3, u, v - 3, teal, 2.2) + l(x, y + 3, u, v + 3, teal, 2.2)
          : l(x, y, u, v, edge, 2.5)
      }) + points.map(([x, y]) => bead(x, y, 7, true)).join('')
    )
  }
  labPlate(28, 252, ({ projected, links, spin, twist, model, name, free }) => {
    return (
      pad(6, 7, 219, 212) +
      g(-44, 7, ballStick(projected, links)) +
      face(233, 8, 117, 211, 'slate', ivory) +
      t(292, 34, name, ink, 14) +
      bead(255, 54, 7, true) +
      t(275, 59, '碳', edge, 13) +
      bead(302, 54, 6, false) +
      t(321, 59, '氢', edge, 13) +
      t(292, 88, '碳的连接方式', gray, 13) +
      g(4, 0, chain(model)) +
      t(292, 177, '整体 ' + spin + '°', blue, 13) +
      t(
        292,
        201,
        free
          ? '单键 ' + twist + '°'
          : model === 2
            ? '双键限制旋转'
            : model === 0
              ? '正四面体'
              : '仅显示碳骨架',
        teal,
        13
      ) +
      arrow(26, 236, 49, 236, teal, 1.8, 6, '', true) +
      t(
        199,
        241,
        model >= 3 ? '左右拖动碳骨架，核对支链是否变化' : '左右拖动分子，投影重叠不代表成键',
        edge,
        13
      )
    )
  })
  const copperRod = (x, hot, active) => {
    return (
      l(x, 105, x, 42, rust, 3.1) +
      rep(5, (i) =>
        p(`M${x - 13} ${108 + 8 * i}q12 -8 26 -4q5 3 -26 8`, hot && active ? '#bf5730' : '#192e34', 4.2)
      )
    )
  }
  labPlate(29, 249, ({ test, run }) => {
    if (test === 0)
      return pair(
        { title: '甲  ·  乙醇', name: '乙醇溶液', status: run ? '无明显气泡' : '待加入', color: 'water' },
        {
          title: '乙  ·  乙酸',
          name: '乙酸溶液',
          status: run ? '有气泡' : '待加入',
          color: 'water',
          inner: run ? bubbles(0, -9, 9) : '',
        },
        '分别加 NaHCO₃，观察是否放出气体'
      )
    if (test === 1)
      return pair(
        {
          title: '反应前',
          name: '铜丝表面',
          status: '黑色',
          color: 'water',
          more: copperRod(102, false, run),
        },
        {
          title: run ? '反应后' : '待反应',
          name: '铜丝表面',
          status: run ? '红色' : '黑色',
          color: 'water',
          more: copperRod(258, true, run) + arrow(148, 82, 211, 82, teal, 2.5),
        },
        '加热过的铜丝与乙醇接触，比较颜色'
      )
    return (
      pad(7, 8, 344, 195) +
      chip(16, 19, 137, 165, ivory) +
      t(85, 48, '乙酸 + 乙醇', ink, 14) +
      arrow(79, 62, 79, 128, teal, 2.3) +
      arrow(91, 128, 91, 62, teal, 2.3) +
      t(85, 154, '乙酸乙酯 + 水', pine, 14) +
      rack(180, 184, 151) +
      tube(
        231,
        184,
        'water',
        137,
        49,
        0.46,
        run ? r(-22, -84, 44, 20, '#fff6cc') + l(-22, -84, 22, -84, edge, 1.2) : ''
      ) +
      strip(219, 27, 12, 49, 'slate') +
      strip(159, 24, 72, 11, 'slate') +
      (run ? droplet(225, 85, 'water', 0.84) : '') +
      t(301, 58, '管口高于', edge, 12.5) +
      t(301, 77, '液面', edge, 12.5) +
      (run
        ? arrow(280, 105, 247, 110, rust, 1.8) + t(307, 112, '有机层', brick, 13)
        : t(307, 112, '待接收', edge, 13)) +
      label(307, 155, '水层', blue, 13) +
      t(180, 222, '饱和 Na₂CO₃ 溶液接收   ·   导管不插入液面下', edge, 13) +
      t(180, 242, '分层示意，颜色仅用于区分两相', gray, 12.5)
    )
  })
  labPlate(30, 250, ({ cathode, wet, amps, time, d, run }) => {
    const dipped = (x, y, k, mark) =>
      g(
        x,
        y,
        strip(-12, -60, 24, 60, 'sand') +
          r(-12 - k, 0, 24 + 2 * k, 52, '#6c3429') +
          r(-10 - k, 0, 20 + 2 * k, 50, '#bb633f') +
          r(-8 - k, 0, 4, 47, '#e99b5b') +
          (k > 0 ? dash(-12, 0, -12, 52, ivory, 1.4) + dash(12, 0, 12, 52, ivory, 1.4) : '') +
          (mark ? label(0, -26, '★', brick, 15) : '')
      )
    return (
      pad(8, 7, 345, 186) +
      wire('M74 100V40H286V100', edge) +
      meter(109, 14, 142, '直流电源', amps.toFixed(1) + ' A · ' + time + ' min', 'ochre') +
      port(74, 40, cathode ? 'slate' : 'clay') +
      port(286, 40, cathode ? 'clay' : 'slate') +
      t(74, 27, cathode ? '−' : '+', ink, 18) +
      t(286, 27, cathode ? '+' : '−', ink, 18) +
      beaker(30, 89, 300, 100, 0.74, 'cu', '', false) +
      dipped(74, 115, d, true) +
      dipped(286, 115, -d, false) +
      label(180, 169, 'CuSO₄ 溶液', blue, 14) +
      (run
        ? arrow(cathode ? 238 : 122, 142, cathode ? 122 : 238, 142, teal, 2.6) +
          label(180, 133, 'Cu²⁺ 迁移', pine, 13)
        : '') +
      stage(189) +
      label(74, 219, '待镀片', edge, 13) +
      label(286, 219, '铜片', edge, 13) +
      t(
        180,
        242,
        run
          ? wet
            ? '称量时有残液   ·   示数多 10 mg'
            : '干燥后称量   ·   厚度变化为放大示意'
          : '核对待镀片所在的电极，再通电',
        edge,
        13
      )
    )
  })
  labPlate(36, 248, ({ liquid, dipped, height, run }) => {
    const sy = 139 - height
    return (
      pad(8, 7, 344, 187) +
      conical(
        76,
        186,
        '#f6e5b6',
        1.7,
        rep(4, (j) => ball(-12 + j * 7, -6 - (j % 2) * 2, 2.3, 'slate'))
      ) +
      strip(56, 58, 40, 14, 'slate') +
      beaker(216, 76, 103, 110, 47 / 110, 'water', run && liquid === 1 ? bubbles(64, 101, 6) : '') +
      (height ? r(220, sy, 95, height, '#fff0ab') + l(219, sy, 315, sy, honey, 1.7) : '') +
      wire(`M76 84V24H255V${dipped ? 159 : 97}`, clear, 8) +
      arrow(132, 42, 211, 42, teal, 2.5) +
      label(171, 63, '馏出物', pine, 13) +
      label(76, 161, '反应液', edge, 13) +
      (dipped
        ? l(255, 139, 255, 159, rust, 3.7) +
          arrow(273, 149, 273, 103, brick, 2.4) +
          label(278, 64, '有倒吸风险', brick, 13)
        : (run ? droplet(255, 106, 'water', 0.7) : '') +
          (height ? dim(299, sy, 299, 139, brick, 4) : '') +
          label(289, 64, '液面上方', teal, 13)) +
      stage(186) +
      t(76, 214, '反应端', edge, 13) +
      t(266, 214, ['水', '饱和碳酸钠', '强碱处理'][liquid], edge, 13) +
      t(180, 239, '淡黄色标出有机层的位置，乙酸乙酯实际无色', gray, 12.5)
    )
  })
  const suspension = () =>
    rep(49, (i) => r(-17 + ((i * 23) % 33), -62 + ((i * 7) % 44), 2 + (i % 2), 2 + (i % 2), '#419acd'))
  labPlate(37, 249, ({ added, heated, interfere, a, b }) => {
    const data = (j, name, status) => ({
      title: j ? '乙  ·  对照组' : '甲  ·  实验组',
      name: added ? name : '新制试剂',
      status,
      color: interfere ? '#adddf2' : heated ? 'water' : '#bce4f1',
      inner: interfere
        ? ''
        : heated
          ? ppt(0.95, j ? '#29313a' : '#b84928', j ? '#0e252d' : '#972e11')
          : suspension() + ppt(0.52, '#4babdc', '#2484b4'),
    })
    return pair(
      data(0, '乙醛样品', a),
      data(1, '乙醇样品', b),
      (heated ? '已加热' : '未加热') +
        '   ·   ' +
        (interfere ? '余酸消耗氢氧化铜' : '新制碱性 Cu(OH)₂ 悬浊液')
    )
  })
  labPlate(38, 249, ({ time, cold, i2, neutral, copper, starch, sugar, a, b }) => {
    const name = ['加酸初期', '反应中途', '充分水解后'][time]
    if (!cold)
      return (
        pad(8, 7, 344, 197) +
        t(78, 34, name, ink, 14) +
        beaker(26, 61, 103, 108, 0.65, '#eef1da') +
        stage(169, 134, 11) +
        label(78, 143, '酸性水解液', edge, 13) +
        p('M132 109H184V57H213M184 109V160H213', edge, 2.3) +
        arrow(205, 57, 224, 57, edge, 2.3) +
        arrow(205, 160, 224, 160, edge, 2.3) +
        label(180, 98, '冷却分样', pine, 13) +
        tube(242, 90, 'water', 66, 23, 0) +
        tube(242, 193, 'water', 66, 23, 0) +
        t(302, 47, '甲  加碘液', edge, 13) +
        t(302, 71, '检验淀粉', pine, 13) +
        t(302, 148, '乙  调碱性', edge, 13) +
        t(302, 172, '检验还原糖', pine, 13) +
        t(180, 232, '同一时刻取一份样，冷却后分装到两支试管', edge, 13)
      )
    return pair(
      {
        title: '甲  ·  碘液',
        name: '检验淀粉',
        status: a,
        color: i2 ? (starch ? '#203879' : '#efd470') : 'water',
      },
      {
        title: neutral ? '乙  ·  碱性' : '乙  ·  酸性',
        name: '检验还原糖',
        status: b,
        color: copper && !neutral ? 'cu' : 'water',
        inner:
          copper && neutral ? ppt(0.9, sugar ? '#bd522d' : '#383e3e', sugar ? '#9e361b' : '#172b2e') : '',
      },
      name +
        '   ·   ' +
        (copper && neutral ? '已加铜试剂并加热' : copper ? '余酸使检验失效' : '乙先调碱性再加铜试剂')
    )
  })
})()
