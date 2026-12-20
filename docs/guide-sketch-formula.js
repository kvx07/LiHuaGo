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
    plum,
    lilac,
    rep,
    l,
    o,
    g,
    t,
    label,
    chip,
    dash,
    arrow,
    brace,
    curve,
    xy,
    ball,
  } = islandInk

  const { face } = benchInk

  const { read, proof } = studyInk

  const { node, aqua, balance, sign } = guideChem
  const { bond, species } = inkBonds

  const { benzene, links, carbonyl, strand } = guideOrganic

  read(
    'CO11a',
    '样品完全燃烧后分别由二氧化碳和水的质量追溯碳氢两元素',
    '用原样品质量减掉碳和氢的质量得到氧，三种原子的物质的量之比为二比六比一',
    (show) => {
      return (
        balance(76, 99, '4.6 g', '#efa54f', 16) +
        t(76, 125, show ? '氧 1.6 g' : '样品 C、H、O', teal, 14) +
        rep(2, (j) => {
          const y = 43 + 66 * j
          return (
            arrow(144, 74, 173, y, edge, 1.9) +
            chip(179, y - 31, 168, 60, j ? ice : warm) +
            (j
              ? aqua(210, y, 1.2, 180)
              : rep(3, (k) => ball(191 + 17 * k, y, 10, k === 1 ? 'slate' : 'clay'))) +
            t(285, y - 6, j ? 'H₂O  5.4 g' : 'CO₂  8.8 g', edge, 14) +
            t(
              284,
              y + 17,
              show ? (j ? 'H  0.60 mol' : 'C  0.20 mol') : j ? '氢有多少？' : '碳有多少？',
              teal,
              14
            )
          )
        }) +
        proof(show, '燃烧时还通入了氧气，样品中的氧应怎样求？', '样品中氧为 0.10 mol，C、H、O 个数比为 2∶6∶1')
      )
    }
  )
  read(
    'CO11b',
    '有机物最简式为 CH₂O，相对分子质量为九十，确定要把各元素原子数扩大到几倍',
    '最简式的式量为三十，乘以三得到九十，分子式为 C₃H₆O₃',
    (show) => {
      return (
        face(17, 10, 126, 133, 'slate', ivory) +
        t(80, 34, '最简式 CH₂O', edge, 14) +
        rep(show ? 3 : 1, (k) => rep(4, (i) => node(41 + 26 * i, show ? 59 + 31 * k : 85, 'CHHO'[i], 12))) +
        (show ? sign(155, 81, 208, '× 3') : sign(155, 81, 208, '× ?')) +
        t(277, 41, '相对分子质量', edge, 14) +
        t(277, 85, show ? '90 ÷ 30 = 3' : '90', teal, 18) +
        t(277, 126, show ? 'C₃H₆O₃' : '(CH₂O)ₙ', ink, 18) +
        proof(show, '按排计数，圆球的位置不代表原子连接方式', '每排 1 个 C、2 个 H、1 个 O，三个数都乘 3')
      )
    }
  )
  read(
    'CO11c',
    '把 C₈H₈O₂ 与相同碳数的饱和链烷烃比较氢数，氧不影响计算',
    '饱和参照物有十八个氢，比样品多十个氢，每少两个氢对应一个不饱和度',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 56 + 58 * j
          return (
            t(53, y + 5, j ? 'C₈H₈O₂' : show ? 'C₈H₁₈' : '烷烃 C₈Hₙ', ink, 14) +
            rep(18, (k) => {
              const x = 108 + (k >> 1) * 27,
                v = y + (k % 2 ? 11 : -11)
              return !show && !j
                ? k === 0
                  ? strand(110, y, 8, 29, 'azure', 9) + t(219, 86, '氢原子数？', edge, 13)
                  : ''
                : j && k >= 8
                  ? show
                    ? o(x, v, 8, warm, brick, 1.3)
                    : ''
                  : ball(x, v, 8, 'slate')
            })
          )
        }) +
        t(217, 20, show ? '1 对空位表示少 2 个 H' : '按氢原子个数对照', teal, 14) +
        proof(show, '先求相同碳数的链烷烃最多能带多少个氢', '(18 − 8) ÷ 2 = 5，氧不改变饱和氢数的计算')
      )
    }
  )
  read(
    'CO11d',
    '比较乙酸和甲酸甲酯的结构，样品的红外光谱有羰基吸收及羧酸羟基宽峰',
    '两者都有羰基，只有乙酸还含羧酸羟基，宽峰提供区分依据',
    (show) => {
      return (
        face(10, 8, 340, 61, 'slate', ivory) +
        curve(
          (x) => [x, 24 + 29 * Math.exp(-((x - 88) ** 2 / 820)) + 33 * Math.exp(-((x - 222) ** 2 / 24))],
          23,
          338,
          edge,
          2,
          130
        ) +
        label(88, 42, 'O—H', show ? brick : teal, 13) +
        label(256, 47, 'C＝O', teal, 13) +
        (show ? chip(121, 108, 43, 31, warm) : '') +
        carbonyl(89, 128, ['H₃C', 'OH'], false, 51) +
        carbonyl(247, 128, ['H', 'OCH₃'], false, [36, 58]) +
        (show ? l(126, 141, 156, 141, brick, 2.6) + l(280, 141, 330, 141, gray, 1.5, '4 3') : '') +
        proof(show, '红外特征峰示意，羰基吸收能否区分这两者？', '只有乙酸有羧酸羟基，与 O—H 宽峰相符')
      )
    }
  )
  read(
    'CO11e',
    '乙酸乙酯的结构中有两个甲基和一个亚甲基，忽略信号的偶然重叠',
    '乙酰基的甲基和乙基的甲基所连基团不同，三组信号的积分比为三比二比三',
    (show) => {
      const shades = [blue, teal, plum]
      return (
        (show ? rep(3, (k) => chip([18, 208, 287][k], 45, 55, 34, [ice, fog, lilac][k])) : '') +
        links(
          45,
          62,
          ['H₃C', 'C', 'O', 'CH₂', 'CH₃'],
          [69, 53, 68, 79],
          show ? [blue, ink, ink, teal, plum] : [],
          [],
          17
        ) +
        bond(114, 50, 114, 31, 2, ink, 5) +
        species(114, 20, 'O', ink, 17) +
        (show
          ? rep(3, (k) => {
              const x = 73 + k * 106,
                n = k === 1 ? 2 : 3
              return (
                t(x, 102, ['乙酰基 CH₃', '乙基 CH₂', '乙基 CH₃'][k], shades[k], 13) +
                rep(n, (j) => ball(x + (j - (n - 1) / 2) * 22, 127, 9, ['azure', 'jade', 'iris'][k]))
              )
            })
          : brace(21, 99, 339, '按所连基团判断氢的化学环境', teal, 26)) +
        proof(show, '按普通非手性环境处理，忽略偶然重叠', '共 3 组，按结构从左至右的积分比为 3∶2∶3')
      )
    }
  )
  read(
    'CO11f',
    '邻、间、对二甲苯中只考虑苯环上的一氯代物，比较氢的等效性',
    '对二甲苯的两条对称轴可以把四个环氢互换，只有一类环氢',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 59 + 121 * j,
            y = 75
          return (
            (j === 2 && show
              ? dash(x - 53, y, x + 53, y, brick, 1.4) + dash(x, y - 52, x, y + 52, brick, 1.4)
              : '') +
            benzene(x, y, 29) +
            rep(6, (k) => {
              const a = k * 60 - 90,
                d = k === 0 || k === j + 1
              const uv = xy(x, y, d ? 54 : 46, a)
              const groups = [
                [0, 0, 0, 1, 1, 0],
                [0, 0, 0, 1, 2, 1],
                [0, 0, 0, 0, 0, 0],
              ]
              return (
                l(...xy(x, y, 29, a), ...xy(x, y, 37, a), edge, 1.7) +
                (d
                  ? species(...uv, 'CH₃', ink, 13)
                  : show
                    ? ball(...uv, 8, ['jade', 'azure', 'ochre'][groups[j][k]])
                    : species(...uv, 'H', edge, 13))
              )
            })
          )
        }) + proof(show, '只在环上取代 1 个 H，不计侧链上的氢', '同色环氢等效。邻、间、对位依次有 2、3、1 类')
      )
    }
  )
  read(
    'CO11g',
    '分别检查三种丁烯分子中每个双键碳所连的两个基团',
    '一端连相同基团时不能形成顺反异构。只有 2-丁烯两端均满足条件',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 62 + 118 * j,
            y = 64
          return (
            chip(x - 55, 9, 110, 134, ivory) +
            bond(x - 16, y, x + 16, y, 2, ink, 5) +
            rep(2, (k) => {
              const v = k ? 1 : -1,
                u = x + v * 20,
                repeat = j !== 1 && (!k || j === 2)
              return (
                (show && repeat ? chip(u + (k ? 5 : -29), 18, 24, 93, warm) : '') +
                rep(2, (i) => {
                  const d = i ? 1 : -1
                  return (
                    bond(u, y, u + v * 14, y + d * 21) +
                    species(
                      x + v * 34,
                      y + d * 33,
                      j === 2
                        ? k
                          ? 'CH₃'
                          : 'H'
                        : j === 0
                          ? k && i
                            ? 'C₂H₅'
                            : 'H'
                          : i
                            ? k
                              ? 'CH₃'
                              : 'H₃C'
                            : 'H',
                      show ? (repeat ? brick : teal) : ink,
                      13
                    )
                  )
                }) +
                species(u, y, 'C', ink, 14)
              )
            }) +
            t(
              x,
              133,
              show ? (j === 1 ? '满足' : '有相同基团') : ['1-丁烯', '2-丁烯', '2-甲基丙烯'][j],
              show ? (j === 1 ? teal : brick) : edge,
              13
            )
          )
        }) + proof(show, '分别看双键的两端，每一端连的基团都不同吗？', '只有 2-丁烯满足条件，图中画的是顺式')
      )
    }
  )

  read(
    'CO12a',
    '六个碳的烷烃。找最长连续链，比较两个编号方向',
    '最长链有五个碳，从靠近支链的一端编号，甲基在二号碳上',
    (show) => {
      const X = (j) => 54 + 63 * j,
        Y = (j) => (j % 2 ? 67 : 92)
      return (
        rep(4, (j) => bond(X(j), Y(j), X(j + 1), Y(j + 1), 1, show ? teal : edge, 4, show ? 5 : 2)) +
        bond(117, 67, 117, 23, 1, show ? brick : edge) +
        node(117, 23, 'C', 15, show ? 'clay' : 'slate') +
        rep(
          5,
          (j) =>
            node(X(j), Y(j), 'C', 16, show ? 'jade' : 'slate') +
            (show ? t(X(j), Y(j) + 37, '' + (j + 1), teal, 15) : '')
        ) +
        (show
          ? label(165, 29, '甲基', brick, 14)
          : arrow(35, 130, 149, 130, teal, 2) + arrow(325, 130, 211, 130, teal, 2)) +
        proof(show, '只看碳架，支链靠近哪一端？', '主链 5 个碳，甲基取较小位次，命名为 2-甲基戊烷')
      )
    }
  )
  read(
    'CO12b',
    '观察四个碳的链状有机物中，中心双键碳的两个单键分别连着什么原子',
    '羰基的碳原子两侧连接的都是碳原子，可判断为酮羰基',
    (show) => {
      return (
        (show ? chip(35, 68, 63, 37, ice) + chip(192, 68, 63, 37, ice) : '') +
        carbonyl(145, 86, ['H₃C', 'CH₂'], show, 79, 18, 56) +
        bond(247, 86, 290, 86) +
        species(315, 86, 'CH₃', ink, 18) +
        (show
          ? rep(
              2,
              (j) =>
                arrow(66 + 158 * j, 128, 66 + 158 * j, 105, teal, 1.9) +
                label(66 + 158 * j, 143, '相邻碳', teal, 13)
            )
          : brace(65, 117, 224, '看 C＝O 两边', edge, 24)) +
        proof(show, '羰基碳与哪原子直接相连？', '两边都以碳原子相接，属于酮羰基')
      )
    }
  )
  read(
    'CO12c',
    '三种含苯环的有机物，侧链分别是羟甲基、羟基和甲氧基。比较氧两侧所连原子',
    '第一个羟基连在饱和碳上，第二个直接连苯环，第三个氧连着两个碳',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 62 + 118 * j
          return (
            chip(x - 55, 7, 110, 138, ivory) +
            benzene(x, 97, 27) +
            bond(x, 70, x, j === 1 ? 39 : 54, 1, show && j === 1 ? brick : ink) +
            (j === 0
              ? species(x, 47, 'CH₂', show ? teal : ink, 14) +
                l(x + 14, 42, x + 26, 30, edge, 1.9) +
                species(x + 32, 23, 'OH', show ? teal : ink, 14)
              : j === 1
                ? species(x, 30, 'OH', show ? brick : ink, 14)
                : species(x, 45, 'O', show ? plum : ink, 15) +
                  l(x + 8, 40, x + 24, 29, edge, 1.9) +
                  species(x + 33, 22, 'CH₃', ink, 13)) +
            t(x, 141, show ? ['醇', '酚', '醚'][j] : '甲乙丙'[j], show ? [teal, brick, plum][j] : edge, 14)
          )
        }) +
        proof(show, '先检查有没有 O—H，再看羟基接在哪种碳上', '苯甲醇的羟基连在饱和碳上，与苯环隔一个 CH₂')
      )
    }
  )
  read(
    'CO12d',
    '保留两个碳原子，一端由醇转化为醛，再转化为羧酸',
    '先去掉两个氢，后增加一个氧，每一步都属于氧化',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 58 + 122 * j
          return (
            chip(x - 46, 13, 92, 131, ivory) +
            species(x, 123, 'CH₃', ink, 16) +
            l(x, 108, x, 85, edge, 1.9) +
            species(x, 75, j ? 'C' : 'CH₂', ink, 16) +
            (j
              ? bond(x, 62, x, 36, 2, show ? brick : ink, 4.5) +
                species(x, 26, 'O', show ? brick : ink, 16) +
                l(x + 8, 75, x + 17, 75, edge, 1.75) +
                species(x + 30, 75, j === 2 ? 'OH' : 'H', show && j === 2 ? brick : ink, 15)
              : l(x, 62, x, 36, edge, 2) + species(x, 26, 'OH', ink, 16)) +
            (j === 2 ? '' : sign(x + 47, 77, x + 76, show ? (j ? '增氧' : '去氢') : '?'))
          )
        }) + proof(show, '对齐碳骨架，逐步比较氢、氧原子数', '先少 2 个 H，再多 1 个 O，两步都是氧化反应')
      )
    }
  )
  read(
    'CO13a',
    '向溴乙烷引入羟基得到乙醇，用对齐的结构简式找出主要变化',
    '两个碳之间的单键保留，原来的碳溴键断裂，同一个碳和氧形成新键',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 75,
            c = show ? (j ? teal : brick) : ink
          return (
            t(49, y + 5, j ? '乙醇' : '溴乙烷', edge, 14) +
            links(116, y, ['H₃C', 'CH₂'], 81, [], [], 17) +
            (show && !j ? dash(219, y, 288, y, brick, 2.3, '7 4') : l(219, y, 288, y, c, show ? 3 : 1.9)) +
            species(308, y, j ? 'OH' : 'Br', c, 17) +
            (show ? label(253, y - 11, j ? '形成' : '断开', c, 14) : '')
          )
        }) +
        arrow(197, 57, 197, 96, teal, 2) +
        t(121, 81, 'NaOH 水溶液', edge, 13) +
        proof(show, '对齐两个乙基，观察同一位置的变化', 'C—C 保留，原来的 C—Br 断裂，形成新的 C—O')
      )
    }
  )
  read(
    'CO13b',
    '同浓度的苯酚与乙醇分别接触氢氧化钠水溶液，比较羟基上氢的反应性',
    '苯环与羟基相连，使苯酚酸性显著强于乙醇，可被氢氧化钠转化为苯酚钠',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 76
          return (
            (!j ? benzene(53, y, 29, 0) : links(30, y, ['H₃C', 'CH₂'], 43, [], [], 14)) +
            l(j ? 90 : 82, y, 112, y, edge, 2) +
            species(130, y, 'OH', teal, 16) +
            sign(158, y, 231, 'NaOH') +
            (!show
              ? label(292, y + 5, '?', edge, 18)
              : !j
                ? t(291, y + 5, 'C₆H₅ONa', teal, 14) + t(291, y + 26, '+ H₂O', teal, 13)
                : t(289, y + 5, '无明显转化', gray, 14))
          )
        }) + proof(show, '普通水溶液中，比较羟基直接连接的基团', '苯酚酸性更强，能与 NaOH 反应生成苯酚钠')
      )
    }
  )
})()
