'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    teal,
    ice,
    blue,
    brick,
    sun,
    rep,
    p,
    l,
    g,
    tint,
    r,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    ball,
    panel,
  } = islandInk

  const { face } = benchInk
  const { vessel, bubbles, strip, daniell, glass } = inkLab
  const { thermo, flame } = benchChem
  const { min } = Math
  const { read, proof, route, plot, ghost, measure } = studyInk

  const { link, res } = inkCircuit

  const { charge } = inkStation

  const { node, twin, aqua, arrowNote, sign } = guideChem

  function piston(x, y, action) {
    return g(
      x,
      y,
      vessel(0, 0, 87, 99, 0, 'water', '', false) +
        r(-40, -61, 80, 58, '#fde6c5') +
        strip(-40, -75, 80, 15, 'slate') +
        strip(-8, -119, 16, 44) +
        rep(8, (i) => ball(-27 + ((21 * i) % 63) + (i % 2) * 6, -49 + 21 * Math.floor(i / 4), 5, 'ochre')) +
        label(0, -10, '体系', ink, 13) +
        (action ? dash(-42, -49, 42, -49, gray, 1.5) + arrow(23, -53, 23, -101, teal, 2.6) : '')
    )
  }
  read(
    'CA11a',
    '反应体系同时向外放热和对外做功，观察两条能量传递路径',
    '向外放热和对外做功都使体系损失能量，体系内能减少六十五千焦',
    (show) => {
      return (
        piston(180, 142, false) +
        sign(131, 90, 23, '放热', show ? '−60 kJ' : '60 kJ', brick) +
        sign(229, 64, 337, '对外做功', show ? '−5 kJ' : '5 kJ', teal) +
        (show ? label(290, 124, '两项同号', brick) : '') +
        proof(show, '把反应物和产物看作体系，逐项判断能量流向', '体系内能变化 ΔU = −60 − 5 = −65 kJ')
      )
    }
  )
  read(
    'CA11b',
    '恒压膨胀时内能减少三十千焦，体系对外做功四千焦，求反应焓变',
    '内能减少量中四千焦用于做功，余下二十六千焦以热传出，因此焓变是负二十六千焦',
    (show) => {
      return (
        piston(78, 139, true) +
        t(236, 30, '内能减少 30 kJ', ink, 16) +
        panel(146, 52, 192, 35, 'ochre') +
        (show
          ? panel(312, 52, 26, 35, 'azure') +
            t(226, 112, '放热 26 kJ', brick, 14) +
            l(325, 91, 325, 105, blue, 2) +
            t(290, 132, '做功 4 kJ', blue, 13)
          : label(240, 74, '放热与做功', ink, 14) + t(239, 119, '膨胀功 4 kJ', teal, 14)) +
        proof(show, '只做体积功，内能减少量中有多少用于放热？', 'ΔH = ΔU + pΔV = −30 + 4 = −26 kJ')
      )
    }
  )
  read(
    'CA12a',
    '正反应与逆反应经过同一能量峰，活化能分别为八十和一百二十五千焦每摩尔',
    '从同一峰顶量到左右两端，终态比初态低四十五千焦每摩尔，反应放热',
    (show) => {
      const peak = 25,
        start = 89,
        end = 125
      return (
        arrow(27, 137, 336, 137, edge) +
        arrow(27, 138, 27, 12, edge) +
        t(34, 18, '能量 / (kJ/mol)', ink, 13, 'start') +
        t(292, 151, '反应进程', edge, 13) +
        p(`M38 ${start}H80C131 ${start} 128 ${peak} 180 ${peak}S236 ${end} 282 ${end}H320`, teal, 2.8) +
        dash(85, peak, 283, peak, gray, 1.3) +
        dim(82, peak, 82, start, blue, 5) +
        label(60, 63, '80', blue, 13) +
        dim(283, peak, 283, end, brick, 5) +
        label(308, 79, '125', brick, 13) +
        (show
          ? measure(80, start, 255, start) +
            measure(178, end, 281, end) +
            arrow(181, start, 181, end, brick, 2.7) +
            label(211, 111, '−45', brick, 14)
          : '') +
        proof(show, '正、逆反应活化能都量到同一个峰顶', '终态较低，ΔH = 80 − 125 = −45 kJ/mol', 177)
      )
    },
    196
  )
  read(
    'CA12b',
    '氢气和氧气生成二摩尔液态水，反向并改变系数求一摩尔液态水分解的焓变',
    '反向时焓变改号，系数减半时焓变也减半，结果为正二百八十六千焦每摩尔',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 42 + 72 * j
          return (
            chip(13, y - 30, 334, 61, j ? ice : ivory) +
            t(73, y + 4, j ? 'H₂O(l)' : '2H₂(g) + O₂(g)', ink, 14) +
            sign(137, y, 216, j ? '分解' : '化合', j ? (show ? '+286' : '?') : '−572', j ? teal : brick) +
            t(282, y + 4, j ? 'H₂(g) + ½O₂(g)' : '2H₂O(l)', ink, 14)
          )
        }) + proof(show, '两条热化学方程式的 ΔH 单位均为 kJ/mol', '先反向再减半，ΔH = +572 ÷ 2 = +286 kJ/mol')
      )
    }
  )
  read(
    'CA12c',
    '已知从 A 到 B 和从 A 到 C 的焓变，求从 B 到 C 的焓变',
    '从 B 到 A 是正五十，再由 A 到 C 是负一百三十，合计负八十千焦每摩尔',
    (show) => {
      return (
        node(178, 28, 'A', 19, 'slate') +
        node(58, 118, 'B', 20, 'jade') +
        node(299, 118, 'C', 20, 'ochre') +
        (show ? arrow(79, 102, 155, 43, teal) : arrow(155, 43, 79, 102, edge)) +
        label(88, 52, show ? '+50' : '−50', teal, 15) +
        arrow(201, 43, 278, 102, edge) +
        label(278, 52, '−130', brick, 15) +
        arrowNote(88, 118, 268, show ? '−80' : '?', blue) +
        proof(show, '图中各段 ΔH 的单位为 kJ/mol，追踪 B → C', 'B → A → C，所以 ΔH = +50 − 130 = −80 kJ/mol')
      )
    }
  )
  read(
    'CA12d',
    '四份等量的零点二五摩尔甲烷合起来是一摩尔，按标准燃烧焓换算',
    '每摩尔甲烷燃烧放热八百九十千焦，标准摩尔燃烧焓取负号',
    (show) => {
      return (
        rep(4, (j) => {
          const x = 58 + 81 * j
          return (
            panel(x - 34, 34, 68, 46, 'slate') +
            label(x, 64, '0.25', ink, 15) +
            (!j || show
              ? flame(x, 128, 1.23) + t(x, 147, '222.5 kJ', brick, 13)
              : label(x, 117, '?', edge, 16))
          )
        }) +
        t(178, 22, '甲烷的物质的量 / mol', ink, 14) +
        proof(show, '四份相同的甲烷，完全燃烧共放出多少热量？', '每摩尔放热 890 kJ，标准燃烧焓为 −890 kJ/mol')
      )
    }
  )
  read(
    'CA12e',
    '混合液温度升高五摄氏度，计算每生成一摩尔水时反应的焓变',
    '溶液吸热二点一千焦，反应放热二点一千焦，折合每摩尔水负五十二点五千焦',
    (show) => {
      return (
        vessel(85, 133, 118, 92, 0.75, 'water') +
        thermo(55, 110, 101, show ? 0.8 : 0.46) +
        label(102, 61, '升温 5 ℃', brick, 13) +
        label(102, 108, '100 g', ink, 14) +
        route(
          [
            ['溶液吸热', show ? '+2.1 kJ' : 'mcΔT', brick],
            ['反应放热', show ? '2.1 kJ' : '？', blue],
            ['生成水', '0.040 mol', ink],
          ],
          155,
          14,
          194,
          43
        ) +
        proof(show, '忽略散热，溶液温度升高，反应的热量谁吸收了？', 'ΔH = −2.1 ÷ 0.040 = −52.5 kJ/mol')
      )
    }
  )
  read(
    'CA12f',
    '稀酸和稀碱按一比一中和，比较各自能提供的氢离子和氢氧根',
    '盐酸的物质的量较少，生成水零点零五摩尔，总放热二点八五千焦',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 34 + 77 * j
          return (
            t(50, y + 4, j ? 'OH⁻' : 'H⁺', j ? blue : brick, 15) +
            rep(
              j ? 8 : 5,
              (i) =>
                panel(96 + i * 30, y - 16, 26, 29, j ? 'azure' : 'clay') +
                (show && i < 5 && !j ? arrow(109 + i * 30, y + 19, 109 + i * 30, y + 54, teal, 2.1) : '')
            ) +
            t(j ? 244 : 170, y + 35, j ? '0.080 mol' : show ? '' : '0.050 mol', ink, 13)
          )
        }) +
        (show ? label(282, 35, '盐酸耗尽', teal, 13) : '') +
        proof(show, '每格 0.010 mol，比较能配成几份水', '按生成水计算，总放热量为 0.050 × 57 = 2.85 kJ')
      )
    }
  )

  function bath(show, c = 'water', left = 'slate', right = 'slate', unknown = false) {
    return (
      vessel(180, 144, 268, 99, 0.77, c, '', false) +
      link('M83 62V25H140M220 25H277V62') +
      face(136, 7, 88, 36, 'slate', ivory) +
      t(180, 31, '直流', ink, 13) +
      rep(2, (j) => {
        const x = 83 + 194 * j
        return (
          strip(x - 12, 52, 24, 80, j ? right : left) +
          (show || !unknown ? label(x + (j ? -20 : 20), 44, j ? '−' : '+', j ? teal : brick, 16) : '')
        )
      })
    )
  }
  read(
    'CA13a',
    '直流电源接到电解槽两端，右侧工件上有金属离子得电子，判断该接哪个极',
    '工件上发生还原反应，在电解池中是阴极，与电源负极相连',
    (show) => {
      return (
        bath(show, 'water', 'slate', 'ochre', true) +
        label(278, 86, '工件', ink, 14) +
        rep(3, (j) => node(144 + (j % 2) * 29, 83 + j * 21, 'Mⁿ⁺', 15, 'azure')) +
        arrowNote(195, 115, 252, '还原', teal) +
        (show
          ? arrow(277, 28, 277, 50, brick, 2.6) +
            label(302, 33, 'e⁻', brick, 14) +
            strip(261, 90, 6, 41, 'sand') +
            label(307, 115, '阴极', teal, 13)
          : '') +
        proof(show, '工件上不断有金属析出，电子从哪里来？', '工件得电子，接电源负极，在电解池中称为阴极')
      )
    }
  )
  read(
    'CA13b',
    '碱性水溶液中氧气在阴极按四电子路径还原，核对电荷和氢氧原子',
    '一个氧分子和两个水分子共获得四个电子生成四个氢氧根，氧、氢和电荷均守恒',
    (show) => {
      return (
        strip(160, 11, 25, 130) +
        label(172, 78, '阴极', ink, 13) +
        twin(47, 38, 'O', 12, -25) +
        arrowNote(78, 39, 144, 'O₂', teal) +
        rep(2, (j) => aqua(46 + j * 40, 99, 1.1, j * 45)) +
        (show
          ? t(69, 139, '2H₂O', blue, 14) +
            rep(4, (i) => node(288 + 10 * (i % 2), 24 + i * 34, 'OH⁻', 16, 'jade')) +
            arrowNote(197, 88, 261, '4OH⁻', teal)
          : t(68, 138, '水溶液', ink, 14) + t(282, 103, '还原产物？', ink, 14)) +
        arrow(243, 27, 188, 27, brick) +
        label(216, 49, '4e⁻', brick, 14) +
        proof(show, '碱性水溶液中用 H₂O、OH⁻ 配平', 'O₂ + 2H₂O + 4e⁻ → 4OH⁻')
      )
    }
  )
  read(
    'CA13c',
    '锌银原电池负极每消耗一摩尔锌，判断正极银离子和电子的变化',
    '负极每摩尔锌给出两摩尔电子，正极上两摩尔银离子恰好得到这些电子析出银',
    (show) => {
      return (
        daniell(true, 'Ag', 'Ag⁺', show ? 'e' : 'test') +
        proof(show, 'Zn 作负极，Zn → Zn²⁺ + 2e⁻', '正极为 2Ag⁺ + 2e⁻ → 2Ag，消耗 2 mol Ag⁺', 180)
      )
    },
    198
  )
  read(
    'CA13d',
    '两室由只允许镁离子通过的膜隔开，外电路转移零点六摩尔电子',
    '每个镁离子带两个单位正电荷，跨膜物质的量为零点三摩尔',
    (show) => {
      return (
        vessel(180, 144, 277, 91, 0.8, 'water', '', false) +
        link('M68 60V24H293V59') +
        rep(2, (j) => strip(56 + 225 * j, 50, 23, 78)) +
        rep(9, (i) => r(175, 55 + 10 * i, 10, 8, teal)) +
        label(181, 28, '0.60 mol e⁻', ink, 15) +
        (show
          ? rep(2, (j) => charge(100 + j * 159, 24, true)) +
            node(180, 100, 'Mg²⁺', 22, 'azure') +
            label(180, 138, '每 2 个电子对应 1 个镁离子', teal, 13)
          : rep(2, (j) => node(122 + 118 * j, 101, 'Mg²⁺', 22, 'azure'))) +
        proof(show, '只有 Mg²⁺ 能过膜，不计电荷积累', '1 mol Mg²⁺ 带 2 mol 正电荷，过膜 0.30 mol')
      )
    }
  )
  read(
    'CA13e',
    '层状电极放电时脱出零点二摩尔锂离子，忽略电子的质量',
    '锂离子离开电极，减少的质量近似等于零点二摩尔锂的质量，即一点四克',
    (show) => {
      return (
        rep(
          4,
          (j) => strip(22, 14 + 39 * j, 143, 12) + rep(9, (k) => ball(32 + 15.5 * k, 20 + j * 39, 5, 'slate'))
        ) +
        rep(3, (j) => {
          const x = 74 + 45 * (j % 2),
            y = 40 + 39 * j
          return (
            (show ? ghost(node(x, y, 'Li⁺', 12, 'iris')) : node(x, y, 'Li⁺', 12, 'iris')) +
            arrow(x + 17, y, 202, y, teal) +
            (show ? node(221, y, 'Li⁺', 15, 'iris') : '')
          )
        }) +
        t(289, 62, '放电', ink, 14) +
        t(289, 92, '0.20 mol', teal, 14) +
        proof(show, '按 LiC₆ → C₆ + Li⁺ + e⁻ 追踪离开的粒子', '脱出 Li⁺，质量约减少 0.20 × 7 = 1.4 g')
      )
    }
  )
  read(
    'CA13f',
    '恒定电流二安培，放电三十分钟，根据电流时间图求总电荷量',
    '三十分钟是一千八百秒，图下矩形面积为三千六百安培秒，即三千六百库仑',
    (show) => {
      return (
        plot(44, 119, 283, 82, show ? 't / s' : 't / min', 'I / A') +
        (show ? tint(0.85, r(44, 51, 240, 68, '#ade5cc')) + t(164, 90, 'Q = I × t', teal, 18) : '') +
        l(44, 51, 284, 51, teal, 3) +
        dash(284, 51, 284, 119, gray, 1.4) +
        t(25, 56, '2.0', ink, 13) +
        t(32, 137, '0', edge, 13) +
        t(280, 139, show ? '1800' : '30', show ? brick : ink, 13) +
        proof(show, '先看横轴的时间单位，再计算通过的电荷量', '30 min = 1800 s，电荷量为 2.0 × 1800 = 3600 C')
      )
    }
  )
  read(
    'CA13g',
    '硫酸铜溶液用铜作两极电解，比较两极使溶液铜离子数如何变化',
    '通过相同电荷时，阳极溶出和阴极消耗的铜离子一样多，溶液体积不变，浓度近似不变',
    (show) => {
      return (
        bath(show, 'cu', 'sand', 'sand') +
        rep(2, (j) => label(83 + j * 194, 83, 'Cu', ink, 14)) +
        (show
          ? arrow(99, 105, 155, 105, brick) +
            arrow(208, 105, 261, 105, teal) +
            label(179, 111, 'Cu²⁺', ink, 14) +
            label(137, 80, '溶出', brick, 13) +
            label(225, 80, '析出', teal, 13) +
            strip(259, 95, 8, 38, 'sand')
          : label(179, 110, 'CuSO₄ 溶液', ink, 15)) +
        proof(show, '只发生铜的溶解与析出，体积不变', '同一电流通过两极，Cu²⁺ 等量增减，浓度近似不变')
      )
    }
  )
  read(
    'CA13h',
    '电解时通过零点五摩尔电子，只有百分之八十用于析铜',
    '实际用于还原铜离子的电子有零点四摩尔，每摩尔铜需要两摩尔电子，因此析出零点二摩尔铜',
    (show) => {
      return (
        rep(
          5,
          (j) =>
            panel(32 + j * 60, 16, 55, 31, j === 4 && show ? 'slate' : 'azure') +
            label(59 + j * 60, 37, '0.10', ink, 14)
        ) +
        t(181, 68, '各格代表通过的电子量 / mol', edge, 13) +
        (show
          ? rep(
              2,
              (j) =>
                arrow(87 + 119 * j, 78, 87 + 119 * j, 102, teal) + node(87 + 119 * j, 125, 'Cu', 19, 'sand')
            ) + label(295, 116, '副反应', edge, 13)
          : t(181, 116, '析铜的电流效率为 80%', ink, 15)) +
        proof(show, '先扣除副反应消耗的电子，再用电子守恒', 'Cu²⁺ + 2e⁻ → Cu，0.50 × 80% ÷ 2 = 0.20 mol')
      )
    }
  )
  read(
    'CA13i',
    '用惰性电极电解稀硫酸钠溶液，观察阴极附近水的变化，忽略混合',
    '阴极发生水的还原，产生氢气和氢氧根，局部碱性增强',
    (show) => {
      return (
        bath(show) +
        (show
          ? bubbles(255, 125, 8) +
            bubbles(299, 110, 6) +
            aqua(166, 98, 1.34) +
            arrow(191, 96, 245, 96, teal) +
            label(225, 124, 'OH⁻', blue, 14) +
            label(307, 45, 'H₂', ink, 14)
          : label(177, 100, '稀 Na₂SO₄', ink, 15)) +
        label(82, 82, '阳极', brick, 13) +
        label(277, 82, '阴极', teal, 13) +
        proof(show, '只考虑电解开始时，暂不混合两极附近溶液', '阴极 2H₂O + 2e⁻ → H₂↑ + 2OH⁻，pH 升高')
      )
    }
  )

  read(
    'CA13j',
    '铁表面形成微电池，铁先转化为二价铁离子，氧气在正极得电子',
    '每摩尔氧气得四摩尔电子，铁每摩尔失两摩尔电子，二者的反应量之比为一比二',
    (show) => {
      return (
        p('M21 97Q178 -14 339 97Z', glass, 1.8, ice) +
        panel(15, 95, 330, 50, 'slate') +
        panel(236, 95, 54, 22, 'sand') +
        t(265, 110, '正极区', ink, 13) +
        label(83, 112, '铁', ink, 15) +
        arrow(86, 92, 86, 56, brick) +
        label(86, 43, 'Fe²⁺', brick, 14) +
        twin(266, 29, 'O', 12, -20) +
        t(177, 27, '0.10 mol O₂', edge, 14) +
        arrow(265, 50, 265, 90, teal) +
        (show
          ? arrow(101, 124, 238, 124, sun, 2.8) +
            label(173, 140, '0.40 mol e⁻', ink, 13) +
            label(137, 83, '失 2e⁻', brick, 13) +
            label(218, 83, '得 4e⁻', teal, 13)
          : '') +
        proof(show, '含氧水膜下，正负极转移的电子总量相等', '1 个 O₂ 对应 2 个 Fe，消耗铁 0.20 mol')
      )
    }
  )
  read(
    'CA13k',
    '两处潮湿铁板表面的锌层和锡层都有破损，让露出的铁与镀层形成微电池',
    '破损后锌先作负极被消耗，锡与铁相接时铁更易失去电子而被腐蚀',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 91 + j * 177
          return (
            p(`M${x - 71} 74q71 -103 142 0l-57 2v19h-28v-19Z`, glass, 1.4, ice) +
            strip(x - 75, 92, 150, 37) +
            rep(
              2,
              (i) =>
                panel(x - 75 + 91 * i, 68, 59, 25, j ? 'iris' : 'jade') +
                label(x - 46 + 91 * i, 86, j ? 'Sn' : 'Zn', ink, 13)
            ) +
            label(x, 117, 'Fe', ink, 15) +
            (show
              ? arrow(x + (j ? 0 : -38), j ? 90 : 68, x + (j ? 0 : -33), 42, brick) +
                label(x, 25, j ? '铁先失电子' : '锌先失电子', brick, 13)
              : label(x, 22, j ? '镀锡铁' : '镀锌铁', ink, 14))
          )
        }) + proof(show, '先比较金属活动性，再确定微电池的负极', '锌比铁活泼，破损后锌优先氧化，铁仍受保护')
      )
    }
  )
  read(
    'CA14a',
    '工件表面均匀镀层的质量、密度和总覆盖面积已知，求厚度',
    '由质量和密度得零点一立方厘米，除以总面积得零点零零一厘米，也就是十微米',
    (show) => {
      return (
        panel(15, 89, 150, 48, 'slate') +
        panel(15, 58, 150, 31, 'sand') +
        label(88, 78, '均匀镀层', ink, 13) +
        label(88, 119, '工件', ink, 14) +
        dim(179, 58, 179, 89, brick, 4) +
        label(193, 78, 'h', brick, 14) +
        t(91, 32, '覆盖 100 cm²', edge, 14) +
        route(
          [
            ['质量', '0.89 g'],
            ['密度', '8.9 g/cm³'],
            [show ? '体积' : '厚度', show ? '0.1 cm³' : '?', teal],
          ],
          206,
          16,
          148,
          43
        ) +
        proof(show, '把均匀镀层展开成薄片，图中厚度已放大', 'h = 体积 ÷ 面积 = 0.0010 cm = 10 μm')
      )
    }
  )
  read(
    'CA14b',
    '质子交换膜氢氧燃料电池中，负极消耗零点六摩尔氢气，求正极耗氧量',
    '每摩尔氢气给二摩尔电子，每摩尔氧气消耗四摩尔电子，需零点三摩尔氧气',
    (show) => {
      return (
        link('M121 70V23H239V70') +
        res(180, 23, '', 48, 'ochre') +
        rep(
          2,
          (j) => panel(111 + j * 117, 54, 24, 82, 'slate') + label(123 + j * 117, 50, j ? '+' : '−', ink, 16)
        ) +
        strip(174, 55, 12, 81, 'jade') +
        twin(53, 55, 'H', 10) +
        twin(306, 55, 'O', 14, 13) +
        arrow(55, 80, 104, 80, teal) +
        arrow(311, 80, 261, 80, teal) +
        t(53, 111, '0.60 mol', ink, 14) +
        t(305, 111, show ? '0.30 mol' : '? mol', ink, 14) +
        (show
          ? arrow(142, 92, 219, 92, teal) +
            label(182, 81, 'H⁺', teal, 14) +
            arrow(129, 23, 150, 23, brick) +
            label(83, 23, '1.20 mol e⁻', brick, 13) +
            aqua(267, 134, 1.04)
          : label(180, 106, '质子膜', teal, 13)) +
        proof(show, '图中仅标出主要物料，比较两极的电子转移量', '2H₂ + O₂ → 2H₂O，氢气与氧气的用量比为 2∶1')
      )
    }
  )
})()
