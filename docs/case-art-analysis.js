'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    whiteSalt,
    teal,
    fog,
    ice,
    blue,
    brick,
    rep,
    p,
    l,
    g,
    f,
    r,
    t,
    label,
    dash,
    dim,
    xy,
    panel,
    conical,
    droplet,
    strip,
    bond,
    bead,
    mark,
    span,
    start,
    end,
    ray,
    heat,
    weigh,
    port,
    atom,
    balls,
    react,
    focusBox,
  } = duetChem
  caseSeries('C08', ({ m }, b) => {
    const M = b ? 58 : 46,
      co2 = b ? '1.320' : '0.880',
      nC = b ? 3 : 2,
      formula = b ? 'C₃H₆O' : 'C₂H₆O'
    const peaks = b
      ? [[177, 3]]
      : [
          [84, 1],
          [182, 2],
          [283, 3],
        ]
    function spectrum(j, s) {
      // 三个峰的形状相同，仅在纵向按积分比放缩，横坐标不作为化学位移。
      return (
        start(20, 22, '¹H NMR', teal, 16) +
        end(338, 22, '忽略裂分和交换', gray, 14) +
        l(20, 118, 340, 118, edge, 1.5) +
        peaks
          .map(([x, n]) => {
            const y = 118 - n * 26
            const d =
              'M' +
              (x - 13) +
              ' 118q8 0 10 ' +
              -n * 12 +
              'l3 ' +
              -n * 14 +
              ' 3 ' +
              n * 14 +
              'q2 ' +
              n * 12 +
              ' 10 ' +
              n * 12
            return (
              (s > 1 ? f(d + 'Z', '#80d5bf') : '') +
              p(d, teal, 2.2) +
              (j === 0 && s === 1 ? mark(x, y, 10, brick) : '') +
              label(x, 139, b ? '甲基区　1 组' : String(n), brick, 15) +
              (s > 1 ? p('M' + (x - 32) + ' 104h11v' + -n * 13 + 'h13', brick, 1.8) : '') +
              (s === 3
                ? b
                  ? focusBox(x - 39, 29, 78, 94, blue)
                  : rep(n, (i) => r(x + 17, 94 - 13 * i, 10, 11, brick))
                : '')
            )
          })
          .join('') +
        label(
          180,
          162,
          s === 3
            ? b
              ? '全部氢等效'
              : '三种环境，氢数比 1∶2∶3'
            : b
              ? '面积对应全部氢原子'
              : '只示积分比，不标化学位移',
          edge,
          14
        )
      )
    }
    function combustion(j, s) {
      const oxy = j === 1,
        material = oxy ? 'CO₂' : 'H₂O',
        mass = oxy ? co2 : '0.540'
      const ruler = (x, y, amount, quantity, c) =>
        r(x, y, 10 * quantity, 6, '#d3e3df') +
        r(x, y, +amount * 100, 6, c) +
        rep(quantity - 1, (i) => l(x + 10 * (i + 1), y, x + 10 * (i + 1), y + 6, ivory, 1))
      if (s === 1)
        return (
          label(65, 29, 'X　' + M + ' g/mol', edge, 15) +
          weigh(65, 108, m + ' g', conical(0, -29, 'water', 0.5)) +
          ruler(15, 126, m, 10, brick) +
          label(179, 160, '质量条每格 0.100 g', gray, 14) +
          react(128, 83, 194, '燃烧') +
          heat(162, 121, 0.9) +
          rep(2, (i) => {
            const y = 57 + i * 62
            return (
              label(274, y, i ? 'H₂O　0.540 g' : 'CO₂　' + co2 + ' g', i ? blue : teal, 16) +
              ruler(203, y + 12, i ? 0.54 : co2, 14, i ? blue : teal) +
              (j === i + 1 ? focusBox(200, y - 23, 146, 46, i ? blue : teal) : '')
            )
          })
        )
      const count = oxy ? 1 : 2,
        hy = 52 + 30 / Math.tan((52.25 * Math.PI) / 180)
      return (
        label(182, 21, 'n(X) = ' + m + ' / ' + M + ' = 0.0100 mol', edge, 15) +
        ruler(68, 28, m, 10, brick) +
        (oxy
          ? balls(
              [
                [34, 75, 'O', 13],
                [72, 75, 'C', 15],
                [110, 75, 'O', 13],
              ],
              [
                [0, 1, 2],
                [1, 2, 2],
              ]
            ) + mark(72, 75, 21, blue)
          : balls(
              [
                [72, 52, 'O', 15],
                [42, hy, 'H', 11],
                [102, hy, 'H', 11],
              ],
              [
                [0, 1],
                [0, 2],
              ]
            ) +
            mark(42, hy, 16, blue) +
            mark(102, hy, 16, blue)) +
        label(74, 119, material + '　' + mass + ' g', edge, 14) +
        label(247, 62, (count === 2 ? '2 × ' : '') + mass + ' / ' + (oxy ? '44' : '18'), edge, 16) +
        label(
          247,
          98,
          'n(' + (oxy ? 'C' : 'H') + ') = ' + (oxy ? '0.0' + nC + '0' : '0.0600') + ' mol',
          teal,
          16
        ) +
        (s === 3
          ? rep(oxy ? nC : 6, (i) =>
              bead(247 + (i - ((oxy ? nC : 6) - 1) / 2) * 23, 120, 8.8, oxy ? 'slate' : 'azure')
            ) +
            label(
              181,
              153,
              '每个 X 分子有 ' + (oxy ? nC : 6) + ' 个' + (oxy ? '碳' : '氢') + '原子',
              brick,
              16
            )
          : '')
      )
    }
    function route(s) {
      if (s === 1)
        return (
          label(179, 22, 'X　由 C、H、O 构成', edge, 16) +
          label(142, 56, b ? '红外光谱检出羰基' : '三组氢的积分比 3∶2∶1', teal, 15) +
          (b
            ? label(246, 56, 'C', edge, 17) +
              bond(258, 50, 289, 50, 2, edge, 6) +
              label(302, 56, 'O', brick, 17)
            : rep(3, (k) => r(249 + 18 * k, 60 - (3 - k) * 9, 12, (3 - k) * 9, teal)) +
              l(245, 61, 302, 61, edge, 1.6)) +
          rep(3, (i) => atom(40 + 140 * i, 106, ['X', 'Y', 'Z'][i], 16, 'slate')) +
          react(65, 106, 155, b ? '催化加氢' : '催化氧化') +
          react(205, 106, 295, b ? '消去' : '继续氧化') +
          label(180, 157, b ? '同时核对丙醛的氢谱' : 'Z 再与 X 酯化', brick, 15)
        )
      const bondText = (x, y, w) => l(x, y, x + w, y, edge, 2)
      if (s === 2)
        return (
          label(182, 22, formula, teal, 18) +
          (b
            ? label(95, 95, 'CH₃', teal, 18) +
              bondText(117, 89, 49) +
              label(180, 95, 'C', edge, 19) +
              bondText(193, 89, 48) +
              label(267, 95, 'CH₃', teal, 18) +
              bond(180, 75, 180, 56, 2, edge, 6) +
              label(180, 50, 'O', brick, 17) +
              focusBox(68, 71, 51, 34, teal) +
              focusBox(241, 71, 51, 34, teal) +
              label(180, 144, '两个甲基对称，六个氢等效', edge, 15)
            : rep(3, (i) => {
                const x = 67 + 113 * i
                return (
                  label(x, 84, ['CH₃', 'CH₂', 'OH'][i], [teal, blue, brick][i], 18) +
                  rep(3 - i, (k) => bead(x + (k - (2 - i) / 2) * 21, 115, 8, ['jade', 'azure', 'clay'][i])) +
                  label(x, 149, String(3 - i) + ' H', edge, 14) +
                  (i < 2 ? bondText(x + 26, 78, 62) : '')
                )
              }))
        )
      return b
        ? label(181, 23, 'X　CH₃COCH₃', edge, 16) +
            ray(127, 30, 127, 61, teal) +
            start(144, 51, '加 H₂', teal, 14) +
            label(180, 83, 'Y　CH₃CH(OH)CH₃', teal, 16) +
            ray(127, 91, 127, 122, brick) +
            start(144, 113, '脱 H₂O', brick, 14) +
            label(180, 148, 'Z　CH₃CH=CH₂', brick, 16)
        : label(73, 30, 'X　CH₃CH₂OH', edge, 16) +
            react(144, 29, 214, '氧化') +
            label(282, 30, 'Y　CH₃CHO', blue, 15) +
            ray(276, 41, 276, 78, teal) +
            end(255, 66, '再氧化', teal, 14) +
            label(273, 98, 'Z　CH₃COOH', teal, 16) +
            p('M73 43V117H179M273 105V117H179', edge, 1.9) +
            ray(179, 117, 179, 140, brick) +
            end(165, 133, '酯化', brick, 14) +
            label(180, 163, 'CH₃COOCH₂CH₃', brick, 17)
    }
    return {
      name: b
        ? '甲基区只有一组峰，积分面积对应全部氢。红外光谱检出羰基。'
        : '氢谱由左至右有三组峰，积分面积之比为 1∶2∶3。只示积分比，不标化学位移。',
      parts: [
        [
          '先数峰组，再看各组积分。忽略裂分和交换，不凭横坐标判断官能团。',
          '同一化学环境的氢归入一组信号。橙色阶梯的高度表示峰面积，据此比较各组氢原子数。',
          b
            ? '所有氢处于同一种化学环境。一组信号可以由多个等效氢共同产生。'
            : '有三种氢环境。将各组积分换成等大的格，从左至右氢数比为 1∶2∶3，反向读作 3∶2∶1。',
        ],
        [
          '燃烧 ' +
            m +
            ' g 样品得到 ' +
            co2 +
            ' g CO₂。质量条每格 0.100 g，氧气也参加燃烧，不能把产物质量之和当成样品质量。',
          '橙条标出样品质量。先算样品为 0.0100 mol。每个 CO₂ 含一个碳原子，所以 n(C) = ' +
            co2 +
            ' g ÷ 44 g/mol。',
          'n(C) ÷ n(X) = 0.0' + nC + '0 ÷ 0.0100 = ' + nC + '。每个分子含 ' + nC + ' 个碳原子。',
        ],
        [
          '改看燃烧生成的 0.540 g 水。质量条每格 0.100 g，同一份样品质量仍为 ' + m + ' g。',
          '橙条仍是同一份样品，沿用第二问的物质的量。水为 0.0300 mol，每个 H₂O 含两个氢原子，故 n(H) = 0.0600 mol。',
          'n(H) ÷ n(X) = 0.0600 ÷ 0.0100 = 6。每个分子含 6 个氢原子。',
        ],
        [
          '把燃烧数据、光谱证据和后续官能团变化放在同一条反应路线上。',
          '用第二、三问扣除碳和氢，剩余相对质量 ' +
            M +
            ' − ' +
            nC +
            ' × 12 − 6 = 16，得到 ' +
            formula +
            '。' +
            (b ? '羰基两侧的甲基等效，符合第一问。' : '按第一问把氢分给甲基、亚甲基和羟基。'),
          b
            ? 'X 是丙酮，加氢得 2-丙醇，再消去水得到丙烯。丙醛中有甲基、亚甲基和醛基三种氢环境，与单峰不符。'
            : 'X 是乙醇，氧化得乙醛 Y，再氧化得乙酸 Z。乙酸与乙醇酯化，生成乙酸乙酯和水。',
        ],
      ],
      draw(j, s) {
        return j < 1 ? spectrum(j, s) : j === 3 ? route(s) : combustion(j, s)
      },
    }
  })
  caseSeries('C09', ({ n, acid }, b) => {
    const M = b ? 76 : 90,
      links = n - 1,
      mass = n * M - 18 * links,
      modified = mass + (b ? -18 : 14)
    const change = b ? '首尾成环' : '甲醇封端'
    function monomer(j) {
      return (
        label(50, 75, 'HO', teal, 18) +
        l(71, 69, 115, 69, edge, 2.4) +
        label(140, 75, b ? 'CH₂' : 'CH', edge, 18) +
        (b ? '' : l(134, 54, 134, 33, edge, 2.4) + label(139, 23, 'CH₃', edge, 17)) +
        l(164, 69, 206, 69, edge, 2.4) +
        label(220, 75, 'C', edge, 18) +
        bond(220, 55, 220, 31, 2, edge, 6, 2.2) +
        label(220, 23, 'O', brick, 18) +
        l(233, 69, 280, 69, edge, 2.4) +
        label(303, 75, 'OH', brick, 18) +
        (j === 0
          ? focusBox(26, 50, 47, 35, teal) + focusBox(200, 4, 131, 82, brick)
          : label(181, 111, n + ' 个单体，形成一条直链', edge, 15)) +
        (j === 0 ? label(180, 123, '相邻分子间形成酯键', edge, 15) : '') +
        label(181, 151, '单体摩尔质量 ' + M + ' g/mol', teal, 15)
      )
    }
    function ester(s) {
      return (
        // 展开乳酸的甲基支链，和乙醇酸的亚甲基对照。把反应物整行下移给支链留白。
        end(195, 38, 'R 表示', edge, 15) +
        (b
          ? l(206, 31, 242, 31, edge, 2) + label(263, 36, 'CH₂', teal, 16) + l(284, 31, 320, 31, edge, 2)
          : l(206, 42, 245, 42, edge, 2) +
            l(281, 42, 320, 42, edge, 2) +
            l(258, 23, 258, 31, edge, 2) +
            label(263, 47, 'CH', teal, 16) +
            label(263, 19, 'CH₃', teal, 14)) +
        g(
          0,
          11,
          bond(108, 49, 108, 39, 2, edge, 5) +
            label(71, 65, 'HO—R—C', edge, 16) +
            label(108, 36, 'O', brick, 13) +
            l(115, 59, 132, 59, edge, 2) +
            label(148, 65, 'OH', brick, 16) +
            label(181, 65, '+', edge, 16) +
            label(207, 65, 'H', blue, 16) +
            l(215, 59, 230, 59, blue, 2) +
            label(284, 65, 'O—R—COOH', edge, 16) +
            focusBox(131, 44, 34, 29, brick) +
            focusBox(196, 44, 22, 29, blue)
        ) +
        ray(178, 91, 178, 116, teal) +
        (s === 3
          ? end(128, 148, 'HO—R—C', teal, 16) +
            bond(123, 130, 123, 113, 2, edge, 6) +
            label(123, 109, 'O', brick, 15) +
            l(132, 142, 153, 142, brick, 3.2) +
            start(156, 148, 'O—R—COOH', teal, 16) +
            label(307, 148, '+ H₂O', brick, 16) +
            p('M132 154v5h21v-5', brick, 1.7)
          : label(179, 142, '羧基脱去 OH，醇羟基脱去 H', edge, 15))
      )
    }
    function chain(s) {
      return (
        label(180, 22, '直链　' + n + ' 个单体残基', edge, 16) +
        rep(5, (i) => {
          const x = 45 + 67 * i
          return (
            panel(x - 16, 69, 32, 30, b ? 'azure' : 'jade') +
            label(x, 89, i < 3 ? String(i + 1) : i === 3 ? '…' : String(n), ink, 15) +
            (i === 4 ? '' : l(x + 16, 84, x + 51, 84, edge, 3) + (s > 1 ? mark(x + 33.5, 84, 9, brick) : ''))
          )
        }) +
        label(45, 54, 'HO—', teal, 15) +
        label(308, 54, '—COOH', brick, 15) +
        (s === 3
          ? p('M45 58v9M313 58v9M29 101v6h32v-6M297 101v6h32v-6', teal, 2.2) +
            label(179, 161, '两个端基仍然保留', teal, 14)
          : '') +
        label(
          179,
          135,
          s === 1
            ? '中间省略若干残基，首尾没有相连'
            : s === 2
              ? '第一段之后，每加入一段多一次连接'
              : n + ' − 1 = ' + links + ' 个酯键',
          s === 3 ? teal : edge,
          15
        )
      )
    }
    function massBalance(s) {
      const u = 28 + (302 * mass) / (n * M)
      return (
        span(28, 330, 39, n + ' × ' + M + ' = ' + n * M + ' g/mol', edge, -13) +
        panel(28, 55, u - 28, 27, b ? 'azure' : 'jade') +
        panel(u, 55, 330 - u, 27, 'clay') +
        (s === 3
          ? rep(2, (i) => {
              const x = i ? 320 : u + 4
              return l(x, 78, x + 5, 59, ivory, 1.6)
            })
          : '') +
        label((28 + u) / 2, 73, '聚酯', ink, 15) +
        label((330 + u) / 2, 73, '脱水', ink, 14) +
        label(180, 112, '扣去 ' + links + ' × 18 = ' + links * 18 + ' g/mol', brick, 15) +
        (s === 3
          ? p('M28 84v5h' + (u - 28) + 'v-5', teal, 1.8) + label(180, 150, 'M = ' + mass + ' g/mol', teal, 17)
          : '')
      )
    }
    function ends(s) {
      if (s === 1)
        return (
          label(180, 23, '原链　' + n + ' 个残基', edge, 15) +
          label(44, 67, 'HO—', teal, 16) +
          panel(66, 47, 174, 26, b ? 'azure' : 'jade') +
          label(151, 65, '直链中段', ink, 14) +
          label(287, 67, '—COOH', brick, 16) +
          (b
            ? p('M42 78v28H285V78', teal, 2, 'none', '4 4') + label(170, 141, '两端再缩合', teal, 15)
            : ray(282, 141, 282, 83, teal) + end(263, 123, '仅羧基与 CH₃OH 酯化', teal, 15))
        )
      return (
        label(180, 22, '每摩尔聚酯分子的耗碱量 / mol', edge, 15) +
        rep(3, (i) => {
          const row = [
            ['结构', '酯键', '游离羧基', '合计'],
            ['直链', links, 1, n],
            [change, n, 0, n],
          ][i]
          return (
            r(11, 34 + 30 * i, 338, 29, [fog, white, ice][i]) +
            (i
              ? r(291, 58 + 30 * i, 50, 3, '#bddcd6') +
                r(291, 58 + 30 * i, n * 0.5, 3, teal) +
                (b && i === 2
                  ? p('M24 105h8a5 5 0 0 1 0 10h-8a5 5 0 0 1 0-10Z', teal, 2)
                  : l(17, 49 + 30 * i, 39, 49 + 30 * i, teal, 2.4) +
                    bead(17, 49 + 30 * i, 4.3, 'jade') +
                    bead(39, 49 + 30 * i, 4.3, i === 1 ? 'clay' : 'azure'))
              : '') +
            row
              .map((value, k) =>
                t(
                  [78, 147, 231, 316][k],
                  54 + 30 * i,
                  String(value),
                  k === 3 ? teal : edge,
                  14,
                  'middle',
                  610
                )
              )
              .join('')
          )
        }) +
        (s === 3
          ? focusBox(283, 65, 65, 58, teal) +
            p('M118 123v5h141v-5', brick, 1.7) +
            label(
              181,
              153,
              'M′ = ' + mass + (b ? ' − 18' : ' + 32 − 18') + ' = ' + modified + ' g/mol',
              brick,
              15
            )
          : '')
      )
    }
    return {
      name:
        '单体 ' + acid + '，摩尔质量为 ' + M + ' g/mol。由 ' + n + ' 个单体缩合为一条直链，未封端且无支链。',
      parts: [
        [
          '找出两个单体之间能够形成酯键的官能团。左端是醇羟基，右端为羧基。',
          '按净变化计，羧基去掉一个 OH，另一分子的醇羟基去掉一个 H。两者余下的部分通过酯键相连。',
          '下方橙色单键连接羰基碳与醇羟基的氧。生成一个新酯键，净脱去一个 H₂O。后两问都按实际形成的酯键数计算。',
        ],
        [
          '一条链总计 ' + n + ' 个单体残基。观察首尾的两个端基。方块只示意连接关系。',
          '从第一个残基开始排。以后每加一个残基，就多形成一个酯键。两端之间没有额外的键。',
          '直链酯键数为 ' + n + ' − 1 = ' + links + '，保留一个醇羟基和一个游离羧基。',
        ],
        [
          '左侧每格代表 10 个单体。用右侧的相对原子质量核算第一问的产物，再按实际连接次数算整条链。',
          '第一问确定脱水比例，第二问得到 ' +
            links +
            ' 个酯键。按每摩尔链分子计，从单体总质量中扣去 ' +
            links +
            ' mol 水的质量。',
          'M = ' +
            n +
            ' × ' +
            M +
            ' − ' +
            links +
            ' × 18 = ' +
            mass +
            ' g/mol。若直接算 ' +
            n +
            ' 倍重复单元，会少计端基合计的 18 g/mol。',
        ],
        [
          '先算原链，再只改变端基。' +
            (b ? '两端在同一分子内缩合。' : '只把末端羧基用甲醇酯化。') +
            '普通醇羟基不计耗碱。',
          '原链的 ' +
            links +
            ' 个酯键和 1 个羧基各消耗一份碱。' +
            change +
            '后，多一个酯键、少一个游离羧基。合计栏满格为 100 mol' +
            (b ? '，本题两条色带均占半格。' : '，本题两条色带均为满格。'),
          '两种分子每摩尔都消耗 ' +
            n +
            ' mol NaOH。以第三问为基准，' +
            (b ? '再失去 1 mol 水，摩尔质量减少 18' : '引入甲醇再脱水，摩尔质量净增 14') +
            ' g/mol，变为 ' +
            modified +
            ' g/mol。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || (j === 0 && s === 1)) return monomer(j)
        if (j === 2 && s === 1)
          return (
            // 三种元素并列给出，学生先判断第一问中的小分子，再自行组合其质量。
            label(95, 26, n + ' 个单体', edge, 16) +
            label(95, 65, acid, teal, 16) +
            label(95, 95, M + ' g/mol', teal, 16) +
            rep(n / 10, (i) => panel(95 - (n / 10) * 8 + 16 * i, 111, 13, 12, b ? 'azure' : 'jade')) +
            dash(190, 11, 190, 129) +
            label(274, 26, '相对原子质量', edge, 15) +
            rep(3, (i) => {
              const y = 53 + 29 * i
              return (
                bead(238, y, [7, 10, 9][i], [whiteSalt, 'slate', 'clay'][i]) +
                label(280, y + 5, ['H', 'C', 'O'][i], ink, 15) +
                end(326, y + 5, ['1', '12', '16'][i], teal, 16)
              )
            }) +
            label(180, 155, '未封端的直链聚酯', edge, 15)
          )
        return [ester, chain, massBalance, ends][j](s)
      },
    }
  })
  caseSeries('C10', ({ w, v }, b) => {
    const nitrogen = Math.round(v / 22.4),
      carbon = Math.round((1000 * w) / 44),
      urea = carbon * 60,
      pct = urea / 10
    const fault = b ? '干燥剂失效' : 'CO₂ 吸收不完全'
    function trap(x, k) {
      const d = 'M' + x + ' 51v43a28 28 0 0 0 56 0V51'
      return (
        p(d, edge, 21) +
        p(d, '#d1eced', 17) +
        p(d, white, 12) +
        rep(2, (i) => panel(x - 12 + i * 56, 44, 24, 12, 'sand')) +
        rep(14, (i) => {
          const [u, y] =
            i < 3
              ? [x, 69 + i * 10]
              : i > 10
                ? [x + 56, 89 - (i - 11) * 10]
                : xy(x + 28, 94, 28, 180 - ((i - 3) * 180) / 7)
          return bead(u + (i % 2 ? 1 : -1), y, 5.9, k ? 'ochre' : 'jade')
        })
      )
    }
    function apparatus(j) {
      const y = 50 + v / 6
      return (
        trap(29, 0) +
        trap(151, 1) +
        port('M5 35H29V50M85 50V35H151V50M207 50V35H303V50') +
        ray(99, 35, 135, 35, teal) +
        ray(221, 35, 257, 35, teal) +
        label(50, 21, '混合气', edge, 14) +
        label(181, 21, '增重 ' + w + ' g', brick, 15) +
        label(304, 21, '干气', blue, 15) +
        r(278, 49, 50, y - 49, ice) +
        p('M277 141V49H329V141', edge, 2.4) +
        rep(10, (i) => l(278, 57 + 8 * i, i % 2 ? 284 : 289, 57 + 8 * i, edge, 1.35)) +
        panel(278, y, 50, 10, 'slate') +
        strip(300, y + 10, 7, 145 - y - 10) +
        label(58, 158, '干燥除水', teal, 14) +
        label(180, 158, '吸收 CO₂', brick, 14) +
        label(303, 161, v + ' mL', blue, 14) +
        (j === 1 ? focusBox(263, 43, 82, 125, blue) : j === 2 ? focusBox(127, 4, 106, 135) : '')
      )
    }
    function sources(s) {
      return (
        label(181, 23, '样品 1.000 g　末端干气 ' + v + ' mL', gray, 14) +
        r(161, 29, 145, 5, '#d3e3df') +
        r(161, 29, Number(v) * 0.29, 5, blue) +
        rep(4, (i) => l(190 + 29 * i, 29, 190 + 29 * i, 34, ivory, 1.3)) +
        label(88, 61, 'CO(NH₂)₂', teal, 17) +
        label(177, 61, '+', edge, 18) +
        label(268, 61, '2 HNO₂', brick, 17) +
        (s === 1
          ? ray(179, 74, 179, 111, teal) + label(179, 142, 'CO₂ + 2 N₂ + 3 H₂O', edge, 18)
          : rep(4, (i) =>
              atom(59 + (i % 2) * 55 + Math.floor(i / 2) * 181, 95, 'N', 13, i < 2 ? 'jade' : 'ochre')
            ) +
            (s === 3
              ? dim(44, 119, 129, 119, teal) + dim(225, 119, 310, 119, brick)
              : dim(44, 119, 311, 119, edge)) +
            label(179, 150, s === 3 ? '两种反应物各提供一半氮原子' : '合计 4 个氮原子，生成 2 N₂', teal, 15))
      )
    }
    function gas(s) {
      const ratio = Number(v) / 448
      return (
        label(179, 24, '标准状况　22.4 mL/mmol', edge, 16) +
        panel(24, 46, 312, 43, 'slate') +
        r(28, 50, 304, 35, ivory) +
        r(28, 50, 304 * ratio, 35, '#97d9ea') +
        rep(21, (i) => l(28 + i * 15.2, 51, 28 + i * 15.2, i % 5 ? 58 : 64, edge, 1.4)) +
        label(28 + 152 * ratio, 80, v + ' mL', blue, 15) +
        label(181, 119, 'n(N₂) = ' + v + ' / 22.4', edge, 16) +
        (s === 3
          ? dim(28, 94, 28 + 304 * ratio, 94, blue, 3) + label(181, 154, nitrogen + ' mmol', teal, 18)
          : '')
      )
    }
    function mass(s) {
      return (
        label(180, 24, '只称量 CO₂ 吸收管', edge, 15) +
        weigh(73, 118, w + ' g', g(-14, -95, trap(0, 1), 0, 0.5)) +
        label(73, 157, '增重', brick, 14) +
        r(23, 129, 100, 6, '#d3e3df') +
        r(23, 129, Number(w) * 200, 6, brick) +
        rep(4, (i) => l(43 + 20 * i, 129, 43 + 20 * i, 135, ivory, 1.3)) +
        ray(134, 85, 176, 85, teal) +
        label(264, 58, 'CO₂　' + carbon + ' mmol', brick, 16) +
        label(264, 91, '尿素　' + carbon + ' mmol', teal, 16) +
        label(264, 122, urea + ' mg', edge, 16) +
        (s === 3
          ? focusBox(206, 104, 114, 24, teal) + label(216, 155, urea + ' / 1000 = ' + pct + '%', teal, 17)
          : '')
      )
    }
    function error(s) {
      return (
        label(180, 22, fault, edge, 16) +
        panel(27, 60, 107, 40, 'ochre') +
        label(81, 85, '称量管', ink, 16) +
        panel(233, 60, 104, 40, 'azure') +
        label(285, 85, '量气端', ink, 16) +
        (b
          ? droplet(80, 37, 'water', 1.2) +
            ray(81, 44, 81, 59, blue) +
            ray(144, 81, 220, 81, teal) +
            label(181, 69, '干气', teal, 14)
          : ray(144, 81, 220, 81, brick) + label(181, 69, '余下 CO₂', brick, 14)) +
        (s > 1
          ? ray(17, b ? 99 : 61, 17, b ? 61 : 99, brick) +
            (b
              ? l(340, 77, 353, 77, blue, 2.4) + l(340, 85, 353, 85, blue, 2.4)
              : ray(345, 99, 345, 61, blue)) +
            label(81, 123, b ? '增重偏大' : '增重偏小', brick, 15) +
            label(286, 123, b ? '体积不变' : '体积偏大', blue, 15)
          : '') +
        (s === 3 ? l(60, 163, 300, 163, teal, 1.6) : '') +
        label(
          179,
          154,
          s === 3
            ? '原样品核对　' + nitrogen / 2 + ' mmol，' + pct + '%'
            : '原读数 ' + v + ' mL　增重 ' + w + ' g',
          edge,
          14
        )
      )
    }
    return {
      name:
        '气体先经干燥管，再经称量的 CO₂ 吸收管，最后量取干气。正常增重 ' +
        w +
        ' g，标准状况下干气体积为 ' +
        v +
        ' mL。',
      parts: [
        [
          '上方蓝条记录干气读数，每格 100 mL。本问只按方程式数氮原子，分清化学式下标与式前的计量数。',
          '每个尿素分子有两个氮原子。两个 HNO₂ 分子也共含两个氮原子。',
          '生成的 N₂ 中，氮原子一半来自尿素，一半来自亚硝酸。总数守恒不能说明单个 N₂ 中的配对方式。',
        ],
        [
          '沿气路依次排除水蒸气和二氧化碳。末端体积已经折算为标准状况。',
          '由第一问的产物和气路可知，末端只剩 N₂。每摩尔气体占 22.4 L，即每毫摩尔占 22.4 mL。',
          'n(N₂) = ' + v + ' mL ÷ 22.4 mL/mmol = ' + nitrogen + ' mmol。',
        ],
        [
          '这次只取中间吸收管的增重。上游干燥剂有效，CO₂ 被定量吸收。',
          '橙色增重条每格 0.100 g。CO₂ 为 ' +
            w +
            ' g ÷ 44 g/mol = ' +
            carbon +
            ' mmol。每摩尔尿素生成 1 mol CO₂，故尿素质量为 ' +
            urea +
            ' mg。',
          '样品质量为 1.000 g，即 1000 mg。尿素质量分数为 ' + pct + '%。',
        ],
        [
          '原实验用末端干气体积核对。另一次实验中，' + fault + '，请分别追踪称量管和量气端。',
          b
            ? '多余的水蒸气全部留在称量管，质量被算入增重。末端气体仍为干燥氮气，体积不变。'
            : '逸出的 CO₂ 没有计入增重，却进入了量气端。称量管少称的气体会使末端体积偏大。',
          '由第二问，尿素为 ' +
            nitrogen +
            ' ÷ 2 = ' +
            carbon +
            ' mmol，质量分数 ' +
            pct +
            '%，与第三问相符。另一次实验中，' +
            (b ? '增重法偏高，体积法不变。' : '增重法偏低，体积法偏高。'),
        ],
      ],
      draw(j, s) {
        if (j < 0 || (s === 1 && (j === 1 || j === 2))) return apparatus(j)
        return [sources, gas, mass, error][j](s)
      },
    }
  })
})()
