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
    rep,
    p,
    l,
    g,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    curve,
    ball,
    panel,
  } = islandInk

  const { face, pad } = benchInk
  const { vessel, bubbles, strip, daniell } = inkLab
  const { flame } = benchChem

  const { read, proof, scaleLine, route, plot } = studyInk

  const { node, twin, aqua, arrowNote, sign } = guideChem
  const { shells } = inkBonds

  read(
    'CB31a',
    '氯离子左上角是质量数，左下角为原子序数，右上角标所带电荷',
    '中子数等于质量数减质子数，氯离子带一个负电荷，电子数比质子数多一',
    (show) => {
      return (
        face(15, 12, 144, 130, 'slate', ivory) +
        t(88, 91, 'Cl', ink, 43) +
        t(54, 70, '37', blue, 18) +
        t(54, 103, '17', teal, 18) +
        t(119, 67, '−', brick, 21) +
        (show
          ? route(
              [
                ['质子', '17', teal],
                ['中子', '37 − 17 = 20', blue],
                ['电子', '17 + 1 = 18', brick],
              ],
              171,
              17,
              180,
              41
            )
          : p('M30 42h24v12M51 109v9h43M122 57l7 -17', edge, 1.35) +
            t(73, 35, '质量数', blue, 13) +
            t(89, 134, '原子序数', teal, 13) +
            t(129, 34, '电荷', brick, 13) +
            t(257, 61, '核内有多少中子？', ink, 14) +
            t(257, 102, '核外有多少电子？', ink, 14)) +
        proof(show, '先分清上标和下标，再核算核内外粒子数', '带负电荷说明多了电子，核内粒子数不变')
      )
    }
  )
  read(
    'CB31b',
    '两种核素的原子数之比为三比一，比较加权平均值与两个端点的距离',
    '四个原子总质量约为一百四十二个原子质量单位，平均值为三十五点五',
    (show) => {
      return (
        rep(4, (j) => node(60 + 80 * j, 39, j === 3 ? '37' : '35', 24, j === 3 ? 'ochre' : 'azure')) +
        scaleLine(40, 119, 280, 4) +
        t(40, 140, '35', blue, 14) +
        t(320, 140, '37', brick, 14) +
        (show
          ? dot(110, 119, 5, teal) +
            label(110, 101, '35.5', teal, 16) +
            t(214, 81, '(35 × 3 + 37) ÷ 4', ink, 14)
          : t(179, 89, '平均值更靠近哪一端？', edge, 14)) +
        proof(show, '每个球代表一个原子，按原子个数加权', '35 所占比例为 3/4，平均值距 35 只有 0.5')
      )
    }
  )
  read(
    'CB31c',
    '某元素的二价阴离子含十八个电子，反推中性原子的核外电子排布',
    '中性原子有十六个电子，分三层排列，最外层六个电子，是第三周期第十六族的硫',
    (show) => {
      return (
        face(8, 11, 133, 129, 'slate', ice) +
        t(75, 67, 'X²⁻', ink, 26) +
        t(75, 103, '18 个电子', blue, 14) +
        sign(148, 75, 213, show ? '减去 2e⁻' : '反推', '原子') +
        (show
          ? shells(285, 70, 16, [2, 8, 6], 54, 'ochre') + t(284, 144, '2、8、6', ink, 13)
          : ball(284, 69, 29, 'ochre') +
            label(284, 76, 'X', ink, 19) +
            t(286, 130, '层数和最外层？', edge, 13)) +
        proof(show, '判断元素位置要用中性原子的电子排布', '三层，最外层六个电子，位于第三周期第 16 族')
      )
    }
  )
  read(
    'CB31d',
    '氧离子、钠离子和镁离子都有十个电子，比较它们的半径',
    '核外电子排布相同，核电荷数越大，核对电子的吸引越强，离子半径越小',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 64 + j * 116
          return (
            shells(x, 67, [8, 11, 12][j], [2, 8], show ? [52, 45, 39][j] : 47, 'slate') +
            t(x, 141, ['O²⁻', 'Na⁺', 'Mg²⁺'][j], ink, 15) +
            (j && show ? label(x - 58, 141, '＞', brick, 14) : '')
          )
        }) +
        proof(show, '题图只示电子排布，同为 10 个电子，找差别', '核电荷数越大，半径越小。图中大小仅示趋势')
      )
    }
  )
  read(
    'CB31e',
    '同一周期中硫、氯相邻，比较两者最高价含氧酸的酸性',
    '同周期氯比硫非金属性强，在最高价含氧酸中高氯酸的酸性更强',
    (show) => {
      return (
        rep(8, (j) => {
          const x = 15 + j * 42
          return (
            panel(x, 37, 38, 41, j === 5 ? 'ochre' : j === 6 ? 'jade' : 'slate') +
            label(x + 19, 63, ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'][j], ink, 15)
          )
        }) +
        (show ? arrowNote(142, 30, 287, '非金属性增强', teal) : t(121, 26, '第三周期', ink, 14)) +
        p('M244 79v12h-117v11M286 79v23', edge, 1.6) +
        t(124, 126, 'H₂SO₄', brick, 17) +
        t(287, 126, 'HClO₄', teal, 17) +
        label(204, 127, show ? '＜' : '?', ink, 18) +
        proof(show, '比较最高价含氧酸的酸性，先看元素的位置', 'Cl 的非金属性较强，对应的高氯酸酸性更强')
      )
    }
  )
  read(
    'CB31f',
    '氯、溴、碘单质的氧化性依次减弱，判断溴能从哪种卤离子中置换出单质',
    '溴比碘的氧化性强，可以把碘离子氧化成碘，不能把氯离子氧化成氯气',
    (show) => {
      return (
        arrowNote(47, 29, 311, '氧化性减弱', teal) +
        rep(3, (j) => {
          const key = ['Cl', 'Br', 'I'][j],
            x = 62 + j * 117
          return (
            twin(x, 61, key, 14, j * 17) +
            t(x, 101, key + '₂', ink, 15) +
            (!j || j === 2 ? label(x, 133, key + '⁻', ink, 15) : '')
          )
        }) +
        (show
          ? l(199, 124, 275, 124, teal, 1.7) +
            label(238, 129, '可反应', teal, 13) +
            label(180, 133, 'Br₂', brick, 15) +
            l(84, 124, 150, 124, gray, 1.6) +
            label(121, 130, '不反应', brick, 13)
          : '') +
        proof(show, '卤素单质得电子，对应的卤离子失电子', '氧化性 Br₂ ＞ I₂，可发生 Br₂ + 2I⁻ → 2Br⁻ + I₂')
      )
    }
  )
  read(
    'CB32a',
    '氯化钠、水和氯化铵的组成，辨别离子间作用和原子间共用电子对',
    '氯化铵含铵根和氯离子间的离子键，铵根内部的氮氢键是共价键',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 66 + j * 111
          return (
            chip(x - 52, 8, 105, 135, show && j === 2 ? fog : ivory) +
            t(x, 30, ['NaCl', 'H₂O', 'NH₄Cl'][j], ink, 15) +
            (j === 0
              ? node(x - 22, 76, 'Na⁺', 18, 'iris') + node(x + 20, 76, 'Cl⁻', 20, 'jade')
              : j === 1
                ? aqua(x, 68, 2.1)
                : node(x - 19, 76, 'NH₄⁺', 24, 'azure') + node(x + 25, 76, 'Cl⁻', 17, 'jade')) +
            (show ? t(x, 131, ['离子键', '共价键', '两者兼有'][j], teal, 13) : '')
          )
        }) +
        proof(show, '先看是否有离子，再看离子内部的化学键', 'NH₄⁺ 内部的 N—H 键是共价键，离子间还有离子键')
      )
    }
  )
  const dioxide = (x, y, a = 0) =>
    g(x, y, ball(-12, 0, 7, 'clay') + ball(0, 0, 7, 'slate') + ball(12, 0, 7, 'clay'), a)
  read(
    'CB32b',
    '干冰升华成为二氧化碳气体，比较分子内外的变化',
    '升华时分子之间的距离变大，分子内的碳氧键没有断裂',
    (show) => {
      return (
        face(13, 16, 119, 112, 'slate', ice) +
        face(181, 9, 166, 121, 'slate', ivory) +
        rep(
          6,
          (j) =>
            dioxide(50 + 47 * (j % 2), 45 + 25 * Math.floor(j / 2), 29) +
            (show ? dioxide(217 + 42 * (j % 3), 38 + 61 * Math.floor(j / 3), j * 43 - 61) : '')
        ) +
        arrow(139, 69, 173, 69, edge) +
        t(72, 147, '固态 CO₂', ink, 13) +
        t(265, 147, '气态 CO₂', ink, 13) +
        (show ? '' : t(263, 74, '变化示意？', edge, 14)) +
        proof(show, '分子间的距离和分子的结构有什么变化？', '分子间距变大，主要克服分子间作用力')
      )
    }
  )
  read(
    'CB32c',
    '水分子一共八个价电子，其中两个氧氢共价键各占两个电子',
    '两条共价键占四个电子，剩余四个分为两对孤电子，均属于氧原子',
    (show) => {
      return (
        face(15, 12, 202, 125, 'slate', ivory) +
        t(114, 84, 'O', ink, 27) +
        rep(
          2,
          (j) =>
            t(48 + j * 133, 84, 'H', ink, 23) +
            rep(
              2,
              (i) =>
                dot(80 + j * 67, 69 + i * 12, 3.6, teal) +
                (show ? dot(108 + i * 12, 42 + 64 * j, 3.8, brick) : '')
            )
        ) +
        t(281, 37, '8 个价电子', ink, 14) +
        t(281, 77, '4 个成键', teal, 14) +
        t(281, 118, show ? '4 个未成键' : '还剩几个？', show ? brick : ink, 14) +
        proof(show, '电子式示意，不代表分子的空间形状', '两处红色电子对都是孤电子对，氧上共 2 对')
      )
    }
  )

  read(
    'CB33a',
    '合成氨十秒内净生成零点四摩尔氨，按反应计量数换算消耗氢气的量',
    '氢气消耗零点六摩尔，除以两升再除以十秒，得每升每秒零点零三摩尔',
    (show) => {
      return (
        pad(12, 8, 336, 94) +
        rep(3, (j) => {
          const x = 54 + j * 124
          return (
            t(x, 32, ['N₂', '3H₂', '2NH₃'][j], ink, 16) +
            (j === 0
              ? twin(x, 58, 'N', 11)
              : j === 1
                ? rep(3, (k) => twin(x - 27 + k * 27, 58, 'H', 6, 27))
                : rep(2, (k) =>
                    g(
                      x - 18 + k * 36,
                      56,
                      ball(0, -4, 9, 'azure') +
                        ball(-10, 5, 5, 'slate') +
                        ball(11, 5, 5, 'slate') +
                        ball(0, 10, 5, 'slate')
                    )
                  )) +
            t(
              x,
              94,
              !j ? '恒容 2 L' : j === 1 ? (show ? '消耗 0.60 mol' : '消耗量？') : '净增 0.40 mol',
              edge,
              13
            )
          )
        }) +
        t(112, 35, '+', edge, 16) +
        t(233, 35, '⇌', teal, 20) +
        t(
          180,
          134,
          show ? '0.60 ÷ 2 ÷ 10 = 0.030' : '历时 10 s，求氢气的平均反应速率',
          show ? teal : ink,
          15
        ) +
        proof(show, '分子图表示化学计量关系，注意所选物质', '平均速率为 0.030 mol/(L·s)')
      )
    }
  )
  read(
    'CB33b',
    '在恒温恒容且密闭的合成氨容器中，比较总质量、气体密度和氨浓度',
    '总质量和总密度从开始就不变，只有氨的浓度随反应进度变化，达到平衡后才恒定',
    (show) => {
      return (
        face(17, 12, 117, 128, 'slate', ice) +
        twin(46, 42, 'N', 11, -23) +
        twin(93, 73, 'N', 10, 29) +
        rep(5, (j) =>
          twin(
            ...[
              [94, 35],
              [49, 72],
              [115, 107],
              [46, 121],
              [68, 97],
            ][j],
            'H',
            6,
            j * 28
          )
        ) +
        g(
          84,
          121,
          ball(0, -6, 9, 'azure') + ball(-9, 4, 5, 'slate') + ball(9, 4, 5, 'slate') + ball(0, 9, 5, 'slate')
        ) +
        route(
          [
            ['总质量', show ? '全程不变' : '？', edge],
            ['气体密度', show ? '全程不变' : '？', edge],
            ['氨浓度', show ? '平衡后稳定' : '？', teal],
          ],
          150,
          14,
          198,
          44
        ) +
        proof(show, '选一个反应进行时会变、达到平衡时不变的量', '氨的生成和消耗一样快时，它的浓度保持不变')
      )
    }
  )
  function reactor(x, catalyst) {
    return (
      face(x - 62, 28, 124, 87, 'slate', ice) +
      rep(8, (i) => twin(x - 39 + (i % 4) * 26, 48 + 35 * Math.floor(i / 4), 'N', 7, i * 47)) +
      (catalyst ? rep(12, (i) => ball(x - 47 + i * 8.5, 105, 5, 'ochre')) : '') +
      t(x, 140, catalyst ? '加入催化剂' : '不加催化剂', catalyst ? brick : teal, 14)
    )
  }
  read(
    'CB33c',
    '两组可逆反应初态、温度和体积相同，其中一组使用合适的催化剂',
    '催化剂加快达到平衡的过程，平衡时两组的转化率相同',
    (show) => {
      return (
        (show
          ? plot(44, 121, 278, 85, '时间', '转化率') +
            rep(2, (j) =>
              curve(
                (u) => [44 + u, 121 - 70 * (1 - Math.exp(-u / (j ? 21 : 52)))],
                0,
                276,
                j ? brick : teal,
                2.7
              )
            ) +
            dash(44, 51, 329, 51, gray, 1.4) +
            label(121, 42, '加催化剂', brick, 13) +
            label(157, 86, '未加', teal, 13) +
            label(277, 36, '同一平台', edge, 13)
          : reactor(91, false) + reactor(267, true)) +
        proof(show, '两组温度、体积、初态相同，均达到平衡', '催化剂使反应更快到达平衡，平衡转化率相同')
      )
    }
  )
  const hcl = (x, y, k = 1) => g(x, y, ball(-8, 0, 7, 'slate') + ball(9, 0, 11, 'jade'), 0, k)
  read(
    'CB34a',
    '生成两摩尔气态氯化氢需断开氢氢键和氯氯键各一摩尔，再形成两摩尔氢氯键',
    '断键吸能六百七十九千焦，成键放能八百六十二千焦，总焓变为负一百八十三千焦',
    (show) => {
      return (
        twin(54, 34, 'H', 10) +
        twin(55, 101, 'Cl', 14) +
        t(54, 66, '436', edge, 14) +
        t(54, 137, '243', edge, 14) +
        arrowNote(94, 74, 249, '反应', edge) +
        rep(2, (j) => hcl(297, 34 + 65 * j, 1.34) + t(298, 66 + j * 68, '431', teal, 14)) +
        (show
          ? label(172, 25, '断键 +679', brick, 14) + label(171, 112, '成键 −862', teal, 14)
          : t(172, 115, '键能 kJ/mol', ink, 13)) +
        proof(show, '图中数字表示键能，按实际断键和成键数计', '反应焓变为 (436 + 243) − 2 × 431 = −183 kJ')
      )
    }
  )
  read(
    'CB34c',
    '反应需要点燃，恒压下结束后向环境净放热八十五千焦，只做体积功',
    '点燃给出启动条件，净放热才决定焓变为负，体系焓变为负八十五千焦',
    (show) => {
      return (
        face(10, 12, 133, 129, 'slate', ivory) +
        panel(37, 95, 77, 28, 'sand') +
        flame(78, 95, 2.3) +
        t(77, 134, '点燃', ink, 13) +
        (show
          ? arrow(183, 134, 183, 28, edge, 1.6) +
            t(186, 21, 'H', ink, 14) +
            l(193, 43, 250, 43, brick, 3.2) +
            l(274, 115, 336, 115, teal, 3.2) +
            arrow(259, 44, 259, 116, brick, 2.4) +
            label(298, 81, '−85 kJ', brick, 14) +
            label(225, 33, '反应前', edge, 13) +
            label(307, 138, '反应后', edge, 13)
          : face(162, 53, 76, 56, 'slate', warm) +
            t(200, 85, '体系', ink, 15) +
            sign(243, 81, 313, '净放热', '85 kJ', brick) +
            t(328, 86, '外界', ink, 13)) +
        proof(show, '启动需要的条件与净热效应要分别看', '体系向外净放热，恒压且只做体积功，ΔH = −85 kJ')
      )
    }
  )
  read(
    'CB35a',
    '镁片和未处理铝片分别放入同种稀酸，铝片最初几秒的气泡较少',
    '铝表面氧化膜会影响起始反应，比较前需核对膜的状态与接触面积等条件',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 78 + j * 193
          return (
            vessel(x, 120, 112, 93, 0.7, 'acid', '', false) +
            (show && j ? panel(x - 42, 89, 84, 30, 'ochre') : '') +
            strip(x - 38, 94, 76, 20) +
            (j
              ? bubbles(x - 20, 86, 2)
              : bubbles(x - 24, 89, 6) + bubbles(x + 2, 84, 4) + bubbles(x + 26, 91, 7)) +
            t(x, 143, j ? '未处理 Al' : 'Mg', ink, 14)
          )
        }) +
        (show ? label(227, 21, '表面氧化膜', brick, 13) + arrow(188, 31, 232, 95, brick, 1.9) : '') +
        proof(
          show,
          '比较开始几秒内的现象，还要核对哪些条件？',
          '氧化膜可能阻碍接触，先控制表面状态和接触面积'
        )
      )
    }
  )
  read(
    'CB35b',
    '两组收集相同的三十毫升气体，甲用二十秒，乙用四十秒，终点均为五十毫升',
    '达到相同体积，所用时间越短，平均产气速率越大，甲是乙的两倍',
    (show) => {
      const x = (n) => 50 + 4.7 * n,
        y = (n) => 120 - 1.56 * n
      return (
        plot(50, 120, 269, 83, 't / s', 'V / mL') +
        dash(50, y(50), 319, y(50), edge, 1.4) +
        t(31, y(50) + 5, '50', edge, 13) +
        t(31, y(30) + 5, '30', edge, 13) +
        dash(50, y(30), x(40), y(30), gray, 1.4) +
        rep(2, (j) => {
          const u = x(j ? 40 : 20),
            c = j ? teal : brick
          return (
            (show ? l(x(0), y(0), u, y(30), c, 2.8) : '') +
            dot(u, y(30), 4.4, c) +
            dash(u, y(30), u, 120, c, 1.4) +
            t(u, 140, j ? '40' : '20', ink, 13) +
            label(u, 64, j ? '乙' : '甲', c, 13)
          )
        }) +
        label(265, 35, '最终体积', edge, 13) +
        proof(show, '横轴为用时，比较两组达到 30 mL 所用的时间', '连原点的斜率表示平均速率，甲∶乙 = 2∶1')
      )
    }
  )
})()
;(() => {
  const { daniell } = inkLab
  guideSteps(
    'CB34b',
    '锌铜原电池由导线和盐桥连通，未标电子流向',
    '金属锌失电子，电子经导线到达铜极。',
    (done) => (done ? inkLab.daniell(true, 'Cu', 'Cu²⁺', 'e') : daniell()),
    162
  )
  guideSteps(
    'CB35c',
    '锌铜装置两槽间盐桥已取走，导线和电流表仍保持连接',
    '盐桥已取走，两槽失去离子通路，电荷积累使电流很快趋于零。',
    (done) => (done ? inkLab.daniell(false, 'Cu', 'Cu²⁺', 'cut') : daniell(false)),
    162
  )
})()
