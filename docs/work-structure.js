'use strict'
// The island laboratory notebooks. A question receives its own unannotated
// view. Only a submitted attempt can add the working or the final result.
;(() => {
  const {
    ink,
    edge,
    gray,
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
    warm,
    honey,
    sun,
    plum,
    lilac,
    light,
    rep,
    p,
    l,
    o,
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
    pal,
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
    ellipse,
  } = islandInk
  const tex = String.raw
  // Unicode supplies subscript a, h and p, but no subscript w.
  const txt = (x, y, text, color = ink, size = 15) =>
    t(x, y, text, color, size, 'middle', 620).replace(
      /K_(w|sp)/g,
      'K<tspan font-size="79%" baseline-shift="-25%">$1</tspan>'
    )
  const sup = (n) =>
    String(n)
      .split('')
      .map((c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]))
      .join('')
  const desc = (s) => '<desc>' + esc(s) + '</desc>'

  // Recessed labels and brass retaining screws. The glyphs stay on the
  // same coordinate system as the data, outside the pixel-snapped groups.
  const screw = (x, y) =>
    crisp(
      r(x - 2, y - 2, 5, 5, ink) +
        r(x - 1, y - 1, 3, 3, honey) +
        r(x - 1, y, 3, 1, '#6f5037') +
        r(x - 1, y - 1, 2, 1, '#fff2af')
    )
  const lcd = (cx, cy, w, msg, color = ink, size = 15) =>
    crisp(chip(cx - w / 2, cy - 12, w, 24, color) + r(cx - w / 2 + 2, cy - 11, w - 4, 1, '#8ebdb1')) +
    txt(cx, cy + 5, msg, ivory, size)
  function badge(cx, cy, symbol, caption = '', color = 'slate', w = 70, h = 57) {
    const [wall, lowlit, , flash, paper] = pal(color)
    const left = cx - w / 2,
      top = cy - h / 2
    return (
      panel(left, top, w, h, color, 4) +
      crisp(
        chip(left + 5, top + 5, w - 11, h - 11, wall) +
          chip(left + 6, top + 6, w - 13, h - 13, ivory) +
          r(left + 7, top + 6, w - 15, 2, paper) +
          r(left + 7, top + 8, 3, h - 18, paper) +
          r(left + w - 10, top + 7, 2, h - 15, flash) +
          r(left + w - 12, top + h - 11, 2, 3, lowlit)
      ) +
      txt(cx, cy + (caption ? -5 : 6), symbol, wall, caption && h < 60 ? 17 : 19) +
      (caption ? txt(cx, cy + 16, caption, wall, 14) : '')
    )
  }

  function strip(x, y, width, rows, values, accent = () => false, height = 29) {
    const total = values.reduce((a, b) => a + b, 0)
    const widths = values.map((n) => (n * width) / total)
    return rows
      .map((row, i) => {
        let at = x
        return row
          .map((item, j) => {
            const w = widths[j],
              emph = accent(i, j)
            const even = i % 2 === 0
            const bg = emph ? '#ffe9bf' : !i ? '#d5e7df' : even ? '#ebf3ee' : ivory
            const text = emph ? '#923917' : !i ? pine : ink
            const cell =
              r(at, y + i * height, w, height, bg) +
              r(at, y + (i + 1) * height - 1, w, 1, '#b5d4cb') +
              txt(at + w / 2, y + (i + 0.5) * height + 5, item, text, 15)
            at += w
            return cell
          })
          .join('')
      })
      .join('')
  }

  // Read the liquid depth *between* the glass walls. The annotations
  // identify the amount and concentration. Blue edging models the glass.
  function measure(cx, base, w, h, volume, capacity, inside = '', wash = '#e0f4f2', steps = 5) {
    const x = cx - w / 2,
      y = base - h,
      level = base - (h * volume) / capacity
    return group(
      panel(x - 8, base, w + 16, 8, 'slate') +
        crisp(r(x - 2, y, w + 4, h, ink) + r(x, y, w, h, '#f5fbff') + r(x, y, w, 2, '#accaca')) +
        r(x, level, w, base - level, wash) +
        l(x, level, x + w, level, '#438597', 1.7) +
        inside +
        crisp(
          r(x + 1, y, 2, h, '#90b1b9') +
            r(x + 4, y + 3, 2, h - 11, white) +
            r(x + w - 4, y, 4, h, '#547d853f') +
            r(x + w - 3, y, 1, h, '#78aeb3') +
            r(x - 5, y - 3, w + 10, 4, ink) +
            r(x - 4, y - 2, w + 8, 1, ivory) +
            r(x - 2, base, w + 3, 2, ink)
        ) +
        rep(steps, (k) => {
          const yy = base - ((k + 1) * h) / steps
          return l(x + w - (k % 2 ? 13 : 8), yy, x + w - 1, yy, edge, 1.4)
        }),
      'data-volume="' + volume + '" data-capacity="' + capacity + '"'
    )
  }
  // Side elevation of a pressure cell. For constant cross section the
  // visible gas depth and the volume scale by the same factor.
  function tank(cx, base, w, depth, h, inside = '', moving = true, medium = '#e8f6f5') {
    const x = cx - w / 2,
      top = base - h,
      y = base - depth
    return group(
      panel(x - 8, base, w + 16, 9, 'slate', 3) +
        crisp(
          r(x - 4, top, w + 8, h, '#2a555a') +
            r(x, top, w, h, '#f3f5ec') +
            r(x + 1, top, 2, h, '#9dc4c6') +
            r(x + w - 4, top, 3, h, '#99bdc0') +
            r(x, base, w, 2, ink)
        ) +
        r(x, y, w, depth, medium) +
        crisp(
          r(x + 1, y, 2, depth, '#82b7bc') +
            r(x + 5, y + 2, 2, depth - 5, white) +
            r(x + w - 7, y, 7, depth, '#658a9835') +
            r(x + w - 4, y, 2, depth, '#62939b')
        ) +
        inside +
        (moving
          ? crisp(
              r(cx - 5, top - 18, 10, y - top + 18, ink) +
                r(cx - 3, top - 18, 6, y - top + 18, '#6d999e') +
                r(cx - 2, top - 18, 2, y - top + 18, ivory)
            ) +
            panel(cx - 20, top - 23, 40, 8, 'slate') +
            panel(x, y - 11, w, 11, 'ochre') +
            r(x, y - 2, w, 2, ink) +
            crisp(r(x - 7, top - 2, 6, 5, ink) + r(x + w + 1, top - 2, 6, 5, ink))
          : panel(x - 8, y - 12, w + 16, 12, 'slate') + screw(x + 6, y - 6) + screw(x + w - 6, y - 6)) +
        screw(x + 5, base + 4) +
        screw(x + w - 5, base + 4),
      'data-depth="' + depth + '" data-chamber="' + w + '"'
    )
  }
  function sensor(cx, y, w, reading, color = 'jade') {
    return panel(cx - w / 2, y - 18, w, 36, color, 4) + lcd(cx, y, w - 13, reading, ink, 15)
  }
  // Full scale is the same in each pair of instruments.
  function gauge(cx, cy, radius, ratio, hot = false) {
    const point = (k, len) => {
      const a = Math.PI * (0.75 + 1.5 * k)
      return [cx + len * Math.cos(a), cy + len * Math.sin(a)]
    }
    const n = 15,
      needle = hot ? brick : teal
    return group(
      crisp(
        o(cx, cy, radius, '#18384a', ink, 1) +
          o(cx, cy - 1, radius - 2, '#7d9e9b', ink, 2) +
          o(cx, cy - 2, radius - 4, '#e3c27d', ink, 1) +
          o(cx, cy, radius - 6, ivory, edge, 1.6)
      ) +
        rep(n + 1, (k) =>
          l(...point(k / n, radius - (k % 5 ? 11 : 15)), ...point(k / n, radius - 8), ink, k % 5 ? 1.3 : 2.2)
        ) +
        arrow(cx, cy, ...point(ratio, radius - 12), needle, 2.6, 8) +
        o(cx, cy, 4.1, honey, ink, 1.6) +
        o(cx - 1, cy - 1, 1.1, ivory, 'none', 0),
      'data-fraction="' + ratio + '"'
    )
  }

  function partition(x, y, w, labels, weights, colors) {
    let offset = x
    const sum = weights.reduce((a, b) => a + b, 0)
    return (
      panel(x - 6, y - 6, w + 12, 51, 'slate', 4) +
      labels
        .map((msg, j) => {
          const size = (w * weights[j]) / sum
          const block =
            r(offset, y, size, 39, ink) +
            r(offset + 1, y + 1, size - 2, 37, colors[j]) +
            r(offset + 3, y + 3, size - 6, 2, white) +
            txt(offset + size / 2, y + 25, msg, ink)
          offset += size
          return block
        })
        .join('')
    )
  }

  {
    function recipe(i) {
      const sameC = i === 2
      const sameT = i === 1
      const stock = sameC ? 10 : 20
      const sec = [9, 18, 18][i]
      return (
        txt(180, 22, '收集 12 mL 氧气　示例数据') +
        rep(2, (j) => {
          const x = 94 + j * 172,
            temp = j && !sameT ? 30 : 20
          const raw = j ? stock : 10
          return (
            measure(x - 42, 108, 39, 65, 30, 40, '', undefined, 4) +
            sensor(x + 26, 67, 89, temp + ' °C', temp === 30 ? 'ochre' : 'slate') +
            txt(x + 26, 109, (j ? sec : 36) + ' s', pine, 17) +
            txt(x, 145, (j ? '乙' : '甲') + '　原液 ' + raw + ' mL') +
            txt(x, 170, '加水 ' + (30 - raw) + ' mL', edge)
          )
        }) +
        split(180, 39, 140) +
        txt(
          180,
          205,
          ['浓度和温度同时改变', '同温度、等体积，只改起始浓度', '同浓度、等体积，只改温度'][i],
          brick,
          15
        )
      )
    }
    fieldFigure(
      'C10-1',
      '产气用时变了，先找出改变了哪些条件',
      tex`同一瓶过氧化氢原液配成两份 $30\ \mathrm{mL}$ 溶液。催化剂、搅拌等条件相同，产气量均换算到同一温压。乙更快，但浓度与反应温度都改变了，暂不能单独归因。`,
      recipe,
      [
        ['两项都变'],
        [
          '只改浓度',
          tex`两组都在 $20\ ^\circ\mathrm C$ 反应。乙用的原液是甲的两倍，总体积相等，所以乙的起始浓度是甲的两倍。相同产气量用时更短，说明这段平均产气速率更大。`,
        ],
        [
          '只改温度',
          '两组用相同体积的原液和水，仅改变反应温度。比较同样少量气体的收集时间可以估计初期快慢。精确比较初速率时，应读产气量随时间变化曲线在起点的切线斜率。',
        ],
      ],
      220
    )

    const bond = (x1, y1, x2, y2) => l(x1, y1, x2, y2, edge, 3)
    const nitrogen = (x, y) => ball(x, y, 10, 'azure')
    const hydrogen = (x, y) => ball(x, y, 6, 'ochre')
    function ammonia(x, y) {
      return (
        rep(3, (j) => {
          const [u, v] = xy(x, y, 17, j * 120 - 90)
          return bond(x, y, u, v) + hydrogen(u, v)
        }) + nitrogen(x, y)
      )
    }
    function ratioRow(i) {
      return (
        txt(180, 24, 'N₂ ＋ 3H₂ ⇌ 2NH₃', ink, 17) +
        (i ? r(69, 43, 115, 45, fog) + r(226, 43, 116, 45, warm) : '') +
        bond(23, 65, 43, 65) +
        nitrogen(23, 65) +
        nitrogen(43, 65) +
        txt(62, 70, '＋', edge) +
        rep(3, (j) => {
          const x = 81 + 38 * j
          return bond(x, 65, x + 13, 65) + hydrogen(x, 65) + hydrogen(x + 13, 65)
        }) +
        arrow(190, 60, 221, 60, teal, 2, 7) +
        arrow(221, 69, 190, 69, teal, 2, 7) +
        ammonia(255, 66) +
        ammonia(312, 66) +
        (i
          ? txt(126, 108, '3 份 H₂', pine) + txt(284, 108, '2 份 NH₃', brick)
          : txt(180, 108, '模型仅示意反应的计量关系', edge, 14)) +
        strip(
          12,
          121,
          336,
          [
            ['mol/(L·min)', 'H₂', 'NH₃'],
            ['同期速率', '0.12', i === 2 ? '0.08' : '？'],
          ],
          [135, 96, 105],
          (row, col) => i === 2 && row && col === 2,
          29
        ) +
        txt(
          180,
          206,
          ['容器体积保持不变', '每份速率为 0.12 ÷ 3', '氨的速率为 0.12 × 2/3 ＝ 0.08'][i],
          pine,
          15
        )
      )
    }
    workFigure(
      'C10-1_0',
      '氮气、氢气、氨的计量数分别是 1、3、2。已知同一段时间内氢气的速率为 0.12 mol/(L·min)。',
      ratioRow,
      [
        [
          '配成份数',
          tex`同一反应、同一时段、体积不变。$\ce{H2}$ 和 $\ce{NH3}$ 的浓度变化量取绝对值后之比为 $3:2$，除以同一段时间后，速率比仍为 $3:2$。`,
        ],
        [
          '换算速率',
          tex`氢气的速率对应三份，氨的速率对应两份。$v(\ce{NH3})=0.12\times\dfrac23=0.08\ \mathrm{mol/(L\cdot min)}$。`,
        ],
      ],
      220
    )

    function sulfurIcon(x, y) {
      return (
        bond(x - 10, y + 5, x, y - 2) +
        bond(x, y - 2, x + 10, y + 5) +
        ball(x - 10, y + 5, 5, 'clay') +
        ball(x + 10, y + 5, 5, 'clay') +
        ball(x, y - 2, 7, 'ochre')
      )
    }
    workFigure(
      'C10-1_1',
      '一个 2 L 恒容容器，10 s 内二氧化硫从 0.80 mol 减至 0.50 mol。',
      (i) => {
        return (
          txt(180, 23, '每个符号表示 0.10 mol SO₂') +
          rep(2, (j) => {
            const cx = 85 + 190 * j
            const contents = rep(8, (k) => {
              const x = cx - 49 + 33 * (k % 4),
                y = 68 + 30 * Math.floor(k / 4)
              if (j && k >= 5) return i === 1 ? dash(x - 10, y + 9, x + 10, y - 9, brick, 2, '3 2') : ''
              return sulfurIcon(x, y)
            })
            return (
              tank(cx, 116, 144, 69, 69, contents, false) +
              txt(cx, 151, j ? '0.50 mol' : '0.80 mol', pine, 16)
            )
          }) +
          txt(180, 180, '同一容器　2 L　经过 10 s', edge) +
          txt(
            180,
            210,
            ['求平均速率', '浓度减小 0.30 ÷ 2 ＝ 0.15 mol/L', '0.15 ÷ 10 ＝ 0.015 mol/(L·s)'][i],
            i === 2 ? brick : pine,
            15
          )
        )
      },
      [
        [
          '先换成浓度',
          tex`二氧化硫减少了 $0.80-0.50=0.30\ \mathrm{mol}$。容器体积是 $2\ \mathrm L$，故浓度减小了 $0.15\ \mathrm{mol/L}$。`,
        ],
        [
          '再除以时间',
          tex`用浓度变化量的绝对值除以时间。$v(\ce{SO2})=\dfrac{0.15}{10}=0.015\ \mathrm{mol/(L\cdot s)}$。`,
        ],
      ],
      225
    )

    workFigure(
      'C10-1_2',
      '恒温下改变 A 和 B 的起始浓度，表中均为相对于原实验的倍数。',
      (i) => {
        return (
          txt(180, 24, '相对于原实验的倍数') +
          strip(
            12,
            37,
            336,
            [
              ['实验', 'c(A)', 'c(B)', '初速率'],
              ['原实验', '1', '1', '1'],
              ['只改 A', '2', '1', '4'],
              ['只改 B', '1', '2', '2'],
              ['都减半', '1/2', '1/2', i === 2 ? '1/8' : '？'],
            ],
            [98, 70, 70, 98],
            (row, col) =>
              i === 1
                ? (row === 2 && [1, 3].includes(col)) || (row === 3 && [2, 3].includes(col))
                : i === 2 && row === 4,
            28
          ) +
          txt(
            180,
            207,
            ['比较浓度倍数和初速率倍数', '2ᵐ ＝ 4，2ⁿ ＝ 2', '(1/2)² × (1/2) ＝ 1/8 ＝ 0.125'][i],
            pine,
            16
          )
        )
      },
      [
        ['分别定指数', tex`只把 A 的浓度加倍时 $2^m=4$，故 $m=2$。只把 B 的浓度加倍时 $2^n=2$，故 $n=1$。`],
        [
          '合并倍数',
          tex`本题速率方程的两项相乘。两种浓度都减半时，初速率成为原来的 $(1/2)^2\times(1/2)=1/8$。`,
        ],
      ],
      223
    )

    function tangentPair() {
      const x = 63,
        y = 179
      const paths = (rate, color) => {
        const H = 105
        const xx = 0.64 / rate
        return (
          curve((u) => [x + u, y - H * (1 - Math.exp(-rate * u))], 0, 244, color, 2.7, 80) +
          dash(x, y, x + xx, y - 0.64 * H, color, 1.9, '5 3')
        )
      }
      return (
        txt(180, 22, '初始切线示意 · 未指定甲、乙') +
        arrow(x - 9, y, 323, y, ink, 1.7, 8) +
        arrow(x, y + 7, x, 35, ink, 1.7, 8) +
        t(x + 11, 52, '氧气体积', ink, 15, 'start', 620) +
        paths(0.019, teal) +
        paths(0.0068, brick) +
        dot(x, y, 3.4, ink) +
        txt(45, 198, '0', edge) +
        txt(288, 205, '时间', edge) +
        txt(180, 235, '同一坐标系中，初始切线越陡，初速率越大', pine, 14)
      )
    }
    workFigure(
      'C10-1_3',
      '甲、乙用相同的过氧化氢原液。甲用 20 mL 原液和 10 mL 水，乙用 20 mL 原液，不加水。催化剂分别为 0.1 g、0.2 g。',
      (i) => {
        if (i === 3) return tangentPair()
        return (
          txt(180, 23, '同温　两组各取原液 20 mL') +
          rep(2, (j) => {
            const cx = 93 + 174 * j
            const mix = !j || i === 2
            return (
              measure(cx - 38, 121, 51, 79, mix ? 30 : 20, 40, '', undefined, 4) +
              txt(cx + 31, 65, j ? '乙' : '甲', edge) +
              txt(cx + 31, 94, mix ? '加水' : '不加水') +
              (mix ? txt(cx + 31, 115, '10 mL', blue) : '') +
              txt(cx, 155, '催化剂 ' + (j ? '0.2' : '0.1') + ' g', ink, 15)
            )
          }) +
          split(180, 40, 123) +
          strip(
            12,
            169,
            336,
            [
              [
                i ? '混合后浓度' : '加水后体积',
                i ? '2c₀/3' : '30 mL',
                !i ? '20 mL' : i === 1 ? 'c₀' : '2c₀/3',
              ],
            ],
            [137, 100, 99],
            (_, col) => i === 1 && col === 2,
            32
          ) +
          txt(
            180,
            229,
            [
              '收集等量的少量氧气，乙用时更短',
              'c₀ 是原液浓度，实验同时改了两项',
              '两组起始浓度和反应液体积都相同',
            ][i],
            pine,
            14
          )
        )
      },
      [
        [
          '查浓度',
          tex`忽略混合体积变化。甲的浓度约为原液的 $20/30$，乙仍是原液浓度。催化剂用量和起始浓度都不同，无法只归因于催化剂。`,
        ],
        [
          '修正对照',
          tex`给乙也加 $10\ \mathrm{mL}$ 水，保持反应液体积、起始浓度、温度、催化剂种类和粒径等相同，只改变催化剂用量。`,
        ],
        [
          '比较初速率',
          '同温同压下记录氧气体积随时间的变化。反应液体积相同，比较两条曲线起点的切线斜率即可。虚线是切线，图中两条曲线仅用于演示读法。',
        ],
      ],
      250
    )

    workFigure(
      'C10-1_4',
      '恒温恒容，起初只有 N₂O₅。20 s 后总压为起始值的 1.30 倍。两表均从零开始，满量程为初压的 1.5 倍。',
      (i) => {
        if (i === 2)
          return (
            txt(180, 26, '2N₂O₅(g) → 4NO₂(g) ＋ O₂(g)') +
            rep(2, (j) => ball(45 + 35 * j, 75, 12, 'azure')) +
            arrow(109, 75, 158, 75, teal, 2.2, 9) +
            rep(5, (j) => ball(185 + 35 * j, 75, 12, j === 4 ? 'ochre' : 'clay')) +
            txt(63, 114, '消耗 2 份', blue) +
            txt(255, 114, '生成 5 份', brick) +
            txt(180, 146, '每份表示等物质的量，净增 3 份', edge, 14) +
            txt(180, 181, 'N₂O₅ 减少 0.24 × 2/3 ＝ 0.16 mol/L', pine) +
            txt(180, 218, '0.16 ÷ 20 ＝ 0.008 mol/(L·s)', brick, 16)
          )
        return (
          txt(180, 23, '恒温恒容　起初仅有 N₂O₅') +
          rep(2, (j) => {
            const x = 89 + 182 * j
            return (
              gauge(x, 79, 41, (j ? 1.3 : 1) / 1.5, j) +
              txt(x, 144, j ? '20 s　1.30 p₀' : '0 s　p₀', j ? brick : pine)
            )
          }) +
          txt(180, 169, '两表量程均为 0 至 1.5 p₀', edge, 14) +
          strip(
            12,
            180,
            336,
            [['总浓度 / (mol/L)', '0.80', i ? '1.04' : '？']],
            [163, 84, 89],
            () => false,
            29
          ) +
          txt(180, 235, i ? '总浓度增加 1.04 − 0.80 ＝ 0.24 mol/L' : '2N₂O₅(g) → 4NO₂(g) ＋ O₂(g)', pine, 15)
        )
      },
      [
        [
          '由总压求总量',
          tex`理想气体在恒温恒容下，总压与总浓度成正比。总浓度增加了 $0.80\times0.30=0.24\ \mathrm{mol/L}$。`,
        ],
        [
          '由净增量回推',
          tex`每消耗两份 $\ce{N2O5}$，气体净增三份。故它的浓度降低 $0.24\times2/3=0.16\ \mathrm{mol/L}$，再除以 $20\ \mathrm s$ 得平均速率。`,
        ],
      ],
      250
    )
  }

  {
    const pointColors = ['azure', 'ochre', 'iris']
    function compare(i) {
      const wide = i === 2,
        depth = wide ? 96 : 48
      const x = 85,
        base = 150
      const contents = ['A', 'B', 'B', ...(i ? ['Ar', 'Ar', 'Ar'] : [])]
      const symbols = contents
        .map((s, k) => {
          const x0 = x - 43 + (k % 3) * 43,
            y = base - depth * (k > 2 ? 0.74 : i ? 0.26 : 0.5)
          return ball(x0, y, 9, pointColors[s === 'A' ? 0 : s === 'B' ? 1 : 2])
        })
        .join('')
      const values = [
        ['1', '2', '0'],
        ['1', '2', '3'],
        ['0.5', '1', '1.5'],
      ][i]
      return (
        txt(180, 22, '恒温　A(g) ⇌ 2B(g)') +
        tank(x, base, 135, depth, 96, symbols, true) +
        rep(3, (j) => {
          const y = 56 + 31 * j
          return (
            ball(192, y, 8, pointColors[j]) +
            txt(225, y + 5, ['A', 'B', 'Ar'][j]) +
            txt(296, y + 5, values[j] + ' bar', pine)
          )
        }) +
        txt(266, 154, '总压 ' + (i === 1 ? 6 : 3) + ' bar', ink) +
        txt(x, 181, wide ? '容积 2V' : '容积 V', edge) +
        txt(266, 181, '每个球代表 1 mol', edge, 14) +
        txt(
          180,
          213,
          ['原平衡　Qₚ ＝ Kₚ ＝ 4', '恒容充氩　Qₚ ＝ 4', '恒压充氩　Qₚ ＝ 2 ＜ Kₚ'][i],
          i === 2 ? brick : pine,
          16
        )
      )
    }
    fieldFigure(
      'C10-3',
      '同样加入氩气，活塞位置有什么影响',
      tex`理想气体反应达到平衡，总压为 $3\ \mathrm{bar}$。用 $\mathrm{bar}$ 代入分压，$K_p=2^2/1=4$。从这份状态出发，分别加入 $3\ \mathrm{mol}$ 氩气，比较尚未发生净反应的瞬间。`,
      compare,
      [
        ['原平衡'],
        [
          '固定活塞',
          tex`体积、温度和 A、B 各自的物质的量都不变。按 $p_i=n_iRT/V$，它们的分压不变。虽然总压变为 $6\ \mathrm{bar}$，仍有 $Q_p=K_p$，平衡不移动。`,
        ],
        [
          '保持总压',
          tex`总物质的量加倍，活塞上移，总压不变而体积加倍。A、B 的分压各减半，$Q_p=1^2/0.5=2<K_p$。随后净反应向生成 B 的方向进行。`,
        ],
      ],
      229
    )

    function phasePair(left, right, caption, moving = true) {
      const base = 147,
        maxH = Math.max(left[1], right[1])
      return (
        [left, right]
          .map(([name, depth], j) => {
            const x = 82 + j * 196
            return (
              tank(x, base, 115, depth, maxH, txt(x, base - depth / 2 + 5, name, blue, 16), moving) +
              txt(x, 180, j ? '扰动瞬间' : '原平衡', edge, 14)
            )
          })
          .join('') +
        arrow(149, 108, 211, 108, teal, 2.4, 8) +
        txt(180, 91, caption, edge, 14)
      )
    }
    workFigure(
      'C10-3_0',
      '理想气体反应 2A(g) ⇌ B(g) 达到平衡后，恒温恒容加入氩气。',
      (i) =>
        txt(180, 25, '2A(g) ⇌ B(g)　恒温恒容') +
        phasePair(['A、B', 75], ['A、B、Ar', 75], '加氩', false) +
        txt(
          180,
          210,
          ['比较同一容器中充气前后的状态', 'A、B 各自的 n 不变，V 也不变', 'A、B 的分压不变，Qₚ ＝ Kₚ'][i],
          pine,
          15
        ),
      [
        [
          '检查分压',
          tex`混合气体中 $p_i=n_iRT/V$。恒温恒容添加氩气时，A、B 各自的 $n_i$ 都不变，所以分压不变。`,
        ],
        [
          '比较反应商',
          tex`氩气不参与反应。虽然总压上升，$Q_p=p(\ce{B})/p^2(\ce{A})$ 没有改变。同一温度下 $K_p$ 不变，平衡不移动。`,
        ],
      ],
      225
    )

    workFigure(
      'C10-3_1',
      '平衡时体系仅含 A、B，反应为 A(g) ⇌ 2B(g)。总压 9 bar，B 的摩尔分数等于 2/3。',
      (i) =>
        txt(180, 25, 'A(g) ⇌ 2B(g)　总压 9 bar') +
        partition(21, 51, 318, i ? ['A　3 bar', 'B　6 bar'] : ['A', 'B　2/3'], [1, 2], [ice, warm]) +
        txt(180, 124, '条长表示摩尔分数', edge, 14) +
        txt(
          180,
          158,
          ['分压　p(A) ＝ ？　p(B) ＝ ？', '分压 ＝ 摩尔分数 × 总压', 'Kₚ ＝ p²(B) / p(A)'][i],
          ink,
          16
        ) +
        txt(180, 195, i === 2 ? 'Kₚ ＝ 6² ÷ 3 ＝ 12' : '分压按 bar 代入', pine, 15),
      [
        [
          '分配总压',
          tex`仅有两种气体，A 的摩尔分数为 $1-2/3=1/3$。按 $p_i=x_i p_{\text{总}}$，A、B 的分压分别为 $3$、$6\ \mathrm{bar}$。`,
        ],
        ['代入平衡式', tex`计量数成为幂指数。用题设的压力单位代入，$K_p=p^2(\ce{B})/p(\ce{A})=6^2/3=12$。`],
      ],
      210
    )

    workFigure(
      'C10-3_2',
      '合成氨反应在恒温恒压下加入氩气，体积在反应来不及进行时加倍。',
      (i) => {
        if (!i)
          return (
            txt(180, 24, 'N₂ ＋ 3H₂ ⇌ 2NH₃') +
            phasePair(['V', 43], ['2V', 86], '加氩') +
            txt(180, 209, '温度与总压保持不变', pine)
          )
        return (
          txt(180, 24, '与原平衡相比 · 各量的倍数') +
          strip(
            12,
            38,
            336,
            [
              ['气体', 'N₂', 'H₂', 'NH₃'],
              ['物质的量', '1', '1', '1'],
              ['分压', '1/2', '1/2', '1/2'],
              ['分压的幂', i === 2 ? '1/2' : '？', i === 2 ? '1/8' : '？', i === 2 ? '1/4' : '？'],
            ],
            [102, 78, 78, 78],
            (row, col) => col > 0 && row === i + 1,
            30
          ) +
          txt(180, 185, i === 1 ? '各自的 n 不变，体积加倍' : '分子变为 1/4，分母变为 1/16', edge) +
          txt(
            180,
            217,
            i === 1 ? 'Qₚ ＝ p²(NH₃) / [p(N₂) p³(H₂)]' : 'Qₚ / Kₚ ＝ (1/4) ÷ (1/16) ＝ 4',
            pine,
            16
          )
        )
      },
      [
        [
          '看各分压',
          tex`加入的气体不参与反应。扰动瞬间，反应组分的物质的量不变，体积加倍，故每种反应气体的分压都变为原来的一半。`,
        ],
        [
          '按系数乘方',
          tex`原平衡时 $Q_p=K_p$。分子中的氨贡献 $(1/2)^2$，分母中的氮气和氢气合计贡献 $(1/2)^4$。所得 $Q_p/K_p=4$，随后平衡逆移。`,
        ],
      ],
      233
    )

    workFigure(
      'C10-3_3',
      '起初仅有 1 mol A，发生 A(g) ⇌ 2B(g)。同温下比较转化率为 1/2 和 1/3 的两个平衡。',
      (i) => {
        if (!i)
          return (
            txt(180, 24, 'A(g) ⇌ 2B(g)　同温') +
            txt(180, 54, '每次起初仅投入 1 mol A', edge) +
            strip(
              13,
              76,
              334,
              [
                ['平衡', '转化率', '总压 / bar'],
                ['第一次', '1/2', '3'],
                ['第二次', '1/3', '？'],
              ],
              [102, 100, 132],
              () => false,
              33
            ) +
            txt(180, 210, '两次平衡的 Kₚ 如何联系？', pine)
          )
        if (i === 1)
          return (
            txt(180, 23, '转化率为 α，物质的量用 mol 表示') +
            strip(
              12,
              46,
              336,
              [
                ['阶段', 'A', 'B', '合计'],
                ['起始', '1', '0', '1'],
                ['变化', '−α', '＋2α', '＋α'],
                ['平衡', '1 − α', '2α', '1 ＋ α'],
              ],
              [84, 84, 84, 84],
              (row, col) => row === 3 && col > 0,
              31
            ) +
            txt(180, 204, '用平衡量除以平衡总量，得到摩尔分数', pine, 14)
          )
        const first = i === 2
        return (
          txt(180, 25, first ? '第一次　α ＝ 1/2　总压 3 bar' : '第二次　α ＝ 1/3　总压 p') +
          txt(180, 57, first ? 'n(A) ＝ 0.5 mol　n(B) ＝ 1 mol' : 'n(A) ＝ n(B) ＝ 2/3 mol', edge) +
          partition(
            21,
            79,
            318,
            first ? ['A　1 bar', 'B　2 bar'] : ['A　p/2', 'B　p/2'],
            [1, first ? 2 : 1],
            [ice, warm]
          ) +
          txt(180, 152, '条长表示各自摩尔分数，分压用 bar 代入', edge, 14) +
          txt(180, 181, first ? 'Kₚ ＝ 2² ÷ 1 ＝ 4' : 'Kₚ ＝ (p/2)² ÷ (p/2) ＝ p/2', pine, 16) +
          txt(180, 215, first ? '同温下第二次仍用这个 Kₚ' : 'p/2 ＝ 4，故 p ＝ 8 bar', brick)
        )
      },
      [
        [
          '列平衡量',
          tex`每消耗一份 A 生成两份 B，气体总量净增一份。若 A 的转化率为 $\alpha$，平衡时总量为 $(1+\alpha)\ \mathrm{mol}$。`,
        ],
        [
          '第一次求常数',
          tex`$\alpha=1/2$ 时，A 和 B 的摩尔分数分别为 $1/3$ 和 $2/3$。总压为 $3\ \mathrm{bar}$，故 $K_p=2^2/1=4$。`,
        ],
        [
          '第二次求压力',
          tex`$\alpha=1/3$ 时，A 与 B 各占一半。两者分压相等，按 $\mathrm{bar}$ 代入有 $K_p=p/2=4$，所以总压为 $8\ \mathrm{bar}$。`,
        ],
      ],
      230
    )

    workFigure(
      'C10-3_4',
      '2SO₂ ＋ O₂ ⇌ 2SO₃ 达平衡后，恒温使体积减半，同时使三氧化硫的物质的量变为原来的两倍，净反应尚未发生。',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '2SO₂ ＋ O₂ ⇌ 2SO₃') +
            phasePair(['V', 86], ['V/2', 43], '压缩') +
            txt(180, 207, '同时向容器中注入 SO₃', edge) +
            txt(180, 235, 'n(SO₃) 变为原平衡的 2 倍', pine)
          )
        return (
          txt(180, 24, '恒温　与原平衡相比的倍数') +
          strip(
            12,
            41,
            336,
            [
              ['气体', 'SO₂', 'O₂', 'SO₃'],
              ['物质的量', '1', '1', '2'],
              ['体积', '1/2', '1/2', '1/2'],
              ['分压', '2', '2', '4'],
            ],
            [108, 76, 76, 76],
            (row, col) => (i === 2 ? row === 3 && col > 0 : row > 0 && col === 3),
            32
          ) +
          txt(
            180,
            199,
            i === 1 ? '分压倍数 ＝ 物质的量倍数 ÷ 体积倍数' : 'Qₚ / Kₚ ＝ 4² ÷ (2² × 2) ＝ 2',
            ink,
            15
          ) +
          txt(180, 231, i === 1 ? 'SO₃ 同时受到压缩和注入的影响' : 'Qₚ ＞ Kₚ，平衡逆移', brick)
        )
      },
      [
        [
          '叠加两项扰动',
          tex`恒温时 $p_i$ 与 $n_i/V$ 成正比。$\ce{SO2}$ 和 $\ce{O2}$ 只受压缩影响，分压变为两倍。$\ce{SO3}$ 的量还加倍，分压变为四倍。`,
        ],
        [
          '用反应商判断',
          tex`原平衡时 $Q_p=K_p$。按各自的计量数乘方，$Q_p/K_p=4^2/(2^2\times2)=2$。此时生成物相对过多，平衡逆移。`,
        ],
      ],
      247
    )
  }

  {
    // Illustrative first-order reversible reaction starting from pure A.
    // alpha(t) = kf/(kf+kr) (1 - exp(-(kf+kr)t)). In the catalytic
    // comparison the forward and reverse constants double together.
    function approach(i) {
      const catalytic = i === 2
      const low = [0.16, 0.04],
        high = [0.6, 0.9],
        promoted = [1.2, 1.8]
      const pairs = catalytic ? [high, promoted] : [low, high]
      const values = pairs.map(
        ([kf, kr]) =>
          (time) =>
            ((100 * kf) / (kf + kr)) * (1 - Math.exp(-(kf + kr) * time))
      )
      const maxTime = catalytic ? 4 : 20
      const x = (t) => 51 + (t * 260) / maxTime,
        y = (v) => 170 - 1.48 * v
      const colors = [teal, brick]
      const names = catalytic ? ['原条件', '加催化剂'] : ['低温', '高温']
      return (
        txt(180, 23, '放热反应 A ⇌ B　转化率 / %') +
        grid(x(0), y(80), 260, 118.4, 65, 59.2) +
        arrow(x(0), y(0), x(maxTime) + 19, y(0), ink, 1.7, 7) +
        arrow(x(0), y(0), x(0), 34, ink, 1.7, 7) +
        rep(3, (k) => txt(28, y(k * 40) + 5, k * 40, edge, 14)) +
        rep(5, (k) => txt(x((maxTime * k) / 4), 193, (maxTime * k) / 4, edge, 14)) +
        (i === 1
          ? dash(x(0), y(80), x(maxTime), y(80), teal, 1.4) + dash(x(0), y(40), x(maxTime), y(40), brick, 1.4)
          : dash(x(1), 42, x(1), y(0), edge, 1.35)) +
        rep(2, (k) => {
          const yv = (t) => y(values[k](t))
          const fragment = i === 1 ? Math.round(values[k](Infinity)) + '%' : values[k](1).toFixed(1) + '%'
          return (
            curve((t) => [x(t), yv(t)], 0, maxTime, colors[k], 2.6, 125, k ? '6 3' : 'none') +
            (i === 1 ? '' : bulb(x(1), yv(1), 3.3, colors[k])) +
            l(18 + 173 * k, 242, 49 + 173 * k, 242, colors[k], 3, k ? '6 3' : 'none') +
            txt(109 + 173 * k, 247, names[k] + ' ' + fragment, colors[k], 14)
          )
        }) +
        txt(180, 218, '横轴为时间 / min　读' + (i === 1 ? '平衡值' : '第 1 min 末'), edge, 14)
      )
    }
    fieldFigure(
      'C10-4',
      '同一时刻的转化率与平衡转化率',
      tex`示意模型从纯 A 出发。升温使正、逆反应都加快。实线、虚线分别为低温和高温曲线。读 $1\ \mathrm{min}$ 末的两个圆点，高温下已经转化了更多的 A。`,
      approach,
      [
        ['同一时刻'],
        [
          '等到平衡',
          tex`正反应放热，升温使平衡向吸热的逆反应方向移动。模型中高温曲线更早接近平台，但平台由低温时的 $80\%$ 降到 $40\%$。`,
        ],
        [
          '同温催化',
          tex`只看高温条件，横轴放大到前 $4\ \mathrm{min}$。催化剂同时加快正、逆反应，曲线更快接近平台。两条曲线最终都趋近 $40\%$。`,
        ],
      ],
      261
    )

    workFigure(
      'C10-4_0',
      '正反应放热的可逆反应达到平衡，现升高温度。判断正反应的平衡常数如何改变。',
      (i) => {
        return (
          txt(180, 25, '正反应放热　原平衡后升温') +
          (i
            ? arrow(38, 161, 38, 43, ink, 1.8, 7) +
              txt(18, 58, 'H', ink, 15) +
              l(58, 84, 146, 84, teal, 3) +
              txt(102, 69, '反应物', pine) +
              l(216, 144, 310, 144, brick, 3) +
              txt(263, 169, '生成物', brick) +
              dash(146, 84, 263, 84, edge) +
              dash(102, 144, 216, 144, edge) +
              arrow(183, 143, 183, 85, brick, 2.6, 9) +
              txt(244, 118, '逆向吸热', brick, 15) +
              (i === 2 ? arrow(127, 85, 127, 142, teal, 2.5, 9) + txt(90, 119, '放热', pine) : '')
            : badge(64, 97, '低温', '', 'azure', 84, 66) +
              badge(296, 97, '高温', '', 'ochre', 84, 66) +
              arrow(119, 97, 241, 97, teal, 2.4, 9) +
              txt(180, 81, '升温', edge)) +
          txt(
            180,
            200,
            ['正反应的 K 如何改变？', '升温有利于吸热方向', '逆反应占优，正反应的 K 减小'][i],
            pine,
            15
          )
        )
      },
      [
        [
          '看吸热方向',
          tex`正反应放热，$\Delta H<0$，生成物的总焓低于反应物。反向过程需要吸热。图中只比较焓的高低。`,
        ],
        [
          '判断 K',
          '升温后原平衡被打破，平衡向吸热的逆反应方向移动。温度升高时，放热反应的正反应平衡常数减小。',
        ],
      ],
      215
    )

    workFigure(
      'C10-4_1',
      '指定状态下，ΔH 为 60 kJ/mol，ΔS 为 150 J/(mol·K)。忽略二者随温度的变化，求 ΔG 等于零时的温度。',
      (i) => {
        if (i < 2)
          return (
            txt(180, 26, 'ΔG ＝ ΔH − TΔS', ink, 18) +
            strip(
              13,
              48,
              334,
              [
                ['物理量', '数值', '单位'],
                ['ΔH', i ? '60000' : '60', i ? 'J/mol' : 'kJ/mol'],
                ['ΔS', '150', 'J/(mol·K)'],
              ],
              [86, 96, 152],
              (row, col) => i && row === 1 && col > 0,
              33
            ) +
            txt(180, 179, '当 ΔG ＝ 0 时', edge) +
            txt(180, 213, i ? '60000 ＝ T × 150' : 'T ＝ ？ K', pine, 17)
          )
        const x = (t) => 66 + (t - 200) * 0.78,
          y = (energy) => 127 - energy * 2.5
        return (
          txt(180, 23, 'ΔG / (kJ/mol)') +
          grid(x(200), y(30), 234, 112.5, 78, 37.5) +
          arrow(x(200), y(-15) + 5, x(200), 35, ink, 1.7, 7) +
          arrow(x(200) - 7, y(0), 329, y(0), ink, 1.7, 7) +
          rep(
            4,
            (j) =>
              txt(38, y(30 - 15 * j) + 5, [30, 15, 0, '−15'][j], edge, 14) +
              txt(x(200 + 100 * j), 187, 200 + 100 * j, j === 2 ? brick : edge, 14)
          ) +
          l(x(200), y(30), x(500), y(-15), teal, 2.7) +
          dash(x(400), y(0), x(400), 170, brick) +
          bulb(x(400), y(0), 4.7, brick) +
          txt(283, 112, 'T / K', edge, 14) +
          txt(180, 218, '交点　T ＝ 60000 ÷ 150 ＝ 400 K', pine, 15)
        )
      },
      [
        [
          '统一单位',
          tex`$\Delta G=0$ 对应 $\Delta H=T\Delta S$。把焓变换成 $60000\ \mathrm{J/mol}$，才能和以焦耳为单位的熵变相除。`,
        ],
        [
          '找零点',
          tex`按题设，$\Delta G$ 随绝对温度线性下降。交点温度 $T=60000/150=400\ \mathrm K$。按同样近似，高于此温度时 $\Delta G<0$。`,
        ],
      ],
      233
    )

    // Only the supplied observations are drawn. A connecting curve would
    // imply a specific kinetic law or equilibration time not in the data.
    function pairedReadings(x0, y0, w, rows, max, hit) {
      return rows
        .map(([name, a, b], k) => {
          const y = y0 + k * 49
          const x = x0 + 74
          return (
            txt(x0 + 28, y + 13, name, ink, 15) +
            [a, b]
              .map((value, j) => {
                const yy = y + 22 * j
                const width = (w * value) / max
                const fill = j ? blue : teal
                const strong = hit(k, j)
                return group(
                  (strong ? r(x - 4, yy - 4, w + 65, 22, '#ffe7bd') : '') +
                    r(x, yy, w, 13, '#e3efe9') +
                    r(x, yy, width, 13, fill) +
                    r(x, yy, width, 2, j ? '#63b0cd' : mint) +
                    txt(x + w + 32, yy + 12, value + '%', strong ? brick : ink, 14),
                  'data-percent="' + value + '"'
                )
              })
              .join('') +
            l(x, y - 1, x, y + 36, edge, 1.4)
          )
        })
        .join('')
    }
    function keyRow(a, b) {
      return (
        r(24, 38, 20, 11, teal) +
        txt(105, 50, a, pine, 14) +
        r(192, 38, 20, 11, blue) +
        txt(274, 50, b, blue, 14)
      )
    }
    workFigure(
      'C10-4_2',
      '同温同压、同一进料，甲、乙起始转化率都为零。比较 1 min 末和平衡时的转化率。',
      (i) =>
        txt(180, 22, '同温同压　两组转化率均从零开始') +
        keyRow('甲 · 上条', '乙 · 下条') +
        pairedReadings(
          14,
          70,
          198,
          [
            ['1 min', 30, 46],
            ['平衡', 60, 60],
          ],
          60,
          (k) => i === k + 1
        ) +
        txt(
          180,
          187,
          ['同一行的两条数据共用同一标度', '首分钟内乙多转化了 16 个百分点', '两组的平衡转化率相同'][i],
          pine,
          15
        ) +
        txt(
          180,
          215,
          ['比较有限时间与平衡时的读数', '乙的平均转化速率较大', '不能据此判定是否使用了催化剂'][i],
          edge,
          14
        ),
      [
        [
          '同一时间',
          tex`两组进料和起始转化率相同。经过相同的 $1\ \mathrm{min}$，乙的转化率增加 $46$ 个百分点，甲增加 $30$ 个百分点，所以乙在这一分钟内的平均转化速率更大。`,
        ],
        [
          '对照平衡值',
          tex`两组的平衡转化率都是 $60\%$，同温下同一反应的 $K$ 相同。现有数据不足以唯一推断为何快慢不同，也没有给出各自到达平衡的时间。`,
        ],
      ],
      230
    )

    workFigure(
      'C10-4_3',
      '相同压力与进料下的合成氨反应，比较三个温度在同一有限时间和平衡时的氮气转化率。',
      (i) => {
        const rows = [
          ['350', 18, 70],
          ['450', 32, 45],
          ['550', 24, 25],
        ]
        return (
          txt(180, 22, '温度 / °C　氮气转化率') +
          keyRow('上条·有限时间', '下条·达到平衡') +
          pairedReadings(14, 63, 198, rows, 70, (k, j) => (i === 1 ? k === 1 && !j : i === 2 && k === 2)) +
          txt(
            180,
            229,
            [
              '各温度下的反应时间相同',
              '有限时间内，以 450 °C 的 32% 最高',
              '550 °C 的平衡值只有 25%，低于 32%',
            ][i],
            i === 2 ? brick : pine,
            14
          )
        )
      },
      [
        [
          '选温度',
          tex`有限时间内只比较每组上条。$350\ ^\circ\mathrm C$ 时平衡值虽高，反应却慢。在规定时间内，$450\ ^\circ\mathrm C$ 对应的 $32\%$ 最高。`,
        ],
        [
          '检查上限',
          tex`合成氨放热，升温使平衡转化率降低。$550\ ^\circ\mathrm C$ 时已由 $24\%$ 接近 $25\%$ 的平衡上限。提高催化活性只能加快趋近平衡，不能超过 $32\%$。`,
        ],
      ],
      244
    )

    workFigure(
      'C10-4_4',
      '同一压力下 A(g) ⇌ B(g) 的平衡常数在 400 K 时为 6，在 500 K 时为 2。',
      (i) => {
        return (
          txt(180, 24, 'A(g) ⇌ B(g)　压力相同') +
          rep(2, (j) => {
            const y = 51 + j * 58,
              k = j ? 2 : 6
            return (
              sensor(63, y + 12, 97, 400 + j * 100 + ' K', j ? 'ochre' : 'azure') +
              r(130, y + 2, 144, 20, '#e0efeb') +
              r(130, y + 2, k * 24, 20, teal) +
              txt(314, y + 18, 'K ＝ ' + k, pine, 15)
            )
          }) +
          l(130, 46, 130, 137, edge, 1.5) +
          (i === 1
            ? dash(274, 74, 274, 115, edge) + arrow(274, 118, 183, 118, brick, 2.2, 8)
            : i === 2
              ? txt(242, 125, '逆向吸热', brick, 14)
              : '') +
          txt(
            180,
            170,
            ['横条长度表示平衡常数', '升温，正反应的 K 减小', '升温有利于吸热的逆反应'][i],
            edge,
            15
          ) +
          txt(
            180,
            204,
            ['比较不同温度的平衡数据', '平衡向生成 A 的方向移动', '正反应放热，ΔH ＜ 0'][i],
            i === 2 ? brick : pine,
            15
          )
        )
      },
      [
        [
          '读温度变化',
          tex`由 $400\ \mathrm K$ 升到 $500\ \mathrm K$，正反应平衡常数由 6 降到 2。同一压力下，平衡向生成 A 的逆反应方向移动。`,
        ],
        [
          '判热效应',
          tex`升温有利于吸热方向，因此逆反应吸热，正反应放热。只看这两个 $K$ 值不能比较反应速率。催化剂也不能把高温时的 $K$ 改回 6。`,
        ],
      ],
      220
    )
  }

  const { beaker, vessel, tube, conical, burette, droplet, bench, sediment } = inkLab
  // A digit on the display is either given by the problem or reconstructed
  // after submission. No estimate of pH from how the glass is tinted.
  function phProbe(cx, base, reading, caption = '', color = 'slate') {
    return group(
      g(
        cx,
        base,
        shelf(-68, 0, 68, 9, 'slate') +
          panel(-62, -9, 120, 9, 'slate') +
          beaker(-40, -62, 80, 53, 0.67, 'acid', '', false) +
          crisp(
            r(-55, -98, 6, 89, ink) +
              r(-53, -98, 3, 89, light) +
              r(-54, -93, 1, 69, white) +
              r(-57, -19, 10, 9, ink) +
              r(-56, -18, 8, 4, honey) +
              r(-58, -75, 56, 6, ink) +
              r(-56, -73, 51, 2, '#abc9bd') +
              r(-8, -84, 16, 20, ink) +
              r(-6, -82, 12, 16, '#b3cbc0') +
              r(-6, -82, 2, 16, white) +
              r(-9, -74, 18, 6, ink) +
              r(-8, -72, 16, 2, honey) +
              r(-4, -66, 8, 40, ink) +
              r(-2, -66, 4, 40, '#bce3e5') +
              r(-3, -65, 1, 36, white) +
              r(1, -52, 1, 28, '#65878e') +
              r(-5, -33, 10, 3, '#227a83') +
              r(-4, -25, 8, 3, '#4296a8') +
              r(-2, -84, 4, 7, ink)
          ) +
          o(0, -24, 4, '#cdeefa', ink, 1.5) +
          dot(-1, -25, 1.1, white) +
          panel(-62, -118, 124, 36, color, 3) +
          lcd(-7, -100, 95, 'pH ' + reading, ink, 16) +
          screw(49, -106) +
          crisp(r(46, -98, 7, 6, ink) + r(47, -97, 5, 4, mint)) +
          (caption ? txt(0, 33, caption, pine, 15) : '')
      ),
      'data-ph="' + esc(reading) + '"'
    )
  }
  function pairedWater(a, b, caption, y = 29) {
    const wash = '#ecf7f6'
    return (
      rep(2, (j) => {
        const [name, level, msg] = j ? b : a
        const x = j ? 274 : 86
        return (
          txt(x, y, name, ink, 15) +
          vessel(x, y + 92, 106, 68, level, wash, '', false) +
          shelf(x - 62, y + 92, x + 62, 9, 'slate') +
          txt(x, y + 126, msg, pine, 15)
        )
      }) +
      arrow(148, y + 55, 212, y + 55, teal, 2.2, 8) +
      txt(180, y + 39, caption, edge, 14)
    )
  }
  function ion(cx, cy, formula, w = 63, kind = 'jade') {
    const [border, , mid, , pale] = pal(kind)
    return (
      crisp(
        chip(cx - w / 2, cy - 16, w, 32, border, 4) +
          chip(cx - w / 2 + 1.5, cy - 14.5, w - 3, 29, pale, 3) +
          r(cx - w / 2 + 4, cy - 13, w - 9, 2, ivory) +
          r(cx - w / 2 + 4, cy + 12, w - 8, 2, mid)
      ) + txt(cx, cy + 5, formula, border, 16)
    )
  }
  function equilibriumArrow(x, u, y, color = teal) {
    return arrow(x, y - 3, u, y - 3, color, 1.9, 7) + arrow(u, y + 4, x, y + 4, color, 1.9, 7)
  }
  const change = (cx, y, a, b, color = teal) =>
    txt(cx - 78, y, a, edge) +
    arrow(cx - 27, y - 5, cx + 26, y - 5, color, 2.1, 8) +
    txt(cx + 88, y, b, color)

  {
    workFigure(
      'C11-1_0',
      '向 0.1 mol/L 醋酸中恒温加入少量水。液面只表示稀释方向。',
      (i) => {
        if (i === 2)
          return (
            txt(180, 24, '恒温稀释 · 新平衡与原平衡相比') +
            strip(
              14,
              42,
              332,
              [
                ['比较的量', '变化'],
                ['醋酸电离度', '增大'],
                ['c(H⁺)', '减小'],
                ['c(CH₃COOH)', '减小'],
                ['电离常数 Kₐ', '不变'],
              ],
              [205, 127],
              (row) => row === 1,
              30
            ) +
            txt(180, 222, '电离的比例增加，每升的 H⁺ 仍减少', pine, 14)
          )
        return (
          pairedWater(
            ['醋酸溶液', 0.56, '0.1 mol/L'],
            ['加水后', 0.71, i ? '体积变为 f 倍' : '体积增大'],
            '加水'
          ) +
          txt(180, 189, 'CH₃COOH ⇌ H⁺ ＋ CH₃COO⁻') +
          txt(180, 221, i ? '瞬间 Q ＝ Kₐ / f，f ＞ 1' : '温度保持不变', pine, 15)
        )
      },
      [
        [
          '看加水瞬间',
          tex`设稀释后体积为原来的 $f$ 倍。先假想各溶质的量还没变，每种溶质浓度均变为原来的 $1/f$。电离反应商变为 $K_{\mathrm a}/f<K_{\mathrm a}$，随后电离继续进行。`,
        ],
        [
          '看新平衡',
          tex`同温下 $K_{\mathrm a}$ 不变。更多的醋酸电离，电离度增大，但体积增大的比例更大。$\ce{H+}$ 浓度仍减小，未电离的醋酸分子浓度也减小。`,
        ],
      ],
      236
    )

    function dissolved(x, y, released, scale = 1) {
      return g(
        x,
        y,
        (released ? '' : l(-8, 0, 8, 0, ink, 3)) +
          ball(released ? -12 : -7, 0, 5, 'ochre') +
          ball(released ? 10 : 6, 0, 8, 'azure') +
          (released ? txt(-13, -9, '+', brick, 14) + txt(11, -9, '−', blue, 14) : ''),
        0,
        scale
      )
    }
    workFigure(
      'C11-1_1',
      '一元弱酸 HA 的分析浓度为 0.010 mol/L，测得 pH 为 3。忽略水的电离。',
      (i) => {
        if (i === 2)
          return (
            txt(180, 24, '分子电离前后都只计一个 A') +
            panel(15, 41, 330, 96, 'slate') +
            r(22, 48, 316, 82, '#eff9f5') +
            rep(10, (j) => dissolved(54 + 63 * (j % 5), 73 + 37 * Math.floor(j / 5), j === 8, 1.14)) +
            txt(180, 165, '按比例示意　9 份 HA ＋ 1 份 A⁻', edge, 14) +
            txt(180, 202, '电离度 ＝ 0.001 ÷ 0.010 ＝ 10%', pine, 16)
          )
        return (
          phProbe(86, 142, 3, '一元弱酸 HA') +
          txt(253, 42, '分析浓度', edge) +
          txt(253, 72, '0.010 mol/L', ink, 17) +
          txt(253, 107, 'HA ⇌ H⁺ ＋ A⁻', ink, 15) +
          txt(253, 143, i ? 'c(A⁻) ＝ c(H⁺)' : '忽略水的电离', pine, 15) +
          txt(180, 209, i ? 'c(H⁺) ＝ 0.001 mol/L' : '求已电离的比例', pine, 16)
        )
      },
      [
        [
          '由 pH 求酸根',
          tex`没有其他酸或盐，忽略水的电离后，每个 $\ce{H+}$ 对应一个 $\ce{A-}$。$c(\ce{A-})=c(\ce{H+})=10^{-3}\ \mathrm{mol/L}$。`,
        ],
        [
          '除以总浓度',
          tex`分析浓度包括 $\ce{HA}$ 和 $\ce{A-}$ 两部分。电离度为 $0.001/0.010=0.10$，写成百分数是 $10\%$。`,
        ],
      ],
      224
    )

    workFigure(
      'C11-1_2',
      '25 °C 下 HA 与 NaA 的混合液处于平衡。A⁻ 与 HA 的浓度比是 10 比 1，Kₐ 为 10⁻⁵。',
      (i) => {
        const packets = rep(11, (j) => {
          const x = j ? 116 + 48 * ((j - 1) % 5) : 48
          const y = j < 6 ? 61 : 94
          return ion(x, j ? y : 78, j ? 'A⁻' : 'HA', j ? 39 : 56, j ? 'azure' : 'ochre')
        })
        return (
          txt(180, 22, '25 °C　HA 与 NaA　Kₐ ＝ 10⁻⁵') +
          packets +
          split(86, 45, 64) +
          txt(180, 137, '按浓度比示意，只画含 A 的两种形式', edge, 14) +
          (i === 2
            ? txt(180, 170, 'c(H⁺) ＝ 10⁻⁵ ÷ 10 ＝ 10⁻⁶ mol/L', ink) + sensor(180, 205, 117, 'pH 6', 'jade')
            : txt(180, 173, i ? 'Kₐ ＝ c(H⁺) × c(A⁻) / c(HA)' : 'c(A⁻) ＝ 10 c(HA)', ink, 16) +
              txt(180, 208, i ? 'Kₐ ＝ 10 c(H⁺)' : '平衡 pH ＝ ？', pine, 16))
        )
      },
      [
        [
          '先用比值',
          tex`混合液中盐也提供 $\ce{A-}$。把两种含 A 微粒的浓度比直接代入，$K_{\mathrm a}=c(\ce{H+})\times10$。`,
        ],
        ['求 pH', tex`$c(\ce{H+})=10^{-5}/10=10^{-6}\ \mathrm{mol/L}$，所以 $\mathrm{pH}=6$。`],
      ],
      234
    )

    workFigure(
      'C11-1_3',
      '盐酸和一元弱酸 HA 原来等体积且 pH 都为 3。同温分别稀释至原体积的十倍，再用相同的 NaOH 溶液完全中和。',
      (i) => {
        if (i === 1)
          return (
            txt(180, 24, '假想刚加水，还未发生电离平衡移动') +
            strip(
              14,
              41,
              332,
              [
                ['读数', '原液', '稀释瞬间'],
                ['体积', 'V', '10V'],
                ['c(H⁺) / (mol/L)', '10⁻³', '10⁻⁴'],
                ['pH', '3', '4'],
              ],
              [142, 80, 110],
              (row, col) => row === 2 && col > 0,
              31
            ) +
            txt(180, 198, '两份酸先作同样的稀释计算', pine)
          )
        if (i === 3)
          return (
            txt(180, 24, '两份原液含等量的游离 H⁺') +
            txt(43, 69, '盐酸') +
            ion(142, 63, 'H⁺', 80, 'azure') +
            txt(43, 130, '弱酸') +
            ion(142, 124, 'H⁺', 80, 'azure') +
            txt(205, 129, '＋', edge) +
            ion(281, 124, 'HA', 81, 'ochre') +
            txt(180, 170, 'HA 还能提供 H⁺，方块只表示来源', edge, 14) +
            txt(180, 205, '完全中和时，弱酸耗碱更多', pine, 16)
          )
        return (
          phProbe(89, 133, i ? 4 : 3, '盐酸', 'slate') +
          phProbe(271, 133, i === 2 ? '＜ 4' : i ? 4 : 3, '一元弱酸 HA', 'slate') +
          txt(
            180,
            197,
            i ? '新平衡　弱酸继续电离，盐酸已完全电离' : '同温　两份原液等体积，均稀释至 10 倍',
            edge,
            14
          )
        )
      },
      [
        [
          '只看体积',
          tex`先假想溶质的量都不变。体积变为原来的 10 倍，游离 $\ce{H+}$ 浓度由 $10^{-3}$ 降到 $10^{-4}\ \mathrm{mol/L}$。先用这个计算值作比较，再看电离平衡会不会移动。`,
        ],
        [
          '再看电离',
          tex`忽略水的电离。盐酸完全电离，稀释后 $\mathrm{pH}=4$。弱酸继续电离，$c(\ce{H+})$ 仍大于 $10^{-4}\ \mathrm{mol/L}$，故弱酸的 $\mathrm{pH}$ 较低。`,
        ],
        [
          '比较耗碱量',
          tex`两份原液的游离 $\ce{H+}$ 等量。弱酸中还含未电离的 $\ce{HA}$，酸的总量更多。稀释不改变酸的总量，完全中和时弱酸消耗同种碱液的体积更大。`,
        ],
      ],
      221
    )

    workFigure(
      'C11-1_4',
      '恒温稀释一元弱酸，溶液体积变为原来的 55 倍，pH 从 3.00 升到 4.00。忽略水的电离。',
      (i) => {
        return (
          sensor(86, 28, 129, 'pH 3.00') +
          arrow(162, 28, 198, 28, teal, 2, 8) +
          sensor(274, 28, 129, 'pH 4.00') +
          strip(
            11,
            66,
            338,
            [
              ['读数', '稀释前', '稀释后'],
              ['体积', 'V', '55V'],
              ['c(H⁺) / (mol/L)', i ? '10⁻³' : '？', i ? '10⁻⁴' : '？'],
            ],
            [144, 97, 97],
            (row, col) => (i === 1 ? row === 2 && col > 0 : i === 2 && row === 1 && col > 0),
            33
          ) +
          txt(
            180,
            193,
            ['已电离的量怎样变？', 'c(H⁺) 变为原来的 1/10', 'n(H⁺) 的倍数 ＝ 55 × 1/10 ＝ 5.5'][i],
            pine
          ) +
          txt(
            180,
            227,
            ['加水后达到新的电离平衡', '还要考虑总体积的变化', '酸的总量不变，电离度增至原来的 5.5 倍'][i],
            edge,
            14
          )
        )
      },
      [
        [
          '浓度倍数',
          tex`由 $\mathrm{pH}$ 增加 1 可知，$c(\ce{H+})$ 从 $10^{-3}$ 变为 $10^{-4}\ \mathrm{mol/L}$，变为原来的 $1/10$。`,
        ],
        [
          '转为总量',
          tex`$n=cV$。体积增至 55 倍，故 $\ce{H+}$ 的量增至原来的 $55/10=5.5$ 倍。忽略水的电离，酸的总量不变，故电离度也增至原来的 5.5 倍。`,
        ],
      ],
      242
    )
  }

  {
    function hydrolysis(i) {
      const labels = ['纯水', '纯水', 'NaA 溶液', 'NH₄Cl 溶液']
      const ph = ['7.0', '6.5', '＞ 7', '＜ 7'][i]
      return (
        phProbe(86, 145, ph, labels[i]) +
        txt(255, 35, i === 1 ? '另一温度' : '25 °C') +
        txt(255, 70, i === 1 ? 'K_w ＝ 10⁻¹³' : 'K_w ＝ 10⁻¹⁴') +
        txt(
          255,
          106,
          ['c(H⁺) ＝ c(OH⁻)', 'c(H⁺) ＝ c(OH⁻)', 'c(H⁺) ＜ c(OH⁻)', 'c(H⁺) ＞ c(OH⁻)'][i],
          ink,
          15
        ) +
        ion(
          255,
          145,
          i < 2 ? '中性' : i === 2 ? '碱性' : '酸性',
          82,
          i < 2 ? 'jade' : i === 2 ? 'azure' : 'ochre'
        ) +
        txt(
          180,
          214,
          [
            '中性时　c(H⁺) ＝ 10⁻⁷ mol/L',
            '中性时　c(H⁺) ≈ 3.16 × 10⁻⁷ mol/L',
            'A⁻ ＋ H₂O ⇌ HA ＋ OH⁻',
            'NH₄⁺ ＋ H₂O ⇌ NH₃·H₂O ＋ H⁺',
          ][i],
          pine,
          15
        )
      )
    }
    fieldFigure(
      'C11-2',
      '先确定中性，再看水解使哪种离子增加',
      tex`$25\ ^\circ\mathrm C$ 的纯水中，$c(\ce{H+})=c(\ce{OH-})$。二者的乘积是 $10^{-14}$，所以各为 $10^{-7}\ \mathrm{mol/L}$。`,
      hydrolysis,
      [
        ['25 °C 纯水'],
        [
          '改变温度',
          tex`在 $K_{\mathrm w}=10^{-13}$ 的温度下，纯水中两种浓度仍相等。中性的 $\mathrm{pH}$ 是 $6.5$。判断中性首先要看是否满足 $c(\ce{H+})=c(\ce{OH-})$。`,
        ],
        [
          '弱酸钠盐',
          tex`回到 $25\ ^\circ\mathrm C$。一元弱酸的酸根 $\ce{A-}$ 从水中接受质子，形成 $\ce{HA}$ 和 $\ce{OH-}$，溶液呈碱性。读数只给出范围。`,
        ],
        [
          '氯化铵',
          tex`$25\ ^\circ\mathrm C$ 时，$\ce{NH4+}$ 水解，溶液中的 $c(\ce{H+})$ 大于 $c(\ce{OH-})$，呈酸性。$\ce{Cl-}$ 不参与这种水解。`,
        ],
      ],
      230
    )

    workFigure(
      'C11-2_0',
      '某温度下水的离子积为 10⁻¹²。求中性溶液的 pH。',
      (i) => {
        return (
          txt(180, 26, '中性溶液　K_w ＝ 10⁻¹²') +
          ion(92, 68, 'H⁺', 97, 'azure') +
          ion(268, 68, 'OH⁻', 97, 'ochre') +
          txt(180, 117, i ? 'x　×　x　＝　10⁻¹²' : 'c(H⁺) × c(OH⁻) ＝ 10⁻¹²', ink, 16) +
          (i === 2
            ? txt(180, 154, 'x ＝ 10⁻⁶ mol/L', pine, 16) + sensor(180, 190, 106, 'pH 6', 'jade')
            : txt(180, 157, i ? '两种浓度相等，都记为 x' : '两种离子的浓度有何关系？', pine) +
              txt(180, 193, '浓度用 mol/L 代入', edge, 14))
        )
      },
      [
        [
          '设相等的量',
          tex`中性的条件是 $c(\ce{H+})=c(\ce{OH-})$。设两者均为 $x$，代入 $K_{\mathrm w}$ 就得到 $x^2=10^{-12}$。`,
        ],
        [
          '取正平方根',
          tex`浓度为正，取 $c(\ce{H+})=10^{-6}\ \mathrm{mol/L}$。因此这个温度下中性溶液的 $\mathrm{pH}=6$。`,
        ],
      ],
      218
    )

    function joinEquations(i) {
      if (!i)
        return (
          txt(180, 26, '25 °C　一元弱酸 HA') +
          strip(
            14,
            48,
            332,
            [
              ['对象', '常数', '数值'],
              ['HA 电离', 'Kₐ', '2 × 10⁻⁵'],
              ['水的离子积', 'K_w', '10⁻¹⁴'],
              ['A⁻ 水解', 'Kₕ', '？'],
            ],
            [139, 69, 124],
            () => false,
            30
          ) +
          txt(180, 205, '电离常数和水解常数怎样联系？', pine)
        )
      return (
        txt(180, 22, '把两式相加，消去 HA 和 A⁻') +
        ion(41, 55, 'HA', 56, 'ochre') +
        equilibriumArrow(141, 183, 55) +
        txt(220, 60, 'H⁺ ＋', edge) +
        ion(293, 55, 'A⁻', 55, 'azure') +
        ion(41, 102, 'A⁻', 56, 'azure') +
        txt(100, 107, '＋ H₂O') +
        equilibriumArrow(141, 183, 102) +
        ion(219, 102, 'HA', 55, 'ochre') +
        txt(294, 107, '＋ OH⁻') +
        l(17, 133, 343, 133, light, 1.7) +
        txt(180, 163, 'H₂O ⇌ H⁺ ＋ OH⁻', ink, 16) +
        txt(
          180,
          203,
          i === 1 ? 'Kₐ × Kₕ ＝ K_w' : 'Kₕ ＝ 10⁻¹⁴ ÷ (2 × 10⁻⁵) ＝ 5 × 10⁻¹⁰',
          pine,
          i === 1 ? 17 : 15
        )
      )
    }
    workFigure(
      'C11-2_1',
      '25 °C 时，HA 的电离常数是 2 × 10⁻⁵，水的离子积是 10⁻¹⁴。求 A⁻ 的水解常数。',
      joinEquations,
      [
        [
          '把平衡相加',
          tex`第一式是 $\ce{HA}$ 的电离，第二式是 $\ce{A-}$ 的水解。两式相加得到水的电离。相加时对应的平衡常数相乘，即 $K_{\mathrm a}K_{\mathrm h}=K_{\mathrm w}$。`,
        ],
        [
          '由乘积求商',
          tex`同一温度下，$K_{\mathrm h}=K_{\mathrm w}/K_{\mathrm a}$。代入得 $10^{-14}/(2\times10^{-5})=5\times10^{-10}$。`,
        ],
      ],
      220
    )

    workFigure(
      'C11-2_2',
      '等浓度的 NaA、NaB 都是一元弱酸的正盐。25 °C 下，HA、HB 的电离常数分别为 10⁻⁵、10⁻⁸。',
      (i) => {
        if (i === 2)
          return (
            txt(180, 23, '25 °C　两种钠盐等浓度') +
            ion(54, 66, 'B⁻', 66, 'azure') +
            txt(135, 71, '＋ H₂O') +
            equilibriumArrow(180, 216, 66) +
            txt(285, 71, 'HB ＋ OH⁻', ink) +
            txt(180, 117, 'B⁻ 的水解程度更大', pine) +
            txt(180, 153, 'NaB 溶液中的 c(OH⁻) 较大', pine) +
            txt(180, 193, 'pH（NaB）＞ pH（NaA）', brick, 17)
          )
        return (
          txt(180, 22, '25 °C　两种钠盐等浓度') +
          rep(2, (j) => {
            const x = 90 + j * 180
            return (
              badge(x, 69, j ? 'NaB' : 'NaA', '', 'slate', 100, 54) +
              txt(x, 121, j ? 'HB　Kₐ ＝ 10⁻⁸' : 'HA　Kₐ ＝ 10⁻⁵') +
              txt(
                x,
                154,
                (j ? 'B⁻' : 'A⁻') + '　Kₕ ＝ ' + (i ? (j ? '10⁻⁶' : '10⁻⁹') : '？'),
                i ? pine : edge
              )
            )
          }) +
          split(180, 38, 129) +
          txt(180, 194, i ? 'Kₕ ＝ K_w / Kₐ' : '比较两种阴离子的水解', pine, 16)
        )
      },
      [
        [
          '比较水解常数',
          tex`同温下 $K_{\mathrm w}$ 相同。$\ce{HB}$ 更弱，它的共轭碱 $\ce{B-}$ 更易水解。两种阴离子的水解常数依次是 $10^{-9}$、$10^{-6}$。`,
        ],
        [
          '由水解比较 pH',
          tex`等浓度时，$\ce{B-}$ 水解产生的 $\ce{OH-}$ 较多，$\ce{NaB}$ 溶液的 $\mathrm{pH}$ 较大。两种盐溶液里除了酸根阴离子，还有 $\ce{OH-}$。`,
        ],
      ],
      212
    )

    workFigure(
      'C11-2_3',
      '25 °C 的 0.1 mol/L NaHA 溶液，已知二元弱酸的两级电离常数为 10⁻³ 与 10⁻⁸，水的离子积为 10⁻¹⁴。',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '25 °C　NaHA　0.1 mol/L') +
            ion(180, 66, 'HA⁻', 79, 'slate') +
            arrow(145, 88, 96, 122, teal, 2.2, 8) +
            arrow(215, 88, 264, 122, brick, 2.2, 8) +
            txt(78, 151, '电离 ？', pine) +
            txt(282, 151, '水解 ？', brick) +
            txt(180, 188, 'Kₐ₁ ＝ 10⁻³　Kₐ₂ ＝ 10⁻⁸') +
            txt(180, 218, 'K_w ＝ 10⁻¹⁴', edge)
          )
        return (
          txt(180, 24, 'HA⁻ 可以给出或接受一个质子') +
          ion(60, 60, '电离', 75, 'jade') +
          txt(225, 64, 'HA⁻ ⇌ H⁺ ＋ A²⁻') +
          txt(225, 94, 'Kₐ₂ ＝ 10⁻⁸', pine) +
          ion(60, 132, '水解', 75, 'ochre') +
          txt(225, 136, 'HA⁻ ＋ H₂O ⇌ H₂A ＋ OH⁻', ink, 15) +
          txt(225, 167, i === 2 ? 'Kₕ ＝ 10⁻¹¹' : 'Kₕ ＝ K_w / Kₐ₁', brick) +
          txt(180, 210, i === 2 ? '10⁻⁸ ＞ 10⁻¹¹，溶液呈酸性' : '与 H₂A 对应的是水解这一行', pine, 16)
        )
      },
      [
        [
          '辨认两种方向',
          tex`$\ce{HA-}$ 给出质子生成 $\ce{A^2-}$，用 $K_{\mathrm{a2}}$。从水中接受质子生成 $\ce{H2A}$ 时，对应的水解常数为 $K_{\mathrm w}/K_{\mathrm{a1}}$。`,
        ],
        [
          '比较常数',
          tex`$K_{\mathrm h}=10^{-14}/10^{-3}=10^{-11}$，小于 $K_{\mathrm{a2}}=10^{-8}$。电离作用强于水解，溶液呈酸性。`,
        ],
      ],
      233
    )

    workFigure(
      'C11-2_4',
      '25 °C 的一元弱酸钠盐 NaA，浓度 0.100 mol/L，pH 为 9.00，水的离子积为 10⁻¹⁴。求 HA 的电离常数。',
      (i) => {
        if (i === 2)
          return (
            txt(180, 25, 'A⁻ ＋ H₂O ⇌ HA ＋ OH⁻') +
            strip(
              13,
              43,
              334,
              [
                ['物种', 'A⁻', 'HA', 'OH⁻'],
                ['mol/L', '0.100', '10⁻⁵', '10⁻⁵'],
              ],
              [85, 83, 83, 83],
              (row, col) => row === 1 && col > 1,
              30
            ) +
            txt(180, 126, '各浓度均取近似值', edge, 14) +
            txt(180, 162, 'Kₕ ≈ (10⁻⁵)² ÷ 0.100 ＝ 10⁻⁹', pine) +
            txt(180, 203, 'Kₐ ≈ 10⁻¹⁴ ÷ 10⁻⁹ ＝ 10⁻⁵', brick, 16)
          )
        return (
          phProbe(85, 139, '9.00', 'NaA 溶液') +
          txt(256, 31, '25 °C') +
          txt(256, 64, '0.100 mol/L') +
          txt(256, 96, 'K_w ＝ 10⁻¹⁴', edge) +
          txt(256, 131, i ? 'c(OH⁻) ＝ 10⁻⁵' : 'c(OH⁻) ＝ ？', pine) +
          txt(256, 159, '单位 mol/L', edge, 14) +
          txt(180, 204, i ? '水解生成的 HA 与 OH⁻ 近似等浓度' : '由盐的 pH 反推 HA 的电离常数', pine)
        )
      },
      [
        [
          '求水解量',
          tex`$c(\ce{H+})=10^{-9}\ \mathrm{mol/L}$。由水的离子积求得 $c(\ce{OH-})=10^{-5}\ \mathrm{mol/L}$，远大于 $c(\ce{H+})$，故 $c(\ce{HA})\approx c(\ce{OH-})$。`,
        ],
        [
          '先算水解常数',
          tex`按题意取 $c(\ce{A-})\approx0.100\ \mathrm{mol/L}$。代入水解平衡式得到 $K_{\mathrm h}\approx10^{-9}$，再由 $K_{\mathrm a}K_{\mathrm h}=K_{\mathrm w}$ 求出 $K_{\mathrm a}\approx10^{-5}$。`,
        ],
      ],
      221
    )
  }

  {
    // Each token counts charge or a conserved chemical unit. A row
    // illustrates one species at a time, not a proposed composition.
    function marks(cx, cy, count, sign) {
      const color = sign === '−' ? blue : sign === '+' ? brick : pine
      if (!count) return txt(cx, cy + 5, '0', edge)
      return group(
        rep(count, (k) => {
          const x = cx + (k - (count - 1) / 2) * 27
          return chip(x - 11, cy - 11, 22, 22, color) + txt(x, cy + 5, sign, ivory, 15)
        }),
        'data-units="' + count + '"'
      )
    }
    function totals(i) {
      const a = i === 2
      return (
        txt(180, 24, 'Na₂CO₃ 溶液 · 每个粒子怎样计数') +
        txt(67, 56, '含碳粒子', edge) +
        txt(186, 56, '负电荷数', edge) +
        txt(294, 56, '碳原子数', edge) +
        rep(3, (k) => {
          const y = 85 + 42 * k
          return (
            ion(67, y, ['H₂CO₃', 'HCO₃⁻', 'CO₃²⁻'][k], 96, 'slate') +
            (a ? marks(186, y, k, '−') : i ? txt(186, y + 5, k + ' 份', blue) : marks(186, y, k, '−')) +
            (i ? marks(294, y, 1, 'C') : txt(294, y + 5, '？', edge))
          )
        }) +
        txt(
          180,
          215,
          [
            '电荷式还要计入 Na⁺、H⁺ 和 OH⁻',
            '每个含碳粒子都只含一个碳原子',
            '1 mol CO₃²⁻ 含 1 mol C，带 2 mol 负电荷',
          ][i],
          pine,
          14
        )
      )
    }
    fieldFigure(
      'C11-3',
      '写守恒式时，同一粒子要数几次',
      tex`密闭碳酸钠溶液中，先看负电荷。每个 $\ce{CO3^2-}$ 带两份负电荷，每个 $\ce{HCO3-}$ 只带一份。另有 $\ce{OH-}$。正电荷来自 $\ce{Na+}$ 和 $\ce{H+}$。`,
      totals,
      [
        ['数电荷'],
        [
          '追踪碳',
          tex`忽略气体逸出，把溶解的 $\ce{CO2}$ 并入 $\ce{H2CO3}$。这三种含碳形式的浓度直接相加就是总碳浓度。离子带几个电荷不影响这一计数。`,
        ],
        [
          '对照两式',
          tex`只用 $\ce{Na2CO3}$ 和水配制时，$c(\ce{Na+})$ 是总碳浓度的两倍。把这个关系代入电荷守恒式，含 $\ce{CO3^2-}$ 的两项可以消去。`,
        ],
      ],
      230
    )

    workFigure(
      'C11-3_0',
      '碳酸钠水溶液中，哪些项应计入负电荷总浓度？',
      (i) => {
        if (!i)
          return (
            txt(180, 23, 'Na₂CO₃ 水溶液') +
            vessel(180, 125, 206, 83, 0.66, 'water', '', false) +
            shelf(63, 125, 297, 10, 'slate') +
            txt(180, 169, '正电荷总浓度 ＝ 负电荷总浓度', pine, 16) +
            txt(180, 202, '哪一项应放在等式右边？', edge, 14)
          )
        const names = ['Na⁺', 'H₂CO₃', 'HCO₃⁻', 'CO₃²⁻']
        return (
          txt(180, 24, '逐一看选项对应的粒子') +
          rep(4, (j) => {
            const y = 53 + 39 * j
            return (
              ion(65, y, names[j], 93, 'slate') +
              marks(174, y, [1, 0, 1, 2][j], j ? '−' : '+') +
              txt(
                277,
                y + 5,
                i === 1
                  ? ['正电荷', '不带电', '负电荷', '负电荷'][j]
                  : ['不计入', '不计入', 'c(HCO₃⁻)', '2c(CO₃²⁻)'][j],
                i === 2 && j === 3 ? brick : edge,
                15
              )
            )
          }) +
          txt(180, 211, i === 1 ? '负电荷数取电荷数的绝对值' : '碳酸根浓度乘 2 才是它的负电荷贡献', pine, 14)
        )
      },
      [
        ['按电性分开', tex`$\ce{Na+}$ 带正电，$\ce{H2CO3}$ 不带电。$\ce{HCO3-}$ 与 $\ce{CO3^2-}$ 都带负电。`],
        [
          '乘电荷数',
          tex`每个 $\ce{CO3^2-}$ 有两个单位负电荷，因此有 $2c(\ce{CO3^2-})$ 这一项。完整的负电荷总浓度还要加 $c(\ce{HCO3-})$ 和 $c(\ce{OH-})$。`,
        ],
      ],
      225
    )

    workFigure(
      'C11-3_1',
      '密闭，只用 NaHCO₃ 和水配制，忽略气体逸出。溶解的 CO₂ 并入 H₂CO₃。求钠离子浓度的表达式。',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '密闭　只加入 NaHCO₃ 和水') +
            tank(
              180,
              132,
              224,
              79,
              79,
              r(72, 81, 216, 50, '#d7eeef') + txt(180, 113, 'NaHCO₃ 水溶液', ink, 16),
              false,
              '#f8fbf8'
            ) +
            txt(180, 172, '溶解的 CO₂ 并入 H₂CO₃', edge) +
            txt(180, 202, 'c(Na⁺) ＝ ？', pine, 16)
          )
        return (
          txt(180, 23, 'NaHCO₃　Na 与 C 的数目比为 1∶1') +
          ion(70, 64, 'Na⁺', 72, 'azure') +
          ion(244, 64, '总碳', 82, 'jade') +
          rep(3, (j) => {
            const x = 126 + 91 * j
            return (
              arrow(244, 84, x, 115, pine, 1.8, 7) + ion(x, 135, ['H₂CO₃', 'HCO₃⁻', 'CO₃²⁻'][j], 82, 'jade')
            )
          }) +
          (i === 1
            ? txt(180, 186, '三种含碳形式各含一个碳原子', pine)
            : txt(180, 180, 'c(Na⁺) ＝ c(H₂CO₃) ＋ c(HCO₃⁻)', ink, 15) +
              txt(233, 204, '＋ c(CO₃²⁻)', pine, 15))
        )
      },
      [
        [
          '由配料找比例',
          tex`初始钠和碳都只来自 $\ce{NaHCO3}$。每份含一个 Na 和一个 C，钠离子浓度等于总碳浓度。`,
        ],
        [
          '把含碳项相加',
          tex`三种形式各含一个 C。故 $c(\ce{Na+})=c(\ce{H2CO3})+c(\ce{HCO3-})+c(\ce{CO3^2-})$。此处数碳，不给碳酸根乘 2。`,
        ],
      ],
      219
    )

    workFigure(
      'C11-3_2',
      '一元弱酸 HA 和 NaA 的分析浓度相等，所得溶液呈酸性。比较 HA 和 A⁻ 的平衡浓度。',
      (i) => {
        if (!i)
          return (
            txt(180, 25, 'HA 与 NaA 的分析浓度相等') +
            partition(21, 53, 318, ['来自 HA', '来自 NaA'], [1, 1], [warm, ice]) +
            txt(180, 121, '只表示配料，溶液呈酸性', edge, 14) +
            ion(99, 168, 'c(HA)', 112, 'ochre') +
            txt(180, 173, '？') +
            ion(261, 168, 'c(A⁻)', 112, 'azure') +
            txt(180, 211, '比较平衡浓度', pine)
          )
        if (i === 1)
          return (
            txt(180, 24, '溶液呈酸性') +
            ion(90, 64, 'c(H⁺)', 116, 'ochre') +
            txt(180, 69, '＞', brick, 18) +
            ion(270, 64, 'c(OH⁻)', 116, 'azure') +
            txt(180, 117, 'c(Na⁺) ＋ c(H⁺) ＝ c(A⁻) ＋ c(OH⁻)') +
            txt(180, 159, 'c(A⁻) − c(Na⁺) ＝ c(H⁺) − c(OH⁻)', ink, 15) +
            txt(180, 202, '右边大于零，c(A⁻) ＞ c(Na⁺)', pine, 16)
          )
        return (
          txt(180, 24, '总 A 浓度 ＝ 2c(Na⁺)') +
          partition(21, 48, 318, ['c(Na⁺)', 'c(Na⁺)'], [1, 1], [fog, fog]) +
          partition(21, 116, 318, ['c(HA)', 'c(A⁻)'], [0.4, 0.6], [warm, ice]) +
          dash(180, 90, 180, 161, ink, 1.5) +
          txt(180, 184, '分界点只表示大小关系', edge, 14) +
          txt(180, 216, 'c(A⁻) ＞ c(Na⁺) ＞ c(HA)', pine, 16)
        )
      },
      [
        [
          '用电荷守恒',
          tex`酸性说明 $c(\ce{H+})>c(\ce{OH-})$。将电荷守恒式移项，得到 $c(\ce{A-})-c(\ce{Na+})>0$。`,
        ],
        [
          '找总量的一半',
          tex`配料时两者分析浓度相同，故 $c(\ce{A-})+c(\ce{HA})=2c(\ce{Na+})$。$\ce{A-}$ 超过总量的一半，留给 $\ce{HA}$ 的就不足一半。`,
        ],
      ],
      232
    )

    workFigure(
      'C11-3_3',
      '只用二元弱酸 H₂A 的钠盐 Na₂A 和水配制。用两类守恒关系消去钠离子浓度。',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '仅用 Na₂A 和水配制') +
            badge(180, 75, 'Na₂A', '', 'azure', 109, 58) +
            rep(
              2,
              (j) =>
                arrow(180, 108, 92 + 176 * j, 144, j ? teal : blue, 2, 8) +
                txt(92 + 176 * j, 171, j ? '物料守恒' : '电荷守恒', edge)
            ) +
            txt(180, 211, '两式都要用到 c(Na⁺)', pine)
          )
        if (i < 3)
          return (
            txt(180, 24, i === 1 ? '电荷守恒　比较正负电荷' : '物料守恒　每份 A 对应两份 Na') +
            strip(
              15,
              45,
              330,
              i === 1
                ? [
                    ['带正电', '带负电'],
                    ['Na⁺、H⁺', 'OH⁻、HA⁻、A²⁻'],
                  ]
                : [
                    ['钠的形式', 'A 的形式'],
                    ['Na⁺', 'H₂A、HA⁻、A²⁻'],
                  ],
              [139, 191],
              () => false,
              35
            ) +
            txt(180, 150, i === 1 ? 'c(Na⁺) ＋ c(H⁺)' : 'c(Na⁺)', ink, 16) +
            txt(
              180,
              179,
              i === 1 ? '＝ c(OH⁻) ＋ c(HA⁻) ＋ 2c(A²⁻)' : '＝ 2[c(H₂A) ＋ c(HA⁻) ＋ c(A²⁻)]',
              pine,
              15
            ) +
            txt(180, 214, i === 1 ? 'A²⁻ 带两份负电荷' : '把这个结果代回电荷守恒式', edge, 14)
          )
        return (
          txt(180, 24, '代入后比较各含 A 项的系数') +
          strip(
            13,
            42,
            334,
            [
              ['系数', 'H₂A', 'HA⁻', 'A²⁻'],
              ['左边', '2', '2', '2'],
              ['右边', '0', '1', '2'],
              ['左减右', '2', '1', '0'],
            ],
            [94, 80, 80, 80],
            (row, col) => row === 3 && col > 0,
            29
          ) +
          txt(180, 188, 'c(OH⁻) ＝ c(H⁺) ＋ c(HA⁻)', ink) +
          txt(237, 216, '＋ 2c(H₂A)', pine)
        )
      },
      [
        [
          '数电荷',
          tex`只计带电粒子。$\ce{A^2-}$ 的浓度乘 2，$\ce{HA-}$ 的浓度乘 1。中性分子 $\ce{H2A}$ 不出现在电荷式中。`,
        ],
        [
          '追踪 A',
          tex`每个 $\ce{Na2A}$ 给出两个 $\ce{Na+}$。A 只在 $\ce{A^2-}$、$\ce{HA-}$、$\ce{H2A}$ 三种形式间转化，三者浓度之和等于钠离子浓度的一半。`,
        ],
        [
          '代入相消',
          tex`把物料式表示的 $c(\ce{Na+})$ 代入电荷式。两边各含 $2c(\ce{A^2-})$，相减后只余 $c(\ce{OH-})=c(\ce{H+})+c(\ce{HA-})+2c(\ce{H2A})$。`,
        ],
      ],
      232
    )

    workFigure(
      'C11-3_4',
      '混合 20.00 mL 二元弱酸 H₂A 与 30.00 mL NaOH，浓度均为 0.10 mol/L。平衡时 H₂A、A²⁻ 的浓度分别为 0.002、0.021 mol/L。',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '两份原液浓度均为 0.10 mol/L') +
            rep(2, (j) => {
              const x = 91 + j * 178
              return (
                measure(x - 31, 106, 42, 64, j ? 30 : 20, 40, '', undefined, 4) +
                txt(x + 34, 65, j ? 'NaOH' : 'H₂A') +
                txt(x + 34, 91, j ? '30.00 mL' : '20.00 mL', edge, 14)
              )
            }) +
            txt(180, 142, '混合后的浓度 / (mol/L)', edge, 14) +
            strip(
              15,
              157,
              330,
              [
                ['H₂A', 'HA⁻', 'A²⁻'],
                ['0.002', '？', '0.021'],
              ],
              [110, 110, 110],
              () => false,
              29
            )
          )
        if (i === 1)
          return (
            txt(180, 24, '混合后总体积 50.00 mL') +
            strip(
              14,
              41,
              332,
              [
                ['成分', '物质的量', '浓度 / (mol/L)'],
                ['总 A', '2.00 mmol', '0.040'],
                ['Na⁺', '3.00 mmol', '0.060'],
              ],
              [80, 114, 138],
              (row) => row === 1,
              32
            ) +
            txt(180, 170, 'c(HA⁻) ＝ 0.040 − 0.002 − 0.021', ink) +
            txt(243, 204, '＝ 0.017 mol/L', pine, 16)
          )
        return (
          txt(180, 24, '先看 Na⁺ 与含 A 离子的电荷贡献') +
          strip(
            12,
            42,
            336,
            [
              ['mol/L', 'Na⁺', 'HA⁻', 'A²⁻'],
              ['浓度', '0.060', '0.017', '0.021'],
              ['按电荷数折算', '0.060', '0.017', '0.042'],
            ],
            [112, 74, 74, 76],
            (row, col) => row === 2 && col === 3,
            31
          ) +
          txt(180, 161, '0.060 − 0.017 − 0.042 ＝ 0.001', ink, 15) +
          txt(180, 189, 'c(OH⁻) − c(H⁺) ＝ 0.001 mol/L', pine, 15) +
          txt(180, 218, 'OH⁻ 浓度较大，溶液呈碱性', brick)
        )
      },
      [
        [
          '用物料守恒',
          tex`混合后，A 的总浓度为 $2.00/50.00=0.040\ \mathrm{mol/L}$。减去已知两种形式的浓度，得到 $c(\ce{HA-})=0.017\ \mathrm{mol/L}$。同时求出钠离子浓度。`,
        ],
        [
          '用电荷守恒',
          tex`$c(\ce{OH-})-c(\ce{H+})=c(\ce{Na+})-c(\ce{HA-})-2c(\ce{A^2-})$。代入后差值为正，故呈碱性。若提前忽略氢离子和氢氧根离子，就会丢掉要判断的差值。`,
        ],
      ],
      233
    )
  }

  {
    // The rubber tube, glass bead and nozzle distinguish a base burette.
    // The narrow ticks on this overview are not used to infer a volume.
    function titrator(x, y) {
      return g(
        x,
        y,
        shelf(-58, 174, 64, 10, 'slate') +
          panel(-53, 22, 9, 154, 'slate') +
          panel(-58, 161, 21, 14, 'ochre') +
          panel(-53, 38, 70, 8, 'slate') +
          screw(-49, 41) +
          burette(12, 7, 91, 0.22, true, 'water', true) +
          crisp(
            r(-1, 36, 25, 9, ink) +
              r(1, 37, 21, 6, '#a5c8c3') +
              r(2, 38, 18, 2, ivory) +
              r(5, 39, 13, 2, '#b47c34')
          ) +
          conical(12, 174, 'acid', 0.83)
      )
    }
    workFigure(
      'C11-4_0',
      '25 °C，0.10 mol/L 氢氧化钠溶液滴定 0.10 mol/L 醋酸。计量点的溶液呈碱性，判断原因。',
      (i) => {
        if (i === 2)
          return (
            txt(180, 24, '计量点溶液　25 °C') +
            txt(180, 64, 'CH₃COO⁻ ＋ H₂O ⇌ CH₃COOH ＋ OH⁻', ink, 16) +
            ion(76, 120, 'CH₃COO⁻', 106, 'azure') +
            ion(283, 120, 'H₂O', 88, 'slate') +
            arrow(229, 120, 139, 120, pine, 2.5, 8) +
            txt(180, 107, 'H⁺', pine, 16) +
            txt(180, 170, '醋酸根从水中接受质子', pine) +
            txt(180, 203, 'c(OH⁻) ＞ c(H⁺)，溶液呈碱性', brick)
          )
        return (
          titrator(73, 9) +
          txt(244, 32, '25 °C　滴定至计量点') +
          txt(244, 68, 'NaOH　0.10 mol/L', edge) +
          txt(244, 107, 'CH₃COOH', edge) +
          txt(244, 134, '0.10 mol/L', edge) +
          txt(244, 171, i ? '两者恰好完全反应' : '此时 pH ＞ 7', pine) +
          txt(180, 216, i ? 'CH₃COOH ＋ NaOH → CH₃COONa ＋ H₂O' : '碱性来自哪里？', ink, 14)
        )
      },
      [
        [
          '按计量反应',
          tex`一元酸和一元碱按 $1:1$ 恰好完全中和，得到醋酸钠溶液。这里没有过量加入的氢氧化钠。`,
        ],
        [
          '判断水解',
          tex`$\ce{CH3COO- + H2O <=> CH3COOH + OH-}$。醋酸根水解生成氢氧根离子，所以计量点的溶液显碱性。`,
        ],
      ],
      232
    )

    function readingsPlot(i) {
      const volumes = [18.6, 18.62, 20.12]
      const x = (v) => 63 + 121 * (v - 18.5)
      const mean = (volumes[0] + volumes[1]) / 2
      return (
        txt(180, 24, '三次滴定消耗的碱液体积 / mL') +
        rep(3, (j) => {
          const y = 53 + j * 34,
            v = volumes[j]
          const muted = i && j === 2
          return (
            txt(28, y + 5, ['甲', '乙', '丙'][j], edge) +
            l(x(18.5), y, x(20.2), y, line, 1.7) +
            group(
              muted
                ? l(x(v) - 5, y - 5, x(v) + 5, y + 5, brick, 2.6) +
                    l(x(v) + 5, y - 5, x(v) - 5, y + 5, brick, 2.6)
                : bulb(x(v), y, 4.8, teal),
              'data-volume-ml="' + v.toFixed(2) + '"'
            ) +
            txt(312, y + 5, v.toFixed(2), muted ? brick : pine)
          )
        }) +
        (i === 2 ? dash(x(mean), 38, x(mean), 105, pine, 1.65) : '') +
        l(x(18.5), 143, x(20.2), 143, edge, 1.5) +
        rep(4, (j) => {
          const v = 18.5 + 0.5 * j
          return l(x(v), 143, x(v), 149, edge, 1.5) + txt(x(v), 168, v.toFixed(1), edge, 14)
        }) +
        txt(
          180,
          196,
          ['一元酸 20.00 mL，碱液 0.1000 mol/L', '相近的两次只差 0.02 mL', '有效体积平均值为 18.61 mL'][i],
          pine
        ) +
        txt(
          180,
          226,
          ['比较平行测定的读数', '剔除 20.12 mL，保留另两次', '0.1000 × 18.61 ÷ 20.00 ＝ 0.09305'][i],
          i === 2 ? brick : edge
        )
      )
    }
    workFigure(
      'C11-4_1',
      '取 20.00 mL 一元酸，用 0.1000 mol/L NaOH 滴定。三次碱液用量为 18.60、18.62、20.12 mL。',
      readingsPlot,
      [
        [
          '判断离群值',
          tex`前两次只差 $0.02\ \mathrm{mL}$，第三次明显偏离这一组。按题意剔除第三次数据，不能把三次读数全部取平均。`,
        ],
        [
          '求平均再换算',
          tex`碱液用量平均为 $18.61\ \mathrm{mL}$。一元酸与氢氧化钠等物质的量中和。用碱液浓度乘平均体积，再除以酸液体积，得 $0.09305\ \mathrm{mol/L}$。`,
        ],
      ],
      241
    )

    workFigure(
      'C11-4_2',
      '以 0.10 mol/L NaOH 滴定 20.00 mL 同浓度的一元弱酸 HA，25 °C 下加碱至 10.00 mL，pH 为 5。',
      (i) => {
        if (!i)
          return (
            titrator(71, 8) +
            txt(246, 31, '25 °C　等浓度') +
            txt(246, 60, '0.10 mol/L', edge) +
            txt(246, 100, 'NaOH　10.00 mL') +
            txt(246, 136, 'HA　20.00 mL') +
            sensor(246, 174, 123, 'pH 5', 'jade') +
            txt(180, 218, '由加入的碱液体积求 Kₐ', pine)
          )
        return (
          txt(180, 23, 'HA ＋ OH⁻ → A⁻ ＋ H₂O') +
          strip(
            14,
            42,
            332,
            [
              ['mmol', 'HA', 'OH⁻', 'A⁻'],
              ['反应前', '2.00', '1.00', '0'],
              ['反应后', '1.00', '0', '1.00'],
            ],
            [98, 78, 78, 78],
            (row, col) => row === 2 && [1, 3].includes(col),
            30
          ) +
          txt(180, 158, '只列中和计量，暂不计电离和水解', edge, 14) +
          txt(180, 188, i === 1 ? '剩余的 HA 与生成的 A⁻ 等量' : 'Kₐ ＝ c(H⁺) × c(A⁻) / c(HA)', pine) +
          txt(
            180,
            220,
            i === 1 ? '同在一份溶液中，故浓度近似相等' : '由 pH ＝ 5 得 Kₐ ≈ 10⁻⁵',
            i === 1 ? edge : brick,
            15
          )
        )
      },
      [
        [
          '列中和计量',
          tex`原有 $2.00\ \mathrm{mmol}$ HA，加入 $1.00\ \mathrm{mmol}$ NaOH 后中和一半。忽略少量电离和水解的影响，剩余 HA 和生成的 $\ce{A-}$ 各 $1.00\ \mathrm{mmol}$。`,
        ],
        [
          '代入电离常数',
          tex`此时 $c(\ce{A-})/c(\ce{HA})\approx1$。由 $\mathrm{pH}=5$ 得 $c(\ce{H+})=10^{-5}\ \mathrm{mol/L}$，所以 $K_{\mathrm a}\approx10^{-5}$。`,
        ],
      ],
      235
    )

    function nozzle(cx, y, bubble) {
      return g(
        cx,
        y,
        crisp(
          r(-14, 0, 28, 32, ink) +
            r(-12, 0, 24, 31, '#96c2ce') +
            r(-9, 0, 15, 31, ice) +
            r(-6, 3, 3, 22, white) +
            r(-17, 21, 34, 32, '#65433e') +
            r(-15, 23, 30, 28, '#c68142') +
            r(-11, 23, 4, 28, '#f2cc76') +
            r(9, 23, 4, 28, '#955932')
        ) +
          o(0, 37, 12, '#fff0c7', '#704d34', 1.7) +
          o(0, 37, 8, '#b5d5df', ink, 1.6) +
          dot(-3, 34, 2, white) +
          p('M-11 52V79L-5 89V104H5V89L11 79V52', ink, 2.2, '#a2d8e1') +
          l(-7, 54, -7, 75, white, 2.5) +
          l(-2, 90, -2, 102, white, 1.5) +
          (bubble ? ellipse(1, 68, 7, 11, white, blue) : '')
      )
    }
    workFigure(
      'C11-4_3',
      '25 °C，20.00 mL 盐酸中实际流入 30.00 mL 同浓度碱液。另一次滴定时尖嘴中气泡由有到无。',
      (i) => {
        if (i === 3)
          return (
            txt(180, 24, '另一次测定　碱式滴定管尖嘴放大') +
            nozzle(82, 40, true) +
            nozzle(278, 40, false) +
            arrow(136, 100, 224, 100, teal, 2.3, 9) +
            txt(180, 80, '填入碱液', edge, 14) +
            txt(82, 169, '起初有气泡') +
            txt(278, 169, '终点气泡消失') +
            txt(180, 202, '读数差 ＞ 流入锥形瓶的体积', pine) +
            txt(180, 232, '按读数计算，酸浓度偏高', brick)
          )
        if (!i)
          return (
            titrator(71, 10) +
            txt(246, 33, '25 °C　0.100 mol/L') +
            txt(246, 71, '盐酸 20.00 mL', edge) +
            txt(246, 110, 'NaOH 实际流入', edge) +
            txt(246, 140, '30.00 mL', pine, 17) +
            txt(246, 179, 'K_w ＝ 10⁻¹⁴') +
            txt(180, 224, '另一次滴定中，尖嘴气泡到终点时消失', edge, 14)
          )
        return (
          txt(180, 26, 'H⁺ ＋ OH⁻ → H₂O') +
          strip(
            14,
            42,
            332,
            [
              ['中和计量', 'H⁺', 'OH⁻'],
              ['反应前 / mmol', '2.00', '3.00'],
              ['反应后 / mmol', '0', '1.00'],
            ],
            [146, 93, 93],
            (row, col) => row === 2 && col === 2,
            31
          ) +
          txt(180, 164, '混合后总体积 50.00 mL', edge) +
          txt(180, 195, i === 1 ? '过量 3.00 − 2.00 ＝ 1.00 mmol' : 'c(OH⁻) ＝ 0.0200 mol/L', pine) +
          txt(
            180,
            229,
            i === 1 ? '过量的碱决定溶液的 pH' : 'pH ＝ 14 ＋ lg 0.0200 ＝ 12.30',
            i === 1 ? edge : brick
          )
        )
      },
      [
        [
          '找过量物质',
          tex`实际流入的氢氧根离子为 $3.00\ \mathrm{mmol}$，盐酸提供 $2.00\ \mathrm{mmol}$ 氢离子，剩余 $1.00\ \mathrm{mmol}$ 氢氧根离子。`,
        ],
        [
          '用总体积',
          tex`$c(\ce{OH-})=1.00/50.00=0.0200\ \mathrm{mol/L}$。由 $K_{\mathrm w}=10^{-14}$，得 $\mathrm{pH}=14+\lg(0.0200)=12.30$。`,
        ],
        [
          '追踪气泡',
          '另一次测定中，一部分碱液补进了尖嘴内原来气泡占据的位置。滴定管的读数差包含这部分体积。用偏大的体积算未知酸浓度，结果偏高。',
        ],
      ],
      247
    )

    workFigure(
      'C11-4_4',
      '20.00 mL 二元酸 H₂A 被 0.1000 mol/L NaOH 逐级定量中和。两个计量点间另耗碱 12.40 mL。',
      (i) => {
        return (
          txt(180, 23, '相邻两个计量点 · 滴入碱液的体积') +
          dim(78, 67, 282, 67, edge) +
          txt(180, 56, '12.40 mL', pine, 16) +
          rep(2, (k) => dash(78 + 204 * k, 72, 78 + 204 * k, 113, edge)) +
          arrow(26, 96, 334, 96, ink, 1.7, 8) +
          (i ? l(78, 96, 282, 96, i === 1 ? teal : brick, 3.2) : '') +
          rep(
            2,
            (k) =>
              bulb(78 + 204 * k, 96, 5, k ? brick : blue) +
              txt(78 + 204 * k, 132, k ? '第二计量点' : '第一计量点', edge, 14)
          ) +
          (i === 2
            ? txt(180, 168, 'n(H₂A) ＝ 0.1000 × 12.40 mmol', ink) +
              txt(180, 203, '1.240 ÷ 20.00 ＝ 0.06200 mol/L', brick, 16)
            : txt(180, 170, i ? 'HA⁻ ＋ OH⁻ → A²⁻ ＋ H₂O' : '原酸 20.00 mL，碱液 0.1000 mol/L', ink) +
              txt(180, 206, i ? '这一步每份酸只再消耗一份碱' : '两次突跃之间发生什么反应？', pine))
        )
      },
      [
        [
          '圈定第二步',
          tex`第一计量点处按计量已把 $\ce{H2A}$ 转成等量的 $\ce{HA-}$。到第二计量点的这段只中和余下的一个质子。`,
        ],
        [
          '由间隔反推',
          tex`两点间消耗 $0.1000\times12.40=1.240\ \mathrm{mmol}$ 碱，等于原酸的物质的量。除以原酸体积 $20.00\ \mathrm{mL}$，得 $0.06200\ \mathrm{mol/L}$。`,
        ],
      ],
      221
    )
  }

  {
    // Physical colours matter here. The deposit is white for AgCl and
    // pale yellow for AgBr; the geometry does not encode precipitate mass.
    function deposit(cx, y, w, h, liquid, solid = '', rim = '#7c9596', fraction = 0.69) {
      const inside = solid ? sediment(4, h - 4, w - 8, 12, solid, rim) : ''
      return (
        vessel(cx, y, w, h, fraction, liquid, inside, false) +
        shelf(cx - w / 2 - 8, y, cx + w / 2 + 8, 8, 'slate')
      )
    }
    workFigure(
      'C11-5_0',
      '无固体。混合瞬间，银离子和氯离子的浓度都是 10⁻⁵ mol/L，氯化银的溶度积为 1.8 × 10⁻¹⁰。',
      (i) => {
        if (i === 2)
          return (
            txt(180, 23, '同一标度比较　读数均乘 10⁻¹⁰') +
            rep(2, (j) => {
              const y = 63 + j * 53
              return (
                txt(43, y + 5, j ? 'K_sp' : 'Q', edge, 16) +
                r(85, y - 9, 180, 18, '#dfebe5') +
                r(85, y - 9, j ? 162 : 90, 18, j ? blue : teal) +
                txt(307, y + 5, j ? '1.8' : '1', ink, 16)
              )
            }) +
            l(85, 39, 85, 141, edge, 1.65) +
            txt(180, 174, 'Q ＜ K_sp', pine, 17) +
            txt(180, 207, '溶液未饱和，没有 AgCl 析出', pine)
          )
        return (
          txt(180, 24, 'AgCl　K_sp ＝ 1.8 × 10⁻¹⁰') +
          deposit(83, 127, 110, 73, 'water') +
          txt(254, 64, 'c(Ag⁺) ＝ 10⁻⁵') +
          txt(254, 98, 'c(Cl⁻) ＝ 10⁻⁵') +
          txt(254, 132, '单位 mol/L', edge, 14) +
          txt(180, 174, i ? 'Q ＝ c(Ag⁺) × c(Cl⁻)' : '混合瞬间，溶液中没有固体', edge) +
          txt(180, 206, i ? 'Q ＝ 10⁻⁵ × 10⁻⁵ ＝ 10⁻¹⁰' : '判断相对于 AgCl 的饱和状态', pine)
        )
      },
      [
        [
          '计算离子积',
          '题目已经给出混合瞬间的浓度，无需再除以总体积。银离子与氯离子的计量比为一比一，直接将两种浓度相乘。',
        ],
        [
          '比较饱和度',
          tex`$Q=1.0\times10^{-10}<K_{\mathrm{sp}}$，溶液对于 $\ce{AgCl}$ 未饱和。刚好饱和要求两者相等。`,
        ],
      ],
      222
    )

    workFigure(
      'C11-5_1',
      '难溶物 M(OH)₂ 的溶度积为 4 × 10⁻¹²。纯水中的摩尔溶解度为 s，忽略水的电离与副反应。',
      (i) => {
        if (!i)
          return (
            txt(180, 26, 'M(OH)₂　K_sp ＝ 4 × 10⁻¹²') +
            badge(180, 85, 's', 'mol/L', 'slate', 84, 69) +
            txt(180, 151, '纯水中溶解，忽略水的电离', edge) +
            txt(180, 188, '求摩尔溶解度，换算为 mmol/L', pine)
          )
        return (
          txt(180, 25, 'M(OH)₂(s) ⇌ M²⁺(aq) ＋ 2OH⁻(aq)') +
          ion(73, 75, 'M²⁺', 80, 'azure') +
          txt(141, 80, '＋', edge) +
          ion(206, 75, 'OH⁻', 74, 'ochre') +
          ion(291, 75, 'OH⁻', 74, 'ochre') +
          dim(35, 108, 111, 108, blue) +
          dim(170, 108, 327, 108, brick) +
          txt(73, 135, 's', blue, 17) +
          txt(248, 135, '2s', brick, 17) +
          txt(180, 171, i === 1 ? 'K_sp ＝ s × (2s)² ＝ 4s³' : '4s³ ＝ 4 × 10⁻¹²', pine, 16) +
          txt(
            180,
            207,
            i === 1 ? 's 用 mol/L 表示' : 's ＝ 10⁻⁴ mol/L ＝ 0.10 mmol/L',
            i === 1 ? edge : brick,
            15
          )
        )
      },
      [
        [
          '由计量写浓度',
          tex`每溶解一份 $\ce{M(OH)2}$ 产生一份 $\ce{M^2+}$ 和两份 $\ce{OH-}$。摩尔溶解度为 $s$，相应浓度分别为 $s$ 和 $2s$。`,
        ],
        [
          '解方程并换单位',
          tex`用 $\mathrm{mol/L}$ 代入，$4s^3=4\times10^{-12}$，所以 $s=10^{-4}\ \mathrm{mol/L}$。换成毫摩尔每升，数值乘 1000。`,
        ],
      ],
      223
    )

    workFigure(
      'C11-5_2',
      '将等体积的 0.020 mol/L AgNO₃ 溶液与 0.040 mol/L NaCl 溶液混合，忽略络合。求平衡时的银离子浓度。',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '两份溶液等体积混合') +
            rep(2, (j) => {
              const x = 89 + 182 * j
              return (
                deposit(x, 113, 100, 64, 'water') +
                txt(x, 151, j ? 'NaCl' : 'AgNO₃', ink, 16) +
                txt(x, 178, (j ? '0.040' : '0.020') + ' mol/L', edge)
              )
            }) +
            txt(180, 86, '＋', edge, 19) +
            txt(180, 214, 'AgCl　K_sp ＝ 1.8 × 10⁻¹⁰', pine)
          )
        if (i === 1)
          return (
            txt(180, 26, '总体积加倍　浓度 / (mol/L)') +
            strip(
              15,
              49,
              330,
              [
                ['阶段', 'Ag⁺', 'Cl⁻'],
                ['混合前各自', '0.020', '0.040'],
                ['混合瞬间', '0.010', '0.020'],
              ],
              [130, 100, 100],
              (row, col) => row === 2 && col > 0,
              33
            ) +
            txt(180, 179, 'Q ＝ 2.0 × 10⁻⁴ ＞ K_sp', pine, 16) +
            txt(180, 211, 'AgCl 析出　Cl⁻ 有剩余', brick)
          )
        return (
          txt(180, 23, 'AgCl(s) ⇌ Ag⁺(aq) ＋ Cl⁻(aq)') +
          deposit(84, 135, 108, 82, 'water', '#fffef6') +
          txt(248, 65, 'Cl⁻ 过量', edge) +
          txt(248, 96, '0.020 − 0.010', ink) +
          txt(248, 127, '＝ 0.010 mol/L', pine) +
          txt(180, 177, 'c(Ag⁺) ≈ 1.8 × 10⁻¹⁰ ÷ 0.010', ink, 16) +
          txt(180, 210, '≈ 1.8 × 10⁻⁸ mol/L', brick, 16)
        )
      },
      [
        [
          '先算混合瞬间',
          tex`等体积混合后，两种离子浓度各减半。$Q=0.010\times0.020>K_{\mathrm{sp}}$，氯化银析出，$\ce{Cl-}$ 过量。`,
        ],
        [
          '用剩余氯离子',
          tex`按计量剩余的 $\ce{Cl-}$ 约为 $0.010\ \mathrm{mol/L}$。用 $K_{\mathrm{sp}}$ 除以它得 $c(\ce{Ag+})\approx1.8\times10^{-8}\ \mathrm{mol/L}$，远小于过量氯离子浓度，近似合理。`,
        ],
      ],
      229
    )

    function bounds(i) {
      const limit = i === 3 ? 4.5 : 5
      const x = (ph) => 47 + (ph - 2) * 65
      const lower = x(3),
        upper = x(limit)
      const closed = (at, y) => o(at, y, 5, teal, ink, 1.2)
      const open = (at, y) => o(at, y, 5, ivory, brick, 2.1)
      return (
        txt(180, 23, '25 °C　实心含端点，空心不含端点') +
        rep(2, (j) =>
          txt(180, 55 + 53 * j, j ? '保铜　pH ＜ ' + limit : '除铁　pH ≥ 3', j ? brick : pine, 15)
        ) +
        arrow(lower, 72, x(6) + 9, 72, teal, 3, 9) +
        closed(lower, 72) +
        arrow(upper, 125, x(2) - 10, 125, brick, 3, 9) +
        open(upper, 125) +
        arrow(30, 155, 326, 155, ink, 1.8, 8) +
        rep(9, (j) => l(x(2 + j / 2), 151, x(2 + j / 2), 160, edge, j % 2 ? 1.2 : 1.8)) +
        rep(5, (j) => txt(x(j + 2), 180, j + 2, edge, 14)) +
        txt(340, 160, 'pH', edge, 14) +
        dash(lower, 79, lower, 147, teal) +
        dash(upper, 132, upper, 147, brick) +
        (i === 1 ? '' : l(lower, 155, upper, 155, teal, 4) + closed(lower, 155) + open(upper, 155)) +
        txt(180, 208, i === 1 ? '两条要求同时满足，取交集' : '3 ≤ pH ＜ ' + limit, pine, 16) +
        txt(180, 234, i === 3 ? '初始 c(Cu²⁺) ＝ 0.10 mol/L' : '初始 c(Cu²⁺) ＝ 0.010 mol/L', edge, 14)
      )
    }
    workFigure(
      'C11-5_3',
      '25 °C 下除去铁离子并保留铜离子。铁离子须降至 10⁻⁵ mol/L 或以下，氢氧化铜严格未饱和。再考虑铜离子初始浓度增加十倍。',
      (i) => {
        if (i) return bounds(i)
        return (
          txt(180, 23, '25 °C　K_w ＝ 10⁻¹⁴') +
          strip(
            12,
            42,
            336,
            [
              ['离子', 'Fe³⁺', 'Cu²⁺'],
              ['初始浓度', '0.10', '0.010'],
              ['氢氧化物', 'Fe(OH)₃', 'Cu(OH)₂'],
              ['K_sp', '10⁻³⁸', '10⁻²⁰'],
            ],
            [108, 114, 114],
            () => false,
            30
          ) +
          txt(180, 187, '浓度单位 mol/L', edge, 14) +
          txt(180, 215, '要求 c(Fe³⁺) ≤ 10⁻⁵ mol/L', pine) +
          txt(180, 242, 'Cu(OH)₂ 严格未饱和', brick)
        )
      },
      [
        [
          '求两个边界',
          tex`除铁时 $c^3(\ce{OH-})\ge10^{-38}/10^{-5}$，故 $\mathrm{pH}\ge3$。保铜时 $0.010c^2(\ce{OH-})<10^{-20}$，故 $\mathrm{pH}<5$。浓度按 $\mathrm{mol/L}$ 代入。`,
        ],
        [
          '读交集',
          tex`除铁要求允许恰好降到限值，左端点取实心。保铜要求严格未饱和，右端点取空心。交集为 $3\le\mathrm{pH}<5$。`,
        ],
        [
          '只改铜浓度',
          tex`铜离子初始浓度提高十倍，允许的氢氧根浓度上限除以 $\sqrt{10}$。$\mathrm{pH}$ 上限降到 $4.5$，仍不含上限。除铁条件不受影响。`,
        ],
      ],
      256
    )

    workFigure(
      'C11-5_4',
      '氯离子与溴离子的初始浓度均为 0.010 mol/L。逐滴加入硝酸银，求氯化银恰好饱和时残余溴离子的浓度。',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '逐滴加入 AgNO₃ 溶液') +
            droplet(77, 61, 'water', 1.05) +
            deposit(77, 151, 102, 69, 'water') +
            txt(237, 67, '初始 c(Cl⁻) ＝ c(Br⁻)', ink) +
            txt(237, 95, '＝ 0.010 mol/L', edge) +
            txt(237, 135, '忽略体积变化及络合', edge, 14) +
            strip(
              12,
              172,
              336,
              [
                ['沉淀', 'AgCl', 'AgBr'],
                ['K_sp', '2.0 × 10⁻¹⁰', '5.0 × 10⁻¹³'],
              ],
              [80, 128, 128],
              () => false,
              30
            )
          )
        if (i === 1)
          return (
            txt(180, 24, '各自刚饱和时的 c(Ag⁺)') +
            strip(
              11,
              44,
              338,
              [
                ['沉淀', 'AgBr', 'AgCl'],
                ['mol/L', '5.0 × 10⁻¹¹', '2.0 × 10⁻⁸'],
              ],
              [84, 127, 127],
              (row, col) => row && col === 1,
              32
            ) +
            txt(180, 139, 'AgBr 先析出', pine, 16) +
            txt(180, 171, 'AgCl 刚饱和时，Cl⁻ 还未被消耗', edge, 14) +
            txt(180, 208, '此时 c(Ag⁺) ＝ 2.0 × 10⁻⁸ mol/L', brick, 15)
          )
        return (
          txt(180, 23, 'AgCl 刚饱和，AgBr 固体已存在') +
          deposit(78, 124, 98, 72, 'water', '#f3dea2', '#cfb376') +
          txt(241, 63, 'AgBr(s) ⇌ Ag⁺ ＋ Br⁻') +
          txt(241, 99, 'K_sp ＝ 5.0 × 10⁻¹³', pine) +
          txt(78, 158, '浅黄色 AgBr', edge, 14) +
          txt(180, 190, 'c(Br⁻) ＝ 5.0 × 10⁻¹³ ÷ (2.0 × 10⁻⁸)', ink, 15) +
          txt(180, 221, '＝ 2.5 × 10⁻⁵ mol/L ＝ 25 μmol/L', brick, 16)
        )
      },
      [
        [
          '判析出先后',
          tex`初始浓度相同，溴化银对应的饱和银离子浓度更低，先析出。氯化银恰好饱和时，$c(\ce{Ag+})=2.0\times10^{-10}/0.010=2.0\times10^{-8}\ \mathrm{mol/L}$。`,
        ],
        [
          '共用银离子浓度',
          tex`此时已有 $\ce{AgBr}$ 固体。用它的溶度积除以同一份溶液中的 $c(\ce{Ag+})$，得 $2.5\times10^{-5}\ \mathrm{mol/L}$，换算为 $25\ \mathrm{\mu mol/L}$。`,
        ],
      ],
      245
    )
  }

  // Equal-energy orbitals within one subshell. A question mark denotes
  // missing information. A solved, empty orbital has no mark at all.
  function rack(cx, y, n, e, w = 35, h = 37, emphasis = false) {
    const dx = w + 3
    const unknown = e == null
    const count = (j) => (unknown ? null : Number(e > j) + Number(e > n + j))
    const x0 = cx - ((n - 1) * dx) / 2
    return group(
      crisp(
        chip(x0 - w / 2 - 3, y - 4, n * dx + 3, h + 8, ink, 3) +
          r(x0 - w / 2 - 1, y - 2, n * dx - 1, h + 4, '#738f91')
      ) +
        rep(n, (j) => {
          const x = x0 + j * dx,
            q = count(j)
          const mark = emphasis && q === 1
          return group(
            crisp(
              r(x - w / 2, y, w, h, ink) +
                r(x - w / 2 + 1.6, y + 1.6, w - 3.2, h - 3.2, mark ? '#ffedc5' : ivory) +
                r(x - w / 2 + 2, y + 2, w - 4, 2, mark ? honey : '#c7dbd3')
            ) +
              (unknown
                ? txt(x, y + h / 2 + 5, '？', gray, 16)
                : q === 0
                  ? ''
                  : q === 1
                    ? arrow(x, y + h - 6, x, y + 6, blue, 2.4, 8)
                    : arrow(x - w * 0.17, y + h - 6, x - w * 0.17, y + 6, blue, 2.2, 7) +
                      arrow(x + w * 0.17, y + 6, x + w * 0.17, y + h - 6, brick, 2.2, 7)),
            'data-electrons="' + (unknown ? '?' : q) + '"'
          )
        }),
      'data-orbitals="' + n + '"'
    )
  }

  // A row of isolated transition-metal orbitals. Keep 4s separate from
  // the five 3d boxes, with no claim about their relative energy.
  const dsRack = (x, y, d, s, size = 31, highlight = false) =>
    rack(x, y, 5, d, size, 36, highlight) + rack(x + 3 * (size + 3) + 15, y, 1, s, size, 36, highlight)
  const dsHead = (x, y, size = 31) => txt(x, y, '3d', edge) + txt(x + 3 * (size + 3) + 15, y, '4s', edge)
  function shellTabs(y, counts, active = -1) {
    return rep(4, (i) => {
      const center = 54 + 84 * i
      return badge(
        center,
        y,
        ['K', 'L', 'M', 'N'][i],
        counts[i] === null ? '？' : counts[i] + ' e⁻',
        i === active ? 'ochre' : 'slate',
        72,
        62
      )
    })
  }

  {
    function iron(i) {
      const d = [6, 6, 6, 5][i],
        s = Math.max(0, 2 - i),
        singles = 10 - d + (s === 1 ? 1 : 0)
      const symbol = ['Fe', 'Fe⁺', 'Fe²⁺', 'Fe³⁺'][i]
      return (
        desc(symbol + ' 的 3d 轨道有 ' + d + ' 个电子，4s 轨道有 ' + s + ' 个。') +
        badge(55, 42, symbol, 26 - i + ' e⁻', i ? 'azure' : 'sand', 81, 68) +
        panel(106, 8, 240, 68, 'slate', 4) +
        lcd(226, 29, 215, '[Ar] 3d' + sup(d) + (s ? ' 4s' + sup(s) : '')) +
        crisp(
          chip(118, 48, 215, 20, ink) +
            rep(8, (k) => {
              const lit = k < d + s,
                x = 125 + k * 25
              return (
                r(x, 51, 22, 14, lit ? mint : '#557675') +
                r(x + 2, 52, 16, 2, lit ? '#dcffe8' : '#779896') +
                r(x + 18, 53, 2, 10, lit ? '#3cad96' : '#516b6b')
              )
            })
        ) +
        txt(180, 98, '每格亮灯表示 [Ar] 之外的一个电子', edge, 14) +
        dsHead(145, 125, 39) +
        dsRack(145, 138, d, s, 39, true) +
        txt(180, 205, '3d 和 4s 共有 ' + singles + ' 个未成对电子', pine, 15)
      )
    }
    fieldFigure(
      'C13-1',
      '从铁原子到孤立的铁离子',
      tex`基态铁原子为 $[\mathrm{Ar}]\,3d^64s^2$。每个方框是一个轨道，每支箭头代表一个电子。五个 $3d$ 轨道先各占一个电子，第六个才配对。`,
      iron,
      [
        ['Fe'],
        [
          'Fe⁺',
          tex`失去第一个电子时，先从最外层 $4s$ 移去一个。$3d$ 中仍有四个未成对电子，$4s$ 新留下一个单电子。`,
        ],
        [
          'Fe²⁺',
          tex`再移去余下的一个 $4s$ 电子，得到 $[\mathrm{Ar}]\,3d^6$。现在 $4s$ 空着，只有 $3d$ 中还有四个未成对电子。`,
        ],
        [
          'Fe³⁺',
          tex`第三个电子才从 $3d$ 移去。孤立的基态 $\ce{Fe^3+}$ 为 $[\mathrm{Ar}]\,3d^5$，五个等能轨道各有一个自旋平行的电子。`,
        ],
      ],
      220
    )

    workFigure(
      'C13-1_0',
      '氮原子基态电子排布为 1s² 2s² 2p³。用方框记录各轨道的占据情况。',
      (i) => {
        const mid = [42, 117, 251]
        return (
          badge(44, 42, 'N', '', 'jade', 58, 51) +
          txt(209, 35, '基态原子　1s² 2s² 2p³', ink, 17) +
          txt(209, 60, '一个方格对应一个轨道', edge, 14) +
          rep(
            3,
            (j) =>
              txt(mid[j], 94, ['1s', '2s', '2p'][j], edge, 16) +
              rack(
                mid[j],
                107,
                j === 2 ? 3 : 1,
                !i ? null : j === 2 ? (i === 1 ? null : 3) : 2,
                44,
                43,
                i === 2
              )
          ) +
          txt(
            180,
            184,
            [
              '记录各轨道中的电子，再数单电子',
              '1s、2s 各有一对自旋相反的电子',
              '2p 三个轨道各有一支箭头，共 3 个',
            ][i],
            i === 2 ? brick : pine,
            14
          )
        )
      },
      [
        [
          '排 1s、2s',
          tex`每个 $s$ 能级只有一个轨道。同一格内两个电子自旋相反，$1s^2$ 和 $2s^2$ 都没有单电子。`,
        ],
        [
          '数 2p',
          tex`$2p^3$ 的三个电子先分占三个等能轨道，自旋平行。三个轨道都只出现一支箭头，故未成对电子数为 3。`,
        ],
      ],
      199
    )

    workFigure(
      'C13-1_1',
      '铁的原子序数是 26。由基态铁原子得到基态孤立 Fe²⁺。',
      (i) => {
        const after = i === 2
        const d = i ? 6 : null,
          s = i ? (after ? 0 : 2) : null
        const center = 143,
          size = 39
        return (
          badge(54, 40, 'Fe', 'Z = 26', 'sand', 79, 63) +
          arrow(105, 39, 251, 39, teal, 2.3, 9) +
          txt(178, 25, '失去 2 e⁻', edge, 14) +
          badge(301, 40, 'Fe²⁺', i ? '24 e⁻' : '？ e⁻', 'azure', 80, 63) +
          dsHead(center, 102, size) +
          dsRack(center, 115, d, s, size) +
          (i === 1 ? r(261.5, 158, 45, 3, brick) : '') +
          txt(
            180,
            186,
            ['Fe²⁺　[Ar] 之外怎样排布？', 'Fe　[Ar] 3d⁶ 4s²', 'Fe²⁺　[Ar] 3d⁶，4s 已空'][i],
            pine,
            16
          )
        )
      },
      [
        [
          '从原子出发',
          tex`先按 26 个电子写出铁原子的基态排布 $[\mathrm{Ar}]\,3d^64s^2$。成离子时先看最外层 $4s$。`,
        ],
        [
          '移去两电子',
          tex`两个 $4s$ 电子恰好都被移去，$3d$ 的占据情况保持不变。$\ce{Fe^2+}$ 为 $[\mathrm{Ar}]\,3d^6$，共有 $18+6=24$ 个电子。`,
        ],
      ],
      201
    )

    workFigure(
      'C13-1_2',
      '铬和铜两种基态原子的原子序数分别为 24、29。比较未成对电子数。',
      (i) => {
        return (
          dsHead(176, 24, 32) +
          rep(2, (j) => {
            const y = 37 + 72 * j,
              d = j ? 10 : 5
            return (
              badge(46, y + 18, j ? 'Cu' : 'Cr', j ? 'Z = 29' : 'Z = 24', j ? 'sand' : 'iris', 69, 57) +
              dsRack(176, y, i ? d : null, i ? 1 : null, 32, i === 2)
            )
          }) +
          txt(
            180,
            183,
            ['只比较 [Ar] 之外的电子', 'Cr 为 3d⁵ 4s¹，Cu 为 3d¹⁰ 4s¹', '未成对电子数相差 6 − 1 ＝ 5'][i],
            i === 2 ? brick : pine,
            15
          )
        )
      },
      [
        ['核对基态', tex`铬和铜的 $4s$ 都只有一个电子。铬的 $3d^5$ 半充满，铜的 $3d^{10}$ 全充满。`],
        ['只数单占格', tex`铬的五个 $3d$ 轨道和一个 $4s$ 轨道都单占。铜只有 $4s$ 轨道单占。相差 $6-1=5$。`],
      ],
      200
    )

    workFigure(
      'C13-1_3',
      '第四周期元素 X 的基态孤立 X³⁺ 为 [Ar] 3d⁵。比较 X²⁺、X³⁺。',
      (i) => {
        if (i < 2)
          return (
            txt(180, 25, '第四周期元素 X　孤立离子') +
            strip(
              15,
              43,
              330,
              [
                ['粒子', '电子数', '基态排布'],
                ['X³⁺', i ? 23 : '？', '[Ar] 3d⁵'],
                ['X²⁺', i ? 24 : '？', '？'],
                ['X', i ? 26 : '？', '？'],
              ],
              [75, 82, 158],
              (row, col) => i && col === 1 && row > 0,
              31
            ) +
            txt(180, 197, i ? 'X 的核电荷数为 23 ＋ 3 ＝ 26' : '从正三价离子逐步补回电子', pine)
          )
        return (
          txt(180, 24, 'Fe　[Ar] 3d⁶ 4s²') +
          txt(172, 52, '3d 轨道', edge) +
          txt(306, 52, '单电子', edge) +
          rep(2, (j) => {
            const y = 66 + 61 * j
            return (
              txt(42, y + 22, j ? 'Fe³⁺' : 'Fe²⁺') +
              rack(172, y, 5, j ? 5 : 6, 37, 37, i === 3) +
              txt(306, y + 22, i === 3 ? (j ? '5 个' : '4 个') : '？', i === 3 ? brick : edge)
            )
          }) +
          txt(180, 198, i === 2 ? '两种离子的 4s 均为空' : '从 3d⁶ 失去一个电子后成为 3d⁵', pine, 14)
        )
      },
      [
        ['反推元素', tex`$\ce{X^3+}$ 含 $18+5=23$ 个电子。原子比三价阳离子多三个电子，原子序数为 26，即铁。`],
        [
          '写出排布',
          tex`铁原子为 $[\mathrm{Ar}]\,3d^64s^2$。先失两个 $4s$ 电子得到 $\ce{Fe^2+}$，再失一个 $3d$ 电子得到 $\ce{Fe^3+}$。`,
        ],
        [
          '比较单占',
          tex`孤立基态 $\ce{Fe^2+}$ 的五格中有一格成对，余下四格单占。$\ce{Fe^3+}$ 刚好半充满，五格全都单占。`,
        ],
      ],
      214
    )

    workFigure(
      'C13-1_4',
      '第四周期基态原子 X 的最外层、次外层电子数分别是 2、13。求元素和 X²⁺ 的单电子数。',
      (i) => {
        return (
          txt(180, 24, '基态原子 · 从内到外的电子层') +
          shellTabs(71, i ? [2, 8, 13, 2] : [null, null, 13, 2], i === 2 ? 2 : 3) +
          (i === 2
            ? txt(180, 129, 'Mn²⁺　[Ar] 3d⁵', pine, 16) +
              rack(180, 143, 5, 5, 41, 36, true) +
              txt(180, 206, '五个轨道各有一个电子', brick)
            : txt(180, 141, i ? '原子序数 2 ＋ 8 ＋ 13 ＋ 2 ＝ 25' : 'K 层和 L 层还有多少电子？', pine) +
              txt(180, 179, i ? 'Mn　第三层为 3s² 3p⁶ 3d⁵' : '第四周期　X → X²⁺', edge))
        )
      },
      [
        [
          '补齐内层',
          tex`第四周期基态原子的前两层有 2、8 个电子。总数为 25，对应锰。第三层的 13 个电子中有 $13-8=5$ 个在 $3d$。`,
        ],
        [
          '移去最外层',
          tex`锰的最外层为 $4s^2$。移去这两个电子，得到 $[\mathrm{Ar}]\,3d^5$。孤立基态 $\ce{Mn^2+}$ 有 5 个未成对电子。`,
        ],
      ],
      221
    )
  }

  {
    // Successive ionisation energies, kJ/mol, rounded to nearest integer.
    // Source for the plotted data: Royal Society of Chemistry, Periodic Table.
    const values = [
      [496, 4562, 6910, 9543],
      [738, 1451, 7733, 10543],
      [578, 1817, 2745, 11577],
    ]
    const level = ['I₁', 'I₂', 'I₃', 'I₄']
    const first = ['Na', 'Mg', 'Al']
    function levelBars(x, y, w, h, track, selected = -1) {
      const y0 = y + h / 2
      return (
        rep(4, (j) => {
          const cy = y0 + h * j,
            a = track[j],
            picked = j === selected
          const length = (w * a) / 12000
          return group(
            (picked ? r(x - 35, cy - h / 2 + 1, w + 104, h - 2, '#ffedcc') : '') +
              txt(x - 20, cy + 5, level[j], picked ? brick : edge) +
              r(x, cy - 8, w, 16, '#dfeee7') +
              r(x, cy - 8, length, 16, picked ? brick : teal) +
              r(x, cy - 8, length, 2, picked ? orange : mint) +
              txt(x + w + 36, cy + 5, a, picked ? brick : ink),
            'data-ionisation="' + a + '"'
          )
        }) + l(x, y, x, y + 4 * h, ink, 1.45)
      )
    }
    fieldFigure(
      'C13-2',
      '同一标度下看逐级电离能的突跃',
      tex`气态钠原子先移去一个 $3s$ 电子，接着就要移去内层电子。第二级电离能明显升高。每道横条都从零开始，只表示本级的能量。`,
      (i) =>
        txt(180, 24, '逐级电离能 / (kJ/mol)　取近似值') +
        badge(
          53,
          74,
          first[i],
          '3s' + sup(i ? 2 : 1) + (i === 2 ? '3p¹' : ''),
          ['slate', 'jade', 'sand'][i],
          82,
          70
        ) +
        lcd(53, 139, 77, '第 ' + (i + 2) + ' 级') +
        levelBars(139, 39, 134, 32, values[i], i + 1) +
        txt(180, 196, '突跃之前已移走 ' + (i + 1) + ' 个最外层电子', pine),
      [
        ['钠'],
        [
          '镁',
          tex`气态镁原子的最外层为 $3s^2$。移走两个电子后，第三次开始移去内层电子。要数的是突跃之前的级数。`,
        ],
        [
          '铝',
          tex`气态铝原子的最外层为 $3s^23p^1$。前三次移去的是外层电子，第四次才动到内层。比较三种元素的第一级，铝的 $I_1$ 比镁低。`,
        ],
      ],
      212
    )

    function shellSketch(cx, cy, count) {
      // Rings identify layers only. They do not model particle paths.
      return (
        rep(count, (k) =>
          o(cx, cy, 11 + 10 * k, 'none', k === count - 1 ? blue : '#8fbab5', k === count - 1 ? 2 : 1.6)
        ) +
        ball(cx, cy, 7, 'clay') +
        ball(cx + 11 + (count - 1) * 10, cy, 5, 'azure')
      )
    }
    workFigure(
      'C13-2_0',
      '同一主族的金属元素。从上到下比较气态基态原子的第一电离能。',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '同一主族中的金属元素') +
            rep(
              3,
              (j) =>
                badge(116, 57 + 54 * j, ['上', '中', '下'][j], '', 'jade', 67, 43) +
                txt(236, 62 + 54 * j, 'I₁　？', edge, 16)
            ) +
            arrow(48, 42, 48, 182, teal, 2.2, 9) +
            txt(180, 209, '从上往下读', pine)
          )
        if (i === 1)
          return (
            txt(180, 24, '以第ⅠA 族的三种金属为例') +
            rep(3, (j) => {
              const x = 58 + 120 * j
              return (
                shellSketch(x, 92, j + 2) + txt(x, 159, ['Li', 'Na', 'K'][j] + '　' + (2 + j) + ' 层', edge)
              )
            }) +
            txt(180, 198, '圆圈表示电子层，仅标出最外层电子', pine, 14)
          )
        return (
          txt(180, 24, '第一电离能 / (kJ/mol)　取近似值') +
          rep(3, (j) => {
            const y = 64 + j * 46,
              a = [520, 496, 419][j]
            return (
              badge(50, y, ['Li', 'Na', 'K'][j], '', 'jade', 66, 42) +
              r(99, y - 9, 178, 18, '#deebe7') +
              r(99, y - 9, (178 * a) / 550, 18, teal) +
              txt(309, y + 6, a, ink, 16)
            )
          }) +
          l(99, 42, 99, 179, edge, 1.65) +
          txt(180, 207, '同一主族自上而下，第一电离能总体减小', pine, 14)
        )
      },
      [
        [
          '看电子层',
          tex`例如从 $\ce{Li}$ 到 $\ce{Na}$ 再到 $\ce{K}$，电子层数逐渐增加，最外层电子离核更远，内层电子的屏蔽作用增强。图中未按原子半径比例绘制。`,
        ],
        [
          '读变化',
          tex`最外层电子一般较易移走，第一电离能总体减小。例中约由 $520$ 降到 $419\ \mathrm{kJ/mol}$。比较的是气态基态原子。`,
        ],
      ],
      221
    )

    workFigure(
      'C13-2_1',
      '某第三周期主族元素的前四级电离能。每道横条从零开始，取近似值。',
      (i) => {
        return (
          txt(180, 24, '逐级电离能 / (kJ/mol)　取近似值') +
          levelBars(52, 39, 226, 30, values[1], i ? 2 : -1) +
          (i === 2
            ? rep(3, (j) => badge(88 + 92 * j, 192, first[j], '', j === 1 ? 'ochre' : 'slate', 72, 42)) +
              txt(180, 239, '第ⅡA 族　Mg', brick)
            : txt(180, 191, i ? '第 3 级突跃，前 2 级移走外层电子' : '第三周期　主族元素 X', pine) +
              txt(180, 224, i ? '基态原子的最外层为 3s²' : '突跃出现在哪一级？', edge))
        )
      },
      [
        [
          '读突跃',
          tex`第二级约为 $1451$，第三级约为 $7733\ \mathrm{kJ/mol}$。第三级开始移去内层电子，说明最外层原有两个电子。`,
        ],
        ['定元素', tex`主族元素中，最外层为 $3s^2$ 的原子在第三周期第ⅡA 族。它是镁。`],
      ],
      253
    )

    workFigure(
      'C13-2_2',
      '比较镁、铝、硅三种元素基态原子失去第一个电子所需的最低能量。',
      (i) => {
        const names = ['Mg', 'Al', 'Si']
        if (!i)
          return (
            txt(180, 26, '比较第一电离能 I₁') +
            rep(3, (j) => {
              const x = 67 + 113 * j
              return (
                badge(x, 78, names[j], '', 'slate', 76, 58) +
                arrow(x, 113, x, 139, teal, 2, 8) +
                txt(x, 163, names[j] + '⁺ ＋ e⁻', edge)
              )
            }) +
            txt(180, 199, '都从气态基态原子出发', pine, 14)
          )
        if (i === 1)
          return (
            txt(119, 24, '3s') +
            txt(253, 24, '3p') +
            rep(3, (j) => {
              const y = 37 + j * 52
              return (
                txt(46, y + 22, names[j], ink, 16) +
                rack(119, y, 1, 2, 38, 34) +
                rack(253, y, 3, j, 38, 34) +
                r(j ? 194 : 99, y + 40, j ? 118 : 40, 2, brick)
              )
            }) +
            txt(180, 209, '短线标出首先失去电子的能级', edge, 14)
          )
        return (
          txt(180, 24, '第一电离能 / (kJ/mol)　取近似值') +
          rep(3, (j) => {
            const y = 60 + 46 * j,
              value = [738, 578, 787][j]
            return (
              badge(54, y, names[j], '', 'slate', 66, 42) +
              r(104, y - 9, 171, 18, '#deebe7') +
              r(104, y - 9, (171 * value) / 810, 18, j === 1 ? brick : teal) +
              txt(309, y + 5, value)
            )
          }) +
          l(104, 40, 104, 175, edge, 1.6) +
          txt(180, 205, 'I₁　Si ＞ Mg ＞ Al', pine, 16)
        )
      },
      [
        [
          '找失电子的能级',
          tex`镁要从全充满的 $3s$ 移去一个电子。铝和硅先失去较高能量的 $3p$ 电子，其中硅核电荷较大，对 $3p$ 电子束缚较强。`,
        ],
        [
          '比较数值',
          tex`铝的第一电离能比镁低。到硅时，第一电离能又明显上升，且超过镁。故从大到小依次为 $\ce{Si}$、$\ce{Mg}$、$\ce{Al}$。`,
        ],
      ],
      222
    )

    workFigure(
      'C13-2_3',
      '第二周期相邻的 X、Y、Z 按原子序数递增排列，X 的 2p 能级半充满。',
      (i) => {
        if (i < 2)
          return (
            txt(180, 23, '第二周期　原子序数依次加 1') +
            rep(3, (j) => {
              const y = 40 + 51 * j
              return (
                txt(
                  43,
                  y + 22,
                  [
                    ['X', 'Y', 'Z'],
                    ['N', 'O', 'F'],
                  ][i][j],
                  ink,
                  17
                ) +
                rack(157, y, 3, i ? 3 + j : null, 41, 34) +
                txt(288, y + 22, i ? '2p' + sup(j + 3) : j ? '2p ？' : '2p 半充满', pine, 15)
              )
            }) +
            txt(180, 212, i ? '氧开始出现同一 2p 轨道内的电子对' : '比较 I₁ 与电负性的顺序', edge, 14)
          )
        return (
          strip(
            15,
            12,
            330,
            [
              ['元素', 'I₁ / (kJ/mol)', '电负性'],
              ['N', 1402, '3.04'],
              ['O', 1314, '3.44'],
              ['F', 1681, '3.98'],
            ],
            [71, 146, 113],
            (row, col) => col === 1 && row === 2,
            32
          ) +
          txt(180, 170, 'I₁　F ＞ N ＞ O', brick, 16) +
          txt(180, 207, '电负性　F ＞ O ＞ N', pine, 16)
        )
      },
      [
        [
          '填 2p',
          tex`三个 $2p$ 轨道都只占一个电子时为半充满。再逐个加电子，对应 $2p^3$、$2p^4$、$2p^5$，所以 X、Y、Z 依次为氮、氧、氟。`,
        ],
        [
          '两种顺序',
          tex`氮的 $2p$ 半充满，氧有同轨道成对电子的排斥，故氧的第一电离能低于氮。电负性衡量成键时吸引共用电子的能力，按鲍林标度由氮到氟逐渐增大。表中均取近似值。`,
        ],
      ],
      227
    )

    workFigure(
      'C13-2_4',
      '第三周期主族元素 X 的第一电离能高于左右相邻元素，最高正化合价为 +5。判断简单氢化物。',
      (i) => {
        if (!i)
          return (
            txt(180, 24, '第三周期 · 相邻三种元素') +
            rep(3, (j) =>
              badge(60 + 120 * j, 76, ['左邻', 'X', '右邻'][j], '', j === 1 ? 'ochre' : 'slate', 76, 54)
            ) +
            txt(180, 136, 'I₁（左邻）＜ I₁（X）＞ I₁（右邻）', ink, 15) +
            txt(180, 176, 'X 的最高正化合价为 ＋5', pine)
          )
        if (i === 1)
          return (
            txt(180, 24, '第三周期　最高正化合价 ＋5') +
            badge(53, 81, 'P', '', 'ochre', 70, 52) +
            txt(215, 58, '3p³', edge) +
            rack(215, 72, 3, 3, 44, 42, true) +
            txt(180, 154, 'I₁（Si）＜ I₁（P）＞ I₁（S）', pine, 15) +
            txt(180, 184, '磷的 3p 能级半充满', edge, 14)
          )
        return (
          txt(180, 24, '氢化物的电子式　只表示连接关系') +
          txt(180, 96, 'P', ink, 21) +
          txt(115, 96, 'H', ink, 21) +
          txt(245, 96, 'H', ink, 21) +
          txt(180, 158, 'H', ink, 21) +
          rep(
            2,
            (j) =>
              dot(175 + 10 * j, 61, 3.2, brick) +
              dot(175 + 10 * j, 120, 3.2, teal) +
              dot(147, 84 + 10 * j, 3.2, teal) +
              dot(213, 84 + 10 * j, 3.2, teal)
          ) +
          txt(180, 193, '三个 P—H 键　PH₃', pine, 16)
        )
      },
      [
        [
          '验半充满',
          tex`由第三周期及最高正化合价 $+5$ 确定磷。磷为 $3s^23p^3$，半充满的 $3p$ 使其第一电离能高于两侧的硅和硫。`,
        ],
        [
          '数成键电子对',
          tex`磷原子有五个价电子，与三个氢原子形成三对共用电子，还留下一对孤电子。简单氢化物是 $\ce{PH3}$。`,
        ],
      ],
      208
    )
  }

  // Atoms are pixel pieces. Bond endpoints and orbital shapes retain their
  // geometric coordinates. Colours supplement symbols and stroke patterns.
  const sphereColour = {
    H: 'slate',
    B: 'sand',
    C: 'slate',
    N: 'azure',
    O: 'clay',
    F: 'jade',
    Cl: 'jade',
    S: 'ochre',
    Si: 'iris',
  }
  function bead(x, y, type, rad = type === 'H' ? 11 : 15) {
    return group(
      ball(x, y, rad, sphereColour[type] || 'iris') +
        label(x, y + 4.8, type, ink, type === 'Cl' ? 13.4 : 14.5),
      'data-atom="' + type + '"'
    )
  }
  function electronPair(x, y, angle = 0) {
    return g(x, y, ellipse(0, 0, 15, 8.6, lilac, plum) + dot(-5, 0, 3.4, plum) + dot(5, 0, 3.4, plum), angle)
  }
  function strand(a, b, order = 1, mode = '', color = edge) {
    const [x, y] = a,
      [u, v] = b,
      theta = Math.atan2(v - y, u - x)
    return group(
      rep(order, (j) => {
        const d = 6 * (j - (order - 1) / 2),
          dx = -d * Math.sin(theta),
          dy = d * Math.cos(theta)
        const sigma = order === 3 ? j === 1 : j === 0
        const mark = mode === 'all' || (mode === 'sigma' && sigma) || (mode === 'pi' && !sigma)
        return l(x + dx, y + dy, u + dx, v + dy, mark ? brick : color, mark ? 3.5 : order > 1 ? 2.1 : 2.8)
      }),
      'data-bond-order="' + order + '"'
    )
  }
  function linked(atoms, links, mode = () => '', focus = -1) {
    return (
      links.map(([j, k, n], i) => strand(atoms[j], atoms[k], n, mode(i, j, k))).join('') +
      atoms
        .map(([x, y, a, rad], j) => (j === focus ? o(x, y, 20, 'none', brick, 2) : '') + bead(x, y, a, rad))
        .join('')
    )
  }

  // Project three or four ideal domains, with depth cues on the nearer
  // bonds. The inverted pyramid is rotated as a rigid body before drawing.
  function molecularModel(
    cx,
    cy,
    len,
    center,
    outer,
    { pairs = 0, show = true, face = false, order = [], atomRadius = 13 } = {}
  ) {
    const d = outer.length + pairs
    const dirs = Array.from({ length: d }, (_, j) => {
      if (d === 3) return [...xy(0, 0, 1, [-90, 30, 150][j]), 0]
      if (d === 2) return [j ? 1 : -1, 0, 0]
      if (pairs === 2) {
        const h = 1 / Math.sqrt(3),
          b = Math.sqrt(2 / 3)
        const [x, y, z] = [
          [-b, h, 0],
          [b, h, 0],
          [0, -h, -b],
          [0, -h, b],
        ][j]
        const a = (25 * Math.PI) / 180
        return [x * Math.cos(a) + z * Math.sin(a), y, z * Math.cos(a) - x * Math.sin(a)]
      }
      const [x, z] = j === 3 ? [0, 0] : xy(0, 0, Math.sqrt(8) / 3, [198, 318, 78][j])
      const y = j === 3 ? -1 : 1 / 3
      const a = (13 * Math.PI) / 180
      return [x, y * Math.cos(a) + z * Math.sin(a), z * Math.cos(a) - y * Math.sin(a)]
    })
    const pts = dirs.map(([u, v, z], i) => {
      const bond = i < outer.length,
        span = (bond ? 1 : 0.88) * len
      return { x: cx + span * u, y: cy + span * v, bond, z }
    })
    const base = face
      ? tint(
          0.46,
          f(
            'M' +
              pts
                .slice(0, 3)
                .map((q) => q.x + ' ' + q.y)
                .join('L') +
              'Z',
            '#b5dfd9'
          )
        ) +
        rep(3, (j) => {
          const u = pts[j],
            v = pts[(j + 1) % 3]
          return dash(u.x, u.y, v.x, v.y, '#59877c', 1.5)
        })
      : ''
    const sticks = pts
      .map(({ x, y, z, bond }, j) => {
        if (!bond) return show ? dash(cx, cy, x, y, plum, 1.7) : ''
        if (order[j]) return strand([cx, cy], [x, y], order[j])
        return (
          l(cx, cy, x, y, ink, z > 0.48 ? 7 : 5) +
          l(cx, cy, x, y, z > 0.48 ? '#68cfbc' : '#abc2c6', z > 0.48 ? 4 : 2.6)
        )
      })
      .join('')
    const pieces = pts
      .map(({ x, y, z, bond }, j) =>
        group(
          bond ? bead(x, y, outer[j], Math.round(atomRadius + 2 * z)) : show ? electronPair(x, y) : '',
          'data-domain="' + (bond ? 'bond' : 'lone') + '" data-direction="' + dirs[j].join(' ') + '"'
        )
      )
      .join('')
    return group(base + sticks + pieces + bead(cx, cy, center, 16), 'data-domains="' + d + '"')
  }

  function lightTable(x, y, w, h) {
    return (
      panel(x, y, w, h, 'sand', 5) +
      crisp(
        chip(x + 6, y + 6, w - 12, h - 12, ink) +
          chip(x + 9, y + 9, w - 18, h - 18, '#e3f4e8') +
          r(x + 9, y + 9, w - 18, 2, '#b2d7c8') +
          r(x + 9, y + 11, 2, h - 20, '#c4eadc')
      ) +
      rep(4, (j) => screw(j % 2 ? x + w - 14 : x + 14, j >= 2 ? y + h - 14 : y + 14))
    )
  }

  {
    const hydrides = ['CH₄', 'NH₃', 'H₂O']
    const shapes = ['正四面体形', '三角锥形', 'V 形']
    // Keep the two models in the same projection when removing a marker.
    const hydride = (cx, cy, len, index, show) =>
      molecularModel(cx, cy, len, ['C', 'N', 'O'][index], Array(4 - index).fill('H'), {
        pairs: index,
        show,
        face: index === 1,
      })
    function hydridePair(i) {
      return (
        desc(
          hydrides[i] +
            ' 的中心原子连接 ' +
            (4 - i) +
            ' 个 H，另有 ' +
            i +
            ' 对孤电子。右边只保留原子和成键方向。'
        ) +
        txt(90, 24, hydrides[i] + '　电子域') +
        txt(270, 24, '只看原子') +
        lightTable(7, 36, 163, 163) +
        lightTable(190, 36, 163, 163) +
        hydride(88, 125, 64, i, true) +
        hydride(271, 125, 64, i, false) +
        arrow(173, 117, 187, 117, pine, 2.6, 7) +
        txt(90, 225, 4 - i + ' 个键 ＋ ' + i + ' 对孤电子', edge, 14) +
        txt(270, 225, shapes[i], pine, 16) +
        txt(180, 252, '按理想电子域方向投影，不能在图上量键角', edge, 14)
      )
    }
    fieldFigure(
      'C14-1',
      '四个电子域中有几处连着原子',
      tex`甲烷中四个 $\ce{C-H}$ 键沿正四面体的四个方向伸展。右图保留中心和外围原子，四个氢都在，所以仍是正四面体形。`,
      hydridePair,
      [
        ['甲烷'],
        [
          '氨',
          tex`氨分子中的氮有三对成键电子和一对孤电子。紫色双点占一个方向。三个氢构成底面，氮在底面之外，分子呈三角锥形。虚线只标记底面。`,
        ],
        [
          '水',
          tex`氧周围的四个方向中有两个由孤电子对占据。隐去紫色双点，两个 $\ce{O-H}$ 键仍成一定夹角，分子呈 V 形。三种分子的中心原子都可用 $\mathrm{sp}^3$ 杂化描述。`,
        ],
      ],
      266
    )

    workFigure(
      'C14-1_0',
      '二氧化碳中碳原子与两个氧各形成双键，碳上没有孤电子对。',
      (i) => {
        const atoms = [
          [62, 91, 'O', 18],
          [180, 91, 'C', 18],
          [298, 91, 'O', 18],
        ]
        return (
          txt(180, 24, '从中心碳向外读　O=C=O') +
          linked(
            atoms,
            [
              [0, 1, 2],
              [1, 2, 2],
            ],
            () => (i === 2 ? 'sigma' : '')
          ) +
          (i
            ? rep(2, (j) => {
                const sign = j ? 1 : -1
                return (
                  arrow(180 + sign * 23, 55, 180 + sign * 99, 55, teal, 2.4, 8) +
                  txt(180 + sign * 59, 138, i === 1 ? (j ? '同指右侧氧' : '同指左侧氧') : '1 个成键域', pine)
                )
              })
            : txt(180, 138, '每条短线表示一对共用电子', edge, 14)) +
          txt(
            180,
            178,
            ['成键电子域数　？', '去向按直接相连的原子区分', '2 个 σ 键，2 个成键电子域'][i],
            i === 2 ? brick : ink,
            15
          )
        )
      },
      [
        ['合并方向', '同一个双键的两条线都通向同一个氧。数成键电子域时，两条线放在一起看。'],
        [
          '数成键域',
          tex`每处 $\ce{C=O}$ 中有一个 $\sigma$ 键，对应一个成键电子域。碳无孤电子对，两个成键方向相反，分子呈直线形。`,
        ],
      ],
      193
    )

    function modelSlots(x, y, lp, visible) {
      return (
        panel(x - 75, y - 19, 150, 38, 'slate', 4) +
        crisp(chip(x - 70, y - 14, 140, 28, ink)) +
        rep(4, (k) => {
          const center = x - 50 + (100 * k) / 3
          if (!visible) return o(center, y, 9, '#648387', '#9dbfc5', 1.3)
          return k < 4 - lp ? bead(center, y, 'H', 11) : electronPair(center, y)
        })
      )
    }
    const columns = (draw) => split(180, 12, 178) + rep(2, (j) => draw(j, 90 + j * 180))
    workFigure(
      'C14-1_1',
      '氨和水的中心原子周围均有四个电子域。比较各自的空间结构。',
      (i) => {
        return (
          columns(
            (j, cx) =>
              txt(cx, 26, hydrides[j + 1], ink, 18) +
              (i === 2
                ? hydride(cx, 112, 73, j + 1, false)
                : txt(cx, 68, '4 个电子域', edge) +
                  modelSlots(cx, 106, j + 1, i === 1) +
                  txt(cx, 156, '成键方向　' + (i ? 3 - j : '？'), edge)) +
              txt(
                cx,
                184,
                i === 2 ? shapes[j + 1] : '孤电子对　' + (i ? 1 + j : '？'),
                i === 2 ? brick : pine
              )
          ) +
          txt(
            180,
            219,
            ['四个位置如何分配？', '紫色双点代表一对孤电子', '虚线标出 NH₃ 中三个氢所在的底面'][i],
            edge,
            14
          )
        )
      },
      [
        [
          '分配电子域',
          tex`一个氢占一个成键方向。氨中氮连三个氢，余一对孤电子。水中氧只连两个氢，余两对孤电子。`,
        ],
        [
          '看原子位置',
          tex`氮与三个氢构成三角锥。氧与两个氢形成 V 形。两者的电子域都按四面体的方式分布，图为理想方向投影。`,
        ],
      ],
      234
    )

    workFigure(
      'C14-1_2',
      '亚硫酸根与三氧化硫的硫原子各连接三个氧。比较两者的空间结构。',
      (i) => {
        if (i === 3)
          return (
            columns(
              (j, cx) =>
                txt(cx, 24, j ? 'SO₃' : 'SO₃²⁻', ink, 17) +
                molecularModel(cx, 115, 67, 'S', ['O', 'O', 'O'], { pairs: j ? 0 : 1, face: !j }) +
                txt(cx, 188, j ? '平面三角形' : '三角锥形', pine, 15)
            ) + txt(180, 218, '实线只标 S—O 方向，省略外围孤电子对', edge, 14)
          )
        return (
          txt(180, 23, '先数价电子，再看中心硫') +
          strip(
            14,
            38,
            332,
            [
              ['微粒', 'SO₃²⁻', 'SO₃'],
              ['S 和 3 个 O', i ? '6 ＋ 3 × 6' : '？', i ? '6 ＋ 3 × 6' : '？'],
              ['电荷修正', i ? '＋2' : '？', i ? '0' : '？'],
              ['总价电子数', i ? '26' : '？', i ? '24' : '？'],
              ['中心孤电子对', i === 2 ? '1 对' : '？', i === 2 ? '0 对' : '？'],
            ],
            [125, 101, 101],
            (row, col) => col > 0 && i && row === i + 2,
            29
          ) +
          txt(
            180,
            216,
            [
              '两个微粒都只有三个 S—O 方向',
              '二价阴离子比中性分子多两个电子',
              '三个氧分别计满 8 个电子，共用去 24 个',
            ][i],
            pine,
            14
          )
        )
      },
      [
        [
          '修正电荷',
          tex`先把一个硫和三个氧的价电子加起来，共 24 个。$\ce{SO3^2-}$ 还要加上两个电子，共 26 个。`,
        ],
        [
          '分配给氧',
          '三个氧之间不直接成键。先给每个氧计入八个电子，含与硫共用的电子对。亚硫酸根还剩两个电子归硫，三氧化硫没有剩余。',
        ],
        [
          '定构型',
          tex`$\ce{SO3^2-}$ 中心为三个成键域加一对孤电子，原子组成三角锥。$\ce{SO3}$ 只有三个成键域，四个原子共面，呈平面三角形。`,
        ],
      ],
      233
    )

    function angleSlice(x, y, a) {
      const left = 90 - a / 2,
        right = 90 + a / 2
      return group(
        linked(
          [
            [x, y, 'N'],
            [...xy(x, y, 75, left), 'H'],
            [...xy(x, y, 75, right), 'H'],
          ],
          [
            [0, 1],
            [0, 2],
          ]
        ) + arc(x, y, 31, left, right, brick, 2.1),
        'data-slice-angle="' + a + '"'
      )
    }
    workFigure(
      'C14-1_3',
      '氨与氢离子形成铵根。比较氮的杂化、空间结构和键角，并说明成键方式。',
      (i) => {
        if (i === 0)
          return (
            badge(60, 53, 'NH₃', '氨', 'azure', 85, 64) +
            badge(299, 53, 'NH₄⁺', '铵根', 'azure', 85, 64) +
            arrow(117, 56, 243, 56, teal, 2.5, 9) +
            txt(180, 39, '加入 H⁺', pine) +
            strip(
              24,
              102,
              312,
              [
                ['中心 N', '氨', '铵根'],
                ['成键方向', '？', '？'],
                ['孤电子对', '？', '？'],
              ],
              [120, 96, 96],
              () => false,
              30
            ) +
            txt(180, 222, 'H—N—H 键角怎样变化？', edge)
          )
        if (i === 1)
          return (
            txt(180, 27, '成键前　从氨中寻找可共用的电子对') +
            linked(
              [
                [111, 106, 'N', 17],
                [51, 106, 'H'],
                [111, 54, 'H'],
                [111, 158, 'H'],
              ],
              [
                [0, 1],
                [0, 2],
                [0, 3],
              ]
            ) +
            electronPair(147, 106, 90) +
            arrow(165, 106, 242, 106, plum, 2.3, 9) +
            o(276, 106, 26, ice, blue, 1.8) +
            txt(276, 111, 'H⁺', blue, 17) +
            txt(116, 192, '氮提供孤电子对', plum) +
            txt(274, 192, '提供空轨道', blue) +
            txt(180, 222, '箭头表示电子对的给出方向，键角未按比例', edge, 14)
          )
        if (i === 2)
          return (
            columns(
              (j, cx) =>
                txt(cx, 23, j ? 'NH₄⁺' : 'NH₃', ink, 17) +
                molecularModel(cx, 119, 70, 'N', Array(3 + j).fill('H'), { pairs: 1 - j, face: !j }) +
                txt(cx, 187, (j ? '正四面体形' : '三角锥形') + '　sp³', pine)
            ) + txt(180, 222, '铵根中四个 N—H 键等价', edge)
          )
        return (
          columns(
            (j, cx) =>
              txt(cx, 24, j ? 'NH₄⁺' : 'NH₃', ink, 17) +
              angleSlice(cx, 74, j ? 109.47 : 107) +
              txt(cx, 163, j ? '约 109.5°' : '约 107°', brick, 17) +
              txt(cx, 190, j ? '无孤电子对' : '有一对孤电子', edge, 14)
          ) + txt(180, 222, '各取一个 H—N—H 角，省去其他原子', pine, 14)
        )
      },
      [
        ['配位成键', tex`氨中氮有一对孤电子。电子对由氮提供，$\ce{H+}$ 提供空轨道，两者形成配位键。`],
        [
          '比较结构',
          tex`形成新键后，一对孤电子转为一对成键电子。氮周围仍有四个电子域，杂化方式仍为 $\mathrm{sp}^3$。产物中四个 $\ce{N-H}$ 键等价。`,
        ],
        [
          '比较键角',
          tex`氨中孤电子对与成键电子对之间的排斥较强，$\ce{H-N-H}$ 键角被压小。铵根为正四面体形，键角约为 $109.5^\circ$。`,
        ],
      ],
      237
    )

    workFigure(
      'C14-1_4',
      '由甲醛加氢得到甲醇。只比较碳原子周围的成键方向和局部空间结构。',
      (i) => {
        if (i === 2) {
          const oxygenY = 117 - 68 * Math.cos((13 * Math.PI) / 180)
          return (
            columns(
              (j, cx) =>
                txt(cx, 23, j ? '甲醇' : '甲醛', ink, 17) +
                (j
                  ? l(cx, oxygenY, 314, 37, edge, 2.8) +
                    bead(314, 37, 'H') +
                    molecularModel(cx, 117, 68, 'C', ['H', 'H', 'H', 'O'])
                  : molecularModel(cx, 117, 68, 'C', ['O', 'H', 'H'], { order: [2] })) +
                txt(cx, 187, j ? '四面体形　sp³' : '平面三角形　sp²', pine, 15)
            ) + txt(180, 222, '按理想方向作图，O—H 不计入碳的成键方向', edge, 14)
          )
        }
        return (
          columns(
            (j, cx) =>
              txt(cx, 26, j ? 'CH₃OH' : 'H₂C=O', ink, 17) +
              txt(cx, 66, j ? '甲醇' : '甲醛', pine) +
              (i
                ? rep(j ? 4 : 3, (k) => {
                    const x = cx + ((j ? 1.5 : 1) - k) * 37
                    return (
                      bead(x, 118, k === 0 ? 'O' : 'H', 13) +
                      strand([x, 138], [x, 158], !j && !k ? 2 : 1, !j && !k ? 'all' : '')
                    )
                  })
                : badge(cx, 121, 'C', '局部结构', 'slate', 96, 68)) +
              txt(cx, 187, '成键方向　' + (i ? (j ? 4 : 3) : '？'), edge)
          ) +
          txt(
            180,
            222,
            i ? '每组朝下的键线都连向同一个中心碳' : '加氢前后，碳周围分别是几个电子域？',
            pine,
            14
          )
        )
      },
      [
        [
          '只看邻原子',
          tex`甲醛中 $\ce{C=O}$ 只给一个方向，与另两个 $\ce{C-H}$ 共三个方向。甲醇中的碳直接连三个氢和一个氧，羟基上的氢不直接连碳。`,
        ],
        [
          '比较杂化',
          tex`中心碳均无孤电子对。甲醛中碳有三个电子域，呈平面三角形，对应 $\mathrm{sp}^2$。甲醇中碳有四个电子域，呈四面体形，对应 $\mathrm{sp}^3$。`,
        ],
      ],
      236
    )
  }

  {
    // Section through the lobes of a pair of orbitals. Bellies of lobes
    // with matching sign overlap in the first two views. The third view
    // rotates one p orbital in space and projects the pair obliquely.
    function lobe(x, y, len, breadth, rotation, positive = true) {
      const s = positive ? teal : plum,
        fill = positive ? mint : '#cface5'
      const q =
        'M0 0 C' +
        len * 0.53 +
        ' ' +
        -breadth * 1.54 +
        ' ' +
        len +
        ' ' +
        -breadth +
        ' ' +
        len +
        ' 0 C' +
        len +
        ' ' +
        breadth +
        ' ' +
        len * 0.53 +
        ' ' +
        breadth * 1.54 +
        ' 0 0Z'
      return g(x, y, tint(0.66, f(q, fill)) + p(q, s, 1.5), rotation)
    }
    function overlap(i) {
      if (i === 3) {
        const a = [
          [89, 111, 'C'],
          [187, 111, 'C'],
          [276, 111, 'C'],
          [40, 111, 'H'],
          [89, 61, 'H'],
          [89, 159, 'H'],
          [187, 160, 'H'],
          [316, 66, 'H'],
          [316, 156, 'H'],
        ]
        const b = [
          [0, 1],
          [1, 2, 2],
          [0, 3],
          [0, 4],
          [0, 5],
          [1, 6],
          [2, 7],
          [2, 8],
        ]
        return (
          txt(180, 25, '丙烯　CH₃—CH=CH₂') +
          linked(a, b, () => 'sigma') +
          txt(180, 200, '红线标出 6 个 C—H 和 2 个碳碳 σ 键', brick, 15) +
          txt(180, 227, '双键剩下的部分计 1 个 π 键', edge, 14)
        )
      }
      const u = i === 1 ? 151 : 135,
        v = i === 1 ? 209 : 225,
        cy = 106
      const side = (cx, w, alpha) => lobe(cx, cy, w, 39, alpha) + lobe(cx, cy, w, 39, alpha + 180, false)
      const lobes = !i
        ? lobe(u, cy, 64, 29, 0) +
          lobe(v, cy, 64, 29, 180) +
          lobe(u, cy, 30, 14, 180, false) +
          lobe(v, cy, 30, 14, 0, false)
        : side(u, 71, -90) + side(v, i === 1 ? 71 : 55, i === 1 ? -90 : -34)
      return (
        lightTable(7, 5, 346, 198) +
        dash(25, cy, 336, cy, gray, 1.6) +
        lobes +
        rep(2, (j) => bead(j ? v : u, cy, 'C', 12)) +
        txt(52, cy - 12, '核间轴', edge, 14) +
        (i === 2
          ? txt(288, 177, '转过 90°', brick, 14)
          : i === 1
            ? rep(2, (k) => o(180, k ? 64 : 148, 16, 'none', brick, 1.8))
            : o(180, cy, 20, 'none', brick, 2)) +
        txt(
          180,
          230,
          ['沿核间轴相向重叠，形成 σ 键', '两侧同时重叠，共形成 1 个 π 键', '右侧轨道绕核间轴转动后的斜投影'][
            i
          ],
          pine,
          15
        )
      )
    }
    fieldFigure(
      'C14-2',
      '两个相邻碳原子的轨道怎样重叠',
      tex`以碳碳双键为例。两个杂化轨道都沿核间轴伸出，同相的部分相向重叠，形成一个 $\sigma$ 键。图中两种颜色表示轨道的不同相位，颜色不表示电荷。`,
      overlap,
      [
        ['沿轴重叠'],
        [
          '侧向重叠',
          tex`两个未参与杂化的 $p$ 轨道相互平行，分别在核间轴上下发生同相重叠。两个红圈标出的部分合在一起，构成一个 $\pi$ 键。`,
        ],
        [
          '试着转动',
          tex`设想右侧 $p$ 轨道绕核间轴转过 $90^\circ$。此时它与左边的轨道垂直，原来的侧向重叠消失。保持 $\pi$ 键时，双键两端无法自由旋转。`,
        ],
        [
          '数丙烯的键',
          tex`先补齐六个氢。相连的一对原子只给一个 $\sigma$ 键，共八个。双键另给一个 $\pi$ 键。红线只用于标记计数，不能据此确定电子云的空间位置。`,
        ],
      ],
      242
    )

    workFigure(
      'C14-2_0',
      '乙炔分子为 H—C≡C—H。求每个分子中的 σ 键数。',
      (i) => {
        const a = [
          [44, 88, 'H', 14],
          [135, 88, 'C', 17],
          [225, 88, 'C', 17],
          [316, 88, 'H', 14],
        ]
        return (
          txt(180, 25, '乙炔　H—C≡C—H') +
          linked(
            a,
            [
              [0, 1],
              [1, 2, 3],
              [2, 3],
            ],
            (j) => ((j !== 1 && i) || i === 2 ? 'sigma' : '')
          ) +
          (i
            ? rep(3, (j) =>
                txt(
                  90 + 90 * j,
                  137,
                  i === 1 && j === 1 ? '待计' : '1 个 σ',
                  i === 1 && j === 1 ? edge : brick
                )
              )
            : txt(180, 137, '每条短线表示一对共用电子', edge, 14)) +
          txt(
            180,
            177,
            ['每个分子的 σ 键总数　？', '两端各有 1 个碳氢单键', '1 ＋ 1 ＋ 1 ＝ 3 个 σ 键'][i],
            pine
          )
        )
      },
      [
        ['数两端', '两个氢分别与相邻的碳形成单键，各计一个 σ 键。'],
        [
          '检查三键',
          tex`剩下的一对碳原子之间有一个 $\sigma$ 键和两个 $\pi$ 键。因此每个乙炔分子有 $2+1=3$ 个 $\sigma$ 键。`,
        ],
      ],
      193
    )

    workFigure(
      'C14-2_1',
      '丙烯腈为 CH₂=CH—C≡N。求每个分子中的 π 键数。',
      (i) => {
        const atoms = [
          [69, 106, 'C'],
          [150, 106, 'C'],
          [231, 106, 'C'],
          [312, 106, 'N'],
          [26, 64, 'H'],
          [26, 148, 'H'],
          [150, 154, 'H'],
        ]
        return (
          txt(180, 25, '丙烯腈　CH₂=CH—C≡N') +
          linked(
            atoms,
            [
              [0, 1, 2],
              [1, 2],
              [2, 3, 3],
              [0, 4],
              [0, 5],
              [1, 6],
            ],
            (j) => (i && j !== 1 && j < 3 ? (i === 1 ? 'sigma' : 'pi') : '')
          ) +
          (i
            ? rep(2, (j) =>
                txt(j ? 272 : 110, 69, i === 1 ? '扣去 1 个 σ' : j ? '2 个 π' : '1 个 π', brick, 14)
              )
            : '') +
          txt(
            180,
            195,
            [
              '每个分子的 π 键总数　？',
              '先从每个多重键中扣去 1 个 σ 键',
              '红线标出 π 键，合计 1 ＋ 2 ＝ 3 个',
            ][i],
            pine,
            15
          ) +
          txt(180, 222, '平面结构式只表示连接和键数', edge, 14)
        )
      },
      [
        [
          '先扣去 σ',
          tex`单键只含 $\sigma$ 键。碳碳双键和碳氮三键中也各有一个 $\sigma$ 键，先把这两部分标出来。`,
        ],
        [
          '合计 π',
          tex`$\ce{C=C}$ 还剩一个 $\pi$ 键，$\ce{C#N}$ 还剩两个 $\pi$ 键。合计三个，不要漏掉与氮相连的三键。`,
        ],
      ],
      236
    )

    // One possible configuration of the alcohol. The filled wedge projects
    // toward the reader, the hashed wedge away. No product ratio is assumed.
    function secButanol(y) {
      const x = 180
      return (
        l(x, y, 102, y + 30, edge, 2.7) +
        l(x, y, 258, y + 30, edge, 2.7) +
        txt(81, y + 37, 'H₃C', ink, 17) +
        txt(293, y + 37, 'CH₂CH₃', ink, 17) +
        f('M180 ' + y + 'l34 -58 15 11Z', pine) +
        rep(7, (j) => {
          const d = 20 + 6.3 * j,
            a = (4.5 * d) / 55
          return l(
            x - 0.72 * d - a,
            y - 0.83 * d + 0.85 * a,
            x - 0.72 * d + a,
            y - 0.83 * d - 0.85 * a,
            edge,
            2
          )
        }) +
        txt(128, y - 57, 'H', ink, 17) +
        txt(234, y - 58, 'OH', pine, 17) +
        o(x, y, 20, 'none', brick, 2) +
        bead(x, y, 'C')
      )
    }

    workFigure(
      'C14-2_2',
      '比较四种醇中碳原子连接的基团。找出含手性碳的结构。',
      (i) => {
        if (i === 2)
          return (
            txt(180, 25, '2-丁醇的一种空间排布') +
            secButanol(119) +
            txt(180, 197, '实楔形朝向读者，虚楔形背向读者', edge, 14) +
            txt(180, 225, '圈内的碳连接四种不同的基团', brick)
          )
        return (
          txt(180, 25, '逐一检查四种醇') +
          strip(
            10,
            41,
            340,
            [
              ['结构简式', '与羟基相连的碳'],
              ['CH₂=CHCH₂OH', i ? '连 2 个 H' : '？'],
              ['(CH₃)₃COH', i ? '连 3 个甲基' : '？'],
              ['CH₃CH(OH)CH₃', i ? '连 2 个甲基' : '？'],
              ['CH₃CH(OH)CH₂CH₃', i ? '继续看支链' : '？'],
            ],
            [201, 139],
            (row, col) => i && col === 1 && row < 4 && row > 0,
            30
          ) +
          txt(180, 224, i ? '其余碳或连有重复基团，或参与双键' : '哪种结构含手性碳原子？', pine, 14)
        )
      },
      [
        ['找重复基团', tex`参与双键的碳先排除。再检查四面体碳，若至少连着两个相同基团，它也不能是手性碳。`],
        [
          '沿支链再看',
          tex`2-丁醇中与羟基相连的碳还连有氢、甲基和乙基。甲基与乙基虽都从碳开始，沿链继续看就能区分。因此该碳是手性碳。`,
        ],
      ],
      239
    )

    function lactate(i) {
      const atoms = [
        [72, 110, 'C'],
        [166, 110, 'C'],
        [260, 110, 'C'],
        [166, 63, 'O'],
        [260, 63, 'O'],
        [307, 110, 'O'],
        [27, 110, 'H'],
        [72, 63, 'H'],
        [72, 156, 'H'],
        [166, 156, 'H'],
        [123, 48, 'H'],
        [332, 147, 'H'],
      ]
      const bonds = [
        [0, 1],
        [1, 2],
        [1, 3],
        [2, 4, 2],
        [2, 5],
        [0, 6],
        [0, 7],
        [0, 8],
        [1, 9],
        [3, 10],
        [5, 11],
      ]
      const labels = rep(3, (j) =>
        txt(72 + j * 94, 196, i ? (j === 2 ? 'sp²' : 'sp³') : '碳 ' + (j + 1), pine, 16)
      )
      return (
        txt(180, 23, '乳酸　CH₃CH(OH)C(=O)OH') +
        linked(
          atoms,
          bonds,
          (j) => (i === 3 ? 'sigma' : i === 2 && [0, 1, 2, 8].includes(j) ? 'all' : ''),
          i === 2 ? 1 : -1
        ) +
        labels +
        txt(
          180,
          229,
          [
            '图中已补全所有氢原子，只表示连接关系',
            '成键方向数从左到右为 4、4、3',
            '中间碳所连两端是甲基和羧基',
            '11 个 σ 键用红线标出，另有 1 个 π 键',
          ][i],
          i === 3 ? brick : edge,
          14
        )
      )
    }
    workFigure(
      'C14-2_3',
      '乳酸的三个碳自左向右编号。比较杂化，判断手性，统计 σ 键和 π 键。',
      lactate,
      [
        [
          '定杂化',
          tex`前两个碳各有四个成键方向，均为 $\mathrm{sp}^3$ 杂化。羧基碳与同一个氧的双键只占一个方向，共三个方向，为 $\mathrm{sp}^2$ 杂化。`,
        ],
        [
          '看中间碳',
          tex`与中间碳直接相连的两个碳不等价。一侧是甲基，另一侧是羧基，再加氢和羟基，四种基团不同。中间碳是手性碳。`,
        ],
        [
          '数键',
          tex`与六个氢相连的键都计入 $\sigma$ 键。再加两处碳碳连接和三处碳氧连接，共 $6+2+3=11$ 个 $\sigma$ 键。羰基另有一个 $\pi$ 键。`,
        ],
      ],
      244
    )

    function carbonyl(i) {
      if (i === 3)
        return (
          txt(180, 24, '加氢产物的一种空间排布') +
          secButanol(119) +
          txt(180, 190, '羰基碳从平面三角形变为四面体形', edge, 14) +
          txt(180, 222, 'σ 键 ＋2　　π 键 −1　　手性碳 ＋1', brick)
        )
      const y = 122
      return (
        txt(180, 24, i ? '加氢后　碳链连接不变' : '加氢前　CH₃COCH₂CH₃') +
        l(83, y, 150, y, edge, 2.8) +
        l(150, y, 247, y, edge, 2.8) +
        txt(65, y + 6, 'H₃C', ink, 17) +
        txt(284, y + 6, 'CH₂CH₃', ink, 17) +
        strand([150, y], [150, 64], i ? 1 : 2) +
        (i
          ? strand([150, y], [150, 176], 1, 'all') +
            strand([150, 64], [209, 54], 1, 'all') +
            bead(150, 176, 'H') +
            bead(209, 54, 'H')
          : strand([222, 64], [270, 64]) +
            bead(222, 64, 'H') +
            bead(270, 64, 'H') +
            txt(189, 69, '＋', ink, 17) +
            txt(180, 181, '羰基加氢后怎样连接？', pine, 15)) +
        bead(150, y, 'C') +
        bead(150, 64, 'O') +
        txt(
          180,
          224,
          ['碳原子之间的单键保持不变', '红线标出新形成的两条单键', '原 C=O 中 1 个 σ 键保留，1 个 π 键消失'][
            i
          ],
          i ? brick : edge,
          14
        )
      )
    }
    workFigure(
      'C14-2_4',
      '丁酮的羰基加氢。比较加氢前后每个有机分子的键数和手性碳数。',
      carbonyl,
      [
        [
          '补入氢',
          tex`分别在原羰基的碳和氧上加一个氢。有机分子新增 $\ce{C-H}$ 和 $\ce{O-H}$ 两个 $\sigma$ 键。比较对象不包括反应物中的氢气分子。`,
        ],
        [
          '检查多重键',
          tex`原来的 $\ce{C=O}$ 变为 $\ce{C-O}$，少了一个 $\pi$ 键。连接碳氧两原子的 $\sigma$ 键数不变。`,
        ],
        [
          '检查手性',
          tex`原羰基碳现在连有甲基、乙基、氢和羟基，成为手性碳。每个分子多两个 $\sigma$ 键、少一个 $\pi$ 键、多一个手性碳。图示一种构型。`,
        ],
      ],
      237
    )
  }

  {
    // Arrowheads point toward the atom that attracts the shared electrons.
    // Lengths are compared only for identical bonds on one molecule.
    function dipole(a, b, span, color = blue, offset = 0) {
      const [x, y] = a,
        [u, v] = b
      const n = Math.hypot(u - x, v - y),
        dx = (u - x) / n,
        dy = (v - y) / n
      const cx = (x + u) / 2 - offset * dy,
        cy = (y + v) / 2 + offset * dx
      return group(
        arrow(
          cx - (span * dx) / 2,
          cy - (span * dy) / 2,
          cx + (span * dx) / 2,
          cy + (span * dy) / 2,
          color,
          2.7,
          8.6
        ),
        'data-vector="' + [span * dx, span * dy].join(' ') + '"'
      )
    }
    const attraction = (a, b) => group(dash(...a, ...b, teal, 2.8, '4 5'), 'data-attraction="hydrogen"')
    function carbonDioxide(x, y, d, arrows = true) {
      const atoms = [
        [x, y, 'C'],
        [x - d, y, 'O'],
        [x + d, y, 'O'],
      ]
      return (
        linked(atoms, [
          [0, 1, 2],
          [0, 2, 2],
        ]) +
        (arrows
          ? dipole(atoms[0], atoms[1], d * 0.57, blue, 23) + dipole(atoms[0], atoms[2], d * 0.57, blue, -23)
          : '')
      )
    }
    function waterAt(x, y, angle, d = 42, center = 'O', arrows = false) {
      const a = center === 'S' ? 92 : 104.5
      const m = [
        [x, y, center],
        [...xy(x, y, d, angle), 'H'],
        [...xy(x, y, d, angle + a), 'H'],
      ]
      return (
        linked(m, [
          [0, 1],
          [0, 2],
        ]) + (arrows ? dipole(m[1], m[0], d * 0.51, blue, 15) + dipole(m[2], m[0], d * 0.51, blue, -15) : '')
      )
    }
    function polarPair(i) {
      const cx = 269,
        cy = i ? 146 : 122
      const up = [-142.25, -37.75],
        dir = i ? up : [180, 0]
      const tips = dir.map((a) => xy(cx, cy, 57, a))
      const end = [tips[0][0] + tips[1][0] - cx, tips[0][1] + tips[1][1] - cy]
      return (
        desc('蓝色箭头指向吸引共用电子较强的一端。右侧把两支箭头的起点平移到同一点。') +
        txt(91, 25, i ? '水　H₂O' : '二氧化碳　CO₂') +
        txt(269, 25, '两支箭头合成') +
        lightTable(6, 37, 168, 153) +
        (i ? waterAt(91, 87, 37.75, 66, 'O', true) : carbonDioxide(91, 123, 56)) +
        rep(2, (j) => arrow(cx, cy, ...tips[j], blue, 2.8, 9)) +
        (i ? rep(2, (j) => dash(...tips[j], ...end, gray, 1.6)) + arrow(cx, cy, ...end, brick, 2.8, 9) : '') +
        dot(cx, cy, 4.3, ink) +
        txt(90, 214, i ? 'H—O—H 约 104.5°' : 'O=C=O　180°', edge, 14) +
        txt(269, 214, i ? '合量指向氧一侧' : '合量为零', pine, 15) +
        txt(180, 242, '蓝色箭头指向共用电子偏向的一端', edge, 14)
      )
    }
    function waterAndEther(ether) {
      const x = 83,
        y = 111,
        u = 228
      return (
        txt(180, 25, ether ? '水和二甲醚' : '两个水分子') +
        attraction([x + 42, y], [u, y]) +
        waterAt(x, y, 0) +
        (ether
          ? rep(2, (j) => {
              const v = j ? 1 : -1
              return l(u, y, u + 32, y + 40 * v, edge, 2.8) + txt(u + 51, y + 46 * v + 5, 'CH₃', ink, 17)
            }) + bead(u, y, 'O')
          : waterAt(u, y, -52.25)) +
        electronPair(u - 22, y, 90) +
        txt(84, 191, '提供 O—H', pine) +
        txt(247, 191, '氧有孤电子对', plum) +
        txt(180, 220, '点线表示氢键，双点只画出参与的一对孤电子', edge, 14)
      )
    }
    fieldFigure(
      'C14-3',
      '从分子内部的极性键到两个分子间的氢键',
      tex`二氧化碳中两个 $\ce{C=O}$ 的共用电子都偏向氧。分子呈直线形，两个等大的键偶极方向相反，整个分子没有极性。`,
      (i) =>
        i < 2 ? polarPair(i) : waterAndEther(i === 3) + txt(180, 244, '实线仅表示分子内的共价键', edge, 14),
      [
        ['直线形'],
        [
          'V 形',
          tex`水中两个 $\ce{O-H}$ 键的共用电子都偏向氧。把蓝色箭头平移到同一起点，两侧分量抵消，向上的分量相加。水分子有极性。`,
        ],
        [
          '水与水',
          tex`此时再看分子间。一个水分子中与氧相连的氢，可以和另一个水分子中有孤电子对的氧形成氢键。沸腾要克服这种分子间作用。`,
        ],
        [
          '水与醚',
          tex`二甲醚中的氧有孤电子对，能接受水提供的氢键。纯二甲醚只有 $\ce{C-H}$，缺少常规氢键供体。`,
        ],
      ],
      258
    )

    workFigure(
      'C14-3_0',
      '比较 CO₂、H₂O、NH₃、HCl。哪种分子含极性键但整体没有极性？',
      (i) => {
        if (i === 2)
          return (
            txt(180, 26, '二氧化碳　CO₂') +
            carbonDioxide(180, 111, 108) +
            txt(180, 164, '两个 C=O 的键偶极等大反向', blue) +
            txt(180, 197, '含有极性键，整个分子没有极性', pine)
          )
        return (
          txt(180, 24, '逐个检查各分子的空间结构') +
          strip(
            15,
            41,
            330,
            [
              ['分子', '结构', '偶极能否抵消'],
              ['HCl', i ? '只有一个键' : '？', i ? '不能' : '？'],
              ['H₂O', i ? 'V 形' : '？', i ? '不能' : '？'],
              ['NH₃', i ? '三角锥形' : '？', i ? '不能' : '？'],
              ['CO₂', '？', '？'],
            ],
            [73, 116, 141],
            (r, c) => i && r && r < 4 && c === 2,
            27
          ) +
          txt(180, 205, i ? '只剩 CO₂，检查两根键是否相背' : '判断整个分子是否有极性', edge, 14)
        )
      },
      [
        [
          '排除三种',
          tex`$\ce{HCl}$ 只有一个极性键。水呈 V 形，氨呈三角锥形，键偶极也都不能完全抵消。这三种分子均有极性。`,
        ],
        [
          '核对直线形',
          tex`在 $\ce{CO2}$ 中，共用电子都偏向氧。两个相同的氧位于碳的正对两侧，两个 $\ce{C=O}$ 的键偶极互相抵消。`,
        ],
      ],
      220
    )

    function pairAt(y, center, far = false) {
      const x = far ? 90 : 125,
        u = far ? 279 : 235
      return (
        (center === 'O' && !far ? attraction([x + 38, y], [u, y]) : '') +
        waterAt(x, y, 0, 38, center) +
        waterAt(u, y, center === 'O' ? -52.25 : -46, 38, center)
      )
    }
    workFigure(
      'C14-3_1',
      '水的沸点远高于硫化氢的沸点。比较这两种物质汽化时要克服的作用。',
      (i) => {
        if (!i)
          return (
            txt(180, 26, '相同外压下比较沸点') +
            waterAt(87, 87, 37.75, 56) +
            waterAt(273, 87, 44, 56, 'S') +
            txt(87, 166, 'H₂O 较高', pine, 16) +
            txt(273, 166, 'H₂S 较低', pine, 16) +
            txt(180, 211, '实线标出分子内部的共价键', edge, 14)
          )
        return (
          txt(180, 23, i === 1 ? '水分子相互远离' : '比较两种分子的缔合') +
          txt(43, 74, i === 1 ? '汽化前' : 'H₂O') +
          pairAt(69, 'O') +
          txt(43, 163, i === 1 ? '汽化后' : 'H₂S') +
          pairAt(158, i === 1 ? 'O' : 'S', i === 1) +
          txt(180, 231, i === 1 ? '分子相互远离，分子内的 O—H 键仍在' : '点线表示水分子间的氢键', pine, 14)
        )
      },
      [
        ['看汽化过程', tex`汽化时分子彼此远离，需要克服分子间吸引。水分子内部的 $\ce{O-H}$ 共价键通常保留。`],
        [
          '比较分子间作用',
          tex`水分子之间能形成较强的氢键。按高中常规模型，硫化氢分子间没有这种强氢键，分子间吸引较弱。所以水的沸点更高。`,
        ],
      ],
      244
    )

    function alcoholPair() {
      const atoms = [
        [94, 109, 'O'],
        [139, 109, 'H'],
        [224, 109, 'O'],
        [220, 64, 'H'],
      ]
      return (
        txt(180, 25, '两个乙醇分子') +
        l(75, 156, 94, 109, edge, 2.7) +
        txt(55, 171, 'H₃C—CH₂', ink, 16) +
        l(224, 109, 274, 129, edge, 2.7) +
        txt(306, 136, 'CH₂CH₃', ink, 16) +
        attraction(atoms[1].slice(0, 2), atoms[2].slice(0, 2)) +
        linked(atoms, [
          [0, 1],
          [2, 3],
        ]) +
        electronPair(202, 109, 90) +
        txt(180, 208, '点线表示分子间的 O—H···O 氢键', pine, 14)
      )
    }
    workFigure(
      'C14-3_2',
      '乙醇与二甲醚互为同分异构体。比较两种纯物质的分子间作用与沸点。',
      (i) => {
        if (i === 1) return alcoholPair() + txt(180, 235, '每个乙醇分子都有 O—H 和氧的孤电子对', edge, 14)
        if (i === 2) return waterAndEther(true) + txt(180, 245, '二甲醚缺少 O—H，纯二甲醚沸点较低', pine, 14)
        return (
          txt(180, 25, '同一分子式　C₂H₆O') +
          txt(47, 91, '乙醇') +
          txt(223, 91, 'CH₃—CH₂—O—H', ink, 18) +
          txt(47, 157, '二甲醚') +
          txt(223, 157, 'CH₃—O—CH₃', ink, 18) +
          txt(180, 217, '比较纯物质，再考察与水分子的作用', edge, 14)
        )
      },
      [
        [
          '乙醇与乙醇',
          tex`乙醇分子有 $\ce{O-H}$ 和氧的孤电子对。两个乙醇分子之间能形成氢键，分子间吸引增强。`,
        ],
        [
          '换成二甲醚',
          tex`二甲醚有氧的孤电子对，可以接受水提供的氢键。它自身缺少 $\ce{O-H}$，纯二甲醚分子间不能像乙醇那样形成常规氢键，沸点较低。`,
        ],
      ],
      258
    )

    // Show one resonance form of NO₂ so the H-bond acceptor is an
    // oxygen atom, never the ring carbon or the nitrogen of the group.
    function nitro(n, theta, sign) {
      const u = xy(...n, 40, theta + sign * 60),
        v = xy(...n, 40, theta - sign * 60)
      const paint =
        strand(n, u) +
        strand(n, v, 2) +
        label(n[0] + 3, n[1] + 5, 'N⁺', blue, 17) +
        label(u[0] + 3, u[1] + 5, 'O⁻', brick, 17) +
        label(v[0], v[1] + 5, 'O', brick, 17)
      return { acceptor: u, paint }
    }
    function ringAt(x, y, radius, start) {
      return inkBonds.ring(x, y, radius, [0, 2, 4], edge, edge, start)
    }
    function simpleRings() {
      return (
        rep(2, (j) => {
          const cx = j ? 269 : 84,
            y = 123,
            dir = j ? 90 : -30
          const at = (r, a) => xy(cx, y, r, a)
          const [x, v] = at(76, dir)
          return (
            ringAt(cx, y, 37, -90) +
            l(...at(37, -90), ...at(60, -90), edge, 2.4) +
            txt(cx + 5, y - 65, 'OH', brick, 17) +
            l(...at(37, dir), ...at(60, dir), edge, 2.4) +
            txt(x + 6, v + 5, 'NO₂', blue, 16) +
            txt(cx, 242, j ? '对位 · 分子间氢键' : '邻位 · 分子内氢键', pine, 15)
          )
        }) + txt(180, 24, '同温液态，忽略其他作用的差异')
      )
    }
    function ortho() {
      const at = (r, a) => xy(168, 177, r, a)
      const donor = at(86, -120),
        h = xy(...donor, 36, -47),
        n = at(86, -60)
      const { acceptor, paint } = nitro(n, -60, -1)
      return (
        txt(180, 23, '邻硝基苯酚　同一分子内') +
        ringAt(168, 177, 42, -120) +
        strand(at(42, -60), n) +
        strand(at(42, -120), donor) +
        strand(donor, h) +
        attraction(h, acceptor) +
        paint +
        bead(...donor, 'O', 13) +
        bead(...h, 'H') +
        txt(180, 247, '羟基氢靠近同一个分子中的硝基氧', pine, 14)
      )
    }
    function para() {
      const a = (r, t) => xy(74, 148, r, t),
        b = (r, t) => xy(258, 146, r, t)
      const donor = a(64, -60),
        h = xy(...donor, 30, 13),
        n = b(64, 180)
      const { acceptor, paint } = nitro(n, 180, 1)
      const end = b(64, 0),
        last = xy(...end, 34, 71)
      return (
        txt(180, 23, '对硝基苯酚　相邻分子间') +
        ringAt(74, 148, 32, -60) +
        ringAt(258, 146, 32, 0) +
        strand(a(32, -60), donor) +
        strand(donor, h) +
        strand(a(32, 120), a(61, 120)) +
        label(34, 210, 'O₂N', blue, 16) +
        attraction(h, acceptor) +
        strand(b(32, 180), n) +
        paint +
        strand(b(32, 0), end) +
        strand(end, last) +
        bead(...donor, 'O', 12) +
        bead(...h, 'H', 10) +
        bead(...end, 'O', 12) +
        bead(...last, 'H', 10) +
        txt(180, 247, '羟基氢与另一个分子中的硝基氧相近', pine, 14)
      )
    }
    workFigure(
      'C14-3_3',
      '比较液态邻、对硝基苯酚的挥发性和氢键位置。',
      (i) => {
        if (!i) return simpleRings() + txt(180, 274, '哪一种更易挥发？', edge, 15)
        if (i < 3)
          return (i === 1 ? ortho() : para()) + txt(180, 274, '点线表示氢键，硝基只画一种共振式', edge, 14)
        return (
          txt(180, 24, '同温下，比较分子间的缔合') +
          strip(
            11,
            50,
            338,
            [
              ['异构体', '邻位', '对位'],
              ['主要氢键', '分子内', '分子间'],
              ['分子间缔合', '较弱', '较强'],
              ['挥发性', '较强', '较弱'],
            ],
            [126, 106, 106],
            (row, col) => row === 3 && col === 1,
            33
          ) +
          txt(180, 221, '邻位分子中，部分供体和受体已被占用', pine, 15) +
          txt(180, 252, '与水形成氢键的机会也可能减少', edge, 14)
        )
      },
      [
        [
          '看邻位',
          tex`两个取代基相邻，羟基氢能与同一分子中硝基的氧形成氢键。这样，一部分供体和受体已在分子内部配对。`,
        ],
        ['看对位', tex`两个取代基在苯环的相对两端。羟基氢更易与另一个分子的硝基氧形成氢键，增强分子间缔合。`],
        [
          '比较挥发性',
          '按题设忽略其他作用的差异，邻位异构体的分子间作用较弱，较易挥发。分子内氢键还占用部分成键位点，可能减少它与水形成氢键的机会。',
        ],
      ],
      289
    )

    function alkene(x, y, trans, stage) {
      const centers = [x - 32, x + 32],
        nodes = centers.map((u) => [u, y, 'C', 13]),
        sticks = [[0, 1, 2]]
      let arrows = ''
      for (let j = 0; j < 2; j++)
        for (let k = 0; k < 2; k++) {
          const theta = j ? [300, 60][k] : [240, 120][k]
          const chlorine = k === (trans && j ? 1 : 0)
          const z = [...xy(centers[j], y, 58, theta), chlorine ? 'Cl' : 'H', chlorine ? 13 : 11]
          sticks.push([j, nodes.length])
          nodes.push(z)
          if (stage) {
            const push = (j ? 1 : -1) * (chlorine ? 1 : -1) * Math.sign(y - z[1]) * 11
            arrows += chlorine ? dipole(nodes[j], z, 26, blue, push) : dipole(z, nodes[j], 21, teal, push)
          }
        }
      return group(
        linked(nodes, sticks) +
          arrows +
          (stage === 2
            ? trans
              ? o(x, y, 5, ivory, brick, 2)
              : arrow(x, y - 8, x, y - 59, brick, 3, 9)
            : ''),
        'data-alkene="' + (trans ? 'trans' : 'cis') + '"'
      )
    }
    workFigure(
      'C14-3_4',
      '顺式和反式 1,2-二氯乙烯均为平面分子。同类键的键偶极大小相等。',
      (i) => {
        return (
          rep(2, (j) => {
            const x = 90 + 180 * j
            return (
              txt(x, 24, j ? '反式' : '顺式') +
              alkene(x, 109, !!j, i) +
              txt(
                x,
                203,
                i === 2
                  ? j
                    ? '成对抵消 · 非极性'
                    : '合量向上 · 极性'
                  : j
                    ? 'Cl 在双键异侧'
                    : 'Cl 在双键同侧',
                i === 2 ? pine : edge,
                14
              )
            )
          }) +
          split(180, 15, 190) +
          txt(
            180,
            242,
            [
              '同类键的键偶极大小相等',
              '箭头从 C 指向 Cl，从 H 指向 C',
              '红圈为对称中心，红箭头仅表示合量方向',
            ][i],
            edge,
            14
          )
        )
      },
      [
        [
          '标出方向',
          tex`按共用电子偏向标箭头。$\ce{C-Cl}$ 的箭头朝向氯，$\ce{C-H}$ 的箭头朝向碳。碳碳双键的两个原子相同，不引入键偶极。`,
        ],
        [
          '比较分量',
          tex`反式分子中，双键中点是对称中心，同类键的偶极成对抵消。顺式中水平方向的分量抵消，垂直方向的分量同向叠加，所以顺式有极性，反式无极性。`,
        ],
      ],
      256
    )
  }

  // Common projection, so a vertex, edge centre or face centre remains
  // individually selectable in the drawing pad, including the blind view.
  const fcc = ['azure', null, 'azure'],
    bcc = ['azure', null, null, 'azure']
  const rockSalt = ['azure', 'ochre', 'azure', 'ochre']
  function unitCell(cx, cy, side, types = [], features = {}) {
    const { axis = '', under, over, scale = 0.075, filter = false } = features
    const x = cx - side * 0.705,
      y = cy + side * 0.635
    const view = inkCrystal.layout(x, y, side)
    const cell =
      view.rack +
      (under?.(view) || '') +
      view.atoms(types, { radius: side * scale, hide: filter }) +
      (over?.(view) || '')
    return (
      group(cell, 'data-crystal="cell" data-side="' + side + '"') +
      (axis ? dim(x, y + 16, x + side, y + 16, gray) + txt(x + side / 2, y + 37, axis, ink, 15) : '')
    )
  }
  const speciesKey = (x, y, name, c) => inkCrystal.key(x, y, name, c, 15)
  const crystalMark = (x, y, sym, c, rad = 16) =>
    ball(x, y, rad, c) + label(x, y + 5, sym, ink, sym.length > 3 ? 14 : 15)
  function vacancy(x, y, rad = 12) {
    const w = rad * 0.45
    return (
      o(x, y, rad, ivory, gray, 1.8) +
      l(x - w, y - w, x + w, y + w, gray, 1.9) +
      l(x - w, y + w, x + w, y - w, gray, 1.9)
    )
  }

  {
    function molecule(x, y, angle, highlight = false) {
      const pair = [xy(x, y, 21, angle), xy(x, y, 21, angle + 180)]
      return group(
        rep(2, (j) => strand([x, y], pair[j], 2, highlight ? 'all' : '')) +
          ball(x, y, 7, 'slate') +
          rep(2, (j) => ball(...pair[j], 7, 'clay')),
        'data-molecule="CO2"'
      )
    }
    function sublimation(i) {
      const vapor = [
        [226, 64, 25],
        [316, 78, 115],
        [222, 164, 80],
        [312, 165, -22],
      ]
      return (
        txt(80, 25, '干冰') +
        txt(272, 25, '升华后的气体') +
        lightTable(7, 43, 143, 144) +
        rep(4, (k) => molecule(54 + (k % 2) * 48, 93 + (k >> 1) * 45, k % 2 ? -42 : 42, i === 1)) +
        arrow(156, 116, 196, 116, pine, 2.5, 9) +
        (i ? rep(4, (j) => molecule(...vapor[j], i === 1)) : txt(269, 119, '？', edge, 24)) +
        speciesKey(55, 216, '碳', 'slate') +
        speciesKey(121, 216, '氧', 'clay') +
        txt(
          255,
          216,
          i === 2 ? '分子之间相互远离' : i === 1 ? 'C=O 键仍在' : '干冰升华',
          i ? brick : edge,
          14
        ) +
        txt(180, 246, i === 2 ? '主要克服 CO₂ 分子间的作用' : '局部示意，球的颜色只区分原子种类', pine, 14)
      )
    }
    workFigure(
      'C15-1_0',
      '干冰升华。考察相变时主要克服的作用。',
      sublimation,
      [
        [
          '认出粒子',
          tex`干冰由一个个 $\ce{CO2}$ 分子组成。升华后气体中仍是 $\ce{CO2}$，每个分子内的 $\ce{C=O}$ 共价键保留。`,
        ],
        ['看相变', '固态时分子规则排列，气态时分子之间的平均距离增大。发生这一变化主要克服分子间作用力。'],
      ],
      260
    )

    function saltDrift(i) {
      if (!i)
        return (
          txt(180, 24, '待检物质与导电条件') +
          rep(4, (j) => badge(54 + j * 84, 80, ['NaCl', 'Cu', 'SiO₂', '蔗糖'][j], '', 'slate', 75, 55)) +
          strip(
            19,
            128,
            322,
            [
              ['固态', '熔融态'],
              ['几乎不导电', '靠离子移动导电'],
            ],
            [132, 190],
            () => false,
            33
          ) +
          txt(180, 226, '两项条件须同时满足', edge)
        )
      if (i === 1)
        return (
          txt(180, 25, '先排除不符合条件的物质') +
          strip(
            15,
            46,
            330,
            [
              ['物质', '依据'],
              ['Cu', '固态已能靠电子导电'],
              ['SiO₂', '共价网络晶体'],
              ['蔗糖', '分子晶体，加热易分解'],
              ['NaCl', '再考察离子的运动'],
            ],
            [91, 239],
            (r) => r === 4,
            30
          ) +
          txt(180, 228, '要同时检查微粒种类和能否长距离移动', edge, 14)
        )
      return (
        rep(2, (j) => {
          const x = 90 + j * 180
          return (
            txt(x, 25, j ? '熔融 NaCl' : '固态 NaCl') +
            lightTable(x - 81, 41, 162, 139) +
            rep(6, (k) => {
              const plus = j ? [1, 2, 3].includes(k) : k % 2 === 0
              const u = x - 45 + (k % 3) * 45 + (j ? [0, -6, 3, 6, -1, 3][k] : 0)
              const v = 76 + Math.floor(k / 3) * 54 + (j ? [0, -4, 5, -3, 6, 1][k] : 0)
              return (
                crystalMark(u, v, plus ? '＋' : '−', plus ? 'ochre' : 'azure', 14) +
                (j
                  ? arrow(
                      u + (plus ? -14 : 14),
                      v + 21,
                      u + (plus ? 14 : -14),
                      v + 21,
                      plus ? brick : blue,
                      2.3,
                      8
                    )
                  : '')
              )
            }) +
            txt(x, 205, j ? '两种离子都能迁移' : '离子在格点附近', pine, 14)
          )
        }) + txt(180, 235, '＋ 表示 Na⁺，− 表示 Cl⁻，设电场向右', edge, 14)
      )
    }
    workFigure(
      'C15-1_1',
      '从氯化钠、铜、二氧化硅和蔗糖中，选出符合两种物态下导电特征的纯净物。',
      saltDrift,
      [
        [
          '排除三种',
          '固态铜中已有可移动的电子。二氧化硅是共价网络晶体，蔗糖是分子晶体，都不符合题中的典型熔融盐导电模型。',
        ],
        [
          '比较物态',
          tex`固态氯化钠中的离子在固定位置附近振动，难以长距离移动。熔融后 $\ce{Na+}$、$\ce{Cl-}$ 可在电场中向相反方向漂移，都能传导电流。`,
        ],
      ],
      250
    )

    workFigure(
      'C15-1_2',
      '氧化镁与氯化钠均为岩盐型晶体，氧化镁中相邻异号离子间距较小。',
      (i) => {
        return (
          rep(2, (j) => {
            const x = 89 + 182 * j,
              d = j ? 55 : 42
            return (
              txt(x, 23, j ? 'NaCl' : 'MgO') +
              group(
                rep(6, (k) => {
                  const plus = k % 2 === 0
                  const sym = i ? (j ? (plus ? 'Na⁺' : 'Cl⁻') : plus ? 'Mg²⁺' : 'O²⁻') : plus ? '＋' : '−'
                  const u = x + ((k % 3) - 1) * d,
                    v = 91 + (k < 3 ? -0.5 : 0.5) * d
                  return crystalMark(u, v, sym, plus ? 'ochre' : 'azure', i ? 18 : 15)
                }),
                'data-separation="' + d + '"'
              ) +
              dim(x - d, 155, x, 155, gray, 4) +
              txt(x - d / 2, 178, j ? '较远' : '较近', edge, 14) +
              txt(x, 208, i ? '电荷乘积绝对值 ' + (j ? '1' : '4') : '同型晶格', pine, 14)
            )
          }) +
          split(180, 12, 203) +
          txt(
            180,
            241,
            i === 2
              ? 'MgO 静电结合更强，晶格能绝对值更大'
              : i === 1
                ? '两种距离只画出大小关系'
                : '示意晶体中的一层，只比较间距大小',
            i === 2 ? brick : edge,
            14
          )
        )
      },
      [
        [
          '比较电荷',
          tex`$\ce{Mg^2+}$、$\ce{O^2-}$ 的电荷数乘积绝对值为 4，$\ce{Na+}$、$\ce{Cl-}$ 的是 1。两种晶体的结构类型相同，构成离子的电荷并不相同。`,
        ],
        [
          '结合间距',
          tex`$\ce{MgO}$ 中离子所带电荷数更多，间距又更小，两点都使静电结合更强。因此 $\ce{MgO}$ 的晶格能绝对值更大。`,
        ],
      ],
      256
    )

    function quartzView(i) {
      if (i === 2)
        return (
          txt(180, 26, '按两端分别统计同一批 Si—O 键') +
          strip(
            15,
            46,
            330,
            [
              ['从哪一端数', '每原子键数', '键数合计'],
              ['硅', '4', '4 n(Si)'],
              ['氧', '2', '2 n(O)'],
            ],
            [117, 110, 103],
            (r, c) => r && c === 2,
            31
          ) +
          txt(180, 174, '4 n(Si) ＝ 2 n(O)', pine, 17) +
          txt(180, 209, 'n(Si) ∶ n(O) ＝ 1 ∶ 2，即 SiO₂', brick)
        )
      if (i === 3)
        return (
          txt(90, 25, '石英') +
          txt(270, 25, '干冰') +
          molecularModel(90, 115, 69, 'Si', ['O', 'O', 'O', 'O']) +
          molecule(273, 76, 21) +
          molecule(238, 141, -32) +
          molecule(310, 146, 66) +
          split(180, 15, 184) +
          txt(90, 194, '熔化涉及共价网络', edge, 14) +
          txt(270, 194, '升华克服分子间作用', edge, 14) +
          txt(180, 229, '使干冰升华容易得多', pine)
        )
      const atoms = [
        [215, 118, 'Si'],
        [269, 100, 'O'],
        [323, 118, 'Si'],
      ]
      return (
        txt(90, 25, '每个 Si 的周围') +
        txt(270, 25, '每个 O 的周围') +
        molecularModel(90, 117, 68, 'Si', ['O', 'O', 'O', 'O']) +
        linked(atoms, [
          [0, 1],
          [1, 2],
        ]) +
        split(180, 15, 187) +
        txt(90, 195, i ? '数到 4 个键端' : '连 4 个 O', pine) +
        txt(270, 195, i ? '数到 2 个键端' : '桥连 2 个 Si', pine) +
        txt(
          180,
          229,
          i ? '每根键都有一个 Si 端和一个 O 端' : '两图各取一个中心原子，只画其直接邻居',
          edge,
          14
        )
      )
    }
    workFigure(
      'C15-1_3',
      '石英中每个硅连接四个氧，每个氧桥连两个硅。求最简式，并与干冰比较相变。',
      quartzView,
      [
        [
          '数两端',
          '石英中每一根硅氧键都有一个硅端、一个氧端。任选同一大块晶体，忽略表面，从硅和氧两侧数应得到同一批键。',
        ],
        [
          '约原子比',
          tex`$4n(\ce{Si})=2n(\ce{O})$，可得 $n(\ce{Si}):n(\ce{O})=1:2$。$\ce{SiO2}$ 在这里表示原子最简比，石英中没有独立的二氧化硅分子。`,
        ],
        [
          '看相变',
          '石英熔化要破坏部分连续共价网络，干冰升华主要克服分子间作用，因而容易得多。图中只截取石英的局部结构。',
        ],
      ],
      245
    )

    // Build the honeycomb from regular hexagons, then remove duplicate
    // shared edges. The circled central vertex must have three neighbours.
    function carbonLayer(x, y, moving) {
      const radius = 22,
        dx = Math.sqrt(3) * radius
      const centers = [
        [-1, 0],
        [0, 0],
        [1, 0],
        [-0.5, -1],
        [0.5, -1],
      ]
      const vertices = [],
        edges = []
      function assign([x, y]) {
        const i = vertices.findIndex(([u, v]) => Math.hypot(x - u, y - v) < 0.01)
        return i < 0 ? vertices.push([x, y]) - 1 : i
      }
      for (const [col, row] of centers) {
        const hex = inkBonds.polygon(x + dx * col, y + 1.5 * radius * row, radius).map(assign)
        hex.forEach((i, k) => {
          const j = hex[(k + 1) % 6]
          if (!edges.some(([a, b]) => a === j && b === i)) edges.push([i, j])
        })
      }
      const center = assign([x, y - radius])
      const neighbours = edges.filter((pair) => pair.includes(center))
      const glow = moving
        ? rep(3, (j) => {
            const u = x - 36 + j * 36
            return arrow(u - 12, y - 73, u + 11, y - 73, blue, 2.2, 8)
          })
        : ''
      return group(
        glow +
          edges
            .map((pair) =>
              l(
                ...vertices[pair[0]],
                ...vertices[pair[1]],
                pair.includes(center) ? brick : edge,
                pair.includes(center) ? 3.8 : 2.3
              )
            )
            .join('') +
          vertices.map((a) => ball(...a, 5.9, 'slate')).join('') +
          o(...vertices[center], 8.7, 'none', brick, 1.7),
        'data-neighbours="' + neighbours.length + '"'
      )
    }
    workFigure(
      'C15-1_4',
      '同为碳单质，石墨沿层面导电性好，金刚石几乎不导电。说明结构原因。',
      (i) => {
        if (!i)
          return (
            txt(180, 25, '同一种元素　两种晶体') +
            badge(180, 76, 'C', '碳单质', 'slate', 95, 65) +
            strip(
              14,
              130,
              332,
              [
                ['样品', '测量条件', '导电性'],
                ['石墨', '沿层面', '好'],
                ['金刚石', '通常条件', '极弱'],
              ],
              [105, 124, 103],
              () => false,
              31
            ) +
            txt(180, 250, '结构如何影响电子的移动？', edge, 14)
          )
        return (
          txt(91, 22, '金刚石') +
          txt(270, 22, '石墨 · 单层') +
          molecularModel(90, 125, 68, 'C', ['C', 'C', 'C', 'C']) +
          carbonLayer(270, 129, i === 2) +
          split(180, 21, 203) +
          txt(90, 196, i === 1 ? '每个 C 有 4 个近邻' : '电子主要参与定域键', pine, 14) +
          txt(270, 196, i === 1 ? '圈内 C 有 3 个近邻' : '有可移动的离域电子', pine, 14) +
          txt(180, 237, i === 1 ? '只画晶体局部，外围还继续相连' : '蓝箭头示意离域电子沿层面移动', edge, 14)
        )
      },
      [
        [
          '比较连接',
          tex`金刚石中每个碳以四个 $\sigma$ 键构成三维网络。石墨层内每个碳只与三个相邻碳形成 $\sigma$ 键。`,
        ],
        [
          '找载流粒子',
          tex`石墨中余下的 $p$ 电子参与层内离域，可沿层面移动。金刚石通常缺少可移动电子。石墨层间易滑动和石墨能导电需要分别解释。`,
        ],
      ],
      266
    )
  }

  {
    // For unspecified interior coordinates only a statistical occupancy
    // bar is shown. A filled segment does not locate a particular atom.
    function occupiedBar(x, y, width, share, n = 8) {
      const step = (width - 12) / n
      return group(
        panel(x, y, width, 28, 'slate', 4) +
          crisp(
            chip(x + 5, y + 5, width - 10, 18, ink) +
              rep(n, (j) => {
                const start = x + 6 + j * step
                const filled = j < n * share
                return (
                  r(start, y + 7, step - 1.5, 14, filled ? sun : '#496974') +
                  r(start, y + 8, step - 2.5, 2, filled ? '#fff5cb' : '#79959a')
                )
              })
          ),
        'data-occupancy="' + share + '"'
      )
    }
    function doseIcon(cx, cy, part) {
      const count = part === 8 ? 1 : 3
      return rep(count, (k) => {
        const x = cx + 40 * (k - (count - 1) / 2)
        return (
          o(x, cy, 16, fog, teal, 1.8) +
          rep(part, (j) => l(x, cy, ...xy(x, cy, 16, -90 + (360 * j) / part), teal, 1.3))
        )
      })
    }
    workFigure(
      'C15-2_0',
      '立方晶胞的八个顶点和六个面心均由同种原子占满。求每胞平均原子数。',
      (i) => {
        return (
          unitCell(94, 100, 105, fcc, { filter: i === 1 ? 0 : false }) +
          (i === 0
            ? speciesKey(199, 49, '同一种原子', 'azure') +
              txt(264, 89, '8 个顶点', edge) +
              txt(264, 122, '6 个面心', edge) +
              txt(264, 157, '均被占满', pine)
            : doseIcon(265, 50, 8) +
              txt(265, 91, '8 × 1/8 ＝ 1', pine) +
              (i === 2
                ? doseIcon(265, 128, 2) + txt(265, 172, '6 × 1/2 ＝ 3', pine)
                : txt(265, 151, '面心另计', edge))) +
          txt(
            180,
            209,
            ['每个晶胞平均含几个原子？', '每个顶点与另外七个晶胞共用', '顶点和面心合计 1 ＋ 3 ＝ 4 个'][i],
            i === 2 ? brick : edge
          ) +
          txt(180, 238, i ? '圆盘分格用来表示分摊的份额' : '小球只标球心位置，未按原子半径绘制', edge, 14)
        )
      },
      [
        [
          '合计顶点',
          tex`每个顶点只给本胞 $\dfrac18$ 个原子。八个顶点合计一个。右侧用八个小扇区拼成一个圆表示这一步。`,
        ],
        [
          '添上面心',
          tex`每个面心由两个晶胞共用，六个面心共贡献 $6\times\dfrac12=3$ 个原子。每胞平均有 $1+3=4$ 个。`,
        ],
      ],
      253
    )

    workFigure(
      'C15-2_1',
      'A 占据全部顶点，B 在体心，O 占据六个面心。求晶体的最简式。',
      (i) => {
        if (i === 2)
          return (
            txt(180, 24, '按元素分栏核对') +
            strip(
              12,
              43,
              336,
              [
                ['元素', '位置', '计算', '每胞个数'],
                ['A', '顶点', '8 × 1/8', '1'],
                ['B', '体心', '1 × 1', '1'],
                ['O', '面心', '6 × 1/2', '3'],
              ],
              [67, 74, 95, 100],
              (row, col) => row && col === 3,
              31
            ) +
            txt(180, 199, 'A ∶ B ∶ O ＝ 1 ∶ 1 ∶ 3', pine, 16) +
            txt(180, 228, '最简式　ABO₃', brick, 17)
          )
        return (
          unitCell(96, 110, 111, ['jade', null, 'clay', 'iris']) +
          speciesKey(200, 50, i ? 'A　8 × 1/8' : 'A　8 个顶点', 'jade') +
          speciesKey(200, 95, i ? 'B　1 × 1' : 'B　1 个体心', 'iris') +
          speciesKey(200, 140, i ? 'O　6 × 1/2' : 'O　6 个面心', 'clay') +
          txt(180, 220, i ? '每一类位置的共享数不同' : '三种粒子均占满指定的位置', edge)
        )
      },
      [
        [
          '分清位置',
          '一个顶点由八个晶胞共有，一个面心由两个晶胞共有。体心完全在晶胞内部。先给 A、B、O 分别写出计算式。',
        ],
        ['按比写式', tex`A、B、O 每胞个数分别为 1、1、3，已是最简整数比，所以写作 $\ce{ABO3}$。`],
      ],
      243
    )

    function xyzCells(i) {
      if (i === 1)
        return (
          rep(2, (j) => {
            const x = 90 + 180 * j
            return (
              txt(x, 23, j ? 'Y　棱心和体心' : 'X　顶点和面心', ink, 15) +
              unitCell(x, 115, 99, j ? [null, 'ochre', null, 'ochre'] : fcc) +
              txt(x, 214, j ? '12 ÷ 4 ＋ 1 ＝ 4' : '8 ÷ 8 ＋ 6 ÷ 2 ＝ 4', pine, 14)
            )
          }) +
          split(180, 11, 215) +
          txt(180, 249, '两幅投影表示同一个晶胞', edge, 14)
        )
      if (i === 2)
        return (
          txt(180, 23, 'Z　8 个内部位点，平均占有率 25%') +
          rep(8, (k) => {
            const cx = 65 + (k % 4) * 77,
              cy = k < 4 ? 74 : 143
            return (
              o(cx, cy, 23, lilac, plum, 1.8) +
              f('M' + cx + ' ' + cy + 'v-23a23 23 0 0 1 23 23Z', plum) +
              l(cx - 23, cy, cx + 23, cy, plum, 1.2) +
              l(cx, cy - 23, cx, cy + 23, plum, 1.2)
            )
          }) +
          txt(180, 204, '8 × 25% ＝ 2', brick, 17) +
          txt(180, 241, '阴影只表示平均份额，不表示实际空间位置', edge, 14)
        )
      if (i === 3)
        return (
          txt(180, 24, '由晶胞实际平均数约成最简比') +
          strip(
            14,
            45,
            332,
            [
              ['粒子', 'X', 'Y', 'Z'],
              ['每胞个数', '4', '4', '2'],
              ['同除以 2', '2', '2', '1'],
            ],
            [119, 71, 71, 71],
            (row, col) => row === 2 && col,
            34
          ) +
          txt(180, 191, 'X ∶ Y ∶ Z ＝ 2 ∶ 2 ∶ 1', brick, 17) +
          txt(180, 231, '若算质量，仍应使用 4、4、2', edge)
        )
      return (
        unitCell(96, 109, 112, rockSalt) +
        speciesKey(200, 55, 'X　顶点、面心', 'azure') +
        speciesKey(200, 98, 'Y　棱心、体心', 'ochre') +
        txt(268, 139, 'X、Y 均占满', edge) +
        txt(180, 216, '另有 8 个 Z 位点，全在内部，未标位置', pine, 14) +
        txt(180, 244, 'Z 的平均占有率为 25%', edge)
      )
    }
    workFigure(
      'C15-2_2',
      'X 置于顶点、面心，Y 置于棱心、体心。内部另有八个占有率为 25% 的 Z 位点。',
      xyzCells,
      [
        [
          '分看两组',
          tex`八个顶点合一份，六个面心合三份，共四个 X。十二个棱心合三份，再加一个体心，共四个 Y。`,
        ],
        [
          '计入占有率',
          tex`八个 Z 位点都在晶胞内部，边界分摊系数都是 1。每个位点贡献的平均数为 $1\times25\%=0.25$，合计两个 Z。`,
        ],
        ['约成最简比', tex`先得到 $4:4:2$，再把三项同时除以 2，得到 $2:2:1$。`],
      ],
      264
    )

    function mixedM(i) {
      if (i < 2)
        return (
          unitCell(94, 100, 103, fcc) +
          speciesKey(194, 32, 'O²⁻　顶点、面心', 'azure') +
          txt(264, 71, i ? '8 ÷ 8 ＋ 6 ÷ 2 ＝ 4' : '均占满', pine, 14) +
          txt(264, 114, '8 个内部 M 位', edge) +
          occupiedBar(196, 129, 138, 3 / 8) +
          txt(265, 181, i ? '8 × 3/8 ＝ 3' : '占有率 3/8', pine, 15) +
          txt(180, 217, i ? '平均每胞有 3 个 M 和 4 个 O' : 'M 只有 ＋2 和 ＋3 两种价态', ink) +
          txt(180, 245, '亮格仅表示占比，内部位点位置未给出', edge, 14)
        )
      return (
        txt(180, 23, 'M₃O₄　按一个晶胞的平均组成计') +
        rep(4, (j) => crystalMark(75 + j * 70, 69, 'O²⁻', 'azure', 19)) +
        txt(180, 107, '合计 8 个单位负电荷', blue) +
        rep(3, (j) =>
          crystalMark(105 + j * 75, 154, i === 3 && j ? 'M³⁺' : 'M²⁺', i === 3 && j ? 'clay' : 'jade', 19)
        ) +
        txt(180, 199, i === 2 ? '若都是 M²⁺，正电荷还少 2 份' : '正电荷数为 2 ＋ 3 ＋ 3 ＝ 8', pine, 15) +
        txt(180, 240, i === 2 ? '每升高一价可补一份正电荷' : 'M²⁺ ∶ M³⁺ ＝ 1 ∶ 2', brick, 16)
      )
    }
    workFigure(
      'C15-2_3',
      '氧离子占满顶点和面心，八个内部金属位的平均占有率是 3/8。金属仅有两种价态。',
      mixedM,
      [
        [
          '先计数',
          tex`氧离子每胞四个，金属位没有边界共享，八个位置乘平均占有率得三个金属离子。最简式是 $\ce{M3O4}$。`,
        ],
        [
          '先按低价计',
          tex`四个 $\ce{O^2-}$ 共带八份负电荷。三个金属离子若全是 $\ce{M^2+}$，只能提供六份正电荷。`,
        ],
        [
          '补足电荷',
          tex`把两个二价金属离子改为三价，正电荷就能补足。$\ce{M^2+}$ 与 $\ce{M^3+}$ 的个数比为 $1:2$。`,
        ],
      ],
      260
    )

    workFigure(
      'C15-2_4',
      'A 占满顶点，B 占四个面心。内部另有八个等价 C 位点。最简式为 AB₂C₃。',
      (i) => {
        if (i === 2)
          return (
            txt(180, 24, '一个晶胞对应一份 AB₂C₃') +
            strip(
              15,
              43,
              330,
              [
                ['元素', 'A', 'B', 'C'],
                ['每胞个数', '1', '2', '3'],
              ],
              [120, 70, 70, 70],
              (r, c) => r && c === 3,
              32
            ) +
            txt(180, 141, '8 个等价内部位点，平均占据 3 个', pine) +
            occupiedBar(52, 157, 256, 3 / 8) +
            txt(180, 221, '占有率 ＝ 3 ÷ 8 ＝ 37.5%', brick, 17)
          )
        return (
          unitCell(95, 104, 107, (kind, pos) =>
            kind === 0 ? 'azure' : kind === 2 && pos[1] === 0.5 ? 'clay' : null
          ) +
          speciesKey(201, 43, i ? 'A　8 ÷ 8 ＝ 1' : 'A　8 个顶点', 'azure') +
          speciesKey(201, 91, i ? 'B　4 ÷ 2 ＝ 2' : 'B　4 个面心', 'clay') +
          txt(267, 138, '最简式 AB₂C₃', pine) +
          txt(180, 207, i ? 'A 的个数已是 1，最简式无需放大' : 'B 的四个面心位置仅作示例', edge, 14) +
          txt(180, 234, '另有 8 个 C 位点，全在胞内，未画出', edge, 14)
        )
      },
      [
        [
          '定单元数',
          tex`A 的八个顶点合计一个。只计 B 实际占据的四个面心，均摊后为两个。与 $\ce{AB2C3}$ 对照，每个晶胞含一个最简式单元。`,
        ],
        ['反求占有率', '平均每胞需三个 C。它们分布在八个等价的内部位点上，平均占有率为 3 ÷ 8 ＝ 37.5%。'],
      ],
      248
    )
  }

  {
    workFigure(
      'C15-3_0',
      '立方晶胞的棱长为 400 pm。求体积，以立方厘米表示。',
      (i) => {
        return (
          unitCell(94, 96, 103, [], { axis: i ? '4.0 × 10⁻⁸ cm' : '400 pm' }) +
          txt(267, 37, '三个方向等长', edge) +
          rep(3, (j) => {
            const y = 75 + j * 35
            return (
              crisp(chip(198, y - 16, 140, 24, '#e1f1ec')) +
              txt(268, y, i ? '4.0 × 10⁻⁸ cm' : '400 pm', i ? pine : ink)
            )
          }) +
          txt(267, 186, i === 2 ? '相乘得到体积' : 'V ＝ ？ cm³', edge, 14) +
          txt(
            180,
            232,
            ['只给定几何尺寸，省略晶胞内粒子', '1 pm ＝ 10⁻¹⁰ cm', 'V ＝ 64 × 10⁻²⁴ ＝ 6.4 × 10⁻²³ cm³'][i],
            i === 2 ? brick : edge,
            15
          )
        )
      },
      [
        [
          '换算边长',
          tex`$1\ \mathrm{pm}=10^{-12}\ \mathrm m=10^{-10}\ \mathrm{cm}$，所以 $400\ \mathrm{pm}=4.0\times10^{-8}\ \mathrm{cm}$。`,
        ],
        [
          '三次方',
          tex`$V=a^3=(4.0\times10^{-8})^3\ \mathrm{cm^3}=6.4\times10^{-23}\ \mathrm{cm^3}$。三个长度因子都包含 $10^{-8}$。`,
        ],
      ],
      247
    )

    function massChip(x, y, n) {
      return group(
        panel(x - 85, y - 24, 170, 48, 'slate', 4) +
          crisp(chip(x - 79, y - 18, 158, 36, '#153644')) +
          rep(4, (k) =>
            k < n ? ball(x - 56 + k * 37, y, 13, 'jade') : o(x - 56 + k * 37, y, 11, 'none', '#58737c', 1.7)
          ),
        'data-units="' + n + '"'
      )
    }
    workFigure(
      'C15-3_1',
      '某单质每个晶胞含四个原子。摩尔质量为 60 g/mol，按每摩尔 6.0 × 10²³ 个原子计算。',
      (i) => {
        return (
          txt(180, 25, '1 mol 原子的质量是 60 g') +
          massChip(102, 80, i === 1 ? 1 : 4) +
          txt(273, 86, i === 1 ? '一个原子' : '每胞四个原子') +
          txt(180, 129, '只记个数，未给出原子在晶胞中的位置', edge, 14) +
          txt(180, 167, i ? '每个原子　60 ÷ (6.0 × 10²³) g' : '1 mol 含 6.0 × 10²³ 个原子', edge) +
          txt(
            180,
            207,
            i === 0
              ? '一个晶胞的质量为 ？ × 10⁻²² g'
              : i === 1
                ? '每个原子质量为 1.0 × 10⁻²² g'
                : '每胞质量为 4.0 × 10⁻²² g',
            i === 2 ? brick : pine,
            16
          )
        )
      },
      [
        [
          '先算一个',
          tex`分摊一摩尔原子的质量，单个原子的质量为 $\dfrac{60}{6.0\times10^{23}}\ \mathrm g=1.0\times10^{-22}\ \mathrm g$。`,
        ],
        ['按每胞计', tex`每胞包含四个原子，质量为 $4.0\times10^{-22}\ \mathrm g$，题中只需填系数 4。`],
      ],
      224
    )

    workFigure(
      'C15-3_2',
      '某立方晶胞边长 0.50 nm，含四个化学式单元。摩尔质量为 75 g/mol。',
      (i) => {
        const V = i > 1
        return (
          unitCell(90, 90, 99, [], { axis: V ? '5.0 × 10⁻⁸ cm' : '0.50 nm' }) +
          txt(267, 37, '每胞 4 个单元') +
          txt(267, 69, 'M ＝ 75 g/mol') +
          txt(267, 107, i ? 'm ＝ 5 × 10⁻²² g' : 'm ＝ ？ g', i ? pine : edge, 14) +
          l(190, 125, 343, 125, gray, 1.4) +
          txt(267, 154, V ? 'V ＝ 1.25 × 10⁻²² cm³' : 'V ＝ ？ cm³', V ? pine : edge, 14) +
          txt(
            180,
            216,
            i === 3 ? 'ρ ＝ 5 ÷ 1.25 ＝ 4 g/cm³' : '每摩尔含 6.0 × 10²³ 个化学式单元',
            i === 3 ? brick : pine,
            15
          ) +
          txt(180, 244, '图中只画晶胞边界，未给出具体占位', edge, 14)
        )
      },
      [
        [
          '算质量',
          tex`$m=\dfrac{4\times75}{6.0\times10^{23}}\ \mathrm g=5.0\times10^{-22}\ \mathrm g$。4 是每个晶胞里的化学式单元数。`,
        ],
        [
          '算体积',
          tex`$0.50\ \mathrm{nm}=5.0\times10^{-8}\ \mathrm{cm}$。将系数与十次幂一起立方，得 $V=1.25\times10^{-22}\ \mathrm{cm^3}$。`,
        ],
        [
          '取比值',
          tex`质量与体积都对应同一个晶胞，$\rho=\dfrac{m}{V}=\dfrac{5.0}{1.25}\ \mathrm{g/cm^3}=4.0\ \mathrm{g/cm^3}$。`,
        ],
      ],
      259
    )

    // A count board for equivalent sites, independent of actual positions.
    // A cross is vacant; every visible coloured ball is one metal ion.
    function vacancyCount(x, y, n, oxidised, missing) {
      const dx = 31
      return rep(n, (k) => {
        const u = x + dx * (k % 10),
          v = y + 41 * Math.floor(k / 10)
        const open = k >= n - missing,
          high = k < oxidised
        return group(
          open ? vacancy(u, v, 12) : crystalMark(u, v, high ? '3+' : '2+', high ? 'clay' : 'jade', 13),
          'data-metal-valence="' + (open ? 0 : high ? 3 : 2) + '"'
        )
      })
    }
    function loss(i) {
      if (i < 2)
        return (
          txt(180, 24, i ? 'MO　以 1 mol 氧原子为基准' : 'MO　理想晶体和样品的比较') +
          strip(
            14,
            47,
            332,
            [
              ['晶体', '相对密度', '质量 / g'],
              ['理想', '100%', i ? '64 ＋ 16 ＝ 80' : '？'],
              ['实测', '96%', i ? '80 × 0.96 ＝ 76.8' : '？'],
            ],
            [77, 92, 163],
            (row, col) => i && row === 2 && col === 2,
            33
          ) +
          txt(180, 183, '只有金属位出现空缺，晶胞体积不变', edge, 14) +
          txt(
            180,
            221,
            i ? '少了 3.2 g 的 M，对应 0.05 mol 空位' : 'M、O 的摩尔质量分别为 64、16 g/mol',
            i ? brick : pine,
            14
          )
        )
      return (
        txt(180, 24, '按 20 个氧离子与 20 个金属位统计') +
        txt(180, 57, '20 个 O²⁻　合计 40 个单位负电荷', blue) +
        vacancyCount(40, 97, 20, i === 3 ? 2 : 0, 1) +
        txt(
          180,
          180,
          i === 2 ? '1 个空位，19 个 M 若都为 ＋2 价，还差 2 份' : '1 个空位，17 个 M²⁺、2 个 M³⁺',
          pine,
          14
        ) +
        txt(180, 212, i === 2 ? '空位率 ＝ 1 ÷ 20 ＝ 5%' : 'M³⁺ 占比 ＝ 2 ÷ 19 ≈ 10.53%', brick, 16) +
        txt(180, 243, '叉号为空位，圆球只表示计数，不表示位置', edge, 14)
      )
    }
    workFigure(
      'C15-3_3',
      '理想 MO 中金属只有二价。实际晶体缺少部分金属，密度为理想值的 96%，体积不变。',
      loss,
      [
        [
          '求质量差',
          tex`按 $1\ \mathrm{mol}$ 氧计算，质量从 80 g 降到 76.8 g。损失的是金属，$3.2/64=0.05$，所以缺少 $0.05\ \mathrm{mol}$ 的 M。`,
        ],
        [
          '换成整数组',
          tex`相对于原来的 $1\ \mathrm{mol}$ 金属位，空位率是 $5\%$。等效地，每 20 个金属位有一个空位。若其余全为二价，总正电荷只有 38 份。`,
        ],
        [
          '恢复电中性',
          tex`两个二价金属离子升为三价，补足两份正电荷。三价离子所占比例按实际存在的 19 个金属离子计算，$\dfrac{2}{19}\approx10.53\%$。`,
        ],
      ],
      258
    )

    workFigure(
      'C15-3_4',
      '同一金属，甲为体心立方，乙为面心立方。两种晶型的晶胞边长比为 4∶5。',
      (i) => {
        if (i < 2)
          return (
            rep(2, (j) => {
              const x = 90 + 180 * j
              return (
                txt(x, 25, j ? '乙　面心立方' : '甲　体心立方') +
                unitCell(x, 111, j ? 100 : 80, j ? fcc : bcc, { axis: j ? '5 份' : '4 份' }) +
                txt(x, 244, j ? '每胞 4 个原子' : '每胞 2 个原子', edge)
              )
            }) +
            split(180, 16, 230) +
            txt(
              180,
              278,
              i ? '原子相同，每胞质量比 乙 ∶ 甲 ＝ 2 ∶ 1' : '两幅投影的边长按同一比例绘制',
              pine,
              14
            )
          )
        return (
          txt(180, 28, '统一按乙与甲之比记录') +
          strip(
            14,
            46,
            332,
            [
              ['量', '乙', '甲', '乙 ∶ 甲'],
              ['质量', '4 份', '2 份', '2 ∶ 1'],
              ['边长', '5 份', '4 份', '5 ∶ 4'],
              ['体积', '5³ 份', '4³ 份', '125 ∶ 64'],
            ],
            [76, 73, 73, 110],
            (r, c) => r === 3 && c === 3,
            32
          ) +
          txt(180, 208, '密度比 ＝ 质量比 ÷ 体积比', pine) +
          txt(180, 248, '2 × 64 ÷ 125 ＝ 1.024', brick, 17)
        )
      },
      [
        [
          '先比质量',
          '金属原子相同，单个原子的质量相同。乙每胞四个原子，甲每胞两个原子，因此乙的晶胞质量是甲的两倍。',
        ],
        [
          '体积取倒数',
          tex`按乙与甲之比，体积比为 $5^3/4^3$。密度比为 $\dfrac{4}{2}\times\dfrac{4^3}{5^3}=\dfrac{128}{125}=1.024$。`,
        ],
      ],
      293
    )
  }

  {
    // The 3-D projections mark only the centres. The planar cuts below
    // are drawn to scale, including tangency between unequal spheres.
    const centerDot = (x, y) => o(x, y, 3.3, ink, ivory, 1.5)
    const hardBall = (x, y, radius, color) =>
      group(
        ball(x, y, radius, color) + o(x, y, radius, 'none', ink, 1.35),
        `data-radius="${radius}" data-center="${x} ${y}"`
      )
    const ring = (x, y, color = brick, radius = 13) => o(x, y, radius, 'none', color, 2)
    workFigure(
      'C15-4_0',
      '体心立方金属。圈出的是体心原子。求它的最近邻原子数。',
      (i) => {
        const map = unitCell(103, 103, 117, bcc, {
          over: () => ring(103, 103),
          under: ({ at }) =>
            i
              ? inkCrystal.corners
                  .map((point) =>
                    group(
                      l(103, 103, ...at(point), point[2] ? teal : brick, 2.1, point[2] ? '4 2' : 'none'),
                      'data-neighbour="' + point.join(' ') + '"'
                    )
                  )
                  .join('')
              : '',
        })
        return (
          map +
          txt(270, 43, '体心立方', ink, 17) +
          txt(270, 83, '边长 a', edge) +
          txt(270, 122, i ? '体心到顶点' : '以体心为中心', pine) +
          txt(270, 156, i ? '√3 a ÷ 2' : '最近邻有几个？', i ? brick : edge, 16) +
          (i === 2
            ? rep(2, (j) => {
                const y = 204 + j * 32,
                  len = j ? 154 : (154 * Math.sqrt(3)) / 2
                return (
                  txt(77, y + 5, j ? '最近的另一体心' : '所在胞的顶点', edge, 14) +
                  dim(146, y, 146 + len, y, j ? gray : brick) +
                  txt(326, y + 5, j ? 'a' : '≈0.87a', j ? gray : brick, 14)
                )
              }) + txt(180, 274, '八个顶点一样近，最近邻数为 8', brick, 16)
            : txt(
                180,
                218,
                i ? '四条体对角线交于体心，各分成两段' : '圆球只标球心，图中没有画相邻晶胞',
                edge,
                14
              ) + txt(180, 255, i ? '体对角线长 √3 a，取它的一半' : '圈内外原子属于同一种金属', pine))
        )
      },
      [
        [
          '量球心距',
          tex`从体心到顶点的线段是体对角线的一半。三个方向的长度分别为 $a/2$，由勾股定理得 $\sqrt{3}a/2$。`,
        ],
        [
          '比较距离',
          tex`到八个顶点的距离都约为 $0.87a$，到相邻晶胞体心至少为 $a$。更远的顶点至少有一个坐标差大于 $a$，故恰好八个最近邻。`,
        ],
      ],
      290
    )

    workFigure(
      'C15-4_1',
      '面心立方金属。正方形表示晶胞的一个面，球沿面对角线相切。',
      (i) => {
        const a = 104,
          x = 103,
          y = 110,
          h = a / 2,
          radius = (Math.SQRT2 * a) / 4
        const points = [
          [x - h, y + h],
          [x, y],
          [x + h, y - h],
          [x - h, y - h],
          [x + h, y + h],
        ]
        return (
          points.map(([u, v], j) => hardBall(u, v, radius, j === 1 ? 'jade' : 'azure')).join('') +
          p(`M${x - h} ${y + h}v-${a}h${a}v${a}Z`, ink, 1.7) +
          l(x - h, y + h, x + h, y - h, ivory, 5.2) +
          l(x - h, y + h, x + h, y - h, brick, 2.5) +
          points.map((pt) => centerDot(...pt)).join('') +
          (i ? rep(2, (j) => ring(x - h / 2 + h * j, y + h / 2 - h * j, ink, 4.8)) : '') +
          dim(x - h, 213, x + h, 213) +
          txt(x, 234, 'a') +
          txt(274, 40, '正视一个面', edge) +
          txt(274, 82, i ? '面对角线' : '等径球', pine) +
          txt(274, 118, i ? '√2 a' : '沿对角线相切', pine, 16) +
          txt(274, 158, i ? 'r ＋ 2r ＋ r' : '半径为 r', i ? brick : edge) +
          txt(274, 199, i === 2 ? '4r ＝ √2 a' : '求 r 与 a 的关系', edge, 14) +
          txt(
            180,
            270,
            ['双色仅为区分面心球和顶点球', '圆点是球心，空心圈标出相切点', 'r ＝ √2 a ÷ 4'][i],
            i === 2 ? brick : pine,
            i === 2 ? 17 : 14
          )
        )
      },
      [
        [
          '沿着直线数',
          tex`正方形的面对角线长 $\sqrt{2}a$。从一个顶点的球心到另一个顶点的球心，两端各走一个半径，中间穿过一个直径。`,
        ],
        [
          '解出半径',
          tex`两端的两个半径与中间的直径合计 $4r$。所以 $4r=\sqrt{2}a$，即 $r=\dfrac{\sqrt{2}a}{4}$。`,
        ],
      ],
      286
    )

    function salt(i) {
      if (i === 2) {
        const x = 112,
          y = 111
        const rays = [
          [79, 0],
          [0, -79],
          [47, -36],
          [-79, 0],
          [0, 79],
          [-47, 36],
        ]
        return (
          rays
            .map(([dx, dy], j) =>
              group(
                l(x, y, x + dx, y + dy, j < 3 ? teal : brick, 2.5, j < 3 ? 'none' : '5 3') +
                  ball(x + dx, y + dy, 12, 'ochre'),
                'data-step="' + (j < 3 ? 1 : -1) + '"'
              )
            )
            .join('') +
          ball(x, y, 13, 'azure') +
          speciesKey(218, 44, '顶点 Cl⁻', 'azure') +
          speciesKey(218, 84, '棱心 Na⁺', 'ochre') +
          l(209, 121, 234, 121, teal, 2.5) +
          txt(291, 126, '本胞中 3 个', edge, 14) +
          l(209, 159, 234, 159, brick, 2.5, '5 3') +
          txt(291, 164, '另补 3 个', edge, 14) +
          txt(180, 227, '向相反方向延长三条棱，合计 6 个 Na⁺', pine, 15) +
          txt(180, 262, '球心距 ＝ 564 ÷ 2 ＝ 282 pm', brick, 16)
        )
      }
      return (
        unitCell(103, 103, 117, rockSalt, {
          scale: 0.07,
          axis: '564 pm',
          under: ({ at }) =>
            i
              ? rep(3, (k) =>
                  l(...at([0, 0, 0]), ...at([0, 1, 2].map((j) => (j === k ? 0.5 : 0))), teal, 4.6)
                )
              : '',
          over: ({ at }) => ring(...at([0, 0, 0])),
        }) +
        speciesKey(211, 46, 'Cl⁻', 'azure') +
        txt(270, 75, '顶点和面心', edge) +
        speciesKey(211, 118, 'Na⁺', 'ochre') +
        txt(270, 147, '棱心和体心', edge) +
        txt(180, 239, i ? '沿三条棱走到中点，各见到 1 个 Na⁺' : '以圈出的顶点 Cl⁻ 为观察中心', pine) +
        txt(180, 267, i ? '每段都长半个棱长，邻胞中还有吗？' : '球只标离子中心，未按离子半径绘制', edge, 14)
      )
    }
    workFigure(
      'C15-4_2',
      '岩盐型氯化钠晶胞边长 564 pm。标出顶点氯离子的最近邻钠离子并求距离。',
      salt,
      [
        [
          '看本晶胞',
          tex`从圈出的顶点出发，沿三条棱分别走半个棱长，可到三个 $\ce{Na+}$。顶点到体心的距离大于半个棱长。`,
        ],
        [
          '跨越边界',
          tex`将三条棱反向延长，各得到一个同样近的 $\ce{Na+}$。最近邻是六个钠离子，距离都为 $a/2=282\ \mathrm{pm}$。`,
        ],
      ],
      283
    )

    // Contact diameters on the body diagonal. The rods join centres, so
    // for equal radii the measured row is precisely 4r, not 6r.
    function contactRow(y, outer, inside, unequal = false) {
      const d = outer + inside,
        x = [180 - d, 180, 180 + d]
      return (
        x
          .map((u, j) => hardBall(u, y, j === 1 ? inside : outer, j === 1 && unequal ? 'ochre' : 'azure'))
          .join('') +
        l(x[0], y, x[2], y, ivory, 5) +
        l(x[0], y, x[2], y, brick, 2.2) +
        x.map((u) => centerDot(u, y)).join('') +
        rep(2, (j) => ring(180 + (2 * j - 1) * inside, y, ink, 4.5)) +
        rep(2, (j) => {
          const side = 2 * j - 1
          return (
            dim(180 + side * inside, y + outer + 11, x[2 * j], y + outer + 11) +
            txt(180 + side * (inside + 0.5 * outer), y + outer + 32, unequal ? 'r(A)' : 'r', edge)
          )
        }) +
        dim(180 - inside, y + outer + 11, 180 + inside, y + outer + 11) +
        txt(180, y + outer + 32, unequal ? '2r(B)' : '2r', edge)
      )
    }
    workFigure(
      'C15-4_3',
      '体心立方金属的等径硬球模型。边长为 a，求半径与空间利用率。',
      (i) => {
        if (!i)
          return (
            unitCell(102, 107, 116, bcc, { axis: 'a' }) +
            txt(270, 37, '体心立方', ink, 16) +
            txt(270, 85, '等径硬球', edge) +
            txt(270, 129, '原子半径 r', edge) +
            txt(270, 173, '求空间利用率', pine) +
            txt(180, 248, '圆球只示意原子中心位置，未按半径绘制', edge, 14)
          )
        if (i === 1)
          return (
            txt(180, 24, '沿体对角线展开，体心球居中') +
            contactRow(96, 48, 48) +
            txt(180, 215, '体对角线长 √3 a，等于 4r', pine, 15) +
            txt(180, 250, 'r ＝ √3 a ÷ 4', brick, 17)
          )
        if (i === 2)
          return (
            unitCell(101, 106, 114, bcc, { under: ({ diag }) => diag() }) +
            txt(266, 46, '顶点合计', edge) +
            txt(266, 83, '8 × 1/8 ＝ 1', pine) +
            txt(266, 128, '体心独占', edge) +
            txt(266, 165, '1 × 1 ＝ 1', pine) +
            txt(180, 217, '每胞平均 1 ＋ 1 ＝ 2 个球', brick, 16) +
            txt(180, 250, '沿线看到三个球，计算仍要按晶胞分摊', edge, 14)
          )
        return (
          txt(180, 25, '按同一个晶胞计体积') +
          strip(
            15,
            44,
            330,
            [
              ['对象', '体积'],
              ['一个球', '4πr³ ÷ 3'],
              ['每胞内的球', '2 × 4πr³ ÷ 3'],
              ['一个晶胞', 'a³'],
            ],
            [153, 177],
            (row, c) => row === 2 && c === 1,
            30
          ) +
          txt(180, 202, '体积比 ＝ (8π ÷ 3) × (√3 ÷ 4)³', pine) +
          txt(180, 245, '空间利用率 ＝ π√3 ÷ 8 ≈ 68%', brick, 16)
        )
      },
      [
        [
          '找接触方向',
          tex`体心到顶点是最近邻距离。整条体对角线连接两个相对的顶点球心，穿过体心球，故 $\sqrt3 a=4r$。`,
        ],
        [
          '分摊边界球',
          tex`直线上画了三个球，求体积时却要看整个晶胞。顶点球由八个晶胞共用，八个顶点合计一球，体心另有一球。`,
        ],
        [
          '用体积相比',
          tex`$\eta=\dfrac{2\times\frac43\pi r^3}{a^3}=\dfrac{8\pi}{3}\left(\dfrac{\sqrt3}{4}\right)^3=\dfrac{\pi\sqrt3}{8}\approx68\%$。`,
        ],
      ],
      267
    )

    workFigure(
      'C15-4_4',
      '顶点的 A 球沿棱相切。体心的 B 球与八个顶点球恰好相切，求半径比。',
      (i) => {
        if (!i)
          return (
            unitCell(98, 101, 110, ['azure', null, null, 'ochre'], { axis: 'a' }) +
            speciesKey(198, 44, 'A　顶点', 'azure') +
            speciesKey(198, 85, 'B　体心', 'ochre') +
            txt(264, 128, 'A 沿棱相切', edge) +
            txt(264, 168, 'B 与 A 相切', edge) +
            txt(180, 231, '两种球的大小未知，只标出球心位置', pine, 14) +
            txt(180, 262, '求 r(B) 与 r(A) 之比', edge)
          )
        if (i === 1)
          return (
            txt(180, 25, '先沿棱量两个 A 的球心距') +
            hardBall(128, 95, 52, 'azure') +
            hardBall(232, 95, 52, 'azure') +
            l(128, 95, 232, 95, ivory, 5) +
            l(128, 95, 232, 95, brick, 2.3) +
            centerDot(128, 95) +
            centerDot(232, 95) +
            ring(180, 95, ink, 4.5) +
            rep(2, (j) => dim(128 + j * 52, 161, 180 + j * 52, 161) + txt(154 + j * 52, 184, 'r(A)', edge)) +
            txt(180, 220, 'a ＝ 2r(A)', brick, 17) +
            txt(180, 258, '再沿体对角线量 A 到 B 的球心距', pine)
          )
        return (
          txt(180, 25, '同一条体对角线穿过两个 A 和一个 B') +
          contactRow(100, 54, (Math.sqrt(3) - 1) * 54, true) +
          txt(180, 225, '取一半　r(A) ＋ r(B) ＝ √3 a ÷ 2', pine) +
          txt(180, 261, 'r(B) ÷ r(A) ＝ √3 − 1', brick, 17)
        )
      },
      [
        [
          '先定棱长',
          tex`相邻顶点的 A 球相切，所以晶胞边长 $a=2r(\mathrm A)$。B 在体心，体心与顶点的连线占体对角线的一半。`,
        ],
        [
          '比较两段',
          tex`两种球相切时，$r(\mathrm A)+r(\mathrm B)=\dfrac{\sqrt3 a}{2}=\sqrt3 r(\mathrm A)$。两边除以 $r(\mathrm A)$，解得 $\dfrac{r(\mathrm B)}{r(\mathrm A)}=\sqrt3-1$。`,
        ],
      ],
      279
    )
  }

  {
    // Orthographic view of the six sites of a regular octahedron.
    // Pairing of sites k and k+3 is exact, so cis/trans follows from
    // the data, independent of the foreshortening in the projection.
    function octa(x, y, len, center, arms, bridge = false) {
      const ca = Math.sqrt(0.84),
        sa = 0.4,
        b = Math.SQRT1_2
      const dirs = [
        [0, -ca, sa],
        [b, -b * sa, -b * ca],
        [b, b * sa, b * ca],
      ]
      dirs.push(...dirs.map((row) => row.map((v) => -v)))
      const points = dirs.map(([u, v]) => [x + len * u, y + len * v])
      const bars = points
        .map(([u, v], k) => {
          const far = dirs[k][2] < 0
          return !arms[k]
            ? dash(x, y, u, v, gray, 1.8)
            : l(x, y, u, v, edge, far ? 4.1 : 6.8) +
                l(x, y, u, v, far ? '#bfd6d1' : '#edb35f', far ? 1.9 : 3.8)
        })
        .join('')
      const cuffs = !bridge
        ? ''
        : rep(2, (j) => {
            const u = x + (j ? 1 : -1) * len * b,
              v = y - len * b * sa
            const c = u + (j ? 1 : -1) * 32,
              d = y + len * b * sa
            return group(
              p(`M${u} ${v}C${c} ${v} ${c} ${d} ${u} ${d}`, plum, 3.5) +
                dot(u + (j ? 1 : -1) * 24, y, 4.3, plum),
              'data-chelate="' + j + '"'
            )
          })
      const sites = points
        .map(([u, v], k) => {
          const sym = arms[k]
          if (!sym) return o(u, v, 12, ivory, gray, 1.7) + txt(u, v + 5, '？', edge, 14)
          return group(
            bead(u, v, sym, dirs[k][2] < 0 ? 13 : 15),
            `data-direction="${dirs[k].join(' ')}" data-donor="${sym}"`
          )
        })
        .join('')
      return group(
        bars + cuffs + sites + crystalMark(x, y, center, 'ochre', 17),
        'data-octahedral="' + center + '"'
      )
    }
    const braces = (x, y, w, h, color = teal) =>
      p(`M${x + 9} ${y}h-9v${h}h9M${x + w - 9} ${y}h9v${h}h-9`, color, 2.3)
    function oneAmmonia(x, y) {
      // Formula showing connectivity only. The H atoms are not coplanar.
      return (
        rep(3, (j) => {
          const to = xy(x, y, 52, [109, 180, 251][j])
          return l(x, y, ...to, edge, 2.6) + bead(...to, 'H', 12)
        }) + bead(x, y, 'N', 15)
      )
    }
    workFigure(
      'C15-5_0',
      '四氨合铜离子中一根铜氮配位键的共用电子对由谁提供？',
      (i) => {
        return (
          txt(180, 26, '[Cu(NH₃)₄]²⁺　只看一个 NH₃ 与 Cu²⁺', ink, 16) +
          oneAmmonia(105, 111) +
          crystalMark(266, 111, 'Cu²⁺', 'ochre', 26) +
          (i ? electronPair(137, 111, 90) : txt(185, 117, '？', edge, 22)) +
          (i === 2 ? arrow(155, 111, 233, 111, plum, 3.1, 10) : '') +
          txt(91, 195, i ? 'N 有一对孤电子' : '氨分子', i ? plum : edge) +
          txt(266, 195, i ? '能提供空轨道' : '中心离子', edge) +
          txt(
            180,
            232,
            i === 2 ? 'N 提供电子对，箭头指向接受方' : '只表示原子连接，不表示空间构型',
            i === 2 ? brick : pine,
            15
          )
        )
      },
      [
        [
          '看氮原子',
          tex`氮有五个价电子，在 $\ce{NH3}$ 中与三个氢分别成键，还保有一对孤电子。铜离子有可接受电子对的空轨道。`,
        ],
        [
          '连到中心',
          tex`形成 $\ce{Cu-N}$ 配位键时，共用的两个电子最初都来自氨分子的 N。箭头从提供电子对的一方指向接受方。`,
        ],
      ],
      249
    )

    workFigure(
      'C15-5_1',
      '配合物 [Co(NH₃)₅Cl]Cl₂ 中钴的化合价是多少？',
      (i) => {
        if (i === 2)
          return (
            txt(180, 25, '配离子的总电荷数为 ＋2') +
            strip(
              13,
              46,
              334,
              [
                ['内界', '个数', '单个电荷数', '合计'],
                ['Co', '1', 'x', 'x'],
                ['NH₃', '5', '0', '0'],
                ['Cl⁻', '1', '−1', '−1'],
              ],
              [73, 72, 112, 77],
              (row, col) => row > 0 && col === 3,
              30
            ) +
            txt(180, 203, 'x ＋ 5 × 0 − 1 ＝ ＋2', pine, 16) +
            txt(180, 239, 'Co 为 ＋3 价', brick, 17)
          )
        return (
          txt(180, 24, '[Co(NH₃)₅Cl]Cl₂', ink, 18) +
          braces(20, 42, 198, 163) +
          octa(119, 123, 67, 'Co', ['Cl', 'N', 'N', 'N', 'N', 'N']) +
          (i
            ? txt(240, 54, '2＋', brick, 17) +
              ion(286, 87, 'Cl⁻', 62, 'jade') +
              ion(286, 160, 'Cl⁻', 62, 'jade')
            : txt(285, 128, 'Cl × 2', edge, 18)) +
          txt(180, 239, i ? '外界合计 −2，内界合计 ＋2' : '方括号内的 N 表示氨的配位原子', i ? brick : edge)
        )
      },
      [
        [
          '分内外界',
          tex`外界两个 $\ce{Cl-}$ 合计带两个单位负电荷。整个盐呈电中性，因此方括号内的配离子带两个单位正电荷。`,
        ],
        [
          '列电荷式',
          tex`五个 $\ce{NH3}$ 均呈电中性，内界还有一个 $\ce{Cl-}$。设 Co 的化合价为 $x$，则 $x+5\times0-1=+2$，解得 $x=+3$。`,
        ],
      ],
      256
    )

    workFigure(
      'C15-5_2',
      '[Co(en)₂Cl₂]Cl 中每个 en 以两个氮原子配位。求配位数和立即电离的氯离子量。',
      (i) => {
        if (!i)
          return (
            txt(180, 26, '[Co(en)₂Cl₂]Cl', ink, 18) +
            txt(180, 63, '中性配体 en 的连接方式', edge) +
            linked(
              [
                [77, 125, 'N', 17],
                [280, 125, 'N', 17],
              ],
              []
            ) +
            l(94, 125, 116, 125, edge, 2.6) +
            l(161, 125, 197, 125, edge, 2.6) +
            l(241, 125, 263, 125, edge, 2.6) +
            txt(137, 131, 'CH₂', ink, 18) +
            txt(219, 131, 'CH₂', ink, 18) +
            txt(49, 131, 'H₂', ink, 17) +
            txt(310, 131, 'H₂', ink, 17) +
            txt(180, 190, '每个 en 的两个 N 与同一中心离子相连', pine, 15) +
            txt(180, 235, '每摩尔盐能立即电离出多少摩尔 Cl⁻？', edge, 14)
          )
        return (
          braces(11, 17, 195, 186) +
          octa(108, 110, 76, 'Co', ['Cl', 'N', 'N', 'Cl', 'N', 'N'], true) +
          txt(220, 30, '＋', brick, 17) +
          txt(280, 61, i === 1 ? '配位原子' : '外界', pine, 15) +
          (i === 1
            ? txt(280, 105, '4 N ＋ 2 Cl') + txt(280, 155, '配位数 6', brick, 16)
            : ion(280, 108, 'Cl⁻', 76) + txt(280, 158, '1 mol', brick, 17)) +
          txt(
            180,
            230,
            i === 1 ? '紫弧标记同一个 en 的两个 N，图示一种构型' : '每摩尔盐立即电离出 1 mol 外界 Cl⁻',
            edge,
            14
          )
        )
      },
      [
        [
          '按原子计数',
          tex`两个 en 共有四个 N 与钴直接相连，内界的两个 Cl 也各占一个位置。配体有四个，配位数为 $2\times2+2=6$。`,
        ],
        [
          '看括号外',
          tex`忽略配体交换，内界氯保持配位。每个化学式单元只有一个外界氯离子，所以每摩尔盐立即电离出 $1\ \mathrm{mol}$ 的 $\ce{Cl-}$。`,
        ],
      ],
      256
    )

    function cobalt(i) {
      if (!i)
        return (
          txt(180, 25, '样品　CoCl₃·4NH₃　1.00 mmol', ink, 17) +
          txt(180, 64, 'Co 的六个配位位置，四个已被氨占据', edge, 15) +
          panel(19, 82, 322, 53, 'slate', 6) +
          crisp(chip(24, 87, 312, 43, ink)) +
          rep(6, (k) => {
            const x = 50 + 52 * k
            return k < 4
              ? bead(x, 108, 'N', 15)
              : o(x, 108, 14, 'none', ivory, 1.7) + txt(x, 113, '？', ivory)
          }) +
          txt(180, 164, '格子只计数，不表示相对位置', edge, 14) +
          rep(3, (k) => bead(49 + 38 * k, 210, 'Cl', 15)) +
          txt(248, 214, '共 3 个 Cl⁻', pine) +
          txt(180, 249, '其中只有外界的 Cl⁻ 能立即沉淀', edge)
        )
      if (i === 1)
        return (
          txt(180, 25, '[Co(NH₃)₄Cl₂]Cl', ink, 17) +
          braces(15, 39, 173, 172) +
          octa(102, 125, 70, 'Co', ['Cl', 'N', 'N', 'Cl', 'N', 'N']) +
          txt(268, 77, '余下 1 个 Cl⁻', edge) +
          ion(269, 119, 'Cl⁻', 65) +
          txt(268, 170, '在外界', pine, 14) +
          txt(180, 243, '六个位置中四个给氨，两个给氯，图示一种构型', edge, 14)
        )
      if (i === 2)
        return (
          txt(180, 25, '外界 Cl⁻ 与 Ag⁺ 等物质的量反应') +
          ion(74, 69, 'Cl⁻', 74) +
          txt(77, 116, '1.00 mmol', edge) +
          arrow(123, 79, 219, 79, teal, 2.4) +
          txt(171, 61, '过量 Ag⁺', pine, 14) +
          beaker(236, 44, 98, 92, 0.72, 'water', '', false) +
          sediment(240, 132, 89, 18, '#f6fbf8', '#a3b5ae') +
          rep(17, (k) => dot(248 + ((k * 11) % 78), 97 + ((k * 17) % 22), 1.6, white)) +
          txt(282, 166, 'AgCl', ink, 16) +
          txt(180, 208, '每 1 mmol AgCl 的质量是 143.5 mg', edge) +
          txt(180, 244, '沉淀质量 143.5 mg', brick, 17)
        )
      return (
        rep(2, (j) => {
          const x = 90 + j * 180
          return (
            txt(x, 24, j ? '反式　相对' : '顺式　相邻') +
            octa(x, 118, 69, 'Co', j ? ['Cl', 'N', 'N', 'Cl', 'N', 'N'] : ['Cl', 'Cl', 'N', 'N', 'N', 'N']) +
            txt(x, 224, j ? '180°' : '90°', brick, 17)
          )
        }) +
        split(180, 15, 214) +
        txt(180, 252, '角度指空间中的 Cl—Co—Cl 键角', edge, 14)
      )
    }
    workFigure(
      'C15-5_3',
      'CoCl₃·4NH₃ 的中心钴为六配位。四个氨都配位，外界氯可立即生成氯化银。',
      cobalt,
      [
        [
          '分配氯离子',
          tex`中心钴的六个配位位置只剩两个。内界有两个氯离子，余下一个在外界，结构式写作 $\ce{[Co(NH3)4Cl2]Cl}$。`,
        ],
        [
          '换算沉淀量',
          tex`每毫摩尔样品有 $1\ \mathrm{mmol}$ 外界 $\ce{Cl-}$，可立即沉淀 $1\ \mathrm{mmol}$ 的 $\ce{AgCl}$。质量为 $0.00100\times143.5\ \mathrm g=143.5\ \mathrm{mg}$。`,
        ],
        [
          '看相对位置',
          tex`八面体上两条金属—氯键在空间中可以互相垂直，成为顺式，或方向相反，成为反式。投影图上量出的角度不等于实际空间角。`,
        ],
      ],
      271
    )

    function oxalate(i) {
      if (!i)
        return (
          txt(180, 26, 'K[M(C₂O₄)ₓ(H₂O)ᵧ]　M 为 ＋3 价', ink, 16) +
          txt(92, 66, 'C₂O₄²⁻', edge, 17) +
          linked(
            [
              [61, 130, 'C'],
              [124, 130, 'C'],
              [35, 93, 'O'],
              [150, 93, 'O'],
              [61, 179, 'O'],
              [124, 179, 'O'],
            ],
            [
              [0, 1],
              [0, 2, 2],
              [1, 3, 2],
              [0, 4],
              [1, 5],
            ]
          ) +
          txt(80, 172, '−', brick, 17) +
          txt(143, 172, '−', brick, 17) +
          split(189, 52, 210) +
          txt(270, 66, 'H₂O', edge, 17) +
          linked(
            [
              [270, 133, 'O'],
              [232, 103, 'H'],
              [308, 103, 'H'],
            ],
            [
              [0, 1],
              [0, 2],
            ]
          ) +
          txt(92, 220, '每个提供两个 O', pine) +
          txt(269, 220, '每个提供一个 O', pine) +
          txt(180, 254, '配体的连接示意，M 周围呈八面体', edge, 14)
        )
      if (i === 1)
        return (
          txt(180, 24, '先由外界确定配离子电荷') +
          ion(53, 73, 'K⁺', 61, 'ochre') +
          ion(221, 73, '[M(C₂O₄)ₓ(H₂O)ᵧ]⁻', 234, 'iris') +
          txt(53, 118, '＋1', pine, 16) +
          txt(221, 118, '−1', plum, 16) +
          txt(180, 168, '水不带电，每个草酸根带两个单位负电荷', edge, 14) +
          txt(180, 209, '3 − 2x ＝ −1', pine, 17) +
          txt(180, 247, 'x ＝ 2', brick, 18)
        )
      if (i === 2)
        return (
          octa(105, 111, 78, 'M', Array(6).fill('O'), true) +
          txt(266, 49, '草酸根', edge) +
          txt(266, 88, '2 × 2 ＝ 4', pine, 16) +
          txt(266, 134, '水', edge) +
          txt(266, 172, 'y ＝ 6 − 4 ＝ 2', brick, 16) +
          txt(180, 218, '紫弧连起同一个草酸根的两个配位氧', edge, 14) +
          txt(180, 249, '图示一种构型，另两个 O 来自水', edge, 14)
        )
      return (
        txt(180, 27, '1 mol K[M(C₂O₄)₂(H₂O)₂]', ink, 17) +
        arrow(180, 42, 180, 81, teal, 2.6) +
        ion(56, 111, 'K⁺', 70, 'ochre') +
        ion(224, 111, '[M(C₂O₄)₂(H₂O)₂]⁻', 227, 'iris') +
        txt(56, 158, '1 mol', pine, 16) +
        txt(224, 158, '1 mol', plum, 16) +
        txt(180, 206, '保持内界完整，配阴离子作为一个整体', edge, 14) +
        txt(180, 247, '离子总量 2 mol', brick, 17)
      )
    }
    workFigure(
      'C15-5_4',
      '钾盐中含有八面体配阴离子。草酸根是双齿配体，水是单齿配体。求配体和离子的数量。',
      oxalate,
      [
        [
          '列电荷式',
          tex`外界有一个 $\ce{K+}$，配离子的电荷数为 $-1$。草酸根按整个离子计一次电荷，$3-2x=-1$，得 $x=2$。`,
        ],
        [
          '数配位氧',
          tex`八面体有六个配位位置。两个草酸根以四个氧原子配位，余下两个位置需要两个水分子，所以 $2x+y=6$，得 $y=2$。`,
        ],
        [
          '看电离产物',
          tex`忽略配离子解离和水解，$1\ \mathrm{mol}$ 盐生成 $1\ \mathrm{mol}$ 的 $\ce{K+}$ 和 $1\ \mathrm{mol}$ 配阴离子，共 $2\ \mathrm{mol}$ 离子。`,
        ],
      ],
      271
    )
  }

  {
    function metalCount(i) {
      if (i === 2)
        return (
          txt(180, 24, '只计算实际属于这个晶胞的金属离子') +
          strip(
            15,
            48,
            330,
            [
              ['位置', '图中个数', '每个计入', '每胞合计'],
              ['棱心', '12', '1/4', '3'],
              ['体心', '1', '1', '1'],
            ],
            [70, 89, 88, 83],
            (r, c) => r && c === 3,
            33
          ) +
          txt(180, 188, '每胞共 3 ＋ 1 ＝ 4 个金属离子', brick, 16) +
          txt(180, 226, '氧离子在另外两类位置，不计入这一问', edge, 14)
        )
      if (i === 1)
        return (
          rep(2, (j) => {
            const x = 90 + j * 180
            return (
              txt(x, 25, j ? '体心的金属' : '棱心的金属') +
              unitCell(x, 116, 98, j ? [null, null, null, 'ochre'] : [null, 'ochre']) +
              txt(x, 218, j ? '1 个，全归本胞' : '12 个，每个四胞共用', pine, 14)
            )
          }) + split(180, 13, 216)
        )
      return (
        unitCell(103, 108, 117, rockSalt) +
        speciesKey(209, 47, '金属离子', 'ochre') +
        txt(272, 82, '棱心、体心', edge) +
        speciesKey(209, 127, '氧离子', 'azure') +
        txt(272, 162, '顶点、面心', edge) +
        txt(180, 223, '所有指定位置都已占满，金属每胞有几个？', edge, 14)
      )
    }
    workFigure(
      'C26-1_0',
      '氧离子位于顶点和面心，金属离子位于棱心和体心。求每胞金属离子数。',
      metalCount,
      [
        [
          '按金属位拆图',
          '左、右分取同一晶胞的棱心和体心。十二条棱上各有一个金属离子，体心另有一个。图中省去氧离子。',
        ],
        ['按边界分摊', tex`棱心周围有四个晶胞，体心只属于一个晶胞。金属离子每胞 $12\times\dfrac14+1=4$ 个。`],
      ],
      245
    )

    // Count unit charges. A row's width is proportional to the charge
    // magnitude, while the colours mark the individual ions.
    function chargeRack(cx, y, sequence) {
      const width = 34,
        quantity = sequence.reduce((a, b) => a + Math.abs(b), 0)
      let left = cx - (width * quantity) / 2
      return sequence
        .map((n, j) => {
          const count = Math.abs(n),
            x = left + (width * count) / 2
          const mat = n < 0 ? 'azure' : n > 2 ? 'iris' : 'ochre'
          const body =
            panel(left + 1, y - 17, width * count - 2, 34, mat, 4) +
            rep(
              count,
              (k) =>
                o(left + width * (k + 0.5), y, 9, ivory, ink, 1.1) +
                txt(left + width * (k + 0.5), y + 5, n < 0 ? '−' : '＋', ink, 15)
            ) +
            txt(x, y + 40, n < 0 ? 'O²⁻' : n === 2 ? 'M²⁺' : 'M³⁺', edge)
          left += width * count
          return group(body, 'data-ionic-charge="' + n + '"')
        })
        .join('')
    }
    workFigure(
      'C26-1_1',
      'M₃O₄ 中 M 只有二价和三价，氧为负二价。求两种金属离子的个数比。',
      (i) => {
        if (!i)
          return (
            txt(180, 27, '一个 M₃O₄ 化学式单元', ink, 17) +
            rep(4, (j) => crystalMark(75 + 70 * j, 81, 'O²⁻', 'azure', 18)) +
            rep(3, (j) => crystalMark(110 + 70 * j, 148, 'M', 'ochre', 18)) +
            txt(180, 204, '3 个 M 中有二价和三价两种离子', pine) +
            txt(180, 239, '只表示数量，不表示晶体结构', edge, 14)
          )
        return (
          txt(180, 24, '一格表示一个离子，圆点表示单位电荷', edge, 14) +
          chargeRack(180, 63, [-2, -2, -2, -2]) +
          chargeRack(180, 142, i === 1 ? [2, 2, 2] : [2, 3, 3]) +
          txt(180, 218, i === 1 ? '先全按二价计，只有 6 份正电荷' : '把两个二价改为三价，正负各 8 份', pine) +
          txt(180, 248, i === 1 ? '与 8 份负电荷相比还差 2 份' : 'M²⁺ ∶ M³⁺ ＝ 1 ∶ 2', brick, 16)
        )
      },
      [
        ['比较总电荷', '四个氧离子合计带八个单位负电荷。三个金属离子若全为二价，合计只带六个单位正电荷。'],
        [
          '逐个补足',
          tex`把一个 $\ce{M^2+}$ 换为一个 $\ce{M^3+}$，正电荷增加一份。需要换两个，留下一个二价 M，所以二价、三价离子个数比为 $1:2$。`,
        ],
      ],
      266
    )

    function ironOxygen(i) {
      if (i === 0)
        return (
          txt(180, 29, '平均组成　Fe₀.₉₀O', ink, 18).replace(
            '₀.₉₀',
            '<tspan font-size="79%" baseline-shift="-25%">0.90</tspan>'
          ) +
          strip(
            15,
            56,
            330,
            [
              ['元素', '允许的离子', '物质的量'],
              ['氧', 'O²⁻', '1.00 mol'],
              ['铁', 'Fe²⁺、Fe³⁺', '0.90 mol'],
            ],
            [70, 145, 115],
            () => false,
            36
          ) +
          txt(180, 207, '铁的总量已知，求其中三价铁的量', edge, 15)
        )
      const trivalent = i === 2 ? 2 : 0
      return (
        txt(180, 24, '每个圆球代表 0.10 mol 离子', edge, 14) +
        rep(10, (k) => crystalMark(36 + k * 32, 61, '2−', 'azure', 13)) +
        txt(180, 100, '10 份 O²⁻，共带 20 份负电荷', blue) +
        rep(9, (k) =>
          group(
            crystalMark(
              52 + k * 32,
              142,
              k < trivalent ? '3＋' : '2＋',
              k < trivalent ? 'iris' : 'ochre',
              13
            ),
            'data-iron-charge="' + (k < trivalent ? 3 : 2) + '"'
          )
        ) +
        txt(
          180,
          183,
          i === 1 ? '若全为 Fe²⁺，只有 18 份正电荷' : '7 份 Fe²⁺、2 份 Fe³⁺，共 20 份正电荷',
          pine,
          14
        ) +
        txt(
          180,
          223,
          i === 1 ? '每替换一个球可增加一份正电荷' : 'Fe³⁺ 的量 ＝ 2 × 0.10 ＝ 0.20 mol',
          brick,
          15
        )
      )
    }
    workFigure(
      'C26-1_2',
      '某氧化物的平均组成是 Fe₀.₉₀O。每摩尔氧离子对应多少摩尔三价铁？',
      ironOxygen,
      [
        [
          '统一计量份额',
          tex`把 $0.10\ \mathrm{mol}$ 视为一份。十份氧离子对应九份铁离子，若铁全为二价，还差两份正电荷。`,
        ],
        [
          '换回物质的量',
          tex`九份铁中需要有两份三价铁，才有 $7\times2+2\times3=20$ 份正电荷。每份为 $0.10\ \mathrm{mol}$，三价铁共 $0.20\ \mathrm{mol}$。`,
        ],
      ],
      242
    )

    function nonStoich(i) {
      if (i === 0)
        return (
          unitCell(102, 104, 113, rockSalt) +
          speciesKey(207, 37, '氧　顶点、面心', 'azure') +
          speciesKey(207, 75, '铁　棱心、体心', 'ochre') +
          txt(270, 116, '实测铁位空缺', edge) +
          sensor(270, 149, 137, '每 100 位空 5 位', 'ochre') +
          txt(180, 211, '图示理想占位，实际氧位全满', pine) +
          txt(180, 242, '实际样品含 0.20 mol 氧，铁只显二价和三价', edge, 14)
        )
      if (i === 1)
        return (
          txt(180, 24, '先数理想位置，再扣去空位') +
          strip(
            14,
            42,
            332,
            [
              ['类别', '理想每胞', '占有率'],
              ['氧位', '8 ÷ 8 ＋ 6 ÷ 2 ＝ 4', '100%'],
              ['铁位', '12 ÷ 4 ＋ 1 ＝ 4', '95%'],
            ],
            [71, 179, 82],
            (r, c) => r === 2 && c === 2,
            34
          ) +
          txt(180, 182, '铁 ∶ 氧 ＝ 95 ∶ 100 ＝ 19 ∶ 20', pine, 16) +
          txt(180, 224, '最简式　Fe₁₉O₂₀', brick, 17)
        )
      if (i === 2)
        return (
          txt(180, 26, '按 20 个 O²⁻ 计，需要 40 份正电荷') +
          rep(20, (k) => {
            const x = 36 + 32 * (k % 10),
              y = 73 + 43 * ((k / 10) | 0)
            return k === 19
              ? vacancy(x, y)
              : crystalMark(x, y, k < 2 ? '3＋' : '2＋', k < 2 ? 'iris' : 'ochre', 14)
          }) +
          txt(180, 165, '20 个铁位中有 1 个空位，若全为二价差 2 份', edge, 14) +
          txt(180, 201, '17 × 2 ＋ 2 × 3 ＝ 40', pine) +
          txt(180, 241, 'Fe²⁺ ∶ Fe³⁺ ＝ 17 ∶ 2', brick, 17)
        )
      return (
        txt(180, 25, '按氧的物质的量等比例换算') +
        strip(
          13,
          43,
          334,
          [
            ['物质的量', '氧原子', 'Fe³⁺'],
            ['一组', '20 mol', '2 mol'],
            ['样品', '0.20 mol', '0.020 mol'],
          ],
          [108, 112, 114],
          (r, c) => r === 2 && c === 2,
          33
        ) +
        ion(64, 185, 'Fe³⁺', 73, 'iris') +
        txt(139, 190, '＋ e⁻', edge, 16) +
        arrow(173, 185, 224, 185, teal, 2.4) +
        ion(286, 185, 'Fe²⁺', 73, 'ochre') +
        txt(180, 242, '每个 Fe³⁺ 得一个电子，共需 0.020 mol e⁻', brick, 14)
      )
    }
    workFigure(
      'C26-1_3',
      '铁氧化物的理想晶胞。部分铁位空缺，需要反推实际组成及还原时的电子转移量。',
      nonStoich,
      [
        [
          '从位点到组成',
          tex`氧位和铁位每胞各四个。氧位全满而铁位只有 $95\%$ 被占据。实际铁氧原子数比为 $95:100=19:20$。`,
        ],
        [
          '核对价态',
          tex`19 个铁离子若全为二价，只提供 38 份正电荷。需其中两个为三价，故 $\ce{Fe^2+}$ 与 $\ce{Fe^3+}$ 的个数比为 $17:2$。图中只画各铁位的计数。`,
        ],
        [
          '按反应换算',
          tex`按 20 个氧对应两个三价铁的比例，样品有 $0.20\times2/20=0.020\ \mathrm{mol}$ 三价铁。还原为二价时，每摩尔三价铁需要一摩尔电子。`,
        ],
      ],
      264
    )

    workFigure(
      'C26-1_4',
      '理想 MO₂ 中 M 全为四价。处理后 20% 的 M 变为三价，氧为负二价，求氧位空缺率。',
      (i) => {
        if (!i)
          return (
            txt(180, 25, 'MO₂　处理前与处理后') +
            strip(
              15,
              48,
              330,
              [
                ['状态', 'M³⁺ 占比', 'M⁴⁺ 占比', '氧位'],
                ['处理前', '0%', '100%', '全满'],
                ['处理后', '20%', '80%', '有空位'],
              ],
              [76, 86, 86, 82],
              () => false,
              35
            ) +
            txt(180, 196, '金属数目不变，氧离子仍为 O²⁻', edge) +
            txt(180, 233, '求空位占原有氧位的百分比', pine)
          )
        return (
          txt(180, 25, '取 10 个 M，原来对应 20 个氧位') +
          rep(10, (k) => crystalMark(36 + 32 * k, 63, k < 2 ? '3＋' : '4＋', k < 2 ? 'iris' : 'jade', 14)) +
          txt(180, 106, '2 × 3 ＋ 8 × 4 ＝ 38 份正电荷', pine) +
          rep(20, (k) => {
            const x = 36 + 32 * (k % 10),
              y = 145 + 33 * ((k / 10) | 0)
            const missing = k === 19 && i === 2
            return group(
              i === 1 ? o(x, y, 11, ivory, gray, 1.4) : missing ? vacancy(x, y) : ball(x, y, 11, 'azure'),
              'data-oxygen="' + (i === 1 ? 'unknown' : missing ? '0' : '1') + '"'
            )
          }) +
          txt(
            180,
            222,
            i === 1 ? '空圆是原有氧位，需填入多少个 O²⁻？' : '38 ÷ 2 ＝ 19 个 O²⁻，余 1 个空位',
            edge,
            14
          ) +
          txt(180, 254, i === 1 ? '一个氧离子平衡两份正电荷' : '空缺率 ＝ 1 ÷ 20 ＝ 5%', brick, 16)
        )
      },
      [
        [
          '先看金属',
          tex`任选 10 个金属离子作计量基准。两个三价、八个四价，共 38 份正电荷。原有氧位数按理想化学式 $\ce{MO2}$ 确定。`,
        ],
        [
          '再看氧位',
          tex`氧为 $-2$ 价，需 19 个氧离子。20 个氧位中一个空缺，空缺率为 $1/20=5\%$。图中圆球只用来计数。`,
        ],
      ],
      270
    )
  }

  {
    // Concentration gauges and the piston share one calibration. Three
    // independent snapshots start from the same, non-equilibrium mixture.
    function quotientGauge(i) {
      const scale = 1 << i
      const a = 0.5 * scale,
        b = scale,
        q = (b * b) / a
      const x = 82,
        base = 163,
        depth = 104 / scale
      return group(
        txt(180, 23, 'A(g) ⇌ 2B(g)　恒温，K ＝ 4') +
          tank(x, base, 105, depth, 104, txt(x, base - depth / 2 + 5, ['V', 'V/2', 'V/4'][i], edge)) +
          txt(253, 57, '浓度 / (mol·L⁻¹)', edge) +
          rep(2, (j) => {
            const amount = j ? b : a,
              y = 88 + 42 * j,
              value = amount.toFixed(2)
            return (
              txt(164, y + 5, j ? 'B' : 'A', ink) +
              panel(179, y - 12, 111, 24, 'slate', 3) +
              crisp(
                chip(182, y - 9, 105, 18, ink) +
                  r(184, y - 7, (100 * amount) / 4, 14, j ? '#eeb455' : '#66cec8') +
                  rep(3, (k) => r(208 + k * 25, y + 1, 1.4, 6, ink))
              ) +
              txt(319, y + 5, value, j ? brick : pine)
            )
          }) +
          txt(251, 167, 'Q ＝ c²(B) ÷ c(A)', edge, 15) +
          txt(180, 205, 'Q ＝ ' + b.toFixed(2) + '² ÷ ' + a.toFixed(2) + ' ＝ ' + q, pine, 16) +
          txt(180, 237, ['Q ＜ K　净反应向右', 'Q ＝ K　达到平衡', 'Q ＞ K　净反应向左'][i], brick, 16),
        'data-quotient="' + q + '" data-snapshot="' + a + ' ' + b + '"'
      )
    }
    fieldFigure(
      'C26-2',
      '同一份气体，压缩多少会改变净反应方向',
      tex`取同温的三份相同混合气，浓度都按 $\mathrm{mol/L}$ 代入。初态 $Q=1.00^2/0.50=2$，小于 $K=4$。若保持原体积，A 将净消耗，B 将净生成。`,
      quotientGauge,
      [
        ['原样'],
        [
          '压到一半',
          tex`从原样出发，瞬间把体积压到一半。压缩时来不及发生净反应，两个浓度都翻倍。分子增至四倍，分母增至两倍，$Q$ 从 2 变为 4，恰好与 $K$ 相等。`,
        ],
        [
          '压到四分之一',
          tex`仍从原样出发。体积变成四分之一，所有浓度都变为原来的四倍，$Q$ 也变为原来的四倍。此时 $Q=8>K$，下一刻 B 会净消耗，A 会净生成。三幅只比较改变体积的瞬间。`,
        ],
      ],
      252
    )

    const waterGas = () => txt(180, 25, 'CO₂ ＋ H₂ ⇌ CO ＋ H₂O　均为气体', ink, 16)
    function instant(i) {
      if (!i)
        return (
          waterGas() +
          rep(2, (j) => {
            const x = j ? 274 : 86,
              h = j ? 49 : 98
            return (
              tank(x, 161, 122, h, 98, txt(x, 166 - h / 2, j ? 'V/2' : 'V', edge, 17)) +
              txt(x, 205, j ? '压缩瞬间' : '原平衡', edge)
            )
          }) +
          arrow(153, 120, 208, 120, teal, 2.2) +
          txt(180, 98, '恒温', edge) +
          txt(180, 243, '理想气体，不发生液化', pine)
        )
      return (
        waterGas() +
        txt(180, 61, '压缩瞬间各浓度与原浓度之比', edge) +
        rep(4, (k) => {
          const x = 60 + 80 * k
          return badge(x, 112, ['CO₂', 'H₂', 'CO', 'H₂O'][k], '2 倍', k < 2 ? 'jade' : 'ochre', 67, 65)
        }) +
        dim(26, 157, 173, 157, teal) +
        dim(187, 157, 334, 157, brick) +
        txt(100, 186, '分母 × 4', pine, 16) +
        txt(260, 186, '分子 × 4', brick, 16) +
        txt(
          180,
          233,
          i === 1 ? 'Q ＝ c(CO)c(H₂O) ÷ [c(CO₂)c(H₂)]' : 'Q 仍为 K，平衡不移动',
          i === 1 ? edge : pine,
          i === 1 ? 15 : 17
        )
      )
    }
    workFigure(
      'C26-2_0',
      '逆水煤气变换反应达到平衡。恒温下体积瞬间减半，各物质仍为理想气体。',
      instant,
      [
        [
          '逐项看变化',
          tex`压缩瞬间，各组分的物质的量还来不及改变。四种气体浓度均加倍，反应商的分子和分母各有两个一次因子，都增至原来的四倍。`,
        ],
        [
          '核对方向',
          tex`温度未变，$K$ 不变。原来 $Q=K$，压缩后 $Q$ 也保持不变，故平衡不移动。平衡不移动并不能推出正逆速率都不变。`,
        ],
      ],
      261
    )

    function amountChart(i) {
      return (
        waterGas() +
        txt(180, 57, '恒温恒容，物质的量单位为 mol', edge) +
        strip(
          12,
          74,
          336,
          [
            ['阶段', 'CO₂', 'H₂', 'CO', 'H₂O'],
            ['初始', '2.0', '2.0', '0', '0'],
            ['变化', i ? '−1.2' : '？', i ? '−1.2' : '？', i ? '＋1.2' : '？', i ? '＋1.2' : '？'],
            ['平衡', i ? '0.8' : '？', i ? '0.8' : '？', '1.2', i ? '1.2' : '？'],
          ],
          [76, 65, 65, 65, 65],
          (r, c) => (i === 2 ? r === 3 && c > 0 : r === 3 && c === 3),
          30
        ) +
        txt(
          180,
          230,
          i === 0 ? '只给出 CO 的平衡量' : i === 1 ? '四个变化量的绝对值相等' : 'K ＝ 1.2² ÷ 0.8² ＝ 2.25',
          i === 2 ? brick : pine,
          16
        )
      )
    }
    workFigure(
      'C26-2_1',
      'CO₂ 和 H₂ 各投 2 mol。恒温恒容下充分反应，平衡时 CO 为 1.2 mol。',
      amountChart,
      [
        [
          '配齐三行',
          tex`生成 $1.2\ \mathrm{mol}$ 的 $\ce{CO}$，同时生成等量水蒸气。两种反应物各消耗 $1.2\ \mathrm{mol}$，各余 $0.8\ \mathrm{mol}$。`,
        ],
        [
          '代入平衡量',
          tex`先按浓度写 $K=\dfrac{c(\ce{CO})c(\ce{H2O})}{c(\ce{CO2})c(\ce{H2})}$。分子、分母的体积因子恰可约去，得 $K=(1.2/0.8)^2=2.25$。`,
        ],
      ],
      249
    )

    function twoCatalysts(i) {
      return (
        txt(180, 24, '相同投料、温度和体积　转化率 / %') +
        rep(2, (j) => {
          const x = 91 + 178 * j,
            base = 165
          return (
            rep(3, (k) => l(x - 68, base - k * 50.4, x + 68, base - k * 50.4, line, 1.3)) +
            rep(2, (k) => {
              const u = x + (k ? 31 : -31),
                n = j ? 70 : k ? 40 : 60
              const y = base - 1.26 * n
              const color = k ? 'ochre' : 'jade',
                focus = i === j + 1
              return group(
                panel(u - 19, y, 38, base - y, color, 4) +
                  (focus ? o(u, y - 16, 15, ivory, k ? brick : pine, 1.8) : '') +
                  txt(u, y - 11, n, k ? brick : pine, 16) +
                  txt(u, 188, k ? '乙' : '甲'),
                'data-conversion="' + n + '"'
              )
            }) +
            l(x - 68, base, x + 68, base, gray, 1.6) +
            txt(x, 216, j ? '达到平衡' : '第 2 分钟', i === j + 1 ? brick : edge)
          )
        }) +
        split(180, 40, 211) +
        txt(
          180,
          253,
          [
            '仅记录两个阶段，未给出连续曲线',
            '同样 2 min，甲的净转化量是乙的 1.5 倍',
            '平衡组成相同，前 2 min 甲的平均净速率较大',
          ][i],
          i === 2 ? pine : edge,
          14
        )
      )
    }
    workFigure(
      'C26-2_2',
      '甲、乙两种催化条件下，分别给出第二分钟末和平衡时的转化率。',
      twoCatalysts,
      [
        [
          '比较相同时间',
          tex`相同起始量、体积和时间下，平均净反应速率之比等于转化率之比。前两分钟甲与乙的比为 $60\%/40\%=1.5$。这不说明每一刻都快。`,
        ],
        [
          '再查平衡',
          '两组的平衡转化率相同。催化剂可以改变反应速率，同一温度下平衡常数不变。这里没有比较不同温度下的平衡数据，无法推断吸放热。',
        ],
      ],
      270
    )

    function hot(i) {
      if (i < 2)
        return (
          waterGas() +
          txt(180, 57, '起始仅投 CO₂、H₂ 各 1 mol，恒容', edge) +
          strip(
            14,
            75,
            332,
            [
              ['温度', '转化率', '每种反应物', '每种产物'],
              ['较低', '40%', i ? '0.60' : '？', i ? '0.40' : '？'],
              ['较高', '60%', i ? '0.40' : '？', i ? '0.60' : '？'],
            ],
            [66, 76, 102, 88],
            (r, c) => r && c === 1,
            35
          ) +
          txt(180, 213, '转化率指 CO₂ 的平衡转化率', edge, 14) +
          txt(180, 247, i ? '物质的量均为平衡值，单位 mol' : '在平衡时，每种气体各有多少摩尔？', pine)
        )
      if (i === 2)
        return (
          txt(180, 23, '把两种温度的平衡量代入同一个式子') +
          rep(2, (j) => {
            const x = 90 + j * 180
            return (
              txt(x, 61, j ? '较高温度' : '较低温度', edge) +
              txt(x, 101, j ? '0.60 × 0.60' : '0.40 × 0.40', brick, 16) +
              l(x - 65, 114, x + 65, 114, ink, 1.8) +
              txt(x, 141, j ? '0.40 × 0.40' : '0.60 × 0.60', pine, 16) +
              sensor(x, 187, 131, j ? 'K₂ ＝ 9/4' : 'K₁ ＝ 4/9', j ? 'ochre' : 'jade')
            )
          }) +
          arrow(161, 114, 199, 114, teal, 2.3) +
          txt(180, 248, '升温使 K 增大，正反应吸热', brick, 16)
        )
      const draw = i === 3
      return (
        waterGas() +
        txt(
          180,
          58,
          draw ? '在高温平衡时只移去一半水蒸气' : '对照　同温压缩，使所有浓度扩大到 m 倍',
          edge,
          14
        ) +
        strip(
          11,
          74,
          338,
          [
            ['瞬间', 'CO₂', 'H₂', 'CO', 'H₂O'],
            ['原量', '0.40', '0.40', '0.60', '0.60'],
            ['新量', '0.40', '0.40', '0.60', draw ? '0.30' : '0.60'],
            ['浓度比', ...(draw ? ['1', '1', '1', '1/2'] : ['m', 'm', 'm', 'm'])],
          ],
          [78, 65, 65, 65, 65],
          (r, c) => r === 3 && c > 0,
          30
        ) +
        txt(180, 218, '物质的量单位 mol，浓度比为新值比原值', edge, 14) +
        txt(180, 252, draw ? 'Q ＝ K₂ ÷ 2，净反应正向进行' : 'Q ＝ K₂ × m² ÷ m² ＝ K₂，平衡不移动', pine, 15)
      )
    }
    workFigure(
      'C26-2_3',
      '两种温度下，各投一摩尔 CO₂ 与一摩尔 H₂。比较平衡，再考察移水与压缩的影响。',
      hot,
      [
        [
          '还原平衡量',
          tex`以 $\alpha$ 表示 $\ce{CO2}$ 平衡转化率。两种产物各有 $\alpha\ \mathrm{mol}$，两种反应物各剩 $(1-\alpha)\ \mathrm{mol}$。`,
        ],
        [
          '比较常数',
          tex`四者的体积因子约去，$K=[\alpha/(1-\alpha)]^2$。低温得 $4/9$，高温得 $9/4$。升温时 $K$ 增大，正反应吸热。`,
        ],
        [
          '选择性移水',
          tex`在较高温度下，恒容移去一半水蒸气。其余气体的浓度不变，只有分子中的水蒸气浓度减半，故 $Q=K_2/2<K_2$。`,
        ],
        [
          '与压缩对照',
          tex`从原平衡恒温压缩，各气体浓度以同一倍数 $m$ 增大。反应商的分子和分母都变为原来的 $m^2$ 倍，仍有 $Q=K_2$。`,
        ],
      ],
      270
    )

    function iodine(i) {
      if (i < 2)
        return (
          txt(180, 26, 'H₂(g) ＋ I₂(g) ⇌ 2HI(g)　K ＝ 4', ink, 16) +
          rep(3, (j) => {
            const x = 66 + 114 * j
            return badge(x, 96, ['H₂', 'I₂', 'HI'][j], '1.00 mol', ['slate', 'iris', 'jade'][j], 96, 72)
          }) +
          txt(180, 169, '恒温恒容，上图为三种物质的起始量', edge, 14) +
          txt(180, 208, i ? '初始 Q ＝ 1² ÷ (1 × 1) ＝ 1' : '初始 Q ＝ ？', pine, 16) +
          txt(180, 247, i ? 'Q ＜ 4，净反应向右' : '求平衡时 HI 的物质的量', i ? brick : edge, 15)
        )
      return (
        txt(180, 25, 'H₂ ＋ I₂ ⇌ 2HI　数量单位 mol', ink, 16) +
        strip(
          14,
          43,
          332,
          [
            ['阶段', 'H₂', 'I₂', 'HI'],
            ['初始', '1', '1', '1'],
            ['变化', '−x', '−x', '＋2x'],
            ['平衡', '1 − x', '1 − x', '1 ＋ 2x'],
          ],
          [78, 78, 78, 98],
          (row, col) => row > 1 && col === 3,
          30
        ) +
        txt(180, 196, '[(1 ＋ 2x) ÷ (1 − x)]² ＝ 4', pine, 16) +
        txt(180, 230, i === 2 ? '取正根　1 ＋ 2x ＝ 2(1 − x)' : 'x ＝ 0.25，生成 0.50 mol HI', edge, 15) +
        txt(180, 263, i === 2 ? '注意 HI 的初始量不为 0' : 'HI 总量 ＝ 1.00 ＋ 0.50 ＝ 1.50 mol', brick, 15)
      )
    }
    workFigure(
      'C26-2_4',
      '在同一容器内，氢气、碘蒸气和碘化氢均从 1.00 mol 开始。求平衡时的碘化氢量。',
      iodine,
      [
        [
          '先判方向',
          tex`起始三种物质的浓度都相同，$Q=c^2(\ce{HI})/[c(\ce{H2})c(\ce{I2})]=1$。由于 $Q<K$，氢气与碘蒸气会净消耗。`,
        ],
        [
          '带入初始量',
          tex`设氢气净消耗 $x\ \mathrm{mol}$，生成的碘化氢是 $2x\ \mathrm{mol}$。由 $K=4$ 写出方程。分子、分母对应的量都为正，开方取正根。`,
        ],
        [
          '加回原有量',
          tex`解得 $x=0.25$。碘化氢的变化量为 $0.50\ \mathrm{mol}$，平衡总量是 $1.50\ \mathrm{mol}$。`,
        ],
      ],
      281
    )
  }

  // Celsius values are labelled separately from the absolute scales.
  // Indicator bars start at a stated zero, avoiding a truncated comparison.
  function probePlate(x, y, h, fraction, value, kind = 'clay') {
    const level = h * fraction,
      bottom = y + h
    const [border, dark, fill, bright, gloss] = pal(kind)
    return group(
      panel(x - 18, y - 7, 36, h + 30, 'slate', 4) +
        crisp(
          chip(x - 13, y - 3, 26, h + 20, '#e9f4e9') +
            r(x - 7, y, 11, h + 6, ink) +
            r(x - 6, y + 1, 9, h + 6, '#adcbc4') +
            r(x - 6, bottom - level, 9, level + 9, dark) +
            r(x - 5, bottom - level, 6, level + 9, fill) +
            r(x - 5, bottom - level, 2, level + 9, gloss) +
            r(x - 8, bottom - level, 13, 1.5, border) +
            rep(11, (k) => r(x + 4, bottom - (k * h) / 10, k % 5 ? 4 : 8, 1, edge))
        ) +
        o(x - 1.5, bottom + 9, 7.4, bright, border, 1.6) +
        dot(x - 3.6, bottom + 6, 2.1, gloss) +
        (value ? txt(x, bottom + 45, value, ink, 15) : ''),
      'data-level="' + fraction + '"'
    )
  }

  {
    function grain(x, y, size) {
      return group(
        g(
          x,
          y,
          rep(13, (j) => ball(...xy(0, 0, 17, (360 * j) / 13), 4, 'sand')) +
            ball(0, 0, 16, 'ochre') +
            crisp(
              rep(8, (j) => r(-10 + ((j * 7) % 17), -8 + ((j * 6) % 14), 3, 2, j % 3 ? '#a86936' : '#f7e9a7'))
            ),
          0,
          size / 20
        ),
        'data-grain-r="' + size + '"'
      )
    }
    function microscope(x, y) {
      return (
        o(x, y, 73, ink, ink, 2) +
        o(x, y, 69, '#85b3b4', honey, 2) +
        o(x, y, 63, '#ddf3e9', ink, 2) +
        rep(4, (k) => screw(...xy(x, y, 67, 45 + 90 * k))) +
        rep(21, (k) => {
          const [u, v] = xy(x, y, 18 + ((17 * k) % 42), k * 86)
          return crisp(r(u, v, 2, 2, '#87aeb1'))
        })
      )
    }
    // Dashes connect observations. One sample displacement is not the
    // travelled path, nor does it determine the size of random fluctuations.
    function log(x, y, points, rad = 10) {
      const [endX, endY] = points[points.length - 1]
      return (
        microscope(x, y) +
        g(
          x,
          y,
          points.map(([u, v], j) => (j ? dash(...points[j - 1], u, v, teal, 1.9, '4 3') : '')).join('') +
            points
              .map(([u, v], j) =>
                group(o(u, v, 4, j ? teal : brick, ivory, 1.3), 'data-observation="' + j + '"')
              )
              .join('') +
            grain(endX, endY, rad)
        )
      )
    }
    function impacts(x, y, reverse = false) {
      const dirs = reverse ? [18, 48, 90, 121, 155, 232, 293, 341] : [14, 76, 132, 158, 190, 227, 260, 324]
      return (
        rep(dirs.length, (k) => {
          const at = (d) => xy(x, y, d, dirs[k]),
            z = [7, 6, 7, 6, 6, 7, 6, 6][k]
          return ball(...at(64), z, 'azure') + arrow(...at(55), ...at(29), blue, 1.9, 7)
        }) + grain(x, y, 25)
      )
    }
    function field(i) {
      if (i < 2)
        return (
          txt(180, 24, i ? '取颗粒周围的两个短暂片段' : '取同一个悬浮颗粒的两组连续记录') +
          rep(2, (j) => {
            const x = 90 + j * 180
            return (
              (i
                ? impacts(x, 119, j)
                : log(
                    x,
                    119,
                    j
                      ? [
                          [19, 6],
                          [5, 26],
                          [14, 43],
                          [-17, 28],
                          [-9, 12],
                          [-24, -4],
                          [-5, -8],
                          [12, -33],
                        ]
                      : [
                          [-30, -4],
                          [-47, -24],
                          [-11, -18],
                          [1, -44],
                          [13, -22],
                          [40, -8],
                          [24, -6],
                          [19, 6],
                        ]
                  )) + txt(x, 222, j ? (i ? '后一瞬间' : '后一段') : i ? '前一瞬间' : '前一段', edge)
            )
          }) +
          split(180, 39, 213) +
          txt(
            180,
            253,
            i ? '蓝球表示周围液体分子，图中大小不按比例' : '红点为各段起点，等时记录，虚线只表示先后',
            pine,
            14
          )
        )
      if (i === 2)
        return (
          txt(180, 24, '一对分子　右侧分子受力随间距而变') +
          rep(3, (j) => {
            const y = 71 + 60 * j,
              x = [90, 116, 154][j]
            return (
              ball(32, y, 14, 'azure') +
              ball(x, y, 14, 'azure') +
              dim(32, y + 20, x, y + 20) +
              (j === 1 ? '' : arrow(x + (j ? -15 : 15), y, x + (j ? -49 : 49), y, j ? teal : brick, 2.7, 9)) +
              txt(
                250,
                y + 5,
                ['小于 r₀　斥力占优', '等于 r₀　合力为零', '大于 r₀　引力占优'][j],
                j ? pine : brick,
                15
              )
            )
          }) +
          txt(180, 253, '从两边靠近平衡距离，分子势能都减小', edge, 14)
        )
      const iceGrid = (cx, crystal) =>
        rep(8, (j) => {
          const pos = crystal
            ? [
                [0, -34],
                [29, -17],
                [29, 17],
                [0, 34],
                [-29, 17],
                [-29, -17],
                [0, 0],
                [-55, 0],
              ]
            : [
                [-36, -18],
                [-18, 29],
                [32, -20],
                [-2, 0],
                [7, 34],
                [25, 8],
                [-30, 7],
                [-7, -28],
              ]
          const [x, y] = pos[j]
          return ball(cx + x, 112 + y, 10, 'azure')
        })
      return (
        txt(180, 24, '通常大气压下，冰在熔点熔化') +
        rep(2, (j) => {
          const x = 89 + j * 182
          return (
            lightTable(x - 80, 48, 160, 129) +
            iceGrid(x, j === 0) +
            txt(x, 206, j ? '水　0 ℃' : '冰　0 ℃', edge)
          )
        }) +
        txt(180, 246, '相同个数的分子，排列改变，内能增加', pine, 15)
      )
    }
    fieldFigure(
      'P23-1',
      '从悬浮颗粒的运动到分子间的作用',
      '显微镜跟踪的是悬浮颗粒。相邻两点的间隔时间相同，连线只显示位移，无法还原这段时间内的真实路程。',
      field,
      [
        ['等时记录'],
        [
          '碰撞起因',
          '液体分子在做无规则热运动。很短时间内，来自不同方向的撞击效果不平衡，颗粒的运动状态随之改变。两幅为碰撞示意，微粒和液体分子的实际尺度相差很大。',
        ],
        [
          '距离与势能',
          tex`取其中一对分子，$r_0$ 是平衡距离。从较远处靠近或从较近处分开，直到 $r_0$ 的过程中，合分子力做正功，分子势能减小。$r_0$ 处势能最低。`,
        ],
        [
          '熔化与内能',
          '把大量分子放在一起看，内能同时包括热运动的动能和分子势能。冰熔化时温度不变，分子的平均平动动能不变。吸热使分子排列和相互作用情况改变，内能增大。小球只示意有序程度。',
        ],
      ],
      270
    )

    workFigure(
      'P23-1_0',
      '显微镜跟踪水中的一粒花粉。红点是较早记录的位置，花粉标记末次记录。',
      (i) => {
        const path = [
          [-41, -21],
          [-10, -30],
          [-15, -2],
          [-38, 8],
          [-15, 18],
          [6, -6],
          [31, 1],
          [40, 20],
          [14, 33],
        ]
        return (
          txt(180, 25, '水中的花粉颗粒　显微镜位置记录') +
          log(94, 126, path, 13) +
          (i === 2 ? impacts(268, 126) : readerList(i)) +
          txt(
            180,
            235,
            [
              '为什么不停地改变运动状态？',
              '虚线连接采样点，无法给出实际路径',
              '液体分子的撞击不平衡，图中大小不按比例',
            ][i],
            i === 2 ? pine : edge,
            14
          )
        )
      },
      [
        [
          '认清观察对象',
          '花粉颗粒比单个水分子大得多。这里标出的是同一个颗粒在不同时间的位置，无法直接看到周围水分子的运动。',
        ],
        [
          '放大颗粒周围',
          '右图蓝球代表水分子。它们从各方向撞击花粉颗粒，短时间内撞击效果未必抵消。颗粒的布朗运动间接反映了水分子的热运动。',
        ],
      ],
      251
    )
    function readerList(i) {
      return (
        ball(204, 68, 7, 'ochre') +
        txt(279, 74, '花粉颗粒') +
        dot(204, 113, 5, brick) +
        txt(279, 118, '起点') +
        dash(192, 155, 217, 155, teal, 2) +
        txt(279, 160, '记录顺序') +
        (i ? txt(270, 196, '颗粒含大量分子', brick, 14) : '')
      )
    }

    workFigure(
      'P23-1_1',
      '一定量的理想气体从 27 ℃ 升温到 127 ℃，比较分子的平均平动动能。',
      (i) => {
        return (
          txt(180, 24, '取 0 ℃ ＝ 273 K') +
          rep(2, (j) => {
            const x = 90 + 180 * j,
              T = j ? 400 : 300
            return (
              probePlate(x - 31, 53, 109, T / 500, '', j ? 'clay' : 'azure') +
              txt(x + 34, 85, j ? '127 ℃' : '27 ℃') +
              txt(x + 34, 133, i ? T + ' K' : '？ K', i ? pine : edge, 16) +
              txt(x, 209, j ? '升温后' : '升温前', edge)
            )
          }) +
          arrow(150, 112, 210, 112, teal, 2.3) +
          txt(
            180,
            242,
            i === 2
              ? '相对增加量 ＝ (400 − 300) ÷ 300 ≈ 33.3%'
              : i === 1
                ? '平均平动动能与热力学温度成正比'
                : '两支温标的图示量程均为 0 至 500 K',
            i === 2 ? brick : pine,
            14
          )
        )
      },
      [
        [
          '换成开尔文',
          tex`按题给近似，$27\ ^\circ\mathrm C=300\ \mathrm K$，$127\ ^\circ\mathrm C=400\ \mathrm K$。平均平动动能之比等于绝对温度之比。`,
        ],
        [
          '求增幅',
          tex`以原来的平均平动动能作分母，相对增加量为 $\dfrac{400-300}{300}\times100\%\approx33.3\%$。`,
        ],
      ],
      260
    )

    function steps(i) {
      if (!i)
        return (
          txt(180, 23, '两分子连续靠近　功的单位为 10⁻²¹ J') +
          rep(3, (j) => {
            const y = 61 + j * 63,
              d = [119, 81, 52][j]
            return (
              ball(26, y, 14, 'azure') +
              ball(26 + d, y, 14, 'azure') +
              (j === 0 ? p('M65 53l-5 16m10-16l-5 16', edge, 1.6) : dim(26, y, 26 + d, y)) +
              txt(
                244,
                y + 5,
                ['无穷远　势能为零', '到 r₀　分子力做功 ＋5', '再靠近　克服分子力做功 3'][j],
                edge,
                14
              )
            )
          }) +
          txt(180, 242, '上图只表示位置的先后，间距未按比例', pine, 14)
        )
      const levels = [0, -5, -2],
        x = (j) => 56 + j * 120,
        y = (U) => 59 - U * 25
      return (
        txt(180, 23, '分子势能　单位 10⁻²¹ J') +
        rep(i + 1, (j) => {
          const a = x(j),
            b = y(levels[j])
          return group(
            l(a - 35, b, a + 35, b, j ? teal : edge, 3.4) +
              txt(a, b - 11, String(levels[j]).replace('-', '−'), j ? pine : edge, 16) +
              txt(a, 222, ['无穷远', '平衡距离', '末态'][j], edge) +
              (!j ? '' : arrow(a - 81, y(levels[j - 1]), a - 39, b, j === 1 ? teal : brick, 2.7, 9)),
            'data-potential="' + levels[j] + '"'
          )
        }) +
        txt(
          180,
          254,
          i === 1 ? '第一段分子力做正功，势能减少 5' : '第二段分子力做负功，势能回升 3',
          i === 1 ? pine : brick,
          15
        )
      )
    }
    workFigure(
      'P23-1_2',
      '一对分子从无穷远靠近到平衡距离，再继续靠近。由两段做功求末态势能。',
      steps,
      [
        [
          '先降低',
          tex`从无穷远到 $r_0$，分子力做功 $+5\times10^{-21}\ \mathrm J$。由 $W=-\Delta E_\mathrm p$，势能从零降低到 $-5\times10^{-21}\ \mathrm J$。`,
        ],
        [
          '再升高',
          tex`“克服分子力做功 3”表示第二段分子力做功为负。势能增加 $3\times10^{-21}\ \mathrm J$，末态势能为 $(-5+3)\times10^{-21}\ \mathrm J$。`,
        ],
      ],
      271
    )

    // The curve is magnified near the potential minimum. The broken
    // abscissa omits distant separations, with a common vertical scale.
    function pairArc(i) {
      const potential = (x) => (x ** -6 - 1) ** 2 - 1,
        initial = potential(8)
      const turn = (1 + Math.sqrt(1 + initial)) ** (-1 / 6)
      const y = (u) => 72 - u * 108
      const x = (q) => 43 + (q - 0.87) * 215,
        far = (q) => 291 + (q - 7.8) * 107
      const fn = (q) => [x(q), y(potential(q))],
        rhs = (q) => [far(q), y(potential(q))]
      const min = x(1)
      return (
        txt(180, 22, '一对分子从远处静止释放，向左读图') +
        arrow(35, 200, 35, 34, ink, 1.55, 7) +
        txt(19, 48, '势能', edge, 14) +
        l(35, 200, 263, 200, ink, 1.5) +
        arrow(281, 200, 339, 200, ink, 1.55, 7) +
        p('M265 205l6-10m0 10l6-10', ink, 1.65) +
        rep(2, (j) => l(j ? 282 : 35, y(initial), j ? 329 : 261, y(initial), i ? plum : line, 1.55, '5 4')) +
        curve(fn, 0.882, 1.88, gray, 2.4, 180) +
        curve(rhs, 7.76, 8.1, gray, 2.4) +
        o(...rhs(8), 4, ivory, brick, 1.7) +
        txt(far(8), 54, '初态', edge, 14) +
        dash(min, 180, min, 201, edge, 1.5) +
        txt(min, 222, 'r₀', edge, 16) +
        txt(338, 222, 'r', edge) +
        (i
          ? txt(185, 56, '总能量', plum, 14) +
            (i < 3
              ? curve(fn, 1, 1.88, teal, 3.1, 135) + arrow(235, 116, 133, 116, teal, 2.25)
              : curve(fn, turn, 1, brick, 3.1, 75) + o(...fn(turn), 5, ivory, brick, 2.4)) +
            (i === 2 ? dim(min, y(initial), min, y(-1), brick) + txt(177, 158, '总动能最大', brick, 16) : '')
          : '') +
        txt(
          180,
          252,
          [
            '横轴断口略去一段较远的间距',
            '引力占优，靠近时势能减小，总动能增加',
            '平衡距离处分子势能最低',
            '斥力占优，继续靠近时总动能减至零',
          ][i],
          i === 3 ? brick : pine,
          14
        )
      )
    }
    workFigure(
      'P23-1_3',
      '两分子从远处静止释放。平衡距离处势能最低，继续靠近时势能陡升。',
      pairArc,
      [
        [
          '引力段',
          tex`系统只有分子力做功，总动能与势能之和守恒。在 $r>r_0$ 的靠近过程中，分子力做正功，曲线向左下方延伸，势能降低。`,
        ],
        [
          '越过最低点',
          tex`在 $r=r_0$ 处势能最小。能量水平线到曲线的竖直距离最大，因此总动能最大。合力为零的瞬间，速度仍然不为零。`,
        ],
        [
          '找到转折点',
          tex`在 $r<r_0$ 的继续靠近阶段，斥力占优，分子力做负功。左侧圆点标出首次最近距离。总动量为零，两个分子此刻都瞬时静止，势能恢复到初值。`,
        ],
      ],
      268
    )

    function compareGrains(i) {
      const large = [
        [-19, -6],
        [-16, 13],
        [6, 19],
        [-1, 7],
        [13, -8],
        [0, -6],
        [-3, -15],
      ]
      const small = [
        [-37, 17],
        [-5, 13],
        [-20, -25],
        [1, -37],
        [33, -13],
        [2, -4],
        [28, 25],
      ]
      return (
        rep(2, (j) => {
          const x = 90 + j * 180
          return (
            txt(x, 24, i === 2 ? (j ? '较高温度' : '较低温度') : j ? '乙　小颗粒' : '甲　大颗粒') +
            (i === 2
              ? microscope(x, 121) +
                rep(9, (k) => {
                  const dx = j
                    ? [13, 11, 24, 14, 20, 11, 22, 16, 14][k]
                    : [11, 12, 10, 13, 11, 10, 12, 12, 10][k]
                  const a = k * 40 + 10,
                    u = xy(x, 121, 38, a)
                  const [px, py] = xy(
                    ...u,
                    dx,
                    a +
                      (j
                        ? [135, 330, 145, 90, 60, 175, 65, 85, 30]
                        : [135, 330, 145, 90, 110, 115, 65, 85, 30])[k]
                  )
                  return group(
                    l(...u, px, py, teal, 2.4) + dot(...u, 2.9, brick) + grain(px, py, 7),
                    'data-displacement="' + dx + '"'
                  )
                })
              : log(x, 121, j ? small : large, j ? 7 : 15)) +
            txt(x, 218, i === 2 ? '红点是起点' : '水温相同', edge)
          )
        }) +
        split(180, 16, 213) +
        txt(
          180,
          250,
          i === 0
            ? '乙的布朗运动较明显，虚线是等时记录'
            : i === 1
              ? '粒径不同，不能用运动强弱反推两杯水的温差'
              : '同材质、同粒径，比较大量等时位移的平方均值',
          pine,
          14
        )
      )
    }
    workFigure(
      'P23-1_4',
      '两杯同温的水。乙杯中同材质的颗粒比较小，布朗运动更明显。',
      compareGrains,
      [
        [
          '排查干扰',
          '两杯水温度相同，水分子的平均平动动能相同。颗粒大小会影响布朗运动的明显程度，不可据此判断乙杯水分子的平均平动动能更大。',
        ],
        [
          '重做对照',
          '保持颗粒材质、粒径和采样时间间隔相同。取同一批颗粒分置于两份不同温度的水中并恒温，排除对流。比较大量等时位移的平方平均值，减小偶然波动的影响。',
        ],
      ],
      267
    )
  }

  {
    // A smooth outline on a square measuring frame. The same outline is
    // scaled about its centre, keeping area ratios exact between trials.
    function tray(x, y, w, h) {
      return (
        panel(x - 9, y - 9, w + 18, h + 18, 'sand', 5) +
        crisp(
          chip(x - 4, y - 4, w + 8, h + 8, ink) +
            r(x, y, w, h, '#cceae8') +
            r(x + 2, y + 1, w - 4, 2, white) +
            r(x + 2, y + 3, 2, h - 7, ivory) +
            r(x + 4, y + h - 3, w - 6, 2, '#68abc2') +
            r(x + w - 3, y + 2, 2, h - 5, '#68abc2') +
            rep(2, (k) => rep(2, (j) => screw(x - 5 + k * (w + 10), y - 5 + j * (h + 10))))
        ) +
        rep(34, (k) => dot(x + 6 + ((k * 97) % (w - 13)), y + 7 + ((k * 11) % (h - 15)), 1, '#6ea99f'))
      )
    }
    function slick(cx, cy, scale, outer = false, excess = false) {
      const outline =
        'M-61 -2 C-65 -25 -48 -40 -31 -37 Q-21 -54 18 -44 ' +
        'C36 -46 60 -26 53 -15 C71 5 52 38 33 35 Q11 58 -20 42 ' +
        'C-43 53 -62 26 -54 14 Q-60 9 -61 -2Z'
      const body =
        p(
          outline,
          outer ? brick : '#925625',
          outer ? 2 : 2.5,
          outer ? (excess ? '#ffae78' : 'none') : '#ffdd85',
          outer ? '5 4' : 'none'
        ) +
        (outer
          ? ''
          : p('M-54 -11 Q-50 -32 -34 -31 M-24 -36 Q-9 -44 14 -39', ivory, 3.5) +
            p('M42 28 Q55 14 52 4 M6 41 L21 37', honey, 4) +
            crisp(rep(7, (j) => r(-44 + 13 * j, 17 - ((3 * j * j) % 37), 4, 3, '#e59640'))))
      return group(
        g(cx, cy, body, 0, scale),
        'data-oil-scale="' + scale + '" data-boundary="' + (outer ? 'outer' : 'actual') + '"'
      )
    }
    function drop(x, y, z = 1, kind = 'azure') {
      const [wall, dark, main, bright, gloss] = pal(kind)
      return group(
        g(
          x,
          y,
          crisp(
            f('M-1 -10h2v3h2v3h2v2h2v7h-2v2h-3v1h-5v-1h-2v-2h-2v-7h2v-2h2v-3h2Z', wall) +
              r(-3, -4, 6, 10, dark) +
              r(-5, -1, 10, 5, dark) +
              r(-1, -7, 2, 3, dark) +
              r(-4, 0, 7, 4, main) +
              r(-2, -3, 4, 8, main) +
              r(-3, -1, 4, 4, bright) +
              r(-3, -1, 2, 2, gloss)
          ),
          0,
          z
        ),
        'data-drop="' + kind + '"'
      )
    }
    // Side elevations are magnified vertically. The spheres represent
    // effective molecular diameters in the simplified school model.
    function film(x, y, n, layers = 1, d = 18) {
      return group(
        panel(x - 6, y + 27, d * n + 12, 9, 'slate', 3) +
          crisp(
            r(x, y, d * n, 27, '#88c9da') +
              r(x, y, d * n, 2, ink) +
              r(x, y + 3, d * n, 3, '#cdffff') +
              rep(n, (k) => r(x + 3 + k * d, y + 10 + (k % 3) * 4, 6, 2, '#a9e3e5'))
          ) +
          rep(n, (k) => rep(layers, (j) => ball(x + (k + 0.5) * d, y - (j + 0.5) * d, d / 2, 'ochre'))),
        'data-layer-count="' + layers + '" data-column-count="' + n + '"'
      )
    }
    function field(i) {
      if (!i)
        return (
          txt(180, 22, '俯视水面　量出铺开后油膜的面积') +
          tray(18, 55, 170, 145) +
          slick(103, 127, 1.27) +
          grid(23, 62, 160, 130, 10, 10, '#39696263') +
          drop(274, 68, 2.3, 'azure') +
          txt(274, 115, '一滴溶液') +
          arrow(274, 125, 274, 150, edge, 2.1) +
          txt(274, 173, '取纯油酸体积', brick, 14) +
          txt(274, 197, '2 × 10⁻¹¹ m³', ink, 16) +
          txt(180, 247, '本例测得油膜面积 S ＝ 0.04 m²', pine, 15)
        )
      if (i === 1)
        return (
          txt(180, 23, '侧视　把分子近似看成紧密排列的小球') +
          txt(161, 74, '铺成单分子层', brick, 16) +
          film(17, 139, 12, 1, 24) +
          dim(316, 115, 316, 139, brick) +
          txt(333, 134, 'd', brick, 18) +
          txt(162, 201, '水面以下', blue, 14) +
          txt(180, 245, '膜的体积 ≈ 面积 S × 一层的厚度 d', pine, 15)
        )
      if (i === 2)
        return (
          txt(180, 24, '截取铺开的一小段　厚度已放大') +
          film(36, 106, 15) +
          dim(315, 88, 315, 106, brick) +
          txt(332, 102, 'd', brick, 17) +
          txt(180, 181, 'd ≈ (2 × 10⁻¹¹ m³) ÷ (0.04 m²)', ink, 17) +
          txt(180, 222, '＝ 5 × 10⁻¹⁰ m ＝ 0.5 nm', brick, 17)
        )
      return (
        txt(180, 22, '同样多的纯油酸，局部重叠会怎样？') +
        rep(2, (j) => {
          const x = 92 + j * 176
          return (
            txt(x, 65, j ? '两层堆叠' : '紧密单层') +
            film(x - (j ? 36 : 72), 136, j ? 4 : 8, j ? 2 : 1) +
            txt(x, 205, j ? '覆盖面积较小' : '充分铺展', j ? brick : pine, 14)
          )
        }) +
        split(180, 44, 214) +
        txt(180, 248, '仍按单层计算，就会高估分子大小', brick, 15)
      )
    }
    fieldFigure(
      'P23-2',
      '用薄膜的面积和厚度估算分子大小',
      tex`一滴溶液中只有纯油酸的体积计入油膜。这里取 $V_{\text{纯}}=2\times10^{-11}\ \mathrm{m^3}$，铺展后量出膜的面积。左图只示意描边，方格未标比例。`,
      field,
      [
        ['体积与面积'],
        [
          '从侧面看',
          '设溶剂已经挥发，油酸分子紧密铺成一层。把油膜看成厚度近似均匀的薄片，这一层的厚度就能估计分子沿膜厚方向的大小。小球只表示等效尺寸。',
        ],
        [
          '估算数量级',
          tex`由 $d\approx V_{\text{纯}}/S$，体积单位 $\mathrm{m^3}$ 除以面积单位 $\mathrm{m^2}$，得到长度单位 $\mathrm m$。这次估计为 $0.5\ \mathrm{nm}$。`,
        ],
        [
          '检验模型',
          '比较同样多的分子。若没有充分铺展，部分区域形成多层，同样体积的油酸覆盖的面积就偏小。右图以两层为例，此时算出的是整片膜的厚度。',
        ],
      ],
      265
    )

    workFigure(
      'P23-2_0',
      '黄区为实际油膜。描下的虚线在油膜边缘之外。',
      (i) => {
        return (
          txt(180, 23, '水面俯视图　同一滴油酸溶液') +
          tray(20, 54, 170, 145) +
          slick(105, 126, 1.28, true, i > 0) +
          slick(105, 126, 1) +
          dash(240, 63, 307, 63, brick, 2.4, '6 4') +
          txt(274, 88, '描出的边界', brick, 15) +
          r(239, 111, 69, 9, '#ffdd85') +
          txt(274, 144, '实际油膜') +
          (i ? txt(274, 188, i === 1 ? '多算了外圈' : '分母偏大', brick, 15) : '') +
          txt(
            180,
            244,
            i === 2
              ? '纯油酸体积不变，估计的直径偏小'
              : i === 1
                ? '描出的面积 S 比实际偏大'
                : '由图中描边得到的直径会怎样？',
            i === 2 ? brick : pine,
            15
          )
        )
      },
      [
        ['找出错圈部分', '虚线与油膜之间的橙色区域本来没有油酸，描边时却把它算进了面积。'],
        [
          '固定纯油酸体积',
          tex`$d\approx\dfrac{V_{\text{纯}}}{S}$。同一滴中纯油酸的体积没有变，分母 $S$ 偏大，所以估计出的直径偏小。`,
        ],
      ],
      261
    )

    workFigure(
      'P23-2_1',
      '五行十列共 50 滴溶液，合计 1.0 mL。油酸体积分数为 0.10%。',
      (i) => {
        return (
          txt(180, 24, '油酸体积分数　0.10%') +
          measure(46, 171, 40, 128, 1, 1.25, '', '#9dd9e3') +
          txt(46, 201, '1.0 mL', edge) +
          arrow(84, 117, 116, 117, teal, 2.6, 10) +
          panel(127, 43, 215, 135, 'slate', 4) +
          chip(132, 48, 205, 125, '#e7f3f3') +
          rep(50, (k) =>
            drop(143 + 20.3 * (k % 10), 65 + 23 * Math.floor(k / 10), 1, k === 49 && i ? 'ochre' : 'azure')
          ) +
          (i ? o(143 + 20.3 * 9, 157, 10.6, 'none', brick, 1.7) : '') +
          txt(234, 201, i ? '每滴溶液 0.020 mL' : '50 滴溶液', i ? pine : edge) +
          txt(
            180,
            242,
            i === 2
              ? '每滴纯油酸　0.020 × 0.001 ＝ 2.0 × 10⁻⁵ mL'
              : i === 1
                ? '先把总体积均分为 50 份'
                : '每滴溶液中含多少纯油酸？',
            i === 2 ? brick : ink,
            14
          )
        )
      },
      [
        [
          '均分体积',
          tex`按平均每滴估算。每滴溶液体积为 $\dfrac{1.0}{50}\ \mathrm{mL}=0.020\ \mathrm{mL}$。右下角只标出其中一滴，颜色不表示成分。`,
        ],
        [
          '只取油酸',
          tex`$0.10\%=0.001$。一滴中所含纯油酸体积为 $0.020\times0.001\ \mathrm{mL}=2.0\times10^{-5}\ \mathrm{mL}$。`,
        ],
      ],
      260
    )

    function paper(i) {
      const x = 17,
        y = 55,
        d = 5.3,
        w = 40 * d,
        h = 20 * d
      return (
        txt(180, 24, '纯油酸　0.00003 cm³') +
        group(
          panel(x - 7, y - 7, w + 14, h + 14, 'sand', 3) +
            r(x, y, w, h, '#ffe19c') +
            grid(x, y, w, h, d, d, '#ae8e54') +
            rep(5, (j) => l(x + j * 10 * d, y, x + j * 10 * d, y + h, ink, 1.65)) +
            rep(3, (j) => l(x, y + j * 10 * d, x + w, y + j * 10 * d, ink, 1.65)) +
            (i ? r(x, y, d, d, brick) : ''),
          'data-grid-columns="40" data-grid-rows="20"'
        ) +
        txt(123, 195, '800 格等面积重排', edge, 15) +
        txt(296, 61, '一格放大', edge, 14) +
        r(270, 80, 52, 52, '#ffe19c') +
        p('M270 80h52v52h-52Z', ink, 1.7) +
        dim(270, 143, 322, 143, brick) +
        txt(296, 167, i ? '0.5 cm' : '5 mm', brick, 15) +
        (i ? txt(296, 195, '0.25 cm²', ink, 15) : '') +
        txt(
          180,
          234,
          i === 2
            ? '厚度　1.5 × 10⁻⁷ cm ＝ 1.5 nm'
            : i === 1
              ? '总面积　800 × 0.25 cm² ＝ 200 cm²'
              : '方格描边后的总面积相当于 800 个完整小格',
          i === 2 ? brick : pine,
          14
        )
      )
    }
    workFigure(
      'P23-2_2',
      '把油膜面积等效拼成 40 列 20 行小格。每小格边长为 5 mm。',
      paper,
      [
        [
          '边长要平方',
          tex`粗线将 800 格分成 8 块，每块 $10\times10$ 格。小格边长 $0.5\ \mathrm{cm}$，面积为 $0.25\ \mathrm{cm^2}$，所以 $S=200\ \mathrm{cm^2}$。`,
        ],
        [
          '厘米换成纳米',
          tex`$d=\dfrac{3.0\times10^{-5}}{200}\ \mathrm{cm}=1.5\times10^{-7}\ \mathrm{cm}$。再用 $1\ \mathrm{cm}=10^7\ \mathrm{nm}$ 换算。`,
        ],
      ],
      251
    )

    function block(x, y, d) {
      const top = d / 2
      return group(
        p(`M${x} ${y}h${d}v${d}h-${d}Z`, ink, 1.35, '#73cbd0') +
          p(`M${x} ${y}l${top} -${top}h${d}l-${top} ${top}Z`, ink, 1.35, '#c5f2eb') +
          p(`M${x + d} ${y}l${top} -${top}v${d}l-${top} ${top}Z`, ink, 1.35, '#3c8194') +
          crisp(r(x + 2, y + 2, d - 4, 2, white) + r(x + 2, y + 2, 2, d * 0.5, '#b1fbf5')),
        'data-cube-edge="' + d + '"'
      )
    }
    function volume(i) {
      const gas = i === 3
      const packed = (x, y) =>
        rep(3, (k) =>
          rep(3, (j) => rep(3, (u) => block(x + 10 * (2 - k) + 20 * u, y - 10 * (2 - k) + 20 * (2 - j), 20)))
        )
      return (
        txt(
          180,
          22,
          gas
            ? '低压气体　截取一个平面内的示意区域'
            : i
              ? '紧密排列的立方体模型'
              : '液体　M ＝ 60 g/mol　ρ ＝ 0.8 g/cm³'
        ) +
        (gas
          ? lightTable(16, 51, 328, 134) +
            rep(5, (k) => block(59 + 51 * k, 95 + [4, 35, -17, 42, 10][k], 10)) +
            txt(180, 216, '平均每个分子分到的空间包含大量空隙', brick, 15)
          : packed(43, 95) +
            arrow(144, 116, 191, 116, teal, 2.2, 10) +
            block(223, 96, 58) +
            dim(223, 166, 281, 166, brick) +
            txt(252, 187, 'd', brick, 17) +
            txt(83, 191, '局部放大', edge, 14) +
            txt(
              180,
              221,
              i === 0
                ? '阿伏加德罗常数　6.0 × 10²³ mol⁻¹'
                : i === 1
                  ? '摩尔体积　75 cm³/mol'
                  : '单个分子　1.25 × 10⁻²⁸ m³',
              ink,
              16
            )) +
        txt(
          180,
          251,
          !i
            ? '一个小立方体的边长约为多少？'
            : i === 1
              ? '把一摩尔液体的体积均分给所有分子'
              : i === 2
                ? '开立方　d ＝ 5.0 × 10⁻¹⁰ m'
                : '只能据此估计分子间距的数量级',
          i > 1 ? brick : pine,
          15
        )
      )
    }
    workFigure(
      'P23-2_3',
      '按紧密堆积的小立方体估计液体分子边长，并考察气态情形。',
      volume,
      [
        [
          '从一摩尔到一个',
          tex`$V_m=\dfrac M\rho=75\ \mathrm{cm^3/mol}$，以立方米为体积单位，单个分子平均占据体积为 $\dfrac{75\times10^{-6}}{6.0\times10^{23}}\ \mathrm{m^3}$。`,
        ],
        [
          '体积开立方',
          tex`小立方体边长满足 $d^3=1.25\times10^{-28}\ \mathrm{m^3}=125\times10^{-30}\ \mathrm{m^3}$，所以 $d=5.0\times10^{-10}\ \mathrm m$。`,
        ],
        [
          '检查气态条件',
          tex`低压气体的分子相距很远，$V_m/N_A$ 包含大量空隙。小方块示意分子所处的位置，不能把平均占据空间当成分子自身的体积。`,
        ],
      ],
      267
    )

    workFigure(
      'P23-2_4',
      '同一溶液，一滴铺开到 240 cm²，另一次两滴总共铺开到 400 cm²。',
      (i) => {
        return (
          rep(2, (j) => {
            const x = 91 + 178 * j,
              area = j ? 400 : 240
            return (
              rep(1 + j, (k) => drop(x + (k - j / 2) * 23, 24, 1.07)) +
              tray(x - 71, 58, 142, 100) +
              slick(x, 108, 0.76 * Math.sqrt(area / 240)) +
              txt(x, 194, area + ' cm²', edge, 16) +
              txt(x, 222, !i ? (j ? '两滴' : '一滴') : j ? '2V ÷ 400' : 'V ÷ 240', i ? pine : ink, 16)
            )
          }) +
          split(180, 11, 222) +
          txt(
            180,
            255,
            !i
              ? '两次按同样的单层模型估算'
              : i === 1
                ? 'V 表示一滴中纯油酸的体积，单位 cm³'
                : '第二次与第一次之比　2 × 240 ÷ 400 ＝ 1.20',
            i === 2 ? brick : pine,
            14
          )
        )
      },
      [
        [
          '分开写厚度',
          tex`第一片膜用一滴，第二片用两滴。取 $V$ 为每滴中纯油酸体积的数值，统一用厘米制，有 $d_1=V/240$，$d_2=2V/400$。`,
        ],
        [
          '先约去体积',
          tex`$\dfrac{d_2}{d_1}=\dfrac{2V/400}{V/240}=1.20$。两次估算不一致，应先检查铺展是否充分、膜是否为单层等条件。`,
        ],
      ],
      272
    )
  }

  // A counted sample, always drawn at the stated gas depth. The
  // drawing uses equal representative portions rather than true sizes.
  function swarm(cx, base, w, depth, n, kind = 'azure') {
    const cols = Math.max(1, Math.round(Math.sqrt((n * w) / depth))),
      rows = Math.ceil(n / cols)
    const gap = Math.min((w - 12) / cols, (depth - 8) / rows)
    return group(
      rep(n, (k) => {
        const row = Math.floor(k / cols),
          leftover = Math.min(cols, n - row * cols)
        const u = ((k % cols) + 0.5 + 0.13 * Math.cos(23 * k + 4)) / leftover
        const v = (row + 0.5 + 0.17 * Math.cos(43 * k - 3)) / rows
        return ball(
          cx + (u - 0.5) * (w - 12),
          base - depth + 5 + v * (depth - 10),
          Math.min(5.9, gap * 0.32),
          kind
        )
      }),
      'data-gas-count="' + n + '"'
    )
  }
  function thermalBath(x, y, w, height, waterline) {
    return crisp(
      chip(x - 4, y + height - 1, w + 8, 9, ink) +
        r(x, y, w, height, '#f7f9ef') +
        r(x, waterline, w, y + height - waterline, '#bce3df') +
        r(x, waterline, w, 2, blue) +
        r(x, waterline + 2, w, 1.5, white) +
        r(x + 2, waterline + 6, w - 4, 6, '#d0f2ea') +
        rep(2, (k) => {
          const x0 = x - 4 + k * (w + 1)
          return (
            r(x0, y, 7, height + 3, ink) +
            r(x0 + 1, y, 5, height + 2, '#70a8b3') +
            r(x0 + 2, y, 2, height + 2, white) +
            r(x0 - 2, y, 11, 4, ink) +
            r(x0 - 1, y + 1, 9, 1, white)
          )
        }) +
        r(x + 3, y + height, w - 6, 3, '#5694a9')
    )
  }

  {
    function comparison(cx, base, depth, temp, press, moving, title, n = 12) {
      const w = 95,
        hot = temp > 300
      return (
        txt(cx, 22, title) +
        tank(
          cx,
          base,
          w,
          depth,
          moving ? 116 : depth,
          n ? swarm(cx, base, w, depth, n, hot ? 'clay' : 'azure') : '',
          moving,
          hot ? '#fee8d3' : ice
        ) +
        txt(cx, base + 36, temp + ' K', edge, 15) +
        txt(cx, base + 62, press, pine, 15)
      )
    }
    function field(i) {
      if (i === 3)
        return (
          txt(180, 25, '先查质量有没有改变') +
          strip(
            13,
            42,
            334,
            [
              ['记录', 'p/kPa', 'V/L', 'T/K', 'pV/T'],
              ['初态', '90', '2.0', '300', '0.60'],
              ['密闭升温', '120', '2.0', '400', '0.60'],
              ['放气后', '60', '2.0', '400', '0.30'],
            ],
            [88, 64, 52, 55, 75],
            (r, c) => r > 0 && c === 4,
            35
          ) +
          txt(180, 211, 'p 取绝对压强　末列单位 kPa·L/K', edge, 14) +
          txt(180, 245, '同一刚性罐，放气后分子数减半', brick, 15)
        )
      const moving = i === 2,
        depth = moving ? 112 : 84
      return (
        comparison(90, 167, 84, 300, '90 kPa', moving, '升温前') +
        comparison(
          270,
          167,
          depth,
          400,
          moving ? '90 kPa' : i ? '120 kPa' : '？ kPa',
          moving,
          moving ? '等压膨胀' : '刚性罐升温'
        ) +
        arrow(150, 126, 210, 126, teal, 2.6) +
        (moving ? dash(215, 83, 326, 83, plum, 1.7) : '') +
        txt(
          180,
          261,
          ['27 ℃ 升至 127 ℃，保持密闭', '体积不变，绝对压强变为原来的 4/3', '外载不变，体积变为原来的 4/3'][
            i
          ],
          pine,
          15
        )
      )
    }
    fieldFigure(
      'P24-1',
      '升温时，气体压强和体积如何变化',
      tex`同一份理想气体。每个小球代表同样多的分子，颜色区分温度。图中用绝对压强。取 $T/\mathrm K\approx t/{}^\circ\mathrm C+273$，先把温度换成开尔文。`,
      field,
      [
        ['刚性罐'],
        [
          '等容升温',
          tex`容积不变，分子数密度不变，升温使分子的平均平动动能增大，气压升高。由 $p/T$ 不变，得 $p_2=90\times\dfrac{400}{300}\ \mathrm{kPa}=120\ \mathrm{kPa}$。`,
        ],
        [
          '换成自由活塞',
          tex`紫虚线表示初始高度。若活塞缓慢上升，无摩擦且外载不变，气体压强不变。此时 $V/T$ 不变，气柱高度随温度由 3 份变为 4 份。`,
        ],
        [
          '放掉部分气体',
          tex`$pV=nRT$，所以 $pV/T$ 直接反映气体的物质的量。最后一行与上一行比较，体积与温度相同，绝对压强只有一半，气体的物质的量也只有一半。`,
        ],
      ],
      279
    )

    workFigure(
      'P24-1_0',
      '同一份理想气体在温度保持不变时被缓慢压缩。',
      (i) => {
        return (
          rep(2, (j) => {
            const x = 90 + 180 * j,
              d = j ? 58 : 116
            return (
              txt(x, 24, j ? '压缩后' : '压缩前') +
              tank(x, 194, 107, d, 124, swarm(x, 194, 107, d, 12)) +
              (i === 2
                ? l(x - 22, 231, x + 22, 231, brick, 3.5) +
                  rep(j ? 4 : 2, (k) => {
                    const u = x + (k - (j ? 1.5 : 0.5)) * 12
                    return arrow(u, 210, u, 229, brick, 1.85, 6)
                  })
                : '') +
              txt(x, i === 2 ? 255 : 231, '温度相同', edge)
            )
          }) +
          arrow(151, 136, 209, 136, teal, 2.6) +
          txt(
            180,
            i === 2 ? 287 : 263,
            [
              '图中小球只表示分子数的相对多少',
              '相同体积内，压缩后含有更多分子',
              '红色箭头示意等时内相同面积上的撞击',
            ][i],
            i === 2 ? brick : pine,
            14
          )
        )
      },
      [
        [
          '比较数密度',
          '封闭压缩时分子总数没变。温度相同，平均平动动能相同。体积缩小后，单位体积内含有更多分子。',
        ],
        [
          '比较器壁受力',
          '只比较两条红线所标的同样大小的壁面。压缩后相同时间内该处受到的碰撞更多，壁面单位面积所受的平均压力增大。箭头只示意撞击频率的高低。',
        ],
      ],
      304
    )

    workFigure(
      'P24-1_1',
      '两只压力表都以大气压为零。容器内气温从 300 K 升至 360 K，初始表压为 50 kPa。',
      (i) => {
        return (
          txt(180, 23, '大气压 100 kPa　压力表量程 0 至 100 kPa', ink, 14) +
          rep(2, (j) => {
            const x = 90 + j * 180,
              unknown = j && i < 2
            return (
              (unknown
                ? o(x, 87, 40, ivory, edge, 2.1) + txt(x, 95, '？', edge, 22)
                : gauge(x, 87, 40, j ? 0.8 : 0.5, j)) +
              txt(x, 153, j ? '360 K' : '300 K', edge, 16) +
              txt(x, 184, i ? (j ? '绝对压强 180 kPa' : '绝对压强 150 kPa') : '绝对压强 ？', pine, 15) +
              txt(
                x,
                216,
                j ? (i === 2 ? '表压 80 kPa' : '表压 ？') : '表压 50 kPa',
                j && i === 2 ? brick : ink,
                16
              )
            )
          }) +
          split(180, 49, 220) +
          txt(
            180,
            253,
            ['刚性密闭容器　体积保持不变', '绝对压强与开尔文温度成正比', '从末态绝对压强中减去大气压'][i],
            edge,
            15
          )
        )
      },
      [
        [
          '加上大气压',
          tex`初态绝对压强 $p_1=100+50=150\ \mathrm{kPa}$。等容升温得 $p_2=150\times\dfrac{360}{300}\ \mathrm{kPa}=180\ \mathrm{kPa}$。`,
        ],
        [
          '还原压力表示数',
          tex`压力表读数是内外压强之差，末表压为 $180-100=80\ \mathrm{kPa}$。将表压直接按温度倍数放大，会遗漏大气压部分。`,
        ],
      ],
      272
    )

    function bubble(x, y, V) {
      const R = 12 * Math.cbrt(V)
      return group(
        o(x, y, R, '#e4fcf1', blue, 1.95) +
          arc(x, y, R - 4, 180, 258, white, 3) +
          arc(x, y, R - 3, 6, 105, '#87ccd1', 3) +
          dot(x + R / 4, y + R / 5, 2.2, white),
        'data-bubble="' + V + '"'
      )
    }
    workFigure(
      'P24-1_2',
      '气泡从水下 10 m 缓慢上升至水面下方。忽略表面张力和气体交换。',
      (i) => {
        return (
          txt(180, 25, '水面大气压 1.0 × 10⁵ Pa') +
          thermalBath(17, 51, 128, 162, 67) +
          dim(36, 67, 36, 182, blue) +
          label(38, 131, '10 m', blue, 14) +
          bubble(79, 182, 3) +
          (i === 2 ? bubble(103, 101, 6.3) : txt(103, 103, '？', blue, 21)) +
          arrow(82, 153, 90, 132, blue, 2.1) +
          txt(250, 65, '接近水面　294 K', edge, 15) +
          txt(250, 96, i ? '1.0 × 10⁵ Pa' : '压强 ？', ink, 16) +
          txt(250, 123, i === 2 ? '6.3 cm³' : '体积 ？', i === 2 ? brick : ink, 16) +
          txt(250, 162, '深处　280 K', edge, 15) +
          txt(250, 190, i ? '2.0 × 10⁵ Pa' : '压强 ？', ink, 16) +
          txt(250, 216, '3.0 cm³', ink, 16) +
          txt(
            180,
            250,
            i === 2 ? '气泡半径按体积的立方根缩放，水深另计' : '水深从自由液面算起，气泡已放大',
            pine,
            14
          )
        )
      },
      [
        [
          '分别列两处压强',
          tex`深处气压为 $p_0+\rho gh=2.0\times10^5\ \mathrm{Pa}$。接近水面时，水柱高度趋近零，气压接近大气压。两处都用绝对压强。`,
        ],
        [
          '同时换算温度与压强',
          tex`气体的量不变。$V_2=3.0\times\dfrac{2.0}{1.0}\times\dfrac{294}{280}\ \mathrm{cm^3}=6.3\ \mathrm{cm^3}$。升温和降压都使气泡体积增大。`,
        ],
      ],
      267
    )

    function vent(i) {
      if (i === 3)
        return (
          txt(180, 24, '单独跟踪放出的那一半气体') +
          rep(2, (j) => {
            const x = 93 + j * 174,
              w = 97,
              h = j ? 108 : 72
            return (
              tank(x, 169, w, h, h, swarm(x, 169, w, h, 6, j ? 'azure' : 'clay'), false, j ? ice : warm) +
              txt(x, 206, j ? '100 kPa　300 K' : '180 kPa　360 K', edge, 15) +
              txt(x, 232, j ? '3.0 L' : '2.0 L', j ? brick : ink, 17)
            )
          }) +
          arrow(151, 115, 203, 115, teal, 2.4) +
          txt(180, 265, '左图用与余气同量、同状态的气体作参照', pine, 14)
        )
      return (
        txt(180, 23, '同一只刚性瓶　容积 2.0 L') +
        rep(2, (j) => {
          const x = 91 + 178 * j
          return (
            tank(
              x,
              139,
              107,
              76,
              76,
              !i ? txt(x, 108, '气体', edge, 15) : swarm(x, 139, 107, 76, j ? 6 : 12, j ? 'clay' : 'azure'),
              false,
              j ? warm : ice
            ) +
            txt(x, 179, j ? '180 kPa　360 K' : '300 kPa　300 K', ink, 15) +
            txt(x, 211, i ? (j ? 'p/T ＝ 0.50' : 'p/T ＝ 1.00') : j ? '放气后关阀' : '放气前', edge, 15)
          )
        }) +
        arrow(151, 96, 209, 96, teal, 2.6) +
        txt(
          180,
          256,
          !i
            ? '气体的物质的量如何比较？'
            : i === 1
              ? 'p/T 的单位为 kPa/K，数值减半'
              : '瓶内剩下一半，另有 50% 已放出',
          i === 2 ? brick : pine,
          15
        )
      )
    }
    workFigure(
      'P24-1_3',
      '同一刚性瓶放气前后的温度、压强和容积。',
      vent,
      [
        [
          '定容比较',
          tex`两次气体的量不同，都有 $n=pV/(RT)$。同一刚性瓶的容积不变，所以物质的量之比等于两次 $p/T$ 的比。`,
        ],
        [
          '分清剩余与放出',
          tex`小球代表等量气体。剩余比例为 $(180/360)/(300/300)=0.50$，放出的比例也为 $50\%$。`,
        ],
        [
          '换算放出部分',
          tex`放出量恰好等于剩余量。把同量气体从瓶内末态换算到目标状态，体积为 $2.0\times\dfrac{180}{100}\times\dfrac{300}{360}\ \mathrm L=3.0\ \mathrm L$。左侧是作为计算起点的等效状态。`,
        ],
      ],
      283
    )

    workFigure(
      'P24-1_4',
      '两个刚性罐的容积分别为 3 L 与 1 L。开始时右罐已抽成真空，随后打开连接阀。',
      (i) => {
        return (
          txt(180, 22, i ? '打开阀门，两罐达到共同末态' : '打开阀门之前') +
          panel(176, 104, 108, 14, 'slate', 3) +
          r(181, 109, 98, 4, i ? '#ffdb98' : '#d7e4de') +
          panel(217, 94, 22, 31, i ? 'jade' : 'clay') +
          (i
            ? r(210, 108, 36, 6, ink) + r(211, 109, 34, 3, mint)
            : r(225, 90, 6, 37, ink) + r(226, 91, 3, 35, orange)) +
          tank(
            98,
            167,
            153,
            112,
            112,
            swarm(98, 167, 153, 112, i ? 9 : 12, i ? 'clay' : 'azure'),
            false,
            i ? warm : ice
          ) +
          tank(
            309,
            167,
            51,
            112,
            112,
            i ? swarm(309, 167, 51, 112, 3, 'clay') : txt(309, 117, '真空', edge, 15),
            false,
            i ? warm : ivory
          ) +
          txt(98, 206, '3 L') +
          txt(309, 206, '1 L') +
          txt(229, 76, i ? '连通' : '关闭', i ? pine : brick, 14) +
          txt(
            180,
            238,
            i ? (i === 1 ? '360 K　总体积 4 L' : '360 K　共同压强 180 kPa') : '左罐　200 kPa　300 K',
            i === 2 ? brick : ink,
            16
          ) +
          txt(180, 269, '忽略连接管容积　小球表示等量气体', edge, 14)
        )
      },
      [
        [
          '圈出整个系统',
          '右罐原来没有气体。开阀后，两罐合起来封闭了原有的全部气体。末态温度均匀、压强相同，气体可用空间变为 4 L。',
        ],
        [
          '同时考虑两个变化',
          tex`初末气体的量相同。$p_2=200\times\dfrac34\times\dfrac{360}{300}\ \mathrm{kPa}=180\ \mathrm{kPa}$。虽然温度升高，可用体积的增大比例更大。`,
        ],
      ],
      286
    )
  }

  {
    // Gas occupies the region below the dark lower edge. Stops can
    // act on either face. Their reaction vanishes at first contact.
    function lift(x, b, w, k, h, max, amount = 0, lower = false, hot = false, marked = false) {
      const depth = h * k,
        top = b - depth,
        a = x - w / 2,
        rail = b - Math.max((lower ? 5 : max) * k, depth) - 35
      const high = b - max * k,
        available = high - (lower ? 0 : 12)
      const stop = high + (lower ? 0 : -25)
      return group(
        panel(a - 9, b, w + 18, 11, 'slate', 3) +
          crisp(
            r(a - 4, rail, w + 8, b - rail, ink) +
              r(a, rail, w, b - rail, ivory) +
              r(a - 3, rail, 2, b - rail, '#73a1ad') +
              r(a + w + 1, rail, 2, b - rail, '#699aa4') +
              r(a, top, w, depth, hot ? '#ffe3cd' : ice) +
              r(a + 1, top, 2, depth, '#88a7b1') +
              r(a + 5, top, 2, depth - 3, white) +
              r(a + w - 4, top, 3, depth, '#92aab955')
          ) +
          rep(6, (k) => r(a + w - 3, b - 17 - k * 10, 5, 1.4, edge)) +
          swarm(x, b, w, depth, 10, hot ? 'clay' : 'azure') +
          panel(a, top - 12, w, 12, 'ochre', 3) +
          crisp(r(a, top - 2, w, 2, ink)) +
          (amount ? panel(x - 19, top - 33, 38, 21, 'slate', 3) + txt(x, top - 18, 'm', ivory, 14) : '') +
          (max
            ? rep(2, (j) => {
                const left = j ? a + w - 10 : a - 9
                return (
                  panel(left, stop, 19, 13, marked ? 'clay' : 'sand', 3) +
                  screw(left + 7, stop + 5) +
                  r(left, lower ? available : available - 2, 19, 2, ink)
                )
              })
            : ''),
        'data-depth="' +
          depth +
          '" data-stop="' +
          max * k +
          '" data-side="' +
          (lower ? 'bottom' : 'top') +
          '"'
      )
    }
    function field(i) {
      if (i === 3)
        return (
          txt(180, 24, '压强与初压之比随温度的变化') +
          (() => {
            const x = (T) => 45 + 1.43 * (T - 220),
              y = (p) => 192 - 115 * (p - 0.7)
            return (
              arrow(45, 192, 45, 49, ink, 1.5, 7) +
              arrow(45, 192, 339, 192, ink, 1.5, 7) +
              l(x(250), y(1), x(350), y(1), teal, 3.4) +
              l(x(350), y(1), x(420), y(1.2), brick, 3.4) +
              [250, 320, 350, 420]
                .map((T) => {
                  const u = x(T),
                    v = y(T <= 350 ? 1 : T / 350)
                  return (
                    dash(u, v, u, 192, gray, 1.3) +
                    o(u, v, 4, ivory, T > 350 ? brick : pine, 1.7) +
                    txt(u, 215, T, ink, 14)
                  )
                })
                .join('') +
              label(27, y(1) + 5, '1.0', edge, 14) +
              label(27, y(1.2) + 5, '1.2', edge, 14) +
              dash(45, y(1.2), x(420), y(1.2), gray, 1.2) +
              label(78, 54, 'p/p₁', edge, 15) +
              label(121, 128, '等压上移', pine, 15) +
              label(264, 94, '限位后等容', brick, 15) +
              txt(180, 250, '温度 / K　　320 K 尚在第一段', edge, 14)
            )
          })()
        )
      const h = [1, 1.28, 1.4][i]
      return (
        txt(180, 24, ['阀门关闭，缓慢加热', '未触及挡板，外载恒定', '恰好触及，挡板压力仍为零'][i]) +
        lift(85, 193, 97, 83, h, 1.4, 0, false, i > 0) +
        label(85, 230, '活塞下方是气体', edge, 14) +
        strip(
          163,
          65,
          184,
          [
            ['位置', '体积', '温度'],
            ['初态', '1.0 L', '250 K'],
            ['途中', i ? '1.28 L' : '？', '320 K'],
            ['上限', '1.4 L', i === 2 ? '350 K' : '？'],
          ],
          [47, 69, 68],
          (r) => r === 1 + i,
          32
        ) +
        txt(
          180,
          267,
          [
            '上限固定，气柱高度正比于体积',
            '温度变为原来的 1.28 倍，体积也一样',
            '继续加热时体积固定为 1.4 L',
          ][i],
          pine,
          14
        )
      )
    }
    fieldFigure(
      'P24-2',
      '自由移动与限位后的两段气体变化',
      tex`气体的量固定，活塞上方的大气压与外载不变。忽略摩擦。初态 $1.0\ \mathrm L$、$250\ \mathrm K$，上限对应体积为 $1.4\ \mathrm L$。`,
      field,
      [
        ['标出初态'],
        [
          '检查 320 K',
          tex`自由缓移时气体等压变化。若尚未触及，体积为 $1.0\times\dfrac{320}{250}\ \mathrm L=1.28\ \mathrm L$，确实小于上限。`,
        ],
        [
          '找出临界态',
          tex`由 $V/T$ 不变，刚触及时 $T=250\times 1.4\ \mathrm K=350\ \mathrm K$。这是等压段的终点，也是继续加热时等容段的起点。`,
        ],
        [
          '延长加热',
          tex`横轴只画加热附近的温区。若继续加热到 $420\ \mathrm K$，体积固定，压强升至原来的 $420/350=1.20$ 倍。挡板的作用力随压强增大。`,
        ],
      ],
      284
    )

    workFigure(
      'P24-2_0',
      '气体被无摩擦活塞封在下方。上方大气压恒定，活塞未触及挡板。',
      (i) => {
        return (
          txt(180, 23, '只考察碰到挡板以前的过程') +
          lift(78, 185, 85, 1, i === 2 ? 93 : 67, 115, 0, false, i === 2) +
          panel(194, 115, 138, 15, 'ochre') +
          rep(2, (k) => arrow(209 + k * 108, 69, 209 + k * 108, 114, blue, 2.7, 8)) +
          txt(263, 59, '大气压力', blue, 15) +
          arrow(264, 123, 264, 179, brick, 2.7, 8) +
          txt(299, 166, '重力', brick, 15) +
          (i ? arrow(211, 179, 211, 132, teal, 2.7, 8) + txt(221, 203, '气体推力', pine, 14) : '') +
          txt(
            180,
            239,
            !i
              ? '右侧先标两个向下的力，长度仅示意'
              : i === 1
                ? '缓慢滑动时，向上推力与向下的力平衡'
                : '向下的力与活塞面积不变，压强近似不变',
            i === 2 ? pine : edge,
            14
          )
        )
      },
      [
        [
          '只看活塞',
          tex`活塞上方的压力为 $p_0S$，还受自身重力 $mg$。未碰到挡板，两力之和由下方气体压力 $pS$ 平衡。箭头只表示方向。`,
        ],
        ['再看气体', tex`$p=p_0+mg/S$。外载不变，活塞能自由缓慢上移，气体近似等压。温度升高时体积增大。`],
      ],
      255
    )

    workFigure(
      'P24-2_1',
      '活塞静止。质量 4 kg，面积 20 cm²，上方大气压 100 kPa。',
      (i) => {
        if (!i)
          return (
            txt(180, 23, '下方气体密闭　活塞没有接触挡板') +
            panel(26, 126, 308, 17, 'ochre') +
            panel(145, 97, 70, 29, 'slate', 3) +
            txt(180, 117, '4 kg', ivory, 15) +
            txt(94, 55, '上方大气', blue, 15) +
            txt(262, 55, 'g ＝ 10 m/s²', edge, 15) +
            txt(85, 89, '100 kPa', blue, 16) +
            txt(180, 184, '活塞面积 20 cm²', edge, 16) +
            txt(180, 241, '取活塞为研究对象，标出已知量', pine, 14)
          )
        return (
          txt(180, 24, '三个力沿竖直方向，平移到三列比较') +
          dash(18, 126, 342, 126, gray, 1.4) +
          rep(3, (j) => {
            const x = 65 + 115 * j,
              v = [200, 40, -240][j],
              c = [blue, brick, pine][j]
            return (
              (i === 2 || j < 2
                ? arrow(x, 126, x, 126 + 0.315 * v, c, 3.2, j === 1 ? 6 : 10)
                : txt(x, 98, '？', pine, 22)) +
              o(x, 126, 3.2, ivory, c, 1.8) +
              (j < 2 ? txt(x, 89, j ? '重力' : '大气压力', c, 15) : '') +
              (j === 2 ? txt(x, 157, '气体推力', c, 15) : '') +
              txt(x, 215, i === 1 && j === 2 ? '？' : Math.abs(v) + ' N', c, 16)
            )
          }) +
          txt(
            180,
            247,
            i === 2 ? '下方气压 ＝ 240 N ÷ 0.002 m² ＝ 120 kPa' : '向下合力为大气压力与重力之和',
            i === 2 ? brick : pine,
            14
          )
        )
      },
      [
        [
          '压强换成压力',
          tex`$S=20\times10^{-4}\ \mathrm{m^2}=0.002\ \mathrm{m^2}$。大气压力 $p_0S=200\ \mathrm N$，重力 $mg=40\ \mathrm N$。`,
        ],
        [
          '还原气体压强',
          tex`向上推力为 $200+40=240\ \mathrm N$。用推力除以面积得 $p=1.2\times10^5\ \mathrm{Pa}=120\ \mathrm{kPa}$。箭长按力的大小绘制。`,
        ],
      ],
      263
    )

    function chart(i) {
      const x = (T) => 48 + (T - 250) * 0.94,
        y = (V) => 197 - (V - 1.5) * 77
      return (
        txt(180, 22, '体积随加热温度的变化') +
        arrow(48, 196, 48, 36, ink, 1.6, 7) +
        arrow(48, 197, 338, 197, ink, 1.6, 7) +
        txt(75, 47, 'V / L', ink, 14) +
        txt(265, 243, 'T / K', ink, 14) +
        rep(
          2,
          (j) =>
            dash(48, y(j + 2), 333, y(j + 2), j ? brick : gray, 1.4) + txt(31, y(j + 2) + 5, j + 2, edge, 15)
        ) +
        [300, 450, 540]
          .map((T, j) =>
            j === 1 && !i
              ? ''
              : l(x(T), 192, x(T), 201, ink, 1.4) + txt(x(T), 220, T, j === 1 ? brick : edge, 14)
          )
          .join('') +
        (i
          ? l(x(300), y(2), x(450), y(3), teal, 3) +
            dash(x(450), y(3), x(450), 193, brick, 1.4) +
            l(x(450), y(3), x(540), y(3), brick, 3.1) +
            o(x(450), y(3), 4, ivory, brick, 2) +
            txt(242, 62, '等容', brick, 15) +
            label(128, 99, '等压', pine, 15)
          : txt(228, 68, '限位体积 3 L', brick, 15)) +
        o(x(300), y(2), 4, ivory, ink, 2.3) +
        txt(
          180,
          271,
          i === 2
            ? '末压 ＝ 100 kPa × 540 ÷ 450 ＝ 120 kPa'
            : i === 1
              ? '临界温度 450 K，末温更高'
              : '初压 100 kPa　加热到 540 K',
          i === 2 ? brick : pine,
          14
        )
      )
    }
    workFigure(
      'P24-2_2',
      '从 300 K 加热到 540 K，初始体积 2 L，活塞在 3 L 处被挡住。',
      chart,
      [
        [
          '连接两个阶段',
          tex`等压段 $V/T$ 一定。体积增至 $3\ \mathrm L$ 时，温度为 $300\times 3/2=450\ \mathrm K$。横轴只画出所需温区。`,
        ],
        [
          '沿等容段计算',
          tex`到限位时气压仍为 $100\ \mathrm{kPa}$。用 $p/T$ 不变，取 $450\ \mathrm K$ 为这一段的初温，得末压 $120\ \mathrm{kPa}$。`,
        ],
      ],
      288
    )

    function stopper(i) {
      if (i === 3) {
        const x = (V) => 51 + 204 * V,
          y = (P) => 200 - P * 0.94
        return (
          txt(180, 22, '气体做功等于过程线下的面积') +
          r(x(1), y(120), x(1.2) - x(1), y(0) - y(120), '#ffdc86') +
          arrow(51, 200, 51, 32, ink, 1.55, 7) +
          arrow(51, 200, 341, 200, ink, 1.55, 7) +
          txt(95, 46, 'p / kPa', ink, 14) +
          [120, 150]
            .map((z) => dash(51, y(z), x(1.2), y(z), gray, 1.4) + txt(28, y(z) + 5, z, edge, 14))
            .join('') +
          [0, 1, 1.2].map((v) => l(x(v), 196, x(v), 204, ink, 1.45) + txt(x(v), 223, v, edge, 14)).join('') +
          txt(218, 245, 'V / L', ink, 14) +
          l(x(1), y(120), x(1.2), y(120), teal, 3.1) +
          l(x(1.2), y(120), x(1.2), y(150), brick, 3.1) +
          txt(153, 138, '等压膨胀', pine, 15) +
          txt(153, 170, '体积增加 0.20 L', ink, 15) +
          txt(180, 273, '做功　120 kPa × 0.20 L ＝ 24 J', brick, 15)
        )
      }
      return (
        txt(180, 23, 'S ＝ 50 cm²　m ＝ 10 kg　大气压 100 kPa') +
        lift(82, 191, 88, 4.75, i ? 24 : 20, 24, 10, false, i > 0, i === 2) +
        dim(23, 191, 23, 191 - (i ? 24 : 20) * 4.75, ink) +
        txt(81, 230, i ? '24 cm' : '20 cm', edge, 15) +
        badge(
          253,
          85,
          ['300 K', '360 K', '450 K'][i],
          ['初态', '刚触及', '压紧后'][i],
          i ? 'clay' : 'slate',
          128,
          71
        ) +
        txt(253, 161, i === 2 ? '气压 150 kPa' : i ? '气压 120 kPa' : '上限 24 cm', edge, 15) +
        txt(253, 202, i === 2 ? '气压增加 30 kPa' : i ? '挡板压力为零' : '末温 450 K', ink, 15) +
        txt(
          180,
          270,
          i === 2
            ? '挡板向下施力 150 N'
            : i === 1
              ? '临界态是等压段终点，也是等容段起点'
              : '缓慢加热　重力加速度取 10 m/s²',
          i === 2 ? brick : pine,
          15
        )
      )
    }
    workFigure(
      'P24-2_3',
      '气柱初高 20 cm，上限 24 cm。活塞质量 10 kg，气体从 300 K 加热到 450 K。',
      stopper,
      [
        [
          '确定临界态',
          tex`$S=0.005\ \mathrm{m^2}$。自由移动时 $p=p_0+mg/S=120\ \mathrm{kPa}$。上限与初始高度之比为 $24/20$，故临界温度为 $360\ \mathrm K$。`,
        ],
        [
          '比较两态的推力',
          tex`气体继续等容升温，末压 $p'=120\times450/360=150\ \mathrm{kPa}$。挡板向下压住活塞，$N=(p'-p)S=150\ \mathrm N$。`,
        ],
        [
          '只在移动时做功',
          tex`$V_1=Sh_1=1.0\ \mathrm L$，$V_2=1.2\ \mathrm L$。等压段气体做功 $p(V_2-V_1)=24\ \mathrm J$。等容段图线竖直，气体没有体积功。`,
        ],
      ],
      289
    )

    workFigure(
      'P24-2_4',
      '从初态开始冷却，活塞下方支架对应 4 L。继续冷却到 240 K。',
      (i) => {
        return (
          txt(180, 23, '下方限位　活塞横截面积 100 cm²') +
          lift(83, 196, 94, 21, i ? 4 : 5, 4, 0, true, false, i === 2) +
          txt(83, 233, i ? '4 L' : '5 L', edge, 16) +
          strip(
            166,
            60,
            185,
            [
              ['阶段', '温度', '压强'],
              ['初态', '400 K', '120 kPa'],
              ['刚接触', i ? '320 K' : '？', i ? '120 kPa' : '？'],
              ['末态', '240 K', i === 2 ? '90 kPa' : '？'],
            ],
            [54, 59, 72],
            (r) => r === i + 1,
            33
          ) +
          (i === 2 ? rep(2, (j) => arrow(37 + 92 * j, 152, 37 + 92 * j, 94, brick, 2.7, 9)) : '') +
          txt(
            180,
            269,
            i === 2
              ? '支架向上托，支持力合计 300 N'
              : i === 1
                ? '从这一刻起，活塞不能再下移'
                : '支架只在下方，活塞先自由下移',
            i === 2 ? brick : pine,
            15
          )
        )
      },
      [
        [
          '先恒压冷却',
          tex`外载不变，活塞先自由下移。刚接触支架时 $T=400\times 4/5=320\ \mathrm K$，气压仍为 $120\ \mathrm{kPa}$。`,
        ],
        [
          '补足减少的推力',
          tex`等容冷却到 $240\ \mathrm K$ 后，$p=120\times240/320=90\ \mathrm{kPa}$。气体推力减少，支架向上补足 $N=(120-90)\times10^3\times0.010\ \mathrm N=300\ \mathrm N$。`,
        ],
      ],
      286
    )
  }

  {
    function grains(cx, cy, poly) {
      const piece = (x, y, j) => {
        const angle = poly ? [25, -16, 5, -27, 16, 36, -9, 38, -31][j] : 0
        return group(
          g(
            x,
            y,
            rep(3, (u) => rep(3, (v) => ball((u - 1) * 11, (v - 1) * 8, 3.3, 'azure'))),
            angle
          ),
          'data-orientation="' + angle + '"'
        )
      }
      return (
        lightTable(cx - 77, cy - 76, 154, 151) +
        (poly
          ? rep(
              2,
              (j) =>
                l(cx - 68, cy - 21 + 43 * j, cx + 68, cy - 21 + 43 * j, '#7dada8', 1.4) +
                l(cx - 22 + 44 * j, cy - 64, cx - 22 + 44 * j, cy + 64, '#7dada8', 1.4)
            )
          : '') +
        (poly
          ? rep(9, (j) => piece(cx + ((j % 3) - 1) * 44, cy + (Math.floor(j / 3) - 1) * 43, j))
          : group(
              rep(11, (u) => rep(15, (v) => ball(cx + (u - 5) * 11, cy + (v - 7) * 8, 3.3, 'azure'))),
              'data-orientation="0"'
            ))
      )
    }
    function capillary(cx, base, radius, height, wet = true, blind = false) {
      const y = base - height,
        a = cx - radius,
        b = cx + radius,
        d = wet ? 1 : -1
      const edgeY = y - d * radius
      const line = `M${a} ${edgeY}A${radius} ${radius} 0 0 ${wet ? 0 : 1} ${b} ${edgeY}`
      return group(
        thermalBath(cx - 72, 37, 144, 163, base) +
          r(a, 39, 2 * radius, 145, '#f4fbf5') +
          (!blind
            ? f(line + `L${b} 186H${a}Z`, '#9ad3dc') + p(line, blue, 2.4)
            : r(a, 40, 2 * radius, 145, '#e9ece7') + txt(cx, 115, '？', edge, 19)) +
          rep(2, (j) => {
            const x = j ? b : a - 6
            return crisp(
              r(x, 35, 6, 151, ink) +
                r(x + 1, 35, 4, 150, '#88adb7') +
                r(x + 2, 35, 2, 150, white) +
                r(x - 1, 34, 8, 3, ink)
            )
          }) +
          (blind
            ? ''
            : dash(cx - 61, base, cx + 61, base, edge, 1.5) +
              arrow(cx + radius + 21, base, cx + radius + 21, y, brick, 2.3, 7, '', true)),
        'data-bore="' + radius + '"' + (blind ? '' : ' data-rise="' + height + '"')
      )
    }
    function sheet(cx, top, w, h, dy = 0) {
      const left = cx - w / 2,
        bottom = top + h
      return group(
        crisp(
          r(left, top, w, h, '#cdeae4') +
            rep(10, (k) =>
              r(
                left + 1,
                top + 2 + (k * (h - 5)) / 10,
                w - 2,
                h / 16,
                ['#e4d7e3', '#f5e9b5', '#a2d7d4', '#b5d9e7', '#f9f2d5'][k % 5]
              )
            )
        ) +
          rep(2, (j) => panel(left - 6 + j * (w + 1), top, 6, h + dy + 12, 'slate', 2)) +
          panel(left - 9, top - 7, w + 18, 10, 'slate') +
          panel(left - 10, bottom - 5, w + 20, 11, 'ochre', 3) +
          screw(left - 4, bottom) +
          screw(left + w + 4, bottom),
        'data-span="' + w + '" data-film-height="' + h + '"'
      )
    }
    function cut(x, y, force, show) {
      return (
        crisp(r(x - 14, y, 28, 75, '#b7e4e1') + r(x - 14, y, 3, 75, teal) + r(x + 11, y, 3, 75, teal)) +
        o(x, y + 81, 19, '#efbc72', ink, 2) +
        o(x - 5, y + 76, 6, '#ffe6a2', 'none', 0) +
        rep(2, (k) => {
          const a = x + (k ? 13 : -13)
          return show
            ? arrow(a, y + 65, a, y + 14, brick, 2.6, 8) + txt(x + (k ? 50 : -50), y + 33, force, brick, 14)
            : ''
        })
      )
    }
    function field(i) {
      if (i === 0)
        return (
          rep(2, (j) => {
            const x = 90 + j * 180
            return (
              txt(x, 23, j ? '多晶体局部' : '单晶体局部') +
              grains(x, 113, j) +
              txt(x, 218, j ? '晶粒取向不同' : '排列取向一致', edge, 14)
            )
          }) + txt(180, 250, '不同方向的性质能否相互平均？', pine, 15)
        )
      if (i === 1) {
        const r0 = 43,
          d = r0 * 2 ** (-1 / 3)
        const droplet = (x, y, radius) =>
          group(
            o(x, y, radius, '#92cfd4', blue, 2.1) +
              arc(x, y, radius - 4, 182, 268, white, 4) +
              arc(x, y, radius - 4, 25, 100, '#62acae', 4) +
              dot(x - radius * 0.31, y - radius * 0.42, 4, ivory),
            'data-droplet="' + radius + '"'
          )
        return (
          txt(180, 24, '自由液滴　重力对形状的影响很小') +
          droplet(94, 81, d) +
          droplet(94, 159, d) +
          arrow(145, 121, 192, 121, teal, 2.5, 9) +
          droplet(261, 121, r0) +
          txt(94, 221, '原来两滴', edge) +
          txt(261, 221, '合成一滴', edge) +
          txt(180, 253, '总体积相同，合并后总表面积减小', pine, 15)
        )
      }
      if (i === 2)
        return rep(2, (j) => {
          const x = 90 + 180 * j
          return (
            txt(x, 22, j ? '不浸润' : '浸润') +
            capillary(x, 117, 14, j ? -40 : 40, !j) +
            txt(x, 239, j ? '凸液面　下降' : '凹液面　升高', edge, 15)
          )
        })
      return (
        txt(180, 23, '肥皂膜的活动边　L ＝ 0.10 m') +
        sheet(94, 57, 119, 93) +
        dim(34.5, 180, 153.5, 180, edge) +
        txt(94, 200, 'L', edge, 16) +
        cut(264, 62, '2 mN', true) +
        txt(264, 198, '侧面放大', edge, 14) +
        txt(180, 240, 'γ ＝ 0.02 N/m　合力 4 mN', brick, 16)
      )
    }
    fieldFigure(
      'P24-3',
      '晶粒取向、液面形状与表面张力',
      '两幅都是局部排列的平面示意。单晶体沿不同方向的某些性质可能不同。若晶粒取向杂乱，多晶体在宏观上也可表现出各向同性。',
      field,
      [
        ['比较晶粒'],
        [
          '自由液滴',
          '给定总体积时，两个球的总表面积大于一个球的表面积。液体的表面张力使表面有收缩趋势。自由小液滴在重力影响很小时接近球形。',
        ],
        [
          '接触管壁',
          '同一液体换用不同管壁。浸润时，管内液面边缘高、中间低，管内液面上升。不浸润时，接触处拉力的竖直分量向下，液面下降。管径与高度分别放大。',
        ],
        [
          '薄膜两面',
          tex`右图沿活动边看去，圆形是杆的横截面。膜的厚度已放大。两个表面都沿膜面垂直于活动边向内拉，总拉力为 $F=2\gamma L=0.004\ \mathrm N$。`,
        ],
      ],
      271
    )

    function thermal(i) {
      if (!i)
        return (
          txt(180, 23, '同一块样品　从中心沿不同方向测量') +
          lightTable(14, 45, 172, 157) +
          rep(3, (j) => o(100, 122, 56 - 13 * j, ['#b2dcc8', '#f2d481', '#f5a578'][j], ivory, 1.3)) +
          ball(100, 122, 10, 'clay') +
          rep(8, (j) => o(...xy(100, 122, 57, 45 * j), 4.5, white, ink, 1.7)) +
          txt(268, 92, '等距测点') +
          txt(268, 128, '导热性能') +
          txt(268, 159, '各向相同') +
          txt(180, 236, '测点用空心圆标记　仅示意方向', edge, 14)
        )
      return (
        txt(180, 22, i === 1 ? '放大看一种可能的结构' : '分开判断晶粒内部和整块样品') +
        grains(97, 118, true) +
        (i === 1
          ? txt(263, 81, '各小块内部') + txt(263, 117, '规则排列') + txt(263, 154, '取向不同', pine, 15)
          : rep(6, (k) => arrow(264, 119, ...xy(264, 119, 52, 60 * k), teal, 2.15, 8)) +
            txt(264, 202, '宏观平均', pine, 15)) +
        txt(
          180,
          240,
          i === 1 ? '多晶体也可能有这样的导热表现' : '仅有宏观各向同性，不能排除多晶体',
          i === 2 ? brick : pine,
          15
        )
      )
    }
    workFigure(
      'P24-3_0',
      '沿不同方向测量同一块固态样品的导热性能，结果相同。',
      thermal,
      [
        ['寻找反例', '画出一种内部结构。每一个小晶粒里都有规则排列，但各晶粒的排列方向并不一致。'],
        [
          '区分尺度',
          '若大量晶粒取向杂乱，各晶粒沿不同方向的导热差异可能相互平均。多晶体也可表现出宏观各向同性，仅凭这一现象不能确定样品为非晶体。',
        ],
      ],
      257
    )

    workFigure(
      'P24-3_1',
      '玻璃毛细管下端浸入水中，已知水能润湿管壁。',
      (i) => {
        if (i !== 1)
          return (
            txt(180, 22, '竖直玻璃细管与水') +
            capillary(100, 144, 20, 58, true, !i) +
            txt(269, 68, i ? '边缘高' : '水润湿玻璃', edge, 15) +
            txt(269, 110, i ? '中间低' : '边缘与中间', i ? blue : edge, 15) +
            txt(269, 143, i ? '形成凹液面' : '哪边高？', i ? blue : edge, 15) +
            txt(269, 186, i ? '管内液面升高' : '管内外？', i ? brick : edge, 15) +
            txt(180, 240, i ? '虚线标记外液面，水平和竖直分别放大' : '问号遮住管内的水面', pine, 14)
          )
        return (
          txt(180, 22, '放大玻璃管内的接触区域') +
          crisp(
            r(98, 50, 13, 137, ink) +
              r(101, 50, 7, 137, '#8abdc8') +
              r(249, 50, 13, 137, ink) +
              r(251, 50, 7, 137, '#8abdc8')
          ) +
          f('M111 84 Q180 159 249 84V187H111Z', '#9bd8e0') +
          p('M111 84 Q180 159 249 84', blue, 2.7) +
          rep(2, (k) => {
            const sign = 2 * k - 1,
              x = 180 + sign * 69
            return (
              arrow(x, 84, x + sign * 35, 46, brick, 2.8, 9) +
              dash(x, 84, x, 45, teal, 1.6) +
              dot(x, 84, 4, ink)
            )
          }) +
          txt(180, 165, '水', ink, 16) +
          txt(180, 229, '接触处的拉力有向上的分量', pine, 15)
        )
      },
      [
        [
          '沿液面作切线',
          '玻璃能被水润湿，接触管壁处液面较高，中间较低。红箭头表示切向拉力，绿色虚线标出竖直方向。接触角只作示意。',
        ],
        [
          '判断高度差',
          '一圈拉力的水平分量相互抵消，竖直分量合起来向上，能托起一段液柱。因此管内凹液面高于外液面。',
        ],
      ],
      255
    )

    workFigure(
      'P24-3_2',
      '肥皂膜有一条长 8 cm 的活动边，表面张力系数为 0.025 N/m。',
      (i) => {
        return (
          txt(180, 24, '肥皂膜　γ ＝ 0.025 N/m') +
          sheet(91, 64, 113, 100) +
          dim(34.5, 193, 147.5, 193, edge) +
          txt(91, 215, i ? '0.08 m' : '8 cm', edge, 15) +
          (i
            ? cut(262, 71, '2 mN', i === 2) + txt(262, 207, '活动边横截面', edge, 14)
            : txt(260, 92, '下方金色细杆') +
              txt(260, 132, '能沿框滑动') +
              txt(260, 175, '拉力多大？', brick, 15)) +
          txt(
            180,
            252,
            i === 2
              ? '两个表面拉力同向，合力为 4 mN'
              : i === 1
                ? '每个表面拉力 0.025 × 0.08 N ＝ 2 mN'
                : '忽略边缘效应',
            i === 2 ? brick : pine,
            15
          )
        )
      },
      [
        [
          '每个表面',
          tex`沿杆看横截面，膜的厚度已放大。每个表面与杆相接的边长均为 $0.08\ \mathrm m$，一个表面的拉力 $\gamma L=0.002\ \mathrm N$。`,
        ],
        ['两面相加', tex`薄膜两边都有液面，两个拉力同向相加，$2\gamma L=0.004\ \mathrm N=4\ \mathrm{mN}$。`],
      ],
      269
    )

    function rod(i) {
      const y = i === 3 ? 172 : 106
      return (
        txt(180, 23, '竖直框　杆长 10 cm　质量 0.40 g') +
        sheet(91, 54, 132, y - 54, i === 3 ? 0 : 66) +
        (i === 3
          ? dash(21, 106, 161, 106, brick, 2.1) +
            dim(179, 106, 179, 172, brick) +
            txt(209, 145, '5 cm', brick, 15)
          : '') +
        (i === 0
          ? txt(261, 75, 'γ ＝ 0.030 N/m') +
            txt(261, 119, 'g ＝ 10 m/s²') +
            txt(261, 162, '下杆可移动', edge, 15)
          : i === 3
            ? arrow(270, 91, 270, 157, teal, 2.9, 10) + txt(300, 186, '2 mN', pine, 16)
            : rep(i === 1 ? 2 : 3, (k) => {
                const x = [213, 261, 315][k],
                  force = [-6, 4, 2][k],
                  c = [blue, brick, pine][k]
                return group(
                  arrow(x, 125, x, 125 + 12 * force, c, 2.6, 8) +
                    o(x, 125, 3.2, ivory, c, 1.6) +
                    txt(x, 202, ['膜力', '重力', '外力'][k], c, 14) +
                    txt(x, 227, Math.abs(force) + '', c, 16),
                  'data-down-mn="' + force + '"'
                )
              })) +
        (i < 3 ? txt(91, 220, i ? '力的单位 mN' : '无摩擦', edge, 14) : txt(91, 220, '向下匀速', edge, 14)) +
        txt(
          180,
          259,
          !i
            ? '求保持静止的外力'
            : i === 1
              ? '薄膜向上拉，大小超过了重力'
              : i === 2
                ? '外力应向下，三个力合力为零'
                : '外力做正功 2 mN × 0.05 m ＝ 1.0 × 10⁻⁴ J',
          i > 1 ? brick : pine,
          14
        )
      )
    }
    workFigure(
      'P24-3_3',
      '竖直线框中水平杆可沿两侧移动，杆的上方有肥皂膜。',
      rod,
      [
        [
          '分列两个已知力',
          tex`$F_{\text{膜}}=2\gamma L=6.0\ \mathrm{mN}$，方向向上。重力 $mg=0.40\times10^{-3}\times10\ \mathrm N=4.0\ \mathrm{mN}$，方向向下。各力箭头平移分开画。`,
        ],
        [
          '补足平衡力',
          '已知两个力的合力向上，大小为 2 mN。要使细杆静止或竖直向下匀速移动，需要向下施加 2 mN 的外力。',
        ],
        [
          '单独算外力的功',
          tex`外力和位移同向，$W=2.0\times10^{-3}\times0.05\ \mathrm J=1.0\times10^{-4}\ \mathrm J$。重力也做正功。合力为零，合力的功才是零。`,
        ],
      ],
      276
    )

    function cap(i) {
      if (i === 3)
        return (
          txt(180, 24, '只把管子内径减半') +
          rep(2, (j) => {
            const x = 90 + 180 * j
            return (
              capillary(x, 160, j ? 10 : 20, j ? 50 : 25, true) +
              txt(x, 231, j ? '半径 r/2　高度 2h' : '半径 r　高度 h', j ? brick : pine, 14)
            )
          }) +
          txt(180, 268, '同一种液体，两个管壁都被完全浸润', edge, 14)
        )
      return (
        txt(180, 24, '完全浸润　忽略弯月面体积') +
        capillary(95, 159, 19, 68, true) +
        txt(147, 130, 'h', brick, 17) +
        (i === 0
          ? txt(265, 75, '管内半径 r') +
            txt(265, 117, '单位长度拉力 γ') +
            txt(265, 160, '液体密度 ρ', edge, 15)
          : o(262, 108, 44, '#caebe9', brick, 2.9) +
            dot(262, 108, 3, ink) +
            dim(262, 108, 306, 108, ink) +
            txt(283, 99, 'r', ink, 16) +
            txt(262, 179, '俯视管口', edge, 14) +
            txt(262, 207, i === 1 ? '周长 2πr' : '面积 πr²', brick, 16)) +
        txt(
          180,
          244,
          i === 2
            ? '液柱重力 ρgπr²h 与向上合力平衡'
            : i === 1
              ? '拉力沿一圈接触线，向上合力 2πrγ'
              : '接触线处的拉力竖直向上',
          pine,
          15
        ) +
        (i === 2 ? txt(180, 273, 'h ＝ 2γ / (ρgr)', brick, 17) : '')
      )
    }
    workFigure(
      'P24-3_4',
      '竖直毛细管被液体完全浸润。从外液面向上量高度，管径另行放大。',
      cap,
      [
        ['沿圆周累计', tex`按题设，一圈接触线长为 $2\pi r$，各处拉力都竖直向上，总拉力为 $2\pi r\gamma$。`],
        [
          '与液柱重力平衡',
          tex`取外液面以上的液柱，大气压影响抵消。液柱重力为 $\rho g\pi r^2h$。令它等于 $2\pi r\gamma$，约去 $\pi r$，得 $h=\dfrac{2\gamma}{\rho gr}$。`,
        ],
        [
          '改变管径',
          tex`本图中两根管均完全浸润，管径和高度分别用相同的比例绘制。当密度、表面张力系数和重力加速度都不变时，$h$ 与 $r$ 成反比。内径减半，半径也减半，高度变为原来的两倍。`,
        ],
      ],
      291
    )
  }

  // The chart uses the same p–V units in each exercise.
  function PV(maxV, maxP, vs, ps) {
    const x = (v) => 52 + (261 * v) / maxV,
      y = (p) => 190 - (142 * p) / maxP
    const grid =
      vs.map((v) => l(x(v), y(0), x(v), 42, line, 1.1)).join('') +
      ps.map((q) => l(x(0), y(q), 321, y(q), line, 1.1)).join('')
    const axes =
      arrow(52, 195, 52, 29, ink, 1.65, 7) +
      arrow(44, 190, 334, 190, ink, 1.65, 7) +
      txt(73, 19, 'p / kPa', ink, 14) +
      txt(315, 232, 'V / L', ink, 14) +
      txt(37, 210, '0', edge, 14) +
      vs.map((v) => l(x(v), 186, x(v), 195, ink, 1.4) + txt(x(v), 212, v, edge, 14)).join('') +
      ps.map((q) => l(48, y(q), 56, y(q), ink, 1.4) + t(42, y(q) + 5, q, edge, 14, 'end')).join('')
    function stroke(arr, color = teal, arrows = true) {
      return group(
        arr
          .map(([v, p], k) => {
            if (!k) return ''
            const a = x(arr[k - 1][0]),
              b = y(arr[k - 1][1]),
              dx = x(v) - a,
              dy = y(p) - b
            return (
              l(a, b, x(v), y(p), color, 3) +
              (arrows ? arrow(a + 0.24 * dx, b + 0.24 * dy, a + 0.67 * dx, b + 0.67 * dy, color, 3, 10) : '')
            )
          })
          .join(''),
        'data-pv="' + arr.map((pt) => pt.join(',')).join(' ') + '"'
      )
    }
    function shade(arr, color = '#fadd9b') {
      return group(
        f('M' + arr.map(([v, p]) => x(v) + ' ' + y(p)).join('L') + 'Z', color),
        'data-shade="' + arr.map((pt) => pt.join(',')).join(' ') + '"'
      )
    }
    return { x, y, axes, grid, stroke, shade }
  }
  // A sectional view through the bearings of an electric shaft drive.
  function rotor(x, y, radius, rpm = 0) {
    return (
      o(x, y, radius, '#b16b3a', ink, 2.3) +
      o(x, y, radius - 3, honey, '#ffe89d', 1.6) +
      o(x, y, radius - 7, '#f9eee0', ink, 1.8) +
      rep(5, (j) => {
        const a = 72 * j + rpm
        return (
          l(...xy(x, y, radius - 6, a), x, y, ink, 6.3) +
          l(...xy(x, y, radius - 6, a), x, y, '#d79956', 3.4) +
          o(...xy(x, y, radius - 4, a), 1.7, ivory, ink, 1.1)
        )
      }) +
      ball(x, y, 8, 'slate')
    )
  }
  function conduit(x1, y1, x2, y2, quantity, heat = false, color = heat ? brick : teal) {
    return group(
      arrow(x1, y1, x2, y2, color, 3.3, 10, heat ? '6 3' : ''),
      'data-energy="' + quantity + '" data-transfer="' + (heat ? 'heat' : 'work') + '"'
    )
  }

  {
    function field(i) {
      if (i === 3)
        return (
          txt(180, 25, '同一初态下的两种膨胀') +
          strip(
            12,
            43,
            336,
            [
              ['过程', '热量 Q', '对外做功', '内能变化'],
              ['等温', '＋90', '＋90', '0'],
              ['绝热', '0', '＋90', '−90'],
            ],
            [65, 81, 93, 97],
            (r, c) => (r === 1 && c === 3) || (r === 2 && c === 1),
            37
          ) +
          txt(180, 186, '各量单位 J　气体的量相同', edge, 14) +
          txt(180, 221, '等温时内能不变，绝热时没有热传递', pine, 15) +
          txt(180, 250, '两次都推动外界做了功', edge, 14)
        )
      return (
        txt(180, 24, '研究气缸中的一定量理想气体') +
        tank(180, 156, 100, 81, 98, swarm(180, 156, 100, 81, 11)) +
        conduit(22, 121, 125, 121, 50, true) +
        txt(72, 81, '吸热', brick, 15) +
        txt(72, 104, '50 J', brick, 16) +
        conduit(235, 121, 340, 121, -90) +
        txt(287, 81, '对外做功', pine, 15) +
        txt(287, 104, '90 J', pine, 16) +
        txt(180, 193, i ? '进入记正，离开记负' : '箭头标出能量的传递方向', edge, 14) +
        txt(
          180,
          222,
          !i ? '内能将如何变化？' : i === 1 ? '吸热 ＋50 J　　外界做功 −90 J' : 'ΔU ＝ 50 J − 90 J ＝ −40 J',
          i === 2 ? brick : ink,
          16
        ) +
        txt(180, 254, i === 2 ? '气体虽然吸热，温度却降低了' : '把气体和活塞分开看', pine, 15)
      )
    }
    fieldFigure(
      'P25-1',
      '把热传递和做功标到系统边界上',
      tex`取气体为系统。红虚箭头表示传热，绿实箭头表示做功，长度只示意方向。吸收 $50\ \mathrm J$ 热量的同时，气体推动活塞，向外界输出 $90\ \mathrm J$ 功。`,
      field,
      [
        ['选系统'],
        [
          '统一正负号',
          tex`写成 $\Delta U=Q+W_{\text{外}}$，吸热为正，外界对气体做正功也为正。本例中是气体对外做功，因此 $W_{\text{外}}=-90\ \mathrm J$。`,
        ],
        [
          '算内能变化',
          tex`$\Delta U=50-90=-40\ \mathrm J$。向外输出的能量多于吸收的热量，缺少的部分由内能补充。一定量理想气体的温度随之下降。`,
        ],
        [
          '换条件',
          '表中两次膨胀都假设初始内能足够大。一定量理想气体等温膨胀时，吸热量等于对外做功。若是绝热膨胀并对外做正功，内能便减小。',
        ],
      ],
      270
    )

    workFigure(
      'P25-1_0',
      '密闭绝热气缸被快速压缩，比较压缩前与重新平衡后的状态。',
      (i) => {
        return (
          txt(180, 22, '绝热压缩　比较初态和末态') +
          rep(2, (j) => {
            const x = 90 + j * 180,
              d = j ? 62 : 115
            return (
              rep(2, (k) => panel(x - 69 + k * 127, 55, 11, 143, 'sand', 2)) +
              tank(
                x,
                191,
                103,
                d,
                125,
                swarm(x, 191, 103, d, 12, i === 2 ? (j ? 'clay' : 'azure') : 'slate'),
                true,
                i === 2 && j ? warm : ice
              ) +
              txt(x, 231, j ? '重新平衡后' : '压缩前', edge)
            )
          }) +
          arrow(191, 72, 191, 113, teal, 2.7, 9) +
          (i
            ? txt(
                180,
                262,
                i === 2 ? '内能增大，理想气体温度升高' : 'Q ＝ 0，外界对气体做正功',
                i === 2 ? brick : pine,
                15
              )
            : txt(180, 262, '忽略活塞等机械能的暂时储存', pine, 14))
        )
      },
      [
        [
          '判断两种交换',
          '绝热边界不发生热传递。压缩过程中，外界推动活塞，对气体做正功。前后两图只比较体积，不代表中间各瞬间都处于平衡。',
        ],
        [
          '核对温度',
          tex`$\Delta U=Q+W_{\text{外}}=W_{\text{外}}>0$。重新平衡后，内能增大。一定量理想气体内能只由温度决定，因此温度升高。`,
        ],
      ],
      280
    )

    workFigure(
      'P25-1_1',
      '气体向外放出 80 J 热量，外界对气体做功 120 J。',
      (i) => {
        return (
          txt(180, 23, '气体是系统　看能量进出的方向') +
          badge(180, 116, '气体', '系统', 'azure', 92, 82) +
          conduit(14, 110, 131, 110, 120) +
          conduit(228, 110, 345, 110, -80, true) +
          txt(72, 69, '外界做功', pine, 15) +
          txt(286, 69, '放热', brick, 15) +
          txt(72, 149, i ? '＋120 J' : '120 J', pine, 16) +
          txt(286, 149, i ? '−80 J' : '80 J', brick, 16) +
          (i
            ? group(
                r(59, 181, 242, 24, ink) +
                  r(60, 182, 240, 22, '#77ceaf') +
                  r(140, 182, 160, 22, '#efa680') +
                  txt(100, 198, i === 2 ? '40 J' : '？', ink, 15) +
                  txt(220, 198, '离开 80 J', ink, 14),
                'data-retained="40"'
              )
            : '') +
          txt(
            180,
            241,
            !i
              ? '增加取正，求内能变化量'
              : i === 1
                ? '进入的能量中有一部分又离开'
                : 'ΔU ＝ 120 J − 80 J ＝ ＋40 J',
            i === 2 ? brick : pine,
            15
          )
        )
      },
      [
        [
          '按方向记号',
          tex`外界对气体做功，$W_{\text{外}}=+120\ \mathrm J$。气体向外放热，$Q=-80\ \mathrm J$。下方横条用长度表示 120 J，橙色部分为离开的能量。`,
        ],
        [
          '只保留净变化',
          tex`$\Delta U=Q+W_{\text{外}}=-80+120=+40\ \mathrm J$，即内能增加 $40\ \mathrm J$。`,
        ],
      ],
      257
    )

    workFigure(
      'P25-1_2',
      '气体在 150 kPa 下缓慢膨胀，体积从 2 L 增至 5 L。内能增加 600 J。',
      (i) => {
        const { x, y, grid, axes, stroke, shade } = PV(5, 165, [1, 2, 3, 4, 5], [50, 100, 150])
        return (
          grid +
          (i
            ? shade([
                [2, 0],
                [2, 150],
                [5, 150],
                [5, 0],
              ])
            : '') +
          axes +
          stroke([
            [2, 150],
            [5, 150],
          ]) +
          o(x(2), y(150), 3.6, ivory, teal, 1.6) +
          o(x(5), y(150), 3.6, ivory, teal, 1.6) +
          rep(2, (j) => dash(x(j ? 5 : 2), y(150) + 5, x(j ? 5 : 2), y(0) - 3, edge, 1.3)) +
          txt(237, 116, i ? '对外做功 450 J' : 'ΔU ＝ ＋600 J', ink, 15) +
          (i ? dim(x(2), 153, x(5), 153, brick) + txt(235, 174, '增加 3 L', brick, 14) : '') +
          txt(
            180,
            265,
            !i ? '等压膨胀　吸热多少？' : i === 1 ? '1 kPa·L ＝ 1 J' : '吸热 600 J ＋ 450 J ＝ 1050 J',
            i === 2 ? brick : pine,
            15
          )
        )
      },
      [
        [
          '从面积读功',
          tex`只数从 $2\ \mathrm L$ 到 $5\ \mathrm L$ 的图线下面积。$W_{\text{出}}=150\times(5-2)\ \mathrm J=450\ \mathrm J$。`,
        ],
        [
          '算总输入',
          tex`$Q=\Delta U+W_{\text{出}}$。气体要增加 $600\ \mathrm J$ 的内能，还要向外输出 $450\ \mathrm J$ 的功，两部分都由吸收的热量提供。`,
        ],
      ],
      282
    )

    function paths(i) {
      const { x, y, axes, grid, stroke, shade } = PV(3, 315, [1, 2, 3], [100, 200, 300])
      const A = [1, 300],
        B = [1, 100],
        C = [3, 100],
        direct = i === 3
      return (
        grid +
        (i < 2 ? '' : shade([[1, 0], direct ? A : B, C, [3, 0]])) +
        axes +
        (direct
          ? dash(x(1), y(300), x(1), y(100), teal, 1.9) +
            dash(x(1), y(100), x(3), y(100), teal, 1.9) +
            stroke([A, C], brick)
          : stroke([A, B, C], teal)) +
        [A, B, C]
          .map(
            ([v, p], k) =>
              o(x(v), y(p), 3.5, ivory, ink, 1.8) +
              label(x(v) + (k === 2 ? 14 : -14), y(p) + 5, 'ABC'[k], ink, 15)
          )
          .join('') +
        txt(222, 21, direct ? '改走直线 AC' : '原路 A → B → C', ink, 15) +
        (!i
          ? txt(234, 92, 'AB 放热 300 J', brick, 15)
          : i === 1
            ? txt(239, 85, 'A、C 同温', pine, 15) + txt(240, 110, '内能相同', pine, 15)
            : txt(225, 174, direct ? '400 J' : '200 J', ink, 17)) +
        txt(
          180,
          257,
          [
            '另可从 A 沿直线直接到达 C',
            'AB 等容，内能减少 300 J',
            'BC 对外做功 200 J，吸热 500 J',
            '两条路径净吸热分别为 200 J、400 J',
          ][i],
          i > 1 ? brick : pine,
          14
        )
      )
    }
    workFigure(
      'P25-1_3',
      '由 A 等容降压至 B，再等压膨胀至 C。比较这条折线与 AC 直线。',
      paths,
      [
        [
          '利用首末态',
          tex`$p_AV_A=p_CV_C=300\ \mathrm J$，所以同一份理想气体在 A、C 两态的温度相同，内能相同。AB 等容且放热 $300\ \mathrm J$，BC 必须使内能增加 $300\ \mathrm J$。`,
        ],
        [
          '核算 BC 吸热',
          tex`黄色矩形面积为 $W_{BC}=100(3-1)\ \mathrm J=200\ \mathrm J$，所以 $Q_{BC}=300+200=500\ \mathrm J$。原路径净吸热为 $500-300=200\ \mathrm J$。`,
        ],
        [
          '改走直线',
          tex`直线下的梯形面积为 $\dfrac{300+100}{2}\times(3-1)\ \mathrm J=400\ \mathrm J$。两条路径全程的内能变化都为零，净吸热量各自等于净输出功。`,
        ],
      ],
      275
    )

    function shaft(i) {
      return (
        txt(180, 23, '刚性容器　电动机通过轴做功') +
        tank(105, 191, 132, 79, 79, '', false) +
        [
          [57, 163],
          [68, 143],
          [61, 126],
          [76, 180],
          [136, 128],
          [159, 139],
          [87, 129],
          [148, 175],
        ]
          .map(([x, y]) => ball(x, y, 5, 'azure'))
          .join('') +
        rotor(105, 67, 28, 22) +
        crisp(
          r(101, 70, 8, 95, ink) +
            r(102, 70, 6, 95, '#7c9696') +
            r(103, 71, 2, 88, ivory) +
            r(96, 100, 18, 9, ink) +
            r(97, 102, 16, 5, '#d9e7c7') +
            chip(78, 155, 54, 14, ink) +
            chip(80, 157, 50, 10, '#e69e49') +
            r(82, 157, 42, 2, ivory)
        ) +
        conduit(165, 66, 141, 66, 450) +
        label(256, 72, '轴功输入 450 J', pine, 15) +
        txt(257, 120, '内能增加 280 J', edge, 15) +
        (i === 2
          ? conduit(173, 155, 223, 155, -170, true) + txt(284, 161, '放热 170 J', brick, 15)
          : txt(259, 166, i ? '体积功为零' : '传热方向？', ink, 15)) +
        txt(
          180,
          238,
          i === 2
            ? 'Q ＝ 280 J − 450 J ＝ −170 J'
            : i === 1
              ? '容器不变形，搅拌轴仍能向气体传入能量'
              : '把气体作为系统，吸热为正',
          i === 2 ? brick : pine,
          14
        )
      )
    }
    workFigure(
      'P25-1_4',
      '电动机向密闭刚性容器中的气体输入轴功 450 J，气体内能只增加 280 J。',
      shaft,
      [
        ['找全做功方式', '容器壁静止，没有体积功。搅拌轴转动，对气体做正功。能量通过机械作用进入系统。'],
        [
          '判断传热方向',
          tex`由 $\Delta U=Q+W_{\text{外}}$，得 $Q=280-450=-170\ \mathrm J$。负号表示气体向外放热 $170\ \mathrm J$。`,
        ],
      ],
      254
    )
  }

  {
    function exchanger(x, y, hot, caption) {
      const kind = hot ? 'clay' : 'azure'
      return (
        panel(x - 74, y - 24, 148, 48, kind, 4) +
        crisp(
          chip(x - 69, y - 20, 138, 40, '#153a42') +
            rep(2, (j) =>
              rep(4, (k) => {
                const a = x - 64 + j * 112
                return (
                  r(a, y - 14 + k * 8, 16, 4, hot ? '#f69036' : '#65b8d1') +
                  r(a + 1, y - 14 + k * 8, 13, 1, hot ? '#ffed95' : '#c8fffb')
                )
              })
            )
        ) +
        txt(x, y + 5, caption, ivory, 15)
      )
    }
    function lamp(x, y, on) {
      return (
        crisp(
          panel(x - 20, y + 12, 40, 17, 'slate', 3) +
            r(x - 12, y - 16, 24, 31, ink) +
            r(x - 9, y - 14, 18, 26, on ? '#ffbc42' : '#8fa5a7') +
            r(x - 7, y - 13, 9, 24, on ? '#fff495' : '#abc4c3') +
            r(x - 6, y - 12, 3, 22, white) +
            r(x - 16, y - 19, 32, 5, ink) +
            r(x - 10, y - 22, 20, 4, ink) +
            r(x - 4, y - 27, 8, 6, ink)
        ) +
        (on ? rep(5, (k) => l(...xy(x, y, 23, -20 + k * 55), ...xy(x, y, 31, -20 + k * 55), honey, 2.2)) : '')
      )
    }
    function plant(i) {
      if (i === 2)
        return (
          txt(180, 24, '每秒完成四周　按周累计净功') +
          rep(4, (k) => {
            const x = 53 + 85 * k
            return rotor(x, 83, 32, k * 17) + txt(x, 144, '240 J', pine, 15)
          }) +
          group(
            r(12, 169, 336, 32, ink) + rep(4, (k) => r(14 + 83 * k, 171, 81, 28, mint)),
            'data-power="960"'
          ) +
          txt(180, 234, '一秒累计 960 J，平均功率 960 W', ink, 15) +
          txt(180, 266, '热效率 ＝ 240 J ÷ 800 J ＝ 30%', brick, 15)
        )
      if (i === 3)
        return (
          txt(180, 23, '制冷机把热量从低温处送到高温处') +
          exchanger(113, 67, true, '高温端') +
          exchanger(113, 226, false, '低温端') +
          rotor(113, 145, 28, 15) +
          conduit(113, 118, 113, 92, 'out', true) +
          conduit(113, 200, 113, 174, 'in', true, blue) +
          label(259, 88, '向高温端放热', brick, 15) +
          label(259, 206, '从低温端吸热', blue, 15) +
          conduit(316, 145, 145, 145, 'in') +
          label(253, 132, '电功输入', pine, 15) +
          txt(180, 278, '外界必须为制冷提供能量', edge, 14)
        )
      return (
        txt(180, 22, '热机每运行一周，工质回到原状态') +
        exchanger(99, 65, true, '高温热源') +
        exchanger(99, 228, false, '低温冷源') +
        conduit(99, 89, 99, 117, 800, true) +
        conduit(99, 175, 99, 204, -560, true, blue) +
        rotor(99, 146, 29, 25) +
        conduit(130, 146, 270, 146, i ? -240 : 'out') +
        txt(241, 86, '吸热 800 J', brick, 16) +
        txt(241, 217, '放热 560 J', blue, 16) +
        txt(202, 135, i ? '净功 240 J' : '净功 ？', pine, 15) +
        lamp(305, 147, !!i) +
        txt(180, 280, i ? '净输出功 ＝ 800 J − 560 J' : '每秒运行 4 周，平均功率多大？', pine, 15)
      )
    }
    fieldFigure(
      'P25-2',
      '按一个循环追踪热量与净功',
      '上方热源提供热量，工质带动机械，剩余热量排给下方冷源。虚箭头表示传热，实箭头表示做功。只把完整一周的输入和输出相比较。',
      plant,
      [
        ['一个循环'],
        [
          '净功',
          tex`工质回到原状态，内能净变化为零。每周吸热和放热都用正值表示。热机对外净输出 $W=Q_{\text{吸}}-Q_{\text{放}}=240\ \mathrm J$。`,
        ],
        [
          '功率与效率',
          tex`每秒运行 4 周，平均功率 $P=4\times240\ \mathrm W=960\ \mathrm W$。效率应以热源提供的全部热量为分母，$\eta=W/Q_{\text{吸}}=30\%$。`,
        ],
        [
          '反向输热',
          '制冷时从低温处吸热，向高温处放热，还要由外界输入功。低温处移走的热量与输入功相加，等于高温处得到的热量。',
        ],
      ],
      297
    )

    function ocean() {
      return (
        crisp(
          r(9, 56, 99, 117, '#bce3de') +
            r(9, 88, 99, 85, '#5ba4b4') +
            r(9, 113, 99, 60, '#2d758b') +
            r(9, 141, 99, 32, '#235777') +
            r(9, 87, 99, 3, ivory) +
            rep(6, (k) => r(13 + k * 17, 84 + (k % 2) * 2, 10, 4, '#5ba4b4')) +
            rep(21, (k) => r(15 + ((k * 47) % 78), 96 + ((k * 17) % 67), 6 + (k % 4), 2, '#90cfc9')) +
            r(12, 52, 92, 5, ink) +
            r(9, 52, 4, 124, ink) +
            r(104, 52, 4, 124, ink) +
            r(9, 173, 99, 4, ink)
        ) + label(58, 78, '海水', ink, 15)
      )
    }
    workFigure(
      'P25-2_0',
      '待核验的设想。循环装置从海水吸热，把所取热量全部变为机械功，没有其他变化。',
      (i) => {
        return (
          txt(180, 22, '待核验的设想　只与海水交换热量') +
          ocean() +
          conduit(110, 116, 164, 116, 'in', true) +
          txt(137, 99, '吸热', brick, 14) +
          rotor(200, 116, 34) +
          conduit(236, 116, 292, 116, 'out') +
          txt(264, 95, '做功', pine, 14) +
          crisp(
            panel(299, 95, 47, 43, 'slate') +
              r(318, 78, 8, 53, ink) +
              r(320, 78, 4, 48, '#8bbfc1') +
              panel(305, 71, 34, 14, 'ochre')
          ) +
          txt(200, 179, '循环装置', edge) +
          txt(
            180,
            211,
            !i
              ? '宣称每周吸热量与输出功相等'
              : i === 1
                ? '每周内能净变化为零，吸热与做功能对上'
                : '缺少冷源，热量全部变成功',
            i === 2 ? brick : pine,
            14
          ) +
          txt(
            180,
            244,
            !i ? '外界没有其他变化' : i === 1 ? '第一定律没有排除这项设想' : '这种单热源循环违反第二定律',
            i === 2 ? brick : edge,
            15
          )
        )
      },
      [
        [
          '先验守恒',
          '取完成循环的工质为系统。初态和末态相同，内能净变化为零。若净吸热与净功相等，能量守恒仍然成立。',
        ],
        [
          '再验方向',
          '循环热机不能只从单一热源吸热，把吸收的热量全部变为功而不引起其他变化。问题出在能量转化的方向，违反热力学第二定律。',
        ],
      ],
      262
    )

    workFigure(
      'P25-2_1',
      '每周吸热 2.4 kJ，向冷源放热 1.5 kJ。求净功占吸热量的百分比。',
      (i) => {
        const width = 312,
          x = 24
        function band(y, w, n, c, text) {
          return group(
            r(x, y, w, 31, c) + r(x, y, w, 2, ivory) + label(x + w / 2, y + 21, text, ink, 15),
            'data-kj="' + n + '"'
          )
        }
        return (
          txt(180, 22, '一个循环　输入和输出用同一刻度') +
          band(43, width, 2.4, '#ffca89', '从热源取得 2.4 kJ') +
          arrow(180, 82, 180, 107, edge, 2.3) +
          band(115, (width * 1.5) / 2.4, 1.5, '#94cdd9', '放热 1.5 kJ') +
          (i
            ? group(r(219, 115, 117, 31, mint) + label(278, 136, '净功 0.9 kJ', ink, 15), 'data-kj="0.9"')
            : dash(220, 129, 336, 129, teal, 1.7) + txt(278, 165, '净功 ？', pine, 14)) +
          (i ? dim(x, 157, x + width, 157, edge) + txt(180, 182, '吸热总量用作分母', edge, 14) : '') +
          txt(
            180,
            219,
            !i
              ? '热效率有多大？'
              : i === 1
                ? '每周净输出 2.4 kJ − 1.5 kJ ＝ 0.9 kJ'
                : '热效率 ＝ 0.9 ÷ 2.4 × 100% ＝ 37.5%',
            i === 2 ? brick : pine,
            15
          )
        )
      },
      [
        [
          '从总量中扣除放热',
          tex`每周净功为 $2.4-1.5=0.9\ \mathrm{kJ}$。下方的横条把向冷源放热和净输出功放在一起比较。`,
        ],
        [
          '确定分母',
          tex`效率衡量热源提供的能量里有多少变成了净功。两项热量单位相同，直接相除得 $\eta=\dfrac{0.9}{2.4}\times100\%=37.5\%$。`,
        ],
      ],
      238
    )

    function fridge(i) {
      return (
        txt(180, 23, '绝热房间　冰箱开门　按一分钟计算') +
        panel(14, 45, 270, 170, 'sand', 4) +
        chip(22, 52, 254, 154, '#e3efdf') +
        panel(101, 68, 81, 120, 'slate', 4) +
        chip(109, 74, 66, 99, '#c9e7ea') +
        crisp(
          r(109, 94, 64, 3, ink) +
            r(109, 119, 64, 3, '#54828b') +
            r(109, 147, 64, 3, '#54828b') +
            rep(3, (k) => r(122 + k * 13, 109, 7, 10, k === 1 ? orange : mint)) +
            r(173, 77, 6, 95, edge) +
            r(185, 78, 4, 92, brick) +
            rep(8, (k) => r(179, 84 + 10 * k, 16, 4, orange))
        ) +
        p('M107 71L73 85V195L107 181Z', ink, 2.1, '#86b5bd') +
        p('M100 77L79 87V183L100 175Z', ivory, 1.3, '#c2e8de') +
        conduit(32, 136, 126, 136, 12, true, blue) +
        label(59, 76, '吸热', blue, 14) +
        label(54, 106, '12 kJ', blue, 14) +
        conduit(196, 102, 261, 102, i === 2 ? -18 : 'out', true) +
        label(232, 83, '放热', brick, 14) +
        label(232, 130, i === 2 ? '18 kJ' : '？', brick, 15) +
        conduit(335, 176, 183, 176, i ? 6 : 'in') +
        txt(318, 123, '室外', edge, 14) +
        txt(318, 148, '供电', edge, 14) +
        label(315, 204, i ? '6 kJ' : '100 W', pine, 14) +
        txt(
          180,
          249,
          !i
            ? '从房间吸热，再向同一房间放热'
            : i === 1
              ? '输入电能 100 W × 60 s ＝ 6 kJ'
              : '放热 18 kJ，房间净得热 6 kJ',
          i === 2 ? brick : pine,
          15
        )
      )
    }
    workFigure(
      'P25-2_2',
      '冰箱在密闭绝热房间开门运行，室外电源提供 100 W。每分钟从房间吸热 12 kJ。',
      fridge,
      [
        [
          '统一时间',
          tex`每分钟输入电功 $100\ \mathrm W\times60\ \mathrm s=6000\ \mathrm J=6\ \mathrm{kJ}$。蓝色箭头和绿色箭头表示两项进入冰箱的能量。`,
        ],
        [
          '看回到房间的热量',
          tex`忽略冰箱储能变化，每分钟向房间放热 $12+6=18\ \mathrm{kJ}$。再扣除从同一房间取走的 $12\ \mathrm{kJ}$，房间净得到 $6\ \mathrm{kJ}$。`,
        ],
      ],
      266
    )

    function rectangle(i) {
      const { x, y, axes, grid, stroke, shade } = PV(4, 315, [1, 2, 3, 4], [100, 200, 300])
      const loop = [
        [1, 100],
        [1, 300],
        [4, 300],
        [4, 100],
        [1, 100],
      ]
      return (
        axes +
        grid +
        (i ? shade(loop) : '') +
        stroke(loop.slice(0, 3), brick) +
        stroke(loop.slice(2), blue) +
        label(209, 71, '膨胀', brick, 14) +
        label(211, 124, '压缩', blue, 14) +
        label(222, 21, '每周吸热 1500 J', edge, 14) +
        (i ? txt((x(1) + x(4)) / 2, (y(100) + y(300)) / 2 + 5, '净功 600 J', ink, 16) : '') +
        txt(
          180,
          253,
          i === 0
            ? '工质顺时针循环　每秒 5 周'
            : i === 1
              ? '每周净功等于黄色矩形面积'
              : i === 2
                ? '每周放热 900 J，热效率 40%'
                : '平均功率 ＝ 600 × 5 W ＝ 3.0 kW',
          i > 1 ? brick : pine,
          15
        )
      )
    }
    workFigure(
      'P25-2_3',
      '气体沿顺时针矩形循环。压强在 100 kPa 与 300 kPa 之间，体积在 1 L 与 4 L 之间。',
      rectangle,
      [
        [
          '合并两段做功',
          tex`高压膨胀做功 $300\times3=900\ \mathrm J$。低压压缩时气体对外做负功 $-100\times3=-300\ \mathrm J$。两段等容不做功，每周净输出 $600\ \mathrm J$。`,
        ],
        [
          '算放热和效率',
          tex`工质内能回到原值。放热量为 $1500-600=900\ \mathrm J$，热效率为 $600/1500=40\%$。注意每周净吸热量和从热源吸热的总量不同。`,
        ],
        [
          '由功到功率',
          tex`每秒运行 5 周，输出的净功为 $5\times600=3000\ \mathrm J$。平均输出功率 $3000\ \mathrm W=3\ \mathrm{kW}$。`,
        ],
      ],
      272
    )

    function pump(i) {
      return (
        txt(180, 23, '热泵供暖　比较一小时的能量') +
        crisp(
          chip(8, 47, 105, 147, '#cbe1e5') +
            chip(249, 47, 102, 147, '#ffe8b5') +
            rep(14, (k) => r(21 + ((73 * k) % 75), 61 + ((11 * k) % 117), 3, 3, white)) +
            rep(6, (k) => panel(260 + k * 13, 149, 11, 34, 'clay', 2)) +
            r(258, 151, 78, 5, ink) +
            r(258, 177, 78, 4, ink)
        ) +
        rotor(180, 120, 25, 13) +
        txt(60, 77, '室外', blue, 16) +
        txt(300, 77, '室内', brick, 16) +
        conduit(75, 121, 151, 121, i > 1 ? 9 : 'in', true, blue) +
        conduit(208, 121, 286, 121, -12.6, true) +
        label(65, 150, i > 1 ? '9.0 MJ' : '吸热 ？', blue, 15) +
        label(293, 108, '12.6 MJ', brick, 15) +
        conduit(180, 204, 180, 149, i ? 3.6 : 'in') +
        txt(180, 228, i ? '电功 3.6 MJ' : '电功 1 kW·h', pine, 15) +
        txt(
          180,
          264,
          !i
            ? '室内得到的热量来自哪里？'
            : i === 1
              ? '把三项能量都换成兆焦'
              : i === 2
                ? '室内得热 ＝ 室外吸热 ＋ 电功'
                : '供热量是电功的 3.5 倍，能量仍然守恒',
          i === 3 ? brick : pine,
          15
        )
      )
    }
    workFigure(
      'P25-2_4',
      '热泵每小时向屋内供热 12.6 MJ，耗电 1 kW·h。',
      pump,
      [
        ['统一单位', tex`$1\ \mathrm{kW\cdot h}=1000\ \mathrm W\times3600\ \mathrm s=3.6\ \mathrm{MJ}$。`],
        [
          '补足室外输入',
          tex`一小时从室外取得的热量为 $12.6-3.6=9.0\ \mathrm{MJ}$。这部分环境热与电功一起构成屋内供热量。`,
        ],
        [
          '解释 3.5',
          tex`$\dfrac{12.6}{3.6}=3.5$ 是供热性能系数，表示每消耗 1 份电能，连同从室外取来的热量，可送入室内 3.5 份能量。`,
        ],
      ],
      283
    )
  }
})()
