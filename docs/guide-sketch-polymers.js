'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    pal,
    rep,
    p,
    l,
    o,
    g,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    brace,
    curve,
    xy,
    ball,
  } = islandInk

  const { face } = benchInk
  const { vessel, tube } = inkLab

  const { cos, sin } = Math
  const { read, proof } = studyInk

  const { twin, aqua, sign } = guideChem
  const { polygon, skeleton, bond, species } = inkBonds

  const { links, part, strand } = guideOrganic

  const unit = (x, y, w, h) =>
    p(`M${x + 8} ${y}h-8v${h}h8M${x + w - 8} ${y}h8v${h}h-8`, edge, 1.6) +
    t(x + w + 10, y + h + 5, 'n', edge, 13)
  read(
    'CO31a',
    '某加聚物链节的主链含两个碳，第二个碳连着一个甲基，反推烯烃单体',
    '保留甲基，主链的两个碳间恢复双键，可写出丙烯',
    (show) => {
      return (
        unit(31, 22, 116, 111) +
        links(64, 53, ['CH₂', 'CH'], 58, [ink, ink], [], 16) +
        l(17, 53, 44, 53, edge, 1.9) +
        l(138, 53, 162, 53, edge, 1.9) +
        bond(122, 67, 122, 90) +
        species(122, 104, 'CH₃', show ? brick : ink, 16) +
        sign(175, 70, 216, '逆推') +
        (show
          ? links(253, 53, ['H₂C', 'CH'], 59, [teal, teal], [2], 16) +
            l(312, 67, 312, 90, edge, 1.9) +
            species(312, 104, 'CH₃', brick, 16)
          : t(281, 81, '烯烃单体？', teal, 14)) +
        proof(show, '从左侧延伸键沿主链走到右侧，经过几个碳？', '甲基保留，主链两碳间恢复双键，得到丙烯')
      )
    }
  )
  read(
    'CO31b',
    '一条理想的 1,4-聚丁二烯链，共有一百个重复单元，不计端基',
    '每个重复单元仍有一条双键，一个双键加一分子氢，所以整条链可加一百个氢分子',
    (show) => {
      return (
        unit(29, 21, 296, 68) +
        links(66, 61, ['CH₂', 'CH', 'CH', 'CH₂'], 76, show ? [ink, teal, teal, ink] : [], [1, 2, 1], 17) +
        bond(13, 61, 46, 61) +
        bond(315, 61, 345, 61) +
        (show
          ? l(165, 80, 200, 80, teal, 2.5) +
            twin(180, 32, 'H', 8) +
            t(179, 127, '1 个双键 × 100 个链节', teal, 16)
          : t(180, 127, 'n = 100，忽略端基', edge, 16)) +
        proof(show, '数聚合后每个链节仍含多少个双键', '一个链节加 1 个 H₂，整条链加 100 个 H₂')
      )
    }
  )
  read(
    'CO31c',
    '聚酯链节左端露出单键氧，右端露出羰基碳。题设单体只含一种羟基酸',
    '在单键氧处补氢，羰基碳处补羟基，得到羟基乙酸',
    (show) => {
      return (
        unit(74, 9, 212, 77) +
        links(109, 60, ['O', 'CH₂', 'C'], 71, [], [], 16) +
        bond(251, 49, 251, 35, 2, edge, 5) +
        species(251, 24, 'O', ink, 16) +
        l(54, 60, 99, 60, ink, 1.9) +
        l(260, 60, 306, 60, ink, 1.9) +
        (show
          ? rep(2, (j) => arrow(74 + 212 * j, 85, 74 + 212 * j, 108, j ? brick : teal, 1.9)) +
            links(
              74,
              135,
              ['H', 'O', 'CH₂', 'C', 'OH'],
              [40, 59, 62, 51],
              [teal, ink, ink, ink, brick],
              [],
              16
            ) +
            bond(235, 124, 235, 112, 2, ink, 4) +
            species(235, 102, 'O', ink, 14)
          : t(180, 127, '左、右两个断点分别应补什么？', teal, 14)) +
        proof(show, '按酯键水解的方向反推一种单体', '氧端补 H，羰基端补 OH，得到 HOCH₂COOH')
      )
    }
  )
  read(
    'CO31d',
    '五个二元酸和五个二元醇要连成一条线性聚酯链，连接处每次脱去一分子水',
    '十个单体连成一条无环链只用九处连接，两端各有一个未反应的官能团',
    (show) => {
      return (
        rep(
          2,
          (j) =>
            ball(75 + j * 145, 29, 11, j ? 'azure' : 'clay') +
            t(126 + 145 * j, 34, j ? '二元醇' : '二元酸', edge, 14)
        ) +
        (show
          ? rep(
              9,
              (j) =>
                l(33 + 33 * j, 87, 66 + 33 * j, 87, teal, 3) +
                l(49.5 + 33 * j, 91, 49.5 + 33 * j, 109, gray, 1.3) +
                aqua(49.5 + 33 * j, 123, 0.74)
            )
          : '') +
        rep(10, (j) => ball(32 + j * 33, show ? 87 : j % 2 ? 114 : 73, 12, j % 2 ? 'azure' : 'clay')) +
        (show ? label(32, 62, '羧基', brick, 13) + label(329, 62, '羟基', blue, 13) : '') +
        proof(show, '每球代表 1 个单体，交替连接成 1 条无环直链', '10 个单体之间有 9 处连接，脱去 9 个水分子')
      )
    }
  )
  const sugar = (x, y, c = 'jade', n = 6, R = 23) =>
    skeleton(polygon(x, y, R, n, 0), [], edge, 4, 2.1) +
    rep(n, (j) => ball(...xy(x, y, R, (j * 360) / n), R * 0.27, c))
  read(
    'CO32a',
    '水溶液中葡萄糖主要呈环状，含醛基的开链结构所占比例很小',
    '开链结构被氧化后，环链平衡继续向开链一侧移动，补充新的开链分子',
    (show) => {
      return (
        t(70, 26, '环状占多数', teal, 14) +
        rep(3, (k) => sugar([42, 100, 71][k], [69, 69, 114][k], 'jade', 6, 19)) +
        (show
          ? arrow(140, 78, 202, 78, teal) +
            arrow(202, 91, 140, 91, edge, 1.6) +
            label(168, 64, '补充', teal, 13)
          : label(165, 86, '?', edge, 18)) +
        t(273, 26, '开链只占少量', edge, 14) +
        strand(220, 79, 5, 21, 'slate', 8) +
        l(304, 74, 314, 77, edge, 2) +
        species(331, 79, 'CHO', brick, 14) +
        (show ? arrow(269, 98, 269, 121, brick) + t(269, 143, '醛基被氧化', brick, 14) : '') +
        proof(
          show,
          '圆环示意环状分子，右图只标出碳链和醛基',
          '开链结构被消耗，环链平衡移动，继续生成开链结构'
        )
      )
    }
  )
  read(
    'CO32b',
    '一摩尔蔗糖和一摩尔麦芽糖分别完全水解，比较生成的葡萄糖',
    '一摩尔蔗糖生成一摩尔葡萄糖和一摩尔果糖，一摩尔麦芽糖生成两摩尔葡萄糖',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 40 + 74 * j
          return (
            t(50, y + 5, j ? '麦芽糖' : '蔗糖', ink, 14) +
            bond(109, y, 126, y) +
            sugar(96, y, 'slate', 6, 13) +
            sugar(139, y, 'slate', 6, 13) +
            sign(158, y, 201, '水解') +
            rep(2, (k) => {
              const x = 240 + 73 * k,
                fruit = !j && k
              return show
                ? part(x, y, fruit ? '果糖' : '葡萄糖', fruit ? brick : teal, fruit ? warm : fog, 57, 14)
                : label(x, y + 5, '?', teal, 17)
            }) +
            t(277, y + 5, '+', edge, 13)
          )
        }) +
        proof(show, '两个环仅代表两个单糖单元，不表示环的大小', '两种二糖各取 1 mol，葡萄糖产量之比为 1∶2')
      )
    }
  )
  read(
    'CO32c',
    '纯淀粉完全水解，每份重复单元结合一份水，得到一份葡萄糖',
    '三十二点四克淀粉含零点二摩尔重复单元，加上水的质量，生成三十六克葡萄糖',
    (show) => {
      return (
        rep(3, (k) => {
          const x = [65, 178, 293][k]
          return (
            chip(x - 50, 9, 100, 135, ivory) +
            (k === 1
              ? aqua(x, 42, 1.72)
              : l(x - 12, 23, x - 31, 16, edge, 2) +
                ball(x - 31, 16, 6, k ? 'jade' : 'slate') +
                sugar(x, 43, k ? 'jade' : 'slate', 6, 23) +
                species(x + 11.5, 23, 'O', brick, 13)) +
            t(x, 96, ['C₆H₁₀O₅', 'H₂O', 'C₆H₁₂O₆'][k], edge, 15) +
            t(x, 126, show ? ['32.4 g', '3.6 g', '36.0 g'][k] : ['32.4 g', '水解用水', '? g'][k], teal, 15)
          )
        }) +
        label(122, 73, '+', ink, 16) +
        arrow(228, 72, 242, 72, ink, 1.9) +
        proof(show, '糖环简图省略氢和羟基，计量时忽略端基', '0.20 mol 重复单元结合 0.20 mol 水，产物更重')
      )
    }
  )
  read(
    'CO32d',
    '甘氨酸的两端分别是氨基和羧基，判断足量强碱水溶液中的主要形式',
    '在强碱性水溶液中，氨基主要不带电，羧基主要为负一价羧酸根',
    (show) => {
      return (
        t(180, 26, '甘氨酸 · 足量强碱水溶液', edge, 15) +
        (show ? chip(25, 53, 102, 39, ice) + chip(232, 53, 104, 39, warm) : '') +
        links(76, 72, ['H₂N', 'CH₂', show ? 'COO⁻' : 'COOH'], 104, [blue, ink, brick], [], 18) +
        (show
          ? brace(39, 103, 113, '电荷 0', blue, 24) + brace(245, 103, 324, '电荷 −1', brick, 24)
          : t(180, 130, '上图只表示连接方式', edge, 13)) +
        proof(show, '分别判断两端基团的电荷，再求和', '主要形式为 H₂N—CH₂—COO⁻，净电荷数 −1')
      )
    }
  )
  read(
    'CO32e',
    '一百二十个氨基酸残基构成三条无环线性链，三条链的长度可以不同',
    '每条线性链的主链肽键数比残基数少一，三条链共少三',
    (show) => {
      return (
        rep(3, (k) => {
          const y = 33 + 44 * k,
            n = [6, 4, 5][k]
          return (
            t(35, y + 5, '链 ' + (k + 1), edge, 13) +
            rep(n - 1, (j) => l(75 + 29 * j, y, 104 + 29 * j, y, show ? teal : edge, show ? 3.8 : 2)) +
            rep(n, (j) => ball(75 + 29 * j, y, 10, ['slate', 'azure', 'jade'][k])) +
            (show
              ? t(292, y + 5, ['a − 1', 'b − 1', 'c − 1'][k], teal, 15)
              : t(292, y + 5, 'abc'[k] + ' 个残基', edge, 14))
          )
        }) +
        proof(
          show,
          '圆球示意残基，数目不按比例，a + b + c = 120',
          '各链肽键数都比残基数少 1，共 120 − 3 = 117 个'
        )
      )
    }
  )

  read(
    'CO32f',
    '蛋清中的蛋白质受热后凝固，比较分子空间形状与主链是否改变',
    '受热时原来的空间结构被破坏，蛋白质分子聚集，主链不必完全水解',
    (show) => {
      const fold = (x, y, k, open) => {
        const fn = (u) =>
          open
            ? [x + 93 * (u - 0.5), y + 13 * sin(10 * u + k * 2)]
            : [x + 19 * cos(7 * u), y + 19 * sin(11 * u + k)]
        const color = ['jade', 'azure', 'sand'][k]
        return curve(fn, 0, 1, pal(color)[1], 3) + rep(13, (j) => ball(...fn(j / 12), 4.7, color))
      }
      return (
        face(12, 17, 123, 112, 'slate', ice) +
        rep(3, (k) => fold([45, 103, 72][k], [51, 49, 99][k], k, false)) +
        sign(149, 80, 210, '受热') +
        face(225, 17, 123, 112, 'slate', show ? fog : ivory) +
        (show ? rep(3, (k) => fold(286, 56 + 16 * k, k, true)) : t(286, 81, '凝固', edge, 16)) +
        proof(show, '同色圆点连成一条主链，示意分子原有的折叠', '蛋白质变性并聚集，主链的肽键仍可保留')
      )
    }
  )
  read(
    'CO32g',
    '核糖和腺嘌呤通过糖苷键相连，观察构成分子的部件',
    '核糖与腺嘌呤构成核苷。含有相应磷酸基团的衍生物才是核苷酸',
    (show) => {
      return (
        sugar(113, 75, 'azure', 5, 42) +
        t(113, 81, '核糖', blue, 14) +
        l(155, 75, 216, 75, edge, 2.4) +
        face(214, 46, 92, 57, 'jade', fog) +
        t(260, 81, '腺嘌呤', teal, 15) +
        t(185, 53, '糖苷键', gray, 13) +
        (show ? brace(73, 123, 306, '核苷', teal, 21) : t(183, 141, '分子中只含这两部分', edge, 14)) +
        proof(show, '只示意组成，不表示各原子的连接关系', '碱基与核糖组成腺苷，其中没有磷酸基团')
      )
    }
  )
  read(
    'CO32h',
    '完全配对的双链中有一百个碱基对，腺嘌呤共三十个',
    '一个腺嘌呤对应一对 AT，其余均为 GC。分别按两条和三条氢键计数',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 46 + 62 * j
          return (
            rep(2, (k) => {
              const x = 49 + 103 * k
              return (
                face(x - 24, y - 21, 48, 42, j ? 'azure' : 'jade', j ? ice : fog) +
                t(
                  x,
                  y + 6,
                  [
                    ['A', 'T'],
                    ['G', 'C'],
                  ][j][k],
                  j ? blue : teal,
                  16
                ) +
                l(x, y - 21, x, y - 31, edge, 2.1) +
                l(x, y + 21, x, y + 31, edge, 2.1)
              )
            }) +
            (show
              ? rep(2 + j, (k) =>
                  dash(
                    76,
                    y + 10 * (k - (1 + j) / 2),
                    125,
                    y + 10 * (k - (1 + j) / 2),
                    j ? blue : teal,
                    1.9,
                    '5 4'
                  )
                )
              : label(101, y + 5, '?', edge, 17)) +
            t(
              265,
              y + 6,
              show ? (j ? '70 × 3 = 210' : '30 × 2 = 60') : j ? '共 100 对' : '全段 A 共 30 个',
              edge,
              15
            )
          )
        }) + proof(show, '只画两种配对方式，一对 A 与 T 含几个 A？', '30 对 A—T，70 对 G—C，共 270 条氢键')
      )
    }
  )
  read(
    'CO32i',
    '甘氨酸和丙氨酸各一个，比较二肽中氨基端与羧基端的位置',
    '由氨基端往羧基端看，可以先甘后丙，也可先丙后甘，两种序列能水解得到相同的氨基酸',
    (show) => {
      const aa = (x, y, k) => part(x, y, k ? '丙' : '甘', k ? blue : teal, k ? ice : fog, 41, 15)
      return (
        t(48, 24, '氨基端', edge, 14) +
        t(140, 24, '羧基端', edge, 14) +
        rep(2, (j) => {
          const y = 60 + j * 57
          return (
            l(49, y, 140, y, ink, 2.4) +
            rep(2, (k) =>
              show ? aa(49 + k * 91, y, (j + k) % 2) : part(49 + k * 91, y, '?', edge, ivory, 45, 14)
            ) +
            arrow(171, y, 231, 87, gray, 1.8)
          )
        }) +
        t(202, 52, '水解', edge, 13) +
        aa(264, 87, 0) +
        aa(326, 87, 1) +
        t(295, 92, '+', gray, 14) +
        proof(show, '甘代表甘氨酸，丙代表丙氨酸', '两种连接顺序不同，完全水解的产物却相同')
      )
    }
  )
  const fibers = (x, y, cross = false, drawn = false) => {
    const dy = (k, i) => (drawn ? 1.8 * cos(k + i) : 8 * sin(k * 9 + i))
    const pt = (k, i) => [x - 61 + i * 15, y - 33 + k * 33 + dy(k, i)]
    return (
      face(x - 76, y - 56, 152, 110, 'slate', ivory) +
      (cross
        ? rep(6, (j) =>
            l(
              ...pt(j % 2, 1 + Math.floor(j / 2) * 3),
              ...pt(1 + (j % 2), 2 + Math.floor(j / 2) * 3),
              brick,
              3.3
            )
          )
        : '') +
      rep(
        3,
        (k) =>
          rep(8, (i) => l(...pt(k, i), ...pt(k, i + 1), edge, 2)) +
          rep(9, (i) => ball(...pt(k, i), 4.5, ['azure', 'jade', 'slate'][k]))
      )
    )
  }
  read(
    'CO33a',
    '线性链彼此独立，另一种材料中的许多跨链共价键形成三维网络',
    '跨链共价键限制分子链的相对移动，密集交联的高分子通常难以加热熔融重塑',
    (show) => {
      return (
        fibers(90, 66) +
        fibers(270, 66, true) +
        (show
          ? rep(2, (k) => arrow(48 + 80 * k, 51 + 30 * k, 128 - 80 * k, 51 + 30 * k, teal, 2.3)) +
            rep(2, (k) => o(231.5 + 45 * k, 49 + 32 * k, 15, 'none', brick, 1.7))
          : '') +
        t(90, 142, show ? '受热可相对滑移' : '线性链', edge, 14) +
        t(270, 142, show ? '共价连接限制滑移' : '紧密交联', edge, 14) +
        proof(show, '右图用红线示意链间交联，比较链段能否滑移', '三维交联网络通常难以通过熔融重新成型')
      )
    }
  )
  read(
    'CO33b',
    '纤维在生产过程中被拉伸，分子链段的排列方向发生变化',
    '链段沿轴向取向，更有利于共同承受轴向拉力',
    (show) => {
      return (
        fibers(85, 74) +
        fibers(276, 74, false, true) +
        arrow(163, 74, 196, 74, teal, 2) +
        label(179, 49, '拉伸', teal, 13) +
        (show
          ? arrow(264, 142, 203, 142, brick, 2.6) +
            arrow(288, 142, 347, 142, brick, 2.6) +
            t(84, 147, '取向较分散', edge, 13)
          : dim(212, 140, 340, 140, gray) + label(276, 146, '纤维轴向', edge, 13)) +
        proof(show, '比较链段方向与纤维轴向的关系', '链段取向增强，有利于共同分担轴向拉力')
      )
    }
  )
  read(
    'CO34a',
    '同一份淀粉水解样品分成两份。一份遇碘显蓝，一份检出还原性糖',
    '原样本不含还原性糖，现有还原性糖说明发生过水解，遇碘仍显蓝说明还有淀粉',
    (show) => {
      return (
        vessel(57, 119, 78, 84, 0.56, 'water') +
        t(57, 22, '水解液', edge, 14) +
        rep(2, (k) => {
          const y = 42 + 72 * k
          return (
            arrow(103, 78, 156, y, teal, 1.9) +
            tube(179, y + 29, k ? 'water' : '#413775', 56, 27, 0.6, k ? label(0, -10, '+', teal, 17) : '') +
            t(273, y - 6, k ? '还原性糖阳性' : '遇碘显蓝', edge, 14) +
            t(273, y + 19, show ? (k ? '出现水解产物' : '仍有淀粉') : '说明什么？', teal, 13)
          )
        }) +
        proof(show, '原淀粉样品起初不含还原性糖', '水解产物和未反应的淀粉同时存在，属于部分水解')
      )
    }
  )
  read(
    'CO34b',
    '淀粉水解液与已知葡萄糖对照的还原性检验都没有出现阳性现象',
    '阳性对照也没有出现预期现象，样品的阴性结果不能用来排除还原性糖',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 90 + 180 * k
          return (
            chip(x - 79, 8, 158, 137, ivory) +
            t(x, 29, k ? '葡萄糖对照' : '待测水解液', edge, 14) +
            tube(x, 111, 'water', 68, 30, 0.6, label(0, -14, '−', gray, 17)) +
            t(
              x,
              137,
              show ? (k ? '对照未通过' : '结论待定') : '未见阳性现象',
              show ? (k ? brick : teal) : edge,
              13
            )
          )
        }) +
        proof(show, '两份采用同一套检验条件，先判断对照是否有效', '已知葡萄糖未检出，先查试剂、条件和操作')
      )
    }
  )
})()
