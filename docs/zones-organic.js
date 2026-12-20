'use strict'
// The harbor's material-analysis route. All calculations and plates are
// local to the instrument being used. Steps 6 and 7 come from the course.
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    ivory,
    white,
    pine,
    teal,
    mint,
    fog,
    ice,
    blue,
    sea,
    brick,
    orange,
    rust,
    peach,
    warm,
    honey,
    sun,
    plum,
    lilac,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    tint,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    xy,
    arcArrow,
    tile,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const { coast, wheel, crate } = inkMachines
  const {
    vessel,
    tube,
    conical,
    volumetric,
    sediment,
    burette,
    droplet,
    bench,
    colors,
    glass,
    rim,
    clear,
    shade,
  } = inkLab
  const { polygon, skeleton, ring, bond, species } = inkBonds
  const paper = '#f9faf2',
    night = '#143741'
  const plate = (title, drawing, h = 216, base = paper) => fieldPlate(title, drawing, h, base)
  const badge = (x, y, msg, width, col = pine, bg = fog, size = 14) => tag(x, y, msg, col, size, width, bg)
  const chemIndex = (n) => (n === 1 ? '' : String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]))
  const atoms = (x, y, n, hue = 'azure', rad = 6, gap = 15) =>
    rep(n, (j) => ball(x + gap * (j - (n - 1) / 2), y, rad, hue))
  const hardware = (x, y) =>
    g(
      x,
      y,
      crisp(r(-2, -2, 5, 5, ink) + r(-1, -1, 3, 3, light) + r(-1, -1, 1.5, 1.5, white) + r(0, 1, 2, 1, edge))
    )
  function lamp(x, y, on) {
    return g(
      x,
      y,
      crisp(
        chip(-6, -6, 12, 12, night) +
          chip(-4, -4, 8, 8, on ? '#2e946f' : '#805438', 1) +
          r(-3, -3, 6, 4, on ? '#81ebaa' : '#f09c4d') +
          r(-2, -3, 3, 2, on ? '#e6ffb2' : '#ffe09a')
      )
    )
  }
  // A harbor window, with wind, water and a beacon just beyond the bench.
  function port(y = 109, right = false) {
    const tower = right ? 326 : 34
    return (
      coast(y) +
      crisp(
        g(
          tower,
          y - 15,
          f('M-25 0v-4h6v-5h11v-4h12v5h10v3h7v6Z', '#61989a') +
            f('M-7 -8v-8h2v-17h10v17h2v8Z', '#347281') +
            r(-3, -32, 5, 23, ivory) +
            r(-3, -26, 5, 5, '#dc885c') +
            r(-7, -35, 14, 4, ink) +
            r(-5, -43, 10, 9, edge) +
            r(-3, -41, 6, 5, sun) +
            f('M-8 -42v-3h4v-3h3v-4h2v4h3v3h4v3Z', '#28746f') +
            r(-1, -40, 3, 3, ivory) +
            r(-4, -17, 4, 3, edge)
        ) +
          r(0, 0, 360, 3, edge) +
          r(0, 3, 360, 2, '#93c2bc') +
          rep(2, (j) =>
            g(j ? 351 : 0, 0, panel(0, 0, 9, y, 'slate') + hardware(4, 9) + hardware(4, y - 12))
          ) +
          shelf(0, y, 360, 9, 'sand')
      )
    )
  }
  // A common metal housing with a legible, flat instrument face.
  function screen(x, y, w, h, hue = 'slate', face = night) {
    return (
      panel(x, y, w, h, hue) +
      crisp(
        chip(x + 5, y + 5, w - 10, h - 10, ink) +
          r(x + 7, y + 7, w - 14, h - 14, face) +
          r(x + 8, y + 7, w - 16, 1.5, face === night ? '#315963' : '#c0d6ca')
      )
    )
  }
  function meterBar(x, y, w, ratio, col, mark) {
    const v = Math.min(1, Math.max(0, ratio)) * w
    return (
      r(x, y, w, 11, line) +
      r(x, y, v, 11, col) +
      r(x + 1, y + 1, v - 2, 1.5, white) +
      (mark == null
        ? ''
        : l(x + w * mark, y - 4, x + w * mark, y + 15, ink, 1.7) +
          f('M' + (x + w * mark - 4) + ' ' + (y - 6) + 'h8l-4 5Z', ink))
    )
  }
  function vial(x, y, hue = 'jade', liquid = '#f2cd74', scale = 1) {
    return g(
      x,
      y,
      crisp(
        f('M-11 -52H11V-41H15V-37H18V-3H15V0H-15V-3H-18V-37H-15V-41H-11Z', glass) +
          f('M-8 -48H8V-39H12V-35H15V-4H12V-3H-12V-4H-15V-35H-12V-39H-8Z', clear) +
          r(-15, -30, 30, 26, liquid) +
          r(-14, -29, 25, 1, ivory) +
          r(-12, -36, 3, 27, white) +
          r(11, -33, 2, 28, shade) +
          r(-15, -7, 27, 2, shade) +
          panel(-13, -55, 26, 9, hue) +
          rep(4, (j) => r(-9 + j * 5, -52, 2, 4, ink))
      ),
      0,
      scale
    )
  }

  // Bonds of a repeating chain cross both vertical brackets.
  function repeatBrackets(left, right, top, bottom) {
    return (
      p(`M${left + 9} ${top}h-9V${bottom}h9M${right - 9} ${top}h9V${bottom}h-9`, edge, 1.9, 'none') +
      t(right + 9, bottom + 5, 'n', edge, 14)
    )
  }

  // C16-1. Reconstruct the label from three independent readings.
  {
    const carbon = 'slate',
      hydrogen = 'azure',
      oxygen = 'clay'
    const targets = [1.72, 3.52, 1.08],
      ranges = [2.5, 4.6, 1.6]
    function model([a, b, c]) {
      const x = 3 + a,
        y = 4 + 2 * b,
        z = 1 + c
      // 20 mmol of CxHyOz. Compute mass in grams, before any rounding.
      return {
        counts: [x, y, z],
        name: 'C' + chemIndex(x) + 'H' + chemIndex(y) + 'O' + chemIndex(z),
        mass: [0.02 * (12 * x + y + 16 * z), 0.02 * x * 44, 0.02 * y * 9],
      }
    }
    function chamber(x, y) {
      return g(
        x,
        y,
        crisp(
          panel(-31, -33, 62, 70, 'slate') +
            panel(-34, -35, 68, 9, 'jade') +
            panel(-34, 28, 68, 10, 'jade') +
            r(-24, -23, 48, 43, night) +
            r(-21, -20, 42, 37, '#63393d') +
            f('M-15 13v-8h3v-7h4v5h3v-11h3v-9h4v5h3v6h3v10h4v-7h3v8h2v8Z', orange) +
            f('M-11 12V7h5V2h4v-7h3v9h4v4h6v5Z', sun) +
            r(-4, 9, 8, 4, ivory) +
            r(-18, -13, 3, 4, peach) +
            r(13, -10, 2, 4, peach) +
            panel(-21, 20, 42, 7, 'sand') +
            rep(5, (j) => r(-14 + j * 6, 22, 3, 2, ink))
        )
      )
    }
    function collector(x, y, kind) {
      return g(
        x,
        y,
        panel(-23, -24, 46, 50, 'slate') +
          r(-19, -21, 38, 43, clear) +
          r(-17, -18, 3, 34, white) +
          r(14, -20, 3, 39, rim) +
          rep(4, (j) => rep(4, (k) => ball(-12 + 8 * k, 15 - j * 7, 3.5, kind ? 'sand' : 'azure'))) +
          rep(2, (j) => panel(-26, j ? 22 : -28, 52, 8, 'slate') + hardware(-20, j ? 25 : -25)) +
          panel(-31, 33, 62, 14, 'jade') +
          r(-17, 36, 34, 7, night) +
          r(-13, 39, 23, 2, sun)
      )
    }
    function observe(_, done) {
      return plate(
        '试样和氧气通入燃烧室，两个吸收管分别截留水和二氧化碳' + (done ? '。氧气也参与了反应' : ''),
        port(133) +
          chip(8, 10, 344, 24, ivory) +
          t(180, 27, '干燥的氧气　　完全燃烧　　依次吸收', edge, 14) +
          vial(35, 127, 'ochre', '#f4d99c', 0.88) +
          arrow(55, 98, 79, 98, gray) +
          atoms(67, 52, 2, oxygen, 7, 14) +
          l(63, 52, 71, 52, ivory, 1.7) +
          t(40, 56, 'O₂', brick, 14) +
          arrow(81, 53, 104, 72, done ? rust : edge, 2) +
          chamber(111, 94) +
          p('M143 98H350', glass, 8) +
          p('M143 98H350', clear, 5) +
          rep(3, (j) => arrow([146, 237, 331][j], 98, [176, 273, 347][j], 98, teal, 1.85, 6)) +
          collector(206, 85, 0) +
          collector(302, 85, 1) +
          rep(4, (j) =>
            t([35, 111, 206, 302][j], 163, ['试样', '燃烧室', '只吸水', '只吸 CO₂'][j], ink, 14)
          ) +
          badge(
            180,
            199,
            done ? '产物中的氧来自两处' : '两支吸收管的质量都增加了',
            228,
            done ? brick : pine,
            done ? warm : fog
          ),
        214
      )
    }
    function panelFormula(v, done) {
      const { counts, name, mass } = model(v)
      return plate(
        '元素分析仪。当前试配 ' + name + '。短竖线表示档案中的称量值，长条表示预测值。',
        port(109, true) +
          screen(19, 12, 263, 88, 'slate') +
          rep(3, (j) => {
            const y = 33 + 23 * j
            return (
              t(44, y + 5, 'CHO'[j], ivory, 15) +
              atoms(138, y, counts[j], [carbon, hydrogen, oxygen][j], 8, 19) +
              t(254, y + 5, counts[j] + ' 个', ivory, 13)
            )
          }) +
          panel(292, 25, 51, 69, 'sand') +
          r(298, 31, 39, 57, paper) +
          vial(317, 85, 'jade', '#f7d795', 0.87) +
          r(297, 78, 41, 5, edge) +
          lamp(317, 40, done) +
          t(83, 140, '档案值', ink, 13) +
          t(191, 141, name, ink, 18) +
          t(303, 140, '预测值', teal, 13) +
          rep(3, (j) => {
            const y = 162 + 29 * j
            return (
              t(30, y + 5, ['试样', 'CO₂', 'H₂O'][j], ink, 14) +
              t(86, y + 5, targets[j].toFixed(2) + ' g', ink, 14) +
              meterBar(
                127,
                y - 5,
                125,
                mass[j] / ranges[j],
                done ? teal : [plum, blue, sea][j],
                targets[j] / ranges[j]
              ) +
              t(301, y + 5, mass[j].toFixed(2) + ' g', done ? pine : blue, 14)
            )
          }),
        242
      )
    }
    function compare(_, done) {
      return plate(
        '两种试样的物质的量相等，分子中的氧原子数不同' + (done ? '。两种产物的量分别相同' : ''),
        badge(180, 23, '各取 0.10 mol，分别完全燃烧', 233) +
          rep(2, (j) => {
            const x = 89 + j * 182
            return (
              t(x, 55, j ? '丙二醇  C₃H₈O₂' : '丙醇  C₃H₈O', ink, 15) +
              rep(
                3,
                (k) =>
                  t(x - 59, 83 + k * 25, 'CHO'[k], edge, 14) +
                  atoms(x + 9, 78 + k * 25, [3, 8, 1 + j][k], [carbon, hydrogen, oxygen][k], 6.5, 14)
              ) +
              arrow(x, 143, x, 166, teal, 1.85) +
              t(x, 186, done ? 'CO₂ 0.30 mol' : 'CO₂ ？', pine, 14) +
              t(x, 208, done ? 'H₂O 0.40 mol' : 'H₂O ？', blue, 14)
            )
          }) +
          split(180, 39, 166),
        225
      )
    }
    function countWater(done) {
      return (
        badge(93, 27, 'CO₂　1.32 g', 135) +
        badge(268, 27, 'H₂O　0.81 g', 135, blue, ice) +
        split(180, 17, 177) +
        rep(2, (j) => {
          const x = 92 + j * 176
          const ends = j
            ? [
                [x - 36, 99],
                [x + 36, 99],
              ]
            : [
                [x - 47, 84],
                [x + 47, 84],
              ]
          const center = [x, j ? 71 : 84]
          return (
            rep(
              2,
              (k) =>
                bond(...center, ...ends[k], j ? 1 : 2, ink, 5, j ? 3 : 2.1) +
                ball(...ends[k], j ? 11 : 17, j ? hydrogen : oxygen) +
                label(ends[k][0], ends[k][1] + 5, j ? 'H' : 'O', ink, 14)
            ) +
            ball(...center, j ? 16 : 14, j ? oxygen : carbon) +
            label(x, center[1] + 5, j ? 'O' : 'C', ink, 15) +
            t(x, 149, j ? '水 45 mmol' : '二氧化碳 30 mmol', edge, 14) +
            t(x, 181, j ? (done ? 'H 原子 90 mmol' : 'H 原子 ？') : 'C 原子 30 mmol', j ? blue : pine, 15)
          )
        }) +
        t(180, 211, '球只表示原子种类与个数', gray, 13)
      )
    }
    function weigh(i, done) {
      if (!i) return plate('每个水分子中有两个氢原子，每个二氧化碳分子中有一个碳原子', countWater(done), 225)
      const answer = i === 2
      return plate(
        '称量结果。样品总质量为 0.93 g' + (i === 2 && done ? '，由最简式和相对分子质量得分子式' : ''),
        badge(180, 24, '样品总质量 0.93 g', 181) +
          rep(3, (j) => {
            const x = 69 + 111 * j
            const n = [0.36, 0.09, 0.48][j]
            return (
              panel(x - 36, 52, 72, 70, 'slate') +
              r(x - 32, 56, 64, 62, ivory) +
              ball(x, 74, 11, [carbon, hydrogen, oxygen][j]) +
              label(x, 79, 'CHO'[j], ink, 14) +
              t(x, 106, answer || j < 2 || done ? n.toFixed(2) + ' g' : '？', ink, 14) +
              t(
                x,
                147,
                j < 2 || answer ? [30, 90, 30][j] + ' mmol' : done ? '30 mmol' : '？',
                j === 2 ? brick : edge,
                14
              )
            )
          }) +
          (answer
            ? t(180, 177, 'C ∶ H ∶ O = 1 ∶ 3 ∶ 1', edge, 15) +
              t(180, 208, done ? 'CH₃O  × 2　→　C₂H₆O₂' : '最简式 CH₃O，式量 31', pine, 16)
            : t(
                180,
                190,
                done ? '0.93 − 0.36 − 0.09 = 0.48 g' : '样品质量 = 碳质量 + 氢质量 + 氧质量',
                pine,
                15
              )),
        225
      )
    }
    function guide(i, done) {
      if (i === 2)
        return plate(
          '链状一元羧酸的结构限制' + (done ? '，除羰基之外还有一个碳碳双键' : ''),
          badge(180, 24, '链状　　C₅H₈O₂　　含一个羧基', 262) +
            rep(
              2,
              (j) =>
                t(30, 60 + j * 28, j ? 'X' : '参照', edge, 14) +
                atoms(164, 55 + 28 * j, 12 - 4 * j, 'azure', 7, 18) +
                t(308, 60 + j * 28, j ? '8 个 H' : '12 个 H', blue, 14)
            ) +
            arrow(181, 98, 181, 118) +
            t(183, 138, done ? '比饱和开链结构少两对氢' : '与饱和开链结构相比，少几对氢？', ink, 14) +
            t(91, 176, '—C(=O)OH', brick, 18) +
            t(178, 176, '+', ink, 17) +
            t(262, 176, done ? 'C=C' : '？', teal, 18) +
            t(90, 202, done ? '占一份' : '羧基', edge, 14) +
            t(262, 202, done ? '还剩一份' : '其余结构', edge, 14),
          220
        )
      const matter = i === 1
      return plate(
        '同一次燃烧记录，试样 X、氧气与两种产物的称量数据',
        badge(180, 23, '反应物和生成物的总质量相等', 225) +
          rep(4, (j) => {
            const x = j % 2 ? 278 : 82,
              y = j > 1 ? 122 : 65
            const hidden = j === 2 && !matter && !done
            return (
              t(x - 37, y, ['X', 'CO₂', 'O₂', 'H₂O'][j], ink, 15) +
              t(x + 23, y, hidden ? '？' : [2.5, 5.5, 4.8, 1.8][j].toFixed(2) + ' g', ink, 14) +
              (hidden
                ? dash(x - 57, y + 14, x + 57, y + 14, gray, 1.1)
                : meterBar(x - 57, y + 9, 114, [2.5, 5.5, 4.8, 1.8][j] / 6, j % 2 ? teal : blue))
            )
          }) +
          arrow(151, 98, 208, 98, ink, 2) +
          label(179, 86, '燃烧', edge, 13) +
          l(18, 154, 342, 154, light, 1.4) +
          t(180, 179, matter ? 'X 的相对分子质量为 100' : '只生成水和二氧化碳', ink, 15) +
          t(
            180,
            207,
            matter
              ? done
                ? 'X 的分子式为 C₅H₈O₂'
                : 'X 只含 C、H、O'
              : done
                ? '消耗 O₂ 150 mmol'
                : '求消耗氧气的物质的量',
            pine,
            15
          ),
        224
      )
    }
    islandMissions['C16-1'] = {
      title: '雾岬分析室',
      crew: 'tower',
      brief: '重建试样的分子式，补回材料档案',
      intro: '风暴打湿了修补材料的标签。分析室还存着一次燃烧的称量记录。能从三个读数中找回试样的分子式吗？',
      observe: {
        title: '燃烧后，哪些原子能追溯到试样',
        lead: '试样只含碳、氢、氧三种元素。完全燃烧时只通入干燥的纯氧，两支吸收管分别将水和二氧化碳吸收完全。',
        figure: observe,
        steps: [
          {
            prompt: '仅凭两支吸收管的增重，能直接确定试样中哪些元素的质量？',
            options: ['碳和氢', '碳、氢、氧', '碳和氧'],
            feedback: [
              '碳、氢各有唯一来源。',
              '通入的氧气也会提供氧原子。',
              '干燥的氧气里没有氢。水里的氢能追溯到谁？',
            ],
            hints: [
              '先沿着气流检查所有入口。',
              '二氧化碳中的碳和水中的氢都能从试样以外的地方进入吗？',
              '同一元素若有两个来源，还得想办法扣除外来的那一份。',
            ],
            why: '每个二氧化碳分子带走一个碳原子，每个水分子带走两个氢原子。产物中的氧既来自试样，又来自氧气。若还知道试样总质量，就能以质量差求出试样中的氧。',
          },
        ],
      },
      operate: {
        title: '重现档案中的三次称量',
        lead: String.raw`档案记载试样为 $0.020\,\mathrm{mol}$。调节每个分子含有的原子数。看同一行的长条能否达到档案刻线，各行量程不同。`,
        mount: harborWorkshop({
          goal: '让试样质量、二氧化碳质量和水的质量都与档案相符。',
          controls: [
            { name: '碳原子数', labels: ['3', '4', '5'] },
            { name: '氢原子数', labels: ['4', '6', '8'], start: 2 },
            { name: '氧原子数', labels: ['1', '2', '3'] },
          ],
          picture: panelFormula,
          meters: (v) => [
            ['试配分子式', model(v).name],
            ['相对分子质量', String(Math.round(model(v).mass[0] / 0.02))],
          ],
          check: (v) => {
            const { mass } = model(v)
            if (Math.abs(mass[1] - targets[1]) > 0.001)
              return '先看二氧化碳一行。固定试样的物质的量，改变哪种原子数会改变二氧化碳的产量？'
            if (Math.abs(mass[2] - targets[2]) > 0.001)
              return '二氧化碳的读数对上了。哪种原子的个数会决定生成多少水？'
            return (
              Math.abs(mass[0] - targets[0]) < 0.001 ||
              '两种产物的质量都符合。还差试样本身的质量，改变哪一项不会影响下面两行？'
            )
          },
          hints: [
            '固定一次读数。只改变碳原子数，看看哪两行变了。',
            '先让生成的二氧化碳和水分别达到各自刻线。',
            '产物质量都正确时，只改氧原子数，比较上面一行的读数。',
          ],
          pass: '两种产物锁定了碳、氢原子数。试样质量补上氧的信息，得到 C₄H₆O₂。分子式相同的物质，结构仍可能不同。',
          submit: '核对档案',
        }),
      },
      discover: {
        title: '两个吸收管能分清这两瓶吗',
        lead: '改用等物质的量的两种纯物质。图中每一排小球表示一个分子中该元素的原子数。',
        figure: compare,
        steps: [
          {
            prompt: '两次实验都使试样完全燃烧，分别比较生成的二氧化碳和水的质量，结果怎样？',
            options: ['两种产物的质量分别相等', '丙二醇生成的水更多', '丙醇生成的二氧化碳更多'],
            feedback: [
              '两瓶中碳原子总数相同，氢原子总数也相同。',
              '多一个氧原子并没有多出氢原子。',
              '两种物质每个分子都含三个碳原子。这里取的是等物质的量。',
            ],
            hints: [
              '把两列相同颜色的小球逐排对照。',
              '样品的物质的量相同，分子数也相同。',
              '完全燃烧时，每个碳生成一个二氧化碳分子，每两个氢生成一个水分子。',
            ],
            why: String.raw`两者各生成 $0.30\,\mathrm{mol}$ 二氧化碳和 $0.40\,\mathrm{mol}$ 水。原试样的质量却分别为 $6.0\,\mathrm g$ 和 $7.6\,\mathrm g$。若改为取等质量试样，结论就变了。`,
          },
        ],
      },
      derive: {
        title: '由称量值求原子个数比',
        lead: String.raw`另一份只含碳、氢、氧的纯试样质量为 $0.93\,\mathrm g$，完全燃烧生成 $1.32\,\mathrm g$ 二氧化碳和 $0.81\,\mathrm g$ 水。`,
        figure: weigh,
        steps: [
          {
            prompt: '原试样中氢原子的物质的量是多少？',
            answer: 90,
            unit: 'mmol',
            feedback: '先确认得到的是水分子还是氢原子的物质的量，再检查摩尔和毫摩尔的换算。',
            hints: [
              '看右图，一个水分子中有几个氢原子？',
              String.raw`$n(\ce{H2O})=0.81/18\,\mathrm{mol}=45\,\mathrm{mmol}$。`,
              String.raw`$n(\ce{H})=2n(\ce{H2O})$。`,
            ],
            why: String.raw`每摩尔水含 $2\,\mathrm{mol}$ 氢原子，所以有 $2\times45=90\,\mathrm{mmol}$ 氢原子，质量为 $0.090\,\mathrm g$。`,
          },
          {
            prompt: '试样中氧元素的质量是多少？',
            answer: 0.48,
            unit: 'g',
            feedback: '要扣除的是试样中碳和氢的质量。两种产物的总质量还包含后来通入的氧。',
            hints: [
              '试样只含三种元素。',
              '把碳和氢从九百三十毫克的试样总质量中扣除。',
              String.raw`$m(\ce{O})=m(\text{试样})-m(\ce{C})-m(\ce{H})$。`,
            ],
            why: String.raw`$m(\ce{O})=(0.93-0.36-0.09)\,\mathrm g=0.48\,\mathrm g$，即氧原子有 $0.030\,\mathrm{mol}$。若还含其他元素，差值就不能全算作氧。`,
          },
          {
            prompt: '质谱给出试样的相对分子质量为 62。它的分子式是什么？',
            options: [String.raw`$\ce{C2H6O2}$`, String.raw`$\ce{CH3O}$`, String.raw`$\ce{C2H6O}$`],
            feedback: [
              '三个下标都要乘同一倍数。',
              '这是最简式。还需要核对相对分子质量。',
              '碳、氧的原子个数比应保持为一比一。',
            ],
            hints: [
              '最简式只写出原子个数的最简整数比。',
              '最简式的式量只有 31。',
              '用相对分子质量除以最简式的式量，再把每个下标都乘这个倍数。',
            ],
            why: String.raw`$62/31=2$，故每个分子有两个碳、六个氢和两个氧，写成 $\ce{C2H6O2}$。这个结果还不能单独确定原子之间怎样连接。`,
          },
        ],
      },
      guide: {
        title: '换一份记录，检查可能的结构',
        lead: String.raw`仅含碳、氢、氧的有机物 X 完全燃烧，测得 $2.50\,\mathrm g$ 试样生成 $5.50\,\mathrm g$ 二氧化碳和 $1.80\,\mathrm g$ 水。`,
        figure: guide,
        steps: [
          {
            prompt: '反应实际消耗了多少氧气？',
            answer: 150,
            unit: 'mmol',
            feedback: '氧气的质量是全部产物质量与试样质量之差。用氧气分子的摩尔质量换算。',
            hints: [
              '把试样和参与反应的氧气一起看作反应物。',
              String.raw`先求 $m(\ce{O2})$，再除以 $32\,\mathrm{g/mol}$。`,
            ],
            why: String.raw`质量守恒给出 $m(\ce{O2})=(5.50+1.80-2.50)\,\mathrm g=4.80\,\mathrm g$，即 $0.150\,\mathrm{mol}$。这里求的是消耗量，不包括通入后剩余的氧气。`,
          },
          {
            prompt: '若 X 的相对分子质量为 100，哪一个分子式与全部读数相符？',
            options: [String.raw`$\ce{C5H8O2}$`, String.raw`$\ce{C5H4O2}$`, String.raw`$\ce{C6H12O}$`],
            feedback: [
              '既满足元素组成，又满足式量。',
              '水分子数只相当于氢原子数的一半。',
              '这个式量也为 100。再用燃烧给出的碳原子总数检验。',
            ],
            hints: [
              '先求出试样 X 的物质的量，再把碳、氢的物质的量分别除以它。',
              String.raw`每 $0.025\,\mathrm{mol}$ 试样中有 $0.125\,\mathrm{mol}$ 碳原子和 $0.200\,\mathrm{mol}$ 氢原子。`,
            ],
            why: String.raw`每个分子含 5 个碳和 8 个氢。剩余的相对质量为 $100-5\times12-8=32$，对应 2 个氧原子。还可用燃烧消耗的氧气量复核。`,
          },
          {
            prompt: '若 X 是链状一元羧酸，除羧基外还含什么结构？',
            options: ['一个碳碳双键', '一个碳碳三键', '只有碳碳单键'],
            feedback: [
              '羧基里的碳氧双键已经用去一份不饱和度。',
              '一个三键相当于两份不饱和度，还要计入羧基中的双键。',
              '只有一个羰基无法解释少掉的两对氢。',
            ],
            hints: [
              '只含碳、氢、氧的饱和开链分子含 5 个碳时，应有 12 个氢。',
              '每少一对氢，对应一个环或一个双键。链状条件已排除环。',
            ],
            why: String.raw`$\ce{C5H8O2}$ 的不饱和度为 $(2\times5+2-8)/2=2$。羧基占 1，两个氧都在羧基中，故还应有一个碳碳双键。双键的位置尚未确定。`,
          },
        ],
      },
    }
  }

  // C16-2. The paired arms of the carbonyl are chosen independently.
  // Integrals are in proton counts. No arbitrary predicted chemical shifts.
  {
    const arms = [
      { C: 0, H: [1], left: 'H' },
      { C: 1, H: [3], left: 'H₃C', right: 'CH₃' },
      { C: 2, H: [2, 3], left: 'H₃CCH₂', right: 'CH₂CH₃' },
      { C: 3, H: [2, 2, 3], right: 'CH₂CH₂CH₃' },
      { C: 3, H: [1, 6], right: 'CH(CH₃)₂' },
    ]
    function molecule([a, j]) {
      const left = arms[a],
        right = arms[j + 1]
      const nc = left.C + right.C + 1
      // Read from left to right. Merge symmetry-related sites before plotting.
      const integrals = left === right ? left.H.map((n) => 2 * n) : [...left.H].reverse().concat(right.H)
      return {
        left: left.left,
        right: right.right,
        formula: 'C' + chemIndex(nc) + 'H' + chemIndex(2 * nc) + 'O',
        integrals,
      }
    }
    function backbone(x, y, left, right, accent = false) {
      return g(
        x,
        y,
        bond(0, -9, 0, -31, 2, ink, 5, 2.15) +
          species(0, -41, 'O', brick, 18) +
          species(0, 0, 'C', ink, 18) +
          rep(2, (j) => {
            const dx = j ? 1 : -1
            return (
              bond(dx * 9, 0, dx * 43, 0, 1, accent ? teal : ink, 4, 2.3) +
              t(dx * 48, 6, j ? right : left, accent ? pine : ink, 16, j ? 'start' : 'end')
            )
          })
      )
    }
    function detector(values, y) {
      const max = Math.max(...values)
      return (
        screen(12, y, 336, 92, 'slate') +
        l(39, y + 60, 319, y + 60, '#92c4bf', 1.25) +
        rep(values.length, (j) => {
          const x = 39 + (280 * (j + 0.5)) / values.length,
            n = values[j],
            h = 6 * n
          return (
            crisp(
              r(x - 11, y + 60 - h, 22, h, n === max ? honey : '#38ae91') +
                r(x - 11, y + 60 - h, 22, 2, n === max ? sun : mint) +
                r(x - 10, y + 60 - h, 2, h - 1, ivory)
            ) +
            t(x, y + 55 - h, n, ivory, 14) +
            t(x, y + 79, '甲乙丙丁戊己'[j], ivory, 13)
          )
        })
      )
    }
    function analyzer(v, done) {
      const { left, right, formula, integrals } = molecule(v)
      return plate(
        '羰基两侧基团和氢谱积分。当前分子式为 ' + formula + '，各组氢数为 ' + integrals.join('、'),
        port(97) +
          screen(23, 5, 314, 85, 'jade', paper) +
          backbone(180, 70, left, right, done) +
          rep(2, (j) => hardware(33 + j * 294, 14) + hardware(33 + j * 294, 80)) +
          t(52, 32, formula, blue, 15, 'start') +
          t(307, 32, '结构简式', edge, 13, 'end') +
          detector(integrals, 115) +
          t(180, 229, '每根柱表示一组信号的积分，单位为 1 个氢', edge, 13),
        243
      )
    }
    function infrared(_, done) {
      return plate(
        '同分子式试样的红外吸收记录，只给出羰基区' + (done ? '。羰基只能限制官能团种类' : ''),
        badge(180, 23, '两种试样的分子式均为 C₄H₈O', 236) +
          rep(2, (j) => {
            const x = 20 + j * 176
            return (
              t(x + 72, 51, j ? '乙' : '甲', ink, 15) +
              screen(x, 61, 144, 95, 'slate') +
              g(
                x + 12,
                72,
                rep(4, (k) => l(0, 9 + k * 19, 120, 9 + k * 19, '#315863', 1)) +
                  p(
                    j
                      ? 'M0 11L15 10L36 12Q51 10 62 11C76 10 72 64 82 64S90 8 100 10L120 9'
                      : 'M0 10L19 11L28 9L49 11C65 12 63 60 73 60S79 8 97 10L120 9',
                    j ? '#f3cf7b' : '#85e3cb',
                    2
                  ) +
                  t(31, 47, 'C=O', ivory, 15)
              ) +
              t(x + 72, 180, done ? '可能是醛或酮' : '有羰基吸收', j ? brick : teal, 14)
            )
          }) +
          t(180, 208, '局部示意，未给出其他特征吸收', gray, 13),
        222
      )
    }
    function etherPlot(i, done) {
      // Idealised equal-width lines, 1:3:3:1 and 1:2:1. Their summed
      // heights give areas 4 and 6, even though seven lines are visible.
      const trace = (x, n, weights) =>
        g(
          x,
          0,
          rep(weights.length, (j) => {
            const u = (j - (weights.length - 1) / 2) * 11
            return p(
              'M' + (u - 5) + ' 143L' + u + ' ' + (143 - n * weights[j]) + 'L' + (u + 5) + ' 143',
              teal,
              1.95
            )
          })
        )
      const reveal = !!i || done
      return plate(
        '乙醚的简化氢谱，两个峰簇分别有四条线和三条线' + (reveal ? '。两组积分比为二比三' : ''),
        t(180, 26, 'CH₃CH₂—O—CH₂CH₃', ink, 18) +
          l(21, 143, 339, 143, edge, 1.6) +
          trace(93, 12, [1, 3, 3, 1]) +
          trace(258, 36, [1, 2, 1]) +
          (reveal
            ? dim(60, 83, 126, 83, blue, 4) +
              t(93, 70, '积分 2', blue, 14) +
              dim(231, 63, 285, 63, brick, 4) +
              t(258, 53, '积分 3', brick, 14)
            : '') +
          t(93, 167, i && done ? '4 个氢' : '左侧峰簇', blue, 14) +
          t(258, 167, i && done ? '6 个氢' : '右侧峰簇', brick, 14) +
          t(180, 199, i ? '积分取同一比例尺' : '峰位只示意，不计偶然重叠', gray, 13),
        215
      )
    }
    function compare(i, done) {
      const chain = (x, y, groups, tones) =>
        rep(groups.length, (j) => {
          const u = x + (j - (groups.length - 1) / 2) * 59
          return (
            (j ? l(u - 38, y, u - 20, y, ink, 2) : '') + species(u, y, groups[j], done ? tones[j] : ink, 16)
          )
        })
      if (!i)
        return plate(
          '正戊烷两端相同，从两端向中央比较各碳原子的环境' + (done ? '，同色标记相同环境' : ''),
          badge(180, 25, '正戊烷　C₅H₁₂', 157) +
            chain(180, 92, ['CH₃', 'CH₂', 'CH₂', 'CH₂', 'CH₃'], [teal, brick, blue, brick, teal]) +
            rep(5, (j) => t(62 + 59 * j, 123, j + 1, edge, 14)) +
            (done
              ? p('M62 74V48H298V74M121 74V64H239V74', teal, 1.7) +
                t(180, 166, 'Ⅰ　1、5 位　　Ⅱ　2、4 位　　Ⅲ　3 位', pine, 14)
              : arrow(63, 145, 148, 145, teal) + arrow(297, 145, 212, 145, teal)) +
            t(180, 201, done ? '共三种氢环境' : '从两端沿碳链依次比较', edge, 14),
          215
        )
      return plate(
        '对照正戊烷和新戊烷的碳架。分子式相同' + (done ? '，后一种的四个甲基等效' : ''),
        badge(89, 24, '正戊烷', 106) +
          badge(270, 24, '新戊烷', 106, blue, ice) +
          split(180, 14, 178) +
          p('M26 110L57 87L88 110L119 87L150 110', ink, 2.2) +
          rep(5, (k) =>
            ball(26 + k * 31, k % 2 ? 87 : 110, 7, [0, 4].includes(k) ? 'jade' : k === 2 ? 'azure' : 'clay')
          ) +
          rep(4, (k) => {
            const u = xy(271, 104, 56, 45 + 90 * k)
            return (
              bond(...xy(271, 104, 10, 45 + 90 * k), ...xy(271, 104, 46, 45 + 90 * k)) +
              species(...u, u[0] < 271 ? 'H₃C' : 'CH₃', done ? teal : ink, 15)
            )
          }) +
          species(271, 104, 'C', ink, 17) +
          t(89, 177, '积分之比 3 ∶ 2 ∶ 1', edge, 14) +
          t(270, 177, done ? '一组，12 个氢' : '氢谱有几组？', edge, 14) +
          t(180, 206, '右图只表示连接关系', gray, 13),
        220
      )
    }
    function inspect(i, done) {
      if (i === 2)
        return plate(
          '两个式量相同、结构不同的候选。对照氢谱积分' + (done ? '，乙不符合' : ''),
          rep(2, (j) => {
            const y = 63 + 95 * j
            return (
              badge(32, y - 29, j ? '乙' : '甲', 32) +
              backbone(180, y, j ? 'H₃CCH₂' : '(H₃C)₃C', j ? 'CH₂CH₂CH₃' : 'CH₃', done && !j) +
              t(
                180,
                y + 30,
                done ? (j ? '两端甲基的邻接环境不同' : '三个甲基等效，共 9 个氢') : '分子式 C₆H₁₂O',
                done && j ? brick : edge,
                13
              )
            )
          }) + t(180, 214, '试样仅两组信号，积分之比 3 ∶ 1', pine, 14),
          230
        )
      return plate(
        '未知物的三份检测记录，分子式、红外光谱和氢谱积分分别给出不同信息',
        rep(3, (j) => {
          const y = 40 + 56 * j
          return (
            panel(17, y - 19, 85, 36, ['slate', 'jade', 'ochre'][j]) +
            label(59, y + 4, ['分子式', '红外', '氢谱'][j], ink, 14) +
            t(207, y + 5, ['C₆H₁₂O', '发现 C=O 特征吸收', '仅两组，积分 3 ∶ 1'][j], ink, 15) +
            (j === i + 1 ? arrow(332, y, 306, y, teal, 2.4) : '')
          )
        }) +
          t(
            180,
            207,
            done
              ? i
                ? '12 个氢按 3 ∶ 1 分成 9 个和 3 个'
                : '先保留含羰基的候选'
              : i
                ? '两组共对应 12 个氢'
                : '先用红外信息筛选',
            pine,
            14
          ),
        223
      )
    }
    islandMissions['C16-2'] = {
      title: '白礁谱图馆',
      crew: 'tower',
      brief: '调整羰基两边的基团，找出谱图对应的物质',
      intro: '校准仪的参比液被错放了。记录里有分子式、红外吸收和氢谱积分，单看一项会把不同的瓶子混在一起。',
      observe: {
        title: '同一种吸收，能认出同一种物质吗',
        lead: '甲、乙都是链状有机物。红外光谱记录化学键的振动吸收，图中只截取了能辨认羰基的一段。',
        figure: infrared,
        steps: [
          {
            prompt: '由现有的两条证据，能得出什么结论？',
            options: ['二者都含羰基，具体结构未定', '二者必定都是醛', '二者的原子连接方式完全相同'],
            feedback: [
              '红外信号能约束结构。不同结构也可能含有相同的官能团。',
              '醛和酮中都有碳氧双键。',
              '同分异构体能有相同的分子式和同类官能团。',
            ],
            hints: ['只看题目给出的吸收区域。', '羰基的碳既可能连着一个氢，又可能两侧都连碳原子。'],
            why: String.raw`例如丁醛和 $2$-丁酮都有 $\ce{C=O}$ 且分子式相同。羰基区有特征吸收，尚不足以确定羰基的位置。还要找能反映周围环境的证据。`,
          },
        ],
      },
      operate: {
        title: '为参比液拼出羰基两侧的结构',
        lead: '先查看候选结构的分子式，再看氢谱。用柱高表示每一组的积分，柱的排列不表示化学位移。忽略偶然重叠。',
        mount: harborWorkshop({
          goal: String.raw`档案给出分子式 $\ce{C5H10O}$，分子含羰基。氢谱只有两组，较大积分与较小积分之比为 $3:2$。找出符合全部条件的结构。`,
          controls: [
            { name: '羰基左侧', labels: ['氢', '甲基', '乙基'], start: 1 },
            { name: '羰基右侧', labels: ['甲基', '乙基', '正丙基', '异丙基'], start: 3 },
          ],
          picture: analyzer,
          meters: (v) => [
            ['分子式', molecule(v).formula],
            ['等效氢分组', molecule(v).integrals.length + ' 组'],
          ],
          check: (v) => {
            const { formula, integrals } = molecule(v)
            if (formula !== 'C₅H₁₀O') return '先对齐分子式。羰基自身也包含一个碳原子。'
            if (integrals.length !== 2) return '碳数已经符合。看看哪两个基团能让羰基两边的氢成对等效。'
            return (
              Math.max(...integrals) / Math.min(...integrals) === 1.5 ||
              '两组积分的比值还不对。检查每组对应的氢数。'
            )
          },
          hints: [
            '固定一组结果，换掉一侧的基团，观察哪几组合并了。',
            '羰基以外还需四个碳。试试不同的分配方式。',
            '左右两侧的基团相同时，从羰基向外对照同一位置的氢。',
          ],
          pass: '两边各为一个乙基，结构为 3-戊酮。两个甲基等效，两个亚甲基也等效。两组分别有 6 个氢和 4 个氢。',
          submit: '核对三项证据',
        }),
      },
      discover: {
        title: '一组信号里能有几条峰线',
        lead: '乙醚的氢谱中，靠近的一簇线可以来自同一种氢。图中两簇信号互不重叠，忽略其他微小信号。',
        figure: etherPlot,
        steps: [
          {
            prompt: '按分子结构判断，图中七条峰线对应几种氢环境？',
            answer: 2,
            unit: '种',
            feedback: '先找互相等效的乙基。峰线发生裂分时，一簇线仍可能是同一种氢给出的信号。',
            hints: [
              '以氧为中心，比较两边乙基的对应位置。',
              '连在氧上的亚甲基彼此等效，两端的甲基也彼此等效。',
            ],
            why: '分子左右两端的乙基相同。两个亚甲基上的氢属于一组，两个甲基上的氢属于另一组。相邻氢引起裂分时，判断环境种数要按峰簇分组。',
          },
          {
            prompt: '左、右两簇峰的积分之比为 2∶3。左簇对应多少个氢？',
            answer: 4,
            unit: '个',
            feedback: '积分给出的是比值，还要按分子的总氢数把各份换算成实际氢数。',
            hints: ['乙醚共有 10 个氢。', '将十个氢按二比三分配。不要按峰线条数或最高峰的高度分配。'],
            why: String.raw`左簇对应 $10\times2/(2+3)=4$ 个氢，来自两个亚甲基。右簇对应两个甲基的 6 个氢。积分反映整组峰的面积。`,
          },
        ],
      },
      derive: {
        title: '把对称位置合并成一组',
        lead: '按高中常用模型，用原子连接关系和分子的对称性判断。先比较氢连着哪一个碳，再沿碳链往外看。',
        figure: compare,
        steps: [
          {
            prompt: '正戊烷的 2、3、4 位都是亚甲基。哪些位置的氢应合并？',
            options: ['2 位和 4 位合并，3 位单列', '三个亚甲基全部合并', '三个亚甲基分别单列'],
            feedback: [
              '从连接环境看，2 位和 4 位能互换。',
              '看每个亚甲基的两个近邻。3 位旁边有没有甲基？',
              '试把碳链从另一端编号。2 位和 4 位的邻接关系一样。',
            ],
            hints: [
              '将纸面上的碳链左右反过来读。',
              '2、4 位都挨着一个甲基和一个亚甲基，3 位挨着两个亚甲基。',
            ],
            why: '正戊烷的氢按个数分为 6、4、2 三组。判断等效氢要比较周围完整的连接环境，只看基团的名称会把不同环境合并。',
          },
          {
            prompt: '将同样五个碳连成新戊烷的骨架。忽略裂分，氢谱有几组信号？',
            answer: 1,
            unit: '组',
            feedback: '中心碳已经和四个碳相连。先判断它自身是否还有氢，再比较四周。',
            hints: [
              '图中的四个甲基都通过同一个中心碳互相连接。',
              '实际分子中，中心碳的四个键指向四面体的四个顶点，四种方向地位相同。',
            ],
            why: '中心碳上没有氢。四个甲基互相等效，十二个氢只有一种环境。正戊烷和新戊烷相对分子质量相同，氢谱却明显不同。',
          },
        ],
      },
      guide: {
        title: '为一份未知谱图签发鉴定结论',
        lead: '未知物为链状有机物。氢谱按完整的峰组计数，不考虑信号偶然重叠。',
        figure: inspect,
        steps: [
          {
            prompt: '已知只有一个氧原子且有羰基特征吸收，候选应限于哪一类？',
            options: ['醛或酮', '醇或醚', '羧酸或酯'],
            feedback: ['两类都能用一个氧构成羰基。', '醇和醚的氧只形成单键。', '羧基和酯基至少需要两个氧。'],
            hints: ['先核对每种官能团需要的氧原子数。', '还要使这一个氧与碳形成双键。'],
            why: '一个氧已被羰基占用。又因为分子只有一份不饱和度，链上其余碳碳键都是单键。',
          },
          {
            prompt: '积分较大的一组对应多少个氢？',
            answer: 9,
            unit: '个',
            feedback: '把总氢数按三比一分，不要只读出比值中的数字。',
            hints: ['两组积分共四份。', '一份相当于十二个氢的四分之一。'],
            why: '较大的一组占总数的四分之三。它可能来自三个互相等效的甲基。',
          },
          {
            prompt: '甲、乙都含羰基且分子式相同，哪一个符合氢谱？',
            options: ['只有甲符合', '只有乙符合', '两者都符合'],
            feedback: [
              '甲中羰基一侧连着三个等效甲基所在的同一个碳。',
              '乙中羰基两侧的碳链长短不同，两端的甲基不能合并。',
              '逐一检查亚甲基。它们也含氢，可能产生额外的信号。',
            ],
            hints: ['先找能够提供九个等效氢的结构。', '乙中的两端甲基离羰基的距离是否相同？'],
            why: String.raw`甲的 $\ce{(CH3)3C\bond{-}}$ 提供 9 个等效氢，直接与羰基相连的甲基提供另 3 个氢。乙有多种亚甲基和两种甲基环境，信号超过两组。`,
          },
        ],
      },
    }
  }

  // C16-3. The extraction model assumes immiscible phases, constant
  // distribution ratios, fresh solvent and sufficient equilibration per pass.
  {
    const draws = [1, 2, 4],
      solvents = [
        { name: 'P', d: 1.18, k: 4 },
        { name: 'Q', d: 0.84, k: 2 },
      ]
    function extract([a, b, c]) {
      const { d, k, name } = solvents[a],
        n = draws[b],
        vol = 20 / n
      const heavy = d > 1,
        selected = heavy === !!c
      const fraction = 40 / (40 + k * vol)
      const remaining = 100 * fraction ** n
      return { name, d, k, n, vol, heavy, selected, remaining, fraction }
    }
    function column(x, bottom, above, below, solventBelow, selected = -1) {
      const h = 108,
        w = 52
      return g(
        x,
        bottom,
        crisp(
          r(-w / 2, -h, w, h, glass) +
            r(-w / 2 + 2, -h + 2, w - 4, h - 5, clear) +
            r(-24, -below, 48, below - 2, solventBelow ? '#e7ac65' : '#97dcec') +
            r(-24, -above - below, 48, above, solventBelow ? '#97dcec' : '#e7ac65') +
            r(-24, -below, 48, 1.5, edge) +
            r(-24, -above - below, 48, 1.25, edge) +
            r(-20, -h + 7, 3, h - 16, white) +
            r(18, -h + 4, 3, h - 11, shade) +
            panel(-29, 0, 58, 7, 'slate') +
            panel(-29, -h - 2, 58, 7, 'slate') +
            rep(9, (j) => r(22 - (j % 2 ? 5 : 11), -10 - 10 * j, j % 2 ? 5 : 11, 1, edge))
        ) +
          (selected < 0
            ? ''
            : arrow(
                -44,
                selected ? -below / 2 : -below - above / 2,
                -28,
                selected ? -below / 2 : -below - above / 2,
                brick,
                2.2,
                6
              ))
      )
    }
    function before(_, done) {
      return plate(
        '同一容器加水前后，界面和上液面都上升一个大格' + (done ? '，原下层为水相' : ''),
        badge(83, 24, '加水前', 104) +
          badge(272, 24, '加水后静置', 123) +
          column(83, 164, 40, 40, false) +
          column(272, 164, 40, 60, false) +
          rep(2, (j) => {
            const y = j ? 124 : 84
            return (
              dash(110, y, 137, y, gray, 1.2) +
              dash(218, y - 20, 245, y - 20, gray, 1.2) +
              arrow(140, y, 215, y - 20, teal, 1.8, 7) +
              label(177, y - 18, j ? '界面' : '上液面', edge, 13)
            )
          }) +
          t(180, 204, done ? '下层体积增加，上层体积不变' : '两次读数使用同一刻度', pine, 14),
        220
      )
    }
    function station(v, done) {
      const { n, vol, heavy, selected } = extract(v)
      const high = heavy ? 40 : vol,
        low = heavy ? vol : 40
      const trays = selected ? n : 1
      const total = selected ? 20 : 40
      return plate(
        '末次静置。上层 ' +
          high +
          ' mL，下层 ' +
          low +
          ' mL。右图暂存所选的一相。' +
          (done ? '已核对回收量。' : ''),
        port(150) +
          badge(90, 24, '末次静置', 117, ink, ivory) +
          badge(269, 24, '暂存所选的一相', 152, ink, ivory) +
          column(56, 143, 1.65 * high, 1.65 * low, heavy, v[2]) +
          rep(2, (j) => {
            const y = j ? 143 - (1.65 * low) / 2 : 143 - 1.65 * (low + high / 2)
            return (
              l(83, y, 104, 69 + j * 42, edge, 1.55) +
              label(139, 74 + j * 42, (j ? '下 ' : '上 ') + (j ? low : high) + ' mL', ink, 13)
            )
          }) +
          arrow(171, 90, 196, 90, ink, 2, 7) +
          rep(trays, (j) => {
            const x = 271 + (j - (trays - 1) / 2) * 37
            return (
              tube(x, 147, selected ? '#e7ac65' : '#97dcec', 91, 27, (total / trays) * 0.02) +
              panel(x - 15, 48, 30, 11, 'slate')
            )
          }) +
          r(198, 117, 147, 6, edge) +
          r(200, 118, 143, 2, rim) +
          rep(2, (j) => panel(195 + 146 * j, 113, 8, 37, 'sand')) +
          t(85, 185, '每次取 ' + vol + ' mL', ink, 14) +
          t(270, 185, '共暂存 ' + total + ' mL', ink, 14) +
          t(180, 213, done ? '取出萃取剂层，回收量达标' : '左侧为液柱示意，颜色只区分两相', edge, 13),
        227
      )
    }
    function compare(i, done) {
      if (i)
        return plate(
          '第一次萃取后，水相与新鲜萃取剂或原萃取液接触的两组对照',
          badge(180, 25, '水相 40 mL，仍有 50 mg 色素', 236) +
            split(180, 45, 129) +
            rep(2, (j) => {
              const x = 90 + 180 * j
              return (
                t(x, 58, j ? '倒回原萃取液' : '换新萃取剂', ink, 14) +
                vessel(
                  x,
                  145,
                  86,
                  79,
                  0.94,
                  '#97dcec',
                  r(2, 62, 82, 15, j ? '#f0ad62' : '#ffecc8') + l(2, 62, 84, 62, edge, 1.2),
                  false
                ) +
                label(x, 106, '水相 50 mg', blue, 13) +
                label(x, 140, j ? '已有 50 mg' : '色素 0 mg', brick, 13) +
                arrow(x, 151, x, 173, teal, 1.8) +
                t(x, 192, j ? (done ? '水相仍有 50 mg' : '水相还剩多少？') : '水相剩 25 mg', edge, 14)
              )
            }) +
            t(180, 216, '两组使用的萃取剂 P 均为 10 mL', gray, 13),
          228
        )
      return plate(
        '同样的水相和同样总量的萃取剂，比较一次和两次萃取后的残留量',
        badge(180, 25, '水相开始时含有 100 mg 色素', 238) +
          rep(2, (j) => {
            const y = 68 + 72 * j
            return (
              t(19, y + 5, j ? '每次 10 mL，共两次' : '一次用完 20 mL', ink, 14, 'start') +
              rep(j + 1, (k) => {
                const u = 165 + k * 81
                return (
                  arrow(u, y, u + 64, y, teal, 1.8) + t(u + 31, y - 11, j ? '减半' : '剩三分之一', edge, 13)
                )
              }) +
              (j && !done
                ? dash(22, y + 22, 284, y + 22, gray, 1.3)
                : meterBar(22, y + 17, 262, j ? 0.25 : 1 / 3, j ? teal : blue)) +
              t(335, y + 28, j ? (done ? '25' : '？') : '33.3', j ? pine : blue, 14, 'end')
            )
          }) +
          t(180, 208, '色条表示水相中剩余的色素质量，单位 mg', edge, 13),
        228
      )
    }
    function partition(i, done) {
      if (!i)
        return plate(
          '分配比规定为两相中色素浓度之比，萃取剂为十毫升，水相为六十毫升',
          badge(180, 25, '萃取剂中的浓度是水相的 3 倍', 245) +
            rep(2, (j) => {
              const x = 92 + 176 * j
              return (
                vessel(x, 139, 105, 92, j ? 0.78 : 0.13, j ? '#97dcec' : '#e7ac65', '', false) +
                t(x, 164, j ? '水相  60 mL' : '萃取剂  10 mL', ink, 14) +
                t(x, 188, j ? '色素浓度 c' : '色素浓度 3c', j ? blue : brick, 14)
              )
            }) +
            split(180, 40, 144) +
            t(180, 214, done ? '质量比为 30c ∶ 60c = 1 ∶ 2' : '用质量浓度乘体积', pine, 14),
          228
        )
      return plate(
        '连续三次使用新鲜萃取剂，水相色素质量逐次减少' + (done ? '，最后剩余 24 毫克' : ''),
        badge(180, 24, '每次水相留下原有色素的三分之二', 264) +
          rep(4, (j) => {
            const x = 46 + j * 89,
              h = 81 * (2 / 3) ** j
            return (
              (j ? arrow(x - 56, 117, x - 33, 117, teal, 1.7, 6) : '') +
              t(x, 57, j ? '第 ' + j + ' 次' : '开始', edge, 14) +
              r(x - 25, 73, 50, 86, line) +
              (done || j < 2
                ? r(x - 25, 159 - h, 50, h, blue) + r(x - 22, 161 - h, 44, 2, ice)
                : dash(x - 25, 159, x + 25, 159, edge, 1.5)) +
              t(x, 184, done || j < 2 ? Math.round(h) + ' mg' : '？', ink, 15)
            )
          }) +
          t(180, 214, done ? '81 × (2/3)³ = 24' : '每次都按当时的剩余量计算', pine, 14),
        228
      )
    }
    function purify(i, done) {
      return plate(
        '粗品重结晶的质量变化，按纯物质追踪' + (done ? '，已核算本步结果' : ''),
        badge(180, 23, '理论产量 10.0 g', 167) +
          deposit(50, 113, '#f8da94') +
          arrow(89, 87, 137, 87) +
          label(113, 72, '热溶', edge, 13) +
          vessel(180, 116, 73, 65, 0.78, '#f8eab2', '', false) +
          arrow(222, 87, 268, 87) +
          label(245, 72, '冷却', edge, 13) +
          vessel(310, 116, 71, 65, 0.78, '#e9f1de', sediment(5, 61, 61, 21, '#ffdb85', '#ca8c32'), false) +
          t(51, 142, '粗品 9.0 g', ink, 14) +
          t(51, 164, '纯度 80%', edge, 14) +
          t(182, 142, '水 40.0 g', ink, 14) +
          t(182, 164, i || done ? '溶入 7.2 g' : '目标物 ？', pine, 14) +
          t(308, 142, '母液', ink, 14) +
          t(308, 164, i >= 2 || (done && i) ? '含 1.2 g' : '仍溶有目标物', edge, 13) +
          l(15, 181, 345, 181, light, 1.4) +
          t(
            180,
            208,
            i === 2
              ? done
                ? '产率 6.0 ÷ 10.0 = 60%'
                : '干燥后得到 6.0 g 纯晶体'
              : i
                ? '冷却时溶解度为 3.0 g / 100 g 水'
                : '杂质始终留在溶液中',
            pine,
            14
          ),
        222
      )
    }
    function deposit(x, y, color) {
      return g(
        x,
        y,
        sediment(-28, -6, 56, 25, color, '#cd954a') +
          crisp(f('M-35 -10h5v4h60v-4h5v6h-5v4h-60v-4h-5Z', glass) + r(-24, -5, 38, 1, ivory))
      )
    }
    islandMissions['C16-3'] = {
      title: '潮池分离站',
      crew: 'pilot',
      brief: '限量使用萃取剂，回收档案用的色素',
      intro: '潮水浸湿了航图印刷房，水中混入一批可回收色素。港口只剩一小瓶萃取剂，怎样分配才能多收回一些？',
      observe: {
        title: '哪一层会随加水而变厚',
        lead: '两液层互不相溶且都不与水反应，其中一层是水相。在等截面容器中加少量水，静置后记录液面。',
        figure: before,
        steps: [
          {
            prompt: '原来哪一层是水相？',
            options: ['下层', '上层', '两层都是水相'],
            feedback: [
              '下层增厚了一格。',
              '上液面升高了，但还要比较上层自己的厚度。',
              '两相互不相溶，若都是水相就会合为一层。',
            ],
            hints: ['用两条边界之间的距离表示一层的厚度。', '上液面和界面上升的高度相同。哪层厚度没有变？'],
            why: '界面升高说明下层体积增加。上层被整体抬高，厚度没变。分液时要先判断目标物在哪一相，再根据密度或加水实验定位。',
          },
        ],
      },
      operate: {
        title: '把二十毫升萃取剂分几次用',
        lead: String.raw`$40\,\mathrm{mL}$ 水相含 $100\,\mathrm{mg}$ 色素。两种萃取剂均与水不互溶。每次充分萃取后分离两相，换用新鲜萃取剂，水相体积不变。`,
        mount: harborWorkshop({
          goal: String.raw`用完 $20\,\mathrm{mL}$ 萃取剂，取对液层，合并的萃取剂中至少应有 $80\,\mathrm{mg}$ 色素。水相密度按 $1.00\,\mathrm{g/mL}$ 计。`,
          controls: [
            { name: '萃取剂', labels: ['P', 'Q'], start: 1 },
            { name: '等分使用', labels: ['一次', '两次', '四次'] },
            { name: '暂存对应的液相', labels: ['上层', '下层'] },
          ],
          picture: station,
          meters: (v) => {
            const { k, d, remaining } = extract(v)
            return [
              ['萃取剂密度', d.toFixed(2) + ' g/mL'],
              ['分配比', k],
              ['水相剩余', remaining.toFixed(1) + ' mg'],
              ['总用量', '20 mL'],
            ]
          },
          check: (v) => {
            const { selected, remaining } = extract(v)
            if (!selected) return '暂存的是水相。比较两种液体的密度，或核对暂存液的体积。'
            if (remaining > 20)
              return String.raw`液层选对了。还要让水相中的色素不超过 $20\,\mathrm{mg}$，试着比较不同的次数和萃取剂。`
            return true
          },
          hints: [
            '先固定读数，保持次数不变，更换萃取剂。分配比是平衡时萃取剂与水相中色素的浓度之比。',
            '用同一萃取剂，把一次用完与等分后多次使用作比较。',
            '密度大的液体在下层。色素回收量等于起始量减去水相剩余量。',
          ],
          pass: String.raw`P 在下层。每次取 $5\,\mathrm{mL}$ 新鲜 P，连续四次后，水相约剩 $19.8\,\mathrm{mg}$，合并的萃取剂约含 $80.2\,\mathrm{mg}$ 色素。`,
          submit: '验收萃取液',
        }),
      },
      discover: {
        title: '总用量相同，为何分两次效果更好',
        lead: String.raw`保持温度和水相体积不变，用萃取剂 P 比较两种分配方案。一次用 $20\,\mathrm{mL}$ 时水中剩三分之一，每次用 $10\,\mathrm{mL}$ 时水中剩当次的一半。`,
        figure: compare,
        steps: [
          {
            prompt: '两次萃取结束后，水相中还剩多少毫克色素？',
            answer: 25,
            unit: 'mg',
            hints: [
              String.raw`初始量为 $100\,\mathrm{mg}$。第一次用一半萃取剂后，先记下水相中的剩余量。`,
              '第二次又留下当时的一半。',
            ],
            feedback: '第二次萃取的对象是第一次分液后留下的水相。两次提取量不相等。',
            why: String.raw`两次剩余量依次为 $50\,\mathrm{mg}$、$25\,\mathrm{mg}$。相同总用量下，分两次用比一次用完多提取约 $8.3\,\mathrm{mg}$。`,
          },
          {
            prompt: '如果把第一次分出的萃取液原样倒回去，再充分振荡一次，为什么不能再提走一半？',
            options: [
              '两相已经达到分配平衡',
              '第一次萃取后，色素完全转化成了别的物质',
              '分层后任何溶质都不能在两相间移动',
            ],
            feedback: [
              '原来的两相重新接触，条件没有变化。',
              '题中只发生分配，没有化学反应。',
              '达到平衡时，微粒仍可在两相之间交换。',
            ],
            hints: [
              '第二次接触的若是原来的萃取液，它已经含有色素。',
              '保持温度、两相体积和总组成不变，重新达到平衡时的浓度比会变吗？',
            ],
            why: '使用新鲜萃取剂时，它起初不含色素，可以继续从水中带走色素。把原来平衡的两相重新混合，平衡时的分配量不变。',
          },
        ],
      },
      derive: {
        title: '从浓度比求一次萃取的剩余比例',
        lead: String.raw`另一种色素在两相间达到平衡时，萃取剂与水相中的质量浓度之比恒为三比一。每次用 $10\,\mathrm{mL}$ 萃取剂处理 $60\,\mathrm{mL}$ 水相。`,
        figure: partition,
        steps: [
          {
            prompt: '一次萃取后，萃取剂与水相中色素的质量比为多少？',
            options: ['1∶2', '3∶1', '1∶6'],
            hints: [
              '浓度是单位体积中所含的量。',
              String.raw`两相的色素质量分别与 $3\times10$ 和 $1\times60$ 成正比。`,
            ],
            feedback: [
              '浓度与体积都要计入。',
              '这是浓度比。两相的体积相同吗？',
              '这是体积比。两相的浓度也不同。',
            ],
            why: String.raw`取水相中色素的质量浓度为 $c$。两相中色素的质量比为 $(3c\times10):(c\times60)=1:2$，故水相留有当次总量的 $\frac23$。`,
          },
          {
            prompt: String.raw`起初有 $81\,\mathrm{mg}$ 色素，连续用新鲜萃取剂萃取三次，水相还剩多少？`,
            answer: 24,
            unit: 'mg',
            hints: ['每次萃取后，把剩余质量当作下一次的起始量。', '剩余比例连乘三次，每个因数都是三分之二。'],
            feedback: '题目要的是剩余量。一次取走三分之一，就留下三分之二。',
            why: String.raw`剩余质量依次为 $54\,\mathrm{mg}$、$36\,\mathrm{mg}$ 和 $24\,\mathrm{mg}$。恒定的是每次剩余的比例。`,
          },
        ],
      },
      guide: {
        title: '换成结晶提纯，产率的分母是什么',
        lead: String.raw`某产品理论产量为 $10.0\,\mathrm{g}$。所得粗品用 $40.0\,\mathrm{g}$ 水加热溶解再冷却，忽略蒸发和洗涤损失。析出物是无水纯晶体。`,
        figure: purify,
        steps: [
          {
            prompt: '加热后粗品完全溶解，溶液中有多少克目标物？',
            answer: 7.2,
            unit: 'g',
            hints: ['粗品中有杂质。', '目标物质量等于粗品质量乘纯度。'],
            feedback: '不要把理论产量或粗品总质量都当成已得到的纯产品质量。',
            why: String.raw`粗品 $9.0\,\mathrm g$，纯度 $80\%$，其中含目标物 $9.0\times80\%\,\mathrm g=7.2\,\mathrm g$。其余 $1.8\,\mathrm g$ 是杂质。`,
          },
          {
            prompt: String.raw`冷却后，目标物的溶解度为每 $100\,\mathrm{g}$ 水溶解 $3.0\,\mathrm{g}$。达到饱和时能析出多少克晶体？`,
            answer: 6,
            unit: 'g',
            hints: [
              String.raw`先求 $40.0\,\mathrm{g}$ 水在这一温度下能保留多少目标物。`,
              '用原有目标物质量减去留在母液中的质量。',
            ],
            feedback: '溶解度对应水的质量。求析出量时还要扣除留在母液中的目标物。',
            why: String.raw`母液中保留 $3.0\times0.40\,\mathrm g=1.2\,\mathrm g$。其余 $(7.2-1.2)\,\mathrm g=6.0\,\mathrm g$ 以晶体析出。`,
          },
          {
            prompt: '过滤并干燥后，这批纯晶体的总产率为百分之几？',
            answer: 60,
            unit: '%',
            hints: ['产率与提纯这一步的回收率不同。', '分母取原反应的理论产量。'],
            feedback: '分子是最终得到的纯产品质量。分母要回到反应起点确定。',
            why: String.raw`总产率为 $6.0/10.0\times100\%=60\%$。若只问重结晶的回收率，才用 $7.2\,\mathrm g$ 作分母。晶体未干燥会使结果偏高。`,
          },
        ],
      },
    }
  }

  // C17-1. Move the sixth carbon and compare two distinctly marked sites.
  // An alkane's carbon skeleton is a tree. Sorting children at *every*
  // branch tests the two rooted structures independently of drawing order.
  {
    const letters = 'ABCDEF'
    const unit = (h) => (h ? 'CH' + chemIndex(h) : 'C')
    function tree(edges) {
      const adjacent = Array.from({ length: edges.length + 1 }, () => [])
      edges.forEach(([u, v]) => {
        adjacent[u].push(v)
        adjacent[v].push(u)
      })
      const h = adjacent.map((a) => 4 - a.length)
      const visit = (u, from, make) =>
        make(adjacent[u].filter((v) => v !== from).map((v) => visit(v, u, make)))
      const signature = (u) => visit(u, -1, (a) => '(' + a.sort().join('') + ')')
      const height = (u) => visit(u, -1, (a) => 1 + Math.max(0, ...a))
      const longest = Math.max(...adjacent.map((_, u) => height(u)))
      function distance(u, target, from = -1) {
        return u === target
          ? 0
          : 1 + Math.min(...adjacent[u].filter((v) => v !== from).map((v) => distance(v, target, u)))
      }
      return { adjacent, h, signature, longest, distance }
    }
    const chain = (n) => Array.from({ length: n - 1 }, (_, j) => [j, j + 1])
    function model([a, b]) {
      const edges = [...chain(4), [1, 4], [a, 5]],
        target = b + 1
      const { h, adjacent, signature, longest, distance } = tree(edges)
      const same = signature(0) === signature(target)
      return { edges, h, adjacent, target, same, longest, gap: distance(0, target) }
    }
    function nodes(points, edges, h, focus = [], marked = false) {
      return (
        edges.map(([u, v]) => l(...points[u], ...points[v], edge, 3)).join('') +
        points
          .map(([x, y], k) => {
            const col = focus[k] || ink
            if (marked)
              return g(
                x,
                y,
                crisp(
                  chip(-31, -16, 62, 32, col, 4) +
                    chip(-29, -14, 58, 28, paper, 3) +
                    r(-29, -12, 19, 24, col) +
                    r(-27, -11, 2, 4, mint)
                ) +
                  t(-20, 5, letters[k], ivory, 14) +
                  t(10, 5, unit(h[k]), col, 15)
              )
            const shift = (k ? 1 : -1) * (h[k] === 0 ? 0 : h[k] === 1 ? 6 : 9)
            return (
              chip(x + shift - 11 - Math.abs(shift), y - 12, 22 + 2 * Math.abs(shift), 24, paper) +
              t(x + shift, y + 5, k ? unit(h[k]) : 'H₃C', col, 16)
            )
          })
          .join('')
      )
    }
    function scanner(v, done) {
      const { edges, h, adjacent, target, same } = model(v)
      const x = (k) => 54 + 84 * k
      const points = [
        [54, 87],
        [138, 87],
        [222, 87],
        [306, 87],
        [138, 34],
        [x(v[0]), 140],
      ]
      const focus = h.map((_, k) => (k === 0 ? pine : k === target ? (done ? pine : brick) : edge))
      const read = (j) =>
        adjacent[j]
          .map((k) => unit(h[k]))
          .sort()
          .join('、')
      const selected = letters[target]
      return plate(
        '六碳烷烃模型。E 接 B，F 接 ' +
          letters[v[0]] +
          '。比较 A 与 ' +
          selected +
          ' 两个位置' +
          (done && same ? '。两种取代给出同一构造' : ''),
        screen(6, 3, 348, 169, 'azure', paper) +
          rep(4, (k) => hardware(k % 2 ? 343 : 17, k < 2 ? 14 : 160)) +
          nodes(points, edges, h, focus, true) +
          badge(263, 35, 'C₆H₁₄', 100, plum, lilac, 16) +
          rep(2, (j) => {
            const k = j ? target : 0,
              x = 9 + 173 * j
            return (
              screen(x, 179, 169, 61, j ? 'ochre' : 'jade') +
              t(x + 84, 201, '与 ' + letters[k] + ' 直接相连的碳', j ? '#ffdb8d' : '#9df1d7', 13) +
              t(x + 84, 225, read(k), ivory, 14)
            )
          }),
        246
      )
    }
    function chloride(_, done) {
      return plate(
        '两张丁烷一氯取代后的结构卡，图中书写的左右方向不同' + (done ? '。反向读，两张卡完全相同' : ''),
        badge(180, 23, '每次更换一个氢，只比较构造', 242) +
          rep(2, (j) => {
            const y = 78 + j * 82,
              k = j ? 2 : 1
            return (
              badge(24, y + 4, j ? '乙' : '甲', 30, j ? plum : pine, j ? lilac : fog) +
              rep(4, (a) => {
                const x = 69 + 79 * a
                return (
                  (a ? bond(x - 56, y, x - 23, y) : '') +
                  t(x, y + 5, a === 0 ? 'H₃C' : a === 3 ? 'CH₃' : a === k ? 'CH' : 'CH₂', ink, 16) +
                  (a === k
                    ? bond(x, y - 10, x, y - 26, 1, brick) + species(x, y - 35, 'Cl', brick, 16)
                    : '') +
                  (done ? t(x, y + 24, j ? 4 - a : a + 1, teal, 13) : '')
                )
              })
            )
          }) +
          t(180, 213, done ? '两次编号，氯都在 2 位' : '试着从另一端读碳链', edge, 14),
        227
      )
    }
    function four(i, done) {
      const pts = [
        [55, 104],
        [138, 104],
        [221, 104],
        [304, 104],
        [138, 51],
        [138, 157],
      ]
      const { h, edges } = model([1, 0])
      const colors = letters
        .split('')
        .map((c) =>
          !done ? edge : i ? ('AEF'.includes(c) ? pine : c === 'D' ? brick : edge) : c === 'B' ? brick : edge
        )
      return plate(
        '六碳骨架。B 同时连着 A、C、E、F，C 再连 D' + (done ? (i ? '。A、E、F 等效' : '。B 不连氢') : ''),
        t(180, 21, '2,2-二甲基丁烷', ink, 15) +
          nodes(pts, edges, h, colors, true) +
          (done && !i ? badge(268, 54, '四个单键', 105, brick, warm) : '') +
          t(
            180,
            209,
            done
              ? i
                ? '同接 B 的三个甲基等效，D 接在 C 上'
                : 'B 的四个价键已全部用于连接碳'
              : i
                ? '比较四个甲基所接的碳'
                : '每个碳共形成四个共价键',
            pine,
            14
          ),
        225
      )
    }
    function count(i, done) {
      const pts = [
        [44, 107],
        [112, 107],
        [180, 107],
        [248, 107],
        [316, 107],
        [112, 52],
        [248, 52],
      ]
      const edges = [...chain(5), [1, 5], [3, 6]],
        { h } = tree(edges)
      const colors = h.map((k) =>
        done || i > 0 ? (k === 3 ? pine : i === 2 && done ? (k === 2 ? plum : brick) : ink) : ink
      )
      return plate(
        '2,4-二甲基戊烷的连接图。横排五个碳，在第二、第四个碳上各连一个甲基' +
          (done ? '。' + ['四个甲基等效', '两个分支碳分别带一个氢', '三类氢共十六个'][i] : ''),
        t(180, 21, '2,4-二甲基戊烷　C₇H₁₆', edge, 15) +
          nodes(pts, edges, h, colors) +
          (i || done
            ? rep(2, (k) => p('M' + (k ? 316 : 44) + ' 90V52H' + (k ? 272 : 88), teal, 1.5, 'none', '4 4'))
            : '') +
          rep(5, (j) => t(44 + 68 * j, 136, j + 1, gray, 13)) +
          rep(3, (k) => {
            const x = 60 + 120 * k,
              known = done ? i >= k : i > k
            return (
              badge(
                x,
                166,
                ['甲基', '次甲基', '亚甲基'][k],
                93,
                [pine, brick, plum][k],
                [fog, warm, lilac][k]
              ) + t(x, 198, known ? [12, 2, 2][k] + ' 个氢' : '？', [pine, brick, plum][k], 15)
            )
          }),
        217
      )
    }
    function choose(i, done) {
      if (!i)
        return plate(
          '直链五个碳，另有两个碳待连接，最长链需保持为五个碳',
          badge(180, 24, 'C₇H₁₆　有一个碳直接连四个碳', 254) +
            rep(5, (k) => {
              const x = 42 + 69 * k
              return (
                (k ? bond(x - 54, 97, x - 15, 97, 1, ink, 4, 3) : '') +
                ball(x, 97, 13, 'slate') +
                t(x, 132, k + 1, edge, 14)
              )
            }) +
            rep(2, (k) => {
              const x = 146 + 68 * k
              return ball(x, 171, 12, 'jade') + t(x, 202, '待接碳', pine, 14)
            }) +
            (done
              ? rep(3, (k) => arrow(111 + 69 * k, 52, 111 + 69 * k, 78, teal, 1.9)) +
                t(180, 223, '应接到同一个内侧碳上', pine, 14)
              : t(180, 66, '只画碳骨架，球表示碳原子', gray, 14)),
          236
        )
      const edges = (j) => [...chain(5), [j + 1, 5], [j + 1, 6]]
      return plate(
        '甲、乙是最长链为五个碳的两种骨架。甲有两个甲基接在二号碳，乙接在三号碳' +
          (done ? (i === 1 ? '。乙中与中心碳直接相连的两个甲基等效' : '。甲有四种氢环境，乙有三种') : ''),
        rep(2, (j) => {
          const y = 57 + j * 108,
            x = 115 + j * 65
          const pts = [
            [50, y],
            [115, y],
            [180, y],
            [245, y],
            [310, y],
            [x, y - 34],
            [x, y + 34],
          ]
          const graph = tree(edges(j))
          const groups = graph.h.map((h, k) =>
            !h
              ? ink
              : !done || (!j && i === 1)
                ? ink
                : j
                  ? k > 4
                    ? teal
                    : h === 2
                      ? plum
                      : brick
                  : [teal, ink, blue, plum, brick, teal, teal][k]
          )
          return (
            badge(31, y - 24, j ? '乙' : '甲', 30, j ? plum : pine, j ? lilac : fog) +
            nodes(pts, edges(j), graph.h, groups) +
            t(
              260,
              y + 38,
              done
                ? j
                  ? '两条乙基等效'
                  : i === 2
                    ? '两个亚甲基不等效'
                    : '2,2-二甲基戊烷'
                : j
                  ? '3,3-二甲基戊烷'
                  : '2,2-二甲基戊烷',
              edge,
              13
            )
          )
        }) +
          dash(18, 110, 342, 110, line, 1.5) +
          t(
            180,
            232,
            done
              ? i === 1
                ? '乙中，甲基要分为两类'
                : '甲有四类氢，乙有三类氢'
              : i === 1
                ? '乙中四个甲基完全等效吗？'
                : '逐个比较甲基与亚甲基的环境',
            pine,
            14
          ),
        246
      )
    }
    islandMissions['C17-1'] = {
      title: '棱镜标本库',
      crew: 'belt',
      brief: '调整六碳骨架，找出应归为同类的取代标记',
      intro: '标本库的扫描器把左右翻过来的结构又登记了一遍。先让它识别同一种构造，再清点真正需要的格子。',
      observe: {
        title: '翻过来的结构卡会占两个格子吗',
        lead: '只比较原子之间的连接关系，暂不区分立体异构。图中的氯各替换了丁烷分子中的一个氢。',
        figure: chloride,
        steps: [
          {
            prompt: '甲、乙两张卡应当怎样归档？',
            options: ['合并，表示同一构造', '分开，氯分别连在两个不同位置', '分开，碳骨架不同'],
            feedback: [
              '将乙反向编号，氯取代的位置就能与甲重合。',
              '从离氯近的一端分别编号，再看位置是否仍不同。',
              '两张卡都能找到完整、无分支的四碳链。',
            ],
            hints: ['纸面的左端不一定是编号的起点。', '两次都从氯所连的碳更靠近的那一端开始。'],
            why: '两张卡都表示 2-氯丁烷。在同一种碳骨架上，两个位置若能通过重新编号使所有连接一一对应，就不能重复计数。',
          },
        ],
      },
      operate: {
        title: '移动支链，寻找等效位置',
        lead: '方格里是编号和含氢情况。甲基 E 固定接在 B 上，移动甲基 F 后，各碳所连的氢数会随之改变。分别在 A 和另一处替换一个氢。',
        mount: harborWorkshop({
          goal: '使最长碳链恰含 4 个碳。另选一个与 A 相隔 3 个碳碳单键的位置，要求两处分别一氯取代得到同一构造。',
          controls: [
            { name: '把甲基 F 接在', labels: ['A', 'B', 'C', 'D'] },
            { name: '与 A 比较的位置', labels: ['B', 'C', 'D', 'E', 'F'] },
          ],
          picture: scanner,
          meters: (v) => {
            const state = model(v)
            return [
              ['最长链上的碳', state.longest + ' 个'],
              ['两处间的单键', state.gap + ' 个'],
            ]
          },
          check: (v) => {
            const { longest, h, target, gap, same } = model(v)
            if (longest !== 4) return '从新接的 F 出发重新找最长链。纸面横排的四个碳未必就是最长链。'
            if (!h[target]) return '所选碳已经直接连接四个碳，没有氢可供取代。'
            if (gap !== 3) return '从 A 沿唯一的路径走到所选位置。只数走过的碳碳单键。'
            return same || '两端虽都是甲基，它们旁边的碳却不一定等效。对照下方的邻接情况。'
          },
          hints: [
            '先固定比较位置，只移动 F。哪几种接法会让最长链变长？',
            '从 A 起数三根碳碳键，再看终点是否有氢。',
            '尝试反向读骨架。如果两边分支的位置也能对上，才算等效。',
          ],
          pass: (v) =>
            'F 接在 C 上。将两半骨架互换，再按需交换同一碳上的两个甲基，就能使 A 与 ' +
            letters[v[1] + 1] +
            ' 对应。一氯取代后的构造相同。',
          submit: '核对取代标记',
        }),
      },
      discover: {
        title: '同样写作甲基，也要看它连着谁',
        lead: '把两个甲基都接在同一个内侧碳上。A 至 F 是用于对照的标签，与系统命名的编号无关。',
        figure: four,
        steps: [
          {
            prompt: '六个碳中，哪一个不能在本碳上发生一氯取代？',
            options: ['B', 'C', 'D'],
            feedback: ['B 已与四个碳相连。', 'C 与两个碳相连，还带两个氢。', 'D 是甲基，带有三个氢。'],
            hints: ['这里的取代是用一个氯换掉一个氢。', '数出每个碳的碳碳单键数，再用四减去这个数。'],
            why: 'B 的四个价键都用来连接碳，不能再接氢。计数前先划去没有氢的位置。',
          },
          {
            prompt: '只在甲基上替换一个氢，可以得到几种构造？',
            answer: 2,
            unit: '种',
            feedback: '既不能把四个甲基全合并，也不能完全按标签分开。比较与各甲基直接相连的碳。',
            hints: ['A、E、F 接在同一个碳上。', 'D 与一个亚甲基相连，不能与前三个甲基互换。'],
            why: 'A、E、F 可以任意互换，算一类。D 的连接环境不同，单独算一类。若再允许取代亚甲基上的氢，还会多一种构造。',
          },
        ],
      },
      derive: {
        title: '按完整的碳骨架合并氢环境',
        lead: '图中实线表示碳碳单键。这里把连着三个碳的 CH 称为次甲基。先数氢，再把取代后构造相同的位置合并。',
        figure: count,
        steps: [
          {
            prompt: '两头的甲基与支链上的甲基合起来有几个氢？',
            answer: 12,
            unit: '个',
            feedback: '不能只看横排的两端。每个甲基都有三个氢。',
            hints: ['把横排以外的两个甲基也找出来。', '每个次甲基均与两个甲基直接相连。'],
            why: '四个甲基共有十二个氢。同一次甲基上的两个甲基可以交换，左右两半也可以互换，因此十二个氢只贡献一种一氯代物。',
          },
          {
            prompt: '在 2 位和 4 位分别进行一氯取代。哪一项判断和理由都正确？',
            options: [
              '产物构造相同，左右互换能使所有支链重合',
              '产物构造相同，次甲基上的氢总是等效',
              '产物构造不同，两处编号不同',
            ],
            feedback: [
              '反向编号不改变碳骨架和取代位置。',
              '不同的次甲基可能连接不同的基团。只根据含氢数不能判断等效。',
              '编号用于指认位置。同一位置可以因编号方向而得到不同的编号。',
            ],
            hints: ['先把 3 位碳固定，比较两边。', '2 位与 4 位各连两个甲基，还连着同一个亚甲基。'],
            why: '两个次甲基各带一个氢。由分子的对称性，这两个氢属于同一类。',
          },
          {
            prompt: '如果允许替换分子中的任意一个氢，一氯代物共有几种构造？',
            answer: 3,
            unit: '种',
            feedback: '把刚才的两类氢和还未计入的氢放在一起，按构造计数。',
            hints: [
              '分子里共有十六个氢，核对还遗漏了哪一处。',
              '3 位碳连着两个次甲基。它的氢与前两类氢均不等效。',
            ],
            why: String.raw`甲基、次甲基与中间亚甲基分别提供 $12$、$2$、$2$ 个氢。三类位置各换一个氢可得三种构造，核对总数为 $12+2+2=16$。`,
          },
        ],
      },
      guide: {
        title: '从最长链与一氯代物反推烷烃',
        lead: String.raw`烷烃 X 的分子式为 $\ce{C7H16}$，最长链有 5 个碳。分子中恰有一个碳与四个碳直接相连。仅计构造异构。`,
        figure: choose,
        steps: [
          {
            prompt: '画好五碳主链后，剩下两个碳应当怎样接？',
            options: [
              '各成一个甲基，连到同一个内侧碳上',
              '各成一个甲基，连到不同的内侧碳上',
              '组成一个乙基，接在中央碳上',
            ],
            feedback: [
              '内侧碳在原链中已经连接两个碳。',
              '两个不同的内侧碳会各增加一个邻碳。',
              '这样中央碳直接连着三个碳。',
            ],
            hints: [
              '先看主链上哪个碳还差两根碳碳单键才能直接连四个碳。',
              '若支链本身再有分支，剩余碳数是否足够？',
            ],
            why: '只有把两个甲基接在同一个内侧碳上，才能使它直接连接四个碳。2 位、4 位可通过反向编号合并，另一个候选是 3 位。',
          },
          {
            prompt: '比较候选乙的甲基。只在这些甲基上替换一个氢，能得到几种构造？',
            answer: 2,
            unit: '种',
            feedback: '乙中有四个甲基。观察它们直接相连的碳是否相同。',
            hints: ['以乙的中心碳为起点，区分侧面的甲基和乙基。', '两个乙基末端的甲基彼此等效。'],
            why: '与中心碳直接相连的两个甲基等效，两个乙基末端的甲基也等效。两类甲基互不等效。',
          },
          {
            prompt: '实测 X 的一氯代物共有四种构造，应选哪一个？',
            options: ['甲', '乙', '甲、乙都符合'],
            feedback: [
              '甲中还要将两个亚甲基分开计算。',
              '乙的两个亚甲基可随左右两条乙基互换。',
              '两者的甲基种类数相同，要比较亚甲基。',
            ],
            hints: ['先排除不带氢的中心碳。', '检查每个亚甲基的两个邻碳，谁更接近末端甲基？'],
            why: '甲的两个亚甲基，一个紧邻不带氢的碳，另一个紧邻末端甲基，必须分开。加上两类甲基，甲共四种。乙的两个亚甲基等效，只有三种。',
          },
        ],
      },
    }
  }

  // C17-2. A discrete cleavage model. Swapping the right-hand groups
  // changes the alkene geometry, but cannot change its carbonyl products.
  {
    const left = [
        [0, 0],
        [1, 0],
        [2, 0],
        [1, 1],
      ],
      right = [
        [1, 0],
        [2, 0],
        [2, 1],
      ]
    const names = ['氢', '甲基', '乙基']
    const groupName = (n, side) =>
      n === 0 ? 'H' : side > 0 ? (n === 1 ? 'CH₃' : 'CH₂CH₃') : n === 1 ? 'H₃C' : 'H₃CCH₂'
    function half(x, y, dir, pair, c = ink, accent = false) {
      return (
        species(x, y, 'C', c, 18) +
        rep(2, (j) => {
          const dy = j ? 1 : -1
          return (
            bond(x + dir * 6, y + dy * 8, x + dir * 20, y + dy * 28, 1, c, 4, 2.1) +
            t(
              x + dir * 25,
              y + dy * 30 + 5,
              groupName(pair[j], dir),
              accent && pair[j] === 2 ? teal : c,
              16,
              dir > 0 ? 'start' : 'end'
            )
          )
        })
      )
    }
    function alkene(y, a, b, done = false, x = 180, spacing = 30) {
      return (
        half(x - spacing, y, -1, a, ink, done) +
        half(x + spacing, y, 1, b, ink, done) +
        bond(x - spacing + 10, y, x + spacing - 10, y, 2, done ? teal : ink, 6, 2.3)
      )
    }
    function setup([a, b, f]) {
      const L = left[a],
        R = f ? right[b].slice().reverse() : right[b]
      const carbons = 2 + [...L, ...R].reduce((n, k) => n + k, 0)
      const distinct = L.slice().sort().join() !== R.slice().sort().join()
      const opposite = L[0] === 2 && R[1] === 2
      return { L, R, carbons, distinct, opposite }
    }
    function viewer(v, done) {
      const { L, R } = setup(v)
      const top = (pair) => pair.map((n) => names[n]).join('、')
      return plate(
        '双键两端从上到下的基团，左边为' +
          top(L) +
          '，右边为' +
          top(R) +
          '。下图为按题设断裂生成的两个羰基化合物',
        screen(7, 3, 346, 107, 'jade', paper) +
          alkene(57, L, R, done) +
          rep(2, (j) => hardware(20 + 320 * j, 16) + hardware(20 + 320 * j, 96)) +
          dash(180, 17, 180, 95, brick, 1.7) +
          rep(2, (j) => arrow(151 + 58 * j, 103, 115 + 130 * j, 132, brick, 2.1)) +
          badge(180, 128, '断裂', 54, brick, warm, 14) +
          rep(2, (j) => {
            const x = j ? 246 : 114,
              d = j ? 1 : -1
            return (
              half(x, 174, d, j ? R : L, edge) +
              bond(x - 9 * d, 174, x - 32 * d, 174, 2, brick, 5) +
              species(x - 43 * d, 174, 'O', brick, 17)
            )
          }) +
          t(180, 237, done ? '两个乙基异侧，断裂产物与记录吻合' : '两端分别形成羰基，其他连接不变', pine, 14),
        249
      )
    }
    function reservoirs(_, done) {
      return plate(
        '两份等物质的量的三碳烃。甲含碳碳双键，乙含碳碳三键' + (done ? '。完全加氢时乙消耗的氢气较多' : ''),
        port(111) +
          rep(2, (j) => {
            const x = 95 + 170 * j
            return (
              screen(x - 75, 11, 150, 91, j ? 'ochre' : 'slate', paper) +
              t(x, 38, j ? '乙　丙炔' : '甲　丙烯', ink, 14) +
              t(x - 48, 74, 'H₃C', ink, 15) +
              bond(x - 29, 69, x - 19, 69) +
              t(x - 4, 74, j ? 'C' : 'CH', ink, 15) +
              bond(x + 9, 69, x + 31, 69, j ? 3 : 2, teal, 4, 2) +
              t(x + 50, 74, j ? 'CH' : 'CH₂', ink, 15) +
              t(x, 149, '样品各 1 mol', edge, 14) +
              badge(
                x,
                185,
                done ? '消耗 H₂  ' + (j + 1) + ' mol' : '消耗 H₂  ？',
                141,
                j ? brick : blue,
                j ? warm : ice
              )
            )
          }) +
          t(180, 219, '完全加氢后的产物均为丙烷', gray, 14),
        233
      )
    }
    function rotation(i, done) {
      const pairs = i
        ? [
            [1, 1],
            [2, 0],
          ]
        : [
            [1, 0],
            [1, 0],
          ]
      return plate(
        '将右端的两个基团对调。' +
          (i ? '左端连着两个甲基' : '双键两端各连一个甲基和一个氢') +
          (done ? (i ? '，两幅表示同一结构' : '，断裂后两者都只产生乙醛') : ''),
        rep(2, (j) => {
          const y = 54 + j * 104
          return (
            badge(30, y + 5, j ? '乙' : '甲', 32) +
            alkene(y, pairs[0], j ? pairs[1].slice().reverse() : pairs[1], false, 173, 28)
          )
        }) +
          dash(19, 106, 341, 106, line, 1.5) +
          t(
            180,
            223,
            done
              ? i
                ? '左端两个基团相同，不能形成顺反异构'
                : '两种构型的断裂产物相同'
              : '对调右端两个基团，比较上下两图',
            pine,
            14
          ),
        238
      )
    }
    function add(i, done) {
      if (i === 2)
        return plate(
          '分子式相同的链状烯炔与环状二烯，后者完全加氢时保持六元环',
          badge(180, 23, '分子式均为 C₆H₈', 174) +
            t(180, 58, 'CH₂=CH—CH₂—C≡C—CH₃', ink, 17) +
            t(180, 84, '每摩尔已知消耗 3 mol 氢气', edge, 14) +
            dash(23, 101, 337, 101, line, 1.6) +
            ring(86, 163, 46, [0, 2], ink, teal) +
            arrow(154, 164, 221, 164, teal, 2) +
            t(187, 147, '加氢', teal, 14) +
            ring(278, 163, 46, [], ink) +
            t(180, 232, done ? '两处双键加氢，环仍然保留' : '只改变碳碳双键，碳环保留', pine, 14),
          245
        )
      return plate(
        '链状烯炔分子内各有一个碳碳双键和碳碳三键。' +
          (done ? (i ? '完全加氢后为正己烷' : '三键完全饱和要分两次加氢') : ''),
        t(180, 25, 'CH₂=CH—CH₂—C≡C—CH₃', ink, 17) +
          rep(2, (k) => {
            const y = 75 + 69 * k
            return (
              t(23, y + 5, k ? '三键' : '双键', edge, 14, 'start') +
              species(87, y, 'C', ink, 17) +
              bond(97, y, 130, y, k + 2, teal, 5, 2) +
              species(141, y, 'C', ink, 17) +
              arrow(165, y, 228, y, teal, 2) +
              t(196, y - 15, i || !k || done ? '加 ' + (k + 1) + ' H₂' : '加 ？', teal, 14) +
              species(252, y, 'C', ink, 17) +
              bond(263, y, 296, y, 1, teal, 5, 2.2) +
              species(307, y, 'C', ink, 17) +
              (i || !k || done
                ? rep(k + 1, (j) =>
                    rep(2, (a) => {
                      const x = 252 + 55 * a,
                        s = j ? 1 : -1
                      return (
                        l(x, y + s * 10, x, y + s * 18, brick, 1.5) + t(x, y + s * 26 + 4, 'H', brick, 13)
                      )
                    })
                  )
                : '')
            )
          }) +
          t(180, 201, i && done ? '完全加氢后的分子式为 C₆H₁₄' : '局部示意，只标出新接入的氢', gray, 14),
        216
      )
    }
    function recover(i, done) {
      const xs = [50, 137, 223, 310],
        joined = i === 3 || (i === 2 && done)
      const joint = (a, b, col, n = 1) => bond(a + 11, 70, b - 11, 70, n, col, 5, 2.2)
      return plate(
        '一分子烃完全断裂得到一分子甲醛、一分子乙二醛和一分子乙醛。' + (joined ? '复原为 1,3-戊二烯' : ''),
        rep(4, (k) => {
          const x = xs[k],
            c = (i === 0 && done) || (i > 0 && k > 0 && k < 3) ? brick : ink
          return (
            species(x, 70, 'C', c, 17) +
            bond(x, 60, x, 40, 2, brick, 5, 2) +
            species(x, 29, 'O', brick, 16) +
            bond(x, 79, x, 94) +
            species(x, 105, 'H', ink, 15)
          )
        }) +
          joint(xs[1], xs[2], ink) +
          bond(23, 70, 39, 70) +
          species(14, 70, 'H', ink, 14) +
          bond(319, 70, 331, 70) +
          t(344, 75, 'CH₃', ink, 14) +
          badge(50, 139, '甲醛', 64) +
          badge(180, 139, '乙二醛', 96, i && done ? brick : pine, i && done ? warm : fog) +
          badge(310, 139, '乙醛', 64) +
          (joined
            ? t(180, 181, 'CH₂=CH—CH=CH—CH₃', ink, 18) +
              t(
                180,
                219,
                i === 3 && done ? '右侧双键的每一端都连两个不同基团' : '从左端编号，逐个检查双键两端',
                pine,
                14
              )
            : i === 2
              ? dash(48, 176, 313, 176, edge, 1.6) + t(180, 211, '去掉羰基上的氧，再将对应的碳连接', pine, 14)
              : t(
                  180,
                  194,
                  done
                    ? i
                      ? '两端各有一个羰基，可以接回两个片段'
                      : '三个分子中共有四个羰基碳'
                    : i
                      ? '哪个片段可以向两侧连接？'
                      : '每个羰基碳原来都在双键上',
                  edge,
                  14
                )),
        235
      )
    }
    islandMissions['C17-2'] = {
      title: '断层模型室',
      crew: 'flight',
      brief: '用两种断裂产物和一张侧影复原烯烃模型',
      intro: '山洞里的分子模型摔散了。记录纸保留着双键断裂后的两种产物，旧照片还能辨认两条乙基的相对位置。',
      observe: {
        title: '都能变成丙烷，需氢量也相同吗',
        lead: '仅考虑碳碳不饱和键完全加氢，碳骨架保持不变。两份样品各取一摩尔。',
        figure: reservoirs,
        steps: [
          {
            prompt: '预测哪一份完全加氢时消耗的氢气更多？',
            options: ['乙更多', '甲更多', '两者相等'],
            feedback: [
              '乙缺少的氢原子较多。',
              '比较反应前两种分子各有几个氢。',
              '产物相同，还要看反应前的氢原子数。',
            ],
            hints: ['丙烷分子里有八个氢。', '分别用八减去两个原料分子中的氢数，每个氢分子提供两个氢原子。'],
            why: String.raw`丙烯为 $\ce{C3H6}$，丙炔为 $\ce{C3H4}$。完全加氢时每摩尔分别需要 $1\,\mathrm{mol}$ 和 $2\,\mathrm{mol}$ 氢气。`,
          },
        ],
      },
      operate: {
        title: '保留每个双键碳原来连接的基团',
        lead: '本模型中，碳碳双键断裂后，两端的碳各自与氧形成双键，不再继续氧化。上图是待修的烯烃，下图是预测产物。',
        mount: harborWorkshop({
          goal: String.raw`使断裂产物为丙醛 $\ce{CH3CH2CHO}$ 和丁酮 $\ce{CH3COCH2CH3}$。旧照片还显示两个乙基在双键的异侧。`,
          controls: [
            {
              name: '左端所连基团，由上到下',
              labels: ['氢、氢', '甲基、氢', '乙基、氢', '甲基、甲基'],
              start: 1,
            },
            { name: '右端初始基团，由上到下', labels: ['甲基、氢', '乙基、氢', '乙基、甲基'] },
            { name: '右侧基团的方向', labels: ['保持', '上下对调'] },
          ],
          picture: viewer,
          meters: (v) => {
            const { carbons: n, distinct } = setup(v)
            return [
              ['原烃分子式', 'C' + chemIndex(n) + 'H' + chemIndex(2 * n)],
              ['断裂产物', distinct ? '两种' : '一种'],
            ]
          },
          check: (v) => {
            const { L, R, carbons, opposite } = setup(v)
            if (carbons !== 7) return '两份产物的碳原子都来自原烃。先核对总碳数。'
            if (!L.includes(0) && !R.includes(0)) return '丙醛的羰基碳必须连着一个氢。先保留这个氢。'
            return opposite || '两种产物都吻合。还要用照片核对乙基在双键的同侧还是异侧。'
          },
          hints: [
            '对照下图的两个羰基。从每个羰基碳出发找原来相连的基团。',
            '丙醛的羰基碳直接连接氢和乙基，丁酮的羰基碳不带氢。',
            '在产物正确时，只交换右端的两个基团，再比较照片和断裂结果。',
          ],
          pass: '两个双键碳各连一个乙基，另一个基团分别为氢和甲基。产物能确定连接关系，照片还提供了双键两侧的相对位置。',
          submit: '比对残片和照片',
        }),
      },
      discover: {
        title: '一组断裂产物能确定空间构型吗',
        lead: '观察双键两端分别接着哪些基团。上下两图只对调了右边的两个基团，仍采用模型室规定的断裂方式。',
        figure: rotation,
        steps: [
          {
            prompt: '图中两种 2-丁烯可以仅凭断裂产物区分吗？',
            options: ['不能，产物种类和数量都相同', '能，乙多生成一种酮', '能，甲只生成一种醛，乙生成两种醛'],
            feedback: [
              '断裂后原有的相对位置关系消失。',
              '要形成酮，原双键的一端需要直接连两个含碳基团。',
              '两幅图中的四个双键碳都各连一个氢和一个甲基。',
            ],
            hints: ['先把双键左右两端分开，各接一个氧。', '同侧与异侧会不会改变某个碳上原来直接连着的基团？'],
            why: '甲、乙分别是顺式和反式。每个双键碳都连着一个甲基和一个氢，因此每分子断裂后均生成两分子乙醛。',
          },
          {
            prompt: '换成新图，甲与乙是否表示一对顺反异构体？',
            options: ['否，左端的两个甲基相同', '是，只要右端两个基团不同即可', '否，碳碳双键可自由旋转'],
            feedback: [
              '交换两个相同的基团不会产生新构型。',
              '双键两端要分别满足判断条件。',
              '碳碳双键不能像普通碳碳单键那样自由旋转。',
            ],
            hints: [
              '将整个分子绕纸面内的双键轴翻转半周，观察两幅图能否重合。',
              '双键的左端和右端各需要连着两个不同基团。',
            ],
            why: '左端的两个甲基互相等效，翻转整个模型即可使两图重合。判断顺反异构要逐端比较，不能只检查一端。',
          },
        ],
      },
      derive: {
        title: '从碳的四个价键算出加氢量',
        lead: '加氢时两个碳之间的键级降低，原有碳骨架保留。图中只画发生变化的键和新接上的氢。',
        figure: add,
        steps: [
          {
            prompt: '一个碳碳三键完全加氢变为单键，需要几个氢分子？',
            answer: 2,
            unit: '个',
            feedback: '两个碳之间仍保留一个单键。先求每端空出的价键数，再换成氢分子数。',
            hints: ['三键由一个 σ 键和两个 π 键组成。', '每降低一个键级，需要在两端各接一个氢原子。'],
            why: '由三键变成单键，两端各增加两个碳氢键。共增加四个氢原子，需要两个氢分子。',
          },
          {
            prompt: String.raw`图中 $0.15\,\mathrm{mol}$ 链状烯炔完全加氢，消耗多少摩尔氢气？`,
            answer: 0.45,
            unit: 'mol',
            decimals: 2,
            feedback: '数出分子里所有碳碳双键和三键，先求一摩尔烯炔对应的需氢量。',
            hints: ['除三键外，左端还有一处双键。', '一处双键加一分子氢，一处三键加两分子氢。'],
            why: String.raw`每个分子总共接入三个氢分子。消耗的氢气为 $0.15\times(1+2)=0.45\,\mathrm{mol}$。`,
          },
          {
            prompt: '环状异构体按图加氢，环不打开。每摩尔需要多少摩尔氢气？',
            answer: 2,
            unit: 'mol',
            feedback: '不要把环本身当成一处可以加氢的碳碳双键。',
            hints: ['逐条数清环上的双键。', '产物仍是环状烃，按环己烷的分子式核对。'],
            why: String.raw`环上只有两个双键，加氢后得到 $\ce{C6H12}$。同分子式的链状烯炔可变为 $\ce{C6H14}$。不饱和度相同，加氢量仍可能不同。`,
          },
        ],
      },
      guide: {
        title: '从三个片段复原链状二烯',
        lead: '一分子链状二烯的两处碳碳双键没有共用的碳。完全按题设断裂后得到图中三个分子，醛不再氧化。',
        figure: recover,
        steps: [
          {
            prompt: '三个片段中原来参与碳碳双键的碳共有几个？',
            answer: 4,
            unit: '个',
            feedback: '有的片段含两个羰基。不要按产物的分子数来计。',
            hints: ['一个羰基对应原双键的一个碳。', '核对中间乙二醛的两端。'],
            why: '甲醛、乙二醛和乙醛分别提供一个、两个和一个羰基碳，共四个，对应原来的两处双键。',
          },
          {
            prompt: '复原一条完整碳链时，哪一个片段一定要接在另两个片段中间？',
            options: ['乙二醛', '甲醛', '乙醛'],
            feedback: [
              '该片段两端都各有一个羰基碳。',
              '甲醛的一个碳只能提供一处接点。',
              '乙醛的甲基碳原来没有参与碳碳双键。',
            ],
            hints: ['中间片段必须能同时接回左、右两段。', '一个原双键碳只用于复原一处双键。'],
            why: '乙二醛中的碳碳单键在断裂前就已存在。两个羰基碳分别接回一端，才能让三个片段组成同一个分子。',
          },
          {
            prompt: '以下哪个结构与三种断裂产物相符？',
            options: [
              String.raw`$\ce{CH2=CH-CH=CH-CH3}$`,
              String.raw`$\ce{CH2=CH-CH2-CH=CH2}$`,
              String.raw`$\ce{CH2=C(CH3)-CH=CH2}$`,
            ],
            feedback: [
              '保留乙二醛中的单键，两侧分别接上甲醛和乙醛对应的碳。',
              '这个结构有两个末端双键，断裂后会得到两分子甲醛。',
              '支链上的甲基直接连在双键碳上，断裂后相应的羰基碳不带氢。',
            ],
            hints: ['从甲醛对应的末端双键碳开始。', '检查另一端有没有保留乙醛里的碳碳单键。'],
            why: String.raw`保留各碳上的氢或甲基，得到 $\ce{CH2=CH-CH=CH-CH3}$。核对五个碳均未丢失。`,
          },
          {
            prompt: '复原的分子中，能形成顺反异构的碳碳双键有几处？',
            answer: 1,
            unit: '处',
            feedback: '逐端检查每个碳直接连着的两个基团，注意左边的末端碳。',
            hints: ['先排除连着两个相同基团的那一端。', '另一处双键两端分别接氢和含碳基团。'],
            why: '左侧双键的末端碳连两个氢。右侧双键的一端连乙烯基和氢，另一端连甲基和氢，可以形成顺反异构。',
          },
        ],
      },
    }
  }

  // C17-3. Under the textbook oxidation rule, only the benzylic carbon
  // is retained from a susceptible alkyl group. The carbon count below
  // refers to the product still bearing the benzene ring.
  {
    const alkyl = [
      { left: 'H₃C', right: 'CH₃', h: 3, n: 1 },
      { left: 'H₃CCH₂', right: 'CH₂CH₃', h: 2, n: 2 },
      { left: '(H₃C)₂CH', right: 'CH(CH₃)₂', h: 1, n: 3 },
      { left: '(H₃C)₃C', right: 'C(CH₃)₃', h: 0, n: 4 },
    ]
    const acid = { left: 'HOOC', right: 'COOH', n: 1 }
    const pairs = ['邻位', '间位', '对位']
    const directions = [
      [-120, -60],
      [-150, -30],
      [-180, 0],
    ]
    const cycle = (x, y, R, col = ink) => ring(x, y, R, [0, 2, 4], col)
    function data([a, b, s]) {
      const groups = [alkyl[a], alkyl[b]],
        products = groups.map((u) => (u.h ? acid : u))
      const total = (g) => g[0].n + g[1].n + 6
      return {
        groups,
        products,
        s,
        n: total(groups),
        kept: total(products),
        count: products.filter((u) => u === acid).length,
      }
    }
    function layout(y, groups, s, done) {
      const R = 31
      // For ortho the top edge of the ring must lie horizontally.
      const start = s === 1 ? -90 : -120
      return (
        ring(180, y, R, [0, 2, 4], done ? teal : ink, done ? teal : ink, start) +
        rep(2, (j) => {
          const angle = directions[s][j],
            dir = j ? 1 : -1,
            col = groups[j] === acid ? brick : j ? plum : blue
          const [x, v] = xy(180, y, 51, angle)
          return (
            bond(...xy(180, y, R, angle), x, v, 1, col, 4, 2.1) +
            t(x + 5 * dir, v + 5, groups[j][j ? 'right' : 'left'], col, 16, j ? 'start' : 'end')
          )
        })
      )
    }
    function projector(v, done) {
      const { groups, products, s } = data(v)
      const description = (xs) => xs.map((g) => g.right).join(' 和 ')
      return plate(
        '上方原料为' +
          pairs[s] +
          '二取代苯，侧链是 ' +
          description(groups) +
          '。下方是模型预测的保留苯环的产物，取代基为 ' +
          description(products),
        screen(6, 4, 348, 104, 'slate', paper) +
          layout(65, groups, s, false) +
          badge(41, 90, '左', 37, blue, ice) +
          badge(319, 90, '右', 37, plum, lilac) +
          rep(2, (k) => hardware(18 + k * 324, 16)) +
          shelf(6, 109, 348, 7, 'sand') +
          arrow(180, 115, 180, 143, teal, 2.3) +
          t(134, 136, '侧链充分氧化', edge, 13, 'end') +
          t(226, 136, '只画含苯环的产物', gray, 13, 'start') +
          layout(199, products, s, done) +
          (done ? badge(53, 230, '间位', 68, teal, fog) : ''),
        244
      )
    }
    function evidence(_, done) {
      return plate(
        '甲为环己烯，乙为苯。比较二者在普通条件下能否和溴发生加成反应',
        badge(180, 25, '避光　室温　无催化剂', 214) +
          split(180, 47, 145) +
          ring(89, 110, 44, [0], ink, teal) +
          cycle(270, 110, 44) +
          t(89, 177, '甲　环己烯', ink, 15) +
          t(270, 177, '乙　苯', ink, 15) +
          t(
            180,
            212,
            done ? '甲可加成，乙在这些条件下不易加成' : '这两种环中的双线都表示普通双键吗？',
            pine,
            14
          ),
        227
      )
    }
    function compare(i, done) {
      const variants = i ? ['CH(CH₃)₂', 'C(CH₃)₃'] : ['CH₂CH₂CH₃', 'CH(CH₃)₂']
      const legend = i ? ['直接连环的碳带 1 个氢', '直接连环的碳不带氢'] : ['正丙苯', '异丙苯']
      return plate(
        '比较两条烷基侧链。甲为 ' + variants[0] + '，乙为 ' + variants[1] + '。仅考察与环直接相连的碳',
        rep(2, (k) => {
          const y = 52 + 87 * k
          return (
            badge(20, y + 5, k ? '乙' : '甲', 30) +
            ring(76, y, 33, [1, 3, 5], ink, ink, 0) +
            bond(109, y, 128, y) +
            t(133, y + 5, variants[k], ink, 16, 'start') +
            (done
              ? arrow(140, y - 33, 140, y - 13, brick, 1.8, 6) +
                badge(
                  286,
                  y + 5,
                  i && k ? '保留侧链' : '生成羧基',
                  96,
                  i && k ? plum : pine,
                  i && k ? lilac : fog
                )
              : '') +
            t(133, y + 32, legend[k], gray, 13, 'start')
          )
        }) +
          t(
            180,
            210,
            done
              ? i
                ? '能否按模型氧化，取决于苄位有没有氢'
                : '两种丙基的连接方式不同，含苯环的产物相同'
              : i
                ? '远离苯环的甲基能代替相邻碳上的氢吗？'
                : '侧链中的三个碳都会留在产物里吗？',
            pine,
            14
          ),
        224
      )
    }
    function conditions(i, done) {
      const x = 162,
        y = 111,
        R = 52
      const ringHit = i === 1 && done,
        chainHit = !i && done
      return plate(
        '1,3,5-三甲苯的六个位置交替连接甲基和氢。' +
          (done
            ? i === 0
              ? '一个甲基变成溴甲基'
              : i === 1
                ? '一个环氢被溴替换'
                : '环上只有一类氢，三个甲基等效'
            : ''),
        cycle(x, y, R) +
          rep(6, (k) => {
            const theta = -90 + k * 60,
              [u, v] = xy(x, y, R + 27, theta),
              d = k === 0 || k === 3 ? 0 : k < 3 ? 1 : -1
            const color =
              (k === 0 && chainHit) || (k === 1 && ringHit)
                ? brick
                : i === 2 && done
                  ? k % 2
                    ? plum
                    : teal
                  : ink
            const text =
              k % 2
                ? k === 1 && ringHit
                  ? 'Br'
                  : 'H'
                : k === 0 && chainHit
                  ? 'CH₂Br'
                  : d < 0
                    ? 'H₃C'
                    : 'CH₃'
            return (
              bond(...xy(x, y, R, theta), ...xy(x, y, R + 17, theta), 1, color, 4, 2.1) +
              t(u, v + 5, text, color, 16, d < 0 ? 'end' : d ? 'start' : 'middle')
            )
          }) +
          badge(278, 29, ['光照', 'FeBr₃ 催化', '比较位置'][i], 109, i ? pine : brick, i ? fog : warm, 14) +
          t(
            180,
            223,
            done
              ? ['在甲基上替换一个氢', '在苯环上替换一个氢', '转动 120°，各甲基和各环氢分别重合'][i]
              : '只考虑一次溴代，比较被替换的氢',
            edge,
            14
          ),
        238
      )
    }
    function identify(i, done) {
      const x = 180,
        y = 114,
        R = 59
      const oxidized = !i && !done,
        placed = i > 1 || (i === 1 && done)
      const positions = [1, 2, 4]
      return plate(
        (oxidized ? '含苯环的氧化产物' : '待判定的烷基苯') +
          '。三个取代基占据苯环的 1、2、4 位' +
          (placed ? '，乙基在 1 位' : ''),
        cycle(x, y, R) +
          rep(6, (k) => {
            const theta = -90 + k * 60,
              q = positions.includes(k + 1)
            const [a, b] = xy(x, y, 35, theta),
              [u, v] = xy(x, y, 88, theta)
            const col = !q && done && i === 2 ? [teal, plum, brick][[2, 4, 5].indexOf(k)] : edge
            const part = oxidized ? 'COOH' : placed ? (k ? 'CH₃' : 'CH₂CH₃') : '烷基'
            return (
              t(a, b + 5, k + 1, col, 14) +
              bond(...xy(x, y, R, theta), ...xy(x, y, R + 17, theta), 1, col, 4, 2.1) +
              t(
                u,
                v + 5,
                q ? part : 'H',
                q ? (oxidized ? brick : k === 0 && placed ? blue : pine) : col,
                16,
                k === 1 || k === 2 ? 'start' : k > 3 ? 'end' : 'middle'
              )
            )
          }) +
          t(
            180,
            238,
            done
              ? [
                  '三个烷基共四个碳，只有一个乙基',
                  '1 位与 2 位相邻，与 4 位相对',
                  '3、5、6 位氢的环境都不相同',
                ][i]
              : [
                  '三个羧基的位置给出了什么信息？',
                  '哪一处既有邻位甲基，又有对位甲基？',
                  '只比较环上剩下的三个氢',
                ][i],
            pine,
            14
          ),
        252
      )
    }
    islandMissions['C17-3'] = {
      title: '赤砂显影室',
      crew: 'tower',
      brief: '按氧化前后的证据复原样品的两条侧链',
      intro:
        '显影室的材料档案只剩氧化前的分子式和氧化后的环上位置。要为样品补回标签，先找准与苯环直接相连的碳。',
      observe: {
        title: '两种环中的双线表示同一种键吗',
        lead: '在室温、避光、无催化剂的条件下，比较两种烃与溴的反应。这里考察发生化学反应造成的褪色。',
        figure: evidence,
        steps: [
          {
            prompt: '在给定条件下，哪一种容易与溴发生加成反应？',
            options: ['只有甲', '甲和乙都容易', '只有乙'],
            feedback: [
              '环己烯分子中有一个普通的碳碳双键。',
              '不能把苯环内画出的三条短线当作三个独立的烯键。',
              '乙的六个环内碳碳键完全相同，不能按三处普通双键计算。',
            ],
            hints: [
              '甲的环内只有一处双线。乙的六个碳碳键等长。',
              '苯环的 π 电子分布在整个环上，普通加成会破坏这种稳定结构。',
            ],
            why: '环己烯可以直接与溴加成。苯在给定条件下不容易发生这样的反应。判断反应类型还要同时看试剂和条件。',
          },
        ],
      },
      operate: {
        title: '让一条侧链保留，另一条变成羧基',
        lead: '按高中常用模型，酸性高锰酸钾充分氧化普通烷基苯。比较上下两图中直接连环的碳，这个位置称为苄位。只显示含苯环的产物。',
        mount: harborWorkshop({
          goal: String.raw`原烃分子式为 $\ce{C13H20}$。氧化后应保留一条原烷基，形成一个羧基，两者在苯环上呈间位。`,
          controls: [
            { name: '左侧烷基', labels: ['甲基', '乙基', '异丙基', '叔丁基'] },
            { name: '右侧烷基', labels: ['甲基', '乙基', '异丙基', '叔丁基'], start: 1 },
            { name: '两条侧链的位置', labels: ['邻位', '间位', '对位'], start: 2 },
          ],
          picture: projector,
          meters: (v) => {
            const {
              groups: [a, b],
              n,
              kept,
            } = data(v)
            return [
              ['原烃分子式', 'C' + chemIndex(n) + 'H' + chemIndex(2 * n - 6)],
              ['含环产物的碳', kept + ' 个'],
              ['左侧苄位氢', a.h + ' 个'],
              ['右侧苄位氢', b.h + ' 个'],
            ]
          },
          check: (v) => {
            const { count, s, n } = data(v)
            if (count === 2) return '两条侧链都变成了羧基。固定目前读数，再试一条苄位氢数不同的侧链。'
            if (count === 0) return '两条侧链都保留下来了。观察苄位有氢时会发生什么。'
            if (n !== 13) return '羧基数已符合。再核对原烃的总碳数，苯环本身有六个碳。'
            return s === 1 || '核对取代位置。间位的两个取代基之间，在较短路径上隔着一个环碳。'
          },
          hints: [
            '先固定一种侧链，更换另一种，对照苄位氢数和氧化产物。',
            '苄位没有氢的烷基在本模型中保留。两条侧链总共需要七个碳。',
            '确定两侧基团后，检查羧基与原烷基在环上的相对位置。',
          ],
          pass: '异丙基的苄位有一个氢，充分氧化后苄位碳成为羧基碳。叔丁基的苄位没有氢，予以保留。两取代基的间位关系不变。',
          submit: '核准样品标签',
        }),
      },
      discover: {
        title: '把反应条件落实在具体碳原子上',
        lead: '同样按题设的侧链氧化模型判断。先看与环直接相连的碳，再检查它是否与氢相连。',
        figure: compare,
        steps: [
          {
            prompt: '仅凭含苯环的氧化产物，能否区分正丙苯与异丙苯？',
            options: ['不能，两者都得到苯甲酸', '能，正丙苯形成两个羧基', '能，异丙苯的侧链不能被氧化'],
            feedback: [
              '两种结构都只有一条侧链，且苄位都有氢。',
              '形成的环上羧基数取决于可氧化的侧链数。',
              '检查异丙基直接连环的碳，它带一个氢。',
            ],
            hints: ['只跟踪苄位碳，不把整条侧链一并保留。', '两种结构各有几个苄位碳？各自带几个氢？'],
            why: '正丙基与异丙基的苄位分别带两个氢和一个氢。两者都能留下一个与环相连的羧基，氧化产物无法还原支链的接法。',
          },
          {
            prompt: '乙的三个甲基都有氢。为什么仍不能按这条规律形成苯甲酸？',
            options: ['这些氢都不在直接连环的碳上', '烷基中只要有支链就不能氧化', '苄位碳至少需要两个氢'],
            feedback: [
              '离环第二个碳上的氢不能替代苄位氢。',
              '对照异丙基。它也有支链，但苄位有氢。',
              '异丙基的苄位只有一个氢，仍可按模型氧化。',
            ],
            hints: ['只数直接连环的那个碳已经形成的单键。', '它和环碳、三个甲基碳各有一根单键。'],
            why: '叔丁基的苄位碳形成了四个碳碳单键。本题的侧链氧化规律要求苄位至少有一个氢。',
          },
        ],
      },
      derive: {
        title: '同一分子，换条件后在哪里取代',
        lead: String.raw`考察 $1,3,5$-三甲苯与 $\ce{Br2}$ 的一溴取代。两组条件独立，只考虑各自典型的取代位置。`,
        figure: conditions,
        steps: [
          {
            prompt: '光照、不加铁系催化剂时，典型的一溴代产物具有什么特征？',
            options: [
              String.raw`一个 $\ce{\bond{-}CH3}$ 变成 $\ce{\bond{-}CH2Br}$`,
              '一个环氢被溴替代',
              '溴加到环内相邻的两个碳上',
            ],
            feedback: [
              '光照时主要发生侧链上的自由基取代。',
              '环上溴代与另一组催化条件相关。',
              '这会改变环的结构，而题设是一溴取代。',
            ],
            hints: ['光照可以使溴分子均裂，形成溴自由基。', '本模型中自由基取代优先发生在苄位。'],
            why: String.raw`甲基上的一个氢被溴替换，原有的三个环氢都保留。有机物中少一个氢、多一个溴原子，另生成 $\ce{HBr}$。`,
          },
          {
            prompt: '避光、用溴化铁催化时，仅发生一次典型取代。产物中还有几个环氢？',
            answer: 2,
            unit: '个',
            feedback: '先数原分子中直接连在苯环上的氢，再确定被替换的是哪一类氢。',
            hints: ['有三个环碳已连甲基。', '溴化铁催化时，取代发生在苯环上。'],
            why: '原来有三个环氢。溴原子取代其中一个，留下两个。三个甲基保持不变。',
          },
          {
            prompt: '合并上述两种条件下的典型一溴代产物，只按构造共计几种？',
            answer: 2,
            unit: '种',
            feedback: '先在每一种条件内用对称性合并，再比较两种条件得到的产物。',
            hints: ['将纸面上的整个苯环转过 120°。', '三个环氢彼此等效，三个甲基也彼此等效。'],
            why: String.raw`环上取代和侧链取代各产生一种构造。两种产物的分子式都是 $\ce{C9H11Br}$，但溴原子所连的碳原子不同。`,
          },
        ],
      },
      guide: {
        title: '从三个羧基反推原来的三条侧链',
        lead: String.raw`单环芳香烃 X 为 $\ce{C10H14}$。按上述模型充分氧化后，含环产物为苯-$1,2,4$-三甲酸。沿用产物图的编号。`,
        figure: identify,
        steps: [
          {
            prompt: '原分子中三条烷基侧链怎样分配碳原子？',
            options: ['一个乙基和两个甲基', '一个丙基和两个甲基', '两个乙基和一个甲基'],
            feedback: [
              '四个碳分成三组，每组至少一个。',
              '三条侧链合计五个碳，加上苯环会超过十个。',
              '两个乙基已经用尽所有环外碳。',
            ],
            hints: ['先扣除苯环本身的六个碳。', '每个环上羧基在氧化前对应一条侧链。'],
            why: '三个羧基的位置给出三条侧链的连接位置。四个环外碳只能分成 2、1、1，故有一个乙基和两个甲基。',
          },
          {
            prompt: '又知乙基与一个甲基相邻，与另一个甲基相对。乙基在哪一位？',
            answer: 1,
            unit: '位',
            feedback: '分别从三个可能位置出发，找它的两个邻位和唯一的对位。',
            hints: [
              '对位在六边形的对角顶点。',
              '先检查有取代基的一对对位，再判断其中哪一位还与第三个取代基相邻。',
            ],
            why: '1 位与 2 位相邻、与 4 位相对。4 位虽有对位取代基，但其邻位都没有甲基。',
          },
          {
            prompt: '仅在 X 的苯环上进行一溴取代，按构造可得几种产物？',
            answer: 3,
            unit: '种',
            feedback: '有两个甲基并不意味着其余位置一定对称。可以乙基作为固定的参照。',
            hints: ['剩余环氢在 3、5、6 位。', '3 位夹在两个甲基之间，5 位和 6 位各自与乙基相隔多远？'],
            why: '3 位与两个甲基相邻。5 位只邻一个甲基，与乙基呈间位。6 位与乙基相邻。三个位置都不等效，共三种。',
          },
        ],
      },
    }
  }

  // C18-1. Two aliquots of one model haloalkane. Pick a brominated
  // carbon and propose a hydrogen donor on its fixed, numbered skeleton.
  {
    const carbon = (h) => (h ? 'CH' + chemIndex(h) : 'C')
    const edges = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 5],
    ]
    const pts = [
      [44, 78],
      [112, 78],
      [180, 78],
      [248, 78],
      [316, 78],
      [112, 27],
    ]
    function route([a, b]) {
      const hydrogens = [3, 1, 2, 2, 3, 3]
      hydrogens[a]--
      const near = edges.some((e) => a !== b && e.includes(a) && e.includes(b))
      const can = near && hydrogens[b] > 0
      const ends = [a, b].sort((u, v) => u - v)
      return { hydrogens, near, can, ends }
    }
    function scheme(v, done) {
      const [a, b] = v,
        {
          hydrogens: h,
          can,
          ends: [u, w],
        } = route(v)
      const reason = a === b ? '两个标记在同一处' : '两个位置不相邻'
      const outcome = can ? u + 1 + '、' + (w + 1) + ' 号碳之间形成双键' : reason
      return plate(
        '溴连在 ' +
          (a + 1) +
          ' 号碳上，尝试从 ' +
          (b + 1) +
          ' 号碳脱氢。水解产物在原位置带羟基。直接消去模型中' +
          outcome,
        screen(6, 3, 348, 135, 'slate', paper) +
          edges.map(([j, k]) => l(...pts[j], ...pts[k], edge, 2.3)).join('') +
          pts
            .map(([x, y], k) => {
              const hit = a === k,
                donor = b === k,
                c = hit ? brick : donor ? blue : edge
              const mark = hit && donor ? 'Br、?' : hit ? 'Br' : '取 H'
              return (
                chip(x - 27, y - 14, 54, 28, c) +
                chip(x - 10, y - 12, 35, 24, paper) +
                t(x - 18, y + 5, k + 1, ivory, 14) +
                t(x + 7, y + 5, carbon(h[k]), c, 15) +
                (!hit && !donor
                  ? ''
                  : k === 5
                    ? l(x + 28, y, x + 43, y, c, 1.7) + badge(x + 68, y + 5, mark, 50, c, hit ? warm : ice)
                    : l(x, y + 14, x, y + 24, c, 1.7) + badge(x, y + 40, mark, 56, c, hit ? warm : ice))
              )
            })
            .join('') +
          t(285, 36, 'C₆H₁₃Br', plum, 16) +
          rep(2, (k) => {
            const x = 94 + 172 * k
            return (
              screen(x - 83, 146, 166, 92, k ? 'ochre' : 'jade') +
              t(x, 171, k ? '消去支路' : '水解支路', k ? '#ffdd92' : '#a4efd9', 14) +
              (k
                ? can
                  ? t(x - 35, 198, u + 1, ivory, 17) +
                    bond(x - 20, 192, x + 20, 192, 2, done ? '#aff6cf' : sun, 5, 2.3) +
                    t(x + 35, 198, w + 1, ivory, 17) +
                    t(x, 222, '双键两端的编号', ivory, 13)
                  : t(x, 198, '无法按此方向消去', ivory, 14) + t(x, 222, reason, '#ffce9e', 13)
                : t(x - 28, 198, a + 1, ivory, 17) +
                  bond(x - 17, 192, x + 10, 192, 1, mint, 5, 2.2) +
                  t(x + 29, 198, 'OH', ivory, 17) +
                  t(x, 222, '该碳仍带 ' + h[a] + ' 个氢', ivory, 13))
            )
          }),
        245
      )
    }
    function blocked(_, done) {
      return plate(
        '连溴的碳夹在一个甲基和一个不带氢的碳之间' + (done ? '。只能在左边形成双键' : ''),
        badge(180, 23, '2-溴-3,3-二甲基戊烷', 204) +
          species(36, 109, 'H₃C', done ? teal : ink, 17) +
          bond(55, 109, 78, 109) +
          species(93, 109, 'CH', ink, 17) +
          bond(87, 99, 87, 73, 1, brick) +
          species(87, 62, 'Br', brick, 17) +
          bond(109, 109, 155, 109) +
          species(166, 109, 'C', done ? brick : ink, 17) +
          rep(2, (k) => {
            const d = k ? 1 : -1
            return bond(166, 109 + d * 10, 166, 109 + d * 34) + t(175, 114 + d * 46, 'CH₃', ink, 17)
          }) +
          bond(177, 109, 225, 109) +
          t(230, 115, 'CH₂CH₃', ink, 17, 'start') +
          t(36, 145, '甲', teal, 14) +
          t(190, 91, '乙', brick, 14) +
          (done
            ? arrow(37, 132, 37, 122, teal, 1.7, 5) + badge(270, 168, '乙没有氢', 112, brick, warm)
            : '') +
          t(180, 203, done ? '甲有氢，乙的四个价键都已连接碳' : '甲、乙都与连溴的碳直接相邻', edge, 14),
        217
      )
    }
    function exchange(i, done) {
      if (!i)
        return plate(
          '3-溴戊烷有两种直接消去方向。一幅图从左侧脱氢，另一幅图从右侧脱氢',
          t(180, 31, 'CH₃CH₂CHBrCH₂CH₃', ink, 18) +
            rep(2, (k) => {
              const y = 91 + k * 63
              return (
                badge(51, y + 5, k ? '向右' : '向左', 62, k ? plum : teal, k ? lilac : fog) +
                rep(5, (j) => {
                  const x = 109 + j * 52,
                    part = j === 0 ? 'H₃C' : j === 4 ? 'CH₃' : j === 2 || j === (k ? 3 : 1) ? 'CH' : 'CH₂'
                  return (
                    (j ? bond(x - 35, y, x - 17, y, j === k + 2 ? 2 : 1, teal, 4) : '') +
                    t(x, y + 5, part, ink, 15) +
                    (done ? t(x + (j === 0 ? 8 : -6), y + 28, k ? 5 - j : j + 1, teal, 13) : '')
                  )
                })
              )
            }) +
            t(180, 211, done ? '从离双键较近的一端编号，都是 2-戊烯' : '从相反方向读两行结构简式', pine, 14),
          225
        )
      return plate(
        '比较 2-戊烯中碳碳双键的两端，各自都连着一个氢和一个烃基',
        rep(2, (j) => {
          const h = 54 + 94 * j
          return (
            badge(31, h + 5, j ? '乙' : '甲', 32) +
            bond(163, h, 199, h, 2, teal, 5) +
            species(153, h, 'C', ink, 17) +
            species(209, h, 'C', ink, 17) +
            rep(2, (k) => {
              const d = k ? 1 : -1,
                x = k ? 209 : 153
              return rep(2, (a) => {
                const s = a ? 1 : -1,
                  hc = k ? j === a : !a
                return (
                  bond(x + 6 * d, h + 7 * s, x + 19 * d, h + 25 * s) +
                  t(
                    x + 25 * d,
                    h + 29 * s + 5,
                    hc ? (k ? 'CH₂CH₃' : 'H₃C') : 'H',
                    hc && done ? teal : ink,
                    16,
                    k ? 'start' : 'end'
                  )
                )
              })
            })
          )
        }) +
          t(180, 212, done ? '同一构造对应顺式和反式两种构型' : '两幅图中各基团连接在哪个碳上？', pine, 14),
        228
      )
    }
    function rules(i, done) {
      if (i === 2)
        return plate(
          '比较两份碱性水解液的检验记录，甲含余碱，乙已用硝酸酸化',
          port(118) +
            rep(2, (k) => {
              const x = 97 + 166 * k
              return (
                vessel(
                  x,
                  117,
                  80,
                  67,
                  0.69,
                  'water',
                  done ? sediment(2, 64, 75, 12, k ? '#f3de94' : '#a77043', k ? '#cfac51' : '#764b37') : '',
                  false
                ) +
                badge(x, 30, k ? '乙　硝酸酸化' : '甲　仍有余碱', 125, ink, ivory) +
                t(x, 155, k ? '有 Br⁻，无余碱' : '有 Br⁻ 和 OH⁻', edge, 14) +
                t(x, 184, done ? (k ? '只生成 AgBr' : '可能混入 Ag₂O') : '加入 Ag⁺', k ? pine : brick, 14)
              )
            }) +
            t(180, 213, '两份记录中银离子均足量', gray, 13),
          226
        )
      return plate(
        '同一份 1-溴丙烷在两种反应模型中的原子去向',
        badge(180, 24, 'CH₃CH₂CH₂Br', 167) +
          rep(2, (k) => {
            const x = 92 + 176 * k
            return (
              arrow(180 + (k ? 15 : -15), 39, x, 73, k ? blue : teal, 2) +
              t(x, 99, k ? '碱的醇溶液' : '碱的水溶液', k ? blue : teal, 15) +
              t(x, 124, '加热', edge, 14) +
              badge(
                x,
                162,
                i > k || (i === k && done) ? (k ? 'CH₃CH=CH₂' : 'CH₃CH₂CH₂OH') : '？',
                152,
                k ? blue : pine,
                k ? ice : fog,
                15
              )
            )
          }) +
          t(
            180,
            207,
            done
              ? i
                ? '消去时，从紧邻的碳脱去一个氢'
                : '取代时，羟基接到原来连溴的碳上'
              : '仅按题设两条典型途径判断',
            edge,
            14
          ),
        221
      )
    }
    function record(i, done) {
      if (i === 1)
        return plate(
          '原溴代烷五毫摩尔，全部转化后得到十毫摩尔溴化银，比较二者的物质的量',
          badge(180, 24, '同一份样品，溴元素无损失', 219) +
            rep(2, (k) => {
              const y = 69 + k * 69
              return (
                t(21, y - 5, k ? '溴化银' : '溴代烷', ink, 15, 'start') +
                t(21, y + 16, k ? '10.0 mmol' : '5.00 mmol', edge, 13, 'start') +
                meterBar(119, y - 5, 211, k ? 1 : 0.5, k ? brick : teal) +
                (k && done ? l(224.5, y - 9, 224.5, y + 13, paper, 2.5) : '')
              )
            }) +
            t(180, 205, done ? '沉淀与样品的物质的量之比为 2∶1' : '比较两者的物质的量，同一比例尺', pine, 14),
          220
        )
      if (i === 2)
        return plate(
          '两份相同的水解液，分别用硝酸和盐酸酸化后比较所得沉淀。银离子足量',
          rep(2, (k) => {
            const x = 88 + 184 * k
            return (
              badge(x, 27, k ? '盐酸酸化' : '硝酸酸化', 120, k ? plum : pine, k ? lilac : fog) +
              t(x, 64, k ? 'Br⁻　Cl⁻' : 'Br⁻', ink, 16) +
              vessel(
                x,
                161,
                95,
                76,
                0.7,
                'water',
                sediment(2, 73, 90, 13, '#f1de95', '#cead55') +
                  (k && done ? sediment(4, 63, 86, 9, '#f9f9f3', '#aeb4b0') : ''),
                false
              ) +
              (k && !done ? badge(x, 151, '？', 98, edge, ivory) : '') +
              t(x, 188, k ? (done ? 'AgBr 和 AgCl' : '沉淀成分待核对') : 'AgBr', edge, 14)
            )
          }) +
            split(180, 15, 176) +
            t(180, 218, done ? 'AgCl 混入沉淀，称量结果偏大' : '银离子足量，比较进入沉淀的卤离子', pine, 14),
          231
        )
      return plate(
        '溴代烷中溴原子全部转化为溴离子，定量生成溴化银沉淀。比较样品与沉淀的量',
        rep(2, (j) => {
          const x = 87 + j * 185
          return (
            screen(x - 74, 16, 148, 112, j ? 'ochre' : 'jade', paper) +
            (j
              ? vessel(x, 104, 68, 64, 0.75, 'water', sediment(2, 61, 63, 14, '#f1de95', '#cead55'), false)
              : vial(x, 106, 'jade', '#a1ded7')) +
            t(x, 151, j ? 'AgBr 沉淀' : '溴代烷', ink, 15) +
            t(x, 176, j ? '1.88 g' : '5.00 mmol', ink, 16)
          )
        }) +
          arrow(161, 70, 197, 70, teal, 2.1) +
          t(180, 211, done ? '沉淀对应 10.0 mmol 溴离子' : 'AgBr 的摩尔质量为 188 g/mol', pine, 14),
        226
      )
    }
    islandMissions['C18-1'] = {
      title: '双轨演算台',
      crew: 'belt',
      brief: '让同一溴代烷分别通过水解和消去两条检验',
      intro:
        '演算台只剩一张碳骨架图，溴原子的标记掉了。两份样品曾沿不同路线转化，把两条记录放在一起就能定位。',
      observe: {
        title: '相邻的碳都能提供氢吗',
        lead: '直接消去时，带溴的碳脱去溴，相邻碳脱去一个氢，两碳之间形成双键。本题不考虑碳骨架重排。',
        figure: blocked,
        steps: [
          {
            prompt: '图中甲、乙两个邻碳，哪一个能提供直接消去所需的氢？',
            options: ['只有甲', '只有乙', '甲、乙都能'],
            feedback: [
              '甲是带三个氢的甲基。',
              '乙连着四个碳，已经没有可用的氢。',
              '与连溴的碳相邻只是第一个条件，还要检查碳上是否有氢。',
            ],
            hints: ['先找出与乙直接相连的四个碳。', '用四减去乙已有的碳碳单键数，得到它所带的氢数。'],
            why: '乙不带氢。它上方和下方的甲基虽然带氢，却没有直接连在带溴的碳上，因此不能代替乙提供氢。',
          },
        ],
      },
      operate: {
        title: '给丢失的溴原子标回位置',
        lead: '方格编号只用于跟踪碳。先把一个氢换成溴，取两份相同的溴代烷，分别模拟水解和指定方向的直接消去。图中标出准备取氢的位置。',
        mount: harborWorkshop({
          goal: '水解时，羟基接入的那个碳仍带 1 个氢。另一份样品发生消去时，双键恰好形成在 2、3 号碳之间。恢复这两条记录。',
          controls: [
            { name: '连溴的碳', labels: ['1', '2', '3', '4', '5', '6'], start: 1 },
            { name: '消去时从哪个碳脱去氢', labels: ['1', '2', '3', '4', '5', '6'], start: 0 },
          ],
          picture: scheme,
          meters: (v) => {
            const { hydrogens: h } = route(v)
            return [
              ['连溴位置', v[0] + 1 + ' 号碳'],
              ['拟取氢的碳上', h[v[1]] + ' 个氢'],
            ]
          },
          check: (v) => {
            const {
              hydrogens: h,
              near,
              ends: [u, w],
            } = route(v)
            if (!near) return '直接消去要求两个标记落在相邻的碳上。若出现问号，说明两个标记重合了。'
            if (u !== 1 || w !== 2)
              return '能发生消去，但新双键的位置不符合记录。原来连溴的碳本身也是双键的一端。'
            return h[v[0]] === 1 || '双键位置已符合。换到水解支路，检查羟基所连的碳上还有几个氢。'
          },
          hints: [
            '沿新双键倒推。它的两个端点，一个原来带溴，另一个提供氢。',
            '只交换两端的角色，比较水解产物。',
            '羟基替换的是溴，不会改变原来连溴的碳所带的氢数。',
          ],
          pass: '3 号碳连溴且带一个氢。水解时该氢保留，消去时由相邻的 2 号碳提供氢，双键形成在 2、3 号碳之间。',
          submit: '运行两条支路',
        }),
      },
      discover: {
        title: '两个消去方向一定产生两种构造吗',
        lead: '3-溴戊烷的左右邻碳都有氢。先按碳骨架和双键位置合并，再单独考虑顺反异构。',
        figure: exchange,
        steps: [
          {
            prompt: '按两个方向直接消去，不考虑立体异构，得到几种烯烃？',
            answer: 1,
            unit: '种',
            feedback: '双键位置要从离它最近的一端开始编号。两种写法可能重合。',
            hints: ['两侧原来都是乙基。', '把第二行的碳链反过来，与第一行逐个碳比较。'],
            why: '两侧邻碳等效。消去后两种写法均为 2-戊烯，不能按箭头的数目直接计数。',
          },
          {
            prompt: '如果计入顺反异构，应怎样处理图中的两种写法？',
            options: [
              '分开计，双键两端各连两个不同基团',
              '仍只算一种，绕双键可自由转动',
              '分开计，两者的双键位置不同',
            ],
            feedback: [
              '同一构造可以有不同的空间构型。',
              '双键限制旋转，不能像单键那样转动一端。',
              '从离双键较近的一端编号，两图的双键都在 2 位。',
            ],
            hints: ['分别比较双键左端、右端所连的两个基团。', '甲基与乙基分别在双键的同侧还是异侧？'],
            why: '两个双键碳各自连着氢和烃基。两个烃基可以同侧或异侧，因此有顺式和反式两种构型。',
          },
        ],
      },
      derive: {
        title: '先分清反应途径，再追踪溴的去向',
        lead: String.raw`比较 $\ce{NaOH}$ 的水溶液和醇溶液。按高中题常用模型，前者加热考虑水解，后者加热考虑消去。实际反应可能存在竞争。`,
        figure: rules,
        steps: [
          {
            prompt: '1-溴丙烷沿水解支路转化。新形成的是哪一种键？',
            options: ['原来连溴的碳与氧之间的单键', '相邻两个碳之间的双键', '碳与氧之间的双键'],
            feedback: [
              '羟基替代溴，形成醇。',
              '形成碳碳双键对应另一条支路。',
              '这里是用羟基取代溴，没有形成羰基。',
            ],
            hints: ['先从原结构中找到碳溴键。', '把溴换成羟基，并保留其余连接。'],
            why: String.raw`水解得到 $\ce{CH3CH2CH2OH}$，同时生成 $\ce{Br-}$。有机分子中的溴转化成了溶液里的溴离子。`,
          },
          {
            prompt: '另一份 1-溴丙烷发生直接消去。每个有机分子比原料少了哪些原子？',
            options: ['一个氢和一个溴', '一个氧和一个氢', '两个氢和一个溴'],
            feedback: ['烯烃比原溴代烷少一个氢和一个溴。', '原分子中没有氧。', '双键另一端只需脱去一个氢。'],
            hints: ['末端碳失去溴，相邻的中间碳提供氢。', '对照三个碳的价键数，判断两端各要空出几个价键。'],
            why: String.raw`由 $\ce{C3H7Br}$ 到 $\ce{C3H6}$，相邻两碳各空出一个价键，形成双键。碱性条件下同时生成溴化钠和水。`,
          },
          {
            prompt: '用银离子检验碱性水解液里的溴离子。哪份记录可以排除剩余碱的干扰？',
            options: ['乙，硝酸中和余碱', '甲，碱越多溴化银越纯', '两份都可以，银离子只与溴离子反应'],
            feedback: [
              '硝酸中和余碱且不引入其他卤离子。',
              '剩余氢氧根会与银离子反应。',
              '银离子在碱性条件下还可能生成氧化银。',
            ],
            hints: ['先考虑水解液里除溴离子外还剩下什么。', '银离子遇过量的氢氧根可能产生棕褐色沉淀。'],
            why: String.raw`硝酸酸化可除去多余的 $\ce{OH-}$。此后利用 $\ce{Ag+ + Br- -> AgBr v}$ 检验。淡黄色沉淀对应溴化银。`,
          },
        ],
      },
      guide: {
        title: '用沉淀质量核对每个分子的溴数',
        lead: String.raw`取纯溴代烷 $5.00\,\mathrm{mmol}$，其中的溴经完全水解全部转成溴离子。按正确方法定量沉淀，得到干燥的 $\ce{AgBr}$ $1.88\,\mathrm{g}$。`,
        figure: record,
        steps: [
          {
            prompt: '这些沉淀对应多少毫摩尔溴离子？',
            answer: 10,
            unit: 'mmol',
            feedback: '质量除以摩尔质量先得到摩尔数，再换成毫摩尔。',
            hints: [
              '每个溴化银的化学式单位对应一个溴离子。',
              String.raw`用 $1.88$ 除以 $188$，再乘 $1000$。`,
            ],
            why: String.raw`$n(\ce{Br-})=n(\ce{AgBr})=\dfrac{1.88}{188}\,\mathrm{mol}=10.0\,\mathrm{mmol}$。`,
          },
          {
            prompt: '原溴代烷的每个分子中有几个溴原子？',
            answer: 2,
            unit: '个',
            feedback: '将溴离子的物质的量除以样品的物质的量，注意单位保持一致。',
            hints: ['水解没有丢失溴元素。', '比较溴原子总数与原有机分子总数的比。'],
            why: String.raw`每摩尔样品提供 $10.0/5.00=2$ 摩尔溴离子。原物质是二溴代烷。`,
          },
          {
            prompt: '若误用盐酸酸化，仍用沉淀总质量按溴化银计算，结果会怎样？银离子足量。',
            options: ['偏大', '偏小', '不变'],
            feedback: [
              '引入的氯离子也会进入沉淀。',
              '氯化银的摩尔质量较小，但它使总质量增加。',
              '两种酸都能除碱，但引入的阴离子不同。',
            ],
            hints: ['酸化时另引入了哪一种卤离子？', '原有溴化银全部生成，又增加了别的沉淀。'],
            why: String.raw`盐酸引入 $\ce{Cl-}$，会与银离子形成 $\ce{AgCl}$。混合沉淀的质量大于纯溴化银的质量，折算出的溴含量偏大。`,
          },
        ],
      },
    }
  }

  // C18-2. The three records refer to separate portions of an ideal
  // mixture. Each bar stacks the contributions to that record in mmol.
  {
    const subset = ['苯酚', '苯甲醇', '苯甲酸']
    const forms = ['OH', 'CH₂OH', 'COOH']
    const tones = [teal, blue, plum],
      hues = ['jade', 'azure', 'iris']
    function balance([p, a, c]) {
      const rows = [
        [p, a, c],
        [2 * p, 0, 2 * c],
        [0, 0, 2 * c],
      ]
      return { rows, total: rows.map((portions) => portions.reduce((n, k) => n + k, 0)) }
    }
    function three(v, done) {
      const { rows, total } = balance(v)
      return plate(
        '三份等量样品各含' +
          v.map((n, j) => subset[j] + 2 * n + ' 毫摩尔').join('、') +
          '。分行表示不同组分对三项记录的贡献',
        rep(3, (j) => {
          const x = 62 + 118 * j,
            col = tones[j],
            u = x - (j ? 8 : 3)
          return (
            screen(x - 54, 4, 108, 118, hues[j], paper) +
            t(u - 5.5, 27, forms[j], col, 15, 'start') +
            bond(u, 33, u, 43, 1, col) +
            ring(u, 62, 19, [0, 2, 4]) +
            t(x, 102, 2 * v[j] + ' mmol', col, 14)
          )
        }) +
          t(24, 144, '记录', edge, 13, 'start') +
          t(211, 144, '每一格代表 1 mmol', edge, 13) +
          rep(3, (j) => {
            const y = 166 + 29 * j
            let start = 0
            return (
              t(14, y + 5, ['生成 H₂', '消耗 NaOH', '生成 CO₂'][j], ink, 13, 'start') +
              rep(12, (k) => r(98 + 18 * k, y - 7, 16, 14, line)) +
              rows[j]
                .map((count, k) => {
                  const result = rep(count, (u) => {
                    const x = 98 + 18 * (start + u)
                    return crisp(
                      chip(x, y - 7, 16, 14, tones[k], 2) +
                        r(x + 2, y - 5, 12, 1.4, white) +
                        r(x + 2, y - 3, 2, 2, mint)
                    )
                  })
                  start += count
                  return result
                })
                .join('') +
              t(336, y + 5, total[j], done ? teal : ink, 15)
            )
          }),
        245
      )
    }
    function spacing(_, done) {
      return plate(
        '比较苯酚和苯乙醇中的羟基，后者的氧原子与苯环之间隔着两个饱和碳',
        rep(2, (j) => {
          const y = 56 + j * 102
          return (
            badge(29, y + 5, j ? '乙' : '甲', 31) +
            ring(100, y, 39, [0, 2, 4], ink, ink, 0) +
            bond(139, y, 164, y, 1, j || !done ? ink : brick, 4, 2.3) +
            (j
              ? t(169, y + 6, 'CH₂CH₂', ink, 17, 'start') + bond(235, y, 258, y, 1, done ? blue : ink, 4, 2.2)
              : '') +
            t(j ? 263 : 170, y + 6, 'OH', done ? (j ? blue : brick) : ink, 17, 'start') +
            (done ? badge(201, y + 33, j ? '醇羟基' : '酚羟基', 101, j ? blue : brick, j ? ice : warm) : '')
          )
        }) + t(180, 220, '沿羟基的氧向左看第一根键', edge, 14),
        233
      )
    }
    function replacement(i, done) {
      const color = i ? blue : teal
      return plate(
        (i ? '将两毫摩尔苯酚换为苯甲醇' : '将两毫摩尔苯甲醇换为苯酚') + '，其余组分保持不变',
        rep(2, (j) => {
          const x = 78 + j * 205,
            k = i ? j : 1 - j
          return (
            t(x, 26, '2 mmol', edge, 14) +
            ring(x, 71, 27, [0, 2, 4]) +
            bond(x, 98, x, 115) +
            t(x - 6, 132, forms[k], tones[k], 16, 'start')
          )
        }) +
          arrow(130, 78, 230, 78, color, 2.3) +
          t(180, 62, '等量替换', color, 14) +
          rep(3, (k) => {
            const x = 60 + 120 * k
            return (
              badge(x, 170, ['放出 H₂', '消耗 NaOH', '放出 CO₂'][k], 109, edge, ice) +
              t(
                x,
                201,
                done ? (k === 1 ? (i ? '减少 2 mmol' : '增加 2 mmol') : '不变') : '？',
                k === 1 && done ? brick : edge,
                14
              )
            )
          }),
        219
      )
    }
    function oxidation(i, done) {
      const primary = i === 0,
        tertiary = i === 2
      const h = 2 - i
      const color = done && h ? brick : ink
      // Each oxygen is written above the same carbon. The two H atoms
      // removed are an O-H hydrogen and a hydrogen on that carbon.
      function fragment(x, after) {
        return (
          species(x, 106, 'C', ink, 17) +
          bond(x - 11, 106, x - 30, 106) +
          t(x - 34, 111, primary ? 'H₃CCH₂CH₂' : tertiary ? 'H₃C' : 'H₃CCH₂', ink, 14, 'end') +
          bond(x, 115, x, 137) +
          species(x, 150, primary ? 'H' : 'CH₃', ink, 15) +
          (after
            ? bond(x, 95, x, 66, 2, teal, 5, 2.2) + species(x, 55, 'O', teal, 17)
            : bond(x, 95, x, 66) +
              species(x, 55, 'O', ink, 17) +
              bond(x + 10, 55, x + 27, 55, 1, color) +
              species(x + 38, 55, 'H', color, 15) +
              bond(x + 10, 106, x + 27, 106, 1, tertiary ? ink : color) +
              t(x + 32, 111, tertiary ? 'CH₃' : 'H', tertiary ? ink : color, 15, 'start'))
        )
      }
      return plate(
        ['1-丁醇', '2-丁醇', '2-甲基-2-丙醇'][i] + '的局部结构。比较羟基与所连碳上的氢',
        badge(180, 21, ['1-丁醇', '2-丁醇', '2-甲基-2-丙醇'][i], 161) +
          fragment(122, false) +
          arrow(tertiary ? 193 : 172, 105, 207, 105, teal, 2, 6) +
          (done && h
            ? fragment(325, true)
            : badge(
                280,
                111,
                done ? '不能照此氧化' : '产物？',
                131,
                done ? brick : pine,
                done ? warm : fog
              )) +
          t(
            180,
            190,
            done
              ? ['仍留一个氢，形成醛基', '羰基碳直接连两个碳，得到酮', '连羟基的碳上没有氢'][i]
              : '只考虑形成羰基且保持碳骨架的氧化',
            edge,
            14
          ) +
          t(180, 217, done && h ? '红色标出转化时脱去的两个氢' : '只画有机物部分', gray, 13),
        231
      )
    }
    function isomers(i, done) {
      const explain = i === 2 && done
      return plate(
        '甲、乙均在苯环上有两个羟基。另一条侧链甲为 CH₂CH₂OH，乙为 CH(OH)CH₃',
        rep(2, (j) => {
          const y = 56 + 108 * j
          return (
            badge(20, y + 4, j ? '乙' : '甲', 29) +
            ring(104, y, 30, [0, 2, 4], ink, ink, 0) +
            rep(2, (k) => {
              const a = k ? 120 : 240
              return (
                bond(...xy(104, y, 30, a), ...xy(104, y, 42, a), 1, done && i === 0 ? teal : ink) +
                t(77, y + (k ? 39 : -39) + 5, 'HO', done && i === 0 ? teal : ink, 15, 'end')
              )
            }) +
            bond(134, y, 156, y) +
            t(161, y + 6, j ? 'CH(OH)CH₃' : 'CH₂CH₂OH', explain ? brick : ink, 16, 'start') +
            (explain ? t(305, y + 5, j ? '得酮' : '得醛', j ? brick : pine, 14) : '')
          )
        }) +
          t(
            180,
            232,
            done
              ? ['一分子中各有两个酚羟基', '每个分子中三处羟基都能与钠反应', '只比较醇羟基所在部分的氧化'][i]
              : '同分异构体　C₈H₁₀O₃',
            edge,
            14
          ),
        245
      )
    }
    islandMissions['C18-2'] = {
      title: '三色配方间',
      crew: 'tower',
      brief: '从三份反应记录反推原样品的组成',
      intro:
        '配方间的三个原料标签还在，每种各有多少却被潮水冲掉了。把三份等量样品的记录放在一起，就能找回配比。',
      observe: {
        title: '都带苯环和羟基，都是酚吗',
        lead: '判断羟基类型要看氧原子直接连接的碳。酚羟基与芳香环上的碳直接相连，醇羟基与饱和碳相连。',
        figure: spacing,
        steps: [
          {
            prompt: '甲、乙中哪一个属于酚？',
            options: ['只有甲', '只有乙', '两者都属于酚'],
            feedback: [
              '甲的羟基氧直接连着环碳。',
              '乙的氧直接连着侧链上的饱和碳。',
              '只要氧与苯环之间还隔着饱和碳，就不能把该羟基算作酚羟基。',
            ],
            hints: ['从氧原子出发，只沿一根键走到相邻的碳。', '乙中羟基旁的亚甲基属于侧链。'],
            why: String.raw`甲是苯酚，乙是苯乙醇。乙有苯环，但羟基连在侧链上的 $\ce{CH2}$，属于醇羟基。`,
          },
        ],
      },
      operate: {
        title: '让三行记录同时吻合',
        lead: '三份样品的组成和用量相同。分别按干燥样品与钠、另两份与氢氧化钠和碳酸氢钠的反应计量，试剂都足量。忽略组分间反应。格子的颜色对应上方三种组分。',
        mount: harborWorkshop({
          goal: String.raw`每份含三种组分。第一份放出 $6\,\mathrm{mmol}$ 氢气，第二份消耗 $8\,\mathrm{mmol}$ 氢氧化钠，第三份放出 $2\,\mathrm{mmol}$ 二氧化碳。复原各组分的用量。`,
          controls: subset.map((x, k) => ({
            name: x + '的物质的量（mmol）',
            labels: ['0', '2', '4', '6'],
            start: [1, 1, 2][k],
          })),
          picture: three,
          meters: (v) =>
            balance(v).total.map((n, k) => [['放出氢气', '消耗氢氧化钠', '放出二氧化碳'][k], n + ' mmol']),
          check: (v) => {
            const {
              total: [h, b, c],
            } = balance(v)
            if (c !== 2)
              return '先看第三行。保持另两种用量不变，分别调整一种，找出能使碳酸氢钠放出气体的组分。'
            if (b !== 8) return '第三行已符合。氢氧化钠除与苯甲酸反应外，还会中和哪一种组分？'
            return h === 6 || '还差第一行。三种组分都能提供氢原子，两个氢原子才合成一个氢分子。'
          },
          hints: [
            '把三种用量先调到零，再逐一加入，观察哪些行会改变。',
            '苯甲酸可与碳酸氢钠放出二氧化碳。氢氧化钠还会中和苯酚。',
            '三种分子各有一个可被钠替换的氢。各组分的物质的量之和是氢气的两倍。',
          ],
          pass: String.raw`由二氧化碳先确定苯甲酸。氢氧化钠再扣除中和酸的部分，余量对应苯酚。可被替换的氢共 $12\,\mathrm{mmol}$，据此算得苯甲醇。`,
          submit: '核对三行记录',
        }),
      },
      discover: {
        title: '等量替换后，哪一项会变化',
        lead: '以下两个替换实验分别从原配方出发。常规计量中，普通酚与氢氧化钠反应，与碳酸氢钠不按放出二氧化碳计算。',
        figure: replacement,
        steps: [
          {
            prompt: '等量苯酚替换苯甲醇。只有哪一项会改变？',
            options: ['氢氧化钠的消耗量', '氢气的生成量', '二氧化碳的生成量'],
            feedback: [
              '酚羟基的酸性比普通醇羟基强。',
              '两种分子各有一个能被钠替换的羟基氢。',
              '替换过程中苯甲酸用量没有改变。',
            ],
            hints: ['比较两种分子中的羟基数和羟基类型。', '酚羟基能与氢氧化钠反应，普通醇羟基不计。'],
            why: '苯酚失去氢离子后形成的酚氧负离子，负电荷能在较大范围内分散。因此苯酚比普通醇更容易失去氢离子，可用氢氧化钠中和。',
          },
          {
            prompt: '反向替换，等量苯甲醇替换苯酚。三项记录应当如何改变？',
            options: [
              String.raw`只少消耗 $2\,\mathrm{mmol}$ 氢氧化钠`,
              String.raw`只少生成 $1\,\mathrm{mmol}$ 氢气`,
              String.raw`多生成 $2\,\mathrm{mmol}$ 二氧化碳`,
            ],
            feedback: ['一个酚羟基对应一个氢氧根。', '换进来的苯甲醇也可以提供羟基氢。', '苯甲醇没有羧基。'],
            hints: ['把两种分子共同的反应先划去。', '每少一摩尔苯酚，少消耗一摩尔氢氧化钠。'],
            why: String.raw`酚羟基减少 $2\,\mathrm{mmol}$，新增的醇羟基不参与氢氧化钠中和。羟基的总量和羧基的量各自保持不变。`,
          },
        ],
      },
      derive: {
        title: '形成羰基，还要从哪里脱去氢',
        lead: '只考虑醇在铜催化下被氧气氧化为醛或酮，保持碳骨架。形成碳氧双键时，氧和连氧的碳都要各少连一个氢。',
        figure: oxidation,
        steps: [
          {
            prompt: '1-丁醇中，羟基所连碳原本带两个氢。按图氧化后该碳还带几个氢？',
            answer: 1,
            unit: '个',
            feedback: '两个脱去的氢来自不同原子。并非都从连氧的碳上脱去。',
            hints: ['氧原子原来连着一个氢。', '连氧的碳只需空出一个价键，与氧形成双键。'],
            why: '原来连在氧上的氢与连在该碳上的一个氢一同脱去。羰基碳上还带一个氢，形成醛基，得到丁醛。',
          },
          {
            prompt: '把羟基移到 2 位，按同样模型得到哪类产物？',
            options: ['酮', '醛', '不能氧化成羰基化合物'],
            feedback: [
              '形成的羰基碳两侧都连接碳。',
              '若为醛，羰基碳上还应留有氢。',
              '这个碳上原本还有一个氢。',
            ],
            hints: ['先看羟基所在的碳还连接哪两个烃基。', '从该碳上去掉一个氢，检查是否还剩氢。'],
            why: '2-丁醇的羟基所在碳只带一个氢。氧化后该碳一侧连甲基，另一侧连乙基，形成丁酮。',
          },
          {
            prompt: '第三种醇为什么不能沿该途径生成羰基化合物？',
            options: ['连羟基的碳上没有氢', '羟基本身没有氢', '所有带支链的醇都不能氧化'],
            feedback: [
              '这个碳已经直接连接三个碳和一个氧。',
              '氧原子仍然连接一个氢。',
              '支链是否存在与羟基碳上是否有氢是两回事。',
            ],
            hints: [
              '将羟基所在碳的四个价键逐一数清。',
              '若直接与氧形成双键，同时还要保留全部碳碳键，碳的价键数会是多少？',
            ],
            why: '要形成羰基并保持碳骨架，羟基所在的碳原来至少带一个氢。叔醇不满足该条件。这里的结论仅限于题设的氧化方式。',
          },
        ],
      },
      guide: {
        title: '中和记录相同，如何再区分两种结构',
        lead: '甲、乙是两种同分异构体。分别从各物质中取等量的干燥样品，按指定反应独立判断。',
        figure: isomers,
        steps: [
          {
            prompt: String.raw`各取 $0.040\,\mathrm{mol}$。每份样品最多消耗多少摩尔氢氧化钠？`,
            answer: 0.08,
            unit: 'mol',
            decimals: 2,
            feedback: '先看有几个羟基直接连在苯环上。侧链上的普通醇羟基不计。',
            hints: ['两种分子都含三个羟基。', '苯环上有两处可以与氢氧根发生中和。'],
            why: String.raw`两种分子均有两个酚羟基和一个醇羟基。每份可消耗 $0.040\times2=0.080\,\mathrm{mol}$ 氢氧化钠。`,
          },
          {
            prompt: String.raw`换取等量的两份样品分别与足量金属钠反应，各可生成多少摩尔氢气？`,
            answer: 0.06,
            unit: 'mol',
            decimals: 2,
            feedback: '金属钠还可以替换醇羟基上的氢。由氢原子数换成氢分子数时要除以二。',
            hints: ['逐一核对三处氧氢键。', '每个氢分子含两个氢原子。'],
            why: String.raw`每个分子含三个可被替换的羟基氢。每份生成 $0.040\times3/2=0.060\,\mathrm{mol}$ 氢气，仍不能据此区分。`,
          },
          {
            prompt: '若已知某选择性氧化只把侧链的醇羟基转化为羰基，甲、乙分别生成什么？',
            options: ['甲生成醛，乙生成酮', '甲生成酮，乙生成醛', '甲、乙均生成醛'],
            feedback: [
              '两种结构的羟基都在侧链上，但羟基所连碳的氢数不同。',
              '甲的羟基所在碳位于侧链末端。',
              '乙的羟基所在碳直接连接环碳和甲基碳。',
            ],
            hints: ['只比较羟基所在的侧链碳。', '从该碳上取走一个氢，谁还能留下一个氢？'],
            why: String.raw`甲的侧链变为 $\ce{\bond{-}CH2CHO}$，乙的侧链变为 $\ce{\bond{-}COCH3}$。这次反应反映了侧链上的连接差异。`,
          },
        ],
      },
    }
  }

  // C18-3. Stoichiometry only. Limiting silver caps the readout even if
  // a molecule contains more than one aldehyde. A separate sample is
  // used for the independent hydrogenation record.
  {
    const samples = [
      { name: '丙醛', formula: 'CH₃CH₂CHO', aldehyde: 1, ketone: 0 },
      { name: '丙酮', formula: 'CH₃COCH₃', aldehyde: 0, ketone: 1 },
      { name: '丁二醛', formula: 'OHCCH₂CH₂CHO', aldehyde: 2, ketone: 0 },
      { name: '4-氧代戊醛', formula: 'CH₃COCH₂CH₂CHO', aldehyde: 1, ketone: 1 },
    ]
    function reduction([a, b, c]) {
      const sample = samples[a],
        n = b + 1,
        provided = 2 * (c + 1)
      const need = n * sample.aldehyde * 2,
        h2 = n * (sample.aldehyde + sample.ketone)
      const ag = Math.min(need, provided),
        rest = provided - ag
      return { sample, n, provided, need, ag, rest, h2 }
    }
    // Each pair of tiles represents 2 mmol Ag, not a rate or film thickness.
    function tiles(x, y, ag, rest) {
      return (
        screen(x - 6, y - 6, 150, 94, 'ochre') +
        rep(8, (j) => {
          const u = x + (j % 4) * 35,
            v = y + Math.floor(j / 4) * 42
          if (j >= ag)
            return (
              crisp(chip(u + 1, v + 1, 31, 38, '#41616b') + chip(u + 3, v + 3, 27, 34, '#15343f')) +
              (j < ag + rest ? ball(u + 16, v + 19, 8, 'azure') : '')
            )
          return g(
            u,
            v,
            crisp(
              chip(1, 1, 31, 38, '#86979f') +
                chip(2, 2, 29, 35, '#c2dde1') +
                r(2, 23, 29, 14, '#7099aa') +
                r(2, 20, 29, 3, '#99b6c5') +
                r(2, 2, 29, 2, white) +
                r(3, 4, 2, 32, '#dfefee') +
                rep(8, (k) => r(4 + k * 3, 25 - 3 * k, 3, 7, k % 2 ? white : '#f3fcfb')) +
                rep(5, (k) => r(16 + k * 3, 30 - 3 * k, 3, 3, '#d5f1f3')) +
                r(31, 2, 1, 35, '#50677c') +
                r(3, 36, 28, 2, '#486174')
            )
          )
        })
      )
    }
    function silver(v, done) {
      const { sample, n, ag, rest, h2 } = reduction(v)
      return plate(
        '候选 ' +
          sample.name +
          '，两份各 ' +
          n +
          ' 毫摩尔。甲份析出银 ' +
          ag +
          ' 毫摩尔，乙份加氢消耗氢气 ' +
          h2 +
          ' 毫摩尔',
        port(62) +
          screen(32, 6, 296, 51, 'slate', paper) +
          t(145, 38, sample.formula, ink, 17) +
          badge(273, 36, n + ' mmol', 87, blue, ice) +
          t(93, 98, '甲份　银的去向', ink, 14) +
          t(269, 98, '乙份　完全加氢', ink, 14) +
          tiles(25, 116, ag, rest) +
          screen(193, 110, 151, 94, 'jade') +
          rep(6, (j) => {
            const x = 226 + (j % 3) * 43,
              y = 138 + Math.floor(j / 3) * 38
            return j < h2
              ? ball(x - 6, y, 8, 'jade') + ball(x + 6, y, 8, 'jade')
              : o(x - 6, y, 7, 'none', '#60858b', 1.2) + o(x + 6, y, 7, 'none', '#60858b', 1.2)
          }) +
          t(93, 225, '银格为 Ag，蓝球为 Ag(Ⅰ)', edge, 13) +
          t(268, 225, '一对绿球为一份 H₂', edge, 13) +
          t(
            180,
            249,
            done ? '银有剩余，可以按醛基数计量' : '一个银格、一颗蓝球或一对绿球均表示 1 mmol',
            pine,
            13
          ),
        261
      )
    }
    function carbonyl(_, done) {
      return plate(
        '比较丁醛与丁酮。两者都含碳氧双键，羰基碳连接的另两个基团不完全相同',
        rep(2, (j) => {
          const y = 77 + 95 * j
          return (
            badge(25, y + 4, j ? '乙' : '甲', 31) +
            t(151, y + 5, j ? 'H₃CCH₂' : 'H₃CCH₂CH₂', ink, 16, 'end') +
            bond(156, y, 187, y) +
            species(197, y, 'C', ink, 17) +
            bond(197, y - 9, 197, y - 35, 2, brick, 5) +
            species(197, y - 45, 'O', brick, 17) +
            bond(207, y, 235, y) +
            t(241, y + 5, j ? 'CH₃' : 'H', done ? (j ? brick : teal) : ink, 16, 'start') +
            (done ? badge(295, y - 28, j ? '酮' : '醛', 72, j ? brick : teal, j ? warm : fog) : '')
          )
        }) + t(180, 217, done ? '甲的羰基碳还连着一个氢' : '先指出羰基碳，再看它还连着谁', pine, 14),
        232
      )
    }
    function limit(i, done) {
      const excess = i === 1
      return plate(
        '比较等物质的量的丙醛和丁二醛。两份各用' + (excess ? '十' : '四') + '毫摩尔一价银',
        badge(180, 24, '两种样品均取 2 mmol', 191) +
          rep(2, (j) => {
            const y = 67 + 78 * j,
              supply = excess ? 10 : 4
            return (
              t(18, y, ['丙醛', '丁二醛'][j], ink, 15, 'start') +
              t(99, y, 'Ag(Ⅰ)  ' + supply + ' mmol', edge, 14, 'start') +
              rep(supply, (k) => r(99 + k * 23, y + 15, 20, 15, line)) +
              (!excess || done
                ? rep(excess ? 4 + 4 * j : 4, (k) => panel(99 + k * 23, y + 15, 20, 15, 'slate'))
                : '') +
              t(18, y + 30, excess && !done ? '？' : (excess ? 4 + j * 4 : 4) + ' mmol', teal, 14, 'start')
            )
          }) +
          t(
            180,
            218,
            done
              ? excess
                ? '银过量后，两份的析银量不同'
                : '给出的银已用尽，读数受到限制'
              : '一格对应 1 mmol 银，实格表示已析出的银',
            edge,
            13
          ),
        231
      )
    }
    function electrons(i, done) {
      if (i === 2)
        return plate(
          '甲醛经甲酸盐继续氧化为碳酸盐。碳元素的化合价由零升至正四价',
          badge(180, 28, '甲醛完全氧化，银足量', 204) +
            rep(3, (j) => {
              const x = 54 + j * 126
              return (
                t(x, 82, ['HCHO', 'HCOO⁻', 'CO₃²⁻'][j], ink, 17) +
                t(x, 111, ['0', '+2', '+4'][j], brick, 16) +
                (j < 2 ? arrow(x + 36, 76, x + 88, 76, teal, 1.9) : '') +
                (j < 2 && done ? t(x + 62, 151, '失 2e⁻', teal, 15) : '')
              )
            }) +
            t(180, 196, done ? '合计失去四个电子，可还原四个一价银' : '下排数字为碳元素的化合价', edge, 14),
          214
        )
      return plate(
        '普通醛基氧化成羧酸根。羰基碳与氧和氢相连的情况改变',
        rep(2, (j) => {
          const x = 82 + j * 196
          return (
            t(x - 52, 93, 'R', ink, 16) +
            bond(x - 42, 87, x - 11, 87) +
            species(x, 87, 'C', ink, 17) +
            bond(x, 77, x, 50, 2, brick, 5) +
            species(x, 40, 'O', brick, 17) +
            bond(x + 11, 87, x + 36, 87) +
            t(x + 41, 93, j ? 'O⁻' : 'H', j ? brick : blue, 16, 'start') +
            t(x, 132, j ? '羧酸根' : '醛基', ink, 14) +
            (i || done ? badge(x, 167, j ? '+3' : '+1', 86, brick, warm) : '')
          )
        }) +
          arrow(155, 88, 205, 88, teal, 2.2) +
          t(180, 69, '氧化', teal, 14) +
          t(
            180,
            210,
            done
              ? i
                ? '每个醛基给出两个电子，还原两个 Ag(Ⅰ)'
                : '羰基碳的化合价由 +1 升至 +3'
              : i
                ? '每还原一个 Ag(Ⅰ)，需要一个电子'
                : 'R 代表烃基，只比较图中的羰基碳',
            edge,
            14
          ),
        225
      )
    }
    function evidence(i, done) {
      if (i === 2)
        return plate(
          '甲酸乙酯水解所得甲酸根进一步氧化。甲酸根碳的化合价升高两价',
          t(180, 27, '甲酸乙酯　HCOOCH₂CH₃', ink, 16) +
            arrow(180, 39, 180, 72, teal, 1.9) +
            t(206, 61, '碱性水解', edge, 13, 'start') +
            t(180, 99, 'HCOO⁻　和　CH₃CH₂OH', ink, 16) +
            arrow(120, 114, 120, 151, brick, 2.1) +
            t(148, 141, '提供电子', brick, 13, 'start') +
            t(120, 172, 'CO₃²⁻', brick, 16) +
            t(180, 207, done ? '每个甲酸根可还原两个一价银' : '只跟踪甲酸根中的碳', edge, 14),
          221
        )
      return plate(
        '两种酯均含三个碳。比较水解所得的含羰基片段' + (done ? '，甲可形成甲酸盐' : ''),
        badge(180, 25, '分子式均为 C₃H₆O₂', 191) +
          rep(2, (j) => {
            const y = 82 + 85 * j,
              x = 134
            return (
              badge(24, y + 4, j ? '乙' : '甲', 30) +
              t(x - 32, y + 5, j ? 'H₃C' : 'H', done && !j ? teal : ink, 16, 'end') +
              bond(x - 27, y, x - 10, y) +
              species(x, y, 'C', ink, 17) +
              bond(x, y - 10, x, y - 28, 2, brick, 5) +
              species(x, y - 38, 'O', brick, 16) +
              bond(x + 11, y, x + 30, y) +
              species(x + 41, y, 'O', ink, 16) +
              bond(x + 51, y, x + 72, y) +
              t(x + 77, y + 5, j ? 'CH₃' : 'CH₂CH₃', ink, 16, 'start') +
              (i || done ? dash(x + 21, y - 24, x + 21, y + 25, teal, 1.8) : '')
            )
          }) +
          t(
            180,
            217,
            done
              ? i
                ? '甲可水解出甲酸盐，乙生成乙酸盐'
                : '两种结构都具有酯基'
              : i
                ? '沿虚线处水解，跟踪左侧片段'
                : '先看羰基碳与哪个氧相连',
            pine,
            14
          ),
        231
      )
    }
    islandMissions['C18-3'] = {
      title: '银辉反射廊',
      crew: 'cell',
      brief: '用析银和加氢两份记录找回反光片的样品卡',
      intro: '反射廊里有两块同样亮的银片，样品标签却不同。演算仪保存了银的来去和另一份样品的加氢记录。',
      observe: {
        title: '同样都有羰基，谁还带着醛基',
        lead: '两种物质都是只含醛基或酮羰基的链状化合物。普通醛能还原银氨溶液中的一价银，普通酮不能。',
        figure: carbonyl,
        steps: [
          {
            prompt: '从结构判断，哪一份能发生银镜反应？',
            options: ['只有甲', '只有乙', '甲、乙都能'],
            feedback: [
              '甲的羰基碳直接连着一个氢。',
              '乙的羰基两边都连着碳。',
              '出现碳氧双键还不能说明一定有醛基。',
            ],
            hints: ['先找与氧形成双键的碳。', '普通醛的这个碳还直接与一个氢相连。'],
            why: '甲为丁醛，乙为丁酮。两者都可在适当条件下加氢，只有甲能按普通醛基的反应还原一价银。',
          },
        ],
      },
      operate: {
        title: '给相同样品做两份独立的物料记录',
        lead: String.raw`甲份进行银镜反应，只计普通醛基的还原作用。乙份的醛、酮羰基全部加氢，两份样品的物质的量相等。银的摩尔质量取 $108\,\mathrm{g/mol}$。`,
        mount: harborWorkshop({
          goal: String.raw`甲份析出 $648\,\mathrm{mg}$ 银且一价银有剩余。乙份消耗 $6\,\mathrm{mmol}$ 氢气。找出符合两份记录的样品与用量。`,
          controls: [
            { name: '候选样品', labels: samples.map((s) => s.name), start: 2 },
            { name: '每份样品（mmol）', labels: ['1', '2', '3'], start: 1 },
            { name: '甲份原有的一价银（mmol）', labels: ['2', '4', '6', '8'], start: 1 },
          ],
          picture: silver,
          meters: (v) => {
            const { ag, rest, h2 } = reduction(v)
            return [
              ['析出的银', ag + ' mmol'],
              ['剩余的一价银', rest + ' mmol'],
              ['消耗的氢气', h2 + ' mmol'],
            ]
          },
          check: (v) => {
            const { ag, rest, h2 } = reduction(v)
            if (!rest) return '给出的一价银已经用尽。即使析银量相符，也不能据此判定醛基已经反应完全。'
            if (ag !== 6) return '把银的质量换成毫摩尔。银有剩余时，再核对每份样品中普通醛基的物质的量。'
            return h2 === 6 || '析银量已经符合。乙份还有没有不还原银、却能加氢的羰基？'
          },
          hints: [
            '先固定样品，增加一价银的量，观察析出的银何时不再增加。',
            '每摩尔普通醛基还原两摩尔一价银。先求记录中银的物质的量。',
            '一摩尔醛基或酮羰基都消耗一摩尔氢气，对比甲、乙两份记录。',
          ],
          pass: String.raw`每份样品含 $3\,\mathrm{mmol}$ 醛基和等量酮羰基。只有前者析银，但两者都能加氢。甲份剩余的一价银说明银的供给充足。`,
          submit: '核对反光片记录',
        }),
      },
      discover: {
        title: '读数受到谁的限制',
        lead: '两份溶液各含一种普通醛。丙醛每个分子有一个醛基，丁二醛有两个。比较反应完全后银的记录。',
        figure: limit,
        steps: [
          {
            prompt: '图中两次析银量恰好相同，最合理的解释是什么？',
            options: [
              '一价银的供给把两次读数都限制住了',
              '丁二醛的两个醛基互相抵消',
              '每个分子最多只能提供两个电子',
            ],
            feedback: [
              '两次提供的一价银都已用尽。',
              '两个普通醛基都能还原一价银。',
              '可以还原多少一价银要看分子中还原性基团的种类和数目。',
            ],
            hints: ['把给出的一价银与析出的银作比较。', '继续增加一价银，哪一种样品还可能有未反应的醛基？'],
            why: '析出的银不会多于原来的一价银。当前两组的一价银都用完了，读数相同不足以说明两种分子的还原能力相同。',
          },
          {
            prompt: '若每份改为提供 10 毫摩尔一价银，丁二醛这份能析出多少毫摩尔银？',
            answer: 8,
            unit: 'mmol',
            feedback: '先算醛基的物质的量，再比较需要的一价银与可用的一价银。',
            hints: ['每个丁二醛分子有两个普通醛基。', '普通醛基与一价银按一比二反应。'],
            why: String.raw`$2\,\mathrm{mmol}$ 丁二醛含 $4\,\mathrm{mmol}$ 醛基，可以还原 $8\,\mathrm{mmol}$ 一价银。此时银过量，才看出与丙醛的差别。`,
          },
        ],
      },
      derive: {
        title: '用电子守恒确定析银倍数',
        lead: '按化合价规则，碳与氧的每根共价键给碳计正一，与氢的每根键计负一，碳碳键计零。双键按两根计。',
        figure: electrons,
        steps: [
          {
            prompt: '普通醛基氧化成羧酸根时，原羰基碳的化合价升高多少？',
            answer: 2,
            unit: '',
            feedback: '不要只数氧原子。失去一根碳氢键也会改变碳的化合价。',
            hints: ['醛基中有碳氧双键和一根碳氢键。', '变成羧酸根后，碳与氧共有三份成键，碳氢键不再存在。'],
            why: String.raw`反应前为 $+2-1=+1$，反应后为 $+3$，升高两价，相当于失去两个电子。`,
          },
          {
            prompt: '一摩尔普通醛基完全氧化为羧酸盐，最多还原多少摩尔一价银？',
            answer: 2,
            unit: 'mol',
            feedback: '银从正一价降到零价，每个银只接受一个电子。',
            hints: ['先求这部分醛基共给出多少摩尔电子。', '氧化剂接受的电子数必须与还原剂给出的电子数相等。'],
            why: '每个普通醛基提供两个电子，每个一价银接受一个电子。两者的物质的量之比为一比二。',
          },
          {
            prompt: '若甲醛完全氧化到碳酸盐，每摩尔甲醛最多还原多少摩尔一价银？',
            answer: 4,
            unit: 'mol',
            feedback: '题设终点已越过甲酸盐，还需考虑第二步氧化。',
            hints: ['甲醛分子里有两根碳氢键，碳的起始化合价为零。', '直接比较甲醛与碳酸盐中碳的化合价。'],
            why: String.raw`甲醛中的碳从 $0$ 价升至 $+4$ 价，合计提供四个电子。只有题设允许继续氧化至碳酸盐时，才按四倍计。`,
          },
        ],
      },
      guide: {
        title: '银镜阳性，能直接认定是醛吗',
        lead: '样品 X 是图中两种酯之一。碱性条件下甲酸酯可水解出甲酸盐，甲酸盐能还原一价银。只考虑题设反应。',
        figure: evidence,
        steps: [
          {
            prompt: '甲的羰基碳直接连着一个氢。为什么仍将它归为酯？',
            options: [
              '羰基碳还通过氧原子连着乙基',
              '凡含两个氧原子的物质都是酯',
              '能发生银镜反应的物质都是酯',
            ],
            feedback: ['这部分连接是甲酸与乙醇形成的酯基。', '羧酸也含两个氧。', '普通醛也可发生银镜反应。'],
            hints: ['既要看羰基碳上的氢，也要看它另一侧的原子。', '确认是否有一个氧同时连着羰基碳和烃基碳。'],
            why: String.raw`甲有 $\ce{HCOOCH2CH3}$ 的酯结构，属于甲酸乙酯。只看羰基碳上有氢，容易误判类别。`,
          },
          {
            prompt: 'X 的银镜反应阳性。哪一种结构和推断理由都符合记录？',
            options: ['甲，水解可产生甲酸盐', '乙，水解可产生甲酸盐', '乙，乙酸盐能按普通醛基计量'],
            feedback: [
              '甲的羰基碳上带氢。',
              '乙在羰基碳一侧连的是甲基，水解产生乙酸盐。',
              '乙酸盐没有甲酸盐的这种还原性。',
            ],
            hints: ['水解后，原来与羰基碳直接相连的氢或甲基仍然保留。', '区分甲酸盐与乙酸盐。'],
            why: '甲水解得到甲酸盐和乙醇，乙水解得到乙酸盐和甲醇。银镜阳性提示有相应的还原性，不能据此直接认定原样品属于醛。',
          },
          {
            prompt: String.raw`取 $10.0\,\mathrm{mmol}$ 的 X。甲酸根全部氧化至碳酸根，理论析银多少克？银的摩尔质量取 $108\,\mathrm{g/mol}$。`,
            answer: 2.16,
            unit: 'g',
            decimals: 2,
            feedback: '甲酸根中的碳已是正二价。先用电子守恒求析银量，再把毫摩尔换为摩尔。',
            hints: ['每个酯分子只给出一个甲酸根。', '碳元素由正二价升至正四价，每个一价银得一个电子。'],
            why: String.raw`$10.0\,\mathrm{mmol}$ 的甲酸根给出 $20.0\,\mathrm{mmol}$ 电子，析出银的质量为 $0.0200\times108=2.16\,\mathrm{g}$。`,
          },
        ],
      },
    }
  }

  // C18-4. A movable cut is an annotation, never a proposed reaction
  // product. Track the two singly bonded oxygens across each proposed cut.
  {
    const cuts = [77, 115, 237, 273]
    function trace([a, b, n]) {
      const retained = [a === 0, b === 1]
      return { retained, selected: [a, 2 + b], alkali: n + 2 }
    }
    function esterPair(y, selected = [], done = false) {
      const cutter = (x, k) => {
        const hit = selected.includes(k)
        const col = hit ? (done ? teal : brick) : gray
        return (
          (hit
            ? dash(x, y - 25, x, y + 20, col, 2.2, '4 3') +
              f('M' + (x - 5) + ' ' + (y - 30) + 'h10l-5 9Z', col)
            : '') + badge(x, y + 41, 'ABCD'[k], 27, col, hit ? (done ? fog : warm) : line)
        )
      }
      return (
        species(26, y, 'H₃C', ink, 15) +
        bond(44, y, 51, y) +
        species(60, y, 'C', ink, 16) +
        bond(60, y - 9, 60, y - 30, 2, ink, 4) +
        species(60, y - 40, 'O', brick, 16) +
        bond(68, y, 86, y) +
        species(94, y, 'O', blue, 16) +
        bond(103, y, 128, y) +
        ring(157, y, 29, [0, 2, 4], ink, ink, 0) +
        bond(186, y, 195, y) +
        species(212, y, 'CH₂', ink, 15) +
        bond(229, y, 245, y) +
        species(253, y, 'O', blue, 16) +
        bond(261, y, 284, y) +
        species(292, y, 'C', ink, 16) +
        bond(292, y - 9, 292, y - 30, 2, ink, 4) +
        species(292, y - 40, 'O', brick, 16) +
        bond(300, y, 316, y) +
        species(334, y, 'CH₃', ink, 15) +
        cuts.map(cutter).join('')
      )
    }
    function knife(v, done) {
      const { retained, selected, alkali } = trace(v)
      const selectedNames = selected.map((k) => 'ABCD'[k]).join('、')
      return plate(
        '环左侧为乙酰氧基，右侧为乙酰氧甲基。标记 ' +
          selectedNames +
          ' 两根键。试切后留在含环片段的蓝色氧共 ' +
          retained.filter(Boolean).length +
          ' 个',
        screen(1, 3, 358, 125, 'slate', paper) +
          esterPair(69, selected, done) +
          t(180, 151, '沿标记试切，观察两个蓝色氧的去向', edge, 14) +
          rep(2, (j) => {
            const x = 91 + j * 178
            return badge(
              x,
              180,
              (j ? '右氧' : '左氧') + (retained[j] ? '　留在含环段' : '　随外段分开'),
              158,
              retained[j] ? blue : edge,
              retained[j] ? ice : line,
              14
            )
          }) +
          screen(13, 197, 334, 49, 'ochre') +
          t(32, 226, 'NaOH 计量', ivory, 14, 'start') +
          rep(4, (j) => {
            const x = 157 + 44 * j
            return j < alkali
              ? panel(x - 16, 208, 32, 27, 'ochre') + label(x, 227, 1, ink, 15)
              : chip(x - 16, 208, 32, 27, '#315765') + chip(x - 14, 210, 28, 23, night)
          }),
        250
      )
    }
    function source(_, done) {
      return plate(
        '乙酸乙酯中与乙基相连的单键氧用氧十八标记。沿羰基碳和单键氧之间断裂',
        badge(180, 25, '乙酸乙酯　标记单键氧', 188) +
          t(51, 97, 'H₃C', ink, 17) +
          bond(72, 92, 107, 92) +
          species(118, 92, 'C', ink, 17) +
          bond(118, 82, 118, 62, 2, ink, 5) +
          species(118, 51, 'O', ink, 17) +
          bond(129, 92, 170, 92) +
          species(188, 92, '¹⁸O', blue, 18) +
          bond(207, 92, 237, 92) +
          t(243, 97, 'CH₂CH₃', ink, 17, 'start') +
          dash(150, 61, 150, 119, brick, 2) +
          t(150, 143, '水解断键处', brick, 14) +
          rep(2, (j) => {
            const x = 80 + 192 * j
            return badge(
              x,
              183,
              done ? (j ? 'CH₃CH₂¹⁸OH' : 'CH₃COO⁻') : j ? '乙醇' : '乙酸根',
              148,
              j ? blue : pine,
              j ? ice : fog,
              16
            )
          }) +
          t(180, 219, '氧的同位素标记不发生交换', edge, 13),
        234
      )
    }
    function close(i, done) {
      return plate(
        '比较两种乙酸酯。甲的酯氧与苯环之间还有一个亚甲基，乙的酯氧直接连环',
        rep(2, (j) => {
          const y = 54 + 86 * j,
            x = j ? 232 : 282
          return (
            badge(25, y + 5, j ? '乙' : '甲', 30) +
            t(78, y + 5, 'H₃C', ink, 16, 'end') +
            bond(82, y, 95, y) +
            species(105, y, 'C', ink, 16) +
            bond(105, y - 10, 105, y - 28, 2, ink, 4.5) +
            species(105, y - 38, 'O', ink, 16) +
            bond(115, y, 139, y) +
            species(150, y, 'O', blue, 17) +
            bond(161, y, j ? 199 : 174, y) +
            (j ? '' : t(193, y + 5, 'CH₂', ink, 16) + bond(211, y, 249, y)) +
            ring(x, y, 33, [0, 2, 4], ink, ink, 0) +
            (i || done ? dash(128, y - 25, 128, y + 24, brick, 1.8) : '') +
            (done && i ? badge(69, y + 32, j ? '2 份' : '1 份', 55, j ? brick : teal, j ? warm : fog) : '')
          )
        }) +
          t(
            180,
            207,
            done
              ? i
                ? '乙形成的酚羟基还能继续耗碱'
                : '只有乙会在环上产生酚羟基'
              : i
                ? '每种酯各有一处酯基'
                : '蓝色氧直接连环，还是隔着亚甲基？',
            pine,
            14
          ),
        221
      )
    }
    function inventory(i, done) {
      const colors = [
        i === 0 && done ? brick : ink,
        i === 1 && done ? teal : ink,
        i === 0 && done ? blue : ink,
      ]
      return plate(
        '芳香酯的苯环上另有一个游离酚羟基和一个甲氧基，酯为苯甲酸甲酯型',
        ring(140, 94, 47, [0, 2, 4], ink, ink, 0) +
          bond(187, 94, 210, 94) +
          species(220, 94, 'C', colors[1], 17) +
          bond(220, 83, 220, 58, 2, colors[1], 5) +
          species(220, 47, 'O', colors[1], 17) +
          bond(230, 94, 257, 94) +
          t(263, 100, 'OCH₃', colors[1], 17, 'start') +
          bond(93, 94, 65, 94) +
          t(60, 100, 'HO', colors[0], 17, 'end') +
          bond(...xy(140, 94, 47, 120), ...xy(140, 94, 66, 120)) +
          t(105, 165, 'H₃CO', colors[2], 17, 'end') +
          (i === 1 || i === 2 ? dash(244, 68, 244, 122, brick, 1.9) : '') +
          t(
            180,
            194,
            i === 2 ? '样品 3.64 g　摩尔质量 182 g/mol' : '苯环上有三个直接相连的取代基',
            edge,
            14
          ) +
          t(
            180,
            222,
            done
              ? ['甲氧基是醚键的一部分，不计耗碱', '酯基、游离酚羟基各耗一份碱', '共需 0.040 mol NaOH'][i]
              : '按常规碱性水解和中和考虑',
            pine,
            14
          ),
        236
      )
    }
    function splitCount(i, done) {
      if (!i && !done)
        return plate(
          '五个碳分配给饱和一元羧酸酯的两部分，羰基碳属于羧酸部分',
          badge(180, 24, 'C₅H₁₀O₂　饱和一元羧酸酯', 228) +
            rep(5, (j) => ball(76 + 52 * j, 67, 11, 'slate')) +
            arrow(151, 94, 82, 125, teal, 2) +
            arrow(209, 94, 278, 125, blue, 2) +
            badge(85, 156, '酸提供的碳', 129, pine, fog) +
            badge(275, 156, '醇提供的碳', 129, blue, ice) +
            t(180, 205, '羰基碳归入酸的一侧', edge, 14),
          222
        )
      if (i === 1)
        return plate(
          '两种丁烷碳架，给一个碳接上酯氧。只按构造合并等效位置',
          badge(180, 23, '醇的一侧保留四个碳', 203) +
            rep(2, (j) => {
              const xs = j
                ? [
                    [208, 110],
                    [267, 110],
                    [326, 110],
                    [267, 57],
                  ]
                : [
                    [21, 108],
                    [64, 75],
                    [107, 108],
                    [150, 75],
                  ]
              return (
                [
                  [0, 1],
                  [1, 2],
                  [j ? 1 : 2, 3],
                ]
                  .map(([u, v]) => l(...xs[u], ...xs[v], edge, 3))
                  .join('') +
                xs
                  .map(([x, y], k) =>
                    ball(
                      x,
                      y,
                      11,
                      done
                        ? j
                          ? k === 1
                            ? 'iris'
                            : 'jade'
                          : k === 0 || k === 3
                            ? 'azure'
                            : 'clay'
                        : 'slate'
                    )
                  )
                  .join('') +
                t(j ? 267 : 87, 157, j ? '异丁烷骨架' : '正丁烷骨架', ink, 14)
              )
            }) +
            split(179, 44, 120) +
            t(180, 202, done ? '每种骨架各有两类可连接位置' : '球表示碳原子，只比较连接关系', pine, 14),
          218
        )
      return plate(
        '五个碳分给羧酸和醇两部分。羧酸的碳数包含酯基中的羰基碳',
        badge(180, 22, 'C₅H₁₀O₂　饱和一元羧酸酯', 232) +
          rep(3, (j) => t([66, 173, 292][j], 54, ['酸的碳数', '醇的碳数', '构造数'][j], edge, 14)) +
          rep(4, (j) => {
            const known = i === 2 ? j !== 3 || done : false,
              y = 79 + 32 * j
            return (
              r(20, y - 16, 320, 26, j % 2 ? ice : fog) +
              t(66, y + 4, j + 1, teal, 15) +
              t(173, y + 4, 4 - j, blue, 15) +
              t(292, y + 4, known ? [4, 2, 1, 2][j] : '？', plum, 15)
            )
          }) +
          t(
            180,
            222,
            done
              ? i
                ? '四类的构造数相加得 9'
                : '酸、醇部分都至少含有一个碳'
              : i
                ? '最后一行要比较丁酸的两种碳架'
                : '按羰基碳归属分配总碳数',
            edge,
            14
          ),
        236
      )
    }
    islandMissions['C18-4'] = {
      title: '双刃裁片房',
      crew: 'belt',
      brief: '为两处酯基标出断键位置，核准总耗碱量',
      intro:
        '两条带酯基的侧链看着很像。裁片房按相同标准给它们预留了碱，却总有一份对不上，沿着氧原子查查原因。',
      observe: {
        title: '水解后，带标记的氧跟着哪一段',
        lead: '按题设模型，水解时断开羰基碳和单键氧之间的键。单键氧带有同位素标记，不考虑氧原子交换。',
        figure: source,
        steps: [
          {
            prompt: '乙酸乙酯充分碱性水解后，标记氧出现在哪一种产物里？',
            options: ['乙醇', '乙酸根', '两种产物各分得一半'],
            feedback: [
              '标记氧仍与乙基相连。',
              '羰基上的氧保留在酸一侧，题中的标记却在另一个氧上。',
              '题设没有氧原子交换，同一个标记原子不能拆分。',
            ],
            hints: ['先找红色虚线所穿过的碳氧单键。', '沿虚线分开两个片段，跟踪蓝色氧和乙基之间的键。'],
            why: '水解后原来的单键氧和乙基仍连接，补上氢得到乙醇。乙酸根中的另一个氧来自水解过程。',
          },
        ],
      },
      operate: {
        title: '试切两处酯基，配足恰好反应的碱',
        lead: 'A、B、C、D 标在四根候选单键下。虚线只表示你的试切标记。蓝色氧在水解后仍连在原来的醇或酚片段上。每格碱表示一摩尔氢氧化钠。',
        mount: harborWorkshop({
          goal: '给两处酯基各标出正确的水解断键位置。对一摩尔样品，选出充分水解并使所有可中和基团成盐恰好需要的氢氧化钠。',
          controls: [
            { name: '左侧断键标记', labels: ['A', 'B'], start: 1 },
            { name: '右侧断键标记', labels: ['C', 'D'] },
            { name: '预留氢氧化钠（mol）', labels: ['2', '3', '4'] },
          ],
          picture: knife,
          meters: (v) => [
            ['含环段留下的蓝色氧', trace(v).retained.filter(Boolean).length + ' 个'],
            ['预留的碱', trace(v).alkali + ' mol'],
          ],
          check: (v) => {
            const {
              retained: [L, R],
              alkali,
            } = trace(v)
            if (!L) return '左边要在羰基碳和单键氧之间断开。蓝色氧原来直接连在苯环上。'
            if (!R) return '右边的酯基书写方向相反。先找到带碳氧双键的那个碳。'
            if (alkali < 3) return '两处断键正确。水解后还有一处新产生的羟基可以继续消耗氢氧化钠。'
            return alkali === 3 || '预留的碱偏多。比较两个蓝色氧，哪一个与苯环之间还隔着亚甲基？'
          },
          hints: [
            '先找两个红色羰基氧，各自沿双键找到酰基碳。',
            '两处都要在酰基碳与蓝色氧之间断开，两个蓝色氧都会留在含环的片段上。',
            '两处酯基先分别计一份碱，再判断两个新羟基中有几个是酚羟基。',
          ],
          pass: '两个酯基水解形成两份乙酸盐，消耗两份碱。左侧还产生一个酚羟基，右侧产生普通醇羟基，只有前者再耗一份碱。',
          submit: '核准断键和用量',
        }),
      },
      discover: {
        title: '只差一个亚甲基，耗碱量为何不同',
        lead: '比较两种乙酸酯。为判断计量，先把氧所在的片段按生成醇或酚来画，再判断它能否继续与氢氧化钠反应。',
        figure: close,
        steps: [
          {
            prompt: '哪一种酯水解后会在芳香环上直接产生羟基？',
            options: ['只有乙', '只有甲', '两者都会'],
            feedback: [
              '乙的蓝色氧直接连着环碳。',
              '甲的蓝色氧与苯环间隔着一个饱和碳。',
              '分子里有苯环还不够，要比较氧与环之间的连接。',
            ],
            hints: ['沿酰基碳和单键氧之间断开。', '保留蓝色氧右边的全部连接，在氧上补一个氢。'],
            why: '甲得到的含环片段是苯甲醇，乙对应苯酚。形成酚的关键是原酯的单键氧直接连环。',
          },
          {
            prompt: '甲、乙各一摩尔，分别与足量氢氧化钠溶液充分反应。乙比甲多消耗多少摩尔碱？',
            answer: 1,
            unit: 'mol',
            feedback: '两者都会形成乙酸盐。先划去相同的那一份，再看另一侧产物。',
            hints: ['甲产生的普通醇羟基不计耗碱。', '乙产生的酚羟基还能继续中和一份碱。'],
            why: '甲、乙都因一个酯基形成羧酸盐而耗一份碱。乙另因生成酚盐多消耗一份。',
          },
        ],
      },
      derive: {
        title: '逐项排查酯基、酚羟基与醚键',
        lead: '图中是一个芳香酯。按常规碱性水解考虑，普通醚键不反应，原有的游离酚羟基也要计入中和。',
        figure: inventory,
        steps: [
          {
            prompt: '下列哪一处不应计入耗碱量？',
            options: ['左下方的甲氧基', '左侧游离羟基', '右侧酯基'],
            feedback: [
              '该氧的两侧均没有与它直接相连的羰基碳。',
              '左侧羟基直接连环，属于酚羟基。',
              '右侧有完整的羧酸酯结构。',
            ],
            hints: ['判断氧是羟基的一部分，还是连接两个碳。', '若氧连着两个碳，再看是否至少有一个是羰基碳。'],
            why: '甲氧基与苯环形成醚键，既没有可中和的氧氢键，也没有与之相连的酰基，不能套用酚酯的耗碱规则。',
          },
          {
            prompt: '每摩尔该芳香酯，最多消耗多少摩尔氢氧化钠？',
            answer: 2,
            unit: 'mol',
            feedback: '酯基和苯环之间通过哪个原子连接？还要计入原有的酚羟基。',
            hints: ['右侧沿虚线断开，单键氧连着甲基。', '水解所得的甲醇不再耗碱，原来连环的羟基要耗碱。'],
            why: '一个酯基形成羧酸盐消耗一份碱，一个游离酚羟基中和消耗一份碱，合计两份。',
          },
          {
            prompt: '按图中样品的质量和摩尔质量计算，最多消耗多少摩尔氢氧化钠？',
            answer: 0.04,
            unit: 'mol',
            decimals: 2,
            feedback: '先把样品质量换成物质的量，再使用上一问的计量比。',
            hints: ['摩尔质量的单位是克每摩尔。', '样品与氢氧化钠的物质的量之比为一比二。'],
            why: String.raw`$n(\ce{NaOH})=2\times\dfrac{3.64}{182}\,\mathrm{mol}=0.040\,\mathrm{mol}$。`,
          },
        ],
      },
      guide: {
        title: '倒过来拼酯，怎样列全同分异构体',
        lead: String.raw`列举分子式为 $\ce{C5H10O2}$ 的链状饱和一元羧酸酯，只计构造异构。按水解所得酸和醇各自的碳数分类。`,
        figure: splitCount,
        steps: [
          {
            prompt: '酸的一侧含羰基碳。酸与醇的碳数有几种有序分配方式？',
            answer: 4,
            unit: '种',
            feedback: '酸和醇的角色不能交换。第一类酸可以是只有一个碳的甲酸。',
            hints: [
              '酸至少含一个碳，醇也至少含一个碳。',
              '先固定酸的碳数，从一逐次增加，五个碳都必须分配完。',
            ],
            why: '五个碳依次分为 1 和 4、2 和 3、3 和 2、4 和 1。调换酸、醇的碳数通常改变酯的构造。',
          },
          {
            prompt: '第一类以甲酸为酸，酯氧连着丁基。不同的丁基能给出多少种构造？',
            answer: 4,
            unit: '种',
            feedback: '丁基的不同来自丁烷碳骨架与连接位置两方面。不能只数图中的骨架。',
            hints: ['正丁烷按末端、内侧区分位置。', '异丁烷有三个等效甲基和一个次甲基。'],
            why: '正丁烷骨架有两类连接位置。异丁烷骨架也有两类位置，所以甲酸丁酯类有四种。',
          },
          {
            prompt: '表中前三行已填好。补上最后一类，再算出全部构造数。',
            answer: 9,
            unit: '种',
            feedback: '最后一类是含四个碳的羧酸与甲醇形成的酯。考虑羧基以外三个碳的接法。',
            hints: ['羧基以外的丙基有正丙基和异丙基两种。', '每一类内部相乘，各类之间相加。'],
            why: String.raw`甲酸酯有四种，乙酸酯有两种，丙酸酯有一种。丁酸与 2-甲基丙酸各给出一种甲酯，合计 $4+2+1+2=9$ 种。`,
          },
        ],
      },
    }
  }

  // C18-5. Abstract atom mapping only. The star tracks the attaching
  // carbon of a transferred group; it is not a charge or stereolabel.
  {
    const feed = [
      ['乙醛', 1, 0],
      ['丙醛', 2, 0],
      ['丙酮', 1, 1],
      ['2-丁酮', 2, 1],
      ['3-戊酮', 2, 2],
    ]
    const fragments = [
      ['甲基', 'CH₃', 1],
      ['乙基', 'CH₂CH₃', 2],
      ['正丙基', 'CH₂CH₂CH₃', 3],
      ['异丙基', 'CH(CH₃)₂', 3],
    ]
    function join([a, b]) {
      const [name, L, R] = feed[a],
        [group, word, n] = fragments[b]
      const chain = L + R + n + 1
      return { name, L, R, group, word, n, chain, h: R ? 0 : 1 }
    }
    function arms(x, y, L, R, span = 32) {
      return (
        species(x, y, 'C', ink, 18) +
        bond(x - 10, y, x - span, y) +
        bond(x + 10, y, x + span, y) +
        t(x - span - 5, y + 5, L === 2 ? 'H₃CCH₂' : 'H₃C', ink, 15, 'end') +
        t(x + span + 5, y + 5, ['H', 'CH₃', 'CH₂CH₃'][R], ink, 15, 'start')
      )
    }
    function consoleMap(v, done) {
      const { name, L, R, group, word } = join(v)
      return plate(
        '羰基原料为' + name + '。' + group + '的起始碳带星号，接到原羰基碳上，原来的羰基氧变成羟基氧。',
        screen(6, 5, 210, 97, 'slate', paper) +
          screen(229, 5, 125, 97, 'ochre', paper) +
          arms(111, 77, L, R, 24) +
          bond(111, 66, 111, 46, 2, brick, 5) +
          species(111, 35, 'O', brick, 17) +
          t(290, 35, '转入的烃基', edge, 14) +
          t(291, 73, '*' + word, plum, 15) +
          rep(2, (j) => hardware(18, 17 + 72 * j) + hardware(341, 17 + 72 * j)) +
          arrow(109, 105, 139, 139, gray, 1.6) +
          arrow(291, 105, 258, 139, plum, 1.9) +
          arms(178, 172, L, R, 48) +
          bond(178, 161, 178, 140, 1, brick, 4, 2.1) +
          t(172, 134, 'OH', brick, 17, 'start') +
          bond(178, 182, 178, 209, 1, done ? teal : plum, 4, 2.6) +
          t(164, 227, '*' + word, plum, 17, 'start') +
          t(141, 205, done ? '标记位置符合' : '新碳碳键', done ? teal : edge, 13, 'end'),
        240
      )
    }
    function neutral(_, done) {
      return plate(
        '乙酸与甲胺只发生酸碱中和，形成羧酸根和铵离子。比较盐与酰胺的原子连接关系',
        t(180, 28, '乙酸  +  甲胺', ink, 15) +
          arrow(180, 40, 180, 68, teal, 2) +
          t(201, 59, '只中和', teal, 14, 'start') +
          badge(37, 96, '产物', 55) +
          t(137, 96, 'CH₃COO⁻', ink, 17) +
          t(249, 96, 'CH₃NH₃⁺', ink, 17) +
          dash(19, 123, 341, 123, line, 1.7) +
          badge(37, 178, '目标', 55, blue, ice) +
          t(137, 178, 'H₃C', ink, 16, 'end') +
          bond(144, 172, 169, 172) +
          species(179, 172, 'C', ink, 17) +
          bond(179, 162, 179, 145, 2, ink, 5) +
          species(179, 135, 'O', ink, 16) +
          bond(189, 172, 217, 172, 1, done ? brick : ink, 4, done ? 3.6 : 2) +
          t(224, 178, 'NHCH₃', ink, 17, 'start') +
          t(180, 215, done ? '目标中的碳氮键在盐中没有形成' : '目标酰胺的羰基碳与谁直接相连？', edge, 14),
        230
      )
    }
    function alternatives(i, done) {
      const R = i ? 'CH₂CH₃' : 'CH₂CH₂CH₃'
      const L = i ? 'H₃CCH₂' : 'H₃C'
      return plate(
        (i ? '3-戊醇' : '2-戊醇') + '的羟基碳左右各有一根碳碳键，分别假设它们是新生成的键',
        badge(180, 24, i ? '3-戊醇' : '2-戊醇', 120) +
          species(180, 101, 'C', ink, 17) +
          bond(180, 91, 180, 68) +
          t(174, 61, 'OH', brick, 16, 'start') +
          bond(180, 110, 180, 128) +
          species(180, 139, 'H', ink, 16) +
          t(124, 106, L, ink, 16, 'end') +
          bond(130, 101, 168, 101) +
          bond(192, 101, 230, 101) +
          t(236, 106, R, ink, 16, 'start') +
          rep(2, (k) => {
            const x = 149 + 63 * k
            return dash(x, 81, x, 122, k ? plum : blue, 1.9) + t(x, 72, k ? '乙' : '甲', k ? plum : blue, 14)
          }) +
          rep(2, (k) => {
            const x = 92 + 176 * k
            return badge(
              x,
              177,
              done ? (i ? '丙醛和乙基' : k ? '乙醛和正丙基' : '丁醛和甲基') : k ? '切开乙处' : '切开甲处',
              145,
              k ? plum : blue,
              k ? lilac : ice
            )
          }) +
          t(
            180,
            213,
            done
              ? i
                ? '两边等效，只有一种原料组合'
                : '两条逆拆路线对应不同的原料组合'
              : '先忽略星号，只按连接关系判断',
            pine,
            14
          ),
        228
      )
    }
    function hemiacetal(i, done) {
      const mismatch = i === 2
      if (mismatch)
        return plate(
          '对照两种分子。上图的羟基和甲氧基在同一个碳上，下图在不同的碳上',
          rep(2, (j) => {
            const y = 68 + j * 96,
              x = j ? 115 : 168
            return (
              badge(27, y + 5, j ? '乙' : '甲', 33) +
              t(x - 32, y + 5, j ? 'HO' : 'H₃CCH₂', ink, 16, 'end') +
              bond(x - 26, y, x - 13, y) +
              t(x - 6, y + 5, j ? 'CH₂CH₂CH₂' : 'CH', done && !j ? teal : ink, 16, 'start') +
              (j ? '' : bond(x, y - 10, x, y - 36) + t(x - 6, y - 43, 'OH', brick, 16, 'start')) +
              bond(j ? 206 : 192, y, 234, y) +
              t(239, y + 5, 'OCH₃', j ? ink : blue, 16, 'start')
            )
          }) +
            t(180, 212, done ? '乙的羟基与甲氧基连在不同的碳上' : '分子式相同，连接关系相同吗？', edge, 14),
          227
        )
      return plate(
        '半缩醛模型。一个碳同时连接羟基和甲氧基。' + (done ? '切开这个碳与甲氧基氧之间的键。' : ''),
        t(180, 24, 'RCHO  +  R′OH   ⇌   RCH(OH)OR′', ink, 16) +
          t(112, 118, 'H₃CCH₂', ink, 16, 'end') +
          bond(119, 112, 153, 112) +
          species(164, 112, 'C', ink, 17) +
          bond(164, 101, 164, 75) +
          t(158, 69, 'OH', brick, 16, 'start') +
          bond(164, 122, 164, 143) +
          species(164, 155, 'H', ink, 16) +
          rep(3, (k) => {
            const x = [136, 198, 263][k]
            return (
              (k ? bond(k === 1 ? 175 : 244, 112, k === 1 ? 220 : 281, 112) : '') +
              t(x, 138, '甲乙丙'[k], edge, 14)
            )
          }) +
          species(233, 112, 'O', blue, 17) +
          t(287, 117, 'CH₃', ink, 16, 'start') +
          (done || i ? dash(198, 87, 198, 127, teal, 2.1) : '') +
          t(
            180,
            196,
            done
              ? i
                ? '丙醛  +  甲醇'
                : '甲醇原来的碳氧键不变'
              : i
                ? '将羟基所在的碳还原为原料中的醛基碳'
                : '哪一根单键是本次新形成的？',
            pine,
            14
          ),
        216
      )
    }
    function amide(i, done) {
      if (i === 2)
        return plate(
          '酯的单键氧随醇离开。副产物氧化得到乙醛' + (done ? '，副产物为乙醇' : ''),
          badge(180, 26, '副产物保留原酯中的单键氧', 236) +
            t(102, 87, 'C₆H₅', ink, 17, 'end') +
            bond(109, 81, 123, 81) +
            species(133, 81, 'C', ink, 16) +
            bond(133, 72, 133, 57, 2, ink, 4.5) +
            species(133, 47, 'O', ink, 16) +
            bond(143, 81, 174, 81) +
            t(180, 87, 'OR′', teal, 17, 'start') +
            dash(158, 62, 158, 98, brick, 1.8) +
            arrow(195, 93, 195, 119, teal, 2) +
            t(194, 143, done ? 'CH₃CH₂OH' : 'R′OH', teal, 16) +
            arrow(195, 156, 195, 185, teal, 2) +
            t(218, 176, '氧化', edge, 14, 'start') +
            t(195, 211, 'CH₃CHO', ink, 17),
          229
        )
      const result = i === 3 && done
      return plate(
        '目标酰胺的羰基碳直接连接苯环，氮原子连接羟乙基。' + (done ? '标出新形成的碳氮键。' : ''),
        badge(180, 24, '目标产物的连接关系', 201) +
          ring(59, 104, 36, [0, 2, 4], ink, ink, 0) +
          bond(95, 104, 126, 104) +
          species(136, 104, 'C', ink, 17) +
          bond(136, 94, 136, 69, 2, ink, 5) +
          species(136, 58, 'O', ink, 17) +
          bond(147, 104, 189, 104, 1, done || i ? teal : ink, 4, 2.1) +
          t(195, 110, 'NHCH₂CH₂OH', i === 1 && done ? blue : ink, 16, 'start') +
          (done || i ? dash(168, 76, 168, 134, brick, 1.9) : '') +
          t(
            180,
            170,
            result
              ? 'C₆H₅COOCH₂CH₃  +  H₂NCH₂CH₂OH'
              : done
                ? i
                  ? '含氮的一侧只需再接回一个氢'
                  : '酰基碳连接的是氮原子'
                : i === 3
                  ? '比较酰胺化和单纯中和的产物'
                  : '根据产物与题给反应对应各原子',
            edge,
            result ? 15 : 14
          ) +
          t(180, 204, result ? '羟基保留，形成酰胺键' : '题设只允许氨基参与酰基转移', pine, 14),
        221
      )
    }
    islandMissions['C18-5'] = {
      title: '星标拼接室',
      crew: 'tower',
      brief: '逆拆目标键，找回标记碳的来源',
      intro:
        '模型室有两条路线能拼出同一个骨架。旧图上留着一颗星，标出新接入的那个碳。试着找回原来的两块拼片。',
      observe: {
        title: '碳数相同，目标键已经形成了吗',
        lead: '乙酸与甲胺在水中只考虑酸碱中和。下方另给一种目标酰胺。先核对碳数，再核对成键位置。',
        figure: neutral,
        steps: [
          {
            prompt: '仅凭上方中和反应，能否得到下方酰胺？',
            options: [
              '不能，中和只转移质子，尚未形成目标碳氮键',
              '能，反应物与目标产物总碳数相同',
              '能，只要生成物中同时含碳和氮',
            ],
            feedback: [
              '盐中的两个离子与酰胺的连接方式不同。',
              '原子数守恒不能替代连接关系检查。',
              '要核对氮是否直接接在羰基碳上。',
            ],
            hints: ['找到目标中与氮直接相连的羰基碳。', '检查上方的两个离子之间有没有这条共价键。'],
            why: '直接中和得到乙酸甲铵。若从羧酸和胺构建酰胺键，还需要适当的脱水或活化条件。',
          },
        ],
      },
      operate: {
        title: '把带星号的碳接到原羰基碳上',
        lead: '题设模型把一个烃基接到醛或酮的羰基碳上，原来的羰基氧变成羟基氧，其余连接不变。星号标在转入烃基的第一个碳旁，只表示原子来源。',
        mount: harborWorkshop({
          goal: String.raw`复原 $\ce{CH3CH2C(OH)(CH3)CH2CH3}$。星号要落在与羟基所在碳直接相连的一个亚甲基上。只按连接关系判断。`,
          controls: [
            { name: '羰基原料', labels: feed.map((s) => s[0]), start: 4 },
            { name: '带星号的转入烃基', labels: fragments.map((s) => s[0]) },
          ],
          picture: consoleMap,
          meters: (v) => {
            const { chain, h } = join(v)
            return [
              ['产物碳数', chain + ' 个'],
              ['羟基所在碳带氢', h + ' 个'],
            ]
          },
          check: (v) => {
            const { chain, h, L, R, n } = join(v)
            if (chain !== 6) return '核对新接入的碳数。原羰基碳会留在产物中。'
            if (h) return '目标中连羟基的碳没有氢。由醛拼接时，原醛基的氢会保留。'
            if (L !== 2 || R + n !== 3) return '总碳数正确。还要检查中心碳旁是否恰有两个乙基和一个甲基。'
            return n === 2 || '碳骨架已经正确。星号现在落在甲基上，试着沿中心碳与一个乙基之间的键逆拆。'
          },
          hints: [
            '先圈出带羟基的碳，它就是反应前的羰基碳。',
            '该碳的三个烃基之中，带星号的一组是本次转入的。',
            '切去星号所在的整个烃基，再将羟基恢复为羰基。',
          ],
          pass: '星号位于乙基的亚甲基上，说明新接入的是乙基。把剩余的甲基和乙基接回羰基碳，原料是 2-丁酮。',
          submit: '核对新键与星号',
        }),
      },
      discover: {
        title: '去掉星号后，可能有几种逆拆方法',
        lead: '继续按同一拼接模型，只考虑由醛原料形成的醇。新键的一端必须是带羟基的碳，另一端是转入烃基的碳。',
        figure: alternatives,
        steps: [
          {
            prompt: '图示 2-戊醇可对应几种不同的醛与烃基组合？',
            answer: 2,
            unit: '种',
            feedback: '星号已去掉。分别假设左右两侧是新接入的烃基，比较余下的醛。',
            hints: ['左边是一碳片段，右边是三碳片段。', '切去左侧会保留四个碳，切去右侧则保留两个碳。'],
            why: '切甲处得到丁醛和甲基，切乙处得到乙醛和正丙基。两条路线的原料不同，产物的连接方式相同。',
          },
          {
            prompt: '若改成 3-戊醇，仍有两条可切的键。不同原料组合有几种？',
            answer: 1,
            unit: '种',
            feedback: '比较两侧碳链长度和连接方式。左右位置不同，不代表原料必须不同。',
            hints: ['从带羟基的碳分别向两边看。', '无论哪一边作为新接入的烃基，留下的碳数和骨架都一样。'],
            why: '左右都是乙基。两次逆拆均对应丙醛和乙基，重复的组合只计一次。',
          },
        ],
      },
      derive: {
        title: '换一张信息卡，改找新生成的碳氧键',
        lead: String.raw`按给定的半缩醛反应 $\ce{RCHO + R'OH <=> RCH(OH)OR'}$ 推断。R、R′ 代表烃基，只考虑连接关系。`,
        figure: hemiacetal,
        steps: [
          {
            prompt: '图中甲、乙、丙三根单键里，哪一根是由两种原料结合时新形成的？',
            options: ['乙', '甲', '丙'],
            feedback: [
              '醇的氧接在原来的醛基碳上。',
              '甲连接的两个碳在醛原料中本来就相连。',
              '丙是原来醇中的碳氧键。',
            ],
            hints: ['先在产物中找出与两个氧同时相连的碳。', '原来的醇保留烃基与氧之间的键。'],
            why: '醛基碳与醇的氧之间形成乙键。逆推时把这个氧连同右侧甲基划回醇的一侧。',
          },
          {
            prompt: '把新键断开，原来的两种有机物是什么？',
            options: ['丙醛与甲醇', '乙醛与乙醇', '甲醛与 1-丙醇'],
            feedback: [
              '醛的一侧有三个碳，醇的一侧有一个碳。',
              '若用乙醇，醚氧的一侧应直接连着乙基。',
              '甲醛的羰基碳原本连着两个氢，产物中应保留两个氢。',
            ],
            hints: ['右侧的氧与甲基仍相连。', '左侧将带羟基的碳恢复为醛基碳，它也算在醛的总碳数里。'],
            why: String.raw`左侧复原为 $\ce{CH3CH2CHO}$，右侧给氧补氢得 $\ce{CH3OH}$。代回信息式，羟基和甲氧基同接在原醛基碳上。`,
          },
          {
            prompt: '乙与甲分子式相同。乙能直接套用这条信息反应得到吗？',
            options: [
              '不能，羟基与甲氧基没有连在同一个碳上',
              '能，总碳数和氧原子数都相同',
              '不能，因为乙没有羟基',
            ],
            feedback: [
              '先检查信息反应要求的局部连接。',
              '守恒只排除明显错误，原子数正确仍要核对位置。',
              '乙最左端直接写出了羟基。',
            ],
            hints: ['在乙中分别找两个氧直接连接的碳。', '检查能否找到一个既连接羟基氧，又连接醚氧的碳。'],
            why: '乙是羟基与醚键分开的结构。题给反应要求原醛基碳同时连着两个氧，乙不满足这一条件。',
          },
        ],
      },
      guide: {
        title: '从酰胺和副产物反推酯、胺两种原料',
        lead: String.raw`已知 $\ce{RCOOR' + H2NR'' -> RCONHR'' + R'OH}$。使用氨基醇时，题设只有氨基参加反应。目标酰胺如图，副产物为一种醇。`,
        figure: amide,
        steps: [
          {
            prompt: '逆推时应先切开哪一根键？',
            options: ['羰基碳与氮之间的键', '氮与右侧亚甲基之间的键', '苯环与羰基碳之间的键'],
            feedback: [
              '酯中原来与氧相连的酰基碳改为与氮相连。',
              '这根键在含氮原料中已经存在。',
              '苯环连着的酰基整体保留。',
            ],
            hints: ['对照等式两侧的酰基。', '从氮向两边看，哪一个相邻碳来自酯？'],
            why: '目标中的酰基与含氮片段通过酰胺键相连。羰基碳和氮原子来自不同原料。',
          },
          {
            prompt: '下列哪一个是所用的含氮原料？',
            options: [String.raw`$\ce{H2NCH2CH2OH}$`, String.raw`$\ce{CH3CH2NH2}$`, String.raw`$\ce{NH3}$`],
            feedback: [
              '氮右边的碳链及羟基保留。',
              '乙胺不能提供目标末端的羟基。',
              '氨不能提供与氮相连的羟乙基。',
            ],
            hints: ['只看新键右边的片段。', '在被切开的氮上补一个氢，保留原有侧链。'],
            why: '目标中氮与羟乙基相连，题设又说羟基保留，因此需要乙醇胺。',
          },
          {
            prompt: '副产物经催化氧化得到乙醛。原来的酯是哪一种？',
            options: ['苯甲酸乙酯', '苯甲酸甲酯', '乙酸苯酯'],
            feedback: [
              '羰基一侧保留苯环，单键氧一侧提供乙醇。',
              '甲醇氧化得到甲醛。',
              '乙酸苯酯的羰基碳连着甲基，无法提供目标酰基。',
            ],
            hints: ['先从氧化产物确定副产物的碳数。', '副产物的烃基原来接在酯的单键氧上。'],
            why: '乙醇氧化生成乙醛，因此原酯含乙氧基。结合目标中的苯甲酰基，原料是苯甲酸乙酯。',
          },
          {
            prompt: '若只有苯甲酸和乙醇胺，哪种说法更严谨？',
            options: [
              '直接中和只得到盐，构建酰胺键还需相应条件',
              '直接混合一定得到图中的酰胺',
              '反应物总碳数与目标相同，就说明路线成立',
            ],
            feedback: [
              '新键和反应条件都要核对。',
              '酸和胺可以先转移质子，不能把盐当作酰胺。',
              '总碳数不能给出成键方式。',
            ],
            hints: ['回看目标中氮直接连接的碳。', '比较质子转移与酰基转移。'],
            why: '原路线有题设的酯与胺反应作为依据。若改成羧酸与胺，需另给实现脱水或活化的适当条件，不能直接把中和等同于缩合。',
          },
        ],
      },
    }
  }

  // C19-1. Closed mass accounting with integer centigrams. In this
  // simplified ledger each packet is either intact or fully hydrolysed.
  // No rate law, test sensitivity or intermediate yield is assumed.
  {
    const grams = (cg) => (cg / 100).toFixed(2) + ' g'
    function ledger([lot, ratio, retained]) {
      const n = 4 * (lot + 1),
        cut = (lot + 1) * ratio
      const before = 324 * n,
        left = 324 * (n - cut),
        water = 36 * cut
      const sugar = 360 * cut,
        stored = 90 * (retained + 2) * cut
      return { n, cut, before, left, water, sugar, stored, lost: sugar - stored }
    }
    function sack(x, y, k = 1, sugar = false) {
      const c = sugar ? '#b1dace' : '#d9b87a',
        rim = sugar ? '#769e98' : '#8c6039'
      return g(
        x,
        y,
        crisp(
          f(
            'M-13 -41H13V-35H9V-30H14V-26H19V-20H22V-4H18V0H-18V-4H-22V-20H-19V-26H-14V-30H-9V-35H-13Z',
            ink
          ) +
            f('M-9 -39H9V-35H6V-30H11V-26H16V-20H19V-5H15V-3H-15V-5H-19V-20H-16V-26H-11V-30H-6V-35H-9Z', c) +
            r(12, -20, 6, 14, rim) +
            r(-11, -6, 24, 3, rim) +
            r(-16, -20, 4, 11, ivory) +
            r(-12, -25, 4, 5, ivory) +
            r(-10, -34, 20, 4, ink) +
            r(-8, -33, 15, 1, honey) +
            chip(-8, -24, 16, 15, ivory) +
            r(-5, -18, 10, 3, sugar ? teal : rust) +
            (sugar ? r(-2, -22, 4, 11, teal) : r(-5, -22, 7, 2, honey))
        ),
        0,
        k
      )
    }
    function scale(x, y, text, sugar) {
      return (
        sack(x, y - 38, 1, sugar) +
        panel(x - 35, y - 38, 70, 7, 'azure') +
        screen(x - 56, y - 31, 112, 41, 'slate') +
        t(x, y - 5, text, ivory, 16) +
        hardware(x - 49, y + 3) +
        hardware(x + 48, y + 3)
      )
    }
    function weigh(_, done) {
      return plate(
        '同一份干淀粉完全水解并分离，干淀粉质量 16.2 克，干葡萄糖质量 18.0 克。忽略损失。' +
          (done ? '水参加水解。' : ''),
        port(72, true) +
          scale(77, 165, '16.2 g', false) +
          scale(283, 165, '18.0 g', true) +
          arrow(148, 118, 211, 118, teal, 2.2) +
          t(179, 100, '水解', teal, 14) +
          (done ? ball(180, 146, 11, 'azure') + label(180, 151, '水', ink, 13) : '') +
          shelf(12, 176, 348, 9, 'sand') +
          t(77, 210, '干淀粉', ink, 15) +
          t(283, 210, '干葡萄糖', ink, 15) +
          t(180, 239, done ? '生成物中还包含水提供的氢和氧' : '两次都已扣除容器质量，不计分离损失', pine, 14),
        256
      )
    }
    function mill(v, done) {
      const { n, cut, before, water, sugar, stored } = ledger(v)
      const fraction = sugar ? stored / sugar : 0

      const strip = (x, y) =>
        rep(12, (k) => {
          const u = x + k * 23
          return (
            panel(u, y, 19, 21, 'slate') +
            r(u + 3, y + 3, 13, 15, night) +
            (k >= n
              ? ''
              : k < cut
                ? g(
                    u + 10,
                    y + 10,
                    crisp(r(-5, -5, 10, 10, '#7bd7af') + r(-3, -5, 6, 3, ivory) + r(-5, 4, 10, 2, teal))
                  )
                : tile(
                    u + 4,
                    y + 4,
                    ['.xxx..', 'xhhhx.', 'xhmhhx', 'xhhhmx', '.xhhmx', '..xxx.'],
                    { x: '#977349', h: '#ffc661', m: '#fff6c7' },
                    2
                  ))
          )
        })
      const w = (272 * sugar) / 4320
      return plate(
        '按干淀粉的质量分组。原有 ' +
          n +
          ' 格，完全水解 ' +
          cut +
          ' 格。收集进度 ' +
          (v[2] * 25 + 50) +
          '%。',
        screen(9, 6, 342, 121, 'slate') +
          hardware(19, 16) +
          hardware(339, 16) +
          t(39, 31, '淀粉原量　' + grams(before), ivory, 15, 'start') +
          t(318, 31, cut + ' 格已水解', mint, 14, 'end') +
          strip(43, 44) +
          r(43, 76, 12, 12, '#ffc661') +
          t(62, 87, '未水解', ivory, 13, 'start') +
          r(128, 76, 12, 12, '#7bd7af') +
          t(147, 87, '已水解', ivory, 13, 'start') +
          t(318, 87, '每格 3.24 g', ivory, 13, 'end') +
          t(180, 111, '已结合的水　' + grams(water), ice, 14) +
          arrow(180, 128, 180, 145, teal, 1.9) +
          t(43, 166, '分离前的葡萄糖', ink, 14, 'start') +
          t(315, 166, grams(sugar), ink, 15, 'end') +
          crisp(
            r(41, 176, 276, 24, ink) +
              r(43, 178, 272, 20, line) +
              r(43, 178, w, 20, '#eba85c') +
              r(43, 178, w * fraction, 20, '#44b79d') +
              (w ? l(43 + w * fraction, 178, 43 + w * fraction, 198, ink, 1.5) : '') +
              r(44, 179, 270, 2, white)
          ) +
          r(44, 212, 13, 13, '#44b79d') +
          t(63, 224, '已收集', teal, 13, 'start') +
          r(152, 212, 13, 13, '#eba85c') +
          t(171, 224, '未收集', brick, 13, 'start') +
          lamp(235, 218, done) +
          t(249, 223, '回收率 ' + (v[2] * 25 + 50) + '%', edge, 13, 'start') +
          t(
            180,
            251,
            done
              ? '收集到 ' + grams(stored) + ' 葡萄糖，干物料记录已复原'
              : sugar
                ? '回收率只改变分离时两部分的比例'
                : '尚未生成葡萄糖，没有可供分离的产物',
            pine,
            14
          ),
        266
      )
    }
    function tests(i, done) {
      return plate(
        '两个来源相同的纯淀粉试样。甲的碘液变蓝，乙的碘液不变蓝。两份的还原糖检验均呈阳性。',
        rep(2, (k) => {
          const x = 95 + 170 * k
          const color = k ? '#d5aa5e' : '#3647a1'
          return (
            badge(x, 25, k ? '乙样' : '甲样', 93, k === i ? pine : edge, k === i ? fog : line) +
            tube(x - 27, 127, color, 79, 32, 0.68) +
            tube(
              x + 27,
              127,
              '#dbf1f0',
              79,
              32,
              0.68,
              crisp(
                f('M-13 -26H13V-12H11V-8H7V-5H-7V-8H-11V-12H-13Z', '#b94926') +
                  sediment(-13, -24, 26, 8, '#c54d24', '#e79b66')
              )
            ) +
            t(x - 27, 154, '碘液', edge, 13) +
            t(x + 27, 154, '还原糖', edge, 13) +
            t(x - 27, 180, k ? '不变蓝' : '变蓝', k ? edge : blue, 14) +
            t(x + 27, 180, '阳性', brick, 14)
          )
        }) +
          split(180, 15, 172) +
          shelf(34, 127, 326, 7, 'slate') +
          t(
            180,
            220,
            done
              ? i
                ? '未检出淀粉，不能据此排除短糖链'
                : '淀粉仍有剩余，同时已生成还原糖'
              : i
                ? '乙样的阴性记录能排除哪些物质？'
                : '先解释甲样的两种现象',
            pine,
            14
          ),
        236
      )
    }
    function equal(i, done) {
      const masses = i === 2
      return plate(
        '忽略链端差异，按一个淀粉链节对应一个葡萄糖分子计算。' + (done ? '水解遵循原子守恒。' : ''),
        badge(180, 26, '链节式计量，忽略端基的影响', 241) +
          rep(3, (k) => {
            const x = 64 + 116 * k
            return (
              (k === 0
                ? sack(x, 93, 1)
                : k === 1
                  ? vial(x, 93, 'azure', colors.water, 0.74)
                  : sack(x, 93, 1, true)) +
              t(x, 122, ['C₆H₁₀O₅', !i && !done ? '？' : 'H₂O', 'C₆H₁₂O₆'][k], ink, 16) +
              (i === 0
                ? t(x, 156, ['一个链节', '水', '葡萄糖'][k], edge, 14)
                : t(
                    x,
                    156,
                    (masses
                      ? [done ? '48.6 g' : '待求', done ? '5.4 g' : '参加反应', '54.0 g']
                      : [done ? '162 g' : '待求', '18 g', '180 g'])[k],
                    k ? edge : teal,
                    14
                  ))
            )
          }) +
          t(122, 81, '＋', ink, 18) +
          arrow(210, 76, 247, 76, teal, 2) +
          t(
            180,
            195,
            done
              ? [
                  '一个链节补入 H₂O，正好得到一个葡萄糖分子',
                  '链节与葡萄糖的质量比为 162 ∶ 180',
                  '48.6 g 淀粉与 5.4 g 水生成 54.0 g 葡萄糖',
                ][i]
              : ['按一个链节比较两侧的氢、氧原子数', '按 1 mol 链节完全水解计算', '由目标产量反推干淀粉质量'][
                  i
                ],
            pine,
            13
          ) +
          t(180, 222, '这里只表示三者的组成和质量关系', edge, 13),
        239
      )
    }
    function powder(i, done) {
      const corrected = i > 1 || (i === 1 && done)
      if (i === 2 && done)
        return plate(
          '以淀粉为来源的部分增加了水的质量。起始淀粉 32.4 克，原有葡萄糖 16.2 克。',
          badge(180, 25, '葡萄糖和淀粉都按干物质计', 245) +
            rep(2, (k) => {
              const y = 65 + 83 * k
              return (
                t(20, y - 8, k ? '完全水解后' : '水解前', edge, 14, 'start') +
                t(337, y - 8, k ? '52.2 g' : '48.6 g', ink, 15, 'end') +
                r(23, y, 97.2, 25, '#78bfda') +
                r(120.2, y, 194.4, 25, '#e9bb7b') +
                (k ? r(314.6, y, 21.6, 25, mint) : '') +
                t(72, y + 18, '16.2 g', ink, 14) +
                t(216, y + 18, '32.4 g', ink, 14)
              )
            }) +
            arrow(250, 99, 250, 127, teal, 2) +
            t(180, 204, '蓝色为原有葡萄糖，黄色为原淀粉质量', edge, 13) +
            t(180, 230, '增加的 3.6 g 来自水', pine, 15),
          248
        )
      return plate(
        '干粉 48.6 克，由淀粉和葡萄糖组成。水解完全后回收率 90%，分离得到纯葡萄糖 46.98 克。',
        badge(180, 26, '只含淀粉和葡萄糖的干粉', 232) +
          sack(55, 99, 1.16) +
          sack(112, 99, 1.16, true) +
          t(84, 126, '48.6 g', ink, 16) +
          arrow(145, 78, 231, 78, teal, 2) +
          t(188, 65, '完全水解', teal, 14) +
          sack(283, 99, 1.16, true) +
          t(283, 126, corrected ? '52.2 g' : '分离前总量', ink, 15) +
          (i
            ? arrow(284, 137, 284, 168, teal, 2) +
              t(267, 156, '回收率 90%', edge, 14, 'end') +
              screen(205, 175, 141, 49, 'slate') +
              t(275, 205, '46.98 g', ivory, 16) +
              t(99, 190, i === 2 ? '比较两次干重' : '扣除分离影响', edge, 14) +
              t(99, 215, i === 2 ? '增量来自哪里？' : '分离后质量较小', edge, 14)
            : screen(35, 153, 290, 73, 'slate', paper) +
              t(180, 183, '干粉初次溶解，未水解时', edge, 14) +
              t(180, 209, done ? '原有葡萄糖即可解释还原性' : '已检出还原糖', brick, 15)),
        243
      )
    }
    islandMissions['C19-1'] = {
      title: '潮粮称量房',
      crew: 'tower',
      brief: '核对糖仓的水解增重，复原分离前后的账目',
      intro: '风暴后，糖仓里干葡萄糖的出库量比入库的干淀粉还多。值班员锁住了称量房，等人查清这笔差额。',
      observe: {
        title: '两次称干重，为什么变重了',
        lead: '入库的是纯淀粉，出库的是完全水解后分离出的无水葡萄糖。先假定分离没有损失。',
        figure: weigh,
        steps: [
          {
            prompt: '表中多出的质量最可能来自哪里？',
            options: [
              '水解时有水中的原子进入了产物',
              '葡萄糖中混有尚未蒸干的游离水',
              '水解时凭空增加了碳原子',
            ],
            feedback: [
              '反应物的总质量还包括参加反应的水。',
              '题中已说明产物是无水葡萄糖。',
              '反应前后碳原子的数目不变。',
            ],
            hints: [
              '先看称量的葡萄糖中是否包括游离水。',
              '比较淀粉链节与葡萄糖，碳原子数相同，氢、氧原子数有何差别？',
            ],
            why: '水解过程中水参加反应，氢和氧进入了葡萄糖分子。干燥只能除去游离水，并不会把葡萄糖重新变回淀粉。',
          },
        ],
      },
      operate: {
        title: '让称量房的三项记录相符',
        lead: String.raw`每格干淀粉为 $3.24\,\mathrm{g}$，完全水解后结合 $0.36\,\mathrm{g}$ 水。本模型把各格分别按完全水解或未水解计，不考虑中间产物。回收率是实际收集量占分离前葡萄糖总量的百分比。`,
        mount: harborWorkshop({
          goal: String.raw`结合的水为 $2.16\,\mathrm{g}$，未水解的淀粉不超过 $8\,\mathrm{g}$。调节三个量，使实际收集到的葡萄糖为 $16.2\,\mathrm{g}$。`,
          controls: [
            { name: '起始干淀粉（格）', labels: ['4', '8', '12'] },
            { name: '完全水解的格数占比', labels: ['0%', '25%', '50%', '75%', '100%'], start: 1 },
            { name: '分离回收率', labels: ['50%', '75%', '100%'], start: 2 },
          ],
          picture: mill,
          meters: (v) => {
            const { left, water, sugar, lost } = ledger(v)
            return [
              ['未水解的淀粉', grams(left)],
              ['已结合的水', grams(water)],
              ['分离前的葡萄糖', grams(sugar)],
              ['未收集的葡萄糖', grams(lost)],
            ]
          },
          check: (v) => {
            const { left, water, stored } = ledger(v)
            if (water !== 216) return '每一格完全水解时结合的水量相同。固定起始格数，比较不同水解比例的读数。'
            if (left > 800)
              return '水的记录已经相符，但留存淀粉过多。能否让同样多的格子水解，同时减少起始格数？'
            return stored === 1620 || '分离前的葡萄糖已经确定。用总量减去未收集的量，和出库单比较。'
          },
          hints: [
            '先暂时不管回收率。观察每多水解一格，水的记录增加多少。',
            '用目标结合水量除以每格所需水量，再选择起始格数和比例。',
            '实际收集量等于分离前的葡萄糖总量乘回收率。分离不会改变前面的水解量。',
          ],
          pass: String.raw`8 格中有 6 格完全水解，剩余 $6.48\,\mathrm{g}$ 淀粉。生成 $21.6\,\mathrm{g}$ 葡萄糖，回收其中的 $75\%$，正好得到 $16.2\,\mathrm{g}$。`,
          submit: '复核出库单',
        }),
      },
      discover: {
        title: '分清两项检验分别说明什么',
        lead: '两份试样起初都只含纯淀粉。每份水解液分别作碘液检验和还原糖检验，检验条件均符合要求。图中砖红色沉淀表示还原糖检验阳性。',
        figure: tests,
        steps: [
          {
            prompt: '甲样的两项结果共同支持哪一判断？',
            options: ['已生成还原糖，仍有未水解的淀粉', '淀粉已全部转化为葡萄糖', '只有淀粉，没有生成还原糖'],
            feedback: [
              '两项检验分别提供了剩余淀粉和生成物的证据。',
              '碘液变蓝，说明还能检出淀粉。',
              '第二项检验为阳性，说明已有还原糖。',
            ],
            hints: ['先看碘液的颜色能否说明淀粉还在。', '再联系起始试样中没有还原糖这一条件。'],
            why: '纯淀粉试样中原来没有还原糖。两项结果同时为阳性，可判定已发生水解，且仍有淀粉残留。',
          },
          {
            prompt: '乙样碘液不变蓝，能否据此认定糖类全为葡萄糖？',
            options: [
              '不能，未检出淀粉仍可能有短糖链',
              '可以，碘液能检出所有非葡萄糖物质',
              '可以，所有还原糖都是葡萄糖',
            ],
            feedback: [
              '对原淀粉的检验并不说明所有产物的种类。',
              '碘液不变蓝时，某些短糖链仍可能存在。',
              '麦芽糖也属于还原糖。',
            ],
            hints: [
              '把“没有检出淀粉”和“全部是葡萄糖”分开判断。',
              '想想既能使还原糖检验呈阳性，又不使碘液变蓝的二糖。',
            ],
            why: '乙样能检出还原糖，不能由此认定该还原糖只有葡萄糖。称量模型分格处理，实际水解还可能存在中间产物。',
          },
        ],
      },
      derive: {
        title: '从组成差异推出增重关系',
        lead: String.raw`忽略端基，淀粉用 $\ce{(C6H10O5)_n}$ 表示。完全水解后只生成 $\ce{C6H12O6}$。取氢、碳、氧的相对原子质量分别为 1、12、16。`,
        figure: equal,
        steps: [
          {
            prompt: '按一个链节折算，需要补入几个水分子的组成？',
            answer: 1,
            unit: '个',
            feedback: '先按六个碳原子对应一个葡萄糖分子，比较两侧氢和氧相差的数目。',
            hints: ['从一个葡萄糖分子的组成中减去一个链节的组成。', '看氢原子和氧原子增量的最简比。'],
            why: String.raw`每个链节比葡萄糖少两个氢和一个氧。按题设的链节式计，$\ce{(C6H10O5)_n + nH2O -> nC6H12O6}$。`,
          },
          {
            prompt: '水解生成 180 克葡萄糖，原来有多少克干淀粉？',
            answer: 162,
            unit: 'g',
            feedback: '葡萄糖的质量包含了水解时结合的水，不能全部算作干淀粉。',
            hints: [
              '180 克葡萄糖为一摩尔。',
              '可以从葡萄糖质量中扣除参加反应的水，也可以直接计算链节的式量。',
            ],
            why: String.raw`每摩尔链节的质量为 $(6\times12+10+5\times16)\,\mathrm{g}=162\,\mathrm{g}$，恰比产物少 $18\,\mathrm{g}$。`,
          },
          {
            prompt: '不计损失，要得到 54.0 克葡萄糖，需多少克纯干淀粉？',
            answer: 48.6,
            unit: 'g',
            decimals: 1,
            feedback: '已知的是产物质量。先判断干淀粉质量应比它大还是小。',
            hints: ['干淀粉占葡萄糖质量的比例固定。', '用目标质量乘以链节与葡萄糖的式量之比。'],
            why: String.raw`$m(\text{淀粉})=54.0\times\dfrac{162}{180}\,\mathrm{g}=48.6\,\mathrm{g}$。其余 $5.4\,\mathrm{g}$ 由参加反应的水提供。`,
          },
        ],
      },
      guide: {
        title: '原料里已有葡萄糖，怎样反推淀粉量',
        lead: String.raw`另一批干粉只含淀粉和无水葡萄糖，共 $48.6\,\mathrm{g}$。淀粉完全水解后分离葡萄糖，回收率为 $90\%$，得到无水葡萄糖 $46.98\,\mathrm{g}$。`,
        figure: powder,
        steps: [
          {
            prompt: '这批干粉刚溶解就能检出还原糖。能否据此证明淀粉已经发生了水解？',
            options: [
              '不能，原有葡萄糖也可产生这个现象',
              '能，原有葡萄糖没有还原性',
              '能，还原糖一定来自淀粉水解',
            ],
            feedback: [
              '观察到还原性不等于确定了还原性物质的来源。',
              '葡萄糖是还原糖。',
              '题设已给出原料中含葡萄糖。',
            ],
            hints: ['把起始组成与发现规律时的纯淀粉试样对比。', '若不发生水解，哪一种原料就能提供还原性？'],
            why: '起始试样已经含葡萄糖，不能把一次阳性结果都归因于新生成的还原糖。',
          },
          {
            prompt: '分离前糖液中葡萄糖的总质量是多少克？',
            answer: 52.2,
            unit: 'g',
            decimals: 1,
            feedback: '回收量少于分离前的总量，需要先消除分离损失的影响。',
            hints: ['回收率的分子是实际回收量。', '用实际回收量除以回收率。'],
            why: String.raw`分离前葡萄糖总量为 $46.98\,\mathrm{g}\div0.90=52.2\,\mathrm{g}$，包括原有的和新生成的两部分。`,
          },
          {
            prompt: '原来 48.6 克干粉中有多少克淀粉？',
            answer: 32.4,
            unit: 'g',
            decimals: 1,
            feedback: '原有葡萄糖的质量没有变化。先求完全水解前后干物质增加了多少。',
            hints: ['质量增加量等于参加水解的水的质量。', '每 18 克水对应 162 克干淀粉。'],
            why: String.raw`净增量为 $52.2-48.6=3.6\,\mathrm{g}$，故淀粉为 $3.6\times162/18=32.4\,\mathrm{g}$。剩余 $16.2\,\mathrm{g}$ 是原有葡萄糖。`,
          },
        ],
      },
    }
  }

  // C19-2. Graph models only. One node represents one residue, one
  // solid edge represents one peptide bond. A gap is never a bond.
  {
    const link = (P, Q, color = ink, w = 3) => bond(...P, ...Q, 1, color, 4, w)
    function open(pts, col = 'slate', number = false) {
      return (
        rep(pts.length - 1, (k) => {
          const [x, y] = pts[k],
            [u, v] = pts[k + 1]
          return (
            link(pts[k], pts[k + 1]) +
            (number
              ? label((x + u) / 2 + (x === u ? 12 : 0), (y + v) / 2 + (x === u ? 5 : -7), k + 1, blue, 13)
              : '')
          )
        }) + pts.map((P) => ball(...P, 9, col)).join('')
      )
    }
    function folded(_, done) {
      const lineUp = Array.from({ length: 6 }, (_, k) => [68 + k * 47, 53])
      const bend = [
        [70, 126],
        [121, 126],
        [172, 126],
        [172, 178],
        [121, 178],
        [70, 178],
      ]
      return plate(
        '甲的六个残基排成一行。乙的六个残基沿折线分布，左侧的两个端点之间没有实线。' +
          (done ? '两图各有五个肽键。' : ''),
        badge(26, 58, '甲', 34) +
          open(lineUp, 'slate', done) +
          dash(19, 89, 341, 89, line, 1.7) +
          badge(26, 157, '乙', 34) +
          open(bend, 'jade', done) +
          t(263, 148, done ? '数实线' : '小球表示残基', ink, 14) +
          t(263, 173, done ? '每条都是 5 根' : '实线表示肽键', edge, 14) +
          t(180, 222, done ? '弯折改变外形，未改变连接关系' : '比较两条链，不按端点之间的距离判断', pine, 14),
        240
      )
    }
    function topology([choice, a, b]) {
      const n = choice === 2 ? 8 : 6,
        m = choice === 0 ? 6 : 8
      const pieces = (size, cuts) => (cuts === 0 ? [] : cuts === 1 ? [size] : [size / 2, size / 2])
      const A = pieces(n, a),
        B = pieces(m, b),
        all = A.concat(B)
      return { n, m, A, B, all, bonds: n + m - a - b, rings: Number(!a) + Number(!b) }
    }
    // An unbroken edge k goes from residue k to k+1. Consequently a
    // missing edge leaves a C end at k and an N end at k+1.
    function wheelChain(x, y, size, cuts, rad = 49) {
      const pts = polygon(x, y, rad, size, -90 + 180 / size)
      const gap = (k) => (cuts > 0 && k === size - 1) || (cuts === 2 && k === size / 2 - 1)
      return (
        rep(size, (k) => (gap(k) ? '' : link(pts[k], pts[(k + 1) % size], edge, 3))) +
        rep(size, (k) => {
          const [u, v] = pts[k],
            C = gap(k),
            N = gap((k + size - 1) % size)
          return C || N
            ? panel(u - 11, v - 11, 22, 22, C ? 'ochre' : 'azure') + label(u, v + 5, C ? 'C' : 'N', ink, 14)
            : ball(u, v, 10, 'jade')
        })
      )
    }
    function loom(v, done) {
      const { n, m, A, B, bonds } = topology(v)
      return plate(
        '甲组 ' +
          n +
          ' 个残基，乙组 ' +
          m +
          ' 个残基。甲组留 ' +
          v[1] +
          ' 处缺口，乙组留 ' +
          v[2] +
          ' 处缺口。N 为氨基端，C 为羧基端。',
        rep(2, (k) => {
          const x = 94 + 172 * k,
            sz = k ? m : n,
            chains = k ? B : A
          return (
            screen(x - 80, 7, 160, 172, 'slate', paper) +
            rep(2, (s) => hardware(x - 70 + s * 140, 17) + hardware(x - 70 + s * 140, 168)) +
            wheelChain(x, 80, sz, v[k + 1], 54) +
            t(x, 75, k ? '乙组' : '甲组', ink, 15) +
            t(x, 99, sz + ' 个', edge, 14) +
            t(x, 161, chains.length ? chains.join(' ＋ ') + ' 个残基' : '环肽', pine, 13)
          )
        }) +
          rep(2, (k) => {
            const x = k ? 199 : 27
            return (
              panel(x, 192, 21, 21, k ? 'ochre' : 'azure') +
              label(x + 10, 207, k ? 'C' : 'N', ink, 14) +
              t(x + 30, 208, k ? '羧基端' : '氨基端', edge, 14, 'start')
            )
          }) +
          t(
            180,
            246,
            done ? '共 ' + bonds + ' 个肽键，水解所需水量已核对' : '方块和圆球各代表一个残基，只数实线连接',
            pine,
            13
          ),
        263
      )
    }
    function singleCut(i, done) {
      const pts = i ? Array.from({ length: 6 }, (_, j) => [53 + 51 * j, 105]) : polygon(125, 107, 66, 6, -60)
      const gap = i ? 2 : 5
      const [u, v] = pts[gap],
        [x, y] = pts[(gap + 1) % pts.length]
      const mid = (u + x) / 2,
        h = (v + y) / 2
      return plate(
        (i ? '开链六肽' : '环状六肽') +
          '中的一条肽键已标出。' +
          (done ? (i ? '断后形成两条链。' : '断后形成一条开链。') : '判断这条键断开后分子数的变化。'),
        rep(i ? 5 : 6, (j) =>
          j === gap
            ? done
              ? ''
              : link(pts[j], pts[(j + 1) % 6], brick, 3.3)
            : link(pts[j], pts[(j + 1) % 6])
        ) +
          rep(6, (j) => ball(...pts[j], 11, j === gap || j === (gap + 1) % 6 ? 'ochre' : 'jade')) +
          (done
            ? ''
            : l(mid - 7, h + 10, mid + 7, h - 10, brick, 2) +
              (i
                ? arrow(mid, 50, mid, 87, brick, 1.8) + t(mid, 35, '断开中间一键', brick, 14)
                : arrow(177, 16, mid + 10, h - 12, brick, 1.8) + t(224, 21, '断开一键', brick, 14))) +
          (i
            ? rep(2, (j) =>
                badge(j ? 256 : 102, 157, done ? '一条三肽' : '三个残基', 111, j ? blue : pine, j ? ice : fog)
              )
            : t(265, 111, done ? '仍由一条链连接' : '原来首尾相接', edge, 14)) +
          t(
            180,
            220,
            done
              ? i
                ? '从一条链变为两条链'
                : '由闭环变为开链，肽分子数不变'
              : '若去掉标记的实线，还能沿其他实线连通吗？',
            pine,
            14
          ),
        238
      )
    }
    function peptideMap(i, done) {
      if (i === 0)
        return plate(
          '一个普通肽键附近的局部结构，R 与 R′ 表示未画出的其余部分。' +
            (done ? '肽键水解后，一侧补羟基，另一侧补氢。' : ''),
          badge(180, 26, '只看一处肽键的水解', 218) +
            t(47, 99, 'R', ink, 17) +
            bond(58, 94, 115, 94) +
            species(125, 94, 'C', ink, 16) +
            bond(125, 83, 125, 64, 2, ink, 5) +
            species(125, 52, 'O', ink, 16) +
            bond(135, 94, 212, 94, 1, brick, 4, 2.5) +
            species(231, 94, 'NH', ink, 16) +
            bond(249, 94, 293, 94) +
            species(307, 94, 'R′', ink, 16) +
            l(167, 104, 181, 84, brick, 2.1) +
            rep(2, (k) => {
              const x = k ? 254 : 106
              return (
                arrow(k ? 226 : 132, 111, x, 147, teal, 1.9) + t(x, 172, k ? 'H₂N—R′' : 'R—COOH', ink, 16)
              )
            }) +
            t(
              180,
              214,
              done ? '酸的一侧得到 OH，含氮一侧得到 H' : '比较水解前后，哪些原子要由水提供？',
              pine,
              14
            ),
          232
        )
      if (i === 1) {
        const loop = polygon(277, 102, 44, 4, -45)
        return plate(
          '有一条七肽和一条五肽，均为开链，另有一个环状四肽。' +
            (done ? '七肽六键，五肽四键，环状四肽四键。' : ''),
          open(
            Array.from({ length: 7 }, (_, k) => [22 + k * 30, 51]),
            'slate'
          ) +
            t(111, 86, done ? '7 − 1 = 6 个键' : '开链七肽', edge, 14) +
            open(
              Array.from({ length: 5 }, (_, k) => [51 + k * 30, 136]),
              'jade'
            ) +
            t(111, 174, done ? '5 − 1 = 4 个键' : '开链五肽', edge, 14) +
            rep(4, (k) => link(loop[k], loop[(k + 1) % 4])) +
            loop.map((P) => ball(...P, 10, 'azure')).join('') +
            t(277, 174, done ? '4 个键' : '环状四肽', edge, 14) +
            t(
              180,
              218,
              done ? '16 个残基减去 2 条开链，共 14 个肽键' : '哪种连接中，肽键数比残基数少一？',
              pine,
              14
            ),
          236
        )
      }
      return plate(
        '一条开链肽，主链由八个残基组成，两个侧链各有一个游离氨基。' +
          (done ? '加上主链氨基端，共三个游离氨基。' : ''),
        badge(180, 27, '侧链未参与缩合', 166) +
          open(
            Array.from({ length: 8 }, (_, k) => [38 + 40 * k, 120]),
            'slate'
          ) +
          rep(2, (k) => {
            const x = k ? 238 : 118
            return (
              bond(x, 111, x, 89) +
              species(x, 77, 'R', ink, 14) +
              bond(x + 11, 77, x + 27, 77) +
              t(x + 32, 82, 'NH₂', done ? teal : ink, 14, 'start')
            )
          }) +
          t(38, 153, '氨基端', done ? teal : edge, 14) +
          t(318, 153, '羧基端', edge, 14) +
          t(180, 192, 'R 代表侧链中省略的部分', edge, 13) +
          t(180, 222, done ? '主链 1 个，侧链 2 个，共 3 个' : '主链端点与侧链上的基团分开数', pine, 14),
        239
      )
    }
    function deduce(i, done) {
      if (!i)
        return plate(
          '三条肽共十七个氮原子，三个氮原子在侧链。每个小球表示一个氮原子。' +
            (done ? '十四个主链氮对应十四个残基。' : ''),
          badge(180, 25, '三条肽共含 17 个氮原子', 230) +
            rep(17, (k) =>
              ball(49 + 33 * (k % 9), 66 + 40 * Math.floor(k / 9), 10, k >= 14 ? 'iris' : 'slate')
            ) +
            t(180, 153, '紫色为侧链中的氮，共 3 个', plum, 14) +
            t(180, 189, '每个残基在主链上贡献一个氮', edge, 14) +
            t(180, 221, done ? '主链有 14 个氮，对应 14 个残基' : '只按主链上的氮计算残基数', pine, 14),
          240
        )
      if (i === 1)
        return plate(
          '完全水解后所有氨基酸的相对分子质量之和比原来大 216，水的相对分子质量为 18。' +
            (done ? '共消耗十二个水分子。' : ''),
          t(180, 31, '完全水解前后，相对分子质量之和', edge, 14) +
            screen(19, 57, 126, 72, 'slate', paper) +
            screen(215, 57, 126, 72, 'jade', paper) +
            t(82, 101, '原总和', ink, 16) +
            arrow(154, 94, 206, 94, teal, 2) +
            t(278, 101, '原总和 ＋ 216', ink, 14) +
            vial(113, 191, 'azure', colors.water, 0.78) +
            t(146, 176, '每个 H₂O 计 18', blue, 14, 'start') +
            t(180, 226, done ? '216 ÷ 18 = 12，对应 12 个肽键' : '增加的质量全部来自水', pine, 14),
          244
        )
      return plate(
        '十四个残基，十二个肽键，分属三个无交联的肽分子。' + (done ? '两个开链肽、一个环肽。' : ''),
        badge(180, 28, '14 个残基，12 个肽键', 201) +
          rep(3, (j) => {
            const x = 66 + j * 114,
              y = 114
            if (!done) return screen(x - 44, 70, 88, 87, 'slate', paper) + t(x, 121, '？', ink, 22)
            return (
              (j < 2
                ? open(
                    [
                      [x - 26, y - 23],
                      [x + 26, y - 23],
                      [x + 26, y + 23],
                      [x - 26, y + 23],
                    ],
                    'slate'
                  )
                : wheelChain(x, y, 6, 0, 39)) + t(x, 180, j < 2 ? '开链' : '闭环', edge, 14)
            )
          }) +
          t(180, 221, done ? '图示一种分配，具体链长不能唯一确定' : '三个分子各自可能为开链或环状', pine, 14),
        241
      )
    }
    islandMissions['C19-2'] = {
      title: '环索检修舱',
      crew: 'belt',
      brief: '用残基、链端和肽键数找回断口记录',
      intro: '检修舱有两组可拆的环索，原来用作肽链模型。风暴刮走了连接图，只留下一张关于链端和水解量的纸条。',
      observe: {
        title: '弯曲的链是否多出一根键',
        lead: '小球表示氨基酸残基，实线表示相邻残基间的肽键。只比较连接关系，不表示实际分子形状。',
        figure: folded,
        steps: [
          {
            prompt: '图中甲、乙各一个分子。完全水解时哪一个消耗的水更多？',
            options: ['两者一样多', '甲更多，因为链更长', '乙更多，因为两端靠得近'],
            feedback: [
              '各数一遍实线，两图的连接数相同。',
              '图上的伸展长度不代表肽键数。',
              '靠近并不表示两端已由肽键连接。',
            ],
            hints: ['先从一端沿实线走到另一端。', '只水解主链肽键时，每断一根肽键需要一个水分子。'],
            why: '两条开链六肽各有五个肽键，完全水解耗水量相同。蛋白质受热变性可能改变空间结构，也不能据此认定肽键已经水解。',
          },
        ],
      },
      operate: {
        title: '在两组环索上设置断口',
        lead: '只考虑普通主链肽键，侧链不含额外氨基或羧基。相对的两个断口把一组分成等长的两条开链。每个主链氨基端有一个游离氨基。',
        mount: harborWorkshop({
          goal: '让模型恰有 3 个游离氨基，每条开链至少有 4 个残基。全部肽键水解还需 11 个水分子。',
          controls: [
            { name: '甲、乙两组的残基数', labels: ['6 和 6', '6 和 8', '8 和 8'] },
            { name: '甲组缺口', labels: ['闭合', '一处', '相对两处'] },
            { name: '乙组缺口', labels: ['闭合', '一处', '相对两处'], start: 1 },
          ],
          picture: loom,
          meters: (v) => {
            const { n, m, A, B, rings } = topology(v)
            const lengths = (xs) => (xs.length ? xs.join('、') + ' 个残基' : '无开链')
            return [
              ['残基总数', n + m + ' 个'],
              ['环肽数', rings + ' 个'],
              ['甲组各开链', lengths(A)],
              ['乙组各开链', lengths(B)],
            ]
          },
          check: (v) => {
            const { all, bonds } = topology(v)
            if (all.length !== 3) return '数蓝色 N 端。闭环没有端点，断开一处后形成几个氨基端？'
            if (all.some((x) => x < 4)) return '氨基端的数目合适，但有一条链太短。检查哪一组被分成了两半。'
            return (
              bonds === 11 || '端点和链长都符合。再数实线，改变两组的残基总数，让肽键数等于所需的水分子数。'
            )
          },
          hints: [
            '先固定两组的残基数，改变缺口。观察每次新增几个 N 端。',
            '每条开链的肽键数比残基数少一。环肽的两者相同。',
            '先反求残基总数，再考虑哪一组可以分成两条长度合格的链。',
          ],
          pass: '甲为一条开链六肽，乙为两条开链四肽。三条链共有三个氨基端，肽键数为五、三、三，恰好需要十一个水分子。',
          submit: '核对断口记录',
        }),
      },
      discover: {
        title: '断开一个肽键，分子数一定增加吗',
        lead: '以下只比较肽分子数，不把水分子算入。每次只水解标出的一根肽键。',
        figure: singleCut,
        steps: [
          {
            prompt: '一个环状六肽只断开标记的那根肽键，得到几个肽分子？',
            answer: 1,
            unit: '个',
            feedback: '从断口一端出发，查看能否沿剩下的肽键走到另一端。',
            hints: ['先把标记的实线从图中擦去。', '看其余实线还能否把六个残基连在同一条链上。'],
            why: '闭环第一次打开时，两个断口仍可沿另一侧相连，得到一条开链六肽。肽键少一个，肽分子数不变。',
          },
          {
            prompt: '换成开链六肽，只水解中央的肽键，得到几个肽分子？',
            answer: 2,
            unit: '个',
            feedback: '这次两个端点之间没有闭环提供的另一条路径。',
            hints: [
              '切断中央实线后，检查左边三个残基还能否和右边相连。',
              '每一组彼此相连的残基在这里构成一个肽分子。',
            ],
            why: '开链的中央肽键断开后，得到两个独立的三肽分子。可见水解耗水量相同，分子数变化也可能不同。',
          },
        ],
      },
      derive: {
        title: '从一个肽键推到多条链',
        lead: '只考虑普通氨基酸通过主链氨基、羧基形成的肽键。忽略交联、支链连接和端基修饰。',
        figure: peptideMap,
        steps: [
          {
            prompt: '按图恢复羧基和氨基，每断开一个肽键需要几个水分子？',
            answer: 1,
            unit: '个',
            feedback: '数两侧新补入的原子，不把原来就在羰基里的氧也算进去。',
            hints: ['比较左侧羰基碳在水解前后多连着什么。', '比较右侧氮上的氢原子数。'],
            why: String.raw`羰基碳一侧补入 $\ce{\bond{-}OH}$，氮一侧补入氢。合起来正好对应一个 $\ce{H2O}$ 的组成。`,
          },
          {
            prompt: '图中两条开链和一个环肽合计有多少个肽键？',
            answer: 14,
            unit: '个',
            feedback: '逐条数键时，先确定这条链有没有两个游离端点。',
            hints: ['含七个残基的开链只需六根键连接。', '先数全部残基，每遇到一条开链减一，闭环不减。'],
            why: String.raw`一条含 $n$ 个残基的开链有 $n-1$ 个肽键，闭合后多一个。总数为 $(7-1)+(5-1)+4=14$。`,
          },
          {
            prompt: '图中的开链肽另有两个侧链各含一个游离氨基。分子中共有几个游离氨基？',
            answer: 3,
            unit: '个',
            feedback: '只看主链氨基端会漏计侧链中的游离氨基。',
            hints: ['先找主链的一端，参与形成肽键的氮不算游离氨基。', '把题中未参与缩合的侧链氨基另行加入。'],
            why: '开链的主链贡献一个游离氨基，两个侧链各贡献一个，共三个。只有在侧链无额外氨基时，才能直接用开链数代替游离氨基数。',
          },
        ],
      },
      guide: {
        title: '从氮原子数和质量差反推环肽数',
        lead: '三个互不相连的肽分子共有 17 个氮原子，其中 3 个在侧链。主链每个残基含一个氮。只水解肽键，所得氨基酸的相对分子质量之和比原来大 216。',
        figure: deduce,
        steps: [
          {
            prompt: '这三个分子中共有多少个氨基酸残基？',
            answer: 14,
            unit: '个',
            feedback: '只把每个残基必有的主链氮作为计数依据。',
            hints: ['总氮原子分为主链氮和侧链氮。', '从总数中减去侧链氮数，再按主链氮与残基一一对应。'],
            why: '侧链的三个氮也包含在总数内。主链氮原子数为十七减三，共十四个，对应十四个残基。',
          },
          {
            prompt: '已知水的相对分子质量为 18。原来三个分子共有多少个肽键？',
            answer: 12,
            unit: '个',
            feedback: '把质量和的增量换成所消耗的水分子数。',
            hints: ['完全水解前后的差额只来自水。', '每个肽键水解时都要结合一个水分子。'],
            why: '每个肽键水解后，相应的相对分子质量之和增加十八。二百一十六除以十八，得十二个肽键。',
          },
          {
            prompt: '若每个分子只是一条无交联的开链或一个环肽，三个分子中有几个环肽？',
            answer: 1,
            unit: '个',
            feedback: '由残基数和肽键数之差求出的是开链数，还需结合分子总数。',
            hints: ['先比较每个环肽内部的残基数和肽键数。', '总分子数等于开链数加环肽数。'],
            why: String.raw`残基总数减肽键数得开链数 $14-12=2$。三个分子中还有一个环肽。只能确定环肽数，不能唯一确定每条链的长度。`,
          },
        ],
      },
    }
  }

  // C19-3. Everything below is an aggregate composition chart. The
  // colored counters have no positions along an actual nucleic acid.
  {
    function sugarRing(x, y, ribose, marked) {
      const ringAtoms = polygon(x, y, 32, 5)
      const [a, b] = ringAtoms[2]
      return (
        skeleton(ringAtoms, [], ink, 4, 1.9) +
        dot(x, y - 32, 10, paper) +
        species(x, y - 32, 'O', ink, 15) +
        badge(50, y - 5, '磷酸', 57, plum, lilac) +
        bond(79, y - 10, 91, y - 10) +
        species(111, y - 10, 'CH₂', ink, 15) +
        bond(129, y - 10, ...ringAtoms[4]) +
        bond(...ringAtoms[1], 236, y - 10) +
        badge(253, y - 5, 'A', 33, blue, ice) +
        species(x + 11, y + 12, '2′', teal, 14) +
        bond(a, b, a + 27, b + 10, 1, marked ? teal : ink) +
        t(a + 32, b + 15, ribose ? 'OH' : 'H', marked ? teal : ink, 15, 'start') +
        (marked ? badge(305, y + 31, ribose ? '核糖' : '脱氧核糖', 84) : '')
      )
    }
    function comparison(_, done) {
      return plate(
        '两个常见核苷酸模型都用 A 表示碱基。甲的糖在 2′ 位标有 H，乙的对应位置为 OH，只画出比较所需的基团。',
        rep(2, (k) => {
          const y = k ? 156 : 53
          return sugarRing(174, y, !!k, done) + badge(317, y - 6, k ? '乙' : '甲', 44)
        }) +
          dash(16, 102, 344, 102, line, 1.5) +
          t(180, 231, '只比较糖的 2′ 位，其余侧基省略', edge, 14),
        247
      )
    }
    const bases = ['A', 'T', 'G', 'C'],
      mates = ['T', 'A', 'C', 'G']
    function counts([a, b, c]) {
      return [a + 1, b + 1, c + 1, 9 - a - b - c]
    }
    function chart(values, caption, done = false) {
      const hues = ['jade', 'ochre', 'azure', 'iris']
      return plate(
        '完全配对的两条 DNA 链各有十二个核苷酸。按甲链的 A、T、G、C 分组，个数依次为 ' +
          values.join('、') +
          '。右侧乙链依次为 T、A、C、G。' +
          caption,
        screen(8, 8, 344, 202, done ? 'jade' : 'slate') +
          hardware(20, 20) +
          hardware(340, 20) +
          hardware(20, 198) +
          hardware(340, 198) +
          t(88, 36, '甲链　12 个', ivory, 15) +
          t(272, 36, '乙链　12 个', ivory, 15) +
          rep(4, (k) => {
            const y = 64 + 38 * k,
              z = values[k]
            return (
              rep(2, (j) => {
                const d = j ? 1 : -1
                return (
                  t(180 + d * 144, y + 5, z, ivory, 15) +
                  t(180 + d * 28, y + 5, j ? mates[k] : bases[k], ivory, 16) +
                  rep(z, (m) => panel(175 + d * (48 + 10 * m), y - 7, 9, 15, hues[j ? k ^ 1 : k]))
                )
              }) + dash(163, y, 197, y, '#a1d6c3', 1.6, '3 4')
            )
          }) +
          t(180, 237, caption, pine, 13),
        253
      )
    }
    const receiver = (v, done) =>
      chart(counts(v), done ? '两链的配对数和清单相符' : '每格计 1 个，按配对类型分组，不表示排列顺序', done)
    function match(i, done) {
      return chart(
        [5, 1, 2, 4],
        done
          ? i
            ? '乙链 A 与 G 共 5 个，甲链 A 与 G 共 7 个'
            : '双链合计 A 和 T 各 6 个'
          : i
            ? '在右侧找 A 和 G，对应左侧哪两种？'
            : '同一行的两类碱基互相配对'
      )
    }
    function totals(i, done) {
      if (!i)
        return plate(
          '四十对碱基全都互补配对，G 与 C 共占两条链碱基总数的四分之一。' + (done ? '共有十对 G 与 C。' : ''),
          badge(180, 26, '双链整体　40 对碱基', 210) +
            t(29, 70, 'G 和 C', blue, 15, 'start') +
            t(215, 70, 'A 和 T', teal, 15) +
            panel(28, 84, 76, 28, 'azure') +
            panel(104, 84, 228, 28, 'jade') +
            t(66, 144, '25%', blue, 16) +
            t(215, 144, '75%', teal, 16) +
            t(180, 185, done ? 'G、C 合计 20 个，恰为 10 对' : '先区分碱基的个数和碱基对数', ink, 15) +
            t(180, 222, '面积按两类碱基的合计数绘制', edge, 13),
          240
        )
      if (i === 1)
        return plate(
          '三十对 A 与 T 每对含两个氢键，十对 G 与 C 每对含三个氢键。' +
            (done ? '两条链之间共计九十个氢键。' : ''),
          rep(2, (k) => {
            const y = 53 + k * 89
            return (
              badge(58, y + 5, k ? '10 对' : '30 对', 79) +
              panel(120, y - 18, 34, 36, k ? 'azure' : 'jade') +
              label(137, y + 6, k ? 'G' : 'A', ink, 16) +
              panel(263, y - 18, 34, 36, k ? 'iris' : 'ochre') +
              label(280, y + 6, k ? 'C' : 'T', ink, 16) +
              rep(k ? 3 : 2, (j) =>
                dash(155, y + (j - (k ? 1 : 0.5)) * 12, 262, y + (j - (k ? 1 : 0.5)) * 12, edge, 1.8, '5 4')
              ) +
              t(
                209,
                y + 43,
                done ? (k ? '10 × 3 = 30' : '30 × 2 = 60') : k ? '每对 3 个氢键' : '每对 2 个氢键',
                edge,
                14
              )
            )
          }) + t(180, 224, done ? '合计 90 个氢键' : '一条虚线示意一个氢键', pine, 14),
          242
        )
      return plate(
        '一张记录写有四十对碱基且两链之间只有七十六个氢键。按题给的完全配对条件判断。' +
          (done ? '每对至少两个氢键，不能少于八十。' : ''),
        badge(180, 27, '记录复核', 144) +
          rep(2, (k) => {
            const x = k ? 263 : 97
            return (
              screen(x - 73, 55, 146, 102, k ? 'ochre' : 'slate', paper) +
              t(x, 90, k ? '氢键总数' : '碱基对数', edge, 14) +
              t(x, 131, k ? '76' : '40', ink, 22)
            )
          }) +
          t(180, 195, '只允许 A 与 T、G 与 C 完全配对', edge, 14) +
          t(180, 225, done ? '下限是 80 个氢键，记录不相符' : '试用每一对的最少氢键数核验', pine, 14),
        242
      )
    }
    function backbone(done) {
      return plate(
        'RNA 主链的局部。甲标在核糖、磷酸、核糖之间，乙标在核糖与碱基之间。磷酸部分以 P 表示。' +
          (done ? '甲处的糖磷酸连接构成磷酸二酯键。' : ''),
        rep(2, (k) => {
          const x = k ? 275 : 85
          return (
            f('M' + (x - 25) + ' 114l25 -18 25 18 -10 31h-30Z', '#c7eae0') +
            p('M' + (x - 25) + ' 114l25 -18 25 18 -10 31h-30Z', teal, 2, 'none') +
            t(x, 129, '核糖', pine, 14) +
            bond(x, 96, x, 58) +
            badge(x, 49, '碱基', 75, blue, ice)
          )
        }) +
          bond(107, 123, 164, 123, 1, done ? teal : ink) +
          bond(196, 123, 253, 123, 1, done ? teal : ink) +
          ball(180, 123, 16, 'iris') +
          label(180, 128, 'P', ink, 15) +
          badge(180, 91, '甲', 46, done ? pine : edge, done ? fog : line) +
          badge(38, 81, '乙', 40, edge, line) +
          arrow(59, 76, 77, 76, edge, 1.8) +
          t(180, 182, 'P 代表磷酸部分，仅示连接关系', edge, 14) +
          t(180, 219, done ? '相邻两个糖通过磷酸相连' : '找沿主链连续重复的部分', pine, 14),
        238
      )
    }
    function inventory(i, done) {
      if (!i) return backbone(done)
      const values = [22, 28, 31, 19],
        pairs = [22, 22, 19, 19]
      return plate(
        '一百个 RNA 核苷酸，碱基 A、U、G、C 的个数依次为 22、28、31、19。' +
          (done ? (i === 1 ? '最多 22 对 A 与 U。' : '至少 18 个碱基不能配成允许的两类。') : ''),
        badge(180, 23, '按碱基种类计数，共 100 个', 242) +
          rep(4, (k) => {
            const y = 56 + 42 * k,
              n = values[k],
              show = (done && i === 2) || (k < 2 && (done || i === 2))
            const bars = show ? pairs[k] : n
            return (
              t(29, y + 5, ['A', 'U', 'G', 'C'][k], ink, 16) +
              panel(56, y - 10, 7.4 * bars, 20, k < 2 ? 'jade' : 'azure') +
              (n === bars ? '' : panel(56 + 7.4 * bars, y - 10, 7.4 * (n - bars), 20, 'ochre')) +
              t(321, y + 5, n, ink, 16)
            )
          }) +
          dash(18, 119, 342, 119, line, 1.6) +
          t(
            180,
            225,
            done
              ? i === 1
                ? 'A 与 U 最多配成 22 对，U 剩 6 个'
                : '即使尽量配对，仍剩 6 个 U 和 12 个 G'
              : i === 1
                ? '只允许 A 与 U 配对，哪一种会先用完？'
                : '按 A 与 U、G 与 C 分别核对，橙色表示多出部分',
            pine,
            13
          ),
        243
      )
    }
    islandMissions['C19-3'] = {
      title: '双页档案室',
      crew: 'flight',
      brief: '按双链配对关系复原残缺的碱基统计页',
      intro:
        '档案架进了水，核酸展板的两页统计表只剩几行墨迹。需要先认清五碳糖，再核对数字是属于一条链还是两条链。',
      observe: {
        title: '同样有 A，五碳糖相同吗',
        lead: '甲、乙是典型 DNA 和 RNA 各自的一个核苷酸示意图。两者都含磷酸、五碳糖和碱基。图中 A 表示腺嘌呤。',
        figure: comparison,
        steps: [
          {
            prompt: '哪一条线索能把图中两个核苷酸分开？',
            options: ['比较五碳糖上标出的 H 和 OH', '只看有没有 A', '只看有没有磷酸'],
            feedback: [
              '两种五碳糖在标出的位置相差一个氧。',
              '腺嘌呤可同时出现在两类核酸中。',
              '磷酸是两者共有的组成部分。',
            ],
            hints: ['先找图中相同的两部分。', '在标有 2′ 的碳上，哪一图多出一个氧原子？'],
            why: '甲在糖的 2′ 位为氢，对应 DNA 中的脱氧核糖。乙在同一位置为羟基，对应 RNA 中的核糖。典型 DNA 另有 T，典型 RNA 另有 U。',
          },
        ],
      },
      operate: {
        title: '复原两条链的分组计数',
        lead: '完全配对的双链 DNA，每条链各有 12 个碱基，A 与 T 配对，G 与 C 配对。调节甲链三类碱基的个数，余下都是 C。按种类计数，不涉及排列顺序。',
        mount: harborWorkshop({
          goal: '两链合计 G 与 C 共 14 个。甲链 A 与 G 共 6 个，乙链有 3 个 T。让这三项记录同时成立。',
          controls: [
            { name: '甲链的 A', labels: ['1', '2', '3', '4'] },
            { name: '甲链的 T', labels: ['1', '2', '3'] },
            { name: '甲链的 G', labels: ['1', '2', '3', '4'] },
          ],
          picture: receiver,
          meters: (v) => {
            const [A, T, G, C] = counts(v)
            return [
              ['甲链的 C', C + ' 个'],
              ['乙链的 A', T + ' 个'],
              ['两链合计 A', A + T + ' 个'],
              ['两链合计 G', G + C + ' 个'],
            ]
          },
          check: (v) => {
            const [A, T, G, C] = counts(v)
            if (A !== 3) return '先看乙链的 T 所在一行。与它逐个配对的是甲链的哪一类？'
            if (A + G !== 6) return '乙链的 T 已经相符。甲链中再合计 A 与 G 的个数。'
            return (
              G + C === 7 ||
              '单链记录已相符。两链各有同样多的 G 与 C 的合计数，保持甲链 A 与 G 不变，再看哪一项改变 C 的余量。'
            )
          },
          hints: [
            '从乙链唯一给出个数的那一种碱基入手，沿虚线查甲链。',
            '先用甲链 A 与 G 的合计数，确定甲链的 G。',
            '两条链合起来，每一对 G 与 C 贡献两个碱基。最后别忘了甲链总数是 12。',
          ],
          pass: '甲链 A、T、G、C 依次为 3、2、3、4 个。乙链按相同顺序计数，分别有 2、3、4、3 个。两链整体中 A 与 T 等量，G 与 C 等量。',
          submit: '修复档案页',
        }),
      },
      discover: {
        title: '等量关系在哪个范围成立',
        lead: '这里是一张新的双链 DNA 统计表，每行是一组对应的两类碱基。仍只讨论充分配对的情形。',
        figure: match,
        steps: [
          {
            prompt: '甲链 A 有 5 个、T 只有 1 个。这个结果是否与互补配对矛盾？',
            options: [
              '相容，甲链的 A 与乙链的 T 逐个配对',
              '矛盾，同一条链上 A 必须等于 T',
              '矛盾，甲链上的 A 必须等于乙链上的 A',
            ],
            feedback: [
              '要跨链比较成对的两种碱基。',
              '双链整体的相等关系不能直接移到一条链内。',
              'A 对应另一条链的 T，同名碱基之间没有这一要求。',
            ],
            hints: [
              '找到甲链 A 的一行，横向读另一端。',
              '分别把两条链上的 A 加起来，再把两条链上的 T 加起来。',
            ],
            why: '甲链有五个 A，乙链就有五个 T。另有一个 T 在甲链，对应一个 A 在乙链。两链合计 A 与 T 各六个。',
          },
          {
            prompt: '按这张表，乙链中 A 与 G 共多少个？',
            answer: 5,
            unit: '个',
            feedback: '甲链的 A 与 G 对应乙链的 T 与 C，求的却是另一组。',
            hints: ['乙链 A 的个数等于甲链 T 的个数。', '乙链 G 的个数等于甲链 C 的个数。'],
            why: String.raw`从甲链读出 $T=1$、$C=4$。因此乙链的 A 和 G 共 $1+4=5$ 个。两条链的 A 与 G 合计 $12$ 个，等于碱基对数。`,
          },
        ],
      },
      derive: {
        title: '从占比换算到碱基对和氢键',
        lead: '一段题设中充分配对的双链 DNA 有 40 对碱基，G 和 C 合计占碱基总数的 25%。每对 A 和 T 有两个氢键，每对 G 和 C 有三个。',
        figure: totals,
        steps: [
          {
            prompt: '这里共有多少对 G 与 C？',
            answer: 10,
            unit: '对',
            feedback: '题目给的是 G 与 C 合计的比例，注意一个配对含有两个碱基。',
            hints: ['先把 40 对换算成两链合计的碱基个数。', '按占比求出 G 与 C 的总个数，每对要用去两个。'],
            why: String.raw`两链共有 $80$ 个碱基，G 与 C 合计 $80\times25\%=20$ 个。每一对里各有一个，故有 $10$ 对。`,
          },
          {
            prompt: '两条链之间有多少个氢键？',
            answer: 90,
            unit: '个',
            feedback: '先把两种配对的对数分开，再按每对的氢键数分别计量。',
            hints: ['从配对总数中扣除 G 与 C 的对数。', '每对 G 与 C 比每对 A 与 T 多一个氢键。'],
            why: String.raw`共有 $30$ 对 A 与 T、$10$ 对 G 与 C，共 $30\times2+10\times3=90$ 个氢键。`,
          },
          {
            prompt: '另一张记录只写了“40 对碱基，链间 76 个氢键”。与题给完全配对条件相容吗？',
            options: [
              '不相容，氢键数小于允许的下限',
              '相容，只要再增加几对 G 与 C',
              '相容，因为氢键总数可以少于配对数',
            ],
            feedback: [
              '哪怕全为 A 与 T，也需要八十个氢键。',
              '把 A 与 T 换成 G 与 C 只会使氢键数增加。',
              '每对都至少有两个氢键。',
            ],
            hints: ['设想使总数尽可能小的配对组成。', '每一对至少贡献两个氢键，四十对的下限是多少？'],
            why: String.raw`只允许题给两类配对时，氢键数在 $40\times2=80$ 与 $40\times3=120$ 之间。记录中的 $76$ 不可能满足条件。`,
          },
        ],
      },
      guide: {
        title: '转到 RNA，计数能给出怎样的限制',
        lead: '一份 RNA 资料列出 100 个核苷酸。只考虑 A 与 U、G 与 C 两类配对，每个碱基至多参加一次配对。只根据种类和个数估计可能的上限，不推测实际结构。',
        figure: inventory,
        steps: [
          {
            prompt: '图中哪一处表示相邻核苷酸之间的磷酸二酯连接？',
            options: ['甲，磷酸把相邻两个核糖连接起来', '乙，碱基与一个核糖相连', '甲，两个碱基直接相连'],
            feedback: [
              '糖和磷酸交替构成主链。',
              '核糖与碱基都属于同一个核苷酸。',
              '甲处连接的是两个核糖与中间的磷酸部分。',
            ],
            hints: ['沿主链走，不进入伸出的碱基部分。', '把 P 看成磷酸部分，找它与相邻两个糖的连接。'],
            why: 'RNA 主链由核糖与磷酸交替连接。磷酸二酯键把相邻核苷酸连入主链，碱基与核糖间的连接另属一类。',
          },
          {
            prompt: '只看图中 A 与 U 的个数，最多能配成多少对 A 与 U？',
            answer: 22,
            unit: '对',
            feedback: '一对必须各用一个 A 和一个 U。分别核对两种碱基是否够用。',
            hints: ['两类碱基数量不等时，先看哪一种用得更早。', '不允许一个碱基重复参加配对。'],
            why: 'A 有二十二个，U 有二十八个。即使每个 A 都配对，也只有二十二对，至少余下六个 U。',
          },
          {
            prompt: '四种碱基合在一起，至少有多少个碱基不能参加题设的配对？',
            answer: 18,
            unit: '个',
            feedback: '不要只计多出的 U。还需比较 G 和 C 的个数。',
            hints: ['只按个数比较，G 与 C 最多能配成多少对？', '把两种配对各自多出的碱基个数相加。'],
            why: String.raw`至少剩 $28-22=6$ 个 U 和 $31-19=12$ 个 G，共 $18$ 个。实际配对还受结构限制，不能据此断定恰有 $18$ 个未配对。`,
          },
        ],
      },
    }
  }

  // C20-1. In the diene case, the same labels track carbons 1–4
  // through the selected addition pattern. End groups are neglected.
  {
    function rollers(y, message) {
      return (
        shelf(12, y - 4, 348, 9, 'slate') +
        rep(2, (j) => {
          const x = j ? 323 : 37
          return panel(x - 20, y - 19, 40, 39, 'slate') + wheel(x, y, 16, 'ochre') + hardware(x, y)
        }) +
        badge(180, y + 5, message, 201, edge, ice)
      )
    }
    function coating(y, mode = 'intact', mark = false) {
      const monomer = mode === 'monomer',
        acid = mode === 'acid'
      return (
        (!monomer
          ? repeatBrackets(50, 309, y - 28, y + 74) + bond(32, y, 92, y) + bond(211, y, 327, y)
          : '') +
        t(114, y + 5, monomer ? 'H₂C' : 'CH₂', ink, 17) +
        bond(134, y, 181, y, monomer ? 2 : 1, mark ? teal : ink, 5, 2.4) +
        t(197, y + 5, 'CH', ink, 17) +
        bond(192, y + 11, 192, y + 39) +
        species(192, y + 50, 'C', ink, 16) +
        bond(182, y + 50, 145, y + 50, 2, ink, 4.7) +
        species(134, y + 50, 'O', ink, 16) +
        bond(202, y + 50, 223, y + 50, 1, mark ? brick : ink) +
        t(228, y + 55, acid ? 'OH' : 'OCH₂CH₃', mark ? blue : ink, 16, 'start')
      )
    }
    function inspect(_, done) {
      return plate(
        '原料留下的一段聚合物结构，重复单元为 CH₂ 和带 COOCH₂CH₃ 侧基的 CH。' +
          (done ? '主链各原子都是碳。' : ''),
        rollers(36, '线缆护套　试样甲') +
          coating(110, 'intact', done) +
          (done ? dash(213, 146, 213, 176, brick, 1.8) : '') +
          t(180, 220, done ? '水解发生在侧基，碳碳主链仍相连' : '从左侧伸出的键追踪到右侧伸出的键', pine, 14),
        238
      )
    }
    function repeatRecord([sub, pattern, count]) {
      const amount = (count + 1) * 5
      const M = 54 + 14 * sub
      return {
        sub,
        pattern,
        amount,
        M,
        backbone: pattern ? 4 : 2,
        form: 'C' + chemIndex(4 + sub) + 'H' + chemIndex(6 + 2 * sub),
        cg: M * amount,
        gain: amount * 2,
      }
    }
    function four(y, sub, monomer, numbered = false, pattern = 0) {
      const x = [62, 139, 216, 294]
      return (
        rep(4, (j) => {
          const u = x[j],
            meth = (j === 1 && sub > 0) || (j === 2 && sub === 2)
          const group = !j && monomer ? 'H₂C' : j === 0 || j === 3 ? 'CH₂' : meth ? 'C' : 'CH'
          const double = monomer ? j !== 1 : j === 1,
            active = j === 0 || j === (pattern ? 3 : 1)
          return (
            t(u, y + 5, group, ink, 16) +
            (j < 3
              ? bond(
                  u + (meth ? 10 : 17),
                  y,
                  x[j + 1] - (j < sub ? 11 : 17),
                  y,
                  double ? 2 : 1,
                  double ? blue : ink,
                  5,
                  2.1
                )
              : '') +
            (meth ? bond(u, y + 10, u, y + 26) + t(u - 5, y + 41, 'CH₃', ink, 15, 'start') : '') +
            (numbered
              ? panel(u - 11, y - 43, 22, 22, active ? 'jade' : 'slate') + label(u, y - 27, j + 1, ink, 14)
              : '')
          )
        }) +
        (monomer ? '' : bond(14, y, 44, y) + bond(312, y, 346, y) + repeatBrackets(29, 329, y - 27, y + 55))
      )
    }
    function short(y, sub) {
      const branch = sub === 2 ? 'C(CH₃)=CH₂' : 'CH=CH₂'
      return (
        repeatBrackets(45, 306, y - 45, y + 56) +
        bond(26, y, 85, y) +
        species(104, y, 'CH₂', ink, 16) +
        bond(123, y, 178, y) +
        species(192, y, sub ? 'C' : 'CH', ink, 16) +
        bond(209, y, 325, y) +
        (sub ? bond(192, y - 11, 192, y - 23) + t(187, y - 27, 'CH₃', ink, 15, 'start') : '') +
        bond(sub ? 192 : 187, y + 11, sub ? 192 : 187, y + 28) +
        t(sub ? 187 : 182, y + 43, branch, blue, 16, 'start')
      )
    }
    function press(v, done) {
      const { sub, pattern, amount, form } = repeatRecord(v)
      return plate(
        '单体分子式 ' +
          form +
          '。绿色标号表示接到链上相邻单元的碳，按 ' +
          (pattern ? '1,4' : '1,2') +
          ' 加聚画出所选链节。试片含 ' +
          (amount / 100).toFixed(2) +
          ' 摩尔链节。',
        four(54, sub, true, true, pattern) +
          rollers(115, '绿色编号标出两处连接位置') +
          (pattern ? four(177, sub, false) : short(185, sub)) +
          rep(4, (k) => panel(26 + k * 25, 254, 21, 17, k < v[2] + 1 ? 'jade' : 'slate')) +
          t(143, 268, '链节 ' + (amount / 100).toFixed(2) + ' mol', ink, 14, 'start') +
          lamp(316, 262, done),
        283
      )
    }
    function compare(i, done) {
      return plate(
        '1,3-丁二烯的两种链节。模型一的支链部分为 CH=CH₂，模型二四个碳连续相接。' +
          (done ? '两种链节均含一个双键。' : ''),
        badge(32, 62, 'Ⅰ', 32) +
          g(26, 0, short(72, 0), 0, 0.96) +
          dash(15, 133, 345, 133, line, 1.5) +
          badge(32, 175, 'Ⅱ', 32) +
          g(38, 17, four(175, 0, false), 0, 0.9) +
          t(
            180,
            250,
            done
              ? i
                ? 'Ⅰ、Ⅱ 主链分别含 2、4 个碳'
                : '两种链节均可加成一分子氢气'
              : i
                ? '只比较方括号左右两端之间直接相连的碳'
                : '两批样品中，链节的物质的量相等',
            pine,
            14
          ),
        267
      )
    }
    function undo(i, done) {
      const monomer = i === 2 && done
      return plate(
        '按四个主链碳依次编号。第 2 个碳连一个甲基。' + (monomer ? '复原的单体两端各有一个双键。' : ''),
        badge(180, 24, monomer ? '复原的单体' : '只考虑 1,4-加聚', 195) +
          rep(4, (k) => t([62, 139, 216, 294][k], 58, k + 1, edge, 14)) +
          four(102, 1, monomer) +
          (done && i === 0 ? l(35, 111, 46, 93, brick, 2.2) + l(315, 111, 325, 93, brick, 2.2) : '') +
          (done && i === 1
            ? r(153, 102, 48, 7, paper) +
              dash(153, 105, 200, 105, brick, 1.65, '4 3') +
              l(169, 113, 179, 102, brick, 2)
            : '') +
          t(
            180,
            191,
            done
              ? ['两端的单键把本链节接入主链', '先把中间的碳碳双键还原为单键', 'CH₂=C(CH₃)—CH=CH₂'][i]
              : [
                  '从两侧进入下一链节的是哪两个碳？',
                  '中间两个碳在恢复两端双键时会怎样？',
                  '侧基在复原前后仍连接同一个碳',
                ][i],
            ink,
            15
          ) +
          t(
            180,
            221,
            done
              ? [
                  '逆推时先去掉两根伸向相邻单元的键',
                  '虚线标出逆推时要去掉的一份成键',
                  '共 5 个碳，8 个氢，原有两个双键',
                ][i]
              : '反推时只改变成键，不增减任何原子',
            pine,
            14
          ),
        238
      )
    }
    function hydrolysis(i, done) {
      if (i === 2)
        return plate(
          '干聚合物原质量 25.0 克，链节摩尔质量由每摩尔 100 克变为每摩尔 72 克。' +
            (done ? '酸化后干重为 18.0 克。' : ''),
          rep(2, (k) => {
            const x = 92 + 176 * k
            return (
              screen(x - 69, 25, 138, 130, k ? 'jade' : 'slate', paper) +
              t(x, 55, k ? '酸化后的链节' : '原有链节', edge, 14) +
              t(x, 82, k ? 'C₃H₄O₂' : 'C₅H₈O₂', ink, 16) +
              t(x, 109, k ? '72 g/mol' : '100 g/mol', ink, 15) +
              t(x, 138, k ? (done ? '18.0 g' : '干重待求') : '25.0 g', k ? teal : ink, 15)
            )
          }) +
            arrow(164, 92, 196, 92, teal, 2) +
            t(180, 195, done ? '链节均为 0.250 mol' : '主链无损失，只改变侧基', edge, 14) +
            t(180, 223, done ? '25.0 ÷ 100 × 72 = 18.0' : '只计干聚合物，不包括分离出的乙醇', pine, 14),
          239
        )
      const mode = i === 0 && done ? 'monomer' : i === 1 && done ? 'acid' : 'intact'
      return plate(
        '题中重复单元有两个主链碳，其中一个与酯基的碳直接相连。' +
          (done ? (i ? '水解酸化后的侧基为羧基。' : '原单体为丙烯酸乙酯。') : ''),
        badge(180, 27, done ? (i ? '水解后充分酸化' : '复原单体') : '试样甲的重复单元', 216) +
          coating(87, mode, done) +
          t(
            180,
            195,
            done
              ? i
                ? '直接连主链的是羧基碳'
                : '组内恢复双键，酯基保持不变'
              : i
                ? '酯基水解后，哪一部分仍连接主链？'
                : '只考虑一种单烯的加聚',
            pine,
            14
          ) +
          t(
            180,
            225,
            done ? (i ? '另一个有机产物为乙醇' : 'CH₂=CHCOOCH₂CH₃') : '方括号外伸的两根键与相邻链节相连',
            edge,
            14
          ),
        242
      )
    }
    islandMissions['C20-1'] = {
      title: '缆套压片间',
      crew: 'belt',
      brief: '复原护套材料的链节，核对样片的加氢增重',
      intro:
        '线缆护套的压片间进了水。库里只剩两块标了甲、乙的试样和几张称量记录，需要给它们找回正确的结构图。',
      observe: {
        title: '先沿着主链走一遍',
        lead: '试样甲的高分子含有酯基。图中方括号左右各有一根键伸出，分别连接前后两个链节。',
        figure: inspect,
        steps: [
          {
            prompt: '若只水解图中的酯基，能否直接把主链切成更短的链？',
            options: ['不能，酯基位于主链的侧面', '能，每个氧原子都在主链上', '能，凡有酯基的聚合物都是聚酯'],
            feedback: [
              '连接前后链节的路径只经过碳。',
              '氧原子不在从左穿到右的连接路径上。',
              '判断聚酯要看酯键是否连接在主链中。',
            ],
            hints: [
              '从左侧伸出的键出发，找到连接右侧的最短路径。',
              '看断开酯基中的碳氧单键会不会经过这条路径。',
            ],
            why: '试样甲的主链由碳碳单键连接，酯基是侧基的一部分。水解改变的是侧基，碳碳主链保留。',
          },
        ],
      },
      operate: {
        title: '选择连接位置，复原试样乙',
        lead: '以 1,3-丁二烯及其甲基取代物为模型。上图按主链方向编号，下图随连接位置改变。每个链节剩下的碳碳双键完全加氢时，各需一个氢分子。忽略端基。',
        mount: harborWorkshop({
          goal: String.raw`试样乙原质量 $10.20\,\mathrm{g}$，完全加氢后增重 $0.30\,\mathrm{g}$，加氢前的双键在主链上。氢气摩尔质量为 $2\,\mathrm{g/mol}$。`,
          controls: [
            { name: '1,3-丁二烯上的甲基取代', labels: ['无', '2-甲基', '2,3-二甲基'] },
            { name: '接入相邻链节的两个碳', labels: ['1 和 2', '1 和 4'] },
            { name: '链节的物质的量（mol）', labels: ['0.05', '0.10', '0.15', '0.20'], start: 1 },
          ],
          picture: press,
          meters: (v) => {
            const { form, M, cg, amount } = repeatRecord(v)
            return [
              ['单体分子式', form],
              ['链节摩尔质量', M + ' g/mol'],
              ['试样原质量', (cg / 100).toFixed(2) + ' g'],
              ['碳碳双键', (amount / 100).toFixed(2) + ' mol'],
            ]
          },
          check: (v) => {
            const { cg, gain, backbone } = repeatRecord(v)
            if (backbone !== 4)
              return '沿方括号两端之间的主链检查，剩下的双键是在这条路径上，还是在下面的侧基中？'
            if (gain !== 30) return '双键位置已经符合。把增重换成氢气的物质的量，再和图上的碳碳双键数对应。'
            return cg === 1020 || '加氢增重已经相符。比较原样质量，保留链节的量，调整甲基取代数。'
          },
          hints: [
            '先保持单体不变，切换两种连接位置，比较双键的位置。',
            '用加氢增重除以氢气摩尔质量，反求链节的物质的量。',
            '原样质量等于链节的摩尔质量乘链节的物质的量。加聚过程不脱去小分子。',
          ],
          pass: String.raw`试样乙由 2-甲基-1,3-丁二烯按 1,4-加聚形成。$0.15\,\mathrm{mol}$ 链节质量 $10.20\,\mathrm{g}$，加氢增重 $0.30\,\mathrm{g}$。`,
          submit: '复核试样乙',
        }),
      },
      discover: {
        title: '相同的加氢量能否确定双键位置',
        lead: '取两份由 1,3-丁二烯形成的聚合物，分别只按图中的一种方式连接。两者链节的物质的量相等。',
        figure: compare,
        steps: [
          {
            prompt: '只测完全加氢的质量增量，能把图中两批样品分开吗？',
            options: [
              '不能，两种链节都保留一个碳碳双键',
              '能，只有主链上的双键可以加氢',
              '能，原来两个双键在加聚后一定都消失',
            ],
            feedback: [
              '增重只反映加氢的总量。',
              '侧基上的碳碳双键也能加氢。',
              '要根据给出的链节核对加聚后剩余的双键。',
            ],
            hints: ['先数模型Ⅰ的一个链节中有几处碳碳双键。', '再数模型Ⅱ的一个链节，比较两者需氢量。'],
            why: '模型Ⅰ把双键留在侧基，模型Ⅱ把双键留在主链。若能完全加氢且没有其他反应，每摩尔链节消耗的氢气相同。',
          },
          {
            prompt: '若只数构成主链的碳，模型Ⅰ、Ⅱ的每个链节分别有多少个？',
            options: ['Ⅰ 有 2 个，Ⅱ 有 4 个', '两种均为 4 个', 'Ⅰ 有 4 个，Ⅱ 有 2 个'],
            feedback: [
              '模型Ⅰ的两个碳位于侧基，模型Ⅱ的四个碳都在主链。',
              '模型Ⅰ中一个乙烯基作为侧基，没有接入主链。',
              '模型Ⅱ的双键位于方括号两端的连接路径上。',
            ],
            hints: ['分子式中的总碳数与主链上的碳数可能不同。', '从前一链节走到后一链节，分别经过几个碳？'],
            why: '模型Ⅰ只有两个主链碳，另两个碳以侧基形式保留。模型Ⅱ按 1,4-加聚，连续四个碳都在主链上。',
          },
        ],
      },
      derive: {
        title: '用碳四价反推原来的两个双键',
        lead: '图示一个 1,4-加聚链节。逆推只是还原原子间的连接次序，不代表实际反应可以直接倒转。',
        figure: undo,
        steps: [
          {
            prompt: '先把一个链节从相邻单元中分开，哪两个碳各少一根单键？',
            options: ['1 和 4', '2 和 3', '1 和 2'],
            feedback: [
              '这两个碳分别与前后相邻单元相连。',
              '中间两个碳之间的双键属于链节内部。',
              '2 号碳没有直接连接相邻单元。',
            ],
            hints: ['找到跨越方括号的两根单键。', '沿两根单键分别向内找到第一个碳。'],
            why: '把链节单独取出时，只去掉两根跨过方括号的键。1、4 号碳各有一个价键需要补足。',
          },
          {
            prompt: '要在首尾分别恢复双键，中间 2、3 号碳之间的键应怎样改变？',
            options: ['由双键变为单键', '仍保持双键', '彻底断开'],
            feedback: [
              '中间两个碳各少用一份成键，才能各自恢复一端双键。',
              '若三处都为双键，2、3 号碳将超出四价。',
              '原来四个碳应仍保持连续相连。',
            ],
            hints: [
              '甲基和氢原子都保留。',
              '把 1、2 号碳之间改为双键后，数一数 2 号碳能否仍与 3 号碳形成双键。',
            ],
            why: '两侧各恢复一个双键时，中间双键的一份成键要相应移走。这样两端和中间的碳都保持四价。',
          },
          {
            prompt: '最终还原出的单体是哪一种？',
            options: [
              String.raw`$\ce{CH2=C(CH3)CH=CH2}$`,
              String.raw`$\ce{CH2=CHCH=CH2}$`,
              String.raw`$\ce{CH3CH(CH3)CH=CH2}$`,
            ],
            feedback: [
              '两个双键和甲基的位置均与原链节相符。',
              '漏掉了 2 号碳上的甲基。',
              '这个分子只含一个双键，氢原子也多出两个。',
            ],
            hints: [
              '先保留甲基，按原来四个主链碳的次序排列。',
              '核对两个双键分别位于 1、2 号碳之间和 3、4 号碳之间。',
            ],
            why: String.raw`原单体为 $\ce{CH2=C(CH3)CH=CH2}$。聚合前后一个单体对应一个链节，碳、氢原子总数不变。`,
          },
        ],
      },
      guide: {
        title: '回到试样甲，核对水解后的干质量',
        lead: String.raw`试样甲为一种单烯的加聚物。$25.0\,\mathrm{g}$ 试样中的酯基全部水解并充分酸化，主链无损失。只计算干聚合物的质量，忽略端基。`,
        figure: hydrolysis,
        steps: [
          {
            prompt: '还原成单体时，哪一种结构保留了侧基的连接方式？',
            options: [
              String.raw`$\ce{CH2=CHCOOCH2CH3}$`,
              String.raw`$\ce{CH2=CHOCOCH2CH3}$`,
              String.raw`$\ce{CH2=CHCH2COOH}$`,
            ],
            feedback: [
              '羰基碳直接连在双键碳上。',
              '该结构是氧直接连在双键碳上，与题图不同。',
              '原侧基是酯基，不能在还原双键时改成羧基。',
            ],
            hints: ['先在两个主链碳之间恢复双键。', '沿侧基顺序确认直接连接主链的是氧还是羰基碳。'],
            why: String.raw`只改变原有两个主链碳之间的键，保留 $\ce{\bond{-}COOCH2CH3}$，得到丙烯酸乙酯。`,
          },
          {
            prompt: '完全水解并酸化后，留在主链上的侧基是什么？',
            options: ['羧基', '羟基', '乙氧基'],
            feedback: [
              '羰基碳仍与主链相连。',
              '若氧直接连着主链，才可能在这类水解后形成羟基。',
              '乙氧基一侧转化为乙醇，未留在主链上。',
            ],
            hints: ['先切开羰基碳和单键氧之间的键。', '羧酸盐充分酸化后恢复成羧基。'],
            why: '酯基中的酰基碳原来就直接连在主链上。水解并酸化后，侧基变为羧基，另生成乙醇。',
          },
          {
            prompt: '原链节与酸化后链节的摩尔质量分别为 100 和 72 克每摩尔。所得干聚合物为多少克？',
            answer: 18,
            unit: 'g',
            decimals: 1,
            feedback: '先按原聚合物质量算链节的物质的量，再换用新链节的摩尔质量。',
            hints: ['侧基水解没有切断主链，链节的个数不变。', '质量之比等于两个链节摩尔质量之比。'],
            why: String.raw`链节的物质的量为 $25.0/100=0.250\,\mathrm{mol}$，酸化后聚合物的质量为 $0.250\times72=18.0\,\mathrm{g}$。`,
          },
        ],
      },
    }
  }

  // C20-2. One letter per monomer residue. A chain alternates A and B.
  // After allocating one pair to each open chain, at most one extra
  // residue of the more numerous kind may fit on each chain.
  {
    function combine([a, b, c]) {
      const acid = 3 + a,
        alcohol = 3 + b,
        n = c + 1
      const pairs = Math.min(acid, alcohol)
      const extra = Math.min(n, Math.abs(acid - alcohol))
      const excess = acid > alcohol ? 'A' : 'B'
      const rows = Array.from({ length: n }, (_, j) => {
        const k = Math.floor(pairs / n) + Number(j < pairs % n)
        const odd = j < extra
        const first = odd ? excess : 'A'
        return Array.from({ length: 2 * k + Number(odd) }, (_, i) =>
          i % 2 ? (first === 'A' ? 'B' : 'A') : first
        )
      })
      const countA = pairs + (excess === 'A' ? extra : 0),
        countB = pairs + (excess === 'B' ? extra : 0)
      const bonds = countA + countB - n,
        left = acid + alcohol - countA - countB
      return {
        acid,
        alcohol,
        rows,
        excess,
        left,
        bonds,
        COOH: 2 * countA - bonds,
        OH: 2 * countB - bonds,
        total: 146 * countA + 90 * countB - 18 * bonds,
      }
    }
    function tileMonomer(x, y, item) {
      return panel(x - 9, y - 10, 18, 21, item === 'A' ? 'ochre' : 'jade') + label(x, y + 5, item, ink, 13)
    }
    function showRow(row, y) {
      const dx = Math.min(36, 220 / (row.length - 1)),
        start = 180 - (dx * (row.length - 1)) / 2
      const end = (x) => (x === 'A' ? 'COOH' : 'OH')
      return (
        bond(start, y, 360 - start, y, 1, ink, 4, 3.2) +
        row.map((v, j) => tileMonomer(start + j * dx, y, v)).join('') +
        t(start - 16, y + 5, end(row[0]), edge, 13, 'end') +
        t(376 - start, y + 5, end(row[row.length - 1]), edge, 13, 'start')
      )
    }
    function rail(v, done) {
      const { acid, alcohol, rows, excess, left, total } = combine(v)
      return plate(
        '酯化模型。A 表示酸提供的部分，B 表示醇提供的部分。' +
          rows.length +
          ' 条链的两端标出剩余基团。另有 ' +
          left +
          ' 个分子未连入链。',
        screen(9, 6, 342, 52, 'slate') +
          tileMonomer(36, 31, 'A') +
          t(54, 36, '二元酸 ' + acid + ' 个', ivory, 15, 'start') +
          tileMonomer(203, 31, 'B') +
          t(221, 36, '二元醇 ' + alcohol + ' 个', ivory, 15, 'start') +
          rep(3, (k) => {
            const y = 81 + k * 53
            return (
              r(20, y - 15, 320, 31, k % 2 ? ice : '#eaf1e8') +
              (k < rows.length
                ? showRow(rows[k], y)
                : dash(67, y, 293, y, '#abc8c1', 1.6, '7 6') + hardware(36, y) + hardware(324, y))
            )
          }) +
          shelf(17, 215, 343, 8, 'slate') +
          (left
            ? t(34, 252, '未接入链的原料', brick, 14, 'start') +
              rep(left, (k) => tileMonomer(176 + k * 30, 247, excess))
            : t(
                180,
                252,
                done ? '链的相对分子质量合计 ' + total : '所有分子均已接入链，两端标出余下的基团',
                pine,
                14
              )),
        269
      )
    }
    function ends(_, done) {
      return plate(
        '两个羟基乙酸分子形成的一条开放短链，左端为羟基，右端为羧基。' +
          (done ? '两端仍有可用于酯化的基团。' : ''),
        badge(180, 25, '原料　HOCH₂COOH', 191) +
          t(180, 62, '两个分子通过一次酯化相连', edge, 14) +
          t(28, 142, 'HO', done ? blue : ink, 16) +
          bond(45, 137, 62, 137) +
          t(81, 142, 'CH₂', ink, 16) +
          bond(98, 137, 118, 137) +
          species(128, 137, 'C', ink, 16) +
          bond(128, 126, 128, 106, 2, ink, 5) +
          species(128, 94, 'O', ink, 16) +
          bond(138, 137, 165, 137, 1, teal, 4, 2.6) +
          species(176, 137, 'O', teal, 16) +
          bond(186, 137, 211, 137) +
          t(230, 142, 'CH₂', ink, 16) +
          bond(248, 137, 277, 137) +
          t(282, 142, 'COOH', done ? brick : ink, 16, 'start') +
          (done
            ? badge(45, 187, '醇羟基', 74, blue, ice) + badge(305, 187, '羧基', 71, brick, warm)
            : t(180, 187, '沿整条链查看没有参与酯化的基团', edge, 14)) +
          t(180, 222, done ? '两端各保留一个可继续反应的基团' : '原料共有两个醇羟基和两个羧基', pine, 14),
        240
      )
    }
    function compare(i, done) {
      const set = combine([1, 1, 0]),
        splitSet = combine([1, 1, 1])
      return plate(
        '每组有四个二元酸和四个二元醇分子。上组生成一条开链，下组生成两条开链。' +
          (done ? (i ? '下组少脱去一个水分子，质量和多十八。' : '两组酯键数为七和六。') : ''),
        badge(180, 26, '每组各有 4 个 A 和 4 个 B', 238) +
          showRow(set.rows[0], 64) +
          t(180, 102, done ? '一条链，7 个酯键' : '一条链', edge, 14) +
          dash(14, 117, 346, 117, line, 1.6) +
          splitSet.rows.map((row, j) => showRow(row, 142 + j * 36)).join('') +
          t(
            180,
            220,
            done
              ? i
                ? '下组少脱 1 个水，质量和多 18'
                : '两条链，3 ＋ 3 = 6 个酯键'
              : i
                ? '少形成一处连接，少脱去什么？'
                : '下组有两条链，端点与上组相比怎样变化？',
            pine,
            14
          ),
        237
      )
    }
    function amide(i, done) {
      if (i === 2)
        return plate(
          '八个相同的双官能团单体形成一条开放链。每个单体的相对分子质量为 131，水为 18。' +
            (done ? '需扣除七个水分子对应的部分。' : ''),
          badge(180, 26, '每个单体的相对分子质量为 131', 276) +
            bond(40, 80, 320, 80, 1, ink, 4, 3) +
            rep(8, (j) => ball(40 + j * 40, 80, 11, 'slate')) +
            (done ? rep(7, (j) => droplet(60 + j * 40, 118, 'water', 1.25)) : '') +
            t(180, 156, done ? '8 个单体之间有 7 个连接处' : '每形成一个酰胺键就脱去一个水分子', edge, 14) +
            t(180, 204, done ? '8 × 131 − 7 × 18 = 922' : '两个端点保持开放', pine, 16),
          224
        )
      return plate(
        '主链的重复片段中，每个羰基碳与相邻的氮相连。' +
          (i && done ? '补回氢和羟基后，得到六个碳的氨基酸。' : ''),
        badge(180, 26, i && done ? '水解后按中性结构表示' : '主链上相邻的两个片段', 229) +
          (i && done
            ? t(55, 112, 'H₂N', blue, 17) +
              bond(76, 107, 121, 107) +
              t(156, 112, '(CH₂)₅', ink, 17) +
              bond(190, 107, 222, 107) +
              species(234, 107, 'C', ink, 16) +
              bond(234, 96, 234, 76, 2, ink, 5) +
              species(234, 64, 'O', ink, 16) +
              bond(244, 107, 272, 107) +
              t(279, 112, 'OH', teal, 16, 'start')
            : rep(2, (k) => {
                const x = 31 + 157 * k
                return (
                  bond(x - 23, 109, x - 14, 109) +
                  t(x, 114, 'NH', k && done ? blue : ink, 15) +
                  bond(x + 17, 109, x + 30, 109) +
                  t(x + 60, 114, '(CH₂)₅', ink, 15) +
                  bond(x + 88, 109, x + 104, 109) +
                  species(x + 114, 109, 'C', !k && done ? teal : ink, 16) +
                  bond(x + 114, 98, x + 114, 78, 2, ink, 5) +
                  species(x + 114, 66, 'O', ink, 16) +
                  (k ? bond(x + 124, 109, 346, 109) : bond(x + 124, 109, x + 134, 109, 1, done ? teal : ink))
                )
              }) + (i || done ? dash(165, 85, 165, 130, brick, 1.8) : '')) +
          t(
            180,
            164,
            done
              ? i
                ? '羧基碳也计入单体碳数'
                : '两部分通过酰胺键相连'
              : i
                ? '沿每个这样的连接处水解，补回氢和羟基'
                : '先找与羰基碳直接相连的杂原子',
            edge,
            14
          ) +
          t(
            180,
            209,
            done ? (i ? 'H₂N(CH₂)₅COOH' : '羰基碳直接连着氮') : '只追踪图中主链的连接方式',
            pine,
            15
          ),
        227
      )
    }
    // Nominal readings from a controlled comparison, not predictions of
    // a universal stress-strain law. Both scales use 21 pixels per mm.
    function slip(i, done) {
      if (i === 2)
        return plate(
          '左为能相对移动的链，右为有共价交联的网络。图示连接情况，不代表实际分子大小。',
          rep(2, (k) => {
            const x = 27 + k * 172
            return (
              badge(x + 68, 25, k ? '密集交联' : '线型链', 126) +
              (k
                ? rep(2, (j) =>
                    rep(2, (q) => {
                      const u = x + (1 + j * 2 + q) * 29
                      return bond(u, 69 + 52 * q, u, 121 + 52 * q, 1, brick, 4, 3)
                    })
                  )
                : '') +
              rep(3, (j) => {
                const y = 69 + 52 * j
                return (
                  bond(x, y, x + 145, y, 1, ink, 4, 2.8) +
                  rep(6, (q) => ball(x + q * 29, y, 7, k ? 'jade' : 'slate'))
                )
              })
            )
          }) +
            split(185, 43, 153) +
            t(
              180,
              220,
              done ? '交联限制滑动，继续加热仍可能分解' : '红色实线表示不同链之间的共价连接',
              pine,
              14
            ),
          238
        )
      const pairs = i
        ? [
            [10, 4],
            [5, 4],
          ]
        : [[10, 4]]
      return plate(
        '标尺单位为毫米。初始两层标记对齐在 2 毫米处。' +
          (i ? '甲最终读数 10 和 4，乙为 5 和 4。' : '甲最终读数 10 和 4。'),
        badge(180, 24, '初始两层标记均在 2 mm 处', 241) +
          rep(13, (k) => {
            const x = 71 + k * 21
            return l(x, 58, x, k % 2 ? 64 : 68, edge, 1.6) + (k % 2 ? '' : t(x, 51, k, edge, 13))
          }) +
          l(71, 58, 323, 58, edge, 1.8) +
          t(34, 53, 'mm', edge, 14) +
          pairs
            .map((pos, k) => {
              const y = i ? 91 + 77 * k : 112
              return (
                badge(31, y + 20, k ? '乙' : '甲', 35) +
                rep(2, (j) => {
                  const x = 71 + 21 * pos[j],
                    v = y + j * 29
                  return (
                    panel(71, v - 7, 252, 15, j ? 'slate' : 'jade') +
                    hardware(76, v) +
                    hardware(317, v) +
                    panel(x - 5, v - 11, 10, 23, 'ochre') +
                    chip(x + 7, v - 9, 23, 18, night) +
                    t(x + 18, v + 5, pos[j], ivory, 13)
                  )
                }) +
                dash(113, y - 15, 113, y + 44, brick, 1.75, '3 3')
              )
            })
            .join('') +
          t(
            180,
            236,
            done
              ? i
                ? '甲相对滑移 6 mm，乙相对滑移 1 mm'
                : '相对滑移为 10 − 4 = 6 mm'
              : '红虚线为初始位置，黄块为末位置',
            pine,
            14
          ),
        253
      )
    }
    islandMissions['C20-2'] = {
      title: '织网工坊',
      crew: 'belt',
      brief: '按端基和失水量拼回聚酯链，比较材料的滑移',
      intro:
        '工坊要重做一批护网。配料卡上的数量模糊了，检验员留下了链端记录和两块材料在同一载荷下的位移读数。',
      observe: {
        title: '连接后还留下了哪些基团',
        lead: '图示两个羟基乙酸分子通过羟基与羧基酯化，形成一条开放短链。只考虑每次酯化脱去一个水分子。',
        figure: ends,
        steps: [
          {
            prompt: '这条短链若继续按同一反应连接，原先两端还保留什么基团？',
            options: ['一个醇羟基和一个羧基', '两个羧基', '两个醇羟基'],
            feedback: [
              '两端各保留一个不同种类的基团。',
              '一次酯化会用去一个羧基。',
              '一次酯化也会用去一个醇羟基。',
            ],
            hints: [
              '沿主链由左到右读，先找中间新形成的酯基。',
              '每形成一个酯基，原有的一个醇羟基和一个羧基参加反应。',
            ],
            why: '两个原料共含两个醇羟基和两个羧基。一次酯化各消耗一个，余下的醇羟基和羧基分别位于两端。',
          },
        ],
      },
      operate: {
        title: '分配两种单体，配成指定的聚酯链',
        lead: '二元酸 A 和二元醇 B 的相对分子质量为 146 和 90。每形成一个酯键脱去一个水分子，水为 18。方块表示单体接入链后留下的部分。只允许交替连接成开链。',
        mount: harborWorkshop({
          goal: '原料全部入链，脱去 7 个水分子。链端还保留 3 个醇羟基，所有链的相对分子质量之和为 908。',
          controls: [
            { name: '二元酸 A 的分子数', labels: ['3', '4', '5', '6'] },
            { name: '二元醇 B 的分子数', labels: ['3', '4', '5', '6'] },
            { name: '生成的开链条数', labels: ['1', '2', '3'] },
          ],
          picture: rail,
          meters: (v) => {
            const { bonds, left, COOH, OH } = combine(v)
            return [
              ['形成的酯键', bonds + ' 个'],
              ['未入链单体', left + ' 个'],
              ['链端羧基', COOH + ' 个'],
              ['链端醇羟基', OH + ' 个'],
            ]
          },
          check: (v) => {
            const { bonds, left, OH, total } = combine(v)
            if (left) return '有分子未能入链。酸与醇交替连接时，一条链中一种单体至多比另一种多一个。'
            if (bonds !== 7)
              return '先核对形成的酯键总数。每多接入一个单体或把两条链连在一起，都会多形成一根酯键。'
            if (OH !== 3) return '失水量相符。每个二元醇先提供两个醇羟基，再扣除已用于形成酯键的部分。'
            return total === 908 || '脱水和醇羟基都已符合，再用原料的相对分子质量之和扣去失水对应的部分。'
          },
          hints: [
            '固定两种单体的数目，试着多分出一条链，观察酯键数和两个端基数。',
            '醇羟基总数等于形成酯键的数目加上剩余醇羟基数，可以先反求 B 的分子数。',
            '相对分子质量之和按各原料的合计值减去失水数与 18 的乘积计算。',
          ],
          pass: String.raw`4 个 A 与 5 个 B 分成两条开链，形成 7 个酯键。剩余 $10-7=3$ 个醇羟基。质量和为 $4\times146+5\times90-7\times18=908$。`,
          submit: '核对配料卡',
        }),
      },
      discover: {
        title: '同样多的原料，产物质量和一样吗',
        lead: '两组各用四个二元酸和四个二元醇，全部接入无环直链。只改变最终形成的链条数，图中 A、B 表示两类单体接入链后的部分。',
        figure: compare,
        steps: [
          {
            prompt: '下组形成两条链，与上组相比，形成的酯键数怎样变化？',
            options: ['少一个', '一样多', '多一个'],
            feedback: [
              '两条开链之间缺少把它们连成一条的那一根键。',
              '分子总数相同，链条数却不同。',
              '链条数增加时，自由端点更多。',
            ],
            hints: ['先按图逐条数相邻 A、B 之间的连接处。', '把两条开链合成一条，需要补几根连接？'],
            why: '八个单体连成一条链，有七个酯键。分成两条四单元的链，每条三个酯键，共六个。',
          },
          {
            prompt: '与上组相比，下组两条链合计的相对分子质量怎样变化？',
            options: ['增加 18', '减少 18', '保持相同'],
            feedback: [
              '下组少脱去一个水分子。',
              '上组连接更多，脱水更多。',
              '只比较链本身，水不计入链的质量。',
            ],
            hints: ['两组起始原料完全相同。', '少形成一个酯键，就少扣除一个水分子对应的相对分子质量。'],
            why: '下组少脱去一分子水，保留的两个端基比一根酯键多出一个水分子的组成，因此链的相对分子质量之和多十八。',
          },
        ],
      },
      derive: {
        title: '转到含氮主链，检查端基修正',
        lead: '另一种无环聚合物由一种氨基酸缩聚得到。图中各键只表示连接关系，水解所得单体按中性结构表示。',
        figure: amide,
        steps: [
          {
            prompt: '主链中相邻两个片段由哪种键连接？',
            options: ['酰胺键', '酯键', '碳碳双键'],
            feedback: [
              '羰基碳和氮直接相连。',
              '酯键中羰基碳应与一个单键氧相连。',
              '五个亚甲基之间没有碳碳双键。',
            ],
            hints: ['先找碳氧双键。', '羰基碳经单键直接连接的是氮还是氧？'],
            why: String.raw`相邻片段之间出现 $\ce{\bond{-}CO\bond{-}NH\bond{-}}$，即酰胺键。`,
          },
          {
            prompt: '该结构全部水解后，每个单体共有多少个碳？',
            answer: 6,
            unit: '个',
            feedback: '括号外的羰基碳也属于同一个单体。',
            hints: ['先找连续五个亚甲基。', '在羰基碳一侧补羟基，给氮补氢，原有碳原子都留下。'],
            why: String.raw`单体为 $\ce{H2N(CH2)5COOH}$，五个亚甲基和一个羧基共六个碳。`,
          },
          {
            prompt: '每个单体相对分子质量为 131。八个单体缩聚成一条开链，所得链的相对分子质量是多少？',
            answer: 922,
            unit: '',
            feedback: '精确计算要顾及两端，不能把八个单体各扣去一个水。',
            hints: ['八个单体接成一条开放链，先数相邻连接。', '原料合计值中，每形成一根酰胺键就扣去 18。'],
            why: String.raw`八个单体之间形成七个酰胺键，$8\times131-7\times18=922$。直接用八倍链节的式量会少算两端合计的一份水。`,
          },
        ],
      },
      guide: {
        title: '从标记位置读出链间滑移',
        lead: '两块同类高分子试片只有交联程度不同。在相同温度、载荷和时间下观察两层标记，取沿同一标尺的相对位移大小作为滑移量。',
        figure: slip,
        steps: [
          {
            prompt: '甲片的两个标记最初都在 2 毫米处。图示末态两层相对滑移多少毫米？',
            answer: 6,
            unit: 'mm',
            feedback: '两层标记都移动了。要比较两层之间的位移差，不能只读上层的位移。',
            hints: ['初始两层标记的间距为零。', '末态分别读出两处黄色标记的位置，两数相减。'],
            why: String.raw`上层移动 $10-2=8\,\mathrm{mm}$，下层移动 $4-2=2\,\mathrm{mm}$，相对滑移为 $6\,\mathrm{mm}$。`,
          },
          {
            prompt: '按给定条件，哪块材料更符合共价交联较密集的特征？',
            options: ['乙，层间相对滑移小', '甲，上层移动更多', '无法比较，因为两块下层的读数相同'],
            feedback: [
              '乙在相同载荷下两层几乎同步移动。',
              '交联会限制链间的相对移动。',
              '还需要比较各自上、下两层的位移差。',
            ],
            hints: ['读出乙片两层末态的标记位置。', '密集的共价连接会使各条链相对移动更困难。'],
            why: '乙的层间相对滑移只有一毫米，比甲小。其他条件一致，较密的交联更符合这种现象。',
          },
          {
            prompt: '若密集交联的材料受热后不再像原来那样熔融流动，还能推出什么？',
            options: [
              '链间滑移受到限制，不能断言高温下永不分解',
              '交联已把全部主链切回单体',
              '交联使所有化学键都不能断裂',
            ],
            feedback: [
              '分子链之间的共价连接会限制相对移动。',
              '交联是在链间增加连接，不能据此推断已解聚。',
              '足够高的温度下材料仍可能分解。',
            ],
            hints: ['分开考察链之间的移动和化学键断裂。', '看网状结构能否像独立线型分子那样彼此滑过。'],
            why: '交联形成网络后，链与链之间不能自由滑动。熔融流动受到限制是一种物理表现，不能据此推出材料不会发生热分解。',
          },
        ],
      },
    }
  }

  // C21-1. Dry weights in the loading bay are accounted for in
  // hundredths of a gram. Each batch is washed separately, then combined.
  {
    const grams = (n) => (n / 100).toFixed(2) + ' g'
    // Small white cubic crystals. The tiles are a symbol for the solid,
    // never a quantitative count of ions or formula units.
    function salt(x, y, n = 5, k = 1) {
      const pieces = [
        [0, 0],
        [-11, 0],
        [11, 0],
        [-5, -10],
        [5, -10],
        [-19, -6],
        [20, -6],
        [0, -20],
      ]
      return g(
        x,
        y,
        rep(n, (j) => {
          const [u, v] = pieces[j]
          return tile(
            u - 6,
            v - 13,
            ['..AAAAA', '..BWWWA', '.BWWWWA', 'ACCCCAA', 'AWWSASA', 'AWSCSAA', 'AAAAAA.'],
            { A: '#427080', B: '#9fc7cf', W: white, C: '#d8eef0', S: '#b1d6d9' },
            1.65
          )
        }),
        0,
        k
      )
    }
    function tray(x, y, n, on, hue = 'slate') {
      return (
        salt(x, y - 4, n) +
        crisp(
          f('M' + (x - 40) + ' ' + (y - 6) + 'h80v7h-5v5h-70v-5h-5Z', ink) +
            r(x - 37, y - 4, 74, 4, light) +
            r(x - 33, y, 66, 3, gray)
        ) +
        panel(x - 39, y + 6, 78, 20, hue) +
        hardware(x - 29, y + 15) +
        lamp(x + 27, y + 16, on)
      )
    }
    function audit(_, done) {
      return plate(
        '同一批晶体洗前含氯化钠 16.50 克、杂质 0.75 克，洗后含氯化钠 16.00 克、杂质 0.25 克，均按干重计。' +
          (done ? '氯化钠少了 0.50 克，质量分数上升。' : ''),
        port(84, true) +
          rep(2, (j) => {
            const x = j ? 258 : 100
            return (
              tray(x, 56, 6, true, j ? 'jade' : 'slate') +
              badge(x, 119, j ? '洗后干重' : '洗前干重', 119, j ? pine : blue, j ? fog : ice) +
              t(x, 153, 'NaCl　' + (j ? '16.00' : '16.50') + ' g', ink, 15) +
              t(x, 183, '杂质　' + (j ? '0.25' : '0.75') + ' g', edge, 15)
            )
          }) +
          arrow(151, 57, 206, 57, teal, 2.3) +
          droplet(178, 34, 'water', 1.25) +
          t(180, 228, done ? 'NaCl 和杂质都减少 0.50 g' : '均来自同一批原盐，洗液不再回收', pine, 14),
        248
      )
    }
    const crops = [
      [1200, 20],
      [500, 60],
      [200, 120],
    ]
    function cargo([b, c, k]) {
      const use = [1, b, c]
      let salt = 0,
        imp = 0,
        loss = 0
      for (let j = 0; j < 3; j++)
        if (use[j]) {
          const [a, d] = crops[j]
          loss += 25 * k
          salt += a - 25 * k
          imp += d / 2 ** k
        }
      return { use, k, salt, imp, loss, net: salt + imp }
    }
    function load(v, done) {
      const { use, k, salt: product, loss, imp } = cargo(v)
      const group = use
        .map((u, j) => (u ? '甲乙丙'[j] : ''))
        .filter(Boolean)
        .join('、')
      return plate(
        '盐场三盘晶体，图列初始质量。本次选取' +
          group +
          '，各洗涤 ' +
          k +
          ' 次。干燥产品中氯化钠 ' +
          grams(product) +
          '、杂质 ' +
          grams(imp) +
          '。',
        rep(3, (j) => {
          const x = 62 + j * 118,
            a = use[j],
            [s, d] = crops[j],
            e = a ? teal : gray
          return (
            badge(x, 24, '甲乙丙'[j] + (a ? '　收取' : '　暂存'), 101, a ? pine : edge, a ? fog : ice) +
            tray(x, 86, [8, 5, 2][j], a, a ? 'jade' : 'slate') +
            (a ? rep(k, (m) => droplet(x - 43 + 86 * m, 57, 'water', 1.15)) : '') +
            t(x, 141, 'NaCl ' + grams(s), ink, 14) +
            t(x, 166, '杂质 ' + grams(d), edge, 14) +
            (a
              ? arrow(x, 174, x, 197, e, 2.2)
              : dash(x, 174, x, 191, e, 1.6, '3 4') + l(x - 8, 194, x + 8, 194, e, 2))
          )
        }) +
          screen(11, 199, 338, 55, 'slate') +
          t(30, 232, '洗掉的 NaCl', ivory, 14, 'start') +
          t(180, 232, grams(loss), ivory, 16) +
          rep(2, (j) => panel(246 + 25 * j, 217, 17, 18, k > j ? 'azure' : 'slate')) +
          lamp(319, 226, done) +
          t(180, 280, k ? '盘上为洗前质量，每盘各洗 ' + k + ' 次' : '盘上为初始质量，本次不洗涤', pine, 14),
        296
      )
    }
    function samples(i, done) {
      return plate(
        '选甲乙两盘。洗一次产品含氯化钠 16.50 克、杂质 0.40 克，洗两次含氯化钠 16.00 克、杂质 0.20 克。原盐中氯化钠 20.00 克。' +
          (done ? (i ? '洗两次的回收率为 80%。' : '洗一次时氯化钠质量分数约为 97.63%。') : ''),
        badge(180, 26, '同取甲、乙两盘，按干重比较', 248) +
          rep(2, (j) => {
            const y = 75 + 62 * j
            return (
              t(21, y + 5, j ? '各洗两次' : '各洗一次', ink, 14, 'start') +
              panel(101, y - 13, (j ? 16 : 16.5) * 9, 27, 'jade') +
              label(174, y + 5, j ? '16.00 g' : '16.50 g', ink, 14) +
              r(101 + (j ? 16 : 16.5) * 9, y - 13, (j ? 0.2 : 0.4) * 9, 27, '#b6701e') +
              t(266, y + 5, j ? '0.20 g' : '0.40 g', ink, 14, 'start')
            )
          }) +
          t(180, 189, '绿色段表示 NaCl，右端金色段表示杂质', edge, 14) +
          t(
            180,
            226,
            done
              ? i
                ? '16.00 ÷ 20.00 = 80.0%'
                : '16.50 ÷ (16.50 ＋ 0.40) ≈ 97.63%'
              : i
                ? '这批原盐最初含 NaCl 20.00 g'
                : '洗一次后这两种固体构成全部产品',
            pine,
            14
          ),
        245
      )
    }
    function ledger(i, done) {
      const reveal = (j) => j < i || (j === i && done)
      return plate(
        '原料 24 克，氯化钾纯度 75%。成品 20 克，纯度 93%，其中有另行带入的氯化钾 2.40 克。' +
          (reveal(2) ? '成品中来自原料的氯化钾为 16.20 克。' : ''),
        rep(2, (j) => {
          const y = 52 + 72 * j,
            L = j ? 200 : 240,
            col = j ? 'azure' : 'slate'
          const K = j ? 186 : 180
          return (
            t(17, y - 9, j ? '成品' : '原料', ink, 14, 'start') +
            t(17, y + 14, j ? '20 g' : '24 g', edge, 14, 'start') +
            panel(80, y - 16, L, 32, 'sand') +
            panel(80, y - 16, K, 32, col) +
            (j && reveal(2) ? panel(80 + 162, y - 16, 24, 32, 'ochre') : '') +
            label(
              160,
              y + 5,
              reveal(j)
                ? j
                  ? reveal(2)
                    ? '原有 16.20 g'
                    : '18.60 g KCl'
                  : '18.00 g KCl'
                : j
                  ? '93% KCl'
                  : '75% KCl',
              ink,
              14
            )
          )
        }) +
          (reveal(2) ? arrow(253, 168, 253, 144, brick, 2.1) : '') +
          t(180, 187, '成品中另有 2.40 g KCl 来自外加原料', brick, 14) +
          t(
            180,
            226,
            done
              ? [
                  '原料 KCl 质量作为分母',
                  '成品中的 KCl 有两个来源',
                  '原有 KCl 留下 18.60 − 2.40 = 16.20 g',
                  '原有 KCl 回收率为 90%',
                ][i]
              : [
                  '原料中的杂质要不要计入分母？',
                  '成品中的棕色段表示杂质',
                  '先按来源分开两种 KCl',
                  '只追踪原料中的 KCl',
                ][i],
            pine,
            14
          ),
        248
      )
    }
    function assay(i, done) {
      const n = i > 0 || done
      return plate(
        '25.00 克干盐配成均匀溶液后等分为五份。抽取一份，其中硫酸根全部转化为 2.33 克硫酸钡。其余四份用于提纯。' +
          (i > 1 || (i === 1 && done) ? '一份含硫酸钾 1.74 克。' : ''),
        badge(180, 25, '原样 25.00 g，只有 KCl 和 K₂SO₄', 279) +
          rep(5, (j) => {
            const x = 42 + j * 69
            return tube(x, 120, 'water', 64, 32, 0.69) + t(x, 145, j ? '保留' : '检验', j ? pine : brick, 14)
          }) +
          arrow(42, 152, 42, 172, brick, 2) +
          (i <= 1
            ? crisp(
                f('M18 204h5v-5h7v-5h8v-3h9v3h8v4h7v6h5v6H18Z', '#7e989c') +
                  f('M21 204h5v-4h7v-4h8v-2h5v3h7v4h6v3h6v4H21Z', white) +
                  r(13, 206, 58, 4, ink) +
                  r(24, 210, 36, 4, gray) +
                  panel(14, 214, 56, 12, 'slate')
              ) +
              t(202, 189, '干燥的 BaSO₄　2.33 g', ink, 15) +
              t(202, 220, n ? '一份含硫酸根 0.0100 mol' : 'BaSO₄　233 g/mol', edge, 14)
            : t(43, 191, '不回用', brick, 14) +
              t(104, 189, '每份原盐 5.00 g', ink, 14, 'start') +
              t(104, 220, '其中 K₂SO₄ 为 1.74 g', edge, 14, 'start')) +
          t(
            180,
            261,
            done
              ? [
                  '硫酸根和硫酸钡之比为 1 ∶ 1',
                  'K₂SO₄ 的物质的量也为 0.0100 mol',
                  '其余四份有 KCl 13.04 g',
                  '沉淀偏重会使推算的 KCl 偏少',
                ][i]
              : [
                  '只分析最左一份的沉淀',
                  '一份中 K₂SO₄ 的质量待求',
                  '只有右侧四份进入提纯工序',
                  '若沉淀夹带可溶性杂质，该怎样判断？',
                ][i],
            pine,
            14
          ),
        279
      )
    }
    islandMissions['C21-1'] = {
      title: '白礁盐场',
      crew: 'pilot',
      brief: '分批收取晶体，同时守住纯度与回收率',
      intro:
        '盐场送来三盘先后析出的晶体。多收一盘能留下更多盐，也可能带回更多杂质。请给这批货定一份洗涤和收取方案。',
      observe: {
        title: '冲洗后的盐少了',
        lead: '同一盘晶体在洗前和洗后都按干重分析，洗液另存。这里的纯度指产品中氯化钠的质量分数。',
        figure: audit,
        steps: [
          {
            prompt: '与洗前相比，这盘晶体的纯度和保留的氯化钠质量怎样变化？',
            options: ['纯度升高，氯化钠质量减小', '二者都升高', '两种成分减少的质量相同，纯度不变'],
            feedback: [
              '两种成分虽各少了半克，杂质按比例减少得更多。',
              '氯化钠也有一部分进入洗液。',
              '判断比例要比较每种成分损失的份额。',
            ],
            hints: ['先比较洗前和洗后氯化钠的质量。', '再看同样少半克，各占两种成分原来质量的多少。'],
            why: String.raw`氯化钠由 $16.50$ 克降到 $16.00$ 克。杂质却失去了原来的三分之二，在晶体中的占比减小，氯化钠的质量分数随之升高。`,
          },
        ],
      },
      operate: {
        title: '三盘晶体，只发一批货',
        lead: String.raw`原料含 $\ce{NaCl}$ 共 $20.00\,\mathrm{g}$。甲盘必收。根据试洗记录，本批每盘每洗一次都损失 $0.25\,\mathrm{g}$ 氯化钠，杂质只剩洗前的一半。各盘分别洗涤再合并，洗液和未选晶体均不回收。`,
        mount: harborWorkshop({
          goal: String.raw`干产品中氯化钠质量分数至少 $97.5\%$，且能收回原料中至少 $82\%$ 的氯化钠。`,
          controls: [
            { name: '乙盘', labels: ['暂存', '收取'] },
            { name: '丙盘', labels: ['暂存', '收取'] },
            { name: '每盘洗涤次数', labels: ['不洗', '一次', '两次'] },
          ],
          picture: load,
          meters: (v) => {
            const { salt, imp, net } = cargo(v)
            return [
              ['产品含 NaCl', grams(salt)],
              ['剩余杂质', grams(imp)],
              ['产品干重', grams(net)],
            ]
          },
          check: (v) => {
            const { salt, net } = cargo(v),
              enough = salt >= 1640,
              pure = salt * 40 >= net * 39
            if (!enough && !pure)
              return '杂质占比过大，回收的盐也不够。先比较两盘备选晶体中各自夹带多少杂质。'
            if (!enough) return '纯度已达标，但盐还不够。检查是否少收了一盘，或有太多盐进了洗液。'
            if (!pure) return '盐的质量够了。试着少收含杂质较多的一盘，或洗去更多杂质。'
            return true
          },
          hints: [
            '纯度以干产品的质量为分母，回收率以原有氯化钠的质量为分母。',
            '先按回收率求产品中至少要有多少氯化钠，再决定收哪几盘。',
            '洗涤次数增加时，比较每次洗掉的盐和洗掉的杂质。',
          ],
          pass: '乙盘给甲盘补足了盐量。两盘各洗一次，留下氯化钠 16.50 克、杂质 0.40 克，纯度约 97.63%，回收率 82.5%。',
          submit: '复核发货单',
        }),
      },
      discover: {
        title: '同一盘盐，两种分母',
        lead: '在另一张记录中，甲、乙两盘各洗一次或两次，均不回收洗液。两盘都来自原含氯化钠 20.00 克的同一批原盐。',
        figure: samples,
        steps: [
          {
            prompt: '各洗一次后，求产品纯度时分母取多少克？',
            answer: 16.9,
            decimals: 2,
            unit: 'g',
            feedback: '纯度考查的是成品内部的组成。杂质也是成品的一部分。',
            hints: ['只读洗一次的那一行。', '纯度中分子为氯化钠质量，分母应为这一行两段质量之和。'],
            why: String.raw`干产品中既有氯化钠也有杂质，分母为 $16.50+0.40=16.90\,\mathrm{g}$。原有氯化钠质量只在计算回收率时才作分母。`,
          },
          {
            prompt: '若两盘各洗两次，氯化钠回收率为百分之几？',
            answer: 80,
            unit: '%',
            feedback: '洗掉的氯化钠也属于原来的 20.00 克，不能从分母中扣掉。',
            hints: ['从第二行找回收的氯化钠质量。', '用它除以原有氯化钠质量，再换成百分数。'],
            why: String.raw`从原来的 $20.00\,\mathrm{g}$ 氯化钠中留下 $16.00\,\mathrm{g}$，回收率为 $80\%$。再次洗涤后产品纯度更高，回收率却降低了。`,
          },
        ],
      },
      derive: {
        title: '成品中的盐有两个来源',
        lead: String.raw`另有一批粗氯化钾。物料记录已单独核定，最终成品中有 $2.40\,\mathrm{g}$ 氯化钾来自外加原料。长条按质量绘制，棕色段为杂质。`,
        figure: ledger,
        steps: [
          {
            prompt: '计算原有氯化钾的回收率，分母应是多少克？',
            answer: 18,
            unit: 'g',
            feedback: '先把粗原料折算成氯化钾。',
            hints: ['原料质量包含了原有杂质。', '用原料的总质量乘其中氯化钾的质量分数。'],
            why: String.raw`原料中只有 $24\times75\%=18\,\mathrm{g}$ 氯化钾。原有目标物质量就是判断最终收回多少的基准。`,
          },
          {
            prompt: '现在只看成品，全部氯化钾合计多少克？',
            answer: 18.6,
            decimals: 2,
            unit: 'g',
            feedback: '成品也并不纯。本步先合计两个来源。',
            hints: ['成品质量为 20 克。', '用成品质量乘纯度，此时还不区分来源。'],
            why: String.raw`成品含 $\ce{KCl}$ 共 $20\times93\%=18.60\,\mathrm{g}$。这个数包括外加原料带入且最后留在成品中的部分。`,
          },
          {
            prompt: '要算原有氯化钾实际收回多少，应怎样调整刚才的数？',
            options: [
              '减去留在成品中的外来氯化钾',
              '把外来氯化钾加到分子',
              '不调整，化学式相同就按同一来源计',
            ],
            feedback: [
              '需要按来源分开，外来的部分已经含在总量内。',
              '这样会把外来的部分再计一次。',
              '同一种盐也可以有不同来源。',
            ],
            hints: [
              '目标是追踪原料中本来就有的氯化钾。',
              '问一问外来的那部分是否同时出现在初始原料和最终成品中。',
            ],
            why: String.raw`最终由原料带来的氯化钾为 $18.60-2.40=16.20\,\mathrm{g}$。这里扣除的是已知留在成品中的量，不能直接拿全部外加量来扣。`,
          },
          {
            prompt: '原有氯化钾回收率为百分之几？',
            answer: 90,
            unit: '%',
            feedback: '分子、分母都只计原料中的氯化钾。',
            hints: ['找出原有氯化钾和这部分盐在成品中的质量。', '把实际收回量除以最初含量，换算为百分数。'],
            why: String.raw`回收率为 $\dfrac{16.20}{18.00}\times100\%=90\%$。若外来盐在成品中的量未知，单靠称量和纯度不能分清来源。`,
          },
        ],
      },
      guide: {
        title: '抽样检验后，还剩多少盐可提纯',
        lead: String.raw`一份只含 $\ce{KCl}$ 和 $\ce{K2SO4}$ 的干盐完全溶解，所得均匀溶液等分为五份。抽一份作检验，其中的硫酸根全部转化为洗净、干燥的 $\ce{BaSO4}$，该份溶液不回用。`,
        figure: assay,
        steps: [
          {
            prompt: '检验用的一份溶液原含硫酸根多少摩尔？',
            answer: 0.01,
            decimals: 4,
            unit: 'mol',
            feedback: '先由称得的硫酸钡质量求物质的量，本步不必乘份数。',
            hints: ['硫酸钡与硫酸根含有相同数目的硫原子。', '每个硫酸根对应一个硫酸钡化学式单位。'],
            why: String.raw`$\ce{Ba^2+ + SO4^2- -> BaSO4 v}$。这一份含硫酸根 $2.33/233=0.0100\,\mathrm{mol}$。`,
          },
          {
            prompt: String.raw`取 $M(\ce{K2SO4})=174\,\mathrm{g/mol}$。检验用的一份中，原有硫酸钾相当于多少克？`,
            answer: 1.74,
            decimals: 2,
            unit: 'g',
            feedback: '硫酸钾中有两个钾离子，却只有一个硫酸根。',
            hints: ['用硫酸根追踪硫酸钾。', '硫酸钾的物质的量乘它的摩尔质量。'],
            why: String.raw`每摩尔硫酸钾含一摩尔硫酸根，所以每份对应 $0.0100\times174=1.74\,\mathrm{g}$ 硫酸钾。`,
          },
          {
            prompt: '余下可供提纯的溶液中，原有氯化钾共多少克？',
            answer: 13.04,
            decimals: 2,
            unit: 'g',
            feedback: '检验用的那一份已经取走，余下的溶液在检验前与它组成相同。',
            hints: ['一份中只需从原有干盐质量里扣除硫酸钾。', '再数一数，有几份溶液能进入提纯工序。'],
            why: String.raw`每份原含氯化钾 $5.00-1.74=3.26\,\mathrm{g}$。只剩四份可提纯，因此共 $4\times3.26=13.04\,\mathrm{g}$。`,
          },
          {
            prompt: '若沉淀没有洗净而夹带了可溶性盐，其余读数准确，按上述方法求得的氯化钾质量将怎样？',
            options: ['偏小', '偏大', '不受影响'],
            feedback: [
              '多算了硫酸钾，就会少算氯化钾。',
              '称得偏大的是沉淀总质量。',
              '称量值会带入原盐组成的计算。',
            ],
            hints: [
              '称量时把杂质也当成硫酸钡，会高估还是低估硫酸根？',
              '氯化钾是从原盐总质量中扣除硫酸钾后算出的。',
            ],
            why: '沉淀偏重，折算出的硫酸根和硫酸钾都偏多。原盐质量一定，作差求出的氯化钾就偏少。',
          },
        ],
      },
    }
  }

  // C22-1. One service means one protected connector delivered.
  // A cycle is one complete out-and-back trip for every selected case.
  {
    const models = [
      { material: '小型纤维箱', cap: 4, life: 5, fixed: 115, back: 6, hue: 'sand' },
      { material: '中型塑料箱', cap: 6, life: 5, fixed: 220, back: 8, hue: 'jade' },
      { material: '大型金属箱', cap: 8, life: 10, fixed: 580, back: 8, hue: 'slate' },
    ]
    function packet(x, y, cap, filled = cap, hue = 'jade') {
      const wide = cap / 2,
        w = wide * 9 + 8
      return (
        panel(x - w / 2, y - 29, w, 29, hue) +
        r(x - w / 2 + 3, y - 25, w - 6, 21, night) +
        rep(cap, (j) => {
          const u = x - 4.5 * (wide - 1) + 9 * (j % wide),
            v = y - 19 + 10 * Math.floor(j / wide)
          return crisp(
            j < filled
              ? r(u - 3, v - 4, 6, 8, '#bb7133') + r(u - 2, v - 4, 4, 6, sun) + r(u - 3, v - 2, 6, 2, white)
              : r(u - 3, v - 4, 6, 8, '#50676c') + r(u - 2, v - 3, 4, 6, night)
          )
        })
      )
    }
    function truck(n, cap, amount, hue) {
      const span = (n - 1) * 46
      return (
        coast(115) +
        shelf(0, 115, 360, 9, 'slate') +
        crisp(
          panel(9, 78, 288, 12, 'slate') +
            r(13, 90, 318, 9, ink) +
            r(12, 91, 318, 2, gray) +
            panel(289, 44, 44, 48, 'ochre') +
            panel(311, 64, 38, 28, 'ochre') +
            r(308, 48, 22, 18, ink) +
            r(311, 50, 17, 13, ice) +
            r(311, 51, 17, 2, white) +
            r(316, 70, 8, 3, ink) +
            r(344, 76, 4, 7, ivory) +
            r(11, 81, 5, 5, '#e85e46') +
            r(288, 89, 59, 5, edge) +
            r(331, 89, 15, 1.5, light)
        ) +
        rep(3, (j) => wheel([42, 84, 314][j], 103, 12, 'slate')) +
        rep(n, (j) =>
          packet(151 - span / 2 + j * 46, 78, cap, Math.min(cap, Math.max(0, amount - cap * j)), hue)
        )
      )
    }
    function forecast(_, done) {
      return plate(
        '同样运送十二件接头。小箱每箱装四件，包装排放每箱 36 克。大箱每箱装六件，每箱 48 克。' +
          (done ? '两种方案各排放 108 克和 96 克二氧化碳当量。' : ''),
        badge(180, 25, '任务　运送同规格接头 12 件', 263) +
          rep(2, (j) => {
            const y = 84 + 78 * j
            return (
              t(19, y - 9, j ? '大箱' : '小箱', ink, 14, 'start') +
              rep(j ? 2 : 3, (k) => packet(79 + k * 49, y, j ? 6 : 4, j ? 6 : 4, j ? 'azure' : 'sand')) +
              shelf(57, y, 207, 7, 'slate') +
              t(
                222,
                y - 8,
                done ? (j ? '2 × 48 = 96 g' : '3 × 36 = 108 g') : j ? '48 g / 箱' : '36 g / 箱',
                ink,
                14,
                'start'
              )
            )
          }) +
          t(180, 211, done ? '整批用大箱少排放 12 g' : '一个亮格代表一件接头，两种箱防护相同', pine, 14) +
          t(180, 240, '所有排放量均以 CO₂ 当量计', edge, 13),
        259
      )
    }
    function report([kind, units, rinse]) {
      const spec = models[kind],
        number = units + 3
      const trips = 10,
        crates = (number * trips) / spec.life
      const fixed = crates * spec.fixed,
        water = number * (rinse ? 4 : 15),
        count = Math.min(24, number * spec.cap)
      const moving = trips * number * spec.back,
        wash = trips * number * (rinse ? 14 : 5)
      return { spec, crates, number, fixed, water, count, moving, wash, total: fixed + moving + wash, rinse }
    }
    function dispatch(v, done) {
      const { spec, crates, number, count, rinse } = report(v)
      return plate(
        '本次选择' +
          spec.material +
          '，每轮运送 ' +
          count +
          ' 件，每轮发出 ' +
          number +
          ' 只箱，十轮合计投入 ' +
          crates +
          ' 只新箱。' +
          (rinse ? '循环清洗。' : '常规清洗。'),
        truck(number, spec.cap, count, spec.hue) +
          badge(180, 25, '每轮装 ' + count + ' 件　亮格为接头', 231) +
          t(20, 151, spec.material + '　每箱 ' + spec.cap + ' 件', ink, 14, 'start') +
          t(339, 151, '寿命 ' + spec.life + ' 轮', edge, 14, 'end') +
          t(20, 180, '制造处置 ' + spec.fixed + ' g / 只', ink, 14, 'start') +
          t(339, 180, '回运 ' + spec.back + ' g / 箱次', edge, 14, 'end') +
          screen(11, 196, 338, 50, 'slate') +
          rep(10, (j) => panel(23 + 20 * j, 211, 17, 19, j < spec.life ? 'jade' : 'ochre')) +
          t(235, 226, spec.life === 5 ? '中途换箱' : '无需换箱', ivory, 14, 'start') +
          lamp(327, 220, done) +
          t(180, 267, '每格为一轮，变色处换上同款新箱', edge, 13) +
          droplet(36, 293, 'water', 1.22) +
          (rinse
            ? arcArrow(36, 293, 14, -68, 222, teal, 1.8)
            : rep(2, (j) => droplet(j ? 53 : 19, 293, 'water', 0.92))) +
          t(
            194,
            296,
            rinse ? '每箱次循环清洗　14 g　用水 0.4 L' : '每箱次常规清洗　5 g　用水 1.5 L',
            pine,
            14
          ),
        315
      )
    }
    function rotation(i, done) {
      return plate(
        '中型塑料箱，每轮发四只，连续十轮。每只最多用五轮。' + (done ? '共八只新箱、四十箱次。' : ''),
        badge(180, 24, '中型塑料箱　每轮发 4 只', 251) +
          rep(4, (j) => {
            const y = 60 + 34 * j
            return (
              t(36, y + 5, '位 ' + (j + 1), edge, 14) +
              rep(
                10,
                (k) =>
                  panel(70 + k * 27, y - 12, 23, 24, k < 5 ? 'jade' : 'ochre') +
                  label(81.5 + k * 27, y + 5, k + 1, ink, 13)
              )
            )
          }) +
          dash(203, 40, 203, 188, brick, 2.4, '4 4') +
          t(180, 211, '同一横行的第 6 轮改用新箱', edge, 14) +
          t(
            180,
            244,
            done
              ? i
                ? '4 × 10 = 40 箱次'
                : '4 ＋ 4 = 8 只新箱'
              : i
                ? '每格都需回运一次，清洗一次'
                : '每只新箱最多使用 5 轮',
            pine,
            15
          ),
        264
      )
    }
    function cycles(i, done) {
      const n = 8
      const a = 76 * n,
        b = 480 + 16 * n
      return plate(
        '每轮运六件。一次性用两只小箱，每只排放 38 克。复用箱一只，固定 480 克，每轮 16 克。' +
          (i === 2 ? '本批最多使用八轮。' : ''),
        rep(2, (j) => {
          const y = 52 + 63 * j
          return (
            (j ? packet(66, y, 6, 6, 'azure') : rep(2, (k) => crate(42 + 48 * k, y, 43, 31, 'sand', '3'))) +
            shelf(16, y, 116, 6, 'slate') +
            t(136, y - 17, j ? '复用箱 6 件 / 只' : '小箱 3 件 / 只', ink, 14, 'start') +
            t(136, y + 7, j ? '固定 480 g，每轮另加 16 g' : '每只 38 g，用后不再回收', edge, 14, 'start')
          )
        }) +
          (i === 2 && done
            ? rep(2, (j) => {
                const y = 153 + 36 * j
                return (
                  t(16, y + 6, j ? '复用' : '一次性', edge, 14, 'start') +
                  panel(70, y - 9, (j ? b : a) * 0.32, 21, j ? 'azure' : 'sand') +
                  t(282, y + 6, (j ? b : a) + ' g', ink, 14, 'start')
                )
              })
            : screen(19, 155, 322, 45, 'slate') +
              t(
                180,
                183,
                done
                  ? i
                    ? '480 ＋ 16n ＜ 76n'
                    : '每轮需要 2 只小箱'
                  : ['每轮均须运送 6 件', '用 n 表示使用轮数', '复用箱最多使用 8 轮'][i],
                ivory,
                16
              )) +
          t(
            180,
            239,
            done
              ? ['一次性方案每轮排放 76 g', '60n ＞ 480，须超过 8 轮', '第 8 轮两者相等，寿命内无法严格更低'][
                  i
                ]
              : '排放以 CO₂ 当量计，比较相同数量的接头',
            pine,
            14
          ),
        259
      )
    }
    function depot(x) {
      return g(
        x,
        89,
        crisp(
          panel(-32, -34, 64, 34, 'slate') +
            f('M-37 -31v-7h11v-6h12v-5h28v5h12v6h11v7Z', ink) +
            f('M-35 -34v-2h11v-6h12v-4h24v4h12v6h11v2Z', '#b65f32') +
            r(-10, -45, 24, 2, '#f7c67f') +
            r(-17, -21, 34, 21, ink) +
            rep(3, (j) => r(-15, -20 + 5 * j, 30, 3, '#97b8b8')) +
            r(-24, -29, 48, 4, ink) +
            rep(7, (j) => r(-22 + 6.5 * j, -28, 4, 2, sun))
        )
      )
    }
    function quay(x) {
      return g(
        x,
        89,
        crisp(
          panel(-29, -7, 71, 7, 'slate') +
            panel(-4, -44, 10, 38, 'ochre') +
            panel(-25, -52, 57, 11, 'ochre') +
            panel(-16, -41, 20, 17, 'slate') +
            r(-14, -39, 14, 10, ice) +
            r(-7, -39, 1.5, 10, edge) +
            r(21, -42, 2, 14, ink) +
            r(18, -29, 8, 4, edge) +
            crate(-15, -7, 21, 15, 'sand') +
            crate(21, -7, 24, 16, 'jade')
        )
      )
    }
    function retreat(done) {
      return plate(
        '可回收托盘的制造、使用与可能去向。' + (done ? '应核实回收比例和处理排放。' : ''),
        port(90) +
          depot(86) +
          quay(280) +
          arrow(130, 65, 230, 65, teal, 2.5) +
          badge(180, 26, '更换单次托盘材料', 185) +
          t(84, 122, '制造', ink, 14) +
          t(279, 122, '配送后报废', ink, 14) +
          arrow(270, 133, 112, 164, edge, 1.9) +
          arrow(283, 133, 283, 164, edge, 1.9) +
          badge(93, 189, '送去再生利用', 142) +
          badge(274, 189, '其他处理', 131, brick, warm) +
          t(180, 228, done ? '应核实两种去向的实际比例和排放' : '托盘带有“可回收材料”标识', pine, 14) +
          t(180, 262, done ? '按同样的配送量重新核算' : '本次只收到一张供应商标签', edge, 14),
        281
      )
    }
    function distance(i, done) {
      if (i === 3) return retreat(done)
      const before = i < 2
      return plate(
        '循环架每趟保护十件货，一副用二十趟。制造和处置排放 2000 克，每趟清洁排放 20 克，空架回运每千米排放 4 克。单次托盘每趟排放 180 克。' +
          (i >= 2 ? '司机拟选十五千米路线。' : ''),
        port(90) +
          depot(86) +
          quay(280) +
          arrow(231, 66, 130, 66, teal, 2.5) +
          badge(180, 26, '空架回运  4 g/km', 206) +
          t(82, 123, '仓库', ink, 14) +
          t(275, 123, '码头', ink, 14) +
          t(180, 159, '一副架用 20 趟，固定排放 2000 g', ink, 14) +
          t(180, 187, '每趟另计清洁 20 g 和空架回运', edge, 14) +
          badge(180, 222, before ? '单次托盘每趟合计 180 g' : '回运 15 km，托盘每趟 180 g', 259, blue, ice) +
          t(
            180,
            262,
            done
              ? ['每趟分摊固定排放 100 g', '20 ＋ 100 ＋ 4d ＜ 180', '回运 15 km 时两者都为 180 g'][i]
              : ['先分摊制造与处置排放', '将回运距离记为 d，单位为 km', '等于上限也能算减排吗？'][i],
            pine,
            14
          ),
        281
      )
    }
    islandMissions['C22-1'] = {
      title: '回程架调度所',
      crew: 'belt',
      brief: '为十轮配送配箱，核对排放和清洗用水',
      intro:
        '通信栈桥要连续十轮更换电缆接头。调度所需选一款周转箱，既要把接头装齐，又不能超出仓库的排放和用水预算。',
      observe: {
        title: '箱子大，每箱排放也大',
        lead: '两种箱都能安全运送接头。图示排放数据包括各自包装从制造到最终处置的全部环节。只比较这种包装服务。',
        figure: forecast,
        steps: [
          {
            prompt: '按图中装法发完十二件货，哪种方案的包装排放更少？',
            options: ['大箱方案', '小箱方案', '两种相同，因为运送件数相同'],
            feedback: [
              '大箱虽每只排放多，却只需两只。',
              '小箱需要的数量也更多。',
              '件数相同使比较有意义，不能保证排放相同。',
            ],
            hints: ['先看每只箱装多少件，再数整批用几只。', '分别用所需箱数乘每箱排放。'],
            why: String.raw`小箱方案为 $3\times36=108\,\mathrm{g}$，大箱为 $2\times48=96\,\mathrm{g}$。按同一批货比较，后者少排放 $12\,\mathrm{g}$ 二氧化碳当量。`,
          },
        ],
      },
      operate: {
        title: '给车队配齐周转箱',
        lead: String.raw`十轮各送 $24$ 件，选定的箱子每轮都发出并洗一次，空箱也计。到寿命上限便更换新箱。只计图中的制造与处置、回运、清洗排放，单位均为克二氧化碳当量。`,
        mount: harborWorkshop({
          goal: String.raw`每轮装齐，十轮用水合计不超过 $20\,\mathrm{L}$，每送一件平均排放不超过 $10.5\,\mathrm{g}$ 二氧化碳当量。`,
          controls: [
            { name: '箱型', labels: ['纤维箱', '塑料箱', '金属箱'] },
            { name: '每轮发箱数', labels: ['3 只', '4 只', '5 只', '6 只'] },
            { name: '清洗方式', labels: ['常规', '循环'] },
          ],
          picture: dispatch,
          meters: (v) => {
            const { crates, fixed, moving, wash, water } = report(v)
            return [
              ['新箱总数', crates + ' 只'],
              ['制造与处置', fixed + ' g'],
              ['回运与清洗', moving + wash + ' g'],
              ['总用水量', water + ' L'],
            ]
          },
          check: (v) => {
            const { count, total, water } = report(v)
            if (count < 24) return '有接头没装上车。先根据亮格数补足每轮的运力。'
            if (water > 20) return '接头装齐了，但清洗用水超出预算。检查箱次总数和每箱次用水。'
            if (total > 2520) return '运力和用水都合格。把两项排放相加，再看换箱次数和空余箱位能否减少。'
            return true
          },
          hints: [
            '装满时每箱能送多少件？选定的箱子发十轮，寿命短的箱子中途要换。',
            '用水量按发出的全部箱次算。每箱次更省水的方式可能排放更多。',
            '十轮合计送 240 件。用这个件数乘每件限额，得到允许的总排放。',
          ],
          pass: '三只金属箱刚好装齐，十轮不用换箱。循环清洗共需 12 升水，总排放 2400 克二氧化碳当量，每件 10 克。',
          submit: '核准车队',
        }),
      },
      discover: {
        title: '买了几只箱，发了多少箱次',
        lead: '换一条线，每轮发四只同规格塑料箱，每只最多周转五轮。表中每行代表一个装箱位置，每列代表一轮，换色表示换新箱。',
        figure: rotation,
        steps: [
          {
            prompt: '十轮下来，制造和处置排放应按多少只新箱计？',
            answer: 8,
            unit: '只',
            feedback: '同一只箱在寿命内能用多次。换新才增加一只箱的固定排放。',
            hints: ['先沿一行追踪十轮。', '算出每行先后用过几只箱，再合并四行。'],
            why: String.raw`一个装箱位置前五轮用一只，后五轮再用一只，共需 $2\times4=8$ 只新箱。`,
          },
          {
            prompt: '若每发出一只箱都要清洗，十轮的清洗排放应按多少箱次计？',
            answer: 40,
            unit: '箱次',
            feedback: '只要箱子参加了本轮配送，就发生一次清洗。',
            hints: ['一次配送中有四只箱参加。', '这次需要数出全部格子。'],
            why: String.raw`共 $4\times10=40$ 箱次。固定排放跟随新箱数，清洗和回运排放跟随使用次数。`,
          },
        ],
      },
      derive: {
        title: '复用几次才能开始减排',
        lead: '测绘站每轮要运六件接头，可选一次性小箱或复用箱。先假设复用箱寿命足够长，算出临界轮数。',
        figure: cycles,
        steps: [
          {
            prompt: '一次性小箱方案每轮排放多少克二氧化碳当量？',
            answer: 76,
            unit: 'g',
            feedback: '一个小箱只装三件。',
            hints: ['两种方案都要送足六件。', '先算每轮要几只小箱。'],
            why: String.raw`每轮需要两个小箱，每轮排放 $2\times38=76\,\mathrm{g}$。`,
          },
          {
            prompt: String.raw`一只复用箱周转 $n$ 轮。表示复用箱方案总排放严格更低的不等式是哪一个？`,
            options: [String.raw`$480+16n<76n$`, String.raw`$(480+16)n<76n$`, String.raw`$480+16n\leq76n$`],
            feedback: [
              '固定部分只出现一次。',
              '同一只箱没有在每轮都重新制造。',
              '题目要求严格更低，等号不合条件。',
            ],
            hints: ['区分只发生一次的排放和每轮都发生的排放。', '先分别写出两种方案完成同样轮数的总排放。'],
            why: String.raw`复用箱制造和处置共计一次，清洗等发生 $n$ 次。由 $480+16n<76n$ 得 $n>8$。`,
          },
          {
            prompt: '实际一只复用箱最多用八轮。在寿命内能否使平均每轮排放严格更低？',
            options: ['不能，最后一轮也只达到相等', '能，用满八轮时已经更低', '一定能，只要箱子可以重复使用'],
            feedback: [
              '八轮才刚好抵消固定排放。',
              '比较要求严格更低。',
              '能重复使用不代表寿命足够达到临界轮数。',
            ],
            hints: ['取一只箱可用的最大轮数代回。', '如果恰好相等，还要再用一轮才有优势。'],
            why: String.raw`用满八轮时两种方案总排放均为 $608\,\mathrm{g}$。严格更低至少要九轮，超出该箱寿命。`,
          },
        ],
      },
      guide: {
        title: '回运绕路，会不会抵消优势',
        lead: String.raw`一副循环架和一只单次托盘都能送十件货。循环架用满 $20$ 趟，托盘每趟更换。图中只计两方案不同的排放，均以 $\ce{CO2}$ 当量计。`,
        figure: distance,
        steps: [
          {
            prompt: '循环架平均每趟分摊的固定排放是多少克？',
            answer: 100,
            unit: 'g',
            feedback: '一副架的固定排放由它全部使用趟数分摊。',
            hints: ['先排除清洁和空架回运。', '分母用一副架实际周转的趟数。'],
            why: String.raw`每趟分摊 $2000/20=100\,\mathrm{g}$，这是每趟十件货合计的固定排放份额。`,
          },
          {
            prompt: '相对单次托盘严格减排，空架每趟回运距离须小于多少千米？',
            answer: 15,
            unit: 'km',
            feedback: '每趟清洁和固定分摊都要从托盘方案的排放中扣除。',
            hints: ['先找出本趟留给回运的排放额度。', '将这部分额度除以每千米排放，得到距离的临界值。'],
            why: String.raw`设回运距离为 $d$ 千米，须满足 $100+20+4d<180$，即 $d<15$。`,
          },
          {
            prompt: '司机报来的实际空架回运距离为 15 千米。此时每送一件，循环架比单次托盘少排放多少克？',
            answer: 0,
            unit: 'g',
            feedback: '不能把恰好达到临界值也算成减少了排放。',
            hints: ['先比较整趟排放。', '再把每趟差值按十件分摊。'],
            why: String.raw`两者均为每趟 $180\,\mathrm{g}$，每件 $18\,\mathrm{g}$。此时排放差为零。`,
          },
          {
            prompt: '若供应商给单次托盘换上“可回收材料”标签，要修订排放数据，优先补哪类证据？',
            options: [
              '当地实际回收比例、去向和处理环节排放',
              '只看标签能否辨认',
              '把所有报废托盘都计为零排放',
            ],
            feedback: [
              '处置阶段要采用与当地条件相符的数据。',
              '标签并不记录实际去向。',
              '回收和再加工同样可能消耗能源。',
            ],
            hints: ['哪一环节的数据可能因回收而改变？', '材料能回收，是否就等于报废后都已回收？'],
            why: '可回收性只说明存在相应的处理途径。要按相同服务量和一致的统计范围，用实际收集、运输及再生等数据重新核算。',
          },
        ],
      },
    }
  }

  // C23-1. A calibrated series, not a curve fitted between readings.
  // The concentrations refer to intact dye in the liquid phase. The
  // separate light-exposure exercise uses masses of carbon throughout.
  {
    const samples = [
      [
        [54, 46, 42],
        [42, 34, 29],
        [35, 26, 23],
      ],
      [
        [40, 31, 27],
        [27, 19, 15],
        [20, 14, 11],
      ],
    ]
    const tintOf = (c) =>
      'rgb(' + [242 - 1.9 * c, 247 - 1.6 * c, 250 - 0.4 * c].map(Math.round).join(',') + ')'
    function cell(x, y, c, scale = 1) {
      return g(
        x,
        y,
        crisp(
          r(-20, -74, 40, 74, glass) +
            r(-18, -72, 36, 69, clear) +
            r(-18, -61, 36, 58, tintOf(c)) +
            r(-17, -61, 34, 1.6, shade) +
            r(-14, -68, 3, 59, white) +
            r(13, -61, 2, 53, shade) +
            r(-18, -6, 36, 2, rim) +
            panel(-22, -78, 44, 9, 'slate')
        ),
        0,
        scale
      )
    }
    function twin(_, done) {
      return plate(
        '两组最初各含 0.50 升、40 毫克每升的染料溶液。处理后两组均为 20 毫克每升，甲组总体积为 1.00 升，乙组为 0.50 升。' +
          (done ? '甲液中染料质量未变。' : ''),
        badge(180, 24, '处理前均为 0.50 L、40 mg/L', 266) +
          rep(2, (j) => {
            const x = j ? 266 : 94
            return (
              cell(x, 133, 20) +
              t(x, 161, j ? '乙　20 mg/L' : '甲　20 mg/L', ink, 14) +
              t(
                x,
                192,
                done ? (j ? '液中 10 mg' : '液中 20 mg') : j ? '总体积 0.50 L' : '总体积 1.00 L',
                edge,
                14
              )
            )
          }) +
          split(180, 48, 165) +
          t(
            180,
            232,
            done ? '甲的浓度减半，总体积却加倍' : '比色皿中只装一小部分，标注的是整份体积',
            pine,
            14
          ),
        251
      )
    }
    function record([kind, dose, time]) {
      const m = (dose + 1) * 0.25,
        series = [80, ...samples[kind][dose]],
        c = series[time + 1]
      return { m, series, c, time, kind, q: ((80 - c) * 0.5) / m }
    }
    function card(v, done) {
      const { m, series, c, time, kind } = record(v)
      const X = (n) => 142 + 61 * n,
        Y = (c) => 167 - 1.45 * c
      const name = kind ? '乙' : '甲'
      return plate(
        '等体积溶液，材料' +
          name +
          '，用量 ' +
          m +
          ' 克。每隔十分钟的浓度读数为 ' +
          series.join('、') +
          ' 毫克每升。当前取第 ' +
          (10 + time * 10) +
          ' 分钟的读数。' +
          (done ? '两项检验均通过。' : ''),
        screen(11, 12, 101, 196, kind ? 'jade' : 'slate', paper) +
          t(61, 40, '材料' + name, ink, 14) +
          cell(61, 123, c, 0.9) +
          rep(3, (j) => {
            const x = 40 + j * 21
            return (
              panel(x - 9, 137, 18, 17, j < v[1] + 1 ? (kind ? 'jade' : 'slate') : 'slate') +
              (j > v[1] ? r(x - 6, 140, 12, 10, paper) : ball(x, 145, 5, kind ? 'jade' : 'azure'))
            )
          }) +
          t(61, 186, m.toFixed(2) + ' g', edge, 14) +
          t(146, 26, '浓度 / (mg/L)', edge, 13, 'start') +
          rep(3, (j) => {
            const u = 40 * j,
              y = Y(u)
            return l(X(0), y, X(3) + 8, y, line, 1.3) + t(137, y + 5, u, gray, 13, 'end')
          }) +
          l(X(0), Y(0), X(3) + 11, Y(0), edge, 1.7) +
          l(X(0), Y(0), X(0), Y(80) - 10, edge, 1.7) +
          dash(X(0), Y(15), X(3) + 10, Y(15), brick, 1.6, '4 5') +
          rep(4, (j) => {
            const x = X(j),
              y = Y(series[j]),
              active = j === time + 1
            return (
              l(x, Y(0), x, Y(0) + 6, edge, 1.5) +
              t(x, 189, 10 * j, edge, 13) +
              (active ? o(x, y, 10, 'none', teal, 2) : '') +
              ball(x, y, 5, active ? 'jade' : 'slate') +
              (j ? label(x, y - 15, series[j], active ? pine : edge, 14) : '')
            )
          }) +
          t(238, 211, '时间 / min', edge, 13) +
          badge(180, 242, '红虚线　15 mg/L　圆圈为所选读数', 301, brick, warm) +
          lamp(25, 274, done) +
          t(190, 279, '初始 80 mg/L　体积保持 0.500 L', ink, 14),
        297
      )
    }
    function sampling(i, done) {
      if (!i)
        return plate(
          '材料乙用量 0.50 克，十分钟、二十分钟、三十分钟的染料浓度依次为 27、19、15 毫克每升。' +
            (done ? '不能断定已经平衡。' : ''),
          badge(180, 25, '材料乙 0.50 g，三次取样的浓度', 271) +
            rep(3, (j) => {
              const x = 64 + 116 * j,
                c = samples[1][1][j]
              return (
                cell(x, 127, c, 0.9) +
                t(x, 157, c + ' mg/L', ink, 15) +
                t(x, 188, (j + 1) * 10 + ' min', edge, 14)
              )
            }) +
            t(180, 229, done ? '还缺少更长时间的浓度记录' : '各取样点由平行实验获得', pine, 14),
          249
        )
      return plate(
        '三十分钟时的原始记录。0.50 克材料乙对应 15 毫克每升，0.75 克材料乙对应 11 毫克每升。' +
          (done ? '多用 0.25 克材料仅使液相染料减少 2 毫克。' : ''),
        badge(180, 26, '同体积 0.500 L，均在 30 min 取样', 287) +
          rep(2, (j) => {
            const x = 94 + 172 * j
            return (
              cell(x, 124, j ? 11 : 15, 0.9) +
              t(x, 153, j ? '11 mg/L' : '15 mg/L', ink, 15) +
              t(x, 184, j ? '材料乙 0.75 g' : '材料乙 0.50 g', edge, 14)
            )
          }) +
          t(
            180,
            226,
            done ? '液相染料质量相差 4 × 0.500 = 2 mg' : '只改变材料用量，初始浓度均为 80 mg/L',
            pine,
            14
          ),
        246
      )
    }
    function transfer(i, done) {
      const seen = (j) => j < i || (j === i && done)
      return plate(
        '250 毫升溶液，浓度由 72 降为 24 毫克每升。材料投料 0.30 克。只发生吸附。' +
          (seen(1) ? '12 毫克染料已从液相转移至固体表面。' : ''),
        badge(180, 27, '0.30 g 吸附材料　溶液 250 mL', 278) +
          rep(2, (j) => {
            const x = 83 + j * 194,
              c = j ? 24 : 72
            return (
              vessel(x, 141, 91, 87, 0.74, tintOf(c), '', false) +
              t(x, 174, c + ' mg/L', ink, 15) +
              t(x, 205, seen(0) ? (j ? '剩余 6 mg' : '初始 18 mg') : j ? '处理后' : '处理前', edge, 14)
            )
          }) +
          arrow(142, 87, 217, 87, teal, 2.3) +
          panel(137, 115, 86, 24, 'slate') +
          (seen(1) ? label(180, 132, '吸附 12 mg', ink, 13) : label(180, 132, '固体', ink, 14)) +
          t(
            180,
            246,
            done
              ? [
                  '浓度乘以升数，才得到毫克数',
                  '质量减少的部分转移到吸附材料上',
                  '每克材料吸附 12 ÷ 0.30 = 40 mg',
                ][i]
              : ['浓度以每升计，体积需要统一单位', '只发生吸附，溶液体积不变', '要比较每克材料吸附了多少'][i],
            pine,
            14
          ),
        265
      )
    }
    function carbon(i, done) {
      const seen = (j) => j < i || (j === i && done)
      if (i === 1)
        return plate(
          '密闭体系中气相二氧化碳增加 36.3 毫克，空白增加 3.3 毫克。' +
            (done ? '扣空白后的净增加量相当于 9.0 毫克碳。' : ''),
          rep(2, (j) => {
            const x = 94 + 172 * j
            return (
              badge(x, 25, j ? '空白组' : '含染料组', 129) +
              screen(x - 65, 48, 130, 100, j ? 'slate' : 'jade', ice) +
              t(x, 81, '气相 CO₂ 增量', edge, 14) +
              t(x, 120, j ? '3.3 mg' : '36.3 mg', ink, 17)
            )
          }) +
            t(180, 191, done ? '净增加 33.0 mg CO₂' : '先扣除不加染料时仍有的增量', edge, 14) +
            t(180, 231, done ? '碳的质量 33.0 × 12 / 44 = 9.0 mg' : '按 CO₂ 与碳的质量关系换算', pine, 14),
          251
        )
      const final = seen(3)
      const pieces = seen(1) ? [4, 10, 9, 3, 14] : [4, 10, 26]
      const hues = ['azure', 'slate', 'jade', 'ochre', 'iris']
      const detail = [
        ['液中原染料', 4],
        ['表面原染料', 10],
        ['气相无机碳', 9],
        ['液中无机碳', 3],
      ]
      let offset = 0
      return plate(
        '初始染料含碳 40 毫克。液中原染料剩 4 毫克碳，表面原染料含 10 毫克碳。' +
          (seen(1) ? '净新增无机碳气相 9 毫克、液相 3 毫克。' : '') +
          (final ? '其余有机物含碳 14 毫克。' : ''),
        badge(180, 24, '按碳元素计量　初始 40 mg 碳', 264) +
          pieces
            .map((m, j) => {
              const x = 20 + 8 * offset,
                w = m * 8,
                kind = j === pieces.length - 1
              offset += m
              return (
                panel(x, 50, w, 35, kind ? 'iris' : hues[j]) +
                label(x + w / 2, 73, kind && !final ? '？' : m, ink, 14)
              )
            })
            .join('') +
          detail
            .map(([msg, m], j) => {
              if (j >= 2 && !seen(1)) return ''
              const x = 22 + (j % 2) * 169,
                y = 117 + 40 * Math.floor(j / 2)
              return panel(x, y - 11, 14, 16, hues[j]) + t(x + 21, y + 2, msg + ' ' + m, edge, 14, 'start')
            })
            .join('') +
          t(180, 193, final ? '紫色段为其他有机物中的碳' : '紫色段为其余尚待核实的碳', edge, 14) +
          t(
            180,
            231,
            done
              ? [
                  '液中原染料只剩起初的一成',
                  '',
                  '矿化比例 (9 ＋ 3) ÷ 40 = 30%',
                  '其余有机物中有 40 − 4 − 10 − 9 − 3 = 14 mg 碳',
                ][i]
              : [
                  '图中各量均为碳的质量，单位 mg',
                  '',
                  '只把转化为无机碳的部分计入矿化',
                  '每一份碳只能计入一个去向',
                ][i],
            pine,
            14
          ),
        253
      )
    }
    islandMissions['C23-1'] = {
      title: '蓝湾样品台',
      crew: 'tower',
      brief: '筛选吸附材料，查清颜色变浅的原因',
      intro:
        '码头的染料回收装置要换一批吸附材料。两家送样商都展示了颜色很浅的处理液，样品台还缺一份能核对的数据。',
      observe: {
        title: '同样的浅蓝色',
        lead: '甲、乙最初装有相同的染料溶液。图中比色皿的液层厚度相同，浓度由校准后的仪器测得。',
        figure: twin,
        steps: [
          {
            prompt: '只看经过处理的整份溶液，哪一组液相中的原染料质量没有减少？',
            options: ['甲', '乙', '两组都减少了一半'],
            feedback: ['甲的浓度减半，总体积加倍。', '乙的溶液体积不变。', '浓度减半未必使总质量减半。'],
            hints: ['比较整份液体，不要只看比色皿中的体积。', '把浓度乘总体积，分别求出液中染料的质量。'],
            why: String.raw`两组最初液相中都有 $40\times0.50=20\,\mathrm{mg}$ 染料。甲最后仍为 $20\times1.00=20\,\mathrm{mg}$，而乙只有 $10\,\mathrm{mg}$。`,
          },
        ],
      },
      operate: {
        title: '按取样记录筛选材料',
        lead: String.raw`各组初始浓度为 $80\,\mathrm{mg/L}$，体积均为 $0.500\,\mathrm{L}$。本组模拟记录只考虑吸附，体积不变。图中标出不同时间测得的液相浓度，圆圈标记所选读数。`,
        mount: harborWorkshop({
          goal: String.raw`取样时浓度不高于 $15\,\mathrm{mg/L}$，且每克材料已吸附至少 $60\,\mathrm{mg}$ 染料。`,
          controls: [
            { name: '材料', labels: ['甲', '乙'] },
            { name: '投料量', labels: ['0.25 g', '0.50 g', '0.75 g'] },
            { name: '取样时间', labels: ['10 min', '20 min', '30 min'] },
          ],
          picture: card,
          meters: (v) => {
            const { c, m } = record(v)
            return [
              ['剩余浓度', c + ' mg/L'],
              ['投料量', m.toFixed(2) + ' g'],
              ['溶液体积', '0.500 L'],
            ]
          },
          check: (v) => {
            const { c, q } = record(v)
            if (c > 15) return '当前液相浓度仍超过上限。只改变一个条件，看看读数怎样接近红线。'
            if (q < 60) return '液相浓度已经合格。用液相中减少的质量除以投料量，检查每克材料的实际吸附量。'
            return true
          },
          hints: [
            '先看哪些读数在红线或红线以下。',
            '浓度差乘以溶液的升数，才是吸附的毫克数。',
            '还要用吸附的总质量除以材料质量。多投料不一定使每克吸附得更多。',
          ],
          pass: '乙材料 0.50 克，30 分钟后剩余浓度为 15 毫克每升。共吸附 32.5 毫克，每克材料吸附 65 毫克。',
          submit: '核对筛选结果',
        }),
      },
      discover: {
        title: '达标时刻和材料利用',
        lead: '另一份实验记录使用材料乙。各份样品起始浓度相同，体积相同且保持不变。',
        figure: sampling,
        steps: [
          {
            prompt: '30 分钟时浓度达到要求，能否就此把这时的吸附量记作平衡吸附量？',
            options: [
              '还不能，需继续观察更长时间的变化',
              '可以，达到浓度要求就表示吸附已平衡',
              '可以，读数最小就说明之后不再变化',
            ],
            feedback: [
              '达到使用要求与达到吸附平衡是两个判断。',
              '使用要求是人为规定的。',
              '最后一个读数不能代表更晚的状态。',
            ],
            hints: ['看 20 到 30 分钟之间，浓度还变化了多少。', '有没有证据说明延长接触时间后浓度保持稳定？'],
            why: '这三个读数仍在下降。要在其他条件不变时延长接触时间，检查浓度是否在实验误差范围内达到稳定，再进一步判断是否平衡。',
          },
          {
            prompt: '同在 30 分钟取样，多投 0.25 克材料时，液相中少了多少毫克染料？',
            answer: 2,
            unit: 'mg',
            feedback: '先算剩余浓度的差值，再结合总体积。',
            hints: ['两份起始状态相同，只比较终点。', '读数之差是每升的质量差。'],
            why: String.raw`溶液体积为 $0.500\,\mathrm{L}$，两份液相中染料质量相差 $(15-11)\times0.500=2.0\,\mathrm{mg}$。多用材料后总去除量增加，并不表示每克材料吸附得更多。`,
          },
        ],
      },
      derive: {
        title: '把读数变成每克材料的吸附量',
        lead: '取另一份染料溶液，加入新材料。假定只发生吸附，体积不变，忽略取样造成的损失。',
        figure: transfer,
        steps: [
          {
            prompt: '加入材料以前，整份液体中原有多少毫克染料？',
            answer: 18,
            unit: 'mg',
            feedback: '浓度的分母是升，先把体积换成升。',
            hints: ['先确认这里称的是整份溶液。', '用每升的毫克数乘溶液的升数。'],
            why: String.raw`$250\,\mathrm{mL}=0.250\,\mathrm{L}$，原有染料 $72\times0.250=18\,\mathrm{mg}$。`,
          },
          {
            prompt: '到取样时，共有多少毫克染料转移到固体上？',
            answer: 12,
            unit: 'mg',
            feedback: '只有原有质量中减少的那部分转移到了固体上。',
            hints: ['处理后的液相中仍有染料。', '初始和剩余质量之差就是吸附的总质量。'],
            why: String.raw`液中还剩 $24\times0.250=6\,\mathrm{mg}$。由质量守恒，此时共吸附 $18-6=12\,\mathrm{mg}$。`,
          },
          {
            prompt: '换算为每克材料的实际吸附量，数值是多少？',
            answer: 40,
            unit: 'mg/g',
            feedback: '分母是吸附材料的质量。',
            hints: ['每克材料吸附的量和这一份材料的吸附总量不同。', '投料量为 0.30 克，按 1 克折算。'],
            why: String.raw`用 $m$ 表示材料质量，$V$ 表示液体体积。仅发生吸附且体积不变时，$q=\dfrac{(c_0-c)V}{m}$。代入得 $12/0.30=40\,\mathrm{mg/g}$。`,
          },
        ],
      },
      guide: {
        title: '原染料消失以后，碳去了哪里',
        lead: '另在密闭装置中研究光照和材料的共同作用。染料最初全部溶于液相，含碳 40 毫克。结束后液中原染料含碳 4 毫克，材料表面原染料含碳 10 毫克。各部分已分别测量。',
        figure: carbon,
        steps: [
          {
            prompt: '按液相中原染料的质量变化计算，去除率为百分之几？',
            answer: 90,
            unit: '%',
            feedback: '同一种原染料中碳的质量分数不变。看液相中原染料减少了几成。',
            hints: ['首先只读液相，不扣去固体表面的量。', '用初始值减去剩余值，再除以初始值。'],
            why: String.raw`原染料分子中碳所占的质量分数固定，按液相原染料所含的碳计算，去除率为 $(40-4)/40=90\%$。这只说明原染料离开液相或发生了转化。`,
          },
          {
            prompt: String.raw`气相 $\ce{CO2}$ 的增量如图。扣除不加染料的空白组，气相新增的无机碳有多少毫克？取碳和二氧化碳的摩尔质量分别为 $12$、$44\,\mathrm{g/mol}$。`,
            answer: 9,
            unit: 'mg',
            feedback: '二氧化碳中还含有氧，不能把整份气体的质量都记作碳。',
            hints: ['先扣除同条件空白组的增量。', '乘以二氧化碳中碳元素的质量分数。'],
            why: String.raw`净增加 $\ce{CO2}$ 为 $36.3-3.3=33.0\,\mathrm{mg}$，其中碳的质量为 $33.0\times12/44=9.0\,\mathrm{mg}$。`,
          },
          {
            prompt:
              '液相无机碳扣除空白后另增加 3.0 毫克。假定新增无机碳只来自染料，也没有其他无机碳去向。按碳计，矿化比例为百分之几？',
            answer: 30,
            unit: '%',
            feedback: '气相和液相新增的无机碳都要计入。',
            hints: ['矿化看有机碳转为无机碳的份额。', '将两部分无机碳的净增量之和与初始染料碳量相比。'],
            why: String.raw`矿化的碳为 $9.0+3.0=12.0\,\mathrm{mg}$，占初始染料含碳量的 $30\%$。其余碳仍可能以有机物的形式存在。`,
          },
          {
            prompt: '若碳收支完整，除原染料和新增无机碳外，转化生成的其他有机物中还含多少毫克来自染料的碳？',
            answer: 14,
            unit: 'mg',
            feedback: '材料表面和液体中都还有原染料，这两部分都应从初始量中扣除。',
            hints: ['把每份碳按最终去向分组，不要重复计数。', '初始碳量依次扣除原染料中的碳和已矿化的碳。'],
            why: String.raw`其他有机物含碳 $40-4-10-12=14\,\mathrm{mg}$。即使液相中原染料大部分已消失，也不能认定其已完全矿化。`,
          },
        ],
      },
    }
  }

  // C24-1. The two solids contain the same element in different
  // oxidation states. Symbols below denote mmol, not particle sizes or
  // the colours of individual ions in the mixed process liquor.
  {
    const unit = (x, y, hue, kind = 'solid') =>
      kind === 'solid' ? panel(x - 8, y - 8, 16, 16, hue) : ball(x, y, 8, hue)
    function ore(x, y, n, shade = 'clay', left = false) {
      return rep(n, (j) => unit(x + 21 * (j - (n - 1) / 2), y, shade, left ? 'ion' : 'solid'))
    }
    const rack = (x, y, w = 149) =>
      shelf(x, y, x + w, 8, 'slate') + hardware(x + 8, y + 4) + hardware(x + w - 9, y + 4)
    function feed(_, done) {
      return plate(
        '同一浸出线有金属铜和氧化铜两种含铜物料，滤液中的铜为二价。' +
          (done ? '只有金属铜转为铜离子需要失去电子。' : ''),
        port(86) +
          rep(2, (j) => {
            const x = 94 + 172 * j
            return (
              crate(x, 85, 96, 38, j ? 'slate' : 'clay') +
              label(x, 71, j ? 'CuO' : 'Cu', ink, 16) +
              arrow(x, 108, x, 152, j ? edge : teal, 2.2) +
              (done ? t(x + 15, 135, j ? '＋2 → ＋2' : '0 → ＋2', edge, 13, 'start') : '') +
              t(x, 181, 'Cu²⁺', blue, 17)
            )
          }) +
          t(
            180,
            223,
            done ? '铜单质失电子，CuO 中铜的价态不变' : '只比较原料和浸出液中铜元素的化合价',
            pine,
            14
          ),
        242
      )
    }
    function model([a, b]) {
      const oxide = [4, 2, 1][a],
        metal = 6 - oxide,
        reagent = 2 * (b + 1)
      const changed = Math.min(metal, reagent / 2)
      return {
        oxide,
        metal,
        reagent,
        ferrous: 2 * changed,
        ferric: reagent - 2 * changed,
        liquid: oxide + changed,
        dry: metal - changed,
        acid: 2 * oxide,
      }
    }
    function concentrate(v, done) {
      const { oxide, metal, reagent, ferrous, ferric, liquid, dry } = model(v)
      return plate(
        '下列物质的量均以毫摩尔计。送入金属铜 ' +
          metal +
          '、氧化铜 ' +
          oxide +
          '、铁离子 ' +
          reagent +
          '。滤液含铜离子 ' +
          liquid +
          '、亚铁离子 ' +
          ferrous +
          '、剩余铁离子 ' +
          ferric +
          '。滤渣含金属铜 ' +
          dry +
          '。',
        badge(180, 23, '铜、铁每个标记表示 1 mmol　酸过量', 282) +
          t(22, 59, 'Cu', ink, 14, 'start') +
          ore(102, 54, metal) +
          t(185, 59, 'CuO', ink, 14, 'start') +
          ore(283, 54, oxide, 'slate') +
          rack(14, 70, 150) +
          rack(178, 70, 167) +
          t(22, 109, 'Fe³⁺', ink, 14, 'start') +
          ore(198, 104, reagent, 'ochre', true) +
          arrow(178, 122, 178, 151, teal, 2.3) +
          t(196, 143, '反应后过滤', edge, 14, 'start') +
          screen(11, 155, 220, 126, 'jade', paper) +
          screen(238, 155, 111, 126, 'slate', paper) +
          t(121, 181, '滤液中', pine, 14) +
          t(293, 181, '滤渣中', edge, 14) +
          rep(3, (j) => {
            const y = 204 + j * 28,
              n = [liquid, ferrous, ferric][j],
              mark = ['azure', 'jade', 'ochre'][j]
            return (
              t(25, y + 5, ['Cu²⁺', 'Fe²⁺', 'Fe³⁺'][j], ink, 14, 'start') +
              rep(n, (k) => ball(76 + k * 12.7, y, 6, mark)) +
              t(217, y + 5, n, ink, 14, 'end')
            )
          }) +
          t(293, 210, 'Cu　' + dry, ink, 15) +
          (dry ? ore(293, 235, dry) : t(293, 239, '铜已浸出', teal, 14)) +
          rep(4, (j) => panel(259 + j * 19, 253, 13, 12, 'sand')) +
          lamp(23, 302, done) +
          t(191, 307, '棕块仅示不溶杂质，圆点表示溶液中离子', edge, 14),
        324
      )
    }
    function comparison(i, done) {
      const ferric = i ? [6, 10] : [2, 4]
      return plate(
        '两次都用金属铜 3 毫摩尔和氧化铜 3 毫摩尔，酸始终过量。加入铁离子分别为 ' +
          ferric.join(' 和 ') +
          ' 毫摩尔。' +
          (done ? (i ? '两次浸出的铜均为六毫摩尔。' : '第二次多浸出一毫摩尔铜。') : ''),
        badge(180, 25, '每次投 Cu、CuO 各 3 mmol', 242) +
          rep(2, (j) => {
            const y = 86 + j * 80,
              n = ferric[j],
              left = Math.max(0, 3 - n / 2)
            return (
              t(20, y - 16, 'Fe³⁺　' + n + ' mmol', ink, 14, 'start') +
              rep(n, (k) => ball(26 + 18 * k, y + 8, 7, 'ochre')) +
              arrow(203, y, 233, y, teal, 2) +
              t(286, y - 14, '剩余 Cu', edge, 14) +
              (done ? t(286, y + 17, left + ' mmol', teal, 15) : t(286, y + 17, '？', ink, 17))
            )
          }) +
          t(
            180,
            225,
            done
              ? i
                ? '金属铜已经全部耗尽，过量的 Fe³⁺ 留在液中'
                : '每增加 2 mmol Fe³⁺，多浸出 1 mmol 铜'
              : '金属铜只与 Fe³⁺ 反应，CuO 只消耗酸',
            pine,
            14
          ),
        244
      )
    }
    function balance(i, done) {
      const seen = (n) => n < i || (n === i && done)
      const pairs = seen(1)
      return plate(
        '氧化亚铜在酸性条件下与铁离子反应，生成铜离子、亚铁离子和水。' +
          (pairs ? '一个氧化亚铜对应两个铜离子及两个亚铁离子。' : '') +
          (seen(2) ? '另消耗两个氢离子，生成一个水分子。' : ''),
        badge(180, 25, '从 Cu₂O 中的铜追踪电子', 225) +
          rep(2, (j) => {
            const x = j ? 270 : 90
            return (
              t(x, 75, j ? (pairs ? '2Fe³⁺' : 'Fe³⁺') : 'Cu₂O', ink, 17) +
              arrow(x, 91, x, 141, teal, 2.2) +
              t(x, 169, j ? (pairs ? '2Fe²⁺' : 'Fe²⁺') : '2Cu²⁺', ink, 17) +
              (seen(0) && !j ? t(80, 121, '＋1 → ＋2', edge, 13, 'end') : '') +
              (j && pairs ? t(284, 119, '各得 1e⁻', edge, 13, 'start') : '')
            )
          }) +
          (pairs ? arrow(131, 113, 229, 113, brick, 2.3) + t(180, 99, '共 2e⁻', brick, 14) : '') +
          (seen(2) ? t(180, 210, '左侧 2H⁺，右侧 H₂O', teal, 15) : '') +
          t(
            180,
            245,
            done
              ? ['Cu₂O 中两个铜原子各失一个电子', '需 2 个 Fe³⁺ 接受这 2 个电子', '两边电荷总数均为 ＋8'][i]
              : [
                  '先由氧的化合价求铜的化合价',
                  '比较每个铜原子与每个铁离子的变价数',
                  '剩下的氧与氢在酸性条件下怎样配平？',
                ][i],
            pine,
            14
          ),
        264
      )
    }
    function tailings(i, done) {
      if (!i)
        return plate(
          '原料 16.00 克，氧化亚铜质量分数 90%。干滤渣 3.04 克，其中含氧化亚铜 1.44 克。' +
            (done ? '原料中氧化亚铜有 14.40 克。' : ''),
          badge(180, 25, '只跟踪目标元素铜', 211) +
            rep(2, (j) => {
              const x = 90 + 180 * j
              return (
                crate(x, 105, 113, 57, j ? 'slate' : 'clay') +
                label(x, 82, j ? '干滤渣' : '原料', ink, 15) +
                t(x, 138, j ? '3.04 g' : '16.00 g', ink, 15) +
                t(x, 175, j ? 'Cu₂O  1.44 g' : done ? 'Cu₂O  14.40 g' : 'Cu₂O  90%', edge, 15)
              )
            }) +
            arrow(149, 77, 208, 77, teal, 2) +
            t(180, 214, '杂质全部不溶，不含铜', edge, 14) +
            t(180, 248, done ? '先扣除原料中的 10% 杂质' : '原料中含有多少 Cu₂O？', pine, 14),
          267
        )
      if (i === 1)
        return plate(
          '把原料中的氧化亚铜分成已反应和未反应两部分，原有 14.40 克，未反应 1.44 克。' +
            (done ? '已反应 12.96 克，铜的浸出率为 90%。' : ''),
          badge(180, 27, '只在 Cu₂O 内部比较', 202) +
            t(180, 73, '原有 14.40 g Cu₂O', ink, 15) +
            panel(25, 89, 279, 34, 'jade') +
            panel(304, 89, 31, 34, 'slate') +
            label(153, 111, done ? '已反应 12.96 g' : '已反应部分', ink, 15) +
            arrow(271, 159, 318, 129, edge, 1.9) +
            t(265, 170, '未反应 1.44 g', edge, 14, 'end') +
            t(180, 214, '两部分 Cu₂O 中铜的质量分数相同', edge, 14) +
            t(
              180,
              248,
              done ? '铜的浸出率 12.96 ÷ 14.40 = 90%' : '滤渣总质量能否直接作为铜的损失？',
              pine,
              14
            ),
          267
        )
      return plate(
        '反应的氧化亚铜为 12.96 克，每摩尔 144 克。每个化学式单位转移两个电子。' +
          (done ? '需要 0.180 摩尔铁离子。' : ''),
        badge(180, 27, '从实际反应的 Cu₂O 换算', 220) +
          t(84, 78, '12.96 g Cu₂O', ink, 15) +
          t(271, 78, 'Fe³⁺', ink, 16) +
          ore(84, 123, 1, 'clay') +
          ore(271, 123, 2, 'ochre', true) +
          arrow(129, 123, 220, 123, teal, 2) +
          t(174, 108, '2e⁻', teal, 14) +
          t(84, 172, done ? '0.090 mol' : '144 g/mol', edge, 14) +
          t(271, 172, done ? '0.180 mol' : '每个得 1e⁻', edge, 14) +
          t(180, 210, '标记表示反应的物质的量之比', edge, 14) +
          t(180, 246, done ? '消耗 Fe³⁺　2 × 0.090 = 0.180 mol' : '每 1 mol Cu₂O 需要多少 Fe³⁺？', pine, 14),
        267
      )
    }
    islandMissions['C24-1'] = {
      title: '铜岭浸出站',
      crew: 'tower',
      brief: '核对混合铜料的价态，找回浸出站的进料记录',
      intro:
        '铜岭旧站只剩三张来料标签和一份滤液记录。铜单质和氧化铜都能进入溶液，但消耗的试剂不同。请根据记录复原投料。',
      observe: {
        title: '同样进入液相，价态怎样变',
        lead: String.raw`一批固料含铜单质和氧化铜。处理后两部分的铜都以 $\ce{Cu^2+}$ 形式进入浸出液。`,
        figure: feed,
        steps: [
          {
            prompt: '哪一部分的铜在上述转化中失去了电子？',
            options: ['只有金属铜中的铜', '只有氧化铜中的铜', '两种原料中的铜都失去电子'],
            feedback: [
              '铜单质中的铜从零价升到正二价。',
              '氧化铜中的铜已经是正二价。',
              '是否失电子取决于价态变化。',
            ],
            hints: ['铜单质中铜的化合价是多少？', '氧化铜中氧为负二价，整个化合物呈电中性。'],
            why: String.raw`$\ce{Cu}$ 变为 $\ce{Cu^2+}$ 时失去两个电子。$\ce{CuO}$ 中铜原本就是 $+2$ 价，由固相进入液相时不必改变价态。`,
          },
        ],
      },
      operate: {
        title: '按滤液记录复原投料',
        lead: String.raw`本模型中，酸过量，$\ce{CuO}$ 全部溶解，每摩尔消耗两摩尔 $\ce{H+}$。金属铜只被 $\ce{Fe^3+}$ 氧化为 $\ce{Cu^2+}$，每个 $\ce{Fe^3+}$ 变成 $\ce{Fe^2+}$ 时只得一个电子。不计副反应。`,
        mount: harborWorkshop({
          goal: String.raw`当批共消耗 $4\,\mathrm{mmol}$ 氢离子，滤渣中没有铜，滤液中也没有剩余的 $\ce{Fe^3+}$。`,
          controls: [
            { name: '原料批次', labels: ['甲', '乙', '丙'] },
            { name: '加入的铁离子', labels: ['2 mmol', '4 mmol', '6 mmol', '8 mmol', '10 mmol'] },
          ],
          picture: concentrate,
          meters: (v) => {
            const { oxide, metal, acid, liquid } = model(v)
            return [
              ['原有 CuO', oxide + ' mmol'],
              ['原有 Cu', metal + ' mmol'],
              ['消耗 H⁺', acid + ' mmol'],
              ['浸出铜', liquid + ' mmol'],
            ]
          },
          check: (v) => {
            const { acid, ferric, dry } = model(v)
            if (4 !== acid) return '酸的消耗量和记录不同。先找出哪种含铜物质直接消耗氢离子。'
            if (dry) return '滤渣中仍有金属铜。需要更多能接受电子的铁离子。'
            if (ferric) return '铜已经全部浸出，但还有铁离子没转为亚铁离子。再核对接受电子的总量。'
            return true
          },
          hints: [
            '铜单质和氧化铜浸出时各需要什么？先只改变原料批次。',
            '由耗酸量确定氧化铜的物质的量，剩下的铜单质需要转移电子。',
            '每个铜原子失两个电子，每个铁离子只能接受一个。',
          ],
          pass: '乙批含 2 毫摩尔氧化铜和 4 毫摩尔铜。前者消耗 4 毫摩尔氢离子，后者恰好将 8 毫摩尔铁离子还原为亚铁离子。',
          submit: '核对浸出记录',
        }),
      },
      discover: {
        title: '增加氧化剂，能多浸出多少铜',
        lead: String.raw`另取相同的原料做对照，每批含 $\ce{Cu}$ 和 $\ce{CuO}$ 各 $3\,\mathrm{mmol}$，仍按前面的反应关系计算。`,
        figure: comparison,
        steps: [
          {
            prompt: '加入的铁离子从 2 毫摩尔增加到 4 毫摩尔，滤液中铜离子的物质的量增加多少毫摩尔？',
            answer: 1,
            unit: 'mmol',
            feedback: '只比较两次金属铜溶解量的差别，氧化铜两次都已完全溶解。',
            hints: ['两次投料相差多少铁离子？', '多出的每两个铁离子能接收一个铜原子失去的电子。'],
            why: String.raw`金属铜分别浸出 $1$、$2\,\mathrm{mmol}$。氧化铜的贡献相同，所以滤液中铜离子只增加 $1\,\mathrm{mmol}$。`,
          },
          {
            prompt: '若把加入的铁离子从 6 毫摩尔增到 10 毫摩尔，浸出铜的量还会增加吗？',
            options: ['不再增加，金属铜已经耗尽', '仍增加 2 毫摩尔', '会减少，因为氧化铜不再溶解'],
            feedback: [
              '这时限制浸出量的是剩余的含铜原料。',
              '增加氧化剂只能在金属铜还有剩余时继续起作用。',
              '题设中酸始终过量。',
            ],
            hints: ['先核对 6 毫摩尔铁离子最多对应多少铜单质。', '原料中的铜元素总量能超过 6 毫摩尔吗？'],
            why: '六毫摩尔铁离子已经能使全部铜单质溶解。继续加入铁离子，只增加滤液中未反应的铁离子，不能凭空增加铜。',
          },
        ],
      },
      derive: {
        title: '换成氧化亚铜，重新配平',
        lead: String.raw`另一种原料是 $\ce{Cu2O}$。题设的酸性体系中，它与 $\ce{Fe^3+}$ 反应，产物为 $\ce{Cu^2+}$、$\ce{Fe^2+}$ 和水。`,
        figure: balance,
        steps: [
          {
            prompt: '氧化亚铜中铜的化合价为正几价？',
            answer: 1,
            unit: '价',
            feedback: '两个铜原子的化合价之和要抵消一个氧原子的负二价。',
            hints: ['氧在此处为负二价。', '两个等价的铜原子合计为正二价。'],
            why: String.raw`设铜为 $x$ 价，则 $2x-2=0$，所以 $x=+1$。图中两个铜原子最后都转为二价。`,
          },
          {
            prompt: '每反应 1 摩尔氧化亚铜，需要几摩尔铁离子接收电子？',
            answer: 2,
            unit: 'mol',
            feedback: '一个氧化亚铜化学式单位中有两个铜原子。',
            hints: ['先看每个铜原子的化合价升高多少。', '再把两个铜原子的电子转移数合计。'],
            why: String.raw`每个 $\ce{Cu2O}$ 化学式单位中的两个铜原子各失一个电子。因此每摩尔氧化亚铜转移 $2\,\mathrm{mol}$ 电子，需等量的 $\ce{Fe^3+}$ 接受。`,
          },
          {
            prompt: '取氧化亚铜系数为 1，反应物中还需补几个氢离子？',
            answer: 2,
            unit: '个',
            feedback: '氧化亚铜带来的氧要配成水。',
            hints: ['产物中只有水含氧。', '先把水分子配平，再数氢原子。'],
            why: String.raw`离子方程式为 $\ce{Cu2O + 2Fe^3+ + 2H+ -> 2Cu^2+ + 2Fe^2+ + H2O}$。两侧电荷总数均为 $+8$，铜、铁、氢、氧也各自守恒。`,
          },
        ],
      },
      guide: {
        title: '用干滤渣反查浸出率',
        lead: String.raw`一批原料只含 $\ce{Cu2O}$ 和不含铜的惰性杂质。按上一步的反应浸出，未反应的氧化亚铜全部留在干滤渣中。`,
        figure: tailings,
        steps: [
          {
            prompt: '原料中氧化亚铜有多少克？',
            answer: 14.4,
            decimals: 2,
            unit: 'g',
            feedback: '原料总质量还要扣除杂质。',
            hints: ['回到原料的称量与成分记录。', '总质量乘氧化亚铜的质量分数。'],
            why: String.raw`原料中氧化亚铜为 $16.00\times90\%=14.40\,\mathrm{g}$。其余 $1.60\,\mathrm{g}$ 是不含铜的杂质。`,
          },
          {
            prompt: '本次铜元素的浸出率为百分之几？',
            answer: 90,
            unit: '%',
            feedback: '干滤渣里只有未反应氧化亚铜含铜，不能拿整份滤渣当作铜的损失。',
            hints: [
              '原料和滤渣中铜都以同一种化合物存在。',
              '先求氧化亚铜减少的质量，再除以原有氧化亚铜质量。',
            ],
            why: String.raw`氧化亚铜反应了 $14.40-1.44=12.96\,\mathrm{g}$。按其中的铜计算，分子分母的含铜比例相同，相除后得到 $90\%$。`,
          },
          {
            prompt: String.raw`取 $M(\ce{Cu2O})=144\,\mathrm{g/mol}$。只按实际反应量算，消耗 $\ce{Fe^3+}$ 多少摩尔？`,
            answer: 0.18,
            decimals: 3,
            unit: 'mol',
            feedback: '先把参加反应的氧化亚铜换成物质的量。',
            hints: ['查已经求得的实际反应质量。', '按电子守恒换算铁离子用量。'],
            why: String.raw`氧化亚铜实际反应 $12.96/144=0.090\,\mathrm{mol}$，每摩尔需铁离子两摩尔，消耗量为 $0.180\,\mathrm{mol}$。`,
          },
        ],
      },
    }
  }

  // C24-2. AgCl vs AgBr is set by both Ksp and the *initial* ion
  // concentration. In the simulation a measured free Ag+ concentration,
  // never a volume of stock solution, specifies the equilibrium state.
  {
    const silver = [2, 5, 10, 20, 40]
    function onset(_, done) {
      const X = (n) => 89 + 4.86 * n
      return plate(
        '从小到大比较开始沉淀的银离子浓度，单位为纳摩尔每升。甲液的溴化银、氯化银起点分别为 0.10 和 18，乙液为 50 和 18。' +
          (done ? '甲先析出溴化银，乙先析出氯化银。' : ''),
        t(180, 25, '开始沉淀时的银离子浓度 / (nmol/L)', ink, 14) +
          rep(2, (j) => {
            const y = 88 + 82 * j,
              b = j ? 50 : 0.1
            return (
              t(20, y + 5, j ? '乙液' : '甲液', ink, 14, 'start') +
              l(89, y, 335, y, edge, 1.8) +
              rep(6, (k) => l(X(10 * k), y, X(10 * k), y + 7, edge, 1.4)) +
              ball(X(b), y, 7, 'ochre') +
              panel(X(18) - 7, y - 7, 14, 14, 'slate') +
              t(X(b), y - 18, 'AgBr', brick, 14) +
              t(X(18), y - 18, 'AgCl', edge, 14) +
              t(X(b), y + 28, j ? '50' : '0.10', brick, 14) +
              t(X(18), y + 28, '18', edge, 14)
            )
          }) +
          t(180, 232, done ? '甲先有 AgBr，乙先有 AgCl' : '从小到大调节，哪一种沉淀先出现？', pine, 14),
        253
      )
    }
    // For x in nmol/L and the halides in mmol/L, equilibrium gives
    // [Cl-]=180/x and [Br-]=0.50/x as long as that solid is present.
    function fraction([metal, rinses]) {
      const x = silver[metal],
        cycles = rinses + 1
      const chloride = Math.max(0, 10 - 180 / x),
        bromide = 5 - 0.5 / x
      const each = 24 / cycles,
        ratio = (6 / (6 + each)) ** cycles
      return { x, cycles, chloride, bromide, each, ratio }
    }
    function filter(x, y, hue, inside) {
      return g(
        x,
        y,
        crisp(
          panel(-46, -48, 92, 10, 'slate') +
            r(-41, -38, 82, 35, ink) +
            r(-38, -38, 76, 32, clear) +
            r(-38, -24, 76, 16, hue) +
            r(-38, -9, 76, 4, gray) +
            rep(12, (k) => r(-35 + 6 * k, -9, 2, 4, ice)) +
            f('M-40 -3h80v5H18v4H5v12H-5V6H-18V2H-40Z', glass) +
            r(-2, 4, 4, 14, ice)
        ) + inside
      )
    }
    function plateAt(v, done) {
      const { x, cycles, chloride, bromide, each, ratio } = fraction(v)
      const root = 50,
        k = 6.6
      return plate(
        '平衡银离子浓度为 ' +
          x +
          ' 纳摩尔每升。每升析出溴化银 ' +
          bromide +
          ' 毫摩尔、氯化银 ' +
          chloride +
          ' 毫摩尔。湿滤饼每次用 ' +
          each +
          ' 毫升水，共洗涤 ' +
          cycles +
          ' 次。',
        t(180, 24, '游离 Ag⁺ 浓度 / (nmol/L)', ink, 14) +
          l(root, 61, root + 40 * k, 61, edge, 1.7) +
          rep(
            5,
            (j) =>
              l(root + 10 * k * j, 61, root + 10 * k * j, 69, edge, 1.5) +
              t(root + 10 * k * j, 86, j * 10, edge, 13)
          ) +
          f('M' + (root + x * k - 6) + ' 46h12l-6 12Z', teal) +
          t(20, 120, 'AgBr', ink, 14, 'start') +
          t(20, 155, 'AgCl', ink, 14, 'start') +
          rep(2, (j) => {
            const y = 105 + j * 35,
              q = j ? chloride : bromide
            return (
              r(76, y, 165, 20, ice) +
              (q ? panel(76, y, 30 * q, 20, j ? 'slate' : 'ochre') : '') +
              t(255, y + 15, j ? q.toFixed(2) : String(+q.toFixed(4)), ink, 14, 'start')
            )
          }) +
          t(180, 191, '横条为每升生成的沉淀量，单位 mmol', edge, 13) +
          filter(
            73,
            257,
            '#f7e6be',
            rep(chloride ? 4 : 0, (j) => r(-28 + j * 17, -20, 7, 6, white))
          ) +
          rep(cycles, (j) => droplet(157 + 38 * j, 220, 'water', 1.25)) +
          t(149, 253, '每次 ' + each + ' mL，共 ' + cycles + ' 次', ink, 14, 'start') +
          lamp(25, 296, done) +
          t(193, 301, '水滴表示洗涤次数，滤饼保留 6 mL 液体', pine, 14),
        320
      )
    }
    function after(i, done) {
      if (!i)
        return plate(
          '两份滤饼中都有溴化银和已析出的氯化银。水只带走可溶物，白色小格标出混入固体的氯化银。' +
            (done ? '洗涤不能除去已析出的氯化银。' : ''),
          badge(180, 25, '同一批固体，洗水均为 24 mL', 252) +
            rep(2, (j) => {
              const x = 91 + 178 * j
              return (
                rep(j ? 4 : 1, (k) => droplet(x + (k - (j ? 1.5 : 0)) * 22, 60, 'water', j ? 1.08 : 1.55)) +
                filter(
                  x,
                  130,
                  '#f5deb0',
                  rep(4, (k) => r(-30 + 16 * k, -20, 8, 7, white))
                ) +
                t(x, 176, j ? '四次等量洗涤' : '一次洗涤', edge, 14)
              )
            }) +
            t(180, 210, '白格表示同时析出的 AgCl，忽略固体溶解', edge, 14) +
            t(
              180,
              241,
              done ? '洗涤不能代替沉淀时的选择性分离' : '多分几次洗，能把白格代表的杂质洗掉吗？',
              pine,
              14
            ),
          260
        )
      return plate(
        '上清液、第一次洗液和末次洗液是三个不同样品。' + (done ? '检验是否洗净应取末次洗液。' : ''),
        badge(180, 26, '按工序编号，取样时互不混合', 251) +
          rep(3, (j) => {
            const x = 64 + j * 116
            return (
              tube(x, 154, 'water', 93, 43, 0.64) +
              t(x, 189, ['上清液', '第一次洗液', '末次洗液'][j], ink, 14) +
              (done && j === 2 ? arrow(x, 225, x, 198, teal, 2.2) : '')
            )
          }) +
          t(
            180,
            250,
            done ? '用最后流出的洗液评价滤饼中的残留' : '哪个样品反映最后一次洗涤后的残留？',
            pine,
            14
          ),
        269
      )
    }
    function threshold(i, done) {
      return plate(
        '第三份原液含氯离子 0.0020 摩尔每升、溴离子 0.0025 摩尔每升。氯化银、溴化银的溶度积分别取 1.8 乘十的负十次方、5.0 乘十的负十三次方。' +
          (i >= 1 || done ? '溴化银先开始沉淀。' : ''),
        badge(180, 26, '丙液　离子浓度均按 mol/L 代入', 275) +
          rep(2, (j) => {
            const x = j ? 267 : 93
            return (
              screen(
                x - 76,
                50,
                152,
                122,
                j ? 'slate' : 'ochre',
                j === (i === 1 ? 1 : 0) ? (j ? ice : warm) : paper
              ) +
              t(x, 80, j ? 'AgCl' : 'AgBr', ink, 15) +
              t(x, 112, j ? 'Cl⁻　0.0020' : 'Br⁻　0.0025', edge, 14) +
              t(x, 145, j ? 'Kₛₚ  1.8 × 10⁻¹⁰' : 'Kₛₚ  5.0 × 10⁻¹³', ink, 14)
            )
          }) +
          t(
            180,
            202,
            i === 2 ? '要求溴离子剩余量仅为原来的 1%' : '起点处，银离子与相应阴离子的浓度积为 Kₛₚ',
            edge,
            14
          ) +
          t(
            180,
            240,
            done
              ? ['AgBr 的起点为 0.20 nmol/L', 'AgCl 的起点为 90 nmol/L', '20 nmol/L，尚未达到 AgCl 的起点'][i]
              : ['先求 AgBr 的起点', '再求 AgCl 的起点', '已有 AgBr 固体，代入剩余溴离子浓度'][i],
            pine,
            14
          ),
        261
      )
    }
    function wash(i, done) {
      const reveal = (j) => j < i || (j === i && done)
      const levels = ['0.090', '0.030', '0.010', '0.00333']
      return plate(
        '滤饼保留八毫升液体，每次用十六毫升纯水，充分混合再过滤。初始氯离子浓度为 0.090 摩尔每升。' +
          (reveal(2) ? '第三次洗液低于检出限。' : ''),
        badge(180, 24, '每轮混匀后过滤，仍留下 8 mL 溶液', 296) +
          rep(3, (j) => {
            const x = 62 + 118 * j
            return (
              droplet(x, 58, 'water', 1.18) +
              filter(x, 123, '#d7e2d8', '') +
              t(x, 166, '第 ' + (j + 1) + ' 次', edge, 14) +
              t(x, 196, reveal(j) ? levels[j + 1] : '？', ink, 15)
            )
          }) +
          t(180, 230, '下方为各次洗液中 Cl⁻ 浓度，单位 mol/L', edge, 13) +
          t(
            180,
            265,
            done
              ? ['一次洗后为原浓度的三分之一', '浓度又降到上次的三分之一', '低于检出限，不代表 Cl⁻ 含量为零'][
                  i
                ]
              : ['初始浓度 0.090 mol/L', '上次留下的液体是这一次的起点', '检出限为 0.0050 mol/L'][i],
            pine,
            14
          ),
        283
      )
    }
    islandMissions['C24-2'] = {
      title: '卤盐分离台',
      crew: 'tower',
      brief: '分开两种卤化银，再洗去滤饼中的可溶物',
      intro:
        '分离台要从两种卤离子的混合液中回收溴化银。调节沉淀条件能减少夹杂，洗水则负责带走滤饼空隙中的可溶物。',
      observe: {
        title: '哪一种先出现沉淀',
        lead: String.raw`图中是两份成分不同的原液。横轴从左向右表示溶液中游离银离子的浓度升高，$1\,\mathrm{nmol/L}=10^{-9}\,\mathrm{mol/L}$。`,
        figure: onset,
        steps: [
          {
            prompt: '根据两行给定起点，哪项判断符合记录？',
            options: [
              '甲液先有溴化银，乙液先有氯化银',
              '溴化银总是先出现',
              '只要加入同一种试剂，两种沉淀就同时出现',
            ],
            feedback: [
              '每行的左侧起点对应更低的银离子浓度。',
              '乙液中氯化银的起点更靠左。',
              '两种盐达到沉淀条件所需的浓度可能不同。',
            ],
            hints: ['先把每行最靠左的标记找出来。', '两份原液中溴离子起始浓度不同，沉淀的起点也可能改变。'],
            why: '先达到沉淀条件的盐先析出。判断顺序既要看溶度积，也要看溶液中各离子的实际浓度。',
          },
        ],
      },
      operate: {
        title: '控制游离银离子浓度，再洗涤',
        lead: String.raw`甲液每升含 $\ce{Br-}$ 5 毫摩尔和 $\ce{Cl-}$ 10 毫摩尔。调节平衡时游离 $\ce{Ag+}$ 的浓度，观察每升析出量，忽略体积变化。滤饼每次滞留 6 毫升液体，将 24 毫升水等分洗涤，每次充分混合后再过滤。洗涤时忽略固体溶解和吸附。`,
        mount: harborWorkshop({
          goal: String.raw`至少沉淀 $99\%$ 的溴离子，不能析出氯化银，且滤饼中可溶性示踪物的残留量不超过洗前的 $7\%$。`,
          controls: [
            { name: '平衡时游离 Ag⁺ 的浓度（nmol/L）', labels: silver.map(String) },
            { name: '洗水分成几次用', labels: ['1 次', '2 次', '3 次', '4 次'] },
          ],
          picture: plateAt,
          meters: (v) => {
            const { bromide, chloride, ratio } = fraction(v)
            return [
              ['溴离子剩余', (5 - bromide).toFixed(4) + ' mmol/L'],
              ['析出 AgCl', chloride.toFixed(2) + ' mmol/L'],
              ['示踪物残留', (100 * ratio).toFixed(2) + '%'],
            ]
          },
          check: (v) => {
            const { bromide, chloride, ratio } = fraction(v)
            if (chloride > 0) return '氯化银也已经析出。按题设，洗水不能把这种难溶杂质洗掉。'
            if (bromide < 4.95) return '氯化银还没析出，但剩余的溴离子多于初始量的百分之一。'
            if (ratio > 0.07) return '沉淀的选择性合格。比较总量相同的水分几次洗，能带走更多可溶物。'
            return true
          },
          hints: [
            '先调游离银离子浓度，观察氯化银从何时开始析出。',
            '氯化银不能出现，每升溴离子最多还可剩下 0.05 毫摩尔。',
            '过滤后少量液体总会滞留。每重新加入一次纯水，都能再稀释一次这部分液体。',
          ],
          pass: '游离银离子浓度取 10 纳摩尔每升，溴离子恰沉淀 99%，未析出氯化银。每次洗水 6 毫升，四次后可溶性示踪物剩 6.25%。',
          submit: '检查分离质量',
        }),
      },
      discover: {
        title: '洗涤能补救哪些问题',
        lead: '把已经混入少量氯化银的一批溴化银固体等分，比较相同总水量下的两种洗法。忽略两种固体的溶解和反应。',
        figure: after,
        steps: [
          {
            prompt: '增加洗涤次数，能把已经生成的氯化银都洗掉吗？',
            options: [
              '不能，这部分杂质已经是难溶固体',
              '能，所有杂质都随洗水流走',
              '能，分次洗涤会把氯化银转化成可溶盐',
            ],
            feedback: [
              '要在沉淀形成时控制选择性。',
              '随洗液流走的主要是可溶性杂质。',
              '题目已排除反应和溶解。',
            ],
            hints: ['先判断氯化银位于哪一相。', '洗水负责带走母液中的可溶物。'],
            why: '已析出的氯化银会和溴化银一起留在滤饼中。要避免这种污染，应当先把游离银离子浓度限制在合适范围内。',
          },
          {
            prompt: '若要判断滤饼中可溶性示踪物是否洗到规定限度，应优先检测哪一份样品？',
            options: ['末次洗液', '沉淀形成后的上清液', '第一次洗液'],
            feedback: [
              '最后一次混匀后流出的液体最接近当前残留液。',
              '上清液反映沉淀阶段的状态。',
              '第一次的样品不能说明后来又洗掉了多少。',
            ],
            hints: ['需要反映的是哪一时刻的滤饼？', '充分混合后，流出液和滤饼中滞留液的浓度相同。'],
            why: '判断可溶性杂质是否洗净时，应另取末次洗液。若检验的是原溶液中的待除离子有没有沉淀完全，则取澄清上层液。',
          },
        ],
      },
      derive: {
        title: '由溶度积算出沉淀起点',
        lead: String.raw`另取浓度不同的丙液。在恒温的理想稀溶液模型中，对 $\ce{AgX}$，起点满足 $c(\ce{Ag+})c(\ce{X-})=K_\mathrm{sp}$，各浓度按 $\mathrm{mol/L}$ 代入。忽略络合、共沉淀和体积变化。`,
        figure: threshold,
        steps: [
          {
            prompt: '丙液中开始析出溴化银时，银离子浓度为多少纳摩尔每升？',
            answer: 0.2,
            decimals: 2,
            unit: 'nmol/L',
            feedback: '溴化银的溶度积除以起始溴离子浓度，结果还要换成纳摩尔每升。',
            hints: ['刚要出现沉淀时，可以用溴离子的起始浓度。', '每摩尔有十亿纳摩尔。'],
            why: String.raw`计算得 $\dfrac{5.0\times10^{-13}}{0.0025}=2.0\times10^{-10}\,\mathrm{mol/L}$，即 $0.20\,\mathrm{nmol/L}$。`,
          },
          {
            prompt: '丙液中开始析出氯化银时，银离子浓度为多少纳摩尔每升？',
            answer: 90,
            unit: 'nmol/L',
            feedback: '氯化银要用氯离子的初始浓度来算。',
            hints: ['在出现氯化银之前，氯离子尚未被消耗。', '这一次取右栏的浓度和溶度积。'],
            why: String.raw`$\dfrac{1.8\times10^{-10}}{0.0020}=9.0\times10^{-8}\,\mathrm{mol/L}$，即 $90\,\mathrm{nmol/L}$，比溴化银的起点高。`,
          },
          {
            prompt: '使 99% 的溴离子沉淀，平衡时至少要有多少纳摩尔每升的游离银离子？',
            answer: 20,
            unit: 'nmol/L',
            feedback: '现在代入的是平衡时剩余的溴离子浓度。',
            hints: [
              '只剩起初的百分之一，先求剩余浓度。',
              '有溴化银固体存在时，溴离子浓度降低，平衡银离子浓度会升高。',
            ],
            why: String.raw`溴离子降至 $2.5\times10^{-5}\,\mathrm{mol/L}$ 时，游离银离子浓度为 $20\,\mathrm{nmol/L}$，尚低于氯化银的起点。`,
          },
        ],
      },
      guide: {
        title: '洗液检不出，是否等于零',
        lead: String.raw`另一批湿滤饼保留 $8\,\mathrm{mL}$ 母液，原含氯离子 $0.090\,\mathrm{mol/L}$。每次用 $16\,\mathrm{mL}$ 纯水洗涤，混匀后过滤。忽略吸附、溶解和反应。`,
        figure: wash,
        steps: [
          {
            prompt: '第一次洗液中氯离子浓度为多少摩尔每升？',
            answer: 0.03,
            decimals: 3,
            unit: 'mol/L',
            feedback: '加水时原有溶质不变，体积变为两部分之和。',
            hints: ['把滤饼中的原有液体也算入混合液体积。', '充分混合后再过滤，滤出液浓度与混合液浓度相同。'],
            why: String.raw`混合液体积为 $8+16=24\,\mathrm{mL}$。第一次洗液浓度为 $0.090\times8/24=0.030\,\mathrm{mol/L}$。`,
          },
          {
            prompt: '第二次洗液中氯离子浓度是多少摩尔每升？',
            answer: 0.01,
            decimals: 3,
            unit: 'mol/L',
            feedback: '把上一次留在滤饼中的液体作为新的起点。',
            hints: ['上次过滤后还留着多少液体？', '本次加水前后，溶液体积之比仍与上次相同。'],
            why: String.raw`上次留下 $8\,\mathrm{mL}$，氯离子浓度为 $0.030\,\mathrm{mol/L}$。再次洗涤后浓度降到 $0.010\,\mathrm{mol/L}$。`,
          },
          {
            prompt: String.raw`若方法的检出限为 $0.0050\,\mathrm{mol/L}$，第三次洗液未检出氯离子，怎样解释？`,
            options: ['与稀释模型相符，仍可能有少量氯离子', '说明所有氯离子已经消失', '一定是检验试剂失效'],
            feedback: [
              '预测浓度已低于方法检出限。',
              '未检出和含量严格为零含义不同。',
              '先比较第三次预测浓度与检出限。',
            ],
            hints: ['把第二次的浓度再按同一个倍数稀释。', '方法对过低浓度的离子未必有可见响应。'],
            why: String.raw`第三次浓度约为 $0.0033\,\mathrm{mol/L}$，低于本方法的检出限。结果支持已洗到规定限度，不能证明残留浓度恰好为零。`,
          },
        ],
      },
    }
  }

  // C24-3. Only water evaporates before the cooling step. The same
  // hydrate is stable throughout the supplied temperature interval.
  // Every row of the mass ledger has the same length per gram.
  {
    const solutions = [20, 25, 30]
    const grams = (n) => Number(n.toFixed(2)) + ' g'
    function cluster(x, y, n = 4, k = 1) {
      return g(
        x,
        y,
        rep(n, (j) => {
          const [u, v] = [
            [-11, 0],
            [13, 0],
            [0, -12],
            [29, -11],
            [-28, -5],
          ][j]
          return tile(
            u - 10,
            v - 14,
            [
              '...AAAAA....',
              '..AVVVVBA...',
              '.AVWWWWBBA..',
              'AVWWDDDDBBA.',
              'AVWDCCCCBBA.',
              '.AWDCCCCBBA.',
              '..ADDCCCBA..',
              '...AAAAAA...',
            ],
            { A: '#345965', V: '#cbe1e4', W: white, D: '#bcd4d3', C: '#d5e4d5', B: '#7fa4b4' },
            2
          )
        }),
        0,
        k
      )
    }
    function sight(_, done) {
      return plate(
        '同一盐溶液冷却前后，密闭容器内没有水蒸发损失。晶体中含 40% 的结晶水。' +
          (done ? '部分溶剂水进入晶体。' : ''),
        badge(180, 25, '无蒸发损失，晶体含 40% 结晶水', 270) +
          rep(2, (j) => {
            const x = 92 + 176 * j
            return (
              vessel(x, 154, 96, 102, 0.72, 'water', j ? cluster(43, 98, 4, 0.9) : '', false) +
              panel(x - 53, 46, 106, 10, 'slate') +
              t(x, 189, j ? '冷却后' : '冷却前', edge, 14)
            )
          }) +
          arrow(157, 109, 202, 109, teal, 2) +
          t(
            180,
            231,
            done ? '晶体也带走水，留在溶液中的水减少' : '只比较液相中的水，不把晶体算入母液',
            pine,
            14
          ),
        251
      )
    }
    function solve([temp, heating, split]) {
      const c = solutions[temp] / 100,
        steam = heating * 10,
        f = (split + 1) / 4
      // (60 - 0.60 M)/(140 - steam - 0.40 M) = c.
      const crystals = (60 - c * (140 - steam)) / (0.6 - 0.4 * c)
      const water = 140 - steam - 0.4 * crystals,
        salt = 60 - 0.6 * crystals
      return { temp, steam, f, crystals, water, salt, back: salt * f, mother: water + salt }
    }
    function flows(v, done) {
      const { temp, steam, f, crystals, water, salt, mother } = solve(v)
      return plate(
        '初始溶液含无水盐 60 克和水 140 克。先蒸发 ' +
          steam +
          ' 克水，终温 ' +
          (temp + 1) * 10 +
          ' 摄氏度。析出晶体 ' +
          grams(crystals) +
          '。母液含盐 ' +
          grams(salt) +
          '、含水 ' +
          grams(water) +
          '，其中 ' +
          f * 100 +
          '% 回流。',
        screen(11, 10, 338, 49, 'slate') +
          t(29, 39, '终温 ' + (temp + 1) * 10 + ' ℃', ivory, 14, 'start') +
          t(152, 39, '每 100 g 水溶 ' + solutions[temp] + ' g 盐', ivory, 14, 'start') +
          lamp(323, 34, done) +
          rep(2, (j) => {
            const y = 103 + 43 * j,
              L = 2.02
            const a = crystals * (j ? 0.4 : 0.6),
              b = j ? water : salt
            return (
              t(16, y + 5, j ? '水' : '盐', ink, 14, 'start') +
              panel(51, y - 12, L * a, 24, 'ochre') +
              panel(51 + L * a, y - 12, L * b, 24, 'jade') +
              (j && steam ? panel(51 + (a + b) * L, y - 12, steam * L, 24, 'slate') : '') +
              (j ? '' : t(187, y + 5, '原盐 60 g、水 140 g', edge, 13, 'start'))
            )
          }) +
          rep(
            3,
            (j) =>
              panel(32 + 107 * j, 177, 17, 16, ['ochre', 'jade', 'slate'][j]) +
              t(56 + 107 * j, 190, ['进晶体', '留母液', '蒸发'][j], edge, 14, 'start')
          ) +
          t(23, 227, '母液分流', ink, 14, 'start') +
          rep(4, (j) => panel(101 + 27 * j, 210, 22, 23, j < 4 * f ? 'jade' : 'slate')) +
          t(218, 227, '返回 ' + f * 100 + '%', teal, 14, 'start') +
          arrow(157, 240, 157, 254, teal, 2.1) +
          t(180, 280, '返回的溶液共 ' + grams(f * mother) + '，组成与母液相同', pine, 14),
        299
      )
    }
    function mixed(i, done) {
      return plate(
        '母液质量 156 克，其中无水盐 36 克。均匀分为四份，返回其中三份。' +
          (done ? (i ? '三份返回盐 27 克。' : '每份含盐 9 克。') : ''),
        badge(180, 25, '母液 156 g，其中无水盐 36 g', 260) +
          rep(4, (j) => {
            const x = 54 + 84 * j
            return (
              vessel(x, 124, 54, 66, 0.7, 'water', '', false) +
              t(x, 156, j < 3 ? '回流' : '排出', j < 3 ? teal : edge, 14) +
              t(x, 190, i || done ? '含盐 9 g' : '溶液 39 g', edge, 14)
            )
          }) +
          t(
            180,
            233,
            done
              ? i
                ? '三份共返回 27 g 盐，另有 9 g 排出'
                : '每份含盐 36 ÷ 4 = 9 g'
              : i
                ? '只统计返回工序的盐'
                : '同一份母液均匀分成质量相等的四份',
            pine,
            14
          ),
        254
      )
    }
    function scheme(i, done) {
      const reveal = (n) => n < i || (n === i && done)
      if (i === 2)
        return plate(
          '每一百克水中可溶二十克盐。母液含盐 66 减 0.70x 克、水 130 减 0.30x 克。' +
            (done ? '析出晶体 62.5 克。' : ''),
          badge(180, 24, done ? '析出 62.5 g 水合晶体' : '冷却后母液饱和，无蒸发损失', 250) +
            rep(2, (j) => {
              const y = 78 + j * 58
              return (
                t(22, y + 5, j ? '母液中的水' : '母液中的盐', edge, 14, 'start') +
                screen(126, y - 20, 214, 42, j ? 'azure' : 'jade') +
                t(
                  233,
                  y + 6,
                  j ? (done ? '111.25 g' : '(130 − 0.30x) g') : done ? '22.25 g' : '(66 − 0.70x) g',
                  ivory,
                  16
                )
              )
            }) +
            t(180, 194, '盐与水的质量比为 20 ∶ 100', edge, 14) +
            t(180, 231, done ? '22.25 ÷ 111.25 = 0.20，符合题意' : '由质量比求水合晶体的总质量 x', pine, 14),
          251
        )
      return plate(
        '另一种水合晶体含无水盐 70%，其余为水。原溶液含无水盐 66 克和水 130 克。' +
          (reveal(1) ? '析出 x 克晶体同时带走 0.30x 克水。' : ''),
        badge(180, 26, '设析出 x 克水合晶体', 222) +
          cluster(177, 94, 5, 1.4) +
          panel(30, 111, 210, 31, 'jade') +
          panel(240, 111, 90, 31, 'azure') +
          label(135, 131, reveal(0) ? '盐 0.70x g' : '盐占 70%', ink, 15) +
          label(285, 131, reveal(1) ? '水 0.30x g' : '结晶水', ink, 14) +
          t(180, 187, '溶液原有无水盐 66 g、水 130 g', edge, 14) +
          t(
            180,
            229,
            done
              ? i
                ? '母液中的水为 (130 − 0.30x) g'
                : '母液中的盐为 (66 − 0.70x) g'
              : i
                ? '哪些水没有留在母液中？'
                : '哪些盐没有留在母液中？',
            pine,
            14
          ),
        251
      )
    }
    function circuit(i, done) {
      const reveal = (n) => n < i || (n === i && done)
      return plate(
        '进入结晶器的无水盐每小时 150 千克，产品带走 120 千克。未入产品的盐中三分之二回流，其余排出。' +
          (reveal(2) ? '新鲜进料每小时含盐 130 千克。' : ''),
        badge(180, 27, '稳定运行，均按无水盐计　kg/h', 268) +
          t(55, 86, '新鲜进料', edge, 14) +
          t(52, 113, reveal(2) ? '130' : '？', ink, 15) +
          arrow(22, 133, 129, 133, teal, 2.3) +
          screen(135, 76, 90, 84, 'slate') +
          t(180, 107, '结晶器', ivory, 14) +
          t(180, 136, '进 150', ivory, 15) +
          arrow(229, 99, 325, 99, teal, 2.3) +
          t(281, 82, '产品 120', ink, 14) +
          l(180, 163, 180, 203, edge, 2.2) +
          t(191, 184, reveal(0) ? '30' : '母液', edge, 14, 'start') +
          arrow(180, 203, 326, 203, edge, 2.2) +
          t(295, 185, reveal(1) ? '排出 10' : '排出', edge, 14) +
          l(180, 203, 81, 203, teal, 2.3) +
          arrow(81, 203, 81, 133, teal, 2.3) +
          t(86, 229, reveal(1) ? '回流 20' : '回流三分之二', teal, 14) +
          t(
            180,
            268,
            done
              ? ['母液带走进料中未进入晶体的盐', '回流盐和排出盐相加为 30', '外来进料等于产品和排出盐量之和'][
                  i
                ]
              : ['结晶器出口分为产品和母液两路', '回流比例按母液里的盐计', '回流在整个流程的边界内循环'][i],
            pine,
            14
          ),
        288
      )
    }
    islandMissions['C24-3'] = {
      title: '晶湾回流槽',
      crew: 'belt',
      brief: '分清晶体中的盐和水，给母液设定回流比例',
      intro:
        '晶湾的水合盐刚刚恢复生产。称量表只写着晶体总重，溶解槽还在等下一批回流的盐。先把盐和水各自的去向算清楚。',
      observe: {
        title: '没有蒸发，液相中的水还会少吗',
        lead: '透明槽密闭冷却，只有一种水合盐晶体析出。图中液面和晶粒只示意相态，忽略蒸发损失。',
        figure: sight,
        steps: [
          {
            prompt: '晶体和母液分离后，与最初的溶液相比，母液中水的质量怎样变化？',
            options: ['减少，部分水进入了晶体', '不变，因为没有水蒸发', '增加，因为溶质减少了'],
            feedback: [
              '溶剂水也可以作为结晶水离开母液。',
              '没有蒸发只排除了一条离开液相的路径。',
              '溶质减少不意味着水会凭空增加。',
            ],
            hints: ['整个密闭槽中的水和液相中的水是不是同一范围？', '观察晶体的组成。'],
            why: '水在整个容器内守恒。晶体含水，分离带走了这部分水。因此母液的溶剂水少于开始时。',
          },
        ],
      },
      operate: {
        title: '调蒸发量、终温和回流阀',
        lead: String.raw`热溶液含盐 $60\,\mathrm{g}$、水 $140\,\mathrm{g}$。先蒸去部分水，热溶液仍未饱和。再冷却至母液饱和，只析出含无水盐 $60\%$、结晶水 $40\%$ 的晶体。图示溶解度按无水盐计。`,
        mount: harborWorkshop({
          goal: '这一批须有 36 克无水盐进入晶体，另有 12 克无水盐随母液返回溶解槽，图中质量最多显示两位小数。',
          controls: [
            { name: '冷却终温', labels: ['10 ℃', '20 ℃', '30 ℃'] },
            { name: '预先蒸发的水', labels: ['0 g', '10 g', '20 g', '30 g'] },
            { name: '母液返回比例', labels: ['25%', '50%', '75%'] },
          ],
          picture: flows,
          meters: (v) => {
            const { crystals, water, salt } = solve(v)
            return [
              ['晶体总重', grams(crystals)],
              ['母液含盐', grams(salt)],
              ['母液含水', grams(water)],
            ]
          },
          check: (v) => {
            const { crystals, back } = solve(v)
            if (Math.abs(0.6 * crystals - 36) > 1e-6)
              return crystals < 60
                ? '晶体中的盐不够。降低溶解度或减少溶剂水，观察能否多析出一些。'
                : '晶体中已经带走太多盐。提高终温或减少预先蒸发的水。'
            if (Math.abs(back - 12) > 1e-6)
              return '晶体的组成和总量合格。返回的是一部分母液，只能把其中的盐计入回流盐量。'
            return true
          },
          hints: [
            '晶体中每 100 克只有 60 克无水盐，先从目标盐量反推晶体总重。',
            '固定一个条件，比较终温和蒸发量怎样改变母液中的溶剂水和盐。',
            '返回盐量等于母液含盐量乘回流比例。改变回流阀不会改变本批已经析出的晶体。',
          ],
          pass: '先蒸发 20 克水，再冷却至 20 ℃，析出 60 克水合晶体，含盐 36 克。母液中还有 24 克盐，其中一半随母液返回，恰为 12 克。',
          submit: '核对两路出料',
        }),
      },
      discover: {
        title: '等分母液，哪一项也跟着等分',
        lead: '回流管另有一批充分混匀的母液。按质量等分成四份，前三份回流，最后一份排出。',
        figure: mixed,
        steps: [
          {
            prompt: '每一份母液中含无水盐多少克？',
            answer: 9,
            unit: 'g',
            feedback: '39 克是每份溶液的质量。',
            hints: ['读出整批母液的无水盐总量。', '各份浓度相同，质量也相同。'],
            why: String.raw`原有无水盐 $36\,\mathrm{g}$，均匀分成四份，每份含盐 $36/4=9\,\mathrm{g}$。`,
          },
          {
            prompt: '从回流管送回工序的无水盐共有多少克？',
            answer: 27,
            unit: 'g',
            feedback: '回流管收到了三份母液。',
            hints: ['分清回流和排出的两条路线。', '确认每份中的含盐量再合计。'],
            why: String.raw`回流三份，送回无水盐 $3\times9=27\,\mathrm{g}$，其余 $9\,\mathrm{g}$ 随最后一份母液排出。`,
          },
        ],
      },
      derive: {
        title: '写出母液里剩余的盐和水',
        lead: String.raw`另有一种水合晶体，无水盐占 $70\%$。原溶液含盐 $66\,\mathrm{g}$、水 $130\,\mathrm{g}$，冷却时水不蒸发。设析出水合晶体 $x$ 克。`,
        figure: scheme,
        steps: [
          {
            prompt: '用克表示，母液中的无水盐为多少？',
            options: ['$66-0.70x$', '$66-x$', '$66-0.30x$'],
            feedback: ['只扣除晶体中属于无水盐的部分。', '晶体的总质量包括结晶水。', '30% 是结晶水的比例。'],
            hints: ['原有的盐分成两部分。', '从原盐总质量中扣去晶体所含的盐。'],
            why: '析出 $x$ 克晶体只带走 $0.70x$ 克盐，母液中剩余 $(66-0.70x)$ 克无水盐。',
          },
          {
            prompt: '若用克表示，母液中的水为多少？',
            options: ['$130-0.30x$', '$130$', '$130-0.70x$'],
            feedback: ['没有蒸发也有水进入晶体。', '还须扣除结晶水。', '70% 是无水盐的质量分数。'],
            hints: ['晶体中除无水盐以外的部分是什么？', '用总质量减去盐的质量。'],
            why: '晶体带走 $x-0.70x=0.30x$ 克水，所以母液中的水为 $(130-0.30x)$ 克。',
          },
          {
            prompt: '终温下，每 100 克水最多溶解 20 克无水盐。母液恰好饱和，求晶体总质量。',
            answer: 62.5,
            decimals: 1,
            unit: 'g',
            feedback: '每 100 克指溶剂水的质量，不能用整份母液质量代替。',
            hints: ['把上两步得到的两个式子分别写在分子和分母。', '饱和母液中无水盐与水的质量比是 1 ∶ 5。'],
            why: String.raw`由 $66-0.70x=0.20(130-0.30x)$，得 $40=0.64x$，所以析出水合晶体 $62.5\,\mathrm{g}$。`,
          },
        ],
      },
      guide: {
        title: '回流算进哪里',
        lead: '另一条生产线已稳定运行，系统中无物料积累。每小时进入结晶器的无水盐有 150 千克，产品带走其中 120 千克。母液中三分之二的盐回到入口，余下全部排出。',
        figure: circuit,
        steps: [
          {
            prompt: '每小时从结晶器进入母液的盐有多少千克？',
            answer: 30,
            unit: 'kg',
            feedback: '先只看结晶器，还没有分流。',
            hints: ['这一小段的出口只有两路。', '进料减去已随产品离开的盐。'],
            why: String.raw`母液每小时含盐 $150-120=30\,\mathrm{kg}$。这里的进料包括新鲜进料和回流。`,
          },
          {
            prompt: '每小时回到入口的盐有多少千克？',
            answer: 20,
            unit: 'kg',
            feedback: '三分之二的分母是母液中含盐量。',
            hints: ['回流的是晶体以外的盐。', '对母液含盐量进行分配。'],
            why: String.raw`回流盐为 $30\times2/3=20\,\mathrm{kg}$，其余 $10\,\mathrm{kg}$ 离开整个流程。`,
          },
          {
            prompt: '每小时实际需要从流程外补入多少千克无水盐？',
            answer: 130,
            unit: 'kg',
            feedback: '内部回流已经计入结晶器进料，不应再当成外来的新鲜进料。',
            hints: ['只看穿过整个工艺边界的进出物料。', '也可从结晶器进料中扣除返回的盐。'],
            why: String.raw`整个流程没有积累，外来盐量等于产品和排出液带走的盐量之和，即 $120+10=130\,\mathrm{kg}$。换看结晶器入口，也有 $150-20=130\,\mathrm{kg}$。`,
          },
        ],
      },
    }
  }

  // C25-1. Quantitative gas absorption. Mass bookkeeping for the
  // workshop is in centigrams to keep the two gains and losses exact.
  {
    const media = ['玻璃珠', '专吸水', '两者都吸']
    const mass = (q) => (q / 100).toFixed(2) + ' g'
    function cartridge(x, y, j, scale = 1) {
      return g(
        x,
        y,
        crisp(
          r(-68, -7, 136, 14, glass) +
            r(-68, -5, 136, 10, clear) +
            r(-68, 2, 136, 2, rim) +
            r(-53, -21, 106, 42, glass) +
            r(-52, -19, 104, 38, clear) +
            rep(2, (k) =>
              g(k ? 44 : -56, -17, panel(0, 0, 12, 34, 'slate') + r(4, 3, 2, 28, light) + hardware(6, 19))
            ) +
            r(-42, -16, 84, 32, '#e1eeeb') +
            rep(3, (u) =>
              rep(8, (k) =>
                ball(-36 + k * 10 + (u % 2) * 3, -10 + u * 10, 4.8, ['slate', 'azure', 'ochre'][j])
              )
            ) +
            r(-39, -16, 51, 2.6, white) +
            r(18, -16, 18, 2.6, white) +
            tint(0.25, r(-41, 12, 82, 5, glass))
        ),
        0,
        scale
      )
    }
    function observed(_, done) {
      return plate(
        '混合气流含二氧化碳、水蒸气及氮气。吸收管能吸收前两种，质量从 53.64 克增至 54.36 克。' +
          (done ? '总增重包括水蒸气。' : ''),
        port(88, true) +
          cartridge(169, 56, 2, 1.18) +
          arrow(16, 56, 83, 56, pine, 2.5) +
          arrow(254, 56, 289, 56, pine, 2.5) +
          t(180, 125, '能吸收 CO₂ 和 H₂O，不能吸收 N₂', ink, 15) +
          ['53.64 g', '54.36 g']
            .map((s, j) => {
              const x = j ? 277 : 83
              return (
                screen(x - 57, 148, 114, 48, 'slate') +
                t(x, 178, s, ivory, 16) +
                t(x, 219, j ? '通气后' : '通气前', edge, 14)
              )
            })
            .join('') +
          arrow(151, 172, 209, 172, teal, 2.2) +
          t(180, 257, done ? '0.72 g 是两种物质的总质量' : '气体未经干燥就进入了这支管', pine, 14),
        276
      )
    }
    function splitMass([a, b, c]) {
      let water = c ? 54 : 45,
        carbon = c ? 132 : 110
      const caught = [a, b].map((j) => {
        const gain = [j ? water : 0, j === 2 ? carbon : 0]
        water -= gain[0]
        carbon -= gain[1]
        return gain
      })
      return { caught, out: water + carbon, hold: c ? 0 : 31 }
    }
    function arrange(v, done) {
      const { caught, out, hold } = splitMass(v)
      return plate(
        '自左往右通气。' +
          caught
            .map(([h, c], j) => ['甲', '乙'][j] + '管吸收水 ' + mass(h) + '，二氧化碳 ' + mass(c) + '。')
            .join('') +
          '尾气带走 ' +
          mass(out) +
          '，前段滞留 ' +
          mass(hold) +
          '。',
        badge(180, 25, '原气中 H₂O 0.54 g、CO₂ 1.32 g', 269) +
          arrow(17, 71, 39, 71, teal, 2) +
          arrow(148, 71, 212, 71, teal, 2) +
          arrow(321, 71, 344, 71, teal, 2) +
          rep(2, (j) => {
            const x = 94 + 172 * j
            return (
              cartridge(x, 71, v[j], 0.8) +
              t(x, 117, ['甲　', '乙　'][j] + media[v[j]], ink, 14) +
              screen(x - 77, 133, 154, 91, 'slate', paper) +
              rep(2, (k) => {
                const y = 163 + k * 34
                return (
                  t(x - 60, y, ['H₂O', 'CO₂'][k], edge, 14, 'start') +
                  t(x + 58, y, mass(caught[j][k]), ink, 15, 'end')
                )
              })
            )
          }) +
          t(180, 252, '前段滞留 ' + mass(hold) + '　尾气带出 ' + mass(out), edge, 14) +
          lamp(31, 285, done) +
          t(191, 290, '此表只记录水和二氧化碳的质量', pine, 14),
        309
      )
    }
    function comparable(i, done) {
      const wet = i ? '0.11 g' : '0.16 g',
        held = i ? '0.11 g' : '0.06 g'
      return plate(
        '与真实的二氧化碳质量相比，吸入水 ' +
          wet +
          '，漏收二氧化碳 ' +
          held +
          '。' +
          (done ? (i ? '两项影响恰好抵消。' : '合计偏高 0.10 克。') : ''),
        badge(180, 24, '称量管把水也留了下来', 246) +
          cartridge(180, 88, 2) +
          rep(2, (j) => {
            const x = 88 + 184 * j
            return (
              arrow(j ? 226 : x, j ? 106 : 136, j ? x : 134, j ? 136 : 106, j ? brick : blue, 2) +
              t(x, 165, j ? '漏收 CO₂' : '吸入 H₂O', ink, 15) +
              t(x, 199, j ? held : wet, j ? brick : blue, 16)
            )
          }) +
          t(
            180,
            238,
            done
              ? i
                ? '读数看似正确，两处误差依然存在'
                : '水多计的质量大于 CO₂ 漏计的质量'
              : '把全部增重当作 CO₂ 的质量',
            pine,
            14
          ),
        257
      )
    }
    function account(i, done) {
      const kept = i > 0 || done
      return plate(
        '生成二氧化碳 1.32 克，漏收 0.22 克，称量管还吸收了 0.09 克水。' +
          (kept ? '吸收二氧化碳 1.10 克。' : '') +
          (i && done ? '称量管增重 1.19 克。' : ''),
        badge(180, 26, '生成 CO₂ 1.32 g', 188) +
          panel(30, 59, 250, 32, 'jade') +
          panel(280, 59, 50, 32, 'slate') +
          label(155, 80, kept ? '吸收 CO₂ 1.10 g' : '吸收的 CO₂', ink, 15) +
          arrow(305, 96, 305, 121, edge, 2) +
          t(330, 142, '漏收 0.22 g', edge, 14, 'end') +
          (i
            ? arrow(155, 96, 155, 154, teal, 2) +
              panel(30, 158, 250, 32, 'jade') +
              panel(280, 158, (250 * 0.09) / 1.1, 32, 'azure') +
              label(155, 179, '称量管中 CO₂', ink, 14) +
              t(290, 216, '另有水 0.09 g', blue, 14)
            : t(180, 194, '另有 0.09 g 水进入并留在称量管中', blue, 14)) +
          t(
            180,
            254,
            done
              ? i
                ? '管内共增加 1.10 ＋ 0.09 = 1.19 g'
                : 'CO₂ 分成两份，先减去未吸收的部分'
              : i
                ? '称量管中的两种物质怎样合计？'
                : '先只看第一行，把 CO₂ 记清楚',
            pine,
            14
          ),
        273
      )
    }
    function hydrate(i, done) {
      if (!i)
        return plate(
          '样品质量 2.070 克。吸水管质量从 45.231 到 46.041 克。二氧化碳吸收管从 62.913 到 63.573 克。' +
            (done ? '吸水管增重 0.810 克。' : ''),
          badge(180, 25, '2.070 g 样品放出的气体依次通过', 277) +
            rep(2, (j) => {
              const x = 91 + 178 * j
              return (
                cartridge(x, 77, j + 1, 0.87) +
                t(x, 125, j ? '只收到 CO₂' : '只收到 H₂O', ink, 15) +
                t(x, 162, (j ? '62.913' : '45.231') + ' g', edge, 15) +
                arrow(x, 176, x, 198, teal, 2) +
                t(x, 224, (j ? '63.573' : '46.041') + ' g', ink, 15)
              )
            }) +
            arrow(155, 77, 205, 77, teal, 2.3) +
            t(
              180,
              261,
              done ? '第一管增重 46.041 − 45.231 = 0.810 g' : '两支管各有通气前、通气后两次读数',
              pine,
              14
            ),
          280
        )
      if (i === 1)
        return plate(
          '每一份碳酸镁对应一份二氧化碳以及待求份数的水。水有 0.810 克，二氧化碳有 0.660 克。' +
            (done ? '水与二氧化碳物质的量之比为三比一。' : ''),
          badge(180, 25, 'MgCO₃·xH₂O　→　MgO ＋ CO₂ ＋ xH₂O', 311) +
            rep(2, (j) => {
              const x = 88 + j * 184
              return (
                t(x, 78, j ? 'CO₂  0.660 g' : 'H₂O  0.810 g', ink, 15) +
                arrow(x, 93, x, 147, teal, 2) +
                t(x + 17, 125, j ? '÷ 44' : '÷ 18', edge, 14, 'start') +
                t(x, 178, done ? (j ? '0.0150 mol' : '0.0450 mol') : '物质的量', ink, 15) +
                (done ? atoms(x, 205, j ? 1 : 3, j ? 'ochre' : 'azure', 8, 20) : '')
              )
            }) +
            t(180, 256, done ? '水与 CO₂ 的物质的量之比为 3 ∶ 1' : '取摩尔质量的单位为 g/mol', pine, 14),
          275
        )
      return plate(
        '样品 2.070 克分成氧化镁、二氧化碳 0.660 克和水 0.810 克三部分。' +
          (done ? '剩余氧化镁为 0.600 克。' : ''),
        badge(180, 27, '样品全部转化，核对固体质量', 255) +
          crate(180, 107, 155, 54, 'slate') +
          label(180, 86, '2.070 g', ink, 16) +
          arrow(180, 120, 180, 153, teal, 2.3) +
          rep(3, (j) => {
            const x = 67 + j * 113
            return (
              t(x, 183, ['MgO', 'CO₂', 'H₂O'][j], ink, 16) +
              t(x, 220, [done ? '0.600 g' : '？', '0.660 g', '0.810 g'][j], j ? edge : teal, 15)
            )
          }) +
          t(180, 262, done ? '0.600 ＋ 0.660 ＋ 0.810 = 2.070 g' : '分解过程中没有引入其他物质', pine, 14),
        281
      )
    }
    islandMissions['C25-1'] = {
      title: '潮雾称量室',
      crew: 'cell',
      brief: '重新装配吸收管，分开测出水和二氧化碳的质量',
      intro:
        '风暴打乱了称量室的吸收管。两种气体共用一张称量单，矿样就无法验收。先用已知组成的气样调试，再分析送来的晶体。',
      observe: {
        title: '天平记录了谁的质量',
        lead: String.raw`湿润的混合气只含 $\ce{CO2}$、$\ce{H2O}$ 蒸气和氮气。吸收管能完全吸收前两种。`,
        figure: observed,
        steps: [
          {
            prompt: '这支管增重 0.72 克。能直接把它记作二氧化碳的质量吗？',
            options: ['不能，管内还留有气样带来的水', '能，水蒸气没有质量', '不能，氮气也全部留在管内'],
            feedback: [
              '需要区分两种被吸收的物质。',
              '水蒸气也由有质量的分子组成。',
              '根据图中条件，氮气未被吸收。',
            ],
            hints: ['先确认哪些物质随气流离开。', '每一种留在称量管内的物质都会增加读数。'],
            why: String.raw`这 $0.72\,\mathrm{g}$ 是水与二氧化碳的质量之和。没有分开称量，便无法知道其中多少是 $\ce{CO2}$。`,
          },
        ],
      },
      operate: {
        title: '在同一条气路上分开称量',
        lead: '模拟管有三种填料。玻璃珠不吸收气体，第二种只吸水，第三种把水和二氧化碳都吸收。吸收容量充足。若立即停气，两种气体各有六分之一滞留在前段。',
        mount: harborWorkshop({
          goal: '气样先过甲管，再过乙管。使每管分别只收到一种物质，且没有漏收。各管增重以克计。',
          controls: [
            { name: '甲管填料', labels: media, start: 2 },
            { name: '乙管填料', labels: media },
            { name: '收尾操作', labels: ['立即停气', '洁净干燥氮气赶尽'] },
          ],
          picture: arrange,
          meters: (v) => {
            const { caught, hold, out } = splitMass(v)
            return [
              ['甲管增重', mass(caught[0][0] + caught[0][1])],
              ['乙管增重', mass(caught[1][0] + caught[1][1])],
              ['管路滞留', mass(hold)],
              ['尾气损失', mass(out)],
            ]
          },
          check: (v) => {
            const { caught, out, hold } = splitMass(v)
            if (caught.some(([h, c]) => h && c))
              return '有一支管同时留住了两种气体。先设法让第一支管只吸走其中一种。'
            if (out) return '尾气中还有待称量的物质。检查两种填料各自能截留什么。'
            if (hold) return '两支管已经分工，入口一侧却还有气样未送进来。看看收尾操作。'
            return true
          },
          hints: [
            '先看甲管。若两种都吸收，乙管能收到什么？',
            '甲管只截留一种，乙管应能吸收余下的那一种。',
            '再看两支管的增重之和，和原气中应收的总质量比较。',
          ],
          pass: '甲管吸尽水后，乙管虽然也能吸水，实际只收到二氧化碳。最后用干燥洁净的氮气把气样全部送入吸收管。',
          submit: '复核气路',
        }),
      },
      discover: {
        title: '两处误差可能相互抵消吗',
        lead: '若只测二氧化碳，水进入称量管并被截留会多计质量，部分二氧化碳漏收会少计质量。以下两次都只有这两项误差。',
        figure: comparable,
        steps: [
          {
            prompt: '按第一组记录，测得的二氧化碳质量怎样偏离真值？',
            options: ['偏高 0.10 克', '偏高 0.22 克', '偏低 0.10 克'],
            feedback: [
              '多计与少计的质量方向相反。',
              '两项误差不能都当成增重。',
              '多计的水比漏收的二氧化碳重。',
            ],
            hints: ['给多计的质量记正号，漏计的质量记负号。', '把两项带符号的质量相加。'],
            why: String.raw`相对真值，水带来 $+0.16\,\mathrm{g}$，漏收带来 $-0.06\,\mathrm{g}$，故净偏差为 $+0.10\,\mathrm{g}$。`,
          },
          {
            prompt: '第二组测量值恰好等于真值，能据此证明干燥和吸收都合格吗？',
            options: [
              '不能，两项误差恰好等大反向',
              '能，只要总数正确就说明各环节正确',
              '能，漏收的气体会变成水',
            ],
            feedback: [
              '仅靠总增重无法判断两个环节各自是否合格。',
              '检查两项记录是否都为零。',
              '两种质量的数值恰好相同，气体没有互相转化。',
            ],
            hints: ['第二组两项质量各是多少？', '回到两个环节逐项检查，是否发生了漏收？'],
            why: '水多计的质量正好抵消二氧化碳少计的质量。换一份含水量不同的气样，这种巧合就未必出现。',
          },
        ],
      },
      derive: {
        title: '把吸收与漏收分开列账',
        lead: '一个样品共放出 1.32 克二氧化碳，其中有 0.22 克未进入称量管。管内还吸收了 0.09 克水。无其他质量变化。',
        figure: account,
        steps: [
          {
            prompt: '称量管实际吸收了多少克二氧化碳？',
            answer: 1.1,
            unit: 'g',
            decimals: 2,
            feedback: '先只跟踪二氧化碳，水暂不计入。',
            hints: ['二氧化碳总共只有吸收和漏收两种去向。', '总量减去漏收量，才是称量管内的量。'],
            why: String.raw`吸收的 $\ce{CO2}$ 为 $1.32-0.22=1.10\,\mathrm{g}$。`,
          },
          {
            prompt: '天平显示的称量管增重是多少克？',
            answer: 1.19,
            unit: 'g',
            decimals: 2,
            feedback: '称量时水还留在管内。',
            hints: ['先找出管内已经收集的二氧化碳质量。', '再加上额外进入的水。'],
            why: String.raw`称量管增重为 $1.10+0.09=1.19\,\mathrm{g}$。反推时要先扣水、再补漏收的量，所以真实生成量为 $1.19-0.09+0.22=1.32\,\mathrm{g}$。`,
          },
        ],
      },
      guide: {
        title: '从两次增重认出水合物',
        lead: String.raw`纯净的 $\ce{MgCO3}\cdot x\ce{H2O}$ 完全分解，只得到氧化镁、水和二氧化碳。两种气体分别定量吸收，称量无干扰。`,
        figure: hydrate,
        steps: [
          {
            prompt: '样品放出了多少克水？',
            answer: 0.81,
            unit: 'g',
            decimals: 3,
            feedback: '先认准只收到水的那支管，比较它自身的前后质量。',
            hints: ['两支管原来的质量不同。', '第一支管通气后的质量减去通气前的质量。'],
            why: String.raw`第一管增重 $46.041-45.231=0.810\,\mathrm{g}$，第二管增重 $63.573-62.913=0.660\,\mathrm{g}$，分别对应水和二氧化碳。`,
          },
          {
            prompt: String.raw`水和二氧化碳的摩尔质量分别取 $18$ 和 $44\,\mathrm{g/mol}$。求水合物中 $x$ 的值。`,
            answer: 3,
            unit: '',
            feedback: '化学式中下标的比例要用物质的量之比。',
            hints: [
              '一个化学式单位给出一个二氧化碳分子。',
              '分别用质量除以摩尔质量，再求水和二氧化碳的物质的量之比。',
            ],
            why: String.raw`$n(\ce{H2O})=0.810/18=0.0450\,\mathrm{mol}$，$n(\ce{CO2})=0.660/44=0.0150\,\mathrm{mol}$。两者之比为 $3:1$，即 $x=3$。`,
          },
          {
            prompt: '若原样质量为 2.070 克，分解后剩下多少克固体？',
            answer: 0.6,
            decimals: 3,
            unit: 'g',
            feedback: '两种气体的质量都要扣除。',
            hints: ['固体产物只有氧化镁。', '原样质量减去两支管的总增重。'],
            why: String.raw`按质量守恒，$m(\ce{MgO})=2.070-0.810-0.660=0.600\,\mathrm{g}$。也可用 $0.0150\,\mathrm{mol}$ 乘以氧化镁的摩尔质量核对。`,
          },
        ],
      },
    }
  }

  // C25-2. The small windows use the actual burette scale. A quadratic
  // meniscus with ends 5 px above the reading and control point 5 px
  // below it has its lowest point exactly at the intended value.
  {
    const deep = '#37467f'
    function windowAt(x, y, start, read) {
      const h = 12 + (read - start) * 120
      return g(
        x,
        y,
        crisp(
          r(-32, 0, 64, 144, glass) +
            r(-30, 0, 60, 144, clear) +
            r(-28, 0, 2, 144, rim) +
            r(26, 0, 2, 144, rim)
        ) +
          f(`M-29 ${h - 5}Q0 ${h + 5} 29 ${h - 5}V144H-29Z`, colors.water) +
          p(`M-29 ${h - 5}Q0 ${h + 5} 29 ${h - 5}`, teal, 1.7) +
          r(-23, 3, 3, 134, white) +
          r(26, 2, 2, 140, rim) +
          rep(11, (j) => {
            const z = 12 + j * 12
            return (
              l(j % 5 ? 17 : 7, z, 31, z, edge, j % 5 ? 1.1 : 1.6) +
              (j % 5 ? '' : t(39, z + 5, (start + j * 0.1).toFixed(1), ink, 14, 'start'))
            )
          }) +
          dash(-51, h, 7, h, brick, 1.1, '3 3') +
          f(`M-55 ${h - 4}l8 4l-8 4Z`, brick)
      )
    }
    function readingPair(a, b, done, title, caption) {
      return plate(
        title,
        badge(180, 24, '无色标准液　每小格 0.1 mL', 244) +
          rep(2, (j) => {
            const x = 78 + 177 * j,
              q = j ? b : a
            return (
              windowAt(x, 48, Math.floor(q), q) +
              t(x + 12, 219, (j ? '末读数' : '初读数') + (done ? ' ' + q.toFixed(2) + ' mL' : ''), ink, 14)
            )
          }) +
          t(180, 255, caption, pine, 14),
        274
      )
    }
    function inspect(_, done) {
      return readingPair(
        0.35,
        21.65,
        done,
        '滴定管两段刻度的局部图，从上到下读数增大。初读数在 0.3 和 0.4 之间，末读数在 21.6 和 21.7 之间。' +
          (done ? '两次读数相差 21.30 毫升。' : ''),
        done ? '21.65 − 0.35 = 21.30 mL' : '虚线与凹液面最低处相切'
      )
    }
    // The iodine charge is .01005 mmol per mL and the standard solution
    // contains .02000 mmol thiosulfate per mL. Unit below is 0.001 mL.
    function trial([a, b, c]) {
      const aliquot = [10, 20, 25][a],
        base = [10, 20, 25][b] * 1000
      const target = 1005 * aliquot,
        last = base + 50 * c
      return { aliquot, before: last - 50, after: last, target }
    }
    const ml = (thousandths) => (thousandths / 1000).toFixed(2) + ' mL'
    function compare(v, done) {
      const { aliquot, before, after, target } = trial(v)
      return plate(
        '取碘液 ' +
          aliquot +
          ' 毫升。' +
          [before, after]
            .map(
              (q, j) =>
                (j ? '最后一滴后' : '最后一滴前') +
                '累计滴入 ' +
                ml(q) +
                '，' +
                (q >= target ? '无蓝色。' : '仍有蓝色。')
            )
            .join(''),
        badge(180, 26, '移取碘液 ' + aliquot + '.00 mL　均已振荡', 253) +
          [before, after]
            .map((q, j) => {
              const x = 90 + 180 * j,
                blue = q < target
              return (
                t(x, 68, j ? '最后一滴后' : '最后一滴前', ink, 14) +
                conical(x, 163, blue ? deep : colors.water, 1.08) +
                t(x, 199, ml(q), ink, 15) +
                t(x, 230, blue ? '仍有蓝色' : '无蓝色', blue ? plum : teal, 15)
              )
            })
            .join('') +
          droplet(180, 105, 'water', 0.85) +
          arrow(137, 125, 223, 125, teal, 2) +
          bench(164, 308, 26) +
          lamp(39, 265, done) +
          t(189, 270, '数值为累计加入的标准液体积', edge, 14),
        289
      )
    }
    function detect(i, done) {
      if (!i)
        return plate(
          '同一份碘液，累计加入标准液 17.10 毫升时仍有蓝色。17.15 毫升与 17.20 毫升时均无蓝色。' +
            (done ? '第一次无蓝色为 17.15 毫升。' : ''),
          badge(180, 24, '相邻两次记录只差一滴', 230) +
            rep(3, (j) => {
              const x = 65 + j * 115
              return (
                conical(x, 136, j ? colors.water : deep, 1.12) +
                t(x, 171, (17.1 + j * 0.05).toFixed(2) + ' mL', ink, 14) +
                t(x, 200, j ? '无蓝色' : '有蓝色', j ? teal : plum, 14) +
                (done && j === 1 ? arrow(x, 38, x, 51, pine, 2.4) + badge(x, 234, '终点', 66) : '')
              )
            }) +
            bench(136, 332, 14) +
            t(
              180,
              266,
              done ? '再滴一滴也无蓝色，但已超过终点' : '每次均充分振荡，蓝色消失后未恢复',
              pine,
              14
            ),
          285
        )
      return plate(
        '同一份碘液若滴入过量的硫代硫酸钠，滴入标准液与实际反应的量有何不同？' +
          (done ? '有一部分未反应，按总量计算会高估原碘量。' : ''),
        badge(180, 24, '计量点与继续滴加', 201) +
          t(147, 72, '反应所需', ink, 15) +
          t(297, 72, '额外一滴', brick, 14) +
          panel(30, 91, 235, 32, 'jade') +
          panel(265, 91, 65, 32, 'ochre') +
          arrow(147, 140, 147, 169, teal, 2) +
          arrow(297, 140, 297, 169, brick, 2) +
          t(147, 195, '已与碘反应', edge, 14) +
          t(297, 195, done ? '过量' : '？', brick, 15) +
          t(180, 234, '分段示意，不按实际体积比', edge, 14) +
          t(180, 266, done ? '把过量的一滴也算进去，结果偏高' : '能把两段都算成反应消耗的量吗？', pine, 14),
        285
      )
    }
    function iodine(i, done) {
      const shown = i || done
      return plate(
        '过量碘离子与铁离子反应生成亚铁离子和碘。碘再与硫代硫酸根反应。' +
          (shown ? '两个铁离子对应一个碘分子。' : '') +
          (i && done ? '一个碘分子对应两个硫代硫酸根。' : ''),
        badge(180, 25, '沿着碘的生成和消耗换算', 249) +
          t(72, 73, shown ? '2Fe³⁺' : 'Fe³⁺', ink, 17) +
          t(72, 160, shown ? '2Fe²⁺' : 'Fe²⁺', ink, 17) +
          arrow(72, 88, 72, 137, teal, 2.1) +
          t(277, 73, '2I⁻', ink, 17) +
          arrow(277, 88, 277, 137, teal, 2.1) +
          t(277, 160, 'I₂', ink, 17) +
          arrow(232, 111, 118, 111, brick, 2.2) +
          t(175, 98, shown ? '2e⁻' : '电子', brick, 15) +
          (i
            ? arrow(237, 190, 123, 190, teal, 2.2) +
              t(184, 213, '滴定消耗', teal, 14) +
              t(70, 196, done ? '2S₂O₃²⁻' : 'S₂O₃²⁻', ink, 16) +
              t(279, 196, 'I₂', ink, 14)
            : t(180, 212, '每个 Fe³⁺ 接受一个电子', edge, 14)) +
          t(
            180,
            254,
            done
              ? i
                ? '2 mol Fe³⁺ 对应 2 mol S₂O₃²⁻'
                : '两个碘离子共失两个电子'
              : i
                ? '溯源时，以 I₂ 连接前后两个反应'
                : '先由 2I⁻ 形成一个 I₂，再配平电子',
            pine,
            14
          ),
        273
      )
    }
    function sample(i, done) {
      if (!i)
        return readingPair(
          0.62,
          18.22,
          done,
          '初读数在 0.6 和 0.7 之间，末读数在 18.2 和 18.3 之间，虚线均距上一个小格两成格长。' +
            (done ? '用量 17.60 毫升。' : ''),
          done ? '18.22 − 0.62 = 17.60 mL' : '两处液面均在上一小格刻度下方 0.02 mL'
        )
      if (i === 1)
        return plate(
          '取十毫升待测液，滴定耗去 0.0500 摩尔每升的标准液 17.60 毫升。' +
            (done ? '消耗硫代硫酸根 0.880 毫摩尔。' : ''),
          badge(180, 26, '先只看移取的一份', 190) +
            burette(92, 56, 104, 0.54, true, 'water', true) +
            conical(92, 245, colors.water, 0.9) +
            shelf(41, 245, 143, 7, 'slate') +
            t(157, 87, '硫代硫酸钠标准液', ink, 15, 'start') +
            t(157, 123, '0.0500 mol/L', edge, 15, 'start') +
            t(157, 157, '17.60 mL', edge, 15, 'start') +
            t(157, 216, done ? '0.880 mmol S₂O₃²⁻' : 'S₂O₃²⁻ 的物质的量', pine, 15, 'start') +
            t(180, 283, '数值上 1 mol/L = 1 mmol/mL', pine, 14),
          302
        )
      const whole = i === 3
      return plate(
        '原样定容至 100.0 毫升，移取 10.00 毫升。这份溶液对应 0.880 毫摩尔硫代硫酸根。' +
          (whole || done ? '小份含铁离子 0.880 毫摩尔。' : '') +
          (whole && done ? '原样共含铁离子 8.80 毫摩尔。' : ''),
        badge(180, 24, '定容并混匀后按体积取样', 237) +
          volumetric(75, 164, 'ferric', 0.96) +
          arrow(122, 118, 212, 118, teal, 2.2) +
          conical(269, 164, colors.ferric, 1) +
          shelf(24, 164, 329, 7, 'slate') +
          t(75, 201, '100.0 mL', ink, 15) +
          t(269, 201, '10.00 mL', ink, 15) +
          t(75, 230, whole && done ? '8.80 mmol' : '原样中 Fe³⁺', edge, 14) +
          t(269, 230, whole || done ? '0.880 mmol' : '小份中 Fe³⁺', edge, 14) +
          t(
            180,
            272,
            whole
              ? done
                ? '总量是小份的 10 倍'
                : '同一溶液，溶质的物质的量与体积成正比'
              : done
                ? '小份中 Fe³⁺ 与 S₂O₃²⁻ 等物质的量'
                : '消耗 0.880 mmol S₂O₃²⁻',
            pine,
            14
          ),
        291
      )
    }
    islandMissions['C25-2'] = {
      title: '蓝潮分析台',
      crew: 'cell',
      brief: '截取蓝色刚好消失的一滴，核对铁盐的含量',
      intro:
        '分析台修复后，记录仪只留下颜色和滴定管刻度。先校准终点判断，再从送检的一小份溶液推回整批铁盐中的铁离子含量。',
      observe: {
        title: '从哪一个刻度开始计量',
        lead: '滴定管里的标准液无色。图中放大了初、末液面附近的刻度，读数保留到百分之一毫升。尖嘴内始终充满液体。',
        figure: inspect,
        steps: [
          {
            prompt: '从滴定管放出的标准液有多少毫升？',
            answer: 21.3,
            decimals: 2,
            unit: 'mL',
            feedback: '初始液面不在零刻度。先分别读出两次液面位置。',
            hints: [
              '刻度自上而下增大，红色虚线对准凹液面的最低处。',
              '两条虚线都在相邻小格的正中间，估读到百分位。',
              '用末读数减初读数。',
            ],
            why: String.raw`初读数为 $0.35\,\mathrm{mL}$，末读数为 $21.65\,\mathrm{mL}$。流出体积是两次读数之差，即 $21.30\,\mathrm{mL}$。`,
          },
        ],
      },
      operate: {
        title: '找到蓝色第一次消失的那一滴',
        lead: '用硫代硫酸钠标准液滴定同一批碘液。用淀粉指示终点，图中只表示有无蓝色，忽略液量变化。每滴 0.05 毫升，两瓶图表示同一次滴定加入最后一滴前后。',
        mount: harborWorkshop({
          goal: '选择移取的碘液体积，再调节标准液的累计用量，使终点用量在 19 至 21 毫升之间。终点为振荡后蓝色刚好消失且不再恢复。',
          controls: [
            { name: '移取碘液', labels: ['10.00 mL', '20.00 mL', '25.00 mL'] },
            { name: '标准液整毫升数', labels: ['10', '20', '25'] },
            { name: '再加几滴（每滴 0.05 mL）', labels: ['0', '1', '2', '3', '4'] },
          ],
          picture: compare,
          meters: (v) => {
            const { aliquot, before, after, target } = trial(v)
            return [
              ['移取碘液', aliquot.toFixed(2) + ' mL'],
              ['前一滴后', ml(before)],
              ['本滴后', ml(after)],
              ['振荡后', after >= target ? '无蓝色' : '有蓝色'],
            ]
          },
          check: (v) => {
            const { before, after, target } = trial(v)
            if (after < target) return '振荡后仍有蓝色。标准液还没有消耗完碘，试试再加或减小移取量。'
            if (before >= target)
              return '加最后一滴前已经没有蓝色，说明终点已过。减少标准液用量，找回前一滴仍有蓝色的时刻。'
            if (after < 19000 || after > 21000)
              return '颜色变化已经合适。要把用量调进指定范围，还需改变移取的碘液体积。'
            return true
          },
          hints: [
            '先固定移取量，只改变标准液的用量，观察两瓶的颜色。',
            '终点应是左瓶还有蓝色、右瓶蓝色刚消失。',
            '同一批碘液移取得越多，需要的标准液也越多。',
          ],
          pass: '移取 20.00 毫升碘液时，累计滴到 20.05 毫升仍有蓝色，到 20.10 毫升首次无蓝色。终点落在指定范围内。',
          submit: '保存终点',
        }),
      },
      discover: {
        title: '无蓝色就一定到了终点吗',
        lead: '计量点指反应物恰好按方程式完全反应的时刻。终点则用可观察的变化判断，两者应尽量接近。',
        figure: detect,
        steps: [
          {
            prompt: '另一组滴定中，应记录多少毫升为终点用量？',
            answer: 17.15,
            decimals: 2,
            unit: 'mL',
            feedback: '记录颜色第一次稳定消失时的体积。',
            hints: ['相邻记录之间只加了一滴。', '判断每幅无蓝色的图对应的前一滴是否还有蓝色。'],
            why: String.raw`$17.10\,\mathrm{mL}$ 时仍有蓝色，到 $17.15\,\mathrm{mL}$ 首次稳定消失。再滴一滴不会使碘重新出现。`,
          },
          {
            prompt: '若实际滴过了计量点，却把滴入的全部标准液都用于换算，碘的测定结果如何？',
            options: ['偏高', '偏低', '不变，因为终点后溶液无蓝色'],
            feedback: [
              '多滴的标准液也被计入了用量。',
              '测量体积超过了恰好反应所需的体积。',
              '无蓝色时还可能有过量的标准液。',
            ],
            hints: [
              '多出的那部分标准液能与已经耗尽的碘反应吗？',
              '标准液浓度一定时，反推出的碘的量与记录体积如何变化？',
            ],
            why: '计量点后滴入的标准液未与碘反应。若仍把它算成有效消耗，反推出的碘的量就偏大。',
          },
        ],
      },
      derive: {
        title: '用碘连接两次反应',
        lead: String.raw`测铁时，$\ce{Fe^3+}$ 氧化过量的 $\ce{I-}$，自身变成 $\ce{Fe^2+}$。再用 $\ce{I2 + 2S2O3^2- -> 2I- + S4O6^2-}$ 测出生成的碘。两步均视为定量反应。`,
        figure: iodine,
        steps: [
          {
            prompt: '生成 1 摩尔碘分子时，消耗多少摩尔铁离子？',
            answer: 2,
            unit: 'mol',
            feedback: '每形成一个碘分子，参与的是两个碘离子。',
            hints: ['每个碘离子变成零价碘时失去一个电子。', '每个铁离子变为亚铁离子只得一个电子。'],
            why: String.raw`$\ce{2Fe^3+ + 2I- -> 2Fe^2+ + I2}$。形成 $1\,\mathrm{mol}$ 碘分子转移 $2\,\mathrm{mol}$ 电子，恰好需要 $2\,\mathrm{mol}$ 铁离子接受。`,
          },
          {
            prompt: '测定 2 摩尔铁离子所生成的碘，共需多少摩尔硫代硫酸根？',
            answer: 2,
            unit: 'mol',
            feedback: '先看这份铁离子能生成多少碘，再查滴定反应的系数。',
            hints: ['上一问已经找到铁离子与碘的对应关系。', '每摩尔碘恰好消耗两摩尔硫代硫酸根。'],
            why: String.raw`换算关系为 $2\,\mathrm{mol}\ \ce{Fe^3+}\sim 1\,\mathrm{mol}\ \ce{I2}\sim 2\,\mathrm{mol}\ \ce{S2O3^2-}$。前后两个“2”相互抵消。`,
          },
        ],
      },
      guide: {
        title: '从一份样液还原送检总量',
        lead: String.raw`一份铁盐样品定容至 $100.0\,\mathrm{mL}$，移取 $10.00\,\mathrm{mL}$ 按前述方法测定。标准液浓度为 $0.0500\,\mathrm{mol/L}$，无其他反应和空白消耗，终点视为计量点。`,
        figure: sample,
        steps: [
          {
            prompt: '消耗标准液多少毫升？',
            answer: 17.6,
            decimals: 2,
            unit: 'mL',
            feedback: '两次液面都略低于上一条小刻度线。',
            hints: ['虚线距较小读数一侧的刻线都是 0.02 毫升。', '两次估读的末位数字相同。'],
            why: String.raw`标准液用量 $V=18.22-0.62=17.60\,\mathrm{mL}$。`,
          },
          {
            prompt: '该次消耗的硫代硫酸根有多少毫摩尔？',
            answer: 0.88,
            decimals: 3,
            unit: 'mmol',
            feedback: '注意题目要求以毫摩尔表示。',
            hints: ['先让标准液的浓度单位与体积单位相配。', '摩尔每升与毫摩尔每毫升的数值相同。'],
            why: String.raw`$n(\ce{S2O3^2-})=0.0500\times 17.60=0.880\,\mathrm{mmol}$。`,
          },
          {
            prompt: '移取的那一份溶液含多少毫摩尔铁离子？',
            answer: 0.88,
            decimals: 3,
            unit: 'mmol',
            feedback: '生成碘和滴定碘有两次换算。',
            hints: ['先从硫代硫酸根反推碘的量。', '再由碘反推铁离子的量。'],
            why: String.raw`先得 $n(\ce{I2})=0.440\,\mathrm{mmol}$，再得 $n(\ce{Fe^3+})=0.880\,\mathrm{mmol}$，与消耗的硫代硫酸根等物质的量。`,
          },
          {
            prompt: '送检的原样共含多少毫摩尔铁离子？',
            answer: 8.8,
            decimals: 2,
            unit: 'mmol',
            feedback: '上一问只计算了移出的一小份。',
            hints: ['定容混匀后各处浓度相同。', '总体积是移取体积的多少倍？'],
            why: String.raw`$n_{\mathrm{总}}=0.880\times\dfrac{100.0}{10.00}=8.80\,\mathrm{mmol}$。放大倍数来自取样，和反应系数无关。`,
          },
        ],
      },
    }
  }

  // C25-3. The six runs supply observed crossing times, not an assumed
  // rate law. No points are extrapolated beyond the 75 s record.
  {
    const ext = ['#4374ae', '#72abd0', '#c4e5ec']
    function reader(x, y, c) {
      return g(
        x,
        y,
        panel(-39, -35, 78, 72, 'slate') +
          r(-33, -30, 66, 60, night) +
          r(-8, 25, 16, 11, ink) +
          panel(-22, 30, 44, 7, 'slate') +
          crisp(
            r(-16, -48, 32, 69, glass) +
              r(-14, -46, 28, 65, clear) +
              r(-13, -28, 26, 46, c) +
              r(-11, -40, 3, 52, white) +
              r(10, -42, 2, 57, shade) +
              r(-12, -31, 24, 2, white) +
              panel(-19, -52, 38, 9, 'slate') +
              panel(-32, -15, 11, 27, 'ochre') +
              panel(21, -15, 11, 27, 'jade')
          ) +
          l(-21, -1, 21, -1, sun, 2.2) +
          tint(0.25, r(-17, -7, 34, 12, sun)) +
          hardware(-31, -27) +
          hardware(31, -27)
      )
    }
    function initial(_, done) {
      return plate(
        '无添加剂的一组 20 摄氏度，加入 X 的一组 30 摄氏度。30 秒时染料分别消耗 25% 和 60%。' +
          (done ? '两组温度不同。' : ''),
        badge(180, 25, '同一染料，反应 30 s 后', 219) +
          rep(2, (j) => {
            const x = 91 + 178 * j
            return (
              reader(x, 108, ext[j]) +
              t(x, 178, j ? '加 X，30 ℃' : '不加 X，20 ℃', ink, 15) +
              t(x, 212, j ? '消耗 60%' : '消耗 25%', edge, 15)
            )
          }) +
          bench(145, 304, 28) +
          t(180, 251, done ? '除了 X 不同，温度也改变了' : '已扣除背景，颜色仅示意', pine, 14),
        270
      )
    }
    const runs = [
      { temp: 20, times: [31, 67, null, null] },
      { temp: 30, times: [18, 36, 60, null] },
      { temp: 40, times: [13, 27, 44, 69] },
      { temp: 30, times: [8, 18, 30, 46] },
      { temp: 20, times: [24, 49, 75, null] },
      { temp: 40, times: [7, 16, 29, 43] },
    ]
    const name = (j) => '甲乙丙丁戊己'[j]
    const seconds = (q) => (q == null ? '未达到' : q + ' s')
    function graph([a, b, c], done) {
      const ids = [a, b + 3],
        x = (q) => 52 + 3.45 * q,
        y = (k) => 232 - 33 * k,
        paint = [blue, brick]
      return plate(
        '横轴为反应时间，纵轴为染料消耗百分数。' +
          ids
            .map(
              (m, j) =>
                name(m) +
                '组' +
                (j ? '加 X' : '不加 X') +
                '，' +
                runs[m].temp +
                ' 度，目标 ' +
                (c + 1) * 20 +
                '%，75 秒内' +
                seconds(runs[m].times[c]) +
                '。'
            )
            .join(''),
        rep(2, (j) => {
          const m = ids[j],
            run = runs[m],
            left = 12 + 177 * j
          return (
            (j ? panel(left, 15, 10, 10, 'clay') : ball(left + 5, 20, 6, 'azure')) +
            t(
              left + 16,
              25,
              name(m) + '　' + (j ? '加 X' : '无 X') + '　' + run.temp + ' ℃',
              paint[j],
              14,
              'start'
            ) +
            t(left + 77, 54, seconds(run.times[c]), ink, 15)
          )
        }) +
          t(21, 80, '转化率 / %', ink, 14, 'start') +
          rep(4, (j) => {
            const row = y(j + 1)
            return (
              dash(52, row, x(75), row, j === c ? pine : light, j === c ? 1.5 : 1.1, '4 3') +
              t(40, row + 5, 20 * (j + 1), j === c ? pine : edge, 14, 'end')
            )
          }) +
          arrow(52, 232, 52, 86, edge, 1.8) +
          arrow(52, 232, 334, 232, edge, 1.8) +
          rep(6, (j) => l(x(j * 15), 232, x(j * 15), 237, edge, 1.5) + t(x(j * 15), 254, 15 * j, ink, 14)) +
          t(336, 276, '时间 / s', edge, 14, 'end') +
          rep(2, (j) => {
            const row = runs[ids[j]].times,
              k = row[c]
            return (
              (k == null ? '' : dash(x(k), y(c + 1), x(k), 232, paint[j], 1.3, '4 3')) +
              row
                .map((q, n) => {
                  if (q == null) return ''
                  const u = x(q),
                    v = y(n + 1),
                    col = paint[j]
                  return (
                    (n === c ? o(u, v, 7, 'none', col, 1.4) : '') +
                    (j ? r(u - 4.5, v - 4.5, 9, 9, col) : o(u, v, 5, col, ink, 0.7))
                  )
                })
                .join('')
            )
          }) +
          lamp(18, 269, done) +
          t(33, 275, '只标实测点，最多记录 75 s', pine, 13.5, 'start'),
        292
      )
    }
    function rates(i, done) {
      const base = i ? 44 : 36,
        extra = i ? 29 : 18
      return plate(
        '同一温度的对照。无添加剂和有添加剂分别耗时 ' +
          base +
          ' 秒和 ' +
          extra +
          ' 秒，消耗染料 ' +
          (i ? 60 : 40) +
          '%。' +
          (done ? (i ? '加速倍数约 1.52。' : '加速倍数为 2。') : ''),
        badge(180, 25, (i ? '40' : '30') + ' ℃　都消耗 ' + (i ? 60 : 40) + '% 的染料', 251) +
          rep(2, (j) => {
            const y = 71 + 72 * j,
              q = j ? extra : base
            return (
              t(16, y + 22, j ? '加 X' : '无 X', ink, 14, 'start') +
              panel(76, y, q * 4.65, 30, j ? 'jade' : 'slate') +
              t(85 + q * 4.65, y + 21, q + ' s', edge, 14, 'start')
            )
          }) +
          t(180, 215, '两组消耗量相同，时间越短，平均速率越大', edge, 14) +
          t(
            180,
            253,
            done
              ? i
                ? '44 ÷ 29 ≈ 1.52，倍数并不相同'
                : '36 ÷ 18 = 2'
              : i
                ? '另一次对照，温度和比较区间都已改变'
                : '两根条形按相同比例表示时间',
            pine,
            14
          ),
        272
      )
    }
    function subtract(i, done) {
      const values = ['0.88', '0.40'],
        current = i > 0 || done
      return plate(
        '同一份染料起始总吸光度 0.88，45 秒后 0.40。两次背景都为 0.08。' +
          (current ? '起始染料吸光度为 0.80。' : '') +
          (i && done ? '染料消耗了 60%。' : ''),
        badge(180, 25, '总吸光度由染料和背景两部分组成', 292) +
          rep(2, (j) => {
            const y = 67 + j * 76,
              w = +values[j] * 262
            return (
              t(18, y + 21, j ? '45 s' : '起始', ink, 14, 'start') +
              panel(65, y, 262 * 0.08, 31, 'ochre') +
              panel(65 + 262 * 0.08, y, w - 262 * 0.08, 31, 'azure') +
              label(
                86 + (w - 21) / 2,
                y + 21,
                j ? (i && done ? '0.32' : '染料') : current ? '0.80' : '染料',
                ink,
                14
              ) +
              t(72 + w, y + 20, values[j], edge, 14, 'start')
            )
          }) +
          panel(38, 209, 18, 14, 'ochre') +
          t(68, 221, '背景 0.08', edge, 14, 'start') +
          panel(192, 209, 18, 14, 'azure') +
          t(222, 221, '染料贡献', edge, 14, 'start') +
          t(
            180,
            263,
            done
              ? i
                ? '消耗比例为 (0.80 − 0.32) ÷ 0.80'
                : '0.88 − 0.08 = 0.80'
              : i
                ? '用减少量除以起始染料的吸光度'
                : '由总读数扣除非染料的贡献',
            pine,
            14
          ),
        282
      )
    }
    function shifted(i, done) {
      if (i < 2) {
        const corrected = i || done
        return plate(
          '不加 X 时起始和 30 秒总吸光度为 0.95 和 0.68，空白均 0.05。加入 X 时总吸光度为 1.10 和 0.47，对应空白为 0.20 和 0.11。' +
            (corrected ? '修正后两组起始均为 0.90，末值为 0.63 和 0.36。' : ''),
          badge(180, 25, '总读数减去同一时刻的空白', 255) +
            rep(2, (j) => {
              const x = 102 + 155 * j
              return t(x, 69, j ? '30 s' : '起始', ink, 15)
            }) +
            rep(2, (j) => {
              const y = 95 + j * 82
              return (
                t(12, y + 19, j ? '加 X' : '无 X', ink, 14, 'start') +
                rep(2, (k) => {
                  const x = 113 + 155 * k
                  return (
                    t(
                      x,
                      y + 17,
                      ['0.95 − 0.05', '0.68 − 0.05', '1.10 − 0.20', '0.47 − 0.11'][2 * j + k],
                      ink,
                      14
                    ) + (corrected ? badge(x, y + 51, ['0.90', '0.63', '0.90', '0.36'][2 * j + k], 85) : '')
                  )
                })
              )
            }) +
            t(
              180,
              268,
              done
                ? i
                  ? '两组分别下降 0.27 和 0.54，速率比为 2'
                  : '加 X 后，30 s 时的背景也发生了变化'
                : i
                  ? '同样长的时间内，比较两组净读数的减少量'
                  : '每一行的空白数据都取自对应的对照组',
              pine,
              14
            ),
          287
        )
      }
      return plate(
        '有添加剂时平均速率为无添加剂时的两倍。记录未提供添加剂的去向。' +
          (done ? '还需验证反应前后添加剂的质量与化学性质是否改变。' : ''),
        badge(180, 25, '相同的初始浓度与反应时间', 242) +
          rep(2, (j) => {
            const x = 92 + j * 176
            return (
              reader(x, 112, ext[j + 1]) +
              t(x, 184, j ? '加 X' : '无 X', ink, 15) +
              t(x, 216, j ? '净下降 0.54' : '净下降 0.27', edge, 14)
            )
          }) +
          bench(149, 314, 23) +
          t(
            180,
            258,
            done ? '只证明本条件下加快，催化剂身份还需验证' : '能否据此认定 X 是催化剂？',
            pine,
            14
          ),
        277
      )
    }
    islandMissions['C25-3'] = {
      title: '染色湾观测所',
      crew: 'tower',
      brief: '从六次褪色记录中选一组有效对照，复核加速报告',
      intro:
        '观测所收到一份“加了 X，染料褪色速度翻倍”的报告。值班员记下了六次试验，却没标出这句话比较了哪两组、哪一段。',
      observe: {
        title: '两组颜色为什么不同',
        lead: '两组起始染料浓度、溶液体积等均相同，仅温度和是否加入 X 不同。下图消耗百分数已扣除背景干扰。',
        figure: initial,
        steps: [
          {
            prompt: '能否直接认定第二组褪色较快完全是加入 X 所致？',
            options: [
              '不能，温度也可能影响反应速率',
              '能，消耗较多足以证明原因',
              '不能，因为两组的观察时间不同',
            ],
            feedback: [
              '温度和是否加入 X 同时改变了。',
              '现象能说明快慢，还不能排除温度的影响。',
              '两组读数都是反应 30 秒后取得的。',
            ],
            hints: ['图中哪些实验条件发生了改变？', '要单独研究 X 的作用，两组温度应有什么关系？'],
            why: '相同时间内消耗染料更多，说明第二组这一段的平均反应速率较大。要把差异归因于 X，还应在相同温度下比较。',
          },
        ],
      },
      operate: {
        title: '按同一反应进度配对',
        lead: '六次试验只改变温度和是否加 X。各组起始染料浓度与溶液体积相同，背景已扣除。图中转化率为染料消耗的百分数。选两次试验，再移动水平线，读出达到同一消耗百分数所需的时间。',
        mount: harborWorkshop({
          goal: '复核报告。要求能单独比较 X 的作用，从开始到染料消耗至少 60%，加 X 组的平均速率恰为对照组的 2 倍。只用 75 秒内测到的数据。',
          controls: [
            { name: '不加 X 的记录', labels: ['甲', '乙', '丙'] },
            { name: '加 X 的记录', labels: ['丁', '戊', '己'] },
            { name: '比较到消耗多少', labels: ['20%', '40%', '60%', '80%'] },
          ],
          picture: graph,
          meters: ([a, b, c]) => {
            const [m, n] = [runs[a], runs[b + 3]]
            return [
              ['无 X 温度', m.temp + ' ℃'],
              ['加 X 温度', n.temp + ' ℃'],
              ['无 X 用时', seconds(m.times[c])],
              ['加 X 用时', seconds(n.times[c])],
            ]
          },
          check: ([a, b, c]) => {
            const [m, n] = [runs[a], runs[b + 3]]
            if (m.temp !== n.temp) return '这两次温度不同。要把速率差异归因于 X，先配对同温度的记录。'
            if (c < 2) return '当前进度不足，报告要求比较到染料至少消耗六成。'
            if (!m.times[c] || !n.times[c])
              return '至少一组在 75 秒内没有到达选定的进度。不能把记录终止时间当作达到该点的时间。'
            if (m.times[c] !== 2 * n.times[c])
              return '两组达到相同进度，但用时不成二比一。换一组合适的同温记录再复核。'
            return true
          },
          hints: [
            '控制温度相同，先从图例配对。',
            '横线要在两组都实际测到的进度上，且符合报告的范围。',
            '消耗同样多的染料，用时减半就意味着这段平均速率加倍。',
          ],
          pass: '乙和丁同为 30 ℃。从起始到消耗六成，乙用 60 秒，丁用 30 秒。这个区间内，加入 X 后的平均速率恰好是原来的 2 倍。',
          submit: '核对报告',
        }),
      },
      discover: {
        title: '把结论限定到测过的区间',
        lead: '各组染料初始浓度相同。跟随两份同温对照，分别比较有、无 X 时的平均速率。',
        figure: rates,
        steps: [
          {
            prompt: '30 ℃ 时，从起始到消耗 40%，加 X 组的平均速率为无 X 组的几倍？',
            answer: 2,
            unit: '倍',
            feedback: '用时短的一组，在同样的反应进度下平均速率更快。',
            hints: ['两组消耗的染料一样多。', '把同一浓度变化量分别除以两段时间，再相除。'],
            why: String.raw`平均速率之比为 $\dfrac{\Delta c/18}{\Delta c/36}=\dfrac{36}{18}=2$。`,
          },
          {
            prompt: '40 ℃ 的另一组同温对照能否支持“加 X 总能使平均速率翻倍”？',
            options: [
              '不能，这一组的速率比约为 1.52',
              '能，只要加 X 组更快即可',
              '不能，因为 29 秒比 44 秒长',
            ],
            feedback: [
              '这一组仍然加快，倍数却不同。',
              '更快和恰好翻倍是两个不同的结论。',
              '29 秒更短，先核对两个数的大小。',
            ],
            hints: ['这组对照中两次都比较到消耗 60%。', '无 X 组用时是否恰为加 X 组的两倍？'],
            why: String.raw`$44/29\approx1.52$。一组反例便足以否定“总能翻倍”。两份对照的温度和比较区间都改变了，还不能仅凭它们确定倍数改变的原因。`,
          },
        ],
      },
      derive: {
        title: '先扣除空白，再比较浓度',
        lead: '相同测量条件下，染料贡献的吸光度与其浓度成正比。总吸光度还包括其他成分的背景。用不含染料、其余条件相同的空白组测背景，模型中两项可加。',
        figure: subtract,
        steps: [
          {
            prompt: '起始时染料本身贡献的吸光度是多少？',
            answer: 0.8,
            unit: '',
            decimals: 2,
            feedback: '仪器显示的 0.88 是总读数。',
            hints: ['橙色一段由背景产生。', '用总读数减同一时刻的空白。'],
            why: String.raw`染料的起始吸光度为 $0.88-0.08=0.80$。`,
          },
          {
            prompt: '45 秒内染料消耗了起始量的百分之几？',
            answer: 60,
            unit: '%',
            feedback: '分母也必须使用扣掉空白后的起始值。',
            hints: ['末次吸光度也要扣掉背景。', '用染料净吸光度的减少量除以初值。'],
            why: String.raw`末值为 $0.40-0.08=0.32$。消耗比例为 $\dfrac{0.80-0.32}{0.80}\times 100\%=60\%$。`,
          },
        ],
      },
      guide: {
        title: '当背景本身也会褪色',
        lead: '另一份同温实验中，X 本身也吸光。两组除是否加 X 外其余条件相同，均测对应空白。已知空白能准确反映每一时刻的背景。',
        figure: shifted,
        steps: [
          {
            prompt: '加 X 组 30 秒时，染料的净吸光度是多少？',
            answer: 0.36,
            unit: '',
            decimals: 2,
            feedback: '所扣背景应与测量时刻对应。',
            hints: ['选“加 X”一行的右侧。', '背景会随时间改变，不能沿用起始值。'],
            why: String.raw`$0.47-0.11=0.36$。起始时的 $0.20$ 只适用于起始读数。`,
          },
          {
            prompt: '前 30 秒内，加 X 组的平均反应速率是无 X 组的几倍？',
            answer: 2,
            unit: '倍',
            feedback: '两组时间相同，比较各自净吸光度下降了多少。',
            hints: ['两组起始净吸光度都是 0.90。', '分别用初值减末值后再相除。'],
            why: String.raw`相同时间内，加 X 组净读数减少 $0.54$，无 X 组减少 $0.27$，速率比为 $0.54/0.27=2$。`,
          },
          {
            prompt: '现有记录可以支持哪条结论？',
            options: [
              '在这些条件下，加入 X 能加快前 30 秒的反应',
              '已经证明 X 是该反应的催化剂',
              '加入 X 后染料的最终消耗量必然加倍',
            ],
            feedback: [
              '结论限定了实验条件与测量时段。',
              '还需要考察 X 在反应前后的质量和化学性质。',
              '前一段的速度无法说明最终的反应限度。',
            ],
            hints: ['试验记录到什么时刻为止？', '记录是否检测了反应前后 X 的组成和性质？'],
            why: '数据能支持这一时段的加速作用。要认定 X 是催化剂，还需验证其质量和化学性质在反应前后没有改变。要讨论最终消耗量，还需记录反应结束时的数据。',
          },
        ],
      },
    }
  }
})()
