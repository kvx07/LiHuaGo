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
    plum,
    rep,
    p,
    l,
    g,
    r,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    brace,
    xy,
    arcArrow,
    ball,
  } = islandInk

  const { face } = benchInk
  const { vessel, sediment } = inkLab

  const { read, proof } = studyInk

  const { node, twin, aqua, vial, fraction, sign } = guideChem
  const { bond, species } = inkBonds

  const { benzene, links, carbonyl, part } = guideOrganic

  read(
    'CO21a',
    '将五个碳组成无环的饱和碳骨架，按最长连续链的长度分类',
    '最长链依次取五、四、三个碳，每一类各有一种，四碳主链反向编号不产生新结构',
    (show) => {
      if (!show)
        return (
          rep(5, (k) => node(60 + k * 60, 35, 'C', 15)) +
          rep(3, (k) => part(70 + k * 110, 113, '主链 ' + (5 - k) + ' 个', teal, ice, 96, 14)) +
          rep(3, (k) => arrow(180, 58, 70 + k * 110, 91, gray, 1.8)) +
          proof(false, '可转动、可翻转，先分配主链，再安放支链', '')
        )
      return (
        rep(3, (k) => {
          const n = 5 - k,
            x = 63 + 117 * k
          return (
            chip(x - 55, 8, 110, 136, ivory) +
            rep(n - 1, (j) =>
              l(x + 23 * (j - (n - 1) / 2), 75, x + 23 * (j + 1 - (n - 1) / 2), 75, teal, 2.6)
            ) +
            rep(k, (j) =>
              l(x - (k === 1 ? 11.5 : 0), 75, x - (k === 1 ? 11.5 : 0), j ? 104 : 46, brick, 2.3)
            ) +
            rep(n, (j) => ball(x + 23 * (j - (n - 1) / 2), 75, 9, 'jade')) +
            rep(k, (j) => ball(x - (k === 1 ? 11.5 : 0), j ? 104 : 46, 9, 'clay')) +
            t(x, 133, '最长链 ' + n + ' 碳', teal, 13)
          )
        }) + proof(true, '', '四碳主链反向编号，2 位和 3 位等价，共 3 种碳架')
      )
    }
  )
  read(
    'CO21b',
    '中心碳连接四个甲基，从甲基的等效性判断一氯代物数目',
    '中心没有氢，四个甲基可通过转动互换，十二个氢等效',
    (show) => {
      return (
        rep(4, (k) => {
          const a = -90 + k * 90,
            u = xy(96, 77, 54, a)
          return (
            l(96, 77, ...xy(96, 77, 37, a), edge, 2) +
            part(...u, k === 3 ? 'H₃C' : 'CH₃', show ? teal : ink, show ? fog : ivory, 46, 15)
          )
        }) +
        node(96, 77, 'C', 15, 'slate') +
        (show ? rep(4, (k) => arcArrow(96, 77, 52, k * 90 + 24, k * 90 + 65, teal, 1.5)) : '') +
        t(260, 42, '中心碳', edge, 14) +
        t(260, 68, show ? '没有氢' : '有几个氢？', teal, 15) +
        t(260, 105, '4 个甲基', edge, 14) +
        t(260, 130, show ? '12 个 H 等效' : '能否互换？', teal, 15) +
        proof(show, '只看连接关系，中心碳和外层碳分开判断', '换掉任意 1 个 H 都得到同一种构造')
      )
    }
  )
  read(
    'CO21c',
    '给丙烷中的三个碳编号，在其中两个位置用氯代替氢，也可在同一个碳上取代两次',
    '固定第一个氯在一号碳，第二个可在一、二、三号碳。再补上两个氯都在二号碳的情形',
    (show) => {
      if (!show)
        return (
          links(69, 83, ['H₃C', 'CH₂', 'CH₃'], 111, [], [], 18) +
          rep(3, (j) => t(69 + 111 * j, 118, '' + (j + 1), teal, 14)) +
          dash(180, 20, 180, 54, gray) +
          arrow(70, 38, 154, 38, teal) +
          arrow(290, 38, 206, 38, teal) +
          proof(false, '先把第一个 Cl 固定在端碳，另一个能放在哪里？', '')
        )
      return (
        rep(4, (k) => {
          const x = 90 + 180 * (k % 2),
            y = 47 + 70 * (k >> 1),
            a = k === 3 ? 1 : 0,
            b = k === 3 ? 1 : k
          return (
            chip(x - 82, y - 36, 164, 64, ivory) +
            l(x - 42, y, x + 32, y, edge, 2.4) +
            rep(2, (j) => {
              const same = a === b,
                u = x - 42 + 37 * (j ? b : a),
                v = u + (same ? (j ? 13 : -13) : 0)
              return l(u, y, v, y - 18, teal, 1.9) + species(v, y - 23, 'Cl', j ? blue : teal, 14)
            }) +
            rep(3, (j) => ball(x - 42 + 37 * j, y, 9, 'slate')) +
            t(x + 56, y + 12, `${a + 1},${b + 1}`, edge, 13)
          )
        }) + proof(true, '', '将碳架翻转，2,3 与 1,2 等价，3,3 与 1,1 等价')
      )
    }
  )
  read(
    'CO21d',
    '一分子乙烯基乙炔中有一个碳碳双键、一个碳碳三键，求完全加氢用量',
    '双键降为单键需要一分子氢气，三键降为单键需要两分子，共三分子',
    (show) => {
      return (
        links(55, 65, ['H₂C', 'CH', 'C', 'CH'], 85, [], [2, 1, 3], 18) +
        (show
          ? rep(3, (k) => twin([95, 242, 286][k], 29, 'H', 8, 0)) +
            arrow(181, 83, 181, 109, teal) +
            links(55, 130, ['H₃C', 'CH₂', 'CH₂', 'CH₃'], 85, [teal, teal, teal, teal], [], 17)
          : rep(2, (k) => brace(54 + 170 * k, 91, 140 + 170 * k, '消耗几份 H₂？', teal, 28))) +
        proof(show, '将每条碳碳多重键变成单键，碳骨架不变', '双键需 1 份，三键需 2 份，合计 3 mol H₂')
      )
    }
  )
  read(
    'CO21e',
    '双键断裂后得到两份乙醛，把两个原羰基碳对齐',
    '保留每个羰基碳上连接的氢与甲基，形式上去掉氧后将两个碳用双键相连',
    (show) => {
      return (
        carbonyl(92, 57, ['H₃C', 'H'], show, [46, 34], 15, 35) +
        carbonyl(268, 57, ['H', 'CH₃'], show, [34, 46], 15, 35) +
        t(180, 62, '+', gray, 18) +
        (show
          ? rep(2, (j) => arrow(92 + 176 * j, 76, 143 + 74 * j, 104, teal, 1.7)) +
            links(64, 123, ['H₃C', 'CH', 'CH', 'CH₃'], [79, 74, 79], [ink, teal, teal, ink], [1, 2, 1], 17)
          : t(180, 116, '原来是哪两个碳相连？', teal, 15)) +
        proof(show, '只复原连接关系，题设没有给出顺反信息', '形式上去掉两处氧，两个羰基碳重新以双键相连')
      )
    }
  )
  read(
    'CO21f',
    '给一三丁二烯中的四个碳编号，一分子溴在一号和四号碳上加成',
    '一号和四号碳分别与溴相连，二号和三号碳间变成双键',
    (show) => {
      return (
        rep(4, (k) => t(69 + k * 74, 23, String(k + 1), teal, 14)) +
        links(69, 47, ['H₂C', 'CH', 'CH', 'CH₂'], 74, [], [2, 1, 2], 17) +
        arrow(180, 62, 180, 99, edge, 1.9) +
        species(217, 83, 'Br₂', brick, 15) +
        (show
          ? links(
              24,
              123,
              ['Br', 'CH₂', 'CH', 'CH', 'CH₂', 'Br'],
              [45, 74, 74, 74, 45],
              [brick, ink, teal, teal, ink, brick],
              [1, 1, 2, 1, 1],
              16
            )
          : rep(4, (k) => ball(69 + 74 * k, 123, 12, 'slate')) +
            rep(3, (k) => t(106 + 74 * k, 128, '?', teal, 16))) +
        proof(show, '按 1,4-加成连接 Br，再逐个检查碳的四个价键', '两端各接 1 个 Br，2、3 号碳之间形成双键')
      )
    }
  )
  read(
    'CO21g',
    '甲苯在光照下发生侧链一氯取代，标出被替换的氢所在位置',
    '一氯取代发生在侧链，甲基变成氯甲基，苯环的取代位置未变',
    (show) => {
      const draw = (x, c, owner) => {
        return (
          benzene(x, 76, 30, 0) +
          l(x + 30, 76, x + 47, 76, edge, 2) +
          species(x + 66, 76, 'CH₂', ink, 15) +
          bond(x + 83, 76, x + 109, 76, 1, c, 4, 2.1) +
          species(x + 122, 76, owner ? 'Cl' : 'H', c, 15)
        )
      }
      if (!show)
        return (
          draw(69, ink, false) +
          sign(218, 74, 296, 'Cl₂', '光照') +
          label(323, 80, '?', teal, 19) +
          proof(false, '考查侧链的一次取代，先把一个氢单独画出', '')
        )
      return (
        draw(39, brick, false) +
        draw(225, teal, true) +
        rep(2, (j) => t(96 + 171 * j, 131, j ? '氯甲基' : '甲基', j ? teal : brick, 14)) +
        arrow(160, 37, 208, 37, teal) +
        label(184, 25, '光照', edge, 13) +
        proof(true, '', '侧链的一个 H 被 Cl 取代，得到 C₆H₅CH₂Cl')
      )
    }
  )
  read(
    'CO21h',
    '三种单取代苯，检查紧靠苯环的侧链碳上还有没有氢',
    '叔丁基苯的苄位碳与苯环和三个甲基相连，四个价键都用于连接碳',
    (show) => {
      return (
        rep(3, (k) => {
          const x = 58 + 119 * k
          return (
            chip(x - 55, 7, 110, 138, ivory) +
            benzene(x, 99, 23) +
            bond(x, 76, x, 61) +
            (show ? chip(x - 18, 39, 36, 23, k === 2 ? warm : fog) : '') +
            species(x, 50, ['CH₂', 'CH₃', 'C'][k], show ? (k === 2 ? brick : teal) : ink, 14) +
            (k === 1 ? '' : l(x, 39, x, 31, edge, 1.9) + species(x, 21, 'CH₃', ink, 13)) +
            (k === 2
              ? rep(2, (j) => {
                  const d = j ? 1 : -1
                  return (
                    l(x + d * 8, 50, x + d * 22, 50, edge, 1.9) +
                    species(x + d * 37, 50, j ? 'CH₃' : 'H₃C', ink, 13)
                  )
                })
              : '') +
            t(x, 140, show ? [2, 3, 0][k] + ' 个苄位氢' : ['乙苯', '甲苯', '叔丁基苯'][k], edge, 13)
          )
        }) + proof(show, '只数与苯环直接相连的侧链碳上的氢', '叔丁基苯的苄位碳连 4 个碳，已经没有氢')
      )
    }
  )

  read(
    'CO22a',
    '2-溴丁烷的二号碳上连着溴，检查相邻碳能否失去氢',
    '二号碳左右两侧都有相邻碳氢键。双键分别可在一二之间、二三之间',
    (show) => {
      const row = (x, i) =>
        links(
          x,
          120,
          i ? ['H₃C', 'CH', 'CH', 'CH₃'] : ['H₂C', 'CH', 'CH₂', 'CH₃'],
          43,
          i ? [ink, teal, teal, ink] : [teal, teal, ink, ink],
          i ? [1, 2] : [2],
          13
        )
      return (
        links(51, 59, ['H₃C', 'CH', 'CH₂', 'CH₃'], 86, show ? [teal, ink, teal, ink] : [], [], 17) +
        l(137, 32, 137, 46, brick, 1.9) +
        species(137, 21, 'Br', brick, 16) +
        (show
          ? arrow(108, 79, 87, 99, teal) + arrow(208, 79, 262, 99, teal) + row(24, 0) + row(205, 1)
          : rep(4, (k) => t(51 + k * 86, 98, String(k + 1), edge, 14)) +
            t(180, 133, '从与 2 号碳相邻的位置找 H', teal, 14)) +
        proof(show, '消去一分子 HBr，不计顺反异构', '双键可在 1、2 之间或 2、3 之间，共 2 种构造')
      )
    }
  )
  read(
    'CO22b',
    '溴代烃的水解液含有溴离子和过量氢氧根，比较两者对银离子的影响',
    '溴离子可形成浅黄色溴化银，氢氧根还会导致氧化银沉淀，混在一起会干扰观察',
    (show) => {
      return (
        vessel(65, 132, 86, 104, 0.68, 'water') +
        label(65, 81, 'Br⁻', blue, 15) +
        label(65, 110, 'OH⁻', teal, 15) +
        t(65, 21, '水解液', edge, 14) +
        rep(2, (k) => {
          const y = 42 + 70 * k
          return (
            arrow(120, 74, 208, y, gray, 1.8) +
            part(
              260,
              y,
              show ? (k ? 'Ag₂O' : 'AgBr') : k ? 'OH⁻' : 'Br⁻',
              k ? teal : blue,
              k ? fog : ice,
              79,
              16
            ) +
            (show
              ? g(324, y + 8, sediment(-17, 0, 34, 16, k ? '#734638' : '#ffe094'))
              : label(323, y + 5, '?', edge, 15))
          )
        }) +
        tag(166, 78, 'Ag⁺', ink, 15) +
        proof(show, '分开考虑两种阴离子各自的影响', '过量 OH⁻ 还能引起棕褐色沉淀，干扰 AgBr 的判断')
      )
    }
  )
  read(
    'CO22c',
    '2-丙醇中带羟基的碳还连着一个氢，在保留碳架的条件下氧化',
    '分别从羟基和连接羟基的碳上去掉一个氢，在这两个原子间形成双键',
    (show) => {
      return (
        links(28, 78, ['H₃C', 'C', 'CH₃'], 53, [], [], 15) +
        l(81, 68, 81, 41, edge, 1.9) +
        species(81, 30, 'O', ink, 15) +
        l(91, 30, 111, 30, show ? brick : edge, 2) +
        species(122, 30, 'H', show ? brick : ink, 16) +
        l(81, 88, 81, 114, show ? brick : edge, 2) +
        species(81, 125, 'H', show ? brick : ink, 16) +
        sign(157, 78, 205, '氧化') +
        (show
          ? carbonyl(279, 78, ['H₃C', 'CH₃'], true, 52, 15, 48) + t(279, 125, '丙酮', teal, 14)
          : label(278, 87, '?', teal, 22)) +
        proof(show, '看羟基连在哪个碳上，再找这个碳上的氢', '羟基和相邻的 C—H 各失去 1 个 H，得到酮羰基')
      )
    }
  )
  read(
    'CO22d',
    '苯酚对位有甲基，按题意只考虑酚羟基邻位和对位上的氢被溴取代',
    '对位已被甲基占据，两个邻位分别还有一个氢，各消耗一分子溴',
    (show) => {
      return (
        benzene(98, 78, 35) +
        rep(6, (j) => {
          const a = j * 60 - 90,
            pos = xy(98, 78, 61, a),
            adj = j === 1 || j === 5
          return (
            bond(...xy(98, 78, 35, a), ...xy(98, 78, 49, a), 1, show && adj ? brick : ink) +
            species(
              ...pos,
              j === 0 ? 'OH' : j === 3 ? 'CH₃' : adj && show ? 'Br' : 'H',
              show && adj ? brick : j === 0 ? teal : ink,
              15
            )
          )
        }) +
        t(254, 40, '限邻、对位', teal, 15) +
        (show
          ? rep(2, (j) => twin(227 + j * 56, 77, 'Br', 11)) + t(254, 121, '2 份 Br₂', brick, 15)
          : t(254, 84, '对位还带 H 吗？', edge, 14) + t(254, 116, '几个邻位带 H？', edge, 14)) +
        proof(show, '对位有甲基，检查酚羟基的两个邻位', '两个邻位各取代 1 个 H，1 mol 底物消耗 2 mol Br₂')
      )
    }
  )
  read(
    'CO22e',
    '一分子乙二醛中有两个醛基，两端均被氧化为羧酸盐',
    '每个醛基氧化为羧酸盐时失去两个电子，对应两个银离子得到电子',
    (show) => {
      return (
        links(43, 77, ['H', 'C', 'C', 'H'], [38, 75, 38], [], [], 17) +
        rep(
          2,
          (k) =>
            bond(81 + 75 * k, 64, 81 + 75 * k, 36, 2, show ? brick : edge, 5) +
            species(81 + 75 * k, 24, 'O', show ? brick : ink, 16) +
            (show ? brace(36 + k * 101, 99, 100 + k * 101, '失 2e⁻', brick, 21) : '')
        ) +
        t(119, 143, '0.050 mol 乙二醛', edge, 14) +
        arrow(213, 76, 242, 76, teal, 2.1) +
        (show
          ? rep(
              4,
              (k) =>
                ball(275 + 43 * (k % 2), 50 + 46 * (k >> 1), 17, 'slate') +
                label(275 + 43 * (k % 2), 55 + 46 * (k >> 1), 'Ag', ink, 13)
            ) + t(296, 139, '0.20 mol', teal, 15)
          : t(293, 81, 'Ag 多少？', teal, 15)) +
        proof(show, '每个醛基都被充分氧化到羧酸盐', '1 mol 乙二醛转移 4 mol 电子，可析出 4 mol 银')
      )
    }
  )
  read(
    'CO22f',
    '丙醛和丙酮均可加氢。足量合格银氨溶液检验时没有出现银镜，比较两种结构',
    '只有丙醛在羰基碳上直接连接氢，能发生银镜反应。阴性结果在本题中排除丙醛',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 92 + 177 * j
          return (
            chip(x - 82, 9, 164, 134, ivory) +
            t(x, 29, j ? '丙酮' : '丙醛', edge, 14) +
            (!j && show ? chip(x + 21, 78, 38, 31, warm) : '') +
            carbonyl(x, 93, j ? ['H₃C', 'CH₃'] : ['CH₃CH₂', 'H'], show, [51, j ? 51 : 41], j ? 15 : 13, 40) +
            t(x, 135, show ? (j ? '无银镜' : '出现银镜') : '能加氢成醇', show && !j ? brick : teal, 14)
          )
        }) + proof(show, '样品没有出现银镜，这项证据能排除谁？', '丙醛有醛基，丙酮无醛基，结合检验结果选丙酮')
      )
    }
  )
  read(
    'CO22g',
    '乙酸苯酯中羰基碳通过氧连到苯环上，在足量氢氧化钠溶液中充分反应',
    '乙酸苯酯先水解得到乙酸盐和苯酚，苯酚又可继续与氢氧化钠反应',
    (show) => {
      return (
        links(41, 64, ['H₃C', 'C', 'O'], 61, show ? [ink, brick, teal] : [], [], 16) +
        bond(102, 51, 102, 31, 2, ink, 5) +
        species(102, 20, 'O', ink, 16) +
        benzene(261, 64, 36, 0) +
        bond(175, 64, 225, 64, 1, show ? teal : edge) +
        (show
          ? dash(130, 40, 130, 87, brick, 2.4) +
            t(77, 120, '酯水解用 1 份碱', brick, 14) +
            t(246, 120, '得到的酚再用 1 份碱', teal, 14)
          : brace(162, 111, 262, '单键氧与苯环相连', edge, 26)) +
        proof(show, '充分水解并中和，追踪单键氧所在的一侧', '每摩尔乙酸苯酯共消耗 2 mol NaOH')
      )
    }
  )
  read(
    'CO22h',
    '乙酰水杨酸的苯环上相邻位置分别有羧基和乙酰氧基',
    '游离羧基中和、酯基水解以及水解后所得酚羟基中和各消耗一份碱',
    (show) => {
      const x = 62,
        y = 99,
        A = xy(x, y, 35, -30)
      return (
        benzene(x, y, 35) +
        l(62, 64, 62, 36, show ? brick : ink, 2) +
        part(62, 24, 'COOH', show ? brick : ink, show ? warm : ivory, 65, 15) +
        l(...A, 116, 66, show ? teal : ink, 2.1) +
        links(126, 63, ['O', 'C', 'CH₃'], [48, 45], show ? [teal, teal, ink] : [], [], 15) +
        bond(174, 53, 174, 30, 2, edge, 4) +
        species(174, 20, 'O', ink, 15) +
        (show
          ? dash(148, 41, 148, 79, brick, 1.8) +
            t(281, 29, '羧基中和 1', brick, 13) +
            t(299, 68, '酯水解 1', teal, 13) +
            t(226, 121, '新生成的酚羟基再中和 1', teal, 14)
          : t(229, 118, '酯水解后还会生成什么？', edge, 14)) +
        proof(show, '用足量 NaOH，原有基团和新生基团分开数', '每摩尔底物耗碱 1 + 1 + 1 = 3 mol')
      )
    }
  )
  read(
    'CO22i',
    '样品能与氢氧化钠成盐，加碳酸氢钠没有气泡。比较乙醇、苯酚和乙酸',
    '成盐条件排除乙醇，没有二氧化碳气泡排除乙酸，留下苯酚',
    (show) => {
      return (
        rep(3, (k) => {
          const x = 62 + k * 118
          return (
            chip(x - 55, 7, 110, 137, ivory) +
            vial(x, 92, ['乙醇', '苯酚', '乙酸'][k], 'water', 68, 76, show && k === 1 ? 'jade' : 'slate') +
            (show
              ? t(x, 114, ['不能成盐', '两项均符合', '会放气'][k], k === 1 ? teal : brick, 13) +
                t(x, 137, k === 1 ? '保留' : '排除', k === 1 ? teal : gray, 13)
              : t(x, 126, ['C₂H₅OH', 'C₆H₅OH', 'CH₃COOH'][k], edge, 14))
          )
        }) + proof(show, '与 NaOH 成盐，加 NaHCO₃ 不产生气泡', '乙醇不满足成盐条件，乙酸能使碳酸氢盐放气')
      )
    }
  )
  read(
    'CO22j',
    '比较三种有机物的结构，查找与氮原子相邻的原子',
    '乙酰胺的氮原子与羰基碳直接相连，乙胺的氮原子连接的是饱和碳',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 62 + 118 * j
          return (
            chip(x - 55, 8, 110, 136, ivory) +
            (j === 0
              ? carbonyl(x - 2, 79, ['H₃C', 'NH₂'], show, [37, 38], 13, 43)
              : links(
                  x - 36,
                  79,
                  j === 1 ? ['H₃C', 'CH₂', 'NH₂'] : ['H₃C', 'O', 'CH₃'],
                  36,
                  show ? [ink, j === 1 ? ink : plum, j === 1 ? blue : ink] : [],
                  [],
                  13
                )) +
            (show && j === 0 ? l(x - 6, 99, x + 46, 99, brick, 2.5) : '') +
            t(x, 130, show ? ['酰胺', '胺', '醚'][j] : ['C₂H₅NO', 'C₂H₇N', 'C₂H₆O'][j], edge, 14)
          )
        }) + proof(show, '先看是否有氮，再看氮与哪个碳相连', '酰胺要求 N 直接连在羰基碳上')
      )
    }
  )

  read(
    'CO23a',
    '含四个碳的酯，以直接酯化为目标反推原料',
    '在酰氧键处拆开，羰基碳的一侧补上羟基，另一侧的氧补上氢',
    (show) => {
      return (
        links(
          41,
          63,
          ['H₃C', 'CH₂', 'C', 'O', 'CH₃'],
          [63, 55, 81, 67],
          show ? [brick, brick, brick, teal, teal] : [],
          [],
          17
        ) +
        bond(159, 51, 159, 29, 2, show ? brick : ink, 5) +
        species(159, 19, 'O', show ? brick : ink, 16) +
        (show
          ? dash(199, 42, 199, 85, gray, 1.7) +
            rep(2, (j) => arrow(195 + j * 8, 81, 133 + 122 * j, 106, j ? teal : brick, 1.9)) +
            part(101, 128, 'CH₃CH₂COOH', brick, warm, 154, 16) +
            part(265, 128, 'HOCH₃', teal, fog, 113, 16)
          : brace(38, 100, 307, '找酯基中的两个氧，各在哪一侧？', edge, 29)) +
        proof(show, '按酸与醇的直接酯化逆推，先定位羰基碳', '羰基这一侧有 3 个碳，原料是丙酸和甲醇')
      )
    }
  )
  read(
    'CO23b',
    '新规则把 R 连接的醛基变成带羟基的二碳片段，底物为丙醛',
    '把丙醛中的乙基代入规则的 R 处，新增一个碳，产物为 2-丁醇',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 52 + j * 80,
            z = j ? 'C₂H₅' : 'R'
          return (
            chip(6, y - 20, 56, 40, ice) +
            links(34, y, [z, 'CHO'], 58, [blue, ink], [], 16) +
            arrow(129, y, 169, y, edge, 1.9) +
            (!j || show
              ? chip(178, y - 20, 56, 40, ice) +
                links(206, y, [z, 'CH', 'CH₃'], 62, [blue, ink, teal], [], 16) +
                bond(268, y - 12, 268, y - 24) +
                species(268, y - 33, 'OH', brick, 14)
              : label(264, y + 6, '?', teal, 18))
          )
        }) + proof(show, '上排为题给反应规则，下排把丙醛代进去', 'R 是乙基，生成四碳链，羟基在 2 号碳上')
      )
    }
  )
  read(
    'CO23c',
    '一分子中有碳碳双键和醛基，要求一步只将醛基变为羧基，双键必须保留',
    '甲保留双键并氧化醛基，乙会破坏需要保留的双键，选甲',
    (show) => {
      return (
        part(75, 43, 'C＝C', teal, ice, 83, 16) +
        part(75, 102, '—CHO', brick, warm, 83, 16) +
        p('M118 43h10v59h-10', edge, 1.6) +
        rep(2, (j) => {
          const y = 44 + j * 61
          return (
            arrow(128, 74, 199, y, edge, 1.8) +
            label(169, y + (j ? 11 : -7), j ? '乙' : '甲', edge, 13) +
            t(
              270,
              y + 4,
              show ? (j ? 'C＝C 断裂' : 'C＝C 保留') : j ? '还断开 C＝C' : '只氧化醛基',
              j ? brick : teal,
              14
            )
          )
        }) +
        (show ? tag(270, 75, '—CHO → —COOH', ink, 13, 147) : '') +
        proof(show, '左侧只列两个官能团，连线表示可选路线', '甲能保留双键，满足选择性氧化的要求')
      )
    }
  )
  read(
    'CO23d',
    '两份各含三个碳的原料缩合失去水，之后再脱去二氧化碳',
    '水中没有碳原子，第一步仍有六个碳，二氧化碳带走了一个碳',
    (show) => {
      const count = (x, y, n) => rep(n, (i) => ball(x + i * 19, y, 9, 'slate'))
      return (
        rep(2, (k) => count(31, 49 + 53 * k, 3)) +
        t(50, 81, '+', gray, 15) +
        arrow(89, 76, 136, 76, edge) +
        aqua(111, 45, 1.06) +
        t(112, 110, '失水', edge, 13) +
        (show ? count(157, 63, 3) + count(157, 89, 3) : label(178, 81, '?', teal, 18)) +
        arrow(215, 76, 264, 76, edge) +
        rep(3, (j) => ball(224 + 16 * j, 44, 9, j === 1 ? 'slate' : 'clay')) +
        t(239, 110, '脱 CO₂', edge, 13) +
        (show ? count(288, 63, 3) + count(298, 89, 2) : label(309, 81, '?', teal, 18)) +
        rep(3, (k) =>
          t([49, 176, 310][k], 140, k ? (show ? (k === 1 ? '6 个' : '5 个') : '待定') : '3 + 3', teal, 14)
        ) +
        proof(show, '只数碳原子，不假定碳架的连接方式', '失水不损失碳，脱去 CO₂ 后少 1 个碳，余 5 个')
      )
    }
  )
  read(
    'CO24a',
    '工艺每批生产两千克目标物和三千克不能回收的废物，图中每箱一千克',
    '一批的废物总质量除以目标物质量，三除以二等于一点五',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 67
          return (
            t(47, y + 5, j ? '目标物' : '废物', ink, 14) +
            rep(j ? 2 : 3, (k) => {
              const x = 90 + k * 43
              return (
                face(x, y - 19, 37, 38, j ? 'jade' : 'sand', j ? fog : warm) +
                t(x + 18, y + 4, '1 kg', edge, 13)
              )
            })
          )
        }) +
        (show
          ? fraction(284, 71, '3 kg', '2 kg', 80, teal) + t(284, 131, '= 1.5', teal, 16)
          : label(283, 79, '废物因子？', edge, 14)) +
        proof(show, '每箱 1 kg，不计回收，先分清分子和分母', '每得到 1 kg 目标物，同时产生 1.5 kg 废物')
      )
    }
  )
  read(
    'CO25a',
    '粗产品含乙酸乙酯和乙酸，比较在强碱性水溶液中长时间接触的反应',
    '强碱会中和乙酸，也能使酯水解生成乙酸盐和乙醇，损失产物',
    (show) => {
      return (
        vessel(62, 132, 84, 110, 0.56, 'water') +
        r(22, 43, 80, 27, '#ffe9ae') +
        label(62, 61, '酯层', ink, 13) +
        label(62, 110, '碱液', edge, 13) +
        rep(2, (k) => {
          const y = 45 + 70 * k,
            c = k ? teal : brick
          return (
            arrow(111, 77, 140, y, c, 1.8) +
            t(242, y - 12, k ? '乙酸乙酯' : '乙酸', c, 14) +
            part(
              242,
              y + 14,
              show ? (k ? '乙酸盐 + 乙醇' : '乙酸盐 + 水') : k ? '目标产物' : '待除杂质',
              c,
              k ? fog : warm,
              184,
              14
            )
          )
        }) +
        proof(show, '示意分层，假设长时间接触大量强碱溶液', '碱也可使乙酸乙酯水解，导致产率下降')
      )
    }
  )
  read(
    'CO25b',
    '理论质量和实得粗品质量用等比例的条带比较。粗品的质量分数是百分之八十',
    '把粗品质量乘纯度得到纯酯的实际质量，除以理论质量得产率',
    (show) => {
      return (
        rep(2, (k) => {
          const y = 32 + 61 * k
          return (
            t(52, y + 8, k ? (show ? '实际纯酯' : '粗品') : '理论纯酯', edge, 14) +
            face(100, y - 11, k ? 210 : 240, 31, 'slate', k ? warm : ice) +
            (show && k ? r(103, y - 8, 163, 24, mint) + l(268, y - 10, 268, y + 18, teal, 2) : '') +
            label(182, y + 9, k ? (show ? '6.16 g' : '7.70 g') : '8.80 g', ink, 14)
          )
        }) +
        t(200, 141, show ? '7.70 × 80% = 6.16 g' : '粗品中纯酯占 80%', teal, 14) +
        proof(show, '两条带使用相同的质量标尺', '纯酯产率 = 6.16 ÷ 8.80 × 100% = 70.0%')
      )
    }
  )
  read(
    'CO25c',
    '乙醛和乙烯都能使溴水褪色，另取原样选择第二项证据',
    '比较两种结构，乙醛所含的醛基能在规定条件下产生银镜，乙烯没有该官能团',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 93 + 175 * j
          return (
            chip(x - 81, 8, 162, 137, ivory) +
            (j
              ? links(x - 34, 65, ['H₂C', 'CH₂'], 68, [], [2], 16)
              : carbonyl(x, 65, ['H₃C', 'H'], show, 46, 16, 40)) +
            (show
              ? t(x - 19, 106, j ? '无醛基' : '有醛基', j ? edge : teal, 14) +
                t(x - 19, 131, j ? '无银镜' : '出现银镜', j ? gray : teal, 14) +
                inkLab.tube(
                  x + 48,
                  137,
                  'water',
                  51,
                  23,
                  0.4,
                  j
                    ? ''
                    : islandInk.f('M-10 -41h20v30a10 10 0 0 1 -20 0Z', '#748793') +
                        r(-6, -38, 5, 33, '#cbdce2') +
                        r(4, -40, 3, 32, '#e5f3f4') +
                        r(-1, -35, 3, 23, '#99b3bd')
                )
              : t(x, 124, '溴水褪色', brick, 14))
          )
        }) +
        proof(show, '先排除共同现象，另取原样寻找不同的反应', '规定条件下出现银镜，在这两种候选物中支持乙醛')
      )
    }
  )
})()
