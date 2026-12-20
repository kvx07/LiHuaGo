'use strict'
;
// paper-structure.js
'use strict'
;(() => {
  // Paper workshop. Coordinates, readings and decisions are specific to
  // each paper. The common helpers only draw reusable instruments and marks.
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
    ellipse,
    g,
    f,
    crisp,
    group,
    tint,
    r,
    t,
    chip,
    arrow,
    dim,
    curve,
    ball,
    panel,
    shelf,
    pixels,
    tag,
    dash,
    grid,
    xy,
    arc,
    bulb,
    tile,
    label,
    split,
    dot,
  } = islandInk
  const tex = String.raw
  const txt = (x, y, msg, c = ink, size = 15, align = 'middle') => t(x, y, msg, c, size, align, 620)
  const sub = (n) =>
    String(n)
      .split('')
      .map((q) => '₀₁₂₃₄₅₆₇₈₉'[+q])
      .join('')
  const sup = (n) =>
    String(n)
      .split('')
      .map((q) => (q === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+q]))
      .join('')
  const pin = (x, y) =>
    crisp(r(x - 2, y - 2, 5, 5, ink) + r(x - 1, y - 1, 3, 3, honey) + r(x - 1, y, 3, 1, '#875029'))
  function plate(cx, cy, s, kind = 'slate', w = 65, h = 39, size = 16) {
    const [rim, , , bright, flash] = islandInk.pal(kind)
    return (
      panel(cx - w / 2, cy - h / 2, w, h, kind, 3) +
      crisp(
        chip(cx - w / 2 + 4, cy - h / 2 + 4, w - 8, h - 8, rim) +
          chip(cx - w / 2 + 5, cy - h / 2 + 5, w - 10, h - 10, ivory) +
          r(cx - w / 2 + 6, cy - h / 2 + 5, w - 12, 2, flash) +
          r(cx + w / 2 - 8, cy - h / 2 + 7, 2, h - 13, bright)
      ) +
      txt(cx, cy + size * 0.34, s, rim, size)
    )
  }
  function strip(y, rows, widths, hot = () => false, h = 30, size = 15) {
    const total = widths.reduce((a, b) => a + b, 0)
    return rows
      .map((row, i) => {
        let x = 180 - total / 2
        return row
          .map((s, j) => {
            const w = widths[j],
              k = hot(i, j)
            const bg = k ? '#ffe6b5' : !i ? '#d5e7df' : i % 2 ? ivory : '#edf5ee'
            const c = k ? brick : !i ? pine : ink
            const z =
              r(x, y + i * h, w, h, bg) +
              r(x, y + (i + 1) * h - 1, w, 1, '#b4d4cb') +
              txt(x + w / 2, y + (i + 0.5) * h + 0.34 * size, s, c, size)
            x += w
            return z
          })
          .join('')
      })
      .join('')
  }
  function ruler(x, y, w, h, xt = '', yt = '') {
    return (
      arrow(x - 2, y, x + w, y, ink, 1.55, 7) +
      arrow(x, y + 2, x, y - h, ink, 1.55, 7) +
      (xt ? txt(x + w - 4, y + 22, xt, edge, 14, 'end') : '') +
      (yt ? txt(x - 5, y - h - 7, yt, edge, 14, 'start') : '')
    )
  }
  function tick(x, y, s, c = edge) {
    return l(x, y - 3, x, y + 4, ink, 1.4) + txt(x, y + 20, s, c, 14)
  }
  function yt(x, y, s, c = edge) {
    return l(x - 4, y, x + 3, y, ink, 1.4) + txt(x - 9, y + 5, s, c, 14, 'end')
  }
  const spot = (x, y, c = teal, R = 3.5) => o(x, y, R, ivory, c, 2)
  const mark = (x, y, s, c = teal, size = 14) => label(x, y, s, c, size)
  const flat = (x, y, w, h, c) =>
    crisp(r(x, y, w, h, ink) + r(x + 1, y + 1, w - 2, h - 2, c) + r(x + 2, y + 2, w - 4, 2, '#ffffff99'))
  {
    // C10-1. Follow stoichiometric changes, not the order of the curves.
    examFigure(
      'C2022-山东-10',
      '丙烷氧化脱氢中含氮微粒的两条局部转化路线',
      (i) => {
        if (i < 2)
          return (
            txt(
              180,
              21,
              i ? '比较 N 的化合价，再看催化剂的再生' : '只跟踪含氮微粒，箭头不表示计量数',
              ink,
              14
            ) +
            txt(23, 69, '①', edge, 17) +
            plate(84, 64, 'NO', 'azure') +
            arrow(117, 64, 155, 64, teal, 2.3) +
            plate(189, 64, 'NO₂', 'ochre') +
            arrow(223, 64, 261, 64, teal, 2.3) +
            plate(302, 64, 'HONO', 'jade', 78) +
            (i
              ? ['＋2', '＋4', '＋3'].map((v, k) => txt([84, 189, 302][k], 105, v, brick, 15)).join('')
              : '') +
            txt(23, 148, '②', edge, 17) +
            plate(84, 143, 'NO', 'azure') +
            txt(135, 148, '＋', ink, 15) +
            plate(189, 143, 'NO₂', 'ochre') +
            arrow(223, 143, 261, 143, teal, 2.3) +
            plate(302, 143, 'HONO', 'jade', 78) +
            (i
              ? l(302, 164, 302, 190, pine, 2) +
                l(302, 190, 84, 190, pine, 2) +
                arrow(84, 190, 84, 164, pine, 2.3) +
                mark(191, 196, 'HONO 再生成 NO', pine, 14)
              : txt(180, 196, '两种路线最终都制得丙烯', edge, 14))
          )
        return (
          txt(180, 23, '改看总反应　用氢原子守恒核对') +
          txt(180, 54, '2C₃H₈ ＋ O₂ → 2C₃H₆ ＋ 2H₂O', ink, 17) +
          rep(2, (j) => {
            const y = 94 + j * 43
            return (
              txt(66, y + 5, j ? '产物的氢' : '丙烷的氢', edge, 14) +
              rep(16, (k) => ball(132 + k * 13.3, y, 5.8, j && k >= 12 ? 'clay' : 'azure'))
            )
          }) +
          dim(126, 156, 284, 156, teal) +
          dim(286, 156, 339, 156, brick) +
          txt(204, 177, '丙烯中 12 个', pine, 14) +
          txt(311, 177, '水中 4 个', brick, 14) +
          txt(180, 206, '每生成 1 mol 丙烯，同时生成 1 mol 水', pine, 14)
        )
      },
      [
        [
          '看回路',
          tex`只画含氮微粒，不列出水和自由基。$\ce{NO}$ 中氮为 $+2$ 价，$\ce{NO2}$ 中为 $+4$ 价，$\ce{HONO}$ 中为 $+3$ 价。沿路线跟到 $\ce{NO}$ 再生处，加和时约去催化剂和中间体。`,
        ],
        [
          '核对产水量',
          tex`两种历程对应的总反应相同。按生成 $2\ \mathrm{mol}$ 丙烯计，氢原子从丙烷中转出 $4\ \mathrm{mol}$，恰好形成 $2\ \mathrm{mol}$ 水。仅改变反应历程不会使等量丙烯对应的产水量减少。`,
        ],
      ],
      222
    )

    examFigure(
      'C2022-广东-15',
      '两种催化剂下反应物与生成物的浓度变化，局部放大前两分钟',
      (i) => {
        if (i < 2) {
          // The three measured endpoints are labelled. Smooth segments between
          // them carry qualitative curvature only.
          const x = (v) => 52 + 102 * v,
            y = (c) => 166 - 27 * c
          const lines = [
            (v) => 8 * (1 - 2 ** (-v / 2)),
            (v) => 8 * (1 - 0.75 ** (v / 2)),
            (v) => 4 * 2 ** (-v / 2),
          ]
          return (
            txt(85, 21, 'c / (mol·L⁻¹)', ink, 14) +
            txt(253, 21, 'X → 2Y', ink, 17) +
            [2, 4].map((c) => dash(52, y(c), 256, y(c), gray, 1.25) + yt(52, y(c), c + '.0')).join('') +
            dash(256, y(4), 256, 166, edge, 1.4) +
            ruler(52, 166, 269, 132) +
            tick(52, 166, 0) +
            tick(256, 166, 2) +
            txt(312, 186, 't / min', edge, 14) +
            lines
              .map((fn, k) => curve((v) => [x(v), y(fn(v))], 0, 2, [teal, blue, plum][k], 2.6, 70))
              .join('') +
            mark(297, 63, '催化剂Ⅰ', pine) +
            mark(297, 116, '催化剂Ⅱ', blue) +
            mark(114, 65, 'a', plum, 16) +
            spot(256, y(4), teal) +
            spot(256, y(2), blue) +
            (i
              ? dim(241, y(4), 241, 166, brick) +
                mark(202, 151, 'Δc(Y)', brick) +
                txt(180, 214, 'Ⅰ 的上升曲线从 0 到 4.0 mol/L', pine, 14)
              : txt(180, 214, '只读起点和 2 min 处的数值，曲线示意趋势', edge, 14))
          )
        }
        return (
          txt(180, 24, '按同一段 2 min 的浓度变化配对') +
          rep(2, (j) => {
            const y = 65 + 56 * j
            return (
              txt(52, y + 5, j ? '消耗 X' : '生成 Y', j ? brick : pine) +
              rep(j ? 2 : 4, (k) => flat(97 + 51 * k, y - 14, 49, 28, j ? peach : mint)) +
              txt(j ? 246 : 329, y + 5, j ? '2.0' : '4.0', j ? brick : pine, 16)
            )
          }) +
          txt(180, 162, '每格表示 1.0 mol/L', edge, 14) +
          txt(180, 202, 'X 的平均速率 1.0 mol/(L·min)', brick, 16)
        )
      },
      [
        [
          '读生成物',
          tex`初始只有 X。上升的曲线表示 Y 增加。用催化剂Ⅰ时，前 $2\ \mathrm{min}$ 内 $\Delta c(\mathrm Y)=4.0\ \mathrm{mol/L}$。`,
        ],
        [
          '换成反应物',
          tex`由 $\ce{X -> 2Y}$，X 浓度减小量为 $4.0/2=2.0\ \mathrm{mol/L}$。再除以时间，$\bar v(\mathrm X)=1.0\ \mathrm{mol/(L\cdot min)}$。图中 $a$ 与这次 X 的减少量相符。`,
        ],
      ],
      231
    )

    examFigure(
      'C2022-河北-13',
      '从 X 起始的连续反应，观察三种物质的浓度趋势',
      (i) => {
        if (i === 2)
          return (
            txt(180, 23, '恒容　用等时内各物质的净变化核对') +
            rep(2, (j) => {
              const y = 73 + 82 * j
              return (
                txt(50, y + 5, j ? '峰后' : '峰前', edge) +
                (j
                  ? plate(117, y - 18, 'X 减少', 'clay', 74, 34, 14) +
                    plate(117, y + 19, 'Y 减少', 'clay', 74, 34, 14) +
                    l(156, y - 18, 183, y, brick, 1.9) +
                    l(156, y + 19, 183, y, brick, 1.9) +
                    arrow(183, y, 245, y, brick, 2.5) +
                    plate(289, y, 'Z 增加', 'jade', 82, 39, 15)
                  : plate(117, y, 'X 减少', 'clay', 82, 39, 15) +
                    l(158, y, 211, y, teal, 2.5) +
                    arrow(211, y, 248, y - 18, teal, 2.2) +
                    arrow(211, y, 248, y + 19, teal, 2.2) +
                    plate(289, y - 18, 'Y 增加', 'jade', 74, 34, 14) +
                    plate(289, y + 19, 'Z 增加', 'jade', 74, 34, 14))
              )
            }) +
            txt(180, 218, '峰后　v(Z) ＝ v(X) ＋ v(Y)', brick, 16)
          )
        const x = (v) => 45 + 44 * v,
          y = (q) => 174 - 123 * q
        const cX = (u) => Math.exp(-u),
          cY = (u) => 2 * (Math.exp(-u / 2) - Math.exp(-u)),
          cZ = (u) => 1 - cX(u) - cY(u)
        const peak = 2 * Math.log(2)
        return (
          txt(82, 21, '浓度趋势', edge, 14) +
          txt(240, 21, 'v₁ ＝ k₁c(X)　v₂ ＝ k₂c(Y)', ink, 14) +
          (i ? r(x(peak), 45, 305 - x(peak), 129, '#efebfc') : '') +
          ruler(45, 174, 283, 138, '时间') +
          [cX, cY, cZ]
            .map((fn, k) =>
              curve((u) => [x(u), y(fn(u))], 0, 5.9, [gray, plum, teal][k], k === 1 ? 3 : 2.2, 100)
            )
            .join('') +
          (i
            ? dash(x(peak), y(0.5), x(peak), 174, plum, 1.5) +
              spot(x(peak), y(0.5), plum) +
              mark(108, 98, 'Y', plum, 16) +
              l(65, 96, 74, 82, edge, 1.3) +
              mark(80, 76, 'X', edge, 16) +
              mark(221, 67, 'Z', pine, 16) +
              mark(216, 116, '峰后 Y 减少', plum, 14)
            : '') +
          txt(
            180,
            220,
            i ? '温度不变，反应②的速率也先增后减' : '初始只加入 X　两步依次生成 Y、Z',
            i ? pine : edge,
            14
          )
        )
      },
      [
        [
          '辨认中间体',
          tex`图中只示意趋势。X 逐渐减少，Z 逐渐积累，Y 先增加后减少。恒温下 $k_2$ 不变，$v_2=k_2c(\mathrm Y)$ 也经历先增后减。`,
        ],
        [
          '分峰前峰后',
          tex`按正值记录各物质浓度的净变化速率。峰前 X 减少的部分分到 Y 和 Z。峰后 Y 也在减少，故有 $v(\mathrm Z)=v(\mathrm X)+v(\mathrm Y)$。峰前的等式不能用到全过程。`,
        ],
      ],
      237
    )

    examFigure(
      'C2022-浙江（1月）-19',
      '恒温恒容时 B 的浓度曲线，标出 b、a、c 三个时刻',
      (i) => {
        if (i === 2)
          return (
            txt(180, 24, '同一时间段内的变化量之比') +
            rep(2, (j) => {
              const x = 93 + 174 * j
              return (
                txt(x, 61, j ? '生成 X' : '消耗 B', j ? pine : brick, 16) +
                rep(j ? 3 : 2, (k) => ball(x + 36 * (k - (j ? 1 : 0.5)), 98, 14, j ? 'jade' : 'clay')) +
                txt(x, 143, j ? '3 份' : '2 份', edge, 15)
              )
            }) +
            split(180, 43, 112) +
            txt(180, 181, 'v(B) / 2 ＝ v(X) / 3', ink, 17) +
            txt(180, 218, '交叉相乘　3v(B) ＝ 2v(X)', brick, 16)
          )
        const pt = (u, k = 1) => [47 + 260 * u, 160 - 110 * Math.exp(-4 * k * u)]
        const slope = (v) => 50 + 440 * v
        return (
          txt(52, 19, 'c(B)', edge, 15) +
          txt(246, 22, 'A ＋ 2B　生成 3X', ink, 15) +
          ruler(47, 181, 281, 147, '时间') +
          curve((u) => pt(u), 0, 1, teal, 2.6) +
          curve((u) => pt(u, 2.65), 0, 1, blue, 2.1, 90, '5 4') +
          (i
            ? l(...pt(0.21), ...pt(0.65), brick, 1.95) +
              l(...pt(0), 47 + 260 * 0.265, slope(0.265), plum, 2.1) +
              l(202, 89, 164, 133, brick, 1.2) +
              mark(203, 79, 'a、c 连线', brick) +
              mark(97, 175, 'b 点切线', plum)
            : mark(165, 116, '甲', pine) + mark(76, 150, '乙', blue)) +
          [0, 0.21, 0.65]
            .map((v, j) => {
              const [x, y] = pt(v)
              return spot(x, y, teal) + mark(x + 13, y - (j ? 9 : 4), 'bac'[j], ink, 15)
            })
            .join('') +
          txt(
            180,
            226,
            i ? '浓度下降，消耗速率取斜率的绝对值' : '曲线示意趋势　实线甲、虚线乙',
            i ? pine : edge,
            14
          )
        )
      },
      [
        [
          '辨认斜率',
          '过 a、c 两点的割线斜率给出这段时间内的平均变化率。b 点切线斜率反映反应刚开始时的变化率。以 B 表示消耗速率，两者都取绝对值。',
        ],
        [
          '对齐计量数',
          tex`在同一时段里，B 减少 2 份，X 增加 3 份。应各自除以本物质的化学计量数，再交叉相乘。两边相乘的系数不能颠倒。`,
        ],
      ],
      243
    )

    examFigure(
      'C2022-浙江（6月）-20',
      '恒温恒容下三组氨分解实验，选取前 40 分钟内的浓度记录',
      (i) => {
        const w = [54, 79, 68, 68, 68]
        if (!i)
          return (
            txt(180, 22, '氨浓度单位 10⁻³ mol/L　表面积单位 cm²', ink, 14) +
            strip(
              41,
              [
                ['组别', '表面积', '0 min', '20 min', '40 min'],
                ['①', 'a', '2.40', '2.00', '1.60'],
                ['②', 'a', '1.20', '0.80', '0.40'],
                ['③', '2a', '2.40', '1.60', '0.80'],
              ],
              w
            ) +
            txt(180, 191, '前 20 min 和后 20 min 分别比较', edge, 15) +
            txt(180, 219, '先找只改变一个条件的两组实验', pine, 14)
          )
        const data =
          i === 1
            ? [
                [1, 2.4, 2.0],
                [2, 1.2, 0.8],
              ]
            : [
                [1, 2.4, 2.0],
                [3, 2.4, 1.6],
              ]
        return (
          txt(180, 23, i === 1 ? '固定催化剂表面积 a' : '固定氨初始浓度 2.40 × 10⁻³ mol/L') +
          data
            .map(([j, start, end], k) => {
              const y = 63 + 69 * k
              return group(
                txt(33, y + 6, '①②③'[j - 1], edge, 16) +
                  flat(61, y - 13, end * 109, 25, '#89cebf') +
                  flat(61 + end * 109, y - 13, (start - end) * 109, 25, '#ffa665') +
                  dim(61 + end * 109, y + 20, 61 + start * 109, y + 20, brick) +
                  txt(61 + (start + end) * 54.5, y + 40, (start - end).toFixed(2), brick, 14),
                'data-ammonia="' + [j, start, end].join(' ') + '"'
              )
            })
            .join('') +
          txt(180, 201, '橙色为前 20 min 氨的减少量，单位同题图', edge, 14) +
          txt(180, 229, i === 1 ? '初浓度不同，氨的减少量相同' : '表面积加倍，氨的减少量也加倍', pine, 15)
        )
      },
      [
        [
          '比较①②',
          tex`催化剂表面积相同，①的氨初浓度是②的两倍。前 $20\ \mathrm{min}$ 两组氨浓度都减小 $0.40\times10^{-3}\ \mathrm{mol/L}$。本组数据不支持浓度越大、速率越大。`,
        ],
        [
          '比较①③',
          tex`两组初浓度相同。表面积由 $a$ 增至 $2a$，相同时间内氨的减少量增至两倍。结论限于题目给出的条件和时段。`,
        ],
      ],
      246
    )
  }
  {
    examFigure(
      'C2022-湖南-6',
      '合成甲基丙烯酸甲酯的两条路线，核查副产物与催化作用',
      (i) => {
        if (i === 2) {
          // Energy histogram schematic. At fixed T the distribution is
          // unchanged. Only the threshold in this simplified model moves.
          const at = (n) => [36 + 60 * n, 171 - 245 * Math.sqrt(n) * Math.exp(-n)]
          const tail = (a, b, color) =>
            f(
              `M${at(a)[0]} 171L` +
                rep(61, (j) => at(a + ((b - a) * j) / 60).join(' ') + ' ') +
                'L' +
                at(b)[0] +
                ' 171Z',
              color
            )
          return (
            txt(180, 21, '固定温度时，分子能量分布不变') +
            tail(1.4, 2.7, '#ffdd92') +
            tail(2.7, 4.85, '#adddc9') +
            curve(at, 0, 4.85, edge, 2.3, 168) +
            ruler(36, 171, 302, 132, '分子能量') +
            [1.4, 2.7]
              .map(
                (n, j) =>
                  dash(at(n)[0], 60, at(n)[0], 171, j ? teal : brick, 2) +
                  mark(at(n)[0], 48, j ? '原能垒' : '催化后', j ? pine : brick, 14)
              )
              .join('') +
            arrow(188, 71, 131, 71, brick, 2.1, 8) +
            txt(180, 219, '黄色部分对应新增的越过能垒的分子', brick, 14)
          )
        }
        if (i === 1)
          return (
            txt(180, 23, '把新法原料的原子逐类相加') +
            strip(
              37,
              [
                ['物质', 'C', 'H', 'O'],
                ['CH₃C≡CH', 3, 4, 0],
                ['CO', 1, 0, 1],
                ['CH₃OH', 1, 4, 1],
                ['目标产物', 5, 8, 2],
              ],
              [124, 66, 66, 66],
              (r) => r === 4,
              29
            ) +
            txt(180, 219, '新法原料中的原子全部进入目标产物', pine, 14)
          )
        return (
          txt(180, 22, '两条路线的目标产物相同') +
          plate(178, 58, 'CH₂＝C(CH₃)COOCH₃', 'jade', 234, 43, 17) +
          txt(87, 114, '旧法的另一产物', edge, 15) +
          txt(87, 161, 'NH₄HSO₄', ink, 17) +
          split(175, 92, 93) +
          txt(268, 114, '新法原料', edge, 15) +
          txt(268, 146, 'CH₃C≡CH', ink, 16) +
          txt(268, 174, 'CO、CH₃OH', ink, 16) +
          txt(180, 215, '新法使用钯催化剂', pine, 15)
        )
      },
      [
        [
          '清点原子',
          tex`新法三种原料共提供 5 个 C、8 个 H 和 2 个 O，恰好组成一个 $\ce{C5H8O2}$ 分子。旧法还有副产物 $\ce{NH4HSO4}$，原子利用率较低。`,
        ],
        [
          '比较能垒',
          '两种条件下的能量分布用同一条示意曲线表示。催化剂提供活化能较低的反应路径，能量达到要求的分子所占比例增大。颜色分区只表示变化方向。',
        ],
      ],
      236
    )

    examFigure(
      'C2023-山东-14',
      '含氮化合物沿 E、F、G、H 转化，同时跟踪 TFAA 的消耗和再生',
      (i) => {
        if (i === 1)
          return (
            txt(180, 22, '列出两条守恒式中各微粒的系数') +
            strip(
              41,
              [
                ['跟踪对象', 'E', 'F', 'G', 'H', 'TFAA'],
                ['含氮骨架', '1', '1', '1', '1', '—'],
                ['酸酐当量', '—', '1', '1', '—', '1'],
              ],
              [92, 45, 45, 45, 45, 64],
              (r, c) => r > 0 && (c === 2 || c === 3),
              34
            ) +
            txt(180, 174, '相减，约去两行共有的 F、G', edge, 15) +
            txt(180, 210, '[E] − [TFAA] ＝ 0.02 − [H]', pine, 16)
          )
        if (i === 2)
          return (
            txt(180, 22, '浓度单位 mol/L　对照两个时刻') +
            strip(
              38,
              [
                ['时刻', 'H', 'G', 'TFAA'],
                ['t₁', '＜ 0.02', '—', '约 0'],
                ['t₂', '约 0.08', '约 0.01', '约 0.06'],
              ],
              [58, 94, 90, 94],
              (r, c) => (r === 1 && c === 1) || (r === 2 && c > 1),
              32
            ) +
            txt(180, 165, 't₁　[E] ＝ 0.02 − [H] ＋ [TFAA] ＞ 0', pine, 15) +
            txt(180, 199, 't₂　[F] ≈ 0.08 − 0.06 − 0.01 ＝ 0.01', brick, 14) +
            txt(180, 226, '横线表示该数值未参与计算', edge, 14)
          )
        if (i === 3)
          return (
            txt(180, 22, 'TFAA 的早期变化　只示意趋势') +
            ruler(53, 174, 279, 124, '时间') +
            txt(128, 47, '浓度 / (mol·L⁻¹)', edge, 14) +
            yt(53, 67, '0.08') +
            yt(53, 174, '0') +
            p('M53 67L59 173H172Q219 121 275 94', teal, 2.6) +
            tick(116, 174, 't₁') +
            tick(275, 174, 't₂') +
            arrow(163, 113, 132, 168, brick, 2.1) +
            mark(204, 98, '再生后很快被消耗', brick) +
            txt(180, 227, '早期 TFAA 未积累，支持生成 F 的步骤很快', pine, 14)
          )
        return (
          txt(180, 22, '只追踪含氮骨架与 TFAA，略去羧酸') +
          rep(4, (j) => {
            const x = 48 + 88 * j
            return (
              plate(x, 94, 'EFGH'[j], ['azure', 'slate', 'ochre', 'jade'][j], 49) +
              (j < 3 ? arrow(x + 27, 94, x + 62, 94, teal, 2.2) : '')
            )
          }) +
          txt(97, 50, 'TFAA', brick, 15) +
          arrow(96, 56, 96, 91, brick, 2.1) +
          arrow(267, 97, 267, 129, brick, 2.1) +
          txt(267, 148, 'TFAA', brick, 15) +
          arrow(288, 111, 252, 111, teal, 1.6, 6) +
          txt(180, 184, '初始浓度　E 为 0.10 mol/L', edge, 15) +
          txt(180, 218, 'TFAA 为 0.08 mol/L', edge, 15)
        )
      },
      [
        [
          '消掉中间体',
          tex`浓度均取 $\mathrm{mol/L}$ 为单位。含氮骨架守恒，$[\mathrm E]+[\mathrm F]+[\mathrm G]+[\mathrm H]=0.10$。每生成一份 F 消耗一份 TFAA，生成 H 又归还一份，故 $[\mathrm{TFAA}]+[\mathrm F]+[\mathrm G]=0.08$。`,
        ],
        [
          '分别代入',
          tex`在 $t_1$ 时 $[\mathrm H]<0.02$，由两式之差可知 E 仍有剩余。到 $t_2$ 时，按酸酐当量计算，F 仍约有 $0.01\ \mathrm{mol/L}$。`,
        ],
        [
          '读速率线索',
          '早期 H 已生成，说明有 TFAA 再生，曲线却贴近零线。再生的 TFAA 很快与 E 反应，支持生成 F 的步骤较快。此处只能定性判断，不能由一条浓度曲线量出活化能。',
        ],
      ],
      244
    )

    examFigure(
      'C2023-河北-17',
      '生成 NO 的断键能量与 NO 被氢气还原时的初始速率记录',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '断开 1 mol 分子的全部化学键') +
            txt(180, 51, 'N₂　945 kJ　　O₂　498 kJ　　NO　631 kJ', edge, 14) +
            strip(
              68,
              [
                ['组别', 'c(NO)', 'c(H₂)', '速率'],
                [1, '0.10', '0.10', 'r'],
                [2, '0.10', '0.20', '2r'],
                [3, '0.20', '0.10', '4r'],
                [4, '0.05', '0.30', '？'],
              ],
              [65, 94, 94, 75],
              () => false,
              28
            ) +
            txt(180, 235, '浓度单位 mol/L　各组温度相同', pine, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, 'N₂(g) ＋ O₂(g) → 2NO(g)') +
            rep(2, (j) => {
              const y = 76 + 64 * j,
                widths = j ? [631, 631] : [945, 498]
              return (
                txt(42, y + 5, j ? '成键' : '断键', j ? pine : brick) +
                widths
                  .map((w, k) => {
                    const span = w * 0.187,
                      x = 75 + (k ? widths[0] * 0.187 : 0)
                    return group(
                      flat(x, y - 17, span, 34, j ? '#a7ddca' : '#ffc58c') +
                        txt(x + span / 2, y + 6, (j ? 'NO' : k ? 'O₂' : 'N₂') + '　' + w, ink, 14),
                      'data-bond-kj="' + w + '"'
                    )
                  })
                  .join('')
              )
            }) +
            txt(180, 189, '断键吸收 1443 kJ，成键释放 1262 kJ', edge, 14) +
            txt(180, 227, 'ΔH₁ ＝ ＋181 kJ/mol', brick, 16)
          )
        if (i === 2)
          return (
            txt(180, 23, '各组都与第 1 组比较，表内为倍数') +
            strip(
              42,
              [
                ['组别', 'NO 浓度', 'H₂ 浓度', '速率'],
                [2, '1', '2', '2'],
                [3, '2', '1', '4'],
                [4, '0.5', '3', '？'],
              ],
              [60, 98, 98, 72],
              (r, c) => r > 0 && c > 0 && ((r === 1 && c !== 1) || (r === 2 && c !== 2)),
              33
            ) +
            txt(180, 204, 'NO 浓度加倍，速率为 4 倍', pine, 15) +
            txt(180, 232, 'H₂ 浓度加倍，速率为 2 倍', blue, 15)
          )
        if (i === 3)
          return (
            txt(180, 22, '第 4 组的两个浓度因子相乘') +
            plate(77, 77, '(0.05/0.10)²', 'azure', 134, 48, 16) +
            txt(162, 82, '×', ink, 17) +
            plate(259, 77, '0.30/0.10', 'jade', 137, 48, 16) +
            txt(77, 133, '0.25', blue, 17) +
            txt(259, 133, '3', pine, 17) +
            arrow(77, 143, 158, 174, blue, 2.2) +
            arrow(259, 143, 202, 174, teal, 2.2) +
            txt(180, 211, 'v₄ ＝ 0.25 × 3 × r ＝ 0.75r', brick, 17)
          )
        return (
          txt(180, 23, '区分制氨与用氨发电时的电子转移') +
          strip(
            46,
            [
              ['用途', '氮的变化', '电子', '电极'],
              ['制氨', 'N₂ → NH₃', '得到', '阴极'],
              ['发电', 'NH₃ → N₂', '失去', '负极'],
            ],
            [79, 106, 72, 73],
            (r, c) => r > 0 && c === 2,
            35
          ) +
          txt(180, 188, '2 个 N　各由 −3 价升到 0 价', edge, 15) +
          txt(180, 222, '2NH₃ ＋ 6OH⁻ → N₂ ＋ 6H₂O ＋ 6e⁻', pine, 15)
        )
      },
      [
        [
          '算焓变',
          tex`按生成 $2\ \mathrm{mol}$ NO 的反应式计算。$\Delta H_1=(945+498-2\times631)\ \mathrm{kJ/mol}=+181\ \mathrm{kJ/mol}$。`,
        ],
        [
          '分开求级数',
          tex`对照 1、2 组，只有氢气浓度加倍，速率加倍。对照 1、3 组，只有 NO 浓度加倍，速率变为四倍。故 $v=k c^2(\ce{NO})c(\ce{H2})$。`,
        ],
        [
          '合并浓度变化',
          tex`第 4 组 NO 浓度是第 1 组的一半，平方后为 $1/4$。氢气浓度是原来的三倍，故 $v_4=\dfrac34r$。`,
        ],
        [
          '核对电极',
          '电解制氨时，氮在阴极得电子。氨燃料电池发电时，氨在负极失电子。按题设碱性介质用氢氧根和水配平，最后核对两侧电荷。',
        ],
      ],
      252
    )

    examFigure(
      'C2023-辽宁-12',
      '酸性高锰酸钾与草酸反应，分辨两种价态的锰随时间的变化',
      (i) => {
        const x = (t) => 44 + t * 11.4
        const early = 'M44 52Q105 52 126 76Q155 99 192.2 169L318 169'
        const late = 'M44 169H192.2Q206 112 238 96Q279 75 318 63'
        return (
          txt(180, 22, '选取 Mn(Ⅶ)、Mn(Ⅱ) 两条曲线看趋势') +
          (i === 2 ? r(44, 43, x(13) - 44, 126, '#f4e7f8') + r(x(13), 43, 318 - x(13), 126, fog) : '') +
          ruler(44, 170, 296, 133, 't / min') +
          [0, 5, 10, 15, 20].map((v) => tick(x(v), 170, v)).join('') +
          p(early, plum, 2.7) +
          p(late, teal, 2.7, 'none', '6 3') +
          mark(112, 45, 'Mn(Ⅶ)', plum) +
          mark(272, 111, 'Mn(Ⅱ)', pine) +
          (!i ? '' : dash(x(13), 43, x(13), 170, brick, 1.7) + mark(x(13), 56, '约 13 min', brick)) +
          txt(
            180,
            220,
            !i
              ? '纵向表示浓度，略去中间价态'
              : i === 1
                ? '七价锰接近耗尽，二价锰才开始积累'
                : '该条件下，两者没有同时大量存在的时段',
            i === 2 ? brick : pine,
            14
          )
        )
      },
      [
        [
          '对齐同一时刻',
          '观察约 13 min 前后。此前七价锰浓度下降，二价锰尚未明显积累。过了这一段，二价锰才显著增加。图线只表示趋势。',
        ],
        [
          '限制结论范围',
          '不能把两个不同时刻的高浓度看成共存。图中没有两条曲线同时处在高位的时间段，支持在本题条件下两者不能大量共存。',
        ],
      ],
      237
    )

    examFigure(
      'C2024-上海-5',
      '恒容体系的总气体物质的量变化与三种氙氟化物的比例',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '气相体系　50 L　反应 10 min') +
            strip(
              42,
              [
                ['初始 Xe', '初始 F₂', '反应后总量'],
                ['1 mol', '9 mol', '8.9 mol'],
              ],
              [103, 103, 128]
            ) +
            txt(180, 137, '三种气态产物的物质的量之比', edge, 15) +
            rep(3, (j) =>
              plate(75 + 105 * j, 172, ['XeF₂', 'XeF₄', 'XeF₆'][j], ['slate', 'jade', 'slate'][j], 80)
            ) +
            rep(5, (j) => txt(75 + 52.5 * j, 221, '1∶6∶3'[j], ink, 16))
          )
        if (i === 1)
          return (
            txt(180, 22, '每份产物都含一个 Xe 原子') +
            strip(
              42,
              [
                ['产物', '产物量', '耗 Xe', '耗 F₂'],
                ['XeF₂', 'x', 'x', 'x'],
                ['XeF₄', '6x', '6x', '12x'],
                ['XeF₆', '3x', '3x', '9x'],
              ],
              [86, 80, 80, 83],
              (r, c) => r > 0 && c === 3,
              31
            ) +
            txt(180, 195, 'Xe 减少量与产物增加量相抵', edge, 15) +
            txt(180, 224, '总减少量 ＝ x ＋ 12x ＋ 9x ＝ 22x', pine, 15)
          )
        return (
          txt(180, 22, '各物质的量统一用 mol 表示') +
          txt(180, 59, '22x ＝ 1 ＋ 9 − 8.9 ＝ 1.1', ink, 17) +
          rep(10, (j) => ball(45 + j * 30, 109, 11, j > 0 && j < 7 ? 'jade' : 'slate')) +
          dim(62, 134, 238, 134, pine) +
          txt(150, 159, 'XeF₄ 占 6 份', pine, 15) +
          txt(180, 194, '6x ＝ 0.30 mol', ink, 17) +
          txt(180, 225, '平均速率 6.0 × 10⁻⁴ mol/(L·min)', brick, 15)
        )
      },
      [
        [
          '核算气体减少量',
          tex`设三种产物依次为 $x,6x,3x$，单位为 mol。消耗 1 mol Xe 会生成 1 mol 含氙气体，所以总物质的量减少值等于消耗的 $\ce{F2}$ 的物质的量。`,
        ],
        [
          '换算平均速率',
          tex`$22x=1.1$，得 $x=0.05$。绿色的六份代表 $0.30\ \mathrm{mol}$ 的 $\ce{XeF4}$。依次除以体积和反应时间，得 $\dfrac{0.30}{50\times10}=6.0\times10^{-4}$，单位为 $\mathrm{mol/(L\cdot min)}$。`,
        ],
      ],
      244
    )
  }
  // Partial views of solutions deliberately omit spectator ions.
  function bath(cx, base, w, h, depth, fill = '#c4ecee') {
    const x = cx - w / 2,
      y = base - h
    return crisp(
      r(x, y, w, h, ivory) +
        r(x + 2, base - depth, w - 4, depth, fill) +
        r(x + 2, base - depth, w - 4, 2, sea) +
        rep(2, (j) => {
          const a = x + j * (w - 4)
          return (
            r(a, y, 4, h - 3, ink) +
            r(a + 1, y, 2, h - 5, j ? '#6fabbd' : '#a0d3d6') +
            r(a - 3, y - 2, 10, 3, edge) +
            r(a - 2, y - 1, 8, 1, '#b7ecf1') +
            r(a + (j ? -3 : 5), y + 4, 2, h - 15, '#ffffffbb')
          )
        }) +
        r(x + 2, base - 4, w - 4, 4, ink) +
        r(x + 3, base - 4, w - 6, 2, '#87b2bc') +
        rep(Math.floor(h / 20), (j) => r(x + w - 13, y + 13 + 18 * j, 8, 1.6, gray))
    )
  }
  {
    examFigure(
      'C2024-安徽-12',
      '三份水样中纳米铁的质量和初始酸碱度，比较硒酸根的浓度变化',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '室温下去除水中的 SeO₄²⁻') +
            strip(
              40,
              [
                ['实验', '水样体积', '纳米铁', '初始 pH'],
                ['①', '50 mL', '8 mg', '6'],
                ['②', '50 mL', '2 mg', '6'],
                ['③', '50 mL', '2 mg', '8'],
              ],
              [58, 94, 88, 88],
              () => false,
              32
            ) +
            txt(180, 200, '三组初始浓度相同', edge, 14) +
            txt(180, 229, '找出每次比较中唯一改变的量', pine, 15)
          )
        if (i === 1) {
          const x = (h) => 56 + 31 * h,
            y = (c) => 182 - 25 * c
          return (
            txt(180, 21, '同为 pH ＝ 6　比较①②的前 6 h') +
            txt(131, 45, '浓度 / (10⁻³ mol·L⁻¹)', edge, 14) +
            ruler(56, 182, 276, 132, 't / h') +
            [1, 5].map((c) => yt(56, y(c), c + '.0')).join('') +
            [0, 2, 4, 6].map((h) => tick(x(h), 182, h)).join('') +
            [
              [5, 2.3, 1, 0.43, 0.13],
              [5, 3.45, 2.6, 1.75, 1.12],
            ]
              .map((set, j) => {
                const col = j ? blue : teal
                const points = set.map((c, n) => [x([0, 1, 2, 4, 6][n]), y(c)])
                return (
                  p('M' + points.map((q) => q.join(' ')).join('L'), col, 2.35) +
                  points.map((pt) => spot(...pt, col, 2.9)).join('') +
                  txt(293, points[4][1] + (j ? 0 : -4), j ? '② 2 mg' : '① 8 mg', col, 14)
                )
              })
              .join('') +
            dash(56, y(1), x(2), y(1), brick) +
            dash(x(2), y(1), x(2), 182, brick) +
            dim(x(2), y(5), x(2), y(1) - 5, brick) +
            mark(188, 81, '① 减少更快', brick) +
            txt(180, 231, '折线示意趋势，取①在 2 h 处的标示值', edge, 14)
          )
        }
        return (
          txt(180, 21, '同投加 2 mg 纳米铁　比较②③') +
          rep(2, (k) => {
            const y = 67 + k * 41
            return (
              txt(52, y + 5, k ? '③' : '②', ink, 16) +
              rep(11, (j) =>
                flat(87 + 22 * j, y - 10, 20, 20, j === (k ? 6 : 4) ? (k ? peach : mint) : '#e1eeeb')
              ) +
              txt(87 + 22 * (k ? 6 : 4) + 10, y + 5, k ? '8' : '6', ink, 14)
            )
          }) +
          arrow(79, 133, 333, 133, ink, 1.5, 7) +
          txt(301, 157, '初始 pH', edge, 14) +
          txt(96, 156, '2', edge, 13) +
          txt(228, 156, '8', edge, 13) +
          txt(184, 156, '6', edge, 13) +
          txt(180, 190, '同一时刻，②的硒酸根浓度较低', pine, 15) +
          txt(180, 226, '未测的酸碱范围还需实验验证', brick, 15)
        )
      },
      [
        [
          '控制初始 pH',
          tex`比较①②，增加纳米铁用量，硒酸根浓度下降得更快。①前两小时的平均速率为 $\dfrac{5.0-1.0}{2}\times10^{-3}=2.0\times10^{-3}\ \mathrm{mol/(L\cdot h)}$。留意纵轴的倍率。`,
        ],
        [
          '控制铁的用量',
          tex`在所测时段内，初始 $\mathrm{pH}=6$ 时的去除效果优于 $\mathrm{pH}=8$。数据只涉及这两个初始 pH，不能直接推广为初始 pH 越小效果越好。`,
        ],
      ],
      248
    )

    examFigure(
      'C2024-广西-13',
      '苯甲腈经苯甲酰胺生成苯甲酸，观察三种物质的物质的量分数',
      (i) => {
        if (i === 2)
          return (
            txt(180, 22, '在 a 点之后截取 Y 下降的 25 min') +
            txt(180, 57, 'n(X) ＋ n(Y) ＋ n(Z) 不变', edge, 16) +
            plate(75, 100, 'X 减少量', 'clay', 98) +
            plate(75, 155, 'Y 减少量', 'ochre', 98) +
            arrow(127, 100, 180, 126, brick, 2.2) +
            arrow(127, 155, 180, 129, brick, 2.2) +
            arrow(182, 128, 218, 128, teal, 2.3) +
            plate(277, 128, 'Z 增加量', 'jade', 109) +
            txt(180, 204, 'v(Z) ＝ v(X) ＋ v(Y)', pine, 17) +
            txt(180, 232, '三者都按净变化量的绝对值计算', edge, 14)
          )
        // Shared Bézier abscissae, with control ordinates summing
        // to 3*176-120. This enforces x(X)+x(Y)+x(Z)=1 throughout.
        const Y = 'M44 176 C69 155 98 140 125 140 C160 140 193 160 235 160'
        return (
          txt(180, 22, 'X 苯甲腈 → Y 苯甲酰胺 → Z 苯甲酸', ink, 15) +
          txt(54, 47, 'x(A)', edge, 14) +
          ruler(44, 176, 264, 126, '时间') +
          p('M44 56C69 77 98 102 125 121C160 152 193 172 235 174', gray, 2.25) +
          p('M44 176C69 176 98 166 125 147C160 116 193 76 235 74', teal, 2.25) +
          p(Y, plum, 2.8) +
          mark(249, 77, 'Z', pine, 16) +
          mark(249, 149, 'Y', plum, 15) +
          mark(249, 171, 'X', edge, 15) +
          spot(125, 140, plum) +
          mark(123, 122, 'a', plum, 16) +
          (i
            ? l(71, 140, 186, 140, brick, 2) +
              mark(130, 86, '水平切线', brick) +
              arrow(144, 95, 148, 132, brick, 1.8) +
              arrow(270, 108, 300, 108, teal, 2.3) +
              arrow(314, 108, 344, 108, teal, 2.3) +
              mark(307, 113, 'Y', ink, 15) +
              txt(304, 52, '生成', pine, 14) +
              txt(304, 78, '＝ 消耗', pine, 14)
            : dash(44, 140, 125, 140, gray) + yt(44, 140, '0.3') + yt(44, 56, '1.0')) +
          txt(
            180,
            226,
            i ? 'a 点前后，Y 的净变化由增加转为减少' : '曲线示意趋势　a 点在 Y 的峰顶',
            i ? pine : edge,
            14
          )
        )
      },
      [
        [
          '读峰顶',
          tex`苯甲酰胺既是第一步的产物，又是第二步的反应物。三者总物质的量不变，所以 $a$ 点物质的量分数的切线水平时，Y 的生成速率和消耗速率相等。`,
        ],
        [
          '找一个反例',
          tex`“任意 $25\ \mathrm{min}$”要求每一段都成立。峰后取 X 和 Y 都减少的一段，它们减少的物质的量之和等于 Z 的增加量。速率取正值时，应把 $v(\mathrm Z)$ 单独放在等号一边。`,
        ],
      ],
      249
    )

    examFigure(
      'C2024-江苏-5',
      '酶和三种催化剂参与的反应，分别考察活化能、选择性、速率和焓变',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '四个实例分别考察什么量') +
            strip(
              42,
              [
                ['过程', '催化剂', '待判断'],
                ['生物固氮', '固氮酶', '活化能'],
                ['乙烯氧化', 'Ag', '选择性'],
                ['过氧化氢分解', 'MnO₂', '反应速率'],
                ['二氧化硫氧化', 'V₂O₅', '焓变'],
              ],
              [134, 87, 111],
              () => false,
              32
            ) +
            txt(180, 231, '先分清反应路径和始末状态', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '同一反应　两条路径的能量示意') +
            ruler(37, 184, 288, 128, '反应进程', '能量') +
            p('M39 128H82C112 128 115 48 162 48S215 160 275 160H316', edge, 2.4) +
            p('M39 128H82C120 128 134 98 162 98S230 160 275 160H316', teal, 2.7, 'none', '5 3') +
            dash(162, 49, 202, 49, brick) +
            dash(162, 98, 202, 98, brick) +
            arrow(193, 49, 193, 98, brick, 2.2) +
            mark(260, 74, '能垒降低', brick) +
            dash(82, 128, 290, 128, gray) +
            dim(285, 128, 285, 160, plum) +
            mark(317, 148, 'ΔH', plum, 15) +
            txt(180, 232, '实线为原路径，虚线为催化路径', edge, 14)
          )
        return (
          txt(180, 22, '乙烯与氧气反应　辨别两种结构') +
          rep(2, (j) => {
            const x = 91 + j * 176
            return (
              (j
                ? txt(x - 24, 104, 'CH₃', ink, 17) +
                  l(x - 5, 99, x + 17, 99, ink, 2) +
                  txt(x + 29, 104, 'CH', ink, 17) +
                  rep(2, (k) => l(x + 26 + 6 * k, 87, x + 26 + 6 * k, 64, ink, 1.9)) +
                  txt(x + 29, 58, 'O', brick, 17)
                : txt(x - 38, 104, 'H₂C', ink, 17) +
                  l(x - 18, 99, x + 17, 99, ink, 2) +
                  txt(x + 38, 104, 'CH₂', ink, 17) +
                  txt(x, 58, 'O', brick, 17) +
                  l(x - 25, 86, x - 7, 63, ink, 2) +
                  l(x + 25, 86, x + 7, 63, ink, 2)) + txt(x, 138, j ? '乙醛' : '环氧乙烷', j ? edge : pine)
            )
          }) +
          split(180, 42, 108) +
          arrow(91, 184, 91, 147, teal, 2) +
          txt(91, 202, 'Ag 提高选择性', pine, 14) +
          txt(180, 232, 'MnO₂ 能加快过氧化氢分解', brick, 15)
        )
      },
      [
        [
          '看能垒与焓变',
          '催化剂可以提供活化能较低的反应路径，如固氮酶催化固氮。相同反应在相同条件下的始末状态不变，焓变也不变。图中用放热反应示意。',
        ],
        [
          '核对产物',
          '银催化乙烯氧化主要提高环氧乙烷的选择性。乙醛也有两个碳原子，却没有三元环。二氧化锰催化过氧化氢分解时，加快的是反应速率。',
        ],
      ],
      248
    )

    examFigure(
      'C2024-海南-7',
      '二氧化碳加氢制甲醇，辨认三种催化剂和两条平衡浓度线',
      (i) => {
        if (i === 2)
          return (
            txt(180, 22, '分两次比较，逐一核对温度') +
            strip(
              42,
              [
                ['催化剂', '温度', '平台 / (mol·L⁻¹)'],
                ['1', 'T₁', '0.25'],
                ['2', 'T₁', '0.25'],
                ['3', 'T₂', '0.18'],
              ],
              [86, 82, 164],
              (a, b) => b === 1 && a >= 2,
              32
            ) +
            txt(180, 202, '2 和 3 达到平衡所用的时间相近', edge, 15) +
            txt(180, 231, '温度不同，不能据此判定历程相同', brick, 15)
          )
        const x = (t) => 54 + 9 * t,
          y = (c) => 182 - 290 * c
        const lines = [
          [0.25, 17, teal],
          [0.25, 8, blue],
          [0.18, 8, plum],
        ]
        return (
          txt(180, 21, 'CO₂ ＋ 3H₂ ⇌ CH₃OH ＋ H₂O', ink, 16) +
          txt(125, 44, 'c(CO₂) / (mol·L⁻¹)', edge, 14) +
          ruler(54, 182, 275, 133, 't / min') +
          [0.18, 0.25, 0.4]
            .map((c) => dash(54, y(c), 306, y(c), light) + yt(54, y(c), c.toFixed(2)))
            .join('') +
          [0, 10, 20].map((t) => tick(x(t), 182, t)).join('') +
          lines
            .map(([a, b, c], k) => {
              const fn = (t) => [x(t), y(a + (0.4 - a) * Math.max(0, 1 - t / b) ** (k === 1 ? 2.45 : 2))]
              return (
                curve(fn, 0, k === 1 ? 17 : 27, c, 2.5, 108) +
                (k === 1 ? dash(x(17), y(0.25), x(27), y(0.25), c, 2.4, '6 4') : '')
              )
            })
            .join('') +
          l(134, 99, 154, 77, teal, 1.6) +
          mark(163, 75, '1', teal, 15) +
          l(83, 97, 102, 78, blue, 1.6) +
          mark(108, 73, '2', blue, 15) +
          l(103, 124, 125, 146, plum, 1.6) +
          mark(132, 157, '3', plum, 15) +
          txt(319, y(0.25) + 3, 'T₁', pine, 15) +
          txt(319, y(0.18) + 5, 'T₂', plum, 15) +
          (i
            ? dim(230, y(0.4), 230, y(0.25), brick) +
              mark(265, 91, '0.15', brick, 15) +
              txt(180, 231, '1、2 都降到 0.25 mol/L，2 先到达', pine, 14)
            : txt(180, 231, '数字标明催化剂，曲线只示意趋势', edge, 14))
        )
      },
      [
        [
          '按平台分组',
          tex`在 $T_1$ 下，催化剂 1、2 对应同一平台。二氧化碳消耗量为 $0.40-0.25=0.15\ \mathrm{mol/L}$，甲醇浓度也增加这么多。反应放热，较低温更有利于正反应，故 $T_2<T_1$。`,
        ],
        [
          '核对可比条件',
          '催化剂 1 和 2 的反应在相同温度下进行，可以比较达到相同平衡的快慢。催化剂 2、3 对应不同温度，也对应不同平衡浓度。仅凭达到平台的时间相近，不能判定反应历程相同。',
        ],
      ],
      248
    )

    examFigure(
      'C2024-甘肃-4',
      '比较四种条件改变，观察锌和盐酸反应中固体表面附近的氢离子',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '把改变的条件放回各自的反应体系') +
            strip(
              44,
              [
                ['体系', '改变条件'],
                ['氨的催化氧化', '加铂'],
                ['中和滴定', '摇锥形瓶'],
                ['锌与盐酸', '加水稀释'],
                ['石墨合成金刚石', '增大压强'],
              ],
              [176, 142],
              () => false,
              33
            ) +
            txt(180, 237, '哪一项会使反应变慢？', edge, 15)
          )
        return (
          txt(180, 22, i === 1 ? '同量盐酸稀释前后　只画出部分 H⁺' : '放大锌表面附近相同大小的区域') +
          rep(2, (j) => {
            const x = 94 + j * 172
            const beads = [
              [-37, -24],
              [-17, -12],
              [4, -28],
              [27, -12],
              [-33, -45],
              [17, -48],
              [-9, -40],
              [37, -32],
            ]
            const m = j ? 1.85 : 1
            return (
              (i === 1
                ? bath(x, 166, 120, 130, 26 + 56 * m)
                : panel(x - 66, 65, 132, 98, 'azure') + r(x - 62, 69, 124, 90, '#d0ecf1')) +
              panel(x - 46, 140, 92, 17, 'slate') +
              mark(x, 154, 'Zn', ink, 14) +
              (i === 1 ? beads : beads.filter((_, k) => (j ? k === 1 || k === 3 || k === 0 : k < 5)))
                .map(([dx, dy]) => ball(x + dx, 140 + dy * (i === 1 ? m : 1.35), 6, 'clay'))
                .join('') +
              txt(x, 192, j ? '稀释后' : '稀释前', edge, 15)
            )
          }) +
          arrow(156, 119, 202, 119, blue, 2.3) +
          txt(
            180,
            232,
            i === 1 ? '体积变大，同样多的氢离子分布得更疏' : '浓度降低，单位时间内有效碰撞减少',
            i === 1 ? pine : brick,
            14
          )
        )
      },
      [
        [
          '比较浓度',
          tex`在盐酸中加水，氢离子的物质的量近似不变。由 $c=n/V$ 可知，溶液体积增大时，氢离子浓度降低。图中只比较稀释本身，忽略这段时间内反应的消耗。`,
        ],
        [
          '看反应位置',
          '锌在固液接触处与酸反应。稀释后，单位时间内锌表面与氢离子发生有效碰撞的次数减少，反应变慢。图中小球表示氢离子，只示意疏密。',
        ],
      ],
      252
    )
  }
  {
    examFigure(
      'C2025-上海-6',
      '合成碳酸丙烯酯时，观察能量分布中达到反应要求的部分',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '怎样改变活化分子所占的百分数？') +
            plate(92, 71, '升高温度', 'ochre', 125) +
            plate(264, 71, '增大 CO₂ 浓度', 'azure', 145) +
            plate(92, 133, '压缩容器', 'slate', 125) +
            plate(264, 133, '充入惰性气体', 'jade', 145) +
            txt(145, 197, '活化分子数', edge, 15) +
            l(66, 206, 224, 206, ink, 1.6) +
            txt(145, 228, '同种反应物分子总数', edge, 15) +
            txt(267, 212, '× 100%', edge, 15)
          )
        if (i === 1)
          return (
            txt(180, 22, '恒温增浓　比较相同体积里的分子') +
            rep(2, (j) => {
              const x = 97 + j * 164
              return (
                panel(x - 66, 48, 132, 111, j ? 'azure' : 'slate') +
                r(x - 61, 53, 122, 101, ivory) +
                rep(8 * (j + 1), (k) =>
                  ball(
                    x - 42 + 28 * (k % 4),
                    j ? 68 + 23 * Math.floor(k / 4) : 76 + 47 * Math.floor(k / 4),
                    9,
                    k % 4 === 0 ? 'clay' : 'slate'
                  )
                )
              )
            }) +
            arrow(166, 104, 193, 104, teal, 2.5) +
            txt(180, 190, '橙色为活化分子，仅示意比例', edge, 14) +
            txt(180, 227, '总数增大，所占比例不变', pine, 16)
          )
        // Same energy axis and activation threshold. The energy density is
        // normalized by the 3/2 power of the relative temperature.
        const at = (e, t) => [37 + 44 * e, 176 - (258 * Math.sqrt(e) * Math.exp(-e / t)) / t ** 1.5]
        const tail = (t) =>
          f(
            'M' +
              at(2.8, t)[0] +
              ' 176 L' +
              rep(61, (j) => at(2.8 + (3.7 * j) / 60, t).join(' ') + ' ') +
              'V176Z',
            t === 1 ? '#88cdb6' : '#ffd28d'
          )
        return (
          txt(180, 20, '相同能垒下的分子能量分布示意') +
          ruler(37, 176, 300, 134, '能量') +
          tail(1.65) +
          tail(1) +
          [1.65, 1].map((t) => curve((u) => at(u, t), 0, 6.5, t === 1 ? teal : brick, 2.5, 180)).join('') +
          dash(at(2.8, 1)[0], 48, at(2.8, 1)[0], 176, ink, 1.6) +
          mark(188, 49, '能垒', ink, 15) +
          mark(97, 67, '原温度', pine) +
          mark(240, 95, '升温后', brick) +
          arrow(235, 102, 208, 143, brick, 1.8) +
          txt(180, 228, '比较竖线右侧的曲线下面积', edge, 15)
        )
      },
      [
        [
          '先看分母',
          '恒温且反应路径不变时，增大浓度会增加单位体积内的分子数，活化分子数也随之增加，但二者的比值不变。图中小球只说明这种比例关系。',
        ],
        [
          '再看能量分布',
          '图中两条分布曲线下的总面积相同。升温后，达到同一能量要求的分子所占比例增加。恒温压缩或充入惰性气体都不能取得这种效果。',
        ],
      ],
      247
    )

    examFigure(
      'C2025-海南-7',
      '共同反应物 A 和 Q 沿三条平行的基元反应分别生成 B、C、D',
      (i) => {
        const rates = ['v₁', 'v₂', 'v₃']
        return (
          txt(
            180,
            22,
            ['恒温　三条生成途径同时存在', '盯住 A　沿每一条路径数一次', '同一时间段内，把三份消耗量相加'][i]
          ) +
          (!i
            ? plate(55, 122, 'A ＋ Q', 'slate', 85, 44)
            : i === 1
              ? plate(55, 122, 'A', 'clay', 53, 44) + mark(55, 171, '各用 1 份', brick)
              : plate(55, 122, 'v 总', 'ochre', 79, 44)) +
          rep(3, (j) => {
            const y = 63 + j * 59,
              c = [teal, blue, plum][j],
              h = 3 - j
            return (
              l(i === 1 ? 82 : 99, 122, 117, 122, edge, 1.8) +
              p('M117 122V' + y + 'H138', edge, 1.8) +
              arrow(138, y, 263, y, c, i === 2 ? h * 1.7 : 2.25, 9) +
              (i === 1
                ? ball(154, y, 10, 'clay') + mark(211, y - 9, '消耗 A', c, 14)
                : mark(192, y - 9, rates[j], c, 16)) +
              plate(296, y, 'BCD'[j], ['jade', 'azure', 'iris'][j], 58, 35)
            )
          }) +
          txt(
            180,
            229,
            ['题设　v₁ ＞ v₂ ＞ v₃', '没有一条路径把消耗的 A 送回来', 'v 总 ＝ v₁ ＋ v₂ ＋ v₃'][i],
            i ? pine : edge,
            16
          )
        )
      },
      [
        [
          '查计量数',
          '三条反应平行发生，每条反应都消耗一份 A。三条箭头通向不同产物，B、C、D 相互之间没有串联关系。',
        ],
        [
          '加和求总速率',
          tex`在相同时间内，A 的总消耗量等于三条支路消耗量之和。同除以体积和时间得 $-\dfrac{\Delta c(\mathrm A)}{\Delta t}=\bar v_1+\bar v_2+\bar v_3$。瞬时速率同理，箭头粗细只表示大小顺序。`,
        ],
      ],
      247
    )

    examFigure(
      'C2025-湖北-10',
      '异丁酸氯代反应中，区分进气流量、反应放热和环境散热',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '放热反应中要观察哪些量？') +
            plate(77, 75, '进气流量', 'azure', 116) +
            arrow(137, 75, 205, 75, blue, 2.3) +
            bath(242, 175, 134, 89, 64, '#ffe7c2') +
            p('M212 64V145', edge, 6) +
            p('M212 64V145', ice, 2.5) +
            [
              [224, 139, 5],
              [236, 125, 4],
              [209, 121, 3],
              [229, 116, 2.5],
            ]
              .map(([x, y, z]) => spot(x, y, blue, z))
              .join('') +
            r(267, 66, 9, 80, ink) +
            r(269, 69, 5, 76, ivory) +
            r(270, 85, 3, 62, brick) +
            o(271.5, 149, 6, brick, ink, 2) +
            rep(5, (j) => l(278, 75 + 10 * j, 284, 75 + 10 * j, edge, 1.2)) +
            txt(269, 56, '温度变化', teal, 15) +
            arrow(172, 139, 137, 139, brick, 2.3) +
            txt(79, 144, '向外散热', brick, 15) +
            txt(180, 207, '只固定进气流量，温度怎样变化？', edge, 15)
          )
        if (i === 1)
          return (
            txt(180, 22, '把物质流动与能量变化分开') +
            plate(72, 68, '进气流量', 'azure', 107) +
            plate(281, 68, '温度、组成', 'ochre', 129) +
            arrow(75, 90, 141, 121, blue, 2.2) +
            arrow(273, 90, 219, 121, brick, 2.2) +
            plate(180, 144, '实际反应速率', 'slate', 148) +
            arrow(180, 165, 180, 192, brick, 2.2) +
            txt(180, 214, '单位时间内的反应放热量', brick, 16)
          )
        return (
          txt(180, 22, '简化热量收支　只比较放热和散热') +
          rep(3, (j) => {
            const y = 68 + j * 55
            return (
              arrow(27, y, 137, y, brick, 3.5, 12) +
              arrow(214, y, 283, y, blue, [1.9, 3.5, 6][j], 12) +
              plate(175, y, '体系', 'slate', 74, 34, 14) +
              txt(316, y + 5, ['升温', '稳温', '降温'][j], [brick, pine, blue][j], 15)
            )
          }) +
          txt(85, 48, '反应放热', brick, 14) +
          txt(254, 48, '散热', blue, 14) +
          txt(180, 219, '箭头越粗，单位时间内热量越多', edge, 14)
        )
      },
      [
        [
          '区分流量与速率',
          '气体进入液体能起到搅拌作用。进气流量恒定时，温度和反应物浓度仍可能改变，实际反应速率与单位时间放出的热量都未必恒定。',
        ],
        [
          '检查稳温条件',
          '在图示简化模型中，单位时间内反应放热大于散热，体系升温。二者相等才能稳温。仅固定进气流量不能保证这两项收支平衡。',
        ],
      ],
      239
    )

    examFigure(
      'C2025-黑吉辽蒙-14',
      '连续流体系中 pH 的周期性变化以及各反应涉及的氢离子',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '四种原料以固定流速持续注入') +
            ruler(40, 173, 286, 124, '时间', 'pH') +
            rep(3, (j) => {
              const x = 40 + j * 94
              return p(`M${x} 70 q29 0 32 79 q1 13 8 13 C${x + 86} 162 ${x + 56} 70 ${x + 94} 70`, teal, 2.5)
            }) +
            spot(40, 70) +
            spot(80, 162) +
            spot(134, 70) +
            mark(62, 62, 'A', ink, 16) +
            mark(89, 149, 'B', ink, 16) +
            mark(133, 61, 'C', ink, 16) +
            dash(40, 70, 322, 70, gray) +
            dash(80, 162, 268, 162, gray) +
            dim(175, 184, 268, 184, plum) +
            txt(221, 205, '周期', plum, 14) +
            dim(249, 70, 249, 162, brick) +
            mark(271, 123, '振幅', brick) +
            txt(180, 229, 'AB 段发生①～④，图线示意趋势', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '对照各步反应　每次按下列系数计算') +
            strip(
              40,
              [
                ['反应', '含硫粒子变化', 'H⁺'],
                ['①', 'SO₃²⁻ → HSO₃⁻', '消耗 1'],
                ['②', 'HSO₃⁻ → H₂SO₃', '消耗 1'],
                ['③', '3HSO₃⁻ → 3SO₄²⁻', '生成 3'],
                ['④', '3H₂SO₃ → 3SO₄²⁻', '生成 6'],
              ],
              [59, 177, 89],
              (a, b) => a > 2 && b === 2,
              31
            ) +
            txt(180, 227, '④ 的生成物还包括 Br⁻，核对总电荷', pine, 14)
          )
        return (
          txt(180, 23, '两条路径都能归还消耗的 H⁺') +
          rep(2, (j) => {
            const y = 66 + 80 * j
            return (
              plate(84, y, j ? '3 × (①＋②)' : '3 × ①', 'ochre', 129, 37, 15) +
              arrow(151, y, 220, y, teal, 2.3) +
              plate(276, y, j ? '④' : '③', 'jade', 97, 37, 16) +
              txt(84, y + 39, j ? '消耗 6H⁺' : '消耗 3H⁺', brick, 14) +
              txt(276, y + 39, j ? '生成 6H⁺' : '生成 3H⁺', pine, 14)
            )
          }) +
          txt(180, 225, '改变进料酸度，仍可影响各步的快慢', brick, 15)
        )
      },
      [
        [
          '查氢离子去向',
          tex`快速反应①②消耗 $\ce{H+}$。③生成 $\ce{H+}$。反应④中每个硫由 $+4$ 价升至 $+6$ 价，三个硫共失去六个电子，对应一个 $\ce{BrO3-}$ 还原为 $\ce{Br-}$，按电荷守恒应生成六个 $\ce{H+}$。`,
        ],
        [
          '相加看再生',
          tex`把①乘 3 后与③相加，或将①②各乘 3 后与④相加，$\ce{H+}$ 都能约去。它仍参与反应，⑤还会消耗它。改变进料酸度可能改变各步的速率，不能断言振幅和周期都不变。`,
        ],
      ],
      246
    )
  }
  {
    examFigure(
      'C2026-上海-16',
      '含 CO 的氢源中，两种催化剂对应的速率曲线随 CO 物质的量分数的变化',
      (i) => {
        const x = (u) => 40 + 264 * u
        const y = (u, j) => (j ? 106 + 61 * Math.max(0, (u - 0.4) / 0.6) ** 2 : 57 + 5 * u ** 2)
        return (
          txt(180, 21, '同一反应　比较两种铜基催化剂') +
          ruler(40, 184, 292, 129, 'CO 的物质的量分数', '反应速率') +
          rep(2, (j) => {
            const c = j ? blue : teal
            return (
              curve((u) => [x(u), y(u, j)], 0, 1, c, 2.7) +
              mark(168, j ? 96 : 49, j ? 'Cu/ZnO-cp' : 'Cu/Al₂O₃', c, 15) +
              (i === 1
                ? spot(x(0.76), y(0.76, j), c)
                : i === 2
                  ? dash(x(0.41), y(0.41, j), 321, y(0.41, j), c, 1.4) +
                    dim(319, y(0.41, j), 319, y(1, j), brick) +
                    spot(x(0.41), y(0.41, j), c) +
                    spot(x(1), y(1, j), c)
                  : '')
            )
          }) +
          (i === 1
            ? dash(x(0.76), 61, x(0.76), 184, brick, 1.5) +
              dim(x(0.76) + 11, y(0.76, 0), x(0.76) + 11, y(0.76, 1), brick) +
              mark(178, 148, '竖直比较', brick)
            : i === 2
              ? arrow(65, 145, 195, 145, brick, 2.2) + mark(130, 167, '向右看变化', brick)
              : '') +
          txt(
            180,
            239,
            [
              '图线示意趋势，横轴向右增大',
              'CO 含量相同，上方曲线对应速率更大',
              'CO 增多时，上方曲线下降较少',
            ][i],
            i ? pine : edge,
            14
          )
        )
      },
      [
        [
          '比活性',
          tex`固定 CO 的物质的量分数，沿同一条竖线找两条曲线的交点。在题图所给的范围内，$\ce{Cu/Al2O3}$ 对应的反应速率一直较高。`,
        ],
        [
          '比耐受性',
          tex`把 CO 含量从较低值提高到较高值，比较各曲线自身的降幅。$\ce{Cu/Al2O3}$ 对应的速率变化较小，说明其在题设条件下受 CO 的影响较小。`,
        ],
      ],
      256
    )

    examFigure(
      'C2026-北京-16',
      '肼与水分子的结构以及目标产物和副反应之间的关系',
      (i) => {
        if (i <= 1) {
          const bond = (...a) => l(...a, ink, 2)
          const atom = (x, y, s) => txt(x, y + 6, s, s === 'N' ? blue : s === 'O' ? brick : ink, 18)
          return (
            txt(180, 22, i ? '肼的 N—H 可以参与分子间氢键' : '把肼的结构展开，观察氮原子周围') +
            atom(80, 112, 'N') +
            bond(91, 112, 128, 112) +
            atom(139, 112, 'N') +
            rep(2, (j) => atom(38, 81 + 62 * j, 'H') + bond(48, 87 + 50 * j, 70, 103 + 18 * j)) +
            bond(150, 112, 176, 112) +
            atom(187, 112, 'H') +
            bond(139, 124, 139, 148) +
            atom(139, 160, 'H') +
            atom(257, 112, 'O') +
            rep(2, (j) => atom(297, 81 + 62 * j, 'H') + bond(268, 103 + 18 * j, 287, 87 + 50 * j)) +
            (i
              ? rep(2, (j) => dot(76 + 8 * j, 92, 2.3, blue) + dot(135 + 8 * j, 92, 2.3, blue)) +
                dash(198, 112, 246, 112, teal, 2.6, '3 4') +
                arrow(232, 70, 223, 105, teal, 1.9) +
                txt(239, 62, '氢键', pine, 15)
              : '') +
            txt(101, 201, 'N₂H₄', blue, 17) +
            txt(263, 201, 'H₂O', brick, 17) +
            txt(180, 233, i ? '蓝色小点标出氮的孤电子对' : '只表示连接关系，未画孤电子对', edge, 14)
          )
        }
        if (i === 2)
          return (
            txt(180, 23, '目标产物能否继续发生氧化反应？') +
            strip(
              43,
              [
                ['微粒', 'NH₃', 'N₂H₄', 'NH₂Cl'],
                ['氮的化合价', '−3', '−2', '−1'],
              ],
              [104, 70, 75, 81],
              (r, c) => r === 1 && c === 2,
              34
            ) +
            txt(180, 149, '题设还原性　N₂H₄ ＞ NH₃', pine, 16) +
            txt(180, 187, '肼本身更容易失去电子', edge, 15) +
            txt(180, 226, '生成肼后，还可能被继续氧化', brick, 15)
          )
        return (
          txt(180, 22, '相同反应物　两条竞争路径') +
          plate(62, 115, 'NH₂Cl', 'slate', 88) +
          rep(2, (j) => {
            const y = 70 + j * 89
            return (
              arrow(109, 115, 218, y, j ? brick : teal, 2.2) +
              mark(153, j ? 159 : 75, j ? '＋ N₂H₄' : '＋ NH₃', j ? brick : pine, 15) +
              plate(281, y, j ? '消耗肼' : '生成肼', j ? 'clay' : 'jade', 113)
            )
          }) +
          txt(180, 225, '看目标产物净生成量，区分转化率与选择性', edge, 14)
        )
      },
      [
        [
          '画分子间作用力',
          tex`图示一种 $\ce{N-H}\cdots\ce{O}$ 氢键。肼分子的氮上还有孤电子对，也可接受水分子提供的氢键。这有助于解释肼易溶于水。`,
        ],
        [
          '查氧化还原性',
          tex`按 H 为 $+1$ 价、Cl 为 $-1$ 价判断氮的化合价。生成肼时，一部分氮由 $-3$ 价升至 $-2$ 价。再看题给还原性，还要考虑肼与 $\ce{NH2Cl}$ 的副反应。`,
        ],
        [
          '区分两条去路',
          tex`$\ce{NH2Cl}$ 既可与氨反应生成肼，也可与已经生成的肼发生副反应。氨的浓度影响前一途径的反应速率。消耗同样多的 $\ce{NH2Cl}$，两条路径各占的比例不同，最终得到的肼就可能不同。`,
        ],
      ],
      250
    )

    examFigure(
      'C2026-河北-12',
      '吗啉和钌配合物共同催化的两个循环，沿含碳中间体追踪化学键',
      (i) => {
        // Ring O and N occupy opposite sites. Only the exocyclic bond from
        // formyl C to N is highlighted. The ring's C–N bonds stay in place.
        const ring = (x, y, formyl = false, hot = false) => {
          const stub = 'M' + (x + 10) + ' ' + (y - 6) + 'l12 -9 27 0 11 9'
          return (
            p(stub, ink, 2) +
            p('M' + (x + 10) + ' ' + (y + 6) + 'l12 9 27 0 11 -9', ink, 2) +
            txt(x, y + 6, 'O', brick, 16) +
            txt(x + 70, y + 6, 'N', blue, 16) +
            (formyl
              ? l(x + 80, y, x + 113, y, hot ? brick : ink, hot ? 3.5 : 2) +
                txt(x + 124, y + 6, 'C', ink, 17) +
                txt(x + 124, y - 31, 'O', brick, 16) +
                rep(2, (j) => l(x + 121 + j * 6, y - 11, x + 121 + j * 6, y - 25, ink, 1.8)) +
                l(x + 134, y, x + 153, y, ink, 1.9) +
                txt(x + 164, y + 6, 'H', ink, 16)
              : txt(x + 84, y + 6, 'H', ink, 16))
          )
        }
        if (!i)
          return (
            txt(180, 22, '只看吗啉及两个循环间传递的中间体') +
            ring(34, 95) +
            ring(165, 95, true) +
            txt(77, 144, '吗啉', blue) +
            txt(250, 144, '中间体', edge) +
            txt(180, 186, 'Ⅰ　步骤①②③　　Ⅱ　步骤④⑤⑥', ink, 15) +
            txt(180, 220, '给来自 CO₂ 的碳做标记', pine, 15)
          )
        if (i === 1)
          return (
            txt(180, 23, '只追踪环外的 C—N 键') +
            ring(79, 104, true, true) +
            l(176, 109, 176, 129, brick, 1.7) +
            txt(177, 148, '环外的键', brick, 15) +
            plate(87, 199, 'Ⅰ 中③形成', 'jade', 141) +
            plate(267, 199, 'Ⅱ 中⑤断裂', 'clay', 143)
          )
        return (
          txt(180, 23, '把两个循环加起来，消去中间体') +
          plate(69, 112, '循环Ⅰ', 'slate', 93) +
          plate(291, 112, '循环Ⅱ', 'slate', 93) +
          arrow(83, 88, 121, 63, teal, 1.9) +
          txt(180, 60, '含酰胺基的中间体', pine, 14) +
          arrow(236, 64, 276, 88, teal, 1.9) +
          arrow(268, 136, 226, 168, blue, 2) +
          txt(180, 177, '吗啉', blue, 15) +
          arrow(134, 168, 92, 136, blue, 2) +
          txt(180, 222, 'CO₂ ＋ H₂ → CO ＋ H₂O', pine, 17)
        )
      },
      [
        [
          '盯住同一根键',
          '吗啉环内的两根 C—N 键一直保留。来自二氧化碳的碳在步骤③与吗啉的氮成键。中间体进入循环Ⅱ后，步骤④还保留着这根键，步骤⑤才断裂并释放吗啉。',
        ],
        [
          '叠加两个循环',
          tex`吗啉在循环Ⅰ中被消耗，在循环Ⅱ中再生。钌配合物也再生。消去中间体与催化剂，按原子守恒得 $\ce{CO2 + H2 -> CO + H2O}$，步骤③的 M 是水。`,
        ],
      ],
      240
    )
  }

})()
