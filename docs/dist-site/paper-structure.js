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
  function fraction(x, y, w, top, bottom, col = ink, size = 15) {
    return (
      txt(x, y - 8, top, col, size) +
      l(x - w / 2, y, x + w / 2, y, col, 1.6) +
      txt(x, y + size + 5, bottom, col, size)
    )
  }
  function shares(x, y, w, h, parts) {
    const total = parts.reduce((a, v) => a + v[0], 0)
    return parts
      .map(([v, c, s]) => {
        const span = (w * v) / total
        const art = flat(x, y, span, h, c) + (s ? txt(x + span / 2, y + h / 2 + 5, s, ink, 14) : '')
        x += span
        return group(art, 'data-share="' + v + '/' + total + '"')
      })
      .join('')
  }
  {
    examFigure(
      'C2022-山东-20',
      '丁内酯加氢生成丁二醇，跟踪快速平衡与两条较慢的副反应',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '反应Ⅰ为快速平衡　Ⅱ、Ⅲ较慢') +
            plate(45, 103, 'BL', 'slate', 56) +
            plate(158, 103, 'BD', 'jade', 58) +
            arrow(75, 98, 125, 98, teal, 2) +
            arrow(125, 108, 75, 108, teal, 2) +
            txt(101, 80, '＋2H₂', pine, 14) +
            arrow(189, 99, 232, 68, brick, 2) +
            plate(288, 65, 'THF ＋ 水', 'ochre', 109, 38, 14) +
            arrow(189, 107, 232, 141, brick, 2) +
            plate(288, 145, 'BuOH ＋ 水', 'ochre', 118, 38, 14) +
            txt(206, 164, '＋H₂', brick, 14) +
            txt(180, 205, 't₁ 时两种主组分的份额分别为 0.48、0.36', edge, 14) +
            txt(180, 232, '份额的分母不含氢气', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '取等量原料，从两端达到同一快速平衡') +
            plate(62, 72, 'BL', 'slate', 70) +
            plate(295, 72, 'BD', 'jade', 70) +
            arrow(105, 72, 167, 72, brick, 2.3) +
            arrow(253, 72, 171, 72, blue, 2.3) +
            txt(138, 52, '放热 X', brick, 14) +
            txt(212, 52, '吸热 Y', blue, 14) +
            txt(180, 118, 'X ＜ Y　从 BL 起步的转化较少', edge, 15) +
            txt(180, 149, '快速平衡时 BL 多于 BD', pine, 15) +
            shares(35, 169, 290, 36, [
              [48, '#b8d9e0', 'BL　0.48'],
              [36, mint, 'BD　0.36'],
            ]) +
            txt(180, 233, '只取两者的比，氢气分压约为总压', edge, 14)
          )
        const parts = [
          [48, '#b8d9e0', 'BL　0.48'],
          [36, mint, 'BD　0.36'],
          [8, peach],
          [8, '#93c2ff'],
        ]
        return (
          txt(180, 23, i === 2 ? '把除 H₂ 以外的总量看作 1' : '数出所有保留四个碳原子的分子') +
          shares(20, 75, 320, 38, parts) +
          (i === 2
            ? dim(289, 62, 340, 62, brick) +
              txt(289, 49, '余下 0.16', brick, 14) +
              l(301, 116, 239, 144, brick, 1.6) +
              txt(208, 164, '有机副产物合计', brick, 14) +
              l(327, 116, 327, 145, blue, 1.6) +
              txt(325, 164, '水', blue) +
              txt(180, 210, '每条副反应都生成等物质的量的水', edge, 14) +
              txt(180, 237, '水占 0.16 ÷ 2 ＝ 0.08', pine, 15)
            : dim(20, 131, 314.4, 131, teal) +
              txt(167, 156, '有机物合计 0.92', pine, 15) +
              dim(173.6, 59, 288.8, 59, teal) +
              txt(231, 47, '目标产物', pine, 14) +
              txt(100, 211, 'BD 产率 ＝', ink, 16) +
              fraction(183, 205, 72, '0.36', '0.92', pine, 16) +
              txt(269, 211, '≈ 39%', brick, 17))
        )
      },
      [
        [
          '辨认主组分',
          tex`先忽略慢反应。由 $X<Y$，BL 达平衡时的转化份额较小，故 BL 对应较高的平台。用同一分母的份额之比代替分压之比，$K_p=\dfrac{0.36/0.48}{(3.0\times10^3)^2}\approx8.3\times10^{-8}\ \mathrm{kPa^{-2}}$。`,
        ],
        [
          '平分余量',
          tex`$t_1$ 时主组分占 $0.48+0.36=0.84$。反应Ⅱ、Ⅲ每生成 1 mol 有机副产物就生成 1 mol 水，余下的 $0.16$ 由两种有机副产物的合计量和水等分。`,
        ],
        [
          '换产率分母',
          tex`原料和各有机产物每个分子都含 4 个碳。按碳守恒，原料初始物质的量等于此时所有有机物的总物质的量，计算产率时分母应扣除水。`,
        ],
      ],
      255
    )

    examFigure(
      'C2022-江苏-10',
      '氨还原尾气中的 NO，检查物态、计量系数和氮元素价态',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '氨参与的尾气净化　全部为气体') +
            txt(180, 76, '4NH₃ ＋ O₂ ＋ 4NO', ink, 18) +
            arrow(173, 94, 173, 137, pine, 2.2) +
            arrow(187, 137, 187, 94, pine, 2.2) +
            txt(180, 171, '4N₂ ＋ 6H₂O', ink, 18) +
            txt(180, 216, '哪些物质的浓度进入平衡常数？', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '按气态物质的计量系数填指数') +
            strip(
              42,
              [
                ['气体', 'NH₃', 'O₂', 'NO', 'N₂', 'H₂O'],
                ['计量数', 4, 1, 4, 4, 6],
              ],
              [72, 60, 48, 48, 48, 58],
              (a, b) => b === 5,
              30
            ) +
            txt(54, 162, 'K ＝', ink, 17) +
            fraction(205, 156, 237, 'c⁴(N₂) c⁶(H₂O)', 'c⁴(NH₃) c(O₂) c⁴(NO)', pine, 16) +
            txt(180, 215, 'H₂O 为气体，浓度取六次方', brick, 15)
          )
        return (
          txt(180, 23, '单看氨所含的氮原子') +
          plate(71, 83, 'NH₃', 'azure', 84) +
          plate(289, 83, 'N₂', 'jade', 84) +
          arrow(116, 83, 242, 83, teal, 2.2) +
          rep(3, (j) => ball(151 + j * 29, 54, 10, 'ochre') + txt(151 + j * 29, 59, '−', ink, 14)) +
          txt(71, 141, 'N 为 −3 价', blue) +
          txt(289, 141, 'N 为 0 价', pine) +
          txt(180, 182, '每个氮原子失去 3 个电子', brick) +
          txt(180, 216, '消耗 1 mol NH₃　转移 3 mol 电子', ink, 15)
        )
      },
      [
        [
          '写浓度商',
          '氮气和水蒸气是生成物，写在分子。氨气、氧气和一氧化氮写在分母。题目明确给出水蒸气，不能按液态水处理。达到平衡时，代入平衡浓度所得即为 K。',
        ],
        [
          '另算电子数',
          tex`氨中每个氮从 $-3$ 价升到 $0$ 价。消耗 $1\ \mathrm{mol}$ 氨时转移的电子数为 $3N_\mathrm A$，即约 $1.81\times10^{24}$。不必再把氧化剂得到的电子计入一次。`,
        ],
      ],
      235
    )

    examFigure(
      'C2022-河北-16',
      '氢燃烧、甲烷重整与水煤气变换，联系燃料电池放电及脱氢能量图',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '两条制氢反应　各组分均为气体') +
            txt(180, 62, 'Ⅰ　CH₄ ＋ H₂O ⇌ CO ＋ 3H₂', ink, 16) +
            txt(180, 100, 'Ⅱ　CO ＋ H₂O ⇌ CO₂ ＋ H₂', ink, 16) +
            strip(
              124,
              [
                ['初始量', 'CH₄', 'H₂O'],
                ['实验一', '1 mol', '1 mol'],
                ['实验二', '1 mol', '5 mol'],
              ],
              [110, 100, 100]
            ) +
            txt(180, 242, '用甲烷的转化率和 CO₂ 的生成量列式', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '按 1 mol 氢气完全燃烧计算') +
            l(21, 63, 121, 63, ink, 2.3) +
            txt(75, 51, 'H₂ ＋ ½O₂', ink, 15) +
            l(140, 157, 234, 157, ink, 2.3) +
            txt(191, 146, 'H₂O(g)', ink, 15) +
            l(250, 174, 340, 174, ink, 2.3) +
            txt(299, 205, 'H₂O(l)', ink, 15) +
            arrow(121, 64, 140, 156, brick, 2.4) +
            arrow(234, 157, 250, 174, brick, 2.4, 6) +
            mark(76, 130, '−242 kJ', brick) +
            mark(297, 151, '−44 kJ', brick) +
            txt(180, 240, 'ΔH ＝ −242 − 44 ＝ −286 kJ/mol', brick, 16)
          )
        if (i === 2)
          return (
            txt(180, 22, '实验一　按反应分别记录变化量 / mol') +
            strip(
              42,
              [
                ['物质', 'Ⅰ', 'Ⅱ', '平衡量'],
                ['CH₄', '−α', '0', '1 − α'],
                ['H₂O', '−α', '−b', '1 − α − b'],
                ['CO', '＋α', '−b', 'α − b'],
                ['CO₂', '0', '＋b', 'b'],
                ['H₂', '＋3α', '＋b', '3α ＋ b'],
              ],
              [68, 79, 70, 110],
              (a, b) => a === 3 && b > 0,
              28
            ) +
            txt(180, 242, 'Ⅰ 使气体增加 2α mol，Ⅱ 不改变总量', pine, 14)
          )
        if (i === 3)
          return (
            txt(180, 22, '先除以总量，再代入物质的量分数') +
            txt(180, 63, '实验一　总量 (2 ＋ 2α) mol', edge, 15) +
            txt(41, 118, 'Kₓ ＝', ink, 16) +
            fraction(208, 112, 261, '(α − b)(3α ＋ b)³', '(1 − α)(1 − α − b)(2 ＋ 2α)²', pine, 15) +
            txt(180, 173, '实验二　总量 (6 ＋ 2α) mol', edge, 15) +
            txt(72, 221, 'x(H₂) ＝', ink, 16) +
            fraction(164, 215, 87, '3α ＋ b', '6 ＋ 2α', blue, 15) +
            txt(267, 221, '≈ 0.43', brick, 16)
          )
        if (i === 4)
          return (
            txt(180, 22, '燃料在负极失电子　用产物清点氧') +
            strip(
              42,
              [
                ['由哪种原子算', '产物', '氧原子数'],
                ['n 个碳', 'n CO₂', '2n'],
                ['2n＋2 个氢', '(n＋1) H₂O', 'n＋1'],
              ],
              [115, 109, 103],
              (a, b) => b === 2 && a > 0,
              32
            ) +
            txt(180, 173, '每个烷烃分子需 (3n ＋ 1) 个 O²⁻', pine, 15) +
            txt(180, 208, '负电荷由电子带出', edge, 14) +
            txt(180, 240, '2(3n ＋ 1) ＝ 6n ＋ 2', brick, 16)
          )
        const levels = [
          ['a', 0, 101],
          ['b', 1, 137],
          ['c', 2, 55],
          ['d', 2, 78],
          ['e', 2, 99],
          ['f', 3, 74],
          ['g', 3, 121],
          ['h', 3, 176],
          ['i', 4, 149],
          ['j', 4, 191],
        ]
        const x = (u) => 42 + 65 * u
        return (
          txt(180, 22, '甲醇脱氢　相对能量示意') +
          ruler(31, 206, 304, 166) +
          dash(31, 101, 324, 101, gray) +
          arrow(47, 105, 102, 134, teal, 2.4) +
          arrow(113, 139, 230, 174, teal, 2.4) +
          arrow(243, 178, 296, 190, teal, 2.4) +
          levels
            .map(([s, k, y]) => {
              const c = 'abhj'.includes(s) ? teal : gray
              return spot(x(k), y, c) + mark(x(k) + 14, y + 3, s, c, 15)
            })
            .join('') +
          rep(5, (k) => tick(x(k), 206, k)) +
          txt(180, 249, '脱去的氢原子数　b 到 h 跨两格', pine, 14)
        )
      },
      [
        [
          '补液化热',
          tex`$1\ \mathrm{mol}$ 氢气质量按 2 g 计，燃烧生成水蒸气放热 $2\times121=242\ \mathrm{kJ}$。燃烧热以液态水为终态，水蒸气凝结还要放热 44 kJ。`,
        ],
        [
          '按反应记账',
          tex`实验一只有 1 mol 甲烷。转化率为 $\alpha$ 时，Ⅰ消耗 $\alpha\ \mathrm{mol}$ 甲烷。Ⅱ生成 $b\ \mathrm{mol}$ 二氧化碳，也就消耗这么多 CO。相同温度和总压下加入惰性气体使反应气体分压减小，有利于Ⅰ正向进行。`,
        ],
        [
          '换成摩尔分数',
          tex`Ⅰ平衡式的分子、分母总次数分别为 4、2，所以总量的平方留在分母。实验二有 $\alpha=0.90,\ b=0.65$，氢气为 $3.35\ \mathrm{mol}$，气体共 $7.80\ \mathrm{mol}$。`,
        ],
        [
          '核对负极',
          '氢气或烷烃在燃料电池负极被氧化。对烷烃，先按碳、氢守恒写二氧化碳和水，再用氧离子补足氧，最后用电荷守恒算出放出的电子数。',
        ],
        [
          '沿能量降低方向读图',
          '纵向越低，相对能量越低。按本题图中给出的可能产物寻找连续降低的路线，依次经过 a、b、h、j。横向是脱氢个数，并不要求每次只跨一格。图中没有给出各步活化能。',
        ],
      ],
      267
    )
  }
  {
    examFigure(
      'C2022-海南-16',
      '空间站氧循环中二氧化碳甲烷化的平衡组成、温度与副反应',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '甲烷化反应　恒容 10 L　均为气体') +
            txt(180, 64, 'CO₂ ＋ 4H₂ ⇌ 2H₂O ＋ CH₄', ink, 17) +
            strip(
              89,
              [
                ['量 / mol', 'CO₂', 'H₂', 'H₂O', 'CH₄'],
                ['初始', '0.10', '0.40', '0', '0'],
                ['平衡', '？', '？', '？', '0.05'],
              ],
              [80, 65, 61, 62, 63],
              (a, b) => a === 2 && b === 4,
              33
            ) +
            txt(180, 228, '此处先只考虑生成甲烷的反应', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '先用 CH₄ 的生成量推算其他变化量') +
            strip(
              43,
              [
                ['量 / mol', 'CO₂', 'H₂', 'H₂O', 'CH₄'],
                ['初始', '0.10', '0.40', '0', '0'],
                ['变化', '−0.05', '−0.20', '＋0.10', '＋0.05'],
                ['平衡', '0.05', '0.20', '0.10', '0.05'],
              ],
              [80, 65, 61, 62, 63],
              (a, b) => a === 2 && b > 0,
              32,
              14
            ) +
            txt(180, 205, 'CO₂ 转化率 0.05 ÷ 0.10 ＝ 50%', pine, 15) +
            txt(180, 234, '平衡物质的量分别除以 10 L', edge, 14)
          )
        if (i === 2)
          return (
            txt(180, 22, '代入平衡浓度　单位 mol/L') +
            txt(39, 72, 'K ＝', ink, 16) +
            fraction(173, 66, 197, '0.010² × 0.005', '0.005 × 0.020⁴', pine, 16) +
            txt(305, 72, '＝ 625', brick, 16) +
            ruler(53, 202, 279, 90, 't / ℃', 'K') +
            [580, 620, 660].map((k) => yt(53, 202 - 0.9 * (k - 580), k)).join('') +
            [658, 659, 660, 661, 662].map((a) => tick(53 + 40 * (a - 657), 202, a)).join('') +
            l(63, 121.675, 293, 199.3, teal, 2.6) +
            dash(53, 161.5, 181, 161.5, brick) +
            dash(181, 161.5, 181, 202, brick) +
            spot(181, 161.5, brick) +
            l(185, 158, 220, 142, brick, 1.4) +
            mark(240, 145, '625', brick) +
            txt(180, 247, '由 K 向右，再向下读约 660.2 ℃', edge, 14)
          )
        if (i === 3)
          return (
            txt(180, 22, '升温时 K 减小，正反应放热') +
            ruler(44, 195, 275, 140, '反应进程', '能量') +
            rep(
              3,
              (k) =>
                dash(44, 195 - (k + 1) * 42, 306, 195 - (k + 1) * 42, gray) +
                yt(44, 195 - (k + 1) * 42, (k ? k + 1 : '') + 'a')
            ) +
            p('M46 111H113C137 111 140 69 172 69C212 69 218 173 258 173H306', teal, 2.6) +
            dim(120, 69, 120, 111, brick) +
            mark(96, 96, 'Eₐ', brick, 15) +
            mark(274, 142, '低于 a', pine) +
            txt(180, 242, '图示一种可能的终态，放热量大于 Eₐ', edge, 14)
          )
        return (
          txt(180, 22, '再看竞争反应　取 2 min 的读数') +
          txt(180, 52, '浓度单位 μmol/L　温度单位 ℃', edge, 14) +
          strip(
            68,
            [
              ['温度', '催化剂', '甲醇', '甲烷'],
              ['350', 'Ⅰ', '10.8', '12722'],
              ['350', 'Ⅱ', '9.2', '10775'],
              ['400', 'Ⅰ', '345.2', '42780'],
              ['400', 'Ⅱ', '34', '38932'],
            ],
            [73, 79, 81, 92],
            (a, b) => a === 4 && b >= 2,
            28,
            14
          ) +
          txt(180, 242, '400 ℃ 下，Ⅱ 生成的甲醇明显较少', pine, 14)
        )
      },
      [
        [
          '核对转化率',
          tex`每生成 1 mol 甲烷，同时消耗 1 mol 二氧化碳和 4 mol 氢气，并生成 2 mol 水蒸气。二氧化碳的转化率用消耗量除以初始量。`,
        ],
        [
          '由 K 查温度',
          tex`$K=\dfrac{c^2(\ce{H2O})c(\ce{CH4})}{c(\ce{CO2})c^4(\ce{H2})}$。水为气态，必须入式。两边气体计量数之和不同，不能用物质的量直接代替浓度。`,
        ],
        [
          '补全能量图',
          tex`正反应活化能为 $3a-2a=a$。正反应放热且 $|\Delta H|>E_\mathrm a$，因此生成物能量低于 $2a-a=a$。图中生成物平台的位置不唯一。`,
        ],
        [
          '比较主副产物',
          tex`在 $350\ ^\circ\mathrm C$ 用催化剂Ⅰ，甲醇平均生成速率为 $10.8/2=5.4\ \mathrm{\mu mol/(L\cdot min)}$。升至 $400\ ^\circ\mathrm C$ 后，同一时间内生成甲烷较多，此温度下催化剂Ⅱ的甲烷与甲醇浓度比更高。`,
        ],
      ],
      265
    )

    examFigure(
      'C2022-湖南-16',
      '水煤气的两步反应、吸收二氧化碳后的酸碱平衡与阴极还原',
      (i) => {
        if (!i)
          return (
            txt(180, 21, '恒温恒容　起始水蒸气 1 mol　碳足量') +
            txt(180, 61, 'Ⅰ　C(s) ＋ H₂O(g) ⇌ CO(g) ＋ H₂(g)', ink, 15) +
            txt(180, 98, 'Ⅱ　CO(g) ＋ H₂O(g) ⇌ CO₂(g) ＋ H₂(g)', ink, 14) +
            strip(
              124,
              [
                ['反应', 'ΔH / (kJ·mol⁻¹)'],
                ['Ⅰ', '＋131.4'],
                ['Ⅱ', '−41.1'],
              ],
              [99, 188],
              () => false,
              29
            ) +
            txt(180, 242, '平衡时水转化 50%，CO 为 0.1 mol', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, 'Ⅰ 耗水 a mol，Ⅱ 耗水 b mol') +
            strip(
              42,
              [
                ['变化量 / mol', 'Ⅰ', 'Ⅱ', '合计'],
                ['H₂O', '−a', '−b', '−0.5'],
                ['CO', '＋a', '−b', '＋0.1'],
              ],
              [119, 62, 62, 86],
              (a, b) => a > 0 && b === 1,
              31
            ) +
            txt(180, 166, 'a ＋ b ＝ 0.5　　 a − b ＝ 0.1', ink, 15) +
            txt(180, 203, 'a ＝ 0.3　　b ＝ 0.2', pine, 17) +
            txt(180, 239, 'Ⅰ 生成 CO，Ⅱ 又消耗一部分 CO', edge, 14)
          )
        if (i === 2)
          return (
            txt(180, 22, '总热效应要同时计算吸热与放热') +
            flat(42, 51, 276, 32, peach) +
            txt(180, 73, 'Ⅰ　吸热 0.3 × 131.4 kJ', ink, 15) +
            flat(42, 110, 218.45, 32, mint) +
            flat(260.45, 110, 57.55, 32, '#b6cced') +
            txt(151, 132, '净吸热', pine, 15) +
            arrow(289, 177, 289, 146, blue, 2) +
            txt(224, 200, 'Ⅱ　放热 0.2 × 41.1 kJ', blue, 15) +
            txt(180, 242, '净吸热 31.2 kJ', brick, 16)
          )
        if (i === 3)
          return (
            txt(180, 22, '恒温恒容　用初始水蒸气确定分压') +
            strip(
              45,
              [
                ['气体', 'H₂O', 'CO', 'CO₂', 'H₂'],
                ['n / mol', '0.5', '0.1', '0.2', '0.5'],
                ['p / MPa', '0.10', '0.02', '0.04', '0.10'],
              ],
              [84, 62, 60, 63, 62],
              (a, b) => a === 2 && b > 0 && b !== 3,
              32
            ) +
            txt(54, 195, 'Kₚ ＝', ink, 16) +
            fraction(159, 189, 136, '0.02 × 0.10', '0.10', pine, 16) +
            txt(287, 195, '＝ 0.02', brick, 16) +
            txt(180, 239, '纯固体 C 不出现在分压式中', edge, 14)
          )
        if (i === 4)
          return (
            txt(180, 22, '吸收塔中比较 HCO₃⁻ 和 CO₃²⁻') +
            txt(180, 58, 'HCO₃⁻ ⇌ H⁺ ＋ CO₃²⁻', ink, 17) +
            rep(
              2,
              (j) =>
                txt(85, 100 + j * 40, j ? 'CO₃²⁻' : 'HCO₃⁻', j ? blue : pine, 16) +
                rep(j ? 1 : 2, (k) => flat(147 + 76 * k, 82 + j * 40, 74, 27, j ? '#99cfeb' : mint))
            ) +
            txt(180, 192, 'c(H⁺) ＝ Kₐ₂ × 2 ＝ 1.0 × 10⁻¹⁰ mol/L', edge, 14) +
            txt(180, 232, 'pH ＝ 10', pine, 17)
          )
        return (
          txt(180, 22, 'CO₂ 电还原为乙烯　只看阴极') +
          plate(73, 79, '2CO₂', 'slate', 92, 43, 17) +
          arrow(122, 79, 229, 79, teal, 2.4) +
          plate(282, 79, 'C₂H₄', 'jade', 99, 43, 17) +
          txt(73, 135, 'C 为 ＋4 价', brick) +
          txt(282, 135, 'C 为 −2 价', pine) +
          txt(180, 172, '两个碳原子共得 12 个电子', blue, 15) +
          txt(180, 209, '2CO₂ ＋ 12H⁺ ＋ 12e⁻', ink, 16) +
          txt(180, 239, '→ C₂H₄ ＋ 4H₂O', ink, 16)
        )
      },
      [
        [
          '用 CO 求两步进度',
          '水在两步中都减少，CO 在两步中的变化方向相反。将和、差两式相加就能求出第一步的反应量。不要把平衡时剩下的 CO 当作第一步生成的全部 CO。',
        ],
        [
          '按符号加热量',
          tex`按题给反应式，$\Delta H_1>0$、$\Delta H_2<0$。代入两步的反应量，$0.3\times131.4-0.2\times41.1=31.2$，总计吸热 $31.2\ \mathrm{kJ}$。`,
        ],
        [
          '从量求分压',
          tex`温度和容积相同，分压与该气体的物质的量成正比。由初始水蒸气 $1\ \mathrm{mol}$ 对应 $0.2\ \mathrm{MPa}$ 换算。Ⅰ的平衡式为 $K_p=p(\ce{CO})p(\ce{H2})/p(\ce{H2O})$。`,
        ],
        [
          '定位第二级电离',
          tex`两种离子相差一个质子，对应碳酸的第二级电离。$c(\ce{H+})=K_{\mathrm a2}\dfrac{c(\ce{HCO3-})}{c(\ce{CO3^2-})}$。碳酸氢根浓度为碳酸根的 2 倍，代入求 pH。`,
        ],
        [
          '检查电荷',
          tex`图示质子交换膜允许质子迁移。阴极发生还原反应，先按碳的化合价算电子数，再用 $\ce{H+}$ 和 $\ce{H2O}$ 配平。式中左右两边总电荷都为 0。`,
        ],
      ],
      261
    )

    examFigure(
      'C2022-辽宁-12',
      '固体 X 分解生成气体 Y 和 Z，由三个时段的平均速率考察加料瞬间',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '2X(s) ⇌ Y(g) ＋ 2Z(g)　恒容 1 L') +
            strip(
              46,
              [
                ['时间段 / min', 'Z 平均生成速率'],
                ['0～2', '0.20'],
                ['0～4', '0.15'],
                ['0～6', '0.10'],
              ],
              [137, 179],
              () => false,
              32
            ) +
            txt(180, 207, '速率单位 mol/(L·min)', edge, 14) +
            txt(180, 237, '各段都从 0 min 开始', pine, 15)
          )
        if (i === 1)
          return (
            txt(180, 22, '平均速率乘整段时长　求 c(Z)') +
            rep(3, (j) => {
              const y = 63 + 49 * j,
                w = j ? 6 : 4
              return (
                txt(49, y + 5, 2 + 2 * j + ' min', edge, 15) +
                rep(w, (k) => flat(91 + k * 31, y - 12, 29, 25, k < 4 ? mint : peach)) +
                txt(310, y + 5, j ? '0.60' : '0.40', ink, 15)
              )
            }) +
            txt(180, 207, '4、6 min 均为 0.60 mol/L', edge, 15) +
            txt(180, 237, 'K ＝ 0.30 × 0.60² ＝ 0.108', pine, 16)
          )
        return (
          txt(180, 22, '另作假设　在 2 min 时加入 0.20 mol Z') +
          strip(
            42,
            [
              ['浓度 / (mol·L⁻¹)', 'Y', 'Z'],
              ['加入前', '0.20', '0.40'],
              ['刚加入', '0.20', '0.60'],
              ['原实验平衡', '0.30', '0.60'],
            ],
            [153, 82, 90],
            (a, b) => a === 2 && b > 0,
            30
          ) +
          txt(180, 197, 'Q ＝ 0.20 × 0.60² ＝ 0.072', brick, 16) +
          txt(180, 236, 'Q ＜ K　正反应速率仍大于逆反应速率', pine, 14)
        )
      },
      [
        [
          '先还原浓度',
          tex`三个时段相互重叠，不能逐段累加。由 $0.15\times4=0.10\times6=0.60$ 判断原实验已达平衡。Y 浓度为 Z 的一半，固体 X 不写入 K。`,
        ],
        [
          '再算加入瞬间',
          tex`恒容下刚加 Z 时，Y 的浓度仍是 $0.20\ \mathrm{mol/L}$。Z 达到原平衡浓度，不代表体系已经达到平衡。此时 $Q<K$，净反应仍向右进行。`,
        ],
      ],
      255
    )
  }
  {
    examFigure(
      'C2022-重庆-17',
      '水煤气变换的两个出口，辨认钯膜反应侧与透过侧的氢气',
      (i) => {
        if (!i)
          return (
            txt(180, 23, 'CO ＋ H₂O ⇌ CO₂ ＋ H₂') +
            txt(64, 70, '原料', edge, 15) +
            arrow(91, 65, 121, 65, edge, 2) +
            txt(181, 70, '反应侧', ink, 15) +
            arrow(223, 65, 258, 65, teal, 2) +
            txt(300, 70, '出口 a', pine, 15) +
            panel(38, 90, 284, 40, 'slate') +
            rep(2, (j) => rep(17, (k) => ball(49 + 16 * k + 6 * j, 101 + 16 * j, 7, 'azure'))) +
            mark(180, 115, 'Pd 膜', ink, 16) +
            txt(64, 161, '出口 b', blue, 15) +
            arrow(135, 156, 100, 156, blue, 2) +
            txt(181, 161, '透过侧', ink, 15) +
            arrow(260, 156, 225, 156, edge, 2) +
            txt(300, 161, 'N₂', edge, 15) +
            txt(180, 202, '等量 CO、H₂O 起始，同温同压', edge, 15) +
            txt(180, 235, 'CO 平衡转化率　无膜 75%　有膜 90%', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '按 CO 和 H₂O 各 1 mol 计') +
            strip(
              42,
              [
                ['平衡量 / mol', 'CO', 'H₂O', 'CO₂', 'H₂'],
                ['无膜', '0.25', '0.25', '0.75', '0.75'],
                ['有膜的 a 侧', '0.10', '0.10', '0.90', 'x'],
              ],
              [110, 55, 55, 55, 54],
              (a, b) => a === 2 && b === 4,
              34,
              14
            ) +
            txt(110, 195, 'K ＝', ink, 16) +
            fraction(180, 189, 76, '0.75²', '0.25²', pine, 16) +
            txt(252, 195, '＝ 9', ink, 16) +
            txt(180, 238, '氢移出反应侧，平衡向右移动', pine, 15)
          )
        if (i === 2)
          return (
            txt(180, 22, '反应侧仍按同一温度的 K 计算') +
            txt(58, 72, '9 ＝', ink, 17) +
            fraction(148, 66, 111, '0.90 × x', '0.10²', pine, 16) +
            txt(272, 72, 'x ＝ 0.10', pine, 16) +
            txt(180, 123, '总产氢量 0.90 mol', edge, 15) +
            shares(27, 146, 306, 33, [
              [1, mint, 'a'],
              [8, '#9cd0ef', 'b　0.80 mol'],
            ]) +
            txt(180, 217, '氢气质量比　a ∶ b ＝ 1 ∶ 8', brick, 16)
          )
        return (
          txt(180, 22, '电化学法　分开两个电极的气体') +
          plate(77, 94, '阳极', 'slate', 82) +
          plate(283, 94, '阴极', 'azure', 82) +
          panel(169, 39, 22, 131, 'ochre') +
          arrow(120, 94, 240, 94, pine, 2.4) +
          mark(148, 82, 'H⁺', pine, 15) +
          txt(76, 52, 'CO、H₂O', edge, 14) +
          txt(76, 151, 'CO₂', pine, 15) +
          txt(284, 151, 'H₂', blue, 16) +
          txt(180, 199, '每转化 1 mol CO，阳极侧少 1 mol 气体', ink, 14) +
          txt(180, 236, 'CO 转化率 ＝ (a ＋ b)(1 − y) / a', pine, 16)
        )
      },
      [
        [
          '无膜时求 K',
          tex`两边气体计量数之和相同，浓度式中的总体积可约去。无膜时先算出 $K=9$。有膜时氢在钯膜表面解离并透过膜，反应侧氢气减少，CO 的平衡转化率升高。`,
        ],
        [
          '按出口分配',
          tex`按出口 a 仍满足平衡处理。$0.90\ \mathrm{mol}$ 是总生成量，其中 $0.10\ \mathrm{mol}$ 留在 a 侧，其余 $0.80\ \mathrm{mol}$ 从 b 排出。两股氢气的摩尔质量相同，质量比等于物质的量之比。`,
        ],
        [
          '再看电化学法',
          tex`阳极上 $\ce{CO + H2O -> CO2 + 2H+ + 2e-}$，质子穿过电解质，在阴极得到电子生成氢气。此问用 $a,b$ 表示进料量。阳极气体减少量 $(a+b)(1-y)$ 恰等于 CO 的反应量。`,
        ],
      ],
      255
    )

    examFigure(
      'C2023-上海-20',
      '四种温度下反应 15 分钟时的 A 转化率及剩余 B 的浓度',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '2A(g) ＋ B(g) ⇌ 2C(g)') +
            txt(180, 56, '按物质的量比 2 ∶ 1 充入 A、B', edge, 14) +
            rep(4, (j) => {
              const x = 57 + 80 * j,
                h = [12, 84, 84, 72][j]
              return (
                flat(x - 19, 178 - h, 38, h, ['#8bccc4', mint, mint, peach][j]) +
                txt(x, 170 - h, h / 1.2 + '%', ink, 14) +
                txt(x, 199, 'T' + sub(j + 1), edge, 15)
              )
            }) +
            l(22, 178, 334, 178, ink, 1.6) +
            txt(180, 233, '纵向为 15 min 时 A 的转化率，向右温度升高', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, 'T₄　两种原料的转化率相同') +
            shares(29, 64, 302, 34, [
              [60, peach, '已反应 60%'],
              [40, mint, '剩余 40%'],
            ]) +
            dim(210.2, 113, 331, 113, teal) +
            txt(271, 138, 'B 剩 0.50 mol/L', pine, 14) +
            txt(180, 177, 'B 初始浓度 0.50 ÷ 40% ＝ 1.25 mol/L', ink, 15) +
            txt(180, 222, 'A 初始浓度 2 × 1.25 ＝ 2.50 mol/L', ink, 15)
          )
        return (
          txt(180, 22, '按 T₄ 时已达平衡的前提计算') +
          strip(
            42,
            [
              ['浓度 / (mol·L⁻¹)', 'A', 'B', 'C'],
              ['初始', '2.50', '1.25', '0'],
              ['平衡', '1.00', '0.50', '1.50'],
            ],
            [144, 61, 63, 61],
            (a, b) => a === 2 && b > 0,
            32,
            14
          ) +
          txt(73, 182, 'K ＝', ink, 16) +
          fraction(175, 176, 118, '1.50²', '1.00² × 0.50', pine, 16) +
          txt(277, 182, '＝ 4.5', brick, 16) +
          txt(180, 232, '只给定时读数，不能严格证明已经平衡', edge, 14)
        )
      },
      [
        [
          '反推初始浓度',
          tex`原料按计量比投入，A 转化 $60\%$ 时，B 也转化 $60\%$。由 B 剩余浓度反推初始浓度，再用初始配比求 A。`,
        ],
        [
          '说清假设',
          '回忆版给的是定时转化率。按常见模型，假定高温下降段已达到平衡，则可用末态浓度计算图示的 K。若不能确认已达平衡，相同算法只能给出这一时刻的浓度商。',
        ],
      ],
      251
    )

    examFigure(
      'C2023-山东-20',
      '甲酸在水溶液中沿快慢两条路径分解，观察一氧化碳浓度峰值',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '同一份甲酸，两条分解途径') +
            txt(180, 62, 'Ⅰ　HCOOH ⇌ CO ＋ H₂O　快', ink, 16) +
            txt(180, 98, 'Ⅱ　HCOOH ⇌ CO₂ ＋ H₂　慢', ink, 16) +
            strip(
              124,
              [
                ['浓度 / (mol·L⁻¹)', 'HCOOH', 'CO', 'CO₂'],
                ['初始', '1.00', '0', '0'],
                ['t₁', '？', '0.70', '0.16'],
              ],
              [131, 79, 58, 58],
              () => false,
              29,
              14
            ) +
            txt(180, 240, '忽略碳的其他存在形式，水浓度视为常数', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '把反应Ⅰ倒过来，与反应Ⅱ相加') +
            rep(2, (j) => {
              const y = 72 + 62 * j
              return (
                plate(j ? 74 : 284, y, 'HCOOH', 'ochre', 99) +
                arrow(134, y, 229, y, teal, 2.1) +
                txt(j ? 284 : 74, y + 5, j ? 'CO₂ ＋ H₂' : 'CO ＋ H₂O', ink, 15)
              )
            }) +
            txt(180, 189, 'CO ＋ H₂O ⇌ CO₂ ＋ H₂', pine, 16) +
            txt(180, 229, 'ΔH ＝ ΔH₂ − ΔH₁', brick, 17)
          )
        if (i === 2)
          return (
            txt(180, 22, 't₁ 时逐一清点含碳物质') +
            shares(19, 66, 322, 35, [
              [70, mint, 'CO　0.70'],
              [16, peach, '0.16'],
              [14, '#a8d1e5', '？'],
            ]) +
            txt(270, 51, 'CO₂', brick, 15) +
            l(319, 104, 290, 129, blue, 1.7) +
            txt(271, 152, 'HCOOH', blue, 15) +
            txt(180, 187, '甲酸浓度 1.00 − 0.70 − 0.16 ＝ 0.14', edge, 15) +
            txt(180, 230, 'K₁ ＝ 0.70 ÷ 0.14 ＝ 5', pine, 17)
          )
        if (i === 3)
          return (
            txt(180, 22, '最终平衡　氢气浓度为 y mol/L') +
            strip(
              42,
              [
                ['物质', 'CO₂', 'H₂', '甲酸', 'CO'],
                ['浓度值', 'y', 'y', 'x', '5x'],
              ],
              [82, 60, 55, 68, 61],
              (a, b) => a === 1 && b >= 3,
              33
            ) +
            txt(180, 143, 'y ＋ x ＋ 5x ＝ 1', ink, 16) +
            txt(180, 176, 'x ＝ (1 − y) / 6', pine, 16) +
            txt(88, 222, 'K₂ ＝', ink, 16) +
            fraction(145, 216, 42, 'y²', 'x', blue, 16) +
            txt(190, 222, '＝', ink, 16) +
            fraction(244, 216, 61, '6y²', '1 − y', pine, 16)
          )
        return (
          txt(180, 22, 'H⁺ 只加快Ⅰ　观察 CO 峰顶') +
          ruler(41, 185, 283, 133, '时间', 'c(CO)') +
          p('M41 185 C63 185 76 92 124 92 S208 164 310 164', gray, 2.6) +
          p('M41 185 C50 149 65 66 94 66 S161 164 310 164', teal, 2.6, 'none', '6 3') +
          dash(94, 66, 94, 185, teal) +
          dash(124, 92, 124, 185, gray) +
          spot(94, 66) +
          spot(124, 92, gray) +
          mark(98, 51, 'a', pine, 16) +
          mark(226, 65, '虚线　有盐酸', pine) +
          mark(239, 96, '实线　原实验', edge) +
          txt(180, 232, '只示意峰值的相对位置，终态比值不变', edge, 14)
        )
      },
      [
        [
          '消去甲酸',
          '水气变换的反应物正是反应Ⅰ的生成物。把Ⅰ反向，焓变也取相反数。再与Ⅱ相加，甲酸作为中间体恰好约去。',
        ],
        [
          '抓住快平衡',
          tex`三种含碳物质每个分子都只有一个碳原子，浓度之和恒为 $1.00\ \mathrm{mol/L}$。反应Ⅰ很快达到平衡，按题意 $K_1=c(\ce{CO})/c(\ce{HCOOH})$。`,
        ],
        [
          '把比值用到底',
          tex`由Ⅱ的计量比，平衡时二氧化碳与氢气浓度相同。其余碳在 CO 与甲酸间按 $5:1$ 分配，所以 $c(\ce{CO})/c(\ce{CO2})=\dfrac{5(1-y)}{6y}$。再代入Ⅱ求 $K_2$。`,
        ],
        [
          '比较到峰时间',
          tex`加入盐酸后Ⅰ更快建立平衡，达到 CO 峰值的时刻更早。Ⅱ消耗甲酸较少，峰值时二氧化碳浓度较小，CO 峰值较高。温度相同，快平衡中的 $c(\ce{CO})/c(\ce{HCOOH})$ 仍为 5。`,
        ],
      ],
      258
    )
  }
  // A half arrow denotes one electron. A pair is drawn on two shafts
  // pointing in opposite directions in the same box.
  function orbitals(cx, cy, slots, n, step = 40) {
    return rep(slots, (j) => {
      const x = cx + step * (j - (slots - 1) / 2)
      const m = Number(j < n) + Number(j + slots < n)
      return group(
        flat(
          x - step / 2 + 1,
          cy - step / 2 + 1,
          step - 2,
          step - 2,
          m === 2 ? '#ffdda3' : m ? '#c8eddf' : ivory
        ) +
          rep(m, (k) => {
            const a = x + (m === 1 ? 0 : k === 0 ? -5 : 5),
              d = k ? -1 : 1,
              b = step * 0.29
            return (
              l(a, cy + b * d, a, cy - b * d, ink, 1.9) +
              l(a, cy - b * d, a - 5 * d, cy + (6 - b) * d, ink, 1.9)
            )
          }),
        'data-electrons="' + m + '"'
      )
    })
  }
  {
    examFigure(
      'C2023-广东-19',
      '亚铁配合物的浓度曲线及稀土配合物的特征氢峰面积',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '研究一　观察硝酸氧化亚铁配合物') +
            plate(86, 61, '[FeR₃]²⁺', 'ochre', 107) +
            arrow(143, 61, 211, 61, teal, 2) +
            plate(270, 61, '[FeR₃]³⁺', 'azure', 107) +
            txt(180, 120, '研究二　配体上特征氢的相对峰面积', ink, 14) +
            strip(
              138,
              [
                ['初始比', 'S(L)', 'S(ML)', 'S(ML₂)'],
                ['a', 'x', '＜0.01', '0.64'],
                ['b', '＜0.01', '0.40', '0.60'],
              ],
              [75, 75, 86, 91],
              () => false,
              29,
              14
            ) +
            txt(180, 250, '初始比取 M 与 L 的初始浓度之比', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '基态 Fe²⁺　3d 能级的电子排布') +
            orbitals(180, 70, 5, 6, 50) +
            dim(105, 111, 301, 111, teal) +
            txt(203, 136, '4 个未成对电子', pine, 15) +
            txt(180, 178, '两个 [FeR₃]²⁺ 共失去 2 个电子', edge, 15) +
            txt(180, 215, 'NO₃⁻ ＋ 3H⁺ ＋ 2e⁻ → HNO₂ ＋ H₂O', brick, 15) +
            txt(180, 248, 'N 由 ＋5 价降到 ＋3 价', pine, 15)
          )
        if (i === 2)
          return (
            txt(180, 22, '曲线Ⅲ　c([FeR₃]²⁺) / (10⁻⁴ mol·L⁻¹)') +
            ruler(50, 182, 274, 144, 't / min') +
            [1, 1.5].map((c) => yt(50, 182 - 85 * c, c.toFixed(1))).join('') +
            [0, 1, 2, 3].map((a) => tick(50 + 67 * a, 182, a)).join('') +
            p('M50 54.5C81 55 105 64 117 97S163 149 184 157S234 172 302 172', teal, 2.6) +
            dash(50, 97, 117, 97, brick) +
            dash(117, 97, 117, 182, brick) +
            dash(50, 54.5, 177, 54.5, brick) +
            spot(117, 97, brick) +
            dim(176, 54.5, 176, 97, brick) +
            mark(242, 85, '下降 0.50', brick) +
            txt(180, 245, '首分钟平均消耗速率 5 × 10⁻⁵ mol/(L·min)', pine, 14)
          )
        if (i === 3)
          return (
            txt(180, 22, '按未检出项近似为 0 处理') +
            txt(180, 57, 'a 组　x ≈ 1 − 0.64 ＝ 0.36', edge, 15) +
            txt(180, 92, 'b 组　先数配体，再数配合物', ink, 15) +
            rep(2, (j) => {
              const y = 127 + 51 * j
              return (
                txt(48, y + 5, j ? 'ML₂' : 'ML', ink, 16) +
                rep(j ? 3 : 4, (k) => {
                  const x = 85 + (j ? 62 : 34) * k
                  return (
                    flat(x, y - 16, j ? 57 : 29, 32, j ? '#b9deff' : '#bdf0e1') +
                    rep(j ? 2 : 1, (m) => ball(x + 14 + 28 * m, y, 9, 'jade'))
                  )
                }) +
                txt(311, y + 5, j ? '0.30' : '0.40', j ? blue : pine, 15)
              )
            }) +
            txt(180, 215, '每个绿色球对应 0.10 份配体', edge, 14) +
            txt(180, 247, 'c(ML₂) ∶ c(ML) ＝ 3 ∶ 4', pine, 16)
          )
        return (
          txt(180, 22, '吸光实验的交点　浓度都除以 c₀(L)') +
          txt(180, 55, '按 L 守恒分配总量 1', edge, 15) +
          shares(19, 74, 322, 35, [
            [4, '#dce8e5', 'L　0.40'],
            [4, mint, 'ML　0.40'],
            [2, '#9fd2f5', '0.20'],
          ]) +
          l(308, 110, 308, 127, blue, 2) +
          txt(228, 148, 'ML₂ 为 0.20 ÷ 2 ＝ 0.10', blue, 15) +
          txt(180, 186, '参与配位的 M 为 0.40 ＋ 0.10', pine, 15) +
          txt(68, 229, '转化率 ＝', ink, 15) +
          fraction(166, 223, 69, '0.50', '0.51', pine, 16) +
          txt(263, 229, '≈ 98%', brick, 17)
        )
      },
      [
        [
          '排电子',
          tex`游离的基态 $\ce{Fe^2+}$ 的 $3d^6$ 先在五个轨道各放一个电子，第六个才配对。两个亚铁配离子被氧化时共失去两个电子，硝酸根的还原产物应为 $\ce{HNO2}$。`,
        ],
        [
          '读首分钟',
          tex`硝酸浓度为 $3.0\ \mathrm{mol/L}$ 时，亚铁配合物浓度下降最快，对应曲线Ⅲ。取首分钟从 $1.50$ 到 $1.00$ 的差，别漏纵轴的 $10^{-4}$。曲线示意前段趋势。`,
        ],
        [
          '换算峰面积',
          tex`谱图数的是配体上的特征氢。b 组的 $\ce{ML2}$ 每份带两份配体，故浓度比为 $(0.60/2):0.40=3:4$。`,
        ],
        [
          '再数金属离子',
          tex`吸光实验是另一组数据。交点处 L 和 ML 各占初始配体浓度的 0.40。余下 0.20 用于形成 $\ce{ML2}$，对应 0.10 份 M。把两种配合物中的 M 相加，再除以初始比 0.51。`,
        ],
      ],
      267
    )

    examFigure(
      'C2023-重庆-14',
      '逆水煤气变换和甲烷化并行时，读含碳气体曲线的交点 N',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '等体积 CO₂、H₂ 起始　局部趋势') +
            ruler(39, 177, 289, 118, '温度', '含碳气体中所占体积分数') +
            p('M42 85C96 85 120 99 167 129S244 172 313 175', blue, 2.6) +
            p('M42 176C104 164 131 152 167 129S228 70 310 70', teal, 2.6, 'none', '6 4') +
            mark(85, 74, 'CH₄', blue, 15) +
            mark(272, 58, 'CO', pine, 15) +
            spot(167, 129, brick) +
            mark(167, 111, 'N', brick, 16) +
            txt(180, 225, '只画 CO 与 CH₄，不画 CO₂', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, 'N 点　两种气体各取 1 份') +
            rep(2, (j) => {
              const y = 75 + j * 77
              return (
                txt(32, y + 5, j ? 'Ⅱ' : 'Ⅰ', edge, 16) +
                plate(99, y, j ? 'CH₄' : 'CO', j ? 'azure' : 'jade', 74) +
                txt(164, y + 5, '＋', ink, 16) +
                rep(j ? 2 : 1, (k) => plate(213 + k * 79, y, 'H₂O', 'ochre', 69, 37))
              )
            }) +
            txt(180, 214, '水的物质的量为 1 ＋ 2 ＝ 3 份', pine, 15)
          )
        return (
          txt(180, 22, '同一混合气体中，分压比等于物质的量比') +
          rep(
            2,
            (j) =>
              txt(58, 82 + j * 62, j ? 'H₂O' : 'CH₄', j ? brick : blue, 16) +
              rep(j ? 3 : 1, (k) => flat(99 + 74 * k, 58 + j * 62, 69, 34, j ? peach : '#a7d8ed'))
          ) +
          txt(180, 210, 'p(H₂O) ＝ 3p(CH₄)', pine, 18)
        )
      },
      [
        [
          '对齐含碳产物',
          'N 点的纵坐标相同。CO 与甲烷在同一混合气体中的体积分数相等，物质的量也相等。每生成一份 CO，Ⅰ生成一份水。每生成一份甲烷，Ⅱ生成两份水。',
        ],
        [
          '把水合并',
          tex`水蒸气没有出现在含碳气体的曲线上，必须从两条反应计算。由 $p_i=x_i p_{\text{总}}$，两种气体的分压比等于物质的量之比。`,
        ],
      ],
      243
    )

    examFigure(
      'C2024-安徽-17',
      '乙烷氧化脱氢、直接脱氢与乙烯和乙烷的选择性吸附',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '制乙烯　对照两条氧化脱氢反应') +
            txt(180, 65, '2C₂H₆ ＋ O₂ → 2C₂H₄ ＋ 2H₂O', ink, 16) +
            txt(180, 98, 'ΔH₁ ＝ −209.8 kJ/mol', blue, 15) +
            txt(180, 150, 'C₂H₆ ＋ CO₂ → C₂H₄ ＋ H₂O ＋ CO', ink, 16) +
            txt(180, 183, 'ΔH₂ ＝ ＋178.1 kJ/mol', brick, 15) +
            txt(180, 231, '各组分均为气体，怎样消去含氢物质？', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '将第二式反向并加倍，再加到第一式') +
            strip(
              42,
              [
                ['计量变化', 'C₂H₆', 'C₂H₄', 'H₂O'],
                ['第一式', '−2', '＋2', '＋2'],
                ['反向两倍', '＋2', '−2', '−2'],
              ],
              [99, 76, 76, 75],
              () => false,
              32
            ) +
            txt(180, 173, '留下　2CO ＋ O₂ → 2CO₂', pine, 16) +
            txt(180, 207, 'ΔH₃ ＝ −209.8 − 2 × 178.1', edge, 15) +
            txt(180, 236, '＝ −566 kJ/mol', brick, 16)
          )
        if (i === 2)
          return (
            txt(180, 22, '单独直接脱氢　起始 1 mol 乙烷') +
            strip(
              42,
              [
                ['组分', 'C₂H₆', 'C₂H₄', 'H₂', '合计'],
                ['平衡 / mol', '0.75', '0.25', '0.25', '1.25'],
                ['摩尔分数', '0.60', '0.20', '0.20', '1'],
              ],
              [90, 63, 63, 56, 57],
              (a, b) => a === 2 && b > 0 && b !== 4,
              33,
              14
            ) +
            txt(64, 190, 'Kₓ₁ ＝', ink, 16) +
            fraction(178, 184, 131, '0.20 × 0.20', '0.60', pine, 16) +
            txt(285, 190, '＝ 1/15', brick, 16) +
            txt(180, 237, '先算总量，再把每个组分除以总量', edge, 14)
          )
        if (i === 3)
          return (
            txt(180, 22, '若另一条反应也消耗乙烷和氢气') +
            txt(180, 57, 'C₂H₆ ＋ H₂ ⇌ 2CH₄', ink, 17) +
            rep(2, (j) => {
              const y = 105 + j * 55
              return (
                txt(45, y + 5, j ? 'H₂' : 'C₂H₆', edge, 15) +
                flat(84, y - 14, j ? 78 : 234, 28, j ? '#9ad0ef' : mint) +
                flat(j ? 135 : 291, y - 14, 27, 28, peach) +
                txt(j ? 110 : 185, y + 5, j ? '0.25' : '0.75', ink, 14)
              )
            }) +
            txt(180, 202, '橙色示意消耗同样多，氢气降幅更大', brick, 14) +
            txt(180, 235, '直接脱氢反应正向移动，乙烯产率增大', pine, 14)
          )
        return (
          txt(180, 22, '等体积通入两种气体，比较出口浓度') +
          ruler(42, 184, 290, 127, '时间', 'c / c₀') +
          yt(42, 116, '1') +
          dash(42, 116, 319, 116, gray) +
          p('M42 183H115C140 175 154 67 209 67S249 116 313 116', blue, 2.6) +
          p('M42 183H180C222 183 212 116 313 116', teal, 2.5, 'none', '6 3') +
          mark(210, 52, 'p', blue, 16) +
          spot(209, 67, blue) +
          mark(99, 151, 'C₂H₆', blue, 15) +
          mark(270, 159, 'C₂H₄', pine, 15) +
          txt(180, 236, '曲线示意趋势　乙烷先出，乙烯后出', edge, 14)
        )
      },
      [
        [
          '配系数求焓变',
          '按生成二氧化碳的方向，第二式应倒过来。再乘 2，三种含氢物质的系数正好抵消。焓变也要反号并乘 2。',
        ],
        [
          '用物质的量分数',
          tex`乙烷转化 $25\%$ 时，生成乙烯和氢气各 $0.25\ \mathrm{mol}$，总物质的量变成 $1.25\ \mathrm{mol}$。题目定义的 $K_x$ 用摩尔分数计算。`,
        ],
        [
          '看竞争反应',
          tex`从直接脱氢的平衡组成出发，若甲烷生成反应消耗等量的氢气和乙烷，氢气减少的比例更大。总量不变，直接脱氢的反应商 $x(\ce{C2H4})x(\ce{H2})/x(\ce{C2H6})$ 减小，反应向生成乙烯的方向移动。`,
        ],
        [
          '看出口峰',
          '乙烯的 π 电子与一价铜离子的 4s 空轨道形成配位键，吸附较强。p 点乙烷的出口浓度比入口还高，乙烯尚少。先前吸附的乙烷被乙烯逐步替换，可以解释这一峰。',
        ],
      ],
      255
    )
  }
  {
    examFigure(
      'C2024-江西-9',
      '刚性容器中异丙醇脱氢，平衡后再加入等量异丙醇和丙酮',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '恒温　体积 1 L　各物质均为气体') +
            txt(180, 58, '(CH₃)₂CHOH ⇌ (CH₃)₂CO ＋ H₂', ink, 17) +
            strip(
              85,
              [
                ['物质', 'X 异丙醇', 'Y 丙酮', 'Z 氢气'],
                ['起始量', '1 mol', '0', '0'],
                ['再加入', '1 mol', '1 mol', '0'],
              ],
              [78, 94, 78, 78],
              () => false,
              33,
              14
            ) +
            txt(180, 223, '原平衡时 c(Y) ＝ 0.40 mol/L', edge, 15)
          )
        if (i === 1)
          return (
            txt(180, 22, '只算原平衡　浓度单位 mol/L') +
            strip(
              41,
              [
                ['阶段', 'X', 'Y', 'Z'],
                ['起始', '1.0', '0', '0'],
                ['变化', '−0.4', '＋0.4', '＋0.4'],
                ['平衡', '0.6', '0.4', '0.4'],
              ],
              [88, 79, 79, 79],
              (a, b) => a === 3 && b > 0,
              31
            ) +
            txt(69, 205, 'K ＝', ink, 16) +
            fraction(172, 199, 127, '0.4 × 0.4', '0.6', pine, 16) +
            txt(282, 205, '≈ 0.267', pine, 16)
          )
        return (
          txt(180, 22, '刚加入时，比较浓度　单位 mol/L') +
          rep(3, (j) => {
            const y = 57 + 36 * j,
              v = [0.6, 0.4, 0.4][j]
            return (
              txt(33, y + 5, 'XYZ'[j], edge, 16) +
              flat(61, y - 11, 139 * v, 22, mint) +
              (j < 2 ? flat(61 + 139 * v, y - 11, 139, 22, peach) : '') +
              txt(315, y + 5, ['1.6', '1.4', '0.4'][j], ink, 15)
            )
          }) +
          txt(180, 166, '橙色表示新加入的量，Z 浓度未变', edge, 14) +
          txt(180, 199, 'Q ＝ 1.4 × 0.4 ÷ 1.6 ＝ 0.35', brick, 16) +
          txt(180, 228, 'Q ＞ K　逆反应速率较大', pine, 15)
        )
      },
      [
        [
          '算原平衡',
          '方程式中三者计量数都是 1。每生成一份丙酮，就生成一份氢气、消耗一份异丙醇。用原平衡浓度计算 K。',
        ],
        [
          '比浓度商',
          tex`刚加料时反应尚未来得及移动。恒容使 $c(\mathrm Z)$ 保持原值。将这一刻的三个浓度都代入 $Q=c(\mathrm Y)c(\mathrm Z)/c(\mathrm X)$。结果大于 K，说明此时 $v_{\text{正}}<v_{\text{逆}}$。`,
        ],
      ],
      245
    )

    examFigure(
      'C2024-重庆-14',
      '醋酸甲酯加氢反应，在 t 分钟时读三只容器中的酯的剩余量',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '各加入 1 mol 醋酸甲酯和 9.8 mol H₂') +
            ruler(53, 195, 266, 132, '温度', 'n(酯) / mol') +
            [0.1, 0.2, 0.6].map((v) => yt(53, 195 - v * 195, v.toFixed(1))).join('') +
            [0.6, 0.1, 0.2]
              .map((v, j) => {
                const x = 112 + j * 69,
                  y = 176 - 159 * v
                return (
                  dash(53, y, x, y, gray) +
                  dash(x, 195, x, y, gray) +
                  spot(x, y, teal, 4.5) +
                  mark(x + 17, y - 5, '甲乙丙'[j], pine, 15) +
                  tick(x, 195, 'T' + sub(j + 1))
                )
              })
              .join('') +
            txt(180, 239, '均为 10 L 恒容容器，在同一时刻读数', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '取丙容器，先把剩余量换成反应量') +
            shares(31, 54, 298, 37, [
              [8, mint, '反应 0.80 mol'],
              [2, '#c7ddea', '剩余'],
            ]) +
            dim(269, 109, 329, 109, blue) +
            txt(298, 134, '0.20 mol', blue, 14) +
            txt(180, 165, '1 份酯 ＋ 2 份 H₂ ⇌ 1 份乙醇 ＋ 1 份甲醇', ink, 14) +
            txt(180, 204, '每消耗 1 份酯，气体总量减少 1 份', pine, 15) +
            txt(180, 232, '此时乙醇为 0.80 mol', brick, 15)
          )
        return (
          txt(180, 22, '同一时刻　核对丙中各组分 / mol') +
          strip(
            42,
            [
              ['物质', '酯', 'H₂', '乙醇', '甲醇', '合计'],
              ['初始', '1.0', '9.8', '0', '0', '10.8'],
              ['t 时', '0.2', '8.2', '0.8', '0.8', '10.0'],
            ],
            [61, 49, 48, 55, 55, 62],
            (a, b) => a === 2 && (b === 3 || b === 5),
            31,
            14
          ) +
          txt(87, 179, '乙醇体积分数 ＝', ink, 15) +
          fraction(195, 173, 62, '0.8', '10.0', pine, 16) +
          txt(271, 179, '＝ 8%', brick, 17) +
          txt(180, 227, '不需要先判断丙是否达到平衡', edge, 15)
        )
      },
      [
        [
          '用消耗量列式',
          '丙中的酯从 1 mol 减至 0.2 mol。按反应的计量比，氢气消耗 1.6 mol，乙醇和甲醇分别生成 0.8 mol。',
        ],
        [
          '重算气体总量',
          tex`用该时刻的乙醇物质的量除以此时的气体总物质的量，即得体积分数。总量也可由 $10.8-0.8=10.0\ \mathrm{mol}$ 得到。`,
        ],
      ],
      258
    )

    examFigure(
      'C2024-重庆-17',
      '正戊烷生成异戊烷和新戊烷的两条异构化反应，比较分压平衡常数',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '正戊烷的两条异构化正反应') +
            p('M25 89L46 74L67 89L88 74L109 89', ink, 2.5) +
            txt(67, 114, '正戊烷', ink, 14) +
            arrow(114, 79, 160, 53, teal, 1.9) +
            arrow(114, 85, 160, 115, blue, 1.9) +
            p('M167 63L189 48L211 63L233 48M189 48V31', teal, 2.6) +
            txt(288, 58, '异戊烷', pine, 14) +
            p('M179 112H225M202 89V135', blue, 2.5) +
            txt(288, 118, '新戊烷', blue, 14) +
            strip(
              149,
              [
                ['生成物', '456 K', '486 K', '512 K'],
                ['异戊烷', '2.80', '2.50', '2.31'],
                ['新戊烷', '1.40', '1.00', '0.77'],
              ],
              [93, 76, 76, 76],
              () => false,
              29,
              14
            ) +
            txt(180, 261, '表中数值为分压平衡常数', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '目标方向　新戊烷变成异戊烷') +
            plate(61, 78, '新戊烷', 'azure', 84, 41, 14) +
            arrow(105, 78, 138, 78, blue, 2.1) +
            plate(180, 78, '正戊烷', 'slate', 81, 41, 14) +
            arrow(223, 78, 255, 78, teal, 2.1) +
            plate(299, 78, '异戊烷', 'jade', 84, 41, 14) +
            txt(123, 52, '反向②', blue, 14) +
            txt(239, 52, '正向①', pine, 14) +
            txt(180, 142, '两个平衡式中都含 p(正戊烷)', edge, 15) +
            txt(48, 202, 'Kₚ ＝', ink, 16) +
            fraction(152, 196, 136, 'p(异戊烷)', 'p(新戊烷)', pine, 15) +
            txt(246, 202, '＝', ink, 16) +
            fraction(293, 196, 51, 'K₁', 'K₂', ink, 16) +
            txt(180, 255, '反向先取倒数，反应相加再相乘', edge, 14)
          )
        return (
          txt(180, 23, '比较相同方向的平衡常数') +
          [2, 2.5, 3]
            .map((v, j) => {
              const x = 75 + j * 104,
                y = 166 - v * 39
              return (
                flat(x - 22, y, 44, v * 39, mint) +
                txt(x, y - 9, v.toFixed(1), pine, 15) +
                txt(x, 189, [456, 486, 512][j] + ' K', edge, 14)
              )
            })
            .join('') +
          l(27, 166, 331, 166, ink, 1.8) +
          txt(180, 222, '温度升高，K₁ / K₂ 增大', pine, 15) +
          txt(180, 254, '新戊烷 → 异戊烷　吸热', brick, 16)
        )
      },
      [
        [
          '消去共同原料',
          tex`设反应①、②的平衡常数分别是 $K_1,K_2$。在 $456\ \mathrm K$，异戊烷与新戊烷的分压比为 $2.80/1.40=2$，也是它们的体积比。`,
        ],
        [
          '重新比较温度',
          tex`在 $486\ \mathrm K$，比值为 $2.50/1.00=2.5$。在 $512\ \mathrm K$，比值为 $2.31/0.77=3$。升温使目标反应的平衡常数增大，说明从新戊烷生成异戊烷吸热。`,
        ],
      ],
      276
    )

    examFigure(
      'C2025-上海-8',
      '环氧丙烷与二氧化碳生成碳酸丙烯酯，观察第一步反应的正逆方向',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '回忆版　这里只讨论第一步可逆反应') +
            p('M31 77V117L65 97L38 74M65 97H98', ink, 2.25) +
            txt(31, 72, 'O', brick, 16) +
            txt(139, 102, '＋ CO₂', ink, 17) +
            arrow(172, 93, 222, 93, teal, 2.2) +
            arrow(222, 103, 172, 103, teal, 2.2) +
            p('M252 88L279 72L306 88M311 104L298 134H260L247 104M298 134L328 151', ink, 2.2) +
            l(276, 73, 276, 51, ink, 2) +
            l(282, 73, 282, 51, ink, 2) +
            txt(279, 46, 'O', brick, 16) +
            txt(245, 100, 'O', brick, 16) +
            txt(313, 100, 'O', brick, 16) +
            txt(64, 179, '环氧丙烷', edge, 15) +
            txt(280, 179, 'PC', edge, 15) +
            txt(180, 223, '按题设，各物质都为气体', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '按同一反应、同一时间段比较') +
            rep(2, (j) => {
              const y = 70 + j * 69
              return (
                plate(70, y, j ? '生成 CO₂' : '消耗 CO₂', j ? 'azure' : 'jade', 109, 39, 15) +
                plate(290, y, j ? '消耗 PC' : '生成 PC', j ? 'azure' : 'jade', 109, 39, 15) +
                arrow(j ? 233 : 127, y, j ? 127 : 233, y, j ? blue : teal, 2.7) +
                txt(180, y - 13, j ? '逆反应' : '正反应', j ? blue : pine, 14)
              )
            }) +
            txt(180, 196, '计量数都为 1', edge, 15) +
            txt(180, 228, '平衡时 v正(CO₂) ＝ v逆(PC)', pine, 16)
          )
        return (
          txt(180, 22, '密闭体系总质量随时间怎样变化？') +
          ruler(47, 174, 271, 105, '时间', '体系总质量') +
          p('M47 102H306', ink, 2.5) +
          txt(113, 137, '反应过程中', edge, 14) +
          txt(244, 137, '平衡后', pine, 14) +
          dash(180, 69, 180, 174, teal, 1.7) +
          txt(180, 229, '前后都不变，不能单凭这一点判平衡', brick, 15)
        )
      },
      [
        [
          '选不同方向',
          tex`第一步中每消耗 1 mol 二氧化碳，就生成 1 mol PC。平衡时正反应消耗 $\ce{CO2}$ 的速率等于逆反应消耗 PC 的速率。比较的是同一可逆反应的两个方向。`,
        ],
        [
          '排除恒定量',
          '用宏观量判断平衡，先问它在反应过程中是否会变。体系总质量从开始就不变，不能据此判断平衡。回忆版的其他条件缺失，结论限于上述反应。',
        ],
      ],
      249
    )
  }
  {
    examFigure(
      'C2026-上海-20',
      '混合气中的氢气参与储氢反应，追踪气体总量与氢气的物质的量分数',
      (i) => {
        if (!i)
          return (
            txt(180, 22, 'GBL(l) ＋ 2H₂(g) ⇌ BDO(l)', ink, 17) +
            txt(180, 62, '起始 1 mol GBL　混合气体共 6 mol', edge, 15) +
            strip(
              88,
              [
                ['时间', '氢气的物质的量分数'],
                ['0', '0.500'],
                ['t min', '0.375'],
              ],
              [99, 221],
              () => false,
              32
            ) +
            txt(180, 223, '每分钟平均生成多少 BDO？', pine, 15)
          )
        if (i === 1)
          return (
            txt(180, 23, '设生成 x mol BDO，消耗 2x mol H₂') +
            strip(
              47,
              [
                ['气体量 / mol', 'H₂', '其余气体', '合计'],
                ['初始', '3', '3', '6'],
                ['平衡', '3 − 2x', '3', '6 − 2x'],
              ],
              [103, 77, 75, 79],
              (a, b) => a === 2 && b !== 0 && b !== 2,
              32,
              14
            ) +
            fraction(119, 187, 103, '3 − 2x', '6 − 2x', pine, 16) +
            txt(232, 193, '＝ 0.375', ink, 17) +
            txt(180, 237, '液态的原料和产物都不计入气体总量', edge, 14)
          )
        return (
          txt(180, 23, '解得 x ＝ 0.60　回代检验') +
          txt(43, 76, '起始', edge) +
          shares(76, 54, 260, 34, [
            [3, mint, 'H₂　3 mol'],
            [3, '#bdd5e1', '其余　3 mol'],
          ]) +
          txt(43, 137, '平衡', edge) +
          shares(128, 115, 208, 34, [
            [1.8, mint, '1.8 mol'],
            [3, '#bdd5e1', '其余　3 mol'],
          ]) +
          txt(180, 187, '1.8 ÷ (1.8 ＋ 3) ＝ 0.375', pine, 16) +
          txt(180, 231, '平均每分钟生成 (0.60 / t) mol BDO', brick, 15)
        )
      },
      [
        [
          '分母也在变',
          '气相中初始氢气为 3 mol。反应只消耗其中的氢气，其余气体的物质的量保持 3 mol。因此写氢气的物质的量分数时，分子和分母都要减去氢气消耗量。',
        ],
        [
          '换算产物量',
          tex`由分数式求得氢气消耗 $1.2\ \mathrm{mol}$，生成 BDO 为其一半。题目问每分钟的平均生成量，除以 $t$ 即可，不需要再除容器体积。`,
        ],
      ],
      254
    )

    examFigure(
      'C2026-上海-22',
      '按理论储氢量的百分比计算剩余氢气，再用气体浓度列平衡式',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '储氢反应Ⅰ　密闭容器 2 L') +
            plate(71, 84, 'GBL(l)', 'slate', 92) +
            txt(136, 90, '＋', ink, 16) +
            plate(190, 84, '2H₂(g)', 'azure', 79) +
            arrow(232, 78, 253, 78, teal, 2, 6) +
            arrow(253, 90, 232, 90, teal, 2, 6) +
            plate(301, 84, 'BDO(l)', 'jade', 89) +
            txt(180, 144, '1 mol 储氢材料　6 mol 混合气体', edge, 15) +
            txt(180, 180, '初始氢气的物质的量分数为 0.50', edge, 15) +
            txt(180, 224, '实际储氢量为理论最大值的 90%', pine, 15)
          )
        if (i === 1)
          return (
            txt(180, 23, '先比较供氢量与储氢容量') +
            rep(3, (j) => {
              const y = 62 + 47 * j,
                w = [3, 2, 1.8][j]
              return (
                txt(55, y + 5, ['供氢量', '最大容量', '实际储氢'][j], edge, 14) +
                flat(105, y - 13, 68 * w, 26, ['#a2d6e9', peach, mint][j]) +
                txt(105 + 68 * w + 20, y + 5, w.toFixed(1), ink, 14)
              )
            }) +
            txt(180, 200, '长度按 H₂ 的物质的量表示　单位 mol', edge, 14) +
            txt(180, 233, '90% 乘的是 2 mol', brick, 16)
          )
        return (
          txt(180, 23, '平衡时氢气剩余 3 − 1.8 ＝ 1.2 mol') +
          txt(180, 68, 'c(H₂) ＝ 1.2 ÷ 2 ＝ 0.60 mol/L', pine, 16) +
          txt(180, 110, '按题设模型，平衡式只计氢气', edge, 15) +
          txt(47, 171, 'K ＝', ink, 17) +
          fraction(111, 165, 77, '1', 'c²(H₂)', pine, 17) +
          txt(170, 171, '＝', ink, 16) +
          fraction(219, 165, 64, '1', '0.60²', pine, 16) +
          txt(270, 171, '＝', ink, 16) +
          fraction(309, 165, 36, '25', '9', brick, 17) +
          txt(180, 232, '氢气在反应物一侧，浓度在分母', edge, 14)
        )
      },
      [
        [
          '找准百分比基准',
          tex`每 1 mol GBL 理论上能储存 2 mol 氢气。初始氢气有 $6\times0.5=3\ \mathrm{mol}$，已经过量。实际储氢量为 $2\times90\%=1.8\ \mathrm{mol}$。`,
        ],
        [
          '用剩余浓度',
          '平衡常数用平衡时的浓度，先扣除已经储存的氢气，再除以容积。按此题对液态组分的简化处理，平衡式中只保留气态氢气的浓度项。',
        ],
      ],
      250
    )

    examFigure(
      'C2026-北京-12',
      '等浓度氢气与碘蒸气生成 HI，读能量图和氢气转化率',
      (i) => {
        if (!i)
          return (
            txt(180, 23, 'H₂(g) ＋ I₂(g) ⇌ 2HI(g)', ink, 17) +
            ruler(34, 175, 281, 113, '反应进程', '能量') +
            p('M36 134H101C153 134 137 64 180 64S215 152 265 152H302', teal, 2.7) +
            dash(85, 64, 273, 64, edge, 1.35) +
            dim(90, 64, 90, 134, brick) +
            dim(271, 64, 271, 152, blue) +
            mark(70, 105, 'E₁', brick, 16) +
            mark(291, 111, 'E₂', blue, 16) +
            mark(78, 157, 'H₂ ＋ I₂', ink, 14) +
            mark(263, 138, '2HI', ink, 15) +
            txt(180, 228, '初始浓度均为 c₀，H₂ 的平衡转化率为 b', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '以 c₀ 为浓度单位，按 H₂ 的转化率列式') +
            strip(
              44,
              [
                ['阶段', 'H₂', 'I₂', 'HI'],
                ['起始', '1', '1', '0'],
                ['变化', '−b', '−b', '＋2b'],
                ['平衡', '1 − b', '1 − b', '2b'],
              ],
              [80, 84, 84, 79],
              (a, b) => a > 1 && b === 3,
              30
            ) +
            txt(180, 201, '每消耗 1 份氢气，生成 2 份 HI', pine, 15) +
            txt(180, 233, '在 tₐ 时刻，HI 的浓度增量为 2ac₀', edge, 14)
          )
        if (i === 2)
          return (
            txt(180, 23, '把实际平衡浓度代入表达式') +
            txt(60, 87, 'K ＝', ink, 17) +
            fraction(205, 81, 201, '(2bc₀)²', 'c₀(1 − b) × c₀(1 − b)', pine, 16) +
            txt(180, 148, '分子和分母均含 c₀²，可以约去', edge, 14) +
            txt(113, 199, 'K ＝', ink, 17) +
            fraction(198, 193, 100, '4b²', '(1 − b)²', brick, 17)
          )
        return (
          txt(180, 23, '由两个能垒判断升温时的移动方向') +
          rep(2, (j) => {
            const y = 69 + j * 49
            return (
              txt(43, y + 5, j ? 'E₂' : 'E₁', j ? blue : brick, 16) +
              flat(73, y - 12, j ? 224 : 178, 24, j ? '#8dcde6' : peach)
            )
          }) +
          txt(180, 169, 'ΔH ＝ E₁ − E₂ ＜ 0', brick, 17) +
          txt(180, 201, '升温有利于逆反应', pine, 15) +
          txt(180, 234, 'H₂ 的新平衡浓度大于 c₀(1 − b)', pine, 15)
        )
      },
      [
        [
          '转化率换浓度',
          tex`氢气转化 $b$，表示每升消耗 $bc_0$ 的氢气。HI 前的系数为 2，所以生成量要加倍。若转化率为 $a$，前 $t_a$ 小时的 HI 平均生成速率就是 $2ac_0/t_a$。`,
        ],
        [
          '系数还要作指数',
          tex`HI 浓度为 $2bc_0$，平衡式中还要平方。计算 $K=c^2(\ce{HI})/[c(\ce{H2})c(\ce{I2})]$ 时，系数 2 平方后不能漏掉 4。`,
        ],
        [
          '再读升温',
          '能量图中终态低于始态，正反应放热。用同样的原料在较高温度下反应，达到平衡时氢气的转化率较低，故剩余氢气的浓度较大。',
        ],
      ],
      251
    )
  }
  {
    examFigure(
      'C2026-山东-20',
      '液相酯交换中两个环状碳酸酯与两种二醇的关系，加入甲醇后追踪新平衡',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '液相反应Ⅰ　起始 A、B 各 1 mol') +
            rep(2, (j) => {
              const y = 84 + 118 * j
              return (
                p(`M45 ${y - 5}l21 -13 21 13M94 ${y + 8}l-12 22h-32l-12 -22`, ink, 2.2) +
                txt(36, y + 5, 'O', brick, 16) +
                txt(96, y + 5, 'O', brick, 16) +
                txt(66, y - 38, 'O', brick, 16) +
                rep(2, (k) => l(63 + 6 * k, y - 33, 63 + 6 * k, y - 18, ink, 1.9)) +
                (j ? p('M82 232l17 16 23 -10', pine, 2.4) : '') +
                txt(16, y + 5, j ? 'C' : 'A', blue, 16) +
                txt(131, y + 7, '＋', edge, 16) +
                txt(242, y + 7, j ? 'HOCH₂CH₂OH' : 'HOCH₂CH(OH)CH₂CH₃', ink, 16) +
                txt(242, y + 33, j ? 'D' : 'B', blue, 16)
              )
            }) +
            arrow(165, 104, 165, 176, teal, 2.3) +
            arrow(179, 176, 179, 104, teal, 2.3)
          )
        if (i === 1)
          return (
            txt(180, 22, 'A ＋ B ⇌ C ＋ D　先看 T₁') +
            ruler(40, 132, 279, 76, '时间', 'A 转化率') +
            p('M40 132C50 77 58 76 92 76H278', teal, 2.5) +
            p('M40 132C76 75 155 60 278 57', blue, 2.5, 'none', '5 3') +
            mark(303, 57, 'T₂', blue) +
            mark(303, 81, 'T₁', pine) +
            txt(180, 190, 'T₁ 时平衡　A、B 各余 2/3 mol', ink, 15) +
            txt(61, 232, 'K₁ ＝', ink, 16) +
            fraction(155, 226, 100, '(1/3)²', '(2/3)²', pine, 15) +
            txt(253, 232, '＝ 1/4', brick, 16)
          )
        if (i === 2)
          return (
            txt(180, 22, '加入甲醇　把三式中的同类结构归组') +
            txt(180, 53, 'Ⅱ　A ＋ 2CH₃OH ⇌ E ＋ D', ink, 15) +
            txt(180, 83, 'Ⅲ　C ＋ 2CH₃OH ⇌ E ＋ B', ink, 15) +
            strip(
              99,
              [
                ['保留的部分', '所在物质', '合计 / mol'],
                ['乙二醇骨架', 'A、D', '1'],
                ['丁二醇骨架', 'B、C', '1'],
                ['碳酸酯基团', 'A、C、E', '1'],
              ],
              [119, 109, 99],
              (a, b) => a === 1 && b === 1,
              30,
              14
            ) +
            txt(180, 249, 'D 为 0.50 mol，故 A 为 0.50 mol', pine, 14)
          )
        if (i === 3)
          return (
            txt(180, 22, 'T₁ 不变，反应Ⅰ仍满足 K₁ ＝ 1/4') +
            txt(180, 57, 'A 与 D 等量，所以 n(C) / n(B) ＝ 1/4', edge, 15) +
            shares(23, 82, 314, 34, [
              [4, mint, 'B　0.80'],
              [1, '#a1d6ee', 'C 0.20'],
            ]) +
            txt(180, 147, '碳酸酯基团的去向　单位 mol', ink, 14) +
            shares(23, 167, 314, 34, [
              [5, '#d0dacf', 'A　0.50'],
              [2, '#a1d6ee', 'C 0.20'],
              [3, peach, 'E　0.30'],
            ]) +
            txt(180, 239, 'E 为 1 − 0.50 − 0.20 ＝ 0.30 mol', brick, 15)
          )
        if (i === 4)
          return (
            txt(180, 22, '以字母表示各物质的量，M 表示甲醇') +
            txt(180, 56, '令 F ＝ V E / M²　V 为溶液体积', ink, 15) +
            txt(180, 94, 'K₂ ＝ F × D/A　　 K₃ ＝ F × B/C', pine, 15) +
            strip(
              116,
              [
                ['体系', '条件改变', 'K₂、K₃', 'E 的量'],
                ['②', '同温稀释', '不变', '减少'],
                ['③', '降低温度', '增大', '增多'],
              ],
              [57, 103, 90, 80],
              (a, b) => a > 0 && b === 3,
              31,
              14
            ) +
            txt(180, 245, 'E 的物质的量　③ ＞ ① ＞ ②', brick, 15)
          )
        return (
          txt(180, 22, '哪一个体系的 D 与 B 的量之比最小？') +
          txt(61, 72, 'D / B ＝', ink, 16) +
          fraction(173, 66, 104, 'K₁', 'C / A', pine, 16) +
          strip(
            116,
            [
              ['比较', 'K₁', 'C / A', 'D / B'],
              ['② 比 ①', '相同', '较大', '较小'],
              ['② 比 ③', '较小', '相同', '较小'],
            ],
            [93, 78, 78, 78],
            (a, b) => a > 0 && b === 3,
            31,
            14
          ) +
          txt(180, 243, '先固定分子，再固定分母', edge, 15)
        )
      },
      [
        [
          '先算主反应',
          tex`按题图，$T_1$ 起始反应较快，温度较高，平衡转化率反而较低，故正反应放热。在 $T_1$，生成 $1/3\ \mathrm{mol}$ 的 C，D 也生成这么多。反应前后计量数之和相同，平衡式中的体积可约去。`,
        ],
        [
          '找结构守恒',
          '三式相互关联，Ⅰ与Ⅲ相加就是Ⅱ。观察原子团比同时列三个未知进度更简便。A 与 D 共有乙二醇骨架，B 与 C 共有丁二醇骨架。A、C、E 各有一个碳酸酯基团。',
        ],
        [
          '用 K 分配',
          tex`甲醇引入新的反应，恒温下 $K_1$ 仍不变。由 $n(\mathrm A)=n(\mathrm D)$ 得 B 与 C 的物质的量之比为 $4:1$。再用碳酸酯基团守恒求 E。`,
        ],
        [
          '比较 E 的量',
          '同温稀释若 E 不减，甲醇就不会增多，F 必增。两式迫使 D/A、B/C 都减小，于是 A、C 都增多，与 A、C、E 总量不变矛盾。降温时忽略溶液体积变化，Ⅱ、Ⅲ均放热，两个 K 都增大。若 E 不增，F 不增，会推出 A、C 都减少，同样矛盾。',
        ],
        [
          '比较 D 与 B',
          tex`同温时①②的 $K_1$ 相同，②的 $n(\mathrm C)/n(\mathrm A)$ 更大。②③的这一比值相同，但③降温后 $K_1$ 更大。因此②的 $n(\mathrm D)/n(\mathrm B)$ 最小。`,
        ],
      ],
      267
    )

    examFigure(
      'C2026-黑吉辽蒙-14',
      '丙烷和二氧化硫等量反应，比较三条生成物曲线与丙烷曲线的交点',
      (i) => {
        if (i === 2)
          return (
            txt(180, 23, 'N 点丙烷与 H₂S 的物质的量相同') +
            txt(180, 58, '各投 1 mol　设生成 H₂S 为 x mol', edge, 15) +
            strip(
              77,
              [
                ['物质', 'C₃H₈', 'SO₂', 'H₂S'],
                ['平衡量 / mol', '1 − 3x', '1 − x', 'x'],
              ],
              [116, 82, 69, 60],
              (a, b) => a === 1 && (b === 1 || b === 3),
              34,
              14
            ) +
            txt(180, 180, '1 − 3x ＝ x　得 x ＝ 0.25', ink, 16) +
            shares(25, 202, 310, 30, [
              [3, peach, '丙烷转化 75%'],
              [1, '#c4def0', '余 25%'],
            ])
          )
        // A common extent parametrizes the four curves; abscissae only
        // indicate order of temperatures. SO₂ is omitted as in the question.
        const at = (u) => 1 / (3 * (1 + Math.exp(-u)))
        const x = (u) => 42 + (u + 2.7) * 33
        const y = (k, z) => 183 - (260 * (k ? (4 - k) * z : 1 - 3 * z)) / (2 + 2 * z)
        const col = [gray, teal, blue, plum]
        return (
          txt(180, 22, '3C₃H₈ ＋ SO₂ ⇌ 3C₃H₆ ＋ 2H₂O ＋ H₂S', ink, 15) +
          ruler(42, 183, 285, 128, '温度', '平衡摩尔分数') +
          rep(
            4,
            (k) =>
              curve((u) => [x(u), y(k, at(u))], -2.7, 4.5, col[k], 2.5, 101) +
              mark(
                314,
                y(k, at(4.5)) + 2,
                i ? ['C₃H₈', 'C₃H₆', 'H₂O', 'H₂S'][k] : ['C₃H₈', 'a', 'b', 'c'][k],
                col[k],
                14
              )
          ) +
          rep(3, (k) => {
            const u = Math.log(3 / (3 - k)),
              z = at(u)
            return (
              spot(x(u), y(0, z), k === 2 ? brick : gray, 3.3) +
              mark(
                x(u) + [-12, 10, -16][k],
                y(0, z) + [-12, -10, 17][k],
                'LMN'[k],
                k === 2 ? brick : edge,
                14
              )
            )
          }) +
          txt(
            180,
            234,
            i ? '同温下三种产物的量之比为 3 ∶ 2 ∶ 1' : '图线只示意趋势，未画 SO₂',
            i ? pine : edge,
            14
          )
        )
      },
      [
        [
          '按计量数辨曲线',
          '三种产物起始量均为零。温度相同时，三者摩尔分数的分母相同，分子之比就是计量数之比。由高到低依次是丙烯、水、硫化氢。升温使丙烷平衡摩尔分数降低，正反应吸热。',
        ],
        [
          '在 N 点列等量式',
          'N 点相等的是剩余丙烷与生成的硫化氢的物质的量。生成一份硫化氢，同时消耗三份丙烷，所以丙烷的转化率为 3x。',
        ],
      ],
      251
    )
  }
  // Molecules here count gas particles in qualitative snapshots. Only a
  // few are shown. None of the sizes encode radii or partial pressures.
  function molecule(x, y, name, k = 1, angle = 0) {
    const palette = { S: 'ochre', H: 'azure', O: 'clay', N: 'iris', C: 'slate', I: 'iris', Ar: 'jade' }
    const atom = (x, y, s) => ball(x, y, s === 'H' ? 4 : s === 'I' ? 9 : s === 'S' ? 8 : 6, palette[s])
    const tri = (a, b) => atom(-11, 5, b) + atom(11, 5, b) + atom(0, -1, a)
    let body
    if (name === 'H2O') body = atom(-8, 5, 'H') + atom(8, 5, 'H') + atom(0, 0, 'O')
    else if (name === 'SO3') body = atom(0, -12, 'O') + atom(-11, 7, 'O') + atom(11, 7, 'O') + atom(0, 0, 'S')
    else if (name === 'SO2' || name === 'NO2') body = tri(name[0], 'O')
    else if (name === 'CO2') body = atom(-11, 0, 'O') + atom(11, 0, 'O') + atom(0, 0, 'C')
    else if (name === 'HI') body = atom(-6, 0, 'H') + atom(5, 0, 'I')
    else if (name === 'CO' || name === 'NO') body = atom(-5, 0, name[0]) + atom(5, 0, 'O')
    else if (['O2', 'N2', 'H2', 'I2'].includes(name)) {
      const a = name[0],
        d = { H: 3.5, I: 8, O: 5.5, N: 5.5 }[a]
      body = atom(-d, 0, a) + atom(d, 0, a)
    } else body = atom(0, 0, name)
    return group(g(x, y, body, angle, k), 'data-molecule="' + name + '"')
  }
  function chamber(x, y, w, h, particles, fill = '#fffdf5') {
    return (
      panel(x, y, w, h, 'slate') +
      r(x + 5, y + 6, w - 10, h - 12, fill) +
      rep(2, (j) => rep(2, (a) => pin(x + 4 + (w - 9) * j, y + 4 + (h - 9) * a))) +
      particles.map(([name, dx, dy, ...rest]) => molecule(x + dx, y + dy, name, ...rest)).join('')
    )
  }
  {
    examFigure(
      'C2022-天津-6',
      '恒温恒容下二氧化硫与氧气反应达平衡后，再加入氧气',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '2SO₂(g) ＋ O₂(g) ⇌ 2SO₃(g)', ink, 17) +
            chamber(31, 54, 118, 94, [
              ['SO2', 31, 25, 0.9, -23],
              ['SO2', 84, 22, 0.9, 31],
              ['SO2', 29, 69, 0.9, 15],
              ['SO2', 80, 70, 0.9, -26],
              ['O2', 52, 46, 0.96, -14],
              ['O2', 96, 45, 0.96, 9],
            ]) +
            txt(90, 176, '起始投料', edge, 15) +
            txt(90, 206, '2 mol 与 1 mol', edge, 14) +
            arrow(153, 103, 200, 103, teal, 2) +
            chamber(204, 54, 123, 94, [
              ['SO2', 30, 25, 0.9, -17],
              ['SO2', 38, 68, 0.9, -10],
              ['SO3', 86, 27, 0.9, 20],
              ['SO3', 92, 67, 0.9, -10],
              ['O2', 57, 44, 0.94, 19],
            ]) +
            txt(265, 176, '达平衡后', edge, 15) +
            txt(265, 206, '再加适量 O₂', pine, 15) +
            txt(180, 235, '恒温恒容，微粒图只示意种类', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '刚充入氧气　尚未来得及反应') +
            strip(
              43,
              [
                ['物质', 'SO₂', 'O₂', 'SO₃'],
                ['浓度', '不变', '增大', '不变'],
              ],
              [78, 81, 86, 83],
              (a, b) => a === 1 && b === 2,
              34
            ) +
            txt(46, 164, 'Q ＝', ink, 17) +
            fraction(176, 158, 169, 'c²(SO₃)', 'c²(SO₂) c(O₂)', pine, 16) +
            txt(305, 164, '＜ K', brick, 17) +
            txt(180, 225, '分母增大，分子不变', edge, 15)
          )
        return (
          txt(180, 22, '从加料瞬间到新平衡') +
          ruler(45, 174, 279, 115, '时间', 'Q、K') +
          dash(45, 85, 309, 85, blue, 2) +
          mark(328, 90, 'K', blue, 16) +
          p('M45 85H112V155C148 108 181 85 272 85H308', teal, 2.7) +
          dash(112, 53, 112, 174, brick, 1.4) +
          mark(112, 46, '加 O₂', brick) +
          mark(178, 142, 'Q 回升', pine, 15) +
          txt(180, 229, '净反应向右，SO₃ 增多，K 不变', pine, 15)
        )
      },
      [
        [
          '看刚加入时',
          '恒温恒容下，充入氧气只改变氧气自身的浓度。原平衡时浓度商等于 K，加入氧气后浓度商减小。',
        ],
        [
          '看重新平衡',
          '正反应在一段时间内占优势，消耗更多二氧化硫，生成更多三氧化硫，直至浓度商重新等于 K。图线只示意变化趋势。对同一反应，温度不变，K 不变。',
        ],
      ],
      253
    )

    examFigure(
      'C2022-广东-13',
      '氢气还原硫酸钡时的气体与固体平衡，观察充入惰性气体的影响',
      (i) => {
        if (i < 2) {
          const extent = (u) => 0.94 - 0.14 * Math.exp(-5 * u)
          const n = [(t) => 4 * t, (t) => t, (t) => 4 * (1 - t), (t) => 1 - t]
          return (
            txt(180, 23, 'BaSO₄(s) ＋ 4H₂(g) ⇌ BaS(s) ＋ 4H₂O(g)', ink, 15) +
            ruler(43, 184, 282, 130, '温度', '平衡量 / mol') +
            [1, 4].map((v) => yt(43, 184 - 31 * v, v)).join('') +
            n
              .map((fn, j) =>
                curve(
                  (u) => [43 + 207 * u, 184 - 31 * fn(extent(u))],
                  0,
                  1,
                  [teal, blue, plum, gray][j],
                  2.45
                )
              )
              .join('') +
            rep(4, (j) => {
              const y0 = 184 - 31 * n[j](extent(1)),
                y = [69, 126, 151, 175][j]
              const name = (i ? ['H₂O', 'BaS', 'H₂', 'BaSO₄'] : ['', 'a', 'H₂', ''])[j]
              return name
                ? dash(250, y0, 270, y - 5, gray, 1.15, '2 3') +
                    spot(250, y0, [teal, blue, plum, gray][j], 2.4) +
                    txt(300, y, name, [teal, blue, plum, gray][j], 15)
                : ''
            }) +
            txt(
              180,
              230,
              i ? '升温使 H₂ 减少，正反应吸热' : '起始 H₂ 为 4 mol，BaSO₄ 为 1 mol，图示趋势',
              i ? pine : edge,
              14
            )
          )
        }
        const parts = [
          ['H2', 34, 35, 1.1, 25],
          ['H2O', 83, 22, 1, 23],
          ['H2O', 43, 79, 1, -35],
          ['H2O', 108, 60, 1.1, -10],
        ]
        return (
          txt(180, 23, '恒温恒容　只画气体微粒示意') +
          rep(2, (j) => {
            const x = 22 + 178 * j
            return (
              chamber(x, 41, 139, 105, j ? [...parts, ['Ar', 59, 55, 1.2], ['Ar', 82, 83, 1.2]] : parts) +
              txt(x + 70, 170, j ? '加入惰性气体后' : '加入前', edge, 14)
            )
          }) +
          molecule(30, 197, 'Ar', 1.05) +
          txt(175, 202, '绿色球不参与反应，原气体浓度不变', pine, 14) +
          txt(180, 232, 'Q ＝ c⁴(H₂O) / c⁴(H₂) 仍等于 K', ink, 15)
        )
      },
      [
        [
          '按比例识别曲线',
          tex`每消耗 1 mol 硫酸钡，生成 1 mol 硫化钡和 4 mol 水蒸气。较低的上升曲线 a 表示硫化钡。升温使平衡时氢气减少，说明平衡正向移动，正反应吸热。`,
        ],
        [
          '分清总压与分压',
          '充入惰性气体使总压增大，但在恒温恒容下，氢气和水蒸气的分压都没改变。两种纯固体只要仍在，再增加已有固体的量也不改变平衡组成中气体的比例。',
        ],
      ],
      251
    )

    examFigure(
      'C2022-海南-8',
      '气态乙烯与水蒸气达到水合平衡，比较增加水蒸气与使用催化剂',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '乙烯水合　按题设均为气态') +
            txt(180, 72, 'H₂C', ink, 18, 'end') +
            l(184, 61, 212, 61, ink, 2.1) +
            l(184, 68, 212, 68, ink, 2.1) +
            txt(217, 72, 'CH₂', ink, 18, 'start') +
            txt(118, 72, 'H₂O ＋', ink, 17) +
            arrow(171, 88, 171, 139, teal, 2.2) +
            arrow(187, 139, 187, 88, teal, 2.2) +
            txt(180, 172, 'CH₃CH₂OH', ink, 18) +
            txt(180, 220, '原平衡建立后，分别改变外界条件', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '恒温恒容下充入水蒸气') +
            txt(43, 91, 'Q ＝', ink, 17) +
            fraction(194, 85, 214, 'c(CH₃CH₂OH)', 'c(C₂H₄) c(H₂O)', pine, 17) +
            arrow(236, 147, 236, 118, brick, 2.2) +
            txt(236, 169, '只有这一项增大', brick, 14) +
            txt(180, 213, 'Q ＜ K　平衡正向移动', pine, 16)
          )
        return (
          txt(180, 22, '同样的初始投料　只比较催化的影响') +
          ruler(45, 171, 282, 107, '时间', '乙醇浓度') +
          dash(45, 79, 307, 79, gray) +
          p('M45 171C85 119 165 79 291 79H309', gray, 2.4) +
          p('M45 171C63 111 87 79 165 79H309', teal, 2.6, 'none', '6 4') +
          mark(228, 64, '同一平台', pine) +
          mark(212, 124, '无催化剂', edge) +
          mark(144, 68, '有催化剂', pine) +
          txt(180, 221, '催化剂加快达到平衡，平衡组成不变', edge, 14)
        )
      },
      [
        [
          '比较浓度商',
          tex`刚补充水蒸气，乙烯和乙醇的浓度尚未改变。浓度商的分母增大使 $Q<K$，随后净反应向生成乙醇的方向进行。`,
        ],
        [
          '比较平台',
          '曲线用相同的反应物起始投料示意。催化剂同时加快正、逆反应。同温下平衡常数不变，单独使用催化剂不能让平衡时得到更多乙醇。',
        ],
      ],
      239
    )

    examFigure(
      'C2022-湖南-14',
      '同为一升的绝热与恒温反应，比较压力相同的 a、c 两点',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '2X(g) ＋ Y(g) ⇌ Z(g)　两容器均恒容') +
            ruler(42, 179, 283, 122, '时间', '压强') +
            yt(42, 78, '2p') +
            yt(42, 128.5, 'p') +
            dash(42, 128.5, 306, 128.5, gray) +
            p('M42 78C62 57 82 48 109 78S150 128.5 209 128.5H302', teal, 2.6) +
            p('M42 78C81 110 118 121 145 128.5Q183 141 230 141H302', blue, 2.4) +
            spot(145, 128.5, blue) +
            mark(145, 150, 'c', blue, 16) +
            spot(302, 128.5, teal) +
            mark(316, 124, 'a', pine, 16) +
            spot(302, 141, blue) +
            mark(316, 153, 'b', blue, 16) +
            mark(177, 78, '甲　绝热', pine) +
            mark(99, 142, '乙　恒温', blue) +
            txt(180, 229, '两者均投 2 mol X 和 1 mol Y，曲线示意趋势', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '从恒温的 c 点入手　压强为初始一半') +
            txt(180, 57, '设生成 x mol Z，气体总量减少 2x mol', edge, 14) +
            strip(
              79,
              [
                ['量 / mol', 'X', 'Y', 'Z', '合计'],
                ['初始', '2', '1', '0', '3'],
                ['c 点', '0.50', '0.25', '0.75', '1.50'],
              ],
              [80, 62, 62, 59, 64],
              (a, b) => a === 2 && b === 4,
              30,
              14
            ) +
            txt(180, 201, '3 − 2x ＝ 1.50　得 x ＝ 0.75', pine, 15) +
            txt(180, 233, '此时 Q ＝ 0.75 ÷ (0.50² × 0.25) ＝ 12', brick, 14)
          )
        return (
          txt(180, 23, 'a、c 同压同容　比较 nT') +
          strip(
            46,
            [
              ['状态', '温度', '总量', 'Z 的量'],
              ['c　恒温', '初温', '1.50 mol', '0.75 mol'],
              ['a　绝热', '高于初温', '较少', '较多'],
            ],
            [86, 86, 80, 82],
            (a, b) => a === 2 && b > 0,
            33,
            14
          ) +
          txt(180, 179, 'a 点反应更深入，c(Z) 更大', edge, 15) +
          txt(180, 207, 'c(X) 和 c(Y) 都更小', edge, 15) +
          txt(180, 237, 'K(a) ＝ Q(a) ＞ Q(c) ＝ 12', pine, 16)
        )
      },
      [
        [
          '先算 c 点',
          tex`乙恒温恒容，压强减半时气体的总物质的量也减半。由计量数算出各物质的量，再除以容积 1 L。c 仍在下降段，该值是浓度商，不能直接当成平衡常数。`,
        ],
        [
          '回到绝热过程',
          tex`正反应使总气量减少，甲中压强却先升高，说明反应放热。a 温度高于 c，同压同容下由 $pV=nRT$ 知 $n_a<n_c$。a 的浓度商分子更大、分母更小，且 a 已平衡，故 $K_a>12$。`,
        ],
      ],
      255
    )
  }
  {
    examFigure(
      'C2022-福建-13',
      '异丙醇脱水得到丙烯，跟踪水蒸气浓度和丙烯的后续二聚',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '刚性密闭容器　两步反应的物质均为气体') +
            txt(180, 62, 'Ⅰ　C₃H₈O ⇌ C₃H₆ ＋ H₂O', ink, 16) +
            txt(180, 98, 'Ⅱ　2C₃H₆ ⇌ C₆H₁₂', ink, 16) +
            strip(
              126,
              [
                ['时间 / μs', '0', '4', '8', '12'],
                ['水 / ppm', '0', '2440', '3200', '3600'],
              ],
              [90, 48, 63, 63, 63],
              () => false,
              32,
              14
            ) +
            txt(180, 229, '水蒸气的浓度变化能反映哪一步？', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '取 4～8 μs　反应Ⅱ不涉及水') +
            rep(2, (j) => {
              const y = 68 + 54 * j
              return (
                txt(46, y + 5, (j ? 8 : 4) + ' μs', edge, 15) +
                flat(81, y - 14, 180, 27, mint) +
                (j ? flat(261, y - 14, 56, 27, peach) : '') +
                txt(157, y + 5, '2440', ink, 15)
              )
            }) +
            dim(261, 147, 317, 147, brick) +
            txt(289, 169, '760', brick, 15) +
            txt(180, 201, 'H₂O 增量等于异丙醇消耗量', edge, 15) +
            txt(180, 232, '760 ÷ 4 ＝ 190 ppm/μs', pine, 16)
          )
        if (i === 2)
          return (
            txt(180, 22, '按初始异丙醇 100 份换算') +
            shares(23, 56, 314, 32, [
              [98, mint, '98 份先生成丙烯'],
              [2, '#c0d4d3'],
            ]) +
            l(23, 89, 23, 126, teal, 1.8) +
            l(330.72, 89, 330.72, 126, teal, 1.8) +
            shares(23, 127, 307.72, 33, [
              [60, mint, '留下 60%'],
              [40, peach, '二聚 40%'],
            ]) +
            dim(23, 174, 207.632, 174, pine) +
            txt(116, 194, '丙烯 58.8 份', pine, 14) +
            txt(180, 232, '产率 ＝ 98% × (1 − 40%) ＝ 58.8%', brick, 15)
          )
        return (
          txt(180, 22, '350 ℃　反应Ⅱ对应下降曲线 M') +
          txt(180, 62, 'lg Kₚ ＝ 0　分压按 MPa 代入', edge, 15) +
          txt(53, 115, '1 ＝', ink, 16) +
          fraction(149, 109, 124, 'p(C₆H₁₂)', 'p²(C₃H₆)', pine, 16) +
          txt(229, 115, '＝', ink, 16) +
          fraction(286, 109, 86, 'x', 'p²(C₃H₆)', blue, 15) +
          txt(180, 169, '水的生成量 ＝ 剩余丙烯 ＋ 2 倍二聚物', edge, 14) +
          txt(180, 221, 'p(H₂O) ＝ (√x ＋ 2x) MPa', pine, 17)
        )
      },
      [
        [
          '从水算速率',
          '异丙醇脱水时，反应物与水的计量数相同。用水蒸气浓度之差除以对应的时间间隔，就能得到这一段内异丙醇的平均消耗速率。',
        ],
        [
          '追踪丙烯去向',
          '丙烯有一部分又发生二聚。40% 是已经生成的丙烯中被消耗的比例。算剩余的丙烯时不再乘 2，若计算二聚物的量才需将消耗的丙烯量除以 2。',
        ],
        [
          '用分压反推',
          tex`Ⅱ放热，升温使 $K_p$ 减小。题图上 $350\ ^\circ\mathrm C$ 时对应 $\lg K_p=0$。平衡时 $p(\ce{C3H6})$ 的数值为 $\sqrt x$。每生成一份二聚物消耗两份丙烯，按Ⅰ的计量数还原出水蒸气分压。`,
        ],
      ],
      251
    )

    examFigure(
      'C2022-重庆-14',
      '两种碳酸氢盐分解产生共同气体，三种固体共存时比较各分压',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '同温下分别测定分解气体的总压') +
            txt(180, 62, 'NH₄HCO₃(s) ⇌ NH₃ ＋ H₂O ＋ CO₂', ink, 15) +
            plate(180, 95, '36 000 Pa', 'azure', 150, 36, 16) +
            txt(180, 151, '2NaHCO₃(s) ⇌ Na₂CO₃(s) ＋ H₂O ＋ CO₂', ink, 14) +
            plate(180, 185, '4 000 Pa', 'jade', 150, 36, 16) +
            txt(180, 236, '未标物态的产物均为气体', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '先在各自体系内按计量数分总压') +
            txt(180, 55, '反应 1　总压 36 000 Pa', edge, 15) +
            shares(24, 73, 312, 34, [
              [1, peach, 'NH₃'],
              [1, '#abddec', 'H₂O'],
              [1, mint, 'CO₂'],
            ]) +
            txt(180, 133, '每种气体分压 12 000 Pa', pine, 15) +
            shares(24, 152, 312, 34, [
              [1, '#abddec', 'H₂O'],
              [1, mint, 'CO₂'],
            ]) +
            txt(180, 213, '反应 2　总压 4 000 Pa，各占一半', edge, 14) +
            txt(180, 240, '两条色带分别表示各自的总压', edge, 14)
          )
        if (i === 2)
          return (
            txt(180, 22, '三固体共存　H₂O 和 CO₂ 等量') +
            strip(
              40,
              [
                ['约束', '由单独分解求得'],
                ['Kₚ₂', '2 000² Pa²'],
                ['Kₚ₁', '12 000³ Pa³'],
              ],
              [95, 218],
              (a, b) => a === 1,
              29
            ) +
            txt(180, 157, 'p(H₂O) ＝ p(CO₂) ＝ 2 000 Pa', pine, 15) +
            txt(70, 205, 'p(NH₃) ＝', ink, 15) +
            fraction(174, 199, 82, '12 000³', '2 000²', pine, 15) +
            txt(280, 205, '＝ 432 000 Pa', brick, 15)
          )
        return (
          txt(180, 22, '恒温下另加少量氨，再达到平衡') +
          plate(180, 66, '三种固体仍共存', 'slate', 175) +
          rep(2, (j) => {
            const x = 93 + 175 * j
            return (
              arrow(180, 88, x, 121, teal, 2.1) +
              txt(x, 145, j ? 'Kₚ₁ 确定氨分压' : 'Kₚ₂ 确定水与 CO₂', pine, 14)
            )
          }) +
          txt(180, 192, '总压 ＝ 432 000 ＋ 2 × 2 000', ink, 16) +
          txt(180, 228, '仍为 4.36 × 10⁵ Pa', brick, 17)
        )
      },
      [
        [
          '用单独分解求 K',
          '反应 1 生成的三种气体等物质的量，反应 2 的两种气体也等物质的量。分别由总压算分压，纯固体不写入分压平衡常数。',
        ],
        [
          '先定共同分压',
          tex`开始只放入固体。两步反应中水和二氧化碳总是成对生成或消耗。由 $K_{p2}=p(\ce{H2O})p(\ce{CO2})$ 先定出这两个分压，再用 $K_{p1}$ 除以它们的乘积求氨分压。`,
        ],
        [
          '核对适用条件',
          '只加氨不会破坏水蒸气与二氧化碳等量的关系。温度相同，两个平衡常数都不变。只要三种固体仍共存，新平衡的三个分压就仍由同一组条件确定。',
        ],
      ],
      258
    )

    examFigure(
      'C2023-江苏-13',
      '二氧化碳加氢时的实际转化率与平衡转化率及 450 ℃ 下的目标点',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '起始 CO₂ 与 H₂ 物质的量之比为 1 ∶ 4') +
            ruler(45, 175, 284, 115, '温度', 'CO₂ 转化率') +
            p('M45 57 C123 70 203 137 263 138 Q300 138 320 128', gray, 2.45, 'none', '6 3') +
            p('M45 143C76 100 106 88 145 103C184 118 237 142 320 165', teal, 2.7) +
            dash(182, 68, 182, 175, brick, 1.4) +
            spot(182, 87, brick) +
            mark(196, 80, 'X', brick, 16) +
            mark(264, 98, '平衡值', edge) +
            mark(106, 137, '定时实测', pine) +
            tick(182, 175, '450 ℃') +
            txt(180, 225, '曲线示意趋势，先看 X 位于哪条线之上', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '主、副反应　同温加压分别怎样移动？') +
            txt(180, 58, 'Ⅰ　CO₂ ＋ 4H₂ ⇌ CH₄ ＋ 2H₂O', ink, 15) +
            txt(180, 94, 'Ⅱ　CO₂ ＋ H₂ ⇌ CO ＋ H₂O', ink, 15) +
            rep(2, (j) => {
              const y = 139 + j * 44
              return (
                txt(39, y + 5, j ? 'Ⅱ' : 'Ⅰ', edge, 16) +
                rep(j ? 2 : 5, (k) => ball(73 + 20 * k, y, 8, 'azure')) +
                arrow(171, y, 208, y, teal, 2.1) +
                rep(j ? 2 : 3, (k) => ball(227 + 20 * k, y, 8, 'jade')) +
                txt(313, y + 5, j ? '不变' : '减少', j ? edge : brick, 14)
              )
            }) +
            txt(180, 227, '按气体计量数计份　增压有利于Ⅰ', pine, 15)
          )
        return (
          txt(180, 22, '要提高 450 ℃ 的平衡转化率') +
          plate(89, 74, '提高氢碳比', 'azure', 140) +
          plate(268, 74, '增大压强', 'jade', 138) +
          arrow(89, 97, 89, 129, blue, 2.3) +
          arrow(268, 97, 268, 129, teal, 2.3) +
          txt(89, 150, '两反应均耗氢', blue, 15) +
          txt(268, 150, '有利于甲烷化', pine, 15) +
          txt(180, 194, '只更换催化剂不能提高同温平衡转化率', edge, 14) +
          txt(180, 227, '两种改变均有可能达到 X', brick, 16)
        )
      },
      [
        [
          '区分主副反应',
          tex`主反应Ⅰ放热，且反应前后气体计量数之和由 5 变 3。副反应Ⅱ吸热，气体计量数之和不变。若要求 $2\ce{CO}+2\ce{H2}$ 转为 $\ce{CO2}$ 和 $\ce{CH4}$ 的焓变，应用 $\Delta H_1-2\Delta H_2$。`,
        ],
        [
          '对准平衡曲线',
          'X 高于该温度下原条件的平衡转化率，单纯加快反应不够。温度不变时增加氢气的相对投料量，或通过压缩提高压强，都有利于更多二氧化碳转化。',
        ],
      ],
      246
    )

    examFigure(
      'C2023-海南-16',
      '磷酸与氯化钾反应，读转化率和焓变的两张图',
      (i) => {
        if (i < 2)
          return (
            txt(180, 22, 'H₃PO₄(aq) ＋ KCl(s) ⇌ KH₂PO₄(s) ＋ HCl(g)', ink, 14) +
            ruler(42, 177, 280, 121, 't / h', 'KCl 转化率 / %') +
            [1, 2, 3].map((v) => tick(42 + 76 * v, 177, v)).join('') +
            [10, 30, 50, 70].map((v) => yt(42, 177 - 1.43 * v, v)).join('') +
            p('M42 177C42 118 69 86 118 76.9Q174 61 285 62', teal, 2.7) +
            dash(118, 76.9, 118, 177, gray) +
            dash(42, 76.9, 118, 76.9, gray) +
            spot(118, 76.9, teal) +
            (i
              ? arrow(188, 109, 126, 82, brick, 2) +
                mark(222, 123, '1 h　70%', brick, 15) +
                txt(180, 228, '此后曲线仍上升，1 h 时尚未达到平台', pine, 14)
              : txt(180, 228, '按横轴找时间，再沿纵轴读百分数', edge, 14))
          )
        if (i === 2)
          return (
            txt(180, 22, '纵坐标是焓变，横坐标是温度') +
            ruler(46, 178, 277, 108, 'T / K', 'ΔH / (kJ·mol⁻¹)') +
            [41, 42, 43, 44].map((h) => yt(46, 178 - 31 * (h - 41), h)).join('') +
            [380, 390, 400, 410].map((v) => tick(46 + 5.4 * (v - 370), 178, v)).join('') +
            l(62, 92, 281, 160, teal, 2.6) +
            mark(230, 99, 'ΔH ＞ 0', brick, 16) +
            txt(180, 228, '反应吸热，图示温度范围内 ΔH 逐渐减小', pine, 14)
          )
        return (
          txt(180, 22, '比较两种提高 KCl 转化率的措施') +
          plate(85, 67, '用浓磷酸', 'azure', 132) +
          plate(269, 67, '通水蒸气', 'jade', 136) +
          rep(2, (j) => arrow(85 + 184 * j, 89, 85 + 184 * j, 126, j ? teal : blue, 2.3)) +
          txt(85, 151, '增大反应物浓度', blue, 15) +
          txt(268, 151, '减小 HCl 分压', pine, 15) +
          arrow(85, 160, 155, 190, blue, 2.1) +
          arrow(269, 160, 205, 190, teal, 2.1) +
          txt(180, 218, '均有利于向生成 KH₂PO₄ 的方向移动', ink, 15)
        )
      },
      [
        [
          '读定时转化率',
          '在横坐标 1 h 对应的位置向上找到曲线，向左读得 KCl 转化率为 70%。曲线后段还在缓慢上升。',
        ],
        [
          '分开看正负和斜率',
          '焓变随温度升高而减小，但仍为正值。判断吸热、放热要看焓变的正负，不能只看曲线向下倾斜。',
        ],
        [
          '分清物态',
          tex`该反应产生气态 HCl，通入水蒸气可将其带走、降低分压。末问改为水溶液中的反应，消去旁观离子，余下 $\ce{H3PO4 <=> H+ + H2PO4-}$，此时 $K=K_{\mathrm a1}=6.9\times10^{-3}$。`,
        ],
      ],
      245
    )
  }
  {
    examFigure(
      'C2023-湖南-13',
      '恒容下甲烷平衡转化率随温度的变化，比较 b、c 两点的反应速率',
      (i) => {
        if (!i)
          return (
            txt(180, 22, 'CH₄(g) ＋ H₂O(g) ⇌ CO(g) ＋ 3H₂(g)', ink, 15) +
            txt(180, 52, '初始甲烷 1 mol　X 为甲烷与水的投料比', edge, 14) +
            ruler(42, 184, 278, 94, '温度', '甲烷平衡转化率') +
            p('M49 137 Q70 130 106 121 Q177 94 244 92 L285 90', teal, 2.6) +
            p('M49 179 Q143 137 244 121 L284 115', blue, 2.6) +
            dash(106, 121, 244, 121, gray) +
            dash(244, 92, 244, 184, gray) +
            tick(244, 184, 'T₁') +
            spot(106, 121) +
            spot(244, 92) +
            spot(244, 121, blue) +
            mark(106, 109, 'a', ink, 16) +
            mark(244, 80, 'b', ink, 16) +
            mark(254, 143, 'c', ink, 16) +
            mark(307, 95, 'X₁', pine) +
            mark(307, 117, 'X₂', blue) +
            txt(180, 234, '图线示意趋势，三点均在各自的平衡曲线上', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '固定温度 T₁，沿竖线比较 b 和 c') +
            strip(
              45,
              [
                ['比较项', 'b 点', 'c 点'],
                ['甲烷转化率', '较高', '较低'],
                ['c(CO)', '较大', '较小'],
                ['c(H₂)', '较大', '较小'],
              ],
              [143, 92, 92],
              (a, b) => a > 1 && b === 1,
              32
            ) +
            txt(180, 205, '相同温度下，b 点两种产物浓度都更大', pine, 14) +
            txt(180, 235, '从逆反应一侧比较更直接', edge, 15)
          )
        return (
          txt(180, 23, '分别写出两组平衡时的速率关系') +
          rep(2, (j) => {
            const y = 73 + j * 73,
              c = j ? blue : pine
            return (
              txt(30, y + 5, j ? 'c' : 'b', c, 17) +
              plate(102, y, '正速率', j ? 'azure' : 'jade', 87, 38, 15) +
              txt(180, y + 6, '＝', ink, 18) +
              plate(259, y, '逆速率', j ? 'azure' : 'jade', 87, 38, 15)
            )
          }) +
          l(309, 77, 333, 77, brick, 1.8) +
          arrow(333, 77, 333, 144, brick, 1.8) +
          l(307, 146, 333, 146, brick, 1.8) +
          txt(180, 200, 'b 的逆速率 ＞ c 的逆速率', brick, 16) +
          txt(180, 233, '所以 b 的逆速率也大于 c 的正速率', pine, 14)
        )
      },
      [
        [
          '只比较同温点',
          'b、c 温度相同，平衡常数相同。起始甲烷均为 1 mol，体积相同。b 的甲烷转化率高，说明生成的 CO 和氢气都更多。',
        ],
        [
          '先比逆速率',
          '同温下，b 的 CO 和氢气浓度都更高，逆反应更快。各点达到平衡时正、逆反应速率相等。用 c 的逆速率替换 c 的正速率，就能完成跨组比较。',
        ],
      ],
      252
    )

    examFigure(
      'C2023-湖南-16',
      '乙苯脱氢制苯乙烯，在相同温度和压强下比较两次平衡转化率',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '乙苯 ⇌ 苯乙烯 ＋ H₂　各物质均为气体') +
            txt(180, 61, '起始乙苯 1 mol，压强 100 kPa', edge, 15) +
            strip(
              87,
              [
                ['实验', '水蒸气量', '乙苯平衡转化率'],
                ['原实验', '0', '50%'],
                ['同温稀释', 'n mol', '75%'],
              ],
              [86, 91, 146],
              () => false,
              34,
              14
            ) +
            txt(180, 228, '先忽略副反应，水蒸气只起稀释作用', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '乙苯转化率为 α　气体量单位 mol') +
            strip(
              42,
              [
                ['组分', '乙苯', '苯乙烯', 'H₂', '水蒸气'],
                ['起始', '1', '0', '0', 'n'],
                ['平衡', '1 − α', 'α', 'α', 'n'],
              ],
              [63, 68, 74, 54, 73],
              (a, b) => a === 2 && b === 4,
              32,
              14
            ) +
            txt(180, 174, '平衡总量 1 ＋ α ＋ n', pine, 16) +
            txt(67, 221, 'Kₚ / p ＝', ink, 15) +
            fraction(214, 215, 191, 'α²', '(1 − α)(1 ＋ α ＋ n)', pine, 16)
          )
        if (i === 2)
          return (
            txt(180, 23, '同温同压　Kₚ / p 相同') +
            fraction(91, 75, 124, '0.50²', '0.50 × 1.50', pine, 15) +
            txt(176, 81, '＝', ink, 17) +
            fraction(265, 75, 159, '0.75²', '0.25 × (1.75 ＋ n)', blue, 15) +
            txt(180, 143, '左式 ＝ 1/3', edge, 16) +
            txt(180, 182, '1.75 ＋ n ＝ 6.75', ink, 16) +
            txt(180, 225, '需要水蒸气 5 mol', brick, 17)
          )
        return (
          txt(180, 22, '考虑副反应　追踪主反应产生的 H₂') +
          plate(64, 104, '乙苯', 'slate', 86) +
          arrow(109, 98, 188, 61, teal, 2.1) +
          plate(260, 59, '苯乙烯 ＋ H₂', 'jade', 145, 39, 15) +
          arrow(109, 110, 188, 149, brick, 2.1) +
          plate(260, 152, '甲苯 ＋ CH₄', 'ochre', 145, 39, 15) +
          p('M303 81V104H147', blue, 2) +
          arrow(147, 104, 147, 128, blue, 2) +
          mark(228, 109, '提供氢气', blue) +
          txt(180, 207, '生成甲苯的支路会消耗 H₂', pine, 15) +
          txt(180, 236, '对应选择性明显增大的曲线 b', edge, 14)
        )
      },
      [
        [
          '列气体总量',
          tex`每转化 1 mol 乙苯，气体总量增加 1 mol。水蒸气不直接写入平衡式，但会改变反应气体的摩尔分数。将 $p_i=x_ip$ 代入平衡式，得到图中的关系。`,
        ],
        [
          '两次共用 K',
          '同一温度下平衡常数相同，总压也相同。分别代入两组转化率，第一组水蒸气量为 0。求出第二组需要的稀释量。',
        ],
        [
          '看氢气的去向',
          '脱氢反应生成苯乙烯和氢气。生成甲苯的副反应需要氢气，生成苯和乙烯的副反应不消耗氢气。结合图中两条低选择性曲线，b 对应甲苯。',
        ],
      ],
      254
    )

    examFigure(
      'C2024-山东-20',
      '水煤气制氢体系中三条摩尔分数曲线、二氧化碳吸收及补气后的平衡',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '三条气体曲线　图示温度范围内碳已耗尽') +
            ruler(45, 183, 280, 123, '温度', '平衡摩尔分数') +
            p('M48 54Q97 95 130 108Q143 117 183 124L286 130', teal, 2.5) +
            p('M48 182Q90 181 130 160.5Q174 143 286 140', blue, 2.5) +
            p('M48 182Q92 180 130 175.5Q170 163 183 163Q248 164 286 169', plum, 2.5) +
            [0.5, 0.15, 0.05]
              .map((v, j) => {
                const y = 183 - 150 * v
                return (
                  l(36, y, 45, y, edge, 1.2) +
                  dash(45, y, 130, y, gray) +
                  spot(130, y, [teal, blue, plum][j], 3)
                )
              })
              .join('') +
            dash(130, 61, 130, 183, gray) +
            dash(183, 61, 183, 183, gray) +
            tick(130, 183, 'T₀') +
            tick(183, 183, 'T₁') +
            mark(301, 118, 'a', pine, 16) +
            mark(301, 144, 'b', blue, 16) +
            mark(301, 172, 'c', plum, 16) +
            txt(180, 236, 'T₀ 时从高到低依次为 0.50、0.15、0.05', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '三步反应相加，消去 CO 和 CO₂') +
            txt(180, 59, 'Ⅰ　C ＋ H₂O ⇌ CO ＋ H₂', ink, 16) +
            txt(180, 95, 'Ⅱ　CO ＋ H₂O ⇌ CO₂ ＋ H₂', ink, 16) +
            txt(180, 131, 'Ⅲ　CaO ＋ CO₂ ⇌ CaCO₃', ink, 16) +
            l(43, 149, 317, 149, edge, 1.6) +
            txt(180, 181, 'C ＋ CaO ＋ 2H₂O ⇌ CaCO₃ ＋ 2H₂', pine, 16) +
            txt(180, 229, 'ΔH ＝ ΔH₁ ＋ ΔH₂ ＋ ΔH₃', brick, 16)
          )
        if (i === 2)
          return (
            txt(180, 22, 'T₀ 时的气相组成　气体共 4.0 mol') +
            strip(
              42,
              [
                ['气体', 'H₂', 'CO', 'CO₂', 'H₂O'],
                ['摩尔分数', '0.50', '0.15', '0.05', '0.30'],
                ['n / mol', '2.0', '0.6', '0.2', '1.2'],
              ],
              [87, 59, 61, 62, 60],
              (a, b) => a === 1 && b === 4,
              33,
              14
            ) +
            txt(61, 190, 'Kₚ ＝', ink, 16) +
            fraction(176, 184, 146, '0.05 × 0.50', '0.15 × 0.30', pine, 16) +
            txt(286, 190, '＝ 5/9', brick, 16) +
            txt(180, 235, '反应Ⅱ的气体计量数之和相同，总压约去', edge, 14)
          )
        if (i === 3)
          return (
            txt(180, 22, '设Ⅰ、Ⅱ分别生成 u、v mol 氢气') +
            strip(
              46,
              [
                ['气体', 'Ⅰ 与 Ⅱ 的合计', '实测 / mol'],
                ['H₂', 'u ＋ v', '2.0'],
                ['CO', 'u − v', '0.6'],
              ],
              [79, 147, 97],
              () => false,
              32
            ) +
            txt(180, 170, 'u ＝ 1.30　　v ＝ 0.70', ink, 16) +
            shares(26, 191, 308, 35, [
              [2, '#b2d7e9', '余 0.20'],
              [5, mint, '固定为 CaCO₃  0.50'],
            ]) +
            txt(180, 250, '按Ⅱ生成的 0.70 mol CO₂ 分配', edge, 14)
          )
        return (
          txt(180, 22, '同温同压补少量 CO₂　两种固体仍共存') +
          plate(87, 68, '新增 CO₂', 'azure', 109) +
          arrow(144, 68, 219, 68, teal, 2.3) +
          plate(279, 68, 'CaCO₃', 'jade', 109) +
          mark(181, 53, '＋CaO', pine, 14) +
          txt(180, 125, '气相恢复原组成时，同时满足两个平衡', edge, 14) +
          strip(
            144,
            [
              ['平衡', '约束'],
              ['Ⅲ', 'p(CO₂) 不变'],
              ['Ⅱ', '原有各气体分压仍满足 Kₚ'],
            ],
            [68, 249],
            (a, b) => a === 2 && b === 1,
            32,
            14
          )
        )
      },
      [
        [
          '追踪中间体',
          'Ⅰ、Ⅱ都生成氢气，a 为氢气。超过 T₁ 后碳酸钙已分解完，剩下放热的变换反应Ⅱ。升温使Ⅱ逆向移动，CO 增多，二氧化碳减少，分别对应 b、c。',
        ],
        [
          '补足第四种气体',
          '三条曲线的读数和为 0.70，余下 0.30 为水蒸气。对Ⅱ用分压写平衡式，再用摩尔分数乘总压替代各分压即可。',
        ],
        [
          '用差量求固体',
          '由氢气和 CO 的物质的量反推两步反应的进度。Ⅱ生成 0.70 mol 二氧化碳，气相仅剩 0.20 mol，其余 0.50 mol 进入碳酸钙。',
        ],
        [
          '再查补气条件',
          tex`有足量 CaO 且两种固体共存时，Ⅲ在给定温度下固定了二氧化碳的分压。把新增的少量 $\ce{CO2}$ 看作全部被 CaO 吸收，原气相即同时满足Ⅱ和Ⅲ。重新平衡后，$\ce{CO2}$ 和 CO 的分压都不变。`,
        ],
      ],
      268
    )
  }
  {
    examFigure(
      'C2024-广西-17',
      '两步热化学关系、二氯亚砜的平衡常数和电池正极电子转移',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '按转化关系确定反应焓　单位 kJ/mol') +
            plate(180, 62, '2S(s) ＋ 2Cl₂(g)', 'slate', 182) +
            arrow(149, 84, 97, 144, blue, 2.2) +
            arrow(213, 84, 265, 144, teal, 2.2) +
            mark(89, 112, '−59.4', blue, 16) +
            mark(276, 112, '？', pine, 17) +
            plate(93, 168, 'S₂Cl₂(l) ＋ Cl₂(g)', 'azure', 152, 40, 15) +
            plate(277, 168, '2SCl₂(l)', 'jade', 124) +
            arrow(170, 168, 213, 168, blue, 2) +
            txt(191, 214, '−40.6', blue, 16) +
            txt(180, 242, '目标是生成 1 mol SCl₂', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '盖斯定律　先算生成 2 mol 的路径') +
            shares(24, 58, 312, 37, [
              [59.4, '#a5d5ed', '−59.4'],
              [40.6, mint, '−40.6'],
            ]) +
            txt(180, 124, '合计 −100 kJ', ink, 16) +
            shares(24, 147, 312, 37, [
              [1, peach, '1 mol'],
              [1, '#e2eae8', '1 mol'],
            ]) +
            txt(180, 226, 'ΔH₃ ＝ −100 ÷ 2 ＝ −50 kJ/mol', brick, 16)
          )
        if (i === 2)
          return (
            txt(180, 22, '反应Ⅱ　横轴与热力学温度成反比') +
            ruler(52, 174, 277, 119, '10³ K / T', 'lg K') +
            dash(52, 140, 312, 140, gray) +
            yt(52, 140, '0') +
            l(73, 163, 275, 65, teal, 2.7) +
            arrow(84, 76, 174, 76, blue, 2.2) +
            mark(131, 62, '降温', blue) +
            arrow(291, 139, 291, 68, brick, 2.1) +
            mark(250, 126, 'K 增大', brick) +
            txt(180, 232, '降温有利于正反应，故正反应放热', pine, 15)
          )
        if (i === 3)
          return (
            txt(180, 22, '反应Ⅱ　SCl₂ ＋ SO₂Cl₂ ⇌ 2SOCl₂') +
            txt(180, 55, '在投料比 2 处，前两种气体的份额相等', edge, 14) +
            shares(23, 81, 314, 37, [
              [13, '#c3d8eb', '0.13'],
              [13, '#ffcc94', '0.13'],
              [74, mint, 'SOCl₂　0.74'],
            ]) +
            txt(180, 154, '反应前后气体计量数之和相同', edge, 15) +
            txt(55, 208, 'K₁ ＝', ink, 16) +
            fraction(168, 202, 125, '0.74²', '0.13 × 0.13', pine, 16) +
            txt(280, 208, '≈ 32.4', brick, 16)
          )
        return (
          txt(180, 22, '放电正极　追踪碘的再生') +
          plate(63, 82, 'I₂', 'iris', 67) +
          arrow(100, 82, 144, 82, teal, 2.1) +
          plate(201, 82, 'SOCl₂·I₂', 'ochre', 108) +
          arrow(257, 82, 287, 82, teal, 2.1) +
          plate(315, 82, 'I⁻', 'iris', 47) +
          l(315, 104, 315, 140, plum, 2) +
          l(315, 140, 63, 140, plum, 2) +
          arrow(63, 140, 63, 104, plum, 2.2) +
          mark(187, 145, '碘再生', plum, 15) +
          txt(180, 192, '2SOCl₂ ＋ 4Li⁺ ＋ 4e⁻', ink, 17) +
          txt(180, 228, '→ S ＋ SO₂ ＋ 4LiCl', pine, 17)
        )
      },
      [
        [
          '相加再折半',
          '两条已知路径首尾相接，约去二氯化二硫和中间的氯气。得到的是生成 2 mol 液态二氯化硫的反应，按目标方程式还要将焓变除以 2。',
        ],
        [
          '反读温度',
          tex`沿横轴向右，$1/T$ 增大而温度降低。纵轴 $\lg K$ 随之增大，说明降温时平衡常数增大，据此判断反应Ⅱ放热。图中只示意趋势。`,
        ],
        [
          '从交点算 K',
          tex`按原图，在投料比 2.0 处，$\ce{SCl2}$ 和 $\ce{SO2Cl2}$ 的摩尔分数都是 0.13。反应Ⅱ的平衡式中，$\ce{SOCl2}$ 的分压要平方。各项中的总压恰能约去。`,
        ],
        [
          '约掉碘中间体',
          '按题给正极转化图，碘参与前面的步骤，之后又再生，起催化作用。各步相加约去碘及中间体。用生成物中的氯化锂核对锂离子数，再核对电子数。',
        ],
      ],
      260
    )

    examFigure(
      'C2024-河北-17',
      '硫酰氯合成中的总压降和对二甲苯反应中两条并行支路的速率关系',
      (i) => {
        if (!i)
          return (
            txt(180, 22, 'SO₂(g) ＋ Cl₂(g) ⇌ SO₂Cl₂(g)', ink, 17) +
            txt(180, 57, 'ΔH ＝ −67.59 kJ/mol　恒温恒容', edge, 15) +
            strip(
              79,
              [
                ['M 点条件', '数值'],
                ['初始总压', '240 kPa'],
                ['SO₂ 与 Cl₂ 的投料比', '2 ∶ 1'],
                ['平衡时总压降', '60 kPa'],
              ],
              [193, 126],
              () => false,
              31,
              14
            ) +
            txt(180, 239, '总压降 ＝ 初始总压 − 平衡总压', edge, 15)
          )
        if (i === 1)
          return (
            txt(180, 22, 'T₁ 时的 M 点　各分压均以 kPa 表示') +
            strip(
              43,
              [
                ['阶段', 'SO₂', 'Cl₂', 'SO₂Cl₂', '总压'],
                ['初始', '160', '80', '0', '240'],
                ['改变', '−60', '−60', '＋60', '−60'],
                ['平衡', '100', '20', '60', '180'],
              ],
              [65, 58, 58, 84, 64],
              (a, b) => a === 2 && b > 0,
              30,
              14
            ) +
            txt(180, 198, 'Cl₂ 转化率 60 ÷ 80 ＝ 75%', pine, 15) +
            txt(180, 233, 'Kₚ ＝ 60 ÷ (100 × 20) ＝ 0.03 kPa⁻¹', brick, 15)
          )
        if (i === 2) {
          // Smaller root of d=Kp*(pA-d)*(pB-d) at fixed initial pressure.
          const calc = (u) => {
            const product = (240 ** 2 * u) / (1 + u) ** 2,
              k = 0.03,
              a = 1 + 240 * k
            return (2 * k * product) / (a + Math.sqrt(a * a - 4 * k * k * product))
          }
          const x = (u) => 53 + 62 * u,
            y = (d) => 182 - 1.63 * d
          return (
            txt(180, 22, '固定 T₁ 和初始总压，交换两种投料量') +
            ruler(53, 182, 271, 132, '投料比', 'Δp / kPa') +
            curve((u) => [x(u), y(calc(u))], 0, 4, teal, 2.6, 130) +
            [0.5, 1, 2, 3].map((u) => tick(x(u), 182, u)).join('') +
            yt(53, y(60), 60) +
            dash(53, y(60), x(2), y(60), brick) +
            [0.5, 2].map((u) => dash(x(u), y(60), x(u), 182, gray) + spot(x(u), y(60), brick)).join('') +
            mark(196, 74, 'M', brick, 16) +
            txt(180, 237, '投料比 1/2 与 2 对应相同压降', pine, 15)
          )
        }
        if (i === 3)
          return (
            txt(180, 22, '转看 X 的氯化　前 60 min 忽略 T') +
            txt(180, 57, 'c(X) ＝ 6.80 − 0.042 × 30 ＝ 5.54', ink, 15) +
            plate(66, 144, 'M', 'slate', 57) +
            rep(2, (j) => {
              const y = 107 + j * 75
              return (
                arrow(98, 144, 177, y, j ? blue : teal, 2.3) +
                mark(132, j ? 197 : 103, j ? 'k₃ 取 7' : 'k₂ 取 21', j ? blue : pine, 14) +
                plate(210, y, j ? 'G' : 'D', j ? 'azure' : 'jade', 55, 36) +
                txt(289, y + 5, j ? '0.033' : '0.099', j ? blue : pine, 16)
              )
            }) +
            txt(180, 237, '浓度单位 mol/L　两支路用相同的反应物', edge, 14)
          )
        return (
          txt(180, 22, '60 min 以后　两种产物都继续反应') +
          rep(2, (j) => {
            const y = 76 + 82 * j
            return (
              plate(75, y, j ? 'G' : 'D', j ? 'azure' : 'jade', 60) +
              arrow(107, y, 228, 118, j ? blue : teal, j ? 4 : 2, 10) +
              mark(142, y + (j ? 8 : 0), j ? 'k₅ 取 23' : 'k₄ 取 4', j ? blue : pine, 14)
            )
          }) +
          plate(265, 118, 'T', 'ochre', 71) +
          txt(180, 203, '同样的氯气浓度下，G 消耗的比例较大', edge, 14) +
          txt(180, 238, 'c(D) / c(G) 增大', pine, 16)
        )
      },
      [
        [
          '用压降代表反应进度',
          tex`每消耗一份两种反应物，各自分压都下降一份，生成物分压增加一份。总压净减一份。反应放热，相同投料比时压降越大，温度越低，故 $T_3>T_2>T_1$。逆反应活化能比正向大 $67.59\ \mathrm{kJ/mol}$。`,
        ],
        [
          '检验互为倒数的两点',
          tex`记压降为 $d$。由 $K_p=\dfrac d{(p_1-d)(p_2-d)}$，交换两种气体的初始分压，$d$ 不变。图按同一平衡式计算，还要注意横轴是投料比，曲线并不关于 1 左右对称。`,
        ],
        [
          '看并行生成量',
          tex`前 60 min 的两条支路同用 M 和氯气，生成速率之比恒为 $21:7$。忽略生成 T 的消耗，故 $c(\mathrm G)=0.099\times7/21=0.033\ \mathrm{mol/L}$。图中各 k 仅表示题给的相对大小。`,
        ],
        [
          '看后续消耗',
          tex`D、G 还会继续转化为 T。各自消耗速率除以自身浓度后，只需比较 $k_4$ 和 $k_5$。后者更大，G 被消耗的相对比例较高，D 与 G 的浓度比随之增大。`,
        ],
      ],
      258
    )
  }
  {
    examFigure(
      'C2024-湖北-17',
      '连续两步制碳化钡，用标准化分压读平衡常数，再辨认产率图',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '两步反应　只有 CO 是气体') +
            txt(180, 54, 'Ⅰ　BaCO₃ ＋ C ⇌ BaO ＋ 2CO', ink, 15) +
            txt(180, 85, 'Ⅱ　BaO ＋ 3C ⇌ BaC₂ ＋ CO', ink, 15) +
            strip(
              106,
              [
                ['温度', 'lg KⅠ', 'lg KⅡ'],
                ['1320 K', '0', '—'],
                ['1585 K', '2.5', '−1.5'],
              ],
              [107, 97, 97],
              () => false,
              31
            ) +
            txt(180, 229, 'K 的定义中，每个 CO 分压都除以 10⁵ Pa', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '1585 K　反应相加，平衡常数相乘') +
            txt(180, 62, 'BaCO₃ ＋ 4C ⇌ BaC₂ ＋ 3CO', ink, 16) +
            txt(180, 103, 'lg K ＝ 2.5 ＋ (−1.5) ＝ 1', pine, 16) +
            rep(3, (j) => plate(75 + 105 * j, 151, '10⁵ Pa', 'azure', 81, 34, 15)) +
            txt(180, 196, 'K ＝ 10　恢复三个分压因子', edge, 14) +
            txt(180, 232, 'Kₚ ＝ 10 × (10⁵ Pa)³ ＝ 10¹⁶ Pa³', brick, 16)
          )
        if (i === 2)
          return (
            txt(180, 22, '1320 K　只考虑Ⅰ，相关固体共存') +
            txt(180, 55, 'lg KⅠ ＝ 0　故 KⅠ ＝ 1', pine, 15) +
            ruler(48, 180, 277, 91, '时间', 'p(CO)') +
            yt(48, 145, '10⁵') +
            p('M48 145H137V104Q162 145 249 145H311', teal, 2.6) +
            dash(48, 145, 311, 145, gray) +
            mark(138, 91, '体积减半', brick) +
            mark(267, 124, '回到原值', pine) +
            txt(180, 228, '压缩使分压先升高，再降至 10⁵ Pa', edge, 14)
          )
        return (
          txt(180, 22, '同一投料比　比较两条产率曲线') +
          ruler(47, 177, 289, 116, '时间', 'BaC₂ 产率 / %') +
          yt(47, 79, '100') +
          yt(47, 177, '0') +
          p('M47 177L171 79H284', teal, 2.6) +
          dash(47, 176, 284, 176, blue, 2.7) +
          dash(171, 79, 171, 177, gray) +
          mark(231, 66, '1823 K', pine) +
          mark(232, 162, '1400 K', blue) +
          [49, 171, 284].map((x, j) => tick(x, 177, 't' + sub(j + 1))).join('') +
          txt(180, 229, '1400 K 时 BaCO₃ 已耗尽，钡在 BaO 中', edge, 14)
        )
      },
      [
        [
          '还原量纲',
          tex`相加后约去 BaO。总反应生成三份 CO，$K=\left(\dfrac{p_{\ce{CO}}}{10^5\ \mathrm{Pa}}\right)^3$ 中的分压要以标准压归一化。恢复单位时，$K_p=K\times(10^5\ \mathrm{Pa})^3$。`,
        ],
        [
          '对比压缩前后',
          tex`固体共存时Ⅰ的 $K=(p_{\ce{CO}}/p^\circ)^2=1$，所以平衡时 $p_{\ce{CO}}=10^5\ \mathrm{Pa}$。恒温压缩使分压瞬间升高，引起逆反应，最后分压回到原值。图线只示意变化方向。`,
        ],
        [
          '读斜率和平台',
          '在 1400 K 时尚无碳化钡。升到 1823 K 后，载气不断带走 CO。在恒温且不考虑固体接触面积变化时，产率前段近似匀速上升，接近 100% 后趋于稳定。',
        ],
      ],
      247
    )

    examFigure(
      'C2025-河北-17',
      '乙二醇的两条生产路线，区分净生成量与生成总量，并比较等转化率曲线',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '水合路线　EO 为环氧乙烷') +
            txt(180, 57, 'EO ＋ H₂O → EG　　EO ＋ EG → DEG', ink, 15) +
            txt(180, 90, '30 min 后 EO 耗尽，EG 与 DEG 之比为 10 ∶ 1', edge, 14) +
            l(30, 115, 330, 115, light, 1.7) +
            txt(180, 148, '合成气路线　EG 为乙二醇', ink, 15) +
            txt(180, 184, '2CO(g) ＋ 3H₂(g) ⇌ EG(g)', ink, 17) +
            txt(180, 225, '初始按反应计量比投料', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '水合路线　按生成 1 份 DEG 计') +
            txt(180, 61, '主反应生成 EG 的总量', edge, 15) +
            rep(11, (k) => ball(35 + 29 * k, 96, 11, k === 10 ? 'clay' : 'jade')) +
            dim(23, 124, 307, 124, pine) +
            txt(151, 151, '剩余 10 份 EG', pine, 15) +
            arrow(325, 109, 325, 163, brick, 2.3) +
            txt(272, 186, '副反应耗去 1 份', brick, 14) +
            txt(180, 226, '生成速率之比　EG ∶ DEG ＝ 11 ∶ 1', ink, 15)
          )
        if (i === 2) {
          const x = (t) => 51 + 6 * (t - 480)
          const y = (p) => 197 - (p - 5) * 6
          const at = (t, j) => 15 - 3 * j + (1 / 3 - 0.018) * (t - 494) + 0.002 * (t - 494) ** 2
          return (
            txt(180, 21, '合成气路线　每条曲线对应固定转化率') +
            ruler(51, 197, 281, 147, 'T / K', 'p / MPa') +
            rep(
              3,
              (j) =>
                curve((t) => [x(t), y(at(t, j))], 480, 516, [teal, blue, plum][j], 2.3) +
                mark(300, y(at(516, j)) + 3 + (j - 1) * 4, 'L' + sub(j + 1), [teal, blue, plum][j])
            ) +
            dash(x(494), y(15), x(503), y(15), gray, 1.4) +
            [
              [494, 0, 'M'],
              [503, 0, 'N'],
              [503, 1, 'D'],
            ]
              .map(
                ([t, j, s], k) =>
                  spot(x(t), y(at(t, j)), j ? blue : teal) +
                  mark(x(t) + [-5, -5, 9][k], y(at(t, j)) + [-10, -10, 15][k], s, ink, 15)
              )
              .join('') +
            txt(180, 249, '图线示意趋势　M、N 在同一条曲线上', edge, 14)
          )
        }
        if (i === 3)
          return (
            txt(180, 22, 'D 点　转化率 50%，按 2 ∶ 3 起始') +
            strip(
              43,
              [
                ['物质', 'CO', 'H₂', 'EG', '合计'],
                ['平衡量', '1', '1.5', '0.5', '3'],
                ['摩尔分数', '1/3', '1/2', '1/6', '1'],
              ],
              [87, 62, 59, 58, 59],
              (a, b) => a === 2 && b > 0 && b < 4,
              34
            ) +
            txt(55, 198, 'Kₓ ＝', ink, 16) +
            fraction(172, 192, 159, '1/6', '(1/3)² × (1/2)³', pine, 16) +
            txt(289, 198, '＝ 12', brick, 17) +
            txt(180, 246, '只用摩尔分数，保持指数与计量数一致', edge, 14)
          )
        return (
          txt(180, 22, '投料改为 m ∶ 3　氢气转化 75%') +
          strip(
            42,
            [
              ['量 / mol', 'CO', 'H₂', 'EG'],
              ['初始', 'm', '3', '0'],
              ['平衡', 'm − 1.5', '0.75', '0.75'],
            ],
            [87, 92, 72, 74],
            (a, b) => a === 2 && b > 0,
            30
          ) +
          txt(180, 162, '气体共 m mol　各摩尔分数乘 p₀ 得分压', edge, 14) +
          txt(49, 213, 'Kₚ ＝', ink, 16) +
          fraction(205, 207, 227, 'm⁴', '(m − 1.5)² × 0.75² × p₀⁴', pine, 16)
        )
      },
      [
        [
          '先还原总生成量',
          tex`副反应每生成一份 DEG 消耗一份 EG。所以主反应先生成 11 份 EG，最后才留下 10 份。EO 的总消耗还包括副反应直接消耗的 EO，平均消耗速率为 $1.5/30=0.05\ \mathrm{mol/(L\cdot min)}$。`,
        ],
        [
          '识别等转化率线',
          tex`压缩有利于气体计量数减小的正反应，故同温时最上方的 $L_1$ 对应最高转化率 0.6。保持转化率不变，升温还要加压，故正反应放热。M、N 投料比和转化率都相同，各组分摩尔分数相同，$K_x$ 相等。`,
        ],
        [
          '由组成算 Kₓ',
          tex`D 在中间曲线上，转化率为 0.5。以 2 mol CO 和 3 mol 氢气为起始量，生成 0.5 mol EG，气体总量为 3 mol。用各自摩尔分数代入。`,
        ],
        [
          '改用分压',
          tex`氢气消耗 $2.25\ \mathrm{mol}$，故 CO 消耗 $1.5\ \mathrm{mol}$、EG 生成 $0.75\ \mathrm{mol}$。把各分压写成 $p_i=(n_i/m)p_0$。平衡式的分母总次数比分子多 4，保留 $(m/p_0)^4$。`,
        ],
      ],
      267
    )
  }
  {
    examFigure(
      'C2025-甘肃-4',
      '放热的二氧化碳甲烷化反应中，比较增氢、变温、减压与加入惰性气体',
      (i) => {
        if (!i)
          return (
            txt(180, 22, 'CO₂(g) ＋ 4H₂(g) ⇌ CH₄(g) ＋ 2H₂O(g)', ink, 15) +
            txt(180, 56, '题设温度 525 ℃　ΔH ＝ −185 kJ/mol', edge, 14) +
            rep(2, (j) => {
              const y = 108 + 66 * j
              return (
                txt(50, y + 5, j ? '生成物' : '反应物', edge, 15) +
                rep(
                  j ? 3 : 5,
                  (k) =>
                    flat(94 + 47 * k, y - 15, 44, 30, j ? (k ? mint : peach) : k ? '#b8daf4' : '#d1c0ed') +
                    txt(116 + 47 * k, y + 5, j ? (k ? 'H₂O' : 'CH₄') : k ? 'H₂' : 'CO₂', ink, 14)
                )
              )
            }) +
            txt(180, 226, '按气体计量数画格，每格为一份', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '只提高氢气浓度，温度保持不变') +
            txt(46, 88, 'Q ＝', ink, 17) +
            fraction(197, 82, 205, 'c(CH₄) c²(H₂O)', 'c(CO₂) c⁴(H₂)', pine, 17) +
            arrow(233, 146, 233, 113, brick, 2.2) +
            txt(233, 168, '氢气浓度取四次方', brick, 15) +
            txt(180, 219, '分母增大，Q ＜ K，净反应向右', pine, 15)
          )
        return (
          txt(180, 22, '再看每种改变作用于哪个量') +
          strip(
            43,
            [
              ['改变', '判断依据', '方向'],
              ['增容减压', '5 份变 3 份', '向左'],
              ['升高温度', '正反应放热', '向左'],
              ['恒容加惰性气体', '反应气体分压不变', '不动'],
            ],
            [118, 137, 67],
            (a, b) => a === 3 && b === 1,
            37,
            14
          ) +
          txt(180, 227, '恒容充惰性气体时保持温度不变', edge, 14)
        )
      },
      [
        [
          '看氢气项',
          '原平衡有 Q 等于 K。恒温下单独提高氢气浓度，浓度商减小。此时正反应速率大于逆反应速率，平衡向生成甲烷的方向移动。',
        ],
        [
          '逐项核对',
          '恒温增容减压有利于气体计量数之和较大的一侧。升温有利于吸热方向。恒温恒容充惰性气体只增大总压，原反应气体的分压没有改变。',
        ],
      ],
      247
    )

    examFigure(
      'C2026-上海-19',
      '由恒容改为恒压时，在题设的液态组分模型下比较平衡氢气浓度',
      (i) => {
        if (!i)
          return (
            txt(180, 22, 'GBL(l) ＋ 2H₂(g) ⇌ BDO(l)', ink, 17) +
            rep(2, (j) => {
              const x = 39 + j * 165
              return (
                bath(x + 57, 162, 114, 103, 32, '#c1ead2') +
                rep(3, (k) => molecule(x + 30 + 24 * k, 98 + 10 * (k % 2), 'H2', 1.15, j ? 28 : -22)) +
                panel(x + 4, 58, 106, 12, 'slate') +
                (j
                  ? arrow(x + 58, 36, x + 58, 56, brick, 1.8, 6, '', true)
                  : rep(2, (k) => r(x - 2 + 106 * k, 45, 12, 14, edge))) +
                txt(x + 55, 190, j ? '恒压容器' : '恒容容器', j ? brick : edge, 15)
              )
            }) +
            txt(180, 228, '两组温度相同，只示意容器和各物态', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '按题设，液态组分均视作纯液体') +
            strip(
              45,
              [
                ['物质', 'GBL', 'H₂', 'BDO'],
                ['物态', '液态', '气态', '液态'],
                ['平衡式中', '取 1', 'c²(H₂)', '取 1'],
              ],
              [96, 75, 80, 77],
              (a, b) => b === 2 && a > 0,
              32
            ) +
            txt(107, 193, 'K ＝', ink, 17) +
            fraction(204, 187, 102, '1', 'c²(H₂)', pine, 17)
          )
        return (
          txt(180, 22, '在两种液态物质仍共存的条件下') +
          plate(180, 69, '同温　K 相同', 'slate', 155) +
          rep(2, (j) => {
            const x = 94 + 172 * j
            return (
              arrow(180, 90, x, 126, teal, 2.2) +
              txt(x, 149, j ? '恒压平衡' : '恒容平衡', edge, 14) +
              txt(x, 184, 'c(H₂) ＝ 1 / √K', pine, 16)
            )
          }) +
          txt(180, 227, '两组平衡氢气浓度相同', brick, 16)
        )
      },
      [
        [
          '写出物态假设',
          '按本题的简化处理，GBL 和 BDO 的活度均取 1，氢气是平衡式中唯一显式出现的气体。若采用液体混合物模型，还要考虑液相组成。',
        ],
        [
          '再比两种容器',
          '两组的温度相同，平衡常数相同。只要两种液态物质仍共存并沿用题设模型，平衡时氢气的浓度都由同一个 K 确定。',
        ],
      ],
      246
    )

    examFigure(
      'C2026-江苏-13',
      '二氧化碳加氢生成乙烯与一氧化碳的并行反应，比较压强变化的影响',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '两条反应均在气相中进行') +
            txt(180, 63, 'Ⅰ　2CO₂ ＋ 6H₂ ⇌ C₂H₄ ＋ 4H₂O', ink, 15) +
            txt(180, 94, 'ΔH₁ ＝ −127.7 kJ/mol', blue, 15) +
            txt(180, 143, 'Ⅱ　CO₂ ＋ H₂ ⇌ CO ＋ H₂O', ink, 16) +
            txt(180, 176, 'ΔH₂ ＝ ＋41.2 kJ/mol', brick, 15) +
            txt(180, 226, '初始 CO₂ 与 H₂ 的物质的量之比为 1 ∶ 3', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '在 300 ℃ 下增压　按气体计量数计份') +
            rep(2, (j) => {
              const y = 77 + j * 69
              return (
                txt(28, y + 5, j ? 'Ⅱ' : 'Ⅰ', edge, 17) +
                rep(j ? 2 : 8, (k) => ball(55 + k * 17, y, 7, k < (j ? 1 : 2) ? 'slate' : 'azure')) +
                arrow(189, y, 223, y, teal, 2) +
                rep(j ? 2 : 5, (k) => ball(241 + k * 17, y, 7, k ? 'jade' : 'clay')) +
                txt(114, y + 31, j ? '2 份' : '8 份', edge, 14) +
                txt(274, y + 31, j ? '2 份' : '5 份', pine, 14)
              )
            }) +
            txt(180, 226, '压缩先促进Ⅰ，H₂ 与水蒸气的量比减小', pine, 14)
          )
        return (
          txt(180, 22, '用反应Ⅱ把两个比值联系起来') +
          txt(54, 77, 'K₂ ＝', ink, 17) +
          fraction(191, 71, 181, 'n(CO) n(H₂O)', 'n(CO₂) n(H₂)', pine, 16) +
          arrow(181, 106, 181, 133, edge, 2.2) +
          fraction(91, 171, 100, 'n(CO)', 'n(CO₂)', blue, 16) +
          txt(179, 177, '＝ K₂ ×', ink, 16) +
          fraction(263, 171, 97, 'n(H₂)', 'n(H₂O)', brick, 16) +
          txt(180, 228, '同温 K₂ 不变，两边的量比同时减小', pine, 15)
        )
      },
      [
        [
          '先看反应Ⅰ',
          'Ⅰ前后气体计量数之和从 8 变成 5，压缩促进Ⅰ正向进行，消耗氢气并生成水。Ⅱ前后气体计量数之和相同，不直接受压缩影响，却会受到组成变化的影响。',
        ],
        [
          '再借反应Ⅱ',
          tex`Ⅰ 消耗氢气、生成水，引起Ⅱ逆向移动。Ⅱ 只是部分抵消氢气与水蒸气的量比下降的趋势。新平衡仍满足图中等式。温度不变，$K_2$ 不变，故 CO 与二氧化碳的物质的量之比也减小。`,
        ],
      ],
      246
    )

    examFigure(
      'C2026-海南-8',
      '氧气氧化氯化氢生成氯气和水蒸气，比较增压、升温与改变投料比',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '4HCl(g) ＋ O₂(g) ⇌ 2Cl₂(g) ＋ 2H₂O(g)', ink, 15) +
            txt(180, 62, 'ΔH ＝ −116.2 kJ/mol', brick, 16) +
            txt(180, 105, '按起始气体的体积比计份', edge, 15) +
            shares(34, 130, 292, 43, [
              [2, '#a9dce4', 'HCl　2 份'],
              [1, mint, 'O₂　1 份'],
            ]) +
            txt(180, 220, '区分投料比与方程式中的计量数之比', pine, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '恒温压缩，所有气体浓度瞬间增至 λ 倍') +
            txt(180, 63, 'λ ＞ 1　用浓度商比较', edge, 15) +
            txt(49, 119, 'Q′ ＝', ink, 17) +
            fraction(145, 113, 83, 'λ² × λ²', 'λ⁴ × λ', pine, 17) +
            txt(219, 119, '× K ＝', ink, 16) +
            fraction(287, 113, 41, 'K', 'λ', brick, 17) +
            txt(180, 180, '分母的总次数比分子的多 1', edge, 15) +
            txt(180, 221, 'Q′ ＜ K　净反应向右', pine, 16)
          )
        return (
          txt(180, 22, '升温、加料和催化分别看什么？') +
          strip(
            43,
            [
              ['改变', '首先检查', '结果'],
              ['升温', '正反应放热', 'K 减小'],
              ['增加 HCl', '起始量增大', '自身转化率降低'],
              ['加催化剂', '正逆均加快', 'K 不变'],
            ],
            [105, 111, 118],
            (a, b) => a === 1 && b === 2,
            38,
            14
          ) +
          txt(180, 232, '比较转化率要用各自的起始投料量作分母', edge, 14)
        )
      },
      [
        [
          '按计量数比较',
          '在原平衡时浓度商为 K。瞬间压缩后，生成物的总次数为 4，反应物的总次数为 5，因此浓度商减小，反应向气体总量减少的方向移动。',
        ],
        [
          '排除混淆',
          '升温有利于吸热的逆反应。单独增加氯化氢投料可促使氧气转化更多，但氯化氢自身的转化率会降低。催化剂同时加快正、逆反应。',
        ],
      ],
      251
    )
  }
  {
    examFigure(
      'C2026-湖南-13',
      '丙烷与二氧化碳反应时，将稀释用的氦气计入恒压混合气体',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '题图缺项　以下按题解条件示意') +
            txt(180, 65, 'C₃H₈ ＋ CO₂ ⇌ C₃H₆ ＋ CO ＋ H₂O', ink, 16) +
            txt(180, 101, '初始投料　恒温考察时总压为 p₀', edge, 15) +
            shares(27, 127, 306, 41, [
              [1, peach, '丙烷'],
              [1, '#becde7', 'CO₂'],
              [2, mint, 'He'],
            ]) +
            txt(180, 201, '物质的量之比为 1 ∶ 1 ∶ 2', edge, 14) +
            txt(180, 235, '取 CO₂ 平衡转化率为 50% 的状态', pine, 15)
          )
        if (i === 1)
          return (
            txt(180, 22, '按 1 mol 丙烷、1 mol CO₂ 起始') +
            strip(
              42,
              [
                ['平衡时', '组分', '量 / mol'],
                ['剩余原料', '丙烷、CO₂', '各 0.5'],
                ['生成气体', '丙烯、CO、水', '各 0.5'],
                ['惰性气体', 'He', '2.0'],
              ],
              [90, 146, 90],
              (a, b) => a === 3,
              32,
              14
            ) +
            txt(180, 202, '气体总量 5 × 0.5 ＋ 2 ＝ 4.5 mol', pine, 15) +
            txt(180, 236, '氦气没有参加反应，仍占一部分总压', edge, 14)
          )
        return (
          txt(180, 22, '平衡混合气体共 9 份，每份 0.5 mol') +
          rep(9, (j) => flat(23 + 35 * j, 50, 32, 35, j < 2 ? peach : j < 5 ? '#9cc8f0' : mint)) +
          dim(23, 102, 195, 102, blue) +
          dim(198, 102, 335, 102, pine) +
          txt(109, 126, '反应涉及的 5 种气体', blue, 14) +
          txt(267, 126, 'He', pine, 15) +
          txt(180, 164, '各反应气体分压相等，均为 p₀ / 9', ink, 15) +
          txt(63, 211, 'Kₚ ＝', ink, 17) +
          fraction(165, 205, 91, '(p₀ / 9)³', '(p₀ / 9)²', blue, 16) +
          txt(277, 211, '＝ p₀ / 9', brick, 17)
        )
      },
      [
        [
          '先把气量加全',
          '题图中部分公式缺失。按题解模型，反应中五种物质的计量数都是 1，二氧化碳转化一半时，五种气体各有 0.5 mol。还要把 2 mol 氦气计入总量。',
        ],
        [
          '再分配总压',
          '平衡常数不直接包含氦气的分压，但求其他气体的分压时必须把氦气算入分母。反应物两项，生成物三项，约去两个相同因子后剩一项。',
        ],
      ],
      252
    )

    examFigure(
      'C2026-重庆-14',
      '碘化铵先分解，随后碘化氢也分解，跟踪两段压强平台',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '恒温　刚性真空容器中加入 NH₄I(s)') +
            txt(180, 63, '反应 1　NH₄I(s) ⇌ NH₃(g) ＋ HI(g)', ink, 15) +
            txt(180, 98, '反应 2　HI(g) ⇌ ½H₂(g) ＋ ½I₂(g)', ink, 15) +
            strip(
              125,
              [
                ['读数时段', '总压', '反应 2'],
                ['t₁ 至 t₂', 'x Pa', '分解量可忽略'],
                ['t₃ 之后', 'y Pa', '已达到平衡'],
              ],
              [93, 76, 157],
              () => false,
              32,
              14
            ) +
            txt(180, 251, '先看一个 HI 最终对应多少气体粒子', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '反应 2 前后，气体计量数之和都是 1') +
            txt(180, 56, '第一平台　x Pa', edge, 15) +
            shares(26, 72, 308, 39, [
              [1, mint, 'NH₃　x/2'],
              [1, '#bacced', 'HI　x/2'],
            ]) +
            txt(180, 148, '第二平台　y Pa', edge, 15) +
            shares(26, 164, 308, 39, [
              [1, mint, 'NH₃　y/2'],
              [1, '#decbe9', 'HI、H₂、I₂　y/2'],
            ]) +
            txt(180, 242, '两条色带各自代表该时段的总压', edge, 14)
          )
        if (i === 2)
          return (
            txt(180, 22, '两次平台共用反应 1 的平衡常数') +
            txt(180, 63, 'Kₚ₁ ＝ x² / 4 ＝ (y / 2) × p(HI)', ink, 16) +
            txt(180, 101, '第二平台　p(HI) ＝ x² / (2y)', pine, 16) +
            txt(180, 140, '剩下的分压由氢气和碘蒸气平分', edge, 14) +
            txt(180, 183, 'p(H₂) ＝ p(I₂)', blue, 16) +
            txt(180, 225, '＝ [y/2 − x²/(2y)] ÷ 2', ink, 16)
          )
        return (
          txt(180, 22, '反应 2 的计量数决定指数') +
          txt(49, 81, 'Kₚ₂ ＝', ink, 16) +
          fraction(200, 75, 189, '√[p(H₂) p(I₂)]', 'p(HI)', pine, 16) +
          txt(180, 137, 'p(H₂) 与 p(I₂) 相等，根号内为完全平方', edge, 14) +
          fraction(89, 193, 121, '(y² − x²)/(4y)', 'x²/(2y)', blue, 16) +
          txt(180, 199, '＝', ink, 17) +
          fraction(266, 193, 122, 'y² − x²', '2x²', brick, 17) +
          txt(180, 245, '用 Pa 作分压单位，代入上一步的数值', edge, 14)
        )
      },
      [
        [
          '找不变比例',
          '反应 1 生成等量氨气和 HI。每消耗 1 mol HI，反应 2 又生成氢气和碘蒸气各 0.5 mol。因此无论 HI 分解多少，氨气始终占总气体的一半。',
        ],
        [
          '用第一平台求常数',
          tex`第一平台上，反应 2 可忽略，故 $K_{p1}=p(\ce{NH3})p(\ce{HI})=x^2/4$。第二平台上先用氨分压算出 HI 分压，另外两种气体的分压各为 $(y^2-x^2)/(4y)$。图中分压均取 Pa 为单位。`,
        ],
        [
          '按原式写指数',
          tex`题目写的是 1 mol HI 分解，生成物的指数都是 $1/2$。二者分压相等，所以分子恰等于氢气分压。不要把反应加倍后再用原先的 $K_p$。`,
        ],
      ],
      269
    )

    examFigure(
      'C2026-重庆-17',
      '氢还原法制多晶硅时的摩尔分数交点和熔盐电解的物料关系',
      (i) => {
        if (!i)
          return (
            txt(180, 22, 'SiHCl₃(g) ＋ H₂(g) ⇌ Si(s) ＋ 3HCl(g)', ink, 15) +
            txt(180, 58, '总压 100 kPa，观察 1320 K 的交点 M', edge, 14) +
            strip(
              80,
              [
                ['曲线', 'SiHCl₃', 'HCl', 'H₂'],
                ['摩尔分数', '0.050', '0.050', '0.88'],
              ],
              [99, 82, 71, 76],
              () => false,
              34
            ) +
            txt(180, 186, '另有两条副反应也会消耗 SiHCl₃', edge, 15) +
            txt(180, 223, '主反应平衡式中要写入哪些分压？', pine, 15)
          )
        if (i === 1)
          return (
            txt(180, 22, '固态硅不进分压式　气体用 kPa') +
            strip(
              42,
              [
                ['物质', 'SiHCl₃', 'HCl', 'H₂'],
                ['分压', '5.0', '5.0', '88'],
              ],
              [80, 93, 78, 76],
              (a, b) => a === 1 && b === 2,
              32
            ) +
            txt(64, 155, 'Kₚ ＝', ink, 17) +
            fraction(202, 149, 191, 'p³(HCl)', 'p(SiHCl₃) p(H₂)', pine, 16) +
            txt(180, 216, '＝ 5³ ÷ (5 × 88) ≈ 0.28 kPa', brick, 16)
          )
        if (i === 2)
          return (
            txt(180, 22, '降低总压，三条反应都倾向正向移动') +
            strip(
              43,
              [
                ['反应', '气体份数变化', '正向热效应'],
                ['1', '2 → 3', '吸热'],
                ['2', '2 → 3', '吸热'],
                ['3', '1 → 2', '吸热'],
              ],
              [65, 143, 116],
              (a, b) => a > 0 && b === 1,
              31,
              14
            ) +
            txt(180, 202, '同温时 SiHCl₃ 分数降低，HCl 分数升高', edge, 14) +
            txt(180, 237, '要恢复两者相等，交点移向低温区', pine, 15)
          )
        if (i === 3)
          return (
            txt(180, 22, 'M 点产率　用氢原子守恒求总气量 N') +
            strip(
              44,
              [
                ['含氢气体', 'H₂', 'SiHCl₃', 'HCl'],
                ['氢原子量', '1.76N', '0.05N', '0.05N'],
              ],
              [90, 80, 80, 77],
              () => false,
              32,
              14
            ) +
            txt(180, 144, '1.86N ＝ 1 ＋ 2 × 10 ＝ 21', ink, 16) +
            txt(180, 180, '气相中含硅的分子占 1 − 0.88 − 0.05', edge, 14) +
            txt(180, 215, 'η ＝ (1 − 0.07N) × 100%', pine, 16) +
            txt(180, 245, '≈ 20.97%', brick, 16)
          )
        return (
          txt(180, 23, '熔盐电解　用阴极的硅追踪氧原子') +
          txt(180, 58, 'SiO₂ ＋ 4e⁻ → Si ＋ 2O²⁻', ink, 17) +
          txt(180, 98, '1.75 g Si 对应 0.125 mol 氧原子', edge, 15) +
          strip(
            118,
            [
              ['物质 / mol', 'CO', 'CO₂', '合计'],
              ['气体', 'x', 'y', '0.100'],
              ['氧原子', 'x', '2y', '0.125'],
            ],
            [110, 68, 68, 83],
            (a, b) => a === 2 && b === 2,
            29,
            14
          ) +
          txt(180, 243, 'x ＝ 0.075　y ＝ 0.025　比为 3 ∶ 1', pine, 15)
        )
      },
      [
        [
          '从摩尔分数到分压',
          tex`用 $p_i=x_i p$ 换算。M 点两条曲线相交，故氯化氢与三氯氢硅的分压相同。反应 1 生成的硅为固体，平衡式只计气体，氯化氢取三次方。`,
        ],
        [
          '判断交点移动',
          '反应 1 的平衡常数随温度升高而增大，正反应吸热。另两条反应也吸热。三条反应正向都使气体增多，减压时正向移动，降温可以抵消这一趋势。',
        ],
        [
          '先守氢再守硅',
          '按题给初始 1 mol 三氯氢硅和 10 mol 氢气计。气相的氢原子有 21 mol。算出气体总物质的量后，扣掉氢气和氯化氢，其余每个气体分子都含一个硅原子。用初始硅量减去气相硅量即得沉积量。',
        ],
        [
          '从硅转到阳极',
          tex`生成 $1.75/28=0.0625\ \mathrm{mol}$ 硅，释放的氧离子为其两倍。阳极生成气体共 $2.24/22.4=0.10\ \mathrm{mol}$，每个二氧化碳分子比一氧化碳多一个氧原子，用两行相减求解。`,
        ],
      ],
      264
    )
  }
  function ion(x, y, positive, R = 15) {
    return (
      ball(x, y, R, positive ? 'azure' : 'iris') +
      o(x, y, R * 0.62, ivory) +
      l(x - R * 0.4, y, x + R * 0.4, y, ink, 2.3) +
      (positive ? l(x, y - R * 0.4, x, y + R * 0.4, ink, 2.3) : '')
    )
  }
  function hydrated(x, y, positive) {
    return (
      rep(6, (j) => {
        const a = (j * Math.PI) / 3
        return molecule(
          x + 34 * Math.cos(a),
          y + 34 * Math.sin(a),
          'H2O',
          0.94,
          j * 60 + (positive ? -90 : 148)
        )
      }) + ion(x, y, positive)
    )
  }
  {
    examFigure(
      'C2022-浙江（1月）-20',
      '把离子晶体溶于水的过程拆成晶格变化和水合两部分',
      (i) => {
        const lattice = (x, y) =>
          rep(3, (a) => rep(3, (b) => ion(x + (a - 1) * 28, y + (b - 1) * 28, (a + b) % 2 === 0, 13)))
        if (!i)
          return (
            txt(180, 25, '强电解质 AB 的溶解', ink, 17) +
            txt(180, 60, 'AB(s) → Aⁿ⁺(aq) ＋ Bⁿ⁻(aq)', pine, 17) +
            lattice(87, 132) +
            txt(170, 137, '＋', ink, 21) +
            rep(9, (k) =>
              molecule(231 + (k % 3) * 33 + 6 * Math.cos(k), 101 + Math.floor(k / 3) * 30, 'H2O', 1, k * 72)
            ) +
            txt(86, 203, '晶格局部', edge, 14) +
            txt(261, 203, '水分子', edge, 14) +
            txt(180, 236, '换一种盐，ΔH 和 ΔS 的正负会怎样？', edge, 15)
          )
        if (i === 1)
          return (
            txt(180, 23, '把两个能量相反的过程叠加') +
            ruler(34, 196, 300, 149, '溶解过程', '焓') +
            l(43, 153, 105, 153, ink, 3) +
            mark(76, 177, '晶体与水', edge) +
            arrow(105, 153, 105, 72, brick, 2.7) +
            l(105, 72, 226, 72, ink, 3) +
            mark(163, 60, '气态离子与水', edge) +
            mark(72, 111, '吸热', brick, 15) +
            arrow(212, 72, 212, 132, teal, 2.7) +
            l(212, 132, 301, 132, pine, 2.6) +
            arrow(226, 72, 226, 177, teal, 2.4, 8, '4 3') +
            l(226, 177, 301, 177, pine, 2.6) +
            mark(270, 104, '水合放热', pine, 15) +
            dash(105, 153, 308, 153, gray, 1.2) +
            mark(313, 137, '＋', brick, 15) +
            mark(313, 182, '−', blue, 16) +
            txt(180, 242, '两条末态线代表不同的盐，比较净焓变', edge, 14)
          )
        return (
          txt(180, 23, '水合也会影响微粒的排列方式') +
          hydrated(91, 90, true) +
          hydrated(266, 90, false) +
          txt(92, 157, '氧端朝内', pine, 15) +
          txt(267, 157, '氢端朝内', pine, 15) +
          strip(
            174,
            [
              ['离子分散', '水分子取向受限'],
              ['倾向熵增', '倾向熵减'],
            ],
            [138, 173],
            () => false,
            32
          )
        )
      },
      [
        [
          '先比较能量',
          '克服晶格中离子间的作用力需要吸热。气态离子与水分子结合又放热。如果前者较大，净焓变为正，反之为负。完全电离不能决定溶解热的正负。',
        ],
        [
          '再比较排列',
          '离子离开晶格后能分散在溶液中。与此同时，水分子在离子附近的取向受到约束。两种影响的相对大小随盐的种类变化，熵变也可能为正或负。图中仅示意取向。',
        ],
      ],
      257
    )

    examFigure(
      'C2022-浙江（1月）-29',
      '煤气化的自由能随温度变化的图线和水煤气变换时的分压',
      (i) => {
        if (!i) {
          const lines = [
            [brick, -222, -0.178, 'a'],
            [teal, -394, -0.003, 'b'],
            [blue, -566, 0.172, 'c'],
          ]
          return (
            txt(180, 23, '找出 2C(s) ＋ O₂(g) → 2CO(g) 的图线') +
            ruler(67, 190, 264, 131, 'T / K', 'ΔH − TΔS（kJ/mol）') +
            [400, 800, 1200].map((v) => tick(72 + 0.225 * (v - 400), 190, v)).join('') +
            [-300, -400, -500].map((v) => yt(67, 133 - 0.41 * (400 + v), v)).join('') +
            lines
              .map(
                ([c, h, m, tag]) =>
                  curve((v) => [72 + 0.225 * (v - 400), 133 - 0.41 * (400 + h + m * v)], 400, 1430, c, 2.4) +
                  mark(125, 133 - 0.41 * (400 + h + m * 636) + (tag === 'c' ? 20 : -9), tag, c, 16)
              )
              .join('') +
            txt(180, 242, '按原图近似示意，比较斜率', edge, 14)
          )
        }
        if (i === 1)
          return (
            txt(180, 23, '斜率为 −ΔS，先看气体计量数') +
            strip(
              45,
              [
                ['反应', '气体份数', '斜率', '线'],
                ['C 完全燃烧', '1 → 1', '近 0', 'b'],
                ['CO 燃烧', '3 → 2', '正', 'c'],
                ['C 生成 CO', '1 → 2', '负', 'a'],
              ],
              [124, 83, 65, 55],
              (a) => a === 3,
              32,
              14
            ) +
            txt(180, 210, '比较 CO 与 CO₂　可看 C ＋ CO₂ ⇌ 2CO', ink, 15) +
            txt(180, 241, '正向吸热，升温使 CO 与 CO₂ 的比值增大', pine, 14)
          )
        if (i === 2)
          return (
            txt(180, 24, '水煤气变换　CO ＋ H₂O ⇌ CO₂ ＋ H₂') +
            strip(
              53,
              [
                ['气体', 'CO', 'H₂O', 'CO₂', 'H₂'],
                ['p / MPa', '0.25', '0.25', '0.75', '0.75'],
              ],
              [86, 62, 62, 62, 56],
              (a, b) => a && b >= 3,
              35
            ) +
            txt(47, 177, 'Kₚ ＝', ink, 17) +
            fraction(164, 171, 151, '0.75 × 0.75', '0.25 × 0.25', pine, 16) +
            txt(282, 177, '＝ 9', brick, 18) +
            txt(180, 237, '反应前后气体总量不变，分压单位抵消', edge, 14)
          )
        if (i === 3)
          return (
            txt(180, 22, '变换反应　设原料水蒸气为 x mol') +
            strip(
              41,
              [
                ['量 / mol', 'CO', 'H₂O', 'CO₂', 'H₂'],
                ['起始', '1', 'x', '0', '0'],
                ['变化', '−0.9', '−0.9', '＋0.9', '＋0.9'],
                ['平衡', '0.1', 'x − 0.9', '0.9', '0.9'],
              ],
              [75, 58, 77, 60, 58],
              (a, b) => a === 3 && b === 2,
              29,
              14
            ) +
            fraction(111, 199, 155, '0.9²', '0.1 (x − 0.9)', pine, 16) +
            txt(261, 205, '＝ 9　得 x ＝ 1.8', brick, 15) +
            txt(180, 244, '起始水蒸气与 CO 的物质的量比为 1.8 ∶ 1', edge, 14)
          )
        return (
          txt(180, 23, '两条途径　初态与末态相同') +
          ruler(36, 161, 295, 107, '反应进程', '能量') +
          p('M39 122C95 122 93 65 154 65S235 146 295 146', brick, 2.4) +
          p(
            'M39 122C74 122 76 91 103 91S126 130 154 130S186 96 210 96S252 146 295 146',
            teal,
            2.5,
            'none',
            '5 3'
          ) +
          spot(154, 130, teal) +
          mark(158, 114, 'MO', pine, 15) +
          mark(233, 61, '无催化剂', brick) +
          mark(108, 149, '有 M', pine, 14) +
          txt(180, 207, 'Ⅰ　M ＋ H₂O → MO ＋ H₂', ink, 16) +
          txt(180, 238, 'Ⅱ　MO ＋ CO → M ＋ CO₂', ink, 16)
        )
      },
      [
        [
          '从气体数到斜率',
          tex`生成 CO 时气体从一份变两份，$\Delta S>0$，故直线向下。用题给反应组合得 $\ce{C + CO2 <=> 2CO}$，其焓变为 $(566-394)=+172\ \mathrm{kJ/mol}$。升温时，平衡向生成 CO 的方向移动。`,
        ],
        [
          '用同温数据求常数',
          '变换反应中的四种气体计量数均为 1。把两种生成物分压的乘积放分子，反应物放分母。以后只要温度不变，这个比值就不变。',
        ],
        [
          '由目标反推投料',
          '用 1 mol CO 作基准，目标转化率 90% 对应消耗 0.9 mol CO 和等量水蒸气。各分压都等于物质的量乘同一因子，它在分子、分母中约去，故可直接代平衡量。',
        ],
        [
          '用两峰写机理',
          '虚线两峰之间有中间状态。按水先在催化剂表面解离的条件，可让 M 先接受氧、再把氧交给 CO。两式相加消去 M、MO 恰得总反应。图线示意一种可能途径。',
        ],
      ],
      260
    )
  }
  // Fractional coordinates in the conventional cubic cell. z points away.
  const latticeSites = {
    corners: [],
    centers: [],
    edges: [],
    quarters: [],
    body: [[0.5, 0.5, 0.5]],
  }
  for (const u of [0, 0.5, 1])
    for (const v of [0, 0.5, 1])
      for (const w of [0, 0.5, 1]) {
        const s = [u, v, w],
          n = s.filter((t) => t === 0.5).length
        if (n < 3) latticeSites[['corners', 'edges', 'centers'][n]].push(s)
        if (!n) latticeSites.quarters.push(s.map((t) => 0.25 + 0.5 * t))
      }
  function cell(x, y, a, sites = [], dx = 0.43, dy = -0.32) {
    const pos = ([u, v, w]) => [x + a * (u + w * dx), y + a * (v + w * dy)]
    const rods = latticeSites.edges
      .map((s) => {
        const j = s.indexOf(0.5),
          v = s.slice(),
          w = s.slice()
        v[j] = 0
        w[j] = 1
        const hidden = Boolean(
          j === 2 ? s[0] === 0 && s[1] === 1 : s[2] === 1 && (j ? s[0] === 0 : s[1] === 1)
        )
        return hidden ? dash(...pos(v), ...pos(w), gray, 1.25) : l(...pos(v), ...pos(w), edge, 1.7)
      })
      .join('')
    const points = sites.flatMap(([where, kind, R = 8]) =>
      (typeof where === 'string' ? latticeSites[where] : where).map((s) => [s, kind, R])
    )
    return (
      rods +
      points
        .sort(([a], [b]) => b[2] - a[2])
        .map(([s, k, R]) => ball(...pos(s), R, k))
        .join('')
    )
  }
  function sealedFlask(cx, base, fill, kind = 'slate') {
    const bulb = `M-16 -99 H16 V-74 H24 V-69 H31 V-62 H38 V-51 H43 V-28 H38 V-17 H31 V-10 H22 V-5 H13 V-2 H-13 V-5 H-22 V-10 H-31 V-17 H-38 V-28 H-43 V-51 H-38 V-62 H-31 V-69 H-24 V-74 H-16Z`
    return g(
      cx,
      base,
      crisp(
        p(bulb, ink, 2.3, fill) +
          p('M-11 -93V-72H-16V-67H-24V-60H-31V-47', white, 4) +
          p('M34 -41V-23H27V-17H18', edge, 1.8) +
          flat(-13, -112, 26, 19, islandInk.pal(kind)[3]) +
          flat(-21, -101, 42, 8, '#d2ebea') +
          r(-29, -41, 4, 5, white)
      )
    )
  }
  {
    examFigure(
      'C2022-辽宁-18',
      '合成氨的反应热、熵变、速率实验与含氨配体的储氢晶体',
      (i) => {
        const data = [
          ['实验', '氮气', '氢气', '氨', '速率'],
          ['1', 'm', 'n', 'p', 'q'],
          ['2', '2m', 'n', 'p', '2q'],
          ['3', 'm', 'n', '0.1p', '10q'],
          ['4', 'm', '2n', 'p', '2.828q'],
        ]
        if (!i)
          return (
            txt(180, 23, 'N₂(g) ＋ 3H₂(g) ⇌ 2NH₃(g)', ink, 17) +
            txt(180, 55, 'ΔH ＝ −92.4 kJ/mol', blue, 16) +
            txt(180, 84, 'ΔS ＝ −200 J/(mol·K)', brick, 16) +
            strip(105, data, [62, 62, 62, 65, 81], () => false, 28, 14) +
            txt(180, 270, '表中为同温下的浓度和合成速率', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '用相同的能量单位比较两项') +
            txt(180, 58, 'ΔS ＝ −0.200 kJ/(mol·K)', pine, 16) +
            txt(180, 95, '298 K 时　ΔG ＝ ΔH − TΔS', ink, 16) +
            flat(46, 118, 263, 20, mint) +
            txt(180, 154, '放热项　−92.4 kJ/mol', edge, 14) +
            flat(139, 173, 170, 20, peach) +
            txt(221, 211, '熵项　＋59.6 kJ/mol', edge, 14) +
            dim(46, 198, 139, 198, blue) +
            txt(180, 252, '净值 −32.8 kJ/mol，常温下能自发进行', pine, 15)
          )
        if (i === 2)
          return (
            txt(180, 23, '升温时要分别看速率与平衡') +
            strip(
              47,
              [
                ['比较量', '升温时', '判断依据'],
                ['反应速率', '一般增大', '有效碰撞增多'],
                ['平衡产率', '减小', '正反应放热'],
              ],
              [97, 91, 141],
              (a, b) => a === 2 && b === 1,
              35,
              14
            ) +
            txt(180, 184, '工业上还要兼顾铁触媒的活性', edge, 15) +
            plate(180, 220, '400 ～ 500 °C', 'ochre', 164, 37) +
            txt(180, 267, '复合催化剂可提高同温下的速率，不改变 K', pine, 14)
          )
        if (i === 3)
          return (
            txt(180, 24, '只比较氨浓度不同的两组') +
            strip(
              48,
              [data[0], data[1], data[3]],
              [62, 62, 62, 65, 81],
              (a, b) => a === 2 && b >= 3,
              33,
              15
            ) +
            txt(180, 186, '10 ＝ (0.1)ʸ　故 y ＝ −1', pine, 18) +
            txt(180, 223, '及时分离氨，减小 c(NH₃)', ink, 15) +
            txt(180, 255, '既有利于正向移动，也有利于提高合成速率', edge, 14)
          )
        return (
          txt(180, 23, '每球代表一个配离子或一个硼氢根') +
          cell(
            22,
            86,
            111,
            [
              ['corners', 'azure', 8],
              ['centers', 'azure', 8],
              ['quarters', 'clay', 6],
            ],
            0.54,
            -0.2
          ) +
          ball(211, 65, 8, 'azure') +
          txt(284, 70, '[M(NH₃)₆]²⁺', blue, 15) +
          txt(268, 97, '8 × ⅛ ＋ 6 × ½', ink, 15) +
          txt(269, 120, '＝ 4 个', blue, 15) +
          ball(211, 156, 7, 'clay') +
          txt(270, 161, 'BH₄⁻', brick, 16) +
          txt(269, 193, '体内 8 个', brick, 15) +
          txt(180, 242, 'M 的相对原子质量 188 − 6 × 17 − 2 × 15', edge, 14) +
          txt(180, 269, '＝ 56，M 为 Fe，Fe²⁺ 的价电子排布为 3d⁶', pine, 14)
        )
      },
      [
        [
          '统一能量单位',
          tex`先把 J 换成 kJ。熵变为负，故 $-T\Delta S$ 为正。用题给热力学数据按常温条件估算，放热项的绝对值较大。自发性不能说明反应足够快。`,
        ],
        [
          '区分速率与产率',
          '升温可加快反应，但不利于这个放热反应的平衡产率。比较同温、同种金属的数据可见，加入 LiH 后合成速率提高。仅凭所给温度区间，不能断言温度越高催化剂活性就一定越高。',
        ],
        [
          '控制氮、氢浓度',
          tex`实验 1 和 3 的氮气、氢气浓度相同。速率式中只剩氨浓度的影响。浓度变为十分之一，速率变为十倍，故氨的指数为 $-1$。这个结论针对题给速率式的适用范围。`,
        ],
        [
          '按位置算晶胞组成',
          tex`顶点和面心合计 4 个配离子，晶胞内部有 8 个硼氢根。最简式为 $\ce{[M(NH3)6](BH4)2}$。氨是中性配体，故金属离子带两个单位正电荷。`,
        ],
      ],
      288
    )

    examFigure(
      'C2023-北京-4',
      '比较密闭烧瓶受热前后的混合气体以及几种反应加快的现象',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '四个观察记录　先分清测的是什么') +
            strip(
              45,
              [
                ['体系', '条件', '直接观察'],
                ['H₂O₂ 溶液', '加 MnO₂', '分解加快'],
                ['NO₂ 与 N₂O₄', '密闭受热', '颜色加深'],
                ['铁与浓硝酸', '静置后加热', '有大量气体'],
                ['锌与稀硫酸', '加 CuSO₄', '产气加快'],
              ],
              [110, 106, 115],
              () => false,
              33,
              14
            ) +
            txt(180, 243, '哪些证据能说明平衡组成发生了变化？', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '密闭烧瓶中的气体') +
            sealedFlask(85, 158, '#fdd5ac') +
            sealedFlask(270, 158, '#da8e63') +
            arrow(141, 114, 213, 114, brick, 2.6) +
            mark(177, 99, '加热', brick, 15) +
            txt(85, 184, '浅红棕色', edge, 14) +
            txt(270, 184, '深红棕色', edge, 14) +
            txt(180, 221, 'N₂O₄(g) ⇌ 2NO₂(g)　正向吸热', ink, 16) +
            txt(180, 247, '无色　　　　　红棕色　　　　', pine, 15)
          )
        return (
          txt(180, 22, '把其余现象与原因一一对应') +
          [
            ['MnO₂', '催化分解', 'jade'],
            ['铁与浓硝酸', '加热破坏钝化膜', 'ochre'],
            ['锌与 CuSO₄', '析出的铜与锌构成原电池', 'azure'],
          ]
            .map(([a, b, k], j) => {
              const y = 65 + 58 * j
              return (
                plate(76, y, a, k, 118, 39, 14) +
                arrow(141, y, 169, y, edge, 1.9) +
                txt(258, y + 5, b, ink, 14)
              )
            })
            .join('') +
          txt(180, 241, '反应明显加快，本身不能证明平衡移动', pine, 14)
        )
      },
      [
        [
          '辨认平衡组成',
          '固定容积下，红棕色加深说明二氧化氮浓度增大。四氧化二氮解离吸热，所以升温使平衡向右移动。',
        ],
        [
          '排查速率因素',
          '二氧化锰起催化作用。铁在冷的浓硝酸中钝化，加热后又可发生显著反应。锌置换出的铜与锌接触，在酸中形成原电池，加快放氢。三者都不能凭反应加快来判定平衡移动。',
        ],
      ],
      265
    )

    examFigure(
      'C2023-河北-12',
      '在分步反应中追踪中间物 X，比较两个方向的活化能',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '恒温恒容　只充入 W(g)') +
            plate(77, 78, '2W', 'ochre', 76) +
            arrow(119, 78, 196, 78, edge, 2) +
            mark(159, 63, '①', edge, 16) +
            plate(246, 78, '4X', 'jade', 81) +
            txt(315, 84, '＋ Y', ink, 17) +
            arrow(233, 102, 233, 162, teal, 2.2) +
            mark(213, 138, '②', pine, 17) +
            arrow(262, 162, 262, 102, blue, 2.2) +
            mark(282, 138, '③', blue, 17) +
            plate(246, 188, '2Z', 'azure', 81) +
            txt(101, 135, 'v₂ ＝ k₂ c²(X)', pine, 16) +
            txt(101, 176, 'v₃ ＝ k₃ c(Z)', blue, 16) +
            txt(180, 245, '已知③的活化能大于②的活化能', edge, 15)
          )
        if (i === 1)
          return (
            txt(180, 22, '0 ～ 2 min　W 的浓度单位为 mol/L') +
            strip(
              41,
              [
                ['时刻 / min', '0', '1', '2'],
                ['c(W)', '0.160', '0.113', '0.080'],
              ],
              [95, 78, 78, 78],
              (a, b) => a && b % 2,
              33
            ) +
            txt(180, 139, '消耗 W 的平均速率为 0.040 mol/(L·min)', edge, 14) +
            plate(82, 185, '①生成 X', 'jade', 106, 39, 15) +
            arrow(141, 185, 201, 185, teal, 2) +
            plate(271, 185, '②消耗 X', 'clay', 121, 39, 15) +
            txt(180, 244, '0.080 是①生成 X 的速率，不能当作净速率', pine, 14)
          )
        if (i === 2)
          return (
            txt(180, 23, '平衡时比较②和③的速率') +
            plate(84, 76, 'k₂ c²(X)', 'jade', 114, 40, 17) +
            txt(181, 83, '＝', ink, 19) +
            plate(273, 76, 'k₃ c(Z)', 'azure', 114, 40, 17) +
            txt(180, 139, '按题设数值取 k₂ ＝ k₃', edge, 15) +
            txt(180, 182, 'c(Z) 的数值等于 c²(X) 的数值', pine, 16) +
            txt(180, 231, '不能直接去掉平方，断言两浓度相同', edge, 14)
          )
        return (
          ruler(42, 203, 283, 158, '反应进程', '能量') +
          p('M48 108H85C134 108 117 54 173 54S211 174 275 174H306', pine, 2.7) +
          dash(79, 54, 263, 54, gray, 1.15) +
          dim(83, 54, 83, 108, teal) +
          dim(264, 54, 264, 174, blue) +
          mark(64, 86, '②', pine, 17) +
          mark(287, 116, '③', blue, 17) +
          mark(76, 132, '4X', pine, 16) +
          mark(288, 196, '2Z', blue, 16) +
          mark(162, 166, '②放热', brick, 15) +
          txt(180, 248, '升温有利于逆向的③，平衡时 Z 减少', pine, 15)
        )
      },
      [
        [
          '分清生成与净增',
          '反应①中每消耗 2 份 W 生成 4 份 X。X 又参加后续可逆反应，所以只用 W 的消耗量算不出 X 的净增量。Y 只由①生成，①按题图为单向反应。',
        ],
        [
          '保留浓度指数',
          '先令两个速率式相等。因两个反应的级数不同，速率常数的单位也不同。即便按给定单位把速率常数取相同数值，也不能推出两种浓度相等。',
        ],
        [
          '从峰顶往两边量',
          '两方向经过同一能垒。③的活化能更大，说明 Z 一侧能量更低。②放热，升温使平衡向吸热方向移动，Z 的浓度减小。图中纵向长度只示意大小关系。',
        ],
      ],
      266
    )
  }
  {
    examFigure(
      'C2024-北京-10',
      'Deacon 法中的两条含铜物质转化路线和总反应热',
      (i) => {
        if (i < 2)
          return (
            txt(180, 23, i ? '先看每一段中哪些元素进出' : '每条路线都经过 Cu₂OCl₂') +
            plate(75, 66, 'CuCl', 'azure', 96, 35) +
            plate(282, 66, 'Cu(OH)Cl', 'jade', 115, 35, 15) +
            plate(75, 193, 'CuCl₂', 'azure', 96, 35) +
            plate(282, 193, 'CuO', 'jade', 115, 35) +
            plate(179, 129, 'Cu₂OCl₂', 'ochre', 102, 39, 15) +
            arrow(54, 172, 54, 86, blue, 2.1) +
            mark(54, 133, i ? '− Cl₂' : '− X', blue, 15) +
            arrow(104, 86, 143, 111, blue, 2.1) +
            mark(148, 70, i ? '＋O₂' : '＋Z', blue, 15) +
            arrow(143, 148, 104, 174, blue, 2.1) +
            arrow(303, 172, 303, 86, pine, 2.1) +
            mark(303, 133, i ? '＋ HCl' : '＋ Y', pine, 15) +
            arrow(252, 86, 215, 111, pine, 2.1) +
            mark(199, 70, i ? '−H₂O' : '−W', pine, 15) +
            arrow(215, 148, 252, 174, pine, 2.1) +
            txt(180, 242, i ? '铜在左侧经历 ＋2 → ＋1 → ＋2' : '沿箭头读，＋表示加入，− 表示放出', edge, 15)
          )
        return (
          txt(180, 23, '沿两条路线走一圈，消掉再生的物质') +
          strip(
            44,
            [
              ['每生成 1 mol Cl₂', '消耗量', '再生量'],
              ['CuCl₂', '2 mol', '2 mol'],
              ['CuO', '2 mol', '2 mol'],
            ],
            [151, 88, 87],
            (a) => a === 2,
            32,
            14
          ) +
          txt(180, 176, '总反应　4HCl ＋ O₂ ⇌ 2Cl₂ ＋ 2H₂O', ink, 16) +
          txt(180, 207, 'ΔH ＝ −114.4 kJ/mol', brick, 16) +
          txt(180, 243, '催化剂可循环使用，升温使平衡常数减小', pine, 14)
        )
      },
      [
        [
          '按元素守恒补物质',
          '氧化铜与氯化氢反应生成碱式氯化铜，后者脱水。左侧氯化铜放出氯气生成氯化亚铜，氯化亚铜又被氧气氧化。线路仅标净转化的方向，未配系数。',
        ],
        [
          '区分周转量与投料量',
          tex`以生成 1 mol 氯气计，两个支路各生成 1 mol 中间物。由 $\ce{2Cu2OCl2 -> 2CuO + 2CuCl2}$ 可见，两种含铜物质均得到补充。循环中有 2 mol 氧化铜参与转化，初始投料却无需达到 2 mol。总反应放热。`,
        ],
      ],
      263
    )

    examFigure(
      'C2024-山东-15',
      '恒压逆水煤气变换，比较两条摩尔分数曲线的平台与速率',
      (i) => {
        if (!i) {
          const x = (u) => 62 + 58 * (u + 3),
            y = (a) => 192 - 214 * a
          return (
            txt(180, 23, 'CO₂(g) ＋ H₂(g) ⇌ CO(g) ＋ H₂O(g)', ink, 15) +
            ruler(62, 192, 274, 132, 't / s', '反应物摩尔分数') +
            [0.2, 0.5].map((v) => yt(62, y(v), v.toFixed(1))).join('') +
            [-3, -2, -1, 0, 1]
              .map((u) => tick(x(u), 192, u === 1 ? '10' : u === 0 ? '1' : '10' + sup(u)))
              .join('') +
            rep(2, (j) => {
              const c = j ? blue : teal,
                u0 = j ? -0.45 : -1.5
              return (
                curve(
                  (u) => [x(u), y(0.5 - (j ? 0.3 : 0.32) / (1 + Math.exp(-7.6 * (u - u0))))],
                  -3,
                  1,
                  c,
                  2.4
                ) + mark(x(u0) + 15, 112, j ? 'T₂' : 'T₁', c, 16)
              )
            }) +
            txt(180, 249, '等量投料　正向吸热　时间轴按对数分度', edge, 14)
          )
        }
        if (i === 1)
          return (
            txt(180, 23, '先看终点，再看早晚') +
            strip(
              45,
              [
                ['温度', '反应物平台', '达到平台', '转化率'],
                ['T₁', '低', '早', '大'],
                ['T₂', '高', '晚', '小'],
              ],
              [62, 107, 86, 76],
              (a, b) => a === 1 && b === 1,
              33,
              14
            ) +
            txt(180, 178, '吸热反应升温有利于正向移动', pine, 15) +
            txt(180, 213, 'T₁ ＞ T₂　　k₁ ＞ k₂　　K₁ ＞ K₂', ink, 16) +
            txt(180, 248, '调投料比也不能使四个平衡摩尔分数都相同', edge, 14)
          )
        if (i === 2)
          return (
            txt(180, 23, '同压、等量起始，设反应物摩尔分数为 x') +
            txt(180, 65, 'c ＝ c(H₂) ＝ c(CO₂) ＝ xp / (RT)', ink, 16) +
            txt(180, 104, 'v ＝ k √c(H₂) × c(CO₂) ＝ k c √c', pine, 15) +
            strip(
              129,
              [
                ['T₁ 相对 T₂', 'x', 'T', 'x / T'],
                ['到达平衡时', '较小', '较大', '较小'],
              ],
              [122, 59, 59, 88],
              (a, b) => a === 1 && b === 3,
              33,
              14
            ) +
            txt(180, 241, 'v(T₁) / v(T₂) ＜ k₁ / k₂', ink, 17)
          )
        return (
          txt(180, 23, '同温下只改变总压　v 表示反应速率') +
          txt(180, 59, '初始 x 相同，总浓度 c总 ＝ p / (RT)', edge, 15) +
          strip(
            79,
            [
              ['若总压变为 λ 倍', '浓度', '初始 v'],
              ['倍数变化', 'λ', 'λ√λ'],
            ],
            [153, 77, 99],
            (a, b) => a && b === 2,
            34,
            15
          ) +
          txt(180, 182, '初始摩尔分数变化快慢取决于 v / c总', pine, 15) +
          txt(180, 214, '倍数为 λ√λ ÷ λ ＝ √λ', ink, 17) +
          txt(180, 250, '压强改变，终点可相同，时间曲线不同', edge, 14)
        )
      },
      [
        [
          '识别高温曲线',
          '气体计量数之和不变，反应物的平衡摩尔分数越小，转化率越大。正反应吸热，故较低平台对应较高温度。两温度的平衡常数不同，若各组分摩尔分数都相等，分压商就会相同，产生矛盾。',
        ],
        [
          '比较平衡时正向速率',
          tex`题给速率式表示正向速率。达平衡时净速率为零，正向速率仍大于零。在 $T_1$ 下，反应物的摩尔分数较低且温度较高，故浓度因子更小。`,
        ],
        [
          '检查初始斜率',
          '气体总量不变，同温同压时反应过程中体积不变。摩尔分数等于浓度除以总浓度。增压时初始速率按压强的 1.5 次方增大，除以总浓度后仍会增大。比较的是实际时间下的初始变化率。',
        ],
      ],
      269
    )

    examFigure(
      'C2024-浙江（6月）-16',
      '按改变的实验条件和所见现象辨别平衡移动的证据',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '各方案实际改变了什么？') +
            strip(
              45,
              [
                ['体系', '操作', '观察'],
                ['铬酸钾溶液', '加氢溴酸', '黄变橙'],
                ['HI 分解平衡', '恒容充氩', '颜色不变'],
                ['NO₂ 与 N₂O₄', '密封后热水浴', '颜色加深'],
                ['乙酸乙酯', '加稀硫酸加热', '上层减少'],
              ],
              [113, 114, 103],
              () => false,
              34,
              14
            ) +
            txt(180, 248, '现象与结论之间还缺什么证据？', edge, 15)
          )
        if (i === 1) {
          const gas = [
            ['HI', 29, 34, 0.9, -28],
            ['HI', 76, 77, 0.95, 25],
            ['H2', 99, 33, 1.35, 10],
            ['I2', 36, 77, 0.97, 40],
          ]
          return (
            txt(180, 23, '恒温恒容　2HI(g) ⇌ H₂(g) ＋ I₂(g)') +
            chamber(21, 47, 137, 111, gas) +
            arrow(162, 103, 197, 103, pine, 2.2) +
            chamber(201, 47, 137, 111, [...gas, ['Ar', 68, 34, 1.35], ['Ar', 110, 62, 1.35]]) +
            txt(89, 186, '原平衡', edge, 15) +
            txt(268, 186, '充入氩气后', edge, 15) +
            molecule(47, 213, 'Ar', 1.4) +
            txt(195, 219, '氩气增加总压，反应气体分压不变', pine, 14) +
            txt(180, 249, '没有检验压缩容器对平衡的影响', edge, 14)
          )
        }
        return (
          txt(180, 23, '密闭刚性容器　温度升高') +
          bath(101, 195, 141, 96, 80, '#fce2cc') +
          sealedFlask(101, 182, '#d6885f') +
          rep(3, (j) => arrow(68 + j * 33, 217, 68 + j * 33, 198, brick, 1.8, 6)) +
          txt(259, 67, '红棕色加深', brick, 16) +
          arrow(259, 81, 259, 105, edge, 1.85) +
          txt(259, 130, 'NO₂ 浓度增大', pine, 16) +
          arrow(259, 146, 259, 172, edge, 1.85) +
          txt(259, 194, '向解离方向移动', pine, 15) +
          txt(180, 250, 'N₂O₄(g) ⇌ 2NO₂(g)　正向吸热', ink, 16)
        )
      },
      [
        [
          '区分充气与压缩',
          '恒温恒容充氩后，HI、氢气和碘蒸气的浓度都不变，颜色不变在意料之中。这项实验没有改变反应气体的分压，不能用来检验压缩对平衡的影响。微粒只示意种类。',
        ],
        [
          '把颜色与浓度对应',
          '固定容积下，升温使红棕色加深，说明平衡向生成二氧化氮的吸热方向移动。铬酸钾实验还引入了可被氧化的溴离子，颜色证据不唯一。酯层减少只能说明发生水解，不能证明催化剂改变了平衡。',
        ],
      ],
      271
    )
  }
  // Skeletal formulae use coordinates of the actual atoms, including the
  // implicit carbon vertices. Clip each bond at a printed atom symbol.
  function skeletal(atoms, bonds, c = ink, size = 17) {
    const lines = bonds
      .map(([u, v, k = 1, col = c]) => {
        const [x, y, a] = atoms[u],
          [s, t, b] = atoms[v],
          d = Math.hypot(s - x, t - y)
        const dx = (s - x) / d,
          dy = (t - y) / d,
          start = a ? size * 0.6 : 0,
          end = b ? size * 0.6 : 0
        return rep(k, (j) => {
          const w = (j - (k - 1) / 2) * 4.6
          return l(
            x + start * dx - w * dy,
            y + start * dy + w * dx,
            s - end * dx - w * dy,
            t - end * dy + w * dx,
            col,
            2.15
          )
        })
      })
      .join('')
    return (
      lines +
      atoms
        .map(([x, y, a, clr]) => (a ? txt(x, y + size * 0.34, a, clr || (a === 'O' ? brick : c), size) : ''))
        .join('')
    )
  }
  {
    examFigure(
      'C2024-湖北-12',
      '超高压下由氧分子形成的八原子聚集体，比较组成和存在条件',
      (i) => {
        const oct = (x, y) =>
          g(
            x,
            y,
            p('M5 -2L42 -27H110L73 -2ZM5 -2L8 34H76L73 -2M76 34L113 9L110 -27', pine, 2) +
              p('M8 34L45 9L42 -27M45 9H113', gray, 1.8, 'none', '4 3') +
              [
                [42, -27],
                [45, 9],
                [110, -27],
                [113, 9],
                [5, -2],
                [8, 34],
                [73, -2],
                [76, 34],
              ]
                .map((q) => ball(...q, 10, 'clay'))
                .join('')
          )
        if (!i)
          return (
            txt(180, 23, '超高压条件下的氧　结构示意') +
            molecule(70, 112, 'O2', 2, 25) +
            split(141, 56, 131) +
            oct(205, 106) +
            txt(70, 181, '常见的 O₂', ink, 16) +
            txt(264, 181, '高压下的 O₈', ink, 16) +
            txt(180, 221, '八个顶点各放一个氧原子，连线示意位置', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '先按同样多的氧原子比较') +
            rep(4, (j) =>
              molecule(49 + (j % 2) * 69, 79 + Math.floor(j / 2) * 61, 'O2', 1.6, (j - 1.6) * 23)
            ) +
            arrow(146, 113, 193, 113, edge, 2.4) +
            oct(208, 108) +
            dim(26, 172, 142, 172, teal) +
            dim(203, 172, 335, 172, teal) +
            txt(85, 199, '4 个 O₂', edge, 15) +
            txt(270, 199, '1 个 O₈', edge, 15) +
            txt(180, 233, '按题设模型，独立粒子减少，熵减', pine, 15)
          )
        return (
          txt(180, 23, '形成条件与常压下的稳定性') +
          strip(
            47,
            [
              ['条件', '压强', '温度'],
              ['题给形成条件', '超高压', '未指定'],
              ['待判断的条件', '常压', '低温'],
            ],
            [134, 92, 99],
            (a, b) => a > 0 && b === 1,
            33,
            15
          ) +
          txt(180, 182, '解除高压后，稳定的结构可能改变', edge, 15) +
          txt(180, 222, '仅凭低温，不能保证 O₈ 仍稳定存在', pine, 15)
        )
      },
      [
        [
          '按原子守恒计数',
          '两种单质都由氧元素组成，结构不同。按题给分子模型，4 个氧分子聚为 1 个八原子分子，独立运动方式减少，熵减。连线不能当作精确的键长或键级数据。',
        ],
        [
          '保留压强条件',
          '超高压有利于更紧密的结构。常压低温与给定的形成条件不同，缺少常压下的稳定性证据。不能把低温当成维持超高压结构的充分条件。',
        ],
      ],
      252
    )

    examFigure(
      'C2024-湖南-14',
      '甲醇羰基化和酯化并行时，两种含碳产物随投料比变化的分布',
      (i) => {
        const lines = (after) => {
          const x = (u) => 73 + 209 * u,
            y = (v) => 201 - 128 * v
          const value = (u, j) =>
            [
              1 - 0.25 * (1 - u) ** 1.62,
              1 - 0.62 * (1 - u) ** 1.65,
              0.62 * (1 - u) ** 1.65,
              0.25 * (1 - u) ** 1.62,
            ][j]
          const marks = [
            [0.2, 2, 'L'],
            [0.43, 2, 'M'],
            [0.43, 3, 'N'],
          ]
          return (
            ruler(48, 201, 275, 143, '投料比 x', '分布分数') +
            [0, 0.5, 1].map((v) => yt(48, y(v), v, edge)).join('') +
            rep(4, (j) => {
              const c = j === 1 || j === 2 ? blue : brick
              return (
                curve((u) => [x(u), y(value(u, j))], 0, 1, c, 2.25, 60, c === blue ? '5 3' : 'none') +
                txt(62, y(value(0, j)) + 5 + (j === 0 ? -7 : j === 3 ? 7 : 0), 'abcd'[j], c, 15)
              )
            }) +
            (after ? dash(x(0.43), y(value(0.43, 3)) + 3, x(0.43), 202, gray, 1.5) : '') +
            marks
              .map(
                ([u, j, s]) =>
                  spot(x(u), y(value(u, j)), after && j === 2 ? blue : ink, 3.3) +
                  mark(x(u) + 9, y(value(u, j)) - 5, s, after && j === 2 ? blue : ink, 14)
              )
              .join('') +
            txt(226, 55, '虚线 503 K', blue, 14) +
            txt(263, 174, '实线 583 K', brick, 14)
          )
        }
        if (!i)
          return (
            txt(180, 23, '恒压　乙酸与乙酸甲酯的分布示意') +
            lines(false) +
            txt(180, 247, '同温、同一投料比，两条曲线的纵坐标互补', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '先辨温度　L、M 同在虚线上') +
            lines(true) +
            txt(180, 247, '对于同一个反应，K(L) ＝ K(M)', pine, 15)
          )
        if (i === 2)
          return (
            txt(180, 23, '再辨读数　按整理版把 c、d 作为酯的分布') +
            txt(49, 76, 'δ酯 ＝', ink, 16) +
            fraction(206, 70, 207, 'n(酯)', 'n(酸) ＋ n(酯)', pine, 16) +
            txt(180, 128, '副反应　甲醇 ＋ 乙酸 ⇌ 酯 ＋ 水', edge, 15) +
            txt(49, 182, 'K₂ ＝', ink, 16) +
            fraction(206, 176, 211, 'p(酯) p(水)', 'p(甲醇) p(酸)', blue, 16) +
            txt(180, 242, '单看产物分布，缺少甲醇和水的分压信息', edge, 14)
          )
        return (
          txt(180, 23, '整理版所用的附加前提') +
          plate(180, 62, '取副反应 K₂，按放热处理', 'ochre', 261, 40, 15) +
          arrow(180, 86, 180, 112, edge, 2) +
          strip(
            119,
            [
              ['比较点', '温度', '同一反应的 K₂'],
              ['L、M', '503 K', '较大'],
              ['N', '583 K', '较小'],
            ],
            [82, 98, 147],
            (a, b) => a === 1 && b === 2,
            30,
            14
          ) +
          txt(180, 247, '原题未明确 K 对应哪条反应，结论有条件', brick, 14)
        )
      },
      [
        [
          '同温点先比较',
          '两条虚线对应同一个温度。L 和 M 的投料比虽不同，但同一反应的平衡常数只随温度变化。先把这条可靠信息提出来。',
        ],
        [
          '区分分布和常数',
          '分布分数只比较两种含碳产物。酯化的平衡式却还涉及甲醇和水。两条反应同时进行，只凭图上的相对分布难以分别判断两条反应的热效应。',
        ],
        [
          '注明推断前提',
          '若像整理版那样讨论放热的酯化反应，升温会使其平衡常数减小，才可写出 L、M 两点的常数均大于 N 点。题面未交代清楚，保留作条件分析。',
        ],
      ],
      266
    )

    examFigure(
      'C2025-上海-2',
      '回忆版第一步由环氧丙烷和二氧化碳合成碳酸丙烯酯的气相反应',
      (i) => {
        const pc = () =>
          skeletal(
            [
              [272, 101],
              [232, 128, 'O'],
              [248, 171],
              [296, 171],
              [312, 128, 'O'],
              [272, 58, 'O'],
              [325, 199],
            ],
            [
              [0, 1],
              [1, 2],
              [2, 3],
              [3, 4],
              [4, 0],
              [0, 5, 2],
              [3, 6],
            ]
          )
        if (!i)
          return (
            txt(180, 23, '回忆版　仅讨论图示气相反应 1') +
            skeletal(
              [
                [41, 109, 'O'],
                [41, 156],
                [82, 132],
                [118, 132],
              ],
              [
                [0, 1],
                [1, 2],
                [2, 0],
                [2, 3],
              ]
            ) +
            txt(161, 111, '＋ CO₂', blue, 16) +
            txt(175, 148, '⇌', pine, 26) +
            pc() +
            txt(74, 196, '环氧丙烷', edge, 14) +
            txt(266, 221, '碳酸丙烯酯', edge, 14) +
            txt(180, 256, '把各物质的状态标在式子旁再比较', pine, 14)
          )
        if (i === 1)
          return (
            txt(180, 22, '按气体分子的个数计') +
            plate(85, 73, '环氧丙烷(g)', 'azure', 132, 42, 15) +
            plate(85, 157, 'CO₂(g)', 'jade', 132, 42, 15) +
            l(155, 73, 179, 73, edge, 1.9) +
            l(155, 157, 179, 157, edge, 1.9) +
            l(179, 73, 179, 157, edge, 1.9) +
            arrow(179, 115, 205, 115, edge, 2) +
            plate(277, 115, '产物 PC(g)', 'ochre', 131, 42, 15) +
            txt(85, 205, '2 份气体', blue, 15) +
            txt(277, 205, '1 份气体', brick, 15) +
            txt(180, 248, '独立气体粒子减少，预计 ΔS ＜ 0', pine, 15)
          )
        return (
          txt(180, 23, '温度区间内近似取 ΔH、ΔS 为常数') +
          ruler(43, 195, 275, 127, 'T / K', 'ΔG') +
          l(55, 170, 285, 77, teal, 2.7) +
          dash(136, 137, 245, 137, gray, 1.4) +
          dash(245, 137, 245, 93, gray, 1.4) +
          mark(153, 83, '斜率 −ΔS ＞ 0', pine, 16) +
          mark(256, 160, '趋势示意', edge) +
          txt(180, 249, 'ΔG ＝ ΔH − TΔS，随温度升高而增大', ink, 15)
        )
      },
      [
        [
          '先认清物态',
          '反应式中的环氧丙烷、二氧化碳和碳酸丙烯酯都标为气态。按回忆版反应 1 判断，反应前后气体计量数由 2 变为 1，倾向于熵减。',
        ],
        [
          '读出斜率',
          '当焓变、熵变在讨论区间内近似不变时，自由能对温度的图线为直线。熵变为负，斜率为正。这里只判断变化方向，未标零点，不能从示意图读取反应自发的温度范围。',
        ],
      ],
      275
    )
  }
  {
    examFigure(
      'C2025-云南-5',
      '两只相同的密闭烧瓶装有同样的二氧化氮和四氧化二氮混合气体',
      (i) => {
        if (i < 2)
          return (
            txt(180, 23, i ? '分别达到平衡后，比较红棕色的深浅' : '比较两套装置　两瓶间的活塞关闭') +
            rep(2, (j) => {
              const x = 92 + j * 176,
                hot = j === 0
              return (
                bath(x, 188, 143, 101, 82, hot ? '#ffdfbb' : '#c2e5fa') +
                sealedFlask(x, 177, i ? (hot ? '#d58256' : '#ffe0bb') : '#f6bd94') +
                txt(x, 216, hot ? '热水浴' : '冷水浴', hot ? brick : blue, 16)
              )
            }) +
            p('M92 64V48H268V64', ink, 5.5) +
            p('M92 64V48H268V64', ice, 2.8) +
            flat(172, 42, 16, 13, honey) +
            l(180, 38, 180, 59, ink, 3) +
            txt(
              180,
              253,
              i ? 'N₂O₄ ⇌ 2NO₂　左瓶中 NO₂ 的比例更大' : '初态相同，图中先画入水浴前的颜色',
              edge,
              14
            )
          )
        return (
          txt(180, 23, '检查其余装置　先识别用途或风险') +
          strip(
            47,
            [
              ['原图器材或位置', '需要排查的问题'],
              ['受热试管口朝上', '冷凝水可能回流'],
              ['容量瓶内加入固体', '容量瓶用于定容'],
              ['用试管观察钠遇水', '反应剧烈，有飞溅风险'],
            ],
            [148, 181],
            (a, b) => a === 3 && b === 1,
            37,
            14
          ) +
          txt(180, 232, '实验设计还须保证操作安全、器材使用正确', pine, 14)
        )
      },
      [
        [
          '只改变温度',
          '活塞关闭，两侧气体互不交换。起始组成、气量和容积相同，温度不同。升温有利于四氧化二氮吸热解离，热水一侧的红棕色更深。',
        ],
        [
          '核对装置用途',
          '受热产生的水蒸气可能在管口冷凝并回流。容量瓶用于把溶液准确定容，不用于直接溶解固体。钠遇水剧烈反应，原图的试管方案有安全隐患。',
        ],
      ],
      274
    )

    examFigure(
      'C2025-江西-12',
      '根据乙烯水合的焓变和自由能随温度变化的表达式分析熵变',
      (i) => {
        if (!i)
          return (
            txt(180, 23, 'C₂H₄(g) ＋ H₂O(g) ⇌ C₂H₅OH(g)', ink, 16) +
            txt(180, 61, 'T 按 K 取值，ΔH 和 ΔG 的单位均为 J/mol', edge, 14) +
            txt(180, 111, 'ΔH ＝ −34585 − 26.4T', blue, 17) +
            txt(180, 157, 'ΔG ＝ −34585 ＋ 26.4T ln T ＋ 45.19T', brick, 15) +
            txt(180, 212, 'ΔG ＝ ΔH − TΔS', ink, 18) +
            txt(180, 249, '怎样只留下熵变与温度的关系？', edge, 15)
          )
        if (i === 1)
          return (
            txt(180, 23, '作差时，减号要作用于 ΔG 的每一项') +
            strip(
              46,
              [
                ['相减', '常数项', 'T 的系数', 'T ln T 的系数'],
                ['ΔH', '−34585', '−26.4', '0'],
                ['ΔG', '−34585', '45.19', '26.4'],
                ['相减后', '0', '−71.59', '−26.4'],
              ],
              [62, 72, 90, 108],
              (a) => a === 3,
              32,
              14
            ) +
            txt(180, 211, 'TΔS ＝ ΔH − ΔG', pine, 16) +
            txt(180, 245, '＝ −71.59T − 26.4T ln T', ink, 16)
          )
        return (
          txt(180, 24, 'ΔS ＝ −71.59 − 26.4 ln T', ink, 17) +
          ruler(46, 187, 276, 122, 'T / K', 'ΔS') +
          curve((u) => [53 + 251 * u, 75 + 47 * Math.log(1 + 7 * u)], 0, 1, teal, 2.7) +
          mark(202, 88, 'ln T 随 T 增大', edge, 15) +
          mark(234, 120, '前面是负号', brick, 15) +
          txt(180, 231, '斜率为负，熵变随 T 增大而减小', pine, 15) +
          txt(180, 258, '示意变化方向，未标零点', edge, 14)
        )
      },
      [
        [
          '先相减再约去 T',
          tex`由 $\Delta G=\Delta H-T\Delta S$ 得 $T\Delta S=\Delta H-\Delta G$。两式常数项相同，作差后消去。一次项系数为 $-26.4-45.19=-71.59$。`,
        ],
        [
          '抓住对数项',
          '两边除以热力学温度，常数不影响变化方向。由于自然对数随温度升高而增大，乘负系数后熵变随之减小。熵变的单位为 J/(mol·K)。',
        ],
      ],
      277
    )

    examFigure(
      'C2025-浙江（1月）-11',
      '比较常温氢氧混合、合成氨升温和两个放热反应的能量问题',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '先把四个问题分开') +
            strip(
              49,
              [
                ['题给现象或条件', '待考察的量'],
                ['氢氧混合无明显现象', '反应自发性'],
                ['合成氨，ΔH ＜ 0', '升温后的 K'],
                ['CO 与 H₂ 反应放热', '正逆活化能'],
                ['两条生成 NaCl 的途径', '另一步的焓变'],
              ],
              [186, 144],
              () => false,
              35,
              14
            ) +
            txt(180, 255, '观察快慢、平衡组成、能垒高度各有依据', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '放热反应　从两侧量到同一峰顶') +
            ruler(38, 190, 280, 128, '反应进程', '能量') +
            p('M44 112H98C120 112 127 72 166 72S214 165 257 165H296', teal, 2.5) +
            dash(63, 72, 262, 72, gray) +
            dim(77, 72, 77, 112, brick) +
            dim(256, 72, 256, 165, blue) +
            mark(105, 97, '正向', brick) +
            mark(285, 120, '逆向', blue) +
            mark(133, 156, 'ΔH ＜ 0', pine, 15) +
            txt(180, 238, '正向活化能较小，仍可能需要克服较高能垒', edge, 14)
          )
        if (i === 2)
          return (
            txt(180, 24, '合成氨　N₂ ＋ 3H₂ ⇌ 2NH₃') +
            plate(180, 67, '升温，平衡向吸热方向移动', 'ochre', 254, 39, 15) +
            arrow(180, 90, 180, 117, edge, 2) +
            txt(180, 143, '逆向移动，氨的平衡产率减小', pine, 16) +
            txt(59, 202, 'K ＝', ink, 17) +
            fraction(185, 196, 147, 'c²(NH₃)', 'c(N₂) c³(H₂)', blue, 16) +
            txt(299, 202, '减小', brick, 16) +
            txt(180, 258, '同一个反应的平衡常数只随温度改变', edge, 14)
          )
        return (
          txt(180, 24, '两条生成 NaCl(s) 的途径') +
          txt(88, 70, 'Na(s) ＋ ½Cl₂(g)', ink, 15) +
          txt(270, 70, 'Na⁺(g) ＋ Cl⁻(g)', ink, 15) +
          arrow(88, 47, 270, 47, edge, 1.9, 7, '5 3') +
          mark(180, 51, 'ΔH₃', edge, 15) +
          arrow(88, 83, 143, 143, teal, 2) +
          mark(72, 127, 'ΔH₁ ＜ 0', pine, 15) +
          arrow(270, 83, 217, 143, blue, 2) +
          mark(289, 127, 'ΔH₂ ＜ 0', blue, 15) +
          plate(180, 166, 'NaCl(s)', 'slate', 114, 40) +
          txt(180, 220, 'ΔH₃ ＝ ΔH₁ − ΔH₂', pine, 17) +
          txt(180, 253, '两负数相减，仅凭符号无法判断正负', edge, 14)
        )
      },
      [
        [
          '自发性与快慢',
          '常温下氢气和氧气混合无明显现象，只能说明反应很慢。另一个放热反应中，沿同一路径逆向需跨越更高的能垒，所以正向活化能小于逆向。',
        ],
        [
          '由热效应判定 K',
          '合成氨放热。升高温度，平衡向吸热的分解方向移动。以原来的反应方向书写平衡式，新的平衡常数较小。',
        ],
        [
          '相减需知道大小',
          '把气态离子结合为氯化钠晶体的反应倒写，与单质生成晶体的反应相加。两条已知反应都放热，并不保证相减所得的焓变仍为负。',
        ],
      ],
      276
    )
  }
  {
    examFigure(
      'C2025-贵州-17',
      '制备碳化钛的三步反应、自由能零点与固体剩余质量',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '总反应　TiO₂ ＋ 3C → TiC ＋ 2CO', ink, 16) +
            txt(180, 57, '三步反应中只有 CO 为气体', edge, 15) +
            strip(
              78,
              [
                ['步骤', '钛所在物质', 'ΔH / (kJ/mol)'],
                ['Ⅰ', '3TiO₂ → Ti₃O₅', '＋168.3'],
                ['Ⅱ', '2Ti₃O₅ → 3Ti₂O₃', '＋251.7'],
                ['Ⅲ', 'Ti₂O₃ → 2TiC', '＋734.9'],
              ],
              [59, 154, 118],
              () => false,
              33,
              14
            ) +
            txt(180, 251, '先按钛原子数配倍数，再加和焓变', edge, 15)
          )
        if (i === 1)
          return (
            txt(180, 23, '按生成 1 mol TiC 反推系数') +
            strip(
              44,
              [
                ['步骤', 'TiO₂', 'Ti₃O₅', 'Ti₂O₃', 'TiC'],
                ['Ⅲ × ½', '0', '0', '−½', '＋1'],
                ['Ⅱ × ⅙', '0', '−⅓', '＋½', '0'],
                ['Ⅰ × ⅓', '−1', '＋⅓', '0', '0'],
                ['合计', '−1', '0', '0', '＋1'],
              ],
              [76, 56, 69, 69, 60],
              (a, b) => a === 4 && (b === 2 || b === 3),
              29,
              14
            ) +
            txt(180, 219, 'ΔH ＝ 168.3/3 ＋ 251.7/6 ＋ 734.9/2', edge, 15) +
            txt(180, 253, '＝ ＋465.5 kJ/mol', pine, 17)
          )
        if (i === 2) {
          const xx = (T) => 62 + 0.284 * (T - 1000),
            yy = (T) => 88 + (T - 1258) * 0.21
          return (
            txt(180, 23, '总反应的自由能与温度') +
            r(xx(1258), 88, xx(1850) - xx(1258), 130, '#c8f2de') +
            ruler(62, 218, 266, 155, 'T / K', 'ΔG / (kJ/mol)') +
            l(62, 88, 315, 88, ink, 1.65) +
            yt(62, 88, '0') +
            tick(xx(1258), 218, '1258', brick) +
            tick(xx(1600), 218, '1600') +
            dash(xx(1258), 88, xx(1258), 218, brick, 1.3) +
            l(xx(1130), yy(1130), xx(1850), yy(1850), teal, 2.5) +
            spot(xx(1258), 88, brick) +
            mark(206, 76, 'P(1258, 0)', brick, 15) +
            mark(193, 191, 'ΔG ＜ 0', pine, 15) +
            txt(180, 269, '取零点右侧　T ＞ 1258 K', pine, 15)
          )
        }
        if (i === 3)
          return (
            txt(180, 23, '比较固体剩余量曲线的陡缓') +
            ruler(56, 190, 271, 129, 't / min', '剩余固体质量分数 / %') +
            yt(56, 76, 100) +
            yt(56, 169, 68) +
            dash(56, 169, 310, 169, gray) +
            dash(176, 60, 176, 190, brick) +
            tick(176, 190, 148, brick) +
            p('M56 76C112 76 133 76 151 93S169 139 188 149S211 162 231 163S249 169 291 169H312', teal, 2.6) +
            spot(188, 149, brick) +
            spot(231, 163, brick) +
            spot(291, 169, pine) +
            mark(207, 134, 'M', brick, 15) +
            mark(232, 147, 'N', brick, 15) +
            mark(291, 153, 'Q', pine, 15) +
            mark(115, 124, '升温', edge, 15) +
            mark(252, 93, '恒温', edge, 15) +
            txt(180, 251, '图示趋势　M 处较陡，v(M) ＞ v(N)', pine, 15)
          )
        if (i === 4)
          return (
            txt(180, 23, 'Q 点　由固体失重换算 CO 的量') +
            txt(180, 58, '起始固体　80 ＋ 5 × 12 ＝ 140 g', edge, 15) +
            shares(38, 81, 284, 36, [
              [68, mint, '剩余 68%'],
              [32, peach, '失重 32%'],
            ]) +
            txt(180, 153, 'n(CO) ＝ 140 × 0.32 / 28 ＝ 1.6 mol', ink, 15) +
            txt(180, 192, '另有原来的 8.4 mol，气体共 10 mol', edge, 15) +
            txt(180, 236, 'Kₚ ＝ (0.16p)² ＝ 0.0256p²', pine, 17) +
            txt(180, 266, 'p 为总压，单位 kPa', edge, 14)
          )
        return (
          txt(180, 23, '题设模型　熔融 NaF 参与产物转移') +
          plate(180, 65, 'TiO₂ ＋ 3C ＋ NaF(l)', 'slate', 223, 39) +
          arrow(180, 87, 180, 122, pine, 2.1) +
          mark(242, 110, '放出 CO', edge, 14) +
          plate(180, 143, 'TiC–NaF(l) 共熔体', 'jade', 202, 39) +
          arrow(180, 166, 180, 195, pine, 2.1) +
          plate(180, 218, 'TiC(s) ＋ NaF(l)', 'ochre', 188, 39) +
          txt(180, 268, '液态共熔体有利于把产物从接触区域带走', edge, 14)
        )
      },
      [
        [
          '按产物倒推倍数',
          '第Ⅲ步减半后需消耗半份三氧化二钛，所以第Ⅱ步取六分之一。再让第Ⅰ步提供三分之一份中间产物。按相同倍数加和三步焓变。',
        ],
        [
          '读出自发区间',
          '固体反应产生气体，熵变为正。反应吸热，需在足够高的温度下才有利。题图零点给出临界温度，等号处为平衡，自发区间不含等号。',
        ],
        [
          '由失重读速率',
          '前 148 min 体系升温，速率逐渐增大。恒温阶段，生成的碳化钛覆盖部分反应物表面，使有效接触面积减小。曲线越平缓，固体单位时间的失重越少。',
        ],
        [
          '计入原有气体',
          tex`原有 1 mol 二氧化钛、5 mol 碳。固体减少的质量全部进入 CO。原有的 8.4 mol 气体按题设不参与反应，也要计入总量，所以 CO 的分压为总压的 0.16 倍。三种固体共存时 $K_p=p^2(\ce{CO})$，单位为 $\mathrm{kPa^2}$。`,
        ],
        [
          '解释共熔体作用',
          tex`中间步骤可写为 $\ce{TiO2 + 3C + NaF(l) ->}$ TiC–NaF(l) $+\ \ce{2CO}$。碳化钛进入液态共熔体，便于移出反应区，减轻产物覆盖。这里涉及产物进入新相，不能简单套用减少纯固体用量的结论。`,
        ],
      ],
      286
    )

    examFigure(
      'C2026-上海-18',
      '回忆版及配套题解中的两条逆向储放氢反应，核对焓变符号',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '回忆版　反应Ⅰ与反应Ⅱ互逆') +
            plate(91, 101, 'GBL(l) ＋ 2H₂(g)', 'jade', 150, 43, 15) +
            plate(286, 101, 'BDO(l)', 'azure', 104, 43) +
            arrow(169, 90, 231, 90, blue, 2.25) +
            mark(200, 71, 'Ⅰ', blue, 16) +
            arrow(231, 113, 169, 113, teal, 2.25) +
            mark(200, 142, 'Ⅱ', teal, 16) +
            txt(180, 184, '整页图中　反应Ⅰ标注 ΔH ＞ 0', edge, 15) +
            txt(180, 226, '核查升温对反应Ⅱ的影响', ink, 16)
          )
        if (i === 1)
          return (
            txt(180, 22, '反应倒写，焓变必须变号') +
            strip(
              48,
              [
                ['资料', 'Ⅰ 吸氢', 'Ⅱ 放氢'],
                ['回忆版整页', '吸热', '放热'],
                ['配套解析', '放热', '吸热'],
              ],
              [128, 99, 101],
              (a, b) => (a === 1 && b === 1) || (a === 2 && b === 2),
              36,
              15
            ) +
            txt(180, 190, '标色的是各自明说的条件', edge, 14) +
            txt(180, 227, '两份记录不能同时成立', brick, 16)
          )
        return (
          txt(180, 23, '分别按两种前提判断升温的影响') +
          strip(
            43,
            [
              ['反应Ⅱ', '升温后平衡', '放氢量'],
              ['若按题解吸热', '正向移动', '增多'],
              ['若按题面放热', '逆向移动', '减少'],
            ],
            [133, 106, 90],
            (a) => a === 1,
            36,
            14
          ) +
          txt(180, 184, '压缩不利于生成气态 H₂', pine, 15) +
          txt(180, 218, '催化剂可加快达到平衡，不改变 K', edge, 14) +
          txt(180, 247, '按题中近似，加入已有的 GBL，平衡不移动', edge, 14)
        )
      },
      [
        [
          '核对反应方向',
          '整页图标注吸氢方向吸热，配套解析却写放氢方向吸热。互为逆反应时，计量数不变，焓变应等大反号。先把两种前提并列，不能把两者混用。',
        ],
        [
          '分别推断',
          '配套解析选择升温，前提是放氢吸热。若照回忆版的符号推导，升温的作用正好相反。按题给纯液体近似，在两液相都存在且其他条件不变时，加入 GBL 不使平衡移动。',
        ],
      ],
      267
    )

    examFigure(
      'C2026-上海-26',
      '核对亚铜离子歧化反应中单质铜的相态及热力学数据',
      (i) => {
        if (!i)
          return (
            txt(180, 22, '回忆版数据　核对物态') +
            strip(
              42,
              [
                ['式', '转化', 'ΔH 数值'],
                ['①', '2Cu⁺(aq) → Cu²⁺(aq) ＋ Cu(g)', '1212'],
                ['②', 'Cu⁺(aq) → Cu⁺(g)', '582'],
                ['③', 'Cu²⁺(g) → Cu²⁺(aq)', '−42'],
                ['④', 'Cu(g) → Cu(s)', '−337'],
              ],
              [38, 220, 75],
              () => false,
              32,
              14
            ) +
            txt(180, 231, '焓变单位 kJ/mol　目标反应生成 Cu(s)', edge, 14) +
            txt(180, 263, 'ΔS ＝ −148 J/(mol·K)　T ＝ 298 K', ink, 15)
          )
        if (i === 1)
          return (
            txt(180, 23, '检查式①的两个铜离子都在溶液中') +
            plate(180, 63, '2Cu⁺(aq)', 'azure', 129, 38) +
            arrow(180, 86, 180, 114, pine, 2) +
            mark(249, 104, '① ＋1212', pine, 15) +
            plate(180, 136, 'Cu²⁺(aq) ＋ Cu(g)', 'slate', 210, 38) +
            arrow(180, 160, 180, 189, blue, 2) +
            mark(238, 181, '④ −337', blue, 15) +
            plate(180, 211, 'Cu²⁺(aq) ＋ Cu(s)', 'jade', 210, 38) +
            txt(180, 263, 'ΔH ＝ 1212 − 337 ＝ 875 kJ/mol', ink, 16)
          )
        return (
          txt(180, 22, '仅核查回忆版数字的内部一致性') +
          txt(180, 66, 'ΔS ＝ −0.148 kJ/(mol·K)', edge, 16) +
          strip(
            89,
            [
              ['项', 'ΔH', '−TΔS'],
              ['数值（kJ/mol）', '＋875', '＋44.1'],
            ],
            [141, 94, 94],
            (a, b) => a && b === 2,
            34,
            14
          ) +
          txt(180, 198, 'ΔG ≈ ＋919.1 kJ/mol ＞ 0', brick, 17) +
          txt(180, 232, '不能据这些数值推出正向自发', pine, 15) +
          txt(180, 264, '本图不判断实际溶液中 Cu⁺ 的稳定性', edge, 14)
        )
      },
      [
        [
          '按物态消元',
          '按回忆版的录入式，①与目标反应只差铜的物态。将④相加，消去气态铜即可。若再把②或③相加，反而会引入目标式中没有的气态离子。',
        ],
        [
          '核查符号',
          '录入值中，焓变为正而熵变为负，代入自由能表达式是两正数相加。所得数值与配套结论不相容。这一步只检查演算，不把可疑数据用于推断真实体系。',
        ],
      ],
      282
    )

    examFigure(
      'C2026-北京-1',
      '锂原子在钌表面形成催化界面，合成氨的温度条件与能量路径',
      (i) => {
        if (!i)
          return (
            txt(180, 23, 'N₂(g) ＋ 3H₂(g) ⇌ 2NH₃(g)　ΔH ＜ 0', ink, 15) +
            molecule(67, 76, 'N2', 1.52, 15) +
            mark(67, 53, 'N₂', edge) +
            rep(3, (j) => molecule(123 + 29 * j, 75, 'H2', 1.22, j * 45)) +
            mark(152, 53, '3H₂', edge) +
            arrow(102, 88, 145, 132, pine, 2.2) +
            arrow(209, 132, 257, 78, teal, 2.2) +
            txt(283, 69, '2NH₃', pine, 16) +
            rep(3, (j) => rep(12, (k) => ball(39 + 24 * k + 12 * (j % 2), 156 + 18 * j, 12, 'slate'))) +
            [95, 177, 233].map((x) => ball(x, 137, 10, 'ochre')).join('') +
            ball(101, 228, 9, 'slate') +
            txt(142, 233, 'Ru', edge, 16) +
            ball(215, 228, 9, 'ochre') +
            txt(250, 233, 'Li', edge, 16)
          )
        if (i === 1)
          return (
            txt(180, 23, '同一反应比较两条路径') +
            ruler(45, 185, 272, 128, '反应进程', '能量') +
            p('M52 121H78C113 121 116 55 172 55S219 164 273 164H306', brick, 2.3) +
            p('M52 121H78C116 121 127 92 172 92S213 164 273 164H306', teal, 2.7, 'none', '5 3') +
            mark(245, 58, '未催化', brick, 15) +
            mark(157, 111, 'Li / Ru', pine, 15) +
            dim(98, 55, 98, 121, brick) +
            dim(114, 92, 114, 121, pine) +
            txt(180, 237, '催化剂降低活化能，反应焓变不变', pine, 15)
          )
        return (
          txt(180, 23, '把提高速率和提高转化率分开看') +
          strip(
            48,
            [
              ['措施', '反应速率', '氮气平衡转化率'],
              ['升温', '通常增大', '减小'],
              ['增压压缩', '通常增大', '增大'],
              ['加入催化剂', '增大', '不变'],
            ],
            [92, 95, 142],
            (a, b) => a === 1 && b === 2,
            33,
            14
          ) +
          txt(180, 214, '合成氨放热，升温不利于平衡产氨', brick, 15) +
          txt(180, 247, '新催化剂有助于在温和条件下加快速率', pine, 14)
        )
      },
      [
        [
          '看能垒而非焓变',
          '催化界面可提供活化能较低的反应途径，使反应在较温和的条件下也足够快。示意图中两条路径的起点、终点不变。锂是第ⅠA 族金属。',
        ],
        [
          '解释传统高温条件',
          '升高温度可提高速率，但合成氨放热，升温使平衡向分解方向移动。反应正向使气体计量数之和从 4 降到 2，压缩有利于产氨。把氮气转变为氨属于固氮。',
        ],
      ],
      268
    )
  }
  function stereo(x, y, u, v, front, c = ink) {
    const d = Math.hypot(u - x, v - y),
      dx = (5 * (y - v)) / d,
      dy = (5 * (u - x)) / d
    if (front) return p(`M${x} ${y}L${u + dx} ${v + dy}L${u - dx} ${v - dy}Z`, c, 1, c)
    return rep(6, (j) => {
      const f = (j + 1) / 6,
        s = x + (u - x) * f,
        t = y + (v - y) * f
      return l(s + dx * f, t + dy * f, s - dx * f, t - dy * f, c, 1.5)
    })
  }
  {
    examFigure(
      'C2026-浙江（6月）-12',
      '铜水合离子分别与氨和乙二胺反应，比较稳定常数与热力学量',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '以 [Cu(H₂O)₄]²⁺ 为共同反应物') +
            strip(
              49,
              [
                ['反应', '加入配体', '生成配离子', '常数'],
                ['①', '4NH₃', '[Cu(NH₃)₄]²⁺', 'K₁'],
                ['②', '2en', '[Cu(en)₂]²⁺', 'K₂'],
              ],
              [58, 79, 135, 57],
              () => false,
              35,
              14
            ) +
            txt(180, 189, 'en 代表 H₂N–CH₂–CH₂–NH₂', edge, 15) +
            txt(180, 222, '25 °C 时　K₂ ＞ K₁ ＞ 1', pine, 16) +
            txt(180, 255, 'ΔH − TΔS ＝ −RT ln K', ink, 16)
          )
        if (i === 1)
          return (
            txt(180, 23, '从配位原子数入手　只示意连接关系') +
            rep(2, (j) => {
              const x = 92 + j * 174
              return (
                g(
                  x,
                  115,
                  l(-51, 0, 51, 0, edge, 2) +
                    l(0, -51, 0, 51, edge, 2) +
                    (j ? p('M0 -51L-40 -60L-60 -40L-51 0M51 0L60 40L40 60L0 51', pine, 2.2) : '') +
                    [
                      [0, -51],
                      [51, 0],
                      [0, 51],
                      [-51, 0],
                    ]
                      .map(([u, v]) => mark(u, v + 5, j ? 'N' : 'NH₃', j ? pine : blue, 15))
                      .join('') +
                    o(0, 0, 22, ice, edge, 1.6) +
                    txt(0, 5, 'Cu²⁺', ink, 14) +
                    (j
                      ? [
                          [40, 60],
                          [60, 40],
                          [-40, -60],
                          [-60, -40],
                        ]
                          .map(([u, v]) => mark(u, v + 5, 'C', edge, 14))
                          .join('')
                      : '')
                ) + txt(x, 213, j ? '2 个双齿配体' : '4 个单齿配体', j ? pine : blue, 15)
              )
            }) +
            txt(180, 253, '两边都有 4 个 N 与中心铜离子配位', edge, 15)
          )
        if (i === 2)
          return (
            txt(180, 23, '同温下用第一式减去第二式') +
            strip(
              48,
              [
                ['差量', '表达式'],
                ['ΔH₁ − ΔH₂', '记为 h'],
                ['ΔS₁ − ΔS₂', '记为 s'],
              ],
              [139, 141],
              () => false,
              33,
              15
            ) +
            txt(180, 182, 'h − Ts ＝ −RT (ln K₁ − ln K₂)', ink, 16) +
            txt(180, 221, '＝ RT ln(K₂ / K₁) ＞ 0', pine, 17) +
            txt(180, 255, 'K₂ 大于 K₁，比值大于 1', edge, 14)
          )
        return (
          txt(180, 23, '若 h ＜ 0，同时要满足 h − Ts ＞ 0') +
          arrow(38, 105, 325, 105, ink, 1.75) +
          tick(268, 105, '0') +
          tick(184, 105, 'h', blue) +
          tick(88, 105, 'Ts', brick) +
          dim(88, 74, 184, 74, teal) +
          mark(136, 60, 'h − Ts', teal, 15) +
          txt(180, 172, 'Ts ＜ h ＜ 0', ink, 18) +
          txt(180, 213, 'T 为热力学温度，必为正', edge, 15) +
          txt(180, 253, '所以 s ＝ ΔS₁ − ΔS₂ ＜ 0', pine, 17)
        )
      },
      [
        [
          '先数配位键',
          '氨提供一个氮原子，乙二胺以两端的氮原子配位。每个含两个乙二胺配体的配离子有四条铜氮配位键。示意图中乙二胺省略氢原子。',
        ],
        [
          '让两个常数相除',
          tex`将反应②倒写后与①相加。负号使对数相减的顺序反转，右边变为 $RT\ln(K_2/K_1)$，大于零。`,
        ],
        [
          '把符号画到数轴上',
          '如果焓变之差已经为负，减掉另一个量后要变为正，则被减去的量必须更小。由于 T 为正，熵变之差也为负。数轴只示意先后次序。',
        ],
      ],
      275
    )

    examFigure(
      'C2026-浙江（6月）-14',
      '同一密闭装置中有高温与低温两区，观察气相迁移提纯铜的原理',
      (i) => {
        if (i < 2)
          return (
            txt(180, 24, '2Cu(s) ＋ 2HCl(g) ⇌ 2CuCl(g) ＋ H₂(g)', ink, 15) +
            txt(180, 56, '正向吸热　杂质不参与反应', edge, 15) +
            panel(20, 81, 320, 122, 'slate') +
            r(26, 87, 154, 110, '#ffe2c8') +
            r(180, 87, 154, 110, '#d4ecf7') +
            txt(94, 112, '高温区', brick, 15) +
            txt(269, 112, '低温区', blue, 15) +
            (i
              ? arrow(85, 151, 273, 151, pine, 2.6) +
                mark(179, 140, 'CuCl(g)、H₂', pine, 14) +
                rep(6, (k) =>
                  ball(50 + 19 * k, 178, k % 3 === 1 ? 9 : 10, k === 1 || k === 3 ? 'slate' : 'clay')
                ) +
                rep(4, (k) => flat(234 + 5 * k, 183 - 5 * k, 64, 9, '#df9365')) +
                txt(95, 232, '粗铜逐渐减少', brick, 15) +
                txt(270, 232, '纯铜逐渐析出', blue, 15)
              : txt(180, 149, 'HCl 气体', ink, 15) +
                txt(95, 185, '放哪种铜？', edge, 14) +
                txt(270, 185, '放哪种铜？', edge, 14) +
                txt(180, 239, '同一反应在两区的有利方向是否相同？', edge, 14))
          )
        return (
          txt(180, 22, '分区看净反应方向') +
          strip(
            45,
            [
              ['区域', '有利方向', '净生成物'],
              ['高温', '吸热正向', 'CuCl(g)、H₂'],
              ['低温', '放热逆向', 'Cu(s)、HCl'],
            ],
            [75, 117, 138],
            (a, b) => a === 2 && b === 2,
            35,
            14
          ) +
          arrow(81, 192, 276, 192, pine, 2.4) +
          mark(176, 181, '铜由高温区转移至低温区', pine, 14) +
          arrow(276, 225, 81, 225, blue, 2.4) +
          mark(175, 229, 'HCl 可循环', blue, 14) +
          txt(180, 267, '仍有物质净转移，整体未达到平衡', edge, 15)
        )
      },
      [
        [
          '判断铜的去向',
          '高温有利于吸热的正反应。粗铜中的铜在高温区转化为气态氯化亚铜，杂质留下。气体进入低温区，逆反应更有利，铜重新析出。',
        ],
        [
          '追踪循环',
          '低温区析出铜的同时再生氯化氢。维持温差时，局部反应和物质迁移持续发生。铜片可作为晶种，有利于铜在表面沉积长大。',
        ],
      ],
      286
    )

    examFigure(
      'C2026-贵州-10',
      '氨甲环酸的顺反异构及平衡常数对数随温度倒数变化的图线',
      (i) => {
        const graph = (after) => {
          const x = (v) => 78 + 747 * (v - 1.95),
            y = (v) => 201 - 285 * (v - 0.9)
          return (
            ruler(62, 201, 264, 137, '10³ K / T', 'ln K') +
            [1.95, 2.05, 2.15].map((v) => tick(x(v), 201, v)).join('') +
            [0.9, 1.1, 1.3].map((v) => yt(62, y(v), v.toFixed(1))).join('') +
            l(x(1.95), y(1.29), x(2.2), y(0.94), teal, 2.5) +
            (after
              ? arrow(x(2.2), 76, x(1.98), 76, brick, 2.3) +
                mark(216, 67, '升温', brick, 15) +
                arrow(x(2.163), y(0.99), x(2.03), y(1.176), brick, 2.5) +
                mark(224, 127, 'ln K 增大', pine, 15)
              : '')
          )
        }
        if (!i)
          return (
            txt(180, 22, '顺式 ⇌ 反式　只经过一个过渡态') +
            graph(false) +
            txt(180, 258, '按题图拟合直线示意，横轴与温度成反比', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '升温时从右向左读图') +
            graph(true) +
            txt(180, 258, 'ln K 增大，所以 K 也增大', pine, 16)
          )
        if (i === 2)
          return (
            txt(180, 23, '异构化　同一位置的取代基换到另一侧') +
            rep(2, (j) =>
              g(
                94 + j * 172,
                121,
                p('M-32 -19 L0 -37L32 -19L32 19L0 37L-32 19Z', ink, 2.1) +
                  stereo(-32, -19, -67, -40, true, blue) +
                  stereo(32, 19, 67, 40, !j, teal) +
                  txt(-46, -59, '–CH₂NH₂', blue, 15) +
                  txt(44, 66, '–COOH', pine, 15) +
                  txt(0, 5, j ? '反式' : '顺式', ink, 15)
              )
            ) +
            txt(180, 128, '⇌', edge, 25) +
            txt(180, 228, '平衡时　k正 c(顺) ＝ k逆 c(反)', ink, 16) +
            txt(180, 260, '温度不变，加入顺式不改变 K', edge, 14)
          )
        return (
          txt(180, 23, '单步异构化　K ＝ k正 / k逆') +
          txt(65, 97, 'K高', ink, 16) +
          l(29, 104, 101, 104, ink, 1.7) +
          txt(65, 125, 'K低', ink, 16) +
          txt(124, 110, '＝', ink, 18) +
          fraction(215, 104, 137, 'k正高 / k正低', 'k逆高 / k逆低', pine, 15) +
          txt(317, 110, '＞ 1', brick, 16) +
          txt(180, 172, '分子是正向速率常数增大的倍数', pine, 15) +
          txt(180, 203, '分母是逆向速率常数增大的倍数', blue, 15) +
          txt(180, 253, '分子较大，正向增幅更大', ink, 16)
        )
      },
      [
        [
          '读倒数坐标',
          '热力学温度升高，温度的倒数减小，要向左读。纵坐标随之增大。自然对数是增函数，故平衡常数增大，升温更有利于生成反式。',
        ],
        [
          '联系平衡与速率',
          '实楔形表示朝向观察者，虚楔形表示背向观察者。题目给出单一过渡态，按单步可逆异构化分别写正、逆反应速率，平衡时两者相等。',
        ],
        [
          '比较增大倍数',
          tex`由平衡时的速率关系得 $K=c(\text{反式})/c(\text{顺式})=k_{\text{正}}/k_{\text{逆}}$。比较同一组成下刚升温的瞬间，浓度尚未来得及改变。正向速率常数增加的倍数更大，故正反应速率增幅更大。`,
        ],
      ],
      280
    )
  }
  // Ideal solution model for the classroom plots. Charge balance is
  // evaluated in mol/L unless the common volume cancels.
  function acidFractions(pH, pKas) {
    const rel = [1]
    for (const k of pKas) rel.push(rel[rel.length - 1] * 10 ** (pH - k))
    const total = rel.reduce((a, b) => a + b, 0)
    return rel.map((z) => z / total)
  }
  function chargeRoot(balance) {
    let a = -2,
      b = 16
    for (let j = 0; j < 54; j++) {
      const m = (a + b) / 2,
        h = 10 ** -m
      if (balance(h, m) > 0) a = m
      else b = m
    }
    return (a + b) / 2
  }
  function acidCurve(Ka, cAcid, vAcid, cBase, Kw = 1e-14) {
    const n = cAcid * vAcid
    return (v) => chargeRoot((h) => (vAcid + v) * (h - Kw / h) + v * cBase - (n * Ka) / (Ka + h))
  }
  function volumetric(cx, base, full = false, fill = '#b1e6f3') {
    return g(
      cx,
      base,
      crisp(
        p(
          'M-11 -132H-8V-64H-12V-59H-18V-53H-24V-46H-32V-35H-36V-14H-31V-6H-24V-2H24V-6H31V-14H36V-35H32V-46H24V-53H18V-59H12V-64H8V-132H11',
          ink,
          2.3,
          ivory
        ) +
          p('M-33 -32H33V-14H28V-8H22V-5H-22V-8H-28V-14H-33Z', fill, 1, fill) +
          (full
            ? p(
                'M-33 -33V-35H-29V-44H-22V-50H-16V-56H-10V-61H-6V-95Q0 -91 6 -95V-61H10V-56H16V-50H22V-44H29V-35H33V-33Z',
                fill,
                1,
                fill
              )
            : '') +
          l(-12, -94, 12, -94, brick, 2) +
          l(-5, -126, -5, -68, ice, 2) +
          l(-27, -39, -27, -24, white, 3) +
          r(29, -31, 2, 11, sea) +
          r(-30, -21, 4, 5, white) +
          flat(-12, -135, 24, 5, ice)
      )
    )
  }
  function titrationStation(x, base, fill = '#d9f0ec') {
    return g(
      x,
      base,
      crisp(
        flat(-74, -186, 8, 179, '#a1bcc1') +
          flat(-78, -6, 147, 7, '#829da7') +
          flat(-66, -136, 76, 8, '#a2b9be') +
          flat(-71, -145, 13, 21, '#627e86') +
          r(-7, -201, 14, 104, ivory) +
          p('M-7 -201V-96H7V-201', ink, 2) +
          r(-5, -178, 10, 79, '#a2ddef') +
          rep(11, (j) => r(-6, j * 7 - 188, j % 5 ? 5 : 9, 1, ink)) +
          flat(-14, -109, 28, 7, honey) +
          flat(-18, -113, 7, 15, peach) +
          flat(-2.5, -96, 5, 14, ice) +
          r(-2, -76, 4, 6, blue) +
          p('M-12 -65H-9V-46L-34 -14V-10H34V-14L9 -46V-65H12', ink, 2, ivory) +
          p('M-18 -29H18L30 -13H-30Z', fill, 1.25, fill) +
          l(-12, -65, 12, -65, edge, 2) +
          l(-6, -62, -6, -47, ice, 2) +
          l(-10, -40, -23, -21, white, 3)
      )
    )
  }
  {
    examFigure(
      'C2022-广东-17',
      '醋酸与醋酸钠溶液的稀释数据和滴定实验设计',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '25 °C　HAc 和 NaAc 的浓度均约 0.1 mol/L', ink, 14) +
            txt(180, 56, '各组分体积单位 mL', edge, 14) +
            strip(
              73,
              [
                ['实验', 'HAc', 'NaAc', '水', 'pH'],
                ['Ⅰ', '40.00', '0', '0', '2.86'],
                ['Ⅱ', '4.00', '0', '36.00', '3.36'],
                ['Ⅶ', '4.00', 'a', 'b', '4.53'],
                ['Ⅷ', '4.00', '4.00', '32.00', '4.65'],
              ],
              [58, 67, 68, 72, 62],
              () => false,
              29,
              14
            ) +
            txt(180, 248, '第Ⅶ组　盐与酸的投料量之比为 3 ∶ 4', edge, 15)
          )
        if (i === 1)
          return (
            txt(180, 23, '配制 250 mL 约 0.1 mol/L 醋酸溶液') +
            volumetric(83, 210) +
            l(78, 40, 89, 110, pine, 4) +
            l(78, 40, 89, 110, ice, 1.6) +
            mark(45, 59, '玻璃棒', edge, 14) +
            mark(130, 122, '刻度线', brick, 14) +
            l(95, 116, 106, 116, brick, 1.4) +
            txt(251, 68, '先算原液体积', pine, 16) +
            fraction(255, 110, 133, '0.1 × 250', '5', blue, 16) +
            txt(251, 161, '＝ 5.0 mL', ink, 17) +
            txt(251, 201, '转移时沿棒引流', edge, 14) +
            txt(180, 252, '第Ⅶ组　a ＝ 3.00　b ＝ 40.00 − 4.00 − a ＝ 33.00', pine, 13)
          )
        if (i === 2)
          return (
            txt(180, 23, '比较Ⅰ、Ⅱ　醋酸稀释到原浓度的十分之一') +
            txt(180, 58, 'pH 的变化', edge, 15) +
            arrow(51, 155, 312, 155, ink, 1.75) +
            txt(319, 150, 'pH', edge, 14) +
            [2.86, 3.36, 3.86].map((v, k) => tick(64 + 105 * k, 155, v)).join('') +
            arrow(64, 94, 169, 94, pine, 2.6) +
            mark(117, 83, '实测 ＋0.50', pine, 14) +
            arrow(64, 131, 274, 131, blue, 2.2, 8, '5 3') +
            mark(232, 120, '若只稀释 ＋1', blue, 14) +
            txt(180, 209, '实测 pH 小于 3.86，多出一部分 H⁺', ink, 15) +
            txt(180, 250, 'HAc ⇌ H⁺ ＋ Ac⁻　电离平衡向右移动', pine, 15)
          )
        if (i === 3) {
          const ph = acidCurve(1.75e-5, 0.1104, 20, 0.1)
          const x = (v) => 48 + 8.8 * v,
            y = (a) => 190 - 11 * a
          return (
            txt(180, 22, '20.00 mL 醋酸　用 0.1000 mol/L NaOH 滴定', ink, 14) +
            ruler(48, 190, 279, 133, '', 'pH') +
            [4.76, 7].map((v) => yt(48, y(v), v)).join('') +
            [11.04, 22.08].map((v) => tick(x(v), 190, v)).join('') +
            [11.04, 22.08]
              .map((v) => dash(48, y(ph(v)), x(v), y(ph(v)), gray) + dash(x(v), y(ph(v)), x(v), 190, gray))
              .join('') +
            curve((v) => [x(v), y(ph(v))], 0, 30, teal, 2.5, 350) +
            spot(x(11.04), y(ph(11.04)), teal) +
            spot(x(22.08), y(ph(22.08)), brick) +
            mark(156, 74, '等量点呈碱性', brick, 14) +
            txt(278, 232, 'V(NaOH) / mL', edge, 14) +
            txt(180, 265, '酸浓度 ＝ 0.1000 × 22.08 / 20.00 ＝ 0.1104 mol/L', pine, 13)
          )
        }
        return (
          txt(180, 23, '两种浓度都未知时，用同一份原酸定量') +
          plate(100, 65, '20.00 mL 醋酸', 'azure', 158, 38, 15) +
          arrow(100, 88, 100, 130, pine, 2) +
          mark(98, 112, '滴至终点', pine, 14) +
          plate(100, 151, '等量醋酸钠', 'jade', 143, 38, 15) +
          txt(183, 156, '＋', ink, 16) +
          plate(268, 151, '再加原酸 20 mL', 'azure', 144, 38, 14) +
          txt(180, 206, '混合后　c(Ac⁻) ≈ c(HAc)', ink, 16) +
          txt(180, 248, '测得 pH ＝ 4.76，故 Kₐ ≈ 1.74 × 10⁻⁵', pine, 15)
        )
      },
      [
        [
          '守住溶质量和总体积',
          '稀释前后醋酸的物质的量不变，体积用同一单位。图示玻璃棒下端靠容量瓶内壁。第Ⅶ组按题设标称浓度计算，盐液与酸液体积比为 3∶4，再用水补到 40.00 mL。',
        ],
        [
          '建立不移动的参照',
          '若只是体积变为十倍，氢离子浓度应降至十分之一，pH 上升 1。实测只上升 0.50，说明醋酸进一步电离。再看Ⅱ到Ⅷ，加入醋酸钠，醋酸根使电离受到抑制。',
        ],
        [
          '标出滴定突跃',
          '醋酸和氢氧化钠按 1∶1 反应，以滴定终点近似等量点。此处的醋酸钠水解使溶液显碱性。图按给定电离常数理想计算，半滴定时，酸和盐的量近似相等。',
        ],
        [
          '用原酸构造等量关系',
          tex`取等量同一原酸，一份恰好中和，另一份保留。混合后用 $K_a=c(\ce{H+})c(\ce{Ac-})/c(\ce{HAc})$ 近似得到 $K_a\approx 10^{-4.76}$。体积读数影响滴定准确度，应准确量取两份原酸。`,
        ],
      ],
      285
    )

    examFigure(
      'C2022-浙江（1月）-17',
      '在已知酸度下比较二元弱酸两步电离产生的各形态比例',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '25 °C　二元弱酸 H₂A') +
            strip(
              49,
              [
                ['级数', '电离方程式', '电离常数'],
                ['第一步', 'H₂A ⇌ H⁺ ＋ HA⁻', '1.3 × 10⁻⁷'],
                ['第二步', 'HA⁻ ⇌ H⁺ ＋ A²⁻', '7.1 × 10⁻¹⁵'],
              ],
              [70, 157, 104],
              () => false,
              38,
              14
            ) +
            txt(180, 201, '0.1 mol/L H₂A 溶液加 HCl 至 pH ＝ 3', ink, 15) +
            txt(180, 243, '题设忽略体积变化，估算电离度', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 24, 'pH ＝ 3　先看第二步的浓度比') +
            fraction(85, 84, 111, 'c(A²⁻)', 'c(HA⁻)', blue, 16) +
            txt(166, 90, '＝', ink, 16) +
            fraction(242, 84, 112, '7.1 × 10⁻¹⁵', '10⁻³', blue, 16) +
            txt(180, 140, '＝ 7.1 × 10⁻¹²，A²⁻ 可忽略', pine, 16) +
            txt(180, 186, '再看第一步　令 r ＝ c(HA⁻) / c(H₂A)', edge, 15) +
            txt(180, 233, 'r ＝ Kₐ₁ / c(H⁺) ＝ 1.3 × 10⁻⁴', ink, 16)
          )
        return (
          txt(180, 23, '电离度以弱酸原来的总量为分母') +
          txt(47, 86, 'α ≈', ink, 17) +
          fraction(199, 80, 215, 'c(HA⁻)', 'c(H₂A) ＋ c(HA⁻)', pine, 16) +
          txt(55, 153, '＝', ink, 17) +
          fraction(153, 147, 106, 'r', '1 ＋ r', blue, 16) +
          txt(270, 153, '≈ 0.013%', brick, 16) +
          txt(180, 207, '溶液中 H⁺ 还来自 HCl', edge, 15) +
          txt(180, 242, '不能直接用 10⁻³ 除以 0.1 求电离度', edge, 14)
        )
      },
      [
        [
          '由电离常数取比值',
          '每一级的电离常数都可改写成氢离子浓度与两种相邻形态浓度比的乘积。先判定第二步贡献极小，再用第一步求比值。',
        ],
        [
          '从比值到百分数',
          '把浓度比换成占总量的分数，分母是 1 加 r。因 r 很小，所得小数近似等于 r，化成百分数后为 0.013%。',
        ],
      ],
      264
    )
  }
  function phenyl(cx, cy, R = 30, theta = 0) {
    const pt = (j, f = 1) => [
      cx + R * f * Math.cos(theta + (j * Math.PI) / 3),
      cy + R * f * Math.sin(theta + (j * Math.PI) / 3),
    ]
    return (
      rep(6, (j) => l(...pt(j), ...pt(j + 1), ink, 2)) +
      rep(3, (j) => l(...pt(2 * j, 0.78), ...pt(2 * j + 1, 0.78), edge, 1.9))
    )
  }
  function protonHandoff(x, y, w, left, right, c = teal) {
    return (
      plate(x + 53, y + 23, left, 'azure', 106, 37, 15) +
      plate(x + w - 53, y + 23, right, 'jade', 106, 37, 15) +
      arrow(x + 109, y + 23, x + w - 109, y + 23, c, 2.3) +
      mark(x + w / 2, y + 12, 'H⁺', c, 15)
    )
  }
  {
    examFigure(
      'C2022-浙江（6月）-17',
      '苯酚与氢氧化钠溶液混合，比较苯酚分子和苯酚根的浓度',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '25 °C　苯酚与氢氧化钠溶液混合') +
            phenyl(65, 105, 34) +
            l(99, 105, 127, 105, ink, 2) +
            txt(145, 111, 'OH', brick, 17) +
            txt(181, 111, '＋', ink, 19) +
            plate(263, 105, 'NaOH(aq)', 'azure', 114, 41, 16) +
            txt(180, 184, '苯酚的 Kₐ ＝ 1.0 × 10⁻¹⁰', edge, 16) +
            txt(180, 222, '测得混合溶液 pH 为 10.00', pine, 16)
          )
        if (i === 1)
          return (
            txt(180, 23, '用 pH 定出氢离子浓度') +
            txt(180, 63, 'c(H⁺) ＝ 1.0 × 10⁻¹⁰ mol/L', pine, 16) +
            txt(180, 106, 'C₆H₅OH ⇌ H⁺ ＋ C₆H₅O⁻', ink, 16) +
            txt(62, 167, 'Kₐ ＝', ink, 17) +
            fraction(210, 161, 212, 'c(H⁺) c(C₆H₅O⁻)', 'c(C₆H₅OH)', blue, 16) +
            txt(180, 228, 'Kₐ 与 c(H⁺) 的数值相同', edge, 15)
          )
        return (
          txt(180, 24, '将氢离子浓度移到等号右边') +
          fraction(90, 75, 133, 'c(C₆H₅O⁻)', 'c(C₆H₅OH)', blue, 16) +
          txt(179, 81, '＝', ink, 17) +
          fraction(242, 75, 78, 'Kₐ', 'c(H⁺)', pine, 16) +
          txt(313, 81, '＝ 1', ink, 16) +
          shares(35, 138, 290, 39, [
            [1, mint, 'C₆H₅OH'],
            [1, '#b8d6f1', 'C₆H₅O⁻'],
          ]) +
          txt(180, 219, '两形态各占总量的一半', pine, 16)
        )
      },
      [
        [
          '写电离式',
          '苯酚是弱酸，电离时羟基上的氢以质子形式转移。即使加入烧碱，温度不变，电离常数就不变。把 pH 换成氢离子浓度后代入。',
        ],
        [
          '用比值判等量',
          '当 pH 等于这种弱酸的 pKₐ 时，酸分子与它的共轭碱浓度相等。这个判断无需事先知道所加碱的体积。',
        ],
      ],
      250
    )

    examFigure(
      'C2022-湖北-12',
      '在乙酸、肼与氨参与的两组质子转移中定位给出质子的微粒',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '比较质子转移前后的化学式') +
            txt(180, 73, 'N₂H₅⁺ ＋ NH₃ → NH₄⁺ ＋ N₂H₄', blue, 16) +
            txt(180, 129, 'N₂H₄ ＋ CH₃COOH', ink, 16) +
            txt(180, 162, '→ N₂H₅⁺ ＋ CH₃COO⁻', ink, 16) +
            txt(180, 217, '哪种微粒失去 H⁺，哪种微粒得到 H⁺？', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '蓝色框中的酸给出一个质子') +
            protonHandoff(24, 45, 312, 'N₂H₅⁺', 'NH₃') +
            txt(77, 117, '失去后为 N₂H₄', edge, 14) +
            txt(283, 117, '变为 NH₄⁺', pine, 14) +
            protonHandoff(24, 133, 312, 'CH₃COOH', 'N₂H₄') +
            txt(77, 209, '失去后为 CH₃COO⁻', edge, 14) +
            txt(283, 209, '变为 N₂H₅⁺', pine, 14)
          )
        return (
          txt(180, 23, '比较反应物中的酸和生成物中的酸') +
          txt(180, 68, '第一组　N₂H₅⁺ ＞ NH₄⁺', blue, 15) +
          txt(180, 107, '第二组　CH₃COOH ＞ N₂H₅⁺', pine, 15) +
          arrow(303, 148, 51, 148, edge, 2.1) +
          mark(177, 153, '酸性增强', edge, 14) +
          plate(74, 197, 'CH₃COOH', 'clay', 108, 40, 15) +
          txt(140, 202, '＞', edge, 15) +
          plate(197, 197, 'N₂H₅⁺', 'jade', 87, 40) +
          txt(256, 202, '＞', edge, 15) +
          plate(302, 197, 'NH₄⁺', 'azure', 73, 40)
        )
      },
      [
        [
          '找出质子给体',
          '第一组中，肼的共轭酸给出质子，氨接受质子。第二组中，乙酸给出质子，肼接受质子。注意肼和肼的共轭酸相差一个质子。',
        ],
        [
          '用共同微粒衔接',
          '按题给的有利转移方向，较强的酸给出质子，生成较弱的酸。两组共有的酸是肼的共轭酸，把两段强弱关系连接即可。',
        ],
      ],
      241
    )

    examFigure(
      'C2022-福建-5',
      '标定醋酸溶液后配成不同浓度，通过酸度测量比较电离度',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '研究醋酸浓度与电离度的关系') +
            ['用 NaOH 标准液标定醋酸', '由已标定的原液配制各组溶液', '分别测量各组 pH', '换算各组的电离度']
              .map((s, j) => {
                const y = 64 + 57 * j
                return (
                  plate(180, y, s, ['azure', 'jade', 'ochre', 'slate'][j], 261, 36, 15) +
                  (j < 3 ? arrow(180, y + 19, 180, y + 37, edge, 1.8, 6) : '')
                )
              })
              .join('')
          )
        if (i === 1)
          return (
            txt(180, 23, '标定与配制时关注的位置不同') +
            titrationStation(97, 245, '#fce7eb') +
            arrow(171, 206, 124, 220, brick, 1.7) +
            txt(230, 213, '观察瓶中颜色', brick, 15) +
            txt(236, 76, '滴定过程中', edge, 15) +
            txt(236, 108, '关注锥形瓶内', pine, 15) +
            txt(236, 142, '读数时再平视液面', edge, 14) +
            txt(180, 278, '用水作溶剂时，洁净容量瓶不必事先干燥', edge, 14)
          )
        return (
          txt(180, 23, '只改变起始浓度，保持温度相同') +
          bath(180, 148, 250, 85, 66) +
          rep(3, (j) => {
            const x = 111 + 69 * j
            return (
              r(x - 18, 46, 36, 90, ivory) +
              p(`M${x - 18} 46 V136 H${x + 18} V46`, ink, 2) +
              r(x - 16, 75, 32, 58, ['#b3d6eb', '#c4dfef', '#d5e8f3'][j]) +
              flat(x - 21, 43, 42, 5, ice) +
              txt(x, 170, ['浓', '中', '稀'][j], edge, 14)
            )
          }) +
          txt(65, 226, 'α ≈', ink, 17) +
          fraction(171, 220, 125, 'c(H⁺)', 'c₀(醋酸)', pine, 16) +
          txt(282, 226, '× 100%', ink, 16) +
          txt(180, 276, '忽略水的电离，分母用醋酸的初始浓度', edge, 14)
        )
      },
      [
        [
          '用对器材',
          '接近滴定终点时，应留意锥形瓶内指示剂的颜色。读滴定管刻度时再将视线与液面相平。配制水溶液最后要加水定容，瓶中少量蒸馏水不影响结果。',
        ],
        [
          '同温下比较',
          '温度也会影响电离常数，因此要固定温度。电离度是已电离的醋酸占初始总量的百分比。在只含醋酸的水溶液中，忽略水的电离后，可用氢离子浓度近似代替已电离醋酸的浓度。',
        ],
      ],
      295
    )
  }
  {
    function reef(x, y, k = 1, pink = true) {
      const branches = [
        'M0 0V-15H-5V-41H1V-66',
        'M-5 -25H-22V-48H-27V-57',
        'M-22 -35H-35V-43',
        'M-5 -45H-13V-54',
        'M0 -18H19V-38H15V-56',
        'M19 -31H31V-51',
        'M31 -42H38V-49',
        'M1 -60H8V-71',
      ]
      const colors = pink ? ['#8b4544', '#f17d65', '#ffbd83'] : ['#555286', '#9e8acf', '#ffcedd']
      return g(
        x,
        y,
        crisp(
          colors.map((c, j) => branches.map((s) => p(s, c, [9, 6, 2.4][j])).join('')).join('') +
            [0, 1, 2, 3].map((j) => r(j * 13 - 24, -3 - (j % 2) * 4, 15, 7 + (j % 2) * 4, '#786857')).join('')
        ),
        0,
        k
      )
    }
    examFigure(
      'C2023-上海-2',
      '海面二氧化碳与海水交换，珊瑚以碳酸钙构成骨骼',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '空气中的 CO₂ 增多，海水吸收更多 CO₂') +
            panel(17, 45, 326, 157, 'slate') +
            pixels((q) => {
              q('#fcf2d3', 22, 50, 316, 40)
              const water = ['#93e0e8', '#63ceda', '#52b8cb', '#4199b4', '#36849d', '#2e728e', '#2d6782']
              water.forEach((c, j) => q(c, 22, 78 + j * 17, 316, 17))
              for (let n = 0; n < 31; n++) {
                const u = 23 + 10 * n,
                  h = 12 + 5 * Math.sin(n * 0.69) + 3 * Math.cos(n * 0.37)
                q('#edce9e', u, 197 - h, 11, h)
                q('#a68c81', u + 3, 199 - h, 6, 2)
                q('#ecfbf6', u, 76 + 2 * Math.sin(n * 0.91), 10, 3)
                if (n % 2 === 0) q('#acf1ed', u - 1, 89 + 7 * Math.cos(n), 11, 2)
                if (n % 3 === 0) q('#b6e6c9', u, 103 + 12 * Math.sin(n * 3), 4, 2)
              }
              q('#3d786b', 28, 189, 302, 8)
            }) +
            reef(76, 184, 0.95) +
            reef(117, 186, 0.61, false) +
            reef(280, 183, 1.07, false) +
            rep(
              3,
              (j) =>
                molecule(121 + j * 55, 60, 'CO2', 0.85) +
                arrow(121 + j * 55, 70, 121 + j * 55, 103, edge, 2.1)
            ) +
            mark(180, 128, '海水', ink, 15) +
            mark(180, 162, '珊瑚礁', ink, 15) +
            txt(180, 240, '从海水酸度和 CaCO₃ 的平衡分别考虑', edge, 15)
          )
        if (i === 1)
          return (
            txt(180, 23, '从溶入水中的 CO₂ 追踪到 H⁺') +
            plate(180, 63, 'CO₂(aq) ＋ H₂O', 'azure', 171, 38, 16) +
            txt(180, 108, '⇅', teal, 21) +
            plate(180, 137, 'H₂CO₃', 'jade', 125, 36, 16) +
            txt(180, 181, '⇅', teal, 21) +
            txt(180, 211, 'H⁺ ＋ HCO₃⁻', brick, 17) +
            txt(180, 249, 'c(H⁺) 增大，pH 降低', pine, 16)
          )
        return (
          txt(180, 23, '珊瑚骨骼中的 CaCO₃ 发生溶解') +
          txt(180, 63, 'CaCO₃(s) ⇌ Ca²⁺ ＋ CO₃²⁻', ink, 16) +
          arrow(259, 74, 259, 102, pine, 2.2) +
          txt(180, 130, 'CO₃²⁻ ＋ CO₂ ＋ H₂O ⇌ 2HCO₃⁻', pine, 16) +
          txt(180, 169, '两式相加，消去中间的碳酸根', edge, 14) +
          txt(180, 205, 'CaCO₃(s) ＋ CO₂ ＋ H₂O', ink, 16) +
          txt(180, 238, '⇌ Ca²⁺ ＋ 2HCO₃⁻', blue, 16)
        )
      },
      [
        [
          '判断酸度变化',
          '海水吸收二氧化碳，部分溶解的二氧化碳与水生成碳酸，随后电离。其他条件相同时，氢离子浓度上升，pH 降低。酸度增加不要求 pH 已降至 7 以下。',
        ],
        [
          '解释骨骼溶解',
          '二氧化碳使碳酸根向碳酸氢根转化，游离碳酸根浓度下降，碳酸钙更易溶解。常写的碳酸氢钙在水中主要以离子形式存在。',
        ],
      ],
      270
    )

    examFigure(
      'C2023-天津-11',
      '用四种羧酸的酸度数据比较取代基效应及相应钠盐的碱性',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '25 °C　羧酸的 pKₐ ＝ −lg Kₐ') +
            strip(
              48,
              [
                ['羧酸', '取代基', 'pKₐ'],
                ['CH₃COOH', 'H', '4.76'],
                ['CH₂FCOOH', 'F', '2.59'],
                ['CH₂ClCOOH', 'Cl', '2.87'],
                ['CH₂BrCOOH', 'Br', '2.90'],
              ],
              [150, 84, 86],
              () => false,
              32,
              15
            ) +
            txt(180, 249, '比较取代卤素及氟原子个数的影响', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 24, 'pKₐ 越小，酸性越强') +
            rep(2, (j) => {
              const x = 87 + 172 * j
              return (
                l(x - 43, 107, x + 38, 107, edge, 2.1) +
                l(x, 68, x, 147, edge, 2.1) +
                mark(x, 112, 'C', ink, 17) +
                mark(x - 49, 112, 'H', ink, 16) +
                mark(x, 67, 'F', pine, 16) +
                mark(x, 162, j ? 'F' : 'H', j ? pine : ink, 16) +
                mark(x + 52, 112, 'COO⁻', blue, 15) +
                arrow(x + 15, 100, x + 15, 72, pine, 1.8, 7) +
                (j ? arrow(x + 15, 116, x + 15, 144, pine, 1.8, 7) : '') +
                txt(x, 197, j ? '二氟乙酸根' : '一氟乙酸根', edge, 14)
              )
            }) +
            split(174, 58, 128) +
            txt(180, 247, '预计 pKₐ(CHF₂COOH) ＜ 2.59', pine, 16)
          )
        return (
          txt(180, 23, '再检查等浓度的两种钠盐') +
          txt(180, 61, 'RCOO⁻ ＋ H₂O ⇌ RCOOH ＋ OH⁻', ink, 15) +
          txt(180, 96, '水解常数 ＝ 水的离子积 / Kₐ', edge, 16) +
          strip(
            119,
            [
              ['对应酸', '酸的 pKₐ', '盐的水解程度'],
              ['乙酸', '4.76', '较大'],
              ['氯乙酸', '2.87', '较小'],
            ],
            [98, 98, 126],
            (a) => a === 1,
            31,
            14
          ) +
          txt(180, 253, '乙酸钠溶液碱性也更强，原题存在歧义', brick, 14)
        )
      },
      [
        [
          '比较吸电子作用',
          '同一位置替换一个卤素，酸性为氟乙酸强于氯乙酸，氯乙酸略强于溴乙酸。多一个氟，吸电子作用更强，羧酸根更稳定，因此预计二氟乙酸的 pKₐ 更小。',
        ],
        [
          '检验另一项',
          tex`同温时，羧酸根的水解常数为 $K_w/K_a$。乙酸比氯乙酸弱，所以等浓度乙酸钠溶液碱性更强。题图中的 C、D 两项都有依据，这道题宜用于比较推理。`,
        ],
      ],
      274
    )

    examFigure(
      'C2023-浙江（1月）-13',
      '废水初始酸度与离子交换树脂回收甲酸的关系',
      (i) => {
        const chart = (show) => {
          const x = (v) => 51 + 39 * (v - 1),
            y = (v) => 200 - v * 2.05
          return (
            ruler(51, 200, 283, 149, '初始 pH', '回收率 / %') +
            [20, 40, 60].map((v) => yt(51, y(v), v)).join('') +
            [1, 2.4, 5].map((v) => tick(x(v), 200, v)).join('') +
            p('M76 106 C87 92 96 77 105.6 77 S138 110 160 134 S184 175 207 180 S247 187 273 187', teal, 2.6) +
            dash(x(2.4), y(60), x(2.4), 200, gray) +
            spot(x(2.4), y(60), brick) +
            (show
              ? arrow(102, 137, 63, 137, blue, 1.8) +
                mark(103, 170, '甲酸根减少', blue) +
                arrow(194, 118, 269, 118, brick, 1.8) +
                mark(242, 106, '正电位点减少', brick, 14)
              : mark(241, 90, '活性成分 R₃N', ink, 15))
          )
        }
        if (!i) return chart(false) + txt(180, 255, '甲酸的 Kₐ ＝ 1.8 × 10⁻⁴，图线示意题给趋势', edge, 14)
        if (i === 1)
          return (
            txt(180, 24, '两种带相反电荷的微粒有利于吸附') +
            plate(90, 68, 'R₃NH⁺', 'azure', 109, 40) +
            plate(268, 68, 'HCOO⁻', 'jade', 109, 40) +
            arrow(151, 68, 206, 68, edge, 1.7, 6, '4 3', true) +
            txt(180, 125, 'HCOOH ⇌ H⁺ ＋ HCOO⁻', pine, 16) +
            txt(180, 163, 'pH ＝ 5 时', edge, 14) +
            fraction(83, 209, 124, 'c(HCOO⁻)', 'c(HCOOH)', blue, 15) +
            txt(164, 214, '＝', ink, 16) +
            fraction(229, 209, 91, '1.8 × 10⁻⁴', '10⁻⁵', pine, 15) +
            txt(309, 214, '＝ 18', ink, 16)
          )
        return chart(true) + txt(180, 258, 'R₃N ＋ H₂O ⇌ R₃NH⁺ ＋ OH⁻', pine, 16)
      },
      [
        [
          '先检查甲酸形态',
          '甲酸根带负电，可与质子化的树脂位点相互吸引。将电离常数除以氢离子浓度即可求出甲酸根与甲酸的浓度比。',
        ],
        [
          '看峰的两侧',
          '从峰向左看，酸度增强，甲酸电离受抑。向右看，pH 升高，图中树脂的质子化平衡向左移动，正电位点减少。回收率低不能支持“树脂主要呈质子化形态”的判断。',
        ],
      ],
      278
    )
  }
  {
    examFigure(
      'C2023-福建-10',
      '以钠离子浓度的负对数为横轴，跟踪 NaHA 稀释时的三种形态',
      (i) => {
        if (!i) {
          const x = (u) => 53 + 37 * u,
            y = (v) => 190 - v * 134
          const pk = [3.04, 4.37],
            fractions = (u) => {
              const c = 10 ** -u
              const z = chargeRoot((h, pH) => {
                const [, b, d] = acidFractions(pH, pk)
                return h - 1e-14 / h + c * (1 - b - 2 * d)
              })
              return acidFractions(z, pk)
            }
          const [, , d] = acidFractions(pk[1], pk),
            h = 10 ** -pk[1]
          const at = -Math.log10((h - 1e-14 / h) / (3 * d - 1))
          return (
            txt(180, 22, '25 °C　NaHA 溶液逐渐稀释') +
            ruler(53, 190, 273, 140, 'pc(Na⁺)', '分布系数') +
            [0.15, 0.7, 1].map((v) => yt(53, y(v), v)).join('') +
            [1, 2, 3, 4, 5].map((v) => tick(x(v), 190, v)).join('') +
            [brick, blue, pine]
              .map((c, j) =>
                curve((u) => [x(u), y(fractions(u)[j])], 0, 6.55, c, 2.4, 115, ['', '6 3', '2 3'][j])
              )
              .join('') +
            spot(x(1), y(0.7), blue) +
            spot(x(1), y(0.15), brick) +
            spot(x(at), y(d), pine) +
            mark(x(1), y(0.7) - 10, 'a', blue, 15) +
            mark(x(1), y(0.15) - 10, 'b', brick, 15) +
            mark(x(at) + 17, y(d) + 5, 'c', pine, 15) +
            mark(166, 79, 'n', blue, 16) +
            mark(222, 72, 'm', pine, 16) +
            mark(188, 174, 'p', brick, 16) +
            txt(180, 249, 'pc(Na⁺) ＝ −lg c(Na⁺)，横轴不是 pH', edge, 14)
          )
        }
        if (i === 1)
          return (
            txt(180, 23, '同一横坐标下，三种形态的分数之和为 1') +
            txt(180, 63, '读 a、b　pc(Na⁺) ＝ 1', edge, 15) +
            shares(21, 86, 318, 39, [
              [0.15, peach, 'p'],
              [0.7, '#abcdf0', 'n　0.70'],
              [0.15, mint, 'm'],
            ]) +
            txt(180, 156, 'p、m 各约 0.15', edge, 15) +
            strip(
              179,
              [
                ['稀释后', 'p 减少', 'n 减少', 'm 增多'],
                ['形态', 'H₂A', 'HA⁻', 'A²⁻'],
              ],
              [86, 79, 79, 79],
              (a, b) => a && b === 2,
              32,
              15
            )
          )
        if (i === 2)
          return (
            txt(180, 23, '只比较 HA⁻ 和 A²⁻') +
            txt(74, 85, 'Kₐ₂ ＝', ink, 16) +
            fraction(219, 79, 172, 'c(H⁺) c(A²⁻)', 'c(HA⁻)', blue, 16) +
            strip(
              134,
              [
                ['位置', 'δ(A²⁻) / δ(HA⁻)', 'pH'],
                ['a 同列', '≈ 0.15 / 0.70', '＜ 4.37'],
                ['交点 c', '1', '＝ 4.37'],
              ],
              [84, 146, 95],
              (a) => a === 2,
              32,
              14
            ) +
            txt(180, 257, '交点时　c(H⁺) ＝ Kₐ₂', pine, 15)
          )
        return (
          txt(180, 24, '交点 c 再用一次电荷守恒') +
          txt(180, 66, '正电荷　c(Na⁺) ＋ c(H⁺)', blue, 16) +
          txt(180, 107, '负电荷　c(HA⁻) ＋ 2c(A²⁻) ＋ c(OH⁻)', ink, 15) +
          txt(180, 152, '因 c(A²⁻) ＝ c(HA⁻)', edge, 15) +
          arrow(180, 166, 180, 193, pine, 2.1) +
          txt(180, 224, 'c(Na⁺) ＋ c(H⁺) ＝ 3c(HA⁻) ＋ c(OH⁻)', pine, 15)
        )
      },
      [
        [
          '识别曲线',
          'NaHA 溶液的主要形态起初是酸式根。稀释时溶液趋近中性，pH 升高，第二步电离更充分，最终以二价酸根为主。图按题给常数重绘，读数取近似值。',
        ],
        [
          '用交点消去浓度',
          '分布系数有相同分母，比值就是浓度比。a 所在溶液里，二价酸根少于酸式根，所以氢离子浓度大于第二级电离常数。只有两条曲线的交点 c 才满足 pH 等于 4.37。',
        ],
        [
          '核对带电微粒',
          '每个二价酸根带两个单位负电荷。用交点的等浓度条件代入电荷守恒，两个负离子项合并为酸式根浓度的 3 倍。',
        ],
      ],
      278
    )

    examFigure(
      'C2024-山东-10',
      '用醋酸、醋酸根及醋酸银的分布曲线交点联系电离和配位',
      (i) => {
        if (!i) {
          // Local interpolation reproduces the two crossings and the
          // qualitative high-pH turn in the original data, no numeric K assumed.
          return (
            txt(180, 23, 'Ag⁺ ＋ Ac⁻ ⇌ AgAc(aq)　配位平衡常数 K') +
            ruler(51, 190, 275, 136, 'pH', '含碳物种的摩尔分数') +
            yt(51, 65, 1) +
            yt(51, 190, 0) +
            p('M52 65H80 C111 65 118 70 140 138 Q145 156 157 167 C172 185 185 190 201 190', brick, 2.35) +
            p('M60 190 C99 190 123 184 140 138 S168 100 205 95 C219 93 214 65 250 65H304', blue, 2.35) +
            p('M64 190 C114 190 131 187 157 167 Q168 159 205 159 C218 160 221 190 262 190', pine, 2.35) +
            mark(99, 94, 'Ⅰ', brick, 17) +
            mark(196, 81, 'Ⅱ', blue, 17) +
            mark(220, 151, 'Ⅲ', pine, 17) +
            dash(140, 138, 140, 190, gray) +
            dash(157, 167, 157, 190, gray) +
            spot(140, 138, brick) +
            spot(157, 167, pine) +
            tick(140, 190, 'm', blue) +
            tick(157, 190, 'n', pine) +
            txt(180, 244, '示意交点顺序　以 Ac⁻ 表示醋酸根', edge, 14)
          )
        }
        if (i === 1)
          return (
            txt(180, 23, '先认曲线，再找 m 处相等的量') +
            strip(
              47,
              [
                ['线', '物种', '判别依据'],
                ['Ⅰ', 'HAc', '低 pH 时占比大'],
                ['Ⅱ', 'Ac⁻', '碱性较强时占比大'],
                ['Ⅲ', 'AgAc', '中间出现一段峰形'],
              ],
              [52, 85, 186],
              (a) => a === 1 || a === 2,
              29,
              14
            ) +
            txt(180, 203, 'm 处　c(HAc) ＝ c(Ac⁻)', blue, 16) +
            txt(180, 241, 'Kₐ ＝ c(H⁺) ＝ 10⁻ᵐ', pine, 17)
          )
        if (i === 2)
          return (
            txt(180, 23, 'n 处相等的是Ⅰ、Ⅲ') +
            txt(180, 66, 'c(AgAc) ＝ c(HAc)', pine, 17) +
            fraction(85, 121, 121, 'c(AgAc)', 'c(Ac⁻)', pine, 16) +
            txt(160, 126, '＝', ink, 16) +
            fraction(239, 121, 111, 'c(HAc)', 'c(Ac⁻)', blue, 16) +
            txt(180, 184, '＝ c(H⁺) / Kₐ', ink, 17) +
            txt(180, 232, '＝ 10⁻ⁿ / 10⁻ᵐ ＝ 10ᵐ⁻ⁿ', ink, 17)
          )
        return (
          txt(180, 23, '把这个比值放入配位平衡式') +
          txt(63, 85, 'K ＝', ink, 16) +
          fraction(210, 79, 194, 'c(AgAc)', 'c(Ag⁺) c(Ac⁻)', blue, 16) +
          txt(180, 145, 'K × c(Ag⁺) ＝ 10ᵐ⁻ⁿ', pine, 17) +
          txt(180, 196, 'c(Ag⁺) ＝ 10ᵐ⁻ⁿ / K', ink, 18) +
          txt(180, 240, '求游离银离子浓度，不能直接代初始浓度', edge, 14)
        )
      },
      [
        [
          '从 m 得到电离常数',
          '酸性强时醋酸电离受抑，Ⅰ对应醋酸。pH 较大时，Ⅱ对应醋酸根。两条曲线的交点满足酸与共轭碱等浓度。',
        ],
        [
          '从 n 换出配合物',
          '在第二个交点，醋酸银与醋酸等浓度。用醋酸的电离平衡，将醋酸银和醋酸根之比转换成氢离子浓度与电离常数之比，注意比值顺序。',
        ],
        [
          '分辨游离量和总量',
          tex`配位平衡式分母用游离的银离子和醋酸根浓度。先用上一幅图得到的比值，再除以 K，得 $c(\ce{Ag+})=10^{m-n}/K$，浓度按 mol/L 取数。`,
        ],
      ],
      264
    )
  }
  {
    examFigure(
      'C2024-广东-19',
      '亚硝酸根和铵根反应的焓变、催化曲线及非水溶剂中的指示剂平衡',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '已知盐的溶解热和反应热，求水溶液中焓变') +
            plate(84, 72, 'NaNO₂ ＋ NH₄Cl', 'slate', 143, 40, 14) +
            arrow(159, 72, 200, 72, teal, 2) +
            mark(180, 59, 'ΔH₁', pine, 14) +
            plate(276, 72, 'N₂、NaCl、2H₂O', 'jade', 144, 40, 14) +
            arrow(85, 95, 85, 173, blue, 2) +
            arrow(275, 95, 275, 173, blue, 2) +
            mark(86, 134, '溶解 ΔH₂、ΔH₃', blue) +
            mark(274, 134, '溶解 ΔH₄', blue) +
            plate(85, 195, '反应物水溶液', 'azure', 139, 39, 14) +
            arrow(159, 195, 198, 195, edge, 2) +
            mark(178, 181, '？', edge, 16) +
            plate(274, 195, 'N₂、盐溶液、水', 'azure', 146, 39, 14) +
            txt(180, 258, '目标　NO₂⁻ ＋ NH₄⁺ → N₂ ＋ 2H₂O', ink, 16)
          )
        if (i === 1)
          return (
            txt(180, 23, '基态 N 原子　价层电子为 2s² 2p³') +
            orbitals(80, 65, 1, 2, 42) +
            orbitals(226, 65, 3, 3, 42) +
            txt(80, 108, '2s', edge, 15) +
            txt(226, 108, '2p', edge, 15) +
            strip(
              129,
              [
                ['路径', '左边两盐', '上方反应', '右边盐'],
                ['方向', '逆溶解', '正向', '溶解'],
              ],
              [67, 96, 86, 79],
              (a, b) => a && b === 1,
              32,
              14
            ) +
            txt(180, 239, 'ΔH ＝ −ΔH₂ − ΔH₃ ＋ ΔH₁ ＋ ΔH₄', pine, 16)
          )
        if (i === 2)
          return (
            txt(180, 22, '除酸的种类外，条件相同') +
            ruler(56, 196, 261, 133, 't / min', 'T / °C') +
            [30, 50, 70].map((v) => yt(56, 196 - (v - 20) * 2, v)).join('') +
            [2, 4, 6].map((v) => tick(56 + 33 * v, 196, v)).join('') +
            p('M56 182 C115 174 139 143 176 113 S232 86 254 73', brick, 2.5) +
            p('M56 182 C111 176 201 160 254 117', blue, 2.5) +
            p('M56 182 Q165 168 254 149', teal, 2.5) +
            mark(284, 78, '硫酸', brick, 15) +
            mark(284, 121, '磷酸', blue, 15) +
            mark(284, 154, '乙酸', pine, 15) +
            txt(180, 249, '温升趋势　反应物减少时速率仍有可能增大', edge, 14)
          )
        if (i === 3)
          return (
            txt(180, 23, '催化循环　看哪些物质离开后又回到起点') +
            skeletal(
              [
                [49, 75, 'O'],
                [49, 117],
                [84, 96],
                [116, 96],
              ],
              [
                [0, 1],
                [1, 2],
                [2, 0],
                [2, 3],
              ]
            ) +
            txt(156, 72, '＋ CO₂', edge, 15) +
            arrow(129, 104, 215, 104, pine, 2.4) +
            skeletal(
              [
                [267, 76],
                [233, 101, 'O'],
                [247, 138],
                [287, 138],
                [301, 101, 'O'],
                [267, 44, 'O'],
                [315, 163],
              ],
              [
                [0, 1],
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 0],
                [0, 5, 2],
                [3, 6],
              ]
            ) +
            rep(2, (j) =>
              g(
                97 + 151 * j,
                190,
                plate(0, 0, j ? 'KI' : 'AcOH', j ? 'jade' : 'azure', 82, 36) +
                  p('M44 0H57V36H-57V0', edge, 1.9) +
                  arrow(-57, 0, -43, 0, edge, 1.9, 6) +
                  mark(0, 40, '再生', pine, 14)
              )
            ) +
            txt(180, 263, '两者参与中间步骤，总反应不消耗它们', edge, 14)
          )
        if (i === 4) {
          const x = (u) => 54 + 116 * (u - 0.4),
            y = (t) => 196 - 24 * t
          return (
            txt(180, 23, '非水溶剂　In⁻ ＋ HX ⇌ X⁻ ＋ HIn') +
            ruler(54, 196, 267, 134, '投料比', 'c(In⁻) / c(HIn)') +
            [1, 3, 5].map((v) => yt(54, y(v), v)).join('') +
            [1, 2].map((v) => tick(x(v), 196, v)).join('') +
            curve((u) => [x(u), y((1 - u + Math.sqrt((u - 1) ** 2 + 36 * u)) / (2 * u))], 0.4, 2, blue, 2.5) +
            p('M54 158C84 182 118 185 150 190S222 193 240 194', teal, 2.5, 'none', '5 3') +
            dash(x(1), 61, x(1), 196, gray) +
            dash(54, y(3), x(1), y(3), gray) +
            mark(203, 125, 'HA', blue, 15) +
            mark(206, 178, 'HB', pine, 15) +
            spot(x(1), y(3), blue) +
            txt(180, 255, '投料比取加入 HX 与起始 KIn 的物质的量之比', edge, 14)
          )
        }
        return (
          txt(180, 23, 'HA 与 KIn 各取 4 份　按图读数 3 ∶ 1') +
          strip(
            44,
            [
              ['份数', 'In⁻', 'HA', 'A⁻', 'HIn'],
              ['起始', '4', '4', '0', '0'],
              ['平衡', '3', '3', '1', '1'],
            ],
            [70, 64, 64, 64, 66],
            (a) => a === 2,
            30,
            15
          ) +
          fraction(72, 184, 105, 'Kₐ(HA)', 'Kₐ(HIn)', blue, 15) +
          txt(141, 189, '＝', ink, 16) +
          fraction(222, 184, 124, '1 × 1', '3 × 3', pine, 16) +
          txt(312, 189, '＝ 1/9', ink, 16) +
          txt(180, 252, 'Kₐ(HA) ＝ 3.6 × 10⁻²⁰ ÷ 9 ＝ 4.0 × 10⁻²¹', pine, 15)
        )
      },
      [
        [
          '分清各箭头方向',
          '氮的三个 2p 电子在三个轨道中分别单占。再按盖斯定律从左下走到右下，先逆着两条溶解箭头回到固体，后沿反应与溶解箭头前进，最后消去钠离子和氯离子。',
        ],
        [
          '看温升的快慢',
          '等物质的量的三种酸中，硫酸一组升温最快，说明本实验中较强的酸更有利于加快反应。放热反应自身的温升可能使速率增大，不能只考虑反应物浓度的下降。催化剂不改变焓变。',
        ],
        [
          '找出再生物',
          '从环氧丙烷和二氧化碳到环状碳酸酯，按原图跟踪乙酸和碘化钾。两者在中间步骤参与反应，又在后续过程中再生。图示总体转化，未展开全部中间物。',
        ],
        [
          '固定投料比',
          '在投料比为 1 的竖线上，HA 曲线纵坐标为 3，HB 低于 1。纵坐标越低，指示剂接受质子越多。因此在此溶剂中，HB 强于 HIn，也强于 HA。',
        ],
        [
          '从比例还原平衡量',
          tex`以 4 份起始指示剂计，平衡时 3 份仍是碱式，1 份为酸式。这意味着 HA 消耗 1 份。两酸的电离常数相除时，质子浓度消去，剩下 $\frac{c(\mathrm{A^-})c(\mathrm{HIn})}{c(\mathrm{HA})c(\mathrm{In^-})}=1/9$。`,
        ],
      ],
      284
    )
  }
  function acidPlot({
    range: [a, b],
    pKa,
    labels,
    ticks,
    marks = [],
    xt = 'pH',
    origin = [51, 194],
    w = 245,
    h = 122,
  }) {
    const [x0, y0] = origin
    const x = (v) => x0 + (w * (v - a)) / (b - a),
      y = (t) => y0 - h * t
    const palette = [brick, blue, pine, plum]
    return (
      ruler(x0, y0, w + 31, h + 16, xt, '分布系数') +
      [0.5, 1].map((t) => yt(x0, y(t), t)).join('') +
      ticks.map((u) => tick(x(u), y0, u)).join('') +
      labels
        .map(([msg, u, offset], j) =>
          curve(
            (u) => [x(u), y(acidFractions(u, pKa)[j])],
            a,
            b,
            palette[j],
            2.45,
            138,
            ['', '6 2', '3 2', '8 3 2 3'][j]
          )
        )
        .join('') +
      labels
        .map(([msg, u, offset], j) => mark(x(u), y(acidFractions(u, pKa)[j]) + offset, msg, palette[j], 15))
        .join('') +
      marks
        .map((j) => {
          const u = pKa[j],
            v = acidFractions(u, pKa)[j]
          return dash(x(u), y(v), x(u), y0, gray, 1.5) + spot(x(u), y(v), ink)
        })
        .join('')
    )
  }
  {
    examFigure(
      'C2024-海南-14',
      '硫元素为负二价时三种形态的分布曲线与两处交点',
      (i) => {
        const fig = (names) =>
          acidPlot({
            range: [3, 14],
            pKa: [7, 13],
            labels: [
              [names[0], 4.9, 28],
              [names[1], 9.85, 28],
              [names[2], 13.95, 26],
            ],
            ticks: [3, 7, 11, 13],
            marks: [0, 1],
          })
        if (!i)
          return (
            txt(180, 23, '298 K　比较三种含硫微粒') +
            fig(['a', 'b', 'c']) +
            txt(180, 251, '由左向右，溶液中的氢离子浓度如何变化？', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, 'pH 增大，含硫微粒逐级失去 H⁺') +
            fig(['H₂S', 'HS⁻', 'S²⁻']) +
            txt(180, 252, '第一交点　c(H₂S) ＝ c(HS⁻)', pine, 16)
          )
        if (i === 2)
          return (
            txt(180, 23, '硫化钠的第二步水解') +
            txt(180, 68, 'HS⁻ ＋ H₂O ⇌ H₂S ＋ OH⁻', blue, 16) +
            txt(180, 111, '与 H₂S 的第一步电离相加', edge, 14) +
            txt(180, 152, 'H₂S ⇌ H⁺ ＋ HS⁻', pine, 16) +
            l(43, 170, 317, 170, edge, 1.5) +
            txt(180, 202, 'Kₐ₁ × Kᵦ₂ ＝ 1.0 × 10⁻¹⁴', ink, 16) +
            txt(180, 245, 'pKᵦ₂ ≈ 14 − 7 ＝ 7', brick, 17)
          )
        return (
          txt(180, 23, '计算溶液中硫的总量，要包括分子态') +
          txt(180, 67, '题给碱液含 1 mol NaOH', edge, 15) +
          txt(180, 109, 'H₂S ＋ OH⁻ → HS⁻ ＋ H₂O', ink, 16) +
          plate(93, 158, '中和至 NaHS', 'azure', 131, 39, 15) +
          txt(181, 164, '＋', ink, 16) +
          plate(266, 158, '溶解的 H₂S', 'jade', 130, 39, 15) +
          txt(180, 211, '总吸收量可以超过 1 mol', pine, 16) +
          txt(180, 251, '硫化氢有毒，不可用嗅闻来预警', brick, 14)
        )
      },
      [
        [
          '识别形态与交点',
          '强酸性时分子态硫化氢占优势。pH 逐步升高，先以硫氢根、再以硫离子为主。第一交点在 pH 约为 7 处，对应硫化氢的第一级电离常数。',
        ],
        [
          '匹配共轭的两步',
          tex`硫离子第一步水解生成硫氢根，第二步才由硫氢根生成硫化氢。第二步水解与硫化氢第一步电离的常数相乘得到 $K_w$，故 $pK_{b2}=pK_w-pK_{a1}$。`,
        ],
        [
          '区分中和与吸收',
          '1 mol 氢氧化钠恰好转化为硫氢化钠时，按中和计已吸收 1 mol 硫化氢。溶液还可以容纳分子态硫化氢，因此总吸收量不受这个中和计量数的限制。',
        ],
      ],
      270
    )
  }
  function boronModel(full) {
    let out = o(0, 0, 16, '#f7da97', edge, 1.5) + txt(0, 6, 'B', ink, 17)
    const sites = full
      ? [
          [34, -30],
          [-34, -30],
          [34, 30],
          [-34, 30],
        ]
      : [
          [0, -45],
          [-39, 23],
          [39, 23],
        ]
    return (
      sites
        .map(([x, y], j) => {
          const a = x < 0 ? -1 : x > 0 ? 1 : 0
          return (
            (full && j >= 2 ? stereo(0, 0, x, y, j === 2, pine) : l(0, 0, x, y, edge, 1.9)) +
            mark(x + 8 * a, y + 5, x < 0 ? 'HO' : 'OH', j === 3 ? pine : brick, 15)
          )
        })
        .join('') +
      out +
      (full ? p('M-57 -53H-65V53H-57M57 -53H65V53H57', edge, 1.9) + txt(74, -47, '−', ink, 17) : '')
    )
  }
  {
    examFigure(
      'C2024-贵州-12',
      '硼酸与水反应生成四羟基合硼酸根，比较两种硼的配位环境',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '25 °C　硼酸的电离平衡') +
            g(75, 110, boronModel(false)) +
            txt(158, 116, '⇌', ink, 23) +
            g(260, 110, boronModel(true)) +
            txt(75, 193, 'B(OH)₃', ink, 15) +
            txt(260, 193, '[B(OH)₄]⁻', ink, 15) +
            txt(180, 230, '反应还有水参与，生成水合氢离子', edge, 14) +
            txt(180, 263, 'Kₐ ＝ 5.8 × 10⁻¹⁰', pine, 16)
          )
        if (i === 1)
          return (
            txt(180, 23, '拆成两步，追踪水合氢离子的来源') +
            txt(180, 70, '2H₂O ⇌ H₃O⁺ ＋ OH⁻', blue, 17) +
            txt(180, 118, 'B(OH)₃ ＋ OH⁻ ⇌ [B(OH)₄]⁻', pine, 16) +
            l(31, 141, 329, 141, edge, 1.6) +
            txt(180, 174, 'B(OH)₃ ＋ 2H₂O', ink, 16) +
            txt(180, 207, '⇌ H₃O⁺ ＋ [B(OH)₄]⁻', ink, 16) +
            txt(180, 255, '硼接受水提供的 OH⁻，促进水电离', pine, 15)
          )
        if (i === 2)
          return (
            txt(180, 23, '估算 0.01 mol/L 硼酸溶液的 pH') +
            txt(180, 64, '令 x ＝ c(H₃O⁺) ≈ c([B(OH)₄]⁻)', edge, 15) +
            txt(91, 122, 'Kₐ ≈', ink, 17) +
            fraction(209, 116, 124, 'x²', '0.01', blue, 16) +
            txt(180, 174, 'x ≈ √(5.8 × 10⁻¹²) mol/L', pine, 17) +
            txt(180, 218, 'pH ≈ 6 − lg√5.8 ＝ 5.62', ink, 16) +
            txt(180, 259, '−lg(ab) ＝ −lg a − lg b', edge, 14)
          )
        return (
          txt(180, 23, '等量酸和盐混合时') +
          shares(26, 53, 308, 41, [
            [1, peach, 'B(OH)₃'],
            [1, mint, '[B(OH)₄]⁻'],
          ]) +
          txt(180, 122, '配制时的物质的量之比为 1 ∶ 1', edge, 14) +
          txt(180, 167, '等量缓冲近似　pH ≈ pKₐ ≈ 9.24', pine, 16) +
          txt(180, 207, '溶液显碱性，c(OH⁻) ＞ c(H⁺)', ink, 15) +
          txt(180, 250, '由电荷守恒　c(Na⁺) ＞ c([B(OH)₄]⁻)', blue, 15)
        )
      },
      [
        [
          '找出接受者',
          '硼原子具有空轨道，可接受氢氧根提供的孤电子对。把水的电离与硼酸结合氢氧根的反应相加，氢氧根抵消。水合氢离子主要来自水的电离。',
        ],
        [
          '检查开方和对数',
          '忽略水本身的微小离子浓度，用弱酸近似式。先对整个乘积开平方，再取负对数。硼酸溶液的氢离子浓度约为每升 2.4 微摩尔。',
        ],
        [
          '核对缓冲溶液',
          '题设硼砂水解产生等量的硼酸和相应钠盐。通常缓冲浓度下，酸与共轭碱的平衡浓度也近似相等，pH 接近 pKₐ。碱性溶液中按电荷守恒，钠离子浓度略大于四羟基合硼酸根浓度。',
        ],
      ],
      281
    )

    examFigure(
      'C2025-天津-12',
      '苹果酸三种形态的分布分数随 pH 变化，读取两个曲线交点',
      (i) => {
        if (i < 2)
          return (
            txt(180, 23, i ? '相邻两种形态等浓度时，pH 等于相应 pKₐ' : '苹果酸记为 H₂A　25 °C') +
            acidPlot({
              range: [0, 10],
              pKa: [3.46, 5.05],
              ticks: [0, 3.46, 5.05, 8],
              marks: [0, 1],
              w: 250,
              labels: [
                [i ? 'H₂A' : '①', 1.7, 28],
                [i ? 'HA⁻' : '②', 4.26, -14],
                [i ? 'A²⁻' : '③', 7.8, 28],
              ],
            }) +
            txt(
              180,
              253,
              i ? 'pKₐ₁ ＝ 3.46　　pKₐ₂ ＝ 5.05' : '两个交点怎样给出两步电离常数？',
              i ? pine : edge,
              15
            )
          )
        if (i === 2)
          return (
            txt(180, 23, '目标　H₂A ＋ A²⁻ ⇌ 2HA⁻') +
            txt(180, 64, '第一步正写　H₂A ⇌ H⁺ ＋ HA⁻', blue, 15) +
            txt(180, 111, '第二步倒写　H⁺ ＋ A²⁻ ⇌ HA⁻', pine, 15) +
            l(31, 139, 329, 139, edge, 1.6) +
            txt(180, 172, '相加后，H⁺ 恰好抵消', edge, 15) +
            txt(70, 222, 'K ＝', ink, 17) +
            fraction(163, 216, 85, 'Kₐ₁', 'Kₐ₂', blue, 17) +
            txt(267, 222, '≈ 38.9', pine, 17)
          )
        return (
          txt(180, 24, '用对数核对指数符号') +
          txt(180, 68, 'lg K ＝ −3.46 − (−5.05) ＝ ＋1.59', ink, 16) +
          txt(180, 112, 'K 大于 1，有利于形成 HA⁻', pine, 16) +
          txt(180, 155, '再从曲线上看 pH ＝ 6 时的次序', edge, 14) +
          plate(67, 202, 'A²⁻', 'jade', 71) +
          txt(118, 207, '＞', edge, 17) +
          plate(178, 202, 'HA⁻', 'azure', 89) +
          txt(240, 207, '＞', edge, 17) +
          plate(294, 202, 'H₂A', 'clay', 77)
        )
      },
      [
        [
          '给两交点配常数',
          'pH 从小到大时，二元酸逐级失去质子。第一个交点对应酸分子和酸式根等浓度，第二个交点对应酸式根和二价酸根等浓度。',
        ],
        [
          '倒写第二步',
          '把两级电离反应组合成题目所给的归中反应。第二步需要倒写，常数取倒数，所以总常数为第一级电离常数除以第二级。',
        ],
        [
          '用对数查错',
          tex`$K=10^{-3.46}/10^{-5.05}=10^{1.59}$，指数为正。另取 pH 为 6，已越过两个交点，二价酸根的浓度最大，未电离的苹果酸分子浓度最小。`,
        ],
      ],
      275
    )
  }
  {
    examFigure(
      'C2025-海南-14',
      '硫酸质量分数与电导率的非单调曲线，找出同一电导率的两种组成',
      (i) => {
        const graph = (show) =>
          txt(180, 23, '303 K　硫酸溶液') +
          ruler(52, 190, 273, 131, '质量分数 / %', '电导率 / (S·cm⁻¹)') +
          [20, 40, 60].map((v) => tick(52 + 2.4 * v, 190, v)).join('') +
          [0.4, 0.8].map((v) => yt(52, 190 - v * 130, v)).join('') +
          p(
            'M52 189C57 165 63 158 66 155C82 120 107 78 132 78S199 131 217 155S239 171 266 173Q283 174 292 189',
            teal,
            2.5
          ) +
          dash(52, 155, 272, 155, blue, 1.5) +
          spot(66, 155, brick) +
          spot(217, 155, brick) +
          mark(80, 170, 'a', brick, 16) +
          mark(228, 147, 'b', brick, 16) +
          (show
            ? dash(66, 155, 66, 190, gray) +
              dash(217, 155, 217, 190, gray) +
              dim(66, 180, 217, 180, brick) +
              mark(139, 172, '组成不同', brick)
            : '')
        if (!i) return graph(false) + txt(180, 246, 'a、b 对应的电导率相同　图线示意趋势', edge, 14)
        if (i === 1) return graph(true) + txt(180, 246, '电导率相同，不能推出 pH 相同', pine, 15)
        return (
          txt(180, 23, '考察质量分数 15% 至 20% 区间') +
          txt(180, 64, '导电取决于带电微粒和迁移能力', edge, 15) +
          plate(79, 116, '离子浓度', 'azure', 112, 39, 15) +
          txt(178, 121, '和', edge, 15) +
          plate(272, 116, '离子迁移能力', 'jade', 143, 39, 15) +
          txt(180, 170, '浓度上升时，每升溶液中的离子可以增多', edge, 14) +
          txt(180, 209, '电离度是电离部分占原总量的比例', pine, 15) +
          txt(180, 246, '电导率升高，不能证明电离度增大', brick, 15)
        )
      },
      [
        [
          '一个读数两种组成',
          '电导率由多种离子共同决定，pH 只反映氢离子的有效浓度。过两点作水平线可以看出，同一电导率可能出现在很不相同的组成下，无法据此判定 pH 相同。',
        ],
        [
          '区分浓度和比例',
          '在上升区间内，单位体积中可迁移的电荷增多，不要求原有酸中发生电离的比例也增大。纯硫酸也能发生分子间的质子转移，存在自偶电离。',
        ],
      ],
      270
    )

    examFigure(
      'C2025-福建-10',
      '六价铬总浓度固定时的三条对数曲线与 P、Q 两个交点',
      (i) => {
        if (i === 0 || i === 2) {
          // Use the total chromium balance to reconstruct the curves. z, y and
          // d denote HCrO4−, CrO4²− and Cr2O7²−. C = z + y + 2d.
          const C = 0.025,
            h = 10 ** 0.2,
            d0 = C / (3 + h),
            k = 1 / (h * h * d0)
          const model = (u) => {
            const a = 10 ** (u - 6.3),
              z = (2 * C) / (1 + a + Math.sqrt((1 + a) ** 2 + 8 * k * C))
            return [k * z * z, a * z, z]
          }
          if (i === 2) {
            const x = (u) => 63 + 312 * (u - 5.8),
              y = (v) => 68 - 171 * (Math.log10(v) + 1.95)
            return (
              txt(180, 23, 'P、Q 附近放大　按图给交点和总量示意', ink, 14) +
              ruler(63, 192, 257, 136, 'pH', 'lg c') +
              [6.1, 6.3].map((v) => tick(x(v), 192, v)).join('') +
              [blue, pine, brick]
                .map((c, j) => curve((u) => [x(u), y(model(u)[j])], 5.8, 6.54, c, 2.35))
                .join('') +
              dash(x(6.1), y(d0), x(6.1), 192, gray) +
              dash(x(6.3), y(model(6.3)[1]), x(6.3), 192, gray) +
              spot(x(6.1), y(d0), ink) +
              spot(x(6.3), y(model(6.3)[1]), ink) +
              mark(161, 150, 'P', blue, 15) +
              mark(217, 80, 'Q', brick, 15) +
              mark(114, 68, 'HCrO₄⁻', brick, 14) +
              mark(302, 58, 'Ⅱ', pine, 15) +
              mark(305, 180, 'Ⅰ', blue, 15) +
              txt(180, 254, 'P 点比较Ⅰ与Ⅱ，Q 点比较Ⅱ与铬酸氢根', pine, 14)
            )
          }
          const x = (u) => 49 + 18.7 * (u - 1),
            y = (v) => 55 - 7.15 * Math.log10(v)
          return (
            txt(180, 22, '总铬浓度 0.025 mol/L　纵轴为浓度的常用对数', ink, 14) +
            ruler(49, 198, 278, 155, 'pH') +
            [0, -5, -10, -15, -20].map((v) => yt(49, 55 - 7.15 * v, v)).join('') +
            [2, 4, 8, 10, 12].map((v) => tick(x(v), 198, v)).join('') +
            [blue, pine, brick]
              .map((c, j) => curve((u) => [x(u), y(model(u)[j])], 1, 14, c, 2.25, 102))
              .join('') +
            mark(291, 161, 'Ⅰ', blue, 16) +
            mark(279, 56, 'Ⅱ', pine, 16) +
            mark(237, 98, 'HCrO₄⁻', brick, 15) +
            dash(x(6.1), y(d0), x(6.1), 198, blue) +
            dash(x(6.3), y(model(6.3)[1]), x(6.3), 198, brick) +
            mark(126, 105, 'P', blue, 15) +
            mark(164, 55, 'Q', brick, 15) +
            txt(180, 255, 'P 点 pH ＝ 6.1　Q 点 pH ＝ 6.3', edge, 15)
          )
        }
        if (i === 1)
          return (
            txt(180, 23, '先看高 pH 端，确定两条曲线') +
            txt(180, 61, 'HCrO₄⁻ ⇌ H⁺ ＋ CrO₄²⁻', pine, 16) +
            txt(180, 99, '2CrO₄²⁻ ＋ 2H⁺ ⇌ Cr₂O₇²⁻ ＋ H₂O', blue, 15) +
            strip(
              124,
              [
                ['pH 升高', '物种', '对应线'],
                ['趋向占优', 'CrO₄²⁻', 'Ⅱ'],
                ['迅速减少', 'Cr₂O₇²⁻', 'Ⅰ'],
              ],
              [109, 109, 87],
              (a, b) => a === 1 && b === 1,
              30,
              15
            ) +
            txt(180, 253, 'Q 点　c(HCrO₄⁻) ＝ c(CrO₄²⁻)', pine, 15)
          )
        if (i === 3)
          return (
            txt(180, 24, '由 Q 求常数，再回到 P') +
            txt(180, 68, 'Q 点　pKₐ ＝ pH ＝ 6.3', pine, 16) +
            txt(180, 112, 'P 点　令 c(Cr₂O₇²⁻) ＝ c(CrO₄²⁻) ＝ x', blue, 15) +
            fraction(90, 171, 129, 'c(HCrO₄⁻)', 'x', blue, 16) +
            txt(169, 177, '＝', ink, 16) +
            fraction(227, 171, 74, 'c(H⁺)', 'Kₐ', pine, 16) +
            txt(306, 177, '≈ 1.58', ink, 15) +
            txt(180, 238, '浓度比的对数为 6.3 − 6.1 ＝ 0.2', edge, 15)
          )
        return (
          txt(180, 23, '按铬原子数守恒　浓度单位 mol/L') +
          strip(
            46,
            [
              ['含铬微粒', '每个含铬数', '贡献的铬浓度'],
              ['CrO₄²⁻', '1', 'x'],
              ['Cr₂O₇²⁻', '2', '2x'],
              ['HCrO₄⁻', '1', '≈ 1.58x'],
            ],
            [104, 106, 118],
            (a) => a === 2,
            31,
            14
          ) +
          txt(180, 205, '合计　(3 ＋ 1.58)x ≈ 0.025', edge, 15) +
          txt(180, 246, 'x ≈ 5.45 × 10⁻³ mol/L', pine, 17)
        )
      },
      [
        [
          '识别铬酸根',
          'pH 升高时，铬酸氢根更易失去质子，重铬酸根转向铬酸根。Ⅱ对应铬酸根，Ⅰ对应重铬酸根。P、Q 在总图上很近，要分别读数。',
        ],
        [
          '放大相交处',
          '放大两条虚线之间的区域，可见铬酸根浓度先追上重铬酸根，再追上铬酸氢根。纵坐标相等，所表示的两种微粒浓度就相等。',
        ],
        [
          '区分两个交点',
          tex`Q 点为酸与共轭碱等浓，给出 $K_a=10^{-6.3}$。P 点是两种二价阴离子等浓。由电离常数得到 $c(\ce{HCrO4-})=10^{0.2}x$。`,
        ],
        [
          '重铬酸根计两次',
          tex`计算铬的总浓度时，每个重铬酸根贡献两个铬原子。故 $x=0.025/(3+10^{0.2})\ \mathrm{mol/L}$。式中的 3 来自铬酸根的一份和重铬酸根的两份。`,
        ],
      ],
      277
    )

    examFigure(
      'C2026-广西-14',
      '固定 pH 后，四条含硼微粒分布曲线随游离氟离子浓度变化',
      (i) => {
        if (!i)
          return (
            txt(180, 24, 'pH ＝ 3　横轴 x ＝ lg c(F⁻)') +
            strip(
              47,
              [
                ['相交的曲线', 'x', '共同分数'],
                ['s 和 i', '−2.6', '0.39'],
                ['s 和 k', '−2.5', '0.28'],
                ['i 和 k', '−2.3', '0.45'],
              ],
              [118, 87, 117],
              () => false,
              32,
              14
            ) +
            txt(180, 211, 's 从高到低，k 从低到高，i 在中间出现峰值', edge, 14) +
            txt(180, 250, '另一条曲线 j 对应 BF₂(OH)₂⁻', pine, 15)
          )
        if (i === 1)
          return (
            txt(180, 23, '取两种端点物种的交点') +
            ruler(54, 193, 265, 134, 'lg c(F⁻)', '分布分数') +
            yt(54, 71, 1) +
            yt(54, 159, 0.28) +
            p('M55 71C110 72 117 104 139 159C151 189 159 193 257 193', brick, 2.4) +
            p('M57 193C110 193 119 190 139 159S201 78 299 72', pine, 2.5) +
            dash(54, 159, 139, 159, gray) +
            dash(139, 159, 139, 193, gray) +
            spot(139, 159, ink) +
            tick(139, 193, '−2.5') +
            mark(162, 67, 's　B(OH)₃', brick, 14) +
            mark(253, 131, 'k　BF₄⁻', pine, 15) +
            txt(180, 250, '只画 s、k 两线趋势，交点处两者浓度相等', edge, 14)
          )
        if (i === 2)
          return (
            txt(180, 24, '总反应的计量数就是浓度的指数') +
            txt(180, 68, 'B(OH)₃ ＋ 3H⁺ ＋ 4F⁻ ⇌ BF₄⁻ ＋ 3H₂O', ink, 15) +
            txt(40, 136, 'K ＝', ink, 17) +
            fraction(201, 130, 245, 'c(BF₄⁻)', 'c[B(OH)₃] c³(H⁺) c⁴(F⁻)', pine, 16) +
            txt(180, 191, '交点消去两种含硼微粒的浓度', edge, 15) +
            txt(180, 239, 'K ＝ 1 / [c³(H⁺) c⁴(F⁻)]', ink, 17)
          )
        return (
          txt(180, 24, '取对数，乘方化为乘法') +
          strip(
            51,
            [
              ['项目', 'lg c', '分母次数', '对 lg K 的贡献'],
              ['H⁺', '−3', '3', '＋9'],
              ['F⁻', '−2.5', '4', '＋10'],
            ],
            [64, 67, 82, 117],
            (a, b) => a && b === 3,
            34,
            14
          ) +
          txt(180, 197, 'lg K ≈ −3 × (−3) − 4 × (−2.5)', ink, 16) +
          txt(180, 243, '＝ 19　　K ≈ 10¹⁹', pine, 18)
        )
      },
      [
        [
          '识别端点',
          '游离氟离子很少时，硼主要以硼酸存在。增加氟离子，含氟最多的四氟硼酸根占比增大。两者为 s、k 两线，交点处各占 0.28，余量属于另外两种形态。',
        ],
        [
          '消去等浓度项',
          '水平坐标给出的是游离氟离子浓度的对数，不能用加入的氟化钠总量代替。水是溶剂，平衡常数式不写水的浓度。',
        ],
        [
          '看清分母负号',
          '在交点处，氢离子浓度的常用对数为 −3，游离氟离子为 −2.5。它们均位于分母，因此对平衡常数取对数时两项都要变号。',
        ],
      ],
      271
    )
  }
  {
    examFigure(
      'C2026-河南-14',
      '多元酸配位体系中两个浓度比的对数直线，在 M 点相交',
      (i) => {
        if (!i) {
          const x = (u) => 58 + 38 * (u - 5),
            y = (v) => 130 - 12 * v
          return (
            txt(180, 23, '截取题图的两条直线　纵坐标为 lg R') +
            ruler(58, 202, 268, 151, 'pH', 'lg R') +
            [-4, 0, 4].map((v) => yt(58, y(v), v)).join('') +
            dash(58, 130, x(11), 130, edge) +
            l(x(5), y(1.16), x(11), y(-4.84), blue, 2.5) +
            l(x(5.41), y(5.6), x(11), y(-5.58), pine, 2.5) +
            spot(x(6.16), 130, blue) +
            spot(x(8.21), 130, pine) +
            spot(x(10.26), y(-4.1), ink) +
            mark(x(6.16), 110, '6.16', blue, 15) +
            mark(x(8.21) + 19, 116, '8.21', pine, 15) +
            mark(287, 169, 'M', ink, 16) +
            [5, 7, 9, 11].map((v) => tick(x(v), 202, v)).join('') +
            txt(180, 260, '分别用两个零点定位斜率不同的直线', edge, 14)
          )
        }
        if (i === 1)
          return (
            txt(180, 23, '看浓度比中的氢原子数之差') +
            txt(180, 64, 'H₂Y²⁻ ⇌ H⁺ ＋ HY³⁻', blue, 16) +
            txt(180, 100, 'HY³⁻ ⇌ H⁺ ＋ Y⁴⁻', pine, 16) +
            strip(
              119,
              [
                ['R', '正比于', 'lg R 斜率'],
                ['c(H₂Y²⁻) / c(HY³⁻)', 'c(H⁺)', '−1'],
                ['c(H₂Y²⁻) / c(Y⁴⁻)', 'c²(H⁺)', '−2'],
              ],
              [161, 82, 86],
              (a, b) => a && b === 2,
              32,
              14
            ) +
            txt(180, 253, 'lg c(H⁺) ＝ −pH，因此两条斜率均为负', edge, 14)
          )
        return (
          txt(180, 22, '设横坐标 x ＝ pH，纵坐标 y ＝ lg R') +
          txt(180, 66, '过 (6.16, 0)　y ＝ 6.16 − x', blue, 16) +
          txt(180, 108, '过 (8.21, 0)　y ＝ 2(8.21 − x)', pine, 16) +
          txt(180, 151, 'M 点　6.16 − x ＝ 16.42 − 2x', ink, 16) +
          plate(180, 199, 'x ＝ 10.26　　y ＝ −4.10', 'ochre', 248, 41, 16) +
          txt(180, 255, '该交点无需使用缺失的投料条件', edge, 14)
        )
      },
      [
        [
          '判断直线斜率',
          '比较相邻的两级形态，浓度比与氢离子浓度成正比。再跨过一级，浓度比与氢离子浓度的平方成正比。取对数后，较陡的下降直线对应第二个比值。',
        ],
        [
          '用零点定截距',
          '斜率和一个零点可以确定一条直线。将两条直线的纵坐标相等作为方程求解，最后把横坐标代回任意一式。题面投料信息有缺项，不影响此问。',
        ],
      ],
      281
    )

    examFigure(
      'C2026-浙江（1月）-13',
      '硼酸片层的局部连接及水溶液中硼的成键方式',
      (i) => {
        if (!i) {
          const atoms = [
            [88, 111, 'B'],
            [47, 111, 'O'],
            [31, 85, 'H'],
            [126, 89, 'O'],
            [149, 102, 'H'],
            [126, 133, 'O'],
            [126, 158, 'H'],
            [274, 133, 'B'],
            [233, 133, 'O'],
            [218, 159, 'H'],
            [311, 111, 'O'],
            [311, 85, 'H'],
            [311, 155, 'O'],
            [311, 183, 'H'],
          ]
          return (
            txt(180, 24, '硼酸晶体的片层局部　每个 B 连三个 O') +
            skeletal(atoms, [
              [0, 1],
              [1, 2],
              [0, 3],
              [3, 4],
              [0, 5],
              [5, 6],
              [7, 8],
              [8, 9],
              [7, 10],
              [10, 11],
              [7, 12],
              [12, 13],
            ]) +
            dash(161, 106, 222, 129, teal, 2.1, '4 4') +
            dash(126, 170, 126, 193, teal, 2.1, '4 4') +
            dash(311, 75, 311, 48, teal, 2.1, '4 4') +
            txt(180, 223, '题设硼酸为一元弱酸', edge, 15) +
            txt(180, 255, '晶体中的虚线和溶液中的成键有何区别？', pine, 14)
          )
        }
        if (i === 1)
          return (
            txt(180, 22, '分子之间的氢键与分子内的共价键') +
            skeletal(
              [
                [58, 85, 'O'],
                [131, 85, 'H'],
                [254, 85, 'O'],
              ],
              [[0, 1]]
            ) +
            dash(145, 85, 241, 85, pine, 2.5, '5 4') +
            mark(96, 65, '共价键', edge, 14) +
            mark(196, 65, '氢键', pine, 14) +
            txt(180, 143, 'H₃BO₃ 分子中，硼形成 3 个 σ 键', ink, 15) +
            g(80, 206, boronModel(false), 0, 0.87) +
            txt(240, 199, '平面三角形', pine, 16) +
            txt(240, 235, '硼还有空轨道', edge, 15)
          )
        return (
          txt(180, 23, '水中　硼接受 OH⁻ 的孤电子对') +
          g(79, 106, boronModel(false)) +
          arrow(145, 108, 183, 108, pine, 2.1) +
          mark(165, 88, 'OH⁻', pine, 15) +
          g(263, 106, boronModel(true)) +
          txt(180, 196, 'B(OH)₃ ＋ H₂O ⇌ [B(OH)₄]⁻ ＋ H⁺', ink, 15) +
          txt(180, 233, '这一步生成四配位的硼', pine, 15) +
          txt(180, 260, '不能照搬一般一元酸直接失去质子的写法', edge, 14)
        )
      },
      [
        [
          '从片层看到分子',
          '硼酸分子间存在氢键和范德华力。分子内的硼与三个氧以共价键相连，硼周围仍有可接受电子对的空轨道。',
        ],
        [
          '按结合氢氧根理解',
          '进入水中，硼与氢氧根形成新的配位键，促进水电离。图中氢离子采用简写。原选项有“乙酸”与配套解析“乙醇”的文字差异，此处只辨析电离式。',
        ],
      ],
      280
    )

    examFigure(
      'C2026-浙江（6月）-15',
      '两种一元弱酸的总浓度不变，通过指定配比定位 pH 曲线',
      (i) => {
        const q = (x, y) => txt(x, y, '浓度单位 mol/L', edge, 14)
        if (!i)
          return (
            txt(180, 23, '25 °C　HX 与 HY 的起始总浓度为 1.0 mol/L', ink, 14) +
            strip(
              43,
              [
                ['酸', 'HX', 'HY'],
                ['Kₐ', '1.6 × 10⁻⁷', '1.6 × 10⁻⁵'],
              ],
              [66, 124, 123],
              () => false,
              31,
              15
            ) +
            [2, 6, 8]
              .map((n, j) =>
                shares(38, 125 + 39 * j, 284, 31, [
                  [n, mint, 'HX'],
                  [10 - n, '#c4d3f6', 'HY'],
                ])
              )
              .join('') +
            txt(180, 264, 'HX 从 0.2 增至 0.8 时，HY 从 0.8 降至 0.2', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, '挑一个便于读数的配比') +
            shares(34, 50, 292, 38, [
              [0.6, mint, 'HX　0.6'],
              [0.4, '#c4d3f6', 'HY　0.4'],
            ]) +
            q(180, 113) +
            strip(
              130,
              [
                ['酸', 'Kₐ × 初始浓度', '相对大小'],
                ['HX', '9.6 × 10⁻⁸', '较小'],
                ['HY', '6.4 × 10⁻⁶', '主导'],
              ],
              [67, 150, 97],
              (a) => a === 2,
              32,
              14
            ) +
            txt(180, 261, '估算时先只考虑 HY 的电离', pine, 15)
          )
        if (i === 2)
          return (
            txt(180, 24, '用强一些的弱酸估算') +
            txt(180, 66, 'c(H⁺) ≈ √(1.6 × 10⁻⁵ × 0.4)', blue, 16) +
            txt(180, 110, '≈ 2.53 × 10⁻³ mol/L', pine, 17) +
            txt(180, 153, 'pH ≈ 3 − lg 2.53 ≈ 2.60', ink, 17) +
            txt(180, 202, 'HX 的电离受已有 H⁺ 抑制', edge, 15) +
            txt(180, 246, '无需把两种酸单独溶解时的 c(H⁺) 相加', edge, 14)
          )
        const x = (v) => 48 + (v - 0.2) * 383,
          y = (t) => 192 - 296 * (t - 2.4)
        const ph = (u) =>
          chargeRoot((h) => h - 1e-14 / h - (u * 1.6e-7) / (h + 1.6e-7) - ((1 - u) * 1.6e-5) / (h + 1.6e-5))
        return (
          txt(180, 22, '按两种酸共同电离估算　对应题图Ⅱ') +
          ruler(48, 192, 271, 135, '', 'pH') +
          [2.5, 2.6, 2.8].map((t) => yt(48, y(t), t.toFixed(1))).join('') +
          [0.2, 0.4, 0.6, 0.8].map((v) => tick(x(v), 192, v)).join('') +
          curve((v) => [x(v), y(ph(v))], 0.2, 0.8, teal, 2.6, 77) +
          dash(x(0.6), y(ph(0.6)), x(0.6), 192, gray) +
          dash(48, y(ph(0.6)), x(0.6), y(ph(0.6)), gray) +
          spot(x(0.6), y(ph(0.6)), brick) +
          mark(168, 109, '(0.6, 2.60)', brick, 15) +
          txt(180, 241, '横轴为 HX 起始浓度 / (mol·L⁻¹)', edge, 14) +
          txt(180, 269, '换成更弱的酸，pH 逐步升高', pine, 15)
        )
      },
      [
        [
          '选取关键点',
          '在 HX 为 0.6 mol/L、HY 为 0.4 mol/L 时，两种酸浓度接近，但 HY 的电离常数是 HX 的 100 倍。要估计 pH，可先比较各自电离常数与浓度的乘积。',
        ],
        [
          '抓住主导电离',
          '两种弱酸共处于同一份溶液，共用同一个氢离子浓度。较强的 HY 贡献主要部分，用弱酸的开平方公式估算，足以区分备选曲线。',
        ],
        [
          '用读数核对曲线',
          '回到原图，在 HX 为 0.6 mol/L 处找纵坐标接近 2.60 的曲线。本图按两种弱酸的电离常数、物料守恒和电荷守恒绘出变化趋势。',
        ],
      ],
      289
    )
  }
  {
    examFigure(
      'C2026-甘肃-14',
      '三元酸的三种阴离子分布和金属离子逐级配位，比较相邻交点',
      (i) => {
        const plot = (show) =>
          acidPlot({
            range: [0, 14],
            pKa: [2.5, 11.7],
            ticks: [0, 2.5, show ? 7.1 : 7, 11.7],
            labels: [
              ['H₂L⁻', 1.13, 25],
              ['HL²⁻', 7, 26],
              ['L³⁻', 13, 27],
            ],
            marks: [0, 1],
          }) +
          (show
            ? dash(51 + (245 * 7.1) / 14, 116, 51 + (245 * 7.1) / 14, 194, gray) +
              dim(51 + (245 * 2.5) / 14, 160, 51 + (245 * 11.7) / 14, 160, blue) +
              mark(175, 148, '中点 7.10', blue, 15)
            : '')
        if (!i)
          return (
            txt(180, 23, '图 a　分母只计三种阴离子的浓度之和') +
            plot(false) +
            txt(180, 249, '两端形态在 pH ＝ 7.00 时是否等浓度？', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 23, 'H₂L⁻ 连续失去两个质子') +
            txt(180, 66, 'H₂L⁻ ⇌ HL²⁻ ＋ H⁺　pKₐ₂ ＝ 2.50', blue, 16) +
            txt(180, 107, 'HL²⁻ ⇌ L³⁻ ＋ H⁺　pKₐ₃ ＝ 11.70', pine, 16) +
            l(25, 133, 335, 133, edge, 1.5) +
            txt(80, 192, 'Kₐ₂ Kₐ₃ ＝', ink, 16) +
            fraction(229, 186, 151, 'c²(H⁺) c(L³⁻)', 'c(H₂L⁻)', blue, 16) +
            txt(180, 253, '若两端等浓度，就有 c²(H⁺) ＝ Kₐ₂ Kₐ₃', edge, 14)
          )
        if (i === 2)
          return (
            txt(180, 23, '等浓度需要 pH ＝ (2.50 ＋ 11.70) / 2') +
            plot(true) +
            txt(180, 253, '7.00 略偏左　H₂L⁻ 比 L³⁻ 多', pine, 15)
          )
        if (i === 3) {
          const x = (u) => 48 + 22 * u,
            y = (u) => 195 - 8 * u
          const distribution = (u) => {
            const [, , a] = acidFractions(u, [2.5, 11.7])
            const free = 0.1 * a,
              q = free * 10 ** 9.52,
              r = q * free * 10 ** 6.93
            const m = 0.001 / (1 + q + r)
            return [m, m * q, m * r, free].map((t) => -Math.log10(t))
          }
          return (
            txt(180, 23, '图 b　负对数越小，浓度越大', ink, 15) +
            ruler(48, 195, 273, 138, 'pH', '−lg c') +
            yt(48, y(3), 3) +
            yt(48, y(9.52), 9.52) +
            [5.77, 10].map((u) => tick(x(u), 195, u)).join('') +
            [blue, brick, pine, plum]
              .map((c, j) => curve((u) => [x(u), y(distribution(u)[j])], 0, 11, c, 2.3, 109))
              .join('') +
            dash(x(5.77), 195, x(5.77), y(3.3), gray) +
            spot(x(5.77), y(3.3), ink) +
            mark(238, 65, 'M²⁺', blue, 15) +
            mark(103, 76, '[ML₂]⁴⁻', pine, 15) +
            mark(251, 148, '[ML]⁻', brick, 15) +
            mark(115, 108, 'L³⁻', plum, 15) +
            txt(180, 251, 'pH ＝ 5.77　两种配离子等浓度', pine, 15)
          )
        }
        return (
          txt(180, 23, '[ML]⁻ ＋ L³⁻ ⇌ [ML₂]⁴⁻') +
          txt(70, 86, 'K₂ ＝', ink, 16) +
          fraction(216, 80, 190, 'c([ML₂]⁴⁻)', 'c([ML]⁻) c(L³⁻)', blue, 16) +
          txt(180, 139, '两种配离子等浓度，K₂ ＝ 1 / c(L³⁻)', edge, 15) +
          txt(180, 180, '此时游离配体以 HL²⁻ 为主，约 0.10 mol/L', edge, 14) +
          txt(180, 220, '−lg c(L³⁻) ≈ 1 ＋ 11.70 − 5.77', pine, 16) +
          txt(180, 257, '故 lg K₂ ≈ 6.93', pine, 16)
        )
      },
      [
        [
          '两步相加',
          '两个交点依次给出第二、三级电离常数。将两步常数相乘，酸式根的中间形态抵消，氢离子浓度的指数变为 2。',
        ],
        [
          '看微小浓度差',
          tex`两端等量的条件是 pH 等于两交点横坐标的平均数。pH 为 7.00 时，$c(\ce{L^3-})/c(\ce{H2L-})=10^{-0.20}<1$。虽然二者都很少，却并不相等。`,
        ],
        [
          '切换纵轴',
          '图 b 的纵轴与浓度变化方向相反。pH 升高，游离三价配体增多，高配位数的配离子占比增大。按配体远过量近似绘图，读出两个配离子的相交位置。',
        ],
        [
          '反求逐级稳定常数',
          '配体总浓度远大于金属总浓度，在 pH 约为 5.77 处，可近似用总配体浓度代替二价酸式根浓度。再由第三级电离常数求三价配体的浓度，取倒数即得第二级稳定常数。',
        ],
      ],
      279
    )

    examFigure(
      'C2026-陕晋青宁-6',
      '由羟胺的原子连接方式考察成键、碱性及与溴化银反应的守恒关系',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '羟胺 NH₂OH　平面连接示意') +
            skeletal(
              [
                [131, 106, 'N', pine],
                [224, 106, 'O'],
                [72, 64, 'H'],
                [72, 148, 'H'],
                [246, 175, 'H'],
              ],
              [
                [0, 1],
                [0, 2],
                [0, 3],
                [1, 4],
              ],
              ink,
              20
            ) +
            txt(180, 211, '题给性质　弱碱性、还原性', edge, 15) +
            txt(180, 251, '成键电子与孤电子对分别在哪里？', pine, 15)
          )
        if (i === 1)
          return (
            txt(180, 23, '观察氮原子周围的电子对') +
            skeletal(
              [
                [132, 114, 'N', pine],
                [220, 114, 'O'],
                [239, 176, 'H'],
              ],
              [
                [0, 1],
                [1, 2],
              ],
              ink,
              20
            ) +
            stereo(123, 121, 67, 157, true) +
            stereo(121, 111, 54, 102, false) +
            txt(57, 177, 'H', ink, 18) +
            txt(36, 108, 'H', ink, 18) +
            o(215, 92, 2.8, brick) +
            o(225, 92, 2.8, brick) +
            o(241, 111, 2.8, brick) +
            o(243, 121, 2.8, brick) +
            o(126, 91, 3.2, pine) +
            o(138, 91, 3.2, pine) +
            mark(133, 70, '孤电子对', pine, 15) +
            txt(180, 207, '2 个 N—H，1 个 N—O，1 个 O—H', ink, 15) +
            txt(180, 248, '共 4 个 σ 键　氮周围为三角锥形', edge, 15)
          )
        if (i === 2)
          return (
            txt(180, 23, '氮上的孤电子对可以结合质子') +
            protonHandoff(27, 45, 306, 'H₂O', 'NH₂OH') +
            txt(80, 124, 'OH⁻', blue, 17) +
            txt(278, 124, 'NH₃OH⁺', pine, 17) +
            txt(180, 179, 'NH₂OH ＋ H₂O ⇌ NH₃OH⁺ ＋ OH⁻', ink, 16) +
            txt(180, 233, '生成 OH⁻，水溶液显弱碱性', pine, 16)
          )
        return (
          txt(180, 23, 'AgBr 是难溶固体，离子方程式中不拆分') +
          strip(
            47,
            [
              ['元素', '原价态', '产物价态', '电子转移'],
              ['2 N', '−1', '0', '共失 2e⁻'],
              ['2 Ag', '＋1', '0', '共得 2e⁻'],
            ],
            [69, 77, 85, 93],
            (a, b) => a && b === 3,
            31,
            14
          ) +
          txt(180, 180, '2NH₂OH ＋ 2AgBr', ink, 16) +
          txt(180, 213, '→ 2Ag ＋ N₂↑ ＋ 2H⁺ ＋ 2H₂O ＋ 2Br⁻', ink, 15) +
          txt(180, 252, '别漏掉转入溶液的 Br⁻', pine, 15)
        )
      },
      [
        [
          '逐根数单键',
          '羟胺的四条单键都是 σ 键。氮与两个氢和一个氧成键，另有一对孤电子。氮周围的三个成键方向构成三角锥形，所有原子不共面。',
        ],
        [
          '用质子转移解释碱性',
          '水给出一个质子后留下氢氧根。羟胺的氮接受这个质子，生成带一个单位正电荷的离子。两边氢原子数和总电荷都守恒。',
        ],
        [
          '同时检查物态和电荷',
          '羟胺中的氮从 −1 价升到 0 价，银从 ＋1 价降到 0 价。反应物里的溴化银保留化学式，产物里的溴离子应明确写出。',
        ],
      ],
      273
    )
  }

})()
