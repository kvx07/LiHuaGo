'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    teal,
    mint,
    fog,
    ice,
    blue,
    brick,
    warm,
    honey,
    plum,
    lilac,
    rep,
    p,
    l,
    o,
    g,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    brace,
    grid,
    axis,
    curve,
    ball,
  } = islandInk

  const { face, clamp } = benchInk
  const { vessel, sediment, droplet, strip, salt } = inkLab
  const { rack } = benchChem
  const { cos, sin, min } = Math
  const { read, proof } = studyInk

  const { node, twin, balance, fraction, sign } = guideChem
  const { species } = inkBonds

  const { part } = guideOrganic

  read(
    'CX11a',
    '一克样品中只有氯化钠含氯，生成干燥的氯化银一点四三五克',
    '氯元素守恒，氯化银和氯化钠的物质的量相等。由氯化银反算出氯化钠的质量',
    (show) => {
      return (
        balance(83, 106, '1.000 g', '#c6d3c6', 12) +
        balance(278, 106, '1.435 g', '#d7e0e1', 20) +
        sign(146, 68, 214, '沉淀') +
        tag(84, 26, '原样品', edge) +
        tag(277, 26, '干燥 AgCl', edge) +
        rep(2, (j) =>
          t(
            83 + j * 195,
            138,
            show ? (j ? '0.0100 mol' : 'NaCl  0.585 g') : j ? '143.5 g/mol' : '仅 NaCl 含氯',
            teal,
            14
          )
        ) +
        proof(show, '守恒的是氯的物质的量，两次称量的对象不同', '氯化钠质量分数为 0.585 ÷ 1.000 = 58.5%')
      )
    }
  )
  const bar = (x, y, w, c, msg) => chip(x, y, w, 32, c) + t(x + w / 2, y + 21, msg, ink, 14)
  read(
    'CX11b',
    '一百八十克饱和溶液在降温中没有损失水，溶解度由八十降至三十',
    '以一百克水为基准，降温后溶液只能保留三十克溶质，剩余五十克以无水盐形式析出',
    (show) => {
      return (
        t(179, 21, '溶解度按每 100 g 水计算', edge, 14) +
        bar(45, 34, 150, ice, '水 100 g') +
        bar(195, 34, 120, warm, '盐 80 g') +
        arrow(120, 71, 120, 101, teal, 2) +
        label(164, 91, '降温', teal, 13) +
        bar(45, 109, 150, ice, '水 100 g') +
        (show
          ? bar(195, 109, 45, warm, '30 g') +
            bar(240, 109, 75, fog, '50 g') +
            label(218, 89, '溶解', edge, 13) +
            label(279, 89, '析出', teal, 13)
          : bar(195, 109, 120, ivory, '溶解量与析出量？')) +
        proof(show, '原液与水的质量不同，原液共 180 g', '水的质量不变，析出的无水晶体为 80 − 30 = 50 g')
      )
    }
  )
  read(
    'CX11c',
    '原溶液一百克含三十克无水盐，析出含盐百分之六十的晶体，母液含盐百分之二十',
    '晶体既带走无水盐又带走水，设晶体质量为 x 克，分别计算母液中盐和母液总质量',
    (show) => {
      return (
        vessel(72, 121, 100, 104, 0.74, 'water', sediment(3, 100, 94, 27, '#53afcf')) +
        label(72, 63, '母液 20%', edge, 14) +
        label(72, 111, '晶体 60%', ink, 14) +
        t(71, 142, show ? '晶体 x g' : '晶体质量？', teal, 14) +
        t(244, 29, '原溶液 100 g', edge, 15) +
        (show
          ? fraction(214, 87, '30 − 0.60x', '100 − x', 108, ink) + t(304, 91, '= 0.20', teal, 14)
          : part(243, 72, '无水盐 30 g', brick, warm, 147) + part(243, 117, '水 70 g', blue, ice, 147)) +
        proof(show, '晶体带走了哪些成分？图中体积不作比较', '解得 x = 25，晶体中有 15 g 无水盐和 10 g 水')
      )
    }
  )
  read(
    'CX11d',
    '从底端读出起始线一点零厘米、斑点中心四厘米、溶剂前沿七厘米',
    '以起始线为共同零点，斑点移动三厘米，前沿移动六厘米，两者比值为零点五',
    (show) => {
      const Y = (n) => 142 - 18 * n
      return (
        face(51, 6, 86, 137, 'sand', ivory) +
        rep(8, (j) => l(38, Y(j), 50, Y(j), gray, 1.25) + t(26, Y(j) + 4, '' + j, gray, 13)) +
        l(54, Y(1), 134, Y(1), ink, 1.7) +
        dash(54, Y(7), 134, Y(7), blue, 2.3) +
        o(91, Y(4), 10, lilac, plum, 1.4) +
        dot(91, Y(4), 3, plum) +
        rep(3, (k) => {
          const y = Y(1 + k * 3)
          return (
            dash(k === 1 ? 96 : 135, y, 246, y, gray) +
            label(293, y + 5, ['起始线', '斑点中心', '溶剂前沿'][k], edge, 13)
          )
        }) +
        (show
          ? dim(161, Y(4), 161, Y(1), plum) +
            dim(219, Y(7), 219, Y(1), blue) +
            label(161, 106, '3 cm', plum, 13) +
            label(219, 47, '6 cm', blue, 13)
          : t(187, 63, '单位 cm', edge, 13)) +
        proof(show, '刻度从底端量起，移动距离应从哪条线量起？', '两段都从起始线量起，比移值为 3 ÷ 6 = 0.50')
      )
    }
  )
  read(
    'CX11e',
    '吸收管总增重零点九六克，空白条件下也能增重零点零八克',
    '扣除水等造成的相同增重，二氧化碳的质量为零点八八克，再除以摩尔质量',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + 69 * j
          return (
            t(55, y + 5, j ? '空白对照' : '样品组', edge, 14) +
            face(103, y - 17, j ? 19 : 228, 33, 'slate', j ? warm : ice) +
            (show && !j ? r(105, y - 15, 17, 29, honey) : '') +
            label(j ? 176 : 260, y + 5, j ? '0.08 g' : '0.96 g', ink, 14)
          )
        }) +
        (show ? dash(122, 22, 122, 134, brick, 1.5) + brace(126, 77, 329, '0.88 g', teal, 21) : '') +
        proof(
          show,
          '两组条件相同，如何扣除水等造成的增重？',
          'CO₂ 的质量为 0.88 g，除以 44 g/mol 得 0.020 mol'
        )
      )
    }
  )
  read(
    'CX12a',
    '一晶胞中有两个化学式单元。已知密度和体积，按每摩尔化学式单元六十克反推阿伏加德罗常数',
    '用密度乘体积求单胞质量。两摩尔化学式单元的总质量除以一个晶胞的质量',
    (show) => {
      const box = inkCrystal.layout(20, 119, 82)
      return (
        box.rack +
        part(67, 80, '2 个单元', teal, ivory, 76, 13) +
        t(82, 142, 'V = 1.0 × 10⁻²² cm³', edge, 13) +
        (show
          ? t(248, 30, '单胞质量 = ρV', edge, 15) +
            fraction(242, 93, '2 × 60 g/mol', '2.0 × 10⁻²² g', 147, teal)
          : part(247, 52, 'ρ = 2.0 g/cm³', blue, ice, 160, 16) +
            part(247, 103, 'M = 60 g/mol', edge, ivory, 160, 16)) +
        proof(show, '示意每胞所含单元总数，不推定晶胞的真实形状', '每摩尔约有 6.0 × 10²³ 个化学式单元')
      )
    }
  )
  read(
    'CX12b',
    '金属离子 M 与配体 L 按一比一配位，混合后两者起始浓度相同',
    '平衡时两种游离粒子的浓度均为零点零一零摩尔每升，分母是两项游离浓度的乘积',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 91 + j * 178
          return (
            face(x - 78, 12, 156, 100, 'slate', ice) +
            (j && !show
              ? t(x, 45, '游离 M 和 L？', edge, 14)
              : rep(j ? 2 : 4, (k) =>
                  rep(2, (m) => node(x - 57 + k * 36, 37 + m * 46, m ? 'L' : 'M', 13, m ? 'jade' : 'azure'))
                )) +
            (j
              ? rep(2, (k) => {
                  const u = x + (show ? 18 : -52) + k * (show ? 36 : 73)
                  return (
                    l(u, show ? 44 : 74, u + (show ? 0 : 28), show ? 81 : 74, ink, 2) +
                    node(u, show ? 44 : 74, 'M', 12, 'azure') +
                    node(u + (show ? 0 : 28), show ? 81 : 74, 'L', 12, 'jade')
                  )
                })
              : '') +
            t(x, 138, j ? '平衡 ML 0.010' : '起始各 0.020', edge, 14)
          )
        }) + proof(show, '浓度单位为 mol/L，按 M + L ⇌ ML 计数', 'K = 0.010 ÷ (0.010 × 0.010) = 100')
      )
    }
  )
  read(
    'CX12c',
    '两支铜电极分别插入不同浓度的铜盐溶液，用盐桥连通，判断初始放电时铜沉积的位置',
    '稀侧铜失电子进入溶液，浓侧铜离子得电子沉积，电流使两侧浓度差减小',
    (show) => {
      return (
        rep(2, (k) => {
          const x = k ? 303 : 57
          return (
            vessel(k ? 273 : 87, 122, 117, 69, 0.7, k ? 'cu' : 'water', '', false) +
            strip(x - 13, 37, 26, 72, 'clay') +
            clamp(x, 32, 0.92) +
            label(x, 59, 'Cu', ink, 14) +
            label(k ? 270 : 87, 144, (k ? '1.0' : '0.010') + ' mol/L', edge, 14) +
            (show
              ? label(k ? 283 : 77, 98, k ? '析出 Cu' : 'Cu 溶出', k ? teal : brick, 13)
              : label(k ? 279 : 80, 101, 'Cu²⁺', blue, 14))
          )
        }) +
        p('M57 30V19H303V30', ink, 2.4) +
        o(180, 19, 14, ivory, ink, 2) +
        t(180, 24, 'A', ink, 14) +
        salt(119, 99, 241, 46) +
        t(180, 92, '盐桥', edge, 13) +
        (show
          ? rep(
              2,
              (k) =>
                arrow(84 + k * 124, 19, 143 + k * 124, 19, brick, 2.5) +
                label(115 + k * 124, 39, 'e⁻', brick, 13)
            )
          : '') +
        proof(show, '两极材料相同，图中浓度均为 Cu²⁺ 浓度', '浓侧 Cu²⁺ 得电子析出 Cu，铜片质量增加')
      )
    }
  )

  read(
    'CX13a',
    '一百六十八千克碳酸氢钠完全分解，产物有纯碱和两种挥发性产物',
    '按钠元素守恒，两摩尔碳酸氢钠对应一摩尔碳酸钠，得到一百零六千克纯碱',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 40 + 72 * j
          return (
            chip(12, y - 27, 124, 54, ice) +
            node(37, y, 'Na⁺', 16, 'azure') +
            species(91, y, 'HCO₃⁻', edge, 15) +
            arrow(145, y, 196, 76, teal, 1.9)
          )
        }) +
        tag(75, 81, '共 168 kg', blue, 14, 93) +
        (show
          ? chip(211, 32, 126, 71, fog) +
            rep(2, (j) => node(235, 51 + 32 * j, 'Na⁺', 15, 'azure')) +
            species(295, 68, 'CO₃²⁻', ink, 16) +
            t(276, 134, '1 kmol · 106 kg', teal, 15)
          : t(275, 66, 'Na₂CO₃', ink, 18) + t(275, 100, '? kg', teal, 16)) +
        proof(show, '只追踪钠元素，省略 CO₂ 和水', '两份 NaHCO₃ 对应一份 Na₂CO₃，理论产量 106 kg')
      )
    }
  )
  read(
    'CX13b',
    '每小时进入两千克杂质，经过循环和排出两个支路，稳态下只靠排出液带走杂质',
    '把循环管路算在系统内部，每小时流出的杂质质量等于每小时进入的杂质质量',
    (show) => {
      return (
        (show ? p('M130 13H273V143H130Z', teal, 1.8, fog, '5 4') : '') +
        face(161, 30, 74, 70, 'slate', ice) +
        rep(9, (k) => ball(177 + (k % 3) * 21, 46 + Math.floor(k / 3) * 16, 5, k % 3 ? 'slate' : 'sand')) +
        arrow(21, 73, 161, 73, blue, 2.3) +
        t(65, 34, '杂质流入', edge, 14) +
        t(65, 56, '2 kg/h', blue, 14) +
        arrow(234, 73, 347, 73, brick, 2.3) +
        t(307, 37, '排出液', edge, 14) +
        t(309, 57, '含杂质 5%', brick, 13) +
        p('M258 73V127H143V73', edge, 2) +
        dot(258, 73, 3, ink) +
        arrow(165, 127, 145, 127, edge) +
        label(206, 132, '循环', edge, 13) +
        t(314, 103, show ? '40 kg/h' : 'F', brick, 15) +
        proof(show, '稳态下，哪些杂质真正离开了整个系统？', '循环液留在框内，杂质流量满足 0.05F = 2')
      )
    }
  )
  read(
    'CX13c',
    '尼龙六六由己二胺和己二酸缩聚而来，找出一个链节所含的碳',
    '六个亚甲基来自己二胺，四个亚甲基和两个羰基碳来自己二酸，合计十二个碳',
    (show) => {
      return (
        rep(2, (k) => {
          const y = 40 + 70 * k
          return (
            chip(11, y - 30, 338, 61, k ? ice : ivory) +
            t(55, y + 5, k ? '己二酸' : '己二胺', edge, 14) +
            (!show
              ? t(218, y + 6, k ? 'HOOC—(CH₂)₄—COOH' : 'H₂N—(CH₂)₆—NH₂', ink, 16)
              : rep(6, (j) => node(112 + 34 * j, y, 'C', 13, k && (!j || j === 5) ? 'clay' : 'slate')) +
                t(315, y + 6, '6 C', teal, 14))
          )
        }) +
        proof(
          show,
          '一个理想重复单元各取一份，失水会带走碳吗？',
          '不能漏数己二酸的两个羰基碳，合计 6 + 6 = 12'
        )
      )
    }
  )
  read(
    'CX14a',
    '水样稀释五倍，测得吸光度零点三四。校准直线纵截距不为零',
    '先在校准直线上找到稀释液对应的浓度，再乘五还原为原样浓度',
    (show) => {
      const X = (a) => 48 + 15 * a,
        Y = (b) => 133 - 235 * b
      return (
        grid(48, Y(0.4), 150, 94, 15, 23.5) +
        axis(48, 133, 215, 13, 'c', 'A') +
        l(48, Y(0.02), 198, Y(0.42), blue, 2.5) +
        rep(3, (j) => t(X(j * 5), 149, String(j * 5), edge, 13)) +
        t(23, Y(0.34) + 4, '0.34', brick, 13) +
        dash(48, Y(0.34), X(8), Y(0.34), brick, 1.9) +
        dot(X(8), Y(0.34), 4, brick) +
        t(275, 26, 'A = 0.040c + 0.020', edge, 13) +
        (show
          ? dash(X(8), Y(0.34), X(8), 133, brick, 2) +
            label(X(8), 148, '8', brick, 14) +
            t(286, 65, '稀释液 8', blue, 14) +
            t(286, 102, '原样 40', teal, 14)
          : t(289, 77, '稀释 5 倍', teal, 14)) +
        t(284, 137, 'c 用 mg/L', edge, 13) +
        proof(show, '先读出被测液浓度，再还原稀释前的浓度', '先扣截距再除斜率，原样浓度为 8 × 5 = 40 mg/L')
      )
    }
  )
  read(
    'CX14b',
    '共加入十毫摩尔盐酸，剩余部分用十五毫升零点二摩尔每升的氢氧化钠恰好中和',
    '剩余盐酸为三毫摩尔，总量减去剩余量，样品消耗七毫摩尔盐酸',
    (show) => {
      return (
        brace(30, 36, 330, '起始 HCl  10.0 mmol', edge, -13) +
        (show
          ? bar(30, 45, 210, ice, '样品消耗 7.00 mmol') + bar(240, 45, 90, warm, '剩 3.00')
          : bar(30, 45, 300, ice, '样品消耗 + 剩余')) +
        t(119, 114, 'NaOH  0.200 mol/L', edge, 15) +
        t(119, 138, '用量 15.0 mL', edge, 14) +
        arrow(203, 116, 260, 116, teal, 2) +
        t(302, 122, '余酸', teal, 15) +
        (show ? arrow(300, 104, 300, 82, brick, 2) : '') +
        proof(show, '滴定读数对应哪一段酸？', '余酸 15.0 × 0.200 = 3.00 mmol，从总量中扣除')
      )
    }
  )
  read(
    'CX14c',
    '进水一百升，得到透过液六十升，分别给出两侧溶质浓度',
    '浓度从五十降至五，降低百分之九十。透过体积占进水体积的百分之六十',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 77 + k * 206
          return (
            face(x - 64, 19, 128, 114, 'slate', ice) +
            t(x, 42, k ? '透过液' : '进水', edge, 15) +
            part(x, 71, k ? '5 mg/L' : '50 mg/L', show ? teal : edge, ivory, 99, 15) +
            part(x, 108, k ? '60 L' : '100 L', show ? blue : edge, ivory, 99, 15)
          )
        }) +
        (show
          ? sign(148, 71, 210, '降 90%') +
            arrow(148, 108, 210, 108, blue, 2) +
            t(178, 131, '占 60%', blue, 13)
          : strip(172, 26, 16, 101, 'slate') +
            arrow(146, 76, 213, 76, teal, 2.8) +
            label(181, 149, '膜', edge, 13)) +
        proof(show, '截留率看浓度，水回收率看体积', '截留率为 1 − 5/50，水回收率为 60/100')
      )
    }
  )
  read(
    'CX21a',
    '食品标签标注每一百克含钠二百三十毫克，实际取样五十克',
    '先按取样量折算钠质量，再乘以氯化钠与钠的摩尔质量之比，得到对应的食盐质量',
    (show) => {
      return (
        face(21, 10, 158, 130, 'slate', ivory) +
        t(100, 36, '营养成分表', ink, 16) +
        l(33, 48, 167, 48, edge, 2.8) +
        t(100, 72, '每 100 g', edge, 15) +
        l(33, 84, 167, 84, gray, 1.3) +
        t(100, 116, '钠    230 mg', blue, 16) +
        sign(192, 81, 239, '取一半') +
        t(292, 38, '取 50 g', ink, 15) +
        t(291, 81, show ? '钠 115 mg' : '钠 ? mg', blue, 15) +
        t(286, 121, show ? '盐约 293 mg' : '盐 ? mg', teal, 14) +
        proof(show, '假定钠均来自 NaCl，标签中给的是钠质量', '食盐质量约为 115 × 58.5 ÷ 23 ≈ 293 mg')
      )
    }
  )
  read(
    'CX21b',
    '拌水后的水泥试样保持潮湿，仍能逐渐硬化',
    '保湿条件下，水泥可与水反应形成水化产物，逐渐填充孔隙并联结颗粒',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 81 + k * 198
          return (
            face(x - 64, 46, 128, 71, 'slate', ice) +
            rep(5, (j) => droplet(x - 48 + j * 24, 23, 'water', 0.7)) +
            (k && show ? rep(10, (j) => p(`M${x - 52 + 11 * j} 106l5 -22l-4 -17l7 -11`, teal, 4)) : '') +
            rep(15, (j) =>
              ball(x - 44 + 22 * (j % 5) + 4 * cos(j), 63 + 19 * Math.floor(j / 5), 7 + (j % 3), 'slate')
            ) +
            t(x, 141, k ? '保持潮湿，仍硬化' : '拌水后', edge, 14)
          )
        }) +
        arrow(154, 85, 205, 85, teal, 2.3) +
        proof(show, '潮湿环境中水泥仍会硬化，怎样解释这个现象？', '水参与水化反应，水化产物将颗粒联结起来')
      )
    }
  )
  read(
    'CX21c',
    '同一间五十立方米的测试室，测量到挥发物浓度从零点一二降至零点零四毫克每立方米',
    '按两次浓度差乘体积，室内空气中该物质的净减少量为四毫克',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 80 + k * 200
          return (
            face(x - 68, 34, 136, 81, 'slate', ice) +
            rep(k ? 5 : 15, (j) =>
              ball(
                x - 47 + 23 * (j % 5),
                k ? 72 + 20 * sin(j * 3.8) : 51 + 23 * Math.floor(j / 5),
                4.9,
                'iris'
              )
            ) +
            t(x, 22, k ? '0.04 mg/m³' : '0.12 mg/m³', plum, 15) +
            t(x, 141, show ? (k ? '2.0 mg' : '6.0 mg') : '50 m³', edge, 14)
          )
        }) +
        arrow(155, 76, 205, 76, teal, 2.2) +
        proof(show, '两次测量均匀混合，紫点数代表相对含量', '空气中净少了 4.0 mg，不能据此确定总释放量')
      )
    }
  )

  read(
    'CX22a',
    '液态空气中含氮分子和氧分子，依据挥发性不同加以分离',
    '氮气的沸点更低，较易进入气相。反复汽化和冷凝可富集不同组分',
    (show) => {
      return (
        vessel(
          63,
          131,
          96,
          109,
          0.73,
          'water',
          rep(8, (j) => twin(22 + (j % 2) * 49, 45 + 16 * (j >> 1), j % 3 ? 'N' : 'O', 7, 20)),
          false
        ) +
        label(63, 46, '液态空气', edge, 14) +
        arrow(122, 77, 182, 77, teal, 1.9) +
        face(177, 14, 51, 121, 'slate', ice) +
        (show
          ? rep(5, (j) => strip(179 + (j % 2) * 10, 34 + 19 * j, 36, 4, 'slate'))
          : label(202, 81, '?', edge, 20)) +
        rep(2, (j) => {
          const y = 34 + j * 81
          return (
            arrow(228, y, 262, y, edge, 1.8) +
            (show
              ? twin(287, y, j ? 'O' : 'N', 9) + t(326, y + 5, j ? 'O₂' : 'N₂', ink, 16)
              : t(298, y + 5, '?', edge, 16))
          )
        }) +
        proof(
          show,
          '两种分子的沸点不同，分离后分子组成变了吗？',
          '氮气沸点较低，塔顶富氮，塔底富氧，属于分馏'
        )
      )
    }
  )
  read(
    'CX22b',
    '废料含铜百分之二十四，回收其中百分之九十的铜，产品纯度为百分之九十六',
    '先算原料含铜一百二十千克，再算出回收铜一百零八千克，占产品质量的百分之九十六',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 74 + j * 212
          return (
            t(x, 22, j ? '回收产品' : '废料 500 kg', edge, 14) +
            face(x - 50, 36, 100, 68, 'slate', ivory) +
            rep(25, (k) =>
              ball(
                x - 36 + 18 * (k % 5),
                47 + 11 * Math.floor(k / 5),
                5.2,
                k < (j ? 24 : 6) ? 'clay' : 'slate'
              )
            ) +
            t(x, 132, show ? (j ? '铜 108 kg' : '铜 120 kg') : j ? '含铜 96%' : '含铜 24%', brick, 14)
          )
        }) +
        sign(136, 72, 224, '回收 90%', '按铜计') +
        proof(
          show,
          '橙色份额表示铜的质量分数，两框的总质量不同',
          '回收铜质量除以产品纯度，108 ÷ 0.96 = 112.5 kg'
        )
      )
    }
  )
  read(
    'CX23a',
    '两支水流的流量和浓度都不同，求无反应时混合水样的浓度',
    '一秒内共流入四升水，溶质共十六毫克。总质量除以总体积求合流浓度',
    (show) => {
      return (
        rep(2, (k) => {
          const y = 44 + 72 * k
          return (
            chip(10, y - 27, 147, 54, k ? ice : fog) +
            t(83, y - 5, k ? '3 L/s' : '1 L/s', edge, 15) +
            t(83, y + 18, show ? (k ? '6 mg/s' : '10 mg/s') : k ? '2 mg/L' : '10 mg/L', teal, 15) +
            p(`M157 ${y}h39v${k ? -36 : 36}`, k ? blue : teal, k ? 9 : 3)
          )
        }) +
        arrow(194, 80, 249, 80, edge, 6, 12) +
        (show ? fraction(300, 80, '16 mg/s', '4 L/s', 85, teal) : label(298, 85, '? mg/L', blue, 16)) +
        proof(show, '按相同时间计算，粗管流量为细管的 3 倍', '按流量加权，(10 × 1 + 2 × 3) ÷ 4 = 4 mg/L')
      )
    }
  )
  read(
    'CX23b',
    '一次性方案每次排放十二克，另一方案制造排放八十克，每次清洗排放两克',
    '比较相同次数的总排放，两条直线在使用八次时相交。第九次重复方案才更低',
    (show) => {
      if (!show)
        return (
          rep(2, (k) => {
            const y = 40 + 73 * k
            return (
              chip(15, y - 30, 330, 61, k ? ice : ivory) +
              t(68, y + 5, k ? '重复使用' : '一次性', edge, 15) +
              t(219, y + 5, k ? '制造 80 g，每次洗涤 2 g' : '每次 12 g', k ? blue : brick, 14)
            )
          }) + proof(false, '比较同样使用 n 次产生的总排放量', '')
        )
      const X = (n) => 47 + 14 * n,
        Y = (m) => 129 - 0.67 * m
      return (
        axis(47, 129, 228, 10, 'n', 'g') +
        l(X(0), Y(0), X(12), Y(144), brick, 2.4) +
        l(X(0), Y(80), X(12), Y(104), blue, 2.4) +
        t(26, Y(80) + 4, '80', blue, 13) +
        dash(X(8), Y(96), X(8), 129, edge) +
        dot(X(8), Y(96), 4, ink) +
        t(X(8), 146, '8', ink, 13) +
        label(293, 30, '总排放量', edge, 14) +
        t(293, 64, '12n', brick, 16) +
        t(293, 98, '80 + 2n', blue, 16) +
        proof(true, '', '80 + 2n ＜ 12n，使用 8 次时相等，至少用 9 次')
      )
    }
  )
  read(
    'CX31a',
    '相同条件下两种催化剂单位时间的产物量和活性位点数都不同',
    '各用每分钟生成量除以活性位的量，甲为六，乙为五，按位点比较甲更快',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 90 + k * 180,
            n = 2 + k,
            m = k ? 5 : 6
          return (
            face(x - 79, 10, 158, 133, 'slate', ivory) +
            t(x, 30, k ? '乙 · 3 mmol 位点' : '甲 · 2 mmol 位点', edge, 14) +
            rep(n, (j) => {
              const u = x + (j - (n - 1) / 2) * 43
              return (
                ball(u, 100, 10, 'clay') +
                (show
                  ? rep(m, (i) => ball(u + ((i % 2) - 0.5) * 13, 51 + 14 * Math.floor(i / 2), 5.5, 'jade'))
                  : '')
              )
            }) +
            (!show ? t(x, 65, (k ? '15' : '12') + ' mmol/min', teal, 15) : '') +
            t(x, 134, show ? (k ? '5 min⁻¹' : '6 min⁻¹') : '每分钟生成量', edge, 14)
          )
        }) +
        proof(show, '条件相同，两种催化剂投入的活性位总量不同', '按每摩尔位点比较，12 ÷ 2 ＞ 15 ÷ 3，甲更快')
      )
    }
  )
  read(
    'CX31b',
    '空白平均信号零点零二零，标准差零点零零三。题定阈值为均值加三倍标准差',
    '从空白均值开始，向右移动三个相同的标准差，得到零点零二九',
    (show) => {
      const X = (n) => 125 + 56 * n
      return (
        face(16, 10, 328, 136, 'slate', ivory) +
        arrow(28, 101, 336, 101, ink, 1.8) +
        curve((z) => [X(z), 101 - 65 * Math.exp((-z * z) / 2)], -1.7, 3.5, blue, 2.3) +
        dash(125, 30, 125, 102, blue) +
        t(125, 126, '0.020', blue, 14) +
        rep(show ? 3 : 1, (j) => dim(X(j), 66, X(j + 1), 66, teal)) +
        label(X(show ? 1.5 : 0.5), 57, show ? '3 × 0.003' : '0.003', teal, 14) +
        (show ? l(X(3), 36, X(3), 101, brick, 2.3) + t(X(3), 126, '0.029', brick, 14) : '') +
        proof(
          show,
          '曲线只示意空白波动，一个刻度间距为标准差',
          '从均值出发，阈值为 0.020 + 3 × 0.003 = 0.029'
        )
      )
    }
  )
  read(
    'CX32a',
    '半升溶液在接触两克材料后浓度从六十降到十二毫克每升，体积不变',
    '溶液中少了二十四毫克溶质，全部由材料吸附。平分到每克是十二毫克',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 78 + 206 * j
          return (
            vessel(x, 119, 111, 87, 0.75, 'water', '', false) +
            rep(j ? 3 : 15, (i) =>
              ball(
                x + (j ? (i - 1) * 30 : -39 + 20 * (i % 5)),
                j ? 72 + 9 * sin(i * 4) : 66 + 16 * Math.floor(i / 5),
                4.6,
                'iris'
              )
            ) +
            (j
              ? strip(x - 51, 94, 102, 21, 'slate') +
                rep(12, (i) => ball(x - 42 + (i % 6) * 17, 99 + Math.floor(i / 6) * 10, 4.3, 'iris'))
              : '') +
            t(x, 23, j ? '12 mg/L' : '60 mg/L', plum, 15) +
            t(x, 141, show ? (j ? '溶液剩 6 mg' : '溶质 30 mg') : '0.50 L', edge, 14)
          )
        }) +
        sign(146, 78, 212, '吸附', '2.0 g') +
        proof(show, '假设体积不变，溶质只因吸附而减少', '材料吸附了 24 mg，单位质量吸附量为 12 mg/g')
      )
    }
  )
  read(
    'CX32b',
    '把每克电极材料的容量与平均电压相乘，估算每千克材料储存的能量',
    '容量换算到每千克时与毫安时换成安时的倍数相消，再乘平均电压',
    (show) => {
      return (
        face(29, 41, 94, 65, 'slate', '#143943') +
        strip(59, 29, 34, 12, 'slate') +
        rep(4, (j) => r(40 + j * 19, 54, 14, 39, j % 2 ? mint : honey)) +
        t(76, 137, '平均 3.2 V', edge, 14) +
        part(242, 39, '150 mA·h/g', blue, ice, 157, 16) +
        arrow(242, 60, 242, 88, edge, 2.2) +
        part(242, 116, show ? '150 A·h/kg' : '? A·h/kg', teal, fog, 157, 16) +
        proof(show, '分母只计这种电极材料的质量', '3.2 V × 150 A·h/kg = 480 W·h/kg')
      )
    }
  )
  read(
    'CX33a',
    '恒温气液反应的速率起初随搅拌加快而上升，随后趋于平台',
    '低速区改善气液传质可使速率提高，高速区继续增强搅拌对速率的影响很小',
    (show) => {
      return (
        (show ? r(49, 23, 104, 97, ice) + r(222, 23, 99, 97, fog) : '') +
        arrow(48, 120, 330, 120, ink, 1.8) +
        arrow(48, 120, 48, 20, ink, 1.8) +
        t(27, 18, '速率', edge, 13) +
        curve((x) => [50 + x, 31 + 82 * Math.exp(-x / 54)], 0, 269, teal, 2.8) +
        t(272, 142, '搅拌速度', edge, 14) +
        (show
          ? label(107, 106, '变化明显', blue, 14) + label(264, 68, '接近平台', teal, 14)
          : t(207, 89, '恒温 · 趋势示意', edge, 13)) +
        proof(
          show,
          '只改变搅拌速度，哪些区段对搅拌最敏感？',
          '低速区可能受传质限制，仅凭曲线难以判定唯一原因'
        )
      )
    }
  )
  read(
    'CX33b',
    '同样的饱和溶液分别快冷和慢冷，到达相同终温，充分平衡且无溶剂损失',
    '终温相同，溶剂量相同，平衡时溶解量相等。析出总质量相等，颗粒大小可以不同',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 89 + 182 * k
          return (
            vessel(x, 115, 112, 84, 0.78, 'water', '', false) +
            (show
              ? rep(k ? 1 : 8, (i) => {
                  const s = k ? 25 : 12.5
                  const x0 = k ? x - 17 : x - 40 + (i % 4) * 21
                  const y0 = k ? 109 : 110 - 18 * Math.floor(i / 4)
                  return islandInk.g(
                    x0,
                    y0,
                    islandInk.crisp(
                      islandInk.f('M0 0V-20H20V0Z', '#569fbe') +
                        islandInk.f('M0 -20l7 -5h20l-7 5Z', '#a3e4ee') +
                        islandInk.f('M20 0l7 -5v-20l-7 5Z', '#30648a') +
                        r(3, -18, 4, 12, ice) +
                        r(7, -18, 8, 3, '#91d4e8')
                    ),
                    0,
                    s / 20
                  )
                })
              : label(x, 88, '同样的溶液', edge, 13)) +
            t(x, 21, k ? '慢冷' : '快冷', edge, 14) +
            t(x, 142, show ? '平衡析出质量相同' : '相同终温', teal, 14)
          )
        }) + proof(show, '两份都达到相同相平衡，只析出无水晶体', '总量相同，晶粒大小可能不同。图示一种可能')
      )
    }
  )
})()
