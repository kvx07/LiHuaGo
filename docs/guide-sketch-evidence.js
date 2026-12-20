'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    rust,
    rep,
    p,
    l,
    o,
    g,
    f,
    r,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    ball,
    panel,
    split,
  } = islandInk

  const { face, pad } = benchInk
  const { vessel, tube, volumetric, bubbles, sediment, droplet, strip, glass, clear } = inkLab
  const { dropper, thermo } = benchChem
  const { cos, sin } = Math
  const { read, proof, route } = studyInk

  const { twin, aqua, vial, balance, funnel, arrowNote } = guideChem

  read(
    'CB11a',
    '密闭容器中的冰完全熔化，比较熔化前后的微观结构',
    '两侧水分子数相同，每个分子仍由两个氢原子和一个氧原子构成，改变的是排列和运动状态',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 81 + i * 197
          return (
            face(x - 68, 14, 136, 105, 'slate', ice) +
            (!show && i
              ? t(x, 74, '怎样排列？', teal, 14)
              : rep(9, (j) => {
                  const a = x + 39 * ((j % 3) - 1) + (i ? 6 * sin(j) : 0),
                    b = 68 + 28 * (Math.floor(j / 3) - 1) + (i ? 4 * cos(j) : 0)
                  return aqua(a, b, 0.73, i ? j * 89 : (j % 2) * 180)
                })) +
            t(x, 141, i ? '液态水' : '冰', i ? teal : blue)
          )
        }) +
        arrowNote(155, 72, 205, '熔化') +
        proof(show, '红球为氧，灰球为氢，只画容器中的一小部分', '水分子本身不变，排列和运动状态改变')
      )
    }
  )
  read(
    'CB11b',
    '称取无水硫酸钠 14.2 克，求钠离子总数',
    '一个化学式单元对应两个钠离子，钠离子的物质的量是硫酸钠的两倍',
    (show) => {
      return (
        balance(76, 110, '14.2 g') +
        t(76, 137, 'Na₂SO₄', ink, 14) +
        (show
          ? t(245, 25, '0.10 mol Na₂SO₄', edge) +
            rep(2, (j) => panel(165, 45 + j * 49, 59, 38, 'iris') + label(194, 69 + j * 49, 'Na⁺', ink, 14)) +
            panel(235, 45, 96, 87, 'ochre') +
            label(283, 93, 'SO₄²⁻', ink, 16)
          : face(157, 31, 183, 94) + t(249, 62, '无水 Na₂SO₄', ink, 15) + t(249, 96, '142 g/mol', teal, 15)) +
        proof(show, '先求化学式单元的物质的量，再数 Na⁺', 'Na⁺ 数为 (14.2/142) × 2Nₐ = 0.20Nₐ')
      )
    }
  )
  read(
    'CB11c',
    '20 克重水由氘和氧十六组成，按质量数估算中子数',
    '每个氘核 1 个中子、氧十六核 8 个中子，总共 10 个，样品内共有 10 摩尔中子',
    (show) => {
      return (
        pad(10, 8, 147, 136) +
        l(82, 51, 42, 83, edge, 5) +
        l(82, 51, 122, 83, edge, 5) +
        ball(82, 51, 24, 'clay') +
        label(82, 56, '¹⁶O', ink, 16) +
        rep(2, (j) => ball(42 + j * 80, 83, 17, 'azure') + label(42 + j * 80, 88, '²H', ink, 14)) +
        t(82, 131, '²H₂¹⁶O', ink, 15) +
        (show
          ? route(
              [
                ['氘核', '2 − 1 = 1', teal],
                ['氧核', '16 − 8 = 8', brick],
                ['每个分子', '1 × 2 + 8', blue],
              ],
              168,
              15,
              183,
              42
            )
          : balance(259, 107, '20 g', ice, 7) + t(258, 133, '相对质量按质量数计', edge, 13)) +
        proof(show, '上标是质量数，下标表示原子个数', '20 g 对应 1 mol 重水，共有 10 mol 中子')
      )
    }
  )
  read(
    'CB11d',
    '标准状况下各取 5.6 升氧气和臭氧，求混合气体的分子总量',
    '相同温度和压强下，等体积的两种气体分子数相同，各为 0.25 摩尔',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 92 + j * 174
          return (
            face(x - 71, 15, 142, 91, 'slate', ice) +
            rep(6, (k) => {
              const a = x + 43 * ((k % 3) - 1),
                b = 42 + 38 * Math.floor(k / 3)
              return j
                ? g(a, b, ball(0, -5, 6) + ball(-10, 2, 6) + ball(10, 2, 6), k * 63)
                : twin(a, b, 'O', 7, k * 49)
            }) +
            t(x, 135, (j ? 'O₃  ' : 'O₂  ') + (show ? '0.25 mol' : '5.6 L'), j ? brick : teal)
          )
        }) + proof(show, '标准状况下，按理想气体计算分子总量', '分子共 (5.6 + 5.6) ÷ 22.4 = 0.50 mol')
      )
    }
  )
  read(
    'CB11e',
    '同温同压下氢气与氮气的体积比为一比三',
    '体积比等于物质的量比，分别给摩尔质量一份和三份权重',
    (show) => {
      return (
        rep(4, (j) => {
          const x = 57 + j * 82
          return (
            face(x - 35, 16, 70, 82, 'slate', ice) +
            rep(3, (i) =>
              twin(x + 8 * (i % 2 ? -1 : 1), 34 + i * 23, j ? 'N' : 'H', j ? 6.4 : 5.5, 19 + 145 * i)
            ) +
            t(x, 122, show ? (j ? '28' : '2') : j ? 'N₂' : 'H₂', j ? blue : edge) +
            (show ? t(x, 141, 'g/mol', edge, 12.5) : '')
          )
        }) + proof(show, '每个小室的温度、压强和体积都相同', 'M平均 = (2 + 3 × 28) ÷ 4 = 21.5 g/mol')
      )
    }
  )
  read(
    'CB11f',
    '氢氧化钠溶液的质量分数、密度与氢氧化钠的摩尔质量已给出',
    '假设取一升，溶液质量为 1100 克，其中溶质 110 克，对应 2.75 摩尔',
    (show) => {
      return (
        vial(84, 125, 'NaOH', 'water', 96, 110, 'azure') +
        (show
          ? route(
              [
                ['取 1 L', '1100 g 溶液', blue],
                ['取 10%', '110 g NaOH', brick],
                ['除以 M', '2.75 mol', teal],
              ],
              154,
              17,
              196,
              41
            )
          : route(
              [
                ['质量分数', '10%', blue],
                ['密度', '1.10 g/mL'],
                ['摩尔质量', '40 g/mol', teal],
              ],
              153,
              17,
              197,
              41
            )) +
        proof(show, '质量分数是溶质质量占溶液质量的比例', 'c = 110 ÷ 40 ÷ 1 = 2.75 mol/L')
      )
    }
  )
  read(
    'CB11g',
    '三摩尔氢气与一摩尔氧气按化学方程式反应，求生成水的物质的量',
    '一摩尔氧气消耗两摩尔氢气，剩余一摩尔氢气，生成两摩尔水',
    (show) => {
      return (
        pad(8, 6, 344, 143) +
        rep(3, (j) => twin(41, 35 + j * 42, 'H', 9)) +
        twin(121, 55, 'O', 11, 90) +
        label(72, 56, '+', ink, 17) +
        (!show ? t(108, 128, '3H₂ + O₂', edge) : '') +
        (show
          ? rep(2, (j) => aqua(266, 44 + j * 48, 1.23)) +
            t(266, 131, '2H₂O', teal) +
            p('M15 13H151V95H15Z', teal, 1.8, 'none', '4 3') +
            arrowNote(152, 61, 216, '恰好反应') +
            label(71, 143, '剩 1 mol H₂', brick, 13)
          : arrowNote(161, 61, 218, '反应') + t(273, 68, '水？', teal, 17)) +
        proof(show, '每组相连的小球代表 1 mol 分子，灰氢红氧', 'O₂ 先用完，最多生成 2 mol 水')
      )
    }
  )

  read(
    'CB12a',
    '比较同一种反应在不同温度下的速率，观察气体生成情况',
    '只改变温度，其他起始条件相同，比较生成等物质的量气体所需的时间',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 91 + j * 177
          return (
            vessel(x, 111, 96, 84, 0.52, 'water', bubbles(30, 74, 5), false) +
            thermo(x + 17, 94, 80, j ? 0.86 : 0.27) +
            t(x, 136, j ? '高温组' : '低温组', j ? brick : blue, 13) +
            (show ? label(x - 16, 90, '同浓度', edge, 13) + label(x - 18, 48, '等量', teal, 13) : '')
          )
        }) +
        split(180, 18, 118) +
        proof(
          show,
          '比较温度对反应速率的影响，哪些条件要相同？',
          '保持初始组成相同，比较生成等量气体所需时间'
        )
      )
    }
  )
  read(
    'CB12b',
    '无色溶液滴入酚酞后显红色，能否推出溶质一定是碱',
    '碳酸钠是盐，碳酸根水解使水溶液呈碱性，能够使酚酞显红色',
    (show) => {
      return (
        dropper(78, 61, 'water', 22) +
        vessel(76, 124, 88, 60, 0.65, 'pink') +
        t(75, 144, '未知溶液', edge, 13) +
        t(156, 36, '酚酞', brick, 14) +
        (show
          ? dropper(252, 61, 'water', 22) +
            vessel(251, 124, 88, 60, 0.65, 'pink') +
            label(251, 144, 'Na₂CO₃ 溶液', teal, 13) +
            label(158, 98, '都变红', brick, 13)
          : face(189, 39, 150, 78) + t(263, 70, '显碱性', brick) + t(263, 96, '溶质一定是碱？', edge, 13)) +
        proof(show, '找出一个能推翻“一定”的例子', 'Na₂CO₃ 是盐，水解使溶液显碱性')
      )
    }
  )
  read(
    'CB13a',
    '混有泥沙的食盐水，要留下澄清的食盐溶液',
    '用滤纸截留不溶的泥沙，溶于水的氯化钠进入滤液',
    (show) => {
      return (
        vessel(
          72,
          116,
          94,
          79,
          0.65,
          '#e1d5b9',
          sediment(4, 75, 86, 11, '#8c664a') +
            rep(17, (i) => r(12 + 32 * (1 + cos(29 * i)), 33 + 16 * (1 + sin(i * 13)), 3, 2, '#94745c'))
        ) +
        t(72, 139, '食盐水和泥沙', edge, 13) +
        arrowNote(131, 86, 189, show ? '过滤' : '分离') +
        (show
          ? vessel(259, 140, 85, 55, 0.45, 'water') +
            funnel(221, 22, '#8c664a', 1.05) +
            label(306, 52, '滤渣', brick, 13) +
            l(232, 48, 284, 49, brick, 1.3) +
            label(327, 130, '滤液', teal, 13) +
            l(283, 124, 305, 124, teal, 1.3)
          : vessel(269, 116, 94, 79, 0.65, 'water') + t(269, 139, '澄清的食盐水', teal, 13)) +
        proof(show, '先确定要保留的物质在哪一相', '泥沙留在滤纸上，Na⁺、Cl⁻ 随水进入滤液')
      )
    }
  )
  read(
    'CB13b',
    '两种互不相溶的液体静置分层，密度分别为 1.25 和 1.02 克每毫升',
    '有机相密度大于水相密度，位于下层',
    (show) => {
      return (
        g(
          90,
          6,
          p('M-10 17V28Q-58 47 -23 82L-5 101V136H5V101L23 82Q58 47 10 28V17Z', glass, 2, clear) +
            f('M-33 57H33Q32 69 21 81L3 100V112H-3V100L-21 81Q-32 69 -33 57Z', '#c2e7de') +
            f('M-28 42H28Q33 47 33 56H-33Q-33 47 -28 42Z', '#f5e0bb') +
            strip(-14, 5, 28, 15) +
            strip(-14, 111, 28, 10, 'slate') +
            r(-26, 46, 3, 11, white)
        ) +
        rep(2, (j) => {
          const y = 53 + j * 29
          return (
            dash(116, y, 166, y, gray) +
            label(186, y + 5, show ? (j ? '有机相' : '水相') : j ? '下层' : '上层', j ? teal : brick, 13)
          )
        }) +
        t(278, 31, '密度 / (g/mL)', edge, 13) +
        t(279, 66, '有机相 1.25', ink, 13) +
        t(280, 100, '水相 1.02', blue, 13) +
        proof(show, '颜色只用来区分液层，判断目标物所在的有机相', '1.25 ＞ 1.02，有机相在下层')
      )
    }
  )
  read(
    'CB13c',
    '难溶固体洗涤过程中，判断表面是否还有可检出的氯离子',
    '检验最后一次洗涤液，未观察到白色沉淀支持已洗净',
    (show) => {
      return (
        funnel(65, 22, '#e9e1db') +
        droplet(66, 104, 'water', 0.8) +
        t(65, 136, '洗涤固体', edge, 13) +
        arrow(111, 72, 147, 72, gray) +
        rep(3, (j) => {
          const x = 172 + j * 67
          return (
            (j === 2 && show ? chip(x - 28, 9, 56, 137, fog) : '') +
            tube(x, 109, 'water', 86, 34, 0.48) +
            t(x, 135, ['初次', '再次', '最后'][j], j === 2 && show ? teal : edge, 13)
          )
        }) +
        (show ? arrow(341, 69, 319, 69, brick, 2.5) : '') +
        proof(show, '洗涤液要分次收集，选哪一份检验 Cl⁻？', '检验最后一次洗涤液，确认 Cl⁻ 已低于检出限')
      )
    }
  )
  read(
    'CB13d',
    '氯化钾溶液中含有少量碳酸钾，除杂时不能引入其他盐',
    '用适量盐酸，碳酸根与氢离子反应，氯离子原来就有',
    (show) => {
      return (
        vessel(87, 126, 130, 85, 0.8, 'water', show ? bubbles(70, 55, 9) : '') +
        label(64, 93, 'K⁺', teal) +
        label(108, 93, 'Cl⁻', blue) +
        (show
          ? g(85, 37, dropper(0, 0, 'acid', 16), 0, 0.64) +
            label(136, 34, 'HCl', brick) +
            label(136, 70, 'CO₂', blue, 13) +
            t(252, 44, 'CO₃²⁻ + 2H⁺', brick, 16) +
            t(253, 82, '→ CO₂↑ + H₂O', teal, 15) +
            t(253, 121, '留下原有的 Cl⁻', edge, 13)
          : label(85, 116, 'CO₃²⁻', brick, 13) +
            label(88, 30, 'KCl 溶液', edge) +
            t(250, 62, '除去 CO₃²⁻', brick) +
            t(253, 99, '不引入新种类的盐', edge, 13)) +
        proof(show, '既要除去杂质，也要追踪试剂带入的离子', '适量盐酸能除去碳酸根，又不引入新阴离子')
      )
    }
  )

  read(
    'CB14a',
    '盛有无色液体的试剂瓶标签脱落，无法确认内容和危险性',
    '停止使用并报告老师，由实验室负责人员核实和处置',
    (show) => {
      return (
        vial(82, 124, '', 'water', 86, 110) +
        g(
          131,
          123,
          p('M-19 -13H26V15H-24V-7Z', gray, 1.5, ivory) + r(-13, -3, 29, 4, gray) + r(-13, 6, 18, 3, light),
          15
        ) +
        (show
          ? o(82, 79, 52, 'none', brick, 6) +
            l(45, 42, 119, 116, brick, 6) +
            t(258, 42, '停用', brick, 17) +
            t(258, 77, '报告老师', teal) +
            t(258, 112, '交由实验室核实', edge, 13)
          : t(249, 62, '标签已脱落', brick) + t(248, 93, '无色液体，成分未知', edge, 13)) +
        proof(show, '只凭外观无法确定物质的成分和风险', '不试用、不自行鉴定，也不倒回其他试剂瓶')
      )
    }
  )
  read(
    'CB14b',
    '澄清近中性的废液，实验记录显示仍含有银离子',
    '酸碱性和金属离子污染是两个判断条件，按实验室要求收集含银废液',
    (show) => {
      return (
        vessel(66, 118, 88, 84, 0.71, 'water') +
        label(65, 100, 'Ag⁺', edge, 15) +
        t(68, 139, '接近中性', teal, 13) +
        (show
          ? arrowNote(125, 78, 194, '分类') +
            vial(268, 129, '', 'water', 111, 112, 'ochre') +
            tag(269, 94, '含银废液', ink, 14, 84, ivory)
          : face(165, 24, 170, 101) +
            t(250, 49, '实验记录', edge, 13) +
            t(250, 80, '澄清、近中性', teal) +
            t(250, 106, '含有 Ag⁺', brick)) +
        proof(show, '观察到澄清，能否排除重金属污染？', '按实验室规定收集含银废液，不排入下水道')
      )
    }
  )
  read(
    'CB15a',
    '用 250 毫升容量瓶配制每升 0.200 摩尔的氯化钠溶液，计算所需理论质量',
    '溶液体积换成升后先求氯化钠的物质的量，再由摩尔质量换成克',
    (show) => {
      return (
        volumetric(75, 128, 'water', 1.03) +
        label(74, 144, '250 mL', blue, 13) +
        balance(250, 115, show ? '2.925 g' : '？ g') +
        t(249, 30, show ? '0.0500 mol NaCl' : '0.200 mol/L NaCl', teal) +
        t(252, 139, '58.5 g/mol', edge, 13) +
        proof(show, '标线对应最终溶液的体积，计算时用升', '理论质量 = 0.200 × 0.250 × 58.5 = 2.925 g')
      )
    }
  )
  read(
    'CB15b',
    '眼睛位于容量瓶刻度线下方，沿视线看到凹液面最低点与标线重合',
    '仰视看似相切时液面已高于标线，溶质的量固定，实际浓度偏低',
    (show) => {
      return (
        volumetric(43, 132, 'water', 0.92, -7, false) +
        dash(52, 49, 119, 15, light) +
        dash(52, 69, 119, 141, light) +
        r(122, 15, 81, 130, clear) +
        f('M122 43Q162 78 203 43V145H122Z', ice) +
        p('M122 43Q162 78 203 43', teal, 2.2) +
        strip(115, 15, 7, 130) +
        strip(203, 15, 7, 130) +
        l(197, 81, 216, 81, brick, 3) +
        p('M279 119Q301 96 325 119Q301 141 279 119Z', ink, 1.8, ivory) +
        o(293, 119, 7, teal, ink) +
        dash(286, 116, 161, 60, blue, 1.8) +
        label(276, 143, '仰视', blue, 13) +
        (show
          ? dash(122, 81, 202, 81, brick) +
            dim(146, 61, 146, 81, rust) +
            label(273, 44, '液面高于标线', teal, 13) +
            label(166, 109, 'V 偏大', brick, 13)
          : label(251, 72, '刻度线', brick, 13) + t(276, 32, '瓶颈放大', edge, 13)) +
        proof(show, '红色是靠近眼睛一侧的刻度线，虚线为视线', '溶质不变，定容体积偏大，浓度偏低')
      )
    }
  )
  read(
    'CB15c',
    '把每升 2.00 摩尔的原液稀释到 100 毫升，目标浓度每升 0.300 摩尔',
    '稀释前后溶质的物质的量相等，需要量取原液 15.0 毫升',
    (show) => {
      return (
        vessel(74, 115, 83, 79, 0.71, 'water') +
        volumetric(286, 116, 'water', 0.9) +
        t(74, 23, show ? '移取 15.0 mL' : '量取多少？', teal, 14) +
        label(73, 93, '原液', edge, 13) +
        t(74, 139, '2.00 mol/L', edge, 13) +
        t(285, 139, '0.300 mol/L', blue, 13) +
        label(286, 92, '100 mL', blue, 13) +
        arrowNote(124, 74, 240, '稀释') +
        (show ? label(184, 98, '0.0300 mol', teal, 14) : '') +
        proof(show, '100 mL 是稀释后溶液的总体积', 'c₁V₁ = c₂V₂，V₁ = 0.300 × 100/2.00 = 15.0 mL')
      )
    }
  )
})()
